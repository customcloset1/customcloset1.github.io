// ============================================
// CUSTOM CLOSET — Main JavaScript
// ============================================

const CL = 'https://res.cloudinary.com/bsgynj2j/image/upload/f_auto,q_auto';

const SIZE_CHARTS = {
  oversize:{ cols:['Size','Chest (in)','Length (in)'], rows:[['S','40–42','24'],['M','42–44','25'],['L','44–46','26'],['XL','46–48','27'],['XXL','48–50','28']] },
  hoodie:  { cols:['Size','Chest (in)','Length (in)'], rows:[['S','38','25'],['M','40','26'],['L','42','27'],['XL','44','28'],['XXL','46','29']] },
  polo:    { cols:['Size','Chest (in)','Length (in)'], rows:[['S','36','25'],['M','38','26'],['L','40','27'],['XL','42','28'],['XXL','44','29']] },
  tshirt:  { cols:['Size','Chest (in)','Length (in)'], rows:[['S','38','25'],['M','40','26'],['L','42','27'],['XL','44','28'],['XXL','46','29']] }
};

const TRENDING_PRODUCTS = [
  // 1 — MAX: A LEGACY IN MOTION
  {
    id:27, category:'oversize', name:'MAX: A LEGACY IN MOTION',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:999, original:1499, badge:'Trending', colors:['#ffffff'],
    images:{
      front:`${CL}/max1.png`,
      back:`${CL}/max2.png`,
      both:`${CL}/max3.png`
    }
  },
  // 2 — MORTAL SERPENT
  {
    id:26, category:'oversize', name:'MORTAL SERPENT',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:599, original:899, badge:'New', colors:['#ffffff'],
    images:{
      front:`${CL}/new1.png`,
      back:`${CL}/new2.png`,
      both:`${CL}/new3.png`
    }
  },
  // 2 — Pune Souls
  {
    id:24, category:'oversize', name:'Pune Souls',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:599, original:1199, badge:'Trending', colors:['#1a1a1a'],
    images:{
      front:`${CL}/P1.png`,
      back:`${CL}/P2.png`,
      both:`${CL}/P3.png`
    }
  },
  // 2 — DUNE DRIFTERS
  {
    id:23, category:'tshirt', name:'DUNE DRIFTERS',
    desc:'240 GSM, Acid Wash T-Shirt',
    price:699, original:1399, badge:'New', colors:['#9e9e9e','#8B6914'],
    images:{
      front:`${CL}/S1grey.png`,
      back:`${CL}/S2grey.png`,
      both:`${CL}/S3grey.png`
    }
  },
  // 3 — Spirit of Flame
  {
    id:25, category:'hoodie', name:'Spirit of Flame',
    desc:'430 GSM, 100% Premium Cotton Hoodie',
    price:1099, original:2198, badge:'', colors:['#1a1a1a'],
    images:{
      front:`${CL}/h1.png`,
      back:`${CL}/h2.png`,
      both:`${CL}/h3.png`
    }
  },
  // 4 — R7 Unleashed
  {
    id:19, category:'tshirt', name:'R7 Unleashed',
    desc:'240 GSM, Acid Wash T-Shirt',
    price:899, original:1599, badge:'Trending', colors:['#1a1a1a'],
    images:{
      front:`${CL}/ronaldo1.png`,
      back:`${CL}/ronaldo2.png`,
      both:`${CL}/ronaldo3.png`
    }
  },
  // 2 — Midnight Bloom
  {
    id:18, category:'oversize', name:'Midnight Bloom',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:599, original:1199, badge:'New', colors:['#1a1a1a'],
    images:{
      front:`${CL}/cfirst.png`,
      back:`${CL}/csecond.png`,
      both:`${CL}/cthird.png`
    }
  },
  // 3 — Inner Rebel
  {
    id:14, category:'hoodie', name:'Inner Rebel',
    desc:'430 GSM, 100% Premium Cotton Hoodie',
    price:999, original:1999, badge:'Trending', colors:['#1a1a1a'],
    images:{
      front:`${CL}/hoodie1.png`,
      back:`${CL}/hoodie2.png`,
      both:`${CL}/hoodie3.png`
    }
  },
  // 4 — GT3 RS Apex
  {
    id:12, category:'oversize', name:'GT3 RS Apex',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:699, original:1399, badge:'New', colors:['#1a1a1a','#c0392b'],
    images:{
      front:`${CL}/porche1.png`,
      back:`${CL}/porche2.png`,
      both:`${CL}/porche3.png`
    }
  },
  // 5 — MAUT MODE
  {
    id:13, category:'oversize', name:'MAUT MODE',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:599, original:1199, badge:'New', colors:['#ffffff'],
    images:{
      front:`${CL}/maut1.png`,
      back:`${CL}/maut2.png`,
      both:`${CL}/maut3.png`
    }
  },
  // 6 — The King of Hell
  {
    id:10, category:'oversize', name:'The King of Hell',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:599, original:1199, badge:'New', colors:['#1a1a1a'],
    images:{
      front:`${CL}/zoro-first.png`,
      back:`${CL}/zoro-second.png`,
      both:`${CL}/zoro-third.png`
    }
  },
  // 7 — Grand Line Legacy
  {
    id:9, category:'oversize', name:'Grand Line Legacy',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:599, original:1199, badge:'New', colors:['#ffffff'],
    images:{
      front:`${CL}/onepiece-first.png`,
      back:`${CL}/onepiece-second.png`,
      both:`${CL}/onepiece-third.png`
    }
  },
  // 8 — The 1975 Original
  {
    id:8, category:'oversize', name:'The 1975 Original',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:499, original:999, badge:'New', colors:['#1e2a4a'],
    images:{
      front:`${CL}/new-first.png`,
      back:`${CL}/new-second.png`,
      both:`${CL}/new-third.png`
    }
  },
  // 9 — Spider-Verse
  {
    id:5, category:'oversize', name:'Spider-Verse Legacy Tee – Black Edition',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:799, original:1599, badge:'Trending', colors:['#1a1a1a'],
    images:{
      front:`${CL}/spiderman-new-back.jpeg`,
      back:`${CL}/spiderman-new-front.jpeg`
    }
  },
  // 10 — The Red Legacy
  {
    id:4, category:'oversize', name:'The Red Legacy',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:699, original:1399, badge:'Trending', colors:['#1a1a1a'],
    images:{
      front:`${CL}/lewis-front.png`,
      back:`${CL}/F1-3-back.jpg`,
      both:`${CL}/lewis-both.png`
    }
  },
  // 11 — Modern Renaissance
  {
    id:7, category:'oversize', name:'Modern Renaissance',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:499, original:999, badge:'New', colors:['#000000','#ffffff'],
    images:{
      front:`${CL}/Ren-first.png`
    }
  },
  // 12 — Legend in Red
  {
    id:1, category:'oversize', name:'Legend in Red',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:599, original:1199, badge:'Trending', colors:['#1a1a1a'],
    images:{
      front:`${CL}/F1-1-front.jpg`,
      back:`${CL}/F1-1-back.jpg`,
      both:`${CL}/F1-1-both.jpg`
    }
  },
  // 13 — Colosseum Drop
  {
    id:2, category:'oversize', name:'Colosseum Drop',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:599, original:1199, badge:'New', colors:['#ffffff'],
    images:{
      front:`${CL}/rome-front.jpeg`,
      back:`${CL}/rome-back.png`,
      both:`${CL}/rome-both.jpeg`
    }
  },
  // 14 — The GOAT Edition
  {
    id:3, category:'oversize', name:'The GOAT Edition',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:599, original:1199, badge:'Trending', colors:['#1a1a1a'],
    images:{
      front:`${CL}/F1-2-front.jpg`,
      back:`${CL}/F1-2-back.jpg`,
      both:`${CL}/new-both.png`
    }
  },
  // 15 — The Brand: Rise
  {
    id:11, category:'oversize', name:'The Brand: Rise',
    desc:'240 GSM, Drop Shoulder, French Terry Cotton',
    price:499, original:999, badge:'New', colors:['#b3121c','#1e2a4a','#000000','#ffffff'],
    images:{
      front:`${CL}/cc-first.png`
    }
  },
  // CUSTOMIZED SECTION
  { id:15, category:'customized', name:'CC Classic – Jet Black', desc:'Custom printed oversize tee', price:699, original:1399, badge:'', colors:['#1a1a1a'], images:{ front:`${CL}/cust5.png`, back:`${CL}/cust6.png` } },
  { id:20, category:'customized', name:'CC Essential – Onyx', desc:'Custom printed oversize tee', price:599, original:1199, badge:'', colors:['#1a1a1a'], images:{ front:`${CL}/customizedblack2front.png`, back:`${CL}/customizedblack2back.png` } },
  { id:16, category:'customized', name:'CC Classic – Chalk White', desc:'Custom printed oversize tee', price:699, original:1399, badge:'', colors:['#ffffff'], images:{ front:`${CL}/cust3.png`, back:`${CL}/cust4.png` } },
  { id:17, category:'customized', name:'CC Essential – Pure White', desc:'Custom printed oversize tee', price:699, original:1399, badge:'', colors:['#ffffff'], images:{ front:`${CL}/cust1.png`, back:`${CL}/cust2.png` } },
  { id:30, category:'customized', name:'CC Studio – Signature Drop', desc:'Custom printed oversize tee', price:1099, original:1999, badge:'', colors:['#1a1a1a'], images:{ front:`${CL}/cust7.png`, back:`${CL}/cust8.png` } },
  { id:31, category:'customized', name:'CC Minimal – Sand Drift', desc:'Custom printed oversize tee', price:649, original:899, badge:'', colors:['#e8d5b7'], images:{ front:`${CL}/cust9.png`, back:`${CL}/cust10.png` } },
  { id:32, category:'customized', name:'CC Street – Urban Core', desc:'Custom printed oversize tee', price:699, original:999, badge:'', colors:['#1a1a1a'], images:{ front:`${CL}/cust11.png`, back:`${CL}/cust12.png` } },
  { id:33, category:'customized', name:'CC Raw – Dusty Canvas', desc:'Custom printed oversize tee', price:699, original:899, badge:'', colors:['#c2b280'], images:{ front:`${CL}/cust13.png`, back:`${CL}/cust14.png` } },
  { id:34, category:'customized', name:'CC Craft – Ivory Touch', desc:'Custom printed oversize tee', price:749, original:1099, badge:'', colors:['#fffff0'], images:{ front:`${CL}/cust15.png`, back:`${CL}/cust16.png` } },
  { id:35, category:'customized', name:'CC Basic – Ghost White', desc:'Custom printed oversize tee', price:649, original:799, badge:'', colors:['#f5f5f5'], images:{ front:`${CL}/cust17.png`, back:`${CL}/cust18.png` } },
  { id:36, category:'customized', name:'CC Drop – Faded Slate', desc:'Custom printed oversize tee', price:599, original:649, badge:'', colors:['#708090'], images:{ front:`${CL}/cust20.png`, back:`${CL}/cust19.png` } },
  { id:37, category:'customized', name:'CC Minimal – Ash Grey', desc:'Custom printed oversize tee', price:649, original:799, badge:'', colors:['#b2b2b2'], images:{ front:`${CL}/cust21.png`, back:`${CL}/cust22.png` } },
  { id:38, category:'customized', name:'CC Studio – Midnight Stitch', desc:'Custom printed oversize tee', price:1099, original:1499, badge:'', colors:['#1a1a1a'], images:{ front:`${CL}/cust23.png`, back:`${CL}/cust24.png` } },
  { id:39, category:'customized', name:'CC Basic – Soft Vanilla', desc:'Custom printed oversize tee', price:599, original:749, badge:'', colors:['#f3e5ab'], images:{ front:`${CL}/cust25.png`, back:`${CL}/cust26.png` } },
  { id:40, category:'customized', name:'CC Premium – Obsidian', desc:'Custom printed oversize tee', price:1299, original:1899, badge:'', colors:['#1a1a1a'], images:{ front:`${CL}/cust27.png`, back:`${CL}/cust28.png` } },
  { id:41, category:'customized', name:'CC Street – Bone White', desc:'Custom printed oversize tee', price:799, original:999, badge:'', colors:['#f9f6ee'], images:{ front:`${CL}/cust29.png`, back:`${CL}/cust30.png` } },
  { id:42, category:'customized', name:'CC Raw – Warm Pebble', desc:'Custom printed oversize tee', price:849, original:1149, badge:'', colors:['#c8b89a'], images:{ front:`${CL}/cust31.png`, back:`${CL}/cust32.png` } },
  { id:43, category:'customized', name:'CC Drop – Carbon Black', desc:'Custom printed oversize tee', price:499, original:649, badge:'', colors:['#1a1a1a'], images:{ front:`${CL}/cust33.png`, back:`${CL}/cust34.png` } },
  { id:44, category:'customized', name:'CC Basic – Cloud White', desc:'Custom printed oversize tee', price:499, original:699, badge:'', colors:['#ffffff'], images:{ front:`${CL}/cust35.png`, back:`${CL}/cust36.png` } },
  { id:45, category:'customized', name:'CC Craft – Rust Edition', desc:'Custom printed oversize tee', price:899, original:1399, badge:'', colors:['#8b4513'], images:{ front:`${CL}/cust37.png`, back:`${CL}/cust38.png` } },
  { id:46, category:'customized', name:'CC Minimal – Oat Cream', desc:'Custom printed oversize tee', price:549, original:699, badge:'', colors:['#f5e6d3'], images:{ front:`${CL}/cust39.png`, back:`${CL}/cust40.png` } },
  { id:47, category:'customized', name:'CC Essential – Smoke', desc:'Custom printed oversize tee', price:599, original:699, badge:'', colors:['#6b6b6b'], images:{ front:`${CL}/cust41.png`, back:`${CL}/cust42.png` } },
  { id:48, category:'customized', name:'CC Street – Desert Tan', desc:'Custom printed oversize tee', price:649, original:949, badge:'', colors:['#c2956c'], images:{ front:`${CL}/cust43.png`, back:`${CL}/cust44.png` } },
];

