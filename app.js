// ══════════════════════════════════════
//  APP.JS — Shared Data & Utilities
// ══════════════════════════════════════

// ── PRODUCT DATA ──
const products = [
  { id:1,  name:'Belo Sunexpert Whitening Sunscreen SPF50 50ml', brand:'Belo', price:450, orig:500, rating:5.0, ratingCount:6000, sold:998, image:'belo.png', category:'sunscreen',
    desc:"Experience Superior Sun Protection! Belo Sunexpert Tinted Sunscreen SPF 50 PA++++ is your go-to solution for reliable sun defense. Enjoy the benefits of Tone Adapt Technology, which helps even out skin tone and conceals imperfections, while the Cell Protect formula supports your skin's natural defense against premature aging.",
    reviews:[{name:'Anna ★★★★★',text:'Wow, love the finish! Delivery was fast too.'},{name:'Maria ★★★★★',text:'Best sunscreen I have tried. Highly recommend!'}]},
  { id:2,  name:'Cetaphil Sun SPF 50+ Gel 50ml', brand:'Cetaphil', price:248, orig:310, rating:4.7, ratingCount:3400, sold:520, image:'cetaphil.png', category:'sunscreen',
    desc:'Cetaphil Sun SPF50+ gel provides lightweight, non-greasy sun protection perfect for sensitive skin.',
    reviews:[{name:'Bea ★★★★☆',text:'Magaan na feel, hindi greasy. Love it!'},{name:'Joy ★★★★★',text:'Perfect para sa sensitive skin ko.'}]},
  { id:3,  name:'Dermplus SPF 50+', brand:'Derm plus', price:299, orig:350, rating:4.8, ratingCount:5200, sold:820, image:'dermplus.png', category:'sunscreen',
    desc:'Skin Aqua UV Super Moisture Gel gives powerful SPF 50+ protection while hydrating your skin throughout the day.',
    reviews:[{name:'Lea ★★★★★',text:'Sobrang gaan! Favorite ko na sunscreen.'},{name:'Gem ★★★★☆',text:'Hydrating and effective. Will repurchase!'}]},
  { id:4,  name:'Kojiesan Sun Cream SPF 50+', brand:'KOjiesan', price:520, orig:620, rating:4.9, ratingCount:4100, sold:640, image:'kojie san.png', category:'sunscreen',
    desc:'COSRX Aloe Soothing Sun Cream provides SPF50+ sun protection infused with aloe vera to calm and hydrate irritated skin.',
    reviews:[{name:'Sam ★★★★★',text:'No white cast! Perfect for my NC40 skin.'},{name:'Lia ★★★★★',text:'Best sunscreen ever. No breakouts!'}]},
  { id:5,  name:'Magwai Sun Gel SPF 50+', brand:'Magwai', price:680, orig:750, rating:4.6, ratingCount:2800, sold:430, image:'magwai.png', category:'sunscreen',
    desc:'Isntree Hyaluronic Acid Watery Sun Gel provides intense hydration alongside broad spectrum SPF50+ protection.',
    reviews:[{name:'Kim ★★★★☆',text:'Great for oily skin. No greasy feeling!'},{name:'Pat ★★★★★',text:'My HG sunscreen! Love the watery feel.'}]},
  { id:6,  name:'Chariglow Vitamin C Anti wrinkle', brand:'Chariglow', price:370, orig:630, rating:4.7, ratingCount:3100, sold:510, image:'serum1.png', category:'serum',
    desc:'An anti-wrinkle concentrate containing 10% Pure Vitamin C, Neurusensine, and Salicylic Acid. Acts as a potent antioxidant to reduce fine lines and restore a youthful glow.',
    reviews:[{name:'Rose ★★★★★',text:'My fine lines look softer and my skin feels firmer!'},{name:'Belle ★★★★★',text:'Best Vitamin C serum I\'ve tried!'}]},
  { id:7,  name:'Chariglow Niacinamide 10%', brand:'Chariglow', price:350, orig:650, rating:4.8, ratingCount:4700, sold:760, image:'serum2.png', category:'serum',
    desc:'A high-strength formula designed to minimize pores, control oil production, and reduce blemishes and redness.',
    reviews:[{name:'Clara ★★★★★',text:'My pores look smaller and my skin is less oily!'},{name:'Diana ★★★★☆',text:'Game changer for acne-prone skin!'}]},
  { id:8,  name:'Chariglow 30 ml/1.01 fl.oz', brand:'Chariglow', price:380, orig:420, rating:4.6, ratingCount:8900, sold:1540, image:'serum3.png', category:'serum',
    desc:'A lightweight, soothing serum that helps hydrate, calm irritation, and improve skin barrier function.',
    reviews:[{name:'Sophia ★★★★★',text:'So calming and hydrating! My sensitive skin loves this.'},{name:'Nina ★★★★☆',text:'Love the texture and how it makes my skin feel.'}]},
  { id:9,  name:'Chariglow PDRN Pink Peptide Serum', brand:'Chariglow', price:380, orig:580, rating:4.9, ratingCount:6200, sold:980, image:'serum4.png', category:'serum',
    desc:'Enriched with 1% PDRN (Sodium DNA) and a 5-Type Peptide Complex, this serum helps repair skin damage and boost collagen.',
    reviews:[{name:'Tina ★★★★★',text:'My skin feels so bouncy and firm!'},{name:'Gina ★★★★★',text:'Absolutely love this! Skin looks more radiant and rejuvenated.'}]},
  { id:10, name:'Chariglow Brightening Serum', brand:'Chariglow', price:320, orig:600, rating:4.7, ratingCount:5500, sold:870, image:'serum5.png', category:'serum',
    desc:'A powerful brightening serum with 4% Vitamin C, Niacinamide, Salicylic Acid, and Melasyl to lighten dark spots.',
    reviews:[{name:'Hana ★★★★★',text:'My skin looks so much brighter and even-toned!'},{name:'Mia ★★★★☆',text:'This serum is amazing! Acne marks are fading.'}]},
  { id:11, name:'Clariskin Licorice pH balancing Cleansing Toner', brand:'Clariskin', price:200, orig:400, rating:4.8, ratingCount:7100, sold:1200, image:'cleanser1.png', category:'cleanser',
    desc:'Formulated with Licorice extract and pH 5.5, this toner helps brighten, hydrate, and balance sensitive skin.',
    reviews:[{name:'Lily ★★★★★',text:'Perfect for my sensitive skin!'},{name:'Emma ★★★★★',text:'This toner is so soothing and effective.'}]},
  { id:12, name:'Clariskin Dive in Toner', brand:'Clariskin', price:240, orig:490, rating:4.7, ratingCount:5800, sold:920, image:'cleanser2.png', category:'cleanser',
    desc:'A hydrating toner infused with Low Molecular Hyaluronic Acid, designed to deeply moisturize the skin.',
    reviews:[{name:'Amy ★★★★★',text:'Instant hydration! Skin feels plump and moisturized.'},{name:'Cara ★★★★☆',text:'My skin drinks this up! Lightweight but deeply hydrating.'}]},
  { id:13, name:'Clariskin Refreshing toner Start afresh', brand:'Clariskin', price:270, orig:650, rating:4.8, ratingCount:4300, sold:710, image:'cleanser3.png', category:'cleanser',
    desc:'Enriched with Lotus Flower and Moringa extracts, this toner tones and brightens the complexion.',
    reviews:[{name:'Sara ★★★★★',text:'Melts off even waterproof mascara so well!'},{name:'Jules ★★★★★',text:'Best cleansing balm. Skin feels clean, not stripped.'}]},
  { id:14, name:'Clarisking Soothing Botanical Toner', brand:'Clariksin', price:300, orig:420, rating:4.9, ratingCount:2200, sold:340, image:'cleanser4.png', category:'cleanser',
    desc:'Made with 96% natural origin ingredients including Rose Water. Free from parabens, silicones, and artificial colorants.',
    reviews:[{name:'Yuna ★★★★★',text:'Smells amazing and feels so refreshing!'},{name:'Mina ★★★★★',text:'Gentle yet effective! Brightens my skin tone.'}]},
  { id:15, name:'Clariskin Soothing Facial Toner', brand:'Clariskin', price:250, orig:350, rating:4.7, ratingCount:3900, sold:610, image:'cleanser5.png', category:'cleanser',
    desc:'A gentle, alcohol-free toner enriched with Pro-Vitamin B5 and Witch Hazel. Suitable for all skin types.',
    reviews:[{name:'Anika ★★★★★',text:'Smells like real roses and feels so luxurious!'},{name:'Petra ★★★★☆',text:'This is my holy grail toner!'}]},
  { id:16, name:'Clariskin Acne Moisturizer', brand:'Clariskin', price:300, orig:430, rating:4.5, ratingCount:9800, sold:2100, image:'moist1.png', category:'moisturizer',
    desc:'Formulated for acne-prone skin. Soothes inflammation and controls excess oil while keeping skin balanced.',
    reviews:[{name:'Rica ★★★★★',text:'Perfect for my oily and acne-prone skin!'},{name:'Luz ★★★★☆',text:'This is a lifesaver! Keeps skin hydrated but not greasy.'}]},
  { id:17, name:'Clariskin Revitalizing Cream', brand:'Clariskin', price:299, orig:360, rating:4.5, ratingCount:7600, sold:1350, image:'moist2.png', category:'moisturizer',
    desc:'A potent anti-aging cream that revitalizes skin, reduces fine lines, and improves elasticity.',
    reviews:[{name:'Lara ★★★★★',text:'My skin feels so much firmer and smoother!'},{name:'Vera ★★★★☆',text:'Best moisturizer for mature skin!'}]},
  { id:18, name:'Clariskin Moisturizing cream', brand:'Clariskin', price:375, orig:500, rating:4.4, ratingCount:4100, sold:780, image:'moist3.png', category:'moisturizer',
    desc:'Contains 3 essential ceramides to deeply moisturize and repair the skin barrier. Ideal for normal to dry skin.',
    reviews:[{name:'Faye ★★★★☆',text:'Great budget-friendly option. Skin looks brighter.'},{name:'Tess ★★★★★',text:'Extremely hydrating! My dry skin feels so soft.'}]},
  { id:19, name:'Clariskin CeraVe', brand:'Clariskin', price:520, orig:600, rating:4.6, ratingCount:2900, sold:460, image:'moist4.png', category:'moisturizer',
    desc:'Best-selling moisturizing cream with ceramides to restore the skin\'s natural barrier. Great for dry skin.',
    reviews:[{name:'Grace ★★★★★',text:'Great value for money! Works wonders on my dry skin.'},{name:'Belle ★★★★☆',text:'Love this product! Very thick and moisturizing but not greasy.'}]},
  { id:20, name:'Clariskin Brightening Moisture Gel', brand:'Clariskin', price:450, orig:680, rating:4.8, ratingCount:6400, sold:1050, image:'moist5.png', category:'moisturizer',
    desc:'Lightweight gel with Arbutin, Tranexamic Acid, and 5X Ceramide. Hydrates and fades dark spots.',
    reviews:[{name:'Nica ★★★★★',text:'My dark spots are fading and my skin looks brighter!'},{name:'Pia ★★★★★',text:'Love the texture! Not sticky and keeps skin moisturized all day.'}]}
];

