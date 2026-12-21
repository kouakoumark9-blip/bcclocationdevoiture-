/* Boutique : panier de location, commande via WhatsApp */
const CART_KEY='bcc_cart';
const fmt=n=>Number(n).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' ');
function cartGet(){try{return JSON.parse(localStorage.getItem(CART_KEY)||'[]').filter(x=>CARS.some(c=>c.id===x.id))}catch(e){return window.__cart||[]}}
function cartSet(a){window.__cart=a;try{localStorage.setItem(CART_KEY,JSON.stringify(a))}catch(e){}cartRender()}
function cartTotals(){const a=cartGet();let t=0,n=0;a.forEach(x=>{const c=CARS.find(k=>k.id===x.id);t+=c.daily*x.days;n++});return{t,n,a}}
function cartAdd(id){const a=cartGet();const x=a.find(k=>k.id===id);if(x){x.days=Math.min(x.days+1,60)}else a.push({id,days:1});cartSet(a);toast(CARS.find(c=>c.id===id).name+' ajouté au panier')}
function cartOpen(o){const d=document.getElementById('cart');if(!d)return;d.classList.toggle('open',o);document.body.classList.toggle('nosc',o)}
function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.innerHTML='<span></span><a href="#" id="toastgo">Voir le panier</a>';document.body.appendChild(t);t.querySelector('a').onclick=e=>{e.preventDefault();cartOpen(true);t.classList.remove('show')}}
 t.firstChild.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),3500)}
function cartMsg(){const{t,a}=cartTotals();const v=id=>(document.getElementById(id)||{}).value||'';const loc=(()=>{try{return sessionStorage.getItem('loc')||'Abidjan'}catch(e){return'Abidjan'}})();
 return 'Bonjour BCC, je souhaite passer commande :\n\n'+a.map(x=>{const c=CARS.find(k=>k.id===x.id);return '• '+c.name+' – '+x.days+' jour'+(x.days>1?'s':'')+' × AED '+fmt(c.daily)+' = AED '+fmt(c.daily*x.days)}).join('\n')+'\n\nTotal estimé : AED '+fmt(t)+'\n\nNom : '+v('ck-n')+'\nTéléphone : '+v('ck-c')+' '+v('ck-p')+'\nDébut de location : '+v('ck-d')+'\nLieu : '+loc}
function cartRender(){
 const{t,n,a}=cartTotals();
 document.querySelectorAll('.cartn').forEach(e=>{e.textContent=n;e.style.display=n?'grid':'none'});
 const b=document.getElementById('cartbody'),f=document.getElementById('cartfoot'),h=document.getElementById('carth');if(!b)return;
 h.textContent='Mon panier'+(n?' ('+n+')':'');
 if(!n){b.innerHTML='<div class="cempty"><svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 8H6.2"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><h4>Votre panier est vide</h4><p>Ajoutez une voiture depuis la collection pour préparer votre commande.</p><a class="btn" href="index.html#cars" data-close>Voir la collection</a></div>';f.style.display='none';return}
 f.style.display='block';
 b.innerHTML=a.map(x=>{const c=CARS.find(k=>k.id===x.id);return `<div class="citem"><img src="${imgUrl(c.img)}" alt=""><div class="ci"><b>${c.name}</b><small>AED ${fmt(c.daily)} / jour</small>
  <div class="cq"><button data-dec="${c.id}" aria-label="Moins">−</button><span>${x.days} jour${x.days>1?'s':''}</span><button data-inc="${c.id}" aria-label="Plus">+</button></div></div>
  <div class="cr"><b>AED ${fmt(c.daily*x.days)}</b><button class="crm" data-rm="${c.id}" aria-label="Retirer">Retirer</button></div></div>`}).join('');
 document.getElementById('ctotal').textContent='AED '+fmt(t);
 cartLink();
}
function cartValid(){const g=id=>document.getElementById(id);const ok=g('ck-n').value.trim().length>1&&/^\d{8,14}$/.test(g('ck-p').value.replace(/[\s.-]/g,''))&&g('ck-d').value;return !!ok}
function cartLink(){const l=document.getElementById('cartgo');if(l)l.href='https://wa.me/'+BRAND.wa+'?text='+encodeURIComponent(cartMsg())}
function initCart(){
 if(document.getElementById('cart'))return;
 const d=document.createElement('div');d.id='cart';d.innerHTML=`<div class="cbg" data-close></div><aside class="cpanel" role="dialog" aria-label="Panier"><div class="cheadr"><h3 id="carth">Mon panier</h3><button class="cx" data-close aria-label="Fermer">×</button></div>
 <div class="cbody" id="cartbody"></div>
 <div class="cfoot" id="cartfoot"><div class="ctot"><span>Total estimé</span><b id="ctotal"></b></div>
 <form class="ckf" id="ckf" novalidate><input id="ck-n" placeholder="Nom complet" autocomplete="name"><div class="ckr"><select id="ck-c"><option value="+225">+225 CI</option><option value="+33">+33 FR</option><option value="+44">+44 UK</option><option value="+1">+1 US</option></select><input id="ck-p" type="tel" placeholder="Numéro WhatsApp" autocomplete="tel"></div><label>Début de la location<input id="ck-d" type="date"></label></form>
 <p class="cerr" id="cerr"></p>
 <a class="cgo" id="cartgo" target="_blank" rel="noopener" href="#">Commander sur WhatsApp</a>
 <button class="cclear" id="cclear">Vider le panier</button>
 <ul class="ctrust"><li>Sans caution pour la plupart des clients</li><li>Confirmation de disponibilité et du tarif par WhatsApp</li><li>Paiement à la remise du véhicule</li></ul></div></aside>`;
 document.body.appendChild(d);
 const dt=document.getElementById('ck-d');dt.min=new Date().toISOString().slice(0,10);
 d.addEventListener('click',e=>{const t=e.target.closest('[data-close],[data-inc],[data-dec],[data-rm]');if(!t)return;
  if(t.hasAttribute('data-close')){cartOpen(false);return}
  const a=cartGet();const id=t.dataset.inc||t.dataset.dec||t.dataset.rm;const x=a.find(k=>k.id===id);if(!x)return;
  if(t.dataset.inc)x.days=Math.min(x.days+1,60);else if(t.dataset.dec)x.days=Math.max(1,x.days-1);else a.splice(a.indexOf(x),1);cartSet(a)});
 d.addEventListener('input',cartLink);
 document.getElementById('cclear').onclick=()=>cartSet([]);
 document.getElementById('cartgo').addEventListener('click',e=>{const er=document.getElementById('cerr');if(!cartValid()){e.preventDefault();er.textContent='Renseignez votre nom, un numéro valide et la date de début.';return}er.textContent=''});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')cartOpen(false)});
 document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){e.preventDefault();cartAdd(a.dataset.add)}const o=e.target.closest('#cartbtn,.opencart');if(o){e.preventDefault();cartOpen(true)}});
 cartRender();
}
