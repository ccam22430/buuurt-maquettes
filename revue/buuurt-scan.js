/* Campaign and independent inventory fixtures for local review. */
window.buuurtScan=(()=>{
 const words={
  nl:["Wijkspel","Ontdek de winkel en meld je bezoek.","Bezoek registreren","Stap voltooid","Demo · 1 bezoek geregistreerd","Super Admin · advertentie-instellingen"],
  en:["Neighborhood game","Explore the shop and register your visit.","Register visit","Step completed","Demo · 1 visit registered","Super Admin · advertising settings"],
  fr:["Jeu du quartier","Découvrez le commerce et enregistrez votre visite.","Enregistrer la visite","Étape accomplie","Démo · 1 visite enregistrée","Super Admin · réglages publicitaires"],
 };
 const candidates={
  hardware:[4,3],bakery:[5,4],"fietsen-de-pijp":[0,3],"vintage-sanne":[3,4],
 };
 const adConfigKey="buuurt-review-inventories";
 const viewedKey="buuurt-review-ad-views";
 function config(){
  try{return JSON.parse(localStorage.getItem(adConfigKey)||"{}")||{}}catch{return {}}
 }
 function storeConfig(value){localStorage.setItem(adConfigKey,JSON.stringify(value))}
 function budget(keys,limit){
  let seen;
  try {seen=JSON.parse(sessionStorage.getItem(viewedKey)||"[]")}catch{seen=[]}
  if(!Array.isArray(seen))seen=[];
  const selected=[];
  for(const key of keys){
   if(!seen.includes(key)&&seen.length>=limit)continue;
   if(!seen.includes(key))seen.push(key);
   selected.push(key);
  }
  try{sessionStorage.setItem(viewedKey,JSON.stringify(seen))}catch{return []}
  return selected;
 }
 function feedAllowed(){
  const {limit,qr,detail}=config();
  return (!qr&&!detail)||!Number.isSafeInteger(limit)||limit<=0||budget(["feed:3"],limit).length===1;
 }
 function inventory(slot,source,posts,locale){
  const settings=config();
  if(settings[slot]!==true||!Number.isSafeInteger(settings.limit)||settings.limit<=0)return "";
  const complement=candidates[source.merchant]||[];
  const eligible=complement.map(id=>posts[id])
   .filter(post=>post&&post.merchant!==source.merchant&&post.family!==source.family).slice(0,2);
  const key=post=>slot+":"+source.merchant+":"+post.id;
  const allowed=budget(eligible.map(key),settings.limit);
  const selected=eligible.filter(post=>allowed.includes(key(post)));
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
 return {config,storeConfig,feedAllowed,inventory,campaign,gameMarkup};
})();
