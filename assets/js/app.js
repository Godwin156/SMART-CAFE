/* Shared App Logic — Smart Café & Bakery */
(function () {
  'use strict';

  const DATA = window.CAFE_DATA;
  const CART_KEY = 'smart_cafe_cart_v1';

  /* ---------- Utilities ---------- */
  const formatPrice = (num) => `${DATA.business.currency}${Number(num).toFixed(2)}`;

  const getCart = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const saveCart = (cart) => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* storage unavailable */
    }
  };

  const findMenuItem = (id) => DATA.menu.find((item) => item.id === id);

  let toastTimer = null;
  const showToast = (msg) => {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
  };

  /* ---------- Live Open / Closed Badge ---------- */
  const formatHour = (h) => {
    const hrs = Math.floor(h);
    const mins = Math.round((h - hrs) * 60);
    const period = hrs >= 12 ? 'PM' : 'AM';
    const h12 = hrs % 12 === 0 ? 12 : hrs % 12;
    return `${h12}:${String(mins).padStart(2, '0')} ${period}`;
  };

  const updateHoursUI = () => {
    const now = new Date();
    const dayIdx = now.getDay();
    const currentDec = now.getHours() + now.getMinutes() / 60;
    const today = DATA.business.hours[dayIdx];
    const isOpen = currentDec >= today.open && currentDec < today.close;

    document.querySelectorAll('[data-open-status]').forEach((badge) => {
      badge.classList.toggle('is-closed', !isOpen);
      if (isOpen) {
        badge.textContent = `Open now · Until ${formatHour(today.close)}`;
      } else if (currentDec < today.open) {
        badge.textContent = `Closed · Opens ${formatHour(today.open)} today`;
      } else {
        const nextDay = DATA.business.hours[(dayIdx + 1) % 7];
        badge.textContent = `Closed · Opens ${nextDay.short} ${formatHour(nextDay.open)}`;
      }
    });

    document.querySelectorAll('[data-hours-list]').forEach((list) => {
      list.innerHTML = DATA.business.hours
        .map(
          (entry, idx) =>
            `<li class="${idx === dayIdx ? 'is-today' : ''}"><span>${entry.day}${idx === dayIdx ? ' (Today)' : ''}</span><span>${entry.label}</span></li>`
        )
        .join('');
    });
  };

  /* ---------- Header Scroll State & Mobile Drawer ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');
  const cartDrawer = document.querySelector('[data-cart-drawer]');

  const closeAllDrawers = () => {
    mobileDrawer?.classList.remove('is-open');
    cartDrawer?.classList.remove('is-open');
    backdrop?.classList.remove('is-open');
    document.body.style.overflow = '';
    document.querySelector('[data-open-menu]')?.setAttribute('aria-expanded', 'false');
  };

  const openMobileMenu = () => {
    closeAllDrawers();
    mobileDrawer?.classList.add('is-open');
    backdrop?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    document.querySelector('[data-open-menu]')?.setAttribute('aria-expanded', 'true');
  };

  const openCart = () => {
    closeAllDrawers();
    renderCart();
    cartDrawer?.classList.add('is-open');
    backdrop?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-menu]')) openMobileMenu();
    if (e.target.closest('[data-open-cart]')) openCart();
    if (e.target.closest('[data-close-drawer]') || e.target === backdrop) closeAllDrawers();

    const addBtn = e.target.closest('[data-add-to-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addToCart);
    }

    const qtyBtn = e.target.closest('[data-cart-qty]');
    if (qtyBtn) {
      updateCartQty(qtyBtn.dataset.id, Number(qtyBtn.dataset.cartQty));
    }

    if (e.target.closest('[data-cart-copy]')) {
      copyOrderSummary();
    }
    if (e.target.closest('[data-cart-demo-submit]')) {
      confirmDemoOrder();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDrawers();
  });

  /* ---------- Cart Logic ---------- */
  const updateCartBadges = () => {
    const totalCount = getCart().reduce((sum, entry) => sum + entry.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(totalCount);
    });
  };

  const addToCart = (id) => {
    const item = findMenuItem(id);
    if (!item) return;
    const cart = getCart();
    const existing = cart.find((c) => c.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id, qty: 1 });
    }
    saveCart(cart);
    updateCartBadges();
    showToast(`Added ${item.name} to pickup bag`);
  };

  const updateCartQty = (id, delta) => {
    let cart = getCart();
    const idx = cart.findIndex((c) => c.id === id);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart(cart);
    updateCartBadges();
    renderCart();
  };

  const buildOrderText = () => {
    const cart = getCart();
    const pickupSlot = document.querySelector('#pickup-time')?.value || 'Next available (20 min)';
    let subtotal = 0;
    const lines = cart
      .map((entry) => {
        const item = findMenuItem(entry.id);
        if (!item) return null;
        const lineTotal = item.price * entry.qty;
        subtotal += lineTotal;
        return `- ${entry.qty}x ${item.name} (${formatPrice(lineTotal)})`;
      })
      .filter(Boolean);
    const tax = subtotal * DATA.business.taxRate;
    const total = subtotal + tax;
    return [
      `Pickup Order — ${DATA.business.name}`,
      `Pickup Time: ${pickupSlot}`,
      '',
      ...lines,
      '',
      `Subtotal: ${formatPrice(subtotal)}`,
      `Est. Tax: ${formatPrice(tax)}`,
      `Total: ${formatPrice(total)}`
    ].join('\n');
  };

  const copyOrderSummary = async () => {
    const text = buildOrderText();
    try {
      await navigator.clipboard.writeText(text);
      showToast('Order summary copied to clipboard');
    } catch {
      showToast('Could not copy automatically — use WhatsApp or Confirm');
    }
  };

  const confirmDemoOrder = () => {
    const slot = document.querySelector('#pickup-time')?.value || 'Next available (20 min)';
    const orderNum = 'SC-' + String(Math.floor(1000 + Math.random() * 9000));
    saveCart([]);
    updateCartBadges();
    const body = document.querySelector('[data-cart-body]');
    const foot = document.querySelector('[data-cart-foot]');
    if (body) {
      body.innerHTML = `
        <div class="cart-confirm">
          <strong>Demo order reserved (${orderNum})</strong>
          <p style="margin:0.5rem 0 0;">Thank you! Your pickup window is <strong>${slot}</strong> at ${DATA.business.addressShort}. To take real online payments, connect Square or Stripe in your store setup.</p>
        </div>
      `;
    }
    if (foot) foot.innerHTML = `<button class="btn btn--primary btn--block" data-close-drawer type="button">Done</button>`;
  };

  const renderCart = () => {
    const body = document.querySelector('[data-cart-body]');
    const foot = document.querySelector('[data-cart-foot]');
    if (!body || !foot) return;

    const cart = getCart().filter((entry) => findMenuItem(entry.id));
    if (cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <path d="M3 6h18"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <p><strong>Your pickup bag is empty.</strong><br>Fresh pastries and coffee are waiting on the menu.</p>
          <a href="menu.html" class="btn btn--primary btn--sm" data-close-drawer>Browse Menu</a>
        </div>
      `;
      foot.innerHTML = '';
      return;
    }

    let subtotal = 0;
    body.innerHTML = cart
      .map((entry) => {
        const item = findMenuItem(entry.id);
        const lineTotal = item.price * entry.qty;
        subtotal += lineTotal;
        return `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.alt}" width="64" height="64" loading="lazy">
            <div>
              <p class="cart-item__title">${item.name}</p>
              <span class="cart-item__price">${formatPrice(item.price)} each · ${formatPrice(lineTotal)}</span>
            </div>
            <div class="qty-controls" aria-label="Quantity for ${item.name}">
              <button class="qty-btn" type="button" data-cart-qty="-1" data-id="${item.id}" aria-label="Decrease quantity">−</button>
              <span class="qty-val">${entry.qty}</span>
              <button class="qty-btn" type="button" data-cart-qty="1" data-id="${item.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
        `;
      })
      .join('');

    const tax = subtotal * DATA.business.taxRate;
    const total = subtotal + tax;
    const waUrl = `https://wa.me/${DATA.business.whatsappNumber}?text=${encodeURIComponent(buildOrderText())}`;

    foot.innerHTML = `
      <div class="field" style="margin-bottom:0.2rem;">
        <label for="pickup-time">Pickup Window</label>
        <select id="pickup-time">
          <option>Next available (15–20 min)</option>
          <option>In 30 minutes</option>
          <option>In 1 hour</option>
          <option>Tomorrow morning (8:00 AM)</option>
        </select>
      </div>
      <div>
        <div class="cart-summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
        <div class="cart-summary-row"><span>Est. Tax</span><span>${formatPrice(tax)}</span></div>
        <div class="cart-summary-row cart-summary-row--total"><span>Total</span><span>${formatPrice(total)}</span></div>
      </div>
      <button class="btn btn--accent btn--block" type="button" data-cart-demo-submit>Confirm Pickup Order</button>
      <div class="cart-actions-row">
        <button class="btn btn--outline btn--sm" type="button" data-cart-copy>Copy Summary</button>
        <a class="btn btn--outline btn--sm" href="${waUrl}" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
      </div>
    `;
  };

  /* ---------- Featured Menu Card Renderer (Home Page) ---------- */
  const renderMenuCard = (item) => {
    const tagBadges = item.tags
      .slice(0, 2)
      .map((t) => {
        const cls = t === 'Vegan' ? 'tag--vegan' : t === 'Gluten-Free' ? 'tag--gf' : '';
        return `<span class="tag ${cls}">${t}</span>`;
      })
      .join('');
    const popularBadge = item.tags.includes('Popular') ? '<span class="card__badge">Popular</span>' : '';
    return `
      <article class="card reveal">
        <div class="card__media">
          <img src="${item.image}" alt="${item.alt}" width="480" height="360" loading="lazy" decoding="async">
          ${popularBadge}
        </div>
        <div class="card__body">
          <div class="card__row">
            <h3 class="card__title">${item.name}</h3>
            <span class="card__price">${formatPrice(item.price)}</span>
          </div>
          <p class="card__desc">${item.description}</p>
          <div class="card__footer">
            <div class="tags">${tagBadges}</div>
            <button class="btn btn--primary btn--sm" type="button" data-add-to-cart="${item.id}">+ Add</button>
          </div>
        </div>
      </article>
    `;
  };

  const featuredGrid = document.querySelector('[data-featured-grid]');
  if (featuredGrid) {
    featuredGrid.innerHTML = DATA.menu
      .filter((item) => item.featured)
      .slice(0, 6)
      .map(renderMenuCard)
      .join('');
  }

  /* ---------- Newsletter Form ---------- */
  document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const feedback = form.parentElement.querySelector('[data-newsletter-feedback]');
      const val = input?.value.trim() || '';
      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        if (feedback) feedback.textContent = 'Please enter a valid email address.';
        input?.focus();
        return;
      }
      if (feedback) feedback.textContent = 'You are on the list! Watch for Friday pastry drops.';
      form.reset();
    });
  });

  /* ---------- Click-to-Load Interactive Map Facade ---------- */
  document.querySelectorAll('[data-load-map]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const facade = btn.closest('.map-facade');
      if (!facade) return;
      const query = encodeURIComponent(DATA.business.mapQuery);
      facade.innerHTML = `<iframe title="Map showing ${DATA.business.name}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed"></iframe>`;
    });
  });

  /* ---------- Scroll Reveal Observer ---------- */
  const observeReveals = () => {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    items.forEach((el) => io.observe(el));
  };

  /* Expose helpers for menu.js */
  window.CAFE_UI = {
    formatPrice,
    renderMenuCard,
    observeReveals
  };

  /* Dynamic Copyright Year */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* Boot */
  updateHoursUI();
  updateCartBadges();
  observeReveals();
})();
