// ===== পেমেন্ট যাচাই, সফল পেজ, UID চেকার, স্টক ও গেটওয়ে কন্ট্রোল =====
(function () {
const css = document.createElement('style');
css.textContent = `
.sx-tst{position:fixed;top:14px;right:10px;z-index:90;max-width:78%;display:flex;align-items:center;gap:10px;padding:12px 16px;border-radius:6px;color:#fff;font-weight:700;font-size:14px;box-shadow:0 6px 18px rgba(0,0,0,.25);animation:sx-slide .2s ease}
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
  t.className = 'sx-tst';
  t.style.background = ok ? '#22c55e' : '#c0262d';
  t.innerHTML = `<i class="fa-solid fa-${ok ? 'check' : 'shield-halved'} text-lg"></i><span></span>`;
  t.querySelector('span').textContent = text;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4000);
}

function successPage(adding) {
  const page = document.createElement('div');
  page.id = 'sx-ok';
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
async function mainName(uid) {
  try {
    const r = await fetch('https://auraffxserverinfocheckerapi.onrender.com/api/player?uid=' + encodeURIComponent(uid), { signal: AbortSignal.timeout(5000) });
    if (!r.ok) return null;
    const d = await r.json();
    return d.nickname || d.name || d.username || d.AccountName || null;
  } catch (e) { return null; }
}
checkPlayerName = async function () {
  const input = document.getElementById('player-id-input');
  const btn = document.getElementById('check-player-btn');
  const uid = input.value.trim();
  if (!uid) return showToast('সতর্কতা', 'দয়া করে প্লেয়ার আইডি কোড লিখুন!', 'error');
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
  btn.disabled = true;
  try {
    let name = await mainName(uid), error = '';
    if (!name) {
      const d = await (await fetch('/api/player?uid=' + encodeURIComponent(uid), { signal: AbortSignal.timeout(20000) })).json();
      name = d.name; error = d.error;
    }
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
