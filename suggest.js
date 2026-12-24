module.exports = async (req, res) => {
  const q = String(req.query.q || '').slice(0, 100);
  try {
    const r = await fetch('https://suggestqueries.google.com/complete/search?client=firefox&ie=utf-8&oe=utf-8&q=' + encodeURIComponent(q));
    const data = await r.json();
    res.status(200).json(data[1] || []);
  } catch {
    res.status(200).json([]);
  }
};