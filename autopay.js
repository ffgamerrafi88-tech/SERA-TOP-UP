// ===== পেমেন্ট যাচাই, সফল পেজ, UID চেকার, স্টক ও গেটওয়ে কন্ট্রোল =====
(function () {
const css = document.createElement('style');
css.textContent = `
.sx-tst{position:fixed;top:10px;right:11px;z-index:90;visibility:visible!important;width:270px;max-width:80vw;display:flex;align-items:center;gap:13px;padding:11px 14px;border-radius:3px;background:rgba(193,62,58,.88);color:#fff;font:500 16px/1.4 'Hind Siliguri',sans-serif;box-shadow:0 3px 14px rgba(0,0,0,.25);animation:sx-slide .2s ease}
.sx-tst svg{flex:none}
.sx-tst.ok{background:rgba(34,170,80,.92)}
#sx-ok{visibility:visible!important}
#sx-ok *{visibility:visible!important}
@keyframes sx-slide{from{transform:translateX(110%)}}
#sx-ok{position:fixed;inset:0;z-index:80;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:24px}
#sx-ok button{background:#0f766e;color:#fff;border-radius:8px;padding:13px 40px;font-weight:700}
.sx-out{position:relative;opacity:.55;pointer-events:none}
.sx-out:after{content:'Out of stock';position:absolute;top:-9px;right:6px;background:#0d9488;color:#fff;font-size:10px;font-weight:700;padding:2px 9px;border-radius:99px}
`;
document.head.appendChild(css);

function toast(text, ok) {
  document.querySelector('.sx-tst')?.remove();
  const t = document.createElement('div');
  t.className = ok ? 'sx-tst ok' : 'sx-tst';
  t.style.setProperty('visibility', 'visible', 'important'); // পেমেন্ট পেজের লুকানোর নিয়ম যেন না ধরে
  const mark = ok ? '<path d="M11 18l6 6 11-12" fill="none" stroke="#22aa50" stroke-width="4"/>' : '<path d="M18 9h4l-.8 14h-2.400z" fill="#c13e3a"/><circle cx="20" cy="28" r="2.600" fill="#c13e3a"/>';
  t.innerHTML = `<svg width="30" height="34" viewBox="0 0 40 44"><path d="M20 2C14 6 8 7 3 7c0 17 4 28 17 35C33 35 37 24 37 7c-5 0-11-1-17-5z" fill="#fff"/>${mark}</svg><span></span>`;
  t.querySelector('span').textContent = text;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4000);
}

function successPage(adding) {
  const page = document.createElement('div');
  page.id = 'sx-ok';
  page.style.setProperty('visibility', 'visible', 'important');
  page.innerHTML = `<svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="50" cy="50" r="44"/><path d="M30 52l15 15 27-32"/></svg>
  <b style="font-size:26px">পেমেন্ট সফল হয়েছে</b><span style="color:#64748b">অভিনন্দন, আপনার পেমেন্ট সফল হয়েছে।</span><button>অর্ডার পেজে ফিরে যান</button>`;
  document.body.appendChild(page);
  page.querySelector('button').onclick = () => { page.remove(); navTo(adding ? 'profile' : 'orders', true); };
}

// ভেরিফাই (Rocket আগের মতো ম্যানুয়াল)
document.addEventListener('click', async e => {
  const btn = e.target.closest('#sx-send');
  if (!btn) return;
  const method = document.querySelector('#sx-pay .card img')?.alt;
  if (method === 'Rocket') return;
  e.stopPropagation();
  if (btn.disabled) return;
  const trx = document.getElementById('sx-trx').value.trim();
  if (trx.length < 6) return toast('সঠিক ট্রানজেকশন আইডি দিন।');
  const adding = !document.getElementById('view-addmoney').classList.contains('hidden');
  btn.disabled = true;
  btn.textContent = 'যাচাই হচ্ছে...';
  try {
    const body = adding
      ? { type: 'addmoney', trx, amount: Number(document.getElementById('addmoney-amount').value) }
      : { type: 'order', trx, category: currentCategory, pack: selectedPackage.name, playerId: document.getElementById('player-id-input').value.trim() };
    const token = await firebase.auth().currentUser.getIdToken();
    const r = await fetch('/api/verify', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(body) });
    const data = await r.json();
    if (data.ok) {
      toast('পেমেন্ট সফল হয়েছে', true);
      setTimeout(() => successPage(adding), 700);
      return;
    }
    // ব্যর্থ হলে পেমেন্ট পেজেই থাকবে
    if (/আগেই ব্যবহার/.test(data.message)) toast('আপনার ট্রানজ্যাকশন আইডিটি ইতোমধ্যে ব্যবহার করা হয়েছে।');
    else if (/পাওয়া যায়নি|পাঠিয়েছেন/.test(data.message)) toast('ট্রানজেকশন আইডি পাওয়া যায়নি। কয়েক মিনিট পর আবার চেষ্টা করুন।');
    else toast(data.message);
  } catch (err) {
    console.error(err);
    toast('সার্ভারে সংযোগ হলো না, আবার চেষ্টা করুন।');
  }
  btn.disabled = false;
  btn.textContent = 'ভেরিফাই';
}, true);

