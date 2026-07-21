import QRCode from 'qrcode';
import { sendMetaEvent } from './_meta.js';

const API_URL = 'https://api.invictuspay.app.br/api/public/v1';

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Allow', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return res.status(405).json({ success: false, error: 'Método inválido.' });
  if (!sameOrigin(req)) return res.status(403).json({ success: false, error: 'Origem inválida.' });

  const hash = typeof req.query?.hash === 'string' ? req.query.hash.trim() : '';
  if (!/^[a-zA-Z0-9_-]{6,120}$/.test(hash)) return res.status(400).json({ success: false, error: 'Referência inválida.' });

  const apiKey = process.env.INVICTUS_API_KEY;
  if (!apiKey) return res.status(503).json({ success: false, error: 'Consulta temporariamente indisponível.' });

  try {
    const endpoint = new URL(`${API_URL}/transactions/${encodeURIComponent(hash)}`);
    endpoint.searchParams.set('api_token', apiKey);
    const response = await fetch(endpoint, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(12000) });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) return res.status(502).json({ success: false, error: 'Status indisponível.' });

    const status = String(data.payment_status || data.status || data.data?.payment_status || data.data?.status || 'pending').slice(0, 40);
    const paid = ['paid', 'approved'].includes(status.toLowerCase());
    const source = data.data || data;
    const pix = source.pix || {};
    const pixCode = String(pix.pix_qr_code || source.pix_code || '').slice(0, 2500);
    const rawBase64 = String(pix.qr_code_base64 || source.qr_code_base64 || '').replace(/\s/g, '');
    const qrCode = rawBase64
      ? (rawBase64.startsWith('data:image/') ? rawBase64 : `data:image/png;base64,${rawBase64}`)
      : (pixCode ? await QRCode.toDataURL(pixCode, { width: 320, margin: 2, errorCorrectionLevel: 'M' }) : '');
    let purchaseTracked = false;
    if (paid) {
      const amount = Number(source.amount ?? source.amount_total);
      const customer = source.customer || {};
      const items = Array.isArray(source.items) ? source.items : [];
      const meta = await sendMetaEvent(req, {
        eventName: 'Purchase',
        eventId: `purchase_${hash}`,
        sourceUrl: `https://${req.headers.host || 'toutlissie.vercel.app'}/#checkout-confirmed`,
        email: customer.email,
        phone: customer.phone_number,
        customData: {
          currency: 'BRL',
          value: Number.isFinite(amount) ? Number((amount / 100).toFixed(2)) : 0,
          content_type: 'product',
          content_ids: items.map(item => String(item.hash || item.product_hash || item.id || '')).filter(Boolean).slice(0, 20),
          order_id: hash
        }
      });
      purchaseTracked = meta.ok;
    }
    return res.status(200).json({ success: true, hash, status, paid, pix_code: pixCode, qr_code: qrCode, purchase_tracked: purchaseTracked });
  } catch {
    return res.status(502).json({ success: false, error: 'Status indisponível.' });
  }
}
