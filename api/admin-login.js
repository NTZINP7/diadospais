import { adminCredentials, bodyOf, clearSession, json, limited, sameOrigin, securityHeaders, sessionHeaders } from './_admin.js';

export default function handler(req, res) {
  securityHeaders(res);
  res.setHeader('Allow', 'POST, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (!sameOrigin(req)) return json(res, 403, { success: false, error: 'Origem inválida.' });
  if (limited(req, 'login', 8)) return json(res, 429, { success: false, error: 'Tente novamente em um minuto.' });

  if (req.method === 'DELETE') {
    clearSession(res);
    return json(res, 200, { success: true });
  }
  if (req.method !== 'POST' || !String(req.headers['content-type'] || '').includes('application/json')) {
    return json(res, 405, { success: false, error: 'Método inválido.' });
  }

  const body = bodyOf(req) || {};
  const config = adminCredentials();
  console.info('ADMIN_LOGIN fixture attempt:', {
    user_match: body.user === config.user,
    password_configured: Boolean(config.password),
    password_length: typeof body.password === 'string' ? body.password.length : 0
  });
  if (!config.password) return json(res, 503, { success: false, error: 'ADMIN_PASSWORD não configurada.' });
  if (body.user !== config.user || body.password !== config.password) {
    return json(res, 401, { success: false, error: 'Credenciais inválidas.' });
  }
  sessionHeaders(res, config.user);
  return json(res, 200, { success: true });
}
