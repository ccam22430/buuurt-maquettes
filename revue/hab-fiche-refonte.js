(() => {
const q=selector=>document.querySelector(selector);
const params=new URLSearchParams(location.search);
const langKey="buuurt-review-language";
let lang=buuurtPosts.language(params.get("lang")||localStorage.getItem(langKey));
let posts=buuurtPosts.list(lang);
const postId=Number(params.get("post"));
const requestedShop=buuurtShopDirectory.shops.find(([key])=>key===params.get("shop"));
function selectProfile(){
 if(!requestedShop)return posts[postId]||posts[0];
 const [merchant,shop,,family]=requestedShop;
 return posts.find(post=>post.merchant===merchant)||{merchant,shop,family};
}
let profile=selectProfile();
let scannedPost=posts.find(post=>post.merchant===params.get("qr-context"));
const D={fr:['Bricolage & Outillage','Tout pour le bricolage, l’outillage et les projets maison.','Partager','Appeler','Itinéraire','Annonces (3)','À propos','Contact','Mes notifications','Modifier mes préférences ›','Suivre','Suivi','Alerte','Activée','Désactivée','Horaires d’ouverture','Lun – Ven','Samedi','Dimanche','Fermé','Adresse','Voir l’annonce','25 € de remise dès 100 € d’achat','Démonstration d’outillage','Nouvelle collection de peintures','Magasin de bricolage de quartier. Outils, matériaux, conseils et services pour tous vos projets.','Démonstration uniquement : aucune coordonnée réelle.'],en:['DIY & Tools','Everything for DIY, tools and home projects.','Share','Call','Directions','Posts (3)','About','Contact','My notifications','Edit preferences ›','Follow','Following','Alert','Enabled','Disabled','Opening hours','Mon – Fri','Saturday','Sunday','Closed','Address','View post','€25 off purchases of €100','Tool demonstration','New paint collection','Your local hardware store. Tools, materials and advice for every project.','Demo only: no real contact details.'],nl:['Doe-het-zelf & Gereedschap','Alles voor klussen, gereedschap en projecten thuis.','Delen','Bellen','Route','Berichten (3)','Over','Contact','Mijn meldingen','Voorkeuren wijzigen ›','Volgen','Volgend','Melding','Aan','Uit','Openingstijden','Ma – Vr','Zaterdag','Zondag','Gesloten','Adres','Bekijk bericht','€25 korting vanaf €100','Gereedschapsdemo','Nieuwe verfcollectie','De bouwmarkt in de buurt. Gereedschap, materialen en advies voor elk project.','Alleen demo: geen echte contactgegevens.']};const keys='trade intro share call route ads about contact preferences edit follow following alert enabled disabled hours weekdays saturday sunday closed address view offer event discovery description demo'.split(' ');const t=k=>D[lang][keys.indexOf(k)];const read=k=>{try{return JSON.parse(sessionStorage.getItem(k)||'[]')}catch{return []}};let follows=read('buuurt-demo-follow'),alerts=read('buuurt-demo-alert');const key=profile.merchant;const save=()=>{sessionStorage.setItem('buuurt-demo-follow',JSON.stringify(follows));sessionStorage.setItem('buuurt-demo-alert',JSON.stringify(alerts))};
const galleryFiles=["mer-pub-003-shop.jpg","mer-pub-003-tools.jpg","mer-pub-003-paint.jpg"];
const photos=profile.merchant==="hardware"&&params.get("gallery")!=="none"?galleryFiles:[];
const labels={
 nl:["Meer lezen","Foto’s","Actieve berichten","Terug naar wijkberichten","Foto","Sluiten","Vorige foto","Volgende foto","Winkel bewaren","Winkel verwijderen uit favorieten","Website","Klantenkaart","Voorbeeldbeloning: € 5 na vijf in aanmerking komende aankopen.","Demokaart activeren","Demokaart actief"],
 en:["Read more","Photos","Active posts","Back to neighborhood feed","Photo","Close","Previous photo","Next photo","Save shop","Remove shop from favorites","Website","Loyalty card","Sample reward: €5 after five qualifying purchases.","Activate demo card","Demo card active"],
 fr:["Lire la suite","Photos","Annonces actives","Retour au fil du quartier","Photo","Fermer","Photo précédente","Photo suivante","Enregistrer le commerce","Retirer le commerce des favoris","Site web","Fidélité","Exemple de récompense : 5 € après cinq achats éligibles.","Activer la carte démo","Carte démo activée"],
};
const expanded=new Set();
let shopFavorites=read("buuurt-review-shop-favorites");
const loyaltyKey="buuurt-vitrine-demo-loyalty-hardware";

function feedUrl(){
 const url=new URL("hab-vit-001.html",location.href);
 url.searchParams.set("lang",lang);
 url.searchParams.set("view",params.get("view")==="nearby"?"nearby":scannedPost?"qr":"feed");
 if(scannedPost){
  url.searchParams.set("qr-context",scannedPost.merchant);
  for(const key of ["game","publications","exemple"]){
   if(params.has(key))url.searchParams.set(key,params.get(key));
  }
 }
 return url;
}
function notice(msg){
 const toast=document.createElement("p");
 toast.className="toast";
 toast.setAttribute("role","status");
 toast.textContent=msg;
 document.body.append(toast);
 setTimeout(()=>toast.remove(),2200);
}
function profilePosts(){
 const live=params.get("publications")==="none"?[]:posts.filter(post=>post.merchant===profile.merchant);
 const favorites=read("buuurt-vitrine-demo-favorites");
 q("#shop-posts").hidden=live.length===0;
 q("#tabcontent").innerHTML=live.map(post=>{
  const destination=feedUrl();
  destination.searchParams.set("from","fiche");
  destination.searchParams.set("post",profile.id);
  if(!photos.length)destination.searchParams.set("gallery","none");
  destination.hash="annonce-"+post.id;
  return buuurtCompactPost.markup(post,{
   context:"profile",locale:lang,saved:favorites.includes(post.id),expanded:expanded.has(post.id),
   location:label=>buuurtWalking.link(post,label),detailHref:destination.href,
  });
 }).join("");
}
function render(){
 const [more,gallery,active,back,photo,,,,saveShop,removeShop,website,loyalty,benefit,activate,activated]=labels[lang];
 document.documentElement.lang=lang;
 q("#language").value=lang;
 document.querySelectorAll("[data-t]").forEach(node=>node.textContent=t(node.dataset.t));
 if(!params.has("registration-preview")||params.get("registration-preview")!=="draft")q(".identity h1").textContent=profile.shop;
 const hardware=profile.merchant==="hardware";
 if(!hardware)q('[data-t="trade"]').textContent=merchantActivities.categories[profile.family][lang];
 for(const selector of ["#shop-hours","#shop-about",'[data-action="call"]','[data-action="wa"]'])q(selector).hidden=!hardware;
 const websiteLink=q("#shop-website");
 websiteLink.hidden=!/^https?:\/\//i.test(profile.website||"");
 websiteLink.textContent=website;
 if(!websiteLink.hidden){
  websiteLink.href=profile.website;
  websiteLink.rel="noopener";
  websiteLink.target="_blank";
 }
 const cover=q(".cover");
 const coverSource=hardware?galleryFiles[0]:profile.src;
 cover.hidden=!coverSource;
 if(coverSource)cover.querySelector("img").src=coverSource;
 q("#shop-location").hidden=!profile.street;
 q("#shop-location").innerHTML=buuurtWalking.link(profile,profile.street+" · Amsterdam");
 q('[data-action="route"]').hidden=!profile.street;
 q("#shop-hours-list").innerHTML='<dt>'+t("weekdays")+'</dt><dd>09:00 – 18:30</dd><dt>'+t("saturday")+
  '</dt><dd>09:00 – 17:00</dd><dt>'+t("sunday")+'</dt><dd>'+t("closed")+'</dd>';
 q("#read-more").textContent=more;
 q("#gallery-heading").textContent=gallery;
 q("#shop-gallery").hidden=!photos.length;
 q("#shop-photos").innerHTML=photos.map((src,i)=>'<button type="button" data-gallery="'+i+'" aria-label="'+photo+' '+(i+1)+'"><img src="'+src+'" alt=""></button>').join("");
 q("#posts-heading").textContent=active;
 q("#back").textContent=back;
 q("#back").href=feedUrl().href;
 q("#fidelite").hidden=!hardware||location.hash!=="#fidelite";
 q("#loyalty-heading").textContent=loyalty;
 q("#loyalty-description").textContent=benefit;
 q("#activate-loyalty").disabled=sessionStorage.getItem(loyaltyKey)==="1";
 q("#activate-loyalty").textContent=q("#activate-loyalty").disabled?activated:activate;
 q("#shop-heart").innerHTML=buuurtCompactPost.heart;
 q("#shop-heart").setAttribute("aria-label",shopFavorites.includes(key)?removeShop:saveShop);
 q("#shop-heart").setAttribute("aria-pressed",shopFavorites.includes(key));
 q("#shop-heart").toggleAttribute("data-account-required",true);
 const follow=q("[data-follow]"),alert=q("[data-bell]");
 follow.dataset.follow=key;
 alert.dataset.bell=key;
 follow.textContent=follows.includes(key)?"✓ "+t("following"):"+ "+t("follow");
 follow.setAttribute("aria-pressed",follows.includes(key));
 alert.textContent=t("alert")+(alerts.includes(key)?" · "+t("enabled"):"");
 alert.setAttribute("aria-pressed",alerts.includes(key));
 profilePosts();
}
function galleryAt(index){
 const [,,,,photo,close,previous,next]=labels[lang];
 const dialog=document.createElement("dialog");
 dialog.className="review-dialog review-lightbox";
 dialog.innerHTML='<header><output></output><form method="dialog"><button>'+close+'</button></form></header>'+
  '<img alt=""><nav><button type="button" data-photo-step="-1">'+previous+'</button><button type="button" data-photo-step="1">'+next+'</button></nav>';
 function show(){
  dialog.querySelector("img").src=photos[index];
  dialog.querySelector("img").alt=photo+" "+(index+1);
  dialog.querySelector("output").textContent=(index+1)+" / "+photos.length;
 }
 function step(offset){index=(index+offset+photos.length)%photos.length;show()}
 dialog.addEventListener("click",event=>{if(event.target.dataset.photoStep)step(Number(event.target.dataset.photoStep))});
 dialog.addEventListener("keydown",event=>{
  if(event.key==="ArrowLeft")step(-1);
  if(event.key==="ArrowRight")step(1);
 });
 let start;
 dialog.querySelector("img").addEventListener("touchstart",event=>{start=event.touches[0].clientX},{passive:true});
 dialog.querySelector("img").addEventListener("touchend",event=>{
  const dx=event.changedTouches[0].clientX-start;
  if(Math.abs(dx)>35)step(dx>0?-1:1);
 },{passive:true});
 dialog.addEventListener("close",()=>dialog.remove(),{once:true});
 document.body.append(dialog);
 show();
 dialog.showModal();
}
document.addEventListener("click",event=>{
 const walk=event.target.closest("[data-walk]");
 if(walk){
  event.preventDefault();
  buuurtWalking.open(posts[walk.dataset.walk],{locale:lang,scannedPost});
  return;
 }
 const button=event.target.closest("button");
 if(!button)return;
 if(button.matches("[data-follow]")){
  follows=follows.includes(key)?follows.filter(value=>value!==key):[...follows,key];
  if(!follows.includes(key))alerts=alerts.filter(value=>value!==key);
  save();
  render();
 }else if(button.matches("[data-bell]"))openAlerts();
 else if(button.dataset.action==="route")buuurtWalking.open(profile,{locale:lang,scannedPost});
 else if(button.dataset.action)notice(t("demo"));
 else if(button.hasAttribute("data-gallery"))galleryAt(Number(button.dataset.gallery));
 else if(button.id==="shop-heart"){
  shopFavorites=shopFavorites.includes(key)?shopFavorites.filter(value=>value!==key):[...shopFavorites,key];
  sessionStorage.setItem("buuurt-review-shop-favorites",JSON.stringify(shopFavorites));
  render();
 }else if(button.id==="activate-loyalty"){
  sessionStorage.setItem(loyaltyKey,"1");
  render();
 }else if(button.id==="share"){
  const url=new URL(location.href);
  url.searchParams.delete("qr-context");
  url.searchParams.delete("demo-account");
  url.searchParams.set("lang",lang);
  const title=profile.shop+" · BUUURT";
  if(navigator.share)navigator.share({title,url:url.href}).catch(()=>{});
  else navigator.clipboard?.writeText(url.href).then(()=>notice(t("share")+" ✓")).catch(()=>notice(t("demo")));
 }else if(button.hasAttribute("data-expand-post")){
  const id=Number(button.dataset.expandPost);
  if(expanded.has(id))expanded.delete(id);else expanded.add(id);
  button.setAttribute("aria-expanded",expanded.has(id));
  document.getElementById(button.getAttribute("aria-controls")).hidden=!expanded.has(id);
 }else if(button.hasAttribute("data-heart")){
  const id=Number(button.dataset.heart);
  const favorites=read("buuurt-vitrine-demo-favorites");
  const next=favorites.includes(id)?favorites.filter(value=>value!==id):[...favorites,id];
  sessionStorage.setItem("buuurt-vitrine-demo-favorites",JSON.stringify(next));
  button.setAttribute("aria-pressed",next.includes(id));
  button.setAttribute("aria-label",buuurtPosts.translations[lang][next.includes(id)?15:14]);
 }
});
function openAlerts(){const store='buuurt-demo-preferences-'+key;let pref={};try{pref=JSON.parse(sessionStorage.getItem(store)||'{}')}catch{}const labels={fr:['Alertes de','Recevez les nouvelles annonces de ce commerce.','Activer les alertes','À quelle fréquence ?','À chaque nouvelle annonce','Une fois par jour','Une fois par semaine','Une fois par mois','Jour préféré','Jour du mois','Enregistrer','Annuler'],en:['Alerts for','Receive new posts from this shop.','Enable alerts','How often?','Every new post','Once a day','Once a week','Once a month','Preferred day','Day of month','Save','Cancel'],nl:['Meldingen van','Ontvang nieuwe berichten van deze winkel.','Meldingen inschakelen','Hoe vaak?','Bij elk nieuw bericht','Een keer per dag','Een keer per week','Een keer per maand','Voorkeursdag','Dag van de maand','Opslaan','Annuleren']}[lang];const days={fr:['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'],en:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],nl:['Maandag','Dinsdag','Woensdag','Donderdag','Vrijdag','Zaterdag','Zondag']}[lang];const d=document.createElement('dialog');d.className='alert-dialog';d.innerHTML='<h2>'+labels[0]+' Doe-het-zelf</h2><p>'+labels[1]+'</p><label><input type="checkbox" id="alert-enabled"> '+labels[2]+'</label><section id="alert-options"><h3>'+labels[3]+'</h3>'+['instant','daily','weekly','monthly'].map((v,i)=>'<label><input type="radio" name="alert-frequency" value="'+v+'"> '+labels[i+4]+'</label>').join('')+'<label id="alert-week">'+labels[8]+' <select id="alert-day">'+days.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label><label id="alert-month">'+labels[9]+' <select id="alert-monthday">'+Array.from({length:28},(_,i)=>'<option>'+(i+1)+'</option>').join('')+'</select></label></section><div class="dialog-actions"><button id="alert-save">'+labels[10]+'</button><button id="alert-cancel">'+labels[11]+'</button></div>';document.body.append(d);const el=x=>d.querySelector(x);el('#alert-enabled').checked=alerts.includes(key);const radios=[...d.querySelectorAll('[name=alert-frequency]')];radios.forEach(r=>r.checked=r.value===(pref.frequency||'instant'));el('#alert-day').value=String(pref.dayIndex??0);el('#alert-monthday').value=pref.monthday||'1';function refresh(){const f=radios.find(r=>r.checked)?.value;el('#alert-options').hidden=!el('#alert-enabled').checked;el('#alert-week').hidden=f!=='weekly';el('#alert-month').hidden=f!=='monthly'}d.addEventListener('change',refresh);refresh();el('#alert-save').onclick=()=>{if(el('#alert-enabled').checked){if(!follows.includes(key))follows.push(key);if(!alerts.includes(key))alerts.push(key)}else alerts=alerts.filter(x=>x!==key);sessionStorage.setItem(store,JSON.stringify({frequency:radios.find(r=>r.checked)?.value,dayIndex:Number(el('#alert-day').value),monthday:el('#alert-monthday').value}));save();render();d.close()};el('#alert-cancel').onclick=()=>d.close();d.addEventListener('close',()=>d.remove());d.showModal()}
q("#language").addEventListener("change",event=>{
 lang=buuurtPosts.language(event.target.value);
 localStorage.setItem(langKey,lang);
 const url=new URL(location.href);
 url.searchParams.set("lang",lang);
 history.replaceState(history.state,"",url);
 posts=buuurtPosts.list(lang);
 profile=selectProfile();
 scannedPost=posts.find(post=>post.merchant===params.get("qr-context"));
 render();
});
window.addEventListener("pageshow",event=>{if(event.persisted)render()});
render();
})();
