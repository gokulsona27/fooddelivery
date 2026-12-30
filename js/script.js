/**
 * Foodie Hub — Client-Side Interactivity
 * Features:
 * - Category cards & interactive filtering
 * - Search and sort across 10 menu items
 * - Shopping cart drawer with quantity controls, promo code (FIRST20),
 *   auto-calculated INR (₹) totals, and localStorage persistence
 * - Toast notifications
 * - Mobile navigation toggle & active scroll spy
 * - Contact form frontend validation
 */

(() => {
  'use strict';

  // ==================== CONSTANTS & DATA ====================
  const STORAGE_KEY_CART = 'foodie_hub_cart';
  const STORAGE_KEY_PROMO = 'foodie_hub_promo';
  const DELIVERY_FEE = 40;
  const FREE_DELIVERY_THRESHOLD = 499;
  const PROMO_CODES = {
    FIRST20: { discountPercent: 20, label: '20% off your first order' },
  };

  const CATEGORIES = [
    {
      id: 'pizza',
      name: 'Pizza',
      image: './images/pizza.jpg',
      alt: 'Wood-fired Margherita pizza on a wooden board',
      icon: 'fa-pizza-slice',
    },
    {
      id: 'burgers',
      name: 'Burgers',
      image: './images/burger.jpg',
      alt: 'Double smash cheeseburger with crispy golden fries',
      icon: 'fa-burger',
    },
    {
      id: 'biryani',
      name: 'Biryani',
      image: './images/biryani.jpg',
      alt: 'Steaming Hyderabadi Dum Biryani in a copper handi',
      icon: 'fa-bowl-rice',
    },
    {
      id: 'pasta',
      name: 'Pasta',
      image: './images/pasta.jpg',
      alt: 'Creamy roasted garlic Alfredo penne pasta',
      icon: 'fa-utensils',
    },
    {
      id: 'desserts',
      name: 'Desserts',
      image: './images/dessert.jpg',
      alt: 'Warm molten chocolate lava cake with fresh raspberries',
      icon: 'fa-ice-cream',
    },
    {
      id: 'beverages',
      name: 'Beverages',
      image: './images/beverage.jpg',
      alt: 'Chilled mango mint sparkling cooler',
      icon: 'fa-glass-water',
    },
  ];

  const MENU_ITEMS = [
    {
      id: 'fh-pizza-1',
      name: 'Wood-Fired Margherita',
      category: 'pizza',
      dietary: 'Vegetarian',
      description: 'Slow-fermented sourdough crust topped with San Marzano tomato sauce, buffalo mozzarella, and fresh basil.',
      price: 349,
      rating: 4.9,
      image: './images/pizza.jpg',
      icon: 'fa-pizza-slice',
    },
    {
      id: 'fh-pizza-2',
      name: 'Rustic Basil Classic Pizza',
      category: 'pizza',
      dietary: 'Vegetarian',
      description: 'Charred blistered artisan base layered with herbed tomato passata, melted fior di latte, and extra virgin olive oil.',
      price: 419,
      rating: 4.8,
      image: './images/pizza-classic.jpg',
      icon: 'fa-pizza-slice',
    },
    {
      id: 'fh-burger-1',
      name: 'Double Smash Cheeseburger',
      category: 'burgers',
      dietary: 'Non-Veg',
      description: 'Two seared smashed patties with aged cheddar, crisp lettuce, ripe tomato, and tangy house sauce on brioche.',
      price: 299,
      rating: 4.9,
      image: './images/burger.jpg',
      icon: 'fa-burger',
    },
    {
      id: 'fh-burger-2',
      name: 'Classic Brioche Melt Burger',
      category: 'burgers',
      dietary: 'Non-Veg',
      description: 'Juicy grilled patty with melted American cheese, red onion rings, fresh greens, and seasoned potato fries.',
      price: 269,
      rating: 4.7,
      image: './images/burger-classic.jpg',
      icon: 'fa-burger',
    },
    {
      id: 'fh-biryani-1',
      name: 'Hyderabadi Chicken Dum Biryani',
      category: 'biryani',
      dietary: 'Non-Veg',
      description: 'Fragrant saffron basmati rice slow-cooked in a sealed copper handi with spiced chicken, caramelized onions, and raita.',
      price: 329,
      rating: 4.9,
      image: './images/biryani.jpg',
      icon: 'fa-bowl-rice',
    },
    {
      id: 'fh-biryani-2',
      name: 'Royal Cashew Saffron Biryani',
      category: 'biryani',
      dietary: 'Vegetarian',
      description: 'Aromatic long-grain basmati layered with roasted cashews, paneer, fresh coriander, fried shallots, and mint.',
      price: 299,
      rating: 4.8,
      image: './images/biryani-royal.jpg',
      icon: 'fa-bowl-rice',
    },
    {
      id: 'fh-pasta-1',
      name: 'Roasted Garlic Alfredo Penne',
      category: 'pasta',
      dietary: 'Vegetarian',
      description: 'Al dente penne coated in velvety roasted garlic cream sauce, shaved parmesan, cracked pepper, and chili oil.',
      price: 289,
      rating: 4.8,
      image: './images/pasta.jpg',
      icon: 'fa-utensils',
    },
    {
      id: 'fh-pasta-2',
      name: 'Spicy Arrabbiata Penne',
      category: 'pasta',
      dietary: 'Vegetarian',
      description: 'Penne tossed in slow-simmered crushed tomato sauce with toasted red chili flakes, fresh basil, and grated cheese.',
      price: 259,
      rating: 4.7,
      image: './images/pasta-arrabbiata.jpg',
      icon: 'fa-utensils',
    },
    {
      id: 'fh-dessert-1',
      name: 'Molten Choco Lava Cake',
      category: 'desserts',
      dietary: 'Vegetarian',
      description: 'Warm dark chocolate cake with a rich flowing ganache center, dusted with cocoa and topped with fresh raspberries.',
      price: 189,
      rating: 4.9,
      image: './images/dessert.jpg',
      icon: 'fa-ice-cream',
    },
    {
      id: 'fh-beverage-1',
      name: 'Mango Mint Sparkling Cooler',
      category: 'beverages',
      dietary: 'Vegetarian',
      description: 'Chilled Alphonso mango puree fizzed over crushed ice with fresh garden mint leaves and a bright citrus twist.',
      price: 149,
      rating: 4.8,
      image: './images/beverage.jpg',
      icon: 'fa-glass-water',
    },
  ];

  // ==================== STATE ====================
  let activeCategory = 'all';
  let searchQuery = '';
  let sortBy = 'featured';
  let cart = loadFromStorage(STORAGE_KEY_CART, []);
  let activePromo = loadFromStorage(STORAGE_KEY_PROMO, null);
  let toastTimeout = null;

  // ==================== DOM REFERENCES ====================
  const siteHeader = document.getElementById('siteHeader');
  const mainNav = document.getElementById('mainNav');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  const categoriesGrid = document.getElementById('categoriesGrid');
  const filterTabs = document.getElementById('filterTabs');
  const productsGrid = document.getElementById('productsGrid');
  const menuEmpty = document.getElementById('menuEmpty');
  const menuSearch = document.getElementById('menuSearch');
  const menuSort = document.getElementById('menuSort');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const viewAllCategoriesBtn = document.getElementById('viewAllCategoriesBtn');
  const heroOrderNowBtn = document.getElementById('heroOrderNowBtn');
  const applyOfferBtn = document.getElementById('applyOfferBtn');
  const copyPromoBtn = document.getElementById('copyPromoBtn');

  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartCount = document.getElementById('cartCount');
  const drawerItemCount = document.getElementById('drawerItemCount');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartFooter = document.getElementById('cartFooter');

  const promoForm = document.getElementById('promoForm');
  const promoInput = document.getElementById('promoInput');
  const promoFeedback = document.getElementById('promoFeedback');
  const discountRow = document.getElementById('discountRow');
  const activePromoLabel = document.getElementById('activePromoLabel');
  const removePromoBtn = document.getElementById('removePromoBtn');

  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartDiscountEl = document.getElementById('cartDiscount');
  const cartDeliveryEl = document.getElementById('cartDelivery');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const clearCartBtn = document.getElementById('clearCartBtn');

  const orderConfirmation = document.getElementById('orderConfirmation');
  const orderSummaryText = document.getElementById('orderSummaryText');
  const closeOrderConfirmBtn = document.getElementById('closeOrderConfirmBtn');

  const contactForm = document.getElementById('contactForm');
  const contactName = document.getElementById('contactName');
  const contactEmail = document.getElementById('contactEmail');
  const contactMessage = document.getElementById('contactMessage');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const contactSuccess = document.getElementById('contactSuccess');

  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  const currentYearEl = document.getElementById('currentYear');

  // ==================== HELPERS ====================
  function loadFromStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveToStorage(key, value) {
    try {
      if (value === null) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch {
      // Storage may be disabled or full in private browsing
    }
  }

  function formatINR(amount) {
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
  }

  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (char) => {
      const entities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      };
      return entities[char] || char;
    });
  }

  function attachImageFallbacks(container) {
    const images = container.querySelectorAll('img[data-fallback-icon]');
    images.forEach((img) => {
      img.addEventListener('error', () => {
        const icon = img.dataset.fallbackIcon || 'fa-utensils';
        const title = img.dataset.fallbackTitle || 'Foodie Hub';
        const parent = img.parentElement;
        if (!parent || parent.querySelector('.media-fallback')) return;
        img.style.display = 'none';
        const fallback = document.createElement('div');
        fallback.className = 'media-fallback';
        fallback.innerHTML = `<i class="fa-solid ${escapeHtml(icon)}" aria-hidden="true"></i><span>${escapeHtml(title)}</span>`;
        parent.appendChild(fallback);
      });
    });
  }

  function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // ==================== RENDERING ====================
  function renderCategories() {
    categoriesGrid.innerHTML = CATEGORIES.map((cat) => {
      const count = MENU_ITEMS.filter((item) => item.category === cat.id).length;
      const isActive = activeCategory === cat.id;
      const itemLabel = count === 1 ? '1 dish' : `${count} dishes`;
      return `
        <button
          type="button"
          class="category-card${isActive ? ' active' : ''}"
          data-category="${cat.id}"
          aria-pressed="${isActive}"
        >
          <div class="category-media">
            <img
              src="${cat.image}"
              alt="${escapeHtml(cat.alt)}"
              loading="lazy"
              referrerpolicy="no-referrer"
              data-fallback-icon="${cat.icon}"
              data-fallback-title="${escapeHtml(cat.name)}"
            />
          </div>
          <div class="category-info">
            <div class="category-name">${escapeHtml(cat.name)}</div>
            <div class="category-meta">${itemLabel}</div>
          </div>
        </button>
      `;
    }).join('');

    attachImageFallbacks(categoriesGrid);
  }

  function renderFilterTabs() {
    const tabs = [{ id: 'all', name: 'All Dishes' }, ...CATEGORIES];
    filterTabs.innerHTML = tabs
      .map((tab) => {
        const isActive = activeCategory === tab.id;
        return `
          <button
            type="button"
            role="tab"
            class="filter-tab${isActive ? ' active' : ''}"
            data-category="${tab.id}"
            aria-selected="${isActive}"
          >
            ${escapeHtml(tab.name)}
          </button>
        `;
      })
      .join('');
  }

  function getFilteredItems() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.dietary.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }

  function renderProducts() {
    const items = getFilteredItems();

    if (items.length === 0) {
      productsGrid.innerHTML = '';
      menuEmpty.hidden = false;
      return;
    }

    menuEmpty.hidden = true;
    productsGrid.innerHTML = items
      .map((item) => {
        const categoryName = CATEGORIES.find((c) => c.id === item.category)?.name || item.category;
        return `
          <article class="product-card" data-id="${item.id}">
            <div class="product-media">
              <img
                src="${item.image}"
                alt="${escapeHtml(item.name)}"
                loading="lazy"
                referrerpolicy="no-referrer"
                data-fallback-icon="${item.icon}"
                data-fallback-title="${escapeHtml(item.name)}"
              />
            </div>

            <div class="product-body">
              <div class="product-meta-row">
                <span class="product-meta-text">
                  <span>${escapeHtml(categoryName)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${escapeHtml(item.dietary)}</span>
                </span>
                <span class="product-rating" aria-label="Rated ${item.rating} out of 5">
                  <i class="fa-solid fa-star" aria-hidden="true"></i>
                  ${item.rating.toFixed(1)}
                </span>
              </div>

              <h3 class="product-title">${escapeHtml(item.name)}</h3>
              <p class="product-desc">${escapeHtml(item.description)}</p>

              <div class="product-footer">
                <span class="product-price">${formatINR(item.price)}</span>
                <button
                  type="button"
                  class="add-to-cart-btn"
                  data-add-id="${item.id}"
                >
                  <i class="fa-solid fa-plus" aria-hidden="true"></i>
                  Add to Cart
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    attachImageFallbacks(productsGrid);
  }

  function setActiveCategory(categoryId, shouldScroll = false) {
    activeCategory = categoryId;
    renderCategories();
    renderFilterTabs();
    renderProducts();
    if (shouldScroll) {
      scrollToSection('menu');
    }
  }

  // ==================== CART LOGIC ====================
  function getCartCount() {
    return cart.reduce((sum, entry) => sum + entry.qty, 0);
  }

  function calculateTotals() {
    const subtotal = cart.reduce((sum, entry) => {
      const product = MENU_ITEMS.find((p) => p.id === entry.id);
      return sum + (product ? product.price * entry.qty : 0);
    }, 0);

    let discount = 0;
    if (activePromo && PROMO_CODES[activePromo] && subtotal > 0) {
      discount = Math.round((subtotal * PROMO_CODES[activePromo].discountPercent) / 100);
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const delivery = subtotal === 0 || afterDiscount >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = afterDiscount + delivery;

    return { subtotal, discount, delivery, total };
  }

  function saveCart() {
    saveToStorage(STORAGE_KEY_CART, cart);
  }

  function addToCart(productId, triggerButton = null) {
    const product = MENU_ITEMS.find((item) => item.id === productId);
    if (!product) return;

    const existing = cart.find((entry) => entry.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    saveCart();
    renderCart();
    showToast(`${product.name} added to your cart`);

    if (triggerButton) {
      triggerButton.classList.add('added');
      triggerButton.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Added';
      window.setTimeout(() => {
        triggerButton.classList.remove('added');
        triggerButton.innerHTML = '<i class="fa-solid fa-plus" aria-hidden="true"></i> Add to Cart';
      }, 950);
    }
  }

  function updateItemQuantity(productId, delta) {
    const index = cart.findIndex((entry) => entry.id === productId);
    if (index === -1) return;

    const nextQty = cart[index].qty + delta;
    if (nextQty <= 0) {
      const removed = MENU_ITEMS.find((p) => p.id === productId);
      cart.splice(index, 1);
      if (removed) {
        showToast(`${removed.name} removed from cart`);
      }
    } else {
      cart[index].qty = nextQty;
    }

    saveCart();
    renderCart();
  }

  function removeItemFromCart(productId) {
    const product = MENU_ITEMS.find((p) => p.id === productId);
    cart = cart.filter((entry) => entry.id !== productId);
    saveCart();
    renderCart();
    if (product) {
      showToast(`${product.name} removed from cart`);
    }
  }

  function clearCart() {
    cart = [];
    saveCart();
    renderCart();
    showToast('Cart cleared');
  }

  function renderCart() {
    // Clean any stale IDs from localStorage
    cart = cart.filter((entry) => MENU_ITEMS.some((item) => item.id === entry.id) && entry.qty > 0);
    const totalItems = getCartCount();
    cartCount.textContent = String(totalItems);
    drawerItemCount.textContent = String(totalItems);

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty-state">
          <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
          <h3>Your cart is empty</h3>
          <p>Explore our fresh dishes and add your favorites to start your order.</p>
          <button type="button" class="btn btn-primary" id="browseMenuFromCartBtn">
            Explore Menu
          </button>
        </div>
      `;
      cartFooter.hidden = true;
      const browseBtn = document.getElementById('browseMenuFromCartBtn');
      if (browseBtn) {
        browseBtn.addEventListener('click', () => {
          closeCartDrawer();
          scrollToSection('menu');
        });
      }
      return;
    }

    cartFooter.hidden = false;
    cartItemsContainer.innerHTML = cart
      .map((entry) => {
        const product = MENU_ITEMS.find((item) => item.id === entry.id);
        const lineSubtotal = product.price * entry.qty;
        return `
          <div class="cart-item" data-cart-id="${product.id}">
            <img
              src="${product.image}"
              alt="${escapeHtml(product.name)}"
              class="cart-item-img"
              referrerpolicy="no-referrer"
            />
            <div>
              <div class="cart-item-top">
                <h3 class="cart-item-title">${escapeHtml(product.name)}</h3>
                <button
                  type="button"
                  class="cart-item-remove"
                  data-remove-id="${product.id}"
                  aria-label="Remove ${escapeHtml(product.name)}"
                >
                  <i class="fa-regular fa-trash-can" aria-hidden="true"></i>
                </button>
              </div>
              <p class="cart-item-price">${formatINR(product.price)} each</p>
              <div class="cart-item-bottom">
                <div class="qty-control" aria-label="Quantity for ${escapeHtml(product.name)}">
                  <button
                    type="button"
                    class="qty-btn"
                    data-qty-id="${product.id}"
                    data-delta="-1"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span class="qty-value">${entry.qty}</span>
                  <button
                    type="button"
                    class="qty-btn"
                    data-qty-id="${product.id}"
                    data-delta="1"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span class="cart-item-subtotal">${formatINR(lineSubtotal)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const { subtotal, discount, delivery, total } = calculateTotals();
    cartSubtotalEl.textContent = formatINR(subtotal);

    if (activePromo && PROMO_CODES[activePromo] && discount > 0) {
      discountRow.hidden = false;
      activePromoLabel.textContent = activePromo;
      cartDiscountEl.textContent = `-${formatINR(discount)}`;
      promoInput.value = activePromo;
      promoFeedback.textContent = `${activePromo} applied — ${PROMO_CODES[activePromo].label}.`;
      promoFeedback.className = 'promo-feedback success';
    } else {
      discountRow.hidden = true;
      promoFeedback.textContent =
        subtotal < FREE_DELIVERY_THRESHOLD
          ? `Add ${formatINR(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery.`
          : 'You unlocked free delivery.';
      promoFeedback.className = 'promo-feedback';
    }

    cartDeliveryEl.textContent = delivery === 0 ? 'Free' : formatINR(delivery);
    cartTotalEl.textContent = formatINR(total);
  }

  function applyPromoCode(codeRaw, silent = false) {
    const code = codeRaw.trim().toUpperCase();
    if (!code) {
      promoFeedback.textContent = 'Enter a promo code to apply a discount.';
      promoFeedback.className = 'promo-feedback error';
      return false;
    }

    if (!PROMO_CODES[code]) {
      promoFeedback.textContent = 'Invalid promo code. Try FIRST20 for 20% off.';
      promoFeedback.className = 'promo-feedback error';
      return false;
    }

    activePromo = code;
    saveToStorage(STORAGE_KEY_PROMO, activePromo);
    promoInput.value = code;
    renderCart();
    if (!silent) {
      showToast(`Promo code ${code} applied (20% off)`);
    }
    return true;
  }

  function openCartDrawer() {
    cartBackdrop.hidden = false;
    window.requestAnimationFrame(() => {
      cartBackdrop.classList.add('open');
      cartDrawer.classList.add('open');
    });
    cartDrawer.setAttribute('aria-hidden', 'false');
    openCartBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeCartBtn.focus();
  }

  function closeCartDrawer() {
    cartBackdrop.classList.remove('open');
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    openCartBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    window.setTimeout(() => {
      if (!cartDrawer.classList.contains('open')) {
        cartBackdrop.hidden = true;
      }
    }, 220);
  }

  // ==================== MOBILE MENU ====================
  function setMobileMenuOpen(isOpen) {
    mainNav.classList.toggle('open', isOpen);
    mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    const icon = mobileMenuToggle.querySelector('i');
    if (icon) {
      icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    }
  }

  // ==================== SCROLL SPY & HEADER SHADOW ====================
  function handleScroll() {
    siteHeader.classList.toggle('scrolled', window.scrollY > 12);

    const scrollPosition = window.scrollY + 140;
    const sections = ['home', 'categories', 'menu', 'about', 'contact'];
    let current = 'home';

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPosition) {
        current = id;
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      link.classList.toggle('active', href === `#${current}`);
    });
  }

  // ==================== CONTACT FORM VALIDATION ====================
  function setFieldError(inputEl, errorEl, message) {
    const group = inputEl.closest('.form-group');
    if (message) {
      group.classList.add('has-error');
      errorEl.textContent = message;
      inputEl.setAttribute('aria-invalid', 'true');
    } else {
      group.classList.remove('has-error');
      errorEl.textContent = '';
      inputEl.removeAttribute('aria-invalid');
    }
  }

  function validateContactForm() {
    const name = contactName.value.trim();
    const email = contactEmail.value.trim();
    const message = contactMessage.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let valid = true;

    if (name.length < 2) {
      setFieldError(contactName, nameError, 'Please enter your name (at least 2 characters).');
      valid = false;
    } else {
      setFieldError(contactName, nameError, '');
    }

    if (!emailRegex.test(email)) {
      setFieldError(contactEmail, emailError, 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError(contactEmail, emailError, '');
    }

    if (message.length < 10) {
      setFieldError(contactMessage, messageError, 'Please write a message of at least 10 characters.');
      valid = false;
    } else {
      setFieldError(contactMessage, messageError, '');
    }

    return valid;
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Categories click -> filter menu and scroll
    categoriesGrid.addEventListener('click', (event) => {
      const card = event.target.closest('[data-category]');
      if (!card) return;
      setActiveCategory(card.dataset.category, true);
    });

    // Filter tabs click
    filterTabs.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-category]');
      if (!tab) return;
      setActiveCategory(tab.dataset.category, false);
    });

    // View full menu link
    viewAllCategoriesBtn.addEventListener('click', () => {
      searchQuery = '';
      menuSearch.value = '';
      setActiveCategory('all', true);
    });

    // Hero Order Now -> open cart if items exist, otherwise scroll to menu
    heroOrderNowBtn.addEventListener('click', () => {
      if (cart.length > 0) {
        openCartDrawer();
      } else {
        scrollToSection('menu');
      }
    });

    // Promo Offer section buttons
    applyOfferBtn.addEventListener('click', () => {
      applyPromoCode('FIRST20', true);
      showToast('FIRST20 saved — 20% off will apply in your cart');
      scrollToSection('menu');
    });

    copyPromoBtn.addEventListener('click', async () => {
      const code = 'FIRST20';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(code);
        }
        showToast('Promo code FIRST20 copied');
      } catch {
        showToast('Use code FIRST20 inside your cart');
      }
    });

    // Search & sort
    menuSearch.addEventListener('input', (event) => {
      searchQuery = event.target.value;
      renderProducts();
    });

    menuSort.addEventListener('change', (event) => {
      sortBy = event.target.value;
      renderProducts();
    });

    resetFiltersBtn.addEventListener('click', () => {
      searchQuery = '';
      sortBy = 'featured';
      menuSearch.value = '';
      menuSort.value = 'featured';
      setActiveCategory('all', false);
    });

    // Add to Cart delegation
    productsGrid.addEventListener('click', (event) => {
      const addBtn = event.target.closest('[data-add-id]');
      if (!addBtn) return;
      addToCart(addBtn.dataset.addId, addBtn);
    });

    // Cart drawer open/close
    openCartBtn.addEventListener('click', openCartDrawer);
    closeCartBtn.addEventListener('click', closeCartDrawer);
    cartBackdrop.addEventListener('click', closeCartDrawer);

    // Cart item quantity / remove delegation
    cartItemsContainer.addEventListener('click', (event) => {
      const qtyBtn = event.target.closest('[data-qty-id]');
      if (qtyBtn) {
        updateItemQuantity(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
        return;
      }

      const removeBtn = event.target.closest('[data-remove-id]');
      if (removeBtn) {
        removeItemFromCart(removeBtn.dataset.removeId);
      }
    });

    // Promo code form inside cart
    promoForm.addEventListener('submit', (event) => {
      event.preventDefault();
      applyPromoCode(promoInput.value);
    });

    removePromoBtn.addEventListener('click', () => {
      activePromo = null;
      saveToStorage(STORAGE_KEY_PROMO, null);
      promoInput.value = '';
      renderCart();
      showToast('Promo code removed');
    });

    // Clear cart
    clearCartBtn.addEventListener('click', clearCart);

    // Demo Place Order checkout
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      const itemCount = getCartCount();
      const { total } = calculateTotals();
      const orderRef = `FH-${String(Math.floor(1000 + Math.random() * 9000))}`;
      orderSummaryText.textContent = `Order ${orderRef} for ${itemCount} ${
        itemCount === 1 ? 'item' : 'items'
      } (${formatINR(total)}) has been placed as a static demo checkout. Estimated delivery is 30 minutes.`;

      cart = [];
      saveCart();
      renderCart();
      closeCartDrawer();
      orderConfirmation.hidden = false;
      closeOrderConfirmBtn.focus();
    });

    closeOrderConfirmBtn.addEventListener('click', () => {
      orderConfirmation.hidden = true;
    });

    orderConfirmation.addEventListener('click', (event) => {
      if (event.target === orderConfirmation) {
        orderConfirmation.hidden = true;
      }
    });

    // Mobile nav toggle
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.contains('open');
      setMobileMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setMobileMenuOpen(false);
      });
    });

    // Keyboard Escape closes drawer / modal / mobile menu
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!orderConfirmation.hidden) {
        orderConfirmation.hidden = true;
      } else if (cartDrawer.classList.contains('open')) {
        closeCartDrawer();
      } else if (mainNav.classList.contains('open')) {
        setMobileMenuOpen(false);
      }
    });

    // Contact form validation & submission
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      contactSuccess.hidden = true;
      if (!validateContactForm()) return;

      contactSuccess.hidden = false;
      contactForm.reset();
      showToast('Message sent successfully');
    });

    [contactName, contactEmail, contactMessage].forEach((input) => {
      input.addEventListener('input', () => {
        if (input.closest('.form-group').classList.contains('has-error')) {
          validateContactForm();
        }
      });
    });

    // Scroll spy
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // ==================== INITIALIZATION ====================
  function init() {
    if (currentYearEl) {
      currentYearEl.textContent = String(new Date().getFullYear());
    }
    renderCategories();
    renderFilterTabs();
    renderProducts();
    renderCart();
    bindEvents();
    handleScroll();
  }

  init();
})();
