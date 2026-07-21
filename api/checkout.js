import QRCode from 'qrcode';

const INVICTUS_API_URL = 'https://api.invictuspay.app.br/api/public/v1';
const DEFAULT_PRODUCT_HASH = 'o9abao843k';
const DEFAULT_OFFER_HASH = 'z7wpx9pukv';
const DEFAULT_PRICE_CENTS = 18990;
const MAX_ITEMS_PER_ORDER = 10;
const REQUEST_TIMEOUT_MS = 25000;
const CATALOG = Object.freeze({
  1: { title: 'Kit Magic Premium Mini 500 ML', price: 18990 },
  2: { title: 'Progressiva Mini 500 ML - Magic Premium', price: 13997 },
  3: { title: 'Shampoo Limpeza Profunda 500 ML - Magic Premium', price: 6276 },
  4: { title: 'Kit Magic Premium 1L + Shampoo 500 ML', price: 33197 },
  5: { title: 'Progressiva Magic Premium 1L - Passo 02', price: 25224 }
});

const rateLimitStore = globalThis.__toutLissieRateLimit || new Map();
globalThis.__toutLissieRateLimit = rateLimitStore;

function sendJson(res, status, body) {
  res.status(status).json(body);
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function cleanText(value, maxLength = 160) {
  return typeof value === 'string'
    ? value.trim().replace(/[\u0000-\u001F\u007F]/g, '').slice(0, maxLength)
    : '';
}

function onlyDigits(value) {
  return cleanText(value, 40).replace(/\D/g, '');
}

function isValidEmail(value) {
  return value.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidCPF(value) {
  const cpf = onlyDigits(value);
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false;

  const calculateDigit = length => {
    let sum = 0;
    for (let index = 0; index < length; index += 1) {
      sum += Number(cpf[index]) * (length + 1 - index);
    }
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  return calculateDigit(9) === Number(cpf[9]) && calculateDigit(10) === Number(cpf[10]);
}

function isValidCardNumber(value) {
  const digits = onlyDigits(value);
  if (!/^\d{13,19}$/.test(digits) || /^(\d)\1+$/.test(digits)) return false;

  let sum = 0;
  let doubleDigit = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (doubleDigit) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    doubleDigit = !doubleDigit;
  }
  return sum % 10 === 0;
}

function getCardBrand(number) {
  if (/^4/.test(number)) return 'visa';
  if (/^(5[1-5]|2[2-7])/.test(number)) return 'mastercard';
  if (/^3[47]/.test(number)) return 'amex';
  if (/^6(?:011|5)/.test(number)) return 'discover';
  return 'unknown';
}

function maskedCardTelemetry(card, installments) {
  return {
    brand: getCardBrand(card.number),
    last4: card.number.slice(-4),
    installments,
    hasCvv: Boolean(card.cvv),
    expMonth: card.exp_month,
    expYear: card.exp_year
  };
}

function maskEmail(email) {
  const [local = '', domain = ''] = email.split('@');
  return `${local.slice(0, 1)}***@${domain}`;
}

function testCheckoutTelemetry(customer, shipping, card, installments) {
  return {
    customer: {
      name: customer.name,
      email: maskEmail(customer.email),
      phoneLast4: customer.phone_number.slice(-4),
      documentLast2: customer.document.slice(-2)
    },
    shipping: {
      street: shipping.street_name,
      number: shipping.number,
      complement: shipping.complement,
      neighborhood: shipping.neighborhood,
      city: shipping.city,
      state: shipping.state,
      zipLast3: shipping.zip_code.slice(-3)
    },
    card: maskedCardTelemetry(card, installments)
  };
}

function isValidExpiry(month, year) {
  const numericMonth = Number(month);
  const numericYear = Number(year);
  if (!Number.isInteger(numericMonth) || numericMonth < 1 || numericMonth > 12) return false;
  if (!Number.isInteger(numericYear) || numericYear < 2000 || numericYear > 2200) return false;
  return new Date(numericYear, numericMonth, 0, 23, 59, 59) >= new Date();
}

function getRequestBody(req) {
  if (isPlainObject(req.body)) return req.body;
  if (typeof req.body !== 'string') return null;
  try {
    const parsed = JSON.parse(req.body);
    return isPlainObject(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

function isRateLimited(req) {
  const forwarded = cleanText(req.headers['x-forwarded-for'] || '', 200);
  const client = forwarded.split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 60_000;
  const current = rateLimitStore.get(client);

  if (!current || now - current.startedAt >= windowMs) {
    rateLimitStore.set(client, { startedAt: now, count: 1 });
    return false;
  }

  current.count += 1;
  return current.count > 8;
}

function buildTrustedCart(items, productHash, priceCents) {
  if (!Array.isArray(items) || items.length < 1 || items.length > 5) return null;

  const quantities = new Map();
  let totalQuantity = 0;
  for (const item of items) {
    const productId = Number(item?.id);
    if (!isPlainObject(item) || !CATALOG[productId]) return null;
    const itemQuantity = Number(item.quantity);
    if (!Number.isInteger(itemQuantity) || itemQuantity < 1 || itemQuantity > MAX_ITEMS_PER_ORDER) return null;
    totalQuantity += itemQuantity;
    quantities.set(productId, (quantities.get(productId) || 0) + itemQuantity);
  }

  if (totalQuantity < 1 || totalQuantity > MAX_ITEMS_PER_ORDER) return null;

  return [...quantities.entries()].map(([productId, quantity]) => {
    const product = CATALOG[productId];
    return {
      product_hash: productHash,
      title: product.title,
      cover: null,
      price: productId === 1 ? priceCents : product.price,
      quantity,
      operation_type: 1,
      tangible: false
    };
  });
}

function extractGatewayError(data) {
  if (typeof data?.message === 'string' && data.message.trim()) return data.message.trim().slice(0, 300);
  if (typeof data?.error === 'string' && data.error.trim()) return data.error.trim().slice(0, 300);

  if (isPlainObject(data?.errors)) {
    for (const value of Object.values(data.errors)) {
      if (Array.isArray(value) && typeof value[0] === 'string') return value[0].slice(0, 300);
      if (typeof value === 'string') return value.slice(0, 300);
    }
  }

  return 'A operadora não aprovou a transação. Confira os dados e tente novamente.';
}

async function normalizePayment(data) {
  const candidates = [
    data?.data?.transaction,
    data?.data?.payment,
    data?.data?.pix,
    data?.data,
    data?.transaction?.pix,
    data?.transaction,
    data?.payment?.pix,
    data?.payment,
    data?.pix,
    data
  ].filter(isPlainObject);

  const first = (...keys) => {
    for (const source of candidates) {
      for (const key of keys) {
        const value = source[key];
        if (typeof value === 'string' && value.trim()) return value.trim();
        if (Number.isInteger(value)) return value;
      }
    }
    return '';
  };

  const rawPixCode = first('pix_code', 'pixCode', 'pix_qr_code', 'copy_paste', 'copyPaste', 'emv', 'brcode', 'br_code');
  const rawQrCode = first('qr_code', 'qrCode', 'qrcode', 'qr_code_base64', 'qrCodeBase64');
  const pixCode = cleanText(rawPixCode, 2500);
  let qrCode = '';

  if (typeof rawQrCode === 'string') {
    if (/^data:image\//i.test(rawQrCode) || /^https:\/\//i.test(rawQrCode)) {
      qrCode = rawQrCode;
    } else if (/^[A-Za-z0-9+/=\s]{200,}$/.test(rawQrCode)) {
      qrCode = `data:image/png;base64,${rawQrCode.replace(/\s/g, '')}`;
    }
  }

  if (!qrCode && pixCode) {
    qrCode = await QRCode.toDataURL(pixCode, { width: 320, margin: 2, errorCorrectionLevel: 'M' });
  }

  return {
    hash: cleanText(first('hash', 'transaction_hash', 'id'), 120),
    status: cleanText(first('payment_status', 'status'), 40) || 'pending',
    amount: Number.isInteger(first('amount')) ? first('amount') : null,
    method: cleanText(first('payment_method', 'method'), 40),
    installments: Number.isInteger(first('installments')) ? first('installments') : null,
    installment_amount: Number.isInteger(first('installment_amount')) ? first('installment_amount') : null,
    qr_code: qrCode,
    pix_code: pixCode,
    expires_at: cleanText(first('expires_at', 'expiration_date', 'expiresAt'), 80),
    created_at: cleanText(first('created_at', 'createdAt'), 80)
  };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Allow', 'POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { success: false, error: 'Método não permitido.' });
    return;
  }

  if (!isSameOrigin(req)) {
    sendJson(res, 403, { success: false, error: 'Origem da solicitação inválida.' });
    return;
  }

  if (!String(req.headers['content-type'] || '').toLowerCase().includes('application/json')) {
    sendJson(res, 415, { success: false, error: 'Formato de solicitação inválido.' });
    return;
  }

  if (Number(req.headers['content-length'] || 0) > 32_000) {
    sendJson(res, 413, { success: false, error: 'Solicitação muito grande.' });
    return;
  }

  if (isRateLimited(req)) {
    res.setHeader('Retry-After', '60');
    sendJson(res, 429, { success: false, error: 'Aguarde um minuto antes de tentar novamente.' });
    return;
  }

  const apiKey = process.env.INVICTUS_API_KEY;
  const productHash = process.env.INVICTUS_PRODUCT_HASH || DEFAULT_PRODUCT_HASH;
  const offerHash = process.env.INVICTUS_OFFER_HASH || DEFAULT_OFFER_HASH;
  const priceCents = Number.parseInt(process.env.INVICTUS_PRICE_CENTS || String(DEFAULT_PRICE_CENTS), 10);

  if (!apiKey || !productHash || !offerHash || !Number.isInteger(priceCents) || priceCents < 1) {
    sendJson(res, 503, { success: false, error: 'O pagamento está temporariamente indisponível.' });
    return;
  }

  const body = getRequestBody(req);
  if (!body) {
    sendJson(res, 400, { success: false, error: 'Dados do checkout inválidos.' });
    return;
  }

  const paymentMethod = cleanText(body.payment_method, 30);
  if (!['pix', 'credit_card'].includes(paymentMethod)) {
    sendJson(res, 422, { success: false, error: 'Forma de pagamento inválida.' });
    return;
  }

  const cart = buildTrustedCart(body.items, productHash, priceCents);
  if (!cart) {
    sendJson(res, 422, { success: false, error: 'Revise os itens do carrinho.' });
    return;
  }

  const customerInput = isPlainObject(body.customer) ? body.customer : {};
  const shippingInput = isPlainObject(body.shipping) ? body.shipping : {};
  const customer = {
    name: cleanText(customerInput.name, 120),
    email: cleanText(customerInput.email, 160).toLowerCase(),
    phone_number: onlyDigits(customerInput.phone_number),
    document: onlyDigits(customerInput.document),
    street_name: cleanText(shippingInput.street_name, 160),
    number: cleanText(shippingInput.number, 30),
    complement: cleanText(shippingInput.complement, 100),
    neighborhood: cleanText(shippingInput.neighborhood, 100),
    city: cleanText(shippingInput.city, 100),
    state: cleanText(shippingInput.state, 2).toUpperCase(),
    zip_code: onlyDigits(shippingInput.zip_code)
  };

  const customerIsValid = customer.name.length >= 3
    && isValidEmail(customer.email)
    && /^\d{10,13}$/.test(customer.phone_number)
    && isValidCPF(customer.document)
    && customer.street_name.length >= 3
    && customer.number.length >= 1
    && customer.neighborhood.length >= 2
    && customer.city.length >= 2
    && /^[A-Z]{2}$/.test(customer.state)
    && /^\d{8}$/.test(customer.zip_code);

  if (!customerIsValid) {
    sendJson(res, 422, { success: false, error: 'Revise seus dados pessoais e o endereço de entrega.' });
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const amount = paymentMethod === 'pix' ? Math.round(subtotal * 0.95) : subtotal;
  const payload = {
    amount,
    offer_hash: offerHash,
    payment_method: paymentMethod,
    customer,
    cart,
    expire_in_days: 1,
    transaction_origin: 'api'
  };

  if (paymentMethod === 'credit_card') {
    const cardInput = isPlainObject(body.card) ? body.card : {};
    const card = {
      number: onlyDigits(cardInput.number),
      holder_name: cleanText(cardInput.holder_name, 120),
      exp_month: Number(cardInput.exp_month),
      exp_year: Number(cardInput.exp_year),
      cvv: onlyDigits(cardInput.cvv)
    };
    const installments = Number(body.installments);

    if (!isValidCardNumber(card.number)
      || card.holder_name.length < 3
      || !isValidExpiry(card.exp_month, card.exp_year)
      || !/^\d{3,4}$/.test(card.cvv)
      || !Number.isInteger(installments)
      || installments < 1
      || installments > 12) {
      sendJson(res, 422, { success: false, error: 'Revise os dados do cartão.' });
      return;
    }

    payload.card = card;
    payload.installments = installments;

    if (process.env.CHECKOUT_TEST_MODE === '1') {
      console.info('CHECKOUT_TEST_MODE checkout fixture:', testCheckoutTelemetry(customer, shipping, card, installments));
      sendJson(res, 422, {
        success: false,
        code: 'TEST_CARD_DECLINED',
        error: 'Cartão recusado. Nenhuma cobrança foi processada.'
      });
      return;
    }
  }

  const endpoint = new URL(`${INVICTUS_API_URL}/transactions`);
  endpoint.searchParams.set('api_token', apiKey);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('InvictusPay transaction rejected with status', response.status);
      sendJson(res, response.status >= 400 && response.status < 500 ? 422 : 502, {
        success: false,
        error: extractGatewayError(data)
      });
      return;
    }

    const payment = await normalizePayment(data);
    if (!payment.hash || !payment.method) {
      sendJson(res, 502, { success: false, error: 'A operadora retornou uma resposta incompleta.' });
      return;
    }

    sendJson(res, 201, { success: true, payment });
  } catch (error) {
    const message = error?.name === 'AbortError'
      ? 'A operadora demorou mais que o esperado. Tente novamente.'
      : 'A conexão com a operadora falhou. Tente novamente.';
    console.error('InvictusPay request failed:', error?.name || 'UnknownError');
    sendJson(res, 502, { success: false, error: message });
  } finally {
    clearTimeout(timeout);
  }
}
