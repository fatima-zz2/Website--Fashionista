/* =========================================================
   fashionista — app state
   ========================================================= */
let products = [{
        id: 1,
        name: "Ochre Drop-Shoulder Shirt",
        price: 68,
        category: "top",
        badge: "bestseller",
        img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=800&auto=format&fit=crop",
        desc: "Oversized cotton-poplin shirt in warm ochre. Dropped shoulders, single chest pocket, relaxed through the body."
    },
    {
        id: 2,
        name: "Sage Wrap Midi Dress",
        price: 94,
        category: "plus",
        badge: "bestseller",
        img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop",
        desc: "Flutter-sleeve wrap dress in sage crepe. Self-tie waist, side pockets, cut generously for a fluid drape."
    },
    {
        id: 3,
        name: "Noir Ribbed Tank Set",
        price: 58,
        category: "set",
        badge: "bestseller",
        img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=800&auto=format&fit=crop",
        desc: "Ribbed square-neck tank in soft-touch modal blend. Pairs with the matching high-rise short."
    },
    {
        id: 4,
        name: "Fringe Column Gown",
        price: 168,
        category: "new",
        badge: "new",
        img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
        desc: "Floor-length seersucker column dress with hand-knotted fringe hem. The statement piece of the season."
    },
    {
        id: 5,
        name: "Terracotta Slip Dress",
        price: 89,
        category: "dress",
        badge: "new",
        img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop",
        desc: "Bias-cut satin slip in terracotta. Adjustable straps, cowl neckline, falls just below the knee."
    },
    {
        id: 6,
        name: "Ivory Linen Co-ord",
        price: 112,
        category: "set",
        badge: "new",
        img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
        desc: "Wide-leg trouser and boxy vest in washed linen. Breathable, barely-there structure for warm days."
    },
    {
        id: 7,
        name: "Umber Knit Midi",
        price: 76,
        category: "plus",
        badge: "",
        img: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=800&auto=format&fit=crop",
        desc: "Fine-gauge rib knit midi dress in umber. Soft stretch, flattering through every size on our curve."
    },
    {
        id: 8,
        name: "Clay Square-Neck Top",
        price: 52,
        category: "top",
        badge: "",
        img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop",
        desc: "Structured square-neck top in brushed clay cotton. Cropped sleeve, invisible back zip."
    },
    {
        id: 9,
        name: "Moss Tiered Maxi",
        price: 104,
        category: "dress",
        badge: "",
        img: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=800&auto=format&fit=crop",
        desc: "Tiered cotton-voile maxi in moss green. Elasticated waist, fully lined, made for long golden-hour days."
    }
];

let nextId = products.length + 1;
let cart = []; // {id, name, price, img, size, qty}
let wishlist = new Set();
let currentFilter = "all";
let promoApplied = false;

const SIZES = ["XS", "S", "M", "L", "XL"];
const money = n => `$${n.toFixed(2)}`;

/* =========================================================
   DOM refs
   ========================================================= */
const grid = document.getElementById('productGrid');
const emptyState = document.getElementById('emptyState');
const gridTitle = document.getElementById('gridTitle');
const cartCountEl = document.getElementById('cartCount');
const wishCountEl = document.getElementById('wishCount');
const drawerCountEl = document.getElementById('drawerCount');
const cartItemsEl = document.getElementById('cartItems');
const cartEmptyMsg = document.getElementById('cartEmptyMsg');
const sumSubtotal = document.getElementById('sumSubtotal');
const sumTotal = document.getElementById('sumTotal');
const promoMsg = document.getElementById('promoMsg');
const toast = document.getElementById('toast');

/* =========================================================
   Render product grid
   ========================================================= */
