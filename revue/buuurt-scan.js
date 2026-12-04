/* Campaign and independent inventory fixtures for local review. */
window.buuurtScan=(()=>{
 const words={
  nl:["Wijkspel","Ontdek de winkel en meld je bezoek.","Bezoek registreren","Stap voltooid","Demo · 1 bezoek geregistreerd","Super Admin · advertentie-instellingen"],
  en:["Neighborhood game","Explore the shop and register your visit.","Register visit","Step completed","Demo · 1 visit registered","Super Admin · advertising settings"],
  fr:["Jeu du quartier","Découvrez le commerce et enregistrez votre visite.","Enregistrer la visite","Étape accomplie","Démo · 1 visite enregistrée","Super Admin · réglages publicitaires"],
 };
 const candidates={
  qr:{hardware:[4,3],bakery:[5,4],"fietsen-de-pijp":[0,3],"vintage-sanne":[3,4]},
  detail:{hardware:[3,4],bakery:[4,5],"fietsen-de-pijp":[5,3],"vintage-sanne":[4,3]},
 };
 const adConfigKey="buuurt-review-inventories";
 const viewedKey="buuurt-review-ad-views";
 const scansKey="buuurt-review-scans";
 let scanState={count:0,shops:{}};
 try {
  const saved=JSON.parse(sessionStorage.getItem(scansKey)||"null");
  if(Number.isSafeInteger(saved?.count)&&saved.shops)scanState=saved;
 }catch{}
 function saveScanState(){
  try{sessionStorage.setItem(scansKey,JSON.stringify(scanState))}catch{}
 }
 function registerScan(merchant){
  scanState.count++;
  scanState.shops[merchant]={};
  saveScanState();
 }
 function config(){
  try{return JSON.parse(localStorage.getItem(adConfigKey)||"{}")||{}}catch{return {}}
 }
 function storeConfig(value){localStorage.setItem(adConfigKey,JSON.stringify(value))}
 function reserve(requested,limit){
  let stored;
  try {stored=JSON.parse(sessionStorage.getItem(viewedKey)||"0")}catch{return 0}
  const displayed=Array.isArray(stored)?stored.length:Number.isSafeInteger(stored)?stored:0;
  const count=Math.max(0,Math.min(requested,limit-displayed));
  if(!count)return 0;
  try{sessionStorage.setItem(viewedKey,JSON.stringify(displayed+count))}catch{return 0}
  return count;
 }
 function feedAllowed(){
  const {limit,qr,detail}=config();
  return (!qr&&!detail)||!Number.isSafeInteger(limit)||limit<=0||reserve(1,limit)===1;
 }
 function inventory(slot,source,posts,locale){
  const settings=config();
  if(settings[slot]!==true||!Number.isSafeInteger(settings.limit)||settings.limit<=0)return "";
  const complement=candidates[slot]?.[source.merchant]||[];
  const eligible=complement.map(id=>posts[id])
   .filter(post=>post&&post.merchant!==source.merchant&&post.family!==source.family).slice(0,2);
  let selected;
  if(slot==="qr"){
   const context=scanState.shops[source.merchant]??={};
   if(!Array.isArray(context.sponsored)){
    context.sponsored=eligible.slice(0,reserve(eligible.length,settings.limit)).map(post=>post.id);
    saveScanState();
   }
   selected=eligible.filter(post=>context.sponsored.includes(post.id)).slice(0,settings.limit);
  }else{
   selected=eligible.slice(0,reserve(eligible.length,settings.limit));
  }
  if(!selected.length)return "";
  const badge=buuurtPosts.translations[locale][20];
  return '<aside class="review-ads" aria-label="'+badge+'">'+selected.map(post=>
   '<a href="#annonce-'+post.id+'" data-open="'+post.id+'"><img src="'+post.src+'" alt="">'+
   '<strong>'+post.shop+'</strong><small class="review-sponsored">'+badge+'</small></a>'
  ).join("")+'</aside>';
 }
 function campaign(locale,scenario){
  if(!["active","completed","ended","non-participating"].includes(scenario))return null;
  const [title,instruction,action,completed,reward]=words[locale];
  return {
   id:"quartier-demo",active:scenario!=="ended",participating:scenario!=="non-participating",
   title,instruction,action,completed,reward,goal:1,
   initialProgress:scenario==="completed"?1:0,
  };
 }
 function gameMarkup(game,merchant){
  if(!game?.active||!game.participating)return "";
  const key="buuurt-review-game:"+game.id+":"+merchant;
  let progress=game.initialProgress;
  try {progress=Math.max(progress,Number(sessionStorage.getItem(key))||0)} catch {}
  const complete=progress>=game.goal;
  return '<section class="review-game" data-game-key="'+key+'" data-goal="'+game.goal+'">'+
   '<h3>'+game.title+'</h3>'+(game.image?'<img src="'+game.image+'" alt="">':"")+
   '<p>'+game.instruction+'</p><progress aria-label="'+game.title+'" max="'+game.goal+'" value="'+progress+'"></progress>'+
   (complete?'<p role="status">'+game.completed+(game.reward?' · '+game.reward:"")+'</p>':
    '<button type="button" class="review-control" data-game-action>'+game.action+'</button>')+'</section>';
 }
 return {config,storeConfig,feedAllowed,inventory,campaign,gameMarkup,registerScan};
})();
