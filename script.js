/* Shop settings and product data. */
/* ============================================================
   SHOP SETTINGS AND PRODUCTS: edit this file to make the site yours.
   Prices, ratings, descriptions and notes below are SAMPLE data.
   ============================================================ */
const CONFIG = {
  name: 'Unique Attar & Perfume Shop',
  tagline: 'Fragrance That Defines You...',
  logo: '',                 // put your logo at assets/logo.png and set 'assets/logo.png'
  currency: '৳',
  shipping: 120,            // shipping placeholder
  freeShippingOver: 0,      // 0 = no free shipping offer
  phone: '+880 1XXX-XXXXXX',
  email: 'hello@example.com',
  address: 'Your shop address, Bangladesh',
  hours: 'Your opening hours',
  social: { facebook: '#', instagram: '#', youtube: '#', whatsapp: '#' },
  announcements: [
    'Discover Your Signature Fragrance | Premium Quality at Best Prices',
    '100% Original Products | Trusted Shop'
  ]
};

/* price = 50ml price. old = price before discount (0 = none).
   image: '' draws a placeholder bottle. Set e.g. 'assets/sauvage.jpg' for a real photo.
   added: newer date shows first in New Arrivals. */
const PRODUCTS = [
  { id:'bleu-de-chanel', name:'Bleu de Chanel', brand:'Chanel', cats:['men','luxury','bestsellers'], price:13500, old:15000, rating:4.8, pop:96, added:'2026-09-10', image:'',
    look:{shape:'square', glass:'#10213f', liquid:'#1d3a6b'},
    desc:'A woody aromatic scent that opens fresh and settles into warm cedar and sandalwood.',
    notes:{top:['Lemon','Mint','Pink Pepper'], heart:['Ginger','Jasmine','Nutmeg'], base:['Cedar','Sandalwood','Incense']} },
  { id:'dior-sauvage', name:'Dior Sauvage', brand:'Dior', cats:['men','bestsellers'], price:12800, old:14200, rating:4.7, pop:99, added:'2026-10-02', image:'',
    look:{shape:'round', glass:'#141821', liquid:'#34425c'},
    desc:'Fresh and spicy, with bright bergamot over a long-lasting ambroxan base.',
    notes:{top:['Bergamot','Pepper'], heart:['Lavender','Geranium','Elemi'], base:['Ambroxan','Cedar','Labdanum']} },
  { id:'miss-dior', name:'Miss Dior', brand:'Dior', cats:['women','bestsellers'], price:12500, old:0, rating:4.7, pop:90, added:'2026-11-05', image:'',
    look:{shape:'curve', glass:'#d98c9c', liquid:'#f0b6bf'},
    desc:'A soft floral bouquet of rose and peony with a clean, powdery finish.',
    notes:{top:['Mandarin','Iris'], heart:['Rose','Peony','Lily of the Valley'], base:['White Musk','Vanilla']} },
  { id:'baccarat-rouge-540', name:'Baccarat Rouge 540', brand:'Maison Francis Kurkdjian', cats:['unisex','luxury','bestsellers'], price:32000, old:35000, rating:4.9, pop:94, added:'2026-11-22', image:'',
    look:{shape:'square', glass:'#8d1f22', liquid:'#c2452d'},
    desc:'Airy, sweet and ambery. Saffron and jasmine over mineral ambergris and fir resin.',
    notes:{top:['Saffron','Jasmine'], heart:['Amberwood','Ambergris'], base:['Fir Resin','Cedar']} },
  { id:'oud-wood', name:'Oud Wood', brand:'Tom Ford', cats:['unisex','luxury'], price:28500, old:0, rating:4.8, pop:82, added:'2026-08-18', image:'',
    look:{shape:'tall', glass:'#2b1c12', liquid:'#6b4423'},
    desc:'Smooth, smoky oud balanced with rosewood, cardamom and a touch of amber.',
    notes:{top:['Rosewood','Cardamom'], heart:['Oud','Sandalwood','Vetiver'], base:['Tonka Bean','Amber','Vanilla']} },
  { id:'premium-arabian-attar', name:'Premium Arabian Attar', brand:'Unique Attar', cats:['attar','bestsellers'], price:1800, old:2200, rating:4.9, pop:97, added:'2026-12-12', image:'',
    look:{shape:'attar', glass:'#7a4b0c', liquid:'#c98a1c'},
    desc:'A rich, alcohol-free oil blend of oud, rose and amber that stays close to the skin.',
    notes:{top:['Saffron','Bergamot'], heart:['Taif Rose','Oud'], base:['Amber','Musk']} },
  { id:'royal-oud-attar', name:'Royal Oud Attar', brand:'Unique Attar', cats:['attar','luxury'], price:3200, old:0, rating:4.6, pop:75, added:'2026-12-20', image:'',
    look:{shape:'attar', glass:'#3a2210', liquid:'#80501e'},
    desc:'Deep, resinous oud oil with leather and smoke. A little goes a long way.',
    notes:{top:['Saffron'], heart:['Oud','Leather'], base:['Patchouli','Amber']} },
  { id:'white-musk-attar', name:'White Musk Attar', brand:'Unique Attar', cats:['attar','unisex'], price:950, old:1200, rating:4.5, pop:85, added:'2026-12-24', image:'',
    look:{shape:'attar', glass:'#b9b2a3', liquid:'#ece6d6'},
    desc:'A clean, soft musk for everyday wear and prayer times.',
    notes:{top:['Aldehydes'], heart:['White Flowers'], base:['White Musk','Sandalwood']} },
  { id:'acqua-di-gio', name:'Acqua di Gio', brand:'Giorgio Armani', cats:['men'], price:10500, old:11800, rating:4.6, pop:88, added:'2026-07-04', image:'',
    look:{shape:'tall', glass:'#7fa8b5', liquid:'#b7d6da'},
    desc:'A light aquatic fragrance with citrus and sea notes, made for warm days.',
    notes:{top:['Bergamot','Neroli'], heart:['Marine Notes','Rosemary'], base:['Patchouli','White Musk']} },
  { id:'coco-mademoiselle', name:'Coco Mademoiselle', brand:'Chanel', cats:['women','luxury'], price:14500, old:0, rating:4.8, pop:89, added:'2026-12-01', image:'',
    look:{shape:'square', glass:'#d9a066', liquid:'#eec58d'},
    desc:'Sparkling orange over rose and jasmine, finished with patchouli.',
    notes:{top:['Orange','Bergamot'], heart:['Rose','Jasmine'], base:['Patchouli','Vetiver','Vanilla']} },
  { id:'black-opium', name:'Black Opium', brand:'Yves Saint Laurent', cats:['women'], price:11200, old:12500, rating:4.6, pop:86, added:'2026-10-28', image:'',
    look:{shape:'round', glass:'#1a1016', liquid:'#57203a'},
    desc:'A warm evening scent of coffee, vanilla and white flowers.',
    notes:{top:['Pear','Pink Pepper'], heart:['Coffee','Orange Blossom'], base:['Vanilla','Cedar']} },
  { id:'aventus', name:'Aventus', brand:'Creed', cats:['men','luxury'], price:34000, old:37000, rating:4.8, pop:80, added:'2026-06-15', image:'',
    look:{shape:'curve', glass:'#4a4f55', liquid:'#8b9299'},
    desc:'Fruity and smoky, with pineapple and birch over oakmoss.',
    notes:{top:['Pineapple','Blackcurrant','Apple'], heart:['Birch','Jasmine'], base:['Oakmoss','Musk']} }
];