// ══ CART ══
function getCart(){ try{return JSON.parse(localStorage.getItem('cc_cart')||'[]');}catch{return[];} }
function saveCart(cart){ localStorage.setItem('cc_cart',JSON.stringify(cart)); updateCartBadge(); }
function updateCartBadge(){
  const total=getCart().reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll('.cart-badge').forEach(b=>{b.textContent=total;b.classList.toggle('show',total>0);});
}
function addToCart(product, size){
  const cart=getCart();
  const key=`${product.id}-${size}`;
  const existing=cart.find(i=>i.key===key);
  if(existing) existing.qty++;
  else cart.push({key,id:product.id,name:product.name,category:product.category,size,price:product.price,original:product.original,img:product.images.front,color:product.colors[0]==='#ffffff'?'White':'Black',qty:1});
  saveCart(cart);
  showCartToast(product.name,size);
}
function showCartToast(name,size){
  let t=document.getElementById('cartToast');
  if(!t){t=document.createElement('div');t.id='cartToast';t.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#111;color:#fff;padding:12px 20px;border-radius:12px;font-size:13px;font-weight:500;z-index:9999;transition:opacity 0.3s;white-space:nowrap;box-shadow:0 4px 20px rgba(0,0,0,0.2);';document.body.appendChild(t);}
  t.innerHTML=`✅ Added — ${name} (${size}) &nbsp;<a href="cart.html" style="color:#fbbf24;font-weight:700;text-decoration:none;">View cart →</a>`;
  t.style.opacity='1'; clearTimeout(t._t); t._t=setTimeout(()=>t.style.opacity='0',3000);
}

// ══ SIZE CHART ══
function openSizeChart(category){
  renderSizeTable(category);
  document.querySelectorAll('.sc-tab').forEach(t=>t.classList.toggle('active',t.dataset.cat===category));
  document.getElementById('sizeChartOverlay').classList.add('open');
}
function closeSizeChart(){ document.getElementById('sizeChartOverlay').classList.remove('open'); }
function switchSizeTab(cat,btn){ document.querySelectorAll('.sc-tab').forEach(t=>t.classList.remove('active')); btn.classList.add('active'); renderSizeTable(cat); }
function renderSizeTable(cat){
  const chart=SIZE_CHARTS[cat]||SIZE_CHARTS.oversize;
  const thead=document.getElementById('scThead'); const tbody=document.getElementById('scTbody');
  if(!thead||!tbody) return;
  thead.innerHTML=`<tr>${chart.cols.map(c=>`<th>${c}</th>`).join('')}</tr>`;
  tbody.innerHTML=chart.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
}

// ══ BUILD CARD — minimal, click to product page ══
// Seeded random so stock label stays stable per product (doesn't change on re-render)
function seededRand(seed){ let x=Math.sin(seed+1)*10000; return x-Math.floor(x); }
function getStockLabel(id){
  const r=seededRand(id);
  if(r<0.20) return {text:'⚠️ Only 3 left!', color:'#dc2626'};
  if(r<0.35) return {text:'🔥 Might sell out soon', color:'#ea580c'};
  if(r<0.42) return {text:'🚫 Out of Stock', color:'#6b7280'};
  return null;
}

function buildCard(p) {
  const discount=Math.round((1-p.price/p.original)*100);
  const badge=p.badge?`<div class="trend-badge ${p.badge==='New'?'new':p.badge==='Hot'?'hot':''}">${p.badge}</div>`:'';
  const src=p.images.front||'';
  const stock=p.category==='customized'?null:getStockLabel(p.id);
  const stockHtml=stock?`<div style="font-size:11px;font-weight:600;color:${stock.color};margin-top:6px;letter-spacing:0.2px;">${stock.text}</div>`:'';

  return `
  <div class="trend-card minimal-card" data-category="${p.category}" onclick="window.location.href='product.html?id=${p.id}'" style="cursor:pointer;">
    <div class="trend-img-wrap" style="position:relative;">
      ${src
        ?`<img src="${src}" alt="${p.name}" loading="lazy" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px 16px 0 0;display:block;"/>`
        :`<div style="width:100%;aspect-ratio:1;background:#f5f5f5;border-radius:16px 16px 0 0;display:flex;align-items:center;justify-content:center;font-size:56px;">🩱</div>`
      }
      ${badge}
    </div>
    <div class="trend-info" style="padding:14px 16px 16px;">
      <div class="trend-category">${p.catLabel||(p.category.charAt(0).toUpperCase()+p.category.slice(1))}</div>
      <h3 class="trend-name" style="margin-bottom:6px;">${p.name}</h3>
      <div class="trend-price-row" style="margin-bottom:0;">
        <span class="trend-price">₹${p.price.toLocaleString('en-IN')}</span>
        <span class="trend-original">₹${p.original.toLocaleString('en-IN')}</span>
        <span class="trend-discount">${discount}% off</span>
      </div>
      ${stockHtml}
    </div>
  </div>`;
}

// ══ SLIDER (kept for compatibility) ══
function setSlide(cardId,idx){}
function slideNav(cardId,dir){}

// ══ RENDER / FILTER / PAGINATION ══
const ITEMS_PER_PAGE=15; let currentPage=1; let currentFilter='all'; let filteredProducts=TRENDING_PRODUCTS.filter(p=>p.category!=='customized');

function renderProducts(){
  const grid=document.getElementById('trendingGrid'); if(!grid) return;
  if(filteredProducts.length===0){
    grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:64px 24px;color:#888;"><div style="font-size:48px;margin-bottom:16px;">${currentFilter!=='all'?'🔍':'🛍️'}</div><h3 style="font-size:20px;font-weight:600;color:#222;margin-bottom:8px;">${currentFilter!=='all'?'No items in this category yet':'No trending items yet'}</h3></div>`;
    renderPagination(); return;
  }
  const start=(currentPage-1)*ITEMS_PER_PAGE;
  grid.innerHTML=filteredProducts.slice(start,start+ITEMS_PER_PAGE).map(buildCard).join('');
  renderPagination(); setTimeout(setupScrollAnimations,60);
  if(currentPage>1) document.getElementById('trending')?.scrollIntoView({behavior:'smooth'});
}

