/* Play Logicers, 22 Dec 2026: the intro behind the "?", the whole way, in Chrome (claude/play-intro-22dec.md).
   node portal/tests/intro.test.mjs        (PL_CHROME=<path to Chrome>, PL_SHOTS=<folder for the pictures>, default /tmp/intro-shots)
   The real Worker runs in this process over Node's SQLite and serves Play on 127.0.0.1 with portal/a as it stands. About two minutes.
     - intro.js and intro.css are asked for on the first tap on the "?" and not before, once; nothing is kept or sent while it plays;
     - the six scenes follow one another at the pace of intro.css (4.2 s), then the end; it holds still while the tab is hidden;
     - a tap, the arrow keys, Enter, the ×, Escape, the dimmed page, Again; the focus stays inside and comes back to the "?";
     - Play opens the day's game, counted once; on the home page the visitor's own language's page;
     - reduced motion: nothing moves, the scenes still change;
     - every line and picture is whole at 320 x 568, 390 x 844 and 1280 x 720 in en, de, az, ar, ja and ta, light and dark;
     - the page under it does not move when it opens, plays and closes; the "?" lies on nothing; no error on any page. */
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const lib = await import(path.join(ROOT, "server/portal/test/lib.mjs"));
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const SHOTS = process.env.PL_SHOTS || "/tmp/intro-shots";
fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0; const fails = [];
function check(name, ok, detail) { if (ok) { pass++; console.log("  ok  ", name); } else { fails.push(name + (detail !== undefined ? " — " + JSON.stringify(detail) : "")); console.log("  FAIL", name, detail !== undefined ? JSON.stringify(detail).slice(0, 600) : ""); } }

