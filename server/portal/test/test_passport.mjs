/* Chat Passport, 17 Dec 2026 (claude/play-best-14dec.md P1 to P4): the stamps on the device and their sheet; "I'm learning this" and the
   learned language's game in the home page's run; each game's picture (src/shots.js, scripts/shots.mjs, the queue's card) and where it shows.
   Every test fails on the code before. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { env, get, call, admin, importGames, seedGames, one, rows, resetBrakes, setNow, device, A, R, SOON, _test } from "./lib.mjs";
import { SHOT, SHOTS_MAX, shotCheck, shotUrl } from "../src/shots.js";
import { listedGames, refusedLately, pick, send, launch, takeShot, hideOver, lineOf, VIEW, AGAIN_DAYS, BLANK } from "../scripts/shots.mjs";
import { WORDS } from "../src/words.js";
import { PAGE_SET } from "../src/pageset.js";
import { D1 } from "./d1shim.mjs";

const ROOT = fileURLToPath(new URL("../", import.meta.url)), REPO = path.join(ROOT, "../..");
const read = (p) => fs.readFileSync(path.join(REPO, p), "utf8");
const JS = read("portal/a/portal.js"), CSS = read("portal/a/portal.css"), ADMIN = read("portal/a/admin.js");
const T0 = Date.UTC(2026, 11, 17, 9), TODAY = "2026-12-17", SITE = "https://play.logicers.com";
const between = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return s.slice(i, j); };
/* a JPEG's first bytes: its size is read from them; seed makes its bytes its own */
function jpg(w, h, o) {
  const b = new Uint8Array((o && o.n) || 4000).fill((o && o.seed) || 7);
  b.set([0xff, 0xd8, 0xff, 0xe0, 0, 16], 0);
  b.set([0xff, 0xc0, 0, 17, 8, h >> 8, h & 255, w >> 8, w & 255, 3], 20);
  return b;
}
const b64 = (b) => Buffer.from(b).toString("base64");
const shot = (id, o) => ({ id, data: b64(jpg(600, 375, o)) });
async function setup(n, lang) {
  setNow(T0); resetBrakes();
  const e = env();
  if (n) { await importGames(e, seedGames(lang || "es", n)); await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run(); }
  return e;
}
const gameOf = (e, name) => one(e, "SELECT * FROM games WHERE name = ?", name);
const act = (e, key, game, action) => admin(e, "act", { key, game, action });