const CATEGORIES = [
  { key:'men', title:"Men's Perfumes", art:'dior-sauvage' },
  { key:'women', title:"Women's Perfumes", art:'miss-dior' },
  { key:'unisex', title:'Unisex Fragrances', art:'oud-wood' },
  { key:'attar', title:'Premium Attar', art:'premium-arabian-attar' },
  { key:'luxury', title:'Luxury Collections', art:'baccarat-rouge-540' },
  { key:'bestsellers', title:'Best Sellers', art:'bleu-de-chanel' }
];

/* PLACEHOLDER reviews. Replace with real feedback from your customers before launch. */
const REVIEWS = [
  { name:'Customer One', rating:5, text:'Sample review text. Replace this with what a real customer said about their order.' },
  { name:'Customer Two', rating:5, text:'Sample review text. A short note about fragrance, longevity or packaging fits well here.' },
  { name:'Customer Three', rating:4, text:'Sample review text. Feedback about delivery or service can go in this card.' }
];


/* Placeholder bottle artwork. */
/* Draws original placeholder bottles as inline SVG, so no image can ever break.
   Real photos: set `image` on a product in data.js. */
const Art = (() => {
  const BODY = {
    square:'<rect x="112" y="170" width="176" height="236" rx="18"/>',
    round:'<path d="M200 160c62 0 98 36 98 128 0 80-28 118-98 118s-98-38-98-118c0-92 36-128 98-128z"/>',
    tall:'<rect x="135" y="150" width="130" height="256" rx="30"/>',
    curve:'<path d="M168 165h64c8 44 62 62 62 142 0 62-38 99-94 99s-94-37-94-99c0-80 54-98 62-142z"/>',
    attar:'<path d="M180 196h40v26c42 12 62 50 62 96 0 56-30 88-82 88s-82-32-82-88c0-46 20-84 62-96z"/>'
  };
  const CAP = {
    square:'<rect x="178" y="146" width="44" height="26" fill="url(#g)"/><rect x="156" y="82" width="88" height="66" rx="6" fill="url(#g)"/>',
    round:'<rect x="180" y="134" width="40" height="28" fill="url(#g)"/><rect x="166" y="80" width="68" height="56" rx="10" fill="url(#g)"/>',
    tall:'<rect x="182" y="124" width="36" height="28" fill="url(#g)"/><rect x="164" y="64" width="72" height="62" rx="5" fill="url(#g)"/>',
    curve:'<rect x="176" y="142" width="48" height="24" fill="url(#g)"/><circle cx="200" cy="114" r="34" fill="url(#g)"/>',
    attar:'<rect x="174" y="180" width="52" height="18" rx="4" fill="url(#g)"/><path d="M200 82c26 30 36 46 36 66a36 36 0 0 1-72 0c0-20 10-36 36-66z" fill="url(#g)"/>'
  };
  let n = 0;
  function bottle(look, view = 0) {
    const u = 'a' + (n++);
    const box = view === 1 ? `<rect x="215" y="120" width="130" height="290" rx="4" fill="#111" stroke="url(#g)" stroke-width="2"/><rect x="227" y="132" width="106" height="266" fill="none" stroke="url(#g)" opacity=".5"/>` : '';
    const shift = view === 1 ? 'translate(-55 0)' : '';
    const vb = view === 2 ? '80 130 240 300' : '0 0 400 500';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="400" height="500">
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1a14"/><stop offset=".55" stop-color="#2e2718"/><stop offset=".8" stop-color="#14120d"/><stop offset="1" stop-color="#080808"/></linearGradient>
<radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f3d98a" stop-opacity=".45"/><stop offset="1" stop-color="#f3d98a" stop-opacity="0"/></radialGradient>
<linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#7d5f14"/><stop offset=".35" stop-color="#f7e3a0"/><stop offset=".65" stop-color="#d4af37"/><stop offset="1" stop-color="#6e520f"/></linearGradient>
<linearGradient id="glass" x1="0" x2="1"><stop offset="0" stop-color="${look.glass}"/><stop offset=".4" stop-color="${look.liquid}"/><stop offset="1" stop-color="${look.glass}"/></linearGradient></defs>
<rect width="400" height="500" fill="url(#bg)"/><ellipse cx="200" cy="260" rx="200" ry="210" fill="url(#halo)"/>${box}
<g transform="${shift}"><ellipse cx="200" cy="412" rx="120" ry="14" fill="#000" opacity=".6"/>
<g fill="url(#glass)" stroke="#f7e3a0" stroke-opacity=".55" stroke-width="2">${BODY[look.shape]}</g>${CAP[look.shape]}
<rect x="138" y="${look.shape === 'attar' ? 250 : 215}" width="9" height="${look.shape === 'attar' ? 100 : 150}" rx="4" fill="#fff" opacity=".22"/>
<g transform="translate(200 ${look.shape === 'attar' ? 318 : 298})"><path d="M0-30L26 0 0 30-26 0z" fill="#0b0b0b" fill-opacity=".35" stroke="url(#g)" stroke-width="2"/><circle r="5" fill="url(#g)"/></g></g></svg>`;
    s = s.replace(/id="(bg|halo|g|glass)"/g, `id="$1${u}"`).replace(/url\(#(bg|halo|g|glass)\)/g, `url(#$1${u})`);
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  }
  const cache = {};
  const of = (p, view = 0) => (p.image && view === 0) ? p.image : (cache[p.id + view] ||= bottle(p.look, view));
  return { of };
})();


/* Cart and wishlist state. */
/* Cart and wishlist state, saved in localStorage. */
const SIZES = [30, 50, 100];
const SIZE_FACTOR = { 30: 0.7, 50: 1, 100: 1.6 };
const byId = id => PRODUCTS.find(p => p.id === id);
const priceFor = (amount, size) => Math.round(amount * SIZE_FACTOR[size] / 10) * 10;
const money = n => CONFIG.currency + n.toLocaleString('en-IN');

const Store = (() => {
  const read = k => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; } catch { return []; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode: keep in memory */ } };
  let cart = read('ua_cart').filter(i => i && byId(i.id) && SIZES.includes(i.size) && i.qty > 0);
  let wish = read('ua_wish').filter(byId);
  const listeners = [];
  const changed = () => { write('ua_cart', cart); write('ua_wish', wish); listeners.forEach(f => f()); };
  const find = (id, size) => cart.find(i => i.id === id && i.size === size);
  return {
    onChange: f => listeners.push(f),
    cart: () => cart,
    wishlist: () => wish,
    count: () => cart.reduce((n, i) => n + i.qty, 0),
    subtotal: () => cart.reduce((n, i) => n + priceFor(byId(i.id).price, i.size) * i.qty, 0),
    shipping() { const s = this.subtotal(); return !s || (CONFIG.freeShippingOver && s >= CONFIG.freeShippingOver) ? 0 : CONFIG.shipping; },
    add(id, size = 50, qty = 1) { const i = find(id, size); if (i) i.qty = Math.min(20, i.qty + qty); else cart.push({ id, size, qty }); changed(); },
    setQty(id, size, qty) { const i = find(id, size); if (i) { i.qty = Math.max(1, Math.min(20, qty)); changed(); } },
    remove(id, size) { cart = cart.filter(i => !(i.id === id && i.size === size)); changed(); },
    wished: id => wish.includes(id),
    toggleWish(id) { wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id]; changed(); return wish.includes(id); }
  };
})();


