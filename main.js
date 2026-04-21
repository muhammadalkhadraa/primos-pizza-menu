/* ================================================================
   PRIMOS AMERICAN PIZZA — FULL APPLICATION
================================================================ */

// ── DATA ─────────────────────────────────────────────────────────
const MENU_DATA = {
  pizza: [
    {
      id: 'pz-nashville', name: 'Nashville Pizza 🔥', emoji: '🍕',
      desc: 'Nashville hot chicken, pickles, creamy ranch sauce, and our signature fire sauce.',
      prices: { S: 85, M: 110, L: 140 }, isSpicy: true, isFeatured: true, isBestSeller: true,
      image: '/assets/Capture2225666.JPG'
    },
    {
      id: 'pz1', name: 'Pizza Marguerita', emoji: '🍕',
      desc: 'Tomato sauce, mozzarella cheese, and fresh oregano.',
      prices: { S: 53, M: 65, L: 90 },
      image: '/assets/primos pics/menu-primos-pizza1marghrita-jpg.jpg'
    },
    {
      id: 'pz2', name: 'Pizza Vegetables', emoji: '🍕',
      desc: 'Tomato sauce, mozzarella, bell peppers, olives, and mushrooms.',
      prices: { S: 55, M: 70, L: 95 },
      image: '/assets/primos pics/menu-primos-pizza1vegetables-jpg.jpg'
    },
    {
      id: 'pz3', name: 'Pizza Mushroom', emoji: '🍕',
      desc: 'Tomato sauce, mozzarella, and fresh mushrooms.',
      prices: { S: 60, M: 75, L: 100 },
      image: '/assets/primos pics/menu-primos-pizza1mushroom-jpg.jpg'
    },
    {
      id: 'pz4', name: 'Pizza Cheese Lovers', emoji: '🍕',
      desc: 'Mozzarella, Roumi, Gouda, and Roquefort cheese blend.',
      prices: { S: 60, M: 75, L: 100 },
      image: '/assets/primos pics/menu-primos-pizza1cheeslover-jpg.jpg'
    },
    {
      id: 'pz5', name: 'Pizza Hot Dog', emoji: '🍕',
      desc: 'Tomato sauce, mozzarella, and premium beef hot dogs.',
      prices: { S: 60, M: 75, L: 100 },
      image: '/assets/primos pics/menu-primos-pizza3hotdog-jpg.jpg'
    },
    {
      id: 'pz6', name: 'Pizza Salami', emoji: '🍕',
      desc: 'Tomato sauce, mozzarella, and beef salami slices.',
      prices: { S: 65, M: 85, L: 105 },
      image: '/assets/primos pics/menu-primos-pizza3salami-jpg.jpg'
    },
    {
      id: 'pz7', name: 'Pizza Pastirma', emoji: '🍕',
      desc: 'Tomato sauce, mozzarella, and Egyptian pastirma.',
      prices: { S: 65, M: 85, L: 105 },
      image: '/assets/primos pics/menu-primos-pizza3pastrami-jpg.jpg'
    },
    {
      id: 'pz8', name: 'Pizza Pepperoni', emoji: '🍕',
      desc: 'Tomato sauce, mozzarella, and beef pepperoni.',
      prices: { S: 65, M: 85, L: 105 },
      image: '/assets/menu/pizza_pepperoni.jpg'
    },
    {
      id: 'pz9', name: 'Pizza Super Supreme', emoji: '🍕',
      desc: 'Tomato sauce, mozzarella, beef, hot dog, salami, peppers, and olives.',
      prices: { S: 70, M: 90, L: 120 },
      image: '/assets/primos pics/menu-primos-pizza-4super-supreme-jpg.jpg'
    },
    {
      id: 'pz10', name: 'Pizza Smokey Burger', emoji: '🍔',
      desc: 'Beef burger pieces, American cheese, mozzarella, pickles, and smokey sauce.',
      prices: { S: 75, M: 95, L: 125 }, isNew: true,
      image: '/assets/primos pics/menu-primos-pizza-smokey-burger-jpg.jpg'
    },
    {
      id: 'pz11', name: 'Pizza Chicken Ranch', emoji: '🍗',
      desc: 'Chicken breast, mozzarella, peppers, olives, and ranch sauce.',
      prices: { S: 70, M: 90, L: 120 },
      image: '/assets/primos pics/menu-primos-pizza-5chiken-ranch-jpg.jpg'
    },
    {
      id: 'pz12', name: 'Pizza Chicken BBQ', emoji: '🍗',
      desc: 'Chicken breast, mozzarella, peppers, olives, and BBQ sauce.',
      prices: { S: 70, M: 90, L: 120 },
      image: '/assets/primos pics/menu-primos-pizza2chickenbbq-jpg.jpg'
    },
    {
      id: 'pz13', name: 'Pizza Smokey', emoji: '💨',
      desc: 'Smoked beef, smoked turkey, mozzarella, peppers, olives, and smokey sauce.',
      prices: { S: 70, M: 90, L: 120 },
      image: '/assets/primos pics/menu-primos-pizza2smoky-jpg.jpg'
    },
    {
      id: 'pz14', name: 'Pizza Tuna', emoji: '🐟',
      desc: 'Tuna, mozzarella, peppers, olives, and tomato sauce.',
      prices: { S: 60, M: 75, L: 100 },
      image: '/assets/primos pics/menu-primos-pizza2-tuna-jpg.jpg'
    },
    {
      id: 'pz15', name: 'Pizza Sea Ranch', emoji: '🦐',
      desc: 'Shrimp, crab, mozzarella, peppers, olives, and ranch sauce.',
      prices: { S: 80, M: 105, L: 135 },
      image: '/assets/primos pics/menu-primos-pizza2-sea-ranch-jpg.jpg'
    },
  ],
  drinks: [
    {
      id: 'dr1', name: 'Orange Juice', emoji: '🍊',
      desc: 'Freshly squeezed local oranges.',
      prices: { S: 30, M: 40, L: 50 },
      image: '/assets/menu/drinks_orange_juice.jpg'
    },
    {
      id: 'dr2', name: 'Mango Juice', emoji: '🥭',
      desc: 'Pure mango nectar, chilled to perfection.',
      prices: { S: 45, M: 55, L: 65 },
      image: '/assets/menu/drinks_mango_juice.png'
    },
    {
      id: 'dr3', name: 'V7 Cola', emoji: '🥤',
      desc: 'Refreshing local cola classic.',
      prices: { S: 25, M: 30, L: 35 },
      image: '/assets/menu/drinks_cola.jpg'
    },
    {
      id: 'dr4', name: 'Mineral Water', emoji: '💧',
      desc: 'Cool, refreshing mineral water.',
      prices: { S: 10, M: 15, L: 20 },
      image: '/assets/menu/drinks_water.jpg'
    },
  ],
  sides: [
    {
      id: 'sd1', name: 'Fries', emoji: '🍟',
      desc: 'Crispy hand-cut fries served with your choice of sauce.',
      prices: { S: 40, M: 50, L: 60 },
      image: '/assets/menu/sides_fries.jpg'
    },
    {
      id: 'sd2', name: 'Potato Wedges', emoji: '🥔',
      desc: 'Seasoned potato wedges, baked and crispy.',
      prices: { S: 60, M: 75, L: 90 },
      image: '/assets/menu/sides_potato_wedges.jpg'
    },
    {
      id: 'sd3', name: 'Buffalo Chicken Wings', emoji: '🍗',
      desc: '8 crispy wings tossed in spicy buffalo sauce with blue cheese dip.',
      prices: { S: 75, M: 100, L: 125 },
      image: '/assets/menu/sides_buffalo_wings.jpg'
    },
    {
      id: 'sd4', name: 'BBQ Chicken Wings', emoji: '🍗',
      desc: '8 crispy wings tossed in smoky BBQ sauce with ranch dip.',
      prices: { S: 65, M: 85, L: 105 },
      image: '/assets/menu/sides_bbq_wings.jpg'
    },
    {
      id: 'sd5', name: 'Coleslaw', emoji: '🥗',
      desc: 'Fresh house-made coleslaw.',
      prices: { S: 25, M: 35, L: 45 },
      image: '/assets/menu/sides_coleslaw.jpg'
    },
  ],
  addons: [
    {
      id: 'ao1', name: 'Meat / Cheese / Tuna', emoji: '➕',
      desc: 'Extra protein or cheese for your pizza.',
      prices: { S: 15, M: 20, L: 23 }
    },
    {
      id: 'ao2', name: 'Crab / Chicken', emoji: '➕',
      desc: 'Extra seafood or chicken.',
      prices: { S: 17, M: 22, L: 25 }
    },
    {
      id: 'ao3', name: 'Jalapeño / Veggies', emoji: '➕',
      desc: 'Extra heat or fresh vegetables.',
      prices: { S: 6, M: 8, L: 10 }
    },
    {
      id: 'ao4', name: 'Ranch Sauce', emoji: '🥣',
      desc: 'Creamy house ranch.',
      prices: { S: 10, M: 15, L: 20 }
    },
    {
      id: 'ao5', name: 'BBQ / Smoky Sauce', emoji: '🥣',
      desc: 'Our signature sauces.',
      prices: { S: 8, M: 12, L: 15 }
    },
  ]
};