/* ---- Play's Worker in this process ---- */
const PORT = 4199, PLAY = "http://127.0.0.1:" + PORT;
class Files {
  async fetch(req) {
    const p = new URL(req.url).pathname, f = path.join(ROOT, "portal", p);
    if (!p.startsWith("/a/") || p.includes("..") || !fs.existsSync(f) || !fs.statSync(f).isFile()) return new Response("not found", { status: 404 });
    const type = { ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" }[path.extname(f)] || "application/octet-stream";
    return new Response(fs.readFileSync(f), { headers: { "Content-Type": type + "; charset=utf-8" } });
  }
}
lib.setNow(Date.now());
const E = lib.env({ ALLOW_ORIGINS: "localhost", ASSETS: new Files(), SITE: PLAY, SHOW_NUMBERS: "0", SHOW_VOTE: "0", PLAY_LOOK: "rings" });
const named = (lang, names, kind) => names.map((n, i) => ({ name: n, url: `https://p${i + 1}-${lang}.example.org/`, lang, kind: kind || "words", line: "A new puzzle every day, in a line that takes two rows here", maker: "", checked: "2026-12-08" }));
const LANGS = ["en", "de", "az", "ar", "ja", "ta"];
const { CODES } = await import(path.join(ROOT, "server/portal/src/langs.js"));
await lib.importGames(E, named("en", ["Morning Words", "Flag Hunt", "Six Letters", "Number Ladder", "City Guess", "Daily Crossword", "Word Chain"].concat(Array.from({ length: 40 }, (x, i) => "Little Game " + (i + 1))))
  .concat(named("de", ["Wortschatzsuchmaschine", "Flaggenrätselspielplatz", "Zahlenleiterherausforderung", "Stadt", "Land", "Fluss"]), named("az", ["Söz", "Bayraq"]), named("ar", ["كلمة اليوم", "أعلام", "أرقام", "مدن"], "knowledge"),
    named("ja", ["ことばのパズル", "国旗あて", "ナンプレ"]), named("ta", ["சொல் விளையாட்டு"]))
  .concat(CODES.filter((c) => !LANGS.includes(c)).slice(0, 158).flatMap((c) => named(c, ["Game " + c]))));        // 164 languages open, as on the live site
await E.DB.prepare("UPDATE games SET frame = 1").run();
const web = http.createServer(async (req, res) => {
  try {
    const chunks = []; for await (const c of req) chunks.push(c);
    const headers = {}; for (const [k, v] of Object.entries(req.headers)) if (typeof v === "string" && !/^(host|connection|content-length)$/i.test(k)) headers[k] = v;
    headers["CF-Connecting-IP"] = "10.9." + (Math.floor(Math.random() * 250) + 1) + "." + (Math.floor(Math.random() * 250) + 1);
    const init = { method: req.method, headers, redirect: "manual" };
    if (chunks.length && req.method !== "GET" && req.method !== "HEAD") init.body = Buffer.concat(chunks);
    const r = new Request(PLAY + req.url, init);
    Object.defineProperty(r, "cf", { value: { country: "IT" } });
    const c = lib.ctx(), out = await lib.worker.fetch(r, E, c), body = Buffer.from(await out.arrayBuffer());
    await c.done();
    const h = {}; out.headers.forEach((v, k) => { h[k] = v; });
    res.writeHead(out.status, h); res.end(body);
  } catch (e) { res.writeHead(500, { "Content-Type": "text/plain" }); res.end(String(e && e.stack || e)); }
});
await new Promise((r) => web.listen(PORT, "127.0.0.1", r));
const browser = await chromium.launch({ executablePath: process.env.PL_CHROME || "/usr/bin/google-chrome" });

async function device(o) {
  const ctx = await browser.newContext(Object.assign({ locale: "en-GB", timezoneId: "Europe/Rome" }, o));
  await ctx.route(/^https:\/\//, (route) => route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: "<!doctype html><title>a game</title><p>A game" }));
  /* how much the page moved by itself, and whether the tab says it is hidden */
  await ctx.addInitScript(() => {
    window.shifts = [];
    new PerformanceObserver((l) => l.getEntries().forEach((e) => window.shifts.push({ v: e.value, t: e.startTime }))).observe({ type: "layout-shift", buffered: true });
    let off = false; Object.defineProperty(document, "hidden", { get: () => off });
    window.tab = (hidden) => { off = hidden; document.dispatchEvent(new Event("visibilitychange")); };
  });
  const page = await ctx.newPage(), errors = [], asked = [];
  page.on("pageerror", (e) => { if (!/ViewTransition opt-in disabled/.test(e.message)) errors.push("pageerror " + e.message); });      // these tests run without a cache: the browser may then open a page without its turn (chat Wall)
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push("console " + m.text()); });
  page.on("request", (r) => asked.push(r.method() + " " + r.url().replace(PLAY, "")));
  return { ctx, page, errors, asked };
}
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, SMALL = { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }, COMPUTER = { viewport: { width: 1280, height: 720 } };
const go = async (page, u) => { await page.goto(PLAY + u); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(250); };
const Q = '.q-b:visible';
const tapQ = async (d, touch) => { const q = d.page.locator(Q).first(); if (touch) await q.tap(); else await q.click(); await d.page.waitForSelector("#intro[open] .it-scene"); };
/* where it stands: the scene (0: closed, 7: the end) and its line */
const where = (page) => page.evaluate(() => {
  const d = document.querySelector("#intro");
  if (!d || !d.open) return { n: 0 };
  const segs = [...d.querySelectorAll(".it-bars i")], n = d.querySelector(".it-end:not(.is-out)") ? 7 : segs.findIndex((s) => s.className === "is-now") + 1, p = [...d.querySelectorAll(".it-scene")].filter((s) => !s.classList.contains("is-out")).pop();
  return { n, line: p ? (p.querySelector(".it-line-t, .it-line .vh") || {}).textContent : "", done: segs.filter((s) => s.className === "is-done").length, next: d.querySelector(".it-next").getAttribute("aria-label"),
    focus: d.contains(document.activeElement), on: document.activeElement === d ? "it" : document.activeElement.className };
});
const until = async (page, n, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if ((await where(page)).n === n) return Date.now(); await page.waitForTimeout(15); } return 0; };
const head = (page) => page.evaluate(() => JSON.stringify([...document.querySelectorAll(".top, .top *, .main > *, .foot")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map((x) => Math.round(x * 10) / 10); }).concat([[scrollX, scrollY, document.documentElement.clientWidth]])));
const kept = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));