/* Reusable UI components. */
/* Reusable UI pieces. Icons follow the Lucide style, inlined so they work offline. */
const PATHS = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
  heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7z"/>',
  eye:'<path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>',
  star:'<path d="m12 2 3.100 6.300 6.900 1-5 4.900 1.200 6.800-6.200-3.200L5.800 21 7 14.200 2 9.300l6.900-1z"/>',
  shield:'<path d="M12 22s8-3.500 8-10V5l-8-3-8 3v7c0 6.500 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  gem:'<path d="M6 3h12l4 6-10 12L2 9zM2 9h20M11 3 8 9l4 12 4-12-3-6"/>',
  tag:'<path d="M12.600 2.600A2 2 0 0 0 11.200 2H4a2 2 0 0 0-2 2v7.200a2 2 0 0 0 .6 1.400l8.700 8.700a2.400 2.400 0 0 0 3.400 0l6.600-6.600a2.400 2.400 0 0 0 0-3.400z"/><circle cx="7.500" cy="7.500" r="1"/>',
  hand:'<path d="m11 17 2 2a1 1 0 0 0 3-3M14 14l2.500 2.500a1 1 0 0 0 3-3l-3.900-3.900a3 3 0 0 0-4.200 0l-.9.9a1 1 0 0 1-3-3l2.800-2.800a5.800 5.800 0 0 1 7-.9l.5.3a2 2 0 0 0 1.400.2L21 4v11h-2M3 4v11l6.500 6.500a1 1 0 0 0 3-3M3 4h8"/>',
  facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500h.01"/>',
  youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  whatsapp:'<path d="M7.900 20A9 9 0 1 0 4 16.100L2 22z"/>'
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const stars = r => `<span class="stars" role="img" aria-label="${r} out of 5 stars"><span style="width:${r * 20}%">★★★★★</span>★★★★★</span>`;
const discount = p => p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0;
const priceHTML = (p, size = 50) => `<span class="price">${money(priceFor(p.price, size))}</span>${p.old ? ` <s>${money(priceFor(p.old, size))}</s>` : ''}`;
const wishBtn = (p, cls = 'wish') => `<button class="${cls} ${Store.wished(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-pressed="${Store.wished(p.id)}" aria-label="Wishlist ${esc(p.name)}">${icon('heart')}</button>`;

