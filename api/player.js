module.exports = async (req, res) => {
  const uid = String(req.query.uid || '');
  if (!/^\d{5,15}$/.test(uid)) return res.status(200).json({ error: 'notfound' });
  const keys = (process.env.PLAYER_API_KEYS || '').split(',').map(k => k.trim()).filter(Boolean);
  let notFound = false;
  for (const key of keys) {
    try {
      const r = await fetch(`https://api.gameskinbo.com/ff-info/get?uid=${uid}&region=BD`, {
        headers: { 'x-api-key': key }, signal: AbortSignal.timeout(8000)
      });
      if (r.status === 401 || r.status === 429) continue; // পরের key
      if (r.status === 402) { notFound = true; break; }
      const name = (await r.json())?.AccountInfo?.AccountName;
      if (name) return res.status(200).json({ name });
      notFound = true; break;
    } catch (e) { console.error(e.message); }
  }
  res.status(200).json({ error: notFound ? 'notfound' : 'busy' });
};
