"use strict";

const ENDPOINT = "https://overpass-api.de/api/interpreter";
const AMSTERDAM_BOUNDS = "(52.27,4.68,52.47,5.04)";
const LIMIT = 35;
const MAX_RESPONSE_BYTES = 128_000;

const activityByTag = {
  "amenity=restaurant":"restaurant", "amenity=cafe":"cafe", "amenity=fast_food":"fast-food",
  "shop=bakery":"bakery", "shop=fishmonger":"fish", "shop=butcher":"butcher", "shop=clothes":"clothing",
  "shop=florist":"florist", "shop=hairdresser":"hairdresser", "shop=books":"bookshop", "shop=bicycle":"bike-shop"
};

function prepareQuery(name) {
  if (typeof name !== "string") return null;
  const cleaned = name.normalize("NFC").trim().replace(/\s+/gu, " ");
  if (cleaned.length < 3 || cleaned.length > 100 || /[\p{Cc}\p{Cf}]/u.test(cleaned)) return null;
  const literal = cleaned.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher = JSON.stringify(literal);
  const selectors = ['["shop"]', '["amenity"~"^(restaurant|cafe|fast_food|bar|pub|ice_cream)$"]', '["craft"]'];
  const lines = selectors.map(tag => `nwr${tag}["name"~${matcher},i]${AMSTERDAM_BOUNDS};`);
  return `[out:json][timeout:4];(${lines.join("")});out center ${LIMIT};`;
}

function merchantFromElement(element) {
  const tags = element.tags || {};
  if (!tags.name || tags.shop === "vacant" || tags.disused === "yes" || tags.abandoned === "yes") return null;
  const {lat, lon} = element.center || element;
  const location = Number.isFinite(lat) && Number.isFinite(lon) ? {lat, lon} : undefined;
  const activity = activityByTag["shop=" + tags.shop] || activityByTag["amenity=" + tags.amenity];
  const phone = [tags["contact:phone"], tags.phone].find(value => typeof value === "string" && /^[+\d .()-]{7,30}$/.test(value));
  const rawWebsite = tags["contact:website"] || tags.website;
  let website;
  try {
    const url = new URL(rawWebsite);
    if (["http:", "https:"].includes(url.protocol) && !url.username && !url.password) website = url.href;
  } catch {}
  return {
    id: `${element.type}/${element.id}`, name: tags.name, street: tags["addr:street"],
    number: tags["addr:housenumber"], postcode: tags["addr:postcode"], city: tags["addr:city"],
    activity, location, phone, website, email: tags["contact:email"] || tags.email, hours: tags.opening_hours
  };
}

async function searchOpenStreetMap(name, fetchResource = fetch) {
  const query = prepareQuery(name);
  if (!query) throw new RangeError("Invalid business name");
  const response = await fetchResource(ENDPOINT, {
    method: "POST",
    body: new URLSearchParams({data:query}),
    headers: {"User-Agent":"BUUURT-Internal-Recipe/0.1"},
    redirect: "error",
    signal: AbortSignal.timeout(4700)
  });
  if (!response.ok) throw new Error("Overpass unavailable");
  const reader = response.body.getReader();
  const chunks = [];
  let bytes = 0;
  for (;;) {
    const {done, value} = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > MAX_RESPONSE_BYTES) {
      await reader.cancel();
      throw new Error("Overpass response exceeds the recipe limit");
    }
    chunks.push(value);
  }
  const payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if (payload.remark || !Array.isArray(payload.elements)) throw new Error("Incomplete Overpass response");
  const shops = payload.elements.slice(0, LIMIT).map(merchantFromElement).filter(Boolean);
  const normalize = value => value.normalize("NFD").replace(/\p{M}+/gu, "").toLocaleLowerCase("nl");
  const exact = normalize(name.trim());
  shops.sort((a,b) => Number(normalize(b.name) === exact) - Number(normalize(a.name) === exact)
    || a.name.localeCompare(b.name, "nl"));
  return {shops, limited:payload.elements.length >= LIMIT, retrievedAt:new Date().toISOString()};
}

module.exports = {ENDPOINT, prepareQuery, searchOpenStreetMap};
