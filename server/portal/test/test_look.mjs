/* Chat Look, 7 Dec 2026 (claude/play-lists-6dec.md): the pages and the device of Lists. Each test fails on the code before this chat
   (Lists' plain pages: no space.js or space.css, no New list on a language's page, no add to a list, no list coin, no list run on the
   inside page, no sp in a play).
     1. a list's page loads its own two files (stamped), and only it: a language's, a kind's and a game's page load them only when a
        sheet of Lists is asked for (their data names the files and the one sentence of Play's own those sheets may show)
     2. a language's page: the row of lists under Yours and before From Logicers, for everyone; its first tile is New list, a button;
        a featured list after it
     3. a game's page: add to a list beside Save, a button with a name, drawn hidden (portal.js shows it where the device holds a key)
     4. a list's coin: up to four of its games' coins, "+n" in the fourth place past four (in the language's digits), Logicers' own
        filled, an empty list's own
     5. a list's page: every action a real button (an icon and a word; Save a round one with its name), today's ring, the run's link;
        a word of Lists the language has not yet shows in English and says so (lang="en"); the embed has its look and the list's ring
     6. space.js and space.css keep Play's rules: the CSP (no HTML strings, no inline style, no eval, no outside address), logical
        properties, every icon drawn, and no word beyond Play's own and the 12 of Lists
     7. portal.js, run as it stands: the device's lists (portal.lists) are read strictly; a play carries the lists this device joined
        (sp, at most 20) and the device's day, and nothing of the kind when it joined none; the inside page follows a list's run in
        any language, its back button to the list */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { env, get, call, importGames, seedGames, admin, A, one, rows, resetBrakes, setNow } from "./lib.mjs";
import { WORDS } from "../src/words.js";
import * as PAGES from "../src/pages.js";
const SPP = await import("../src/space_pages.js");

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const A_DIR = path.join(ROOT, "..", "..", "portal", "a");
const read = (f) => fs.readFileSync(path.join(A_DIR, f), "utf8");
const THU = Date.UTC(2026, 10, 19, 9, 0);
const secret = () => crypto.randomBytes(24).toString("base64url");
const dataOf = (t) => JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec(t)[1]);
async function fresh() {
  const e = env();
  resetBrakes();
  setNow(THU);
  await importGames(e, seedGames("en", 6, "words", "Lk").concat(seedGames("es", 2, "maps", "Lk")));
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();   // they play inside Play: only such a game goes into a list (chat Playlist)
  const ids = (await rows(e, "SELECT id FROM games WHERE source = 'seed' ORDER BY lang, name")).map((r) => r.id);
  return { e, en: ids.slice(0, 6), es: ids.slice(6) };
}
async function make(e, b) {
  const key = secret();
  const r = await call(e, "POST", "/api/sp/make", Object.assign({ key, lang: "en", name: "Class 5B" }, b));
  assert.ok(r.json && r.json.ok, r.text);
  return { code: r.json.code, key };
}

