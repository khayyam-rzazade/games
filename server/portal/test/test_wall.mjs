/* The wall (chat Wall, 22 Dec 2026; claude/play-wall-22dec.md): the room of lit boxes on the home page, on a game's page and behind
   today's card. Its files keep to the rules of the others and stay small; its script is on no page but the home (a language's page loads
   it by itself once four of the five are played). portal/tests/wall.test.mjs tries it in a browser. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { env, get, importGames, seedGames, one, resetBrakes } from "./lib.mjs";
import { ASSET, wallOf, wallFill, WALL_N, WALL_MIN, WALL_KINDS, WALL_SIGNS } from "../src/pages.js";

const A = fileURLToPath(new URL("../../../portal/a/", import.meta.url));
const JS = fs.readFileSync(A + "wall.js", "utf8"), PJS = fs.readFileSync(A + "portal.js", "utf8"), CSS = fs.readFileSync(A + "portal.css", "utf8");

test("wall.js keeps to the CSP and is light: no inline style, no HTML strings, no outside address, under 20 KB on the way", () => {
  assert.doesNotMatch(JS, /\beval\(|new Function\(|setTimeout\(\s*["'`]/);
  assert.doesNotMatch(JS, /\.innerHTML\s*=|insertAdjacentHTML|outerHTML\s*=|document\.write/);
  assert.doesNotMatch(JS, /\.style\.|setAttribute\(\s*["']style/);
  assert.doesNotMatch(JS, /https?:\/\//);
  assert.ok(zlib.gzipSync(JS, { level: 9 }).length < 20 * 1024, "gzipped");
  assert.match(ASSET.wall, /^\/a\/wall\.js\?v=[0-9a-f]{10}$/);
});
test("its two pictures are small, have a version in their names and are the ones the pages ask for", () => {
  for (const f of ["wall-dark.v1.webp", "wall-signs.v1.webp"]) {
    const b = fs.readFileSync(A + f);
    assert.equal(b.toString("latin1", 0, 4) + b.toString("latin1", 8, 12), "RIFFWEBP", f);
    assert.ok(b.length < 40 * 1024, f + " under 40 KB");
  }
  assert.match(CSS, /url\("wall-dark\.v1\.webp"\)/);
});
test("the wall draws the site's own ring colours", () => {
  const rings = /const RINGS = \[([^\]]+)\]/.exec(JS)[1].match(/#[0-9A-F]{6}/g);
  assert.equal(rings.length, 12);
  rings.forEach((c, i) => assert.match(CSS, new RegExp(`--c${i}: ${c}\\b`), "c" + i));
});

/* ==== W2: the home ==== */
const H = "0123456789abcdef.webp", KINDS8 = ["words", "numbers", "maps", "knowledge", "music", "screen", "sport", "other"];
const data = (t) => JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec(t)[1]);
const game = (lang, kind, i, more) => Object.assign({ id: `${lang}${kind}${i}`, slug: `${kind}-${i}`, lang, name: `${kind} ${i}`, kind, pic: H, status: "listed", source: "seed", frame: 1, url: "https://x.example.org/" }, more);
const page = (lang, n, more) => ({ lang, lgRow: [], byKind: Object.fromEntries(KINDS8.map((k) => [k, Array.from({ length: (n[k] || 0) }, (_, i) => game(lang, k, i))])), ...more });

