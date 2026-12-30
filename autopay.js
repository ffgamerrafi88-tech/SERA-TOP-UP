// পেমেন্ট পেজের ভেরিফাই বাটন সার্ভারে যাচাই করবে (Rocket আগের মতো ম্যানুয়াল)
document.addEventListener('click', async e => {
  const btn = e.target.closest('#sx-send');
  if (!btn) return;
  const method = document.querySelector('#sx-pay .card img')?.alt;
  if (method === 'Rocket') return;
  e.stopPropagation();
  const trx = document.getElementById('sx-trx').value.trim();
  if (trx.length < 6) return showToast('TrxID ভুল', 'সঠিক TrxID দিন।', 'error');
  const adding = !document.getElementById('view-addmoney').classList.contains('hidden');
  const body = adding
    ? { type: 'addmoney', trx, amount: Number(document.getElementById('addmoney-amount').value) }
    : { type: 'order', trx, category: currentCategory, pack: selectedPackage.name, playerId: document.getElementById('player-id-input').value.trim() };
  btn.disabled = true;
  btn.textContent = 'যাচাই হচ্ছে...';
  try {
    const token = await firebase.auth().currentUser.getIdToken();
    const r = await fetch('/api/verify', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(body) });
    const data = await r.json();
    if (!data.ok) return showToast('যাচাই হয়নি', data.message, 'error');
    navTo(adding ? 'profile' : 'orders', true);
    showToast('সফল', data.message, 'success');
  } catch (err) {
    console.error(err);
    showToast('সমস্যা', 'সার্ভারে সংযোগ হলো না, আবার চেষ্টা করুন।', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'ভেরিফাই';
  }
}, true);
// ব্যালেন্স কম হলে পপ-আপ দেখিয়ে Add Money পেজে নেবে
const orderBeforeBalanceCheck = submitOrder;
submitOrder = function () {
    const playerId = document.getElementById('player-id-input').value.trim();
    if (currentUser && !currentUser.isBlocked && selectedPayType === 'wallet' && selectedPackage && playerId
        && Number(currentUser.balance || 0) < Number(selectedPackage.price)) {
        navTo('addmoney', true);
        showToast('অপর্যাপ্ত ব্যালেন্স', `ওয়ালেটে পর্যাপ্ত টাকা নেই! প্রয়োজন ${selectedPackage.price} TK`, 'error');
        return;
    }
    return orderBeforeBalanceCheck.apply(this, arguments);
};
// UID চেকার: সময়সীমা আছে, ভুয়া নাম দেখাবে না
checkPlayerName = async function () {
    const input = document.getElementById('player-id-input');
    const btn = document.getElementById('check-player-btn');
    const uid = input.value.trim();
    if (!uid) return showToast('সতর্কতা', 'দয়া করে প্লেয়ার আইডি কোড লিখুন!', 'error');

    const idle = '<i class="fa-solid fa-magnifying-glass"></i> প্লেয়ারের নাম চেক করতে ক্লিক করুন';
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 60000);
    try {
        const res = await fetch('https://auraffxserverinfocheckerapi.onrender.com/api/player?uid=' + encodeURIComponent(uid), { signal: stop.signal });
        if (!res.ok && res.status !== 404) throw new Error(res.status);
        const data = await res.json();
        const name = data.nickname || data.name || data.username || data.AccountName;
        if (input.value.trim() !== uid) btn.innerHTML = idle;
        else if (data.name) { btn.innerHTML = '<i class="fa-solid fa-check-circle text-emerald-400"></i> <span></span>';
  btn.querySelector('span').textContent = data.name; }
        else { btn.innerHTML = idle; showToast('ফলাফল', 'PLAYER NOT FOUND', 'error'); }
    } catch (e) {
        btn.innerHTML = idle;
        showToast('সার্ভার ব্যস্ত', 'নাম চেক করা গেল না, ১ মিনিট পর আবার চেষ্টা করুন।', 'error');
    } finally {
        clearTimeout(timer);
        btn.disabled = false;
    }
};
// নতুন UID চেকার
checkPlayerName = async function () {
  const input = document.getElementById('player-id-input');
  const btn = document.getElementById('check-player-btn');
  const uid = input.value.trim();
  if (!uid) return showToast('সতর্কতা', 'দয়া করে প্লেয়ার আইডি কোড লিখুন!', 'error');
  const idle = '<i class="fa-solid fa-magnifying-glass"></i> প্লেয়ারের নাম চেক করতে ক্লিক করুন';
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
  btn.disabled = true;
  try {
    const data = await (await fetch('/api/player?uid=' + encodeURIComponent(uid))).json();
    if (input.value.trim() !== uid) btn.innerHTML = idle;
    else if (data.name) btn.textContent = '✅ ' + data.name;
    else {
      btn.innerHTML = idle;
      showToast('ফলাফল', data.error === 'notfound' ? 'PLAYER NOT FOUND' : 'সার্ভার ব্যস্ত, একটু পরে চেষ্টা করুন।', 'error');
    }
  } catch (e) {
    btn.innerHTML = idle;
    showToast('সমস্যা', 'আবার চেষ্টা করুন।', 'error');
  } finally { btn.disabled = false; }
};
// টিক স্টিকারের বদলে আগের আইকন
new MutationObserver(() => {
  const btn = document.getElementById('check-player-btn');
  if (!btn || !btn.textContent.trim().startsWith('✅')) return;
  const name = btn.textContent.trim().slice(1).trim();
  btn.innerHTML = '<i class="fa-solid fa-check-circle text-emerald-400"></i> <span></span>';
  btn.querySelector('span').textContent = name;
}).observe(document.body, { childList: true, subtree: true });
