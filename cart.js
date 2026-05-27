// ══════════════════════════════════════
//  CART.JS — Shopping Cart
// ══════════════════════════════════════

// ── ADD TO CART (from product card) ──
function addProductToCart(id) { addProductToCartById(id, 1); }

function addProductToCartById(id, qty) {
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty, selected: false });
  showToast('Added to cart! 🛍️');
}

// ── RENDER CART ──
function renderCart() {
  const container = document.getElementById('cart-items-container');
  const footer    = document.getElementById('cart-footer');

  if (!cart.length) {
    container.innerHTML = `
      <div class="empty-cart">
        <div class="empty-icon">🛒</div>
        <p>Your cart is empty.</p>
        <button class="btn btn-pink" onclick="showPage('products')" style="margin-top:20px;">Shop Now</button>
      </div>`;
    footer.style.display = 'none';
  } else {
    footer.style.display = 'flex';
    container.innerHTML = cart.map(item => {
      const p = products.find(x => x.id === item.id);
      return `
        <div class="cart-item">
          <input type="checkbox" ${item.selected ? 'checked' : ''} onchange="toggleSelect(${item.id}, this)">
          <div class="cart-item-img"><img src="${p.image}" alt="${p.name}"></div>
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">₱${p.price.toFixed(2)}</div>
          <div class="cart-item-actions">
            <div class="qty-ctrl">
              <button onclick="cartChangeQty(${item.id}, -1)">−</button>
              <input type="number" value="${item.qty}" min="1"
                style="width:40px;text-align:center;border:none;outline:none;"
                onchange="setCartQty(${item.id}, this.value)">
              <button onclick="cartChangeQty(${item.id}, 1)">+</button>
            </div>
            <div style="font-weight:600;color:var(--mauve);min-width:70px;text-align:right;">
              ₱${(p.price * item.qty).toFixed(2)}
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑</button>
          </div>
        </div>`;
    }).join('');
    updateCartTotals();
  }

  document.getElementById('cart-also-like').innerHTML =
    products.slice(0, 3).map(p => productCardHTML(p)).join('');
  document.getElementById('cart-count').textContent = cart.length;
}

// ── CART CONTROLS ──
function toggleSelect(id, cb)  { cart.find(i => i.id === id).selected = cb.checked; updateCartTotals(); }
function selectAll(cb)          { cart.forEach(i => i.selected = cb.checked); renderCart(); }
function cartChangeQty(id, d)  { cart.find(i => i.id === id).qty = Math.max(1, cart.find(i => i.id === id).qty + d); renderCart(); }
function setCartQty(id, v)     { cart.find(i => i.id === id).qty = Math.max(1, parseInt(v) || 1); updateCartTotals(); }
function removeFromCart(id)    { cart = cart.filter(i => i.id !== id); renderCart(); }

// ── UPDATE TOTALS ──
function updateCartTotals() {
  const selected = cart.filter(i => i.selected);
  document.getElementById('selected-count').textContent = selected.length;
  const total = selected.reduce((s, i) => s + products.find(p => p.id === i.id).price * i.qty, 0);
  document.getElementById('cart-total-price').textContent = '₱' + total.toFixed(2);
}

// ── CHECKOUT ──
function checkout() {
  const selected = cart.filter(i => i.selected);
  if (!selected.length) { showToast('Please select items first.'); return; }
  openAddressModal(addr => {
    selected.forEach(item => orders.push({ ...item, date: new Date().toLocaleDateString(), address: addr }));
    cart = cart.filter(i => !i.selected);
    showToast('Order placed! 🎉');
    showPage('orders');
  });
}