test("1. a list's page loads space.css and space.js, stamped; the other pages name them for later and load neither", async () => {
  const { e, en } = await fresh();
  const { code } = await make(e, { games: [en[0], en[1]] });
  assert.match(PAGES.ASSET.space, /^\/a\/space\.js\?v=[0-9a-f]{10}$/);
  assert.match(PAGES.ASSET.spaceCss, /^\/a\/space\.css\?v=[0-9a-f]{10}$/);
  const p = (await get(e, "/s/" + code + "/")).text;
  assert.ok(p.includes(`<link rel="stylesheet" href="${PAGES.ASSET.spaceCss}">`), "the list's own look");
  assert.ok(p.includes(`<script src="${PAGES.ASSET.space}" defer></script>`), "the list's own script, after portal.js");
  assert.ok(p.indexOf(PAGES.ASSET.js) < p.indexOf(PAGES.ASSET.space), "portal.js first: space.js builds on window.PL");
  const g = await one(e, "SELECT lang, slug FROM games WHERE id = ?", en[0]);
  for (const u of ["/en/", "/en/words/", `/${g.lang}/g/${g.slug}/`]) {
    const t = (await get(e, u)).text;
    assert.doesNotMatch(t, /<script src="\/a\/space\.js/, u + ": no space.js at first");
    assert.doesNotMatch(t, /<link rel="stylesheet" href="\/a\/space\.css/, u + ": no space.css at first");
    const d = dataOf(t);
    assert.deepEqual(d.sp, { js: PAGES.ASSET.space, css: PAGES.ASSET.spaceCss, e: WORDS.en["maker.e_blocked"] }, u + ": what portal.js loads when asked");
    assert.deepEqual(Object.keys(d.words).filter((k) => /^(claim|maker|mail)\./.test(k)), [], u + ": the claim words stay off it");
  }
  assert.equal(dataOf((await get(e, "/es/")).text).sp.e, WORDS.es["maker.e_blocked"], "the sentence in the page's language");
});

test("2. a language's page: Lists under Yours and before From Logicers, for everyone; New list first, a button; featured after it", async () => {
  const { e, en } = await fresh();
  const t = (await get(e, "/en/")).text;
  /* chat Stay, 9 Dec 2026 (S6): the row is hidden until there is a list to show, and stands after From Logicers */
  const row = /<section class="row row-spaces" aria-labelledby="h-spaces" hidden>[\s\S]*?<\/section>/.exec(t);
  assert.ok(row, "the row, with no list anywhere yet: hidden");
  assert.ok(t.indexOf('id="row-mine"') < t.indexOf("row-spaces") && t.indexOf("row-spaces") < t.indexOf("row-lg"), "under Yours, before From Logicers (chat Look)");
  const lis = [...row[0].matchAll(/<li class="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(lis, ["tile sp-plus"], "New list alone, as a tile: the row has its height from the first paint");
  assert.match(row[0], /<li class="tile sp-plus"><button class="sp-plus-b" type="button" data-sp-new><span class="tile-a sp-plus-c"><svg class="ico sp-plus-i"[^>]*><use href="[^"]+#i-plus"><\/use><\/svg><\/span><span class="tile-name sp-plus-t">New list<\/span><\/button><\/li>/);
  const a = await make(e, { name: "Best of English", games: [en[1], en[0]] });
  await admin(e, "space", { key: A, code: a.code, action: "feature" });
  const t2 = (await get(e, "/en/?x=1")).text;
  const lis2 = [.../<section class="row row-spaces"[\s\S]*?<\/section>/.exec(t2)[0].matchAll(/<li class="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(lis2[0], "tile sp-plus");
  assert.match(lis2[1], /^tile t\d+ is-0 space-tile$/, "the featured list after New list");
  /* a language with no word for New list yet: English, marked so */
  const es = (await get(e, "/es/")).text;
  if (!WORDS.es["sp.new"]) assert.match(es, /<span class="tile-name sp-plus-t" lang="en">New list<\/span>/);
});

test("3. a game's page: add to a list beside Save, named, drawn hidden for portal.js", async () => {
  const { e, en } = await fresh();
  const g = await one(e, "SELECT id, lang, slug FROM games WHERE id = ?", en[2]);
  const t = (await get(e, `/${g.lang}/g/${g.slug}/`)).text;
  const acts = /<div class="game-acts">[\s\S]*?<\/div>/.exec(t)[0];
  assert.match(acts, new RegExp(`data-star="${g.id}">[\\s\\S]*?</button>\\n<button class="game-star game-sp" type="button" data-sp-add="${g.id}" aria-label="Lists" title="Lists" hidden><svg[^>]*><use href="[^"]+#i-list"></use></svg></button>`));
});

test("4. a list's coin: up to four coins, \"+n\" past four in the language's digits, Logicers' own filled, an empty list's own", () => {
  const g = (i, extra) => Object.assign({ id: "game-" + i, kind: "words", source: "seed", pic_ok: 0 }, extra || {});
  const four = SPP.mosaic("en", [g(1), g(2), g(3), g(4)], 4);
  assert.match(four, /^<span class="sp-mo mo4" aria-hidden="true">/);
  assert.equal((four.match(/class="sp-mc t\d+"/g) || []).length, 4);
  const six = SPP.mosaic("en", [g(1), g(2), g(3), g(4), g(5), g(6)], 6);
  assert.equal((six.match(/class="sp-mc t\d+"/g) || []).length, 3, "three coins and the count");
  assert.match(six, /<span class="sp-mc sp-mn"><span class="sp-mn-t" dir="ltr">\+3<\/span><\/span><\/span>$/);
  assert.match(SPP.mosaic("ar", [g(1), g(2), g(3), g(4), g(5), g(6)], 6), /\+٣</, "Arabic's own digits");
  assert.match(SPP.mosaic("en", [g(1)], 1), /^<span class="sp-mo mo1"/);
  assert.match(SPP.mosaic("en", [g(1, { source: "logicers", kind: "other", url: "https://logicers.com/the-club/" })], 1), /class="sp-mc t\d+ sp-mc-lg"/);
  assert.match(SPP.mosaic("en", [], 0), /<span class="sp-mc sp-mz">/, "an empty list's own coin");
});

test("5. a list's page: real buttons with an icon and a word, Save named, today's ring, the run; English marked; the embed's look", async () => {
  const { e, en, es } = await fresh();
  const { code } = await make(e, { games: [en[3], es[0], en[4]] });
  const t = (await get(e, "/s/" + code + "/")).text;
  for (const k of ["join", "share", "edit", "embed"]) assert.match(t, new RegExp(`<button class="btn sp-btn[^"]*" type="button" data-sp="${k}" hidden><svg[^>]*><use href="[^"]+#i-[a-z]+"></use></svg><span>[^<]+</span></button>`), k);
  for (const k of ["report", "leave", "delete"]) assert.match(t, new RegExp(`<button class="btn btn-report[^"]*" type="button" data-sp="${k}" hidden><svg[^>]*>.*?</svg><span>[^<]+</span></button>`), k);
  assert.match(t, /<button class="tile-star game-star sp-save" type="button" data-sp="save" aria-pressed="false" aria-label="Save" title="Save" hidden>/);
  assert.match(t, /<span class="sp-ring" id="sp-today" role="img" hidden><svg class="sp-ring-s" viewBox="0 0 48 48"[^>]*><circle class="sp-ring-b"[^>]*\/><circle class="sp-ring-f"[^>]*pathLength="100" stroke-dasharray="0 100"\/><\/svg><span class="sp-ring-t" aria-hidden="true"><\/span><\/span>/);
  assert.match(t, new RegExp(`<article class="space t\\d+" data-space="${code}">\\n<a class="sp-coin" [^>]*data-hit data-game="${en[3]}" tabindex="-1" aria-hidden="true"><span class="sp-mo mo3"`), "the list's coin plays, as a game's does");
  assert.match(t, /<span class="btn sp-done" id="sp-done" hidden><svg[^>]*>.*?<\/svg><span>All played today<\/span><\/span>/);
  /* Spanish has no word of Lists yet: English, and it says so */
  const s = await make(e, { lang: "es", name: "Mi lista", games: [es[0]] });
  const p = (await get(e, "/s/" + s.code + "/")).text;
  if (!WORDS.es["sp.share"]) assert.match(p, /data-sp="share" hidden><svg[^>]*>.*?<\/svg><span lang="en">Share<\/span>/);
  assert.match(p, /data-sp="edit" hidden><svg[^>]*>.*?<\/svg><span>Editar<\/span>/, "a word Play has, in the page's language");
  const emb = (await get(e, "/s/" + code + "/embed/")).text;
  assert.ok(emb.includes(`<link rel="stylesheet" href="${PAGES.ASSET.spaceCss}">`), "the embed's own look");
  assert.match(emb, /<body class="pl pl-embed t\d+ play-[a-z]+">/, "its ring: the list's");
  assert.match(emb, /<span class="emb-go"><svg[^>]*>.*?<\/svg><span>Play<\/span><\/span>/, "Play, in the list's language");
});

test("6. space.js and space.css keep Play's rules: the CSP, logical properties, every icon drawn, no word beyond Play's and the 12", () => {
  const js = read("space.js"), css = read("space.css").replace(/\/\*[\s\S]*?\*\//g, ""), pjs = read("portal.js");
  assert.doesNotMatch(js, /\beval\(|new Function\(|setTimeout\(\s*["'`]/);
  assert.doesNotMatch(js, /\.innerHTML\s*=|insertAdjacentHTML|outerHTML\s*=|document\.write/, "no HTML strings");
  assert.doesNotMatch(js, /\.style\.|setAttribute\(\s*["']style/, "no inline style");
  assert.doesNotMatch(js, /https?:\/\/(?!www\.w3\.org\/2000\/svg)[a-z0-9-]+\./i, "no outside address");
  assert.doesNotMatch(css, /(margin|padding|border)-(left|right)\b|(^|[;{\s])(left|right)\s*:|text-align:\s*(left|right)|float:\s*(left|right)/m, "logical properties only");
  assert.doesNotMatch(css, /padding:\s*[\d.]+px\s+[\d.]+px\s+[\d.]+px\s+[\d.]+px/, "no four-sided shorthand (its sides are physical)");
  assert.match(css, /prefers-color-scheme:\s*dark|var\(--/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  /* the icons */
  const svg = read("icons.svg"), src = js + pjs + fs.readFileSync(path.join(ROOT, "src", "space_pages.js"), "utf8") + fs.readFileSync(path.join(ROOT, "src", "pages.js"), "utf8");
  for (const id of new Set([...src.matchAll(/["'(]((?:i)-[a-z]+)["')]/g)].map((m) => m[1]))) assert.match(svg, new RegExp(`<symbol id="${id}" `), id);
  /* the words: every key space.js reads is in en.json; of them only the 12 of Lists are new */
  const keys = new Set([...js.matchAll(/\bw\("([a-z0-9_.]+)"\)/g), ...js.matchAll(/withN\("([a-z0-9_.]+)"/g)].map((m) => m[1]));
  const PLAYS = new Set(["play", "run_done", "star", "edit", "search", "close", "f.send", "claim.copy", "claim.copied", "f.name", "f.optional", "f.lang",
    "report", "r.thanks", "streak_n", "today_n", "nf", "f.e_busy", "maker.e_blocked", "mine", "more"]);   // more: chat Stay's fold
  for (const k of keys) {
    assert.ok(WORDS.en[k] !== undefined, k + " is a word of en.json");
    assert.ok(k.startsWith("sp.") || PLAYS.has(k), k + ": a word Play has, or one of the 12");
  }
  for (const k of ["sp.new", "sp.name", "sp.join", "sp.leave", "sp.share", "sp.delete", "sp.embed", "sp.keep", "sp.taken", "sp.full", "sp.paste", "sp.lists"])
    assert.ok(js.includes('w("' + k + '")') || js.includes('W["' + k + '"]') || pjs.includes('W["' + k + '"]') || fs.readFileSync(path.join(ROOT, "src", "space_pages.js"), "utf8").includes('"' + k + '"'), k + " is used");
});

test("7. portal.js as it stands: portal.lists read strictly; a play carries the joined lists (sp) and the device's day; a list's run on the inside page", () => {
  const src = read("portal.js");
  const a = src.indexOf("/* lists-store: from here"), b = src.indexOf("/* lists-store: to here */");
  assert.ok(a > 0 && b > a, "the block is marked");
  const store = {};
  const box = vm.createContext({ window: { matchMedia: () => ({ matches: true }) }, JSON,
    get: (k) => (k in store ? store[k] : null), put: (k, v) => { store[k] = v; return true; }, deviceId: () => "dev-id-0123456789abcde_A",
    localDay: () => "2026-11-19", pmObj: (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : null) });
  vm.runInContext(src.slice(a, b) + "\n;this.readLists = readLists; this.saveLists = saveLists; this.listCodes = listCodes; this.hitBody = hitBody;", box);
  const K = secret(), T = secret();
  assert.deepEqual(JSON.parse(JSON.stringify(box.readLists())), { v: 1, made: {}, joined: {} }, "nothing kept: empty");
  assert.deepEqual(JSON.parse(JSON.stringify(box.hitBody("game-1"))), { game: "game-1", id: "dev-id-0123456789abcde_A" }, "no list joined: as before");
  store["portal.lists"] = JSON.stringify({ v: 1, made: { "23456789ab": K, "bad-code!!": K, "3456789abc": "short" },
    joined: { "456789abcd": { tok: T, id: "abcdefgh", name: "Aysel" }, "56789abcde": { tok: "x" }, "6789abcdef": { tok: T, id: "no", name: 5 } } });
  const l = JSON.parse(JSON.stringify(box.readLists()));
  assert.deepEqual(l.made, { "23456789ab": K }, "a code and a key of the right shape only");
  assert.deepEqual(l.joined, { "456789abcd": { tok: T, id: "abcdefgh", name: "Aysel" }, "6789abcdef": { tok: T, id: "", name: "" } });
  assert.deepEqual(JSON.parse(JSON.stringify(box.listCodes(box.readLists()))), ["23456789ab", "456789abcd", "6789abcdef"], "made, then joined");
  const h = JSON.parse(JSON.stringify(box.hitBody("game-1")));
  assert.deepEqual(h, { game: "game-1", id: "dev-id-0123456789abcde_A", sp: [["456789abcd", T], ["6789abcdef", T]], day: "2026-11-19" }, "the joined lists and the day");
  const many = { v: 1, made: {}, joined: {} };
  for (let i = 0; i < 30; i++) many.joined["2345678" + "abcdefghjkmnpqrstvwxyz23456789"[i] + "ab"] = { tok: T, id: "", name: "" };
  store["portal.lists"] = JSON.stringify(many);
  assert.equal(box.hitBody("g").sp.length, 20, "at most 20, as the Worker takes");
  /* the inside page: a list's run (sp) in any language; its back button to the list */
  const ins = src.slice(src.indexOf("function paintInside()"), src.indexOf("function waitInside()"));
  assert.match(ins, /\(r\.lang === LANG \|\| lst\)/, "a list's run is shown in any language");
  assert.match(ins, /back\.setAttribute\("href", "\/s\/" \+ r\.sp \+ "\/"\)/, "and leads back to the list");
  assert.match(src, /beacon\("\/api\/hit", hitBody\(id\)\)/, "a play is sent with them");
});
