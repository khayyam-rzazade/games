/* Play Logicers, 22 Dec 2026: the wall the whole way, in Chrome (chat Wall; claude/play-wall-22dec.md).
   node portal/tests/wall.test.mjs        (PL_CHROME=<path to Chrome>, PL_SHOTS=<folder for the pictures>, default /tmp/wall-shots; about 4 minutes)
   The real Worker runs in this process over Node's SQLite and serves Play on 127.0.0.1 with portal/a as it stands; the games' pictures
   are drawn here and their own sites cannot be reached. Nothing leaves this computer.
     - the home on a phone: a box in front with its name; a sideways stroke turns the drum and it rests with a box in the middle, up and
       down still moves the page; a tap opens the game, back brings the wall again; the dice opens a game that plays inside, counted once;
       at most 22 pictures before the first touch; nothing moves the page (CLS), the claim is the largest paint;
     - on a computer: the box under the mouse comes forward with its name, the arrows walk from box to box, Enter opens it;
     - the graphics chip's memory lost: the picture of the room is back, then the room again;
     - without WebGL 2 the picture of the room stays and the dice opens a game; with motion off all lights are on and nothing moves;
     - today's card: each game played drops into the line and lights up, the next one comes; the fifth lights the room, once a day; a game
       that opens in a tab of its own too;
     - a card grows into its page and back (not where motion is off);
     - 320 to 1920 wide, light and dark, right to left: nothing off screen, every control 44 px, no title cut, no error. */
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const lib = await import(path.join(ROOT, "server/portal/test/lib.mjs"));
const { chromium } = createRequire(path.join(ROOT, "server/portal/package.json"))("playwright");
const SHOTS = process.env.PL_SHOTS || "/tmp/wall-shots";
fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0; const fails = [];
function check(name, ok, detail) { if (ok) { pass++; console.log("  ok  ", name); } else { const d = detail !== undefined ? " " + JSON.stringify(detail).slice(0, 500) : ""; fails.push(name + d); console.log("  FAIL", name + d); } }

