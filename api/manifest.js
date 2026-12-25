// Web app manifest carrying the user's name, so an install is called "<Name>'s Nebula"
module.exports = (req, res) => {
  const who = String(req.query.name || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 30);
  const name = who ? `${who}'s Nebula` : "N's Nebula";
  const icons = [192, 512].flatMap(s => ['any', 'maskable'].map(purpose => ({ src: `/favicon/web-app-manifest-${s}x${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose })));
  res.setHeader('Content-Type', 'application/manifest+json');
  res.status(200).send(JSON.stringify({ id: '/', name, short_name: name, description: 'Personal productivity dashboard', start_url: '/', scope: '/', display: 'standalone', theme_color: '#0c1030', background_color: '#0c1030', icons, shortcuts: [{ name: 'Add task', url: '/?do=task' }] }));
};