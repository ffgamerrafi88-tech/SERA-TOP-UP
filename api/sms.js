const { admin, parseSms } = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!process.env.SMS_KEY || req.query.key !== process.env.SMS_KEY) return res.status(401).end();
  const sms = parseSms(req.body?.from, req.body?.text);
  if (!sms) return res.status(200).json({ ignored: true });
  // একই TrxID আবার এলে আগেরটা বদলাবে না
  await admin.database().ref('smsInbox/' + sms.trx).transaction(old => old || { ...sms, at: Date.now(), used: false });
  res.status(200).json({ saved: true });
};
