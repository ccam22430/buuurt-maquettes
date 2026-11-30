"use strict";
const { chromium }=require("playwright");
const assert=require("node:assert/strict");
const { mkdirSync }=require("node:fs");
const { join }=require("node:path");
const root=process.argv[2] || "http://127.0.0.1:3841/revue/";
const captures=process.argv[3] || "/tmp/buuurt-form-feedback";
mkdirSync(captures,{recursive:true});
const route=(step,lang="fr",demo=false)=>root+`com-ins-00${step}.html${demo?"?demo=1":""}#${lang}-MER-REG-00${step}`;
const dimensions=[360,375,390,414,430];
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.BUUURT_CHROMIUM || "/usr/bin/chromium",args:["--no-sandbox"]});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await page.route("https://api.pdok.nl/**",r=>r.abort());
    const screen=()=>page.locator(".screen:visible");
    const field=name=>screen().locator('[data-key="'+name+'"]');
    const errors=()=>screen().locator(".merchant-field-error:visible");
    async function capture(name) {
      await page.evaluate(()=>document.fonts.ready);
      await page.screenshot({path:join(captures,name+".png")});
    }
    await page.goto(route(1));
    await page.locator(".screen:visible .merchant-discovery-manual").click();
    assert.equal(await errors().count(),0);
    const next=()=>screen().locator("[data-next]");
    assert(await next().isEnabled());
    await next().tap();
    assert.equal(await errors().count(),6);
    assert(await field("name").evaluate(el=>el===document.activeElement));
    assert.equal(await screen().locator(".registration-progress strong").textContent(),"0 %");
    assert.match(page.url(),/com-ins-001/);
    await capture("03-erreurs-obligatoires");
    await field("name").fill("Boutique de démonstration");
    assert.equal(await errors().count(),5);
    await screen().locator(".screen-language a[lang=en]").tap();
    await page.waitForURL(/#en-MER-REG-001$/);
    assert.equal(await errors().count(),5);
    assert(await screen().getByText("Enter your street.",{exact:true}).isVisible());
    assert.equal(await field("name").inputValue(),"Boutique de démonstration");
    await screen().locator(".screen-language a[lang=fr]").tap();
    await page.waitForURL(/#fr-MER-REG-001$/);
    await screen().locator('[type="radio"][value="market"]').check();
    assert(await screen().locator('[data-address]').isHidden());
    assert.equal(await errors().count(),2);
    await field("market").selectOption("albert-cuyp");
    assert(await screen().locator(".stall-map").getAttribute("aria-invalid"));
    await screen().locator(".stall-map").tap();
    assert.equal(await errors().count(),1);
    await screen().locator('[type="radio"][value="address"]').check();
    for(const [key,value] of Object.entries({street:"Rue de démo",number:"14",postcode:"12",city:"Amsterdam"}))
      await field(key).fill(value);
    assert.equal(await field("postcode").getAttribute("aria-invalid"),"true");
    await field("postcode").fill("1053 GM");
    const activity=screen().locator("[data-activity-search]");
    await activity.fill("Boul");
    await screen().getByRole("button",{name:"Boulangerie Alimentation",exact:true}).tap();
    assert.equal(await errors().count(),0);
    await field("name").scrollIntoViewIfNeeded();
    await capture("04-apres-correction");
    await next().tap();
    await page.waitForURL(/com-ins-002/);
    await screen().locator(".reg > a.button").tap();
    await page.waitForURL(/com-ins-003/);
    assert.equal(await errors().count(),0);
    const phone=screen().locator("[data-phone]");
    await screen().locator("[data-continue]").tap();
    assert.equal(await errors().count(),10);
    assert(await screen().locator("[data-desc]").evaluate(el=>el===document.activeElement));
    await phone.fill("123");await phone.blur();
    assert(await screen().getByText("Veuillez saisir un numéro de téléphone valide.",{exact:true}).isVisible());
    await phone.fill("06 12345678");await phone.blur();
    assert.equal(await phone.inputValue(),"+31612345678");
    assert.equal(await phone.getAttribute("aria-invalid"),null);
    const admin=screen().locator('[data-email="privateEmail"]');
    await admin.fill("incorrect");
    assert(await admin.getAttribute("aria-invalid"));
    await admin.fill("demo@example.test");
    assert.equal(await admin.getAttribute("aria-invalid"),null);
    await screen().locator(".screen-language a[lang=nl]").tap();
    await page.waitForURL(/#nl-MER-REG-003$/);
    assert.equal(await errors().count(),8);
    assert.equal(await admin.inputValue(),"demo@example.test");
    assert.equal(await phone.inputValue(),"+31612345678");

    for(const width of dimensions) {
      for(const lang of ["fr","nl","en"]) {
        const mobile=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true});
        await mobile.goto(route(3,lang,true),{waitUntil:"domcontentloaded"});
        const view=mobile.locator(".screen:visible");
        const summary=view.locator(".merchant-phone .merchant-country-toggle");
        assert.equal((await summary.innerText()).trim(),"+31");
        assert.match(await summary.locator("img").getAttribute("src"),/\/nl\.svg$/);
        await summary.locator("img").evaluate(img=>img.decode());
        const boxes=await view.locator(".merchant-phone").evaluate(el=>{
          const summary=el.querySelector(".merchant-country-toggle").getBoundingClientRect(), input=el.querySelector("[data-phone]").getBoundingClientRect();
          return {row:el.clientWidth,height:summary.height,inputHeight:input.height,top:summary.top,inputTop:input.top,width:summary.width,
            inputMode:el.querySelector("[data-phone]").inputMode};
        });
        assert.equal(boxes.height,44);
        assert.equal(boxes.inputHeight,44);
        assert.equal(boxes.top,boxes.inputTop);
        assert(boxes.width<boxes.row/3);
        assert.equal(boxes.inputMode,"tel");
        const take=width===390 && lang==="fr";
        if(take) {
          await summary.scrollIntoViewIfNeeded();
          await mobile.screenshot({path:join(captures,"01-telephone.png")});
        }
        await summary.tap();
        await view.locator(".merchant-country-options button").first().waitFor();
        const search=view.locator(".merchant-country-panel input");
        if(take) await mobile.screenshot({path:join(captures,"02-pays.png")});
        await search.fill("+33");
        const france=view.getByRole("button",{name:(lang==="nl"?"Frankrijk":"France")+" +33",exact:true});
        assert(await france.isVisible());
        await france.tap();
        assert.equal((await summary.innerText()).trim(),"+33");
        assert(await view.locator(".merchant-country-panel").isHidden());
        assert(await view.evaluate(el=>document.documentElement.scrollWidth<=innerWidth &&
          el.querySelector(".phone").scrollWidth<=el.querySelector(".phone").clientWidth &&
          el.querySelector(".head + .registration-progress") &&
          el.querySelectorAll('[aria-label="Retour"],[aria-label="Terug"],[aria-label="Back"]').length===1));
        await mobile.close();
      }
      console.log("Telephone layout and country picker:",width,"FR/NL/EN");
    }
    console.log("Form feedback, focus, scrolling, locale, market, progress and draft checks passed.");
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