const card = p => `<article class="card">
  <div class="card-media">
    <a href="#/product/${p.id}"><img src="${Art.of(p)}" alt="${esc(p.name)} bottle" loading="lazy"></a>
    ${discount(p) ? `<span class="badge">-${discount(p)}%</span>` : ''}
    ${wishBtn(p)}
    <button class="quick" data-quick="${p.id}">${icon('eye')} Quick View</button>
  </div>
  <div class="card-body">
    <p class="brand">${esc(p.brand)}</p>
    <h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3>
    <div>${stars(p.rating)} <small>${p.rating}</small></div>
    <p>${priceHTML(p)} <small>/ 50ml</small></p>
    <button class="btn btn-dark" data-add="${p.id}">Add to Cart</button>
  </div>
</article>`;
const grid = list => `<div class="grid">${list.map(card).join('')}</div>`;
const heading = (eyebrow, title) => `<header class="head"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></header>`;
const banner = (title, sub = '') => `<section class="page-banner"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</section>`;
const socials = () => `<div class="socials">${Object.entries(CONFIG.social).map(([k, u]) => `<a href="${esc(u)}" aria-label="${k}">${icon(k)}</a>`).join('')}</div>`;
const contactInfo = () => `<ul class="plain"><li>Phone: ${CONFIG.phone}</li><li>Email: ${CONFIG.email}</li><li>${CONFIG.address}</li><li>${CONFIG.hours}</li></ul>`;
const newsletterForm = id => `<form class="news" data-form="news" novalidate>
  <label class="sr" for="${id}">Email address</label>
  <input id="${id}" name="email" type="email" placeholder="Your email address" autocomplete="email">
  <button class="btn btn-gold">Subscribe</button><p class="msg" aria-live="polite"></p></form>`;
const logo = () => CONFIG.logo
  ? `<img src="${CONFIG.logo}" alt="${esc(CONFIG.name)}" class="logo-img">`
  : `<span class="logo-mark">◆</span><span><b>UNIQUE</b><small>Attar &amp; Perfume Shop</small></span>`;

const NAV = [['#/', 'Home'], ['#/shop', 'Shop'], ['#/shop?cat=men', "Men's Collection"], ['#/shop?cat=women', "Women's Collection"], ['#/shop?cat=attar', 'Attar Collection'], ['#/about', 'About Us'], ['#/contact', 'Contact']];

const headerHTML = () => `<div class="announce"><p id="announce">${CONFIG.announcements[0]}</p></div>
<nav class="nav" aria-label="Main">
  <button class="icon-btn menu-btn" data-open="menu" aria-label="Open menu">${icon('menu')}</button>
  <a class="logo" href="#/" aria-label="Home">${logo()}</a>
  <ul class="links">${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
  <div class="actions">
    <button class="icon-btn" data-open="search" aria-label="Search">${icon('search')}</button>
    <a class="icon-btn hide-sm" href="#/account" aria-label="Account">${icon('user')}</a>
    <a class="icon-btn hide-sm" href="#/wishlist" aria-label="Wishlist">${icon('heart')}<span class="count" id="wish-count"></span></a>
    <a class="icon-btn" href="#/cart" aria-label="Shopping cart">${icon('bag')}<span class="count" id="cart-count"></span></a>
  </div>
</nav>`;

const footerHTML = () => `<div class="foot-grid">
  <div><a class="logo" href="#/">${logo()}</a><p>${CONFIG.tagline}<br>Premium perfumes and attars, chosen with care.</p>${socials()}</div>
  <div><h4>Quick Links</h4><ul class="plain">${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
  <div><h4>Customer Support</h4><ul class="plain"><li><a href="#/help/shipping">Shipping</a></li><li><a href="#/help/returns">Returns</a></li><li><a href="#/help/privacy">Privacy Policy</a></li><li><a href="#/help/terms">Terms</a></li><li><a href="#/wishlist">Wishlist</a></li><li><a href="#/account">My Account</a></li></ul></div>
  <div><h4>Contact</h4>${contactInfo()}<h4>Newsletter</h4>${newsletterForm('foot-email')}</div>
</div>
<p class="copy">© ${new Date().getFullYear()} ${esc(CONFIG.name)}. All rights reserved. Product names and brands belong to their owners.</p>
<p class="copy">Developer By -- Md Arafat Hossain</p>`;


