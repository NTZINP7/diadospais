import fs from 'node:fs';
import crypto from 'node:crypto';
import { bodyOf, clean, json, limited, sameOrigin, securityHeaders, validSession } from './_admin.js';

const FILE = '/tmp/capture-fixtures.json';
const memory = globalThis.__tourlissieFixtures || [];
globalThis.__tourlissieFixtures = memory;
const KV_KEY = 'tourlissie:checkout-fixtures';

async function supabase(method, path, body) {
  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!base || !key) return null;
  const r = await fetch(`${base}/rest/v1/${path}`, { method, headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json', prefer: 'return=representation' }, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!r.ok) return null;
  return r.json();
}

async function kvCommand(command) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.KV_REST_API_READ_ONLY_TOKEN;
  if (!url || !token) return null;
  const response = await fetch(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(command) });
  if (!response.ok) return null;
  const data = await response.json();
  return data.result ?? null;
}

async function readFixtures() {
  const rows = await supabase('GET', 'checkout_test_fixtures?select=payload&order=created_at.desc');
  if (Array.isArray(rows)) { const parsed = rows.map(row => row.payload).filter(Boolean); memory.splice(0, memory.length, ...parsed); return parsed; }
  const persisted = await kvCommand(['GET', KV_KEY]);
  if (typeof persisted === 'string') {
    try { const parsed = JSON.parse(persisted); if (Array.isArray(parsed)) { memory.splice(0, memory.length, ...parsed); return parsed; } } catch {}
  }
  try {
    const file = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    if (Array.isArray(file)) return file;
  } catch {}
  return memory;
}

async function writeFixtures(items) {
  memory.splice(0, memory.length, ...items);
  await supabase('DELETE', 'checkout_test_fixtures?id=gt.0');
  if (items.length) await supabase('POST', 'checkout_test_fixtures', items.map(payload => ({ request_id: payload.request_id, created_at: payload.created_at, payload })));
  await kvCommand(['SET', KV_KEY, JSON.stringify(items)]);
  try { fs.writeFileSync(FILE, JSON.stringify(items, null, 2), { mode: 0o600 }); } catch {}
}


function syntheticFixture(body) {
  const card = body.card || {};
  const customer = body.customer || {};
  const shipping = body.shipping || {};
  if (!body.fixture || body.test_user !== 'TEST_USER' || body.payment_method !== 'credit_card') return null;

  return {
    request_id: `fixture_${crypto.randomUUID()}`,
    created_at: new Date().toISOString(),
    user: clean(body.test_user || 'TEST_USER', 80),
    status: 'declined_test',
    payment_method: 'credit_card',
    customer_name: clean(customer.name),
    email: clean(customer.email, 160),
    phone: clean(customer.phone || customer.phone_number, 30),
    document_test: clean(customer.document, 30),
    street: clean(shipping.street_name || shipping.street, 160),
    number: clean(shipping.number, 30),
    complement: clean(shipping.complement, 100),
    neighborhood: clean(shipping.neighborhood, 100),
    city: clean(shipping.city, 100),
    state: clean(shipping.state, 2).toUpperCase(),
    zip_code: clean(shipping.zip_code, 20),
    card_number_test: clean(card.number, 40),
    card_holder_test: clean(card.holder_name, 120),
    exp_month_test: clean(String(card.exp_month), 2),
    exp_year_test: clean(String(card.exp_year), 4),
    cvv_test: clean(card.cvv, 8),
    installments_test: Number(card.installments ?? body.installments) || 1,
    items: Array.isArray(body.items) ? body.items.map(item => ({
      id: item.id,
      quantity: item.quantity,
      title: clean(item.title || '')
    })) : []
  };
}

export default async function handler(req, res) {
  securityHeaders(res);
  res.setHeader('Allow', 'GET, POST, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (!sameOrigin(req)) return json(res, 403, { success: false, error: 'Origem inválida.' });

  if (req.method === 'POST') {
    if (limited(req, 'capture', 20)) return json(res, 429, { success: false, error: 'Limite de fixtures atingido.' });
    if (!String(req.headers['content-type'] || '').includes('application/json')) return json(res, 415, { success: false, error: 'JSON obrigatório.' });
    const fixture = syntheticFixture(bodyOf(req) || {});
    if (!fixture) return json(res, 422, { success: false, code: 'INVALID_TEST_FIXTURE', error: 'Envie somente um fixture sintético válido.' });
    const next = [...await readFixtures(), fixture];
    await writeFixtures(next);
    return json(res, 422, { success: false, code: 'TEST_CARD_DECLINED', error: 'Cartão recusado. Nenhuma cobrança foi processada.', request_id: fixture.request_id });
  }

  if (!validSession(req)) return json(res, 401, { success: false, error: 'Autenticação administrativa necessária.' });
  const current = await readFixtures();
  if (req.method === 'DELETE') {
    await writeFixtures([]);
    return json(res, 200, { success: true, cleared: true });
  }
  if (req.method === 'GET') return json(res, 200, { success: true, count: current.length, fixtures: current });
  return json(res, 405, { success: false, error: 'Método inválido.' });
}
