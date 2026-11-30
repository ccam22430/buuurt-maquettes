"use strict";

const {createServer} = require("node:http");
const {createReadStream} = require("node:fs");
const {realpath, readFile, stat} = require("node:fs/promises");
const path = require("node:path");
const {prepareQuery, searchOpenStreetMap} = require("./merchant-discovery-osm.cjs");

const root = path.resolve(__dirname, "../revue");
const entry = "/revue/com-ins-001.html";
const types = {html:"text/html", css:"text/css", js:"text/javascript", json:"application/json",
  geojson:"application/geo+json", png:"image/png", jpg:"image/jpeg", jpeg:"image/jpeg", webp:"image/webp",
  svg:"image/svg+xml", woff2:"font/woff2", ico:"image/x-icon", txt:"text/plain"};

function createInternalRecipe({search = searchOpenStreetMap, cooldown = 2000} = {}) {
  let searching = false;
  let lastSearch = 0;
  let searchesToday = 0;
  let currentDay;
  return createServer(async (req, res) => {
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    res.setHeader("Content-Security-Policy", "connect-src 'self' https://api.pdok.nl; form-action 'none'; frame-ancestors 'none'");
    const send = (status, content, type = "text/plain") => {
      res.writeHead(status, {"Content-Type":type});
      res.end(content);
    };
    try {
      const host = req.headers.host || "";
      if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/i.test(host) ||
          ![undefined, "none", "same-origin"].includes(req.headers["sec-fetch-site"])) {
        return send(403, "Internal recipe");
      }
      const url = new URL(req.url, "http://localhost");
      if (url.pathname === "/revue/internal-merchant-search") {
        if (req.method !== "POST") return send(405, "POST required");
        if (req.headers.origin !== "http://" + host || req.headers["content-type"] !== "application/json") {
          return send(403, "Same origin required");
        }
        let input = "";
        for await (const chunk of req) {
          input += chunk;
          if (input.length > 2048) return send(413, "Request too large");
        }
        let name;
        try { name = JSON.parse(input)?.name; } catch {}
        if (!prepareQuery(name)) return send(400, "Invalid name");
        const now = Date.now();
        const today = new Date(now).toISOString().slice(0, 10);
        if (today !== currentDay) {
          currentDay = today;
          searchesToday = 0;
        }
        if (searching || now - lastSearch < cooldown || searchesToday >= 75) return send(429, "Please retry");
        searching = true;
        lastSearch = now;
        searchesToday++;
        try {
          return send(200, JSON.stringify(await search(name)), "application/json");
        } catch {
          return send(503, "Provider unavailable");
        } finally {
          searching = false;
        }
      }
      if (req.method !== "GET") return send(405, "GET required");
      if (url.pathname === "/") {
        res.writeHead(302, {Location:entry + "#fr-MER-REG-001"});
        return res.end();
      }
      if (!url.pathname.startsWith("/revue/")) return send(404, "Not found");
      const requested = path.resolve(root, decodeURIComponent(url.pathname.slice("/revue/".length)));
      if (!requested.startsWith(root + path.sep)) return send(404, "Not found");
      const file = await realpath(requested);
      const type = types[path.extname(file).slice(1)];
      if (!file.startsWith(root + path.sep) || !type || !(await stat(file)).isFile()) return send(404, "Not found");
      if (url.pathname === entry) {
        const html = await readFile(file, "utf8");
        return send(200, html.replace('<script src="merchant-discovery.js">', '<script>window.buuurtInternalDiscovery=true;</script><script src="merchant-discovery.js">'), type);
      }
      res.writeHead(200, {"Content-Type":type});
      const stream = createReadStream(file);
      stream.on("error", () => res.destroy());
      res.on("close", () => stream.destroy());
      stream.pipe(res);
    } catch (error) {
      if (!res.headersSent) send(error.code === "ENOENT" ? 404 : 400, "Request unavailable");
      else res.destroy();
    }
  });
}

if (require.main === module) {
  if (process.env.BUUURT_INTERNAL_OSM !== "1") {
    process.stderr.write("Set BUUURT_INTERNAL_OSM=1 only after source and network approval.\n");
    process.exitCode = 1;
  } else {
    const port = Number(process.env.BUUURT_INTERNAL_PORT || 8013);
    createInternalRecipe().listen(port, "127.0.0.1", () => {
      process.stdout.write(`Internal recipe: http://127.0.0.1:${port}/\n`);
    });
  }
}

module.exports = {createInternalRecipe};
