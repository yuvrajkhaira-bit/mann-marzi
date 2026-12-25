/* ==========================================================================
   MANN MARZI — Storefront Logic & Interactive Commerce Engine
   ========================================================================== */

(() => {
  'use strict';

  const CURRENCIES = {
    INR: { symbol: '₹', rate: 1, label: 'INR' },
    USD: { symbol: '$', rate: 0.012, label: 'USD' },
    AED: { symbol: 'AED ', rate: 0.044, label: 'AED' },
  };

  const FREE_SHIPPING_INR = 5000;
  const SHIPPING_FEE_INR = 290;
  const PROMO_CODE = 'MARZI10';

  const PRODUCTS = [
    {
      id: 'obsidian-hoodie',
      name: 'Obsidian Heavy Hoodie',
      category: 'hoodies',
      priceINR: 6490,
      spec: '520 GSM · French Terry',
      tag: 'Bestseller',
      images: ['assets/obsidian-hoodie.webp', 'assets/detail-aglets.webp'],
      alt: 'Obsidian Heavy Hoodie in matte black with brushed gold aglets',
      description:
        'Our signature drop-shoulder pullover cut from custom-milled 520 GSM organic French terry. Engineered with a structured double-layer hood that stands on its own, finished with solid brushed antique gold aglets.',
      details: [
        '520 GSM 100% long-staple combed cotton French terry',
        'Solid brushed antique gold brass drawcord aglets',
        'Boxy architectural fit with reinforced rib cuffs',
        'Enzyme-washed matte obsidian finish — zero shrinkage',
      ],
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: 'sovereign-zip',
      name: 'Sovereign Facet Zip',
      category: 'hoodies',
      priceINR: 7990,
      spec: '520 GSM · Angular Panels',
      tag: 'Limited',
      images: ['assets/sovereign-zip.webp', 'assets/logo-mark.webp'],
      alt: 'Sovereign Facet Zip black hoodie with geometric shoulder seams and gold zipper',
      description:
        'Inspired directly by the geometric planes of our emblem. Cut with sculpted angular shoulder paneling and secured by a heavy-gauge two-way brushed gold zipper that moves smoothly from hem to collar.',
      details: [
        'Multi-panel faceted shoulder & sleeve architecture',
        'Custom two-way brushed brass zipper with engraved pull',
        '520 GSM dense looped-back cotton jersey',
        'Deep welt pockets with concealed bar-tack reinforcement',
      ],
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: 'gilded-bomber',
      name: 'Gilded Atelier Bomber',
      category: 'outerwear',
      priceINR: 12490,
      spec: 'Wool Blend · Satin Trim',
      tag: 'Flagship',
      images: ['assets/gilded-bomber.webp', 'assets/detail-zipper.webp'],
      alt: 'Gilded Atelier Bomber jacket in matte black with antique gold zipper and satin panels',
      description:
        'Tailored outerwear bridging classic evening structure with modern street volume. Matte black wool-blend body framed by tonal satin sleeve panels and restrained antique gold topstitching throughout.',
      details: [
        'Structured Italian wool-blend shell with matte satin trim',
        'Full antique gold two-way zipper & subtle contrast stitch',
        'Breathable cupro lining with internal gold-piped pocket',
        'Tailored waist rib that holds clean crisp proportion',
      ],
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: 'heritage-tee',
      name: 'Heritage Line Tee',
      category: 'essentials',
      priceINR: 2890,
      spec: '300 GSM · Gold Stitch',
      tag: 'Essential',
      images: ['assets/heritage-tee.webp', 'assets/detail-stitch.webp'],
      alt: 'Heritage Line heavyweight black cotton tee with minimal geometric gold threadwork',
      description:
        'A foundational heavyweight boxy tee elevated with whisper-fine geometric metallic gold seam embroidery across the left shoulder — echoing the origami contour of the Mann Marzi crest.',
      details: [
        '300 GSM combed ring-spun heavyweight cotton jersey',
        'Thick 1.1" mock-ribbed collar engineered never to bacon',
        'Metallic antique gold geometric linework embroidery',
        'Relaxed boxy drape with dropped shoulder seam',
      ],
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: 'facet-01-edition',
      name: 'Facet 01 Collector’s Box',
      category: 'hoodies',
      priceINR: 14990,
      spec: 'Numbered 1/150 · Set',
      tag: 'Archive',
      featuredOnly: true,
      images: ['assets/logo-full.webp', 'assets/atelier-craft.webp'],
      alt: 'Mann Marzi Facet 01 numbered collector edition emblem box',
      description:
        'Our most exclusive inaugural release. Includes the heavyweight Obsidian Heavy Hoodie paired with a custom matte-black collector’s box, spare brushed brass aglets, numbered authenticity card (1/150), and cedar garment care stone.',
      details: [
        'Hand-numbered edition limited strictly to 150 boxes',
        'Includes signature 520 GSM hoodie & matte gold crest box',
        'Spare set of solid brass aglets & braided obsidian cord',
        'Complimentary priority insured courier delivery',
      ],
      sizes: ['S', 'M', 'L', 'XL'],
    },
  ];

  const SIZE_DATA = {
    cm: [
      { size: 'S', chest: '112', shoulder: '52', length: '68', sleeve: '61' },
      { size: 'M', chest: '118', shoulder: '54', length: '70', sleeve: '62' },
      { size: 'L', chest: '124', shoulder: '56', length: '72', sleeve: '63' },
      { size: 'XL', chest: '130', shoulder: '58', length: '74', sleeve: '64' },
    ],
    in: [
      { size: 'S', chest: '44.1', shoulder: '20.5', length: '26.8', sleeve: '24.0' },
      { size: 'M', chest: '46.5', shoulder: '21.3', length: '27.6', sleeve: '24.4' },
      { size: 'L', chest: '48.8', shoulder: '22.0', length: '28.3', sleeve: '24.8' },
      { size: 'XL', chest: '51.2', shoulder: '22.8', length: '29.1', sleeve: '25.2' },
    ],
  };

  /* -------------------- State -------------------- */
  const loadJSON = (key, fallback) => {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : fallback;
    } catch {
      return fallback;
    }
  };

  const state = {
    cart: loadJSON('mm_cart_v1', []),
    wishlist: loadJSON('mm_wish_v1', []),
    currency: loadJSON('mm_curr_v1', 'INR'),
    promoApplied: loadJSON('mm_promo_v1', false),
    filter: 'all',
    sort: 'featured',
    sizeUnit: 'cm',
  };

  if (!CURRENCIES[state.currency]) state.currency = 'INR';

  const saveState = () => {
    try {
      localStorage.setItem('mm_cart_v1', JSON.stringify(state.cart));
      localStorage.setItem('mm_wish_v1', JSON.stringify(state.wishlist));
      localStorage.setItem('mm_curr_v1', JSON.stringify(state.currency));
      localStorage.setItem('mm_promo_v1', JSON.stringify(state.promoApplied));
    } catch {
      // Storage unavailable in restricted sandbox; keep state in memory
    }
  };

  const formatMoney = (inrAmount) => {
    const c = CURRENCIES[state.currency] || CURRENCIES.INR;
    const converted = Math.round(inrAmount * c.rate);
    return `${c.symbol}${converted.toLocaleString(state.currency === 'INR' ? 'en-IN' : 'en-US')}`;
  };

  const getProduct = (id) => PRODUCTS.find((p) => p.id === id);

  /* -------------------- DOM Refs -------------------- */
  const productGrid = document.getElementById('productGrid');
  const sortSelect = document.getElementById('sortSelect');
  const cartBadge = document.getElementById('cartBadge');
  const wishBadge = document.getElementById('wishBadge');
  const toastEl = document.getElementById('toast');
  const currencySelect = document.getElementById('currencySelect');
  currencySelect.value = state.currency;

  let toastTimer;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  };

  /* -------------------- Overlays -------------------- */
  const syncBodyScroll = () => {
    const anyOpen = document.querySelector('.drawer-root.open, .modal-root.open, .mobile-nav.open');
    document.body.classList.toggle('no-scroll', Boolean(anyOpen));
  };

  const openDrawer = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    syncBodyScroll();
  };

  const closeDrawer = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    syncBodyScroll();
  };

  const openModal = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    syncBodyScroll();
  };

  const closeModal = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    syncBodyScroll();
  };

  document.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => closeDrawer(el.dataset.closeDrawer));
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => closeModal(el.dataset.closeModal));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-root.open').forEach((m) => closeModal(m.id));
      document.querySelectorAll('.drawer-root.open').forEach((d) => closeDrawer(d.id));
      document.getElementById('mobileNav').classList.remove('open');
      syncBodyScroll();
    }
  });

  /* -------------------- Mobile Nav & Header -------------------- */
  const mobileNav = document.getElementById('mobileNav');
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    syncBodyScroll();
  });
  document.querySelectorAll('[data-close-mobile]').forEach((el) => {
    el.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      syncBodyScroll();
    });
  });

  const siteHeader = document.getElementById('siteHeader');
  window.addEventListener(
    'scroll',
    () => siteHeader.classList.toggle('scrolled', window.scrollY > 40),
    { passive: true }
  );

  document.getElementById('announceClose').addEventListener('click', () => {
    document.getElementById('announceBar').classList.add('hidden');
  });

  /* -------------------- Product Grid -------------------- */
  const renderProducts = () => {
    let list = PRODUCTS.filter((p) => {
      if (p.featuredOnly) return false;
      if (state.filter === 'all') return true;
      return p.category === state.filter;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.priceINR - b.priceINR);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.priceINR - a.priceINR);
    }

    // Keep filtered rows clean and balanced
    if (window.innerWidth > 1100) {
      productGrid.style.gridTemplateColumns =
        list.length === 1 ? 'minmax(0, 360px)' :
        list.length === 2 ? 'repeat(2, minmax(0, 380px))' :
        list.length === 3 ? 'repeat(3, minmax(0, 1fr))' :
        'repeat(4, minmax(0, 1fr))';
    } else {
      productGrid.style.gridTemplateColumns = '';
    }

    productGrid.innerHTML = list
      .map((p) => {
        const wished = state.wishlist.includes(p.id);
        return `
          <article class="product-card" data-id="${p.id}">
            <div class="product-media" data-qv="${p.id}">
              <img src="${p.images[0]}" alt="${p.alt}" loading="lazy">
              <span class="product-tag">${p.tag}</span>
              <button class="wish-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="${wished ? 'Remove from' : 'Add to'} wishlist">
                <svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8 3.6 4.8 7 4.8c2 0 3.5 1.1 5 2.9 1.5-1.8 3-2.9 5-2.9 3.4 0 5.4 3.2 4.2 6.5C19.5 15.8 12 20.5 12 20.5z"/></svg>
              </button>
              <div class="quick-add-bar" data-stop>
                <span class="quick-add-label">Quick Add</span>
                <div class="quick-sizes">
                  ${p.sizes.map((s) => `<button class="quick-size-btn" data-quick-add="${p.id}" data-size="${s}">${s}</button>`).join('')}
                </div>
              </div>
            </div>
            <div class="product-info">
              <span class="product-meta">${p.category}</span>
              <h3 class="product-name" data-qv="${p.id}">${p.name}</h3>
              <div class="product-footer">
                <span class="product-price">${formatMoney(p.priceINR)}</span>
                <span class="product-spec">${p.spec}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const collectorPrice = document.getElementById('collectorPriceLabel');
    if (collectorPrice) collectorPrice.textContent = formatMoney(14990);
    const announceThreshold = document.getElementById('announceThreshold');
    if (announceThreshold) announceThreshold.textContent = formatMoney(FREE_SHIPPING_INR);
  };

  // Delegate product grid interactions
  productGrid.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.wish);
      return;
    }
    const quickAdd = e.target.closest('[data-quick-add]');
    if (quickAdd) {
      e.stopPropagation();
      addToCart(quickAdd.dataset.quickAdd, quickAdd.dataset.size);
      return;
    }
    if (e.target.closest('[data-stop]')) return;
    const qv = e.target.closest('[data-qv]');
    if (qv) openQuickView(qv.dataset.qv);
  });

  // Filter tabs
  const setFilter = (filter) => {
    state.filter = filter;
    document.querySelectorAll('.filter-tab').forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderProducts();
  };

  document.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => setFilter(btn.dataset.filter));
  });

  document.querySelectorAll('[data-nav-filter]').forEach((link) => {
    link.addEventListener('click', () => setFilter(link.dataset.navFilter));
  });

  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderProducts();
  });

  window.addEventListener('resize', () => renderProducts(), { passive: true });

  /* -------------------- Cart & Wishlist -------------------- */
  const updateBadges = () => {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalQty;
    cartBadge.classList.toggle('visible', totalQty > 0);
    document.getElementById('cartDrawerCount').textContent = totalQty;

    wishBadge.textContent = state.wishlist.length;
    wishBadge.classList.toggle('visible', state.wishlist.length > 0);
    document.getElementById('wishDrawerCount').textContent = state.wishlist.length;
  };

  const addToCart = (productId, size = 'M') => {
    const existing = state.cart.find((i) => i.id === productId && i.size === size);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: productId, size, qty: 1 });
    }
    saveState();
    renderCart();
    updateBadges();
    const p = getProduct(productId);
    showToast(`Added ${p ? p.name : 'piece'} (${size}) to bag`);
    openDrawer('cartDrawer');
  };

  const toggleWishlist = (productId) => {
    const idx = state.wishlist.indexOf(productId);
    const p = getProduct(productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast(`Removed from wishlist`);
    } else {
      state.wishlist.push(productId);
      showToast(`Saved ${p ? p.name : 'piece'} to wishlist`);
    }
    saveState();
    renderProducts();
    renderWishlist();
    updateBadges();
  };

  const computeTotals = () => {
    const subtotalINR = state.cart.reduce((sum, item) => {
      const p = getProduct(item.id);
      return sum + (p ? p.priceINR * item.qty : 0);
    }, 0);
    const discountINR = state.promoApplied ? Math.round(subtotalINR * 0.1) : 0;
    const afterDiscount = Math.max(0, subtotalINR - discountINR);
    const shippingINR = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_INR ? 0 : SHIPPING_FEE_INR;
    return { subtotalINR, discountINR, shippingINR, totalINR: afterDiscount + shippingINR };
  };

  const renderCart = () => {
    const container = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    const shippingText = document.getElementById('shippingText');
    const shippingFill = document.getElementById('shippingFill');

    const { subtotalINR, discountINR, shippingINR, totalINR } = computeTotals();
    const afterDisc = Math.max(0, subtotalINR - discountINR);
    const progress = Math.min(100, (afterDisc / FREE_SHIPPING_INR) * 100);
    shippingFill.style.width = `${progress}%`;

    if (afterDisc >= FREE_SHIPPING_INR) {
      shippingText.innerHTML = 'You have unlocked <strong>complimentary express shipping</strong>.';
    } else {
      const rem = FREE_SHIPPING_INR - afterDisc;
      shippingText.innerHTML = `Add <strong>${formatMoney(rem)}</strong> for complimentary express shipping.`;
    }

    if (state.cart.length === 0) {
      footer.style.display = 'none';
      container.innerHTML = `
        <div class="empty-state">
          <p>Your bag is currently empty.</p>
          <button class="btn btn-outline" data-close-drawer="cartDrawer">Explore Drop 01</button>
        </div>
      `;
      container.querySelector('[data-close-drawer]').addEventListener('click', () => closeDrawer('cartDrawer'));
      return;
    }

    footer.style.display = 'flex';
    container.innerHTML = state.cart
      .map((item, idx) => {
        const p = getProduct(item.id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.images[0]}" alt="${p.name}">
            <div class="cart-item-details">
              <div>
                <div class="cart-item-title">${p.name}</div>
                <div class="cart-item-meta">Size: ${item.size} &nbsp;·&nbsp; ${p.spec}</div>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-stepper">
                  <button data-qty-idx="${idx}" data-delta="-1" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button data-qty-idx="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-item-price">${formatMoney(p.priceINR * item.qty)}</span>
              </div>
              <div style="margin-top:6px;">
                <button class="remove-link" data-remove-idx="${idx}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    document.getElementById('cartSubtotal').textContent = formatMoney(subtotalINR);
    document.getElementById('discountRow').style.display = state.promoApplied ? 'flex' : 'none';
    document.getElementById('cartDiscount').textContent = `-${formatMoney(discountINR)}`;
    document.getElementById('cartShipping').textContent = shippingINR === 0 ? 'Complimentary' : formatMoney(shippingINR);
    document.getElementById('cartTotal').textContent = formatMoney(totalINR);

    const promoStatus = document.getElementById('promoStatus');
    if (state.promoApplied) {
      promoStatus.style.display = 'block';
      promoStatus.textContent = `Code ${PROMO_CODE} applied — 10% inner circle privilege.`;
    } else {
      promoStatus.style.display = 'none';
    }
  };

  document.getElementById('cartItems').addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-idx]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.qtyIdx);
      const delta = Number(qtyBtn.dataset.delta);
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      saveState();
      renderCart();
      updateBadges();
      return;
    }
    const remBtn = e.target.closest('[data-remove-idx]');
    if (remBtn) {
      state.cart.splice(Number(remBtn.dataset.removeIdx), 1);
      saveState();
      renderCart();
      updateBadges();
    }
  });

  document.getElementById('promoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    const promoStatus = document.getElementById('promoStatus');
    if (code === PROMO_CODE) {
      state.promoApplied = true;
      saveState();
      renderCart();
      showToast('Code MARZI10 applied — 10% off');
    } else {
      promoStatus.style.display = 'block';
      promoStatus.textContent = 'Invalid code. Try MARZI10 for 10% off.';
    }
  });

  const renderWishlist = () => {
    const container = document.getElementById('wishlistItems');
    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>No saved pieces yet. Tap the heart on any silhouette to curate your list.</p>
          <button class="btn btn-outline" data-close-drawer="wishlistDrawer">Browse Archive</button>
        </div>
      `;
      container.querySelector('[data-close-drawer]').addEventListener('click', () => closeDrawer('wishlistDrawer'));
      return;
    }
    container.innerHTML = state.wishlist
      .map((id) => {
        const p = getProduct(id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.images[0]}" alt="${p.name}">
            <div class="cart-item-details">
              <div>
                <div class="cart-item-title">${p.name}</div>
                <div class="cart-item-meta">${formatMoney(p.priceINR)} &nbsp;·&nbsp; ${p.spec}</div>
              </div>
              <div style="display:flex;align-items:center;gap:12px;margin-top:12px;">
                <button class="btn btn-gold" style="padding:8px 14px;font-size:0.66rem;" data-move-cart="${p.id}">Select Size</button>
                <button class="remove-link" data-unwish="${p.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  };

  document.getElementById('wishlistItems').addEventListener('click', (e) => {
    const move = e.target.closest('[data-move-cart]');
    if (move) {
      closeDrawer('wishlistDrawer');
      openQuickView(move.dataset.moveCart);
      return;
    }
    const unwish = e.target.closest('[data-unwish]');
    if (unwish) toggleWishlist(unwish.dataset.unwish);
  });

  document.getElementById('cartToggleBtn').addEventListener('click', () => openDrawer('cartDrawer'));
  document.getElementById('wishlistToggleBtn').addEventListener('click', () => openDrawer('wishlistDrawer'));

  /* -------------------- Quick View Modal -------------------- */
  const openQuickView = (productId) => {
    const p = getProduct(productId);
    if (!p) return;
    let selectedSize = 'M';
    const wished = state.wishlist.includes(p.id);
    const wrap = document.getElementById('quickViewContent');
    wrap.innerHTML = `
      <div class="qv-gallery">
        <img id="qvMainImg" class="qv-main-img" src="${p.images[0]}" alt="${p.alt}">
        ${p.images.length > 1 ? `
          <div class="qv-thumbs">
            ${p.images.map((src, i) => `<img class="qv-thumb ${i === 0 ? 'active' : ''}" src="${src}" data-thumb="${src}" alt="${p.name} view ${i + 1}">`).join('')}
          </div>
        ` : ''}
      </div>
      <div class="qv-body">
        <span class="eyebrow">${p.tag} · ${p.category}</span>
        <h2 class="qv-title">${p.name}</h2>
        <div class="qv-price">${formatMoney(p.priceINR)}</div>
        <p class="qv-desc">${p.description}</p>

        <div class="size-header">
          <span>Select Size</span>
          <button class="size-guide-trigger" id="qvSizeGuideBtn">Size Guide</button>
        </div>
        <div class="size-options">
          ${p.sizes.map((s) => `<button class="size-opt ${s === selectedSize ? 'selected' : ''}" data-pick-size="${s}">${s}</button>`).join('')}
        </div>

        <div style="display:flex;gap:10px;margin-top:6px;">
          <button class="btn btn-gold" style="flex:1;" id="qvAddBtn">Add to Bag</button>
          <button class="btn btn-outline" style="padding:14px 16px;" id="qvWishBtn" aria-label="Save to wishlist">
            ${wished ? 'Saved' : 'Save'}
          </button>
        </div>

        <ul class="qv-specs">
          ${p.details.map((d) => `<li>${d}</li>`).join('')}
        </ul>
      </div>
    `;

    wrap.querySelectorAll('[data-thumb]').forEach((img) => {
      img.addEventListener('click', () => {
        wrap.querySelector('#qvMainImg').src = img.dataset.thumb;
        wrap.querySelectorAll('[data-thumb]').forEach((t) => t.classList.remove('active'));
        img.classList.add('active');
      });
    });

    wrap.querySelectorAll('[data-pick-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.pickSize;
        wrap.querySelectorAll('[data-pick-size]').forEach((b) => b.classList.toggle('selected', b === btn));
      });
    });

    wrap.querySelector('#qvAddBtn').addEventListener('click', () => {
      closeModal('quickViewModal');
      addToCart(p.id, selectedSize);
    });

    wrap.querySelector('#qvWishBtn').addEventListener('click', (e) => {
      toggleWishlist(p.id);
      e.currentTarget.textContent = state.wishlist.includes(p.id) ? 'Saved' : 'Save';
    });

    wrap.querySelector('#qvSizeGuideBtn').addEventListener('click', () => {
      openSizeGuide();
    });

    openModal('quickViewModal');
  };

  document.getElementById('collectorReserveBtn').addEventListener('click', () => openQuickView('facet-01-edition'));
  document.querySelectorAll('[data-open-product]').forEach((card) => {
    card.addEventListener('click', () => openQuickView(card.dataset.openProduct));
  });

  /* -------------------- Search Modal -------------------- */
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  const renderSearch = (query = '') => {
    const q = query.trim().toLowerCase();
    const matches = PRODUCTS.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
      searchResults.innerHTML = `<p style="color:var(--ink-muted);font-size:0.88rem;padding:12px 0;">No garments found for “${q}”.</p>`;
      return;
    }
    searchResults.innerHTML = matches
      .map(
        (p) => `
          <div class="search-result-item" data-sr="${p.id}">
            <img src="${p.images[0]}" alt="${p.name}">
            <div>
              <div class="cart-item-title">${p.name}</div>
              <div class="cart-item-meta">${p.spec}</div>
            </div>
            <span class="cart-item-price">${formatMoney(p.priceINR)}</span>
          </div>
        `
      )
      .join('');
    searchResults.querySelectorAll('[data-sr]').forEach((el) => {
      el.addEventListener('click', () => {
        closeModal('searchModal');
        openQuickView(el.dataset.sr);
      });
    });
  };

  document.getElementById('searchToggleBtn').addEventListener('click', () => {
    openModal('searchModal');
    renderSearch(searchInput.value);
    setTimeout(() => searchInput.focus(), 180);
  });
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));

  /* -------------------- Size Guide & Info Modals -------------------- */
  const infoContent = document.getElementById('infoModalContent');

  const openSizeGuide = () => {
    const rows = SIZE_DATA[state.sizeUnit];
    infoContent.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding-right:34px;">
        <div>
          <span class="eyebrow">Architectural Fit</span>
          <h2 class="qv-title" style="margin-top:6px;">Size &amp; Measurement Guide</h2>
        </div>
        <div class="unit-toggle">
          <button class="${state.sizeUnit === 'cm' ? 'active' : ''}" data-unit="cm">CM</button>
          <button class="${state.sizeUnit === 'in' ? 'active' : ''}" data-unit="in">IN</button>
        </div>
      </div>
      <p style="font-size:0.86rem;color:var(--ink-secondary);margin-top:12px;">
        All Mann Marzi silhouettes feature a slightly relaxed drop-shoulder drape. Take your usual size for the intended look, or size down for a tailored fit.
      </p>
      <table class="size-table tabular">
        <thead>
          <tr><th>Size</th><th>Chest</th><th>Shoulder</th><th>Length</th><th>Sleeve</th></tr>
        </thead>
        <tbody>
          ${rows.map((r) => `<tr><td><strong>${r.size}</strong></td><td>${r.chest}</td><td>${r.shoulder}</td><td>${r.length}</td><td>${r.sleeve}</td></tr>`).join('')}
        </tbody>
      </table>
    `;
    infoContent.querySelectorAll('[data-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sizeUnit = btn.dataset.unit;
        openSizeGuide();
      });
    });
    openModal('infoModal');
  };

  document.getElementById('openSizeGuideTop').addEventListener('click', openSizeGuide);
  document.getElementById('footerSizeGuide').addEventListener('click', openSizeGuide);

  document.getElementById('footerShipping').addEventListener('click', () => {
    infoContent.innerHTML = `
      <span class="eyebrow">Logistics</span>
      <h2 class="qv-title" style="margin:6px 0 16px;">Shipping &amp; Returns</h2>
      <ul class="qv-specs" style="border-top:none;padding-top:0;">
        <li>Complimentary express shipping across India on orders over ${formatMoney(FREE_SHIPPING_INR)}.</li>
        <li>Orders dispatch from our Mumbai studio within 24–48 business hours.</li>
        <li>International tracked courier shipping available to USA, UAE, UK, and Europe.</li>
        <li>Unworn pieces with original brushed-gold tags qualify for 14-day complimentary size exchange.</li>
      </ul>
    `;
    openModal('infoModal');
  });

  document.getElementById('footerCare').addEventListener('click', () => {
    infoContent.innerHTML = `
      <span class="eyebrow">Longevity</span>
      <h2 class="qv-title" style="margin:6px 0 16px;">Garment &amp; Brass Care</h2>
      <ul class="qv-specs" style="border-top:none;padding-top:0;">
        <li>Machine wash cold inside-out with dark colours using a gentle liquid detergent.</li>
        <li>Avoid bleach, optical brighteners, or harsh fabric softeners on obsidian-dyed terry.</li>
        <li>Air dry flat in shade to preserve shoulder structure and metallic gold embroidery.</li>
        <li>Solid brass aglets and zippers can be wiped gently with a dry microfibre cloth.</li>
      </ul>
    `;
    openModal('infoModal');
  });

  /* -------------------- Checkout Flow -------------------- */
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (state.cart.length === 0) return;
    closeDrawer('cartDrawer');
    const { subtotalINR, discountINR, shippingINR, totalINR } = computeTotals();
    const wrap = document.getElementById('checkoutContent');
    wrap.innerHTML = `
      <span class="eyebrow">Order Summary · Demo</span>
      <h2 class="qv-title" style="margin-top:6px;">Complete Reservation</h2>
      <p style="font-size:0.84rem;color:var(--ink-muted);margin-top:6px;">
        Interactive preview checkout — no payment will be charged.
      </p>
      <div style="margin-top:16px;padding:14px 16px;background:var(--bg-card);border:1px solid var(--gold-line-soft);display:flex;flex-direction:column;gap:6px;">
        <div class="summary-row"><span>Items (${state.cart.reduce((s, i) => s + i.qty, 0)})</span><span class="tabular">${formatMoney(subtotalINR)}</span></div>
        ${state.promoApplied ? `<div class="summary-row"><span>Privilege (${PROMO_CODE})</span><span style="color:var(--gold-bright);" class="tabular">-${formatMoney(discountINR)}</span></div>` : ''}
        <div class="summary-row"><span>Express Shipping</span><span class="tabular">${shippingINR === 0 ? 'Complimentary' : formatMoney(shippingINR)}</span></div>
        <div class="summary-row total"><span>Total Due</span><span class="tabular">${formatMoney(totalINR)}</span></div>
      </div>
      <form id="orderForm" class="form-grid">
        <div class="form-field full">
          <label for="coName">Full Name</label>
          <input id="coName" required placeholder="Aarav Mehta">
        </div>
        <div class="form-field">
          <label for="coEmail">Email</label>
          <input id="coEmail" type="email" required placeholder="aarav@example.com">
        </div>
        <div class="form-field">
          <label for="coPhone">Phone</label>
          <input id="coPhone" type="tel" required placeholder="+91 98200 00000">
        </div>
        <div class="form-field full">
          <label for="coAddress">Shipping Address</label>
          <input id="coAddress" required placeholder="14B Bandra West, Linking Road">
        </div>
        <div class="form-field">
          <label for="coCity">City</label>
          <input id="coCity" required placeholder="Mumbai">
        </div>
        <div class="form-field">
          <label for="coPin">PIN / Postal Code</label>
          <input id="coPin" required placeholder="400050">
        </div>
        <div class="form-field full" style="margin-top:8px;">
          <button type="submit" class="btn btn-gold btn-full">Place Reservation (${formatMoney(totalINR)})</button>
        </div>
      </form>
    `;

    wrap.querySelector('#orderForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = wrap.querySelector('#coName').value.trim();
      const orderNum = `MM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      state.cart = [];
      saveState();
      renderCart();
      updateBadges();
      wrap.innerHTML = `
        <div style="text-align:center;padding:24px 8px;display:flex;flex-direction:column;align-items:center;gap:16px;">
          <img src="assets/logo-mark.webp" alt="Mann Marzi" style="width:68px;height:68px;mix-blend-mode:lighten;">
          <span class="eyebrow">Confirmed</span>
          <h2 class="qv-title">Thank You, ${name || 'Guest'}</h2>
          <p style="font-size:0.9rem;color:var(--ink-secondary);max-width:380px;">
            Your Drop 01 reservation <strong style="color:var(--gold-bright);">${orderNum}</strong> has been logged in this preview. Dispatch confirmation would normally arrive shortly.
          </p>
          <button class="btn btn-gold" data-close-modal="checkoutModal">Return to Store</button>
        </div>
      `;
      wrap.querySelector('[data-close-modal]').addEventListener('click', () => closeModal('checkoutModal'));
    });

    openModal('checkoutModal');
  });

  /* -------------------- Craftsmanship Pillar Tabs -------------------- */
  const craftImage = document.getElementById('craftImage');
  const craftCaption = document.getElementById('craftCaption');
  document.querySelectorAll('.craft-pillar').forEach((pillar) => {
    pillar.addEventListener('click', () => {
      document.querySelectorAll('.craft-pillar').forEach((p) => p.classList.remove('active'));
      pillar.classList.add('active');
      craftImage.style.opacity = '0.25';
      setTimeout(() => {
        craftImage.src = pillar.dataset.img;
        craftImage.alt = pillar.dataset.caption;
        craftCaption.textContent = pillar.dataset.caption;
        craftImage.style.opacity = '1';
      }, 180);
    });
  });

  /* -------------------- Newsletter -------------------- */
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    const msg = document.getElementById('newsletterMsg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.style.color = 'var(--error)';
      msg.textContent = 'Please enter a valid email address.';
      return;
    }
    msg.style.color = 'var(--gold-bright)';
    msg.innerHTML = `Welcome to the Inner Circle. Your 10% code: <button type="button" class="copy-code-btn" id="copyCodeBtn">MARZI10</button>`;
    document.getElementById('newsletterEmail').value = '';
    const copyBtn = document.getElementById('copyCodeBtn');
    copyBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(PROMO_CODE).catch(() => {});
      state.promoApplied = true;
      saveState();
      renderCart();
      showToast('MARZI10 copied & applied to your bag');
      copyBtn.textContent = 'COPIED ✓';
    });
  });

  /* -------------------- Currency Switcher -------------------- */
  currencySelect.addEventListener('change', () => {
    state.currency = currencySelect.value;
    saveState();
    renderProducts();
    renderCart();
    renderWishlist();
    showToast(`Prices switched to ${state.currency}`);
  });

  /* -------------------- Reveal on Scroll -------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* -------------------- Init -------------------- */
  renderProducts();
  renderCart();
  renderWishlist();
  updateBadges();
})();
