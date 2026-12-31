(function () {
    const CONCERTS = [
        {
            id: 'dhaka-rock-fest-2027',
            title: 'Dhaka Rock Fest 2027',
            genre: 'rock',
            genreLabel: 'Rock & Metal',
            city: 'Dhaka',
            date: '2027-02-14',
            dateLabel: '14 Feb 2027',
            dayTime: 'Friday • 5:30 PM',
            venue: 'ICCB Hall 4, Bashundhara, Dhaka',
            image: 'images/legend-warfaze.webp',
            imagePos: 'center 18%',
            description: 'A high-voltage open-floor celebration of Bangla rock & metal anthems featuring legendary live lineups and arena sound.',
            lineup: ['Warfaze', 'Artcell', 'Nagar Baul'],
            tiers: [
                { id: 'general', name: 'General', price: 800, desc: 'Standard standing zone', initialSeats: 120 },
                { id: 'fanpit', name: 'Fan Pit', price: 1800, desc: 'Front-stage energy zone', initialSeats: 45 },
                { id: 'vip', name: 'VIP Lounge', price: 3500, desc: 'Reserved seating + merch pass', initialSeats: 18 }
            ]
        },
        {
            id: 'rabindra-sandhya-prokriti',
            title: 'Rabindra Sandhya: Prokriti',
            genre: 'classical',
            genreLabel: 'Classical',
            city: 'Dhaka',
            date: '2027-02-26',
            dateLabel: '26 Feb 2027',
            dayTime: 'Friday • 6:30 PM',
            venue: 'Chhayanaut Auditorium, Dhanmondi, Dhaka',
            image: 'images/course-rabindra.webp',
            imagePos: 'center 25%',
            description: 'An intimate evening of Tagore seasonal compositions with live esraj, harmonium, tanpura, and tabla accompaniment.',
            lineup: ['Rabindra Ensemble', 'Esraj Recital', 'Tabla Accompaniment'],
            tiers: [
                { id: 'general', name: 'General', price: 600, desc: 'Balcony auditorium seating', initialSeats: 80 },
                { id: 'fanpit', name: 'Silver Row', price: 1200, desc: 'Mid-hall acoustic seating', initialSeats: 40 },
                { id: 'vip', name: 'VIP Front', price: 2500, desc: 'Front rows + signed program', initialSeats: 16 }
            ]
        },
        {
            id: 'ctg-baul-lalon-utsab',
            title: 'Chattogram Baul & Lalon Utsab',
            genre: 'folk',
            genreLabel: 'Folk & Mystic',
            city: 'Chattogram',
            date: '2027-03-12',
            dateLabel: '12 Mar 2027',
            dayTime: 'Friday • 6:00 PM',
            venue: 'Shilpakala Academy, Chattogram',
            image: 'images/course-nazrul.webp',
            imagePos: 'center 25%',
            description: 'Experience soulful mystic Baul and Lalon Geeti under warm lantern acoustics with dotara, ektara, and duggi.',
            lineup: ['Parijat Baul', 'Kushtia Ensemble', 'Folk Chorus'],
            tiers: [
                { id: 'general', name: 'General', price: 500, desc: 'Open gallery seating', initialSeats: 100 },
                { id: 'fanpit', name: 'Preferred', price: 1000, desc: 'Center stage view', initialSeats: 35 },
                { id: 'vip', name: 'Patron Pass', price: 2000, desc: 'Front seating + meet & greet', initialSeats: 15 }
            ]
        },
        {
            id: 'sylhet-indie-night',
            title: 'Sylhet Indie Night',
            genre: 'rock',
            genreLabel: 'Alternative',
            city: 'Sylhet',
            date: '2027-03-26',
            dateLabel: '26 Mar 2027',
            dayTime: 'Friday • 7:00 PM',
            venue: 'Kabi Nazrul Auditorium, Sylhet',
            image: 'images/legend-alt.webp',
            imagePos: 'center center',
            description: 'Poetic hooks, atmospheric guitars, and raw sing-alongs from Bangladesh’s favorite modern alternative bands.',
            lineup: ['Odd Signature', 'Shironamhin', 'Nemesis'],
            tiers: [
                { id: 'general', name: 'General', price: 700, desc: 'Standard entry pass', initialSeats: 90 },
                { id: 'fanpit', name: 'Fan Pit', price: 1500, desc: 'Closer to the stage', initialSeats: 40 },
                { id: 'vip', name: 'VIP Pass', price: 2800, desc: 'Priority entry + front seats', initialSeats: 20 }
            ]
        }
    ];

    const SEATS_KEY = 'beatsofsouls_concert_seats';
    const TICKETS_KEY = 'beatsofsouls_tickets';

    const safeGet = (key, fallback) => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    };

    const getSeatsMap = () => {
        const saved = safeGet(SEATS_KEY, {});
        const map = (saved && typeof saved === 'object') ? saved : {};
        let changed = false;
        CONCERTS.forEach(c => {
            if (!map[c.id]) {
                map[c.id] = {};
                changed = true;
            }
            c.tiers.forEach(t => {
                if (typeof map[c.id][t.id] !== 'number') {
                    map[c.id][t.id] = t.initialSeats;
                    changed = true;
                }
            });
        });
        if (changed) localStorage.setItem(SEATS_KEY, JSON.stringify(map));
        return map;
    };

    const getRemainingSeats = (concertId, tierId) => {
        const map = getSeatsMap();
        return (map[concertId] && typeof map[concertId][tierId] === 'number') ? map[concertId][tierId] : 0;
    };

    const getTotalRemaining = (concert) => {
        const map = getSeatsMap();
        return concert.tiers.reduce((sum, t) => sum + ((map[concert.id] && map[concert.id][t.id]) || 0), 0);
    };

    const reserveSeats = (concertId, tierId, qty) => {
        const map = getSeatsMap();
        const available = (map[concertId] && map[concertId][tierId]) || 0;
        if (qty <= 0 || qty > available) return false;
        map[concertId][tierId] = available - qty;
        localStorage.setItem(SEATS_KEY, JSON.stringify(map));
        return true;
    };

    const restoreSeats = (concertId, tierId, qty) => {
        const map = getSeatsMap();
        const concert = CONCERTS.find(c => c.id === concertId);
        const tier = concert && concert.tiers.find(t => t.id === tierId);
        if (!map[concertId]) map[concertId] = {};
        const max = tier ? tier.initialSeats : 999;
        const curr = typeof map[concertId][tierId] === 'number' ? map[concertId][tierId] : 0;
        map[concertId][tierId] = Math.min(max, curr + qty);
        localStorage.setItem(SEATS_KEY, JSON.stringify(map));
    };

    const getTickets = () => {
        const list = safeGet(TICKETS_KEY, []);
        return Array.isArray(list) ? list : [];
    };

    const saveTicket = (ticket) => {
        const list = getTickets();
        list.unshift(ticket);
        localStorage.setItem(TICKETS_KEY, JSON.stringify(list));
    };

    const cancelTicket = (ticketId) => {
        const list = getTickets();
        const target = list.find(t => t.id === ticketId);
        if (!target) return null;
        restoreSeats(target.concertId, target.tierId, target.qty);
        const next = list.filter(t => t.id !== ticketId);
        localStorage.setItem(TICKETS_KEY, JSON.stringify(next));
        return target;
    };

    const formatBDT = (amount) => `৳${Number(amount).toLocaleString('en-US')}`;

    const generateTicketId = () => {
        const rand = Math.floor(10000 + Math.random() * 89999);
        return `BOS-TKT-${rand}`;
    };

    // Draw deterministic QR-like matrix for visual ticket authenticity
    const drawMiniQR = (ctx, x, y, size, seedText) => {
        const cells = 11;
        const cell = size / cells;
        let hash = 2166136261;
        for (let i = 0; i < seedText.length; i++) {
            hash ^= seedText.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x - 8, y - 8, size + 16, size + 16);
        ctx.fillStyle = '#0b0c10';
        for (let r = 0; r < cells; r++) {
            for (let c = 0; c < cells; c++) {
                const isFinder = (r < 3 && c < 3) || (r < 3 && c >= cells - 3) || (r >= cells - 3 && c < 3);
                const bit = ((hash >>> ((r * cells + c) % 29)) ^ (r * 7 + c * 13)) & 1;
                if (isFinder || bit === 1) {
                    ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell), Math.ceil(cell));
                }
            }
        }
    };

    const downloadETicket = (ticket) => {
        const canvas = document.createElement('canvas');
        canvas.width = 1400;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');

        // Background
        const bg = ctx.createLinearGradient(0, 0, 1400, 600);
        bg.addColorStop(0, '#11141c');
        bg.addColorStop(0.65, '#191318');
        bg.addColorStop(1, '#0b0c10');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 1400, 600);

        // Border
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 24, 1352, 552);

        // Top crimson accent bar
        ctx.fillStyle = '#e74c3c';
        ctx.fillRect(24, 24, 1352, 12);

        // Perforated stub line
        ctx.save();
        ctx.setLineDash([12, 10]);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(980, 36);
        ctx.lineTo(980, 564);
        ctx.stroke();
        ctx.restore();

        // Notches
        ctx.fillStyle = '#0b0c10';
        ctx.beginPath();
        ctx.arc(980, 24, 22, 0, Math.PI * 2);
        ctx.arc(980, 576, 22, 0, Math.PI * 2);
        ctx.fill();

        // Left Main Ticket Info
        ctx.textAlign = 'left';
        ctx.fillStyle = '#d4af37';
        ctx.font = '700 22px Inter, sans-serif';
        ctx.fillText('BEATS OF SOULS  •  OFFICIAL E-TICKET', 72, 92);

        ctx.fillStyle = '#ffffff';
        ctx.font = '700 54px Georgia, serif';
        ctx.fillText(ticket.concertTitle.slice(0, 32), 72, 168);

        ctx.fillStyle = '#ff7e6e';
        ctx.font = '600 22px Inter, sans-serif';
        ctx.fillText(`${ticket.tierName.toUpperCase()}  •  ${ticket.qty} ${ticket.qty > 1 ? 'SEATS' : 'SEAT'}`, 72, 215);

        ctx.fillStyle = '#c5c6c7';
        ctx.font = '500 24px Inter, sans-serif';
        ctx.fillText(`📅  ${ticket.dateLabel}  |  ${ticket.dayTime}`, 72, 290);
        ctx.fillText(`📍  ${ticket.venue}`, 72, 338);

        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(72, 388);
        ctx.lineTo(920, 388);
        ctx.stroke();

        ctx.fillStyle = '#8c92ac';
        ctx.font = '600 16px Inter, sans-serif';
        ctx.fillText('ATTENDEE', 72, 430);
        ctx.fillText('TOTAL PAID', 430, 430);
        ctx.fillText('PAYMENT', 670, 430);

        ctx.fillStyle = '#ffffff';
        ctx.font = '700 26px Inter, sans-serif';
        ctx.fillText((ticket.buyerName || 'Guest').slice(0, 22), 72, 468);
        ctx.fillStyle = '#d4af37';
        ctx.fillText(formatBDT(ticket.total), 430, 468);
        ctx.fillStyle = '#ffffff';
        ctx.fillText((ticket.paymentMethod || 'bKash').toUpperCase(), 670, 468);

        ctx.fillStyle = '#8c92ac';
        ctx.font = '400 17px Inter, sans-serif';
        ctx.fillText(`Email: ${ticket.buyerEmail}   •   Phone: ${ticket.buyerPhone}`, 72, 526);

        // Right Stub (QR + ID)
        drawMiniQR(ctx, 1085, 118, 190, `${ticket.id}:${ticket.buyerEmail}:${ticket.total}`);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#d4af37';
        ctx.font = '700 22px Inter, sans-serif';
        ctx.fillText(ticket.id, 1180, 365);

        ctx.fillStyle = '#c5c6c7';
        ctx.font = '500 17px Inter, sans-serif';
        ctx.fillText(`TrxID: ${ticket.trxId || 'VERIFIED'}`, 1180, 405);

        ctx.fillStyle = '#8c92ac';
        ctx.font = '500 15px Inter, sans-serif';
        ctx.fillText('Present at venue gate', 1180, 455);
        ctx.fillText('Demo E-Ticket (Non-Refundable)', 1180, 482);

        const link = document.createElement('a');
        link.download = `${ticket.id}.png`;
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        link.remove();

        if (window.BOS && window.BOS.showToast) {
            window.BOS.showToast(`E-Ticket ${ticket.id} downloaded!`);
        }
    };

    window.BOS_CONCERTS = CONCERTS;
    window.BOS_TICKETS = {
        getSeatsMap,
        getRemainingSeats,
        getTotalRemaining,
        reserveSeats,
        restoreSeats,
        getTickets,
        saveTicket,
        cancelTicket,
        formatBDT,
        generateTicketId,
        downloadETicket
    };
})();