function renderPagination(){
  const total=Math.ceil(filteredProducts.length/ITEMS_PER_PAGE);
  const pageNums=document.getElementById('pageNumbers'); const prevBtn=document.getElementById('prevBtn'); const nextBtn=document.getElementById('nextBtn'); const pag=document.getElementById('pagination');
  if(!pageNums) return;
  pageNums.innerHTML='';
  for(let i=1;i<=total;i++){const b=document.createElement('button');b.className='page-num-btn'+(i===currentPage?' active':'');b.textContent=i;b.onclick=()=>{currentPage=i;renderProducts();};pageNums.appendChild(b);}
  if(prevBtn) prevBtn.disabled=currentPage===1; if(nextBtn) nextBtn.disabled=currentPage===total;
  if(pag) pag.style.display=total<=1?'none':'flex';
}
function changePage(delta){const total=Math.ceil(filteredProducts.length/ITEMS_PER_PAGE);currentPage=Math.max(1,Math.min(total,currentPage+delta));renderProducts();}
function filterProducts(category,clickedTab){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  clickedTab.classList.add('active'); currentFilter=category; currentPage=1;
  if(category==='all') filteredProducts=TRENDING_PRODUCTS.filter(p=>p.category!=='customized');
  else filteredProducts=TRENDING_PRODUCTS.filter(p=>p.category===category);
  renderProducts();
}
function toggleWishlist(heart){heart.textContent=heart.textContent==='♡'?'♥':'♡';heart.style.color=heart.textContent==='♥'?'red':'';}
function toggleMenu(){ document.getElementById('mobileMenu')?.classList.toggle('open'); }

