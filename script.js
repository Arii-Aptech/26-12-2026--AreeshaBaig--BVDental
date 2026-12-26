const app = document.getElementById('app');
let doctors = [];
let products = [];
let countdownInterval;
const CART_STORAGE_KEY='bellevilleDentalCart';
let cart={};

const photoAssets = {
  homeHero:'photo-1629909613654-28e377c37b09',
  homeServices:[
    'photo-1684607633080-df59e6874367',
    'photo-1776406987595-ba14f3510c07',
    'photo-1777446899714-c26de766dffd',
    'photo-1697033803887-b1a061290569',
    'photo-1611690061822-b707a67bfebb',
    'photo-1677026010083-78ec7f1b84ed',
    'photo-1588776814546-1ffcf47267a5',
    'photo-1771442873035-474765b40ac6'
  ],
  homeDifference:'photo-1629909613654-28e377c37b09',
  pageHeroes:{
    appointments:'photo-1704455306251-b4634215d98f',
    education:'photo-1777793389944-f7165259a05c',
    research:'photo-1600170311833-c2cf5280ce49',
    products:'photo-1609840114035-3c981b782dfe',
    gallery:'photo-1643660526741-094639fbe53a',
    about:'photo-1581584731241-c134a1afe9a0',
    contact:'photo-1771442873038-dda05b6ca447',
    queries:'photo-1752842350805-cc481da22935',
    sitemap:'photo-1497366754035-f200968a6e72',
    privacy:'photo-1704455306925-1401c3012117'
  },
  education:[
    'photo-1777793636393-a0fec488f3fb',
    'photo-1647524703912-9a956c08344c',
    'photo-1690167687106-180b0ea1d813',
    'photo-1593022356769-11f762e25ed9',
    'photo-1758205307849-56d762128dbd',
    'photo-1681939282741-9ace0a227977',
    'photo-1752842350829-1b0f4a939402',
    'photo-1620775997990-ee3c25938b4c',
    'photo-1662837625421-1f9f79491cf5'
  ],
  oralHealth:[
    'photo-1694663522645-9bfa336bfb3a',
    'photo-1588776814546-daab30f310ce',
    'photo-1664529845836-433c172142ca',
    'photo-1720685193964-4529228a33c1',
    'photo-1656514894252-fb336a3ad6a6',
    'photo-1605292530210-56b8be409237',
    'photo-1643660527098-559f89e45a92',
    'photo-1685022036259-04cf91a89af1',
    'photo-1593183230686-69876b0cb240',
    'photo-1722586663860-a0a372da5c57',
    'photo-1581939511501-4ec557ff0957',
    'photo-1686740512939-1eca8395e484'
  ],
  research:[
    'photo-1588776813677-77aaf5595b83',
    'photo-1662837775283-16e2f4bdff85',
    'photo-1662837625420-2b5fbaacec98',
    'photo-1694663150234-2d0a7446430f',
    'photo-1675526607070-f5cbd71dde92',
    'photo-1650803075918-efbee311735d',
    'photo-1616391182219-e080b4d1043a',
    'photo-1590424693420-634a0b0b782c'
  ],
  researchGallery:[
    'photo-1555085575-47bd89db1be4',
    'photo-1606913536019-510fdc8f775e',
    'photo-1620775997427-9175928218d2',
    'photo-1654893932727-ddc7c8bdad2d',
    'photo-1593010875257-2b789b2050e2',
    'https://images.pexels.com/photos/3845681/pexels-photo-3845681.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/3845653/pexels-photo-3845653.jpeg?auto=compress&cs=tinysrgb&w=900',
    'https://images.pexels.com/photos/3845766/pexels-photo-3845766.jpeg?auto=compress&cs=tinysrgb&w=900'
  ],
  gallery:[
    'photo-1598256989800-fe5f95da9787',
    'photo-1667133295308-9ef24f71952e',
    'photo-1603472559212-8820d4e0e041',
    'photo-1665213276152-e0395055c40a',
    'photo-1674775372058-c4c8813c6611',
    'photo-1489278353717-f64c6ee8a4d2'
  ],
  aboutTeam:'photo-1606811842243-af7e16970c1f',
  aboutServices:[
    'photo-1617812191081-2a24e3f30e45',
    'photo-1597780429637-151fe9eb48ef',
    'photo-1592393532405-fb1f165c4a1f',
    'photo-1662850886700-4ec19bd30d11',
    'photo-1662837625421-5fd8ed6131a0',
    'photo-1785688383526-4ab72c2fb607',
    'photo-1663755781620-b9b8fdbdead5',
    'photo-1662837625399-13436d687e8a',
    'photo-1611736474674-948636066e32'
  ]
};

function photoUrl(id,width=900){
  if(id.startsWith('http'))return id;
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
}

const icons = {
  clock:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  shield:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
  calendar:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
  phone:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 3H4a1 1 0 00-1 1c0 9.4 7.6 17 17 17a1 1 0 001-1v-3l-4-1-2 2c-4-1.7-6.3-4-8-8l2-2-2-5z"/></svg>'
};

async function loadData(){
  try {
    const [doctorRes, productRes] = await Promise.all([
      fetch('data/doctors.json?v=4'), fetch('data/products.json?v=3')
    ]);
    if(!doctorRes.ok || !productRes.ok) throw new Error('Could not load the dental directory data.');
    doctors = await doctorRes.json();
    products = await productRes.json();
    cart=readCart();
    const unavailableItems=Object.keys(cart).filter(name=>!products.some(product=>product.name===name&&product.stock));
    unavailableItems.forEach(name=>delete cart[name]);
    if(unavailableItems.length){
      saveCart();
      showToast('Some saved cart items are no longer available and were removed.');
    }
  } catch (error) {
    console.error('Belleville Dental data could not be loaded:',error);
    doctors = []; products = [];
    showToast('Some website information could not load. Please run the site with local-server.js.');
  }
}

function readCart(){
  const saved=localStorage.getItem(CART_STORAGE_KEY);
  if(!saved)return {};
  try{
    const parsed=JSON.parse(saved);
    if(!parsed||typeof parsed!=='object'||Array.isArray(parsed)||Object.entries(parsed).some(([name,quantity])=>!name.trim()||!Number.isSafeInteger(quantity)||quantity<1)){
      throw new TypeError('Saved cart must contain product names and positive whole-number quantities.');
    }
    return parsed;
  }catch(error){
    console.error('Saved product cart data was invalid:',error);
    localStorage.removeItem(CART_STORAGE_KEY);
    showToast('Saved cart data was invalid and has been cleared.');
    return {};
  }
}

function saveCart(){
  try{
    localStorage.setItem(CART_STORAGE_KEY,JSON.stringify(cart));
  }catch(error){
    console.error('The product cart could not be saved:',error);
    showToast('Your cart changed, but could not be saved in this browser.');
  }
  updateCartButton();
}

function cartItemCount(){
  return Object.values(cart).reduce((total,quantity)=>total+quantity,0);
}

function updateCartButton(){
  const button=document.getElementById('cartButton');
  if(!button)return;
  const count=cartItemCount();
  button.querySelector('.cart-count').textContent=count;
  button.setAttribute('aria-label',`Check your cart, ${count} ${count===1?'item':'items'}`);
}

function addToCart(index){
  const product=products[index];
  if(!product||!product.stock){
    showToast('This product is currently unavailable.');
    return;
  }
  cart[product.name]=(cart[product.name]||0)+1;
  saveCart();
  showToast(`${product.name} added to your cart.`);
}

function openCart(){
  renderCartDialog();
  const dialog=document.getElementById('contentDialog');
  if(!dialog.open){
    if(typeof dialog.showModal==='function')dialog.showModal();
    else dialog.setAttribute('open','');
  }
}

function renderCartDialog(){
  const dialogBody=document.getElementById('dialogBody');
  const items=Object.entries(cart).map(([name,quantity])=>({
    product:products.find(product=>product.name===name),
    quantity
  })).filter(item=>item.product);
  const subtotal=items.reduce((sum,item)=>sum+item.product.price*item.quantity,0);
  const itemMarkup=items.map(({product,quantity})=>{
    const index=products.indexOf(product);
    return `<article class="cart-item"><img src="${product.image}" alt="${product.name}" loading="lazy"><div class="cart-item-info"><strong>${product.name}</strong><span>$${product.price.toFixed(2)} each</span><div class="cart-item-controls"><button type="button" class="cart-quantity" data-cart-action="decrease" data-product-index="${index}" aria-label="Remove one ${product.name}">−</button><span>${quantity}</span><button type="button" class="cart-quantity" data-cart-action="increase" data-product-index="${index}" aria-label="Add one ${product.name}">+</button><button type="button" class="cart-remove" data-cart-action="remove" data-product-index="${index}">Remove</button></div></div><strong class="cart-item-total">$${(product.price*quantity).toFixed(2)}</strong></article>`;
  }).join('');
  dialogBody.innerHTML=`<div class="eyebrow">Dental shop</div><h2 id="dialogTitle">Your cart <span class="cart-dialog-count">(${cartItemCount()})</span></h2>${items.length?`<div class="cart-items">${itemMarkup}</div><div class="cart-subtotal"><span>Subtotal</span><strong>$${subtotal.toFixed(2)}</strong></div><p class="cart-note">Delivery and taxes are not included. Checkout is not available in this demo.</p>`:'<div class="cart-empty"><p>Your cart is empty. Add an in-stock product to get started.</p></div>'}<button type="button" class="btn btn-primary cart-continue" data-cart-action="continue">Continue shopping</button>`;
  dialogBody.querySelectorAll('[data-cart-action]').forEach(button=>button.addEventListener('click',()=>{
    const action=button.dataset.cartAction;
    if(action==='continue'){
      const dialog=document.getElementById('contentDialog');
      if(typeof dialog.close==='function')dialog.close();
      else dialog.removeAttribute('open');
      return;
    }
    const product=products[Number(button.dataset.productIndex)];
    if(!product)return;
    if(action==='increase')cart[product.name]=(cart[product.name]||0)+1;
    if(action==='decrease'){
      if(cart[product.name]<=1)delete cart[product.name];
      else cart[product.name]-=1;
    }
    if(action==='remove')delete cart[product.name];
    saveCart();
    renderCartDialog();
  }));
}

function pageHero(title, accent, text, image, imageAlt){
  return `<section class="page-hero"><img src="${image}" alt="${imageAlt}" fetchpriority="high"><div><div class="eyebrow">Belleville Dental</div><h1>${title} <em>${accent}</em></h1><p>${text}</p></div></section>`;
}

