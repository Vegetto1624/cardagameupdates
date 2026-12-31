import { createToken, getAdminConfig, readJsonBody } from './_auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { user, pass, hasBlob } = getAdminConfig();
  if (!user || !pass) {
    return res.status(503).json({
      error: 'Credenziali admin non configurate su Vercel (ADMIN_USER / ADMIN_PASS).',
      code: 'NOT_CONFIGURED',
    });
  }

  try {
    const body = await readJsonBody(req);
    const inputUser = String(body.username || '').trim();
    const inputPass = String(body.password || '');

    if (inputUser !== user || inputPass !== pass) {
      return res.status(401).json({ error: 'Nickname o password non validi.' });
    }

    const token = createToken(inputUser);
    return res.status(200).json({ ok: true, token, storage: hasBlob ? 'blob' : 'local' });
  } catch {
    return res.status(400).json({ error: 'Richiesta non valida.' });
  }
}
