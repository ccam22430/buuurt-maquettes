/* Select the existing localized screen before page scripts read the hash. */
(() => {
 const script=document.currentScript;
 const screen=script.dataset.screen;
 const routes={
  nl:script.dataset.nl||"nl-"+screen,
  en:script.dataset.en||"en-"+screen,
  fr:script.dataset.fr||"fr-"+screen,
 };
 const url=new URL(location.href);
 let lang=url.searchParams.get("lang");
 try {lang=lang||localStorage.getItem("buuurt-review-language")}catch{}
 if(!url.hash){
  url.hash=Object.hasOwn(routes,lang)?routes[lang]:routes.nl;
  history.replaceState(history.state,"",url);
 }
 document.documentElement.setAttribute("data-review-localized-views","");
 const update=()=>{
  const locale=/^#(nl|en|fr)-/.exec(location.hash)?.[1]||"nl";
  document.documentElement.lang=locale;
 };
 window.addEventListener("hashchange",update);
 update();
})();
