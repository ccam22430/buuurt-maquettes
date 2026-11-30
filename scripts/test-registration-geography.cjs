"use strict";

const assert = require("node:assert/strict");
const { promisify } = require("node:util");
const { execFile } = require("node:child_process");
const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");
const { runInNewContext } = require("node:vm");
const { chromium } = require("playwright");

const run = promisify(execFile);
const base = process.argv[2] || "http://127.0.0.1:3852/revue/";
const evidence = process.argv[3] || "/tmp/buuurt-registration-geography.json";
const sponsor = process.argv[4];
const address = (street,number,postcode,city,addition="") => ({street,number,postcode,city,addition});
const dolores = address("Jan Pieter Heijestraat","91","1053 GM","Amsterdam");
const cases = [
  {label:"Amsterdam central reference", input:dolores, municipality:"0363", subdistrict:"BU0363ES02",
    coordinates:[4.86340111,52.36395892]},
  {label:"Amsterdam address suffix", input:address("Jan Evertsenstraat","55","1057 BN","Amsterdam","H"),
    municipality:"0363", subdistrict:"BU0363EM02", coordinates:[4.8556261,52.3707909]},
  {label:"Diemen peripheral municipality", input:address("Ouddiemerlaan","104","1111 HL","Diemen"),
    municipality:"0384", coordinates:[4.96473058,52.34205809]},
  {label:"Amstelveen peripheral municipality", input:address("Amsterdamseweg","511","1181 BS","Amstelveen"),
    municipality:"0362", coordinates:[4.85711588,52.32033349]},
  {label:"Graft rural reference (ranked after 24A)", input:address("Raadhuisstraat","24","1484 EN","Graft"),
    municipality:"0361", subdistrict:"BU03611002", coordinates:[4.83183462,52.56244524]}
];