function homeView(){
  const services=[
    ['01 / Prevent','General & Preventive Care','Check-ups, professional cleaning, fluoride advice, sealants and personal prevention planning.'],
    ['02 / Restore','Restorative Dentistry','Tooth-coloured fillings, crowns, bridges and carefully planned tooth replacement.'],
    ['03 / Align','Orthodontics','Options for bite alignment, braces and clear aligner consultations.'],
    ['04 / Protect','Gum & Periodontal Care','Gum health assessments, supportive periodontal care and ongoing maintenance.'],
    ['05 / Grow','Children’s Dentistry','Gentle, age-appropriate visits, prevention guidance and support for growing smiles.'],
    ['06 / Transform','Cosmetic Dentistry','Discussions about whitening, bonding and smile design with realistic expectations.'],
    ['07 / Relieve','Root Canal & Urgent Care','Assessment of tooth pain, infection and urgent concerns with clear next steps.'],
    ['08 / Replace','Implants & Oral Surgery','Consultations for tooth replacement, wisdom teeth and surgical treatment planning.']
  ];
  const testimonials=[
    ['“The whole team explained each step and made my visit feel easy.”','Jamie R.','Preventive care'],
    ['“Kind, patient and thoughtful with our nervous little one.”','Morgan T.','Family dentistry'],
    ['“I finally understood my treatment options and felt in control.”','Alex P.','Restorative care']
  ];
  return `<div class="page-view"><section class="home-hero">
    <img class="home-hero-image" src="${photoUrl(photoAssets.homeHero,1600)}" alt="A welcoming modern dental clinic reception">
    <div class="home-hero-content"><div class="eyebrow">Thoughtful dentistry, close to home</div><h1>Find care.<br><em>Feel at ease.</em></h1><p>Choose an experienced dental professional, compare clinic schedules and take the next step toward a healthier smile—all in one welcoming place.</p><div class="hero-actions"><a class="btn btn-primary" href="#appointments" data-route="appointments">Find a dentist <span>↗</span></a><a class="btn btn-outline" href="#education" data-route="education">Explore oral health guides</a></div><div class="hero-proof"><span>${doctors.length} international clinicians</span><span>•</span><span>Patient-first care</span><span>•</span><span>Free learning resources</span></div></div>
    <div class="home-hero-note"><span class="note-icon">✦</span><div><strong>Care that starts with listening</strong><small>Clear options. A comfortable pace.</small></div></div>
  </section>
  <section class="trust-strip"><div class="trust-item"><div class="trust-icon">${icons.calendar}</div><div><strong>Simple booking</strong><span>Compare schedules easily</span></div></div><div class="trust-item"><div class="trust-icon">${icons.shield}</div><div><strong>Comfort-first care</strong><span>Clear, supportive visits</span></div></div><div class="trust-item"><div class="trust-icon">${icons.clock}</div><div><strong>Global specialists</strong><span>${doctors.length} clinicians listed</span></div></div><div class="trust-item"><div class="trust-icon">${icons.phone}</div><div><strong>Urgent guidance</strong><span>Call our care team</span></div></div></section>
  <section class="section"><div class="section-head"><div><div class="eyebrow">How we help</div><h2>Care for every stage.</h2></div><p>From a routine check-up to specialist treatment planning, explore our core services and choose a clinician who fits your needs.</p></div><div class="service-grid">${services.map((s,i)=>`<a class="service-card" href="#appointments" data-route="appointments"><img src="${photoUrl(photoAssets.homeServices[i])}" alt="${s[1]} care at a modern dental clinic" loading="lazy"><div><span>${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p><b class="service-link">Meet a specialist ↗</b></div></a>`).join('')}</div></section>
  <section class="section home-why"><div class="why-image"><img src="${photoUrl(photoAssets.homeDifference)}" alt="Bright, modern Belleville Dental treatment room" loading="lazy"><span>Care built around you</span></div><div class="why-copy"><div class="eyebrow">The Belleville difference</div><h2>Expert hands.<br><em>Human care.</em></h2><p>Good dental care is a partnership. We help you understand what is happening, what your options are and how to take a confident next step.</p><div class="feature-list"><div><strong>Specialist perspectives</strong><span>Explore clinicians by specialty, experience and location.</span></div><div><strong>Transparent conversations</strong><span>Ask questions and understand the benefits and limitations of each option.</span></div><div><strong>Useful learning, free</strong><span>Patient-friendly guides alongside professional education resources.</span></div></div><a class="text-link" href="#about" data-route="about">Discover Belleville Dental</a></div></section>
  <section class="section"><div class="section-head"><div><div class="eyebrow">Your visit, made simple</div><h2>Three steps to feel ready.</h2></div></div><div class="steps-grid"><article><span>01</span><h3>Find your fit</h3><p>Browse dental specialists by location, expertise and clinic hours.</p></article><article><span>02</span><h3>Check availability</h3><p>Compare a preferred date and time with the clinician’s listed schedule.</p></article><article><span>03</span><h3>Request a visit</h3><p>Share your contact details and receive an on-screen request confirmation.</p></article></div></section>
  <section class="section testimonial-section"><div class="section-head"><div><div class="eyebrow">Stories from our community</div><h2>Kind words, brighter days.</h2></div><p>Sample testimonials for this student project. Replace these with approved, genuine patient feedback before publishing.</p></div><div class="testimonial-grid">${testimonials.map(t=>`<article class="testimonial-card"><div class="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>${t[0]}</blockquote><strong>${t[1]}</strong><span>${t[2]}</span></article>`).join('')}</div></section>
  <section class="home-cta"><div><div class="eyebrow">Your next step</div><h2>A healthier smile starts with a conversation.</h2><p>Find a specialist and choose a time that works for you.</p></div><a class="btn btn-primary" href="#appointments" data-route="appointments">Explore appointments ↗</a></section></div>`;
}

function appointmentsView(){
  const saved=getSavedAppointment();
  return `<div class="page-view">${pageHero('Find care.','Book with ease.','Choose an experienced specialist, compare listed clinic hours and request a visit that fits your day.',photoUrl(photoAssets.pageHeroes.appointments,1600),'A calm, modern dental clinic ready for appointments')}
  <section class="section doctor-section"><div class="section-head"><div><div class="eyebrow">Meet the specialists</div><h2>Dental doctors, chosen by you.</h2></div><p>Compare specialties, years in practice, clinic hours and patient ratings. Profiles are sample project data; portrait photos are illustrative stock images, not verified headshots.</p></div>
  <div class="filters" id="doctorFilters"><button type="button" class="filter-btn active" data-filter="All">All ${doctors.length}</button><button type="button" class="filter-btn" data-filter="Pakistan">Pakistan</button><button type="button" class="filter-btn" data-filter="North America">North America</button><button type="button" class="filter-btn" data-filter="Europe">Europe</button><button type="button" class="filter-btn" data-filter="Asia">Asia</button><button type="button" class="filter-btn" data-filter="Other">Other regions</button><label class="doctor-gender-filter" for="doctorGenderFilter"><span>Doctor gender</span><select id="doctorGenderFilter"><option value="all">All doctors</option><option value="female">Female doctors</option><option value="male">Male doctors</option><option value="unspecified">Not specified</option></select></label></div>
  <div class="doctor-grid" id="doctorGrid">${doctorCards(doctors)}</div></section>
  <section class="section availability-section" id="availability"><div class="section-head"><div><div class="eyebrow">Schedule matcher</div><h2>Check availability first.</h2></div><p>Choose your preferred date and time. We’ll show doctors whose listed weekly clinic hours match.</p></div><div class="availability-panel"><div class="availability-form"><div class="field"><label for="checkDate">Your preferred date</label><input id="checkDate" type="date" required></div><div class="field"><label for="checkTime">Your preferred time</label><input id="checkTime" type="time" required></div><button class="btn btn-primary" id="checkAvailability" type="button">Find matching doctors ↗</button></div><p class="schedule-note">Schedules are sample clinic hours, shown in each clinic’s local time. Confirm your appointment directly with the clinic.</p><div class="doctor-grid" id="availabilityResults" aria-live="polite"></div></div></section>
  <section class="section booking-section"><div class="booking-layout"><div class="booking-summary"><div class="eyebrow">A simple request</div><h3>Reserve your visit.</h3><p>Choose a specialist, tell us how to reach you and submit your preferred time. This demo stores your request in this browser only.</p><div class="booking-info"><div><span>Specialists</span><strong>${doctors.length} profiles</strong></div><div><span>Request type</span><strong>Demo only</strong></div><div><span>Need urgent care?</span><strong><a href="tel:+16182342333">Call our team</a></strong></div></div><div id="appointmentCountdown">${saved?countdownMarkup(saved):''}</div></div>
  <form class="booking-form" id="appointmentForm"><h3>Appointment details</h3><div class="form-grid"><div class="field full"><label for="appointmentDoctor">Choose a specialist</label><select id="appointmentDoctor" name="doctor" required><option value="">Select a doctor</option>${doctors.map((d,i)=>`<option value="${i}">${d.name} · ${d.specialty} · ${d.city}, ${d.country}</option>`).join('')}</select></div><div class="field"><label for="patientName">Full name</label><input id="patientName" name="name" required placeholder="Enter your full name"></div><div class="field"><label for="patientPhone">Phone number</label><input id="patientPhone" name="phone" required type="tel" placeholder="+1 000 000 0000"></div><div class="field"><label for="appointmentDate">Preferred date</label><input id="appointmentDate" name="date" required type="date"></div><div class="field"><label for="appointmentTime">Preferred time</label><input id="appointmentTime" name="time" required type="time"></div><div class="field full"><label for="appointmentReason">Reason for visit</label><textarea id="appointmentReason" name="reason" placeholder="Briefly describe your concern"></textarea></div><button class="btn btn-primary field full" type="submit">Request appointment <span>↗</span></button></div><p class="schedule-note">Your appointment is a request until the clinic confirms it. This website is not an emergency service.</p></form></div></section></div>`;
}

function doctorCards(list){
  return list.map(d=>{
    const index=doctors.indexOf(d);
    const stats=doctorRatingStats(d,index);
    const savedRating=Number(localStorage.getItem(`bd-doctor-rating-${index}`))||0;
    return `<article class="doctor-card reveal"><img src="${d.image}" alt="Representative stock photo, not a verified likeness of ${d.name}" loading="lazy"><div class="doctor-card-body"><h3>${d.name}</h3><div class="specialty">${d.specialty}</div><div class="doctor-meta"><span>${d.city}, ${d.country}</span><span>★ ${stats.average.toFixed(1)} <small>(${stats.count} reviews)</small></span></div><div class="schedule"><strong>${d.clinic}</strong><br>${d.days} · ${d.hours}<br><strong>${d.experience} years of experience</strong></div><div class="doctor-rate"><span>Rate this doctor</span><div class="doctor-rating" data-index="${index}" aria-label="Rate ${d.name}">${[1,2,3,4,5].map(n=>`<button type="button" class="star ${savedRating>=n?'selected':''}" data-rating="${n}" aria-label="Rate ${d.name} ${n} stars">★</button>`).join('')}</div></div><button class="btn btn-outline choose-doctor" data-index="${index}" type="button">Choose specialist</button></div></article>`;
  }).join('');
}

function educationView(){
  const cards=[
    ['Professional','Dental Implant Case Planning','A structured guide to assessment, imaging and long-term implant planning.','','Case study'],
    ['Professional','Restorative Treatment Protocol','Review material selection and step-by-step restorative workflows.','','Course'],
    ['Student','Foundations of Oral Anatomy','Learn tooth structure, supporting tissues and oral function.','','Free course'],
    ['Patient','Daily Oral Care','Build an effective brushing and interdental-care routine at home.','','Guide'],
    ['Patient','Understanding Gum Health','Learn common signs of gum disease and why early care matters.','','Patient guide'],
    ['Student','Dental Radiography Basics','Understand imaging principles, safety and common clinical findings.','','Faculty resource'],
    ['Professional','Digital Dentistry Essentials','Explore intraoral scanning, CAD/CAM workflows and digital planning.','','Free course'],
    ['Student','Dental Materials: A Practical Guide','Compare common restorative materials and their clinical considerations.','','Study guide'],
    ['Professional','Periodontal Assessment','Review risk assessment, charting and maintenance planning.','','Clinical resource']
  ];
  return `<div class="page-view">${pageHero('Learn.','Care better.','Free professional, practitioner and patient resources for oral health knowledge at every stage.',photoUrl(photoAssets.pageHeroes.education,1600),'Dental education resources and a tooth model')}
  <section class="section"><div class="section-head"><div><div class="eyebrow">Education library</div><h2>Knowledge with purpose.</h2></div><div class="filters" id="educationFilters"><button type="button" class="filter-btn active" data-filter="All">All resources</button><button type="button" class="filter-btn" data-filter="Professional">Professional</button><button type="button" class="filter-btn" data-filter="Student">Students</button><button type="button" class="filter-btn" data-filter="Patient">Patients</button></div></div><div class="education-grid" id="educationGrid">${contentCards(cards,'education')}</div></section>
  <section class="section oral-health-topics"><div class="section-head"><div><div class="eyebrow">Patient-friendly library</div><h2>Oral health, made clearer.</h2></div><p>Start with everyday prevention or explore common conditions and treatment options. These summaries support—not replace—a dental examination.</p></div><div class="topic-grid">${oralHealthTopics.map((topic,i)=>`<article class="topic-card"><img src="${photoUrl(photoAssets.oralHealth[i])}" alt="Illustrative image for ${topic.title}" loading="lazy"><div><span>${String(i+1).padStart(2,'0')} / ${topic.category}</span><h3>${topic.title}</h3><p>${topic.summary}</p><button class="details-open topic-open" data-topic="${i}" type="button">Read the guide ↗</button></div></article>`).join('')}</div><p class="source-note">Reference library: National Institute of Dental and Craniofacial Research (NIDCR) and Centers for Disease Control and Prevention (CDC). Educational information only.</p></section>
  <section class="section"><div class="feature-panel"><div class="eyebrow">A useful routine</div><h3>Small habits add up.</h3><div class="routine-grid"><div><strong>Brush twice daily</strong><span>Use fluoride toothpaste and a soft-bristled brush; clean all tooth surfaces gently.</span></div><div><strong>Clean between teeth</strong><span>Use floss or another interdental cleaner once a day, selecting a method you can maintain.</span></div><div><strong>Choose water often</strong><span>Limit frequent sugary snacks and drinks; ask a dental professional about your personal risks.</span></div><div><strong>Keep regular visits</strong><span>Your clinician can tailor recall intervals, prevention and treatment to your needs.</span></div></div></div></section></div>`;
}

function contentCards(cards, kind){
  return cards.map((c,i)=>`<article class="content-card reveal" data-category="${c[0]}"><img src="${photoUrl(photoAssets.education[i])}" alt="Illustrative image for ${c[1]}" loading="lazy"><div><span class="tag">${c[0]} · ${c[4]}</span><h3>${c[1]}</h3><p>${c[2]}</p><button type="button" class="details-open" data-kind="${kind}" data-title="${c[1]}">Explore resource ↗</button></div></article>`).join('');
}

const educationResources={
  'Dental Implant Case Planning':{
    overview:'A prosthetically guided overview of implant planning. Final suitability, imaging and treatment decisions require assessment by a qualified dental team.',
    objectives:['Identify patient, site and restorative factors that influence planning.','Explain how a proposed restoration guides implant position.','Recognise the role of consent, maintenance and team-based care.'],
    concepts:['Review medical and dental history, expectations, periodontal health, available bone and restorative space before planning.','Choose imaging to answer a defined clinical question; use three-dimensional imaging only when justified and in line with local guidance.','Discuss alternatives, expected stages, healing, risks and long-term cleaning before consent.'],
    source:'NIDCR oral health resources; FDA dental devices information.'
  },
  'Restorative Treatment Protocol':{
    overview:'A structured study guide to restorative decision-making, from diagnosis through review. It is an educational framework, not a chairside procedure protocol.',
    objectives:['Relate the diagnosis and remaining tooth structure to restorative options.','Compare material properties and clinical trade-offs.','Recognise why isolation, occlusion and follow-up matter.'],
    concepts:['Establish the cause and extent of damage and consider preventive or less invasive options where appropriate.','Select materials according to the site, loading, moisture control, aesthetic goals and patient factors.','Plan isolation, conservative preparation, suitable bonding or cementation, occlusal checks and review according to current professional guidance and manufacturer instructions.'],
    source:'NIDCR dental fillings and tooth decay resources; FDA dental devices information.'
  },
  'Foundations of Oral Anatomy':{
    overview:'A starter course in the structures that support oral function and form the basis of dental charting and communication.',
    objectives:['Describe the main parts of a tooth and its supporting tissues.','Distinguish primary and permanent dentitions and common tooth surfaces.','Connect oral structures with chewing, sensation and clinical terminology.'],
    concepts:['A tooth includes enamel, dentine, pulp and root surfaces; the periodontal ligament and alveolar bone support it.','The gingiva, tongue, salivary glands, palate and oral mucosa contribute to protection and function.','Consistent tooth notation and surface names help teams document findings clearly; terminology varies by charting system.'],
    source:'OpenStax Anatomy and Physiology, oral cavity and teeth chapters; NIDCR oral health resources.'
  },
  'Daily Oral Care':{
    overview:'A practical guide to building a sustainable home-care routine and adapting it with advice from a dental professional.',
    objectives:['Describe the role of brushing with fluoride toothpaste.','Choose an interdental cleaning approach that can be used consistently.','Identify habits and personal factors to discuss at a dental visit.'],
    concepts:['Brush gently twice daily with fluoride toothpaste and a soft-bristled brush; follow age-specific product directions.','Clean between teeth daily with floss or another suitable interdental cleaner.','Frequent sugary snacks and drinks can increase decay risk; ask a clinician for advice tailored to your health, age and dental history.'],
    source:'NIDCR oral hygiene and fluoride resources; CDC oral health information.'
  },
  'Understanding Gum Health':{
    overview:'Learn how gum inflammation differs from more advanced periodontal disease and which changes deserve professional assessment.',
    objectives:['Recognise common signs of gum inflammation.','Explain the difference between gingivitis and periodontitis.','Identify risk factors and the value of ongoing periodontal care.'],
    concepts:['Redness, swelling or bleeding can occur with gum inflammation; persistent symptoms should not be ignored.','Periodontitis affects the tooth-supporting tissues and may progress without obvious pain.','Diagnosis may include a gum examination and other records. Tobacco use, diabetes and oral hygiene can affect risk and care planning.'],
    source:'NIDCR, Periodontal (Gum) Disease.'
  },
  'Dental Radiography Basics':{
    overview:'An introduction to common dental images, why clinicians request them and the importance of justified, optimised imaging.',
    objectives:['Match common image types to broad diagnostic questions.','Explain why imaging decisions depend on an individual examination.','Recognise the importance of radiation-safety standards and trained interpretation.'],
    concepts:['Bitewing and periapical views can show different details; panoramic or three-dimensional imaging is selected for specific clinical questions.','A qualified clinician considers history, examination findings and whether an image is likely to change care before ordering it.','Exposure should be justified and optimised under applicable professional and local safety guidance; images require competent interpretation.'],
    source:'American Dental Association, dental radiographic examinations; FDA dental imaging and radiation-safety resources.'
  },
  'Digital Dentistry Essentials':{
    overview:'Explore how digital records, intraoral scans and computer-aided design may support planning and communication while remaining part of clinician-led care.',
    objectives:['Describe the purpose of an intraoral scan and digital model.','Outline a typical scan-to-design-to-manufacture workflow.','Evaluate limitations, verification needs and patient-data considerations.'],
    concepts:['Scanners capture surface information; they do not independently diagnose disease or replace a full examination.','Digital design and manufacturing workflows require review of fit, function, materials and case suitability by the treating team.','Imaging and patient records should be collected, stored and shared according to clinical need, consent and applicable privacy rules.'],
    source:'Educational overview. Consult current professional guidance, device instructions and local privacy requirements.'
  },
  'Dental Materials: A Practical Guide':{
    overview:'Compare common restorative material groups and the practical factors that influence a clinician selection.',
    objectives:['Name common direct and indirect restorative material groups.','Compare strength, appearance, handling and maintenance trade-offs.','Explain why material selection depends on the tooth and the person.'],
    concepts:['Composite resin, glass ionomer, ceramics and metal alloys have different properties and indications.','Location, remaining tooth structure, bite forces, moisture control, aesthetics, allergies and cost may influence a choice.','No material is ideal for every situation; discuss benefits, limitations, alternatives and maintenance with the treating clinician.'],
    source:'FDA dental devices information; current material instructions and professional guidance.'
  },
  'Periodontal Assessment':{
    overview:'A learning framework for collecting periodontal findings and connecting them to a documented diagnosis and maintenance plan.',
    objectives:['Identify key elements of periodontal history and examination.','Explain how clinical findings are considered together rather than in isolation.','Recognise the need for current classification guidance and individualised follow-up.'],
    concepts:['Assessment can include medical and dental history, plaque, bleeding, probing measurements, recession, mobility and other relevant findings.','Radiographs may support assessment when clinically indicated but do not replace examination and charting.','Diagnosis and classification should follow current professional criteria; risk factors, response to care and patient needs inform ongoing maintenance.'],
    source:'NIDCR, Periodontal (Gum) Disease; American Academy of Periodontology educational resources.'
  }
};

const oralHealthTopics=[
  {category:'Prevention',title:'Brushing & fluoride',summary:'A practical routine to help remove plaque and protect enamel.',details:'Brush gently twice a day with fluoride toothpaste and a soft-bristled brush. Clean the outer, inner and chewing surfaces, and follow advice appropriate to your age and health. Ask your dentist which fluoride products are suitable for you or your child.',seek:'Book an examination if you are unsure about brushing technique, fluoride use or your personal cavity risk.',source:'NIDCR — Oral Hygiene and Fluoride & Dental Health'},
  {category:'Prevention',title:'Flossing & interdental care',summary:'How cleaning between teeth supports a complete home-care routine.',details:'A toothbrush may not reach every contact between teeth. Floss or another interdental cleaner can help clean these areas. Use a gentle method that fits your teeth and dexterity; a dental professional can demonstrate options.',seek:'Bleeding gums, persistent discomfort or difficulty cleaning around dental work should be discussed with a clinician.',source:'NIDCR — Oral Hygiene'},
  {category:'Common condition',title:'Tooth decay & cavities',summary:'Understand how decay develops, what a dentist checks and common care options.',details:'Tooth decay develops when acids from plaque bacteria damage tooth structure over time. Early decay may have no symptoms. A clinician may assess the tooth visually and with imaging when appropriate. Care depends on depth and can range from prevention support to a filling or other restoration.',seek:'New toothache, sensitivity that persists, swelling, fever or a bad taste needs prompt professional advice.',source:'NIDCR — Tooth Decay and Dental Fillings'},
  {category:'Common condition',title:'Gum disease',summary:'Recognise common gum changes and why professional assessment is important.',details:'Plaque-related gum inflammation may cause redness, swelling or bleeding. More advanced periodontal disease can affect the supporting tissues around teeth. Diagnosis and treatment depend on a dental examination and may include professional cleaning and ongoing maintenance.',seek:'Arrange a dental assessment for recurring bleeding, gum recession, persistent bad breath or loose teeth.',source:'NIDCR — Periodontal (Gum) Disease'},
  {category:'Common condition',title:'Tooth sensitivity',summary:'Possible triggers and how a clinician evaluates sensitive teeth.',details:'Sensitivity can be linked to exposed dentine, gum recession, enamel wear, decay, cracks or recent treatment. The cause cannot be confirmed from symptoms alone. A dentist can examine the tooth and recommend appropriate care, which may include preventive products or treatment of an underlying problem.',seek:'Seek care if sensitivity is severe, localised, worsening, spontaneous or accompanied by swelling.',source:'NIDCR — Oral Health Information'},
  {category:'Common condition',title:'Mouth sores & ulcers',summary:'A clear overview of common sores and when to ask for a check.',details:'Many mouth sores settle without treatment, but appearance and duration matter. Avoid assuming a persistent lesion is harmless. A clinician can assess the area, review possible irritation or other causes and decide whether further evaluation is needed.',seek:'Have a sore, lump, red or white patch, or difficulty swallowing assessed if it persists or concerns you.',source:'NIDCR — Fever Blisters & Canker Sores and Oral Cancer'},
  {category:'Common condition',title:'Dry mouth',summary:'Why saliva matters and what to discuss with your care team.',details:'Saliva helps keep the mouth comfortable and supports speaking, chewing and swallowing. Dry mouth may have several causes, including medicines or health conditions. Review symptoms and medications with a healthcare professional rather than stopping prescribed medicine yourself.',seek:'Ask for help if dryness is persistent, affects eating or speaking, or is associated with frequent cavities.',source:'NIDCR — Dry Mouth'},
  {category:'Common condition',title:'Teeth grinding & jaw discomfort',summary:'Learn about bruxism and temporomandibular disorders (TMD).',details:'Clenching or grinding and jaw-joint or muscle symptoms have multiple possible causes. Symptoms can include jaw soreness, limited movement, headaches or tooth wear. A professional assessment helps distinguish causes and discuss conservative care before considering irreversible procedures.',seek:'Seek professional advice for persistent jaw pain, locking, reduced movement or damaged teeth.',source:'NIDCR — Bruxism and TMD'},
  {category:'Treatment',title:'Fillings, crowns & bridges',summary:'What these restorations do and how treatment planning works.',details:'A filling restores a tooth affected by decay or damage. A crown covers and protects a tooth; a bridge can replace a missing tooth by using neighbouring support teeth or implants. Material and design choices depend on the tooth, bite, health and patient preferences.',seek:'Ask about alternatives, expected lifespan, maintenance, risks and costs before treatment.',source:'NIDCR — Dental Fillings'},
  {category:'Treatment',title:'Root canal treatment',summary:'A patient-friendly introduction to treating an inflamed or infected pulp.',details:'When the soft tissue inside a tooth is inflamed or infected, root canal treatment may be considered to clean and seal the inner space so the tooth can be restored. An examination and imaging help the clinician assess whether this or another option is appropriate.',seek:'Severe tooth pain, facial swelling, fever or difficulty swallowing needs urgent professional assessment.',source:'NIDCR — Tooth Decay and Dental Care Resources'},
  {category:'Treatment',title:'Dental implants',summary:'Explore assessment, replacement options, healing and maintenance.',details:'An implant is one option for replacing a missing tooth. Suitability depends on health, jawbone, gums, treatment goals and clinical assessment. Care may involve planning, surgery, healing and a final restoration, followed by long-term cleaning and professional review.',seek:'Discuss benefits, alternatives, healing time, maintenance needs and potential complications with a qualified dentist.',source:'NIDCR — Finding Dental Care and Oral Health Information'},
  {category:'Urgent care',title:'Dental emergencies',summary:'Understand when to contact a dentist or emergency service.',details:'Severe dental pain, trauma, swelling or bleeding should be assessed promptly. Do not place aspirin on a tooth or gum. For facial swelling with difficulty breathing or swallowing, serious injury or rapidly worsening symptoms, contact local emergency services immediately.',seek:'Emergency symptoms require local urgent or emergency care; this website cannot triage or provide emergency treatment.',source:'CDC — About Oral Health; contact a local clinician'}
];

const researchTopics=[
  {category:'Clinical overview',title:'Tooth decay: from early change to restoration',summary:'How mineral loss can progress and why early decay may be symptom-free.',details:'Tooth decay starts when acid produced by plaque bacteria affects the enamel. Repeated acid exposure can remove minerals; early changes may be managed with preventive care, while a cavity may require restoration. The appropriate approach depends on an individual examination.',points:['Early decay may not cause pain.','Fluoride and reducing frequent sugar exposure help protect teeth.','A dentist decides whether monitoring, preventive care or restoration is appropriate.'],source:'NIDCR, “Tooth Decay” — nidcr.nih.gov/health-info/tooth-decay'},
  {category:'Periodontal health',title:'Gum disease and whole-person care',summary:'Understand plaque-related inflammation and the importance of ongoing periodontal care.',details:'Gum disease includes conditions affecting the tissues that support teeth. Early gum inflammation may appear as redness or bleeding; advanced disease can damage supporting structures. Diagnosis and treatment planning require a dental professional. Oral health also deserves attention alongside general health conditions.',points:['Bleeding gums should not be ignored if persistent.','Daily plaque removal and professional care support gum health.','A tailored maintenance plan may be needed after treatment.'],source:'NIDCR, “Periodontal (Gum) Disease” — nidcr.nih.gov/health-info/gum-disease'},
  {category:'Prevention',title:'Fluoride, enamel and cavity prevention',summary:'A practical look at how fluoride supports enamel and prevention strategies.',details:'Fluoride helps protect tooth enamel and can support repair of early mineral loss. It is available through toothpaste and some professional or community sources. Individual recommendations depend on age, local water, dental risk and professional guidance.',points:['Brush regularly with fluoride toothpaste appropriate for your age.','Ask a clinician about additional fluoride products or varnish.','Sealants are another preventive option for some back teeth.'],source:'NIDCR, “Fluoride & Dental Health” — nidcr.nih.gov/health-info/fluoride'},
  {category:'Public health',title:'Oral health across the lifespan',summary:'Prevention, access to care and oral health needs from childhood through older age.',details:'Oral health supports eating, speaking and social wellbeing. Common conditions include tooth decay and gum disease, and prevention includes personal daily care and regular professional assessment. Needs can change with age, health conditions and medicines.',points:['Prevention works best when it is accessible and age-appropriate.','Some oral conditions may progress before they are painful.','Care plans should account for a person’s medical history and needs.'],source:'CDC, “About Oral Health” — cdc.gov/oral-health/about'},
  {category:'Systemic health',title:'Diabetes and oral health',summary:'Why people with diabetes may benefit from discussing oral health with their care team.',details:'Diabetes and oral health can affect one another. People with diabetes may have increased risk of gum problems, and gum disease can make blood sugar management more difficult. This is a reason for coordinated care, not a basis for self-diagnosis.',points:['Tell your dentist about diabetes and medicines.','Keep regular dental and medical follow-ups.','Report persistent gum changes or dry mouth to your care team.'],source:'NIDCR, “Diabetes & Oral Health” — nidcr.nih.gov/health-info/diabetes'},
  {category:'Diagnosis',title:'Oral cancer: awareness and assessment',summary:'Learn about persistent changes that should be assessed by a qualified professional.',details:'Oral cancer can affect parts of the mouth and throat. A dentist or clinician can examine concerning changes and determine whether further tests are needed. This overview cannot diagnose a lesion and should not delay an in-person assessment.',points:['Notice persistent sores, lumps, red or white patches, or changes in swallowing.','A professional examination is needed to evaluate suspicious changes.','Risk factors and screening recommendations should be discussed with a clinician.'],source:'NIDCR, “Oral Cancer” — nidcr.nih.gov/health-info/oral-cancer'},
  {category:'Pain & function',title:'Jaw discomfort and TMD',summary:'A plain-language introduction to temporomandibular disorders and careful treatment planning.',details:'TMD refers to disorders affecting the jaw joint and muscles used for chewing. Symptoms and causes vary, and many cases can be managed with conservative approaches. Assessment should guide care; irreversible treatments should not be chosen without a clear diagnosis and discussion.',points:['Jaw pain, stiffness, clicking or limited movement can have different causes.','A clinician can assess the joint, muscles and dental factors.','Ask about conservative options, expected benefits and possible risks.'],source:'NIDCR, “TMD (Temporomandibular Disorders)” — nidcr.nih.gov/health-info/tmd'},
  {category:'Clinical technology',title:'Digital dentistry and clinical decision-making',summary:'How digital scans and imaging fit into a broader professional assessment.',details:'Digital tools can support records, planning and communication, but they do not replace clinical judgement or a complete examination. The right imaging or scanning method depends on the question being evaluated, the patient and the clinician’s professional assessment.',points:['Technology is a tool—not a diagnosis by itself.','Imaging should be selected when clinically appropriate.','Patients can ask what a scan is for and how it may change care.'],source:'Educational overview; discuss imaging decisions with a qualified dental professional'}
];

const researchVideos=[
  {category:'Home care',title:'How to Brush Your Teeth',description:'An American Dental Association demonstration of an effective brushing routine.',videoId:'xm9c5HAUBpY',source:'American Dental Association (ADA)'},
  {category:'Prevention',title:'How to Floss Your Teeth',description:'The ADA shows how to clean between teeth with dental floss.',videoId:'HhdoPXNKNm4',source:'American Dental Association (ADA)'},
  {category:'Clinical education',title:'Dental Examination - A Walkthrough',description:'A walkthrough of a routine dental examination and what the clinician checks.',videoId:'_vgRabTKvXc',source:'Two Dentists'},
  {category:'Modern practice',title:'Scanning for a Full Mouth Digital Record',description:'See an intraoral scanner capture a digital record of the teeth.',videoId:'gSPlAW44bXQ',source:'iTero Scanner'}
];

function researchView(){
  return `<div class="page-view">${pageHero('Research','shaping tomorrow.','Explore evidence summaries, a visual topic gallery and an in-page video library. Open every item here without leaving the website.',photoUrl(photoAssets.pageHeroes.research,1600),'Digital dental scans used to support clinical research')}
  <section class="section"><div class="section-head"><div><div class="eyebrow">Research library</div><h2>Evidence into action.</h2></div><p>These short overviews are educational. They are not systematic reviews or individual medical advice; open each topic for a plain-language summary and source.</p></div><div class="research-grid">${researchTopics.map((r,i)=>`<article class="media-card reveal"><div class="media-card-media"><img src="${photoUrl(photoAssets.research[i])}" alt="Illustrative research image for ${r.title}" loading="lazy"><button class="play-button research-open" data-index="${i}" type="button" aria-label="Read research summary: ${r.title}">↗</button></div><span class="tag">${r.category}</span><h3>${r.title}</h3><p>${r.summary}</p><button class="details-open research-open" data-index="${i}" type="button">Open summary here ↗</button></article>`).join('')}</div></section>
  <section class="section"><div class="section-head"><div><div class="eyebrow">Research image gallery</div><h2>Explore by visual topic.</h2></div></div><div class="research-gallery">${researchTopics.map((r,i)=>`<button class="research-gallery-item research-open" data-index="${i}" type="button"><img src="${photoUrl(photoAssets.researchGallery[i])}" alt="Illustrative gallery image for ${r.title}" loading="lazy"><span>${r.title} <b>↗</b></span></button>`).join('')}</div></section>
  <section class="section"><div class="section-head"><div><div class="eyebrow">Video library</div><h2>Watch and learn.</h2></div><p>Choose a video to play it here. An internet connection is required.</p></div><div class="video-grid">${researchVideos.map((v,i)=>`<article class="video-card"><div class="video-player-shell"><button class="video-poster video-launch" data-video-index="${i}" type="button" aria-label="Play video: ${v.title}"><img src="https://img.youtube.com/vi/${v.videoId}/hqdefault.jpg" alt="Video thumbnail for ${v.title}" loading="lazy"><span class="video-play-icon" aria-hidden="true">▶</span></button></div><div><span class="tag">${v.category}</span><h3>${v.title}</h3><p>${v.description}</p><small class="video-source">Video: ${v.source}</small></div></article>`).join('')}</div></section>
  <section class="section"><div class="feature-panel research-disclaimer"><div class="eyebrow">Research responsibly</div><h3>Good evidence asks careful questions.</h3><p>Look for the study design, participant group, limitations, funding and whether other research agrees. A new technology or early study does not automatically mean a treatment is proven or right for every patient.</p><a class="text-link" href="#education" data-route="education">Explore patient guides</a></div></section></div>`;
}

function productsView(){
  return `<div class="page-view">${pageHero('Daily care','made simple.','Browse illustrative oral-care products, compare features and try the sample rating controls.',photoUrl(photoAssets.pageHeroes.products,1600),'A clear dental aligner shown in a close-up')}
  <section class="section"><div class="section-head"><div><div class="eyebrow">Dental shop</div><h2>Oral-care products, explored.</h2></div><div class="filters" id="productFilters"><button type="button" class="filter-btn active" data-filter="All">All</button><button type="button" class="filter-btn" data-filter="Toothpaste">Toothpaste</button><button type="button" class="filter-btn" data-filter="Electric">Electric</button><button type="button" class="filter-btn" data-filter="Kids">Kids</button><button type="button" class="filter-btn" data-filter="Accessories">Accessories</button><button type="button" class="filter-btn" data-filter="Special Care">Special Care</button><button class="cart-button" id="cartButton" type="button" aria-label="Check your cart, ${cartItemCount()} items">Check your cart <span class="cart-count">${cartItemCount()}</span></button></div></div><div class="product-grid" id="productGrid">${productCards(products)}</div></section></div>`;
}

function productCards(list){
  return list.map(p=>{
    const i=products.indexOf(p);
    return `<article class="product-card" data-category="${p.category}"><div class="product-card-media"><img src="${p.image}" alt="Illustrative product image for ${p.name}" loading="lazy"><span class="stock-tag ${p.stock?'':'out'}">${p.stock?'In stock':'Out of stock'}</span></div><div class="product-card-body"><span class="tag">${p.category}</span><h3>${p.name}</h3><p>${p.description}<br><strong>How to use:</strong> ${p.usage}</p><div class="product-row"><span class="price">$${p.price}</span><span class="rating">★ ${p.rating} (${p.rating>4.8?38:24})</span></div><div class="rating-control" aria-label="Rate ${p.name}" data-index="${i}">${[1,2,3,4,5].map(n=>`<button class="star" type="button" data-rating="${n}" aria-label="${n} stars">★</button>`).join('')}</div><button type="button" class="btn ${p.stock?'btn-primary':'btn-outline'} product-action" data-index="${i}" ${p.stock?'':'disabled'}>${p.stock?'Add to cart':'Currently unavailable'}</button></div></article>`;
  }).join('');
}

function galleryView(){
  const guides=[
    {
      category:'Brushing',
      title:'Brush gently for two full minutes',
      image:'photo-1606811971618-4486d14f3f99',
      alt:'Dentist demonstrating a careful toothbrushing technique',
      steps:['Use a soft-bristled brush and fluoride toothpaste.','Brush outer, inner and chewing surfaces at a gentle angle.','Divide the mouth into four sections and spend 30 seconds on each.']
    },
    {
      category:'Aligners',
      title:'How to attach a clear aligner',
      image:'photo-1609840114035-3c981b782dfe',
      alt:'Clear dental aligner held beside a healthy smile',
      steps:['Wash and dry your hands, then dry the aligner.','Fit it over the front teeth and press from front to back.','Use aligner chewies as advised; remove only for eating or cleaning.']
    },
    {
      category:'Braces',
      title:'Deep-clean teeth with braces',
      image:'photo-1588776814546-daab30f310ce',
      alt:'Dental professional cleaning around a patient’s teeth',
      steps:['Brush at a 45-degree angle above and below each bracket.','Use floss threaders or a water flosser to clean around wires.','Finish with an interdental brush or orthodontic brush for hard-to-reach areas.']
    },
    {
      category:'Equipment',
      title:'Choose the right cleaning tool',
      image:'photo-1629909613654-28e377c37b09',
      alt:'Modern dental cleaning equipment in a bright clinic',
      steps:['A soft brush is useful for daily plaque removal.','Interdental brushes clean wider gaps and around braces.','Floss threaders help reach behind wires and tight contacts.']
    }
  ];
  const savedComments=getGalleryComments();
  return `<div class="page-view">${pageHero('Smile care','step by step.','Practical visual guides for brushing, aligners, braces and the equipment that makes at-home cleaning easier.',photoUrl(photoAssets.oralHealth[0],1600),'Dentist showing a patient a healthy oral-care routine')}
  <section class="section gallery-instructions">
    <div class="section-head"><div><div class="eyebrow">Photo &amp; method guide</div><h2>Make every cleaning step count.</h2></div><p>Follow the visual cues and simple steps below. Your dentist or orthodontist may give a method that suits your mouth better.</p></div>
    <div class="instruction-grid">${guides.map((guide,index)=>`<article class="instruction-card"><div class="instruction-photo"><img src="${photoUrl(guide.image,900)}" alt="${guide.alt}" loading="lazy"><span>${String(index+1).padStart(2,'0')} · ${guide.category}</span></div><div class="instruction-copy"><h3>${guide.title}</h3><ol>${guide.steps.map(step=>`<li>${step}</li>`).join('')}</ol></div></article>`).join('')}</div>
  </section>
  <section class="section gallery-safety"><div class="gallery-safety-copy"><div class="eyebrow">Gentle cleaning matters</div><h2>Carefully does it.</h2><p>Scrubbing harder does not clean better. Use light pressure, replace a worn brush every three months, and ask a professional if you notice pain, bleeding or damage around your braces or aligner.</p></div><div class="tool-chips"><span>Soft toothbrush</span><span>Fluoride toothpaste</span><span>Interdental brush</span><span>Water flosser</span><span>Floss threader</span></div></section>
  <section class="section gallery-quiz"><div class="section-head"><div><div class="eyebrow">Quick check</div><h2>Test your oral-care routine.</h2></div></div><form id="galleryQuiz" class="quiz-card"><fieldset><legend>1. How long should you brush your teeth?</legend><label><input type="radio" name="q1" value="0"> 30 seconds</label><label><input type="radio" name="q1" value="1"> 2 minutes</label><label><input type="radio" name="q1" value="0"> 10 minutes</label></fieldset><fieldset><legend>2. Which brush is usually suitable for gentle daily care?</legend><label><input type="radio" name="q2" value="1"> Soft-bristled toothbrush</label><label><input type="radio" name="q2" value="0"> Very firm scrub brush</label><label><input type="radio" name="q2" value="0"> Metal brush</label></fieldset><fieldset><legend>3. When can you usually remove an aligner?</legend><label><input type="radio" name="q3" value="1"> For eating and cleaning, as advised</label><label><input type="radio" name="q3" value="0"> For most of the day</label><label><input type="radio" name="q3" value="0"> During every conversation</label></fieldset><button class="btn btn-primary" type="submit">Check answers</button><div id="quizResult" class="quiz-result" aria-live="polite"></div></form></section>
  <section class="section gallery-community"><div class="section-head"><div><div class="eyebrow">Community corner</div><h2>Share a helpful experience.</h2></div><p>Be kind and avoid sharing private medical details. Community comments are saved only in this browser.</p></div><div class="community-layout"><form id="galleryCommentForm" class="comment-form"><div class="form-grid"><div class="field"><label for="galleryName">Name</label><input id="galleryName" name="name" maxlength="40" required placeholder="Your name"></div><div class="field"><label for="galleryComment">Comment</label><textarea id="galleryComment" name="comment" maxlength="300" required placeholder="Share a useful routine or question"></textarea></div><button class="btn btn-primary" type="submit">Post comment</button></div></form><aside class="reaction-panel"><h3>How useful is this guide?</h3><div class="gallery-reactions" aria-label="Reaction buttons"><button type="button" data-reaction="helpful">Helpful <strong id="reactionHelpful">0</strong></button><button type="button" data-reaction="learned">Learned <strong id="reactionLearned">0</strong></button><button type="button" data-reaction="saved">Saved <strong id="reactionSaved">0</strong></button></div></aside></div><div id="galleryComments" class="gallery-comments">${renderGalleryComments(savedComments)}</div></section></div>`;
}

function getGalleryComments(){
  const sampleComments=[
    {name:'Sarah M.',comment:'The 30-second section tip made brushing feel much easier to remember. I also liked the reminder to use gentle pressure.',date:'Illustrative review',sample:true},
    {name:'Ahmed R.',comment:'The braces and interdental brush guide was very clear. It helped me understand which tool to use around wires.',date:'Illustrative review',sample:true},
    {name:'Nadia L.',comment:'I found the aligner steps useful and simple to follow. The quiz was a nice way to check the basics.',date:'Illustrative review',sample:true}
  ];
  return [...sampleComments,...getUserGalleryComments()];
}

function getUserGalleryComments(){
  try{
    const comments=JSON.parse(localStorage.getItem('bd-gallery-comments')||'[]');
    return Array.isArray(comments)?comments.filter(comment=>comment&&typeof comment.name==='string'&&typeof comment.comment==='string').slice(-20):[];
  }catch(error){
    console.error('Gallery comments could not be loaded:',error);
    return [];
  }
}

function renderGalleryComments(comments){
  if(!comments.length)return '<p class="gallery-empty">No comments yet. Start the conversation.</p>';
  return comments.slice().reverse().map(comment=>`<article class="gallery-comment ${comment.sample?'sample-comment':''}"><div class="comment-avatar">${escapeGalleryText(comment.name).slice(0,1).toUpperCase()}</div><div><strong>${escapeGalleryText(comment.name)}</strong>${comment.sample?'<span class="sample-label">Illustrative</span>':''}<time>${escapeGalleryText(comment.date||'Recently')}</time><p>${escapeGalleryText(comment.comment)}</p></div></article>`).join('');
}

function escapeGalleryText(value){
  return String(value).replace(/[&<>"']/g,character=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
}

function bindGalleryEvents(){
  document.getElementById('galleryQuiz').addEventListener('submit',event=>{
    event.preventDefault();
    const form=event.currentTarget;
    let score=0;
    for(let i=1;i<=3;i++){
      const answer=form.querySelector(`input[name="q${i}"]:checked`);
      if(answer&&answer.value==='1')score++;
    }
    const answered=form.querySelectorAll('input:checked').length;
    const result=document.getElementById('quizResult');
    if(answered<3){
      result.textContent='Please answer all three questions.';
      result.className='quiz-result quiz-warning';
      return;
    }
    result.textContent=`You scored ${score} out of 3 — ${score===3?'excellent work!':score===2?'good routine!':'review the guide and try again.'}`;
    result.className='quiz-result quiz-success';
  });

  document.getElementById('galleryCommentForm').addEventListener('submit',event=>{
    event.preventDefault();
    const form=event.currentTarget;
    const name=form.elements.name.value.trim();
    const comment=form.elements.comment.value.trim();
    if(!name||!comment){showToast('Please add both a name and a comment.');return;}
    const comments=getUserGalleryComments();
    comments.push({name,comment,date:new Date().toLocaleDateString()});
    try{
      localStorage.setItem('bd-gallery-comments',JSON.stringify(comments.slice(-20)));
      document.getElementById('galleryComments').innerHTML=renderGalleryComments(getGalleryComments());
      form.reset();
      showToast('Your comment was added.');
    }catch(error){
      console.error('Gallery comment could not be saved:',error);
      showToast('Your comment could not be saved in this browser.');
    }
  });

  let reactions={};
  try{
    reactions=JSON.parse(localStorage.getItem('bd-gallery-reactions')||'{}');
    if(!reactions||typeof reactions!=='object'||Array.isArray(reactions))reactions={};
  }catch(error){
    console.error('Gallery reactions could not be loaded:',error);
    reactions={};
  }
  ['helpful','learned','saved'].forEach(name=>{
    const count=document.getElementById(`reaction${name[0].toUpperCase()+name.slice(1)}`);
    if(count)count.textContent=Number(reactions[name]||0);
  });
  document.querySelectorAll('.gallery-reactions button').forEach(button=>{
    button.addEventListener('click',()=>{
      const name=button.dataset.reaction;
      let stored={};
      try{
        stored=JSON.parse(localStorage.getItem('bd-gallery-reactions')||'{}');
        if(!stored||typeof stored!=='object'||Array.isArray(stored))stored={};
      }catch(error){
        console.error('Gallery reactions could not be loaded:',error);
        stored={};
      }
      stored[name]=Number(stored[name]||0)+1;
      try{
        localStorage.setItem('bd-gallery-reactions',JSON.stringify(stored));
        document.getElementById(`reaction${name[0].toUpperCase()+name.slice(1)}`).textContent=stored[name];
        showToast(`Thanks for your ${name} reaction!`);
      }catch(error){
        console.error('Gallery reaction could not be saved:',error);
        showToast('Your reaction could not be saved in this browser.');
      }
    });
  });
}

function aboutView(){
  const services=[
    ['General & preventive care','Examinations, hygiene visits, prevention advice and personalised recall planning.'],
    ['Restorative dentistry','Tooth-coloured fillings, crowns and bridges to repair damaged teeth.'],
    ['Cosmetic dentistry','Consultations about whitening, bonding and conservative smile improvements.'],
    ['Orthodontics','Bite and alignment assessment with suitable orthodontic options.'],
    ['Children’s dentistry','Positive, age-appropriate dental visits and family prevention guidance.'],
    ['Periodontal care','Gum assessments, professional treatment and supportive maintenance.'],
    ['Endodontics','Assessment and treatment planning for inflamed or infected tooth pulp.'],
    ['Implants & oral surgery','Consultations for tooth replacement and selected surgical care.'],
    ['Emergency dental assessment','Prompt guidance for dental pain, injury and urgent concerns.']
  ];
  return `<div class="page-view">${pageHero('Care with','character.','Modern dentistry, genuine listening and a practical range of services for individuals and families.',photoUrl(photoAssets.pageHeroes.about,1600),'A dentist providing gentle care to a young patient')}
  <section class="section about-intro"><div class="two-col"><div><div class="eyebrow">About Belleville Dental</div><h2>Modern dentistry.<br><em>Human connection.</em></h2><p>Belleville Dental is a welcoming dental-care and learning portal built around clarity, comfort and informed choices. We connect patients with clinicians across a range of specialties, make schedules easier to compare and share accessible oral-health education.</p><p>We believe a good visit starts with listening. Our goal is to help every patient understand their options, ask questions and take the next step at a pace that feels right.</p><a class="btn btn-primary" href="#appointments" data-route="appointments">Meet the specialists ↗</a></div><div class="about-photo"><img src="${photoUrl(photoAssets.aboutTeam)}" alt="A dentist consulting with a patient in a clinic" loading="lazy"><div><strong>Care, with context.</strong><span>Evidence-informed · Patient-centred · Clear</span></div></div></div></section>
  <section class="section"><div class="section-head"><div><div class="eyebrow">Our services</div><h2>Complete care, one conversation at a time.</h2></div><p>Services depend on clinical assessment, clinician availability and individual circumstances. Choose a specialist to learn more about arranging a consultation.</p></div><div class="about-services">${services.map((s,i)=>`<article class="about-service"><img src="${photoUrl(photoAssets.aboutServices[i])}" alt="Illustrative image for ${s[0]}" loading="lazy"><span>${String(i+1).padStart(2,'0')}</span><h3>${s[0]}</h3><p>${s[1]}</p><a href="#appointments" data-route="appointments">Find a specialist ↗</a></article>`).join('')}</div></section>
  <section class="section about-values"><div class="section-head"><div><div class="eyebrow">What matters to us</div><h2>Care that makes room for questions.</h2></div></div><div class="feature-list"><div><strong>Respectful communication</strong><span>We explain options in clear language and welcome questions before decisions are made.</span></div><div><strong>Thoughtful prevention</strong><span>Practical habits and tailored risk conversations can help protect oral health over time.</span></div><div><strong>Responsible innovation</strong><span>Digital tools and modern techniques support care; they do not replace professional judgement.</span></div><div><strong>Inclusive learning</strong><span>Patients, students and practitioners can explore free, easy-to-follow resources.</span></div></div></section></div>`;
}

function contactView(){
  return `<div class="page-view">${pageHero('Let’s start','a conversation.','Questions, appointment requests or a little guidance—we are ready to help.',photoUrl(photoAssets.pageHeroes.contact,1600),'A gloved hand preparing dental examination tools')}
  <section class="section"><div class="contact-grid"><div class="contact-card"><h3>Get in touch.</h3><div class="contact-row"><span>Address</span>2121 College Avenue, Belleville, Illinois 62220</div><div class="contact-row"><span>Phone</span><a href="tel:+16182342333">+1 (618) 234-2333</a></div><div class="contact-row"><span>Email</span><a href="mailto:care@belleville-dental.com">care@belleville-dental.com</a></div><div class="map-placeholder">Belleville · Illinois</div></div><form class="booking-form" id="contactForm"><h3>Send a query</h3><div class="form-grid"><div class="field"><label>Name</label><input name="name" required placeholder="Your name"></div><div class="field"><label>Email</label><input name="email" type="email" required placeholder="you@example.com"></div><div class="field full"><label>Subject</label><select name="subject"><option>Appointment</option><option>General enquiry</option><option>Patient education</option><option>Professional education</option></select></div><div class="field full"><label>Message</label><textarea name="message" required placeholder="How can we help?"></textarea></div><button class="btn btn-primary field full" type="submit">Send message ↗</button></div></form></div></section></div>`;
}

function queriesView(){
  const faqs=[
    ['How often should I visit a dentist?','Most adults benefit from an examination every six months, although your dentist may recommend a personalised interval.'],
    ['Do you accept emergency appointments?','Yes. Call +1 (618) 234-2333 for urgent dental support during opening hours.'],
    ['Can I change or cancel an appointment?','Please contact our team at least 24 hours before the appointment so we can offer the time to another patient.'],
    ['What should I expect at a first visit?','Your dentist will review your medical history, discuss concerns and perform an appropriate clinical examination.'],
    ['Do you offer child-friendly appointments?','Yes. Our paediatric clinicians use a calm, age-appropriate approach for younger patients.']
  ];
  return `<div class="page-view">${pageHero('Answers','you can trust.','Clear, practical information about appointments and oral care.',photoUrl(photoAssets.pageHeroes.queries,1600),'Sterilised clinical instruments prepared for patient care')}<section class="section"><div class="section-head"><div><div class="eyebrow">Common queries</div><h2>Frequently asked.</h2></div></div><div class="faq-list">${faqs.map((f,i)=>`<div class="faq-item ${i===0?'open':''}"><button class="faq-question" type="button"><span>${f[0]}</span><span>+</span></button><div class="faq-answer">${f[1]}</div></div>`).join('')}</div></section></div>`;
}

function sitemapView(){
  const links=[
    ['Home','home'],['Appointments','appointments'],['Professional & Patient Education','education'],
    ['Research Summaries','research'],['Image Gallery','gallery'],['In-page Video Gallery','research'],
    ['Products','products'],['Gallery','gallery'],['About Us','about'],['Contact Us','contact'],
    ['Queries','queries'],['Site Map','sitemap'],['Privacy','privacy']
  ];
  return `<div class="page-view">${pageHero('Explore','the website.','A simple map of every Belleville Dental experience.',photoUrl(photoAssets.pageHeroes.sitemap,1600),'A light-filled modern office corridor')}<section class="section"><div class="feature-list">${links.map(l=>`<div><a href="#${l[1]}" data-route="${l[1]}"><strong>${l[0]} ↗</strong></a></div>`).join('')}</div></section></div>`;
}

function privacyView(){
  return `<div class="page-view">${pageHero('Privacy','by design.','We respect your information and keep your experience simple and transparent.',photoUrl(photoAssets.pageHeroes.privacy,1600),'A clean, well-lit healthcare room')}<section class="section"><div style="max-width:800px"><h2>Privacy notice</h2><p style="line-height:1.8;color:var(--muted)">This demonstration website processes form entries only within the browser and does not send or store personal information on a server. Visitor and rating values may be stored locally in your browser. Appointment requests are simulated for demonstration purposes and should not be used for medical emergencies.</p></div></section></div>`;
}

const views={home:homeView,appointments:appointmentsView,education:educationView,research:researchView,products:productsView,gallery:galleryView,about:aboutView,contact:contactView,queries:queriesView,sitemap:sitemapView,privacy:privacyView};

function router(){
  const route=(location.hash.slice(1)||'home').toLowerCase();
  const view=views[route]||homeView;
  clearInterval(countdownInterval);
  app.innerHTML=view();
  document.querySelectorAll('.nav-link').forEach(link=>link.classList.toggle('active',link.dataset.route===route));
  document.querySelectorAll('.nav-sitemap-toggle').forEach(button=>button.classList.toggle('active',route==='sitemap'||route==='queries'||route==='privacy'));
  document.querySelectorAll('.nav-sitemap').forEach(menu=>menu.classList.remove('open'));
  document.querySelectorAll('.nav-sitemap-toggle').forEach(button=>button.setAttribute('aria-expanded','false'));
  window.scrollTo({top:0,behavior:'smooth'});
  bindViewEvents(route);
  applyReveals();
}

function bindViewEvents(route){
  if(route==='appointments') bindAppointmentEvents();
  if(route==='education') bindEducationEvents();
  if(route==='products') bindProductEvents();
  if(route==='queries') bindFaqEvents();
  if(route==='contact') bindContactEvents();
  if(route==='research') bindResearchEvents();
  if(route==='gallery') bindGalleryEvents();
}

function bindAppointmentEvents(){
  ['appointmentDate','checkDate'].forEach(id=>{const input=document.getElementById(id);if(input)input.min=localDateString(new Date());});
  let selectedRegion='All';
  let selectedGender='all';
  const renderFilteredDoctors=()=>{
    const filtered=doctors.filter(doctor=>doctorInRegion(doctor,selectedRegion)&&(selectedGender==='all'||doctor.gender===selectedGender));
    const grid=document.getElementById('doctorGrid');
    grid.innerHTML=filtered.length?doctorCards(filtered):'<p class="availability-empty">No doctors match these filters.</p>';
    document.getElementById('availabilityResults').innerHTML='';
    populateAppointmentDoctorOptions(selectedGender,selectedRegion);
    bindDoctorCards();
    applyReveals();
  };
  document.getElementById('doctorFilters').addEventListener('click',e=>{
    const button=e.target.closest('.filter-btn');
    if(!button)return;
    document.querySelectorAll('#doctorFilters .filter-btn').forEach(b=>b.classList.toggle('active',b===button));
    selectedRegion=button.dataset.filter;
    renderFilteredDoctors();
  });
  document.getElementById('doctorGenderFilter').addEventListener('change',event=>{
    selectedGender=event.currentTarget.value;
    renderFilteredDoctors();
  });
  document.getElementById('checkAvailability').addEventListener('click',()=>{
    const date=document.getElementById('checkDate').value;
    const time=document.getElementById('checkTime').value;
    const results=document.getElementById('availabilityResults');
    if(!date||!time){showToast('Choose both a date and a time first.');return;}
    const matches=doctors.filter(doctor=>doctorIsAvailable(doctor,date,time)&&doctorInRegion(doctor,selectedRegion)&&(selectedGender==='all'||doctor.gender===selectedGender));
    results.innerHTML=matches.length?doctorCards(matches):'<p class="availability-empty">No listed clinic hours match that time. Try another date or time.</p>';
    bindDoctorCards();
    applyReveals();
  });
  document.getElementById('appointmentForm').addEventListener('submit',e=>{
    e.preventDefault();
    const form=e.currentTarget;
    const doctorIndex=Number(form.elements.doctor.value);
    const doctor=doctors[doctorIndex];
    const date=form.elements.date.value;
    const time=form.elements.time.value;
    if(!doctor||!doctorIsAvailable(doctor,date,time)){
      showToast('That doctor is not listed as available at the selected time. Please check the schedule matcher.');
      return;
    }
    const appointment={
      name:form.elements.name.value.trim(),
      doctorIndex,
      date,
      time,
      timestamp:appointmentTimestamp(date,time)
    };
    try {
      localStorage.setItem('bd-appointment',JSON.stringify(appointment));
    } catch(error) {
      console.error('Appointment request could not be saved:',error);
      showToast('Your browser could not save this request. Please try again or contact the clinic.');
      return;
    }
    document.getElementById('appointmentCountdown').innerHTML=countdownMarkup(appointment);
    startAppointmentCountdown(appointment);
    bindClearAppointment();
    showToast(`Request saved for ${doctor.name}. The clinic must confirm your appointment.`);
    form.reset();
  });
  populateAppointmentDoctorOptions(selectedGender,selectedRegion);
  bindDoctorCards();
  startSavedAppointmentCountdown();
}

function populateAppointmentDoctorOptions(gender,region){
  const select=document.getElementById('appointmentDoctor');
  if(!select)return;
  const previousValue=select.value;
  const availableDoctors=doctors.map((doctor,index)=>({doctor,index})).filter(({doctor})=>doctorInRegion(doctor,region)&&(gender==='all'||doctor.gender===gender));
  select.innerHTML=`<option value="">Select a doctor</option>${availableDoctors.map(({doctor,index})=>`<option value="${index}">${doctor.name} · ${doctor.specialty} · ${doctor.city}, ${doctor.country}</option>`).join('')}`;
  if(availableDoctors.some(({index})=>String(index)===previousValue))select.value=previousValue;
}

function bindDoctorCards(){
  document.querySelectorAll('.choose-doctor').forEach(button=>button.addEventListener('click',()=>{
    const index=Number(button.dataset.index);
    const select=document.getElementById('appointmentDoctor');
    if(select)select.value=String(index);
    const checkerDate=document.getElementById('checkDate').value;
    const checkerTime=document.getElementById('checkTime').value;
    if(checkerDate&&checkerTime&&doctorIsAvailable(doctors[index],checkerDate,checkerTime)){
      document.getElementById('appointmentDate').value=checkerDate;
      document.getElementById('appointmentTime').value=checkerTime;
    }
    document.querySelector('.booking-section').scrollIntoView({behavior:'smooth'});
  }));
  document.querySelectorAll('.doctor-rating').forEach(control=>control.addEventListener('click',e=>{
    const star=e.target.closest('.star');
    if(!star)return;
    const index=Number(control.dataset.index);
    const rating=Number(star.dataset.rating);
    try { localStorage.setItem(`bd-doctor-rating-${index}`,String(rating)); }
    catch(error) { console.error('Doctor rating could not be saved:',error);showToast('Your rating could not be saved in this browser.');return; }
    const stats=doctorRatingStats(doctors[index],index);
    control.querySelectorAll('.star').forEach(s=>s.classList.toggle('selected',Number(s.dataset.rating)<=rating));
    control.closest('.doctor-card').querySelector('.doctor-meta span:last-child').textContent=`★ ${stats.average.toFixed(1)} (${stats.count} reviews)`;
    showToast(`Thank you for rating ${doctors[index].name} ${rating} stars.`);
  }));
}

function doctorInRegion(doctor,region){
  if(region==='All')return true;
  const country=doctor.country;
  const europe=['United Kingdom','France','Italy','Switzerland','Spain','Denmark','Germany','Turkey'];
  const asia=['South Korea','India','Japan','United Arab Emirates','Pakistan','Singapore','Saudi Arabia'];
  if(region==='Pakistan')return country==='Pakistan';
  if(region==='Europe')return europe.includes(country);
  if(region==='Asia')return asia.includes(country);
  if(region==='North America')return ['United States','Canada','Mexico'].includes(country);
  if(region==='Other')return !europe.includes(country)&&!asia.includes(country)&&!['United States','Canada','Mexico'].includes(country);
  return country===region;
}

function localDateString(date){
  const year=date.getFullYear();
  const month=String(date.getMonth()+1).padStart(2,'0');
  const day=String(date.getDate()).padStart(2,'0');
  return `${year}-${month}-${day}`;
}

function doctorIsAvailable(doctor,dateValue,timeValue){
  if(!doctor||!dateValue||!timeValue)return false;
  const parts=dateValue.split('-').map(Number);
  const selectedDate=new Date(parts[0],parts[1]-1,parts[2],12);
  const weekday=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][selectedDate.getDay()];
  const worksDay=doctor.days.split(',').some(entry=>{
    const days=entry.trim().replace(/[–—]/g,'-').split('-').map(value=>value.trim());
    if(days.length===1)return days[0]===weekday;
    const start=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(days[0]);
    const end=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(days[1]);
    if(start<0||end<0)return false;
    let current=start;
    while(true){
      if(['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][current]===weekday)return true;
      if(current===end)return false;
      current=(current+1)%7;
    }
  });
  if(!worksDay)return false;
  const hours=doctor.hours.replace(/[–—]/g,'-').split('-');
  if(hours.length!==2)return false;
  const toMinutes=value=>{
    const match=value.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if(!match)return null;
    let hour=Number(match[1])%12;
    if(match[3].toUpperCase()==='PM')hour+=12;
    return hour*60+Number(match[2]);
  };
  const start=toMinutes(hours[0]);
  const end=toMinutes(hours[1]);
  const requested=timeValue.split(':').map(Number);
  if(start===null||end===null||requested.length!==2)return false;
  const requestedMinutes=requested[0]*60+requested[1];
  const target=appointmentTimestamp(dateValue,timeValue);
  return requestedMinutes>=start&&requestedMinutes<=end&&target>Date.now();
}

function doctorRatingStats(doctor,index){
  const count=Number(doctor.ratingCount)||34;
  const average=Number(doctor.rating)||4.8;
  const saved=Number(localStorage.getItem(`bd-doctor-rating-${index}`));
  if(!saved)return {average,count};
  return {average:((average*count)+saved)/(count+1),count:count+1};
}

function appointmentTimestamp(dateValue,timeValue){
  const date=dateValue.split('-').map(Number);
  const time=timeValue.split(':').map(Number);
  return new Date(date[0],date[1]-1,date[2],time[0],time[1]).getTime();
}

function getSavedAppointment(){
  try {
    const value=JSON.parse(localStorage.getItem('bd-appointment')||'null');
    return value&&doctors[value.doctorIndex]?value:null;
  } catch(error) {
    console.error('Saved appointment data could not be read:',error);
    return null;
  }
}

function countdownMarkup(appointment){
  const doctor=doctors[appointment.doctorIndex];
  return `<div class="countdown-card"><span class="tag">Saved in this browser · awaiting clinic confirmation</span><strong>Time until your requested visit</strong><div class="countdown" data-target="${appointment.timestamp}"><span><b>--</b><small>days</small></span><span><b>--</b><small>hours</small></span><span><b>--</b><small>minutes</small></span><span><b>--</b><small>seconds</small></span></div><p>${doctor?.name||'Your specialist'} · ${appointment.date} at ${appointment.time}</p><button class="clear-appointment" type="button">Clear this local request</button></div>`;
}

function startAppointmentCountdown(appointment){
  clearInterval(countdownInterval);
  const update=()=>{
    const display=document.querySelector('.countdown');
    if(!display)return;
    const remaining=Number(display.dataset.target)-Date.now();
    if(remaining<=0){
      display.innerHTML='<span class="countdown-passed">Requested appointment time has passed. Contact the clinic to confirm or reschedule.</span>';
      clearInterval(countdownInterval);
      return;
    }
    const values=[
      Math.floor(remaining/86400000),
      Math.floor((remaining%86400000)/3600000),
      Math.floor((remaining%3600000)/60000),
      Math.floor((remaining%60000)/1000)
    ];
    display.querySelectorAll('b').forEach((item,index)=>item.textContent=String(values[index]).padStart(2,'0'));
  };
  update();
  countdownInterval=setInterval(update,1000);
}

function startSavedAppointmentCountdown(){
  const appointment=getSavedAppointment();
  if(appointment&&document.querySelector('.countdown')){
    startAppointmentCountdown(appointment);
    bindClearAppointment();
  }
}

function bindClearAppointment(){
  const button=document.querySelector('.clear-appointment');
  if(!button)return;
  button.addEventListener('click',()=>{
    try { localStorage.removeItem('bd-appointment'); }
    catch(error) { console.error('Saved appointment could not be cleared:',error);showToast('This browser could not clear the saved request.');return; }
    clearInterval(countdownInterval);
    document.getElementById('appointmentCountdown').innerHTML='';
    showToast('Saved appointment request cleared from this browser.');
  });
}

function openContentDialog(title,content){
  const dialog=document.getElementById('contentDialog');
  document.getElementById('dialogBody').innerHTML=`<div class="eyebrow">Belleville Dental learning library</div><h2 id="dialogTitle">${title}</h2><div class="dialog-copy">${content}</div>`;
  if(typeof dialog.showModal==='function')dialog.showModal();
  else dialog.setAttribute('open','');
}

function applyReveals(){
  const elements=document.querySelectorAll('.section,.service-card,.content-card,.media-card,.topic-card,.research-gallery-item,.video-card,.doctor-card,.testimonial-card,.about-service');
  if(!('IntersectionObserver' in window)){
    elements.forEach(element=>element.classList.add('is-visible'));
    return;
  }
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  elements.forEach(element=>{
    element.classList.add('reveal');
    observer.observe(element);
  });
}

function bindEducationEvents(){
  document.getElementById('educationFilters').addEventListener('click',e=>{
    if(!e.target.matches('.filter-btn')) return;
    document.querySelectorAll('#educationFilters .filter-btn').forEach(b=>b.classList.remove('active'));
    e.target.classList.add('active');
    document.querySelectorAll('#educationGrid .content-card').forEach(card=>{
      card.style.display=e.target.dataset.filter==='All'||card.dataset.category===e.target.dataset.filter?'block':'none';
    });
  });
  document.querySelectorAll('.topic-open').forEach(button=>button.addEventListener('click',()=>{
    const topic=oralHealthTopics[Number(button.dataset.topic)];
    openContentDialog(topic.title,`<p>${topic.details}</p><div class="detail-callout"><strong>When to seek care</strong><p>${topic.seek}</p></div><p class="source-note">${topic.source}</p>`);
  }));
  document.querySelectorAll('#educationGrid .details-open').forEach(button=>button.addEventListener('click',()=>{
    const title=button.dataset.title;
    const resource=educationResources[title];
    if(!resource) throw new Error(`Missing education resource content for "${title}".`);
    const objectives=resource.objectives.map(item=>`<li>${item}</li>`).join('');
    const concepts=resource.concepts.map(item=>`<li>${item}</li>`).join('');
    openContentDialog(title,`<p>${resource.overview}</p><div class="detail-callout"><strong>Learning objectives</strong><ul>${objectives}</ul></div><h3>Core concepts</h3><ul>${concepts}</ul><p class="source-note">Further reading: ${resource.source}</p><p>This free resource supports learning and does not replace supervised training, current clinical protocols or individual medical advice.</p>`);
  }));
}

function bindResearchEvents(){
  document.querySelectorAll('.research-open').forEach(button=>button.addEventListener('click',()=>{
    const topic=researchTopics[Number(button.dataset.index)];
    openContentDialog(topic.title,`<span class="tag">${topic.category}</span><p>${topic.details}</p><div class="detail-callout"><strong>Key points</strong><ul>${topic.points.map(point=>`<li>${point}</li>`).join('')}</ul></div><p class="source-note">Source: ${topic.source}</p>`);
  }));
  document.querySelectorAll('.video-launch').forEach(button=>button.addEventListener('click',()=>{
    const video=researchVideos[Number(button.dataset.videoIndex)];
    const player=button.closest('.video-player-shell');
    player.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0" title="${video.title}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  }));
}

function bindProductEvents(){
  document.getElementById('cartButton').addEventListener('click',openCart);
  document.getElementById('productFilters').addEventListener('click',e=>{
    if(!e.target.matches('.filter-btn')) return;
    document.querySelectorAll('#productFilters .filter-btn').forEach(b=>b.classList.remove('active'));
    e.target.classList.add('active');
    document.querySelectorAll('#productGrid .product-card').forEach(card=>{
      card.style.display=e.target.dataset.filter==='All'||card.dataset.category===e.target.dataset.filter?'block':'none';
    });
  });
  document.querySelectorAll('.rating-control').forEach(control=>{
    control.addEventListener('click',e=>{
      if(!e.target.matches('.star')) return;
      const rating=Number(e.target.dataset.rating);
      control.querySelectorAll('.star').forEach(s=>s.classList.toggle('selected',Number(s.dataset.rating)<=rating));
      localStorage.setItem(`rating-${control.dataset.index}`,rating);
      showToast(`Thank you for rating this product ${rating} stars.`);
    });
  });
  document.querySelectorAll('.product-action').forEach(button=>button.addEventListener('click',()=>{
    if(button.disabled)return;
    addToCart(Number(button.dataset.index));
  }));
  updateCartButton();
}

function bindFaqEvents(){
  document.querySelectorAll('.faq-question').forEach(q=>q.addEventListener('click',()=>{
    const item=q.parentElement;
    item.classList.toggle('open');
    q.querySelector('span:last-child').textContent=item.classList.contains('open')?'−':'+';
  }));
}

function bindContactEvents(){
  document.getElementById('contactForm').addEventListener('submit',e=>{
    e.preventDefault();
    showToast('Your message has been prepared. Our team will respond soon.');
    e.target.reset();
  });
}

function showToast(message){
  const toast=document.getElementById('toast');
  toast.textContent=message;toast.classList.add('show');
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove('show'),3500);
}

function updateTicker(){
  const now=new Date();
  document.getElementById('tickerDate').textContent=now.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
  document.getElementById('tickerTime').textContent=now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
}

async function getLocation(){
  if(!navigator.geolocation){document.getElementById('tickerLocation').textContent='Location unavailable';return;}
  navigator.geolocation.getCurrentPosition(async pos=>{
    try {
      const {latitude,longitude}=pos.coords;
      const response=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`);
      const data=await response.json();
      const place=data.address?.city||data.address?.town||data.address?.county||'Your location';
      document.getElementById('tickerLocation').textContent=`${place}, ${data.address?.country||''}`;
    } catch { document.getElementById('tickerLocation').textContent='Location detected'; }
  },()=>{document.getElementById('tickerLocation').textContent='Location permission not enabled';},{maximumAge:300000,timeout:8000});
}

