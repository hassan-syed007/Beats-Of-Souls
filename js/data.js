window.BOS_DATA = {
    maestros: {
        'rezwana-bannya': {
            id: 'rezwana-bannya',
            name: 'Smt. Rezwana Choudhury Bannya',
            role: 'Eminent Rabindra Sangeet Exponent',
            genre: 'Classical & Rabindra Sangeet',
            image: 'images/rabindranath-tagore.webp',
            primaryCourseId: 'rabindra-sangeet'
        },
        'james': {
            id: 'james',
            name: 'Faruq Mahfuz Anam (James)',
            role: 'Rock Icon & Frontman, Nagar Baul',
            genre: 'Rock & Alternative',
            image: 'images/legend-james.webp',
            primaryCourseId: 'rock-vocals'
        },
        'anindo-chatterjee': {
            id: 'anindo-chatterjee',
            name: 'Pdt. Anindo Chatterjee',
            role: 'Master of Farrukhabad Gharana',
            genre: 'Percussion & Tabla',
            image: 'images/course-tabla.webp',
            primaryCourseId: 'tabla-fundamentals'
        },
        'parijat-baul': {
            id: 'parijat-baul',
            name: 'Parijat Baul',
            role: 'Classical & Mystic Folk Scholar',
            genre: 'Nazrul Geeti & Baul Folk',
            image: 'images/course-nazrul.webp',
            primaryCourseId: 'nazrul-geeti'
        }
    },
    courses: [
        {
            id: 'rabindra-sangeet',
            title: 'Rabindra Sangeet Masterclass',
            subtitle: 'Vocal Training',
            category: 'vocals',
            price: 10000,
            hours: '40 hours',
            level: 'Intermediate',
            resource: 'Notation PDFs',
            accent: 'gold',
            image: 'images/course-rabindra.webp',
            heroSummary: 'Learn the philosophical depths and vocal nuances directly from Shantiniketan scholars. Perfect for intermediate and advanced singers.',
            description: "Rabindranath Tagore's music is an ocean of emotions and philosophical reflections. In this comprehensive masterclass, you will not only learn the notations (Swaralipi) but also understand the core emotions (Bhab) behind the songs. We cover Puja (Devotional), Prem (Love), Prokriti (Nature), and Swadesh (Patriotic).",
            features: [
                'Full lifetime access',
                '40 hours of HD video',
                'Downloadable Swaralipi',
                'Weekly live Q&A'
            ],
            modules: [
                { title: 'Module 1: Foundations of Bhab', desc: 'Understanding the subtle expressions and voice throw required for Tagore songs.' },
                { title: 'Module 2: The Prokriti Porjaay', desc: 'Mastering the seasonal songs (Borsha, Boshonto) and their specific Taals.' },
                { title: 'Module 3: Advanced Swaralipi Reading', desc: 'Sight-reading Akarmatrik notation to independently learn any new song.' },
                { title: 'Module 4: Live Recital & Feedback', desc: 'Recording a complete recital piece with personalized guru critique.' }
            ],
            maestroId: 'rezwana-bannya'
        },
        {
            id: 'nazrul-geeti',
            title: 'Nazrul Geeti Essentials',
            subtitle: 'Classical Vocals',
            category: 'classical',
            price: 8000,
            hours: '35 hours',
            level: 'All Levels',
            resource: 'Raga Theory',
            accent: 'gold',
            image: 'images/course-nazrul.webp',
            heroSummary: 'Master the bold lyricism, raga foundations, and expressive ornamentations of Kazi Nazrul Islam.',
            description: 'Nazrul Geeti blends North Indian classical ragas with fiery poetry and devotional depth. This program guides you through Taan, Gamak, and lyrical precision across Shyama Sangeet, Ghazal, and revolutionary compositions.',
            features: [
                'Full lifetime access',
                '35 hours of HD video',
                'Raga & Taal reference sheets',
                'Bi-weekly guided riyaz'
            ],
            modules: [
                { title: 'Module 1: Classical Voice Conditioning', desc: 'Breath control, Alankar drills, and tuning with the Tanpura.' },
                { title: 'Module 2: Raga-Based Compositions', desc: 'Exploring Bhairavi, Yaman, and Kafi inside Nazrul melodies.' },
                { title: 'Module 3: Ghazal & Devotional Moods', desc: 'Capturing nuance, pauses, and diction in expressive ballads.' },
                { title: 'Module 4: Stage Presentation', desc: 'Performing with harmonium and tabla accompaniment.' }
            ],
            maestroId: 'parijat-baul'
        },
        {
            id: 'tabla-fundamentals',
            title: 'Tabla Fundamentals',
            subtitle: 'Percussion',
            category: 'instruments',
            price: 13000,
            hours: '50 hours',
            level: 'Beginner – Intermediate',
            resource: 'Taal Guides',
            accent: 'gold',
            image: 'images/course-tabla.webp',
            heroSummary: 'Build rock-solid rhythm, crisp Bol clarity, and classical accompaniment skills on the Tabla.',
            description: 'Rooted in the Farrukhabad Gharana, this hands-on course teaches posture, hand geometry, basic syllables (Bol), Kayda variations, and practical accompaniment for Rabindra Sangeet, Nazrul Geeti, and semi-classical music.',
            features: [
                'Full lifetime access',
                '50 hours of multi-angle video',
                'Printable Taal charts',
                'Slow-to-fast practice loops'
            ],
            modules: [
                { title: 'Module 1: Posture & Core Bols', desc: 'Producing clean Na, Tin, Ge, Dha, and Dhin strokes with balanced tone.' },
                { title: 'Module 2: Dadra & Kaharwa', desc: 'Essential light-classical and folk grooves for song accompaniment.' },
                { title: 'Module 3: Teental & Kayda', desc: '16-beat structure, Sam, Khali, and classic improvisational patterns.' },
                { title: 'Module 4: Accompaniment Lab', desc: 'Playing along with vocal tracks at live concert tempos.' }
            ],
            maestroId: 'anindo-chatterjee'
        },
        {
            id: 'rock-guitar',
            title: 'Rock Guitar Shredding',
            subtitle: 'Electric Guitar Riffs',
            category: 'instruments',
            price: 17000,
            hours: '45 hours',
            level: 'Intermediate',
            resource: 'Tabs & Solos',
            accent: 'rock',
            image: 'images/course-rock-guitar.webp',
            heroSummary: 'Forge searing lead solos, tight alternate picking, and iconic Bangla rock rhythm tones.',
            description: 'Inspired by the trailblazing guitar work of LRB, Warfaze, and Artcell, this program breaks down pentatonic phrasing, sweeping arpeggios, palm-muted riffs, and dial-in amp tone craft for stage and studio.',
            features: [
                'Full lifetime access',
                '45 hours of close-up lessons',
                'Downloadable PDF & GP tabs',
                'Backing jam tracks'
            ],
            modules: [
                { title: 'Module 1: Riff Architecture & Tone', desc: 'Palm muting, power chords, and dialing authentic rock overdrive.' },
                { title: 'Module 2: Expressive Lead Phrasing', desc: 'Bends, vibrato, and melodic minor/pentatonic storytelling.' },
                { title: 'Module 3: Speed & Articulation', desc: 'Alternate picking, legato runs, and hybrid picking exercises.' },
                { title: 'Module 4: Building a Signature Solo', desc: 'Composing and recording a full solo over an original backing track.' }
            ],
            maestroId: 'james'
        },
        {
            id: 'rock-vocals',
            title: 'Rock Vocals & Stage Performance',
            subtitle: 'Concert Energy',
            category: 'rock',
            price: 15000,
            hours: '30 hours',
            level: 'All Levels',
            resource: 'Stage Techniques',
            accent: 'rock',
            image: 'images/course-rock-vocals.webp',
            heroSummary: 'Develop gritty projection, safe high-register belting, and commanding live crowd presence.',
            description: 'Learn how to project power and raw emotion across stadium choruses without vocal strain. Covers warm-up science, mic control, controlled rasp, dynamic phrasing, and owning the stage with confidence.',
            features: [
                'Full lifetime access',
                '30 hours of vocal coaching',
                'Daily warm-up audio drills',
                'Live performance checklists'
            ],
            modules: [
                { title: 'Module 1: Support & Vocal Health', desc: 'Diaphragmatic power, hydration, and strain-free rock warm-ups.' },
                { title: 'Module 2: Grit, Dynamics & Belting', desc: 'Adding safe distortion and transitioning smoothly from soft to soaring.' },
                { title: 'Module 3: Mic Technique & Monitoring', desc: 'Working distance, feedback avoidance, and in-ear discipline.' },
                { title: 'Module 4: Commanding the Stage', desc: 'Crowd interaction, pacing setlists, and high-energy delivery.' }
            ],
            maestroId: 'james'
        },
        {
            id: 'prog-rock',
            title: 'Progressive Rock & Composition',
            subtitle: 'Inspired by Aurthohin',
            category: 'rock',
            price: 20000,
            hours: '55 hours',
            level: 'Advanced',
            resource: 'Song Analysis',
            accent: 'rock',
            image: 'images/course-prog-rock.webp',
            heroSummary: 'Compose multi-part rock epics with odd time signatures, orchestral layers, and tight band arrangements.',
            description: 'Deconstruct the songwriting DNA of progressive Bangla rock. From 5/4 and 7/8 grooves to harmonic modulations, bass-drum lock, and cinematic transitions, this course turns riff ideas into complete compositions.',
            features: [
                'Full lifetime access',
                '55 hours of deep breakdowns',
                'Multitrack stem analyses',
                'Arrangement templates'
            ],
            modules: [
                { title: 'Module 1: Odd Time Signatures', desc: 'Feeling and writing naturally in 5/4, 7/8, and shifting meters.' },
                { title: 'Module 2: Harmonic Storytelling', desc: 'Modal interchange, ambient intros, and dramatic key lifts.' },
                { title: 'Module 3: Band Arrangement', desc: 'Balancing bass, twin guitars, drums, and keys without mud.' },
                { title: 'Module 4: Full Track Capstone', desc: 'Producing and arranging a complete progressive piece start to finish.' }
            ],
            maestroId: 'james'
        }
    ]
};
