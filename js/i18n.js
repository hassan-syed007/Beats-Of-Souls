(function () {
    const DICT = {
        en: {
            'nav.discover': 'Discover',
            'nav.heritage': 'Our Heritage',
            'nav.maestros': 'Maestros',
            'nav.programs': 'Programs',
            'nav.concerts': 'Concerts',
            'concerts.title_before': 'Upcoming ',
            'concerts.title_accent': 'Concerts',
            'concerts.subtitle': 'Grab official passes to Bangla rock fests, Rabindra Sandhya recitals, Baul utsab, and indie nights across Bangladesh.',
            'dash.tickets': 'My Tickets',
            'auth.login': 'Log In',
            'auth.signup': 'Join Academy',
            'hero.eyebrow': 'Heritage & Harmony',
            'hero.title_before': 'Master the Soul of ',
            'hero.title_accent': 'Bangla Music',
            'hero.copy': 'Embrace the rich cultural heritage of Bengal. Learn Rabindra Sangeet, Nazrul Geeti, Classical Ragas, Folk music, and contemporary Bangla Band music from expert Maestros anywhere, at your own pace.',
            'hero.cta_primary': 'Start Your Journey',
            'hero.cta_secondary': 'Why Choose Us',
            'hero.stat1': 'Ragas Taught',
            'hero.stat2': 'Expert Maestros',
            'hero.stat3': 'Student Reviews',
            'paths.eyebrow': 'What We Teach',
            'paths.title': 'Our Learning Paths',
            'paths.subtitle': 'From classical Ragas to modern Rock — we cover every dimension of Bangla music.',
            'courses.eyebrow': 'Featured Learning Paths',
            'courses.title': 'Choose a course that fits your passion',
            'courses.subtitle': 'Everything you need to master the art of Bengali music.',
            'filter.all': 'All Programs',
            'filter.vocals': 'Vocals',
            'filter.classical': 'Classical',
            'filter.instruments': 'Instruments',
            'filter.rock': 'Rock & Band',
            'trial.eyebrow': 'Begin Your Journey',
            'trial.title': 'Book a Free Vocal Assessment',
            'trial.copy': 'Discover your vocal range and get personalized course recommendations from our expert Gurus before you enroll.',
            'trial.cta': 'Book Now',
            'newsletter.eyebrow': 'Community',
            'newsletter.title': 'Join our musical family',
            'maestros.title_before': 'Meet The ',
            'maestros.title_accent': 'Maestros',
            'maestros.subtitle': 'Learn directly from the legends shaping Bengali music across Rabindra Sangeet, classical percussion, mystic folk, and contemporary rock.',
            'dash.title': 'Dashboard',
            'dash.profile': 'My Profile',
            'dash.courses': 'My Courses',
            'dash.riyaz': 'Riyaz Studio',
            'dash.settings': 'Settings',
            'toggle.label': 'বাংলা'
        },
        bn: {
            'nav.discover': 'আবিষ্কার',
            'nav.heritage': 'ঐতিহ্য',
            'nav.maestros': 'গুরুগণ',
            'nav.programs': 'কোর্সসমূহ',
            'nav.concerts': 'কনসার্ট',
            'concerts.title_before': 'আসন্ন ',
            'concerts.title_accent': 'কনসার্টসমূহ',
            'concerts.subtitle': 'ঢাকা, চট্টগ্রাম ও সিলেটের বাংলা রক ফেস্ট, রবীন্দ্র সন্ধ্যা, বাউল উৎসব ও ইন্ডি নাইটের টিকেট সংগ্রহ করুন।',
            'dash.tickets': 'আমার টিকেট',
            'auth.login': 'লগ ইন',
            'auth.signup': 'যোগ দিন',
            'hero.eyebrow': 'ঐতিহ্য ও সুরের মেলবন্ধন',
            'hero.title_before': 'শিখুন বাংলার প্রাণের ',
            'hero.title_accent': 'বাংলা সংগীত',
            'hero.copy': 'বাংলার সমৃদ্ধ সাংস্কৃতিক ঐতিহ্যকে ধারণ করুন। ঘরে বসেই অভিজ্ঞ গুরুদের কাছে রবীন্দ্রসঙ্গীত, নজরুলগীতি, শাস্ত্রীয় রাগ, লোকসংগীত ও আধুনিক বাংলা ব্যান্ড সংগীত শিখুন।',
            'hero.cta_primary': 'যাত্রা শুরু করুন',
            'hero.cta_secondary': 'কেন আমরা সেরা',
            'hero.stat1': 'রাগ ও তাল',
            'hero.stat2': 'অভিজ্ঞ গুরু',
            'hero.stat3': 'শিক্ষার্থীর রেটিং',
            'paths.eyebrow': 'আমরা যা শেখাই',
            'paths.title': 'আমাদের শিক্ষার ধারা',
            'paths.subtitle': 'শাস্ত্রীয় রাগ থেকে আধুনিক রক — বাংলা সংগীতের প্রতিটি অধ্যায় আমাদের সাথে।',
            'courses.eyebrow': 'বিশেষায়িত কোর্সসমূহ',
            'courses.title': 'আপনার পছন্দের কোর্স বেছে নিন',
            'courses.subtitle': 'বাংলা সংগীতে দক্ষতা অর্জনের জন্য প্রয়োজনীয় সবকিছু এক জায়গায়।',
            'filter.all': 'সব কোর্স',
            'filter.vocals': 'কণ্ঠসংগীত',
            'filter.classical': 'শাস্ত্রীয়',
            'filter.instruments': 'বাদ্যযন্ত্র',
            'filter.rock': 'রক ও ব্যান্ড',
            'trial.eyebrow': 'যাত্রা শুরু করুন',
            'trial.title': 'বিনামূল্যে ভোকাল অ্যাসেসমেন্ট বুক করুন',
            'trial.copy': 'ভর্তি হওয়ার আগেই আপনার কণ্ঠস্বরের পরিসর জানুন এবং আমাদের অভিজ্ঞ গুরুদের কাছ থেকে সঠিক কোর্সের পরামর্শ নিন।',
            'trial.cta': 'বুক করুন',
            'newsletter.eyebrow': 'কমিউনিটি',
            'newsletter.title': 'আমাদের সংগীত পরিবারে যোগ দিন',
            'maestros.title_before': 'পরিচিত হোন ',
            'maestros.title_accent': 'গুরুদের সাথে',
            'maestros.subtitle': 'রবীন্দ্রসঙ্গীত, তবলা, লোকসংগীত এবং আধুনিক বাংলা রকের কিংবদন্তি শিল্পীদের কাছ থেকে সরাসরি শিখুন।',
            'dash.title': 'ড্যাশবোর্ড',
            'dash.profile': 'আমার প্রোফাইল',
            'dash.courses': 'আমার কোর্স',
            'dash.riyaz': 'রিয়াজ স্টুডিও',
            'dash.settings': 'সেটিংস',
            'toggle.label': 'EN'
        }
    };

    const getLang = () => {
        try {
            return localStorage.getItem('beatsofsouls_lang') === 'bn' ? 'bn' : 'en';
        } catch (e) {
            return 'en';
        }
    };

    const applyLang = (lang) => {
        const chosen = lang === 'bn' ? 'bn' : 'en';
        const strings = DICT[chosen];
        document.documentElement.lang = chosen;
        document.documentElement.classList.toggle('lang-bn', chosen === 'bn');

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (strings[key]) el.textContent = strings[key];
        });

        const toggleBtn = document.getElementById('lang-toggle');
        if (toggleBtn) {
            toggleBtn.setAttribute('aria-label', chosen === 'bn' ? 'Switch language to English' : 'ভাষা বাংলায় পরিবর্তন করুন');
            const opts = toggleBtn.querySelectorAll('[data-lang-opt]');
            if (opts.length > 0) {
                opts.forEach(opt => {
                    opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === chosen);
                });
            } else {
                toggleBtn.textContent = strings['toggle.label'];
            }
        }
    };

    window.BOS_I18N = {
        getLang,
        setLang: (lang) => {
            try {
                localStorage.setItem('beatsofsouls_lang', lang);
            } catch (e) {}
            applyLang(lang);
        },
        toggle: () => {
            const next = getLang() === 'bn' ? 'en' : 'bn';
            window.BOS_I18N.setLang(next);
            return next;
        },
        apply: () => applyLang(getLang())
    };

    const bindToggle = () => {
        const toggleBtn = document.getElementById('lang-toggle');
        if (toggleBtn && !toggleBtn.dataset.bound) {
            toggleBtn.dataset.bound = 'true';
            toggleBtn.addEventListener('click', () => {
                const next = window.BOS_I18N.toggle();
                if (window.BOS && window.BOS.showToast) {
                    window.BOS.showToast(next === 'bn' ? 'ভাষা বাংলায় পরিবর্তিত হয়েছে' : 'Language switched to English');
                }
            });
        }
        applyLang(getLang());
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindToggle);
    } else {
        bindToggle();
    }
})();
