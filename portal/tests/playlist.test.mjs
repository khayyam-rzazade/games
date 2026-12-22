/* Play Logicers, 8 Dec 2026: the playlist the whole way, in Chrome (chat Playlist; claude/play-lists-6dec.md, "Playlist").
   node portal/tests/playlist.test.mjs        (PL_CHROME=<path to Chrome>, PL_SHOTS=<folder for the pictures>, default /tmp/playlist-shots)
   The real Worker runs in this process over Node's SQLite and serves Play on 127.0.0.1 with portal/a as it stands; every game is a
   small stand-in page on its own https address (Chrome is answered for them here). Nothing leaves this computer.
     - a list of this device's own opens to play from the row beside Yours: straight into the first game of today that plays inside
       Play, counted; the playlist under the game on a phone (Next game at its end), beside it on a computer (the list's name, each
       game with its coin and name), the game on screen marked, a tick on each played, an arrow on each that opens on its own site;
     - Next game goes on through the games that play inside, then opens the others in their own tab; the end says All played today;
     - Next game pulses after a minute; Yours' run has the same playlist, headed Yours;
     - a list whose games all open on their own sites stays on its page, its Play ready;
     - only a game that plays inside Play goes into a list: add to a list in the inside page's bar (a device with no list too), on a
       game's page only where the game plays inside (a card has none: chat Look), and the New list sheet finds only those;
     - Score (chat Score, 16 Dec 2026; claude/play-best-14dec.md): the sheet on Next game takes a pasted result (from the clipboard, or in
       its field), says the place and draws the day in 7 bars; All played today opens the end's sheet; at five the Today card shows Share
       (the picture on a phone's share sheet, saved on a computer, with the text) and Tomorrow, in the same room;
     - Passport (chat Passport, 17 Dec 2026): a learner's day: the first page is the home language, "I'm learning this" on another one, its
       game of the day last in the home page's run, the run on that game's inside page, the stamp, the coin and the sheet;
     - 320, 390, 1280 wide, light and dark, right to left (Arabic), long words (German): nothing off screen, every tap 44 px, no error. */
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const lib = await import(path.join(ROOT, "server/portal/test/lib.mjs"));
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const SHOTS = process.env.PL_SHOTS || "/tmp/playlist-shots";
fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0; const fails = [];
function check(name, ok, detail) { if (ok) { pass++; console.log("  ok  ", name); } else { fails.push(name + (detail !== undefined ? " — " + JSON.stringify(detail) : "")); console.log("  FAIL", name, detail !== undefined ? JSON.stringify(detail).slice(0, 400) : ""); } }