const CAT_META = [
  { id: 'pizza', label: '🍕 Pizza' },
  { id: 'drinks', label: '🥤 Drinks' },
  { id: 'sides', label: '🍟 Sides' },
  { id: 'addons', label: '➕ Add-ons' },
];

// ── STATE ────────────────────────────────────────────────────────
let selectedSizes = {};
let activeCategory = 'pizza';
let mobileMenuOpen = false;

// ── FIRE CANVAS ──────────────────────────────────────────────────
function initFireCanvas() {
  const canvas = document.getElementById('fire-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 20;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = -(Math.random() * 2.2 + 0.8);
      this.life = init ? Math.random() : 1;
      this.decay = Math.random() * 0.007 + 0.003;
      this.size = Math.random() * 10 + 4;
      this.isEmber = Math.random() < 0.3;
    }
    update() {
      const wobble = Math.sin(Date.now() * 0.0012 + this.y * 0.008) * 0.35;
      this.x += this.vx + wobble;
      this.y += this.vy;
      this.life -= this.decay;
      if (this.life <= 0 || this.y < -30) this.reset();
    }
    draw(ctx) {
      if (this.isEmber) {
        const brightness = 150 + Math.floor(this.life * 80);
        ctx.fillStyle = `rgba(255,${brightness},0,${this.life * 0.85})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.22, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2.5);
        g.addColorStop(0, `rgba(255,${130 + Math.floor(this.life * 90)},0,${this.life * 0.55})`);
        g.addColorStop(0.5, `rgba(255,60,0,${this.life * 0.2})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  for (let i = 0; i < 130; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(ctx); });
    requestAnimationFrame(loop);
  }
  loop();
}

