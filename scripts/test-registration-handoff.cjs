"use strict";

const assert=require("node:assert/strict");
const {execFile}=require("node:child_process");
const {promisify}=require("node:util");
const {chromium,webkit}=require("playwright");
const root=process.argv[2] || "http://127.0.0.1:3857/revue/";
const engine=process.env.BUUURT_BROWSER==="webkit"?webkit:chromium;
const run=promisify(execFile);
const openStep=(n,demo,lang="fr")=>root+`com-ins-00${n}.html${demo?"?demo=1":""}#${lang}-MER-REG-00${n}`;
const image=Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aEioAAAAASUVORK5CYII=","base64");

(async()=>{
  const browser=await engine.launch(engine===chromium?{executablePath:"/usr/bin/chromium",args:["--no-sandbox"]}:{});
  try {
    for (const demo of [true,false]) {
      const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
      const errors=[];
      page.on("pageerror",error=>errors.push(error.message));
      const responses=new Map();
      await page.route("**/*",async route=>{
        const href=route.request().url();
        if (href.startsWith(root)) return route.continue();
        if (!/^https:\/\/(api\.pdok\.nl|unpkg\.com)\//.test(href)) return route.abort();
        try {
          if (!responses.has(href)) responses.set(href,(await run("curl",["-fsSL","--max-time","4",href])).stdout);
          const type=href.endsWith(".js")?"application/javascript":href.endsWith(".css")?"text/css":"application/json";
          await route.fulfill({body:responses.get(href),contentType:type});
        } catch { await route.abort(); }
      });
      const screen=()=>page.locator(".screen:visible");
      await page.goto(openStep(1,demo));
      await screen().locator(".merchant-discovery-manual").click();
      const name=demo?"Boutique démo inscrite":"Boutique inscrite normalement";
      for(const [key,value] of Object.entries({name,street:"Jan Pieter Heijestraat",number:"89",postcode:"1053 GM",city:"Amsterdam"}))
        await screen().locator('[data-key="'+key+'"]').fill(value);
      await screen().locator("[data-activity-search]").fill("Boul");
      await screen().getByRole("button",{name:"Boulangerie Alimentation",exact:true}).tap();
      await screen().locator("[data-next]").tap();
      await page.waitForURL(/com-ins-002/);
      for (const kind of ["logo","cover"])
        await screen().locator(`[data-media="${kind}"] input`).setInputFiles({name:kind+".png",mimeType:"image/png",buffer:image});
      await screen().locator(".reg > a.button").tap();
      await page.waitForURL(/com-ins-003/);
      await screen().locator("[data-desc]").fill("Description enregistrée de la boulangerie.");
      await screen().locator("[data-phone]").fill("06 12345678");
      await screen().locator('[data-email="privateEmail"]').fill("private@example.test");
      await screen().locator('[data-email="publicEmail"]').fill("contact@example.test");
      const intro=screen().locator(".merchant-introduction-editor");
      await intro.locator('input[type="text"]').fill("Sanne");
      await intro.locator("textarea").fill("Je prépare les pains chaque matin.");
      await intro.locator('input[type="file"]').setInputFiles({name:"portrait.png",mimeType:"image/png",buffer:image});
      const hours=screen().locator(".hours");
      for (let day=0;day<5;day++) await hours.locator('[data-hour-action="toggle"]').nth(day).tap();
      await hours.locator("select[data-hour-slot]").first().selectOption("10:00");
      await hours.locator("select[data-hour-slot]").last().selectOption("17:00");
      await hours.locator('[data-hour-action="save"]').tap();
      for (let day=5;day<7;day++) await hours.locator('[data-hour-action="toggle"]').nth(day).tap();
      await hours.locator('[data-hour-field="closed"]').check();
      await hours.locator('[data-hour-action="save"]').tap();
      await page.reload();
      assert.equal(await screen().locator("[data-desc]").inputValue(),"Description enregistrée de la boulangerie.");
      assert.equal(await screen().locator("[data-phone]").inputValue(),"+31612345678");
      assert.equal(await screen().locator('[data-email="publicEmail"]').inputValue(),"contact@example.test");
      await intro.locator("img").waitFor();
      await screen().locator("[data-continue]").press("Enter");
      await page.waitForURL(/com-ins-004/);
      for(const value of [name,"Description enregistrée de la boulangerie.","+31612345678","10:00 – 17:00","Sanne"])
        assert((await screen().textContent()).includes(value),value);
      await screen().getByRole("link",{name:"Voir la fiche publique",exact:true}).tap();
      await page.waitForURL(/hab-fiche-001/);
      for(const value of [name,"Description enregistrée de la boulangerie.","+31612345678","10:00 – 17:00","Sanne"])
        await page.locator(".fiche").getByText(value,{exact:false}).first().waitFor();
      assert(!(await page.locator(".fiche").textContent()).includes("private@example.test"));
      assert(!(await page.locator(".fiche").textContent()).includes("contact@example.test"));
      await page.goto(openStep(4,demo));
      await screen().locator('a[href*="com-ins-005"]').tap();
      await page.waitForURL(/com-ins-005/);
      await screen().getByRole("link",{name:"Aller au tableau de bord"}).tap();
      await page.waitForURL(/dashboard=1/);
      await screen().getByText(name,{exact:true}).waitFor();
      await screen().getByRole("link",{name:"Créer une annonce"}).tap();
      await page.waitForURL(/creer-offre-preview/);
      await page.locator('[data-category="offer"]').first().click();
      await page.locator("#modify-banner").click();
      await page.locator("#line1").fill("Pain du jour");
      await page.locator("#banner-done").click();
      await page.locator("#offer-description").fill("Une offre de recette pour le commerce enregistré.");
      await page.locator("#today-only").check();
      await page.getByRole("button",{name:"Préparer la diffusion sponsorisée"}).click();
      await page.waitForURL(/com-pub-spon-003.*registered=/);
      await page.getByText(name,{exact:false}).first().waitFor();
      const map=await page.evaluate(()=>{
        const mode=new URLSearchParams(location.search).get("registered");
        const pin=document.querySelector(".leaflet-marker-icon.shop-pin");
        const frame=document.querySelector("#campaign-map").getBoundingClientRect();
        const point=pin.getBoundingClientRect();
        return {
          center:[...networkData.center],
          saved:merchantConfirmedProfile.read(mode==="demo").basic.geography.coordinates,
          settings:bikeSettings,
          pixelError:[Math.abs(point.left+point.width/2-(frame.left+frame.width/2)),Math.abs(point.bottom-(frame.top+frame.height/2))]
        };
      });
      assert.deepEqual(map.center,[52.36398582,4.86338611]);
      assert.deepEqual(map.center,[...map.saved].reverse());
      assert.deepEqual(map.settings,{local:1000,standard:3000});
      assert(map.pixelError.every(value=>value<=20),JSON.stringify(map.pixelError));
      assert(await page.locator("#continue").isDisabled());
      assert.deepEqual(errors,[]);
      console.log(demo?"Interactive demo":"Regular onboarding","→ public profile → dashboard → offer → registered map",JSON.stringify(map));
      if (!demo) {
        await page.goto(root+"com-pub-spon-003.html?lang=fr");
        await page.locator(".leaflet-marker-icon.shop-pin").waitFor();
        assert.deepEqual(await page.evaluate(()=>networkData.center),[52.36395892,4.86340111]);
        await page.evaluate(()=>sessionStorage.removeItem("buuurt-confirmed-profile"));
        await page.goto(root+"com-pub-spon-003.html?lang=fr&registered=draft");
        await page.getByText("La carte attend une adresse BAG vérifiée",{exact:false}).waitFor();
        assert.equal(await page.locator(".leaflet-marker-icon.shop-pin").count(),0);
        console.log("Original sponsor fixture preserved; no fallback when the confirmed record is absent.");
      }
      await page.close();
    }
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