/* ---- Play's Worker in this process ---- */
const PORT = 4196, PLAY = "http://127.0.0.1:" + PORT;
class Files {                                           // /a/* from portal/a, as a local run serves them
  async fetch(req) {
    const p = new URL(req.url).pathname, f = path.join(ROOT, "portal", p);
    if (!p.startsWith("/a/") || p.includes("..") || !fs.existsSync(f) || !fs.statSync(f).isFile()) return new Response("not found", { status: 404 });
    const type = { ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" }[path.extname(f)] || "application/octet-stream";
    return new Response(fs.readFileSync(f), { headers: { "Content-Type": type + "; charset=utf-8" } });
  }
}
lib.setNow(Date.now());
const E = lib.env({ ALLOW_ORIGINS: "localhost", ASSETS: new Files(), SITE: PLAY });
const named = (lang, names, kind) => names.map((n, i) => ({ name: n, url: `https://p${i + 1}-${lang}.example.org/`, lang, kind: kind || "words", line: "A new puzzle every day", maker: "", checked: "2026-12-08" }));
await lib.importGames(E, named("en", ["Morning Words", "Flag Hunt", "Six Letters", "Number Ladder", "City Guess", "Daily Crossword", "Word Chain"])
  .concat(named("ar", ["كلمة اليوم", "أعلام", "أرقام", "مدن"], "knowledge"))
  .concat(named("de", ["Wortschatzsuchmaschine", "Flaggenrätselspielplatz", "Zahlenleiterherausforderung"], "words"))
  .concat(named("fo", ["Orðla"])));
const idOf = async (name) => (await lib.one(E, "SELECT id, slug FROM games WHERE name = ?", name));
const ids = {};
for (const n of ["Morning Words", "Flag Hunt", "Six Letters", "Number Ladder", "City Guess", "Daily Crossword", "Word Chain", "كلمة اليوم", "أعلام", "أرقام", "مدن", "Wortschatzsuchmaschine", "Flaggenrätselspielplatz", "Zahlenleiterherausforderung"]) ids[n] = await idOf(n);
/* every game plays inside Play when the lists take them (only such a game goes into a list); then the sites of six stop letting Play
   show them (OFF): they stay in their lists, last, and open on their own sites */
await E.DB.prepare("UPDATE games SET frame = 1").run();
const OFF = ["Morning Words", "Six Letters", "City Guess", "كلمة اليوم", "أرقام", "Flaggenrätselspielplatz"];
await lib.get(E, "/en/");                                    // Logicers' own games are written on the first request
const key = () => crypto.randomBytes(24).toString("base64url");
async function makeList(lang, name, games) {
  const k = key();
  const r = await lib.call(E, "POST", "/api/sp/make", { key: k, lang, name, games }, { origin: PLAY });
  if (!r.json || !r.json.ok) throw new Error("make: " + r.text);
  return { code: r.json.code, key: k };
}
const EN_ORDER = ["Morning Words", "Flag Hunt", "Six Letters", "Number Ladder", "City Guess", "Daily Crossword"];
const en = await makeList("en", "My mornings", EN_ORDER.map((n) => ids[n].id));
const ar = await makeList("ar", "ألعاب الصباح", ["كلمة اليوم", "أعلام", "أرقام", "مدن"].map((n) => ids[n].id));
const de = await makeList("de", "Meine Morgenspiele, lange Wörter", ["Flaggenrätselspielplatz", "Wortschatzsuchmaschine", "Zahlenleiterherausforderung"].map((n) => ids[n].id));
const outOnly = await makeList("en", "Only elsewhere", ["Morning Words", "Six Letters"].map((n) => ids[n].id));
for (const n of OFF) await E.DB.prepare("UPDATE games SET frame = 0 WHERE id = ?").bind(ids[n].id).run();
await E.DB.prepare("DELETE FROM gotd").run();                  // the day's game is drawn once (chat Score): the first request above drew it while every game played inside
const refused = await lib.call(E, "POST", "/api/sp/make", { key: key(), lang: "en", name: "Refused", games: [ids["Six Letters"].id] }, { origin: PLAY });

const web = http.createServer(async (req, res) => {
  try {
    const chunks = []; for await (const c of req) chunks.push(c);
    const headers = {}; for (const [k, v] of Object.entries(req.headers)) if (typeof v === "string" && !/^(host|connection|content-length)$/i.test(k)) headers[k] = v;
    headers["CF-Connecting-IP"] = "10.9." + (Math.floor(Math.random() * 250) + 1) + "." + (Math.floor(Math.random() * 250) + 1);
    const init = { method: req.method, headers, redirect: "manual" };
    if (chunks.length && req.method !== "GET" && req.method !== "HEAD") init.body = Buffer.concat(chunks);
    const r = new Request(PLAY + req.url, init);
    Object.defineProperty(r, "cf", { value: { country: "IT" } });
    const c = lib.ctx();
    const out = await lib.worker.fetch(r, E, c);
    const body = Buffer.from(await out.arrayBuffer());
    await c.done();
    const h = {}; out.headers.forEach((v, k) => { h[k] = v; });
    res.writeHead(out.status, h); res.end(body);
  } catch (e) { res.writeHead(500, { "Content-Type": "text/plain" }); res.end(String(e && e.stack || e)); }
});
await new Promise((r) => web.listen(PORT, "127.0.0.1", r));
const browser = await chromium.launch({ executablePath: process.env.PL_CHROME || "/usr/bin/google-chrome" });

/* a game: its own small page, on its own address */
const GAME = (host) => `<!doctype html><html><head><meta name="viewport" content="width=device-width"><style>body{margin:0;font:600 22px system-ui;display:grid;place-items:center;min-height:100vh;background:#fdfaf3;color:#222}b{display:block;font-size:44px;letter-spacing:8px;margin-top:12px}</style></head><body><div>${host.split(".")[0]}<b>W O R D S</b></div></body></html>`;
async function device(o) {
  const ctx = await browser.newContext(Object.assign({ locale: "en-GB", timezoneId: "Europe/Rome" }, o.ctx));
  await ctx.route(/^https:\/\/[a-z0-9-]+\.example\.org\//, (route) => route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: GAME(new URL(route.request().url()).host) }));
  await ctx.route(/^https:\/\/logicers\.com\//, (route) => route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: GAME("logicers") }));
  await ctx.addInitScript((c) => {
    if (location.origin !== c.play || sessionStorage.getItem("pl.seeded")) return;
    sessionStorage.setItem("pl.seeded", "1");
    if (c.lists) localStorage.setItem("portal.lists", JSON.stringify(c.lists));
    if (c.mine) localStorage.setItem("portal.mine", JSON.stringify(c.mine));
  }, { play: PLAY, lists: o.lists || null, mine: o.mine || null });
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", (e) => { if (!/ViewTransition opt-in disabled/.test(e.message)) errors.push("pageerror " + e.message); });      // these tests run without a cache: the browser may then open a page without its turn (chat Wall)
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push("console " + m.text()); });
  return { ctx, page, errors };
}
const PHONE = { viewport: { width: 390, height: 800 }, isMobile: true, hasTouch: true };
const SMALL = { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true };
const COMPUTER = { viewport: { width: 1280, height: 800 } };
const own = (l) => ({ v: 1, made: { [l.code]: l.key }, joined: {} });
const slugOf = (n) => ids[n].slug;
/* what the inside page shows of the playlist */
const queue = (page) => page.evaluate(() => {
  const q = document.querySelector("#in-q"), vis = (el) => !!el && !el.hidden && getComputedStyle(el).display !== "none" && el.getBoundingClientRect().width > 0;
  const items = [...document.querySelectorAll(".in-q-i")].map((li) => {
    const a = li.querySelector(".in-q-a"), r = a.getBoundingClientRect();
    return { name: li.querySelector(".in-q-t").textContent, now: li.classList.contains("is-now"), done: li.classList.contains("is-done"), out: li.classList.contains("is-out"),
      href: a.getAttribute("href"), blank: a.getAttribute("target") === "_blank", w: Math.round(r.width), h: Math.round(r.height), tick: !!li.querySelector(".in-q-s") };
  });
  const go = document.querySelector("#run-q"), bar = document.querySelector("#run"), fin = [...document.querySelectorAll(".in-fin")].filter(vis);
  return { shown: vis(q), head: (document.querySelector(".in-q-name") || {}).textContent, headHref: (document.querySelector(".in-q-to") || { getAttribute: () => "" }).getAttribute("href"),
    n: (document.querySelector(".in-q-n") || {}).textContent, items, go: vis(go), goText: go ? go.textContent : "", goHref: go && go.getAttribute("href"), goBlank: go && go.getAttribute("target") === "_blank",
    bar: vis(bar), barWord: vis(bar && bar.querySelector(".run-w")), fin: fin.length, more: vis(document.querySelector(".in-more")),
    overflow: document.documentElement.scrollWidth - innerWidth, card: Math.round(document.querySelector(".in-card").getBoundingClientRect().height),
    off: [...document.querySelectorAll(".in-bar > *, #in-q, #in-q > *")].filter((el) => vis(el)).map((el) => el.getBoundingClientRect()).filter((r) => r.left < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1).length };
});
const playedToday = (page) => page.evaluate(() => { const m = JSON.parse(localStorage.getItem("portal.mine") || "{}"); const d = new Date(); const t = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); return Object.keys(m.played || {}).filter((k) => m.played[k] === t); });

