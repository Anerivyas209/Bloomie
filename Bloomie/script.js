// script.js - site behavior and product data

const products = [
  {
    id: 1,
    name: 'Blossom Earrings',
    short: 'Delicate floral drop earrings with pearl detail.',
    price: '₹1,799',
    image: 'images/product1.png',
    details: 'Gold-plated floral earrings with freshwater pearl drop. Hypoallergenic finish.'
  },
  {
    id: 2,
    name: 'Petal Necklace',
    short: 'Minimal pendant necklace with floral motif.',
    price: '₹2,299',
    image: 'images/product2.png',
    details: 'Adjustable chain, plated finish, subtle shine for everyday wear.'
  },
  {
    id: 3,
    name: 'Moon Charm',
    short: 'Elegant moon pendant with crystal accents.',
    price: '₹1,999',
    image: 'images/product3.png',
    details: 'Small statement pendant on fine chain. Perfect layered look.'
  },
  {
    id: 4,
    name: 'Classic Bracelet',
    short: 'Timeless bracelet with polished finish.',
    price: '₹1,499',
    image: 'images/product4.png',
    details: 'Comfort fit bracelet with a secure clasp. Lightweight and durable.'
  }
];

// render products for home featured and product pages
function renderProductGrid(containerId, includeAll = true){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML = '';
  products.forEach(prod => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${prod.image}" alt="${prod.name}">
      <h3>${prod.name}</h3>
      <p class="hint">${prod.short}</p>
      <div class="price">${prod.price}</div>
      <div class="actions"><button class="btn btn-outline" data-id="${prod.id}">View product</button></div>
    `;
    container.appendChild(card);
  });
}

// modal handling
function openModalWithProduct(id, modalId = 'productModal', bodyId = 'modalBody'){
  const prod = products.find(p => p.id === Number(id));
  const modal = document.getElementById(modalId);
  const body = document.getElementById(bodyId);
  if(!prod || !modal || !body) return;
  body.innerHTML = `
    <div style="display:flex;gap:20px;flex-wrap:wrap;align-items:center">
      <div style="flex:1 1 240px"><img src="${prod.image}" alt="${prod.name}" style="width:100%;border-radius:12px"></div>
      <div style="flex:1 1 260px">
        <h2>${prod.name}</h2>
        <p class="hint">${prod.short}</p>
        <p class="price">${prod.price}</p>
        <p>${prod.details}</p>
        <p><button class="btn btn-primary">Add to cart</button></p>
      </div>
    </div>
  `;
  modal.setAttribute('aria-hidden','false');
}
function closeModal(modalId='productModal'){
  const modal = document.getElementById(modalId);
  if(modal) modal.setAttribute('aria-hidden','true');
}

// FAQ content
const faqs = [
  {q:'What is Boomie?', a:'Boomie is a small jewellery brand focused on minimal, wearable designs made for everyday life.'},
  {q:'How many products do you offer?', a:'Currently we offer 4 signature pieces curated for versatile wear.'},
  {q:'How long does shipping take?', a:'Shipping typically takes 5-10 business days depending on location.'},
  {q:'What is your return policy?', a:'Returns accepted within 14 days in original condition. See full policy on order page.'},
  {q:'Are your products hypoallergenic?', a:'Many pieces use plated finishes and are suitable for sensitive skin — details listed per product.'},
  {q:'How can I contact support?', a:'Use the contact form on the Contact page or email hello@boomie.example.'}
];

function renderFaqs(){
  const container = document.getElementById('faqAccordion');
  if(!container) return;
  container.innerHTML = '';
  faqs.forEach((f, i)=>{
    const item = document.createElement('div'); item.className='item';
    const btn = document.createElement('button'); btn.textContent = (i+1)+'. '+f.q;
    btn.addEventListener('click', ()=>{ panel.classList.toggle('open'); });
    const panel = document.createElement('div'); panel.className='panel'; panel.textContent = f.a;
    item.appendChild(btn); item.appendChild(panel); container.appendChild(item);
  });
}

// contact form validation
function setupContactForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  const msg = document.getElementById('formMsg');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if(!name || !email || !message){
      msg.textContent = 'Please fill all fields.'; return;
    }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
      msg.textContent = 'Please enter a valid email.'; return;
    }
    msg.textContent = 'Thanks — your message looks good. (This is a demo, so it won\'t be sent.)';
    form.reset();
  });
}

// nav menu for mobile
function setupMenu(buttonId='menuBtn', navId='mainNav'){
  const btn = document.getElementById(buttonId);
  const nav = document.getElementById(navId);
  if(!btn) return;
  btn.addEventListener('click', ()=>{
    if(nav){
      const shown = getComputedStyle(nav).display !== 'none';
      nav.style.display = shown ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
    }
  });
}

// attach events for product buttons
function setupProductButtons(modalId='productModal', bodyId='modalBody'){
  document.addEventListener('click', (e)=>{
    const t = e.target;
    if(t.matches('[data-id]')){
      openModalWithProduct(t.getAttribute('data-id'));
    }
    if(t.matches('.modal-close')) closeModal();
  });
  // close if clicking outside content
  document.addEventListener('click', (e)=>{
    const modal = document.getElementById('productModal');
    if(!modal) return;
    if(modal.getAttribute('aria-hidden')==='false' && e.target === modal){
      closeModal();
    }
  });
}

// initialize common UI
function init(){
  // render common places
  renderProductGrid('featuredProducts');
  renderProductGrid('productGrid');
  renderFaqs();
  setupContactForm();

  // menu setups (support multiple buttons)
  setupMenu('menuBtn','mainNav');
  setupMenu('menuBtn2','mainNav2');
  setupMenu('menuBtn3','mainNav');
  setupMenu('menuBtn4','mainNav');
  setupMenu('menuBtn5','mainNav');

  setupProductButtons();

  // modal close buttons
  const mc = document.getElementById('modalClose'); if(mc) mc.addEventListener('click', ()=> closeModal());
  const mc2 = document.getElementById('modalClose2'); if(mc2) mc2.addEventListener('click', ()=> closeModal('productModal'));

  // years
  const y = new Date().getFullYear(); ['year','year2','year3','year4','year5'].forEach(id=>{const el=document.getElementById(id); if(el) el.textContent=y});
}

// run when DOM ready
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
