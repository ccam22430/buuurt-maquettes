window.buuurtCompactPost=(()=>{
 const heart='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.8 8.8c0 4.3-8.8 10-8.8 10s-8.8-5.7-8.8-10a4.5 4.5 0 0 1 8.8-1 4.5 4.5 0 0 1 8.8 1Z"/></svg>';
 const pin='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="10" r="3"/><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/></svg>';
 const walk='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="13" cy="4" r="2"/><path d="m7 21 4-6-2-4 3-4 3 5 4 1m-7-6-4 2-3 4m6 2 5 2 1 4"/></svg>';
 const kinds=[
  ["offer",'<path d="M3 11V4h7l10 10-7 7L3 11Z"/><circle cx="7.5" cy="8" r="1"/>'],
  ["event",'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>'],
  ["discovery",'<circle cx="12" cy="12" r="9"/><path d="m15.7 8.3-2.1 5.3-5.3 2.1 2.1-5.3 5.3-2.1Z"/>'],
 ];
 function kindMarkup(type,label){
  const [kind,path]=kinds[type];
  return '<small class="review-post-kind"><svg class="buuurt-kind-'+kind+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>'+label+'</small>';
 }
 const words={
  nl:["Details","demo","Kaart en route","Bekijk het hele bericht"],
  en:["Details","demo","Map and route","View full post"],
  fr:["Détails","démo","Carte et itinéraire","Voir l’annonce complète"],
 };
 function markup(post,{context,locale,saved=false,expanded=false,sponsor=false,location,actions="",detailHref,heartEnabled=true,discount=true}){
  const {id,shop,src,title,body,street,distance,type}=post;
  const t=buuurtPosts.translations[locale];
  const [details,demo,route,full]=words[locale];
  const target=context+"-post-"+id;
  const address=pin+'<span>'+street+(distance==null?"":" · "+walk+distance+" m ("+demo+")")+'</span>';
  const badge=sponsor?'<small class="review-sponsored">'+t[20]+'</small>':"";
  const territory=post.originTerritory?'<p class="review-territory">'+post.originTerritory+' · Amsterdam</p>':"";
  const favorite=heartEnabled?'<button class="review-heart" type="button" data-heart="'+id+'" aria-pressed="'+saved+'" aria-label="'+t[saved?15:14]+'">'+heart+'</button>':"";
  const link=label=>'<a href="'+detailHref+'" data-open="'+id+'">'+label+'</a>';
  return '<article class="review-post" data-post-id="'+id+'"><div class="review-post-top">'+
   '<div class="review-photo"><img src="'+src+'" alt="">'+favorite+'</div>'+
   '<div class="review-post-copy"><strong>'+shop+'</strong><div class="review-post-meta">'+kindMarkup(type,t[8+type])+badge+'</div>'+
   '<h3>'+link(title)+'</h3><p>'+(id===3&&discount?'−20% ':'')+body+'</p>'+territory+'</div></div>'+
   '<div class="review-post-bottom">'+location(address)+'<button type="button" data-expand-post="'+id+'" aria-controls="'+target+'" aria-expanded="'+expanded+'">'+details+'</button></div>'+
   '<div class="review-inline" id="'+target+'"'+(expanded?"":" hidden")+'><p>'+buuurtPosts.detailContent[locale].descriptions[id]+'</p>'+
   location(route)+link(full)+actions+'</div></article>';
 }
 return {markup,heart};
})();
