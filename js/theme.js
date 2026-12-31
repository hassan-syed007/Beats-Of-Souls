(function () {
    const STORAGE_KEY = 'beatsofsouls_theme';

    const getTheme = () => {
        try {
            return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
        } catch (e) {
            return 'dark';
        }
    };

    const applyTheme = (theme) => {
        const chosen = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', chosen);
        return chosen;
    };

    const setTheme = (theme) => {
        const chosen = applyTheme(theme);
        try {
            localStorage.setItem(STORAGE_KEY, chosen);
        } catch (e) {}
        window.dispatchEvent(new CustomEvent('beatsofsouls:themechange', { detail: { theme: chosen } }));
        return chosen;
    };

    window.BOS_THEME = { get: getTheme, set: setTheme, apply: applyTheme };

    // Apply immediately to avoid dark-to-light flash
    applyTheme(getTheme());
})();
