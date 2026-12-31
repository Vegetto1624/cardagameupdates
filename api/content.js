import { list, put } from '@vercel/blob';
import { getAdminConfig, readJsonBody, verifyToken } from './_auth.js';

const CONTENT_PATH = 'content/site-content.json';

export default async function handler(req, res) {
  const { hasBlob } = getAdminConfig();

  if (req.method === 'GET') {
    if (!hasBlob) {
      return res.status(200).json({ content: null, storage: 'local' });
    }

    try {
      const { blobs } = await list({ prefix: CONTENT_PATH, limit: 5 });
      const exact = blobs.find((b) => b.pathname === CONTENT_PATH) || blobs[0];
      if (!exact) {
        return res.status(200).json({ content: null, storage: 'blob' });
      }
      const response = await fetch(`${exact.url}?t=${Date.now()}`, { cache: 'no-store' });
      if (!response.ok) {
        return res.status(200).json({ content: null, storage: 'blob' });
      }
      const content = await response.json();
      return res.status(200).json({ content, storage: 'blob' });
    } catch {
      return res.status(200).json({ content: null, storage: 'blob' });
    }
  }

  if (req.method === 'POST') {
    if (!verifyToken(req)) {
      return res.status(401).json({ error: 'Non autorizzato.' });
    }

    if (!hasBlob) {
      return res.status(503).json({
        error: 'Vercel Blob non ancora collegato.',
        code: 'NO_BLOB',
      });
    }

    try {
      const body = await readJsonBody(req);
      if (!body.content || typeof body.content !== 'object') {
        return res.status(400).json({ error: 'Contenuto non valido.' });
      }

      const blob = await put(CONTENT_PATH, JSON.stringify(body.content), {
        access: 'public',
        contentType: 'application/json',
        addRandomSuffix: false,
        allowOverwrite: true,
      });

      return res.status(200).json({ ok: true, url: blob.url, storage: 'blob' });
    } catch (err) {
      return res.status(500).json({ error: err?.message || 'Errore nel salvataggio su Vercel Blob.' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