// ব্যালেন্স কম বা স্টক শেষ
const isOut = () => !!selectedPackage && (PackagesData[currentCategory]?.packages || []).some(p => p.name === selectedPackage.name && p.out);
const baseOrder = submitOrder;
submitOrder = function () {
  if (isOut()) return showToast('স্টক শেষ', 'এই প্যাকেজটি এখন স্টকে নেই।', 'error');
  const id = document.getElementById('player-id-input').value.trim();
  if (currentUser && !currentUser.isBlocked && selectedPayType === 'wallet' && selectedPackage && id
      && Number(currentUser.balance || 0) < Number(selectedPackage.price)) {
    navTo('addmoney', true);
    return showToast('অপর্যাপ্ত ব্যালেন্স', `ওয়ালেটে পর্যাপ্ত টাকা নেই! প্রয়োজন ${selectedPackage.price} TK`, 'error');
  }
  return baseOrder.apply(this, arguments);
};

// UID চেকার: আগে ফ্রি API (৫ সেকেন্ড), না পেলে Games Kinbo
const IDLE = '<i class="fa-solid fa-magnifying-glass"></i> আপনার গেম আইডির নাম চেক করুন';
const AURA = 'https://auraffxserverinfocheckerapi.onrender.com/api/player?uid=';
const wake = () => { if (!document.hidden) fetch(AURA + '8674177274').catch(() => {}); };
wake(); // সার্চের আগেই ফ্রি সার্ভারটা জাগিয়ে রাখা
setInterval(wake, 10 * 60 * 1000);
document.addEventListener('visibilitychange', wake);

