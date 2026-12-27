// ===== SERA TOP UP ডিজাইন v3 (index.html থেকে লাইনটা মুছলে আগের ডিজাইন ফিরবে) =====
(function () {
tailwind.config = { theme: { extend: { colors: { brand: { 50:'#f0fdfa',100:'#ccfbf1',200:'#99f6e4',400:'#2dd4bf',500:'#0d9488',600:'#0f766e',700:'#115e59' } }, fontFamily: { sans: ['Noto Sans Bengali','Inter','Hind Siliguri','sans-serif'] } } } };

const css = document.createElement('style');
css.textContent = `
body{background:#f4f6f8!important}
header{box-shadow:0 4px 18px rgba(15,23,42,.1)!important;border:0!important}
#home-banner-container{aspect-ratio:2/1;border-radius:18px;background:linear-gradient(120deg,#0f172a,#0d9488)!important;padding:20px}
#view-home h2,#view-home h3{font-size:22px;font-weight:700;text-transform:uppercase;border-left:5px solid #0d9488;border-radius:3px;padding-left:10px}
#view-home :has(>.group){display:grid!important;grid-template-columns:repeat(3,1fr);gap:10px}
#view-home .group{padding:0!important;overflow:hidden;border-radius:16px!important;text-align:center;border:1px solid #ccfbf1!important;border-bottom:4px solid #99f6e4!important}
#view-home .group>div:first-child{margin:0;border-radius:0}
#view-home .group h4{font-size:12px;line-height:1.3;padding:8px 4px}
#view-home .group p{display:none}
#view-details>div,#view-addmoney>div{border-radius:18px;box-shadow:0 8px 22px rgba(15,23,42,.07)}
#package-grid{gap:10px}
#package-grid>div{flex-direction:row!important;align-items:center;gap:8px;min-height:64px;padding:10px!important;border-radius:10px!important;background:#fff!important;border:1.5px solid #e2e8f0!important}
#package-grid>div:before{content:'';flex:none;width:18px;height:18px;border-radius:50%;background:#cbd5e1}
#package-grid>div span{margin:0!important}
#package-grid>div span:last-child{margin-left:auto!important;color:#d97706;white-space:nowrap}
#package-grid>div[class*=" border-brand-500"]{border-color:#0d9488!important;background:#f0fdfa!important}
#package-grid>div[class*=" border-brand-500"]:before{background:#0d9488;box-shadow:inset 0 0 0 4px #fff,0 0 0 2px #0d9488}
#pay-type-wallet,#pay-type-instant{min-height:120px;justify-content:center;border-radius:18px}
main input{border-radius:12px!important;border:1.5px solid #99f6e4!important}
#checkout-action-btn{background:#0f766e!important;border-radius:10px;padding:16px;font-size:16px}
.sx{background:#fff;border-radius:22px;padding:18px;box-shadow:0 8px 24px rgba(15,23,42,.08)}
.sx-row{display:flex;justify-content:space-between;gap:10px;padding:7px 0;color:#6b7280}
.sx-row b{color:#111827;text-align:right;word-break:break-all}
.sx-pill{padding:4px 12px;border-radius:99px;font-size:12px;font-weight:700}
.sx-av{width:96px;height:96px;border-radius:50%;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;background:#0f766e;color:#fff;font-size:38px;font-weight:700;overflow:hidden;border:4px solid #fff;box-shadow:0 8px 20px rgba(15,23,42,.3)}
.sx-av img,#user-header-avatar img{width:100%;height:100%;object-fit:cover;border-radius:50%}
.sx-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.sx-btn{display:block;width:100%;padding:13px;border-radius:12px;font-weight:700;background:linear-gradient(90deg,#0f172a,#0d9488);color:#fff}
`;
document.head.appendChild(css);

const ic = n => `<span class="sx-ic"><i class="fa-solid fa-${n}"></i></span>`;
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const mine = () => currentUser ? ordersList.filter(o => String(o.userEmail).toLowerCase() === currentUser.email.toLowerCase()) : [];
const photo = () => { const u = firebase.auth().currentUser; return u && u.photoURL; };
const img = () => `<img referrerpolicy="no-referrer" src="${esc(photo())}" alt="">`;

// My Orders কার্ড
const baseOrders = renderOrdersList;
renderOrdersList = function () {
    baseOrders();
    const box = document.getElementById('orders-list-container');
    if (!box || !mine().length) return;
    box.innerHTML = mine().map(o => {
        const color = o.status === 'Completed' ? ['#dcfce7;color:#15803d','check'] : o.status === 'Cancelled' ? ['#fee2e2;color:#b91c1c','xmark'] : ['#fef3c7;color:#b45309','clock'];
        const d = String(o.date).match(/^(\d+)\/(\d+)\/(\d+),?\s*(.*)$/); // মাস/দিন/বছর -> দিন-মাস-বছর
        const date = d ? `${d[2].padStart(2,'0')}-${d[1].padStart(2,'0')}-${d[3]}` : o.date;
        const time = d ? d[4] : '';
        const line = (i, label, value) => `<div class="sx-line">${ic(i)}<span>${label}</span><b>${esc(value)}</b></div>`;
        return `<div class="sx sx-order">
        <div class="sx-head">${ic('cube')}<b>Order #${esc(o.serial)}</b><span class="sx-pill" style="background:${color[0]}"><i class="fa-solid fa-${color[1]}"></i> ${esc(o.status)}</span></div>
        <div class="sx-head sx-date">${ic('calendar-days')}<div><small>Order Date</small><b>${esc(date)}</b><small>${esc(time)}</small></div></div>
        ${line('box','Package',o.package)}${line('credit-card','Total Price','৳' + o.price)}${line('user','Player ID',o.playerId)}</div>`;
    }).join('');
};

// প্রোফাইল পেজ
function drawProfile() {
    const header = document.getElementById('user-header-avatar');
    if (header) {
        header.querySelectorAll('img').forEach(e => e.remove());
        const text = document.getElementById('user-avatar-text');
        text.style.display = '';
        if (currentUser && photo()) { header.insertAdjacentHTML('beforeend', img()); text.style.display = 'none'; }
    }
    const area = document.getElementById('auth-logged-in');
    if (!area || !currentUser) return;
    let card = document.getElementById('sx-profile');
    if (!card) {
        [...area.children].forEach(c => c.style.display = 'none');
        card = document.createElement('div');
        card.id = 'sx-profile';
        area.appendChild(card);
    }
    const spend = mine().filter(o => o.status !== 'Cancelled').reduce((s, o) => s + Number(o.price), 0);
    const tile = (i, label, value) => `<div class="sx">${ic(i)}<div><small>${label}</small><br><b style="font-size:17px">${value}</b></div></div>`;
    const info = (i, label, value) => `<div class="sx-info">${ic(i)}<div><small>${label}</small><b>${esc(value)}</b></div></div>`;
    const user = firebase.auth().currentUser;
    card.innerHTML = `
    <div class="sx" style="text-align:center">
        <div class="sx-av">${photo() ? img() : esc(currentUser.name[0])}</div>
        <b style="font-size:24px">${esc(currentUser.name)}</b>
        <div style="color:#6b7280"><i class="fa-solid fa-circle-check" style="color:#0d9488"></i> Verified Account</div>
        <div class="sx" style="margin-top:14px;text-align:left"><small>Wallet Balance</small><div style="font-size:32px;font-weight:700;white-space:nowrap">৳ ${esc(currentUser.balance || 0)}</div>
        <button class="sx-btn" onclick="navTo('addmoney',true)">Add Money</button></div>
    </div>
    <div class="sx-grid" style="margin:12px 0">${tile('clipboard-list','TOTAL ORDERS', mine().length)}${tile('sack-dollar','TOTAL SPEND','৳' + spend)}<div style="grid-column:1/-1">${tile('wallet','BALANCE','৳' + esc(currentUser.balance || 0))}</div></div>
    <div class="sx"><div class="sx-kicker">ACCOUNT</div><b style="font-size:20px">User Information</b>
    ${info('user','NAME', currentUser.name)}${info('phone','PHONE', (user && user.phoneNumber) || 'Not added')}${info('envelope','EMAIL', currentUser.email)}${info('id-card','USER ID', currentUser.userId)}</div>
    <div class="sx" style="margin-top:12px"><button class="sx-btn" onclick="navTo('orders',true)"><i class="fa-solid fa-box"></i> My Orders</button>
    <button class="sx-btn" style="margin-top:10px" onclick="navTo('home',true)"><i class="fa-solid fa-bag-shopping"></i> Order Now</button></div>`;
}
const baseProfile = checkProfileState;
checkProfileState = function () { baseProfile(); drawProfile(); };
firebase.auth().onAuthStateChanged(() => { checkProfileState(); renderOrdersList(); });

// ===== ফন্ট, নোটিশ, Add Money, নিচের মেনু, সাইড মেনু =====
const font = document.createElement('link');
font.rel = 'stylesheet';
font.href = 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap';
document.head.appendChild(font);
css.textContent += `
body,button,input,select,textarea,h1,h2,h3,h4{font-family:'Noto Sans Bengali','Inter','Hind Siliguri',sans-serif!important}
.sx-notice{display:flex;align-items:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;margin-bottom:12px}
.sx-notice b{background:#0f766e;color:#fff;padding:12px 14px;font-size:13px;z-index:1}
.sx-notice span{white-space:nowrap;animation:sx-run 16s linear infinite;font-size:13px}
@keyframes sx-run{from{transform:translateX(100vw)}to{transform:translateX(-100%)}}
.sx-hero{background:linear-gradient(135deg,#0f172a,#0f766e);color:#fff;border-radius:22px;padding:26px}
.sx-hero h2{font-size:28px;font-weight:800;margin:10px 0 6px}
.sx-trust{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;font-size:12px}
.sx-bar{display:grid!important;grid-template-columns:repeat(5,1fr);align-items:end;width:100%}
#nav-btn-addmoney i{display:flex;align-items:center;justify-content:center;width:54px;height:54px;margin-top:-30px;border-radius:50%;background:#0f766e;color:#fff;border:5px solid #fff;box-shadow:0 8px 18px rgba(15,118,110,.4);font-size:22px}
#sx-drawer{position:fixed;inset:0;z-index:60;background:rgba(15,23,42,.5);display:none}
#sx-drawer>div{position:absolute;right:0;top:0;bottom:0;width:72%;max-width:320px;background:#fff;padding:20px;overflow:auto}
#sx-drawer button{display:block;width:100%;text-align:left;padding:15px 4px;font-weight:600;border-bottom:1px solid #f1f5f9}
`;

const home = document.getElementById('view-home');
if (home) home.insertAdjacentHTML('afterbegin', '<div class="sx-notice"><b>NOTICE</b><div style="overflow:hidden;flex:1"><span style="display:inline-block">সঠিক Player ID দিয়ে অর্ডার করুন। পেমেন্টের পর TrxID যত্ন করে রাখুন।</span></div></div>');

const add = document.getElementById('view-addmoney');
if (add) {
    add.insertAdjacentHTML('afterbegin', '<div class="sx-hero"><small><i class="fa-solid fa-bolt"></i> INSTANT &amp; SECURE</small><h2>Add Money</h2><p>ওয়ালেটে টাকা রাখুন, দ্রুত অর্ডার করুন।</p></div>');
    add.insertAdjacentHTML('beforeend', '<div class="sx sx-trust"><div><span class="sx-ic"><i class="fa-solid fa-bolt"></i></span><br><b>দ্রুত</b></div><div><span class="sx-ic"><i class="fa-solid fa-lock"></i></span><br><b>যাচাই করে যোগ</b></div><div><span class="sx-ic"><i class="fa-solid fa-headset"></i></span><br><b>সাপোর্ট</b></div></div>');
}

// নিচের মেনু: মাঝে Add Money, পাশে Support
const account = document.getElementById('nav-btn-profile');
const tg = document.querySelector('a[href*="t.me"]');
if (account) {
    account.parentElement.classList.add('sx-bar');
    const support = document.createElement('button');
    support.className = 'flex flex-col items-center gap-1';
    support.innerHTML = '<i class="fa-solid fa-headset text-lg"></i><span class="text-[11px] font-semibold">Support</span>';
    support.onclick = () => tg && window.open(tg.href, '_blank');
    account.before(support);
}

// প্রোফাইল ছবিতে চাপলে সাইড মেনু
const drawer = document.createElement('div');
drawer.id = 'sx-drawer';
document.body.appendChild(drawer);
drawer.onclick = () => { drawer.style.display = 'none'; };
const avatar = document.getElementById('user-header-avatar');
if (avatar) avatar.addEventListener('click', e => {
    if (!currentUser) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    drawer.innerHTML = `<div><b style="font-size:20px">Hi, ${esc(currentUser.name)}</b><br><small>${esc(currentUser.email)}</small>
        <button onclick="navTo('profile',true)">${ic('user')} My Account</button>
        <button onclick="navTo('orders',true)">${ic('box')} My Orders</button>
        <button onclick="navTo('addmoney',true)">${ic('wallet')} Add Money</button>
        <button onclick="promptLogoutConfirmation()">${ic('power-off')} Logout</button></div>`;
    drawer.style.display = 'block';
}, true);

// ===== v4: ৳ চিহ্ন, ব্যালেন্স, প্যাকেজ, ফুটার, লগইন =====
const taka = document.createElement('link');
taka.rel = 'stylesheet';
taka.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@500;700&text=%E0%A7%B3';
document.head.appendChild(taka);
css.textContent += `
header span,header div{font-family:'Noto Sans Bengali','Inter','Hind Siliguri',sans-serif}
#header-wallet-balance{white-space:nowrap}
header p{font-size:10px!important;line-height:1.4}
#view-details>div{padding:12px!important}
#package-grid{gap:8px}
#package-grid>div{min-width:0;gap:5px!important;min-height:56px;padding:8px 6px!important}
#package-grid>div:before{width:14px!important;height:14px!important}
#package-grid>div span{font-size:12px!important;line-height:1.3;min-width:0}
#package-grid>div span:last-child{font-size:11.5px!important;flex:none}
.sx-ic{display:inline-flex;flex:none;align-items:center;justify-content:center;width:38px;height:38px;border-radius:12px;background:#f0fdfa;color:#0f766e}
.sx-order{margin-bottom:14px;font-size:14px}
.sx-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.sx-head .sx-pill{margin-left:auto;white-space:nowrap}
.sx-date{border-bottom:1px solid #e2e8f0;padding-bottom:12px}
.sx-date small{display:block;color:#6b7280;font-size:11px}
.sx-line{display:flex;align-items:center;gap:10px;padding:4px 0;color:#6b7280}
.sx-line b{margin-left:auto;color:#111827;text-align:right;word-break:break-word;min-width:0}
.sx-grid .sx{display:flex;align-items:center;gap:8px;padding:12px}
.sx-grid small{color:#6b7280;font-size:11px}
.sx-kicker{color:#0f766e;font-weight:700;letter-spacing:2px;font-size:12px}
.sx-info{display:flex;align-items:center;gap:14px;margin-top:12px;padding:14px;border-radius:16px;box-shadow:0 4px 14px rgba(15,23,42,.08)}
.sx-info small{display:block;color:#64748b}
.sx-info b{word-break:break-all}
#sx-drawer button .sx-ic{margin-right:10px}
.sx-login{animation:sx-in .35s ease}
@keyframes sx-in{from{opacity:0;transform:translateY(14px)}}
.sx-google{display:flex;align-items:center;gap:14px;width:100%;padding:12px;border:1.5px solid #99f6e4;border-radius:16px;background:#fff;text-align:left;margin:14px 0}
`;

// ফুটারের লেখা সাদা
css.textContent += 'footer p,footer span,footer a,footer div{color:#fff!important}';

// লগইন পেজ
const gbtn = document.querySelector('button[onclick="loginWithGoogle()"]');
if (gbtn) {
    const wrap = gbtn.parentElement;
    [...wrap.children].forEach(c => c.style.display = 'none');
    wrap.insertAdjacentHTML('beforeend', `<div class="sx-login">
    <div class="sx-kicker">SECURE ACCOUNT ACCESS</div>
    <div style="font-size:34px;font-weight:800;line-height:1.15;margin:8px 0">Welcome<br><span style="color:#0f766e">Back</span></div>
    <div style="color:#64748b">Fast, secure and simple access to your account.</div>
    <div class="sx-info">${ic('shield-halved')}<div><b>Sign in to continue</b><small>Access your account securely</small></div></div>
    <button type="button" class="sx-google" onclick="loginWithGoogle()">
    <svg width="30" height="30" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.800 2.4 30.300 0 24 0 14.600 0 6.500 5.4 2.600 13.200l7.900 6.200C12.400 13.700 17.700 9.5 24 9.500z"/><path fill="#4285F4" d="M47 24.5c0-1.600-.100-3.100-.4-4.500H24v9h13c-.6 3-2.300 5.500-4.800 7.200l7.700 6C44.400 38 47 31.900 47 24.500z"/><path fill="#FBBC05" d="M10.500 28.600c-.5-1.400-.8-3-.8-4.600s.3-3.200.8-4.600l-7.900-6.200C1 16.500 0 20.100 0 24s1 7.5 2.600 10.800z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.2-13.500-9.900l-7.900 6.200C6.500 42.600 14.600 48 24 48z"/></svg>
    <div><b>Continue with Google</b><br><small style="color:#64748b">Quick and secure sign in</small></div><i class="fa-solid fa-arrow-right" style="margin-left:auto;color:#0f766e"></i></button>
    <div class="sx-trust" style="margin-top:8px"><div>${ic('bolt')}<br><b>Fast</b></div><div>${ic('check')}<br><b>Secure</b></div><div>${ic('heart')}<br><b>Trusted</b></div></div></div>`);
}

// ===== v5: ফুটার, অ্যাডমিন বাটন, ক্যাটাগরি বক্স, ওয়ালেট, UID, পেমেন্ট ছবি =====
css.textContent += `
body:has(footer),body:has(footer) main{padding-bottom:0!important}
footer{max-width:none!important;margin:28px calc(50% - 50vw) 0!important;padding:0!important}
footer>div{border-radius:0!important;border:0!important;padding:32px 24px 125px!important}
button[onclick="openAdminAuth()"],button[onclick="openAdminAuth()"] i{color:#fff!important}
#view-home .group h4{height:46px;display:flex;align-items:center;justify-content:center;text-align:center;margin:0!important;padding:4px!important}
#view-addmoney span{white-space:nowrap}
#view-addmoney h2:not(.sx-hero h2),#view-addmoney h3{font-size:17px}
.sx-wallet{display:flex!important;align-items:center;gap:8px;height:42px;padding:0 16px!important;border:0!important;border-radius:99px!important;background:linear-gradient(135deg,#0f766e,#14b8a6)!important;box-shadow:0 6px 14px rgba(15,118,110,.35);white-space:nowrap}
.sx-wallet *{color:#fff!important}
.sx-wallet>i:first-child{font-size:18px}
#header-wallet-balance{font-size:15px!important;font-weight:700!important}
.sx-pay{display:block;width:100%;height:92px;object-fit:contain;background:#fff;border-radius:12px}
#pay-type-wallet,#pay-type-instant{padding:8px!important;background:#fff!important}
#pay-type-instant[class*=" border-brand-500"],#pay-type-wallet[class*=" border-brand-600"]{box-shadow:0 0 0 3px rgba(13,148,136,.25)!important}
`;

// উপরের ওয়ালেট
const bal = document.getElementById('header-wallet-balance');
if (bal) {
    const pill = bal.parentElement;
    pill.classList.add('sx-wallet');
    [...pill.children].forEach(c => { if (c !== bal && /plus/.test(c.outerHTML)) c.style.display = 'none'; });
}

// পেমেন্ট বক্সের ছবি (ছবি না পাওয়া গেলে আগের ডিজাইন থাকবে)
[['pay-type-wallet','https://i.ibb.co/m3L81pN/1798377969904.jpg','Wallet Pay'],['pay-type-instant','https://admin.itzbazar.com/notices/1760383318_autopay.png','Instant Pay']].forEach(([id, file, label]) => {
    const box = document.getElementById(id);
    if (!box) return;
    const pic = new Image();
    pic.referrerPolicy = 'no-referrer';
    pic.onload = () => {
        [...box.children].forEach(c => c.style.display = 'none');
        pic.className = 'sx-pay';
        box.append(pic);
        box.insertAdjacentHTML('beforeend', `<b style="font-size:13px">${label}</b>`);
        const money = box.querySelector('#wallet-card-balance');
        if (money) { box.append(money); money.style.display = ''; }
    };
    pic.alt = label;
    pic.src = file;
});

// প্যাকেজ সেকশনে নতুন করে ঢুকলে UID ও নাম মুছে যাবে
const uid = document.getElementById('player-id-input');
const nameBtn = document.getElementById('check-player-btn');
if (uid && nameBtn) {
    const clean = { html: nameBtn.innerHTML, cls: nameBtn.className };
    const reset = () => { nameBtn.innerHTML = clean.html; nameBtn.className = clean.cls; };
    uid.autocomplete = 'off';
    const baseOpen = openCategory;
    openCategory = function (name) { uid.value = ''; reset(); return baseOpen(name); };
    const baseNav = navTo;
    navTo = function (...args) { uid.value = ''; reset(); return baseNav.apply(this, args); };
    const baseCheck = checkPlayerName;
    checkPlayerName = async function () {
        const asked = uid.value;
        const job = baseCheck();
        nameBtn.innerHTML = nameBtn.innerHTML.replace('প্রসেসিং', 'Processing');
        await job;
        if (uid.value !== asked) reset();
    };
}

// ===== ওয়ালেট পিল: আউটলাইন আইকন, + ছাড়া, সংখ্যার পাশেই ৳ =====
const money = document.getElementById('header-wallet-balance');
if (money) {
    const pill = money.parentElement;
    [...pill.children].forEach(c => { if (c !== money) c.style.display = 'none'; });
    pill.insertAdjacentHTML('afterbegin', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M15 9h6v6h-6a3 3 0 0 1 0-6z"/></svg>');
    const join = () => { const t = money.textContent.replace(/\s+৳/, '৳'); if (t !== money.textContent) money.textContent = t; };
    join();
    new MutationObserver(join).observe(money, { childList: true, characterData: true, subtree: true });
}

// ===== আলাদা পেমেন্ট পেজ (যাচাই আপাতত অ্যাডমিন করবেন) =====
const tagline = [...document.querySelectorAll('header *')].find(e => !e.childElementCount && /trusted game/i.test(e.textContent));
if (tagline) tagline.style.display = 'none';

css.textContent += `
#instant-pay-details{display:none!important}
#sx-pay,#sx-pay *{box-sizing:border-box}
#sx-pay{position:fixed;inset:0;z-index:45;overflow:auto;display:none;background-color:#f1f6fe;background-image:radial-gradient(circle at 50% 0,transparent 17px,rgba(0,84,180,.05) 18px,transparent 19px);background-size:38px 38px}
#sx-pay .wrap{max-width:460px;margin:0 auto;padding:24px 22px 110px}
#sx-pay .bar{display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,.85);border-radius:10px;padding:14px 18px;color:#6b7f9e;font-size:20px;margin-bottom:12px}
#sx-pay .card{background:#fff;border-radius:12px;box-shadow:0 4px 14px rgba(20,50,100,.06);margin-bottom:12px;padding:16px;color:#6b7f9e;font-weight:700}
#sx-pay .logo{display:block;width:96px;height:96px;border-radius:50%;object-fit:cover;margin:24px auto 12px;background:#fff}
#sx-pay .name{text-align:center;color:#6b7f9e;font-size:22px;font-weight:700;margin-bottom:28px}
#sx-pay .tab{background:#004cb4;color:#fff;text-align:center;border-radius:6px;padding:12px;margin-bottom:24px}
#sx-pay .methods{display:grid;grid-template-columns:1fr 1fr;gap:20px}
#sx-pay .m{background:#fff;border:1px solid #e5edf8;border-radius:8px;height:66px;padding:6px}
#sx-pay .m img{width:100%;height:100%;object-fit:contain}
#sx-pay .payline{position:fixed;left:0;right:0;bottom:0;background:#d5e6fd;color:#0057d0;text-align:center;padding:20px;border-radius:20px 20px 0 0;font-weight:700;font-size:18px}
#sx-pay .how{border-radius:10px;padding:22px 16px 10px;color:#fff;text-align:center}
#sx-pay #sx-trx{display:block;width:100%;background:#fff!important;color:#0f172a!important;-webkit-text-fill-color:#0f172a;caret-color:#0f172a;border:2px solid #f4a6bc;border-radius:10px;padding:15px 16px;margin:14px 0;font-size:17px;font-weight:600;outline:0}
#sx-pay ul{text-align:left}
#sx-pay li{display:list-item;list-style:disc;margin-left:18px;padding:13px 2px;border-bottom:1px solid rgba(0,0,0,.08);font-size:14px;line-height:1.7}
#sx-pay li b{color:#ffe45c}
#sx-pay .copy{background:rgba(0,0,0,.25);color:#fff;padding:4px 14px;border-radius:6px;font-weight:700}
#sx-pay .verify{width:100%;background:#b00020;color:#fff;border-radius:10px;padding:15px;font-weight:700;font-size:17px;margin-top:20px}
`;
const sheet = document.createElement('div');
sheet.id = 'sx-pay';
document.body.appendChild(sheet);
const LOGO = 'https://i.ibb.co/39W5fyqm/1798378195138.jpg';
const SITE = 'SERA TOP UP';
const brands = {
    bKash: ['#d12771', '*247#', 'https://i.ibb.co/0pzsFbnG/bkash.png'],
    Nagad: ['#e31b23', '*167#', 'https://i.ibb.co/3YjS999f/nagad.png'],
    Rocket: ['#89288f', '*322#', 'https://i.ibb.co/x8htxqPB/rocket.png'],
    Upay: ['#0054a6', '*268#', 'https://i.ibb.co/PztWZ23j/upay.png']
};
let passing = false; // পেমেন্ট পেজ থেকে আসল ফাংশন চালানোর সময় true
const closeSheet = () => { sheet.style.display = 'none'; };
const picture = (name, style = '') => `<img src="${brands[name][2]}" alt="${name}" style="${style}">`;
const bar = icon => `<div class="bar"><button id="sx-back"><i class="${icon}"></i></button><button id="sx-close"><i class="fa-solid fa-xmark"></i></button></div>`;
const show = (html, back) => {
    sheet.innerHTML = `<div class="wrap">${html}</div>`;
    sheet.style.display = 'block';
    sheet.scrollTop = 0;
    sheet.querySelector('#sx-back').onclick = back;
    sheet.querySelector('#sx-close').onclick = closeSheet;
};

function openSheet(amount, done) {
    const total = Number(amount).toFixed(2);
    show(`${bar('fa-solid fa-house')}<img class="logo" src="${LOGO}" alt=""><div class="name">${SITE}</div>
    <div class="tab">মোবাইল ব্যাংকিং</div>
    <div class="methods">${Object.keys(brands).map(n => `<button class="m" data-m="${n}">${picture(n)}</button>`).join('')}</div>
    <div class="payline">পে করুন ${esc(total)}</div>`, () => { closeSheet(); navTo('home', true); });
    sheet.querySelectorAll('.m').forEach(b => b.onclick = () => showMethod(b.dataset.m, amount, done));
    sheet.querySelector('.payline').onclick = () => showToast('পেমেন্ট মেথড', 'উপরের যেকোনো একটি বেছে নিন।', 'error');
}

function showMethod(name, amount, done) {
    const [color, code] = brands[name];
    const number = PaymentNumbers[name];
    show(`${bar('fa-regular fa-circle-left')}
    <div class="card" style="text-align:center">${picture(name, 'height:52px;margin:0 auto')}</div>
    <div class="card" style="display:flex;align-items:center;gap:16px"><img src="${LOGO}" alt="" style="width:54px;height:54px;border-radius:50%">${SITE}</div>
    <div class="card" style="font-size:22px">৳ ${esc(amount)}</div>
    <div class="how" style="background:${color}"><b style="font-size:18px">ট্রানজেকশন আইডি দিন</b>
    <input id="sx-trx" placeholder="ট্রানজেকশন আইডি দিন" autocomplete="off" autocapitalize="characters">
    <ul><li>${code} ডায়াল করে আপনার ${name} মোবাইল মেনুতে যান অথবা ${name} অ্যাপ খুলুন।</li>
    <li>Send Money -এ ক্লিক করুন।</li>
    <li>এই নম্বরে টাকা পাঠান। <b>${esc(number)}</b> <button class="copy" id="sx-copy"><i class="fa-regular fa-copy"></i> কপি</button></li>
    <li>টাকার পরিমাণঃ <b>${esc(amount)}</b></li>
    <li>নিশ্চিত করে এখন আপনার ${name} PIN লিখুন।</li>
    <li>টাকা পাঠান এবং ট্রানজ্যাকশন আইডি কপি করুন।</li>
    <li>ট্রানজ্যাকশন আইডি লিখে ভেরিফাই চাপুন।</li></ul></div>
    <button class="verify" id="sx-send">ভেরিফাই</button>`, () => openSheet(amount, done));
    sheet.querySelector('#sx-copy').onclick = e => { navigator.clipboard.writeText(number); e.currentTarget.textContent = 'কপি হয়েছে'; };
    sheet.querySelector('#sx-send').onclick = () => {
        const trx = sheet.querySelector('#sx-trx').value.trim().toUpperCase();
        if (trx.length < 6) { showToast('TrxID ভুল', 'সঠিক TrxID দিন।', 'error'); return; }
        closeSheet();
        passing = true;
        try { done(name, number, trx); } finally { passing = false; }
    };
}

const allowed = () => {
    if (!currentUser) { showToast('লগইন প্রয়োজন', 'প্রথমে লগইন করুন।', 'error'); navTo('profile', true); return false; }
    if (currentUser.isBlocked) { showToast('অ্যাকাউন্ট ব্লকড', 'সাপোর্টে যোগাযোগ করুন।', 'error'); return false; }
    return true;
};

const baseSubmit = submitOrder;
submitOrder = function () {
    if (passing || selectedPayType === 'wallet') return baseSubmit();
    if (!allowed()) return;
    if (!selectedPackage) return showToast('সতর্কতা', 'একটি প্যাকেজ সিলেক্ট করুন।', 'error');
    if (!document.getElementById('player-id-input').value.trim()) return showToast('সতর্কতা', 'Player ID লিখুন।', 'error');
    openSheet(selectedPackage.price, (name, number, trx) => {
        selectedPayMethod = name;
        selectedPayNumber = number;
        document.getElementById('trx-id-input').value = trx;
        baseSubmit();
    });
};

const baseAddMoney = submitAddMoneyRequest;
submitAddMoneyRequest = function () {
    if (passing) return baseAddMoney();
    if (!allowed()) return;
    const amount = Number(document.getElementById('addmoney-amount').value);
    if (!(amount >= 10)) return showToast('সতর্কতা', 'কমপক্ষে ১০ টাকা লিখুন।', 'error');
    openSheet(amount, (name, number, trx) => {
        selectedAddMoneyMethod = name;
        document.getElementById('addmoney-trxid').value = trx;
        baseAddMoney();
    });
};

// Add Money পেজে শুধু টাকার ঘর আর বাটন থাকবে
const amountBox = document.getElementById('addmoney-amount');
const addButton = document.querySelector('button[onclick="submitAddMoneyRequest()"]');
if (amountBox && addButton) {
    let node = amountBox.parentElement.nextElementSibling;
    while (node) {
        if (node !== addButton && !node.contains(addButton)) node.style.display = 'none';
        node = node.nextElementSibling;
    }
    addButton.innerHTML = '<i class="fa-solid fa-wallet"></i> Add Money Securely <i class="fa-solid fa-arrow-right"></i>';
}

const navBefore = navTo;
navTo = function (...args) { closeSheet(); return navBefore.apply(this, args); };

document.documentElement.classList.remove('sx-wait');

// গুরুত্বপূর্ণ: কোনো ছবি বা ফন্ট দেরি করলেও সাইট সাথে সাথে চালু হবে
if (typeof window.onload === 'function') {
    const boot = window.onload;
    window.onload = null;
    boot.call(window);
}
})();
