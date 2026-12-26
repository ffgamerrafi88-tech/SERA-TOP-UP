// ===== SERA TOP UP — App-Style Pro Theme (Original Palette, No Clone) =====
(function () {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@500;600;700;800&display=swap';
    document.head.appendChild(fontLink);

    const style = document.createElement('style');
    style.id = 'sera-app-theme';
    style.textContent = `
        :root {
            --brand-dark: #0f172a;
            --brand-teal: #0f766e;
            --brand-emerald: #059669;
            --surface-bg: #f3f6f8;
            --surface-card: #ffffff;
            --surface-line: #e2e8f0;
            --text-main: #0f172a;
            --text-sub: #64748b;
        }

        body {
            background: var(--surface-bg) !important;
            color: var(--text-main);
            font-family: 'Inter', 'Hind Siliguri', sans-serif !important;
            padding-bottom: 84px;
        }

        header {
            position: sticky;
            top: 0;
            z-index: 40;
            background: rgba(255, 255, 255, 0.95) !important;
            backdrop-filter: blur(12px);
            border-bottom: 1px solid var(--surface-line) !important;
            box-shadow: 0 4px 18px rgba(15, 23, 42, 0.05) !important;
        }

        #home-banner-container {
            background: linear-gradient(135deg, #0f172a 0%, #115e59 60%, #0d9488 100%) !important;
            border-radius: 20px !important;
            min-height: 168px;
            box-shadow: 0 14px 30px rgba(15, 23, 42, 0.16) !important;
            overflow: hidden;
        }

        #ff-categories-grid,
        #special-offers-grid,
        #others-categories-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
            gap: 0.65rem !important;
        }

        #ff-categories-grid > div,
        #special-offers-grid > div,
        #others-categories-grid > div {
            padding: 0.45rem !important;
            border-radius: 16px !important;
            border: 1px solid var(--surface-line) !important;
            box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
        }

        #ff-categories-grid h4,
        #special-offers-grid h4,
        #others-categories-grid h4 {
            font-size: 0.72rem !important;
            line-height: 1.25 !important;
        }

        #package-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 0.65rem !important;
        }

        #package-grid > div {
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            padding: 0.8rem 0.9rem !important;
            border-radius: 14px !important;
            background: #ffffff !important;
        }

        #package-grid > div span:last-child {
            margin-top: 0 !important;
            white-space: nowrap;
        }

        main .bg-white {
            border-radius: 18px !important;
            border: 1px solid var(--surface-line) !important;
            box-shadow: 0 6px 20px rgba(15, 23, 42, 0.04) !important;
        }

        main input:not([type="checkbox"]),
        main select,
        main textarea {
            background: #f8fafc !important;
            border: 1.5px solid #cbd5e1 !important;
            border-radius: 12px !important;
            padding: 0.8rem 0.95rem !important;
            color: var(--text-main) !important;
        }

        main input:focus,
        main select:focus,
        main textarea:focus {
            background: #ffffff !important;
            border-color: var(--brand-teal) !important;
            box-shadow: 0 0 0 4px rgba(15, 118, 110, 0.14) !important;
            outline: none !important;
        }

        button.bg-brand-500,
        button.bg-brand-600,
        #checkout-action-btn {
            background: linear-gradient(135deg, var(--brand-teal), var(--brand-emerald)) !important;
            border-radius: 12px !important;
            box-shadow: 0 8px 20px rgba(15, 118, 110, 0.22) !important;
        }

        #orders-list-container > div {
            border-left: 4px solid var(--brand-teal) !important;
        }

        footer .bg-slate-900 {
            background: linear-gradient(180deg, #0b132b 0%, #0f172a 100%) !important;
            border-radius: 22px !important;
        }

        nav.fixed,
        body > nav {
            background: rgba(255, 255, 255, 0.98) !important;
            border-top: 1px solid var(--surface-line) !important;
            box-shadow: 0 -8px 24px rgba(15, 23, 42, 0.08) !important;
            padding-bottom: env(safe-area-inset-bottom);
        }

        #sera-floating-support {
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
            background: linear-gradient(135deg, var(--brand-teal), var(--brand-emerald));
            color: #fff;
            box-shadow: 0 10px 24px rgba(15, 118, 110, 0.35);
            text-decoration: none;
        }

        .sera-g-avatar {
            width: 100%;
            height: 100%;
            border-radius: 9999px;
            object-fit: cover;
        }

        #sera-profile-photo {
            width: 84px;
            height: 84px;
            border-radius: 9999px;
            object-fit: cover;
            margin: 0 auto 10px;
            display: block;
            border: 3px solid #fff;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.14);
        }
    `;
    document.head.appendChild(style);

    if (!document.getElementById('sera-floating-support')) {
        const fab = document.createElement('a');
        fab.id = 'sera-floating-support';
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
