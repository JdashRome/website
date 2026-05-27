// ══════════════════════════════════════
//  PRODUCTS.JS — Product List & Detail
// ══════════════════════════════════════

// ── RENDER ALL PRODUCTS ──
function renderAllProducts() {
  document.getElementById('all-products').innerHTML =
    products.map(p => productCardHTML(p)).join('');
}

// ── FILTER BY CATEGORY ──
function filterProducts(category) {
  const filtered = category === 'all' ? products : products.filter(p => p.category === category);
  document.getElementById('all-products').innerHTML =
    filtered.map(p => productCardHTML(p)).join('');
}

// ── VIEW PRODUCT DETAIL ──
function viewProduct(id) {
  currentProduct = products.find(p => p.id === id);
  previousPage = document.querySelector('.page.active').id.replace('page-', '');

  document.getElementById('detail-img').innerHTML = `<img src="${currentProduct.image}" alt="${currentProduct.name}">`;
  document.getElementById('detail-name').textContent = currentProduct.name;
  document.getElementById('detail-stars').innerHTML  = `<span style="color:#f59e0b">${renderStars(currentProduct.rating)}</span>`;
  document.getElementById('detail-ratings-sold').textContent = `${currentProduct.ratingCount.toLocaleString()} ratings | ${currentProduct.sold.toLocaleString()} sold`;
  document.getElementById('detail-price').textContent = `₱${currentProduct.price.toFixed(2)}`;
  document.getElementById('detail-orig').textContent  = `₱${currentProduct.orig.toFixed(2)}`;
  document.getElementById('detail-desc').textContent  = currentProduct.desc;
  document.getElementById('detail-rating-num').textContent   = currentProduct.rating.toFixed(1);
  document.getElementById('detail-rating-stars').innerHTML   = `<span style="color:#f59e0b">${renderStars(currentProduct.rating)}</span>`;
  document.getElementById('qty-input').value = 1;

  document.getElementById('reviews-container').innerHTML = currentProduct.reviews.map(r => `
    <div class="review-card">
      <div class="reviewer">${r.name}</div>
      <p class="review-text">${r.text}</p>
    </div>`).join('');

  document.getElementById('also-like-products').innerHTML =
    products.filter(p => p.id !== id).slice(0, 4).map(p => productCardHTML(p)).join('');

  showPage('detail');
}

// ── GO BACK FROM DETAIL ──
function goBackFromDetail() {
  showPage(previousPage === 'detail' ? 'products' : previousPage);
}

// ── QUANTITY CONTROL ──
function changeQty(d) {
  const inp = document.getElementById('qty-input');
  inp.value = Math.max(1, parseInt(inp.value) + d);
}

// ── ADD TO CART FROM DETAIL ──
function addToCart() {
  addProductToCartById(currentProduct.id, parseInt(document.getElementById('qty-input').value));
}

// ── BUY NOW FROM DETAIL ──
function buyNow() {
  const qty = parseInt(document.getElementById('qty-input').value) || 1;
  openAddressModal(addr => {
    orders.push({ id: currentProduct.id, qty, date: new Date().toLocaleDateString(), address: addr });
    showToast('Order placed! 🎉');
    showPage('orders');
  });
}

// ── BUY FROM PRODUCT CARD ──
function buyProduct(id) {
  openAddressModal(addr => {
    orders.push({ id, qty: 1, date: new Date().toLocaleDateString(), address: addr });
    showToast('Order placed! 🎉');
    showPage('orders');
  });
}