// ── TEAM DATA ──
const teamMembers = [
  { id:1, name:'J-rome M. Renon',       role:'Head of Product Development', bio:'Guiding the vision and driving success! Passionate about building a trusted brand and leading the team to new heights.',           expertise:['UI Design','Figma'],    projectRole:'Team Leader / UI Designer',   image:'renon.png' },
  { id:2, name:'Niel Aldrin Adamos',    role:'Head of Product Development', bio:'Supporting the vision and serving you with care! Helping manage operations and ensure every customer has a wonderful experience.',    expertise:['Research','UX'],        projectRole:'Head of Product Development', image:'adamos.png' },
  { id:3, name:'Jaisa Mhae Calimquim',  role:'Head of Product Development', bio:'Driven by creativity and curiosity. I enjoy playing ukelele and discovering ideas through videos. Always learning, always improving.', expertise:['Design','CSS'],         projectRole:'Head of Product Development', image:'calimquim.png' },
  { id:4, name:'Kyle Abrio',            role:'Head of Product Development', bio:'Passionate about exploring the world of technology and digital design. I enjoy learning new skills especially in UI/UX design.',       expertise:['HTML','JavaScript'],    projectRole:'Head of Product Development', image:'abrio.png' },
  { id:5, name:'Michael Anthony Moldes',role:'Head of Product Development', bio:'A UI designer who focuses on creating clean, user-friendly digital experiences. Turning ideas into intuitive interfaces.',             expertise:['Node.js','SQL'],        projectRole:'Head of Product Development', image:'moldes.png' },
  { id:6, name:'Mizzy Lea Mejia',       role:'Head of Product Development', bio:'A passionate UI/UX designer focused on creating intuitive, user-friendly, and visually engaging digital experiences.',                  expertise:['Management','Scrum'],   projectRole:'Head of Product Development', image:'mejia.png' }
];

