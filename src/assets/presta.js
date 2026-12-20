/* Pages Prestations BCC */
const PRESTAS=[
{id:'location-vip',name:'Location de voitures VIP',img:'cullinan',
 tag:'Le prestige, à la demande',
 intro:"Une flotte de véhicules de luxe et de sport, livrés propres, assurés et prêts à partir, pour vos déplacements d'affaires, vos événements et vos moments importants à Abidjan.",
 points:['Véhicules de prestige entretenus et contrôlés avant chaque remise','Location à la journée, à la semaine ou au mois','Sans caution pour la majorité des clients','Livraison et récupération à l\'adresse de votre choix','Option chauffeur professionnel sur demande'],
 steps:[['Choisissez','Parcourez la collection et sélectionnez le véhicule qui vous convient.'],['Contactez-nous','Envoyez votre demande par WhatsApp avec vos dates et votre lieu.'],['Confirmation','Nous confirmons la disponibilité, le tarif et les conditions.'],['Remise des clés','Le véhicule vous est livré, prêt à rouler.']],
 faq:[['Faut-il verser une caution ?','Pas pour la plupart des clients. Les conditions précises vous sont communiquées avant la confirmation.'],['Puis-je louer avec chauffeur ?','Oui, nos chauffeurs professionnels sont disponibles sur demande.'],['Comment réserver ?','Par WhatsApp ou par téléphone au '+'+225 07 01 31 10 10'+', ou via le formulaire de réservation du site.']],fleet:true},
{id:'vente-voitures',name:'Vente de voitures',img:'urus',
 tag:'Acheter en toute confiance',
 intro:"BCC vous accompagne dans l'achat d'un véhicule neuf ou d'occasion : recherche, vérification, négociation et formalités, pour un achat sûr et transparent.",
 points:['Recherche du véhicule selon votre budget et vos critères','Vérification de l\'état et de l\'historique du véhicule','Aide à la négociation et au contrôle des documents','Accompagnement pour les formalités administratives','Conseils personnalisés avant et après l\'achat'],
 steps:[['Votre besoin','Vous nous décrivez le modèle, le budget et l\'usage souhaités.'],['Sélection','Nous vous présentons une sélection de véhicules vérifiés.'],['Contrôle','Nous contrôlons l\'état, les documents et l\'historique.'],['Finalisation','Nous vous accompagnons jusqu\'à la remise des clés.']],
 faq:[['Vendez-vous des véhicules neufs et d\'occasion ?','Oui, selon vos besoins et votre budget. Contactez-nous pour connaître les véhicules disponibles.'],['Les véhicules sont-ils vérifiés ?','Chaque véhicule proposé fait l\'objet d\'un contrôle avant présentation.'],['Puis-je vendre mon véhicule ?','Contactez-nous : nous étudierons votre demande.']]},
{id:'mission-officielle-privee',name:'Gestion de mission officielle et privée',img:'g63',
 tag:'Des déplacements maîtrisés de bout en bout',
 intro:"Délégations, séminaires, visites officielles ou déplacements privés : nous organisons et coordonnons la logistique de vos missions, avec discrétion et ponctualité.",
 points:['Organisation complète des déplacements de délégations','Planification des itinéraires et des horaires','Véhicules et chauffeurs adaptés à chaque mission','Accueil et transferts aéroport','Interlocuteur unique et suivi en temps réel'],
 steps:[['Cadrage','Nous définissons ensemble le programme, les lieux et les horaires.'],['Organisation','Nous mobilisons véhicules, chauffeurs et coordination.'],['Exécution','Un responsable suit la mission du début à la fin.'],['Bilan','Nous restons disponibles pour ajuster vos prochaines missions.']],
 faq:[['Pour quel type de mission ?','Missions officielles, institutionnelles, d\'entreprise ou privées.'],['La discrétion est-elle garantie ?','Oui. Nos équipes sont formées à la confidentialité et au protocole.'],['Quels délais prévoir ?','Contactez-nous le plus tôt possible ; nous traitons aussi les demandes urgentes selon disponibilité.']]},
{id:'conciergerie',name:'Conciergerie',img:'mclaren-artura',
 tag:'Un service sur mesure',
 intro:"Notre service de conciergerie prend en charge vos demandes du quotidien et vos besoins exceptionnels, pour que vous puissiez vous concentrer sur l'essentiel.",
 points:['Transferts aéroport et accueil des visiteurs','Réservation de restaurants, hôtels et événements','Livraison et récupération de véhicules','Démarches et courses sur demande','Assistance dédiée par WhatsApp'],
 steps:[['Votre demande','Décrivez-nous votre besoin par WhatsApp ou par téléphone.'],['Prise en charge','Un conseiller est désigné et vous confirme les modalités.'],['Réalisation','Nous nous occupons de tout et vous tenons informé.'],['Suivi','Vous validez le résultat et nous restons à votre écoute.']],
 faq:[['Quels services propose la conciergerie ?','Tout ce qui facilite votre mobilité et votre séjour à Abidjan. Demandez-nous, nous étudions chaque besoin.'],['Est-ce réservé aux clients locataires ?','Non, le service est ouvert à tous sur demande.'],['Comment est facturé le service ?','Un devis vous est communiqué avant toute prestation.']]},
{id:'gestion-flotte',name:'Gestion de flotte automobile',img:'rr',
 tag:'Optimisez votre parc',
 intro:"Entreprises et institutions : confiez-nous la gestion de votre parc automobile pour réduire vos coûts, garantir la disponibilité de vos véhicules et gagner en sérénité.",
 points:['Audit et optimisation de votre parc existant','Suivi de l\'entretien, des assurances et des contrôles','Mise à disposition de véhicules en location longue durée','Gestion des sinistres et des démarches administratives','Reporting régulier sur les coûts et l\'utilisation'],
 steps:[['Audit','Nous analysons votre parc, vos usages et vos coûts.'],['Plan d\'action','Nous proposons un plan de gestion adapté à vos besoins.'],['Mise en œuvre','Nous prenons en charge l\'entretien et le suivi quotidien.'],['Pilotage','Vous recevez des rapports clairs pour décider.']],
 faq:[['Pour quelles entreprises ?','PME, grandes entreprises, ONG, institutions : de quelques véhicules à des parcs plus importants.'],['Peut-on compléter notre parc avec vos véhicules ?','Oui, en location courte ou longue durée selon vos besoins.'],['Comment obtenir une proposition ?','Contactez-nous avec la taille de votre parc : nous préparons une offre.']]},
{id:'chauffeurs-pro',name:'Mise à disposition de chauffeurs pro',img:'cullinan-mansory',
 tag:'Un chauffeur, une exigence',
 intro:"Des chauffeurs professionnels, courtois et expérimentés, pour vos déplacements quotidiens, vos événements et la conduite de vos invités.",
 points:['Chauffeurs expérimentés, ponctuels et discrets','Parfaite connaissance d\'Abidjan et de ses environs','Mise à disposition à l\'heure, à la journée ou au mois','Avec nos véhicules ou avec les vôtres','Tenue soignée et service irréprochable'],
 steps:[['Votre besoin','Durée, horaires et type de déplacement.'],['Sélection','Nous vous affectons un chauffeur adapté.'],['Service','Le chauffeur est à votre disposition au lieu convenu.'],['Continuité','Remplacement assuré en cas d\'imprévu.']],
 faq:[['Les chauffeurs sont-ils sélectionnés ?','Oui, après vérification de leurs références et de leur permis.'],['Puis-je réserver pour une journée ?','Oui, à l\'heure, à la journée ou au mois.'],['Le véhicule est-il inclus ?','Au choix : l\'un de nos véhicules, ou le vôtre.']]}
];
function prestaLink(id){return 'prestation.html?s='+id}
function renderPresta(id){
 const p=PRESTAS.find(x=>x.id===id)||PRESTAS[0];
 document.title=p.name+' à Abidjan | BCC Business Car Company';
 const msg=encodeURIComponent('Bonjour BCC, je souhaite : '+p.name);
 const others=PRESTAS.filter(x=>x.id!==p.id);
 document.getElementById('root').innerHTML=`
 <div class="crumb"><a href="index.html">Accueil</a> / <a href="index.html#prestations">Prestations</a> / ${p.name}</div>
 <section class="ph"><div class="ph-t"><div class="eyebrow">${p.tag}</div><h1>${p.name}</h1><p>${p.intro}</p>
  <div class="ph-b"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${BRAND.wa}?text=${msg}">Demander sur WhatsApp</a><a class="btn o" href="tel:${BRAND.phone.replace(/\s/g,'')}">Appeler ${BRAND.phone}</a></div></div>
  <div class="ph-i"><img src="${imgUrl(p.img)}" alt="${p.name}"></div></section>
 <section class="pb"><h2 class="ptitle">Ce que comprend <span>le service</span></h2><ul class="ptick">${p.points.map(x=>`<li>${x}</li>`).join('')}</ul></section>
 <section class="pb"><h2 class="ptitle">Comment <span>ça marche</span></h2><div class="psteps">${p.steps.map((s,i)=>`<div><i>${i+1}</i><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('')}</div></section>
 <section class="pb"><h2 class="ptitle">Pourquoi <span>BCC</span></h2><div class="pwhy"><div><h4>Professionnalisme</h4><p>Des équipes expérimentées et un service irréprochable.</p></div><div><h4>Réactivité</h4><p>Une réponse rapide par WhatsApp ou téléphone.</p></div><div><h4>Sur mesure</h4><p>Chaque prestation est adaptée à votre besoin.</p></div></div></section>
 ${p.fleet?'<section class="pb"><h2 class="ptitle">Notre <span>collection</span></h2><div class="grid" id="pfleet"></div></section>':''}
 <section class="pb"><h2 class="ptitle">Questions <span>fréquentes</span></h2><div class="pfaq">${p.faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></section>
 <section class="pcta"><h2>Parlons de votre besoin</h2><p>Un conseiller BCC vous répond rapidement et vous remet une proposition adaptée.</p><a class="ctabtn" target="_blank" rel="noopener" href="https://wa.me/${BRAND.wa}?text=${msg}">Contacter sur WhatsApp</a></section>
 <section class="pb"><h2 class="ptitle">Nos autres <span>prestations</span></h2><div class="pother">${others.map(o=>`<a href="${prestaLink(o.id)}"><b>${o.name}</b><small>${o.tag}</small><em>Découvrir →</em></a>`).join('')}</div></section>`;
 if(p.fleet){const g=document.getElementById('pfleet');if(g&&typeof carCard==='function')g.innerHTML=CARS.slice(0,6).map(carCard).join('')}
}
