const { admin } = require('./_lib');
const decode = k => k.replace(/%([0-9A-F]{2})/g, (m, h) => String.fromCharCode(parseInt(h, 16)));
const list = v => Object.values(v || {}).filter(Boolean);

module.exports = async (req, res) => {
  const fail = message => res.status(200).json({ ok: false, message });
  if (req.method !== 'POST') return res.status(405).end();
  let email;
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    email = (await admin.auth().verifyIdToken(token)).email.toLowerCase();
  } catch (e) { return fail('আবার লগইন করুন।'); }

  const { type, amount, category, pack, playerId } = req.body || {};
  const trx = String(req.body?.trx || '').trim().toUpperCase();
  if (!/^[A-Z0-9]{6,20}$/.test(trx)) return fail('সঠিক TrxID দিন।');

  const db = admin.database();
  const store = (await db.ref('storeData').get()).val() || {};
  let need = Number(amount), item;
  if (type === 'order') {
    const key = Object.keys(store.packages || {}).find(k => decode(k) === category);
    item = key && list(store.packages[key].packages).find(p => p.name === pack);
    if (item?.out) return fail('এই প্যাকেজটি স্টকে নেই।');
    if (!item || !/^\d{5,15}$/.test(String(playerId || ''))) return fail('প্যাকেজ বা Player ID ঠিক নেই।');
    need = Number(item.price);
  }
  if (!(need >= 1)) return fail('টাকার পরিমাণ ঠিক নেই।');

  // TrxID একবারই ব্যবহার করা যাবে
  const smsRef = db.ref('smsInbox/' + trx);
  if (!(await smsRef.get()).exists()) return fail('পেমেন্ট পাওয়া যায়নি। ১ মিনিট পর আবার চেষ্টা করুন।');
  let problem = '';
  const claim = await smsRef.transaction(s => {
    if (!s) return s;
    problem = s.used ? 'এই TrxID আগেই ব্যবহার হয়েছে।'
      : Date.now() - s.at > 48 * 3600 * 1000 ? 'এই TrxID-র মেয়াদ শেষ। সাপোর্টে যোগাযোগ করুন।'
      : s.amount !== need ? `আপনি ৳${s.amount} পাঠিয়েছেন, লাগবে ৳${need}।` : '';
    return problem ? undefined : { ...s, used: true, by: email };
  });
  if (!claim.committed || !claim.snapshot.val()) return fail(problem || 'আবার চেষ্টা করুন।');
  const paid = claim.snapshot.val();

  let done = false;
  try {
    const result = await db.ref('storeData').transaction(data => {
      if (!data) return data;
      const user = Object.values(data.users || {}).find(u => String(u.email).toLowerCase() === email);
      done = !!user && !user.isBlocked;
      if (!done) return;
      if (type === 'order') {
        const orders = list(data.orders);
        orders.unshift({
          serial: orders.reduce((max, o) => Math.max(max, Number(o.serial) || 0), 0) + 1,
          category, package: item.name, price: item.price, playerId: String(playerId),
          payMethod: paid.method, trxId: trx,
          date: new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }),
          userEmail: user.email, userId: user.userId, status: 'Pending'
        });
        data.orders = orders;
      }
      // Add Money হলে পুরো টাকা, অর্ডারে বাড়তি টাকা ওয়ালেটে
      user.balance = (Number(user.balance) || 0) + paid.amount - (type === 'order' ? need : 0);
      return data;
    });
    done = done && result.committed;
  } catch (e) { console.error(e); done = false; }

  if (!done) {
    await smsRef.update({ used: false, by: null });
    return fail('সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।');
  }
  res.status(200).json({ ok: true, message: type === 'order' ? 'অর্ডার প্লেস হয়েছে।' : `৳${paid.amount} ওয়ালেটে যোগ হয়েছে।` });
};
