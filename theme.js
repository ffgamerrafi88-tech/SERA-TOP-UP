// ===== SERA TOP UP — Safe UI Shell (Zero Auth/Logic Override) =====
(function () {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';
    document.head.appendChild(fontLink);

    const style = document.createElement('style');
    style.id = 'sera-shell-css';
    style.textContent = `
        :root {
            --sera-bg: #f3f6fb;
            --sera-surface: #ffffff;
            --sera-ink: #0f172a;
            --sera-muted: #64748b;
            --sera-line: #e2e8f0;
            --sera-primary: #0f766e;
            --sera-accent: #0284c7;
            --sera-navy: #0b132b;
        }

        body {
            background: var(--sera-bg) !important;
            color: var(--sera-ink);
            font-family: 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif !important;
            padding-bottom: 92px;
        }

        header {
            position: sticky;
            top: 0;
            z-index: 40;
            background: rgba(255, 255, 255, 0.97) !important;
            backdrop-filter: blur(12px);
            border-bottom: 1px solid var(--sera-line) !important;
            box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05) !important;
        }

        #sera-notice-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            background: linear-gradient(90deg, #0f172a 0%, #0f766e 100%);
            color: #fff;
            padding: 9px 14px;
            border-radius: 14px;
            font-size: 12px;
            font-weight: 600;
            margin-bottom: 12px;
            box-shadow: 0 6px 18px rgba(15, 23, 42, 0.12);
        }

        #sera-notice-bar .badge {
            background: #ffffff;
            color: #0f766e;
            font-size: 10px;
            font-weight: 800;
            padding: 2px 8px;
            border-radius: 999px;
            white-space: nowrap;
        }

        #home-banner-container {
            background: linear-gradient(130deg, #0b132b 0%, #164e63 55%, #0f766e 100%) !important;
            border-radius: 20px !important;
            min-height: 170px;
            overflow: hidden;
            box-shadow: 0 14px 28px rgba(15, 23, 42, 0.16) !important;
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
            border: 1px solid #e2e8f0 !important;
            background: #fff !important;
            box-shadow: 0 6px 14px rgba(15, 23, 42, 0.05) !important;
        }

        #ff-categories-grid .aspect-square,
        #special-offers-grid .aspect-square,
        #others-categories-grid .aspect-square {
            aspect-ratio: 1 / 1.08 !important;
            margin-bottom: 6px !important;
            border-radius: 12px !important;
        }

        #ff-categories-grid h4,
        #special-offers-grid h4,
        #others-categories-grid h4 {
            font-size: 11.5px !important;
            line-height: 1.25 !important;
            font-weight: 700 !important;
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
            padding: 13px 14px !important;
            border-radius: 14px !important;
            background: #fff !important;
        }

        #package-grid > div span:last-child {
            margin-top: 0 !important;
            white-space: nowrap;
        }

        main input:not([type="checkbox"]),
        main select,
        main textarea {
            background: #f8fafc !important;
            border: 1.5px solid #cbd5e1 !important;
            border-radius: 13px !important;
            padding: 12px 14px !important;
        }

        main input:focus,
        main select:focus,
        main textarea:focus {
            background: #fff !important;
            border-color: var(--sera-primary) !important;
            box-shadow: 0 0 0 4px rgba(15, 118, 110, 0.14) !important;
            outline: none !important;
        }

        button.bg-brand-500,
        button.bg-brand-600,
        #checkout-action-btn {
            background: linear-gradient(135deg, #0f766e 0%, #0284c7 100%) !important;
            border-radius: 14px !important;
            box-shadow: 0 10px 20px rgba(2, 132, 199, 0.22) !important;
        }

        .sera-order-card {
            background: #fff !important;
            border: 1px solid #e2e8f0 !important;
            border-left: 4px solid #0f766e !important;
            border-radius: 18px !important;
            padding: 14px !important;
            box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05) !important;
        }

        .sera-order-meta {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
            padding: 10px 0;
            margin: 8px 0;
            border-top: 1px dashed #e2e8f0;
            border-bottom: 1px dashed #e2e8f0;
            font-size: 11.5px;
        }

        .sera-order-row {
            display: flex;
            justify-content: space-between;
            font-size: 12.5px;
            padding: 3px 0;
        }

        #sera-rank-card {
            margin-top: 14px;
            background: #fff;
            border: 1px solid #e2e8f0;
            border-radius: 18px;
            padding: 16px;
            box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05);
        }

        .sera-tier-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px 12px;
            border-radius: 14px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            margin-top: 8px;
            font-size: 12.5px;
        }

        .sera-tier-badge {
            background: #ccfbf1;
            color: #0f766e;
            font-weight: 700;
            font-size: 11px;
            padding: 3px 9px;
            border-radius: 999px;
        }

        #sera-drawer-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.45);
            z-index: 60;
            display: none;
        }

        #sera-drawer {
            position: fixed;
            top: 0;
            right: -300px;
            width: 280px;
            max-width: 82vw;
            height: 100%;
            background: #fff;
            z-index: 70;
            transition: right 0.22s ease;
            padding: 20px 16px;
            box-shadow: -12px 0 32px rgba(15, 23, 42, 0.18);
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        #sera-drawer.open { right: 0; }
        #sera-drawer-backdrop.open { display: block; }

        .sera-drawer-btn {
            display: flex;
            align-items: center;
            gap: 10px;
            width: 100%;
            text-align: left;
            padding: 11px 12px;
            border-radius: 12px;
            font-weight: 700;
            font-size: 13.5px;
            color: #0f172a;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
        }

        #sera-fab {
            position: fixed;
            right: 16px;
            bottom: 84px;
            z-index: 45;
            width: 52px;
            height: 52px;
            border-radius: 9999px;
            background: linear-gradient(135deg, #0f766e 0%, #0284c7 100%);
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 10px 24px rgba(15, 118, 110, 0.35);
            text-decoration: none;
        }

        footer .bg-slate-900 {
            background: linear-gradient(180deg, #0b132b 0%, #0f172a 100%) !important;
            border-radius: 22px !important;
        }

        nav.fixed, body > nav {
            background: rgba(255, 255, 255, 0.98) !important;
            border-top: 1px solid #e2e8f0 !important;
            box-shadow: 0 -8px 24px rgba(15, 23, 42, 0.08) !important;
            padding-bottom: env(safe-area-inset-bottom);
        }
    `;
    document.head.appendChild(style);

    function mountNotice() {
        const home = document.getElementById('view-home');
        if (!home || document.getElementById('sera-notice-bar')) return;
        const bar = document.createElement('div');
        bar.id = 'sera-notice-bar';
        bar.innerHTML = `
            <span class="badge">NOTICE</span>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">সঠিক UID ও TrxID দিয়ে অর্ডার করুন। সমস্যা হলে সাপোর্টে যোগাযোগ করুন।</span>
            <button type="button" onclick="this.parentElement.remove()" style="font-weight:800;padding:0 4px;">✕</button>
        `;
        home.prepend(bar);
    }

    function enhanceOrders() {
        const list = document.getElementById('orders-list-container');
        if (!list) return;
        list.querySelectorAll(':scope > div').forEach(card => {
            if (card.dataset.seraEnhanced) return;
            const text = card.innerText || '';
            if (!text.includes('Order #')) return;
            card.classList.add('sera-order-card');
            card.dataset.seraEnhanced = '1';
        });
    }

    function mountRankSection() {
        const profile = document.getElementById('auth-logged-in');
        if (!profile || document.getElementById('sera-rank-card')) return;
        const spendText = (document.getElementById('user-total-spend')?.innerText || '0').replace(/[^0-9]/g, '');
        const spend = Number(spendText) || 0;
        const tiers = [
            ['Bronze', 0],
            ['Silver', 500],
            ['Gold', 2000],
            ['Platinum', 5000]
        ];
        const card = document.createElement('div');
        card.id = 'sera-rank-card';
        card.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="font-size:13px;letter-spacing:.04em;color:#0f766e;">MEMBER JOURNEY</strong>
                <span style="font-size:12px;font-weight:700;color:#475569;">Spend: ৳${spend}</span>
            </div>
            ${tiers.map(([name, min]) => `
                <div class="sera-tier-item">
                    <div><strong>${name}</strong><div style="font-size:11px;color:#64748b;">৳${min}+</div></div>
                    <span class="sera-tier-badge">${spend >= min ? '✓ Unlocked' : 'Locked'}</span>
                </div>
            `).join('')}
        `;
        profile.appendChild(card);
    }

    function mountDrawerAndFab() {
        if (!document.getElementById('sera-drawer-backdrop')) {
            const backdrop = document.createElement('div');
            backdrop.id = 'sera-drawer-backdrop';
            const drawer = document.createElement('aside');
            drawer.id = 'sera-drawer';
            drawer.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #e2e8f0;">
                    <strong style="font-size:15px;color:#0f172a;">SERA TOP UP</strong>
                    <button type="button" id="sera-drawer-close" style="font-size:18px;font-weight:800;">✕</button>
                </div>
                <button type="button" class="sera-drawer-btn" data-nav="home"><i class="fa-solid fa-house"></i> Home</button>
                <button type="button" class="sera-drawer-btn" data-nav="orders"><i class="fa-solid fa-box"></i> My Orders</button>
                <button type="button" class="sera-drawer-btn" data-nav="addmoney"><i class="fa-solid fa-wallet"></i> Add Money</button>
                <button type="button" class="sera-drawer-btn" data-nav="profile"><i class="fa-solid fa-user"></i> My Account</button>
                <a class="sera-drawer-btn" href="https://t.me/amartopup" target="_blank" rel="noopener"><i class="fa-brands fa-telegram"></i> Support</a>
            `;
            document.body.append(backdrop, drawer);

            const closeDrawer = () => {
                drawer.classList.remove('open');
                backdrop.classList.remove('open');
            };
            backdrop.addEventListener('click', closeDrawer);
            drawer.querySelector('#sera-drawer-close').addEventListener('click', closeDrawer);
            drawer.querySelectorAll('[data-nav]').forEach(btn => {
                btn.addEventListener('click', () => {
                    closeDrawer();
                    if (typeof window.navTo === 'function') window.navTo(btn.dataset.nav, true);
                });
            });

            const headerAvatar = document.getElementById('user-header-avatar');
            if (headerAvatar && !headerAvatar.dataset.seraDrawerBound) {
                headerAvatar.dataset.seraDrawerBound = '1';
                headerAvatar.style.cursor = 'pointer';
                headerAvatar.addEventListener('click', (e) => {
                    const isProfileView = document.getElementById('view-profile') && !document.getElementById('view-profile').classList.contains('hidden');
                    if (isProfileView) {
                        e.stopPropagation();
                        drawer.classList.add('open');
                        backdrop.classList.add('open');
                    }
                });
            }
        }

        if (!document.getElementById('sera-fab')) {
            const fab = document.createElement('a');
            fab.id = 'sera-fab';
            fab.href = 'https://t.me/amartopup';
            fab.target = '_blank';
            fab.rel = 'noopener';
            fab.title = 'Support';
            fab.innerHTML = '<i class="fa-solid fa-headset text-xl"></i>';
            document.body.appendChild(fab);
        }
    }

    const run = () => {
        mountNotice();
        enhanceOrders();
        mountRankSection();
        mountDrawerAndFab();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }

    const obs = new MutationObserver(() => {
        mountNotice();
        enhanceOrders();
        mountRankSection();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
})();
