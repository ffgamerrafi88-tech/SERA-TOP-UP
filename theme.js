// ===== SERA TOP UP — Pro UI Theme (No external brand clone) =====
(function () {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@500;600;700;800&display=swap';
    document.head.appendChild(fontLink);

    const style = document.createElement('style');
    style.id = 'sera-pro-theme';
    style.textContent = `
        :root {
            --sera-bg: #f4f6f8;
            --sera-surface: #ffffff;
            --sera-ink: #0f172a;
            --sera-muted: #64748b;
            --sera-line: #e2e8f0;
            --sera-accent: #0f766e;
            --sera-accent-2: #059669;
            --sera-ring: rgba(15, 118, 110, 0.16);
        }

        body {
            background: var(--sera-bg) !important;
            color: var(--sera-ink);
            font-family: 'Inter', 'Hind Siliguri', sans-serif !important;
            -webkit-font-smoothing: antialiased;
        }

        header {
            background: rgba(255, 255, 255, 0.92) !important;
            backdrop-filter: blur(14px);
            border-bottom: 1px solid var(--sera-line) !important;
            box-shadow: 0 2px 12px rgba(15, 23, 42, 0.04) !important;
        }

        #home-banner-container {
            background: linear-gradient(135deg, #0f172a 0%, #134e4a 58%, #0f766e 100%) !important;
            border-radius: 20px !important;
            border: 1px solid rgba(255, 255, 255, 0.12);
            box-shadow: 0 14px 32px rgba(15, 23, 42, 0.16) !important;
            overflow: hidden;
        }

        main .bg-white {
            border-radius: 18px !important;
            border: 1px solid var(--sera-line) !important;
            box-shadow: 0 4px 18px rgba(15, 23, 42, 0.04) !important;
        }

        #ff-categories-grid > div,
        #special-offers-grid > div,
        #others-categories-grid > div {
            transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
        }

        #ff-categories-grid > div:hover,
        #special-offers-grid > div:hover,
        #others-categories-grid > div:hover {
            transform: translateY(-3px);
            border-color: #99f6e4 !important;
            box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08) !important;
        }

        #view-home img:not(#home-banner-img),
        #detail-category-img {
            border-radius: 14px !important;
        }

        main input:not([type="checkbox"]),
        main select,
        main textarea {
            background: #f8fafc !important;
            border: 1.5px solid #cbd5e1 !important;
            border-radius: 12px !important;
            padding: 0.78rem 0.95rem !important;
            font-size: 0.92rem !important;
            color: var(--sera-ink) !important;
            transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
        }

        main input:focus,
        main select:focus,
        main textarea:focus {
            background: #ffffff !important;
            border-color: var(--sera-accent) !important;
            box-shadow: 0 0 0 4px var(--sera-ring) !important;
            outline: none !important;
        }

        #package-grid > div {
            border-radius: 14px !important;
            transition: transform 0.14s ease, border-color 0.14s ease, background 0.14s ease;
        }

        #package-grid > div:active,
        main button:active {
            transform: scale(0.98);
        }

        button.bg-brand-500,
        button.bg-brand-600,
        #checkout-action-btn {
            background: linear-gradient(135deg, var(--sera-accent), var(--sera-accent-2)) !important;
            border-radius: 12px !important;
            box-shadow: 0 8px 20px rgba(15, 118, 110, 0.22) !important;
        }

        nav.fixed,
        body > nav {
            background: rgba(255, 255, 255, 0.96) !important;
            backdrop-filter: blur(12px);
            border-top: 1px solid var(--sera-line) !important;
            box-shadow: 0 -6px 24px rgba(15, 23, 42, 0.06) !important;
            padding-bottom: env(safe-area-inset-bottom);
        }

        .sera-google-avatar {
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
            border: 3px solid #ffffff;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.14);
        }
    `;
    document.head.appendChild(style);

    function applyGooglePhoto(user) {
        document.querySelectorAll('.sera-google-avatar, #sera-profile-photo').forEach(el => el.remove());
        const avatarText = document.getElementById('user-avatar-text');
        if (avatarText) avatarText.style.display = '';

        if (!user || !user.photoURL) return;

        const headerAvatar = document.getElementById('user-header-avatar');
        if (headerAvatar && avatarText) {
            const img = document.createElement('img');
            img.className = 'sera-google-avatar';
            img.referrerPolicy = 'no-referrer';
            img.alt = user.displayName || 'Profile';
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
            big.alt = user.displayName || 'Profile';
            big.src = user.photoURL;
            big.onerror = () => big.remove();
            profileBox.prepend(big);
        }
    }

    if (typeof firebase !== 'undefined' && typeof firebase.auth === 'function') {
        firebase.auth().onAuthStateChanged(applyGooglePhoto);
    }
})();
