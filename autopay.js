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
