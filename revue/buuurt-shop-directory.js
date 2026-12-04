/* Fixtures de l'annuaire, partagées avec la liste des suivis et la fiche. */
window.buuurtShopDirectory=(()=>{
 const shops=[
  ["hardware","Doe-het-zelf","diy","home"],
  ["fish","Poissonnerie du quartier","food","food"],
  ["bakery","Bakery De Pijp","bakery","food"],
  ["fashion","Mode Pijp","fashion","fashion"],
  ["vintage-sanne","Vintage by Sanne","fashion","fashion"],
  ["fietsen-de-pijp","Fietsen De Pijp","other","mobility"],
  ["flower","Bloemenhuis","flowers","home"],
  ["bike","Fietsenwinkel West","other","mobility"],
 ];
 function profileLink(shop,lang){
  const search=new URLSearchParams(location.search);
  const target=new URLSearchParams({shop,lang});
  for(const key of ["qr-context","view","game","publications","exemple"]){
   if(search.has(key))target.set(key,search.get(key));
  }
  return "hab-fiche-001.html?"+target;
 }
 return {shops,profileLink};
})();