/* ---- Play's Worker in this process ---- */
const PORT = 4197, PLAY = "http://127.0.0.1:" + PORT;
class Files {
  async fetch(req) {
    const p = new URL(req.url).pathname, f = path.join(ROOT, "portal", p);
    if (!p.startsWith("/a/") || p.includes("..") || !fs.existsSync(f) || !fs.statSync(f).isFile()) return new Response("not found", { status: 404 });
    const type = { ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp" }[path.extname(f)] || "application/octet-stream";
    return new Response(fs.readFileSync(f), { headers: { "Content-Type": type, "Cache-Control": "public, max-age=31536000, immutable" } });      // as portal/_headers has it: the page turns only when its style sheet is at hand
  }
}
lib.setNow(Date.now());
const E = lib.env({ ALLOW_ORIGINS: "localhost", ASSETS: new Files(), SITE: PLAY });
const KINDS = ["words", "numbers", "maps", "knowledge", "music", "screen", "sport"], LINE = { en: "A new puzzle every day", es: "Una partida nueva cada día", ar: "لغز جديد كل يوم", de: "Jeden Tag ein neues Rätsel" }, NAME = { en: "Game", es: "Juego", ar: "لعبة", de: "Rätselspiel" };
const many = (lang, n) => KINDS.flatMap((kind, k) => Array.from({ length: n }, (_, i) => ({ name: `${NAME[lang]} ${k * n + i + 1}`, url: `https://g${k * n + i + 1}-${lang}.example.org/`, lang, kind, line: LINE[lang], maker: "", checked: "2026-12-08" })));
await lib.importGames(E, many("en", 11).concat(many("es", 4), many("ar", 3), many("de", 1)));
await E.DB.prepare("UPDATE games SET frame = 1, pic = '0123456789abcdef.png' WHERE source = 'seed'").run();
const crc = (b) => { let c = ~0; for (const x of b) { c ^= x; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1)); } return ~c >>> 0; };
const part = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]), o = Buffer.alloc(b.length + 8); o.writeUInt32BE(d.length, 0); b.copy(o, 4); o.writeUInt32BE(crc(b), b.length + 4); return o; };
function picture(id) {                                    // a square in the game's own colour, a lighter one in it
  const n = 96, h = [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), c = [h & 255, (h >> 8) & 255, (h >> 16) & 255], rows = Buffer.alloc((n * 3 + 1) * n), hd = Buffer.alloc(13);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const on = x > 28 && x < 68 && y > 28 && y < 68; for (let k = 0; k < 3; k++) rows[y * (n * 3 + 1) + 1 + x * 3 + k] = on ? 255 - (c[k] >> 2) : c[k]; }
  hd.writeUInt32BE(n, 0); hd.writeUInt32BE(n, 4); hd[8] = 8; hd[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), part("IHDR", hd), part("IDAT", zlib.deflateSync(rows)), part("IEND", Buffer.alloc(0))]);
}
const web = http.createServer(async (req, res) => {
  try {
    const p = /^\/p\/([a-z0-9-]+)\/[0-9a-f]{16}\.png$/.exec(req.url);
    if (p) { res.writeHead(200, { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" }); res.end(picture(p[1])); return; }
    const chunks = []; for await (const c of req) chunks.push(c);
    const headers = {}; for (const [k, v] of Object.entries(req.headers)) if (typeof v === "string" && !/^(host|connection|content-length)$/i.test(k)) headers[k] = v;
    headers["CF-Connecting-IP"] = "10.9." + (Math.floor(Math.random() * 250) + 1) + "." + (Math.floor(Math.random() * 250) + 1);
    const init = { method: req.method, headers, redirect: "manual" }; if (chunks.length && req.method !== "GET" && req.method !== "HEAD") init.body = Buffer.concat(chunks);
    const r = new Request(PLAY + req.url, init); Object.defineProperty(r, "cf", { value: { country: "IT" } });
    const c = lib.ctx(), out = await lib.worker.fetch(r, E, c), body = Buffer.from(await out.arrayBuffer()); await c.done();
    const h = {}; out.headers.forEach((v, k) => { h[k] = v; }); res.writeHead(out.status, h); res.end(body);
  } catch (e) { res.writeHead(500, { "Content-Type": "text/plain" }); res.end(String(e && e.stack || e)); }
});
await new Promise((r) => web.listen(PORT, "127.0.0.1", r));

const GL = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"], ALONE = "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1";
const start = (args) => chromium.launch({ executablePath: process.env.PL_CHROME || "/usr/bin/google-chrome", args: [ALONE, ...args], ignoreDefaultArgs: ["--disable-back-forward-cache"] });
let browser = await start(GL);
const phone = (w, h) => ({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }), computer = (w, h) => ({ viewport: { width: w, height: h } });
async function device(o) {
  const ctx = await browser.newContext(Object.assign({ locale: "en-GB", timezoneId: "Europe/Rome" }, o)), page = await ctx.newPage(), errors = [];
  /* the wall and the room of today's card are caught as they are made; what the browser measures is kept */
  await ctx.addInitScript(() => {
    let U; if (window.WALL) return; Object.defineProperty(window, "WallUI", { configurable: true, get: () => U, set: (v) => { const S = v.Stage, d = v.day; v.Stage = class extends S { constructor(...a) { super(...a); window.__st = this; } }; v.day = (...a) => (window.__day = d(...a)); U = v; } });
    window.__lcp = []; window.__cls = 0; const see = (type, f) => new PerformanceObserver((l) => l.getEntries().forEach(f)).observe({ type, buffered: true });
    see("largest-contentful-paint", (e) => window.__lcp.push(e.element ? e.element.tagName + "." + e.element.className : "")); see("layout-shift", (e) => { if (!e.hadRecentInput) window.__cls += e.value; });
    addEventListener("pagereveal", (e) => { window.__turn = e.viewTransition ? [...document.querySelectorAll("*")].map((x) => getComputedStyle(x).viewTransitionName) : null; });
    window.WALL = () => { const st = window.__st, w = st && st.wall; if (!w || !w.live) return null; const g = (b) => st.o.games[b.g]; return { turn: w.turn, step: w.s.step, front: w.active ? g(w.active).name : "", near: w.active ? w.active.near : 0, name: document.querySelector(".pick-n").textContent, href: document.querySelector(".pick").getAttribute("href"), y: scrollY, lit: w.boxes.filter((b) => b.amp > .98).length / w.boxes.length }; };
    window.BOX = (f) => { const st = window.__st, b = st.wall.boxes.filter((b) => b !== st.wall.active && !st.o.games[b.g].own && f(b))[0]; return b && { x: b.px, y: b.py, name: st.o.games[b.g].name }; };
  });
  page.on("pageerror", (e) => errors.push("pageerror " + e.message)); page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|ERR_NAME_NOT_RESOLVED/.test(m.text())) errors.push("console " + m.text()); });
  return { ctx, page, errors };
}
/* back, as the browser's own button: the page may come back whole from its memory, with no load */
async function back(page) { const u = page.url(); await page.evaluate(() => { setTimeout(() => history.back(), 0); }); for (let i = 0; i < 60 && page.url() === u; i++) await page.waitForTimeout(100); await page.waitForTimeout(150); }
const wall = (page) => page.evaluate(() => window.WALL()), wait = (page, ms) => page.waitForTimeout(ms);
const alive = async (page) => { await page.waitForFunction(() => window.__st && document.querySelector("#stage.is-alive") && window.WALL() && window.WALL().front, null, { timeout: 15000 }); await wait(page, 700); };
const shot = (page, n) => page.screenshot({ path: path.join(SHOTS, n + ".png") });
/* nothing beside the page, every control 44 px (a word in a line of text: its own height, its room for a finger is 44), no title cut */
const LOOK = () => {
  const vis = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: false }) && !e.closest("dialog, .pick, .vh"), all = [...document.querySelectorAll(".stage a, .stage button, .td-c a, .td-c button")].filter((e) => vis(e) && e.tabIndex >= 0);
  const small = all.map((e) => [String(e.className).slice(0, 24) || e.tagName, e.getBoundingClientRect()]).filter(([n, r]) => r.width && Math.min(r.width, r.height) < 39.5 && !/brand|game-kind-a|game-maker/.test(n)).map(([n, r]) => `${n} ${Math.round(r.width)}x${Math.round(r.height)}`);
  const named = all.filter((e) => !(e.getAttribute("aria-label") || e.textContent.trim() || e.getAttribute("aria-hidden"))).map((e) => String(e.className));
  const cut = [...document.querySelectorAll(".claim, .go-t, .game-name, .td-n-a, .td-done-t, .td-streak, .game-line, .td-l")].filter((e) => vis(e) && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline").map((e) => `${e.className} ${e.scrollWidth}>${e.clientWidth}`);
  const off = [...document.querySelectorAll(".stage > *, .td-c > *, .td-c .go, .stage .go")].filter((e) => vis(e) && !e.matches("canvas, .stage-room")).map((e) => [e.className, e.getBoundingClientRect()]).filter(([, r]) => r.left < -1 || r.right > innerWidth + 1).map(([n]) => String(n));
  return { side: Math.max(0, document.documentElement.scrollWidth - innerWidth), small, named, cut, off };
};
const fine = (r) => !r.side && !r.small.length && !r.named.length && !r.cut.length && !r.off.length;
const setDay = (page, k, more) => page.evaluate(([k, more]) => { const d = new Date(), day = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), m = { v: 1, star: [], played: {}, streak: { n: 12, last: day } };
  [...document.querySelectorAll("#td-coins li")].slice(0, k).forEach((l) => { m.played[l.dataset.game] = day; }); localStorage.setItem("portal.mine", JSON.stringify(m)); if (more) localStorage.setItem("portal.fin", day); }, [k, more]);
