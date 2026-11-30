"use strict";

const assert = require("node:assert/strict");
const {once} = require("node:events");
const test = require("node:test");
const {prepareQuery, searchOpenStreetMap} = require("./merchant-discovery-osm.cjs");
const {createInternalRecipe} = require("./merchant-discovery-internal.cjs");

test("builds a bounded literal search and maps only supplied OSM fields", async () => {
  assert.equal(prepareQuery("ab"), null);
  assert.equal(prepareQuery("a".repeat(101)), null);
  const query = prepareQuery("Café (test).");
  assert.ok(query.includes(JSON.stringify("Café \\(test\\)\\.")));
  assert.ok(query.includes("(52.27,4.68,52.47,5.04)"));

  const stub = async (url, options) => {
    assert.equal(url, "https://overpass-api.de/api/interpreter");
    assert.equal(options.method, "POST");
    assert.equal(options.body.get("data"), query);
    return Response.json({elements:[
      {type:"node", id:1, lat:52.3, lon:4.9, tags:{name:"Café (test).", amenity:"cafe",
        "addr:street":"Teststraat", "contact:website":"https://merchant.example",
        "contact:phone":"+31 20 1234567", "contact:email":"shop@example.test", opening_hours:"Mo-Fr 09:00-17:00"}},
      {type:"node", id:2, tags:{name:"Café (test).", shop:"vacant"}}
    ]});
  };
  const result = await searchOpenStreetMap("Café (test).", stub);
  assert.equal(result.shops.length, 1);
  const [shop] = result.shops;
  assert.deepEqual(shop.location, {lat:52.3, lon:4.9});
  assert.equal(shop.activity, "cafe");
  assert.equal(shop.street, "Teststraat");
  assert.equal(shop.postcode, undefined);
  assert.equal(shop.phone, "+31 20 1234567");
  assert.equal(shop.website, "https://merchant.example/");
  assert.equal(shop.email, "shop@example.test");
  assert.equal(shop.hours, "Mo-Fr 09:00-17:00");
});

test("rejects partial, oversized and failed provider responses", async () => {
  await assert.rejects(searchOpenStreetMap("Test shop", async () => new Response("", {status:429})), /unavailable/);
  await assert.rejects(searchOpenStreetMap("Test shop", async () => Response.json({elements:[], remark:"timeout"})), /Incomplete/);
  await assert.rejects(searchOpenStreetMap("Test shop", async () => new Response("x".repeat(130_000))), /limit/);
});

test("serves the internal mode and keeps the provider same-origin and throttled", async () => {
  const searched = [];
  const server = createInternalRecipe({search:async name => {
    searched.push(name);
    return {shops:[], limited:false};
  }});
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  try {
    const origin = "http://127.0.0.1:" + server.address().port;
    const endpoint = origin + "/revue/internal-merchant-search";
    const start = await fetch(origin + "/");
    assert.equal(start.status, 200);
    assert.match(await start.text(), /buuurtInternalDiscovery=true/);
    assert.equal((await fetch(endpoint)).status, 405);
    const body = JSON.stringify({name:"An arbitrary test name"});
    const post = (requestOrigin, value = body) => fetch(endpoint, {
      method:"POST", headers:{origin:requestOrigin, "content-type":"application/json"}, body:value
    });
    assert.equal((await post("http://other.example")).status, 403);
    assert.equal((await post(origin, JSON.stringify({name:"x"}))).status, 400);
    const response = await post(origin);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.equal((await post(origin)).status, 429);
    assert.deepEqual(searched, ["An arbitrary test name"]);
    assert.equal((await fetch(origin + "/scripts/merchant-discovery-osm.cjs")).status, 404);
  } finally {
    server.close();
    await once(server, "close");
  }
});
