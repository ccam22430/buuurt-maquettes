const { chromium } = require("playwright");
const assert=require("node:assert/strict");
const {mkdirSync}=require("node:fs");
const {join}=require("node:path");
const {tmpdir}=require("node:os");
const root=process.argv[2] || "http://127.0.0.1:3837/revue/";
const captures=process.argv[3] || join(tmpdir(),"buuurt-registration");
mkdirSync(captures,{recursive:true});
const route=(n,lang="fr",q="")=>root+`com-ins-00${n}.html${q}#${lang}-MER-REG-00${n}`;
const image=Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aEioAAAAASUVORK5CYII=","base64");
(async()=>{
const browser=await chromium.launch({executablePath:process.env.BUUURT_CHROMIUM || "/usr/bin/chromium",args:["--no-sandbox"]});
try {
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const page=await ctx.newPage();
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 const active=()=>page.locator(".screen:visible");
 const step=async(n,percent,lang="fr")=>{
  await page.waitForURL(new RegExp("com-ins-00"+n+"\\.html"));
  const bar=active().locator(".registration-progress");
  await bar.waitFor();
  assert.equal(await bar.locator("strong").textContent(),percent+" %");
  assert.equal(await active().getAttribute("lang"),lang);
 };
 const shot=async(n)=> {
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:join(captures,`fr-390-00${n}.png`)});
 };
 await page.goto(route(5)); await step(1,0);
 await page.goto(route(3)); await step(1,0);
 await shot(1);
 const basic=()=>active().locator("[data-next]");
 assert(await basic().isEnabled());
 for(const [key,value] of Object.entries({name:"Boutique test",street:"Jan Pieter Heijestraat",number:"91",postcode:"1053 GM",city:"Amsterdam"}))
   await active().locator(`[data-key="${key}"]`).fill(value);
 await active().locator("[data-activity-search]").fill("Boul");
 const activity=active().locator("[data-activity-search]");
 const bakery=active().getByRole("button",{name:"Boulangerie Alimentation",exact:true});
 await bakery.waitFor();
 await activity.blur();
 assert(await bakery.isVisible());
 await bakery.tap();
 assert.equal(await activity.inputValue(),"Boulangerie");
 await basic().tap(); await step(2,25); await shot(2);
 await active().locator(".reg > a.button").tap(); await step(3,50);
 await active().getByRole("link",{name:"Retour",exact:true}).tap(); await step(2,50);
 for(const kind of ["logo","cover"]) await active().locator(`[data-media="${kind}"] input`).setInputFiles({name:kind+".png",mimeType:"image/png",buffer:image});
 await active().locator(".reg > a.button").tap(); await step(3,50); await shot(3);
 await active().locator("[data-continue]").tap(); await step(3,50);
 await active().locator("[data-desc]").fill("Commerce de proximité de démonstration");
 await active().locator("[data-phone]").fill("+31 20 123 4567");
 await active().locator('[data-email="privateEmail"]').fill("demo@example.test");
 for(let i=0;i<7;i++){
  const button=active().locator(".hours button[aria-controls]").nth(i);
  await button.tap();
  const id=await button.getAttribute("aria-controls");
  await active().locator(`[id="${id}"] [data-field="status"]`).selectOption("closed");
 }
 await active().locator("[data-continue]").tap(); await step(4,75);
 for(const kind of ["logo","cover"]) await active().locator(`img[data-media="${kind}"]`).waitFor();
 await shot(4);
 await page.reload();await step(4,75);
 await active().locator(".registration-progress li").first().locator("a").tap();
 await step(1,75);
 await active().locator('[data-key="name"]').fill("Boutique modifiée");
 await step(1,75);
 await active().locator('[data-key="name"]').fill("");
 await step(1,50);
 await page.goto(route(4)); await step(1,50);
 await active().locator('[data-key="name"]').fill("Boutique modifiée");
 await step(1,75);
 await basic().tap();await step(2,75);
 await active().locator(".screen-language a[lang=en]").tap();await step(2,75,"en");
 for(const kind of ["logo","cover"]) await active().locator(`[data-media="${kind}"] img`).waitFor();
 await active().locator(".registration-progress li").nth(2).locator("a").tap();await step(3,75,"en");
 assert.match(await active().locator("[data-desc]").inputValue(),/démonstration/);
 await active().locator('[data-email="privateEmail"]').fill("bad");
 await step(3,50,"en");
 await active().locator("[data-continue]").tap();await step(3,50,"en");
 await active().locator('[data-email="privateEmail"]').fill("demo@example.test");
 await active().locator("[data-continue]").press("Enter"); await step(4,75,"en");
 await active().locator(".screen-language a[lang=fr]").tap();await step(4,75);
 await active().locator('a[href^="com-ins-001.html?edit=identity"]').tap();await step(1,75);
 await active().locator('[data-key="name"]').fill("Boutique finale");
 await basic().tap();await step(4,75);
 assert((await active().textContent()).includes("Boutique finale"));
 await active().locator('a[href^="com-ins-005"]').tap();await step(5,100);await shot(5);
 await page.reload();await step(5,100);
 await active().locator(".registration-restart").tap();await step(1,0);
 assert.equal(await active().locator('[data-key="name"]').inputValue(),"");
 await page.goto(route(5));await step(1,0);
 await page.goto(route(4,"fr","?demo=1"));
 await active().locator('img[data-media="cover"][src="demo-hardware-cover.jpg"]').waitFor();
 assert(await active().locator(".demo-credits").isVisible());
 await active().locator('a[href*="com-ins-002.html?edit=media"]').tap();
 await page.waitForURL(/com-ins-002.*demo=1/);
 for (const kind of ["logo","cover"]) {
  await active().locator(`[data-media="${kind}"] input`).setInputFiles({name:kind+".png",mimeType:"image/png",buffer:image});
 }
 await active().locator(".reg > a.button").tap();
 await page.waitForURL(/com-ins-004.*demo=1/);
 for (const kind of ["logo","cover"]) {
  const visual=active().locator(`img[data-media="${kind}"][src^="blob:"]`);
  await visual.waitFor();
  await visual.evaluate(img=>img.decode());
 }
 assert(await active().locator(".demo-credits").isHidden());
 await page.reload();
 await active().locator('img[data-media="cover"][src^="blob:"]').waitFor();
 await active().locator(".screen-language a[lang=en]").tap();
 await active().locator('img[data-media="logo"][src^="blob:"]').waitFor();
 await active().locator('a[href*="com-ins-002.html?edit=media"]').tap();
 await active().locator('[data-media="cover"] .media-reset').tap();
 await active().locator(".reg > a.button").tap();
 await active().locator('img[data-media="cover"][src="demo-hardware-cover.jpg"]').waitFor();
 assert(await active().locator('img[data-media="logo"][src^="blob:"]').isVisible());
 assert(await active().locator(".demo-credits").isVisible());
 console.log("Demo uploads, preview edits, reload, language and independent reset passed");
 assert.deepEqual(errors,[]);
 console.log("Functional registration and five screenshots passed");
 await ctx.close();
 const layout=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 for(const width of [360,375,390,414,430,768,1280]){
  await layout.setViewportSize({width,height:844});
  for(const lang of ["nl","en","fr"])for(let n=1;n<=5;n++){
   await layout.goto(route(n,lang,"?demo=1"));
   const bar=layout.locator(".screen:visible .registration-progress");
   await bar.waitFor();
   assert(await bar.evaluate(el=>{
    const frame=el.closest(".phone");
    const back=el.closest(".screen").querySelectorAll('.buuurt-ins-back,.reg-back,.registration-confirm-back,[aria-label="Retour"],[aria-label="Terug"],[aria-label="Back"]');
    if(new Set(back).size!==1) return false;
    const content=el.closest(".screen").querySelector(".reg");
    if (content.firstElementChild!==back[0] || !back[0].textContent.trim()) return false;
    return el.previousElementSibling.matches(".head")&&el.scrollWidth<=el.clientWidth&&el.clientHeight<100&&
      frame.scrollWidth<=frame.clientWidth&&document.documentElement.scrollWidth<=innerWidth&&
      [...el.querySelectorAll("li")].every(i=>i.getBoundingClientRect().height>=44);
   }),`Layout ${width}/${lang}/${n}`);
  }
  console.log("Layout passed",width);
 }
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