function renderGrid() {
    const filtered = currentFilter === 'all' ?
        products :
        products.filter(p => p.category === currentFilter || p.badge === currentFilter);

    grid.innerHTML = '';
    emptyState.hidden = filtered.length > 0;

    filtered.forEach(p => {
                const card = document.createElement('div');
                card.className = 'flip-card';
                card.dataset.id = p.id;

                const isWished = wishlist.has(p.id);
                const badgeHtml = p.badge ?
                    `<span class="card-badge ${p.badge}">${p.badge === 'bestseller' ? 'Bestseller' : 'New'}</span>` :
                    '';

                card.innerHTML = `
      <div class="flip-inner">
        <div class="flip-front">
          ${badgeHtml}
          <button class="wish-btn ${isWished ? 'active' : ''}" data-action="wish" aria-label="Add to wishlist">
            <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10.2-9.2C.2 8.7 1.6 5 5.3 4.4 7.6 4 9.9 5.1 12 7.6c2.1-2.5 4.4-3.6 6.7-3.2 3.7.6 5.1 4.3 3.5 7.4C19.5 16.4 12 21 12 21z"/></svg>
          </button>
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <div class="flip-tag">
            <p class="fname">${p.name}</p>
            <p class="fprice">${money(p.price)}</p>
          </div>
        </div>
        <div class="flip-back">
          <p class="bcat">${p.category}</p>
          <p class="bname">${p.name}</p>
          <p class="bdesc">${p.desc}</p>
          <p class="bprice">${money(p.price)}</p>
          <div class="size-row" data-sizes>
            ${SIZES.map((s,i) => `<button class="size-chip ${i===1?'selected':''}" data-size="${s}">${s}</button>`).join('')}
          </div>
          <button class="add-btn" data-action="add">Add To Bag</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* =========================================================
   Grid interactions (event delegation)
   ========================================================= */
grid.addEventListener('click', (e) => {
  const card = e.target.closest('.flip-card');
  if (!card) return;
  const id = Number(card.dataset.id);
  const product = products.find(p => p.id === id);

  // size select
  const sizeBtn = e.target.closest('.size-chip');
  if (sizeBtn){
    card.querySelectorAll('.size-chip').forEach(s => s.classList.remove('selected'));
    sizeBtn.classList.add('selected');
    return;
  }

  // wishlist toggle
  if (e.target.closest('[data-action="wish"]')){
    toggleWishlist(id, e.target.closest('.wish-btn'));
    return;
  }

  // add to cart
  if (e.target.closest('[data-action="add"]')){
    const selectedSize = card.querySelector('.size-chip.selected')?.dataset.size || 'M';
    addToCart(product, selectedSize);
    const btn = e.target.closest('.add-btn');
    btn.textContent = 'Added ✓';
    btn.classList.add('added');
    setTimeout(() => { btn.textContent = 'Add To Bag'; btn.classList.remove('added'); }, 1400);
    return;
  }

  // tap-to-flip fallback (mobile / touch) — ignore taps on interactive children already handled above
  if (window.matchMedia('(hover: none)').matches){
    card.classList.toggle('flipped');
  }
});

function toggleWishlist(id, btn){
  if (wishlist.has(id)){
    wishlist.delete(id);
    btn.classList.remove('active');
  } else {
    wishlist.add(id);
    btn.classList.add('active');
    showToast('Added to wishlist ♥');
  }
  updateCounts();
}

/* =========================================================
   Cart engine
   ========================================================= */
function addToCart(product, size){
  const existing = cart.find(c => c.id === product.id && c.size === size);
  if (existing){
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, img: product.img, size, qty: 1 });
  }
  renderCart();
  showToast(`${product.name} added to bag`);
  openCart();
}

function changeQty(id, size, delta){
  const item = cart.find(c => c.id === id && c.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0){
    cart = cart.filter(c => !(c.id === id && c.size === size));
  }
  renderCart();
}

function removeFromCart(id, size){
  cart = cart.filter(c => !(c.id === id && c.size === size));
  renderCart();
}

function renderCart(){
  cartItemsEl.innerHTML = '';
  cartEmptyMsg.style.display = cart.length ? 'none' : 'block';

  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="ci-info">
        <p class="ci-name">${item.name}</p>
        <p class="ci-meta">Size ${item.size}</p>
        <div class="ci-bottom">
          <div class="qty-stepper">
            <button data-act="minus">−</button>
            <span>${item.qty}</span>
            <button data-act="plus">+</button>
          </div>
          <span class="ci-price">${money(item.price * item.qty)}</span>
        </div>
        <button class="ci-remove" data-act="remove">Remove</button>
      </div>
    `;
    row.querySelector('[data-act="minus"]').onclick = () => changeQty(item.id, item.size, -1);
    row.querySelector('[data-act="plus"]').onclick  = () => changeQty(item.id, item.size, 1);
    row.querySelector('[data-act="remove"]').onclick = () => removeFromCart(item.id, item.size);
    cartItemsEl.appendChild(row);
  });

  updateTotals();
  updateCounts();
}

function updateTotals(){
  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const discount = promoApplied ? subtotal * 0.10 : 0;
  const total = subtotal - discount;

  sumSubtotal.textContent = money(subtotal);
  sumTotal.textContent = money(total);
}

function updateCounts(){
  const cartQty = cart.reduce((n, c) => n + c.qty, 0);
  cartCountEl.textContent = cartQty;
  cartCountEl.classList.toggle('show', cartQty > 0);
  drawerCountEl.textContent = `(${cartQty})`;

  wishCountEl.textContent = wishlist.size;
  wishCountEl.classList.toggle('show', wishlist.size > 0);
}

