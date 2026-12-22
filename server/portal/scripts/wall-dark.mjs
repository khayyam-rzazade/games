/* Draws the dark room again (chat Wall, 22 Dec 2026): portal/a/wall-dark.v1.webp, the grey picture that stands where the wall is not (or not
   yet) drawn and, coloured by the ring, behind a game's page and today's card. The wall itself draws it (portal/a/wall.js): every light out, one
   white lamp in the middle, on each box one of Logicers' drawings or a kind's sign.
     node scripts/wall-dark.mjs [out.webp]        (PL_CHROME=<path to Chrome>; default /tmp/wall-dark.webp: look at it first)
   To put a new one in use: copy it into portal/a as wall-dark.v2.webp (its name is its version: /a/ is kept a year), change the name in
   portal.css and test_wall.mjs, then npm run stamp. */
import http from "node:http";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
const A = fileURLToPath(new URL("../../../portal/a/", import.meta.url)), OUT = process.argv[2] || "/tmp/wall-dark.webp", W = 1200, H = 720;
const web = http.createServer((q, r) => { const f = { "/wall.js": "text/javascript", "/icons.svg": "image/svg+xml" }[q.url]; r.writeHead(200, { "Content-Type": f || "text/html" }); r.end(f ? fs.readFileSync(A + q.url.slice(1)) : `<!doctype html><canvas id="c" style="display:block;width:${W}px;height:${H}px"></canvas><script src="/wall.js"></script>`); });
await new Promise((r) => web.listen(0, "127.0.0.1", r));
const b = await chromium.launch({ executablePath: process.env.PL_CHROME || undefined, channel: process.env.PL_CHROME ? undefined : "chrome", args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const p = await b.newPage({ viewport: { width: W, height: H } }); await p.goto(`http://127.0.0.1:${web.address().port}/`);
const url = await p.evaluate(async () => {
  const NS = "http://www.w3.org/2000/svg", svg = new DOMParser().parseFromString(await (await fetch("/icons.svg")).text(), "image/svg+xml"), own = [];
  for (const s of svg.querySelectorAll('symbol[id^="lg-"], symbol[id^="k-"]:not(#k-other)')) {      // each drawing white, on nothing
    const o = document.createElementNS(NS, "svg"), g = document.createElementNS(NS, "g"), v = s.getAttribute("viewBox").split(" ").map(Number), line = /^k-/.test(s.id), m = v[2] * (line ? .22 : .04);
    o.setAttribute("width", 192); o.setAttribute("height", 192); o.setAttribute("viewBox", [v[0] - m, v[1] - m, v[2] + 2 * m, v[3] + 2 * m].join(" ")); o.setAttribute("color", "#fff"); g.setAttribute("fill", line ? "none" : "#fff"); if (line) for (const [k, x] of [["stroke", "#fff"], ["stroke-width", 2], ["stroke-linecap", "round"], ["stroke-linejoin", "round"]]) g.setAttribute(k, x);
    for (const n of s.childNodes) g.append(document.importNode(n, true)); o.append(g); own.push({ name: s.id, c: 8, k: 0, pic: "data:image/svg+xml," + encodeURIComponent(new XMLSerializer().serializeToString(o)) });
  }
  const c = document.getElementById("c"), w = new Wall(c, { games: own, shape: (W, H) => ({ ...Wall.room(W, H, { box: 74, horizon: H * .50, floor: H * .86, calm: 9999, edge: 10, n: own.length }), light: () => 1, fade: () => 1, ref: .30, lamp: { x: W / 2, y: H * .47, z: .80, c: [1, 1, 1], p: 15 }, game: (x, y) => (x * 5 + y * 3 + (y >> 1)) % own.length }) });
  w.size(); w.stopped = true; for (const x of w.boxes) { x.amp = 1; } w.place(); await w.load(30); while (w.busy) await new Promise((r) => setTimeout(r, 30)); for (const x of w.boxes) x.amp = 0; for (let i = 0; i < 40; i++) w.tick(16); w.draw(); w.gl.finish(); return c.toDataURL("image/webp", .6);
});
fs.writeFileSync(OUT, Buffer.from(url.split(",")[1], "base64")); await b.close(); web.close(); console.log(`${OUT}: ${fs.statSync(OUT).size} bytes, ${W} x ${H}`);