/* Page templates. */
/* One function per page. Each returns HTML for <main>. */
const Pages = {
  home() {
    const best = PRODUCTS.filter(p => p.cats.includes('bestsellers')).sort((a, b) => b.pop - a.pop).slice(0, 6);
    const fresh = [...PRODUCTS].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 4);
    const why = [['shield','100% Original Products','Every bottle is genuine and sourced with care.'], ['gem','Premium Quality','Fine fragrances and rich attar oils.'], ['tag','Best Prices','Fair pricing on the scents you love.'], ['hand','Trusted Shopping Experience','Honest advice and friendly service.']];
    return `
<section class="hero">
  <div class="hero-text">
    <p class="eyebrow">${CONFIG.tagline}</p>
    <h1>Discover the Art of <em>Luxury Fragrance</em></h1>
    <p>Explore an exclusive collection of premium perfumes and attars that define your personality.</p>
    <div class="cta"><a class="btn btn-gold" href="#/shop">Shop Now</a><a class="btn btn-line" href="#/shop?cat=luxury">Explore Collection</a></div>
  </div>
  <div class="hero-art" aria-hidden="true">
    <img class="b2" src="${Art.of(byId('premium-arabian-attar'))}" alt="">
    <img class="b1" src="${Art.of(byId('baccarat-rouge-540'))}" alt="">
  </div>
</section>
<section class="wrap">${heading('Collections', 'Shop by Category')}
  <div class="cats">${CATEGORIES.map(c => `<a class="cat" href="#/shop?cat=${c.key}"><img src="${Art.of(byId(c.art))}" alt="" loading="lazy"><span><b>${c.title}</b><i>Shop Now →</i></span></a>`).join('')}</div>
</section>
<section class="wrap tint">${heading('Customer Favourites', 'Best Selling Products')}${grid(best)}</section>
<section class="promo"><h2>Your Signature Scent Awaits</h2><p>Experience luxury fragrances at exceptional prices.</p><a class="btn btn-gold" href="#/shop">Explore All Products</a></section>
<section class="wrap">${heading('The Unique Promise', 'Why Choose Us?')}
  <div class="why">${why.map(([i, t, d]) => `<div>${icon(i)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
<section class="wrap tint">${heading('Just In', 'New Arrivals')}${grid(fresh)}</section>
<section class="wrap">${heading('Testimonials', 'Customer Reviews')}
  <p class="note">Sample reviews shown for layout. Replace with real customer feedback.</p>
  <div class="reviews">${REVIEWS.map(r => `<figure>${stars(r.rating)}<blockquote>${r.text}</blockquote><figcaption><span class="avatar">${r.name.split(' ').pop()[0]}</span>${r.name}</figcaption></figure>`).join('')}</div></section>
<section class="subscribe"><h2>Stay Updated with the World of Fragrance</h2><p>Subscribe to receive exclusive offers, new arrivals, and fragrance updates.</p>${newsletterForm('home-email')}</section>`;
  },

  shop(q) {
    const max = Math.max(...PRODUCTS.map(p => p.price));
    const brands = [...new Set(PRODUCTS.map(p => p.brand))].sort();
    const cat = CATEGORIES.find(c => c.key === q.get('cat'));
    const check = (name, value, label, on) => `<label><input type="checkbox" name="${name}" value="${esc(value)}" ${on ? 'checked' : ''}> ${esc(label)}</label>`;
    return `${banner(cat ? cat.title : 'Shop All Fragrances', 'Find the scent that defines you')}
<section class="wrap shop">
  <form id="filters" class="filters" aria-label="Filters">
    <div class="filters-head"><h2>Filters</h2><button type="button" class="icon-btn" data-filters aria-label="Close filters">${icon('x')}</button></div>
    <label class="block">Search<input type="search" name="q" value="${esc(q.get('q') || '')}" placeholder="Name, brand or note"></label>
    <fieldset><legend>Category</legend>${CATEGORIES.map(c => check('cat', c.key, c.title, q.get('cat') === c.key)).join('')}</fieldset>
    <fieldset><legend>Brand</legend>${brands.map(b => check('brand', b, b, false)).join('')}</fieldset>
    <fieldset><legend>Max price (50ml): <output id="max-out">${money(max)}</output></legend>
      <input type="range" name="max" min="500" max="${max}" step="500" value="${max}" aria-label="Maximum price"></fieldset>
    <button type="button" class="btn btn-line dark" data-clear>Clear filters</button>
  </form>
  <div>
    <div class="toolbar">
      <button class="btn btn-line dark filter-btn" data-filters>Filters</button>
      <span id="result-count" aria-live="polite"></span>
      <label>Sort by <select id="sort"><option value="pop">Popularity</option><option value="new">Newest</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select></label>
    </div>
    <div id="results"></div>
  </div>
</section>`;
  },

  product(q, id) {
    const p = byId(id);
    if (!p) return Pages.notFound();
    const related = PRODUCTS.filter(x => x.id !== p.id).map(x => [x, x.cats.filter(c => c !== 'bestsellers' && p.cats.includes(c)).length]).sort((a, b) => b[1] - a[1] || b[0].pop - a[0].pop).slice(0, 4).map(x => x[0]);
    const views = [0, 1, 2].map(v => Art.of(p, v));
    return `<section class="wrap detail" data-product="${p.id}">
  <div class="gallery">
    <img id="main-img" src="${views[0]}" alt="${esc(p.name)} bottle">
    <div class="thumbs">${views.map((v, i) => `<button class="${i ? '' : 'on'}" data-thumb aria-label="View image ${i + 1}"><img src="${v}" alt=""></button>`).join('')}</div>
  </div>
  <div>
    <p class="crumbs"><a href="#/">Home</a> / <a href="#/shop">Shop</a> / ${esc(p.name)}</p>
    <p class="brand">${esc(p.brand)}</p><h1>${esc(p.name)}</h1>
    <p>${stars(p.rating)} <small>${p.rating} / 5</small></p>
    <p class="big" id="d-price">${priceHTML(p)}</p>${discount(p) ? `<span class="badge static">Save ${discount(p)}%</span>` : ''}
    <p>${p.desc}</p>
    <h3>Fragrance Notes</h3>
    <dl class="notes">${[['Top', p.notes.top], ['Heart', p.notes.heart], ['Base', p.notes.base]].map(([k, v]) => `<div><dt>${k} Notes</dt><dd>${v.join(', ')}</dd></div>`).join('')}</dl>
    <h3>Size</h3>
    <div class="sizes">${SIZES.map(s => `<button class="${s === 50 ? 'on' : ''}" data-size="${s}" aria-pressed="${s === 50}">${s}ml</button>`).join('')}</div>
    <div class="buy">
      <div class="qty"><button data-step="-1" aria-label="Decrease quantity">−</button><output id="d-qty">1</output><button data-step="1" aria-label="Increase quantity">+</button></div>
      <button class="btn btn-dark" data-detail-add>Add to Cart</button>
      <button class="btn btn-gold" data-detail-buy>Buy Now</button>
      ${wishBtn(p, 'icon-btn boxed')}
    </div>
  </div>
</section>
<section class="wrap tint">${heading('You may also like', 'Related Products')}${grid(related)}</section>`;
  },

  cart() {
    const items = Store.cart();
    if (!items.length) return `${banner('Your Cart')}<section class="wrap empty"><p>Your cart is empty.</p><a class="btn btn-dark" href="#/shop">Start Shopping</a></section>`;
    return `${banner('Your Cart')}<section class="wrap cart">
  <ul class="lines">${items.map(i => { const p = byId(i.id), k = `data-id="${i.id}" data-s="${i.size}"`; return `<li>
    <a href="#/product/${p.id}"><img src="${Art.of(p)}" alt="${esc(p.name)}"></a>
    <div><h3>${esc(p.name)}</h3><p>${i.size}ml · ${money(priceFor(p.price, i.size))}</p><button class="link" ${k} data-remove>Remove</button></div>
    <div class="qty"><button ${k} data-qty="-1" aria-label="Decrease quantity">−</button><output>${i.qty}</output><button ${k} data-qty="1" aria-label="Increase quantity">+</button></div>
    <b>${money(priceFor(p.price, i.size) * i.qty)}</b></li>`; }).join('')}</ul>
  ${summary('<a class="btn btn-gold" href="#/checkout">Proceed to Checkout</a>')}
</section>`;
  },

  checkout() {
    if (!Store.count()) return Pages.cart();
    return `${banner('Checkout')}<section class="wrap cart">
  <form class="form" data-form="checkout" novalidate>
    <p class="note">Demo checkout: no order is placed and no payment is taken.</p>
    <label>Full name<input name="name" required autocomplete="name"></label>
    <label>Phone<input name="phone" type="tel" required autocomplete="tel"></label>
    <label>Delivery address<textarea name="address" rows="3" required></textarea></label>
    <button class="btn btn-dark">Review Order</button><p class="msg" aria-live="polite"></p>
  </form>${summary('<a class="btn btn-line dark" href="#/cart">Edit Cart</a>')}
</section>`;
  },

  wishlist() {
    const list = Store.wishlist().map(byId);
    return `${banner('Your Wishlist')}<section class="wrap">${list.length ? grid(list) : `<div class="empty"><p>No saved fragrances yet.</p><a class="btn btn-dark" href="#/shop">Browse the Shop</a></div>`}</section>`;
  },

  about() {
    return `${banner('Our Story', CONFIG.tagline)}<section class="wrap story">
  <img src="${Art.of(byId('premium-arabian-attar'), 1)}" alt="Attar bottle beside its box">
  <div><h2>A passion for fine fragrance</h2>
  <p>${esc(CONFIG.name)} began with a simple belief: a good scent is part of who you are. It greets people before you speak and stays in their memory after you leave.</p>
  <p>We bring together international perfumes and traditional attar oils, so you can find something for daily wear, special occasions and gifts in one place.</p>
  <p>Quality and honesty guide what we stock. We want every customer to know what they are buying and to be happy they chose us.</p>
  <a class="btn btn-dark" href="#/shop">Explore the Collection</a></div></section>`;
  },

  contact() {
    return `${banner('Contact Us', 'We are happy to help you choose')}<section class="wrap split">
  <form class="form" data-form="contact" novalidate>
    <label>Name<input name="name" required autocomplete="name"></label>
    <label>Email<input name="email" type="email" required autocomplete="email"></label>
    <label>Subject<input name="subject" required></label>
    <label>Message<textarea name="message" rows="5" required></textarea></label>
    <button class="btn btn-dark">Send Message</button><p class="msg" aria-live="polite"></p>
  </form>
  <aside><h2>Visit or message us</h2>${contactInfo()}${socials()}</aside></section>`;
  },

  account() {
    return `${banner('My Account')}<section class="wrap narrow">
  <form class="form" data-form="login" novalidate>
    <label>Email<input name="email" type="email" required autocomplete="email"></label>
    <label>Password<input name="password" type="password" required autocomplete="current-password"></label>
    <button class="btn btn-dark">Sign In</button><p class="msg" aria-live="polite"></p>
  </form></section>`;
  },

  help(q, topic) {
    const t = { shipping:'Shipping', returns:'Returns', privacy:'Privacy Policy', terms:'Terms' }[topic];
    return t ? `${banner(t)}<section class="wrap narrow"><p>Add your shop's ${t.toLowerCase()} details here before launch.</p><p><a class="btn btn-dark" href="#/contact">Contact Us</a></p></section>` : Pages.notFound();
  },

  notFound() { return `${banner('Page Not Found')}<section class="wrap empty"><a class="btn btn-dark" href="#/">Back to Home</a></section>`; }
};

