"use strict";

const assert = require("node:assert/strict");
const {once} = require("node:events");
const {chromium} = require("playwright");
const {createInternalRecipe} = require("./merchant-discovery-internal.cjs");

(async () => {
  const searched = [];
  const server = createInternalRecipe({cooldown:0, search:async name => {
    searched.push(name);
    return {
      shops:[{id:"node/1", name:"Commerce fictif — test technique", activity:"bakery",
        street:"Rue fictive", number:"9", city:"Amsterdam", location:{lat:52.3, lon:4.9}}],
      limited:false, retrievedAt:"2026-11-30T12:00:00Z"
    };
  }});
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const browser = await chromium.launch({executablePath:process.env.BUUURT_CHROMIUM || "/usr/bin/chromium",
    args:["--no-sandbox"]});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844}, hasTouch:true, isMobile:true});
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route(/^https:\/\//, route => route.abort());
    await page.goto("http://127.0.0.1:" + server.address().port);
    const active = page.locator(".screen:visible");
    const discovery = active.locator("[data-discovery]");
    await discovery.getByText(/Recette interne/).waitFor();
    assert.equal(await discovery.getByText(/Bakkerij De Korenaar/).count(), 0);
    await discovery.locator("input").first().fill("Commerce choisi au moment du test");
    await discovery.getByRole("button", {name:"Rechercher", exact:true}).tap();
    await discovery.getByRole("link", {name:/OpenStreetMap/}).waitFor();
    await discovery.getByRole("button", {name:/Commerce fictif/}).tap();
    assert.deepEqual(searched, ["Commerce choisi au moment du test"]);
    assert.equal(await active.locator('[data-key="street"]').inputValue(), "Rue fictive");
    assert.equal(await active.locator('[data-key="postcode"]').inputValue(), "");
    await active.locator('[data-key="number"]').fill("11");
    await page.reload();
    assert.equal(await active.locator('[data-key="number"]').inputValue(), "11");
    const provenance = await page.evaluate(() => JSON.parse(sessionStorage.getItem(
      merchantRegistration.draftKey("basic"))).discovery);
    assert.deepEqual(provenance.corrections, ["number"]);
    assert.equal(provenance.id, "node/1");
    assert.equal(provenance.retrievedAt, "2026-11-30T12:00:00Z");
    assert.deepEqual(errors, []);
    console.log("Internal browser contract passed with an explicitly simulated provider");
  } finally {
    await browser.close();
    server.close();
    await once(server, "close");
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
