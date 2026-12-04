(() => {
 const q=selector=>document.querySelector(selector);
 const params=new URLSearchParams(location.search);
 const merchant=buuurtPosts.merchant(params.get("shop"))||buuurtPosts.merchant("hardware");
 const lang=buuurtPosts.language(params.get("lang")||localStorage.getItem("buuurt-review-language"));
 const copy={
  nl:["Volgorde van mijn berichten","Houd de greep vast en sleep. Met het toetsenbord: spatie, pijltoetsen en spatie.","Volgorde opgeslagen","Opslaan mislukt","Bekijk QR","Terug naar review","Verplaats","Unieke QR-code"],
  en:["My post order","Hold the handle and drag. With the keyboard: space, arrow keys, then space.","Order saved","Could not save","View QR","Back to review","Move","Unique QR code"],
  fr:["Ordre de mes annonces","Maintenez la poignée et faites glisser. Au clavier, utilisez espace, les flèches, puis espace.","Ordre enregistré","Enregistrement impossible","Ouvrir le QR","Retour à la revue","Déplacer","QR code unique"],
 }[lang];
 const [title,instructions,saved,failed,qr,back,move,qrCode]=copy;
 document.documentElement.lang=lang;
 q("#title").textContent=title;
 q("#instructions").textContent=instructions;
 q("#open-qr").textContent=qr;
 const scanUrl=new URL("hab-vit-001.html",location.href);
 scanUrl.searchParams.set("scan",merchant.key);
 q("#unique-qr summary").textContent=qrCode;
 q("#scan-url").href=scanUrl.href;
 q("#scan-url").textContent=scanUrl.href;
 const code=qrcode(0,"M");
 code.addData(scanUrl.href);
 code.make();
 q(".review-qr-image").innerHTML=code.createImgTag(4,16,qrCode+" · "+merchant.name);
 scanUrl.searchParams.set("lang",lang);
 q("#open-qr").href=scanUrl.href;
 q("#back").textContent=back;
 q("#back").href="index.html";
 q("#lang").value=lang;
 q("#lang").onchange=event=>{
  const url=new URL(location.href);
  url.searchParams.set("lang",event.target.value);
  localStorage.setItem("buuurt-review-language",event.target.value);
  location.href=url;
 };
 const posts=buuurtPosts.list(lang);
 const ids=posts.filter(post=>post.merchant===merchant.key).map(post=>post.id);
 const list=q(".review-order");
 const order=buuurtPosts.getOrder(merchant.key,ids);
 list.innerHTML=order.map(id=>{
  const post=posts[id];
  return '<li data-id="'+id+'"><img src="'+post.src+'" alt=""><strong>'+post.title+'</strong>'+
   '<button type="button" class="review-control" data-handle aria-label="'+move+' · '+post.title+'" aria-pressed="false">⠿</button></li>';
 }).join("");
 let gesture, keyboard;
 function save(){
  try{
   buuurtPosts.saveOrder(merchant.key,[...list.children].map(row=>Number(row.dataset.id)));
   q("#status").textContent=saved;
  }catch{q("#status").textContent=failed}
 }
 function slide(row,before){
  if(before!==row&&row.nextElementSibling!==before)list.insertBefore(row,before);
 }
 list.addEventListener("pointerdown",event=>{
  const handle=event.target.closest("[data-handle]");
  if(!handle||!event.isPrimary||event.button!==0||keyboard)return;
  const row=handle.closest("li");
  const timer=setTimeout(()=>{
   if(!gesture)return;
   gesture.ready=true;
   row.classList.add("dragging");
   handle.setAttribute("aria-pressed","true");
  },200);
  // Capture on the list because reparenting a captured handle can release capture.
  list.setPointerCapture(event.pointerId);
  gesture={row,handle,timer,id:event.pointerId,ready:false,originalNext:row.nextElementSibling};
 });
 list.addEventListener("pointermove",event=>{
  if(gesture?.id!==event.pointerId||!gesture.ready)return;
  const before=[...list.children].find(row=>{
   if(row===gesture.row)return false;
   const box=row.getBoundingClientRect();
   return event.clientY<box.top+box.height/2;
  });
  slide(gesture.row,before||null);
  if(event.clientY>innerHeight-65)window.scrollBy(0,14);
  if(event.clientY<65)window.scrollBy(0,-14);
 });
 function finish(event){
  if(gesture?.id!==event.pointerId)return;
  const {row,handle,timer,ready,originalNext}=gesture;
  gesture=null;
  clearTimeout(timer);
  row.classList.remove("dragging");
  handle.setAttribute("aria-pressed","false");
  if(!ready)return;
  if(event.type==="pointerup")save();
  else slide(row,originalNext);
 }
 list.addEventListener("pointerup",finish);
 list.addEventListener("pointercancel",finish);
 list.addEventListener("lostpointercapture",finish);
 list.addEventListener("keydown",event=>{
  const handle=event.target.closest("[data-handle]");
  if(!handle)return;
  const row=handle.closest("li");
  if(event.code==="Space"){
   event.preventDefault();
   if(keyboard?.row===row){
    keyboard=null;
    row.classList.remove("dragging");
    handle.setAttribute("aria-pressed","false");
    save();
   }else if(!keyboard){
    keyboard={row,originalNext:row.nextElementSibling};
    row.classList.add("dragging");
    handle.setAttribute("aria-pressed","true");
   }
   return;
  }
  if(keyboard?.row!==row)return;
  if(event.key==="Escape"){
   slide(row,keyboard.originalNext);
   keyboard=null;
   row.classList.remove("dragging");
   handle.setAttribute("aria-pressed","false");
  }else if(event.key==="ArrowUp"&&row.previousElementSibling){
   event.preventDefault();
   slide(row,row.previousElementSibling);
  }else if(event.key==="ArrowDown"&&row.nextElementSibling){
   event.preventDefault();
   slide(row,row.nextElementSibling.nextElementSibling);
  }
  handle.focus();
 });
})();