const day = (page) => page.evaluate(() => { const li = [...document.querySelectorAll("#td-coins li:not([hidden])")], c = document.querySelector("#td-c"); return { big: document.querySelector("#td-h").textContent, play: document.querySelector("#td-play").dataset.game, lit: li.map((l) => +!l.querySelector(".coin").classList.contains("is-off")).join(""), now: li.findIndex((l) => l.querySelector(".is-now")), label: document.querySelector("#td-coins").getAttribute("aria-label"),
  five: c.classList.contains("is-five"), room: c.classList.contains("is-room"), h: c.getBoundingClientRect().height, moving: c.getAnimations({ subtree: true }).filter((a) => a.playState === "running" && !(a instanceof CSSTransition)).length, lamps: window.__day ? Math.min(...window.__day.boxes.map((b) => b.amp)) : -1 }; });

try {
  /* ---------------------------------------------------------------- the home, a finger */
  console.log("The home, a phone");
  {
    const { ctx, page, errors } = await device(phone(390, 664)), cdp = await ctx.newCDPSession(page);
    const T = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: x === undefined ? [] : [{ x, y }] });
    const stroke = async (x0, y0, x1, y1) => { await T("touchStart", x0, y0); for (let i = 1; i <= 10; i++) { await wait(page, 14); await T("touchMove", x0 + (x1 - x0) * i / 10, y0 + (y1 - y0) * i / 10); } await T("touchEnd"); };
    await page.goto(PLAY + "/"); await alive(page); await wait(page, 900);
    const a = await wall(page); check("a box stands in front, with its name", a.front && a.name.startsWith(a.front), a);
    const m = await page.evaluate(() => ({ pics: performance.getEntriesByType("resource").filter((r) => /\/p\//.test(r.name)).length, race: document.querySelectorAll(".race-c-g img").length, lcp: window.__lcp.at(-1), cls: window.__cls }));
    check("22 pictures at most for the wall before the first touch", m.pics - m.race <= 22 && m.pics - m.race > 5, m); check("the claim is the largest paint", m.lcp === "H1.claim", m.lcp); check("nothing moved", m.cls < .01, m.cls);
    await shot(page, "phone-home");
    await stroke(300, 200, 90, 205); await wait(page, 120); const b = await wall(page); check("a sideways stroke turns the drum, the page stays", Math.abs(b.turn - a.turn) > .3 && b.y === 0, [a.turn, b.turn, b.y]);
    await wait(page, 2800); const c = await wall(page), r = (((c.turn - c.step / 2) / c.step) % 1 + 1) % 1; check("it rests with another game in the middle, named", Math.min(r, 1 - r) < .02 && c.front && c.front !== a.front && c.name.startsWith(c.front), [r, c]); check("a stroke opens nothing", page.url() === PLAY + "/");
    await stroke(200, 300, 205, 90); await wait(page, 700); const d = await wall(page); check("up and down moves the page, not the drum", d.y > 100 && Math.abs(d.turn - c.turn) < .01, [d.y, d.turn, c.turn]);
    await page.evaluate(() => scrollTo(0, 0)); await wait(page, 500);
    const box = await page.evaluate(() => window.BOX((x) => x.lit > .9 && x.r === 2)); await T("touchStart", box.x, box.y); await wait(page, 170); const e = await wall(page); check("a touch brings its box forward", e.front === box.name, [box.name, e.front]); await T("touchEnd");
    await page.waitForURL(/\/g\//, { timeout: 6000 }); check("a tap opens it", (await page.textContent(".game-name")) === box.name, page.url());
    await wait(page, 700); await back(page); await alive(page); check("back brings the wall again", (await wall(page)).front !== "" && !(await page.evaluate(() => document.querySelector(".pick").classList.contains("is-going"))));
    const hits = []; page.on("request", (r) => { if (/\/api\/hit$/.test(r.url())) hits.push(r.postData()); }); await page.tap("#wall-dice"); await page.waitForURL(/\/play\//, { timeout: 9000 }); await wait(page, 900);
    check("the dice opens a game that plays inside, counted once", hits.length === 1, [hits, page.url()]);
    check("no error", !errors.length, errors); await ctx.close();
  }
  /* ---------------------------------------------------------------- a mouse and keys */
  console.log("The home, a computer");
  {
    const { ctx, page, errors } = await device(computer(1280, 720)); await page.goto(PLAY + "/"); await alive(page);
    const box = await page.evaluate(() => window.BOX((b) => b.lit > .95 && b.px < 300 && b.px > 60 && b.py > 200 && b.py < 450)); await page.mouse.move(box.x - 20, box.y - 10); await page.mouse.move(box.x, box.y); await wait(page, 900);
    const a = await wall(page); check("the box under the mouse comes forward with its name and its page", a.front === box.name && a.near > .9 && a.name.startsWith(box.name) && /^\/en\/g\//.test(a.href), a); await shot(page, "computer-home");
    await page.focus(".pick"); await page.keyboard.press("ArrowDown"); await wait(page, 600); let b = await wall(page); if (/\/play\/$/.test(b.href)) { await page.keyboard.press("ArrowDown"); await wait(page, 600); b = await wall(page); }      // one of Logicers' own has no page, it plays check("the arrows walk to the next box", b.front && b.front !== a.front, b.front);
    await page.keyboard.press("Enter"); await page.waitForURL(/\/g\//, { timeout: 6000 }); check("Enter opens it", (await page.textContent(".game-name")) === b.front);
    const l = await page.evaluate(() => window.__cls); check("a game's page: nothing moved", l < .01, l); check("no error", !errors.length, errors); await ctx.close();
  }
  /* ---------------------------------------------------------------- motion off */
  console.log("Motion off");
  {
    const { ctx, page, errors } = await device(Object.assign({ reducedMotion: "reduce" }, phone(390, 664))); await page.goto(PLAY + "/"); await alive(page); await wait(page, 800);
    const one = await page.locator("#stage").screenshot(), w = await wall(page); await wait(page, 1200); const two = await page.locator("#stage").screenshot(); check("all lights are on", w.lit === 1, w.lit); check("nothing moves", one.equals(two)); await shot(page, "phone-home-still");
    await page.goto(PLAY + "/en/"); await wait(page, 700); await setDay(page, 5); await page.reload(); await wait(page, 1600); const d = await day(page); check("the five done: lit at once, still", d.five && d.room && d.lamps === 1 && !d.moving, d);
    await page.locator(".row-kind .gc .tile-name").first().click(); await page.waitForURL(/\/g\//); await wait(page, 500); check("the page does not turn", (await page.evaluate(() => window.__turn)) === null); check("no error", !errors.length, errors); await ctx.close();
  }
  /* ---------------------------------------------------------------- today's card */
  console.log("Today's five");
  for (const [name, o, lang] of [["phone, dark", Object.assign({ colorScheme: "dark" }, phone(390, 844)), "en"], ["phone, 320, Arabic", phone(320, 640), "ar"], ["computer", computer(1280, 800), "es"]]) {
    const { ctx, page, errors } = await device(o); await page.goto(PLAY + "/" + lang + "/"); await wait(page, 900);
    const t0 = await day(page); check(name + ": five boxes, dark, the first next; its game is the big one", t0.lit === "00000" && t0.now === 0 && !t0.five, t0); let ok = true, moved = false, was = t0; const said = [];
    for (let i = 1; i <= 5; i++) {
      await page.click("#td-play"); await page.waitForURL(/\/play\//, { timeout: 6000 }); await wait(page, 500); await back(page); await page.waitForSelector("#td-c"); await wait(page, 520);
      moved = moved || (await day(page)).moving > 0; await wait(page, 1700); const s = await day(page); said.push(s.label);
      if (s.lit !== "11111".slice(0, i).padEnd(5, "0") || s.h !== t0.h || (i < 5 ? s.now !== i || s.big === was.big || s.five : !s.five)) { ok = false; check(name + ": after " + i, false, s); } was = s;
    }
    check(name + ": each one drops and lights up, the next one comes, the card keeps its size", ok && moved, said); await wait(page, 900); const f = await day(page);
    check(name + ": the fifth lights the room", f.five && f.room && f.lamps === 1 && !f.moving, f); await shot(page, "five-" + lang + "-" + o.viewport.width);
    const L = await page.evaluate(LOOK); check(name + ": at five everything whole", fine(L), L); await page.reload(); await wait(page, 700); const g = await day(page); await wait(page, 900); const h = await day(page); check(name + ": later that day lit and still", g.five && !g.moving && h.room && h.lamps === 1, [g, h]);
    check(name + ": no error", !errors.length, errors); await ctx.close();
  }
  {
    const { ctx, page, errors } = await device(computer(1000, 760)); await page.goto(PLAY + "/de/"); await wait(page, 900); await E.DB.prepare("UPDATE games SET frame = 0 WHERE id = ?").bind((await day(page)).play).run(); await page.reload(); await wait(page, 900); const a = await day(page), tab = ctx.waitForEvent("page");
    await page.click("#td-play"); const p2 = await tab; await wait(page, 300); await p2.close(); await page.bringToFront(); await wait(page, 4600); const b = await day(page); check("a game on its own site opens in a tab; back here its box is lit and the next one stands", b.lit[0] === "1" && b.now === 1 && b.big !== a.big, [a, b]); check("no error", !errors.length, errors); await ctx.close();
  }
  /* ---------------------------------------------------------------- a box grows into its page */
  console.log("The page turns");
  for (const [name, o, from] of [["phone", phone(390, 844), "/en/"], ["computer, Arabic", computer(1280, 800), "/ar/maps/"]]) {
    const { ctx, page, errors } = await device(o); await page.goto(PLAY + "/langs/"); await page.goto(PLAY + from); await wait(page, 900); const a = page.locator(".main .gc:not(.tile-lg) .tile-name").nth(1); await a.scrollIntoViewIfNeeded(); await wait(page, 400); const href = await a.getAttribute("href");
    await a.click(); await page.waitForURL(PLAY + href); await wait(page, 700); await shot(page, "turned-" + o.viewport.width); const n = await page.evaluate(() => window.__turn); check(name + ": a card grows into its page", !!n && n.filter((x) => x === "stage").length === 1 && n.filter((x) => x === "coin").length === 1, n && n.filter((x) => x !== "none"));
    await back(page); await wait(page, 900); const s = await page.evaluate(() => [document.documentElement.className, document.querySelectorAll(".is-vt-stage, .is-vt-coin").length, !!window.__turn]); check(name + ": and back; the names are given back", s[2] && !/is-vt/.test(s[0]) && s[1] === 0, s); check(name + ": no error", !errors.length, errors); await ctx.close();
  }
  /* ---------------------------------------------------------------- every width */
  console.log("Every width");
  const slug = async (lang) => (await lib.one(E, "SELECT slug FROM games WHERE lang = ? AND source = 'seed' ORDER BY id LIMIT 1", lang)).slug, pages = { en: ["/", "/en/", "/en/g/" + (await slug("en")) + "/"], ar: ["/", "/ar/", "/ar/g/" + (await slug("ar")) + "/"], de: ["/de/"] };
  for (const [w, h] of [[320, 568], [360, 640], [390, 664], [700, 800], [900, 700], [1280, 720], [1920, 1080]]) for (const [scheme, lang] of [["light", "en"], ["dark", "ar"], ["light", "de"]]) {
    const { ctx, page, errors } = await device(Object.assign({ colorScheme: scheme, reducedMotion: "reduce", locale: lang }, w < 900 ? phone(w, h) : computer(w, h))), bad = [];
    for (const p of pages[lang]) { await page.goto(PLAY + p); await wait(page, 700); let r = await page.evaluate(LOOK); if (!fine(r)) bad.push([p, r]); if (w === 320 || w === 1280) await shot(page, `${lang}-${w}-${p.split("/").filter(Boolean).slice(0, 2).join("-") || "home"}`);
      if (/^\/[a-z]+\/$/.test(p)) { await setDay(page, 5, true); await page.reload(); await wait(page, 700); r = await page.evaluate(LOOK); if (!fine(r)) bad.push([p + " five", r]); } }
    check(`${w}, ${scheme}, ${lang}: whole`, !bad.length && !errors.length, [bad, errors]); await ctx.close();
  }
  /* ---------------------------------------------------------------- the graphics chip takes its memory back (chat Guard, 23 Dec 2026) */
  console.log("The room lost and lit again");
  {
    const { ctx, page, errors } = await device(phone(390, 664)); await page.goto(PLAY + "/"); await wait(page, 2600);
    const s = () => page.evaluate(() => ({ alive: document.querySelector("#stage").classList.contains("is-alive"), pick: !document.querySelector(".pick").hidden, name: !document.querySelector(".pick-n").hidden, room: getComputedStyle(document.querySelector("#stage"), "::after").visibility }));
    await page.evaluate(() => { window.lost = document.querySelector(".stage-c").getContext("webgl2").getExtension("WEBGL_lose_context"); window.lost.loseContext(); }); await wait(page, 700); const a = await s();
    check("lost: the still picture, no box and no name", !a.alive && !a.pick && !a.name && a.room === "visible", a); await page.touchscreen.tap(195, 200); await wait(page, 500); check("a tap on it opens nothing", new URL(page.url()).pathname === "/");
    await page.evaluate(() => window.lost.restoreContext()); await wait(page, 2200); const b = await s(); check("there again: lit, a box in front with its name", b.alive && b.pick && b.name, b); check("no error", !errors.length, errors); await ctx.close();
  }
  /* ---------------------------------------------------------------- no WebGL 2 */
  console.log("Without WebGL 2");
  await browser.close(); browser = await start(["--disable-gpu", "--disable-3d-apis", "--disable-webgl2"]);
  {
    const { ctx, page, errors } = await device(phone(390, 664)); await page.goto(PLAY + "/"); await wait(page, 1500); const s = await page.evaluate(() => ({ alive: document.querySelector("#stage").classList.contains("is-alive"), pick: !document.querySelector(".pick").hidden, room: getComputedStyle(document.querySelector("#stage"), "::after").content !== "none" }));
    check("the picture of the room stays, no box to tap", !s.alive && !s.pick && s.room, s); await shot(page, "phone-home-no-webgl"); await page.tap("#wall-dice"); await page.waitForURL(/\/play\//, { timeout: 5000 }); check("the dice opens a game", true);
    await page.goto(PLAY + "/es/"); await wait(page, 600); await setDay(page, 5); await page.reload(); await wait(page, 1500); const d = await day(page); check("the five done: the words over the picture of the room", d.five && !d.room, d); check("no error", !errors.length, errors); await ctx.close();
  }
} catch (e) { fails.push(String(e && e.stack || e)); console.log("  FAIL", e); }
await browser.close(); web.close();
console.log(`\n${pass} passed, ${fails.length} failed`); for (const f of fails) console.log("  - " + f.slice(0, 400));
console.log("pictures: " + SHOTS); process.exit(fails.length ? 1 : 0);
