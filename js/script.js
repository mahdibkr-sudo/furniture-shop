/* ==============================
   Miracle Furniture (مبلمان میراکل)
   Lean, SEO-safe & Lazy-Loading Core Script
   ============================== */
'use strict';

const PRODUCT_ROUTES = {
  1: '/products/mochi-sofa',
  2: '/products/radis-sofa',
  3: '/products/l-tanish-sofa',
  4: '/products/luna-coffee-table',
  5: '/products/rema-coffee-table',
  6: '/products/euphoria-sofa',
  7: '/products/mochi-armchair',
  8: '/products/l-tanish-armchair'
};

const ARTICLE_ROUTES = {
  1: '/articles/buying-comfortable-sofa-guide',
  2: '/articles/matching-sofa-with-home-decor',
  3: '/articles/fabric-sofa-care-guide',
  4: '/articles/coffee-table-living-room-guide'
};

const MASK_PATHS = {
  1: '/images/masks/mask-1.webp',
  2: '/images/masks/mask-2.webp',
  3: '/images/masks/mask-3.webp',
  6: '/images/masks/mask-6.webp',
  7: '/images/masks/mask-7.webp',
  8: '/images/masks/mask-8.webp'
};

const FABRIC_COLORS = [
  { id: 'original', name: 'کرم شیری (رنگ اصلی کاتالوگ)', color: null, hex: '#FAF3E8', isLight: true },
  { id: 'light-brown', name: 'قهوه‌ای روشن (شنی / کاراملی)', color: '#C89B6D', hex: '#C89B6D' },
  { id: 'mocha', name: 'نسکافه‌ای / قهوه‌ای موکا', color: '#9E7453', hex: '#9E7453' },
  { id: 'chocolate', name: 'شکلاتی گرم / بلوطی', color: '#63402A', hex: '#63402A' },
  { id: 'soft-grey', name: 'طوسی فیلی مینیمال', color: '#9FA3A8', hex: '#9FA3A8', isLight: true },
  { id: 'dark-grey', name: 'طوسی ذغالی شیک', color: '#53565C', hex: '#53565C' },
  { id: 'emerald', name: 'سبز یشمی سلطنتی', color: '#3D5948', hex: '#3D5948' },
  { id: 'navy', name: 'سرمه‌ای عمیق کلاسیک', color: '#293B52', hex: '#293B52' },
  { id: 'mustard', name: 'خردلی کتان گرم', color: '#CCA046', hex: '#CCA046' },
  { id: 'burgundy', name: 'زرشکی مخملی', color: '#7A2D35', hex: '#7A2D35' }
];

/* ==============================
   1. Header Scroll State (Passive)
   ============================== */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  let ticking = false;

  const update = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

/* ==============================
   2. Scroll Reveal (Below-the-fold only)
   ============================== */
function initRevealAnimations() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 80px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ==============================
   3. Clickable Cards Accessibility Helper
   ============================== */
function initClickableCards() {
  document.querySelectorAll('.product-card').forEach(card => {
    const primaryLink = card.querySelector('a[href]');
    if (!primaryLink) return;
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      window.location.href = primaryLink.getAttribute('href');
    });
  });
}

/* ==============================
   4. Lazy-Loaded Fabric Color Customizer
   ============================== */
