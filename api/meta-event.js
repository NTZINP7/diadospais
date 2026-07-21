import crypto from 'node:crypto';
import { sendMetaEvent } from './_meta.js';

const ALLOWED_EVENTS = new Set(['ViewContent', 'AddToCart', 'InitiateCheckout', 'AddPaymentInfo']);
const rateStore = globalThis.__toutlissieMetaRate || new Map();
globalThis.__toutlissieMetaRate = rateStore;

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}

function limited(req) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0];
  const now = Date.now();
  const item = rateStore.get(ip);
  if (!item || now - item.started > 60_000) { rateStore.set(ip, { started: now, count: 1 }); return false; }
  item.count += 1;
  return item.count > 40;
}

function bodyOf(req) {
  if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) return req.body;
  try { return JSON.parse(req.body || '{}'); } catch { return {}; }
}

function customData(input) {
  const value = Number(input?.value);
  const ids = Array.isArray(input?.content_ids) ? input.content_ids.slice(0, 20).map(id => String(id).slice(0, 80)) : [];
  const data = {
    currency: 'BRL',
    value: Number.isFinite(value) && value >= 0 && value <= 10_000_000 ? Number(value.toFixed(2)) : 0,
    content_type: 'product'
  };
  if (ids.length) data.content_ids = ids;
  if (typeof input?.content_name === 'string') data.content_name = input.content_name.slice(0, 160);
  if (typeof input?.payment_method === 'string') data.payment_method = input.payment_method.slice(0, 30);
  return data;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Allow', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ success: false });
  if (!sameOrigin(req)) return res.status(403).json({ success: false });
  if (limited(req)) return res.status(429).json({ success: false });
  if (!String(req.headers['content-type'] || '').includes('application/json')) return res.status(415).json({ success: false });

  const body = bodyOf(req);
  if (!ALLOWED_EVENTS.has(body.event_name)) return res.status(422).json({ success: false });
  const eventId = typeof body.event_id === 'string' && /^[a-zA-Z0-9_.:-]{6,120}$/.test(body.event_id)
    ? body.event_id
    : `${body.event_name}_${crypto.randomUUID()}`;

  const result = await sendMetaEvent(req, {
    eventName: body.event_name,
    eventId,
    sourceUrl: body.source_url,
    customData: customData(body.custom_data)
  });
  return res.status(result.ok ? 200 : 502).json({ success: result.ok, event_id: eventId });
}
