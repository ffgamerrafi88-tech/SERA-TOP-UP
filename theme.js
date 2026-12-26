// ===== SERA TOP UP ডিজাইন থিম (এই ফাইল সরালে আগের ডিজাইন ফিরে আসবে) =====
(function () {
    // নতুন ব্র্যান্ড রঙ
    tailwind.config = { theme: { extend: {
        colors: { brand: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 400: '#a78bfa', 500: '#8b5cf6', 600: '#6d28d9', 700: '#5b21b6' } },
        fontFamily: { sans: ['Hind Siliguri', 'sans-serif'] }
    } } };

    const css = document.createElement('style');
    css.textContent = `
    body{background:#f6f5fb !important}
    header{background:rgba(255,255,255,.9) !important;backdrop-filter:blur(12px);border:0 !important;box-shadow:0 4px 20px rgba(76,29,149,.08) !important}
    h1,h2,h3{letter-spacing:-.01em}
    main section .bg-white{border-radius:20px;border:1px solid #ece9f8;box-shadow:0 8px 24px rgba(76,29,149,.07)}
    main input:not([type=checkbox]),main select{border:1.5px solid #ddd8f0 !important;border-radius:14px !important;background:#fbfaff !important;padding-top:.8rem;padding-bottom:.8rem}
    main input:focus{border-color:#7c3aed !important;box-shadow:0 0 0 4px rgba(124,58,237,.15) !important;outline:0}
    main button.bg-brand-500,main button.bg-brand-600{background:linear-gradient(135deg,#6d28d9,#9333ea) !important;border-radius:14px;box-shadow:0 8px 18px rgba(109,40,217,.28)}
    main button:active,#view-details .cursor-pointer:active{transform:scale(.97)}
    #view-details .cursor-pointer{border-radius:16px;transition:.15s}
    #view-home img:not(#home-banner-img){border-radius:16px}
    #home-banner-container{background:linear-gradient(120deg,#2e1065,#6d28d9 60%,#c026d3) !important;border-radius:22px;min-height:160px;box-shadow:0 14px 30px rgba(76,29,149,.28)}
    body>nav,nav.fixed{border-radius:22px 22px 0 0;border:0 !important;box-shadow:0 -8px 26px rgba(76,29,149,.12) !important;padding-bottom:env(safe-area-inset-bottom)}
    .g-photo{width:100%;height:100%;border-radius:50%;object-fit:cover}
    #profile-photo{width:88px;height:88px;border-radius:50%;display:block;margin:0 auto;border:4px solid #fff;box-shadow:0 8px 22px rgba(76,29,149,.25)}
    `;
    document.head.appendChild(css);

    // Google অ্যাকাউন্টের আসল ছবি দেখানো
    firebase.auth().onAuthStateChanged(user => {
        document.querySelectorAll('.g-photo,#profile-photo').forEach(e => e.remove());
        const text = document.getElementById('user-avatar-text');
        if (text) text.style.display = '';
        if (!user || !user.photoURL) return;
        const make = () => {
            const img = document.createElement('img');
            img.referrerPolicy = 'no-referrer';
            img.src = user.photoURL;
            img.alt = '';
            return img;
        };
        const header = document.getElementById('user-header-avatar');
        if (header && text) {
            const small = make();
            small.className = 'g-photo';
            small.onload = () => { text.style.display = 'none'; };
            small.onerror = () => small.remove();
            header.appendChild(small);
        }
        const profile = document.getElementById('auth-logged-in');
        if (profile) {
            const big = make();
            big.id = 'profile-photo';
            big.onerror = () => big.remove();
            profile.prepend(big);
        }
    });
})();
