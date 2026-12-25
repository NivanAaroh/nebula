// Keeps Google connected: the refresh token lives encrypted in an HttpOnly cookie
const crypto = require('crypto');
const id = process.env.GOOGLE_CLIENT_ID || '349617875934-4f63d33r8cgsch1g633hekq324vkuskp.apps.googleusercontent.com';
const secret = process.env.GOOGLE_CLIENT_SECRET;
const key = () => crypto.createHash('sha256').update(secret).digest();
const seal = t => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key(), iv), d = Buffer.concat([c.update(t), c.final()]); return Buffer.concat([iv, c.getAuthTag(), d]).toString('base64url'); };
const unseal = v => { const b = Buffer.from(v, 'base64url'), d = crypto.createDecipheriv('aes-256-gcm', key(), b.subarray(0, 12)); d.setAuthTag(b.subarray(12, 28)); return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString(); };
const cookie = (res, v, age) => res.setHeader('Set-Cookie', `ng=${v}; HttpOnly; Secure; SameSite=Strict; Path=/api/google; Max-Age=${age}`);
const token = body => fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ client_id: id, client_secret: secret, ...body }) }).then(r => r.json());

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') return res.status(200).json({ ready: !!secret });
  if (!secret) return res.status(503).json({ error: 'not configured' });
  if (req.headers['x-nebula'] !== '1') return res.status(403).json({ error: 'forbidden' });
  let saved;
  try { saved = unseal((req.headers.cookie || '').match(/(?:^|; )ng=([^;]+)/)[1]); } catch {}
  try {
    if (req.method === 'DELETE') {
      if (saved) await fetch('https://oauth2.googleapis.com/revoke', { method: 'POST', body: new URLSearchParams({ token: saved }) });
      cookie(res, '', 0);
      return res.status(200).json({});
    }
    const code = req.body && req.body.code;
    if (!code && !saved) return res.status(401).json({ error: 'not connected' });
    const t = await token(code ? { code, grant_type: 'authorization_code', redirect_uri: 'postmessage' } : { refresh_token: saved, grant_type: 'refresh_token' });
    const refresh = t.refresh_token || saved;
    if (!t.access_token || !refresh) {
      if (t.error === 'invalid_grant') cookie(res, '', 0);
      return res.status(401).json({ error: t.error || 'Google gave no refresh token' });
    }
    cookie(res, seal(refresh), 34560000);
    res.status(200).json({ access_token: t.access_token, expires_in: t.expires_in });
  } catch {
    res.status(502).json({ error: 'Google is unreachable' });
  }
};