/* The Game rooms page with the real server (worker.js over the D1 stand-in): the room's door for a class or a team (24 Dec 2026).
   A new room shows its QR code, the code to type on logicers.com and its link in letters; a room with people folds them behind "QR", and the
   computer remembers the choice; the "Are you sure?" window has the site's own close button; what the page says fits a class too.
   Run in the repo's folder: node server/rooms/test/test_page.mjs   (Playwright from the computer; RM_SHOTS=<folder> keeps pictures) */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import worker from "../worker.js";
import { D1 } from "./d1shim.mjs";
const require = createRequire(import.meta.url), { chromium } = require("playwright");
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../.."), SHOTS = process.env.RM_SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log("  FAIL", m); } };

const DB = new D1(); DB.db.exec(fs.readFileSync(path.join(ROOT, "server/rooms/schema.sql"), "utf8"));
const env = { DB, ORIGINS: "http://localhost:4195", ALLOW_ORIGINS: "http://localhost:4195" };
const api = http.createServer(async (q, s) => {
  let b = ""; for await (const c of q) b += c;
  const h = {}; for (const [k, v] of Object.entries(q.headers)) h[k] = String(v); h["CF-Connecting-IP"] = "10.0.0." + (1 + Math.floor(Math.random() * 250)); h.Origin = "https://logicers.com";
  const r = await worker.fetch(new Request("https://rooms.test" + q.url, { method: q.method, headers: h, body: q.method === "POST" ? b : undefined }), env, { waitUntil() {} });
  const o = {}; r.headers.forEach((v, k) => { o[k] = v; }); o["access-control-allow-origin"] = "http://localhost:4195";
  s.writeHead(r.status, o); s.end(Buffer.from(await r.arrayBuffer()));
}).listen(4196);
const TYPES = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", json: "application/json", woff2: "font/woff2", png: "image/png", ico: "image/x-icon", webmanifest: "application/json" };
const site = http.createServer((q, s) => {
  let p = path.join(ROOT, decodeURIComponent(q.url.split("?")[0])); if (p.endsWith("/")) p += "index.html";
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { "Content-Type": TYPES[p.split(".").pop()] || "application/octet-stream" }); fs.createReadStream(p).pipe(s);
}).listen(4195);
const browser = await chromium.launch(), SITE = "http://localhost:4195/";
async function open(w, h, lang, dark) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 600, hasTouch: w < 600, colorScheme: dark ? "dark" : "light", permissions: ["clipboard-read", "clipboard-write"], reducedMotion: "reduce" });
  await ctx.addInitScript((l) => { window.LOGICERS_ROOMS_API = "http://localhost:4196"; try { localStorage.setItem("lg.lang", l); localStorage.setItem("logicers-lang", l); localStorage.setItem("lg.findout.lang", l); } catch (e) { /* none */ } }, lang);
  const page = await ctx.newPage(), errors = []; page.on("pageerror", (e) => errors.push(e.message));
  await page.route(/logicers\.com|workers\.dev|goatcounter|cloudflare/, (r) => (r.request().url().startsWith(SITE) ? r.continue() : r.abort()));
  return { ctx, page, errors };
}
const fits = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const shot = (page, name) => (SHOTS ? page.screenshot({ path: path.join(SHOTS, name + ".png"), fullPage: true }) : null);
const T = (page, k, v) => page.evaluate(([a, b]) => window.LG.t(a, b), [k, v]);
async function name(page, who) { await page.waitForSelector("dialog[open] input"); await page.fill("dialog[open] input", who); await page.press("dialog[open] input", "Enter"); }