async function mainName(uid) {
  const r = await fetch(AURA + encodeURIComponent(uid), { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(r.status);
  const d = await r.json();
  const name = d.nickname || d.name || d.username || d.AccountName;
  if (!name) throw new Error('no name');
  return name;
}
// ফ্রি API ব্যর্থ হলে সাথে সাথে, আর দেরি করলে ৩ সেকেন্ডে ব্যাকআপ; যেটা আগে নাম দেবে সেটাই
function findName(uid) {
  let error = 'busy';
  const first = mainName(uid);
  const second = new Promise(start => { setTimeout(start, 3000); first.catch(start); }).then(async () => {
    let done = false;
    first.then(() => { done = true; }, () => {});
    await null;
    if (done) throw new Error('skip');
    const d = await (await fetch('/api/player?uid=' + encodeURIComponent(uid), { signal: AbortSignal.timeout(10000) })).json();
    if (d.name) return d.name;
    error = d.error;
    throw new Error(d.error);
  });
  return Promise.any([first, second]).then(name => ({ name }), () => ({ error }));
}
checkPlayerName = async function () {
  const input = document.getElementById('player-id-input');
  const btn = document.getElementById('check-player-btn');
  const uid = input.value.trim();
  if (!uid) return showToast('সতর্কতা', 'দয়া করে প্লেয়ার আইডি কোড লিখুন!', 'error');
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
  btn.disabled = true;
  try {
    const saved = localStorage.getItem('uid:' + uid);
    const { name, error } = saved ? { name: saved } : await findName(uid);
    if (name) { try { localStorage.setItem('uid:' + uid, name); } catch (e) {} }
    if (input.value.trim() !== uid) btn.innerHTML = IDLE;
    else if (name) {
      btn.innerHTML = '<i class="fa-solid fa-check-circle text-emerald-400"></i> <span></span>';
      btn.querySelector('span').textContent = name;
    } else {
      btn.innerHTML = IDLE;
      showToast('ফলাফল', error === 'notfound' ? 'PLAYER NOT FOUND' : 'সার্ভার ব্যস্ত, একটু পরে চেষ্টা করুন।', 'error');
    }
  } catch (e) {
    btn.innerHTML = IDLE;
    showToast('সমস্যা', 'নাম চেক করা গেল না, আবার চেষ্টা করুন।', 'error');
  } finally { btn.disabled = false; }
};

// অ্যাডমিন: প্যাকেজ Out of stock
const baseCats = renderAdminCategories;
renderAdminCategories = function () {
  baseCats();
  const cards = document.getElementById('adm-categories-list')?.children || [];
  Object.keys(PackagesData).forEach((key, i) => {
    cards[i]?.querySelectorAll('button[onclick^="adminDeletePkg"]').forEach((del, n) => {
      const p = PackagesData[key].packages[n];
      const b = document.createElement('button');
      b.textContent = p.out ? 'Out of stock' : 'In stock';
      b.style.cssText = `font-size:10px;font-weight:700;color:#fff;border-radius:99px;padding:4px 8px;white-space:nowrap;background:${p.out ? '#dc2626' : '#0f766e'}`;
      b.onclick = () => { p.out = !p.out; saveStoreDataToCloud(); renderAdminCategories(); };
      del.parentElement.insertBefore(b, del.parentElement.children[1] || del);
    });
  });
};

// অ্যাডমিন: পেমেন্ট গেটওয়ে চালু/বন্ধ (সিরিয়াল আগের মতোই থাকে)
const GATES = ['bKash', 'Nagad', 'Rocket', 'Upay'];
function gatePanel() {
  const save = [...document.querySelectorAll('#view-admin button')].find(b => b.textContent.includes('পেমেন্ট নম্বর সেভ'));
  if (!save) return;
  let box = document.getElementById('sx-gates');
  if (!box) {
    box = document.createElement('div');
    box.id = 'sx-gates';
    box.style.marginTop = '18px';
    save.parentElement.appendChild(box);
  }
  box.innerHTML = '<b>গেটওয়ে চালু / বন্ধ</b>' + GATES.map(g => `<label style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #e2e8f0">${g}<input type="checkbox" data-g="${g}" style="width:22px;height:22px" ${SiteBranding.off?.[g] ? '' : 'checked'}></label>`).join('');
  box.querySelectorAll('input').forEach(c => c.onchange = () => {
    SiteBranding.off = { ...SiteBranding.off, [c.dataset.g]: !c.checked };
    saveStoreDataToCloud();
  });
}
const baseTab = switchAdminTab;
switchAdminTab = function (...a) { baseTab.apply(this, a); gatePanel(); };

// পেজে নতুন কিছু এলেই ঠিক করে দেওয়া
function tidy() {
  document.querySelectorAll('#sx-pay .m').forEach(b => { if (SiteBranding.off?.[b.dataset.m]) b.style.display = 'none'; });
  const packs = PackagesData[currentCategory]?.packages || [];
  document.querySelectorAll('#package-grid>div').forEach((card, i) => card.classList.toggle('sx-out', !!packs[i]?.out));
  const uidBtn = document.getElementById('check-player-btn');
  uidBtn?.childNodes.forEach(n => { if (n.nodeType === 3 && n.nodeValue.includes('করতে ক্লিক করুন')) n.nodeValue = ' আপনার গেম আইডির নাম চেক করুন'; });
  // ব্র্যান্ডিং-এর ছবির প্রিভিউ ছোট করে দ্রুত আনা
  document.querySelectorAll('.sx-form img:not([data-fast])').forEach(img => {
    const src = img.getAttribute('src');
    img.dataset.fast = '1';
    if (!src) return void (img.style.display = 'none');
    if (!/\/\/(i\.ibb\.co|i\.postimg\.cc)\//.test(src)) return;
    img.onerror = () => { img.onerror = null; img.src = src; };
    img.src = `https://wsrv.nl/?url=${encodeURIComponent(src)}&w=300&output=webp`;
  });
}
new MutationObserver(tidy).observe(document.body, { childList: true, subtree: true });
tidy();
})();
// নোটিশ, UID বাটনের লেখা, অ্যাডমিন অর্ডারের তারিখ
(function () {
    const css = document.createElement('style');
    css.textContent = `
    @keyframes sx-run{from{transform:translateX(35vw)}to{transform:translateX(-100%)}}
    .sx-notice span{animation-duration:18s!important}
    #check-player-btn,#check-player-btn span{font-size:16px!important}
    `;
    document.head.appendChild(css);

    // মাস/দিন/বছর -> দিন/মাস/বছর
    const done = new WeakSet();
    const fixDates = () => {
        const area = document.getElementById('view-admin');
        if (!area) return;
        const walk = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walk.nextNode())) {
            if (done.has(n) || !/\d{1,2}\/\d{1,2}\/\d{4},/.test(n.nodeValue)) continue;
            done.add(n);
            n.nodeValue = n.nodeValue.replace(/(\d{1,2})\/(\d{1,2})\/(\d{4}),/,
                (all, m, d, y) => `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y},`);
        }
    };
    new MutationObserver(fixDates).observe(document.body, { childList: true, subtree: true });
    fixDates();
})();
