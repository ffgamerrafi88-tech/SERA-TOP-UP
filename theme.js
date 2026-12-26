// ===== SERA TOP UP ডিজাইন v3 (index.html থেকে লাইনটা মুছলে আগের ডিজাইন ফিরবে) =====
(function () {
tailwind.config = { theme: { extend: { colors: { brand: { 50:'#f0fdfa',100:'#ccfbf1',200:'#99f6e4',400:'#2dd4bf',500:'#0d9488',600:'#0f766e',700:'#115e59' } }, fontFamily: { sans: ['Inter','Hind Siliguri','sans-serif'] } } } };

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
        const color = o.status === 'Completed' ? '#dcfce7;color:#15803d' : o.status === 'Cancelled' ? '#fee2e2;color:#b91c1c' : '#fef3c7;color:#b45309';
        return `<div class="sx" style="margin-bottom:14px">
        <div class="sx-row" style="border-bottom:1px solid #eee"><b style="font-size:17px">Order #${esc(o.serial)}</b><span class="sx-pill" style="background:${color}">${esc(o.status)}</span></div>
        <div class="sx-row">তারিখ<b>${esc(o.date)}</b></div>
        <div class="sx-row">প্যাকেজ<b>${esc(o.package)}</b></div>
        <div class="sx-row">দাম<b>৳${esc(o.price)}</b></div>
        <div class="sx-row">Player ID<b>${esc(o.playerId)}</b></div></div>`;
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
    const ranks = [['Bronze',0],['Silver',101],['Gold',1001],['Diamond',5001]];
    const rank = ranks.filter(r => spend >= r[1]).pop()[0];
    const tile = (label, value) => `<div class="sx"><small style="color:#6b7280">${label}</small><br><b style="font-size:19px">${value}</b></div>`;
    card.innerHTML = `
    <div class="sx" style="text-align:center">
        <div class="sx-av">${photo() ? img() : esc(currentUser.name[0])}</div>
        <b style="font-size:24px">${esc(currentUser.name)}</b>
        <div style="color:#6b7280">${esc(currentUser.email)}<br>User ID: ${esc(currentUser.userId)}</div>
        <div class="sx" style="margin-top:14px;text-align:left"><small>Wallet Balance</small><div style="font-size:34px;font-weight:700">৳ ${esc(currentUser.balance || 0)}</div>
        <button class="sx-btn" onclick="navTo('addmoney',true)">Add Money</button></div>
    </div>
    <div class="sx-grid" style="margin:12px 0">${tile('মোট অর্ডার', mine().length)}${tile('মোট খরচ', '৳' + spend)}${tile('র‍্যাংক', rank)}${tile('ব্যালেন্স', '৳' + esc(currentUser.balance || 0))}</div>
    <div class="sx"><b style="font-size:18px">র‍্যাংক যাত্রা</b>${ranks.map(r => `<div class="sx-row"><span>${r[0]} (৳${r[1]}+)</span><b>${spend >= r[1] ? '✅' : '🔒'}</b></div>`).join('')}</div>
    <div class="sx" style="margin-top:12px"><button class="sx-btn" onclick="navTo('orders',true)">My Orders</button>
    <button class="sx-btn" style="margin-top:10px;background:#dc2626" onclick="promptLogoutConfirmation()">Logout</button></div>`;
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
body,button,input,select,textarea,h1,h2,h3,h4{font-family:'Inter','Hind Siliguri',sans-serif!important}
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
    add.insertAdjacentHTML('afterbegin', '<div class="sx-hero"><small>⚡ WALLET RECHARGE</small><h2>Add Money</h2><p>ওয়ালেটে টাকা রাখুন, দ্রুত অর্ডার করুন।</p></div>');
    add.insertAdjacentHTML('beforeend', '<div class="sx sx-trust"><div>⚡<br><b>দ্রুত</b></div><div>🔒<br><b>যাচাই করে যোগ</b></div><div>🎧<br><b>সাপোর্ট</b></div></div>');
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
        <button onclick="navTo('profile',true)">👤 My Account</button>
        <button onclick="navTo('orders',true)">📦 My Orders</button>
        <button onclick="navTo('addmoney',true)">💳 Add Money</button>
        <button onclick="promptLogoutConfirmation()">⏻ Logout</button></div>`;
    drawer.style.display = 'block';
}, true);
})();