try {
  /* ---------------------------------------------------------------- a phone: the list in Yours' line opens to play (chat Hooks) */
  console.log("A phone, light (390 × 800)");
  const A = await device({ ctx: PHONE, lists: own(en) });
  await A.page.goto(PLAY + "/en/");
  await A.page.waitForSelector(`li.space-own a.space-a[href="/s/${en.code}/#play"]`, { timeout: 8000 }).catch(() => null);
  const tileHref = await A.page.locator("li.space-own a.space-a").first().getAttribute("href").catch(() => "");
  check("Yours' line: an own list opens to play", tileHref === `/s/${en.code}/#play`, tileHref);
  await A.page.locator("li.space-own a.space-a").first().click();
  await A.page.waitForURL(/\/play\/#run$/, { timeout: 8000 }).catch(() => null);
  check("straight into the first game that plays inside Play (Flag Hunt)", A.page.url() === `${PLAY}/en/g/${slugOf("Flag Hunt")}/play/#run`, A.page.url());
  await A.page.waitForSelector("#in-q:not([hidden])", { timeout: 5000 }).catch(() => null);
  await A.page.waitForTimeout(400);
  let q = await queue(A.page);
  check("it counted as a play", (await playedToday(A.page)).includes(ids["Flag Hunt"].id));
  check("the playlist shows, under the game", q.shown, q);
  check("its order: inside first, then the others", q.items.map((x) => x.name).join(" | ") === "Flag Hunt | Number Ladder | Daily Crossword | Morning Words | Six Letters | City Guess", q.items.map((x) => x.name));
  check("the game on screen marked and ticked; the others to come", q.items[0].now && q.items[0].done && q.items.slice(1).every((x) => !x.now && !x.done), q.items);
  check("those on their own sites carry the arrow and open in a new tab", q.items.slice(3).every((x) => x.out && x.tick && x.blank), q.items.slice(3));
  check("the next inside opens here, in the run", q.items[1].href === `/en/g/${slugOf("Number Ladder")}/play/#run` && !q.items[1].blank, q.items[1]);
  check("Next game at the line's end, with its word; the bar's own goes", q.go && /Next game/.test(q.goText) && !q.bar, { go: q.go, text: q.goText, bar: q.bar });
  check("every coin is a 44 px tap or more", q.items.every((x) => x.w >= 44 && x.h >= 44), q.items.map((x) => [x.w, x.h]));
  check("nothing off screen, no sideways scroll", q.overflow <= 0 && q.off === 0, q);
  check("the game keeps most of the screen", q.card >= 560, q.card);
  await A.page.screenshot({ path: path.join(SHOTS, "phone-390-light.png") });
  /* Next game, through the run. Chat Hooks (H3): the first two games of a day not rated on this device ask for stars, in a sheet over the
     game; its Next game goes on without a rating. Chat Fix (14 Dec 2026, F4): after a real play only, a minute of it on the screen; the
     page's clock is moved on here. Chat Score (16 Dec 2026, S1): the sheet is the result's, on every Next game */
  const played = (pg) => pg.evaluate(() => { const now = Date.now.bind(Date); Date.now = () => now() + 61000; });
  await played(A.page);
  await A.page.locator("#run-q").click();
  await A.page.waitForSelector("#sheet-rate[open]", { timeout: 4000 }).catch(() => null);
  const rs = await A.page.evaluate(() => { const d = document.querySelector("#sheet-rate"); return d && d.open ? { stars: d.querySelectorAll(".rs-b").length, next: d.querySelector(".rs-next").getAttribute("href") } : null; });
  check("stars after a game: the sheet rises on Next game (five stars, Next game to where the button went)", rs && rs.stars === 5 && rs.next === `/en/g/${slugOf("Number Ladder")}/play/#run`, rs);
  await A.page.screenshot({ path: path.join(SHOTS, "phone-390-stars.png") });
  /* S2, S4: a text that does not name the game stays here; the game's own is read, with the place and the day's bars */
  await A.ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: PLAY });
  for (const v of ["1/6", "3/6", "4/6", "4/6", "4/6", "5/6", "5/6", "6/6", "X/6", "X/6"]) await lib.call(E, "POST", "/api/result", { game: ids["Flag Hunt"].id, id: lib.device(), text: "Flag Hunt #9 " + v }, { origin: PLAY });
  const asked = []; A.page.on("request", (r) => { if (r.url().endsWith("/api/result")) asked.push(r.postData()); });
  const paste = async (pg, text) => { await pg.evaluate((t) => navigator.clipboard.writeText(t), text); await pg.locator("#sheet-rate [data-rs-paste]").click(); await pg.waitForTimeout(500); };
  const sheet = (pg) => pg.evaluate(() => { const d = document.querySelector("#sheet-rate"), vis = (x) => !!x && x.getClientRects().length > 0, q = (s) => d.querySelector(s), r = d.getBoundingClientRect();
    return { open: d.open, read: d.classList.contains("is-read"), say: vis(q(".rs-v")) ? q(".rs-v").textContent : "", better: vis(q(".rs-better")) ? q(".rs-better").textContent : "", not: vis(q('.rs-err[data-e="not"]')),
      h: vis(q(".rs-rb")) ? q("#rs-rb-h").textContent : "", bars: vis(q(".rs-rb")) ? [...d.querySelectorAll(".rb-i")].map((x) => x.querySelector(".rb-n").textContent + (x.classList.contains("is-me") ? "*" : "")) : [], stars: vis(q(".rs-s")), next: vis(q(".rs-next")), share: vis(q(".rs-share")), dice: vis(q(".rs-dice")), tm: vis(q(".rs-tm")),
      small: [...d.querySelectorAll("button, a, textarea")].filter(vis).map((x) => x.getBoundingClientRect()).filter((b) => b.width < 43.5 || b.height < 43.5).length, side: d.scrollWidth - d.clientWidth, off: r.left < -1 || r.right > innerWidth + 1 || r.top < -1 }; });
  await paste(A.page, "my password is hunter22");
  let sc = await sheet(A.page);
  check("Score: a text that does not name the game is not sent; the sheet says so", sc.not && !sc.read && asked.length === 0, [sc, asked]);
  await paste(A.page, "Flag Hunt #9 3/6\n🟨⬛🟩\n🟩🟩🟨\n🟩🟩🟩");
  sc = await sheet(A.page);
  check("Score: the game's result: what was read, the place, 7 bars with its own marked", sc.read && sc.say === "3/6" && sc.better === "Better than 72% of players" && sc.bars.join(" ") === "1 2 3* 4 5 6 X" && !sc.not, sc);
  check("Score: the last 7 days' dates over the bars, no words", /^[A-Z][a-z]{2} \d{1,2}(, \d{4})?\s?–\s?([A-Z][a-z]{2} )?\d{1,2}(, \d{4})?$/.test(sc.h), sc.h);
  check("Score: every tap 44 px, nothing off the sheet", sc.small === 0 && sc.side <= 0 && !sc.off, sc);
  check("Score: the device keeps the value, not the text", await A.page.evaluate(() => { const r = JSON.parse(localStorage.getItem("portal.res")), k = Object.keys(r); return k.length === 1 && r[k[0]].s === "3/6" && !/🟩|#9/.test(JSON.stringify(r)); }));
  await A.page.screenshot({ path: path.join(SHOTS, "phone-390-result.png") });
  await A.page.locator("#sheet-rate .rs-next").click();
  await A.page.waitForURL(new RegExp(`/en/g/${slugOf("Number Ladder")}/play/#run$`), { timeout: 8000 }).catch(() => null);
  await A.page.waitForTimeout(400);
  q = await queue(A.page);
  check("Next game: Number Ladder, here", A.page.url().endsWith(`/en/g/${slugOf("Number Ladder")}/play/#run`), A.page.url());
  check("now the second is marked; two ticks", q.items[1].now && q.items.filter((x) => x.done).length === 2, q.items.map((x) => [x.name, x.now, x.done]));
  await played(A.page);
  await A.page.locator("#run-q").click();
  await A.page.waitForSelector("#sheet-rate[open]", { timeout: 4000 }).catch(() => null);
  check("the second game of the day asks too", await A.page.evaluate(() => !!document.querySelector("#sheet-rate[open]")));
  await A.page.locator("#sheet-rate .sheet-x").click();                  // Close goes on as well
  await A.page.waitForURL(new RegExp(`/en/g/${slugOf("Daily Crossword")}/play/#run$`), { timeout: 8000 }).catch(() => null);
  await A.page.waitForTimeout(400);
  q = await queue(A.page);
  check("the third inside; Next game now opens Morning Words on its own site, in a new tab", q.goHref === "https://p1-en.example.org/" && q.goBlank, [q.goHref, q.goBlank]);
  await A.page.screenshot({ path: path.join(SHOTS, "phone-390-third.png") });
  const [tab] = await Promise.all([A.ctx.waitForEvent("page"), A.page.locator("#run-q").click()]);   // not a minute on the screen yet: no sheet
  await tab.waitForLoadState().catch(() => null); await tab.close();
  await A.page.waitForTimeout(500);
  q = await queue(A.page);
  check("back on Play: Morning Words ticked, Next game goes on (Six Letters)", q.items[3].done && q.goHref === "https://p3-en.example.org/", [q.items[3], q.goHref]);
  for (let i = 0; i < 2; i++) { const [t] = await Promise.all([A.ctx.waitForEvent("page"), A.page.locator("#run-q").click()]); await t.close(); await A.page.waitForTimeout(400); }
  q = await queue(A.page);
  check("all played: All played today at the line's end, no Next game", !q.go && q.fin === 1 && q.items.every((x) => x.done), { go: q.go, fin: q.fin });
  await A.page.screenshot({ path: path.join(SHOTS, "phone-390-all-played.png") });
  await A.page.locator(".in-fin:visible").click(); await A.page.waitForTimeout(400);
  sc = await sheet(A.page);
  check("Score: All played today opens the end's sheet: Share and a Random game, no Next game, no Tomorrow on a list's run", sc.open && sc.share && sc.dice && !sc.next && !sc.tm && sc.small === 0, sc);
  await A.page.locator("#sheet-rate .sheet-x").click(); await A.page.waitForTimeout(300);
  check("Score: there Close only closes", !(await sheet(A.page)).open && A.page.url().endsWith(`/en/g/${slugOf("Daily Crossword")}/play/#run`), A.page.url());
  check("no error on the phone", A.errors.length === 0, A.errors);
  await A.ctx.close();

  /* ---------------------------------------------------------------- Next game asks to be tapped after a minute */
  console.log("The pulse");
  const P = await device({ ctx: PHONE, lists: own(en) });
  await P.page.clock.install();
  await P.page.goto(PLAY + "/s/" + en.code + "/#play");
  await P.page.waitForURL(/\/play\/#run$/, { timeout: 8000 }).catch(() => null);
  await P.page.waitForSelector("#run-q:not([hidden])", { timeout: 5000 }).catch(() => null);
  check("not before a minute", !(await P.page.locator("#run-q").evaluate((x) => x.classList.contains("is-ready"))));
  await P.page.clock.runFor(61000);
  check("after a minute it pulses", await P.page.locator("#run-q").evaluate((x) => x.classList.contains("is-ready") && getComputedStyle(x).animationName === "pl-ready"));
  await P.ctx.close();

  /* ---------------------------------------------------------------- a computer, light and dark */
  for (const scheme of ["light", "dark"]) {
    console.log("A computer, " + scheme + " (1280 × 800)");
    const C = await device({ ctx: Object.assign({ colorScheme: scheme }, COMPUTER), lists: own(en) });
    await C.page.goto(PLAY + "/s/" + en.code + "/#play");
    await C.page.waitForURL(/\/play\/#run$/, { timeout: 8000 }).catch(() => null);
    await C.page.waitForSelector("#in-q:not([hidden])", { timeout: 5000 }).catch(() => null);
    await C.page.waitForTimeout(500);
    const c = await queue(C.page);
    check(scheme + ": the playlist beside the game, in More's place", c.shown && !c.more, c);
    check(scheme + ": headed by the list's name, a link back to it, with today's count", c.head === "My mornings" && c.headHref === "/s/" + en.code + "/" && c.n === "1/6", [c.head, c.headHref, c.n]);
    check(scheme + ": each game with its name", c.items.length === 6 && c.items.every((x) => x.name && x.h >= 44), c.items.map((x) => [x.name, x.h]));
    check(scheme + ": Next game in the bar, with its word; none under the game", c.bar && c.barWord && !c.go, [c.bar, c.barWord, c.go]);
    check(scheme + ": nothing off screen", c.overflow <= 0 && c.off === 0, c);
    await C.page.screenshot({ path: path.join(SHOTS, "computer-1280-" + scheme + ".png") });
    check(scheme + ": no error", C.errors.length === 0, C.errors);
    await C.ctx.close();
  }

  /* ---------------------------------------------------------------- Yours' run has the same playlist */
  console.log("Yours' run");
  const today = new Date().toISOString().slice(0, 10);
  const mine = { v: 1, star: [ids["Six Letters"].id, ids["Flag Hunt"].id, ids["City Guess"].id, ids["Number Ladder"].id], played: {}, streak: { n: 0, last: "" }, week: { w: "", ids: [] }, t: {},
    g: Object.fromEntries(["Six Letters", "Flag Hunt", "City Guess", "Number Ladder"].map((n) => [ids[n].id, ["en", ids[n].slug, n, ""]])) };
  const Y = await device({ ctx: COMPUTER, mine });
  /* chat Look, 12 Dec 2026 (L3): the run starts from the Today card's Play, with the game of the day; the fixed Play shows only once
     the card is out of view */
  await Y.page.goto(PLAY + "/en/");
  await Y.page.waitForTimeout(400);
  const gotd = await Y.page.$eval(".td-g .tile-name", (e) => e.textContent);
  await Y.page.locator("#td-play").click();
  await Y.page.waitForURL(/\/en\/g\/[a-z0-9-]+\/play\/#run$/, { timeout: 8000 }).catch(() => null);
  check("Yours' run: the Today card's Play opens the game of the day inside Play, in this tab", /\/en\/g\/[a-z0-9-]+\/play\/#run$/.test(Y.page.url()), Y.page.url());
  await Y.page.waitForURL(/\/play\/#run$/, { timeout: 8000 }).catch(() => null);
  await Y.page.waitForSelector("#in-q:not([hidden])", { timeout: 5000 }).catch(() => null);
  await Y.page.waitForTimeout(400);
  const y = await queue(Y.page);
  const yNames = y.items.map((x) => x.name);
  check("Yours' run: headed Yours, back to the language's page", y.head === "Yours" && y.headHref === "/en/", [y.head, y.headHref]);
  const want = [gotd, "Same Energy"].concat(["Flag Hunt", "Number Ladder", "Six Letters", "City Guess"].filter((n) => n !== gotd)).slice(0, 5);
  check("Yours' run: the game of the day, Logicers' first game (Same Energy), then Yours inside, then the others; five", yNames.join(" | ") === want.join(" | "), [yNames, want]);
  void today;
  await Y.page.screenshot({ path: path.join(SHOTS, "computer-1280-yours.png") });
  check("Yours: no error", Y.errors.length === 0, Y.errors);
  await Y.ctx.close();

  /* ---------------------------------------------------------------- Score: the day's end on the Today card (chat Score, S5, S6) */
  console.log("Score: five played");
  for (const [name, lang, ctx] of [["phone, 390", "en", PHONE], ["phone, 320, Arabic, dark", "ar", Object.assign({ colorScheme: "dark" }, SMALL)], ["computer, 1280", "en", COMPUTER]]) {
    const S = await device({ ctx: Object.assign({ acceptDownloads: true }, ctx) }), pg = S.page;
    await S.ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: PLAY });
    await S.ctx.addInitScript(() => { window.__shared = []; navigator.canShare = (x) => !!(x && x.files && x.files.length); navigator.share = (x) => { window.__shared.push({ text: x.text, type: x.files && x.files[0] && x.files[0].type, size: x.files && x.files[0] && x.files[0].size }); return Promise.resolve(); }; });
    await pg.goto(PLAY + "/" + lang + "/"); await pg.waitForTimeout(700);
    const look = () => pg.evaluate(() => { const c = document.querySelector("#td-c"), vis = (s) => { const x = c.querySelector(s); return !!x && x.checkVisibility({ visibilityProperty: true }); }, r = [...c.querySelectorAll("a:not(.tile-name), button")].filter((x) => x.checkVisibility({ visibilityProperty: true }) && x.tabIndex >= 0).map((x) => x.getBoundingClientRect());
      return { h: Math.round(c.getBoundingClientRect().height * 10) / 10, play: vis("#td-play"), share: vis(".td-share"), dice: vis(".td-dice"), save: vis(".td-save"), coins: vis("#td-coins"), left: vis("#td-left"), tm: vis(".td-tm"), next: vis(".td-next") ? c.querySelector(".td-next").textContent : "", over: document.documentElement.scrollWidth - innerWidth, small: r.filter((b) => b.height < 39.5).length }; });
    const before = await look();
    await pg.evaluate(() => { const run = JSON.parse(localStorage.getItem("portal.run")), d = new Date(), day = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), m = { v: 1, star: [], t: {}, g: {}, played: {}, week: { w: "", ids: [] }, streak: { n: 4, last: day } };
      run.list.forEach((p) => { m.played[p.id] = day; }); for (let i = run.list.length; i < 5; i++) m.played["x" + i] = day;
      localStorage.setItem("portal.mine", JSON.stringify(m)); localStorage.setItem("portal.me", "3915"); localStorage.setItem("portal.day", JSON.stringify({ day, g: run.list }));
      localStorage.setItem("portal.res", JSON.stringify({ [run.list[0].id]: { d: new Date().toISOString().slice(0, 10), t: day, k: "tries", v: 3, s: "3/6" } })); });
    await pg.goto(PLAY + "/" + lang + "/"); await pg.waitForTimeout(1600);
    const at5 = await look();
    check(name + ": before five, Play, Save and the line of coins", before.play && before.save && before.coins && before.left && !before.share && !before.dice && !before.tm, before);
    check(name + ": at five, Share, the dice, Tomorrow and the time left beside a blurred coin, over the line of five (chat Wall)", !at5.play && at5.share && at5.dice && !at5.save && at5.coins && !at5.left && at5.tm && /[0-9٠-٩]/.test(at5.next), at5);
    check(name + ": the card keeps its height; nothing off screen", Math.abs(at5.h - before.h) < 1 && at5.over <= 0 && at5.small === 0, [before.h, at5]);
    await pg.screenshot({ path: path.join(SHOTS, "five-" + name.replace(/[^a-z0-9]+/gi, "-").toLowerCase() + ".png") });
    if (ctx === COMPUTER) {
      const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 8000 }).catch(() => null), pg.locator(".td-share").click()]);
      const file = path.join(SHOTS, "day-en.png");
      if (dl) await dl.saveAs(file);
      const b = dl ? fs.readFileSync(file) : Buffer.alloc(30);
      check(name + ": Share saves the picture, 1080 by 1350", !!dl && /^play-logicers-\d{4}-\d\d-\d\d\.png$/.test(dl.suggestedFilename()) && b.readUInt32BE(16) === 1080 && b.readUInt32BE(20) === 1350, dl && dl.suggestedFilename());
      const t = await pg.evaluate(() => navigator.clipboard.readText());
      check(name + ": and copies the text", /^Play English · Dec \d+\n✅ .+ 3\/6\n(✅ .+\n){1,4}🔥4\nhttp:\/\/127\.0\.0\.1:\d+\/en\/\?s=1$/.test(t), t);
    } else {
      await pg.locator(".td-share").click(); await pg.waitForTimeout(400);
      const sh = await pg.evaluate(() => window.__shared);
      check(name + ": Share hands the picture and the text to the phone's own sheet", sh.length === 1 && sh[0].type === "image/png" && sh[0].size > 10000 && sh[0].text.endsWith("/" + lang + "/?s=1"), sh);
    }
    check(name + ": no error", S.errors.length === 0, S.errors);
    await S.ctx.close();
  }
  /* a language with one game: no Random game, so no dice at five, also after the page is shown again (17 Dec 2026: it came back there
     and opened nothing) */
  {
    const S = await device({ ctx: PHONE }), pg = S.page;
    await pg.goto(PLAY + "/fo/"); await pg.waitForTimeout(500);
    await pg.evaluate(() => { const d = new Date(), day = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), played = { [document.querySelector(".td-g").dataset.game]: day }; for (let i = 0; i < 4; i++) played["x" + i] = day;
      localStorage.setItem("portal.mine", JSON.stringify({ v: 1, star: [], t: {}, g: {}, played, week: { w: "", ids: [] }, streak: { n: 1, last: day } })); });
    await pg.goto(PLAY + "/fo/"); await pg.waitForTimeout(900);
    const see = () => pg.evaluate(() => { const vis = (x) => x.getClientRects().length > 0; return { share: vis(document.querySelector("#td-c .td-share")), dead: [...document.querySelectorAll("[data-dice]")].filter((x) => vis(x) && !x.getAttribute("href")).length, dice: [...document.querySelectorAll("#td-c [data-dice]")].filter(vis).length }; });
    const one = await see();
    await pg.evaluate(() => { window.dispatchEvent(new Event("pageshow")); document.dispatchEvent(new Event("visibilitychange")); window.dispatchEvent(new Event("focus")); }); await pg.waitForTimeout(200);
    const again = await see();
    check("one game: at five Share alone, no dice that opens nothing, also when the page comes back", one.share && again.share && !one.dice && !again.dice && !one.dead && !again.dead && S.errors.length === 0, [one, again, S.errors]);
    await S.ctx.close();
  }

  /* ---------------------------------------------------------------- a list whose games all open on their own sites */
  console.log("A list with no game that plays inside");
  const O = await device({ ctx: PHONE, lists: own(outOnly) });
  await O.page.goto(PLAY + "/s/" + outOnly.code + "/#play");
  await O.page.waitForTimeout(800);
  check("it stays on the list's page, #play taken out", O.page.url() === PLAY + "/s/" + outOnly.code + "/", O.page.url());
  check("its Play is ready", await O.page.locator("#sp-play").evaluate((x) => x.classList.contains("is-ready")));
  check("nothing counted", (await playedToday(O.page)).length === 0);
  await O.page.screenshot({ path: path.join(SHOTS, "phone-390-list-ready.png") });
  await O.ctx.close();

  /* ---------------------------------------------------------------- only games that play inside Play go into a list */
  console.log("Only games that play inside Play, and add to a list while playing");
  check("the server refuses a game Play may not show", refused.json && refused.json.e === "nogame", refused.json);
  for (const [w, ctx] of [[390, PHONE], [320, SMALL]]) {
    const S = await device({ ctx, lists: own(en) });
    await S.page.goto(PLAY + "/en/g/" + slugOf("Word Chain") + "/play/");
    await S.page.waitForTimeout(500);
    const bar = await S.page.evaluate(() => {
      const R = (e) => e.getBoundingClientRect(), vis = (e) => !!e && R(e).width > 0 && getComputedStyle(e).display !== "none";
      const parts = [".back", ".in-brand", ".in-sep", ".in-coin", ".in-name-t", ".in-save", ".in-sp[data-sp-add]", ".in-open"].map((s) => document.querySelector(s)).filter(vis).map(R).sort((a, b) => a.left - b.left);
      let over = false; for (let i = 1; i < parts.length; i++) if (parts[i].left < parts[i - 1].right - 1) over = true;
      const b = document.querySelector(".in-sp[data-sp-add]"), r = R(b), nm = R(document.querySelector(".in-name-t"));
      return { over, w: Math.round(r.width), h: Math.round(r.height), name: Math.round(nm.width), out: parts.some((p) => p.right > innerWidth + 1), label: b.getAttribute("aria-label") };
    });
    check(w + ": add to a list in the bar, 44 px, a name, nothing meets, the game's name still shows", !bar.over && !bar.out && bar.w >= 44 && bar.h >= 44 && bar.label === "Lists" && bar.name >= 40, bar);
    if (w === 390) {
      await S.page.locator(".in-sp[data-sp-add]").click();
      await S.page.waitForSelector("dialog.sheet-spa[open] button.sp-li[data-code]:not([aria-busy])", { timeout: 8000 }).catch(() => null);
      await S.page.screenshot({ path: path.join(SHOTS, "phone-390-add-while-playing.png") });
      await S.page.locator(`dialog.sheet-spa[open] button.sp-li[data-code="${en.code}"]`).click();
      await S.page.waitForTimeout(800);
      const pressed = await S.page.locator(`dialog.sheet-spa[open] button.sp-li[data-code="${en.code}"]`).getAttribute("aria-pressed");
      const now = (await lib.get(E, "/api/sp/" + en.code)).json.space.games.map((g) => g.name);
      check("tapped while playing: Word Chain is in My mornings", pressed === "true" && now.includes("Word Chain"), [pressed, now]);
    }
    check(w + ": no error", S.errors.length === 0, S.errors);
    await S.ctx.close();
  }
  /* a device with no list yet (chat Stay, 9 Dec 2026): the bar's + is Save, one tap; the list button waits for a list of its own */
  const N = await device({ ctx: PHONE });
  await N.page.goto(PLAY + "/en/g/" + slugOf("Flag Hunt") + "/play/");
  await N.page.waitForTimeout(400);
  check("no list yet: no list button in the bar", await N.page.locator(".in-sp[data-sp-add]").isHidden());
  await N.page.locator(".in-save").click();
  await N.page.waitForTimeout(200);
  check("no list yet: + keeps the game in Yours", (await N.page.locator(".in-save").getAttribute("aria-pressed")) === "true"
    && (await N.page.evaluate((id) => JSON.parse(localStorage.getItem("portal.mine") || "{}").star.includes(id), ids["Flag Hunt"].id)));
  await N.ctx.close();
  /* tiles and a game's page, on a computer that holds a list's key; the New list sheet's search */
  const T = await device({ ctx: COMPUTER, lists: own(en) });
  await T.page.goto(PLAY + "/en/");
  await T.page.waitForTimeout(800);
  const tiles = await T.page.evaluate(() => [...document.querySelectorAll("li.tile[data-game]:not(.space-tile)")].filter((li) => li.querySelector(".tile-sp")).map((li) => [li.querySelector(".tile-name").textContent, !!li.getAttribute("data-inside")]));
  check("cards: no add to a list on a card (chat Look, 12 Dec 2026: a card has one button; add to a list is on the game's page and in the inside bar)", tiles.length === 0, tiles);
  await T.page.goto(PLAY + "/en/g/" + slugOf("Flag Hunt") + "/");
  check("a game's page that plays inside Play: add to a list", await T.page.locator("article.game [data-sp-add]:not([hidden])").count() === 1);
  await T.page.goto(PLAY + "/en/g/" + slugOf("Six Letters") + "/");
  check("a game's page that plays elsewhere: no add to a list", (await T.page.locator("article.game [data-sp-add]").count()) === 0);
  await T.page.goto(PLAY + "/en/");
  /* chat Hooks (Look's "Left 1"): the device's lists are in Yours' line and the Lists row shows only with a featured list, so New list's
     sheet is opened here as section 25 of check.py opens it (Share in Yours' head and add to a list open the same sheet) */
  await T.page.evaluate(() => document.querySelector("[data-sp-new]").click());
  await T.page.waitForSelector("dialog.sheet-spm[open] input.sp-q", { timeout: 8000 }).catch(() => null);
  const q1 = T.page.locator("dialog.sheet-spm[open] input.sp-q");
  const find = async (t) => { await q1.fill(t); await T.page.waitForTimeout(700); return T.page.evaluate(() => [...document.querySelectorAll("dialog.sheet-spm[open] .sp-r .sp-r-n")].map((x) => x.textContent)); };
  const f1 = await find("Six"), f2 = await find("Flag");
  check("New list's search: a game that plays elsewhere is not offered, one that plays inside is", !f1.includes("Six Letters") && f2.includes("Flag Hunt"), [f1, f2]);
  check("tiles and sheets: no error", T.errors.length === 0, T.errors);
  await T.ctx.close();

  /* ---------------------------------------------------------------- a learner's day (chat Passport, 17 Dec 2026; P1, P2) */
  for (const [w, ctx] of [["phone", PHONE], ["computer, dark", Object.assign({ colorScheme: "dark" }, COMPUTER)], ["320", SMALL]]) {
    console.log("Passport, " + w);
    const P = await device({ ctx }), pg = P.page, seen = (s) => pg.locator(s).isVisible();
    await pg.goto(PLAY + "/de/"); await pg.waitForTimeout(700);
    check(w + ": the first page is the home language: no button there, the passport with no number", !(await seen("#td-learn")) && (await seen("#pass-b")) && !(await seen(".pass-n")));
    await pg.goto(PLAY + "/en/"); await pg.waitForTimeout(700);
    const before = await pg.evaluate(() => document.querySelector("#td-c").getBoundingClientRect().height);
    const l = await pg.evaluate(() => { const r = document.querySelector("#td-learn").getBoundingClientRect(), g = document.querySelector(".td-g").getBoundingClientRect(), d = document.querySelector(".td-d").getBoundingClientRect(); return [r.width, r.height, r.bottom <= g.top, r.left >= d.right, r.right <= innerWidth]; });
    check(w + ": I'm learning this, on another language's Today card: 44 px or more, over nothing", l[0] >= 44 && l[1] >= 44 && l[2] && l[3] && l[4], l);
    await pg.locator("#td-learn").click();
    const on = await pg.evaluate(() => [document.querySelector("#td-learn").getAttribute("aria-pressed"), document.querySelector("#td-c").getBoundingClientRect().height, document.querySelector(".td-g").dataset.game]);
    check(w + ": one tap turns it on, and the card keeps its height", on[0] === "true" && on[1] === before, [on, before]);
    await pg.goto(PLAY + "/de/"); await pg.waitForTimeout(700);
    const run = await pg.evaluate(() => [...document.querySelectorAll("#td-coins li")].map((li) => [li.dataset.game, (li.querySelector(".lang-chip") || {}).textContent || ""]));
    check(w + ": the home page's run ends with that language's game of the day, its code on the coin", run.length >= 1 && run.length <= 4 && run.at(-1)[0] === on[2] && run.at(-1)[1] === "EN" && run.slice(0, -1).every((x) => !x[1]), run);
    await pg.locator("#td-coins li:last-child a").click();
    await pg.waitForURL(/\/en\/g\/[^/]+\/play\/#run$/, { timeout: 8000 }).catch(() => null);
    await pg.waitForSelector("#in-q:not([hidden])", { timeout: 5000 }).catch(() => null); await pg.waitForTimeout(400);
    const ins = await pg.evaluate(() => [document.querySelector(".in-bar .back").getAttribute("href"), document.querySelector(".in-q-to").getAttribute("href"), document.querySelector(".in-q-name").textContent, document.querySelectorAll(".in-q-i .lang-chip").length, (document.querySelector("#run-q") || {}).hidden, document.documentElement.scrollWidth - innerWidth]);
    check(w + ": its inside page goes on with the home page's run, and leads back there", ins[0] === "/de/" && ins[1] === "/de/" && ins[2] === "Play Deutsch" && ins[3] === 1 && ins[4] === false && ins[5] <= 0, ins);
    await pg.screenshot({ path: path.join(SHOTS, "passport-inside-" + w.replace(/[^a-z0-9]+/g, "-") + ".png") });
    await pg.locator(".in-bar .back").click(); await pg.waitForURL(/\/de\/$/); await pg.waitForTimeout(900);
    const coin = await pg.evaluate(() => [document.querySelector(".pass-n").textContent, document.querySelectorAll(".pass-mark").length, Object.keys(JSON.parse(localStorage.getItem("portal.pass")).l)]);
    check(w + ": the play stamped English, not the page's language; the number and its mark are on the coin", coin[0] === "1" && coin[1] === 1 && coin[2].join() === "en", coin);
    await pg.locator("#pass-b").click(); await pg.waitForTimeout(400);
    const sh = await pg.evaluate(() => { const r = (e) => e.getBoundingClientRect(), li = [...document.querySelectorAll("#sheet-pass .pass-i")], a = li.map((x) => x.querySelector(".pass-a"));
      return { n: li.length, open: document.querySelectorAll("#sheet-langs li[data-lang]").length, inked: li.map((x) => x.classList.contains("is-in")), first: a[0].getAttribute("href"), k: document.querySelector(".pass-k").textContent,
        tap: a.every((x) => r(x).width >= 44 && r(x).height >= 44), cut: a.filter((x) => { const t = x.querySelector(".pass-t"); return t.scrollWidth > t.clientWidth + 1; }).map((x) => x.textContent), off: document.documentElement.scrollWidth - innerWidth }; });
    check(w + ": the sheet has every open language, English first in ink, the others faint, each a link", sh.n === sh.open && sh.inked[0] && sh.inked.slice(1).every((x) => !x) && sh.first === "/en/" && sh.k === "1 / " + sh.open && sh.tap && !sh.cut.length && sh.off <= 0, sh);
    await pg.screenshot({ path: path.join(SHOTS, "passport-sheet-" + w.replace(/[^a-z0-9]+/g, "-") + ".png") });
    await pg.locator("#sheet-pass .pass-a").first().click(); await pg.waitForURL(/\/en\/$/); await pg.waitForTimeout(700);
    await pg.locator("#td-learn").click(); await pg.goto(PLAY + "/de/"); await pg.waitForTimeout(700);
    check(w + ": a stamp opens its language; a second tap on the button turns it off, and the home page's run is its own again", (await pg.locator("#td-coins .lang-chip").count()) === 0);
    check(w + ": no error", P.errors.length === 0, P.errors);
    await P.ctx.close();
  }
  /* ---------------------------------------------------------------- right to left, long words, a small phone */
  for (const [name, list, ctx] of [["Arabic, 390", ar, PHONE], ["Arabic, 1280, dark", ar, Object.assign({ colorScheme: "dark" }, COMPUTER)], ["German, 320", de, SMALL], ["German, 1280", de, COMPUTER]]) {
    console.log(name);
    const D = await device({ ctx, lists: own(list) });
    await D.page.goto(PLAY + "/s/" + list.code + "/#play");
    await D.page.waitForURL(/\/play\/#run$/, { timeout: 8000 }).catch(() => null);
    await D.page.waitForSelector("#in-q:not([hidden])", { timeout: 5000 }).catch(() => null);
    await D.page.waitForTimeout(500);
    const d = await queue(D.page);
    check(name + ": the playlist shows, nothing off screen", d.shown && d.overflow <= 0 && d.off === 0, d);
    check(name + ": every tap 44 px or more", d.items.every((x) => x.w >= 44 && x.h >= 44), d.items.map((x) => [x.w, x.h]));
    if (ctx === SMALL || ctx === PHONE) check(name + ": Next game there, the game still big", d.go && d.card >= (ctx === SMALL ? 430 : 560), [d.go, d.card]);
    await D.page.screenshot({ path: path.join(SHOTS, name.replace(/[^a-z0-9]+/gi, "-").toLowerCase() + ".png") });
    check(name + ": no error", D.errors.length === 0, D.errors);
    await D.ctx.close();
  }
} finally {
  await browser.close();
  web.close();
}
console.log(`\n${pass} passed, ${fails.length} failed` + (fails.length ? ":\n  " + fails.join("\n  ") : ""));
console.log("pictures: " + SHOTS);
process.exit(fails.length ? 1 : 0);
