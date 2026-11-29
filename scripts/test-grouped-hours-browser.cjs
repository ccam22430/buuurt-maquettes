"use strict";
const assert=require("node:assert/strict");
const {mkdirSync}=require("node:fs");
const {join}=require("node:path");
const {chromium}=require("playwright");
const root=process.argv[2] || "http://127.0.0.1:3861/revue/";
const proof=process.argv[3] || "/tmp/buuurt-grouped-hours";
mkdirSync(proof,{recursive:true});
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.BUUURT_CHROMIUM||"/usr/bin/chromium",args:["--no-sandbox"]});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await page.route("**/*",r=>r.request().url().startsWith(root)?r.continue():r.abort());
    const errors=[];
    page.on("pageerror",error=>errors.push(error.message));
    const editor=lang=>root+"com-ins-003.html?demo=1&edit=hours#"+lang+"-MER-REG-003";
    await page.goto(editor("fr"));
    const screen=()=>page.locator(".screen:visible");
    const hours=()=>screen().locator(".hours");
    const action=(name,index)=>hours().locator('[data-hour-action="'+name+'"]'+(index===undefined?"":'[data-index="'+index+'"]'));
    const days=()=>hours().locator(".hours-summary li");
    const slots=()=>hours().locator("select[data-hour-slot]");
    const closed=()=>hours().locator('[data-hour-field="closed"]');
    const saved=()=>page.evaluate(()=>JSON.parse(sessionStorage.getItem("buuurt-registration-presentation-demo")).days);
    async function hoursAt(i,start,end) {
      await slots().nth(2*i).selectOption(start);
      await slots().nth(2*i+1).selectOption(end);
    }
    async function shot(name) {
      await hours().evaluate(el=>el.scrollIntoView({block:"start"}));
      await page.screenshot({path:join(proof,name+".png")});
    }
    const ordered=["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];
    assert.deepEqual(await days().locator("strong").allTextContents(),ordered);
    assert.equal(await slots().nth(0).inputValue(),"09:00");
    assert.equal(await slots().nth(1).inputValue(),"18:00");
    assert.equal(await slots().first().locator("option").count(),96);
    await action("save").tap();
    await hours().getByText("Sélectionnez au moins un jour.",{exact:true}).waitFor();
    await action("toggle",6).tap();await closed().check();assert.equal(await slots().count(),0);
    await action("save").tap();
    assert.match(await days().last().innerText(),/Fermé/);
    assert.match(await days().first().innerText(),/À renseigner/);
    for(const i of [0,1,2,3,4]) await action("toggle",i).tap();
    await action("toggle",1).tap();assert.equal(await action("toggle",1).getAttribute("aria-pressed"),"false");
    await action("toggle",1).tap();
    await shot("01-selection");
    await action("save").tap();
    assert((await saved()).slice(0,5).every(day=>day.slots[0].join(",")==="09:00,18:00"));
    assert.equal(await hours().locator('[aria-pressed="true"]').count(),0);
    await action("toggle",5).tap();await hoursAt(0,"10:00","17:00");await action("save").tap();
    assert.equal(await hours().locator(".hours-remaining strong").textContent(),"0");
    // Non-adjacent days share lunch-break slots. Reject a duplicate before accepting.
    for(const i of [0,2,4]) await action("toggle",i).tap();
    await hoursAt(0,"09:00","12:00");await action("add").tap();
    await hoursAt(1,"09:00","12:00");await action("save").tap();
    await hours().locator("[data-hours-error]").waitFor();
    await hoursAt(1,"11:45","18:00");await action("save").tap();
    assert.equal(await hours().locator("[data-hours-error]").count(),1);
    await hoursAt(1,"14:00","18:00");
    await action("add").tap();await action("remove",2).tap();
    await shot("02-plages-fractionnees");
    await action("save").tap();
    const week=await saved();
    for (const i of [0,2,4]) assert.deepEqual(week[i].slots,[["09:00","12:00"],["14:00","18:00"]]);
    assert.deepEqual(week[1].slots,[["09:00","18:00"]]);
    await action("edit",5).tap();await hoursAt(0,"22:00","02:00");await action("save").tap();
    assert.match(await days().nth(5).innerText(),/22:00 – 02:00 \(lendemain\)/);
    await action("edit",6).tap();await closed().uncheck();await hoursAt(0,"01:00","08:00");await action("save").tap();
    await hours().getByText("Deux plages se chevauchent entre des jours consécutifs.",{exact:true}).waitFor();
    assert.equal((await saved())[6].status,"closed");
    // Keep Friday's earlier opening, even after an unsaved edit.
    await page.goto(root+"com-ins-004.html?demo=1#fr-MER-REG-004");
    const summary=screen().locator("[data-hours] li");
    assert.deepEqual((await summary.allTextContents()).map(text=>text.split(" · ")[0]),ordered);
    assert.match(await summary.nth(5).innerText(),/lendemain/);
    await screen().locator('a[href*="com-ins-003.html?edit=hours"]').tap();
    await page.waitForURL(/com-ins-003.*edit=hours/);
    assert.match(await days().nth(5).innerText(),/22:00/);
    await shot("03-recapitulatif");
    await page.goto(root+"hab-fiche-001.html?registration-preview=demo&lang=fr");
    const publicHours=page.locator(".fiche .tile p strong");
    await page.locator(".fiche").getByText("22:00 – 02:00 (lendemain)",{exact:false}).waitFor();
    assert.deepEqual((await publicHours.allTextContents()).map(text=>text[0].toUpperCase()+text.slice(1)),ordered);
    await page.goto(root+"hab-fiche-001.html?registration-preview=demo");
    await page.locator(".fiche").getByText("Openingstijden",{exact:true}).waitFor();
    assert.equal(await page.locator("#language").inputValue(),"nl");
    for(const width of [360,390,430,768,1280]) {
      await page.setViewportSize({width,height:844});
      for(const [lang,title] of [["fr","Enregistrer ces horaires"],["nl","Sla deze openingstijden op"],["en","Save these opening hours"]]) {
        await page.goto(editor(lang));
        assert.equal(await action("save").innerText(),title);
        assert(await hours().evaluate(el=>{
          const buttons=[...el.querySelectorAll(".hours-picker button")], y=buttons[0].getBoundingClientRect().top;
          return buttons.length===7 && buttons.every(btn=>btn.getBoundingClientRect().top===y && btn.offsetHeight>=44) &&
            el.scrollWidth<=el.clientWidth && el.closest(".phone").scrollWidth<=el.closest(".phone").clientWidth;
        }),width+" "+lang);
      }
    }
    assert.deepEqual(errors,[]);
    console.log("Grouped schedules, all 12 requested scenarios, previews and FR/NL/EN layout passed in Chromium.");
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
