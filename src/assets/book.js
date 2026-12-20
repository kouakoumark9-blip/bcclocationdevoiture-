/* shared booking form */
function bookingForm(sel,carName){
 const el=document.querySelector(sel);if(!el)return;
 const names=CARS.map(c=>c.name);
 el.innerHTML=`<h4>RÉSERVER</h4><form><input name="n" placeholder="Nom complet" required autocomplete="name"><input name="m" type="email" placeholder="E-mail" required autocomplete="email">
 <select name="t" aria-label="Voiture">${names.map(x=>`<option ${x==carName?'selected':''}>${x}</option>`).join('')}</select>
 <div class="row"><select name="c" aria-label="Indicatif"><option value="+225">+225 CI</option><option value="+33">+33 FR</option><option value="+44">+44 UK</option><option value="+1">+1 US</option></select><input name="p" type="tel" inputmode="tel" placeholder="Numéro WhatsApp" required pattern="[0-9 ]{8,14}" title="Entrez un numéro valide (8 à 14 chiffres)"></div>
 <div class="row"><input name="s" type="text" placeholder="Date de début" required onfocus="this.type='date';this.min=new Date().toISOString().slice(0,10)"><input name="e" type="text" placeholder="Date de fin" required onfocus="this.type='date';this.min=new Date().toISOString().slice(0,10)"></div>
 <button type="submit">Réserver</button><p class="bk-msg" role="status" style="text-align:center;margin-top:14px;font-size:13px;color:#ddd"></p></form>`;
 const f=el.querySelector('form'),msg=f.querySelector('.bk-msg');
 f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));
  if(d.s&&d.e&&d.e<d.s){msg.style.color='#ff8a80';msg.textContent='La date de fin doit être après la date de début.';return}
  const days=Math.max(1,Math.round((new Date(d.e)-new Date(d.s))/864e5));
  const text=`Demande de réservation - ${d.t}\nNom : ${d.n}\nE-mail : ${d.m}\nTéléphone : ${d.c} ${d.p.trim()}\nDu : ${d.s} au : ${d.e} (${days} jour${days>1?'s':''})\nLieu : ${(()=>{try{return sessionStorage.getItem('loc')}catch(x){return null}})()||'Abidjan'}`;
  msg.style.color='#8be28b';msg.textContent='Votre demande est prête : elle s\'ouvre dans WhatsApp.';
  window.open('https://wa.me/'+BRAND.wa+'?text='+encodeURIComponent(text),'_blank');};
}
bookingForm('#bookbox');
