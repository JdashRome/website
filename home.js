// ══════════════════════════════════════
//  HOME.JS — Carousel & Home Products
// ══════════════════════════════════════

// ── CAROUSEL ──
function moveSlide(dir) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots   = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function goToSlide(i) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots   = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = i;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

setInterval(() => moveSlide(1), 4000);

// ── RENDER HOME PRODUCTS ──
function renderHomeProducts() {
  document.getElementById('home-products').innerHTML =
    products.slice(0, 4).map(p => productCardHTML(p)).join('');
}
