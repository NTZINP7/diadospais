import crypto from 'node:crypto';

const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const rateLimitStore = globalThis.__tourlissieAdminRateLimit || new Map();
globalThis.__tourlissieAdminRateLimit = rateLimitStore;

export function json(res, status, body) {
  res.status(status).json(body);
}

export function securityHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
}

export function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

export function bodyOf(req) {
  if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) return req.body;
  if (typeof req.body !== 'string') return null;
  try {
    const parsed = JSON.parse(req.body);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function limited(req, bucket, max = 12) {
  const forwarded = String(req.headers['x-forwarded-for'] || '');
  const client = forwarded.split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';
  const key = `${bucket}:${client}`;
  const now = Date.now();
  const current = rateLimitStore.get(key);
  if (!current || now - current.startedAt >= 60_000) {
    rateLimitStore.set(key, { startedAt: now, count: 1 });
    return false;
  }
  current.count += 1;
  return current.count > max;
}

function secret() {
  return process.env.ADMIN_PASSWORD || 'local-test-admin-secret';
}

export function adminCredentials() {
  return {
    user: process.env.ADMIN_USER || 'ADMIN_USER_FIXTURE',
    password: process.env.ADMIN_PASSWORD || '12345678'
  };
}

export function sessionCookie(user) {
  const expires = Date.now() + SESSION_TTL_MS;
  const payload = `${user}.${expires}`;
  const signature = crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
  return Buffer.from(`${payload}.${signature}`).toString('base64url');
}

export function validSession(req) {
  const cookies = String(req.headers.cookie || '')
    .split(';')
    .map(value => value.trim().split('='))
    .filter(([name]) => name);
  const raw = cookies.find(([name]) => name === 'tourlissie_admin')?.[1];
  if (!raw) return false;
  try {
    const decoded = Buffer.from(raw, 'base64url').toString('utf8');
    const [user, expires, signature] = decoded.split('.');
    if (!user || !expires || !signature || Number(expires) < Date.now()) return false;
    const payload = `${user}.${expires}`;
    const expected = crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
      && user === adminCredentials().user;
  } catch {
    return false;
  }
}

export function sessionHeaders(res, user) {
  res.setHeader('Set-Cookie', `tourlissie_admin=${sessionCookie(user)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_TTL_MS / 1000}`);
}

export function clearSession(res) {
  res.setHeader('Set-Cookie', 'tourlissie_admin=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0');
}

export function clean(value, max = 180) {
  return typeof value === 'string'
    ? value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, max)
    : '';
}

