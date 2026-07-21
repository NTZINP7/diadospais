// ===================================================================
// TOUT LISSIE CLONE - COMPLETE APPLICATION
// ===================================================================

// ===================================================================
// PRODUCT DATA
// ===================================================================
const CHECKOUT_TEST_MODE = true;

const PRODUCTS = [
  {
    id: 1,
    title: 'Kit Magic Premium Mini 500 ML',
    slug: 'kit-magic-premium-mini-500ml',
    price: 189.90,
    comparePrice: 199.97,
    description: 'Kit com Shampoo Preparador Passo 01 de 500 ml e Realinhamento Capilar Passo 02 de 500 ml, no formato compacto da linha Magic Premium.',
    fullDescription: 'O Kit Magic Premium Mini reúne as duas etapas da rotina profissional em frascos de 500 ml. Segundo a apresentação oficial, sua tecnologia combina proteínas vegetais hidrolisadas, óleo de macadâmia e queratina para auxiliar no alinhamento, na redução do frizz e no brilho dos fios.',
    howToUse: '1. Lave os cabelos com o Shampoo Magic Premium Passo 01 e enxágue completamente. 2. Aplique o Magic Premium Passo 02 mecha a mecha. 3. Respeite todas as instruções e os tempos indicados no rótulo. 4. Finalize a escovação e o pranchamento conforme a orientação do fabricante.',
    ingredients: 'Confira a composição completa, o teste de mecha e todas as precauções diretamente no rótulo antes da aplicação.',
    rating: 5.0,
    reviewCount: 154,
    badge: 'Oferta exclusiva',
    badgeType: 'bestseller',
    image: 'produto-kit-mini-500-01.jpg',
    images: [
      'produto-kit-mini-500-01.jpg',
      'produto-kit-mini-500-02.jpg'
    ],
    gradient: 'linear-gradient(135deg, #fff7fa 0%, #fde4ed 48%, #f7bfd1 100%)'
  },
  {
    id: 2,
    title: 'Progressiva Mini 500 ML - Magic premium',
    slug: 'progressiva-mini-magic-premium',
    price: 139.97,
    comparePrice: 139.97,
    description: 'Realinhamento Capilar Passo 02 de 500 ml da linha Magic Premium, desenvolvido para uso profissional.',
    fullDescription: 'O Magic Premium Passo 02 é apresentado pela marca como um realinhamento capilar profissional em versão compacta de 500 ml.',
    howToUse: 'Aplique somente depois da preparação indicada pelo fabricante, respeitando o teste de mecha, o tempo de ação e as orientações completas do rótulo.',
    ingredients: 'Confira a composição completa e as precauções diretamente no rótulo antes da aplicação.',
    rating: 4.8,
    reviewCount: 89,
    badge: 'Lançamento',
    badgeType: 'new',
    image: 'produto-progressiva-500-01.jpg',
    images: [
      'produto-progressiva-500-01.jpg',
      'produto-progressiva-500-02.jpg'
    ],
    gradient: 'linear-gradient(135deg, #fff9fb 0%, #fbe8ef 52%, #f5cad8 100%)'
  },
  {
    id: 3,
    title: 'Shampoo Limpeza Profunda 500 ML - Magic Premium',
    slug: 'shampoo-preparador',
    price: 62.76,
    comparePrice: 62.76,
    description: 'Shampoo Passo 01 de 500 ml para a etapa de limpeza e preparação da rotina Magic Premium.',
    fullDescription: 'O Shampoo Limpeza Profunda Magic Premium foi desenvolvido para remover resíduos e preparar os fios para a etapa seguinte do protocolo.',
    howToUse: 'Aplique nos cabelos molhados, massageie até formar espuma e enxágue completamente. Repita somente conforme as instruções do rótulo.',
    ingredients: 'Confira a composição completa e as precauções diretamente no rótulo antes da aplicação.',
    rating: 4.7,
    reviewCount: 64,
    badge: 'Lançamento',
    badgeType: 'new',
    image: 'produto-shampoo-500-01.png',
    images: [
      'produto-shampoo-500-01.png'
    ],
    gradient: 'linear-gradient(135deg, #f6fbff 0%, #e9f5fb 50%, #d7ebf4 100%)'
  },
  {
    id: 4,
    title: 'Kit Magic Premium 1L + Shampoo 500 ML',
    slug: 'kit-magic-premium-1l-shampoo-500ml',
    price: 331.97,
    comparePrice: 369.97,
    description: 'Kit profissional com Realinhamento Capilar Passo 02 de 1 litro e Shampoo Passo 01 de 500 ml.',
    fullDescription: 'A versão profissional do kit reúne o realinhamento de 1 litro e o shampoo preparador de 500 ml para o protocolo completo Magic Premium.',
    howToUse: 'Siga o protocolo completo fornecido pelo fabricante, incluindo teste de mecha, preparação, aplicação e finalização.',
    ingredients: 'Confira a composição de cada item e todas as precauções diretamente nos rótulos antes da aplicação.',
    rating: 5.0,
    reviewCount: 43,
    badge: 'Mais Vendido',
    badgeType: 'bestseller',
    image: 'produto-kit-1l-01.jpg',
    images: [
      'produto-kit-1l-01.jpg'
    ],
    gradient: 'linear-gradient(135deg, #f9fbfd 0%, #e9f3f8 50%, #d4e7f0 100%)'
  },
  {
    id: 5,
    title: 'Progressiva Magic Premium 1L | Passo 02',
    slug: 'progressiva-magic-premium-1l-passo-02',
    price: 252.24,
    comparePrice: 299.97,
    description: 'Realinhamento capilar profissional Passo 02 de 1 litro da linha Magic Premium.',
    fullDescription: 'A Progressiva Magic Premium Passo 02 em versão profissional de 1 litro foi desenvolvida para alinhamento dos fios, controle do frizz e redução de volume.',
    howToUse: 'Use após a preparação indicada pelo fabricante, respeitando o teste de mecha, o tempo de ação e todas as orientações do rótulo.',
    ingredients: 'Confira a composição completa e todas as precauções diretamente no rótulo antes da aplicação.',
    rating: 4.9,
    reviewCount: 72,
    badge: 'Mais Vendido',
    badgeType: 'bestseller',
    image: 'produto-progressiva-1l-01.jpg',
    images: [
      'produto-progressiva-1l-01.jpg'
    ],
    gradient: 'linear-gradient(135deg, #f9fbfd 0%, #e9f3f8 50%, #d4e7f0 100%)'
  }
];