function initProductColorCustomizer() {
  const customizer = document.getElementById('colorCustomizer');
  const overlay = document.getElementById('fabricOverlay');
  const swatchesGrid = document.getElementById('colorSwatchesGrid');
  if (!customizer || !overlay || !swatchesGrid) return;

  const mainEl = document.getElementById('productMain');
  const productId = Number(customizer.dataset.productId || (mainEl && mainEl.dataset.productId) || 0);
  const maskUrl = customizer.dataset.maskSrc || MASK_PATHS[productId];
  const productName = customizer.dataset.productName || (document.getElementById('productTitle')?.textContent.trim()) || 'مبل میراکل';

  if (!maskUrl) {
    customizer.style.display = 'none';
    overlay.style.display = 'none';
    return;
  }

  const liveBadge = document.getElementById('fabricLiveBadge');
  const liveText = document.getElementById('fabricLiveText');
  const activeColorName = document.getElementById('activeColorName');
  const resetBtn = document.getElementById('resetColorBtn');
  const consultBtn = document.getElementById('consultBtn');

  let maskLoaded = false;
  let activeSwatchEl = null;

  function ensureMaskLoaded() {
    if (maskLoaded) return;
    maskLoaded = true;
    // Preload lightweight lossless WebP alpha mask lazily (2-10 KB)
    const preloadImg = new Image();
    preloadImg.decoding = 'async';
    preloadImg.src = maskUrl;

    overlay.style.display = 'block';
    overlay.style.webkitMaskImage = `url("${maskUrl}")`;
    overlay.style.maskImage = `url("${maskUrl}")`;
    overlay.style.webkitMaskSize = '100% 100%';
    overlay.style.maskSize = '100% 100%';
    overlay.style.webkitMaskPosition = 'center';
    overlay.style.maskPosition = 'center';
    overlay.style.webkitMaskRepeat = 'no-repeat';
    overlay.style.maskRepeat = 'no-repeat';
  }

  // Lazy prefetch mask on hover/focus/touch or browser idle time (never blocks LCP)
  customizer.addEventListener('pointerenter', ensureMaskLoaded, { once: true, passive: true });
  customizer.addEventListener('touchstart', ensureMaskLoaded, { once: true, passive: true });
  customizer.addEventListener('focusin', ensureMaskLoaded, { once: true });

  if ('requestIdleCallback' in window) {
    requestIdleCallback(ensureMaskLoaded, { timeout: 2500 });
  } else {
    setTimeout(ensureMaskLoaded, 1800);
  }

  function updateConsultLinks(colorName) {
    if (consultBtn) {
      const msg = colorName
        ? `سلام، قصد استعلام قیمت و مشاوره برای ${productName} با رنگ پارچه «${colorName}» را دارم.`
        : `سلام، قصد استعلام قیمت و مشاوره برای ${productName} را دارم.`;
      consultBtn.href = `https://wa.me/989132160811?text=${encodeURIComponent(msg)}`;
      const labelSpan = consultBtn.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent = colorName ? `استعلام قیمت (${colorName})` : 'درخواست خرید و مشاوره';
      }
    }

    document.querySelectorAll('#specsGrid .spec-item').forEach(item => {
      const label = item.querySelector('.spec-label');
      const val = item.querySelector('.spec-value');
      if (label && label.textContent.includes('پارچه') && val) {
        if (!val.dataset.defaultValue) val.dataset.defaultValue = val.textContent;
        val.textContent = colorName ? `رنگ انتخابی: ${colorName}` : val.dataset.defaultValue;
      }
    });
  }

  function applyColor(colorVal, name, swatchEl) {
    ensureMaskLoaded();
    if (activeSwatchEl) {
      activeSwatchEl.classList.remove('active');
      activeSwatchEl.setAttribute('aria-pressed', 'false');
    }
    if (swatchEl) {
      swatchEl.classList.add('active');
      swatchEl.setAttribute('aria-pressed', 'true');
      activeSwatchEl = swatchEl;
    }

    if (activeColorName) activeColorName.textContent = name;

    if (!colorVal) {
      overlay.classList.remove('active');
      overlay.style.backgroundColor = 'transparent';
      if (liveBadge) liveBadge.style.display = 'none';
      updateConsultLinks(null);
    } else {
      overlay.style.backgroundColor = colorVal;
      overlay.classList.add('active');
      if (liveBadge) {
        liveBadge.style.display = 'inline-flex';
        if (liveText) liveText.textContent = `پیش‌نمایش: ${name}`;
      }
      updateConsultLinks(name);
    }
  }

  // Render swatches cleanly
  swatchesGrid.innerHTML = '';
  FABRIC_COLORS.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `color-swatch-item${item.isLight ? ' light' : ''}${index === 0 ? ' active' : ''}`;
    btn.style.backgroundColor = item.hex;
    btn.setAttribute('aria-label', item.name);
    btn.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');

    const tip = document.createElement('span');
    tip.className = 'color-swatch-tooltip';
    tip.textContent = item.name;
    btn.appendChild(tip);

    if (index === 0) activeSwatchEl = btn;
    btn.addEventListener('click', () => applyColor(item.color, item.name, btn));
    swatchesGrid.appendChild(btn);
  });

  // Custom color picker swatch
  const customWrap = document.createElement('div');
  customWrap.className = 'color-swatch-item color-swatch-custom';
  customWrap.title = 'انتخاب رنگ دلخواه';

  const customTip = document.createElement('span');
  customTip.className = 'color-swatch-tooltip';
  customTip.textContent = 'پالت رنگ دلخواه';

  const colorInput = document.createElement('input');
  colorInput.type = 'color';
  colorInput.value = '#C89B6D';
  colorInput.setAttribute('aria-label', 'انتخاب رنگ سفارشی پارچه');

  customWrap.append(customTip, colorInput);
  colorInput.addEventListener('input', (e) => {
    const hex = e.target.value;
    applyColor(hex, `رنگ سفارشی (${hex})`, customWrap);
  });
  customWrap.addEventListener('click', (e) => {
    if (e.target !== colorInput) colorInput.click();
  });
  swatchesGrid.appendChild(customWrap);

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const firstSwatch = swatchesGrid.querySelector('.color-swatch-item');
      applyColor(null, FABRIC_COLORS[0].name, firstSwatch);
    });
  }

  updateConsultLinks(null);
}

/* ==============================
   5. Legacy ?id= Fallback Redirect
   (In case static host doesn't execute CF Pages Functions)
   ============================== */
function initLegacyQueryFallback() {
  const path = window.location.pathname.replace(/\/+$/, '');
  const id = Number(new URLSearchParams(window.location.search).get('id'));

  if ((path === '/product' || path === '/product.html') && id && PRODUCT_ROUTES[id]) {
    window.location.replace(PRODUCT_ROUTES[id]);
  } else if ((path === '/blog-post' || path === '/blog-post.html') && id && ARTICLE_ROUTES[id]) {
    window.location.replace(ARTICLE_ROUTES[id]);
  }
}

/* ==============================
   6. Initialize
   ============================== */
document.addEventListener('DOMContentLoaded', () => {
  try {
    initLegacyQueryFallback();
    initHeaderScroll();
    initRevealAnimations();
    initClickableCards();
    initProductColorCustomizer();
  } catch (err) {
    console.error('Miracle init error:', err);
  }
});
