// ══════════════════════════════════════
//  ORDERS.JS — My Orders
// ══════════════════════════════════════

function renderOrders() {
  const container = document.getElementById('orders-container');

  if (!orders.length) {
    container.innerHTML = `
      <div class="empty-cart">
        <div class="empty-icon">📦</div>
        <p>No orders yet.</p>
        <button class="btn btn-pink" onclick="showPage('products')" style="margin-top:20px;">Shop Now</button>
      </div>`;
  } else {
    container.innerHTML = orders.map(item => {
      const p = products.find(x => x.id === item.id);
      return `
        <div class="order-card">
          <div class="order-header">
            <div class="shop-name">📋 <strong>GLOWESSENCE</strong></div>
            <span class="to-pay">To pay</span>
          </div>
          <div class="order-body">
            <div class="order-img"><img src="${p.image}" alt="${p.name}"></div>
            <div class="order-info">
              <div class="order-name">${p.name}</div>
              <div class="order-qty">x${item.qty}</div>
              ${item.address ? `
                <div class="order-address">
                  <strong>📍 Deliver to</strong>
                  ${item.address.name} · ${item.address.phone}<br>
                  ${item.address.street}, ${item.address.city}, ${item.address.province} ${item.address.zip}
                </div>` : ''}
            </div>
            <div class="order-price-row">
              <div class="order-item-price">₱${p.price.toFixed(2)}</div>
            </div>
          </div>
          <div class="order-footer">
            <span class="order-total-label">Total ${item.qty} item${item.qty > 1 ? 's' : ''}:</span>
            <span class="order-total-amount">₱${(p.price * item.qty).toFixed(2)}</span>
            <button class="contact-seller-btn">CONTACT SELLER</button>
          </div>
        </div>`;
    }).join('');
  }

  document.getElementById('orders-also-like').innerHTML =
    products.slice(3, 7).map(p => productCardHTML(p)).join('');
}
