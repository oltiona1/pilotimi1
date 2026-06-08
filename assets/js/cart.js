// ═══════════════════════════════════
// Petit — Cart System
// ═══════════════════════════════════

const CART_KEY = 'petit_cart';

class Cart {
  constructor() {
    this.items = this.load();
    this.listeners = [];
  }

  load() {
    try {
      const data = localStorage.getItem(CART_KEY);
      return data ? JSON.parse(data) : [];
    } catch { return []; }
  }

  save() {
    localStorage.setItem(CART_KEY, JSON.stringify(this.items));
    this.notify();
  }

  notify() {
    this.listeners.forEach(fn => fn(this));
  }

  onChange(fn) {
    this.listeners.push(fn);
    fn(this); // immediate first call
  }

  add(product, size = null, qty = 1) {
    const existing = this.items.find(i => i.id === product.id && i.size === size);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        size: size || product.sizes[0],
        qty: qty,
        gradient: product.gradient,
        category: product.category
      });
    }
    this.save();
    showToast(product.name + ' added to bag');
  }

  remove(productId, size) {
    this.items = this.items.filter(i => !(i.id === productId && i.size === size));
    this.save();
  }

  updateQty(productId, size, qty) {
    const item = this.items.find(i => i.id === productId && i.size === size);
    if (item) {
      item.qty = Math.max(1, qty);
      this.save();
    }
  }

  get count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  }

  get total() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  clear() {
    this.items = [];
    this.save();
  }
}

// Global cart instance
const cart = new Cart();

// ── Cart UI ──
function updateCartCount() {
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = cart.count;
    el.style.display = cart.count > 0 ? 'inline-flex' : 'none';
  });
}

function openCart() {
  document.querySelector('.cart-overlay').classList.add('open');
  document.querySelector('.cart-drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCartItems();
}

function closeCart() {
  document.querySelector('.cart-overlay').classList.remove('open');
  document.querySelector('.cart-drawer').classList.remove('open');
  document.body.style.overflow = '';
}

function renderCartItems() {
  const container = document.querySelector('.cart-items');
  if (!container) return;

  if (cart.items.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="icon">🛍️</div>
        <p>Your bag is empty</p>
        <p style="font-size:12px;margin-top:4px;">Discover something beautiful</p>
      </div>`;
  } else {
    container.innerHTML = cart.items.map(item => `
      <div class="cart-item">
        <div class="cart-item-img" style="background:${item.gradient};border-radius:4px;"></div>
        <div class="cart-item-info">
          <div class="name">${item.name}</div>
          <div class="variant">Size: ${item.size}</div>
          <div class="price">${formatPrice(item.price)}</div>
          <div class="cart-item-qty">
            <button onclick="cart.updateQty(${item.id},'${item.size}',${item.qty - 1});renderCartItems()">−</button>
            <span>${item.qty}</span>
            <button onclick="cart.updateQty(${item.id},'${item.size}',${item.qty + 1});renderCartItems()">+</button>
          </div>
          <button class="cart-remove" onclick="cart.remove(${item.id},'${item.size}');renderCartItems()">Remove</button>
        </div>
      </div>
    `).join('');
  }

  // Update total
  const totalEl = document.querySelector('.cart-total .amount');
  const countEl = document.querySelector('.cart-footer .item-count');
  if (totalEl) totalEl.textContent = formatPrice(cart.total);
  if (countEl) countEl.textContent = cart.count + ' item' + (cart.count !== 1 ? 's' : '');
}

function showToast(message) {
  const toast = document.querySelector('.toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ── Initialize ──
document.addEventListener('DOMContentLoaded', () => {
  cart.onChange(() => {
    updateCartCount();
    renderCartItems();
  });

  // Cart toggle
  document.querySelectorAll('[data-action="cart"]').forEach(el => {
    el.addEventListener('click', (e) => { e.preventDefault(); openCart(); });
  });

  document.querySelector('.cart-overlay')?.addEventListener('click', closeCart);
  document.querySelector('.cart-close')?.addEventListener('click', closeCart);

  // Quick add buttons
  document.querySelectorAll('[data-quick-add]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.quickAdd);
      const product = getProductById(id);
      if (product) cart.add(product);
    });
  });

  // Product detail add to cart
  const addToCartBtn = document.querySelector('[data-add-to-cart]');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      const id = parseInt(addToCartBtn.dataset.addToCart);
      const product = getProductById(id);
      if (!product) return;
      const size = document.querySelector('.size-btn.selected')?.dataset.size || product.sizes[0];
      cart.add(product, size);
    });
  }

  // Size selector
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });
});
