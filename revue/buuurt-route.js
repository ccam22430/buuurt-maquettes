/* Streets are indicative PDOK BAG/NWB centroids, never merchant entrance coordinates. */
window.buuurtWalking=(()=>{
 const streets={
  "Jan Evertsenstraat":[52.3695648,4.84687319],
  "Eerste van der Helststraat":[52.35621567,4.89257964],
  "Ferdinand Bolstraat":[52.35220738,4.89132947],
  "Gerard Doustraat":[52.35604242,4.89342123],
  "Kinkerstraat":[52.36602148,4.86756463],
 };
 const messages={
  nl:["Wandelroute","Bestemming","Vertrekpunt","Kies een vertrekpunt","Gebruik mijn locatie","Adres of straat in Amsterdam","Zoeken","Hoe kom ik er?","Sluiten","Indicatieve straatlocaties. Geen berekende wandelafstand.","Adres niet gevonden.","Locatie niet beschikbaar. Voer een adres in.","Mijn locatie","De kaart is momenteel niet beschikbaar.","Kies een adres uit de resultaten.","Wandelafstand","Route wordt geladen…","De wandelroute kon niet worden berekend. Gebruik de navigatielink."],
  en:["Walking route","Destination","Origin","Choose a starting point","Use my location","Address or street in Amsterdam","Search","How do I get there?","Close","Indicative street locations. No calculated walking distance.","Address not found.","Location unavailable. Enter an address.","My location","The map is currently unavailable.","Choose an address from the results.","Walking distance","Loading route…","The walking route could not be calculated. Use the navigation link."],
  fr:["Itinéraire piéton","Destination","Départ","Choisissez un point de départ","Utiliser ma position","Adresse ou rue à Amsterdam","Rechercher","Comment s’y rendre ?","Fermer","Emplacements indicatifs des rues. Distance piétonne non calculée.","Adresse introuvable.","Position indisponible. Saisissez une adresse.","Ma position","La carte est momentanément indisponible.","Choisissez une adresse dans les résultats.","Distance piétonne","Calcul de l’itinéraire…","Le trajet piéton n’a pas pu être calculé. Utilisez le lien de navigation."],
 };
 function coordinates(text){
  const match=text?.match(/^POINT\((-?[\d.]+) (-?[\d.]+)\)$/);
  return match?[Number(match[2]),Number(match[1])]:null;
 }
 function address(post){
  return post?.street?{name:post.street+", Amsterdam",point:streets[post.street]}:null;
 }
 function link(post,label){
  return post?.street?'<a href="https://www.openstreetmap.org/search?query='+encodeURIComponent(post.street+", Amsterdam")+'" data-walk="'+post.id+'">'+label+'</a>':"";
 }
 function open(post,{locale,scannedPost}={}){
  const destination=address(post);
  if(!destination)return;
  locale=buuurtPosts.language(locale);
  const [title,endLabel,originLabel,choose,gpsLabel,inputLabel,search,external,close,note,notFound,gpsError,here,noMap,chooseResult,distanceLabel,loading,routeError]=messages[locale];
  const useTyped={nl:"Gebruik dit adres",en:"Use this address",fr:"Utiliser cette adresse"}[locale];
  const initialOrigin=address(scannedPost);
  let origin=initialOrigin?{...initialOrigin,name:scannedPost.shop+" · "+initialOrigin.name}:null;
  const dialog=document.createElement("dialog");
  dialog.className="review-dialog review-walking";
  dialog.innerHTML='<header><h2>'+title+'</h2><form method="dialog"><button>'+close+'</button></form></header>'+
   '<p><strong>'+endLabel+'</strong> <span data-end></span></p><p><strong>'+originLabel+'</strong> <span data-origin></span></p>'+
   '<div class="review-walking-map" aria-label="'+title+'"></div>'+
   '<p data-route-status role="status"></p><form data-manual><label>'+inputLabel+' <input required name="address" autocomplete="street-address" maxlength="160"></label>'+
   '<button>'+search+'</button></form><div data-address-results></div><p data-search-status role="status"></p>'+
   '<button type="button" class="review-control" data-gps>'+gpsLabel+'</button><a data-navigation target="_blank" rel="noopener">'+external+' ↗</a>';
  const q=selector=>dialog.querySelector(selector);
  q("[data-end]").textContent=destination.name;
  document.body.append(dialog);
  dialog.showModal();
  let map, markers, path, updateId=0;
  if(window.L&&destination.point){
   map=L.map(q(".review-walking-map")).setView(destination.point,14);
   L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
    maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
   }).addTo(map);
   markers=L.layerGroup().addTo(map);
  }else q(".review-walking-map").textContent=noMap;
  const routePoint=point=>point.slice().reverse().join(",");
  async function update(){
   const request=++updateId;
   q("[data-origin]").textContent=origin?.name||choose;
   const nav=q("[data-navigation]");
   const status=q("[data-route-status]");
   status.textContent=note;
   const fallback=new URLSearchParams({api:"1",destination:destination.name,travelmode:"walking"});
   if(origin?.name)fallback.set("origin",origin.point?.join(",")||origin.name);
   nav.href="https://www.google.com/maps/dir/?"+fallback;
   if(path){path.remove();path=null}
   if(map){
    markers.clearLayers();
    L.circleMarker(destination.point,{color:"#a30136",radius:8}).bindTooltip(endLabel).addTo(markers);
   }
   if(!origin?.point||!destination.point)return;
   nav.href="https://www.openstreetmap.org/directions?"+new URLSearchParams({
    engine:"fossgis_valhalla_foot",route:origin.point.join(",")+";"+destination.point.join(","),
   });
   if(map){
    L.circleMarker(origin.point,{color:"#236295",radius:8}).bindTooltip(originLabel).addTo(markers);
    map.fitBounds([origin.point,destination.point],{padding:[24,24],maxZoom:16,animate:false});
   }
   if(origin.point.every((coordinate,index)=>coordinate===destination.point[index]))return;
   status.textContent=loading;
   try{
    const points=routePoint(origin.point)+";"+routePoint(destination.point);
    const response=await fetch("https://routing.openstreetmap.de/routed-foot/route/v1/driving/"+points+"?geometries=geojson&overview=full",{
     signal:AbortSignal.timeout(6000),
    });
    if(!response.ok)throw new Error();
    const route=(await response.json()).routes?.[0];
    if(!route?.geometry||!Number.isFinite(route.distance))throw new Error();
    if(request!==updateId||!dialog.open)return;
    if(map){
     path=L.geoJSON(route.geometry,{style:{weight:4,color:"#236295"}}).addTo(map);
     map.fitBounds(path.getBounds(),{padding:[24,24],maxZoom:17,animate:false});
    }
    status.textContent=distanceLabel+" "+new Intl.NumberFormat(locale,{maximumFractionDigits:0}).format(route.distance)+" m · "+note.split(".")[0]+".";
   }catch{
    if(request===updateId&&dialog.open)status.textContent=note+" "+routeError;
   }
  }
  q("[data-gps]").onclick=()=>{
   const status=q("[data-search-status]");
   if(!navigator.geolocation){status.textContent=gpsError;return}
   navigator.geolocation.getCurrentPosition(position=>{
    if(!dialog.open)return;
    status.textContent="";
    origin={name:here,point:[position.coords.latitude,position.coords.longitude]};
    void update();
   },()=>{status.textContent=gpsError},{timeout:8000});
  };
  let searchId=0;
  q("[data-manual]").onsubmit=async event=>{
   event.preventDefault();
   const request=++searchId;
   const query=event.currentTarget.elements.address.value.trim();
   const status=q("[data-search-status]");
   const results=q("[data-address-results]");
   results.replaceChildren();
   if(!query)return;
   status.textContent=loading;
   function addChoice(name,point,label=name){
    const choice=document.createElement("button");
    choice.type="button";
    choice.textContent=label;
    choice.onclick=()=>{
     origin={name,point};
     results.replaceChildren();
     status.textContent="";
     void update();
    };
    results.append(choice);
   }
   try{
    const params=new URLSearchParams({q:query+" Amsterdam",fq:"(type:adres OR type:weg) AND woonplaatsnaam:Amsterdam",rows:5});
    const response=await fetch("https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?"+params,{signal:AbortSignal.timeout(6000)});
    if(!response.ok) throw new Error();
    const {docs}= (await response.json()).response;
    if(request!==searchId||!dialog.open)return;
    const matches=docs.filter(match=>coordinates(match.centroide_ll));
    status.textContent=matches.length?chooseResult:notFound;
    for(const match of matches)addChoice(match.weergavenaam,coordinates(match.centroide_ll));
    if(!matches.length)addChoice(query+", Amsterdam",null,useTyped);
   }catch{
    if(request===searchId&&dialog.open){
     status.textContent=notFound;
     addChoice(query+", Amsterdam",null,useTyped);
    }
   }
  };
  dialog.addEventListener("close",()=>{map?.remove();dialog.remove()},{once:true});
  void update();
 }
 return {open,link};
})();