try {
  /* ---------------------------------------------------------------- by itself: the files, the pace, the end */
  console.log("\nA phone, English: it plays by itself");
  {
    const d = await device(PHONE);
    await go(d.page, "/en/"); await d.page.waitForTimeout(2700);
    check("nothing of the intro is asked for before a tap", !d.asked.some((u) => /\/a\/intro\./.test(u)), d.asked.filter((u) => /intro/.test(u)));
    check("it never opens by itself", (await where(d.page)).n === 0);
    const q = await d.page.evaluate(() => { const e = [...document.querySelectorAll(".q-b")].filter((x) => x.getBoundingClientRect().width); const r = e[0].getBoundingClientRect(); return { n: e.length, w: r.width, h: r.height, name: e[0].getAttribute("aria-label") }; });
    check("one ? on the screen, a tap of 44 px, named About", q.n === 1 && q.w >= 44 && q.h >= 44 && q.name === "About", q);
    const before = await head(d.page), mine = await kept(d.page), from = d.asked.length, t = [];
    await tapQ(d, true); t[1] = Date.now();
    const lines = [], first = await where(d.page);
    check("the first scene: the page's name, one bar filling, the focus inside", first.n === 1 && first.line === "Play English" && first.done === 0 && first.focus && first.next === "2 / 6", first);
    for (let n = 2; n <= 7; n++) { t[n] = await until(d.page, n, 6000); const w = await where(d.page); if (n < 7) lines.push(w.line); if (n === 6) check("the last scene's tap goes to the end, named by the page", w.next === "Play English", w); }
    check("the lines", JSON.stringify(lines) === JSON.stringify(["Today", "Next game", "Better than 64% of players", "Passport", "7 days in a row"]), lines);
    const gaps = t.slice(2).map((x, i) => x - t[i + 1]);
    check("one scene every 4.2 seconds, then the end", gaps.length === 6 && gaps.every((g) => g > 3950 && g < 4600), gaps);
    await d.page.waitForTimeout(5000);
    const end = await d.page.evaluate(() => { const b = document.querySelector(".it-end"), r = (s) => { const x = b.querySelector(s); if (!x) return null; const y = x.getBoundingClientRect(); return [Math.round(y.width), Math.round(y.height)]; }; return { h: b.querySelector(".it-end-h").textContent, go: r(".it-go"), again: r(".it-again"), about: b.querySelector(".it-about") && b.querySelector(".it-about").getAttribute("href"), aboutH: r(".it-about"), on: document.activeElement.className, x: Math.round(document.querySelector(".it-x").getBoundingClientRect().width) }; });
    check("the end stays: the page's name, Play with the focus, Again, a way to About, the ×; all 44 px or more", (await where(d.page)).n === 7 && end.h === "Play English" && end.go[1] >= 44 && end.again[0] >= 44 && end.about === "/about/" && end.aboutH[1] >= 44 && end.on === "it-go" && end.x >= 44, end);
    const got = d.asked.slice(from).filter((u) => !/^GET \/a\/icons\.svg/.test(u));          // the drawings: the page has them already
    check("the tap asked for the two files, once each, and nothing else was asked for or sent", got.length === 2 && got.every((u) => /^GET \/a\/intro\.(js|css)\?v=[0-9a-f]{10}$/.test(u)), got);
    check("nothing is kept on the device", mine === await kept(d.page));
    await d.page.locator(".it-again").tap();
    check("Again plays it from the start", (await where(d.page)).n === 1 && (await where(d.page)).on === "it");
    await d.page.locator(".it-x").tap(); await d.page.waitForTimeout(350);
    check("the × closes it; the focus is back on the ?", (await where(d.page)).n === 0 && await d.page.evaluate(() => document.activeElement.hasAttribute("data-intro")));
    check("the page stands exactly where it stood", before === await head(d.page));
    check("no layout shift from the tap to the close", (await d.page.evaluate((s) => window.shifts.filter((x) => x.t > s).length, await d.page.evaluate(() => performance.now()) - (Date.now() - t[1]) - 50)) === 0);
    await tapQ(d, true);
    check("a second time: nothing is asked for again", d.asked.slice(from).filter((u) => /intro/.test(u)).length === 2);

    /* a tap goes on; a hidden tab holds it */
    await d.page.locator(".it-next").tap({ position: { x: 100, y: 300 } });
    check("a tap goes on", (await where(d.page)).n === 2);
    await d.page.waitForTimeout(1500); await d.page.evaluate(() => window.tab(true)); await d.page.waitForTimeout(4600);
    const still = await d.page.evaluate(() => ({ held: document.querySelector("#intro").getAnimations({ subtree: true }).filter((a) => a.playState === "running").length }));
    check("it holds still while the tab is hidden", (await where(d.page)).n === 2 && still.held === 0, still);
    const back = Date.now(); await d.page.evaluate(() => window.tab(false));
    const after = await until(d.page, 3, 5000) - back;
    check("and goes on from there", after > 2200 && after < 3200, after);
    check("no page error", !d.errors.length, d.errors);

    /* Play: the day's game, counted once */
    await d.page.locator(".it-x").tap(); await d.page.waitForTimeout(300);
    const day = await d.page.evaluate(() => [document.querySelector("#td-play").getAttribute("href"), document.querySelector("#td-play").getAttribute("data-game")]);
    await tapQ(d, true); for (let i = 0; i < 6; i++) await d.page.locator(".it-next").tap({ position: { x: 100, y: 300 } });
    const hits = d.asked.length;
    await Promise.all([d.page.waitForURL("**" + day[0].split("#")[0] + "**"), d.page.locator(".it-go").tap()]);
    check("Play opens the day's game, as the Today card's Play does, and counts it once", d.asked.slice(hits).filter((u) => u === "POST /api/hit").length === 1 && (await d.page.evaluate((id) => id in JSON.parse(localStorage.getItem("portal.mine")).played, day[1])), day);
    await d.ctx.close();
  }

  /* ---------------------------------------------------------------- a computer: the keys, the card, the dimmed page */
  console.log("\nA computer: the card and the keys");
  {
    const d = await device(COMPUTER);
    await go(d.page, "/en/"); await d.page.waitForTimeout(2700);
    const before = await head(d.page), t0 = await d.page.evaluate(() => performance.now());
    await d.page.locator(Q).first().focus(); await d.page.keyboard.press("Enter"); await d.page.waitForSelector("#intro[open] .it-scene"); await d.page.waitForTimeout(400);
    const box = await d.page.evaluate(() => { const r = document.querySelector("#intro").getBoundingClientRect(); return { w: r.width, mid: Math.abs(r.left + r.right - innerWidth), top: r.top, bottom: innerHeight - r.bottom, dim: getComputedStyle(document.querySelector("#intro"), "::backdrop").backgroundColor }; });
    check("a card of 440 px in the middle of the dimmed page", box.w === 440 && box.mid < 2 && box.top >= 20 && box.bottom >= 20 && box.dim !== "rgba(0, 0, 0, 0)", box);
    const at = async (k, n, name) => { await d.page.keyboard.press(k); const w = await where(d.page); check(name, w.n === n, w); };
    check("Enter on the ? opened the first scene, not the second", (await where(d.page)).n === 1);
    await at("ArrowRight", 2, "→ goes on"); await at("ArrowDown", 3, "↓ goes on"); await at("ArrowLeft", 2, "← goes back"); await at("ArrowUp", 1, "↑ goes back"); await at("ArrowLeft", 1, "← on the first scene stays"); await at("Enter", 2, "Enter goes on");
    let inside = true; for (let i = 0; i < 5; i++) { await d.page.keyboard.press("Tab"); inside = inside && await d.page.evaluate(() => document.activeElement === document.body || document.querySelector("#intro").contains(document.activeElement)); }
    check("Tab stays inside", inside);
    await d.page.mouse.move(100, 400); await d.page.mouse.wheel(0, 600); await d.page.waitForTimeout(200);
    check("the page behind does not scroll", await d.page.evaluate(() => scrollY) === 0);
    await d.page.keyboard.press("Escape"); await d.page.waitForTimeout(350);
    check("Escape closes; the focus is back on the ?", (await where(d.page)).n === 0 && await d.page.evaluate(() => document.activeElement.hasAttribute("data-intro")));
    await tapQ(d); await d.page.mouse.click(60, 360); await d.page.waitForTimeout(350);
    check("a click on the dimmed page closes", (await where(d.page)).n === 0);
    await tapQ(d); await d.page.keyboard.press("/"); check("the search's key opens nothing over it", !(await d.page.evaluate(() => document.querySelector("#sheet-find").open)));
    for (let i = 0; i < 9; i++) await d.page.keyboard.press("ArrowRight");
    const end = await where(d.page); check("the keys stop at the end, on Play", end.n === 7 && end.on === "it-go", end);
    await d.page.keyboard.press("Escape"); await d.page.waitForTimeout(350);
    check("the page has not moved", before === await head(d.page) && (await d.page.evaluate((s) => window.shifts.filter((x) => x.t > s).length, t0)) === 0);
    check("no page error", !d.errors.length, d.errors);
    await d.ctx.close();
  }

  /* ---------------------------------------------------------------- the home page: Play goes to the visitor's own language */
  console.log("\nThe home page");
  for (const [locale, to] of [["de-DE", "/de/"], ["xx", "/en/"]]) {
    const d = await device(Object.assign({}, SMALL, { locale: locale === "xx" ? "en-GB" : locale }));
    await go(d.page, "/"); await d.page.waitForTimeout(400); await tapQ(d, true);
    const w = await where(d.page), nums = await d.page.evaluate(() => [[...document.querySelectorAll(".it-num b")].map((x) => x.textContent).join(" "), ["langs", "games"].map((k) => document.querySelector(`.wall-num-n[data-${k}]`).textContent).join(" "), document.querySelectorAll(".it-langs .it-lit").length]);
    check("the name is Play Logicers; a square for each language; the numbers are the page's own", w.line === "Play Logicers" && nums[0] === nums[1] && nums[2] === 164, [w, nums]);
    for (let i = 0; i < 6; i++) await d.page.keyboard.press("ArrowRight");
    await Promise.all([d.page.waitForURL("**" + to), d.page.locator(".it-go").tap()]);
    check(`Play opens ${to} for a browser in ${locale === "xx" ? "English" : "German"}`, new URL(d.page.url()).pathname === to);
    check("no page error", !d.errors.length, d.errors);
    await d.ctx.close();
  }

  /* ---------------------------------------------------------------- where its files do not come: About */
  {
    const d = await device(PHONE);
    await d.page.route(/\/a\/intro\.js/, (r) => r.abort());
    await go(d.page, "/de/");
    await Promise.all([d.page.waitForURL("**/about/**"), d.page.locator(Q).first().tap()]);
    check("where the files do not come, the tap opens About in the page's language", /\/about\/\?l=de$/.test(d.page.url()), d.page.url());
    await d.ctx.close();
  }

  /* ---------------------------------------------------------------- reduced motion */
  console.log("\nReduced motion");
  {
    const d = await device(Object.assign({}, PHONE, { reducedMotion: "reduce" }));
    await go(d.page, "/ar/"); await tapQ(d, true);
    const moves = []; let seen = "";
    for (let n = 1; n <= 7; n++) {
      moves.push(await d.page.evaluate(() => document.querySelector("#intro").getAnimations({ subtree: true }).length));
      if (n === 1) seen = await d.page.evaluate(() => [...document.querySelectorAll(".it-roll")].filter((e) => getComputedStyle(e).opacity === "1").map((e) => e.textContent).join());
      if (n === 3) check("the word grid stands in the window, solved", await d.page.evaluate(() => { const w = document.querySelector(".it-win").getBoundingClientRect(), g = document.querySelector(".it-grid-w").getBoundingClientRect(); return g.left >= w.left && g.right <= w.right && [...document.querySelectorAll(".it-grid-w .it-t-on")].every((e) => getComputedStyle(e).opacity === "1"); }));
      if (n < 7) await d.page.keyboard.press("ArrowRight");
    }
    check("nothing moves in any scene, and the page's own name stands under Play", moves.every((m) => m === 0) && seen === "العربية", [moves, seen]);
    await d.page.locator(".it-again").tap(); const t = Date.now(), n2 = await until(d.page, 2, 6000);
    check("the scenes still change by themselves", n2 - t > 3900 && n2 - t < 4700, n2 - t);
    check("no page error", !d.errors.length, d.errors);
    await d.ctx.close();
  }

  /* ---------------------------------------------------------------- every scene, whole: six languages, three sizes, light and dark */
  console.log("\nSix languages at 320 x 568, 390 x 844 and 1280 x 720, light and dark");
  const look = () => {
    const d = document.querySelector("#intro"), D = d.getBoundingClientRect(), bad = [];
    d.querySelectorAll(".is-out").forEach((x) => x.remove());
    for (const a of d.getAnimations({ subtree: true })) a.finish();                    // as the scene stands at its end
    const inside = (e, r, b, m) => { if (!r.width || !r.height || r.left < b.left - m || r.right > b.right + m || r.top < b.top - m || r.bottom > b.bottom + m) bad.push((e.getAttribute("class") || e.tagName) + " " + [r.left, r.right, r.top, r.bottom].map(Math.round)); };
    const line = d.querySelector(".it-line"), t = d.querySelector(".it-line-t"), stage = d.querySelector(".it-stage"), end = d.querySelector(".it-end");
    if (line) inside(line, line.getBoundingClientRect(), D, 0);
    if (t) { const g = document.createRange(); g.selectNodeContents(t); if (!t.textContent.trim()) bad.push("no line"); for (const r of g.getClientRects()) inside(t, r, { left: D.left + 8, right: D.right - 8, top: D.top, bottom: D.bottom }, 0); }
    for (const e of d.querySelectorAll(".it-roll, .it-stamp-n, .it-end-h, .it-go, .it-num, .it-card-b")) if (e.scrollWidth > e.clientWidth + 1) bad.push("cut " + e.textContent);
    if (stage) { const S = stage.getBoundingClientRect(); for (const e of stage.querySelectorAll(".it-pic > *, .it-pic .it-box, .it-card .big, .it-card-a, .it-card-r, .it-stamp")) if (!e.closest(".it-win") || e.matches(".it-win")) inside(e, e.getBoundingClientRect(), S, 8);
      if (line && S.bottom > line.getBoundingClientRect().top) bad.push("the picture runs into the line"); }
    if (end) for (const e of end.querySelectorAll(".it-end-h, .it-go, .it-again, .it-about")) inside(e, e.getBoundingClientRect(), D, 0);
    for (const e of d.querySelectorAll("button:not([hidden]), a")) { const r = e.getBoundingClientRect(); if (r.width < 44 || r.height < 44) bad.push("small " + e.className); if (!(e.getAttribute("aria-label") || e.textContent).trim()) bad.push("no name " + e.className); }
    const bars = [...d.querySelectorAll(".it-bars i")].map((x) => x.getBoundingClientRect().left); if (bars.some((x, i) => i && x <= bars[i - 1])) bad.push("the bars do not run left to right");
    const q = line && line.getAttribute("lang"), en = (JSON.parse(document.querySelector("#pl-data").textContent).intro || {}).en || [];
    return { bad, text: t ? t.textContent : "", q, en: en.length };
  };
  const onNothing = () => {                                 // the "?" lies on no word and no button of the head
    const q = [...document.querySelectorAll(".q-b")].find((e) => e.getBoundingClientRect().width), k = q.closest(".q-at") ? 10 : 0, r = q.getBoundingClientRect(), c = { l: r.left + k, r: r.right - k, t: r.top + k, b: r.bottom - k }, hit = [];
    const on = (x, n) => { if (x.width && x.left < c.r && x.right > c.l && x.top < c.b && x.bottom > c.t) hit.push(n); };
    for (const s of [".top .brand", ".top .brand-by", ".top .place"]) { const e = document.querySelector(s); if (!e) continue; const g = document.createRange(); g.selectNodeContents(e); for (const x of g.getClientRects()) { const m = (x.top + x.bottom) / 2, h = parseFloat(getComputedStyle(e).fontSize) * .42; on({ width: x.width, left: x.left, right: x.right, top: m - h, bottom: m + h }, s); } }
    for (const e of document.querySelectorAll(".top button:not(.q-b)")) on(e.getBoundingClientRect(), e.className);
    on(document.querySelector(".main > *").getBoundingClientRect(), "main"); if (c.l < 0 || c.r > innerWidth) hit.push("off");
    return { hit, seen: getComputedStyle(q).visibility };
  };
  for (const [size, o] of [["320", SMALL], ["390", PHONE], ["1280", COMPUTER]]) for (const scheme of ["light", "dark"]) {
    const d = await device(Object.assign({}, o, { colorScheme: scheme })), bad = [];
    for (const l of LANGS) {
      await go(d.page, `/${l}/`);
      const q = await d.page.evaluate(onNothing); if (q.hit.length || q.seen !== "visible") bad.push(`${l}: the ? on ${q.hit} ${q.seen}`);
      await tapQ(d, size !== "1280");
      for (let n = 1; n <= 7; n++) {
        const r = await d.page.evaluate(look); r.bad.forEach((x) => bad.push(`${l} ${n}: ${x}`));
        if (n === 5 && l !== "en" && r.text === "Passport" && r.q !== "en") bad.push(`${l}: an English line without its mark`);
        if ((l === "en" || l === "ar" || l === "ja") && (size !== "390" || scheme === "light")) await d.page.screenshot({ path: `${SHOTS}/${l}-${size}-${scheme}-${n}.png` });
        if (n < 7) await d.page.keyboard.press("ArrowRight");
      }
    }
    check(`${size}, ${scheme}: every line and picture whole, every control 44 px with a name, the ? on nothing`, !bad.length && !d.errors.length, bad.concat(d.errors).slice(0, 8));
    await d.ctx.close();
  }
} catch (e) { fails.push("stopped: " + (e && e.stack || e)); console.log(e); }
await browser.close(); web.close();
console.log(`\n${pass} ok, ${fails.length} failed${fails.length ? "\n  " + fails.join("\n  ") : ""}`);
process.exit(fails.length ? 1 : 0);
