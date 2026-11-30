"use strict";
const assert=require("node:assert/strict");
const {mkdirSync}=require("node:fs");
const {join}=require("node:path");
const {chromium}=require("playwright");
const root=process.argv[2] || "http://127.0.0.1:3866/revue/";
const out=process.argv[3] || "/tmp/profile-visuals";
mkdirSync(out,{recursive:true});
const png={name:"test.png",mimeType:"image/png",buffer:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aEioAAAAASUVORK5CYII=","base64")};
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.BUUURT_CHROMIUM||"/usr/bin/chromium",args:["--no-sandbox"]});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
    await page.route("**/*",r=>r.request().url().startsWith(root)?r.continue():r.abort());
    const errors=[];
    page.on("pageerror",err=>errors.push(err.message));
    const screen=()=>page.locator(".screen:visible");
    const tile=kind=>screen().locator('[data-media="'+kind+'"]');
    const source=(kind,value)=>tile(kind).and(page.locator('[data-visual-source="'+value+'"]')).waitFor();
    const route=(lang="fr")=>root+"com-ins-002.html?demo=1#"+lang+"-MER-REG-002";
    const saveCategory=category=>page.evaluate(category=>{
      sessionStorage.setItem("buuurt-registration-draft-demo",JSON.stringify({state:{category,name:"Commerce de recette"}}));
    },category);
    await page.goto(route());
    await saveCategory("food");await page.reload();
    await source("cover","default");await source("logo","default");
    assert.match(await tile("cover").locator("img").getAttribute("src"),/food\.jpg$/);
    await page.screenshot({path:join(out,"390-fr-defaults.png")});
    await tile("cover").scrollIntoViewIfNeeded();
    await page.screenshot({path:join(out,"390-fr-cover.png")});
    await screen().locator(".reg > a.button").tap();
    await page.waitForURL(/com-ins-003/);
    await page.goto(route());
    await tile("logo").locator("input").setInputFiles(png);
    await source("logo","custom");await source("cover","default");
    await tile("logo").locator(".media-reset").tap();
    await source("logo","default");
    await tile("cover").locator("input").setInputFiles(png);
    await source("cover","custom");await source("logo","default");
    await tile("logo").locator("input").setInputFiles(png);
    await source("logo","custom");
    await saveCategory("fashion");await page.reload();
    await source("cover","custom");await source("logo","custom");
    await tile("cover").locator(".media-reset").tap();
    await source("cover","default");
    assert.match(await tile("cover").locator("img").getAttribute("src"),/fashion\.jpg$/);
    await tile("logo").locator(".media-reset").tap();
    await source("logo","default");
    await saveCategory("wellness");await page.reload();
    await source("logo","default");
    assert.match(await tile("logo").locator("img").getAttribute("src"),/wellness\.svg$/);
    await page.evaluate(()=>sessionStorage.setItem("buuurt-merchant-photo-gallery",JSON.stringify({photos:[],cover:0,active:0})));
    await tile("cover").locator('a[href*="profile-media"]').tap();
    await page.waitForURL(/com-pub-003.*profile-media=cover/);
    const tools=()=>screen().locator(".photo-step");
    assert.equal(await tools().locator('[data-file][capture="environment"]').count(),1);
    const library=tools().locator('[data-file]:not([capture])');
    await library.setInputFiles(png);
    await tools().locator("[data-retouch]").tap();
    const option=tools().locator("[data-retouch-option]").first();
    await option.waitFor();
    await option.tap();
    await tools().locator("[data-next]").tap();
    await page.waitForURL(/com-ins-002/);
    await source("cover","custom");
    await tile("logo").locator('a[href*="profile-media"]').tap();
    await tools().locator("[data-ai]").tap();
    await tools().locator("[data-image-prompt]").fill("Boulangerie");
    await tools().locator("[data-generate]").tap();
    await tools().locator("[data-use]").tap();
    await tools().locator("[data-next]").tap();
    await page.waitForURL(/com-ins-002/);
    await source("logo","custom");
    assert.equal(await page.evaluate(()=>JSON.parse(sessionStorage.getItem("buuurt-merchant-photo-gallery")).photos.length),0);
    await page.goto(root+"com-ins-004.html?demo=1#fr-MER-REG-004");
    for(const kind of ["logo","cover"])
      await screen().locator('img[data-media="'+kind+'"][src^="blob:"]').evaluate(img=>img.decode());
    await page.goto(root+"hab-fiche-001.html?registration-preview=demo&lang=fr");
    for(const selector of [".cover img",".avatar img"]) {
      const img=page.locator(selector);
      await img.waitFor();
      assert.match(await img.getAttribute("src"),/^blob:/);
    }
    // Validate all assets, and verify corrupt stored images resolve back to the category image.
    await page.goto(route());
    const valid=await page.evaluate(async()=>{
      const all=await Promise.all(Object.keys(merchantActivities.categories).map(category=>merchantProfileVisuals.validate({category})));
      const unique=new Set(Object.keys(merchantActivities.categories).map(category=>merchantProfileVisuals.defaults({category}).cover));
      await merchantMedia.set("logo",new Blob(["invalid"],{type:"image/png"}));
      const fallback=await merchantProfileVisuals.resolve("logo",{category:"food"});
      return all.every(Boolean) && unique.size===10 && !fallback.custom && fallback.src.endsWith("/food.svg");
    });
    assert(valid);
    await page.reload();
    for(const width of [360,390,430,1280]) {
      await page.setViewportSize({width,height:844});
      for(const lang of ["fr","nl","en"]) {
        await page.goto(route(lang));
        await source("logo","default");await source("cover","custom");
        assert(await screen().evaluate(el=>el.querySelector(".phone").scrollWidth<=el.querySelector(".phone").clientWidth &&
          document.documentElement.scrollWidth<=innerWidth && el.querySelectorAll(".registration-confirm-back").length===1));
      }
    }
    await saveCategory("fashion");
    await page.route("**/data/merchant-visuals/fashion.svg",r=>r.fulfill({status:404}));
    await page.goto(route());
    await page.reload();
    await screen().locator(".reg > a.button").tap();
    await screen().locator(".registration-media-error").waitFor();
    assert.match(page.url(),/com-ins-002/);
    await page.unroute("**/data/merchant-visuals/fashion.svg");
    await page.goto(root+"com-pub-003.html#fr-MER-PUB-003");
    assert(await tools().locator("[data-library]").isVisible());
    assert.equal(await tools().locator("[data-next]").textContent(),"Continuer →");
    assert.deepEqual(errors,[]);
    console.log("Default and custom combinations, reset, category changes, camera control, import, retouch, AI simulation, public preview and responsive locales passed.");
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
