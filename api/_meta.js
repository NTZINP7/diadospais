import crypto from 'node:crypto';

const GRAPH_VERSION = 'v23.0';

function text(value, max = 500) {
  return typeof value === 'string' ? value.trim().replace(/[\u0000-\u001f\u007f]/g, '').slice(0, max) : '';
}

function sha256(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function normalizedEmail(value) {
  return text(value, 160).toLowerCase();
}

function normalizedPhone(value) {
  let phone = text(value, 40).replace(/\D/g, '');
  if ((phone.length === 10 || phone.length === 11) && !phone.startsWith('55')) phone = `55${phone}`;
  return phone;
}

function cookieValue(req, name) {
  const cookies = String(req.headers.cookie || '').split(';');
  for (const cookie of cookies) {
    const index = cookie.indexOf('=');
    if (index < 0) continue;
    if (cookie.slice(0, index).trim() === name) return decodeURIComponent(cookie.slice(index + 1).trim()).slice(0, 300);
  }
  return '';
}

function clientIp(req) {
  return text(String(req.headers['x-forwarded-for'] || '').split(',')[0], 80) || text(req.socket?.remoteAddress, 80);
}

function sourceUrl(req, supplied) {
  const candidate = text(supplied || req.headers.referer || '', 1000);
  try {
    const parsed = new URL(candidate);
    if (parsed.host === req.headers.host) return parsed.toString();
  } catch {}
  const protocol = req.headers['x-forwarded-proto'] === 'http' ? 'http' : 'https';
  return `${protocol}://${req.headers.host || 'toutlissie.vercel.app'}/`;
}

export async function sendMetaEvent(req, options) {
  const pixelId = process.env.META_PIXEL_ID;
  const accessToken = process.env.META_ACCESS_TOKEN;
  if (!pixelId || !accessToken) return { ok: false, reason: 'not_configured' };

  const userData = {
    client_ip_address: clientIp(req),
    client_user_agent: text(req.headers['user-agent'], 500)
  };
  const fbp = cookieValue(req, '_fbp');
  const fbc = cookieValue(req, '_fbc');
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;

  const email = normalizedEmail(options.email);
  const phone = normalizedPhone(options.phone);
  if (email) userData.em = [sha256(email)];
  if (phone) userData.ph = [sha256(phone)];

  const event = {
    event_name: options.eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: text(options.eventId, 120),
    event_source_url: sourceUrl(req, options.sourceUrl),
    action_source: 'website',
    user_data: userData,
    custom_data: options.customData || {}
  };

  const payload = { data: [event] };
  if (process.env.META_TEST_EVENT_CODE) payload.test_event_code = process.env.META_TEST_EVENT_CODE;

  try {
    const endpoint = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(pixelId)}/events`);
    endpoint.searchParams.set('access_token', accessToken);
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12000)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.events_received !== 1) {
      console.error('Meta CAPI event rejected:', response.status, result.error?.code || 'unknown');
      return { ok: false, status: response.status, code: result.error?.code };
    }
    return { ok: true, eventsReceived: result.events_received, traceId: result.fbtrace_id || '' };
  } catch (error) {
    console.error('Meta CAPI request failed:', error?.name || 'UnknownError');
    return { ok: false, reason: 'request_failed' };
  }
}
