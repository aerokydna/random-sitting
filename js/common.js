document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const body = document.querySelector('body');
    const themeToggleBtn = document.getElementById('theme-toggle');

    // Hamburger Menu Logic
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', () => {
            body.classList.toggle('nav-open');
        });
    }

    // Close nav when a link is clicked in mobile view
    const mobileNav = document.querySelector('.mobile-nav');
    if (mobileNav) {
        mobileNav.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                body.classList.remove('nav-open');
            }
        });
    }

    // Dark Mode Logic
    const theme = {
        init() {
            const savedTheme = localStorage.getItem('theme');
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

            if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
                this.set('dark');
            } else {
                this.set('light');
            }
        },
        set(mode) {
            localStorage.setItem('theme', mode);
            if (mode === 'dark') {
                body.classList.add('dark-mode');
            } else {
                body.classList.remove('dark-mode');
            }
        },
        toggle() {
            const currentTheme = localStorage.getItem('theme');
            if (currentTheme === 'dark') {
                this.set('light');
            } else {
                this.set('dark');
            }
        }
    };

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => theme.toggle());
    }
    
    theme.init();
});
