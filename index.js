/* =========================
   JOPTIONPANE STYLE DIALOG
========================= */

function showDialog(message) {
  document.getElementById("dialog-message").textContent = message;
  document.getElementById("dialog").classList.add("show");
}

function closeDialog() {
  document.getElementById("dialog").classList.remove("show");
}

/* =========================
   LOGIN CHECK
========================= */

function isLoggedIn() {
  return localStorage.getItem("loggedIn") === "true";
}

/* =========================
   NAVIGATION GUARD
========================= */

function navGuard(page) {
  if (!isLoggedIn()) {
    showDialog("You need to login first");
    return;
  }

  showPage(page);
}

/* =========================
   PRODUCT GUARDS
========================= */

function guardViewProduct(id) {
  if (!isLoggedIn()) {
    showDialog("You need to login first");
    return;
  }

  if (typeof viewProduct === "function") {
    viewProduct(id);
  }
}

function guardAddCart(id) {
  if (!isLoggedIn()) {
    showDialog("You need to login first");
    return;
  }

  if (typeof addToCart === "function") {
    addToCart(id);
  }
}

function guardBuy(id) {
  if (!isLoggedIn()) {
    showDialog("You need to login first");
    return;
  }

  if (typeof buyProduct === "function") {
    buyProduct(id);
  }
}

/* =========================
   PAGE SWITCHER
========================= */

function showPage(page) {
  document.querySelectorAll('.page')
    .forEach(p => p.classList.remove('active'));

  const target = document.getElementById('page-' + page);

  if (target) {
    target.classList.add('active');
  }
}







const products = [
  {
    id: 1,
    name: 'Belo Sunexpert Whitening Sunscreen SPF50 50ml',
    brand: 'Belo',
    price: 450, orig: 500,
    rating: 5.0, ratingCount: 6000, sold: 998,
    image: 'belo.png',
    desc: "Experience Superior Sun Protection! Belo Sunexpert Tinted Sunscreen SPF 50 PA++++ is your go-to solution for reliable sun defense. Enjoy the benefits of Tone Adapt Technology, which helps even out skin tone and conceals imperfections, while the Cell Protect formula supports your skin's natural defense against premature aging.",
    reviews: [
      { name: 'Anna ★★★★★', text: 'Wow, love the finish! Delivery was fast too.' },
      { name: 'Maria ★★★★★', text: 'Best sunscreen I have tried. Highly recommend!' }
    ]
  },
  {
    id: 2,
    name: 'Cetaphil Sun SPF 50+ Gel 50ml',
    brand: 'Cetaphil',
    price: 248, orig: 310,
    rating: 4.7, ratingCount: 3400, sold: 520,
    image : 'cetaphil.png',
    desc: 'Cetaphil Sun SPF50+ gel provides lightweight, non-greasy sun protection perfect for sensitive skin. Its ultra-light gel formula is quickly absorbed and leaves no white residue. Suitable for daily use on face and body.',
    reviews: [
      { name: 'Bea ★★★★☆', text: 'Magaan na feel, hindi greasy. Love it!' },
      { name: 'Joy ★★★★★', text: 'Perfect para sa sensitive skin ko.' }
    ]
  },
  {
    id: 3,
    name: 'Dermplus SPF 50+',
    brand: 'Derm plus',
    price: 299, orig: 350,
    rating: 4.8, ratingCount: 5200, sold: 820,
    image : 'dermplus.png',
    desc: 'Skin Aqua UV Super Moisture Gel gives powerful SPF 50+ protection while hydrating your skin throughout the day. Enriched with hyaluronic acid and other moisture-retaining ingredients, this gel keeps your skin plump and protected.',
    reviews: [
      { name: 'Lea ★★★★★', text: 'Sobrang gaan! Favorite ko na sunscreen.' },
      { name: 'Gem ★★★★☆', text: 'Hydrating and effective. Will repurchase!' }
    ]
  },
  {
    id: 4,
    name: 'Kojiesan Sun Cream SPF 50+',
    brand: 'KOjiesan',
    price: 520, orig: 620,
    rating: 4.9, ratingCount: 4100, sold: 640,
    image : 'kojie san.png',
    desc: 'COSRX Aloe Soothing Sun Cream provides SPF50+ sun protection infused with aloe vera to calm and hydrate irritated skin. Gentle enough for sensitive and reactive skin types, this cream formula melts into the skin without white cast.',
    reviews: [
      { name: 'Sam ★★★★★', text: 'No white cast! Perfect for my NC40 skin.' },
      { name: 'Lia ★★★★★', text: 'Best sunscreen ever. No breakouts!' }
    ]
  }
]
let currentSlide = 0;


function moveSlide(dir) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}
function goToSlide(i) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = i;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

setInterval(() => moveSlide(1), 4000);

function renderStars(n) {
  return '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));
}

function productCardHTML(p) {
  return `
    <div class="product-card" onclick="guardViewProduct(${p.id})">
      <div class="product-img">
  <img src="${p.image}" alt="${p.name}">
</div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-brand">${p.brand}</div>
        <div class="stars">${renderStars(p.rating)} <span style="color:#aaa;font-size:12px;">(${p.ratingCount.toLocaleString()})</span></div>
        <div class="product-price">₱${p.price.toFixed(2)}</div>
        <div class="product-actions">
          <button class="btn btn-outline" onclick="event.stopPropagation();guardAddCart(${p.id})">Cart</button>
          <button class="btn btn-pink" onclick="event.stopPropagation();guardBuy(${p.id})">Buy</button>
        </div>
      </div>
    </div>`;
}
function renderHomeProducts() {
  document.getElementById('home-products').innerHTML =
    products.slice(0, 4).map(p => productCardHTML(p)).join('');
}
document.addEventListener('DOMContentLoaded', 
    () => { renderHomeProducts(); }
);