document.getElementById('navSitemapToggle').addEventListener('click',()=>{
  const menu=document.querySelector('.nav-sitemap');
  const button=document.getElementById('navSitemapToggle');
  const isOpen=menu.classList.toggle('open');
  button.setAttribute('aria-expanded',String(isOpen));
});

document.addEventListener('click',event=>{
  const menu=document.querySelector('.nav-sitemap');
  if(menu && !menu.contains(event.target)){
    menu.classList.remove('open');
    document.getElementById('navSitemapToggle').setAttribute('aria-expanded','false');
  }
});

const backToTopButton=document.getElementById('backToTop');
function updateBackToTopVisibility(){
  backToTopButton.classList.toggle('show',window.scrollY>320);
}
window.addEventListener('scroll',updateBackToTopVisibility,{passive:true});
backToTopButton.addEventListener('click',()=>{
  const behavior=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
  window.scrollTo({top:0,behavior});
});

document.getElementById('dialogClose').addEventListener('click',()=>{
  const dialog=document.getElementById('contentDialog');
  if(typeof dialog.close==='function')dialog.close();
  else dialog.removeAttribute('open');
});
document.getElementById('contentDialog').addEventListener('click',event=>{
  if(event.target!==event.currentTarget)return;
  const dialog=event.currentTarget;
  if(typeof dialog.close==='function')dialog.close();
  else dialog.removeAttribute('open');
});

window.addEventListener('hashchange',router);
window.addEventListener('DOMContentLoaded',async()=>{
  await loadData();
  router();
  let visits=1248;
  try {
    const savedVisits=Number(localStorage.getItem('bd-visitors'));
    visits=Number.isSafeInteger(savedVisits)&&savedVisits>=1248?savedVisits:1248;
    visits+=1;
    localStorage.setItem('bd-visitors',String(visits));
  } catch (error) {
    console.error('Visitor count could not be saved:',error);
  }
  const visitorCount=document.getElementById('visitorCount');
  visitorCount.textContent=visits.toLocaleString('en-US');
  visitorCount.closest('.visitor-count').setAttribute('aria-label',`${visits.toLocaleString('en-US')} visitors`);
  updateTicker();setInterval(updateTicker,1000);getLocation();
  setTimeout(()=>document.getElementById('pageLoader').classList.add('hide'),500);
});