// ── SHARED STATE ──
let cart = [], orders = [], currentProduct = null, previousPage = 'products', currentSlide = 0;

// ── SHARED: TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ── SHARED: RENDER STARS ──
function renderStars(n) {
  return '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));
}

// ── SHARED: PRODUCT CARD HTML ──
function productCardHTML(p) {
  return `
    <div class="product-card" onclick="viewProduct(${p.id})">
      <div class="product-img"><img src="${p.image}" alt="${p.name}"></div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-brand">${p.brand}</div>
        <div class="stars">${renderStars(p.rating)} <span style="color:#aaa;font-size:12px;">(${p.ratingCount.toLocaleString()})</span></div>
        <div class="product-price">₱${p.price.toFixed(2)}</div>
        <div class="product-actions">
          <button class="btn btn-outline" onclick="event.stopPropagation();addProductToCart(${p.id})">Cart</button>
          <button class="btn btn-pink"    onclick="event.stopPropagation();buyProduct(${p.id})">Buy</button>
        </div>
      </div>
    </div>`;
}

// ── SHARED: NAVIGATION ──
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  const navEl = document.getElementById('nav-' + name);
  if (navEl) navEl.classList.add('active');
  window.scrollTo(0, 0);
  if (name === 'home')     renderHomeProducts();
  if (name === 'products') renderAllProducts();
  if (name === 'cart')     renderCart();
  if (name === 'orders')   renderOrders();
  if (name === 'about')    renderTeam();
}

// ── SHARED: DIALOG ──
function closeDialog() { document.getElementById('dialog').classList.remove('show'); }

// ── SHARED: NAV GUARD (index.html) ──
function navGuard(page) {
  if (localStorage.getItem('loggedIn') !== 'true') {
    document.getElementById('dialog-message').textContent = 'You need to login first';
    document.getElementById('dialog').classList.add('show');
  } else {
    window.location.href = 'main.html';
  }
}
