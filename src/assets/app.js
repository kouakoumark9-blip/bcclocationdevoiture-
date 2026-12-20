/* ---------- DATA ---------- */
const BRAND = {name:'BCC', tag:'Business Car Company', phone:'+225 07 01 31 10 10', wa:'2250701311010'};
const BRANDS = ['Ferrari','Lamborghini','Mclaren','Rolls Royce','Porsche','Mercedes','Land Rover','Bentley','Audi','BMW','Chevrolet','Jetour','Nissan','GMC','Ram','Mini cooper','Infiniti','Fiat','Cadillac','Volkswagen'];
const TYPES = ['Toutes les voitures','Voitures de luxe','Voitures de sport','Voitures exotiques','Cabriolets','SUV','Voitures économiques'];
const CARS = [
 {id:'ferrari-sf90',name:'Ferrari SF 90',brand:'Ferrari',type:'Voitures exotiques',img:'ferrari-sf90',ribbon:1,daily:3999,seats:2,doors:2,engine:'V8 Hybride',zero:'2.5',drive:'AWD',km:250,lug:1,colorName:'Rouge'},
 {id:'lambo-sto',name:'Lamborghini Huracan STO',brand:'Lamborghini',type:'Voitures exotiques',img:'lambo-sto',ribbon:1,daily:2999,seats:2,doors:2,engine:'V10',zero:'3.0',drive:'RWD',km:250,lug:1,colorName:'Bleu'},
 {id:'mclaren-artura',name:'Mclaren Artura Orange',brand:'Mclaren',type:'Voitures de sport',img:'mclaren-artura',ribbon:1,daily:2199,seats:2,doors:2,engine:'V6 Hybride',zero:'3.0',drive:'RWD',km:250,lug:1,colorName:'Orange'},
 {id:'cullinan-mansory',name:'Rolls Royce Cullinan Mansory Kit',brand:'Rolls Royce',type:'Voitures de luxe',img:'cullinan-mansory',daily:3499,seats:5,doors:4,engine:'V12',zero:'5.2',drive:'AWD',km:250,lug:2,colorName:'Gris',thumbs:['cm-t0','cm-t1','cm-t2','cm-t3','cm-t4']},
 {id:'urus',name:'Lamborghini Urus',brand:'Lamborghini',type:'SUV',img:'urus',daily:1799,seats:5,doors:5,engine:'V8 Biturbo',zero:'3.6',drive:'AWD',km:250,lug:3,colorName:'Violet'},
 {id:'cullinan',name:'Rolls Royce Cullinan',brand:'Rolls Royce',type:'Voitures de luxe',img:'cullinan',daily:2699,seats:5,doors:4,engine:'V12',zero:'5.2',drive:'AWD',km:250,lug:2,colorName:'Argent'},
 {id:'g63',name:'Mercedes G63 AMG',brand:'Mercedes',type:'SUV',img:'g63',daily:1299,seats:5,doors:5,engine:'V8 Biturbo',zero:'4.5',drive:'AWD',km:250,lug:3,colorName:'Blanc'},
 {id:'rr',name:'Range Rover Vogue',brand:'Land Rover',type:'SUV',img:'rr',daily:899,seats:5,doors:5,engine:'V8',zero:'5.4',drive:'AWD',km:250,lug:3,colorName:'Or'}
];
const slug=b=>b.toLowerCase().replace(/ /g,'-');
const imgUrl=n=>`assets/img/${n}.jpg`;
const FAQ = [
 ['Faut-il une caution pour louer un véhicule ?','Non. La plupart de nos voitures sont disponibles sans caution pour les clients de 24 ans et plus. Les clients de 18 à 23 ans versent une caution remboursable.'],
 ['Quels documents sont nécessaires ?','Touristes : passeport, permis de conduire de votre pays et permis de conduire international. Résidents : permis des Émirats et Emirates ID.'],
 ['Livrez-vous le véhicule ?','Oui. Nous livrons et récupérons le véhicule partout à Abidjan (100 AED l\'aller-retour) et dans tous les Émirats sur demande.'],
 ['Quelle est la limite de kilométrage ?','250 km par jour sur la plupart des véhicules. Les kilomètres supplémentaires sont facturés 25 AED/km.'],
 ['Quels moyens de paiement acceptez-vous ?','Carte bancaire, espèces et cryptomonnaies.']
];

