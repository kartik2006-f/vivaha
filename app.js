/* ========================================
   VIVĀHA — Main Application Router & Logic
   ======================================== */

(function() {
    'use strict';

    const app = document.getElementById('app-content');
    const preloader = document.getElementById('preloader');
    const themeToggle = document.getElementById('theme-toggle');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const navbar = document.getElementById('main-nav');
    const scrollTopBtn = document.getElementById('scroll-top');
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatClose = document.getElementById('chat-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');

    // ========================================
    // THEME
    // ========================================
    const savedTheme = localStorage.getItem('vivaha-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('vivaha-theme', next);
        updateThemeIcon(next);
    });

    // ========================================
    // MOBILE MENU
    // ========================================
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ========================================
    // SCROLL EFFECTS
    // ========================================
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Navbar shadow
        navbar.classList.toggle('scrolled', scrollY > 20);

        // Scroll-to-top button
        scrollTopBtn.classList.toggle('visible', scrollY > 400);

        lastScroll = scrollY;
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========================================
    // CHAT WIDGET
    // ========================================
    chatToggle.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        if (chatWindow.classList.contains('active')) {
            chatToggle.querySelector('.chat-badge').style.display = 'none';
        }
    });

    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    function sendChatMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        // Add sent message
        const msgEl = document.createElement('div');
        msgEl.className = 'chat-msg chat-msg-sent';
        msgEl.innerHTML = `<p>${text}</p><span class="chat-time">Just now</span>`;
        chatMessages.appendChild(msgEl);
        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Simulate reply
        setTimeout(() => {
            const replies = [
                'Thank you for reaching out! Our team will connect with you shortly. 🙏',
                'That sounds wonderful! Would you like us to recommend some vendors?',
                'Sure! You can browse vendors by category from our homepage. Let me know if you need help!',
                'We have amazing photographers, decorators, and caterers in your city. Check them out!',
                'Great choice! I\'d recommend checking our verified vendors for the best experience.'
            ];
            const replyEl = document.createElement('div');
            replyEl.className = 'chat-msg chat-msg-received';
            replyEl.innerHTML = `<p>${replies[Math.floor(Math.random() * replies.length)]}</p><span class="chat-time">Just now</span>`;
            chatMessages.appendChild(replyEl);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    }

    chatSend.addEventListener('click', sendChatMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });

    // ========================================
    // ROUTER
    // ========================================
    function parseHash() {
        const hash = window.location.hash.slice(1) || '/';
        const [path, queryString] = hash.split('?');
        const params = {};
        if (queryString) {
            queryString.split('&').forEach(p => {
                const [key, val] = p.split('=');
                params[decodeURIComponent(key)] = decodeURIComponent(val || '');
            });
        }
        return { path: path || '/', params };
    }

    function route() {
        const { path, params } = parseHash();
        let html = '';
        let isDashboard = false;

        // Update active nav
        document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
            const page = link.getAttribute('data-page');
            link.classList.remove('active');
            if (
                (page === 'home' && path === '/') ||
                (page === 'categories' && path.startsWith('/categor')) ||
                (page === 'vendors' && (path === '/vendors' || path.startsWith('/vendor/'))) ||
                (page === 'about' && path === '/about') ||
                (page === 'contact' && path === '/contact') ||
                (page === 'pricing' && path === '/pricing')
            ) {
                link.classList.add('active');
            }
        });

        // Route matching
        switch (true) {
            case path === '/' || path === '':
                html = renderHomePage();
                break;

            case path === '/categories':
                html = renderCategoriesPage();
                break;

            case path.startsWith('/category/'):
                const catId = path.split('/category/')[1];
                html = renderCategoryDetailPage(catId);
                break;

            case path === '/vendors':
                html = renderVendorsPage(params);
                break;

            case path.startsWith('/vendor/dashboard'):
                html = renderVendorDashboard();
                isDashboard = true;
                break;

            case path.startsWith('/vendor/register'):
                html = renderVendorRegisterPage();
                break;

            case path.startsWith('/vendor/login'):
                html = renderVendorLoginPage();
                break;

            case path.startsWith('/vendor/'):
                const vendorId = path.split('/vendor/')[1];
                html = renderVendorProfilePage(vendorId);
                break;

            case path === '/login':
                html = renderLoginPage();
                break;

            case path === '/signup':
                html = renderSignupPage();
                break;

            case path.startsWith('/customer/dashboard'):
                html = renderCustomerDashboard();
                isDashboard = true;
                break;

            case path === '/admin':
            case path === '/admin/dashboard':
                html = renderAdminDashboard();
                isDashboard = true;
                break;

            case path === '/about':
                html = renderAboutPage();
                break;

            case path === '/contact':
                html = renderContactPage();
                break;

            case path === '/pricing':
                html = renderPricingPage();
                break;

            default:
                html = `
                <div class="page page-transition" style="display:flex;align-items:center;justify-content:center;min-height:calc(100vh - 72px);text-align:center">
                    <div>
                        <div style="font-size:5rem;margin-bottom:var(--space-lg)">🕊️</div>
                        <h1 style="margin-bottom:var(--space-md)">Page Not Found</h1>
                        <p style="margin-bottom:var(--space-xl)">The page you're looking for doesn't exist.</p>
                        <a href="#/" class="btn btn-primary btn-lg">Go Home</a>
                    </div>
                </div>`;
        }

        // Show/hide footer for dashboard pages
        const footer = document.getElementById('main-footer');
        if (isDashboard) {
            footer.style.display = 'none';
            app.style.minHeight = '0';
        } else {
            footer.style.display = '';
            app.style.minHeight = '';
        }

        app.innerHTML = html;
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        // Trigger scroll animations
        requestAnimationFrame(() => {
            observeAnimations();
        });
    }

    // ========================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // ========================================
    function observeAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.fade-in-up, .fade-in, .scale-in, .slide-in-left, .slide-in-right').forEach(el => {
            observer.observe(el);
        });
    }

    // ========================================
    // INITIALIZATION
    // ========================================
    function init() {
        // Remove preloader
        setTimeout(() => {
            preloader.classList.add('loaded');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600);
        }, 800);

        // Start router
        route();

        // Listen for hash changes
        window.addEventListener('hashchange', route);
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