/* =========================================================
   Promo code
   ========================================================= */
document.getElementById('promoBtn').addEventListener('click', () => {
  const val = document.getElementById('promoInput').value.trim().toUpperCase();
  if (!cart.length){
    promoMsg.textContent = 'Add something to your bag first.';
    return;
  }
  if (val === 'FASH10' && !promoApplied){
    promoApplied = true;
    promoMsg.textContent = '10% off applied ✓';
    updateTotals();
  } else if (promoApplied){
    promoMsg.textContent = 'Promo already applied.';
  } else {
    promoMsg.textContent = 'That code doesn\'t exist — try FASH10.';
  }
});

/* =========================================================
   Cart drawer open/close
   ========================================================= */
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');

function openCart(){
  cartDrawer.classList.add('open');
  overlay.classList.add('open');
}
function closeCart(){
  cartDrawer.classList.remove('open');
  overlay.classList.remove('open');
}
document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
overlay.addEventListener('click', () => {
  closeCart();
  closeAdmin();
  closeCheckout();
});

document.getElementById('wishToggle').addEventListener('click', () => {
  currentFilter = 'all';
  syncChips('all');
  gridTitle.textContent = 'Your Wishlist';
  const wishedProducts = products.filter(p => wishlist.has(p.id));
  grid.innerHTML = '';
  emptyState.hidden = wishedProducts.length > 0;
  if (!wishedProducts.length){
    emptyState.textContent = 'Your wishlist is empty — tap the heart on any piece to save it here.';
  }
  const original = currentFilter;
  renderCustomGrid(wishedProducts);
  document.getElementById('collection').scrollIntoView({behavior:'smooth'});
});

function renderCustomGrid(list){
  grid.innerHTML = '';
  list.forEach(p => grid.appendChild(buildCard(p)));
}
function buildCard(p){
  const tmp = document.createElement('div');
  tmp.innerHTML = grid.innerHTML;
  const wrapper = document.createElement('div');
  wrapper.className = 'flip-card';
  wrapper.dataset.id = p.id;
  const isWished = wishlist.has(p.id);
  const badgeHtml = p.badge ? `<span class="card-badge ${p.badge}">${p.badge === 'bestseller' ? 'Bestseller' : 'New'}</span>` : '';
  wrapper.innerHTML = `
    <div class="flip-inner">
      <div class="flip-front">
        ${badgeHtml}
        <button class="wish-btn ${isWished ? 'active' : ''}" data-action="wish" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10.2-9.2C.2 8.7 1.6 5 5.3 4.4 7.6 4 9.9 5.1 12 7.6c2.1-2.5 4.4-3.6 6.7-3.2 3.7.6 5.1 4.3 3.5 7.4C19.5 16.4 12 21 12 21z"/></svg>
        </button>
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <div class="flip-tag">
          <p class="fname">${p.name}</p>
          <p class="fprice">${money(p.price)}</p>
        </div>
      </div>
      <div class="flip-back">
        <p class="bcat">${p.category}</p>
        <p class="bname">${p.name}</p>
        <p class="bdesc">${p.desc}</p>
        <p class="bprice">${money(p.price)}</p>
        <div class="size-row" data-sizes>
          ${SIZES.map((s,i) => `<button class="size-chip ${i===1?'selected':''}" data-size="${s}">${s}</button>`).join('')}
        </div>
        <button class="add-btn" data-action="add">Add To Bag</button>
      </div>
    </div>
  `;
  return wrapper;
}

/* =========================================================
   Category filters
   ========================================================= */
function syncChips(filter){
  document.querySelectorAll('.cat-chip').forEach(c => {
    c.classList.toggle('active', c.dataset.filter === filter);
  });
}
document.querySelectorAll('.cat-chip, .nav-link[data-filter]').forEach(el => {
  el.addEventListener('click', (e) => {
    const f = el.dataset.filter;
    if (!f) return;
    e.preventDefault ? null : null;
    currentFilter = f;
    gridTitle.textContent = f === 'all' ? 'Best Sellers'
      : f === 'new' ? 'New In'
      : f === 'bestseller' ? 'Fashionweek Edit'
      : f === 'plus' ? 'Plus Size'
      : f.charAt(0).toUpperCase() + f.slice(1) + 's';
    syncChips(f);
    renderGrid();
    document.getElementById('collection').scrollIntoView({behavior:'smooth'});
  });
});
document.getElementById('viewAllBtn').addEventListener('click', (e) => {
  e.preventDefault();
  currentFilter = 'all';
  gridTitle.textContent = 'Full Collection';
  syncChips('all');
  renderGrid();
});