const COLLECTION_PRODUCT_IDS = [1, 2, 4, 5, 3];

// ===================================================================
// APP STATE
// ===================================================================
const state = {
  currentPage: 'collection',
  currentProductId: null,
  cart: loadCart(),
  checkoutStep: 1,
  paymentMethod: 'credit',
  checkoutData: {
    contact: { email: '', firstName: '', lastName: '', cpf: '', phone: '' },
    shipping: { cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '' },
    card: { number: '', holderName: '', expiry: '', cvv: '', installments: '1' }
  },
  lastPayment: loadLastPayment(),
  mobileMenuOpen: false,
  cartDrawerOpen: false
};
let pixStatusTimer = null;

// ===================================================================
// UTILITY FUNCTIONS
// ===================================================================
function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

function escapeHTML(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function loadCart() {
  try {
    const rawCart = JSON.parse(localStorage.getItem('tl_cart') || '[]');
    if (!Array.isArray(rawCart)) return [];

    return rawCart
      .map(item => {
        const product = PRODUCTS.find(candidate => candidate.id === Number(item.id));
        if (!product) return null;
        const qty = Math.min(10, Math.max(1, Number.parseInt(item.qty, 10) || 1));
        return {
          id: product.id,
          title: product.title,
          price: product.price,
          comparePrice: product.comparePrice,
          qty,
          gradient: product.gradient,
          image: product.image
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function loadLastPayment() {
  try {
    return JSON.parse(sessionStorage.getItem('tl_last_payment') || 'null');
  } catch {
    return null;
  }
}

function getDiscount(price, comparePrice) {
  return Math.round(((comparePrice - price) / comparePrice) * 100);
}

function generateStars(rating) {
  let html = '';
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      html += '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else if (i === full && half) {
      html += '<svg viewBox="0 0 24 24"><defs><linearGradient id="half"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="#E0E0E0"/></linearGradient></defs><path fill="url(#half)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else {
      html += '<svg viewBox="0 0 24 24" class="empty"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
  }
  return html;
}

function saveCart() {
  localStorage.setItem('tl_cart', JSON.stringify(
    state.cart.map(({ id, qty }) => ({ id, qty }))
  ));
  updateCartBadge();
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartBadge() {
  const badge = document.querySelector('.cart-count');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = count;
  badge.classList.toggle('show', count > 0);
}

function showToast(title, message) {
  const container = document.querySelector('.toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16.5 9"/></svg></span>
    <div class="toast__content">
      <div class="toast__title"></div>
      <div class="toast__message"></div>
    </div>
  `;
  toast.querySelector('.toast__title').textContent = title;
  toast.querySelector('.toast__message').textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('toast--removing');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function trackMetaEvent(eventName, customData = {}) {
  const random = globalThis.crypto?.randomUUID?.() || `${Date.now()}_${Math.random().toString(16).slice(2)}`;
  fetch('/api/meta-event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      event_name: eventName,
      event_id: `${eventName}_${random}`,
      source_url: location.href,
      custom_data: customData
    }),
    keepalive: true
  }).catch(() => {});
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.qty = Math.min(10, existing.qty + qty);
  } else {
    state.cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      comparePrice: product.comparePrice,
      qty: Math.min(10, Math.max(1, qty)),
      gradient: product.gradient,
      image: product.image
    });
  }
  saveCart();
  trackMetaEvent('AddToCart', {
    value: product.price * Math.min(10, Math.max(1, qty)),
    content_ids: [product.id],
    content_name: product.title
  });
  showToast('Adicionado ao carrinho!', product.title);
  openCartDrawer();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  saveCart();
  renderCartDrawer();
}

function updateCartItemQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.min(10, item.qty + delta);
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  renderCartDrawer();
}

// ===================================================================
// NAVIGATION
// ===================================================================
function navigate(page, param) {
  if (page === 'product' && param) {
    window.location.hash = `product/${param}`;
  } else if (page === 'checkout') {
    window.location.hash = 'checkout';
  } else if (page === 'checkout-success') {
    window.location.hash = 'checkout-success';
  } else if (page === 'checkout-confirmed') {
    window.location.hash = 'checkout-confirmed';
  } else {
    window.location.hash = 'collection';
  }
}

function handleRoute() {
  const hash = window.location.hash.slice(1) || 'collection';
  const parts = hash.split('/');
  const mainContent = document.getElementById('main-content');

  closeCartDrawer();
  closeMobileMenu();
  stopPixStatusPolling();

  if (parts[0] === 'product' && parts[1]) {
    state.currentPage = 'product';
    state.currentProductId = parseInt(parts[1]);
    renderProductPage();
  } else if (parts[0] === 'checkout') {
    state.currentPage = 'checkout';
    state.checkoutStep = 1;
    renderCheckoutPage();
    trackMetaEvent('InitiateCheckout', {
      value: getCartTotal(),
      content_ids: state.cart.map(item => item.id)
    });
  } else if (parts[0] === 'checkout-success') {
    state.currentPage = 'checkout-success';
    renderCheckoutSuccess();
  } else if (parts[0] === 'checkout-confirmed') {
    state.currentPage = 'checkout-confirmed';
    renderCheckoutConfirmed();
  } else {
    state.currentPage = 'collection';
    renderCollectionPage();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================================================================
// MOBILE MENU
// ===================================================================
function openMobileMenu() {
  state.mobileMenuOpen = true;
  document.querySelector('.mobile-menu').classList.add('open');
  document.querySelector('.mobile-overlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  state.mobileMenuOpen = false;
  const menu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.mobile-overlay');
  if (menu) menu.classList.remove('open');
  if (overlay) overlay.classList.remove('show');
  document.body.style.overflow = '';
}

// ===================================================================
// CART DRAWER
// ===================================================================
function openCartDrawer() {
  state.cartDrawerOpen = true;
  renderCartDrawer();
  document.querySelector('.cart-drawer').classList.add('open');
  document.querySelector('.cart-overlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  state.cartDrawerOpen = false;
  const drawer = document.querySelector('.cart-drawer');
  const overlay = document.querySelector('.cart-overlay');
  if (drawer) drawer.classList.remove('open');
  if (overlay) overlay.classList.remove('show');
  document.body.style.overflow = '';
}

function renderCartDrawer() {
  const itemsContainer = document.querySelector('.cart-drawer__items');
  const footer = document.querySelector('.cart-drawer__footer');
  if (!itemsContainer) return;

  if (state.cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="cart-drawer__empty">
        <div class="cart-drawer__empty-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/></svg></div>
        <h3>Seu carrinho está vazio</h3>
        <p>Adicione produtos para continuar</p>
        <button class="btn btn--primary" onclick="closeCartDrawer(); navigate('collection');">Ver Produtos</button>
      </div>
    `;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'flex';
  itemsContainer.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item__image" style="background: ${item.gradient}">
        ${item.image ? `<img class="cart-item__photo" src="${item.image}" alt="${item.title}">` : ''}
      </div>
      <div class="cart-item__details">
        <div class="cart-item__title">${item.title}</div>
        <div class="cart-item__price">${formatCurrency(item.price)}</div>
        <div class="cart-item__controls">
          <div class="cart-item__qty">
            <button onclick="updateCartItemQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="updateCartItemQty(${item.id}, 1)">+</button>
          </div>
          <button class="cart-item__remove" onclick="removeFromCart(${item.id})">Remover</button>
        </div>
      </div>
    </div>
  `).join('');

  const subtotalEl = document.querySelector('.cart-drawer__subtotal-value');
  if (subtotalEl) {
    subtotalEl.textContent = formatCurrency(getCartTotal());
  }
}

// ===================================================================
// RENDER: COLLECTION PAGE
// ===================================================================
function renderCollectionPage() {
  const main = document.getElementById('main-content');
  const collectionProducts = COLLECTION_PRODUCT_IDS
    .map(id => PRODUCTS.find(product => product.id === id))
    .filter(Boolean);
  main.innerHTML = `
    <div class="container page-transition-enter">
      <nav class="breadcrumb">
        <a href="#collection" onclick="navigate('collection')">Início</a>
        <span class="breadcrumb__separator">›</span>
        <span class="breadcrumb__current">Progressiva Magic Premium</span>
      </nav>

      <div class="collection-header scroll-reveal">
        <h1>Progressiva Magic Premium</h1>
        <p>Por fora, uma nova identidade. Por dentro, uma performance ainda mais poderosa.</p>
      </div>

      <div class="product-grid">
        ${collectionProducts.map((product, index) => renderProductCard(product, index)).join('')}
      </div>
    </div>
  `;

  initScrollReveal();
}

function renderProductCard(product, index) {
  const discount = getDiscount(product.price, product.comparePrice);
  const hasDiscount = product.comparePrice > product.price;
  const installments = product.price / 12;
  const badgeClass = product.badgeType === 'bestseller' ? 'badge--bestseller' : 'badge--new';

  return `
    <div class="product-card scroll-reveal" style="animation-delay: ${index * 0.1}s" onclick="navigate('product', ${product.id})">
      <div class="product-card__image" style="background: ${product.gradient}">
        ${product.image ? `<img class="product-card__photo" src="${product.image}" alt="${product.title}" loading="lazy">` : ''}
        <div class="product-card__badges">
          <span class="badge ${badgeClass}">${product.badge}</span>
        </div>
        ${hasDiscount ? `<div class="product-card__discount">-${discount}%</div>` : ''}
        ${product.image ? '' : `
        <div class="product-card__image-inner">
          <div class="product-card__image-placeholder">
            <span class="bottle-icon">TL</span>
            <span>Magic Premium</span>
          </div>
        </div>
        `}
        <div class="product-card__quick-add" onclick="event.stopPropagation(); addToCart(${product.id})">
          Adicionar ao Carrinho
        </div>
      </div>
      <div class="product-card__info">
        <div class="product-card__title">${product.title}</div>
        <div class="product-card__rating">
          <div class="stars">${generateStars(product.rating)}</div>
          <span class="rating-count">(${product.reviewCount})</span>
        </div>
        <div class="product-card__prices">
          ${hasDiscount ? `<span class="price--compare">${formatCurrency(product.comparePrice)}</span>` : ''}
          <span class="price--sale">${formatCurrency(product.price)}</span>
        </div>
        <div class="product-card__installments">ou 12x de ${formatCurrency(installments)} sem juros</div>
      </div>
    </div>
  `;
}

// ===================================================================
// RENDER: PRODUCT PAGE
// ===================================================================
function renderProductPage() {
  const product = PRODUCTS.find(p => p.id === state.currentProductId);
  if (!product) {
    navigate('collection');
    return;
  }

  const discount = getDiscount(product.price, product.comparePrice);
  const hasDiscount = product.comparePrice > product.price;
  const installments = product.price / 12;
  const main = document.getElementById('main-content');

  main.innerHTML = `
    <div class="container product-page page-transition-enter">
      <nav class="breadcrumb">
        <a href="#collection" onclick="navigate('collection')">Início</a>
        <span class="breadcrumb__separator">›</span>
        <a href="#collection" onclick="navigate('collection')">Progressiva Magic Premium</a>
        <span class="breadcrumb__separator">›</span>
        <span class="breadcrumb__current">${product.title}</span>
      </nav>

      <div class="product-detail">
        <div class="product-gallery">
          <div class="product-gallery__main" style="background: ${product.gradient}">
            ${product.image ? `<img id="product-main-image" src="${product.image}" alt="${product.title}">` : `
            <div class="product-gallery__main-placeholder">
              <span class="bottle-icon">TL</span>
              <span>Magic Premium</span>
            </div>
            `}
          </div>
          ${product.images?.length > 1 ? `
          <div class="product-gallery__thumbnails" aria-label="Fotos do produto">
            ${product.images.map((image, index) => `
              <button
                type="button"
                class="product-gallery__thumb ${index === 0 ? 'active' : ''}"
                onclick="changeMainImage(this, '${image}')"
                aria-label="Exibir foto ${index + 1}"
              >
                <img src="${image}" alt="${product.title} — foto ${index + 1}" loading="lazy">
              </button>
            `).join('')}
          </div>
          ` : ''}
        </div>

        <div class="product-info">
          <div class="product-info__badge-row">
            <span class="badge ${product.badgeType === 'bestseller' ? 'badge--bestseller' : 'badge--new'}">${product.badge}</span>
          </div>

          <h1 class="product-info__title">${product.title}</h1>

          <div class="product-info__rating">
            <div class="stars">${generateStars(product.rating)}</div>
            <span class="product-info__rating-text">${product.rating} (${product.reviewCount} avaliações)</span>
          </div>

          <div class="product-info__prices">
            <span class="product-info__price-sale">${formatCurrency(product.price)}</span>
            ${hasDiscount ? `<span class="product-info__price-compare">${formatCurrency(product.comparePrice)}</span>` : ''}
            ${hasDiscount ? `<span class="product-info__discount-tag">-${discount}% OFF</span>` : ''}
          </div>

          <div class="product-info__installments">
            ou <strong>12x de ${formatCurrency(installments)}</strong> sem juros no cartão
          </div>

          <div class="product-info__description">${product.description}</div>

          <div style="display: flex; align-items: center; gap: 1rem;">
            <div class="quantity-selector">
              <button onclick="changeQty(-1)">−</button>
              <input type="text" class="quantity-selector__value" id="product-qty" value="1" readonly>
              <button onclick="changeQty(1)">+</button>
            </div>
          </div>

          <div class="product-info__buttons">
            <button class="btn btn--primary btn--full" onclick="addToCartFromDetail(${product.id})">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
              Adicionar ao Carrinho
            </button>
            <button class="btn btn--secondary btn--full" onclick="buyNow(${product.id})">
              Comprar Agora
            </button>
          </div>

          <div class="trust-badges">
            <div class="trust-badge">
              <span class="trust-badge__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="19" r="2"/><circle cx="18" cy="19" r="2"/></svg></span>
              <span class="trust-badge__text">Frete Grátis</span>
            </div>
            <div class="trust-badge">
              <span class="trust-badge__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>
              <span class="trust-badge__text">Compra Segura</span>
            </div>
            <div class="trust-badge">
              <span class="trust-badge__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16.5 9"/></svg></span>
              <span class="trust-badge__text">Garantia 30 dias</span>
            </div>
          </div>

          <div class="accordion">
            <div class="accordion__item">
              <button class="accordion__header" onclick="toggleAccordion(this)">
                <span>Descrição Completa</span>
                <span class="accordion__icon">▾</span>
              </button>
              <div class="accordion__content">
                <p>${product.fullDescription}</p>
              </div>
            </div>
            <div class="accordion__item">
              <button class="accordion__header" onclick="toggleAccordion(this)">
                <span>Modo de Uso</span>
                <span class="accordion__icon">▾</span>
              </button>
              <div class="accordion__content">
                <p>${product.howToUse}</p>
              </div>
            </div>
            <div class="accordion__item">
              <button class="accordion__header" onclick="toggleAccordion(this)">
                <span>Ingredientes</span>
                <span class="accordion__icon">▾</span>
              </button>
              <div class="accordion__content">
                <p>${product.ingredients}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  trackMetaEvent('ViewContent', {
    value: product.price,
    content_ids: [product.id],
    content_name: product.title
  });
}

function changeMainImage(thumb, image) {
  document.querySelectorAll('.product-gallery__thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
  const mainImage = document.getElementById('product-main-image');
  if (mainImage) mainImage.src = image;
}

function changeQty(delta) {
  const input = document.getElementById('product-qty');
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;
  if (val > 10) val = 10;
  input.value = val;
}

function addToCartFromDetail(productId) {
  const qty = parseInt(document.getElementById('product-qty').value);
  addToCart(productId, qty);
}

function buyNow(productId) {
  const qty = parseInt(document.getElementById('product-qty').value);
  addToCart(productId, qty);
  closeCartDrawer();
  navigate('checkout');
}

function toggleAccordion(header) {
  const item = header.closest('.accordion__item');
  item.classList.toggle('open');
}

// ===================================================================
// RENDER: CHECKOUT PAGE
// ===================================================================
function renderCheckoutPage() {
  if (state.cart.length === 0) {
    navigate('collection');
    return;
  }

  const main = document.getElementById('main-content');
  const total = getCartTotal();
  const checkoutTotal = state.paymentMethod === 'pix' ? total * 0.95 : total;

  main.innerHTML = `
    <div class="container checkout-page page-transition-enter">
      <div class="checkout-steps">
        <div class="checkout-step ${state.checkoutStep === 1 ? 'active' : ''} ${state.checkoutStep > 1 ? 'completed' : ''}" id="step-1">
          <span class="checkout-step__number">${state.checkoutStep > 1 ? '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 10 3 3 7-7"/></svg>' : '1'}</span>
          <span>Informações</span>
        </div>
        <span class="checkout-step__separator ${state.checkoutStep > 1 ? 'completed' : ''}"></span>
        <div class="checkout-step ${state.checkoutStep === 2 ? 'active' : ''} ${state.checkoutStep > 2 ? 'completed' : ''}" id="step-2">
          <span class="checkout-step__number">${state.checkoutStep > 2 ? '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 10 3 3 7-7"/></svg>' : '2'}</span>
          <span>Envio</span>
        </div>
        <span class="checkout-step__separator ${state.checkoutStep > 2 ? 'completed' : ''}"></span>
        <div class="checkout-step ${state.checkoutStep === 3 ? 'active' : ''}" id="step-3">
          <span class="checkout-step__number">3</span>
          <span>Pagamento</span>
        </div>
      </div>

      <div class="checkout-layout">
        <div class="checkout-form" id="checkout-form-container">
          <div class="checkout-message" id="checkout-message" role="alert" aria-live="polite" hidden></div>
          ${renderCheckoutStep()}
        </div>

        <div class="checkout-summary">
          <h3>Resumo do Pedido</h3>
          ${state.cart.map(item => `
            <div class="checkout-summary-item">
              <div class="checkout-summary-item__image" style="background: ${item.gradient}">
                ${item.image ? `<img src="${item.image}" alt="${item.title}">` : ''}
                <span class="checkout-summary-item__qty">${item.qty}</span>
              </div>
              <div class="checkout-summary-item__info">
                <div class="checkout-summary-item__title">${item.title}</div>
                <div class="checkout-summary-item__price">${formatCurrency(item.price * item.qty)}</div>
              </div>
            </div>
          `).join('')}
          <div class="checkout-totals">
            <div class="checkout-totals__row">
              <span>Subtotal</span>
              <span>${formatCurrency(total)}</span>
            </div>
            <div class="checkout-totals__row checkout-totals__row--shipping">
              <span>Frete</span>
              <span>Grátis</span>
            </div>
            ${state.paymentMethod === 'pix' ? `
            <div class="checkout-totals__row checkout-totals__row--discount">
              <span>Desconto PIX</span>
              <span>-${formatCurrency(total - checkoutTotal)}</span>
            </div>
            ` : ''}
            <div class="checkout-totals__row checkout-totals__row--total">
              <span>Total</span>
              <span>${formatCurrency(checkoutTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCheckoutStep() {
  switch (state.checkoutStep) {
    case 1: return renderStep1();
    case 2: return renderStep2();
    case 3: return renderStep3();
    default: return renderStep1();
  }
}

function renderStep1() {
  const data = state.checkoutData.contact;
  return `
    <h2>Informações de Contato</h2>
    <div class="form-group">
      <label for="email">E-mail *</label>
      <input type="email" id="email" value="${escapeHTML(data.email)}" placeholder="seu@email.com" autocomplete="email" required>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label for="firstName">Nome *</label>
        <input type="text" id="firstName" value="${escapeHTML(data.firstName)}" placeholder="Seu nome" autocomplete="given-name" required>
      </div>
      <div class="form-group">
        <label for="lastName">Sobrenome *</label>
        <input type="text" id="lastName" value="${escapeHTML(data.lastName)}" placeholder="Seu sobrenome" autocomplete="family-name" required>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label for="cpf">CPF *</label>
        <input type="text" id="cpf" value="${escapeHTML(data.cpf)}" placeholder="000.000.000-00" maxlength="14" inputmode="numeric" autocomplete="off" oninput="maskCPF(this)">
      </div>
      <div class="form-group">
        <label for="phone">Telefone *</label>
        <input type="tel" id="phone" value="${escapeHTML(data.phone)}" placeholder="(00) 00000-0000" maxlength="15" inputmode="tel" autocomplete="tel" oninput="maskPhone(this)">
      </div>
    </div>
    <button type="button" class="btn btn--primary btn--full" onclick="goToStep(2)" style="margin-top: 1rem;">
      Continuar para Envio
    </button>
  `;
}

function renderStep2() {
  const data = state.checkoutData.shipping;
  return `
    <h2>Endereço de Entrega</h2>
    <div class="form-group">
      <label for="cep">CEP *</label>
      <input type="text" id="cep" value="${escapeHTML(data.cep)}" placeholder="00000-000" maxlength="9" inputmode="numeric" autocomplete="postal-code" oninput="maskCEP(this)">
    </div>
    <div class="form-group">
      <label for="street">Endereço *</label>
      <input type="text" id="street" value="${escapeHTML(data.street)}" placeholder="Rua, Avenida..." autocomplete="address-line1">
    </div>
    <div class="form-row">
      <div class="form-group">
        <label for="number">Número *</label>
        <input type="text" id="number" value="${escapeHTML(data.number)}" placeholder="Nº" autocomplete="address-line2">
      </div>
      <div class="form-group">
        <label for="complement">Complemento</label>
        <input type="text" id="complement" value="${escapeHTML(data.complement)}" placeholder="Apto, Bloco...">
      </div>
    </div>
    <div class="form-group">
      <label for="neighborhood">Bairro *</label>
      <input type="text" id="neighborhood" value="${escapeHTML(data.neighborhood)}" placeholder="Seu bairro" autocomplete="address-level3">
    </div>
    <div class="form-row">
      <div class="form-group">
        <label for="city">Cidade *</label>
        <input type="text" id="city" value="${escapeHTML(data.city)}" placeholder="Sua cidade" autocomplete="address-level2">
      </div>
      <div class="form-group">
        <label for="state">Estado *</label>
        <select id="state" autocomplete="address-level1">
          ${renderStateOptions(data.state)}
        </select>
      </div>
    </div>
    <div style="display: flex; gap: 1rem; margin-top: 1rem;">
      <button type="button" class="btn btn--secondary" onclick="goToStep(1)" style="flex: 0 0 auto;">
        ← Voltar
      </button>
      <button type="button" class="btn btn--primary btn--full" onclick="goToStep(3)">
        Continuar para Pagamento
      </button>
    </div>
  `;
}

function renderStep3() {
  return `
    <h2>Forma de Pagamento</h2>
    <div class="payment-methods">
      <button type="button" class="payment-method ${state.paymentMethod === 'credit' ? 'selected' : ''}" onclick="selectPayment('credit')" aria-pressed="${state.paymentMethod === 'credit'}">
        <div class="payment-method__radio"></div>
        <span class="payment-method__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg></span>
        <div class="payment-method__info">
          <h4>Cartão de Crédito</h4>
          <p>Parcele em até 12x sem juros</p>
        </div>
      </button>
      <button type="button" class="payment-method ${state.paymentMethod === 'pix' ? 'selected' : ''}" onclick="selectPayment('pix')" aria-pressed="${state.paymentMethod === 'pix'}">
        <div class="payment-method__radio"></div>
        <span class="payment-method__icon payment-method__icon--pix" aria-hidden="true">PIX</span>
        <div class="payment-method__info">
          <h4>PIX</h4>
          <p>Aprovação instantânea • 5% de desconto</p>
        </div>
      </button>
    </div>

    <div id="payment-form-area">
      ${state.paymentMethod === 'credit' ? renderCreditForm() : renderPixForm()}
    </div>

    <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
      <button type="button" class="btn btn--secondary" onclick="goToStep(2)" style="flex: 0 0 auto;">
        ← Voltar
      </button>
      <button type="button" id="finish-checkout-button" class="btn btn--primary btn--full" onclick="finishCheckout()">
        Finalizar Pedido
      </button>
    </div>
    <p class="checkout-security-note">Pagamento processado pela InvictusPay. Os dados do cartão não são armazenados neste site.</p>
  `;
}

function renderCreditForm() {
  const data = state.checkoutData.card;
  const total = getCartTotal();
  return `
    <div class="card-form">
      <button type="button" class="btn btn--secondary btn--small" onclick="fillTestCard()">Preencher exemplo</button>
      <div class="form-group">
        <label for="cardNumber">Número do Cartão *</label>
        <input type="text" id="cardNumber" value="${escapeHTML(data.number)}" placeholder="0000 0000 0000 0000" maxlength="23" inputmode="numeric" autocomplete="cc-number" oninput="maskCard(this)">
      </div>
      <div class="form-group">
        <label for="cardName">Nome no Cartão *</label>
        <input type="text" id="cardName" value="${escapeHTML(data.holderName)}" placeholder="Como está no cartão" autocomplete="cc-name" style="text-transform: uppercase;">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="cardExpiry">Validade *</label>
          <input type="text" id="cardExpiry" value="${escapeHTML(data.expiry)}" placeholder="MM/AA" maxlength="5" inputmode="numeric" autocomplete="cc-exp" oninput="maskExpiry(this)">
        </div>
        <div class="form-group">
          <label for="cardCVV">CVV *</label>
          <input type="password" id="cardCVV" value="${escapeHTML(data.cvv)}" placeholder="000" maxlength="4" inputmode="numeric" autocomplete="cc-csc" oninput="this.value = this.value.replace(/\\D/g, '')">
        </div>
      </div>
      <div class="form-group">
        <label for="installments">Parcelas *</label>
        <select id="installments">
          ${Array.from({ length: 12 }, (_, index) => {
            const installments = index + 1;
            const selected = String(installments) === String(data.installments) ? 'selected' : '';
            return `<option value="${installments}" ${selected}>${installments}x de ${formatCurrency(total / installments)}</option>`;
          }).join('')}
        </select>
      </div>
    </div>
  `;
}

function fillTestCard() {
  const values = {
    cardNumber: '4111111111111111',
    cardName: 'TEST CARD',
    cardExpiry: '12/30',
    cardCVV: '123'
  };
  for (const [id, value] of Object.entries(values)) {
    const field = document.getElementById(id);
    if (field) field.value = value;
  }
  const installments = document.getElementById('installments');
  if (installments) installments.value = '1';
  captureCheckoutStep(3, false);
  showCheckoutMessage('Dados de demonstração preenchidos.', 'info');
}

function renderPixForm() {
  const total = getCartTotal();
  const pixTotal = total * 0.95;
  return `
    <div class="pix-info">
      <div class="pix-info__icon">PIX</div>
      <h4>Pague com PIX</h4>
      <p>Após finalizar o pedido, o QR Code será gerado para pagamento.</p>
      <p style="margin-top: 0.75rem;">
        Total com desconto: <span class="pix-discount">${formatCurrency(pixTotal)}</span>
      </p>
      <p style="font-size: 0.75rem; color: var(--success); margin-top: 0.25rem;">
        Você economiza ${formatCurrency(total - pixTotal)}
      </p>
    </div>
  `;
}

function selectPayment(method) {
  if (!['credit', 'pix'].includes(method)) return;
  if (state.paymentMethod === 'credit') captureCheckoutStep(3, false);
  state.paymentMethod = method;
  renderCheckoutPage();
}

function goToStep(step) {
  if (![1, 2, 3].includes(step)) return;
  const movingForward = step > state.checkoutStep;
  if (!captureCheckoutStep(state.checkoutStep, movingForward)) return;
  state.checkoutStep = step;
  renderCheckoutPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderStateOptions(selectedState) {
  const states = [
    ['AC', 'Acre'], ['AL', 'Alagoas'], ['AP', 'Amapá'], ['AM', 'Amazonas'],
    ['BA', 'Bahia'], ['CE', 'Ceará'], ['DF', 'Distrito Federal'], ['ES', 'Espírito Santo'],
    ['GO', 'Goiás'], ['MA', 'Maranhão'], ['MT', 'Mato Grosso'], ['MS', 'Mato Grosso do Sul'],
    ['MG', 'Minas Gerais'], ['PA', 'Pará'], ['PB', 'Paraíba'], ['PR', 'Paraná'],
    ['PE', 'Pernambuco'], ['PI', 'Piauí'], ['RJ', 'Rio de Janeiro'], ['RN', 'Rio Grande do Norte'],
    ['RS', 'Rio Grande do Sul'], ['RO', 'Rondônia'], ['RR', 'Roraima'], ['SC', 'Santa Catarina'],
    ['SP', 'São Paulo'], ['SE', 'Sergipe'], ['TO', 'Tocantins']
  ];

  return [
    '<option value="">Selecione</option>',
    ...states.map(([value, label]) => (
      `<option value="${value}" ${selectedState === value ? 'selected' : ''}>${label}</option>`
    ))
  ].join('');
}

function fieldValue(id) {
  return document.getElementById(id)?.value?.trim() || '';
}

function captureCheckoutStep(step, validate = true) {
  clearCheckoutErrors();
  const errors = [];

  if (step === 1 && document.getElementById('email')) {
    const contact = {
      email: fieldValue('email'),
      firstName: fieldValue('firstName'),
      lastName: fieldValue('lastName'),
      cpf: fieldValue('cpf'),
      phone: fieldValue('phone')
    };
    state.checkoutData.contact = contact;

    if (validate) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) errors.push(['email', 'Informe um e-mail válido.']);
      if (contact.firstName.length < 2) errors.push(['firstName', 'Informe seu nome.']);
      if (contact.lastName.length < 2) errors.push(['lastName', 'Informe seu sobrenome.']);
      if (!isValidCPF(contact.cpf)) errors.push(['cpf', 'Informe um CPF válido.']);
      if (!/^\d{10,11}$/.test(contact.phone.replace(/\D/g, ''))) errors.push(['phone', 'Informe um telefone com DDD.']);
    }
  }

  if (step === 2 && document.getElementById('cep')) {
    const shipping = {
      cep: fieldValue('cep'),
      street: fieldValue('street'),
      number: fieldValue('number'),
      complement: fieldValue('complement'),
      neighborhood: fieldValue('neighborhood'),
      city: fieldValue('city'),
      state: fieldValue('state')
    };
    state.checkoutData.shipping = shipping;

    if (validate) {
      if (!/^\d{8}$/.test(shipping.cep.replace(/\D/g, ''))) errors.push(['cep', 'Informe um CEP válido.']);
      if (shipping.street.length < 3) errors.push(['street', 'Informe o endereço.']);
      if (!shipping.number) errors.push(['number', 'Informe o número.']);
      if (shipping.neighborhood.length < 2) errors.push(['neighborhood', 'Informe o bairro.']);
      if (shipping.city.length < 2) errors.push(['city', 'Informe a cidade.']);
      if (!/^[A-Z]{2}$/.test(shipping.state)) errors.push(['state', 'Selecione o estado.']);
    }
  }

  if (step === 3 && state.paymentMethod === 'credit' && document.getElementById('cardNumber')) {
    const card = {
      number: fieldValue('cardNumber'),
      holderName: fieldValue('cardName'),
      expiry: fieldValue('cardExpiry'),
      cvv: fieldValue('cardCVV'),
      installments: fieldValue('installments') || '1'
    };
    state.checkoutData.card = card;

    if (validate) {
      if (!isValidCardNumber(card.number)) errors.push(['cardNumber', 'Confira o número do cartão.']);
      if (card.holderName.replace(/\s+/g, ' ').length < 3) errors.push(['cardName', 'Informe o nome impresso no cartão.']);
      if (!isValidCardExpiry(card.expiry)) errors.push(['cardExpiry', 'Informe uma validade futura no formato MM/AA.']);
      if (!/^\d{3,4}$/.test(card.cvv)) errors.push(['cardCVV', 'Informe um CVV válido.']);
      if (!/^([1-9]|1[0-2])$/.test(card.installments)) errors.push(['installments', 'Selecione o número de parcelas.']);
    }
  }

  if (errors.length) {
    errors.forEach(([id]) => {
      const field = document.getElementById(id);
      if (field) {
        field.classList.add('is-invalid');
        field.setAttribute('aria-invalid', 'true');
      }
    });
    showCheckoutMessage(errors[0][1]);
    document.getElementById(errors[0][0])?.focus();
    return false;
  }

  return true;
}

function clearCheckoutErrors() {
  document.querySelectorAll('.checkout-form .is-invalid').forEach(field => {
    field.classList.remove('is-invalid');
    field.removeAttribute('aria-invalid');
  });
  const message = document.getElementById('checkout-message');
  if (message) {
    message.hidden = true;
    message.textContent = '';
    message.className = 'checkout-message';
  }
}

function showCheckoutMessage(text, type = 'error') {
  const message = document.getElementById('checkout-message');
  if (!message) return;
  message.textContent = text;
  message.className = `checkout-message checkout-message--${type}`;
  message.hidden = false;
}

function isValidCPF(value) {
  const cpf = value.replace(/\D/g, '');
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
  const digits = value.replace(/\D/g, '');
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

function isValidCardExpiry(value) {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  const expiry = new Date(year, month, 0, 23, 59, 59);
  return expiry >= new Date();
}

async function finishCheckout() {
  const button = document.getElementById('finish-checkout-button');
  if (!button || !captureCheckoutStep(3, true)) return;

  const originalText = button.textContent;
  try {
    button.textContent = 'Processando pagamento...';
    button.disabled = true;
    showCheckoutMessage('Conectando ao ambiente seguro de pagamento...', 'info');

    const contact = state.checkoutData.contact;
    const shipping = state.checkoutData.shipping;
    const cardData = state.checkoutData.card;
    const [expMonth, expYear] = cardData.expiry.split('/');

    const payload = {
      payment_method: state.paymentMethod === 'credit' ? 'credit_card' : 'pix',
      items: state.cart.map(item => ({ id: item.id, quantity: item.qty })),
      customer: {
        name: `${contact.firstName} ${contact.lastName}`.trim(),
        email: contact.email,
        document: contact.cpf.replace(/\D/g, ''),
        phone_number: contact.phone.replace(/\D/g, '')
      },
      shipping: {
        zip_code: shipping.cep.replace(/\D/g, ''),
        street_name: shipping.street,
        number: shipping.number,
        complement: shipping.complement,
        neighborhood: shipping.neighborhood,
        city: shipping.city,
        state: shipping.state
      },
      ...(state.paymentMethod === 'credit' ? {
        installments: Number(cardData.installments),
        card: {
          number: cardData.number.replace(/\D/g, ''),
          holder_name: cardData.holderName,
          exp_month: expMonth,
          exp_year: `20${expYear}`,
          cvv: cardData.cvv
        }
      } : {})
    };

    trackMetaEvent('AddPaymentInfo', {
      value: state.paymentMethod === 'pix' ? getCartTotal() * 0.95 : getCartTotal(),
      content_ids: state.cart.map(item => item.id),
      payment_method: payload.payment_method
    });

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 35000);
    const testCard = state.paymentMethod === 'credit' && CHECKOUT_TEST_MODE;
    const endpoint = testCard ? '/api/test-checkout-capture' : '/api/checkout';
    if (testCard) {
      payload.fixture = true;
      payload.test_user = 'TEST_USER';
    }
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timeout);

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data.success || !data.payment) {
      throw new Error(data.error || 'O pagamento não foi concluído. Confira os dados e tente novamente.');
    }

    state.lastPayment = data.payment;
    sessionStorage.setItem('tl_last_payment', JSON.stringify(data.payment));
    state.checkoutData.card = { number: '', holderName: '', expiry: '', cvv: '', installments: '1' };
    state.cart = [];
    saveCart();
    navigate('checkout-success');
  } catch (err) {
    const message = err.name === 'AbortError'
      ? 'A operação demorou mais que o esperado. Tente novamente.'
      : err.message;
    showCheckoutMessage(message || 'Ocorreu um erro ao processar o pagamento.');
    button.textContent = originalText;
    button.disabled = false;
  }
}

// ===================================================================
// RENDER: CHECKOUT SUCCESS
// ===================================================================
function renderCheckoutSuccess() {
  const main = document.getElementById('main-content');
  const payment = state.lastPayment || loadLastPayment();

  if (!payment) {
    main.innerHTML = `
      <div class="container page-transition-enter">
        <div class="checkout-success">
          <h1>Resumo indisponível</h1>
          <p>Volte para a loja para iniciar um novo pedido.</p>
          <button class="btn btn--primary" onclick="navigate('collection')">Voltar para a loja</button>
        </div>
      </div>
    `;
    return;
  }

  const isPix = payment.method === 'pix';
  const isPaid = payment.status === 'paid' || payment.status === 'approved';
  const pixCode = isPix ? payment.pix_code : '';
  const pixImage = isPix && /^data:image\//.test(payment.qr_code || '') ? payment.qr_code : '';
  const heading = isPaid ? 'Pagamento aprovado' : (isPix ? 'PIX gerado' : 'Pedido recebido');
  const description = isPaid
    ? 'Seu pagamento foi aprovado e o pedido já está em processamento.'
    : (isPix
      ? 'Faça o pagamento pelo QR Code ou pelo código Copia e Cola para confirmar o pedido.'
      : 'O pagamento está em análise. Você receberá a atualização no e-mail informado.');

  main.innerHTML = `
    <div class="container page-transition-enter">
      <div class="checkout-success">
        <div class="checkout-success__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 12 4 4 8-9"/></svg></div>
        <h1>${heading}</h1>
        <p>${description}</p>
        <div class="checkout-success__order">
          Referência: <strong>${escapeHTML(payment.hash || 'em processamento')}</strong>
        </div>

        ${pixCode ? `
        <div class="pix-payment-box">
          <h3>Pagamento via PIX</h3>
          <p>Escaneie o QR Code ou copie o código abaixo.</p>
          ${pixImage ? `<img class="pix-payment-box__qr" src="${escapeHTML(pixImage)}" alt="QR Code PIX">` : ''}
          <div class="pix-payment-box__code" id="pix-copy-code">
            ${escapeHTML(pixCode)}
          </div>
          <button type="button" class="btn btn--secondary btn--full" onclick="copyPixCode()">Copiar código PIX</button>
          ${payment.expires_at ? `<small>Válido até ${escapeHTML(formatPaymentDate(payment.expires_at))}</small>` : ''}
        </div>
        ` : ''}

        <button class="btn btn--primary" onclick="navigate('collection')" style="margin-top: 1rem;">
          Voltar para a loja
        </button>
      </div>
    </div>
  `;

  if (isPaid) launchConfetti();
  if (isPix && !isPaid && payment.hash) startPixStatusPolling(payment.hash);
}

function stopPixStatusPolling() {
  if (pixStatusTimer) clearTimeout(pixStatusTimer);
  pixStatusTimer = null;
}

function startPixStatusPolling(hash) {
  stopPixStatusPolling();
  const check = async () => {
    if (state.currentPage !== 'checkout-success') return;
    try {
      const response = await fetch(`/api/payment-status?hash=${encodeURIComponent(hash)}`, {
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.paid) {
        const payment = state.lastPayment || loadLastPayment() || {};
        payment.status = data.status;
        state.lastPayment = payment;
        sessionStorage.setItem('tl_last_payment', JSON.stringify(payment));
        navigate('checkout-confirmed');
        return;
      }
      if (response.ok && data.pix_code) {
        const payment = state.lastPayment || loadLastPayment() || {};
        if (!payment.pix_code || !payment.qr_code) {
          payment.pix_code = data.pix_code;
          payment.qr_code = data.qr_code || payment.qr_code || '';
          payment.method = 'pix';
          payment.status = data.status || payment.status;
          state.lastPayment = payment;
          sessionStorage.setItem('tl_last_payment', JSON.stringify(payment));
          renderCheckoutSuccess();
          return;
        }
      }
    } catch {}
    pixStatusTimer = setTimeout(check, 5000);
  };
  pixStatusTimer = setTimeout(check, 3000);
}

async function renderCheckoutConfirmed() {
  const main = document.getElementById('main-content');
  const payment = state.lastPayment || loadLastPayment();
  if (!payment?.hash) {
    navigate('collection');
    return;
  }

  main.innerHTML = `
    <div class="container page-transition-enter"><div class="checkout-success">
      <h1>Confirmando pagamento...</h1><p>Aguarde alguns instantes.</p>
    </div></div>`;

  try {
    const response = await fetch(`/api/payment-status?hash=${encodeURIComponent(payment.hash)}`, {
      headers: { Accept: 'application/json' }, cache: 'no-store'
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.paid) {
      navigate('checkout-success');
      return;
    }
    payment.status = data.status;
    state.lastPayment = payment;
    sessionStorage.setItem('tl_last_payment', JSON.stringify(payment));
  } catch {
    navigate('checkout-success');
    return;
  }

  main.innerHTML = `
    <div class="container page-transition-enter">
      <div class="checkout-success">
        <div class="checkout-success__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 12 4 4 8-9"/></svg></div>
        <h1>Pagamento confirmado</h1>
        <p>Obrigado pela compra! Seu pedido foi recebido e já está em processamento.</p>
        ${payment?.hash ? `<div class="checkout-success__order">Referência: <strong>${escapeHTML(payment.hash)}</strong></div>` : ''}
        <div id="purchase-pixel-slot" data-purchase-confirmed="true"></div>
        <button class="btn btn--primary" onclick="navigate('collection')" style="margin-top: 1rem;">Voltar para a loja</button>
      </div>
    </div>
  `;
  window.dispatchEvent(new CustomEvent('tourlissie:purchase-confirmed', {
    detail: { hash: payment?.hash || '', amount: payment?.amount || null, currency: 'BRL' }
  }));
  launchConfetti();
}

async function copyPixCode() {
  const code = state.lastPayment?.pix_code || loadLastPayment()?.pix_code;
  if (!code) return;

  try {
    await navigator.clipboard.writeText(code);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = code;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    textarea.remove();
  }
  showToast('Código copiado', 'Cole no aplicativo do seu banco para pagar.');
}

function formatPaymentDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short'
  }).format(date);
}

function launchConfetti() {
  const colors = ['#FF6A9C', '#FFD700', '#00A341', '#7986cb', '#FF8A65', '#AB47BC'];
  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = (Math.random() * 8 + 5) + 'px';
    confetti.style.height = (Math.random() * 8 + 5) + 'px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
    confetti.style.animationDelay = Math.random() * 1 + 's';
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
}

// ===================================================================
// INPUT MASKS
// ===================================================================
function maskCPF(input) {
  let v = input.value.replace(/\D/g, '');
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  input.value = v;
}

function maskPhone(input) {
  let v = input.value.replace(/\D/g, '');
  v = v.replace(/^(\d{2})(\d)/, '($1) $2');
  v = v.replace(/(\d{5})(\d)/, '$1-$2');
  input.value = v;
}

function maskCEP(input) {
  let v = input.value.replace(/\D/g, '');
  v = v.replace(/(\d{5})(\d)/, '$1-$2');
  input.value = v;
}

function maskCard(input) {
  let v = input.value.replace(/\D/g, '');
  v = v.replace(/(\d{4})(?=\d)/g, '$1 ');
  input.value = v;
}

function maskExpiry(input) {
  let v = input.value.replace(/\D/g, '');
  v = v.replace(/(\d{2})(\d)/, '$1/$2');
  input.value = v;
}

// ===================================================================
// SCROLL REVEAL
// ===================================================================
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
}

// ===================================================================
// HEADER SCROLL EFFECT
// ===================================================================
function initHeaderScroll() {
  const header = document.querySelector('.header');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });
}

// ===================================================================
// INITIALIZATION
// ===================================================================
document.addEventListener('DOMContentLoaded', () => {
  handleRoute();
  updateCartBadge();
  initHeaderScroll();
  initScrollReveal();
});

window.addEventListener('hashchange', handleRoute);
