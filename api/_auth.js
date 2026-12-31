import crypto from 'node:crypto';

const DEFAULT_SECRET = 'carda-dev-secret-change-me-in-vercel';

export function getAdminConfig() {
  return {
    user: process.env.ADMIN_USER || '',
    pass: process.env.ADMIN_PASS || '',
    secret: process.env.ADMIN_SECRET || DEFAULT_SECRET,
    hasBlob: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
  };
}

export function createToken(username) {
  const { secret } = getAdminConfig();
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyToken(req) {
  const auth = req.headers?.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token || !token.includes('.')) return null;

  const [payload, sig] = token.split('.');
  const { secret } = getAdminConfig();
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.exp || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}