document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{anchor.addEventListener('click',function(e){const t=document.querySelector(this.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}});});
  renderProducts(); animateCounters(); updateCartBadge();
});

function setupScrollAnimations(){
  const obs=new IntersectionObserver((entries)=>{entries.forEach((entry,i)=>{if(entry.isIntersecting){setTimeout(()=>entry.target.classList.add('visible'),i*55);obs.unobserve(entry.target);}});},{threshold:0.04});
  document.querySelectorAll('.trend-card:not(.visible)').forEach(c=>obs.observe(c));
  const secObs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)';}});},{threshold:0.08});
  document.querySelectorAll('.why-card,.step').forEach(el=>{if(!el.style.opacity){el.style.opacity='0';el.style.transform='translateY(24px)';el.style.transition='opacity 0.5s ease,transform 0.5s ease';secObs.observe(el);}});
}
function animateCounters(){
  const obs=new IntersectionObserver((entries)=>{entries.forEach(entry=>{if(entry.isIntersecting){const el=entry.target;const target=parseInt(el.dataset.target);let current=0;const step=target/(1800/16);const timer=setInterval(()=>{current+=step;if(current>=target){el.textContent=target;clearInterval(timer);}else el.textContent=Math.floor(current);},16);obs.unobserve(el);}});},{threshold:0.5});
  document.querySelectorAll('.stat-num').forEach(c=>obs.observe(c));
}