function summary(action) {
  const sub = Store.subtotal(), ship = Store.shipping();
  return `<aside class="summary"><h2>Order Summary</h2>
  <p><span>Subtotal</span><b>${money(sub)}</b></p>
  <p><span>Shipping (estimate)</span><b>${ship ? money(ship) : 'Free'}</b></p>
  <p class="total"><span>Total</span><b>${money(sub + ship)}</b></p>${action}</aside>`;
}


/* Routing, events, and overlays. */
/* Router, events and overlays. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const app = $('#app'), overlay = $('#overlay-root');
  let lastFocus = null, toastTimer, route = { name:'home', q:new URLSearchParams() };

  $('#header').innerHTML = headerHTML();
  $('#footer').innerHTML = footerHTML();

  function parse() {
    const [path, query = ''] = location.hash.replace(/^#\/?/, '').split('?');
    const [name = '', arg] = path.split('/');
    return { name: name || 'home', arg, q: new URLSearchParams(query) };
  }

  function render(scroll = true) {
    route = parse();
    const page = Object.hasOwn(Pages, route.name) ? Pages[route.name] : Pages.notFound;
    app.innerHTML = page(route.q, route.arg);
    closeOverlay();
    if (route.name === 'shop') applyFilters();
    const h1 = $('h1', app);
    document.title = (route.name === 'home' || !h1 ? '' : h1.textContent + ' | ') + CONFIG.name;
    const current = location.hash || '#/';
    $$('.nav .links a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === current));
    if (scroll) window.scrollTo({ top: 0, behavior: 'instant' });
    reveal();
  }

  function reveal() {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px' });
    $$('.head', app).forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  function badges() {
    const set = (id, n) => { const el = $(id); el.textContent = n || ''; el.hidden = !n; };
    set('#cart-count', Store.count());
    set('#wish-count', Store.wishlist().length);
    $$('[data-wish]').forEach(b => { const on = Store.wished(b.dataset.wish); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  }

  function toast(text) {
    const t = $('#toast'); t.textContent = text; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  /* ---------- shop filtering ---------- */
  function applyFilters() {
    const form = $('#filters'); if (!form) return;
    const f = new FormData(form), term = (f.get('q') || '').trim().toLowerCase();
    const cats = f.getAll('cat'), brands = f.getAll('brand'), max = +f.get('max');
    const sort = $('#sort').value;
    const sorters = { pop:(a,b) => b.pop - a.pop, new:(a,b) => b.added.localeCompare(a.added), low:(a,b) => a.price - b.price, high:(a,b) => b.price - a.price };
    const list = PRODUCTS.filter(p =>
      (!term || [p.name, p.brand, ...p.notes.top, ...p.notes.heart, ...p.notes.base].join(' ').toLowerCase().includes(term)) &&
      (!cats.length || cats.some(c => p.cats.includes(c))) &&
      (!brands.length || brands.includes(p.brand)) && p.price <= max).sort(sorters[sort]);
    $('#max-out').textContent = money(max);
    $('#result-count').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
    $('#results').innerHTML = list.length ? grid(list) : '<div class="empty"><p>No fragrances match these filters.</p></div>';
  }

  /* ---------- overlays: menu, search, quick view ---------- */
  function openOverlay(html, cls, label) {
    lastFocus = document.activeElement;
    overlay.innerHTML = `<div class="backdrop" data-close></div><div class="${cls}" role="dialog" aria-modal="true" aria-label="${esc(label)}"><button class="icon-btn close" data-close aria-label="Close">${icon('x')}</button>${html}</div>`;
    document.body.classList.add('lock');
    $('[role=dialog] input, [role=dialog] .close', overlay).focus();
  }
  function closeOverlay() {
    document.body.classList.remove('lock');
    $('#filters')?.classList.remove('open');
    if (!overlay.innerHTML) return;
    overlay.innerHTML = '';
    if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
  }
  const openers = {
    menu: () => openOverlay(`<ul class="plain">${[...NAV, ['#/wishlist', 'Wishlist'], ['#/account', 'My Account']].map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>`, 'drawer', 'Menu'),
    search: () => openOverlay('<form data-form="search"><label for="site-q">Search fragrances</label><input id="site-q" name="q" type="search" placeholder="Try Oud, Dior or Rose"><button class="btn btn-gold">Search</button></form>', 'searchbox', 'Search')
  };
  function quickView(p) {
    openOverlay(`<img src="${Art.of(p)}" alt="${esc(p.name)} bottle"><div><p class="brand">${esc(p.brand)}</p><h2>${esc(p.name)}</h2>${stars(p.rating)}<p>${priceHTML(p)} <small>/ 50ml</small></p><p>${p.desc}</p>
      <button class="btn btn-dark" data-add="${p.id}">Add to Cart</button> <a class="btn btn-line dark" href="#/product/${p.id}">Full Details</a></div>`, 'modal', p.name);
  }

  /* ---------- clicks ---------- */
  const detail = () => ({ id: $('[data-product]').dataset.product, size: +$('.sizes .on').dataset.size, qty: +$('#d-qty').textContent });

  document.addEventListener('click', e => {
    if (e.target.closest('.skip')) { e.preventDefault(); app.focus(); return; }
    const t = e.target.closest('button, a, [data-close]'); if (!t) return;
    const d = t.dataset;
    if (d.add) { Store.add(d.add); toast(`${byId(d.add).name} (50ml) added to cart`); }
    else if (d.wish) { const on = Store.toggleWish(d.wish); toast(on ? 'Saved to wishlist' : 'Removed from wishlist'); if (route.name === 'wishlist') render(false); }
    else if (d.quick) quickView(byId(d.quick));
    else if (d.open) openers[d.open]();
    else if ('close' in d) closeOverlay();
    else if ('filters' in d) document.body.classList.toggle('lock', $('#filters').classList.toggle('open'));
    else if ('clear' in d) { if (route.q.toString()) location.hash = '#/shop'; else render(false); }
    else if ('thumb' in d) { $('#main-img').src = $('img', t).src; $$('[data-thumb]').forEach(b => b.classList.toggle('on', b === t)); }
    else if (d.size) {
      $$('[data-size]').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-pressed', b === t); });
      $('#d-price').innerHTML = priceHTML(byId(detail().id), +d.size);
    }
    else if (d.step) $('#d-qty').textContent = Math.max(1, Math.min(20, detail().qty + +d.step));
    else if ('detailAdd' in d || 'detailBuy' in d) {
      const { id, size, qty } = detail(); Store.add(id, size, qty);
      if ('detailBuy' in d) location.hash = '#/checkout'; else toast(`${qty} × ${byId(id).name} (${size}ml) added`);
    }
    else if (d.qty || 'remove' in d) {
      const size = +d.s, item = Store.cart().find(i => i.id === d.id && i.size === size);
      if (d.qty) Store.setQty(d.id, size, item.qty + +d.qty); else Store.remove(d.id, size);
      render(false);
      $(`[data-id="${d.id}"][data-s="${size}"]${d.qty ? `[data-qty="${d.qty}"]` : ''}`)?.focus();
    }
    else if (t.tagName === 'A' && t.getAttribute('href') === location.hash) { closeOverlay(); window.scrollTo(0, 0); }
  });

  document.addEventListener('input', e => { if (e.target.closest('#filters, #sort')) applyFilters(); });

  /* ---------- forms ---------- */
  document.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target, kind = form.dataset.form;
    if (kind === 'search') { closeOverlay(); location.hash = '#/shop?q=' + encodeURIComponent(form.q.value.trim()); return; }
    if (!kind) return;
    const msg = $('.msg', form);
    const fields = $$('input, textarea', form);
    const bad = fields.filter(f => !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.value.trim())));
    fields.forEach(f => f.setAttribute('aria-invalid', bad.includes(f)));
    msg.classList.toggle('error', bad.length > 0);
    if (bad.length) { msg.textContent = bad[0].type === 'email' ? 'Please enter a valid email address.' : 'Please fill in all fields.'; bad[0].focus(); return; }
    /* TODO (BACKEND): send the form data to your server here (news, contact, checkout, login).
       Until then, the messages below tell visitors that nothing was sent. */
    msg.textContent = {
      news: 'Email looks good. Demo only: the subscription is not saved yet.',
      contact: 'Form is valid. Demo only: your message has not been sent. Please call or email us.',
      checkout: 'Details look complete. Demo only: no order has been placed.',
      login: 'Demo only: sign-in is not connected yet.'
    }[kind];
    form.reset();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeOverlay(); return; }
    const dlg = $('[role=dialog]', overlay);
    if (e.key === 'Tab' && dlg) {
      const f = $$('a, button, input', dlg), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  let a = 0;
  setInterval(() => { a = (a + 1) % CONFIG.announcements.length; $('#announce').textContent = CONFIG.announcements[a]; }, 5000);

  Store.onChange(badges);
  window.addEventListener('hashchange', () => { if (location.hash.startsWith('#/') || !location.hash) { render(); badges(); } });
  render(); badges();
})();