test("W2. the wall: games with a picture, one of each kind in turn, the day's game first, never Other, 72 at most", () => {
  const d = page("de", { words: 60, numbers: 40, maps: 3, other: 90 }); d.byKind.words[0].pic = null;
  const w = wallOf(d, d.byKind.maps[2]);
  assert.equal(w.length, WALL_N);
  assert.deepEqual(w.slice(0, 7).map((x) => x[0]), ["demaps2", "dewords1", "denumbers0", "demaps0", "dewords2", "denumbers1", "demaps1"], "the kinds in turn, each in its row's order");
  assert.equal(new Set(w.map((x) => x[0])).size, WALL_N, "each once");
  assert.ok(!w.some((x) => x[4] === 8), "no Other");
  assert.deepEqual(w[1], ["dewords1", "words-1", "de", "words 1", 1, w[1][5], H, 1]);
  assert.ok(w[1][5] >= 0 && w[1][5] < 12, "its ring");
});
test("W2. Logicers' own of the language stand among them, one after every five, in their white drawing; nowhere else", async () => {
  const own = ["energy", "hundred", "call"].map((k) => ({ id: `lg-${k}-es`, key: k, lang: "es", name: k, kind: "knowledge" }));
  const w = wallOf(page("es", { words: 12 }, { lgRow: own }), null), at = w.map((x, i) => (/^lg-/.test(x[0]) ? i : -1)).filter((i) => i >= 0);
  assert.deepEqual(at, [5, 11, 14]); assert.deepEqual(w[5], ["lg-energy-es", "lg-energy", "es", "energy", 2, w[5][5], "lg-energy", 1]);
  assert.ok(!wallOf(page("de", { words: 12 }, { lgRow: own }), null).some((x) => /^lg-/.test(x[0])), "not on a wall of another language");
  const svg = fs.readFileSync(A + "icons.svg", "utf8"); for (const x of w.filter((y) => /^lg-/.test(y[0]))) assert.match(svg, new RegExp(`<symbol id="${x[6]}" viewBox="0 0 100 100">`));
});
test("W2. a language with fewer than 48 is filled up with the others' first games, in the race's order, first one of each language", async () => {
  resetBrakes();
  const e = env(); await importGames(e, seedGames("fo", 2).concat(seedGames("es", 9), seedGames("it", 5), seedGames("de", 1), seedGames("en", 60)));
  await e.DB.prepare("UPDATE games SET pic = ?, frame = 1 WHERE source = 'seed'").bind(H).run();
  await e.DB.prepare("UPDATE games SET pic = NULL WHERE lang = 'it' AND name = 'Game it 1'").run();
  const j = (await get(e, "/api/fo/today")).json, w = j.wall;
  assert.deepEqual([j.ok, j.code, j.name], [true, "fo", "Play Føroyskt"]);
  assert.equal(w.length, 2 + 3 + 3 + 3 + 1);
  assert.deepEqual(w.map((x) => x[2]), ["fo", "fo", "en", "es", "it", "de", "en", "es", "it", "en", "es", "it"], "the language's own, then round by round");
  assert.ok(!w.some((x) => x[3] === "Game it 1"), "only those with a picture");
  const en = data((await get(e, "/")).text); assert.equal(en.card, "en"); assert.ok(en.wall.length >= WALL_MIN && en.wall.every((x) => x[2] === "en"), "a language with enough has its own alone");
  assert.equal(wallFill([[1]], Array.from({ length: 99 }, (_, i) => game("en", "words", i))).length, WALL_N);
});
test("W2. the home page: the stage with its head, the claim, the numbers, the button and the dice; then Most played today; the browser's bar dark", async () => {
  resetBrakes();
  const e = env(); await importGames(e, seedGames("en", 8).concat(seedGames("es", 4)));
  const t = (await get(e, "/")).text, s = /<section class="stage stage-home lit on-night" id="stage">[\s\S]*?<\/section>/.exec(t)[0];
  const order = ['<canvas class="stage-c" aria-hidden="true">', '<header class="top top-wall">', '<div class="stage-room" aria-hidden="true">', '<h1 class="claim">', "data-games", "data-langs", 'id="wall-go"', 'id="wall-dice"', '<a class="pick" href="/" hidden>', '<span class="pick-n" aria-hidden="true" hidden>'].map((x) => s.indexOf(x));
  assert.ok(order.every((x) => x > 0), order.join()); assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.match(t.slice(t.indexOf(s) + s.length), /^\n<div class="under">\n<main class="main main-wall">\n<section class="row race-c"/);
  assert.match(t, /<meta name="theme-color" content="#07080A">/); assert.equal((t.match(/theme-color/g) || []).length, 1);
  assert.ok(t.includes(`<script src="${ASSET.wall}" defer></script>`)); assert.ok(t.indexOf(ASSET.js) < t.indexOf(ASSET.wall));
  const d = data(t); assert.deepEqual(d.signs, { src: WALL_SIGNS, n: 8 }); assert.ok(fs.existsSync(A + WALL_SIGNS.slice(3))); assert.deepEqual(WALL_KINDS.slice().sort(), KINDS8.slice().sort());
  assert.doesNotMatch(t, /class="td-c|id="lc"/, "the ink card is gone");
  for (const p of ["/es/", "/es/words/", "/langs/", "/about/"]) { const x = (await get(e, p)).text; assert.ok(!x.includes(`src="${ASSET.wall}"`), p + " does not ask for wall.js"); assert.match(x, /theme-color" content="#FFFFFF" media/); }
});
test("W2. portal.js unfolds an entry: its page, its picture, one of Logicers' own plays; Save-Data asks for no picture; a wrong entry is dropped", () => {
  const i = PJS.indexOf("  function wallGames(list) {"), code = PJS.slice(i, PJS.indexOf("  /* Logicers' own are drawings", i));
  const run = (list, saveData) => { const b = vm.createContext({ navigator: { connection: { saveData } }, GAME_ID: /^[a-z0-9-]{1,40}$/, LANG_OK: /^[a-z]{2,3}(?:-[a-z]{4})?$/ }); vm.runInContext(code + "\nthis.f = wallGames;", b); return JSON.parse(JSON.stringify(b.f(list))); };
  const g = ["abc", "six-letters", "zh-hant", "Six <b>", 3, 11, H, 1], o = ["lg-club-en", "lg-club", "en", "The Club", 4, 2, "lg-club", 1];
  assert.deepEqual(run([g])[0], { id: "abc", lang: "zh-hant", name: "Six <b>", k: 3, c: 11, src: "/p/abc/" + H, pic: "/p/abc/" + H, own: "", href: "/zh-hant/g/six-letters/", play: "/zh-hant/g/six-letters/play/" });
  assert.deepEqual([run([o])[0].href, run([o])[0].play, run([o])[0].own, run([o])[0].pic], ["/en/g/lg-club/play/", "/en/g/lg-club/play/", "club", ""]);
  assert.equal(run([g], true)[0].pic, "", "Save-Data"); assert.equal(run([["abc", "x", "en", "N", 1, 1, H, 0]])[0].play, "", "its own site: the dice leaves it for last");
  assert.equal(run([["<b>", "x", "en"], ["a", "../x", "en"], ["a", "x", "<en>"], null, 5]).length, 0); assert.equal(run(null).length, 0);
});

/* ==== W3: a game's page ==== */
test("W3. a game's page: its box, name, kind, line and buttons on a stage lit in its ring's colour; all else under it, in the order it had", async () => {
  resetBrakes();
  const e = env(); await importGames(e, seedGames("es", 3)); const g = await one(e, "SELECT id, slug FROM games WHERE name = 'Game es 1'");
  await e.DB.prepare("UPDATE games SET frame = 1, shot = '0123456789abcdef', how = 'Adivina.', pic = ? WHERE id = ?").bind(H, g.id).run();
  const t = (await get(e, `/es/g/${g.slug}/`)).text, s = /<section class="stage g-stage lit on-night (t\d+)" id="g-stage">[\s\S]*?<\/section>/.exec(t), u = t.slice(t.indexOf(s[0]) + s[0].length);
  const inOrder = (h, list) => { const at = list.map((x) => h.indexOf(x)); assert.ok(at.every((x) => x >= 0), list[at.indexOf(-1)] || ""); assert.deepEqual(at, [...at].sort((a, b) => a - b)); };
  inOrder(s[0], ['<header class="top top-sub">', `<article class="game ${s[1]}" data-game="${g.id}"`, 'class="game-icon coin big has-pic"', 'class="big-gl"', 'class="big-m"', "<h1", 'class="game-meta"', 'class="game-line"', 'class="btn btn-play"', 'class="btn-site"', 'class="tile-star game-star"', "game-sp"]);
  inOrder(u, ['<div class="under">', '<main class="main main-game">', `<div class="game-more ${s[1]}" data-game="${g.id}"`, 'class="game-shot"', 'class="game-nums"', 'class="game-facts"', 'class="game-how"', 'class="game-at"', 'id="rate-c"', '<aside class="game-foot">', 'row-lg-game', 'row-same', "</main>", '<footer class="foot">']);
  assert.match(s[0], /<a class="game-icon coin big has-pic" href="\/es\/g\/game-es-1\/play\/" data-hit tabindex="-1" aria-hidden="true">/, "the box plays");
  assert.match(t, /<meta name="theme-color" content="#07080A">/); assert.ok(!t.includes(ASSET.wall), "wall.js is not here");
  const ins = (await get(e, `/es/g/${g.slug}/play/`)).text; assert.doesNotMatch(ins, /g-stage/); assert.match(ins, /theme-color" content="#FFFFFF" media/);
});
test("W3. the crown stays on the box; a game with no picture has its letters in it", async () => {
  const w = CSS.slice(CSS.indexOf("the wall, 22 Dec 2026 (claude/play-wall-22dec.md)"));
  assert.match(w, /\.g-stage \.game-crown \{ position: absolute;/); assert.match(w, /\.coin > \.tile-l \{ position: absolute; inset: 0;/);
});
test("W3. the box leans to a mouse, never to a finger, and stands still where motion is off", () => {
  const i = PJS.indexOf("  var STILL ="), code = PJS.slice(i, PJS.indexOf("  /* ---- a box grows into its page", i)), made = [];
  const go = (hover, still) => { made.length = 0; const on = {}, el = () => ({ animate: () => { made.push(1); return { pause() {}, effect: { setKeyframes() {} } }; }, getBoundingClientRect: () => ({ left: 0, top: 0, width: 10, height: 10 }) });
    const b = vm.createContext({ $: () => el(), window: { matchMedia: (q) => ({ matches: /reduced/.test(q) ? still : hover }), requestAnimationFrame: () => { on.raf = (on.raf || 0) + 1; return 1; } } }); vm.runInContext(code + "\nthis.f = lean;", b);
    b.f({ addEventListener: (k, f) => { on[k] = f; } }, el()); return on; };
  assert.equal(go(false, false).pointermove, undefined, "no mouse"); assert.equal(go(true, true).pointermove, undefined, "motion off"); assert.equal(made.length, 0);
  const on = go(true, false); on.pointermove({ pointerType: "touch", clientX: 90, clientY: 9 }); assert.equal(on.raf, undefined); on.pointermove({ pointerType: "mouse", clientX: 90, clientY: 9 }); assert.equal(on.raf, 1);
});

/* ==== W4: the cards ==== */
test("W4. the card under the mouse, the finger or the keyboard comes forward and its list knows; one at a time; not in a sheet, and on no page that has none", () => {
  const i = PJS.indexOf("  function cards() {"), code = PJS.slice(i, PJS.indexOf("  /* ---- the home page's wall", i));
  const make = (PAGE) => {
    const on = {}, late = [], list = { cls: new Set() }, cl = (s) => ({ add: (c) => s.add(c), remove: (c) => s.delete(c) });
    list.classList = cl(list.cls);
    const card = (sheet) => { const s = new Set(); return { cls: s, classList: cl(s), parentNode: list, sheet }; }, a = card(), b = card(), c = card(true);
    const add = (k, f) => { on[k] = f; }, box = vm.createContext({ PAGE, closest: (el, s) => (s === "dialog" ? (el.sheet ? {} : null) : el && el.cls && s ? el : null), window: { setTimeout: (f) => late.push(f), addEventListener: add }, doc: { addEventListener: add, documentElement: { addEventListener: add } } });
    vm.runInContext(code + "\ncards();", box);
    return { on, late, list, a, b, c, up: () => [a, b, c].map((x) => +x.cls.has("is-up")).join("") + +list.cls.has("has-up") };
  };
  const x = make("lang");
  x.on.pointerover({ pointerType: "mouse", target: x.a }); assert.equal(x.up(), "1001"); x.on.pointerover({ pointerType: "mouse", target: x.b }); assert.equal(x.up(), "0101", "one at a time");
  x.on.pointerover({ pointerType: "mouse", target: { closest: null } }); assert.equal(x.up(), "0000", "off the cards"); x.on.pointerover({ pointerType: "mouse", target: x.c }); assert.equal(x.up(), "0000", "not in a sheet");
  x.on.pointerover({ pointerType: "touch", target: x.a }); assert.equal(x.up(), "0000"); x.on.pointerdown({ pointerType: "touch", target: x.a }); assert.equal(x.up(), "1001", "a finger"); x.on.pointerup({ pointerType: "touch" }); x.late[0](); assert.equal(x.up(), "0000", "and lets go");
  x.on.pointerdown({ pointerType: "touch", target: x.b }); x.on.pointercancel(); assert.equal(x.up(), "0000", "a finger that scrolls");
  x.on.focusin({ target: Object.assign(x.b, { matches: () => true }) }); assert.equal(x.up(), "0101", "the keyboard"); x.on.pagehide(); assert.equal(x.up(), "0000", "nothing is left up on a page that comes back");
  for (const p of ["inside", "space", "about", "admin"]) assert.deepEqual(Object.keys(make(p).on), [], p); for (const p of ["wall", "kind", "game", "mk"]) assert.ok(make(p).on.pointerover, p);
});
test("W4. only transform and opacity move, for 0.44 s at most; a card's picture stays under the mouse; motion off: the ring lights, nothing moves", () => {
  const w = CSS.slice(CSS.indexOf("the wall, 22 Dec 2026 (claude/play-wall-22dec.md)"));
  for (const m of w.matchAll(/transition: ([^;}]+)/g)) for (const p of m[1].split(/,(?![^(]*\))/)) { assert.match(p.trim(), /^(transform|opacity|border-color|visibility|none)\b/, p); const ms = /(\d*\.?\d+)(ms|s)/.exec(p); if (ms) assert.ok(+ms[1] * (ms[2] === "s" ? 1000 : 1) <= 440, p); }
  for (const m of w.matchAll(/animation: ([^;}]+)/g)) assert.doesNotMatch(m[1], /infinite/, m[1]);
  assert.match(CSS, /\.tile:not\(\.is-0, \.gc, \.td-coin\):hover \.tile-logo \{ visibility: hidden; \}/);
  assert.match(w, /@media \(prefers-reduced-motion: reduce\) \{ \.is-up:is\(\.gc, \.race-e, li\.race-row\), \.has-up > :not\(\.is-up\)[^}]*\{ transform: none; \} \}/);
});

/* ==== W5: today's card and the five ==== */
test("W5. the card: the big box in its lit room with its line, Play and Save; under it the five, the first one next; the day's end hidden behind it; wall.js named, not asked for", async () => {
  resetBrakes();
  const e = env(); await importGames(e, seedGames("es", 9).concat(seedGames("es", 4, "maps", "Map"), seedGames("es", 3, "numbers", "Num")));
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE lang = 'es' AND source = 'seed'").run();
  const t = (await get(e, "/es/")).text, c = /<section class="td-c lit on-night t(\d+)" id="td-c"[\s\S]*?<\/section>/.exec(t), lis = [...c[0].matchAll(/<li class="tile td-coin t(\d+)([^"]*)" data-game="([^"]+)"([^>]*)>([\s\S]*?)<\/li>/g)];
  for (const id of ["td-c", "td-h", "td-play", "td-coins", "td-left", "td-learn", "td-five", "td-done"]) assert.equal(c[0].split(` id="${id}"`).length, 2, id);
  await e.DB.prepare("UPDATE games SET name = 'A name of a good length' WHERE id = ?").bind(lis[0][3]).run(); assert.match((await get(e, "/es/?n=1")).text, /<h2 class="td-n is-long" id="td-h">/, "a long name is small from the first paint"); assert.match(c[0], /<h2 class="td-n" id="td-h">/);
  assert.match(c[0], /<p class="td-next">/); assert.match(c[0], /class="td-save rnd"/); assert.match(c[0], /data-day-share/); assert.match(c[0], /class="td-dice rnd dice-fin"/);
  assert.equal(lis.length, 5); assert.equal(lis[0][1], c[1], "the big box wears the first one's ring"); assert.match(lis[0][2], /td-g/);
  assert.ok(c[0].includes(`id="td-play" href="/es/g/`) && c[0].includes(`data-hit data-game="${lis[0][3]}"`), "Play is the first one's");
  lis.forEach((x, i) => { assert.match(x[4], /data-line="[^"]{9,}"/); assert.equal(/data-page="\/es\/g\/[a-z0-9-]+\/"/.test(x[4]), !/^lg-/.test(x[3]), "its page; Logicers' own have none, they play"); assert.equal(/is-now/.test(x[5]), i === 0); assert.match(x[5], /class="td-coin-a coin is-off/, "dark until the device says it was played"); });
  assert.equal((t.match(/<h1/g) || []).length, 1);
  assert.deepEqual(data(t).room, { js: ASSET.wall, src: WALL_SIGNS, n: 8 });
  for (const p of ["/es/words/", "/", "/langs/"]) assert.equal(data((await get(e, p)).text).room, undefined, p);
});
const cut = (a, b) => { const i = PJS.indexOf(a), j = PJS.indexOf(b, i); assert.ok(i > 0 && j > i, a); return PJS.slice(i, j); };
test("W5. the day's five stay the day's five: until Yours is here the run as it was; then what was played keeps its place, what left the run goes to the end, what is new comes between", () => {
  const b = vm.createContext({ D: { runN: 5 }, mineGot: false, Math, Array }); vm.runInContext(cut("  function dayRun(", "  /* tomorrow's game of the day, as the page drew it for five") + "\nthis.f = dayRun;", b);
  const l = (s) => s.split("").map((id) => ({ id })), ids = (x) => x.map((p) => p.id).join(""), day = "2026-12-22", m = (s) => ({ played: Object.fromEntries(s.split("").map((k) => [k, day])) });
  assert.equal(ids(b.f(l("abcde"), l("abxyz"), m(""), day)), "abxyz", "before Yours: as it was drawn last"); b.mineGot = true;
  assert.equal(ids(b.f(l("abcde"), null, m("a"), day)), "abcde", "nothing kept"); assert.equal(ids(b.f(l("abxyz"), l("abcde"), m(""), day)), "abxyz", "none played yet: Yours decides");
  assert.equal(ids(b.f(l("aby"), l("abcde"), m("ab"), day)), "abycd", "a and b are in Yours now and push the kinds' games out: they come back after it");
  assert.equal(ids(b.f(l("abcde"), l("bcade"), m("b"), day)), "bcade", "the order of the morning"); assert.equal(ids(b.f(l("abcdef").slice(0, 5), l("abcde"), m("abcde"), day)), "abcde");
});
test("W5. at five: the run's played ones, then the others played today in the order they were played, then what is still dark; five boxes", () => {
  const store = {}, b = vm.createContext({ GAME_ID: /^[a-z0-9-]{1,40}$/, readObj: () => store, goalOf: () => 5, String, Array }); vm.runInContext(cut("  function dayFive(", "  /* a box's face, as pages.js cardIcon draws it") + "\nthis.f = dayFive;", b);
  const day = "2026-12-22", l = "abcde".split("").map((id) => ({ id })), m = { played: { a: day, c: day, x: day, y: day, z: day, b: "2026-12-21" } };
  Object.assign(store, { day, g: [{ id: "x", name: "X" }, { id: "a", name: "A" }, { id: "y", name: "Y" }, { id: "z", name: "" }, null] });
  assert.equal(b.f(l, m, day).map((p) => p.id).join(""), "acxyb"); store.day = "2026-12-21"; assert.equal(b.f(l, m, day).map((p) => p.id).join(""), "acbde", "yesterday's notes are not today's");
  assert.equal(b.f(l, m, day).every((p) => !p.url || /^https/.test(p.url)), true);
});
test("W5. the drop, the rise and the five done: under 1.2 s, transform and opacity alone, once a day, not where motion is off; the room is asked for at four and brings no picture of its own", () => {
  const s = cut("  /* ---- today's card (chat Look, 12 Dec 2026, L3; since chat Wall", "  /* a day and the time left in the page's language");
  assert.doesNotMatch(s, /\.style\b|innerHTML|setInterval|iterations/);
  for (const m of s.matchAll(/duration: (\d+)(?:, delay: (\d+))?/g)) assert.ok(+m[1] + +(m[2] || 0) <= 1200, m[0]);
  const keys = [...s.matchAll(/\.animate\(\[([\s\S]*?)\], (?:\{|\d)/g)].map((m) => m[1]); assert.ok(keys.length >= 8, String(keys.length));
  for (const k of keys) for (const p of k.matchAll(/[{,] ([a-z]+):/g)) assert.match(p[1], /^(transform|opacity|offset)$/, p[1]);
  assert.match(s, /if \(fresh && !STILL && c\.animate\) TD\.hold = was;/); assert.match(s, /show = show && !STILL && get\("portal\.fin"\) !== day/); assert.match(s, /put\("portal\.fin", day\);/);
  assert.match(s, /if \(goalK\(m\) >= goalOf\(\) - 1\) roomSoon\(\);/); assert.match(s, /pic: img && img\.complete && img\.naturalWidth \? img : null/, "the pictures the page has already; signs for the rest");
  assert.match(CSS, /\.td-one \{ position: relative; z-index: 1;/, "the big box drops over its small one, not under it");
  assert.match(JS, /this\.gl\.generateMipmap\(this\.gl\.TEXTURE_2D_ARRAY\); this\.signs = true;/, "signs that come after the pictures are seen from afar too");
});

test("W5. the day's five are five: little in Yours is filled up with the first games of the kinds' rows; much of it leaves them out; the box that has dropped is not dropped again", () => {
  const f = (yours, cap) => { const tile = (id) => ({ className: "tile t3", kids: { ".tile-name": { textContent: id, getAttribute: () => null } }, getAttribute: (k) => ({ "data-game": id, "data-url": `https://${id}.example.com/`, "data-inside": `/es/g/${id}/play/`, "data-kind": "words" })[k] ?? null, hasAttribute: () => false }), rows = ["w", "n", "m", "k"];
    const b = vm.createContext({ D: { runN: cap }, SAFE: /^https:\/\//i, INSIDE: /^\/es\/g\/[a-z0-9-]+\/play\/$/, $: (s, r) => (typeof r === "string" ? tile(r) : r ? r.kids[s] || null : s === ".td-g" ? tile("day") : /^\.row-lg/.test(s) ? tile("lg") : null), $$: (s) => (/^#row-mine/.test(s) ? yours.map(tile) : s === ".row-kind" ? rows : []) });
    vm.runInContext(cut("  function runList() {", "  function paintRun(m) {") + "\nthis.f = runList;", b); return Array.from(b.f(), (p) => p.id).join(); };
  assert.equal(f([], 5), "day,lg,w,n,m"); assert.equal(f(["y"], 5), "day,lg,y,w,n"); assert.equal(f(["y", "z", "v", "q"], 5), "day,lg,y,z,v"); assert.equal(f(["w"], 5), "day,lg,w,n,m", "each once");
  assert.match(PJS, /put\("portal\.now", JSON\.stringify\(\{ lang: LANG, day: today, id: full \|\| dayGame\(now, today, m\) \? "" : now\.id \}\)\);/);
});

/* ==== W6: a box grows into its page ==== */
test("W6. a page is first shown with its dark room whole; one without a room waits for nothing", async () => {
  resetBrakes(); const e = env(); await importGames(e, seedGames("es", 9)); const g = await one(e, "SELECT slug FROM games WHERE lang = 'es' AND source = 'seed'");
  for (const [p, id] of [["/", "stage"], ["/es/", "td-c"], [`/es/g/${g.slug}/`, "g-stage"], ["/es/words/", ""], ["/langs/", ""], [`/es/g/${g.slug}/play/`, ""]]) {
    const t = (await get(e, p)).text, m = [...t.matchAll(/<link rel="expect" href="#([a-z-]+)" blocking="render">/g)].map((x) => x[1]); assert.deepEqual(m, id ? [id] : [], p); assert.equal(/<link rel="preload" href="\/a\/wall-dark\.v1\.webp" as="image" type="image\/webp">/.test(t), !!id, p + ": the room's picture is asked for at once"); if (id) assert.equal(t.split(` id="${id}"`).length, 2, p);
  }
});
test("W6. the pages are joined by the style sheet alone, only where motion is on: the page's room is stage, its big box coin; 440 ms; the motion is of the browser's own pictures", () => {
  const w = CSS.slice(CSS.indexOf("/* 7. a box grows into its page"));
  assert.match(w, /@media \(prefers-reduced-motion: no-preference\) \{\n  @view-transition \{ navigation: auto; \}\n  html:not\(\.is-vt\) :is\(\.stage, \.td-c\), \.is-vt-stage \{ view-transition-name: stage; \}\n  html:not\(\.is-vt\) \.big-b, \.is-vt-coin \{ view-transition-name: coin; \}\n\}/);
  assert.equal((CSS.match(/@view-transition/g) || []).length, 1); assert.equal((CSS.match(/view-transition-name/g) || []).length, 2);
  assert.match(w, /::view-transition-group\(\*\) \{ animation-duration: 440ms;/); assert.match(w, /\.is-vt-one::view-transition-group\(stage\) \{ background: none; \}/);
  for (const k of w.matchAll(/@keyframes wall-\w+ \{([^@]*)\}\n/g)) assert.doesNotMatch(k[1], /transform|inline-size|block-size|top|left/);
});
test("W6. leaving by a card: the card and its icon take the names, for a plain click that opens the page here; the wall gives its box; a game that opens inside takes no room along; coming back, the card of that page", async () => {
  const code = cut("  var VT = null, vtWent = null", "  function cards() {"), H = "https://play.logicers.com";
  const cl = (s) => ({ add: (...c) => c.forEach((x) => s.add(x)), remove: (...c) => c.forEach((x) => s.delete(x)), toggle: (c, on) => (on ? s.add(c) : s.delete(c)), has: (c) => s.has(c) });
  const make = (o) => {
    const on = {}, el = (name, more) => Object.assign({ name, classList: cl(new Set()), getBoundingClientRect: () => ({ left: 10, top: o.off === name ? 5000 : 100, width: 100, height: 60 }), getAttribute: () => null }, more);
    const link = (href, more) => el("a", { getAttribute: (k) => (k === "href" ? href : null), href, ...more }), card = (href) => { const c = el("card" + href); c.coin = el("coin" + href); c.link = link(href); c.link.card = c; return c; };
    const cards = [card("/es/g/uno/"), card("/es/g/dos/"), card("/es/g/tres/play/")], room = el("room"), own = link("/es/g/hoy/"), pick = el("pick"), root = el("root"), all = [...cards, ...cards.map((c) => c.coin), pick];
    const box = vm.createContext({ URL, Array, window: { location: { href: H + "/es/", origin: H }, innerWidth: 390, innerHeight: 844, addEventListener: (k, f) => { on[k] = f; }, navigation: { activation: { from: { url: H + (o.from || "/") } } } },
      doc: { documentElement: root, addEventListener: (k, f) => { on[k] = f; }, getAnimations: () => [] }, closest: (x, s) => (s === "a[href]" ? x : s === "dialog" ? null : x.card || null),
      $: (s, r) => (r ? r.coin : s === ".td-i" ? own : s === ".stage, .td-c" ? room : s === ".pick.is-going .coin" ? (o.pick ? pick : null) : null), $$: (s, r) => (r ? [r.link] : /^\.gc/.test(s) ? cards : all.filter((x) => x.classList.has("is-vt-stage") || x.classList.has("is-vt-coin"))) });
    vm.runInContext(code, box);
    const names = () => [cards.concat(cards.map((c) => c.coin), pick).filter((x) => x.classList.has("is-vt-stage") || x.classList.has("is-vt-coin")).map((x) => x.name).join(), root.classList.has("is-vt")];
    const vt = { ready: Promise.resolve(), finished: new Promise((r) => { box.done = r; }) };
    return { on, cards, names, own, box, vt, go: (i, to, more, type) => { on.click({ target: cards[i].link, button: 0, ...more }); on.pageswap({ viewTransition: vt, activation: { entry: { url: H + to }, navigationType: type || "push" } }); return names(); } };
  };
  assert.deepEqual(make({}).go(0, "/es/g/uno/"), ["card/es/g/uno/,coin/es/g/uno/", true]);
  assert.deepEqual(make({}).go(0, "/es/g/otro/"), ["", false], "the page went somewhere else"); assert.deepEqual(make({}).go(0, "/es/g/uno/", { metaKey: true }), ["", false], "a new tab"); assert.deepEqual(make({}).go(0, "/es/g/uno/", { button: 1 }), ["", false]);
  assert.deepEqual(make({}).go(2, "/es/g/tres/play/"), ["", true], "a game that opens inside: no room, no box"); assert.deepEqual(make({ pick: 1 }).go(0, "/es/g/uno/"), ["pick", false], "the wall: the box alone, the room is the page's");
  /* coming back */
  const back = (o) => { const x = make(o); x.on.pagereveal({ viewTransition: x.vt }); return x; };
  assert.deepEqual(back({ from: "/es/g/dos/" }).names(), ["card/es/g/dos/,coin/es/g/dos/", true]); assert.deepEqual(back({ from: "/es/g/dos/", off: "card/es/g/dos/" }).names(), ["", false], "its card is off the screen: the page's room");
  assert.deepEqual(back({ from: "/es/g/hoy/" }).names(), ["", false], "today's card is that game's"); assert.deepEqual(back({ from: "/es/g/nada/", off: "room" }).names(), ["", true], "no card and the room out of sight: nothing flies in from outside");
  const y = make({ from: "/es/g/dos/" }); y.go(0, "/es/g/uno/"); y.on.pagereveal({ viewTransition: y.vt }); assert.deepEqual(y.names(), ["", false], "one left by another card");
  const z = back({ from: "/es/g/dos/" }); z.box.done(); await new Promise((r) => setTimeout(r, 5)); assert.deepEqual(z.names(), ["", false], "after the turn the names are given back");
  const q = make({ from: "/es/g/dos/" }); q.on.pagereveal({ viewTransition: null }); assert.deepEqual(q.names(), ["", false], "a browser or a reader without it");
});