/* =========================================================
   Search
   ========================================================= */
const searchPanel = document.getElementById('searchPanel');
document.getElementById('searchToggle').addEventListener('click', () => {
  searchPanel.classList.toggle('open');
  if (searchPanel.classList.contains('open')) document.getElementById('searchInput').focus();
});
document.getElementById('searchClose').addEventListener('click', () => searchPanel.classList.remove('open'));
document.getElementById('searchInput').addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  const results = q ? products.filter(p => p.name.toLowerCase().includes(q) || p.category.includes(q)) : products;
  currentFilter = 'all';
  syncChips('all');
  gridTitle.textContent = q ? `Results for "${e.target.value}"` : 'Best Sellers';
  grid.innerHTML = '';
  emptyState.hidden = results.length > 0;
  renderCustomGrid(results);
});

/* =========================================================
   Admin — add product modal
   ========================================================= */
const adminOverlay = document.getElementById('adminOverlay');
function openAdmin(){ adminOverlay.classList.add('open'); overlay.classList.add('open'); }
function closeAdmin(){ adminOverlay.classList.remove('open'); overlay.classList.remove('open'); }
document.getElementById('adminToggle').addEventListener('click', openAdmin);
document.getElementById('adminClose').addEventListener('click', closeAdmin);

document.getElementById('addProductForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('pName').value.trim();
  const price = parseFloat(document.getElementById('pPrice').value);
  const category = document.getElementById('pCategory').value;
  const img = document.getElementById('pImage').value.trim();
  const desc = document.getElementById('pDesc').value.trim() || 'A new fashionista original — details coming soon.';

  if (!name || !price || !img) return;

  products.unshift({
    id: nextId++,
    name, price, category,
    badge: 'new',
    img, desc
  });

  currentFilter = 'all';
  syncChips('all');
  gridTitle.textContent = 'Best Sellers';
  renderGrid();
  e.target.reset();
  closeAdmin();
  showToast(`"${name}" added to the collection`);
  document.getElementById('collection').scrollIntoView({behavior:'smooth'});
});

/* =========================================================
   Checkout
   ========================================================= */
const checkoutOverlay = document.getElementById('checkoutOverlay');
const checkoutModal = document.getElementById('checkoutModal');

function closeCheckout(){ checkoutOverlay.classList.remove('open'); overlay.classList.remove('open'); }

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!cart.length){
    showToast('Your bag is empty');
    return;
  }
  const subtotal = cart.reduce((s,c) => s + c.price * c.qty, 0);
  const discount = promoApplied ? subtotal * 0.10 : 0;
  const total = subtotal - discount;
  const itemCount = cart.reduce((n,c) => n + c.qty, 0);
  const orderNo = 'FS-' + Math.floor(100000 + Math.random()*900000);

  checkoutModal.innerHTML = `
    <div class="check-icon"><svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg></div>
    <h3>Order Placed</h3>
    <p>Thank you — order <strong>${orderNo}</strong> with ${itemCount} item${itemCount>1?'s':''} is confirmed. A styled shipping note is on its way to your inbox.</p>
    <p class="order-total">${money(total)}</p>
    <button class="btn btn-dark btn-full" id="checkoutDone">Continue Shopping</button>
  `;
  checkoutOverlay.classList.add('open');
  overlay.classList.add('open');
  closeCart();

  document.getElementById('checkoutDone').addEventListener('click', () => {
    cart = [];
    promoApplied = false;
    renderCart();
    closeCheckout();
  });
});

/* =========================================================
   Newsletter
   ========================================================= */
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = document.getElementById('newsletterMsg');
  msg.hidden = false;
  msg.textContent = 'Welcome to the inner circle — check your inbox for your code.';
  e.target.reset();
});

/* =========================================================
   Mobile nav
   ========================================================= */
document.getElementById('mobileToggle').addEventListener('click', () => {
  const nav = document.getElementById('mainNav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.flexDirection = 'column';
  nav.style.position = 'absolute';
  nav.style.top = '100%';
  nav.style.left = '0';
  nav.style.right = '0';
  nav.style.background = '#fff';
  nav.style.padding = '20px 24px';
  nav.style.borderTop = '1px solid rgba(27,26,23,0.12)';
  nav.style.gap = '18px';
});

/* =========================================================
   Toast helper
   ========================================================= */
let toastTimer;
function showToast(text){
  clearTimeout(toastTimer);
  toast.textContent = text;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* =========================================================
   Init
   ========================================================= */
renderGrid();
renderCart();