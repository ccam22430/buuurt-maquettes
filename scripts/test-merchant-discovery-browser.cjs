const assert = require("node:assert/strict");
const {chromium} = require("playwright");

const base = process.argv[2] || "http://127.0.0.1:8011/revue/";
const viewports = [{width:320,height:568}, {width:390,height:844}, {width:430,height:932},
  {width:768,height:1024}, {width:1440,height:900}];

(async () => {
  const browser = await chromium.launch({executablePath:process.env.BUUURT_CHROMIUM || "/usr/bin/chromium",
    args:["--no-sandbox"]});
  try {
    for (const viewport of viewports) {
      const page = await browser.newPage({viewport, hasTouch:viewport.width < 1000});
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      await page.route("https://api.pdok.nl/**", route => route.fulfill({
        json:{response:{docs:[]}}
      }));
      await page.goto(base + "com-ins-001.html#nl-MER-REG-001");
      const active = page.locator(".screen:visible");
      const search = active.locator("[data-discovery]");
      const name = search.locator("input").first();
      const filter = search.locator("input").last();
      const candidates = search.locator(".category-matches button");
      const submit = search.locator("button[type=submit], button.button");
      async function find(query) {
        await name.fill(query);
        await submit.click();
      }
      await search.waitFor();
      if (viewport.width === 390) {
        const demoData = "**/data/merchant-discovery-demo.json";
        await page.route(demoData, route => route.fulfill({status:503}), {times:1});
        await find("Cafe Juliette");
        await search.getByRole("status").getByText("tijdelijk niet beschikbaar", {exact:false}).waitFor();
        let release;
        const hold = new Promise(resolve => {release = resolve;});
        await page.route(demoData, async route => {
          await hold;
          await route.continue().catch(() => {});
        }, {times:1});
        await find("Cafe Juliette");
        await search.getByRole("status").getByText("We zoeken uw winkel…").waitFor();
        await search.getByRole("status").getByText("tijdelijk niet beschikbaar", {exact:false}).waitFor({timeout:8000});
        release();
        assert.equal(await candidates.count(), 0);
      }
      assert.equal(await active.locator('[data-key="street"]').isVisible(), false);
      assert.equal(await filter.isVisible(), false);
      for (const query of ["Café Juliette", "Cafe Juli", "Cafe Juliete"]) {
        await find(query);
        await candidates.first().waitFor();
        assert.equal(await candidates.count(), 1);
        assert.equal(await filter.isVisible(), false);
      }
      await find("Bakkerij De Korenaar");
      await filter.waitFor();
      assert.equal(await candidates.count(), 2);
      await filter.fill("Graft");
      assert.equal(await candidates.count(), 1);
      await active.locator(".head select.lang").selectOption("en");
      assert.equal(await name.inputValue(), "Bakkerij De Korenaar");
      assert.equal(await filter.inputValue(), "Graft");
      await active.locator(".head select.lang").selectOption("fr");
      if (viewport.width === 430) {
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        await candidates.first().click();
        assert.equal(await active.locator('[data-key="city"]').inputValue(), "Graft");
        assert.equal(await active.locator('[data-key="number"]').inputValue(), "");
        assert.equal(await active.locator('[data-key="postcode"]').inputValue(), "");
      } else {
        await find("Commerce inexistant");
        await search.getByRole("status").getByText("Aucun résultat.", {exact:false}).waitFor();
        if (viewport.width === 320) {
          let release;
          const hold = new Promise(resolve => {release = resolve;});
          await page.route("**/data/merchant-discovery-demo.json", async route => {
            await hold;
            await route.continue().catch(() => {});
          }, {times:1});
          await find("Commerce inexistant");
          await search.getByRole("status").getByText("Nous recherchons votre commerce…").waitFor();
          await active.locator(".merchant-discovery-manual").tap();
          release();
          assert.equal(await active.locator('[data-key="name"]').inputValue(), "Commerce inexistant");
          await active.locator('input[value="market"]').check();
          assert.equal(await active.locator('[data-market]').isVisible(), true);
        } else {
          await find("Cafe Juliette");
          await candidates.first().click();
          assert.equal(await active.locator('[data-key="name"]').inputValue(), "Café Juliette");
          assert.equal(await active.locator('[data-key="number"]').inputValue(), "1");
          assert.equal(await active.locator('[data-activity-search]').inputValue(), "Café");
          await active.locator('[data-key="number"]').fill("2");
          await active.locator("[data-next]").click();
          await page.waitForURL("**/com-ins-002.html*");
          await active.getByRole("link",{name:"Retour",exact:true}).click();
          await page.waitForURL("**/com-ins-001.html*");
          assert.equal(await active.locator('[data-key="number"]').inputValue(), "2");
          const provenance = await page.evaluate(() => JSON.parse(sessionStorage.getItem(
            merchantRegistration.draftKey("basic"))).discovery);
          assert.equal(provenance.source, "fixture");
          assert.deepEqual(provenance.corrections, ["number"]);
          if (viewport.width === 1440) {
            await active.locator("[data-next]").click();
            await page.waitForURL("**/com-ins-002.html*");
            await active.locator(".reg > a.button").click();
            await page.waitForURL("**/com-ins-003.html*");
            await active.locator("[data-desc]").fill("Café de démonstration.");
            await active.locator("[data-phone]").fill("06 12345678");
            await active.locator('[data-email="privateEmail"]').fill("demo@example.test");
            for (const day of await active.locator('[data-hour-action="toggle"]').all()) await day.click();
            await active.locator('[data-hour-field="closed"]').check();
            await active.locator('[data-hour-action="save"]').click();
            await active.locator("[data-continue]").click();
            await page.waitForURL("**/com-ins-004.html*");
            assert.match(await active.textContent(), /Café Juliette/);
            for (const kind of ["logo", "cover"]) {
              await active.locator(`img[data-media="${kind}"]`).evaluate(image => image.decode());
            }
            await active.locator('a[href^="com-ins-005"]').click();
            await page.waitForURL("**/com-ins-005.html*");
            assert.equal(await active.locator(".registration-progress strong").textContent(), "100 %");
          }
        }
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`PASS ${viewport.width}×${viewport.height}`);
    }
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