/* ---------- SVG HELPERS ---------- */
function shade(hex,p){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(v+(p<0?v*p:(255-v)*p))));return `rgb(${f(r)},${f(g)},${f(b)})`}
function carSVG(color='#888',opts={}){
 const id='g'+Math.random().toString(36).slice(2,7);const brake=opts.brake||'#e6b800';
 return `<svg viewBox="0 0 900 340" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
 <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(color,.35)}"/><stop offset=".5" stop-color="${color}"/><stop offset="1" stop-color="${shade(color,-.55)}"/></linearGradient>
 <radialGradient id="${id}w"><stop offset="0" stop-color="#555"/><stop offset=".6" stop-color="#222"/><stop offset="1" stop-color="#050505"/></radialGradient></defs>
 <ellipse cx="450" cy="300" rx="400" ry="16" fill="#000" opacity=".45"/>
 <path d="M40 230 C40 205 80 195 150 185 L300 150 C340 112 400 88 470 88 L600 90 C660 96 700 130 735 150 C805 160 860 175 868 205 L870 245 L830 262 L70 262 L40 245Z" fill="url(#${id})"/>
 <path d="M318 150 C355 118 410 100 470 100 L590 102 C640 108 668 130 695 150Z" fill="#0d1218" opacity=".92"/>
 <path d="M470 100 L478 150" stroke="${shade(color,-.4)}" stroke-width="5"/>
 <path d="M150 190 L420 185 L840 205" stroke="${shade(color,.5)}" stroke-width="2" fill="none" opacity=".6"/>
 <rect x="52" y="215" width="70" height="14" rx="7" fill="#fff" opacity=".85"/>
 <rect x="850" y="214" width="16" height="20" rx="6" fill="#ffefe0" opacity=".9"/>
 ${[210,700].map(x=>`<g><circle cx="${x}" cy="258" r="62" fill="url(#${id}w)"/><circle cx="${x}" cy="258" r="42" fill="#bbb"/><circle cx="${x}" cy="258" r="34" fill="#222"/><path d="M${x-14} 270 a24 24 0 0 0 34 -30 l-14 14z" fill="${brake}"/>${[0,72,144,216,288].map(a=>`<path d="M${x} 258 L${x+Math.cos(a*Math.PI/180)*40} ${258+Math.sin(a*Math.PI/180)*40}" stroke="#d0d0d0" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle cx="${x}" cy="258" r="7" fill="#999"/></g>`).join('')}
 </svg>`}
function logoSVG(){return `<img src="assets/logo.png" alt="BCC Business Car Company">`}
const ic={wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14c-.2.6-1.300 1.200-1.800 1.200-.5.1-1 .2-3.300-.7-2.800-1.100-4.500-3.900-4.700-4.100-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.9 2.100c.1.2.1.400 0 .5l-.4.600-.5.500c-.2.200-.3.300-.1.700.2.300.8 1.300 1.700 2.100 1.100 1 2 1.300 2.300 1.400.3.200.5.100.7-.1l.9-1c.2-.3.400-.2.700-.1l2 1c.3.1.5.200.6.300.1.200.1.800-.1 1.400z"/></svg>',
 ph:'<svg viewBox="0 0 24 24"><path d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200c.3-.3.700-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .7-.2 1z"/></svg>'};

/* ---------- LAYOUT ---------- */
const I18N={en:{types:'Types de voitures',brands:'Marques',monthly:'Location mensuelle',prices:'Tarifs',about:'À propos',faq:'FAQ',contacts:'Contact',book:'Réserver'}};
let LANG='en';
const PRESTA=['Location de voitures VIP','Vente de voitures','Gestion de mission officielle et privée','Conciergerie','Gestion de flotte automobile','Mise à disposition de chauffeurs pro'];
function header(active){const t=I18N[LANG];
 return `<header><div class="nav">
 <a class="logo" href="index.html">${logoSVG()}</a>
 <nav class="menu" id="menu"><button class="mclose" id="mclose" aria-label="Fermer">×</button>
  <div class="mob"><a href="index.html">Accueil</a></div>
  <div class="${active=='types'?'active':''}"><a href="index.html#cars">${t.types}</a><div class="drop">${TYPES.map(x=>`<a href="index.html#cars" data-type="${x}">${x}</a>`).join('')}</div></div>
  <div><a href="index.html#brands">${t.brands}</a><div class="drop brands">${BRANDS.map(b=>`<a href="index.html#cars" data-brand="${b}"><img class="bl" src="assets/logos/dd-${slug(b)}.png" alt="">${b}</a>`).join('')}</div></div>
  <div><a href="index.html#services">Prestations</a><div class="drop svcdrop">${PRESTA.map(x=>`<a href="https://wa.me/${BRAND.wa}?text=${encodeURIComponent('Bonjour BCC, je souhaite : '+x)}" target="_blank" rel="noopener">${x}</a>`).join('')}</div></div>
  <div><a href="index.html#cars">${t.prices}</a></div>
  <div><a href="index.html#about">${t.about}</a></div>
  <div><a href="index.html#faq">${t.faq}</a></div>
  <div><a href="#contact">${t.contacts}</a></div>
 <a class="mphone" href="tel:${BRAND.phone.replace(/\s/g,'')}">${BRAND.phone}</a></nav>
 <div class="right"><div class="social"><a href="#top" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.700l.5-3.300h-3.200V8.600c0-.9.4-1.700 1.800-1.700h1.500V4.100S15.500 3.900 14.300 3.900c-2.500 0-4.100 1.500-4.100 4.200v2.600H7.500V14h2.700v8z"/></svg></a><a href="#top" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm5 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.800-3.200a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg></a><a href="#top" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M16.600 3c.3 2.300 1.700 3.800 3.900 3.900v2.800c-1.400.1-2.700-.3-3.900-1.100v6.200c0 5.200-5.600 6.900-8.400 3.700-1.900-2.200-1.300-6.100 2.100-7.200.5-.2 1.100-.2 1.600-.2v3c-.2 0-.5-.1-.8-.1-1.700.1-2.600 1.600-2.100 2.900.6 1.500 2.500 1.600 3.300.3.200-.3.300-.7.300-1.100V3z"/></svg></a></div>
 <a class="btn" href="index.html#book">${t.book} →</a><button class="burger" id="burger">☰</button></div></div></header>`}
function footer(){return `<footer id="contact"><div class="container"><div class="fcols">
 <div class="fcol fbrand"><a class="logo" href="index.html#top">${logoSVG()}</a></div>
 <div class="fcol"><h5>Suivez-nous</h5><div class="fsocial"><a href="#top" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.700l.5-3.300h-3.200V8.600c0-.9.4-1.700 1.800-1.700h1.500V4.100S15.500 3.900 14.300 3.900c-2.500 0-4.100 1.500-4.100 4.200v2.600H7.500V14h2.700v8z"/></svg></a><a href="#top" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm5 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.800-3.200a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg></a><a href="#top" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M6.940 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.480H3V21h4V8.480zm6.320 0H9.340V21h3.940v-6.570c0-3.660 4.770-4 4.770 0V21H22v-7.930c0-6.170-7.060-5.940-8.720-2.910l.04-1.680z"/></svg></a><a href="#top" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M16.600 3c.3 2.300 1.700 3.800 3.900 3.900v2.800c-1.400.1-2.700-.3-3.900-1.100v6.200c0 5.200-5.600 6.900-8.400 3.700-1.900-2.200-1.300-6.100 2.100-7.200.5-.2 1.100-.2 1.600-.2v3c-.2 0-.5-.1-.8-.1-1.700.1-2.600 1.600-2.100 2.900.6 1.500 2.500 1.600 3.300.3.200-.3.300-.7.300-1.100V3z"/></svg></a><a href="#top" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4a2.500 2.500 0 0 0-1.800 1.800C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/></svg></a></div></div>
 <div class="fcol"><h5>Newsletter</h5><form class="nl" id="nlf" novalidate><input type="email" id="nlm" placeholder="Votre adresse e-mail" aria-label="Adresse e-mail" required><a class="nlb" id="nlb" href="#" target="_blank" aria-label="S'inscrire"><svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.500 2L12 12.800 19.500 7zM4 9.200V17h16V9.200l-8 6.200z"/></svg></a></form><p class="nlmsg" id="nlmsg"></p></div>
 <div class="fcol flegal"><p class="fl"><a href="index.html#faq">Confidentialité</a> <span>|</span> <a href="index.html#faq">FAQ</a></p><p>&copy; ${new Date().getFullYear()} <b>${BRAND.name} ${BRAND.tag}</b>. Tous droits réservés.</p><p>Abidjan, Côte d'Ivoire</p></div></div></div></footer>
 <div class="mbar"><a class="mb-w" href="https://wa.me/${BRAND.wa}" target="_blank">${ic.wa.replace('<svg','<svg width="18" height="18" fill="#fff"')} WhatsApp</a><a class="mb-p" href="tel:${BRAND.phone.replace(/\s/g,'')}">${ic.ph.replace('<svg','<svg width="18" height="18" fill="#0a0a0a"')} Appeler</a></div>
 <a class="totop" id="totop" href="#top" aria-label="Haut de page">&#8963;</a>
 <div class="float"><a class="w" href="https://wa.me/${BRAND.wa}" target="_blank" aria-label="WhatsApp">${ic.wa}</a><a class="p" href="tel:${BRAND.phone.replace(/\s/g,'')}" aria-label="Appeler">${ic.ph}</a></div>
 <div class="cookie" id="cookie"><p>Nous utilisons des cookies pour améliorer votre expérience sur notre site.</p><button id="ck-ok">Accepter</button><button id="ck-no" class="ghost">Refuser</button></div>`}
function mount(active){
 try{if(!localStorage.getItem('ck'))setTimeout(()=>{const c=document.getElementById('cookie');if(c){c.classList.add('show');['ck-ok','ck-no'].forEach(i=>document.getElementById(i).onclick=()=>{try{localStorage.setItem('ck','1')}catch(e){}c.classList.remove('show')})}},800)}catch(e){}
 document.body.insertAdjacentHTML('afterbegin',header(active));
 document.body.insertAdjacentHTML('beforeend',footer());
 document.body.classList.toggle('rtl',LANG=='ar');document.documentElement.lang=LANG;document.documentElement.dir=LANG=='ar'?'rtl':'ltr';
 const mc=document.getElementById('mclose');if(mc)mc.onclick=()=>document.getElementById('menu').classList.remove('open');document.querySelectorAll('header a[href*="#"], footer a[href*="#"]').forEach(l=>l.addEventListener('click',()=>{const m=document.getElementById('menu');if(m)m.classList.remove('open');const id=l.getAttribute('href').split('#')[1];setTimeout(()=>{const el=id&&document.getElementById(id);if(el&&el.offsetParent!==null)el.scrollIntoView({behavior:'smooth'})},60)}));
 const nm=document.getElementById('nlm'),nb=document.getElementById('nlb'),ng=document.getElementById('nlmsg');
 if(nm){const ok=()=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(nm.value.trim());const up=()=>{nb.href='https://wa.me/'+BRAND.wa+'?text='+encodeURIComponent('Bonjour, je souhaite m\'inscrire à la newsletter BCC avec l\'adresse : '+nm.value.trim())};nm.addEventListener('input',up);up();
  nb.addEventListener('click',e=>{if(!ok()){e.preventDefault();ng.style.color='#ff8a80';ng.textContent='Veuillez saisir une adresse e-mail valide.';return}ng.style.color='#8be28b';ng.textContent='Merci ! Confirmez votre inscription dans WhatsApp.'});
  document.getElementById('nlf').addEventListener('submit',e=>{e.preventDefault();nb.click()})}
 const tt=document.getElementById('totop');if(tt){const f=()=>tt.classList.toggle('show',scrollY>500);addEventListener('scroll',f);f();tt.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})})}
 const hd=document.querySelector('header');if(hd){const hs=()=>hd.classList.toggle('scrolled',scrollY>20);addEventListener('scroll',hs,{passive:true});hs()}
 const bg=document.getElementById('burger');if(bg)bg.onclick=()=>document.getElementById('menu').classList.toggle('open');
 document.querySelectorAll('[data-type],[data-brand]').forEach(a=>a.addEventListener('click',()=>{sessionStorage.setItem('filter',JSON.stringify({type:a.dataset.type,brand:a.dataset.brand}));if(window.applyFilter)applyFilter()}));
}
function carCard(c){
 return `<article class="card"><a class="img" href="car.html?id=${c.id}"><img src="${imgUrl(c.img)}" alt="${c.name}" loading="lazy"></a>
 <h3>${c.name}</h3><div class="prices"><div><small>Journalier</small><b>AED ${c.daily}</b></div><div><small>Hebdomadaire</small><b>Sur demande</b></div><div><small>Mensuel</small><b>Sur demande</b></div></div>
 <div class="actions"><a class="wa" href="https://wa.me/${BRAND.wa}?text=${encodeURIComponent('Je souhaite louer '+c.name)}" target="_blank">${ic.wa.replace('<svg','<svg width="13" height="13" fill="#fff"')} WhatsApp</a><a href="car.html?id=${c.id}#book">Réserver</a><a href="car.html?id=${c.id}">Voir plus</a></div></article>`}
