// ===== SERA TOP UP — Unified App Design System (Original Brand & Palette) =====
(function () {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';
    document.head.appendChild(fontLink);

    const style = document.createElement('style');
    style.id = 'sera-unified-theme';
    style.textContent = `
        :root {
            --st-bg: #f4f6fb;
            --st-card: #ffffff;
            --st-ink: #0f172a;
            --st-muted: #64748b;
            --st-line: #e2e8f0;
            --st-primary: #0f766e;
            --st-secondary: #1d4ed8;
            --st-accent: #0ea5e9;
            --st-ring: rgba(13, 148, 136, 0.16);
        }

        body {
            background: var(--st-bg) !important;
            color: var(--st-ink);
            font-family: 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif !important;
            padding-bottom: 92px;
            -webkit-font-smoothing: antialiased;
        }

        header {
            position: sticky;
            top: 0;
            z-index: 40;
            background: rgba(255, 255, 255, 0.96) !important;
            backdrop-filter: blur(14px);
            border-bottom: 1px solid var(--st-line) !important;
            box-shadow: 0 4px 18px rgba(15, 23, 42, 0.05) !important;
        }

        #home-banner-container {
            background: linear-gradient(125deg, #0f172a 0%, #1e3a8a 52%, #0f766e 100%) !important;
            border-radius: 20px !important;
            min-height: 168px;
            border: 1px solid rgba(255, 255, 255, 0.14);
            box-shadow: 0 14px 30px rgba(15, 23, 42, 0.16) !important;
            overflow: hidden;
        }

        main h3,
        #view-home h3 {
            font-weight: 800 !important;
            letter-spacing: -0.01em;
            color: var(--st-ink);
        }

        #ff-categories-grid,
        #special-offers-grid,
        #others-categories-grid {
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
            gap: 10px !important;
        }

        #ff-categories-grid > div,
        #special-offers-grid > div,
        #others-categories-grid > div {
            padding: 6px !important;
            border-radius: 16px !important;
            background: var(--st-card) !important;
            border: 1px solid #e6ebf2 !important;
            box-shadow: 0 6px 16px rgba(15, 23, 42, 0.05) !important;
            transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
        }

        #ff-categories-grid > div:hover,
        #special-offers-grid > div:hover,
        #others-categories-grid > div:hover {
            transform: translateY(-2px);
            border-color: #99f6e4 !important;
            box-shadow: 0 12px 22px rgba(15, 23, 42, 0.09) !important;
        }

        #ff-categories-grid .aspect-square,
        #special-offers-grid .aspect-square,
        #others-categories-grid .aspect-square {
            aspect-ratio: 1 / 1.06 !important;
            margin-bottom: 7px !important;
            border-radius: 12px !important;
        }

        #ff-categories-grid h4,
        #special-offers-grid h4,
        #others-categories-grid h4 {
            font-size: 12px !important;
            line-height: 1.25 !important;
            font-weight: 700 !important;
        }

        #ff-categories-grid p,
        #special-offers-grid p,
        #others-categories-grid p {
            font-size: 10.5px !important;
            margin-top: 2px;
        }

        #package-grid {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 10px !important;
        }

        #package-grid > div {
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            gap: 8px;
            padding: 13px 14px !important;
            border-radius: 14px !important;
            background: var(--st-card) !important;
            border: 1.5px solid #e2e8f0 !important;
            box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03) !important;
        }

        #package-grid > div span:last-child {
            margin-top: 0 !important;
            white-space: nowrap;
            font-weight: 800 !important;
        }

        main .bg-white {
            border-radius: 18px !important;
            border: 1px solid var(--st-line) !important;
            box-shadow: 0 6px 20px rgba(15, 23, 42, 0.04) !important;
        }

        main input:not([type="checkbox"]),
        main select,
        main textarea {
            background: #f8fafc !important;
            border: 1.5px solid #cbd5e1 !important;
            border-radius: 13px !important;
            padding: 13px 15px !important;
            font-size: 14px !important;
            color: var(--st-ink) !important;
        }

        main input:focus,
        main select:focus,
        main textarea:focus {
            background: #ffffff !important;
            border-color: var(--st-primary) !important;
            box-shadow: 0 0 0 4px var(--st-ring) !important;
            outline: none !important;
        }

        button.bg-brand-500,
        button.bg-brand-600,
        #checkout-action-btn {
            background: linear-gradient(135deg, #0f766e 0%, #0284c7 100%) !important;
            border-radius: 14px !important;
            box-shadow: 0 10px 22px rgba(2, 132, 199, 0.22) !important;
        }

        #orders-list-container > div {
            border-left: 4px solid #0f766e !important;
            border-radius: 16px !important;
        }

        footer .bg-slate-900 {
            background: linear-gradient(180deg, #0f172a 0%, #0b1120 100%) !important;
            border-radius: 22px !important;
        }

        nav.fixed,
        body > nav {
            background: rgba(255, 255, 255, 0.98) !important;
            border-top: 1px solid var(--st-line) !important;
            box-shadow: 0 -8px 24px rgba(15, 23, 42, 0.08) !important;
            padding-bottom: env(safe-area-inset-bottom);
        }

        #sera-fab-support {
            position: fixed;
            right: 16px;
            bottom: 84px;
            z-index: 45;
            width: 52px;
            height: 52px;
            border-radius: 9999px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #0f766e 0%, #0284c7 100%);
            color: #fff;
            box-shadow: 0 10px 24px rgba(15, 118, 110, 0.34);
            text-decoration: none;
        }

        .sera-g-avatar {
            width: 100%;
            height: 100%;
            border-radius: 9999px;
            object-fit: cover;
        }

        #sera-profile-photo {
            width: 86px;
            height: 86px;
            border-radius: 9999px;
            object-fit: cover;
            margin: 0 auto 10px;
            display: block;
            border: 3px solid #fff;
            box-shadow: 0 8px 22px rgba(15, 23, 42, 0.16);
        }
    `;
    document.head.appendChild(style);

    if (!document.getElementById('sera-fab-support')) {
        const fab = document.createElement('a');
        fab.id = 'sera-fab-support';
        fab.href = 'https://t.me/amartopup';
        fab.target = '_blank';
        fab.rel = 'noopener';
        fab.title = 'Support';
        fab.innerHTML = '<i class="fa-solid fa-headset text-xl"></i>';
        document.body.appendChild(fab);
    }

    function applyGooglePhoto(user) {
        document.querySelectorAll('.sera-g-avatar, #sera-profile-photo').forEach(el => el.remove());
        const avatarText = document.getElementById('user-avatar-text');
        if (avatarText) avatarText.style.display = '';
        if (!user || !user.photoURL) return;

        const headerAvatar = document.getElementById('user-header-avatar');
        if (headerAvatar && avatarText) {
            const img = document.createElement('img');
            img.className = 'sera-g-avatar';
            img.referrerPolicy = 'no-referrer';
            img.alt = user.displayName || 'User';
            img.src = user.photoURL;
            img.onload = () => { avatarText.style.display = 'none'; };
            img.onerror = () => img.remove();
            headerAvatar.appendChild(img);
        }

        const profileBox = document.getElementById('auth-logged-in');
        if (profileBox) {
            const big = document.createElement('img');
            big.id = 'sera-profile-photo';
            big.referrerPolicy = 'no-referrer';
            big.alt = user.displayName || 'User';
            big.src = user.photoURL;
            big.onerror = () => big.remove();
            profileBox.prepend(big);
        }
    }

    if (typeof firebase !== 'undefined' && typeof firebase.auth === 'function') {
        firebase.auth().onAuthStateChanged(applyGooglePhoto);
    }
})();
