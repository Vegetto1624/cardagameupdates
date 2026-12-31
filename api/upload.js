import { put } from '@vercel/blob';
import { getAdminConfig, readJsonBody, verifyToken } from './_auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!verifyToken(req)) {
    return res.status(401).json({ error: 'Non autorizzato.' });
  }

  const { hasBlob } = getAdminConfig();
  if (!hasBlob) {
    return res.status(503).json({
      error: 'Vercel Blob non ancora collegato.',
      code: 'NO_BLOB',
    });
  }

  try {
    const body = await readJsonBody(req);
    const filename = String(body.filename || 'upload.bin').replace(/[^a-zA-Z0-9._-]/g, '-');
    const contentType = String(body.contentType || 'application/octet-stream');
    const dataUrl = String(body.dataUrl || '');

    const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ error: 'Formato file non valido.' });
    }

    const buffer = Buffer.from(match[2], 'base64');
    const blob = await put(`media/${Date.now()}-${filename}`, buffer, {
      access: 'public',
      contentType: contentType || match[1],
      addRandomSuffix: true,
    });

    return res.status(200).json({ ok: true, url: blob.url });
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Errore durante upload su Vercel Blob.' });
  }
}