/* ==== P3: the pictures ==== */
test("P3. POST /admin/shots: the admin key; only a JPEG of 600 x 375, 70 KB at most, of a listed game; a new one takes the old one's place", async () => {
  const e = await setup(3), g = await gameOf(e, "Game es 1"), h = await gameOf(e, "Game es 2");
  assert.equal(SHOT.max, 70 * 1024); assert.equal(SHOTS_MAX, 40);
  assert.equal((await admin(e, "shots", { key: "wrong", shots: [] })).json.e, "key");
  assert.equal((await admin(e, "shots", { key: R, shots: [shot(g.id)] })).json.e, "admin_only", "never the review key");
  assert.equal((await admin(e, "shots", { key: A, shots: [] })).json.e, "shots", "the script asks with none to know that the key is right");
  assert.equal((await admin(e, "shots", { key: A, shots: Array(41).fill(shot(g.id)) })).json.e, "big");
  await e.DB.prepare("UPDATE games SET status = 'hidden' WHERE id = ?").bind(h.id).run();
  const png = new Uint8Array(400); png.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, 2, 88, 0, 0, 1, 119]);
  const r = (await admin(e, "shots", { key: A, shots: [shot(g.id), shot(h.id), shot("none"), { id: "NO!", data: "" }, { id: g.id, data: "%%" }, { id: g.id, data: b64(png) },
    { id: g.id, data: b64(jpg(1200, 750)) }, { id: g.id, data: b64(jpg(600, 375, { n: SHOT.max + 1 })) }] })).json;
  assert.equal(r.ok, true); assert.equal(r.set, 1);
  assert.deepEqual(r.skipped, [{ i: 1, e: "nogame" }, { i: 2, e: "nogame" }, { i: 3, e: "id" }, { i: 4, e: "data" }, { i: 5, e: "type" }, { i: 6, e: "size" }, { i: 7, e: "big" }]);
  const first = (await gameOf(e, "Game es 1")).shot;
  assert.match(first, /^[0-9a-f]{16}$/);
  assert.equal((await admin(e, "shots", { key: A, shots: [shot(g.id, { seed: 9 })] })).json.set, 1);
  const k = await rows(e, "SELECT game, h, type, w, ht, made FROM shots");
  assert.equal(k.length, 1, "one a game"); assert.notEqual(k[0].h, first); assert.equal(k[0].h, (await gameOf(e, "Game es 1")).shot);
  assert.deepEqual([k[0].type, k[0].w, k[0].ht, k[0].made], ["image/jpeg", 600, 375, T0]);
  assert.equal((await admin(e, "shots", { key: A, shots: [shot("lg-club-es")] })).json.set, 1, "Logicers' own too");
  assert.deepEqual(shotCheck(jpg(600, 375)), { type: "image/jpeg", w: 600, h: 375 });
});
test("P3. /s/<game>/<h>.jpg: the one shown of a listed game, a year in a browser and five minutes at the edge; a list's page keeps its address", async () => {
  const e = await setup(2), g = await gameOf(e, "Game es 1");
  await admin(e, "shots", { key: A, shots: [shot(g.id)] });
  const u = shotUrl(await gameOf(e, "Game es 1")), r = await get(e, u);
  assert.match(u, new RegExp(`^/s/${g.id}/[0-9a-f]{16}\\.jpg$`));
  assert.equal(r.status, 200); assert.equal(r.headers.get("Content-Type"), "image/jpeg"); assert.equal(r.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(r.headers.get("Cache-Control"), "public, max-age=31536000, immutable, s-maxage=300");
  assert.equal((await get(e, `/s/${g.id}/0000000000000000.jpg`)).status, 404);
  await admin(e, "shots", { key: A, shots: [shot(g.id, { seed: 9 })] });
  assert.equal((await get(e, u)).status, 404, "the old one is gone");
  const now = shotUrl(await gameOf(e, "Game es 1"));
  await act(e, A, g.id, "hide");
  assert.equal((await get(e, now)).status, 404, "nor one of a game off the list");
  assert.match((await get(e, "/robots.txt")).text, /Disallow: \/admin\/\n/); assert.doesNotMatch((await get(e, "/robots.txt")).text, /Disallow: \/s\//, "a chat's and a search engine's look may fetch it");
  const key = "k".repeat(32), h = await gameOf(e, "Game es 2"), l = await call(e, "POST", "/api/sp/make", { key, lang: "es", name: "Mi lista", games: [h.id] });
  assert.equal(l.json.ok, true, l.text); assert.equal((await get(e, `/s/${l.json.code}/`)).status, 200); assert.equal((await get(e, `/s/${l.json.code}/qr.svg`)).status, 200);
});
test("P3. the queue's card takes it off and none is kept again until it is allowed; Take the logo off takes it too; Delete leaves nothing", async () => {
  const e = await setup(2), g = await gameOf(e, "Game es 1"), h = await gameOf(e, "Game es 2");
  await admin(e, "shots", { key: A, shots: [shot(g.id), shot(h.id)] });
  let c = (await admin(e, "game", { key: R, game: g.id })).json.card;
  assert.equal(c.shot, shotUrl(await gameOf(e, "Game es 1"))); assert.equal(c.shot_off, false);
  c = (await act(e, R, g.id, "shot_off")).json.card;
  assert.deepEqual([c.shot, c.shot_off], [null, true], "both keys");
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM shots WHERE game = ?", g.id)).n, 0);
  assert.deepEqual((await admin(e, "shots", { key: A, shots: [shot(g.id)] })).json.skipped, [{ i: 0, e: "off" }]);
  assert.equal((await act(e, R, g.id, "shot_on")).json.card.shot_off, false);
  assert.equal((await admin(e, "shots", { key: A, shots: [shot(g.id)] })).json.set, 1);
  await e.DB.prepare("UPDATE games SET pic = '0123456789abcdef.png' WHERE id = ?").bind(g.id).run();
  c = (await act(e, A, g.id, "pic_off")).json.card;
  assert.deepEqual([c.pic, c.shot, c.shot_off], [null, null, true], "the logo and the picture");
  await act(e, A, h.id, "delete");
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM shots")).n, 0);
  assert.match(ADMIN, /btn\(c\.shot \? "Take the picture off" : "Allow a picture again", "", function \(\) \{ act\(a, c, c\.shot \? "shot_off" : "shot_on"\); \}\)/);
});
test("P3. an older database gets the table and the columns by itself", async () => {
  setNow(T0); resetBrakes();
  const db = new D1();
  for (const s of _test.SCHEMA) if (!/EXISTS shots|games_maker/.test(s)) await db.prepare(s.replace(", shot TEXT, shot_off INTEGER NOT NULL DEFAULT 0", "")).run();
  const e = env({ DB: db });
  await importGames(e, seedGames("es", 1));
  const g = await gameOf(e, "Game es 1");
  assert.deepEqual([g.shot, g.shot_off], [null, 0]);
  assert.equal((await admin(e, "shots", { key: A, shots: [shot(g.id)] })).json.set, 1);
});
test("P3. scripts/shots.mjs: every listed game and Logicers' own at the address Play frames; --new leaves those with one and those refused in 28 days; a call is tried again", async () => {
  const e = await setup(103), asked = [];
  const site = async (p) => { asked.push(p); return (await get(e, p)).json; };
  const g = await gameOf(e, "Game es 1");
  await admin(e, "shots", { key: A, shots: [shot(g.id), shot("lg-club-es")] });
  const l = await listedGames(site), es = l.games.filter((x) => x.lang === "es"), by = new Map(l.games.map((x) => [x.id, x]));
  assert.equal(es.filter((x) => !x.id.startsWith("lg-")).length, 103, "past the API's hundred"); assert.equal(new Set(l.games.map((x) => x.id)).size, l.games.length);
  assert.match(by.get("lg-club-es").url, /^https:\/\/logicers\.com\/.*[?&]embed=1$/, "without their question of the language");
  assert.match(by.get(g.id).shot, /^\/s\//); assert.equal(by.get("lg-energy-es").shot, null);
  const files = [{ name: "shots-2026-12-10.json", text: JSON.stringify({ blank: BLANK, refused: [{ id: "a", e: "blank" }] }) }, { name: "shots-2026-11-01.json", text: JSON.stringify({ refused: [{ id: "b", e: "moved" }] }) }, { name: "shots-2026-12-16.json", text: "no" }];
  const no = refusedLately(files, T0);
  assert.equal(AGAIN_DAYS, 28); assert.deepEqual([...no], ["a"], "an older refusal is tried again");
  const list = [{ id: "a", shot: null }, { id: "b", shot: null }, { id: "c", shot: "/s/c/x.jpg" }];
  assert.deepEqual(pick(list, { onlyNew: true, refused: no }).map((x) => x.id), ["b"]); assert.equal(pick(list, { refused: no }).length, 3); assert.equal(pick(list, { refused: no, max: 2 }).length, 2);
  const day = (d, refused, blank) => ({ name: `shots-2026-12-${d}.json`, text: JSON.stringify({ blank, refused }) });
  assert.deepEqual([...refusedLately([day(15, [{ id: "a", e: "timeout" }, { id: "b", e: "ERR_INTERNET_DISCONNECTED" }, { id: "c", e: "page 403" }, { id: "d", e: "blank" }, { id: "e", e: "timeout opening", n: 2 }]), day(16, [{ id: "a", e: "timeout picture", n: 1 }])], T0)].sort(), ["a", "c", "e"], "no answer in time: from the second time; blank by the old rule: again");
  const at = [{ id: "a", url: "https://x.one.com/1", shot: "/s/a/x.jpg" }, { id: "b", url: "https://two.com/", shot: null }];
  assert.deepEqual(pick(at, { refused: no, sites: ["one.com"] }).map((x) => x.id), ["a"], "--site takes it again"); assert.deepEqual(pick(at, { onlyNew: true, refused: no, sites: ["one.com"] }).map((x) => x.id), ["a", "b"], "with --new: these and the new ones");
  assert.equal(JSON.parse(read("server/portal/package.json")).scripts.shots, "caffeinate -i node scripts/shots.mjs --new --send");
  let n = 0;
  const f = async (u, o) => { n++; assert.equal(u, "http://x/admin/shots"); if (n < 3) throw new Error("down"); return new Response(JSON.stringify({ ok: true, set: 1, skipped: [{ i: 1, e: "off" }] })); };
  assert.deepEqual(await send([{ id: "a", data: "x" }, { id: "b", data: "y" }], "http://x/", "k", f, 0), { set: 1, skipped: [{ id: "b", e: "off" }] }); assert.equal(n, 3);
  await assert.rejects(send([{ id: "a", data: "x" }], "http://x", "k", async () => new Response('{"ok":false,"e":"key"}'), 0), /key/, "a wrong key is not tried again");
  const src = read("server/portal/scripts/shots.mjs");
  assert.deepEqual(VIEW, { width: 1200, height: 750 });
  assert.doesNotMatch(src, /\.(click|tap|check|press)\(|page\.(mouse|keyboard)/, "never a click, no cookie box either"); assert.doesNotMatch(src, /^import .*playwright/m, "the tests need no browser");
  assert.equal(JSON.parse(read("server/portal/package.json")).devDependencies.playwright, "1.63.0");
});

test("P3. the browser: Playwright's own, else this computer's Google Chrome (macOS 13 gets none of Playwright's), or the one named", async () => {
  const asked = [], fake = (own, chrome) => ({ launch: async (o) => { asked.push(o.executablePath || o.channel || "own"); if (o.executablePath || (o.channel ? chrome : own)) return "up"; throw new Error(o.channel ? "Chromium distribution 'chrome' is not found" : "browserType.launch: Executable doesn't exist at /x"); } });
  assert.equal(await launch(fake(true, true)), "up"); assert.equal(await launch(fake(false, true)), "up"); assert.equal(await launch(fake(false, true), "/my/chrome"), "up");
  assert.deepEqual(asked, ["own", "own", "chrome", "/my/chrome"]);
  await assert.rejects(launch(fake(false, false)), /install Google Chrome/);
  await assert.rejects(launch({ launch: async () => { throw new Error("crashed"); } }), /crashed/, "another fault is not hidden");
});

/* ==== P4: where it shows ==== */
const ld = (t) => JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(t)[1])["@graph"];
test("P3. a cookie box and the ads are put out of sight before the picture, and nothing on the page is clicked", async () => {
  const did = [], page = new Proxy({ url: () => "https://a.example/g", goto: async () => ({ status: () => 200 }), waitForLoadState: async () => {}, waitForTimeout: async () => {}, on: () => {},
    evaluate: async (f) => { did.push(f === hideOver ? "hide" : "fonts"); return 1; }, screenshot: async () => { did.push("picture"); return Buffer.from("x"); } },
  { get: (o, k) => k in o || k === "then" ? o[k] : () => { did.push("asked " + String(k)); } });
  const browser = { newContext: async () => ({ newPage: async () => page, on: () => {}, close: async () => {} }) };
  const r = await takeShot(browser, { evaluate: async () => ({ data: "eA==", bytes: 1 }) }, { id: "g", lang: "en", url: "https://a.example/g" });
  assert.equal(r.ok, true); assert.deepEqual(did, ["fonts", "hide", "picture"]);
});
test("P3. without internet the run waits, all its workers on one wait, and goes on when it is back", async () => {
  let n = 0; const said = [], line = lineOf("http://x/", { every: 1, say: (t) => said.push(t), f: async (u) => { assert.equal(u, "http://x/api/langs"); if (++n < 4) throw new Error("down"); return new Response("{}"); } });
  assert.deepEqual(await Promise.all([line(), line(), line()]), [true, true, true]); assert.equal(n, 4); assert.equal(said.length, 2);
  assert.equal(await line(), false, "there at once: no wait"); assert.equal(said.length, 2);
  await assert.rejects(lineOf("http://x", { every: 1, most: 2, say: () => {}, f: async () => { throw new Error("down"); } })(), /no internet/);
});

test("P4. the game's page: the picture under its line, a tap is Play; og:image, twitter:image (a large card) and the JSON-LD; without one, as before", async () => {
  const e = await setup(2), g = await gameOf(e, "Game es 1"), out = await gameOf(e, "Game es 2");
  await e.DB.prepare("UPDATE games SET frame = 0 WHERE id = ?").bind(out.id).run();
  await e.DB.prepare("UPDATE games SET pic = '0123456789abcdef.png' WHERE id = ?").bind(g.id).run();
  const plain = (await get(e, `/es/g/${g.slug}/`)).text;
  assert.doesNotMatch(plain, /game-shot|twitter:image/); assert.match(plain, /<meta name="twitter:card" content="summary">/); assert.match(plain, /og:image" content="[^"]+\/p\//);
  await admin(e, "shots", { key: A, shots: [shot(g.id), shot(out.id)] });
  const u = shotUrl(await gameOf(e, "Game es 1")), t = (await get(e, `/es/g/${g.slug}/`)).text;
  assert.match(t, new RegExp(`<p class="game-line">[^<]+</p>\\n<a class="game-shot" href="/es/g/${g.slug}/play/" data-hit tabindex="-1" aria-hidden="true"><img src="${u}" alt="" width="600" height="375" decoding="async"><span class="game-shot-go"><svg[^>]*><use href="[^"]*#i-play">`));
  for (const [k, v] of [["property=\"og:image\"", SITE + u], ["property=\"og:image:width\"", "600"], ["property=\"og:image:height\"", "375"], ["name=\"twitter:image\"", SITE + u], ["name=\"twitter:card\"", "summary_large_image"]])
    assert.equal(t.split(`<meta ${k} content="${v}">`).length, 2, k);
  assert.equal((t.match(/property="og:image"/g) || []).length, 1, "one, not the logo too");
  assert.equal(ld(t)[0].image, SITE + u);
  assert.match((await get(e, `/es/g/${out.slug}/`)).text, /<a class="game-shot" href="https:\/\/g2-es\.example\.org\/" target="_blank" rel="noopener" data-hit[\s\S]{0,300}#i-out">/, "its own site in a new tab");
  /* the inside page: a link to it in a chat shows the game; Logicers' own too */
  const ins = await get(e, `/es/g/${g.slug}/play/`);
  assert.match(ins.text, new RegExp(`og:image" content="${SITE + u}"`)); assert.match(ins.text, /summary_large_image/); assert.equal(ld(ins.text)[0].image, SITE + u);
  assert.equal(ins.headers.get("X-Robots-Tag"), "noindex");
  await admin(e, "shots", { key: A, shots: [shot("lg-club-es")] });
  assert.match((await get(e, "/es/g/lg-club/play/")).text, /og:image" content="https:\/\/play\.logicers\.com\/s\/lg-club-es\/[0-9a-f]{16}\.jpg"/);
});
test("P4. the Today card: the day's game's picture, only from 900 px, never fetched on a phone; without one the card is as before", async () => {
  const e = await setup(3);
  const card = async () => /<section class="td-c[\s\S]*?<\/section>/.exec((await get(e, "/es/")).text)[0];
  assert.doesNotMatch(await card(), /has-shot|td-shot/);
  const id = /class="tile td-g [^"]*" data-game="([^"]+)"/.exec(await card())[1];
  await admin(e, "shots", { key: A, shots: [shot(id)] });
  const c = await card(), g = await one(e, "SELECT * FROM games WHERE id = ?", id);
  assert.match(c, /^<section class="td-c has-shot"/);
  assert.match(c, new RegExp(`<a class="td-shot" href="/es/g/${g.slug}/play/#run" data-hit data-game="${id}" tabindex="-1" aria-hidden="true"><img src="${shotUrl(g)}" alt="" width="600" height="375" loading="lazy" decoding="async"></a>`));
  assert.match(CSS, /\n\.td-shot \{ display: none; \}\n@media \(min-width: 900px\) \{/); assert.match(CSS, /\.game-shot img, \.td-shot img \{[^}]*aspect-ratio: 16 \/ 10;/, "its room is kept");
});

/* ==== P1, P2: on the device ==== */
/* the passport's and the learning's lines of portal.js as they stand, over a small stand-in of the device */
function box(o) {
  const store = Object.assign({}, o.store), asked = [], b = vm.createContext({ JSON, Math, Object, Array, String, Date, Promise,
    PAGE: o.page || "lang", LANG: o.lang, D: Object.assign({ runN: 5, day: { name: ["Play", o.name || o.lang] } }, o.D), TAG: o.lang, W: {}, GAME_ID: /^[a-z0-9-]{1,40}$/, SAFE: /^https:\/\//i,
    INSIDE: /^\/[a-z]{2,3}(?:-[a-z]{4})?\/g\/[a-z0-9-]{1,64}\/play\/$/, doc: { documentElement: { dir: "ltr" }, visibilityState: "visible" },
    get: (k) => (k in store ? store[k] : null), put: (k, v) => { store[k] = v; return true; }, localDay: () => TODAY, utcDay: () => o.day || TODAY,
    pmObj: (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : null), readObj: (k) => { try { const x = JSON.parse(store[k] || "null"); return x && typeof x === "object" && !Array.isArray(x) ? x : {}; } catch (e) { return {}; } },
    $: (s, r) => (o.$ ? o.$(s, r) : null), $$: () => [], closest: (el, s) => (el && el.closest ? el.closest(s) : null), bestOf: () => o.browser || null, dayText: () => "17 dic", fmt: String, ringOf: () => "t1",
    paintRun: () => asked.push("run"), tileMeta: () => o.meta, window: { fetch: (u) => { asked.push(u); return Promise.resolve({ ok: true, json: () => Promise.resolve(o.today) }); }, setTimeout } });
  vm.runInContext(between(JS, "  function okP(p) {", "\n") + between(JS, "  function learnedIn(r) {", "  function hostOf(u) {") + between(JS, "  var LANG_OK = ", "  /* ---- the game of the week: the vote")
    + "\nthis.readPass = readPass; this.stamp = stamp; this.playLang = playLang; this.homeLang = homeLang; this.learnRun = learnRun; this.learnAsk = learnAsk; this.toggleLearn = toggleLearn; this.readLearn = readLearn; this.learnedIn = learnedIn;", b);
  return { b, store, asked, pass: () => JSON.parse(store["portal.pass"] || "null"), learn: () => JSON.parse(store["portal.learn"] || "null") };
}
const el = (near, host) => ({ el: { closest: (s) => near[s] || null }, host });
const at = (h) => ({ getAttribute: (k) => h[k] || null });
test("P1. every counted play stamps its language, on the device only: the first day, the games tried, the languages as they came", () => {
  const x = box({ lang: "es" });
  x.b.stamp("es", "g1"); x.b.stamp("es", "g1"); x.b.stamp("es", "g2"); x.b.stamp("ja", "g3"); x.b.stamp("<b>", "g4");
  assert.deepEqual(x.pass(), { v: 1, l: { es: { d: TODAY, g: ["g1", "g2"] }, ja: { d: TODAY, g: ["g3"] } }, s: 0 });
  x.store["portal.pass"] = JSON.stringify({ l: { es: { d: "2026-12-01", g: ["g1", 5, "<b>"] }, x1: {}, de: { d: "soon", g: [] } }, s: "a" });
  assert.equal(JSON.stringify(x.b.readPass()), JSON.stringify({ v: 1, l: { es: { d: "2026-12-01", g: ["g1"] } }, s: 0 }), "read strictly");
  x.b.stamp("es", "g9"); assert.equal(x.pass().l.es.d, "2026-12-01", "the first day stays");
  const l = (near, host, id) => { const p = el(near, host); return x.b.playLang(p.el, p.host, id || "g1"); };
  assert.equal(l({}), "es", "the page's");
  assert.equal(l({ "a[href]": at({ href: "/pl/g/lg-club/play/" }) }, null, "lg-club-en"), "en", "Logicers' English game on another language's page is English");
  assert.equal(l({ "[data-l]": at({ "data-l": "de" }) }), "de", "a learned language's"); assert.equal(l({ "#lc": at({ "data-lang": "tr" }) }), "tr", "the wall's card");
  assert.equal(l({ "a[href]": at({ href: "/fr/g/x/play/#run" }) }), "fr", "a game's address names its language (a list, a maker's page)");
  const pl = between(JS, "  function played(el) {", "  /* ---- the passport");
  assert.match(pl, /beacon\("\/api\/hit", hitBody\(id\)\);[\s\S]*stamp\(playLang\(el, host, id\), id\);/, "with the count");
  assert.doesNotMatch(between(JS, "  function pmClean(", "  function pmStreak("), /pass|learn/, "nothing of it rides to My Logicers");
});
test("P1. the coin is the first of Yours' line on a language's page, and its sheet; a new stamp's mark once, none where motion is off", async () => {
  const e = await setup(2), t = (await get(e, "/es/")).text;
  assert.match(t, /<ul class="mine-l" role="list">\n<li class="mine-pass"><button class="pass-b" id="pass-b" type="button" data-pass aria-haspopup="dialog" aria-label="Passport" title="Passport" lang="en"><svg[\s\S]*?<\/svg><span class="pass-n" aria-hidden="true" hidden><\/span><\/button><\/li>\n<li class="tile sp-plus mine-plus">/);
  assert.match(t, /<dialog class="sheet sheet-pass" id="sheet-pass" aria-labelledby="sheet-pass-h">[\s\S]*?<ul class="pass-l" role="list"><\/ul>/);
  assert.doesNotMatch((await get(e, "/es/words/")).text, /pass-b|sheet-pass/, "the languages' sheet it is drawn from is on the language's page");
  assert.match(JS, /if \(!li\.classList\.contains\("mine-pass"\)\) ul\.removeChild\(li\)/, "it stays when the games come"); assert.match(JS, /at = ps \? ps\.nextSibling : ul\.firstChild/, "and before the lists");
  assert.match(CSS, /\.pass-b \{[^}]*inline-size: 44px; block-size: 44px;/); assert.match(CSS, /@media \(prefers-reduced-motion: reduce\) \{ \.pass-mark \{ display: none; \} \}/);
  let marks = 0;
  const b = { querySelector: () => null, appendChild: () => { marks++; } }, x = box({ lang: "es", store: { "portal.pass": JSON.stringify({ l: { es: { d: TODAY, g: ["g1"] } }, s: 0 }) }, $: (s) => (s === "#pass-b" ? b : s.includes("is-ready") ? {} : null) });
  x.b.doc.createElement = () => ({ setAttribute: () => {} });
  vm.runInContext("passMark(); passMark();", x.b);
  assert.equal(marks, 1, "once"); assert.equal(x.pass().s, 1);
});
const G = (id, l) => ({ id, url: "https://" + id + ".example.org/", inside: "/" + l + "/g/" + id + "/play/", name: id.toUpperCase(), kind: "words", ring: "t2", pic: null });
const RUN = ["a", "b", "c", "d", "e"].map((x) => ({ id: x }));
test("P2. the home language is the device's first page, else the browser's; a learned language's game of the day is the last of the home page's five", () => {
  assert.equal(box({ lang: "es", store: { "portal.home": "az" } }).b.homeLang(), "az"); assert.equal(box({ lang: "es", browser: "tr" }).b.homeLang(), "tr"); assert.equal(box({ lang: "es" }).b.homeLang(), "es");
  assert.match(JS, /if \(!LANG_OK\.test\(get\("portal\.home"\) \|\| ""\)\) put\("portal\.home", LANG_OK\.test\(get\("portal\.lang"\) \|\| ""\) \? get\("portal\.lang"\) : LANG\);[^\n]*\n    put\("portal\.lang", LANG\);/, "kept before the last page's is");
  const store = { "portal.home": "az", "portal.learn": JSON.stringify({ v: 1, l: ["es", "ja", "de"], g: { es: { d: TODAY, n: "Español", p: G("s1", "es") }, ja: { d: "2026-12-16", n: "日本語", p: G("j1", "ja") }, de: { d: TODAY, p: G("d1", "de") } } }) };
  const run = box({ lang: "az", store, name: "Azərbaycanca" }).b.learnRun(RUN);
  assert.deepEqual([...run].map((p) => p.id), ["a", "b", "c", "d", "s1"], "five in all; yesterday's game is not today's; a third language is not read");
  assert.deepEqual([run[4].l, run[4].ln, run[4].inside, run[4].h.nm[1]], ["es", "Español", "/es/g/s1/play/", "Azərbaycanca"]);
  assert.deepEqual([...box({ lang: "es", store }).b.learnRun(RUN)].map((p) => p.id), ["a", "b", "c", "d", "e"], "no other page's run"); assert.equal(box({ lang: "az", store, page: "kind" }).b.learnRun(RUN).length, 5);
  assert.match(JS, /var list = learnRun\(runList\(\)\), today/); assert.match(JS, /if \(p\.l\) a\.setAttribute\("data-l", p\.l\); else a\.removeAttribute\("data-l"\);/);
  /* the inside page of the learned game goes on with the home page's run */
  const r = { lang: "az", day: TODAY, list: [...run] }, ins = box({ lang: "es", page: "inside", D: { game: "s1" } }).b;
  assert.equal(ins.learnedIn(r).h.nm[1], "Azərbaycanca"); assert.equal(ins.learnedIn({ lang: "es", list: [...run] }), null); assert.equal(box({ lang: "es", page: "inside", D: { game: "a" } }).b.learnedIn(r), null);
});
test("P2. the button: on and off, two languages at most, the third takes the first one's place; the home page asks for the day's game once", async () => {
  const g = at({ "data-game": "s1", "data-url": "https://s1.example.org/", "data-inside": "/es/g/s1/play/" });
  const x = box({ lang: "es", name: "Español", store: { "portal.home": "az", "portal.learn": JSON.stringify({ l: ["ja", "de"], g: {} }) }, meta: { name: "S1", kind: "words", ring: "t2", pic: "" }, $: (s) => (s === ".td-g" ? g : s === "#td-c" ? { getAttribute: () => TODAY } : null) });
  x.b.toggleLearn();
  assert.deepEqual(x.learn().l, ["de", "es"]); assert.deepEqual([x.learn().g.es.d, x.learn().g.es.p.id, x.learn().g.es.p.inside], [TODAY, "s1", "/es/g/s1/play/"], "today's game is kept from the page");
  x.b.toggleLearn(); assert.deepEqual([x.learn().l, x.learn().g], [["de"], {}]);
  const h = box({ lang: "az", store: { "portal.home": "az", "portal.learn": JSON.stringify({ l: ["es"], g: {} }) }, today: { ok: true, day: TODAY, rest: "Español", gotd: G("s1", "es") } });
  h.b.learnAsk(); await new Promise((r) => setTimeout(r, 5));
  assert.deepEqual(h.asked, ["/api/es/today", "run"]); assert.equal(h.learn().g.es.p.id, "s1");
  h.b.learnAsk(); assert.equal(h.asked.length, 2, "not again that day");
});
test("P2. the button is in the Today card, hidden until the device shows it; /api/<lang>/today says its day and the game's kind", async () => {
  const e = await setup(3), t = (await get(e, "/es/")).text;
  assert.match(t, /<\/time><\/p><button class="td-learn" id="td-learn" type="button" data-learn aria-pressed="false" hidden>[\s\S]*?<span class="td-learn-t" lang="en">I&#39;m learning this<\/span><\/button><p class="td-left"/);
  assert.match(CSS, /\.td-learn \{[^}]*min-inline-size: 44px; min-block-size: 44px; margin-block: -13px;/, "44 px in a row that keeps its 18");
  const j = (await get(e, "/api/es/today")).json;
  assert.equal(j.day, TODAY); assert.equal(j.gotd.kind, "words"); assert.match(j.gotd.inside, /^\/es\/g\//);
});

/* ==== the words, and what is kept ==== */
test("the two new words are in en.json and the page set, and wait for Words A and B elsewhere; About says what is kept", async () => {
  for (const [k, v] of [["passport", "Passport"], ["learn", "I'm learning this"]]) { assert.equal(WORDS.en[k], v); assert.ok(PAGE_SET.includes(k)); assert.ok(SOON.has(k)); }
  const e = await setup(1), t = (await get(e, "/about/")).text;
  assert.match(t, /id="passport">Your passport [^<]*stay on your device/); assert.match(t, /id="picture">[^<]*The picture of a game is its own page as it opens/);
});