const HERO_GARMENTS={oversize:{name:'Oversize Tee',gsm:'240 GSM'},hoodie:{name:'Hoodie',gsm:'370 GSM'},polo:{name:'Polo T-Shirt',gsm:'220 GSM'},tshirt:{name:'Regular Tee',gsm:'200 GSM'}};
function switchHeroGarment(type,btn){document.querySelectorAll('.hg-item').forEach(el=>el.classList.remove('active'));const target=document.querySelector(`.hg-item[data-garment="${type}"]`);if(target){target.classList.add('active');setHeroColorOnElement(target,'#f0f0f0','#d0d0d0');}document.querySelectorAll('.hptab').forEach(t=>t.classList.remove('active'));if(btn)btn.classList.add('active');const g=HERO_GARMENTS[type];if(g){document.getElementById('specName').textContent=g.name;document.getElementById('specGSM').textContent=g.gsm;}document.querySelectorAll('.hcolor-dot').forEach((d,i)=>d.classList.toggle('active',i===0));}
function setHeroColor(btn,fill,stroke){const activeItem=document.querySelector('.hg-item.active');if(!activeItem)return;setHeroColorOnElement(activeItem,fill,stroke);document.querySelectorAll('.hcolor-dot').forEach(d=>d.classList.remove('active'));btn.classList.add('active');}
function setHeroColorOnElement(el,fill,stroke){el.querySelectorAll('svg path,svg rect').forEach(shape=>{const f=shape.getAttribute('fill');if(f&&f!=='none'&&!['#bbb','#d8d8d8'].includes(f)){shape.setAttribute('fill',fill);shape.setAttribute('stroke',stroke);}});}