// Hero sparks
function initSparks() {
  const canvas = document.getElementById('spark-canvas');
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    if (!canvas) return;
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', () => setTimeout(resize, 100));

  const sparks = Array.from({ length: 80 }, () => ({
    x: Math.random() * (W || 800),
    y: (H || 600) + Math.random() * 50,
    vx: (Math.random() - 0.5) * 1.2,
    vy: -(Math.random() * 1.8 + 0.6),
    life: Math.random(),
    decay: Math.random() * 0.006 + 0.002,
    size: Math.random() * 2.2 + 0.4,
  }));

  function loop() {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    sparks.forEach(s => {
      const brightness = 160 + Math.floor(s.life * 70);
      ctx.fillStyle = `rgba(255,${brightness},0,${s.life * 0.75})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;
      if (s.life <= 0 || s.y < -10) {
        s.x = Math.random() * W;
        s.y = H + 5;
        s.life = 1;
      }
    });
    requestAnimationFrame(loop);
  }
  loop();
}

// ── NAV ──────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('main-nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
});

window.goTo = function (id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

window.toggleMobileMenu = function () {
  mobileMenuOpen = !mobileMenuOpen;
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('open', mobileMenuOpen);
}

// ── MENU ─────────────────────────────────────────────────────────
function buildCategoryBar() {
  const bar = document.getElementById('cat-bar');
  if (!bar) return;
  bar.innerHTML = '';
  CAT_META.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-btn' + (cat.id === activeCategory ? ' active' : '');
    btn.textContent = cat.label;
    btn.dataset.id = cat.id;
    btn.onclick = () => { activeCategory = cat.id; buildCategoryBar(); renderMenuGrid(); };
    bar.appendChild(btn);
  });
}

function renderMenuGrid() {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;
  const items = MENU_DATA[activeCategory].filter(i => !i.isFeatured);
  grid.innerHTML = '';

  renderFeaturedItem();

  items.forEach((item, idx) => {
    if (!selectedSizes[item.id]) selectedSizes[item.id] = 'M';
    const sz = selectedSizes[item.id];
    const price = item.prices[sz];

    const card = document.createElement('div');
    card.className = 'menu-card' + (item.isNew ? ' new-item' : '');
    card.style.animationDelay = (idx * 0.06) + 's';

    card.innerHTML = `
      <div class="menu-card-img">
        <div class="menu-card-img-glow"></div>
        ${item.image
          ? `<img src="${item.image}" alt="${item.name}" style="width:90%;height:90%;object-fit:contain;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);" loading="lazy" onerror="this.style.display='none'">`
          : item.emoji
        }
        ${item.isNew ? '<span class="badge badge-new">NEW</span>' : ''}
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-desc">${item.desc}</div>
        <div class="size-picker">
          ${Object.entries(item.prices).map(([s, p]) => `
            <button class="size-btn${sz === s ? ' selected' : ''}"
              onclick="selectSize('${item.id}','${s}')">
              ${s} &nbsp; ${p.toFixed(0)} <span class="curr">EGP</span>
            </button>
          `).join('')}
        </div>
        <div class="menu-card-price" id="price-${item.id}">${price.toFixed(0)} EGP</div>
      </div>
    `;
    grid.appendChild(card);

    // Entrance animation
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, idx * 60 + 50);
  });
}

function renderFeaturedItem() {
  const featGrid = document.getElementById('featured-grid');
  if (!featGrid) return;

  const item = MENU_DATA.pizza.find(i => i.isFeatured);
  if (!item || activeCategory !== 'pizza') {
    featGrid.style.display = 'none';
    return;
  }

  featGrid.style.display = 'block';
  featGrid.innerHTML = '';

  if (!selectedSizes[item.id]) selectedSizes[item.id] = 'M';
  const sz = selectedSizes[item.id];
  const price = item.prices[sz];

  const card = document.createElement('div');
  card.className = 'featured-card';
  card.innerHTML = `
    <div class="feat-content">
       <div class="feat-badge-row">
         <span class="badge badge-fire">YOU MUST TRY 🔥</span>
         <span class="badge badge-best">BEST SELLER</span>
       </div>
       <h3 class="feat-title">${item.name}</h3>
       <p class="feat-desc">${item.desc}</p>
       
       <div class="feat-action-row">
         <div class="size-picker">
          ${Object.entries(item.prices).map(([s, p]) => `
            <button class="size-btn${sz === s ? ' selected' : ''}"
              onclick="selectSize('${item.id}','${s}');renderFeaturedItem();">
              ${s} &nbsp; ${p.toFixed(0)} <span class="curr">EGP</span>
            </button>
          `).join('')}
        </div>
        <div class="menu-card-price feat-price" id="price-${item.id}">${price.toFixed(0)} EGP</div>
       </div>
    </div>
    <div class="feat-visual">
       ${item.image ? `<img src="${item.image}" class="feat-img" alt="${item.name}" style="object-fit:contain; max-height:100%; width:auto; display:block; margin:auto;">` : `<div class="feat-emoji">${item.emoji}</div>`}
       <div class="feat-flames">🔥🔥🔥</div>
    </div>
  `;
  featGrid.appendChild(card);
}

window.selectSize = function (itemId, size) {
  selectedSizes[itemId] = size;
  const item = Object.values(MENU_DATA).flat().find(i => i.id === itemId);
  if (!item) return;
  const priceEl = document.getElementById('price-' + itemId);
  if (priceEl) {
    priceEl.textContent = `${item.prices[size].toFixed(0)} EGP`;
  }
  // Update UI selection on buttons manually if they were rendered separately
  document.querySelectorAll(`.size-btn[onclick*="${itemId}"]`).forEach(btn => {
    btn.classList.toggle('selected', btn.getAttribute('onclick').includes(`'${size}'`));
  });
}

// ── TOAST ────────────────────────────────────────────────────────
let toastTimer;
window.showToast = function (icon, msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.querySelector('.toast-icon').textContent = icon;
  const msgEl = document.getElementById('toast-msg');
  if (msgEl) msgEl.textContent = msg;
  toast.classList.remove('show');
  void toast.offsetWidth; // reflow
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ── INIT ─────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  initFireCanvas();
  initSparks();
  buildCategoryBar();
  renderMenuGrid();

  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('fade-out');
      setTimeout(() => loader.style.display = 'none', 650);
    }
  }, 2000);

  const sections = ['hero', 'about', 'menu'];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        sections.forEach(s => {
          const nl = document.getElementById('nl-' + s);
          if (nl) nl.classList.toggle('active', s === e.target.id);
        });
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => {
    const el = document.getElementById(s);
    if (el) observer.observe(el);
  });

  document.addEventListener('click', e => {
    if (mobileMenuOpen && !e.target.closest('#mobile-menu') && !e.target.closest('#hamburger')) {
      mobileMenuOpen = false;
      const menu = document.getElementById('mobile-menu');
      if (menu) menu.classList.remove('open');
    }
  });
});
