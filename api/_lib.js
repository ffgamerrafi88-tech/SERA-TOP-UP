const admin = require('firebase-admin');
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)),
    databaseURL: 'https://sera-top-up-a2d73-default-rtdb.firebaseio.com'
  });
}
// শুধু এই প্রেরকদের SMS গ্রহণ করা হবে
const PATTERNS = {
  bkash: ['bKash', /^\s*You have received Tk ([\d,.]+) from \d+[\s\S]*?TrxID (\w+)/i],
  nagad: ['Nagad', /Money Received\.[\s\S]*?Amount: Tk ([\d,.]+)[\s\S]*?TxnID: (\w+)/i],
  upay: ['Upay', /^\s*Received money Tk\.? ([\d,.]+) from[\s\S]*?TrxID (\w+)/i]
};
function parseSms(from, text) {
  const hit = PATTERNS[String(from || '').trim().toLowerCase()];
  const m = hit && String(text || '').match(hit[1]);
  if (!m) return null;
  return { method: hit[0], amount: Number(m[1].replace(/,/g, '')), trx: m[2].toUpperCase() };
}
module.exports = { admin, parseSms };