for (const lang of ["en", "it", "es", "pt", "fr", "tr"]) {
  const L = lang === "en" ? "" : lang + "/";
  const h = await open(1366, 768, lang), P = h.page; await P.goto(SITE + L + "room/"); await P.waitForSelector("#rm-make-go");
  ok(!/friends$|amici$|amigos$|amis$/i.test(await P.textContent("#rm-head")), `${lang} the head is for everybody: ${await P.textContent("#rm-head")}`);
  await shot(P, `${lang}-make-d`); await P.click("#rm-make-go"); await name(P, "Ms Hartley"); await P.waitForSelector(".rm-door");
  const code = await P.evaluate(() => window.Rooms.myRooms()[0].code), link = await P.evaluate((c) => window.Rooms.link(c), code);
  await P.waitForSelector(".rm-qr svg");
  ok((await P.$eval(".rm-code", (x) => x.textContent.replace(/\s/g, ""))) === code, `${lang} the code is the room's`); ok((await P.textContent(".rm-door-l")).includes("logicers.com"), `${lang} and says where to type it`);
  ok((await P.textContent(".rm-linkrow code")).endsWith("/r/#Ms Hartley-" + code), `${lang} the link in letters: ${await P.textContent(".rm-linkrow code")}`);
  await P.click(".rm-linkrow .chip"); await P.waitForTimeout(80); ok((await P.evaluate(() => navigator.clipboard.readText())) === link && (await P.textContent(".rm-linkrow .chip")) === (await T(P, "rm.link_copied")), `${lang} copied`);
  ok(await fits(P), `${lang} fits the laptop`); await shot(P, `${lang}-made-d`);
  if (lang === "en") {                                                       // the code typed on the home page leads to this room
    const o = await open(1366, 768, lang); await o.page.goto(SITE); const to = await o.page.evaluate((c) => window.LogicersCode(c).then((x) => x.href), code.slice(0, 5).toUpperCase() + " " + code.slice(5).toUpperCase()); ok(to.endsWith("room/#r=" + code), "the home page's code field takes it: " + to); await o.ctx.close();
  }
  /* two pupils come in by the link */
  for (const who of ["Ana", "Ben"]) {
    const q = await open(375, 740, lang, who === "Ben"); await q.page.goto(SITE + L + "room/#r=" + code); await q.page.waitForSelector("#rm-join-go", { state: "visible" }); await q.page.click("#rm-join-go"); await name(q.page, who); await q.page.waitForSelector(".rm-share");
    ok(!(await q.page.$(".rm-door:not([hidden])")), `${lang} ${who}: a room with people keeps its door folded`); ok((await q.page.getAttribute(".rm-qr-go", "aria-expanded")) === "false", `${lang} and says so`); await shot(q.page, `${lang}-joined-${who}-m`);
    await q.page.click(".rm-qr-go"); await q.page.waitForSelector(".rm-qr svg"); ok(await fits(q.page), `${lang} the open door fits a phone`); await shot(q.page, `${lang}-door-${who}-m`);
    if (who === "Ana") {
      await q.page.reload(); await q.page.waitForSelector(".rm-door:not([hidden])"); ok(true, `${lang} the choice is remembered`);
      await q.page.click(".rm-outs .rm-quiet"); await q.page.waitForSelector("#dlg-sure[open]");
      const x = await q.page.$eval("#dlg-sure .close", (b) => { const r = b.getBoundingClientRect(), d = b.closest("dialog").getBoundingClientRect(), s = getComputedStyle(b); return { round: s.borderRadius, right: d.right - r.right, top: r.top - d.top, w: r.width, h: r.height }; });
      ok(x.w >= 36 && Math.abs(x.w - x.h) < 2 && x.right < 24 && x.top < 24, `${lang} the x of "Are you sure?" is the site's own: ${JSON.stringify(x)}`); await shot(q.page, `${lang}-sure-m`); await q.page.click("#dlg-sure .close"); await q.page.waitForSelector("#dlg-sure[open]", { state: "detached", timeout: 2000 }).catch(() => {}); ok(!(await q.page.$("#dlg-sure[open]")), `${lang} and closes it`);
    }
    ok(!q.errors.length, `${lang} ${who} ${q.errors}`); await q.ctx.close();
  }
  const holes = await P.evaluate(() => (document.body.innerText.match(/\brm\.[a-z_]+|\{[a-z]+\}/g) || [])); ok(!holes.length, `${lang} no words missing: ${holes}`);
  ok(!h.errors.length, `${lang} ${h.errors}`); await h.ctx.close();
}
await browser.close(); api.close(); site.close();
console.log(`Game rooms page: ${n - bad} of ${n} pass`); process.exit(bad ? 1 : 0);