(async()=>{
  const browser = await chromium.launch({executablePath:process.env.BUUURT_CHROMIUM || "/usr/bin/chromium", args:["--no-sandbox"]});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const live=[];
    const errors=[];
    page.on("pageerror",error=>errors.push(error.message));
    let transport = "live";
    let staleReply;
    let notifyStarted;
    await page.route("https://api.pdok.nl/**",async route=>{
      const url=new URL(route.request().url());
      if (transport==="unavailable") { await route.fulfill({status:503});return; }
      if (transport==="delayed" && url.searchParams.get("q")==="Jan Pieter Heijestraat Amsterdam") {
        notifyStarted();
        await staleReply;
      }
      const {stdout}=await run("curl",["--fail","--silent","--show-error","--max-time","4",url.href]);
      live.push({q:url.searchParams.get("q"),filter:url.searchParams.get("fq"),status:200});
      await route.fulfill({contentType:"application/json",body:stdout});
    });
    await page.goto(base+"com-ins-001.html#fr-MER-REG-001");
    await page.locator(".screen:visible .merchant-discovery-manual").click();
    const search=await page.evaluate(()=>{
      const row={street:"Joris Ivensstraat",city:"Amsterdam"};
      return [
        merchantLocation.matchesSuggestion(row,"Joris Iv","Amsterdam"),
        merchantLocation.matchesSuggestion(row,"Joris Vannes","Amsterdam"),
        merchantLocation.matchesSuggestion({street:"Amsterdam Rijnkanaalkade",city:"Amsterdam"},"Joris Vannes",""),
        merchantLocation.matchesSuggestion(row,"Joris Iv","Diemen")
      ];
    });
    assert.deepEqual(search,[true,false,false,false]);
    const resolved=[];
    for (const item of cases) {
      const result=await page.evaluate(input=>merchantLocation.resolve(input),item.input);
      assert(result,item.label);
      assert.equal(result.source,"pdok-bag-address");
      assert.equal(result.municipality.id,item.municipality);
      assert.deepEqual(result.coordinates,item.coordinates);
      assert(result.district?.id && result.subdistrict?.id,item.label);
      if (item.subdistrict) assert.equal(result.subdistrict.id,item.subdistrict,item.label);
      if (result.municipality.id==="0363") assert(result.territory.area && result.territory.wijk,item.label);
      else assert(!result.territory,item.label);
      resolved.push({label:item.label,input:item.input,result});
    }
    const market=await page.evaluate(()=>merchantLocation.resolve({location:"market",market:"albert-cuyp"}));
    assert.equal(market.source,"pdok-market-street");
    assert.equal(market.municipality.id,"0363");
    assert(market.territory.wijk?.id);
    const unresolved=await page.evaluate(async input=>({
      impossible:await merchantLocation.resolve({...input,number:"9999"}),
      incomplete:await merchantLocation.resolve({...input,postcode:""}),
      contradictory:await merchantLocation.resolve({...input,city:"Diemen"})
    }),dolores);
    assert.deepEqual(unresolved,{impossible:null,incomplete:null,contradictory:null});

    const edge=await page.evaluate(async()=>{
      const {features}=await fetch("data/amsterdam-levels-wijken.geojson").then(r=>r.json());
      const exactEdge=features[0].geometry.coordinates.flat(Infinity).slice(0,2);
      const input={row:{gemeentecode:"0363",gemeentenaam:"Amsterdam",centroide_ll:"POINT("+exactEdge.join(" ")+")"}};
      return {
        edge:await merchantLocation.geography(input,"test-boundary"),
        malformed:await merchantLocation.geography({row:{...input.row,centroide_ll:"POINT(. 52)"}},"test"),
        outside:await merchantLocation.geography({row:{...input.row,centroide_ll:"POINT(4 91)"}},"test")
      };
    });
    assert.equal(edge.malformed,null);
    assert.equal(edge.outside,null);
    assert.equal(edge.edge.territory.wijk,undefined);

    const active=()=>page.locator(".screen:visible");
    const field=key=>active().locator('[data-key="'+key+'"]');
    const saved=()=>page.evaluate(()=>JSON.parse(sessionStorage.getItem("buuurt-registration-draft")).state);
    const suggestions=()=>active().locator(".address-suggestions button");
    const catalog=await page.evaluate(()=>({
      categories:Object.keys(merchantActivities.categories),
      selections:[["Boul","fr"],["Kapper","nl"],["Florist","en"],["Vintage","fr"]].map(([query,lang])=>{
        const result=merchantActivities.search(query,lang)[0];
        return [result.id,result.category];
      }),
      unknown:merchantActivities.suggest("XYZ123")
    }));
    assert.equal(catalog.categories.length,10);
    assert.deepEqual(catalog.selections,[["bakery","food"],["hairdresser","wellness"],["florist","home"],["vintage","fashion"]]);
    assert.equal(catalog.unknown,"");
    for (const [key,value] of Object.entries({name:"GOV – Commerce de recette",...dolores})) await field(key).fill(value);
    await active().locator("[data-activity-search]").fill("Boul");
    await active().getByRole("button",{name:"Boulangerie Alimentation",exact:true}).tap();
    await page.waitForFunction(()=>JSON.parse(sessionStorage.getItem("buuurt-registration-draft")).state.geography?.subdistrict.id==="BU0363ES02");
    await field("number").fill("9999");
    assert.equal((await saved()).geography,undefined);
    await field("number").fill("91");
    await page.waitForFunction(()=>JSON.parse(sessionStorage.getItem("buuurt-registration-draft")).state.geography?.subdistrict.id==="BU0363ES02");

    transport="delayed";
    let release;
    const started=new Promise(resolve=>{notifyStarted=resolve;});
    staleReply=new Promise(resolve=>{release=resolve;});
    await field("street").fill("Jan Pieter");
    await field("street").fill(dolores.street);
    await started;
    await field("city").fill("Diemen");
    release();
    transport="live";
    await field("postcode").fill("1111 HL");
    assert.equal(await suggestions().count(),0);
    await field("street").fill("Ouddiemerlaan");
    await suggestions().filter({hasText:"Ouddiemerlaan"}).first().tap();
    await page.waitForFunction(()=>JSON.parse(sessionStorage.getItem("buuurt-registration-draft")).state.geography?.municipality.id==="0384");
    assert.equal((await saved()).geography.municipality.name,"Diemen");

    transport="unavailable";
    await field("number").fill("105");
    await active().locator("[data-next]").tap();
    await page.waitForURL(/com-ins-002/);
    assert.equal((await saved()).geography,undefined);
    assert.equal(await active().locator(".registration-progress strong").textContent(),"25 %");

    const sponsorCheck={available:false};
    if (sponsor) {
      const folder=join(sponsor,"revue");
      const context={output:null};
      runInNewContext(readFileSync(join(folder,"com-pub-spon-geography.js"),"utf8")+"\n"+
        readFileSync(join(folder,"buuurt-radius.js"),"utf8")+"\n"+
        "output = {center: reviewProfiles.dolores.center, ruralCenter:reviewProfiles.graft.center, urban:radiusDefaults.urban, rural:radiusDefaults.rural, bands:[999,1000,1001,3000,3001,5000,10000,10001].map(x=>[radiusCategory(x,'id',radiusDefaults.urban),radiusCategory(x,'id',radiusDefaults.rural)]), distance:geoDistance(reviewProfiles.dolores.center,reviewProfiles.dolores.center)};",context);
      const output=JSON.parse(JSON.stringify(context.output));
      assert.deepEqual(output.center,[...resolved[0].result.coordinates].reverse());
      assert.deepEqual(output.ruralCenter,[...resolved.at(-1).result.coordinates].reverse());
      assert.deepEqual(output.urban,{local:1000,standard:3000});
      assert.deepEqual(output.rural,{local:5000,standard:10000});
      assert.deepEqual(output.bands,[["home","home"],["home","home"],["direct","home"],["direct","home"],
        ["other","home"],["other","home"],["other","direct"],["other","other"]]);
      assert.equal(output.distance,0);
      Object.assign(sponsorCheck,{available:true,...output});
    }
    assert.deepEqual(errors,[]);
    writeFileSync(evidence,JSON.stringify({testedAt:new Date().toISOString(),catalog,resolved,market,unresolved,edge,
      checkedUi:["stale suggestions invalidated by edited address","new coordinates stored after selection","old binding cleared on edit","unavailable provider keeps an unattached draft"],
      sponsorCheck,live},null,2)+"\n");
    console.log("Live PDOK, Amsterdam, suffix, Diemen, Amstelveen, market, ambiguity, stale results, outage and sponsor compatibility passed.");
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
