/* Chat Playlist, 8 Dec 2026 (claude/play-lists-6dec.md, "Playlist"). Khayyam: a list is the games he plays every day, from many
   sites, played one after another inside Play: the list's other games beside the game, Next game when one is done, the games that do
   not let us show them inside pushed down the list. Each test fails on the code before this chat.
     1. a list's run: the games that play inside Play first, then the others (Logicers' own among them), each part in the maker's
        order; each game carries its name and coin for the playlist; the list itself keeps the maker's order
     2. a list's page shows its games in the run's order, and its Play is the run's first game
     3. the inside page has the playlist's place (a column on a computer, a line under the game on a phone, with Next game at its end),
        Next game's word in the bar, and "All played today" for the end of a run, in the page's language, with no new word
     4. portal.js, as it stands: My run carries each game's name and coin, Logicers' first game first, then Yours' games that play
        inside, then the others; a game to play any time stays out
     5. portal.js and space.js: this device's own and joined lists open to play (/s/<code>/#play), straight into the first game of
        today where it plays inside, counted; a tap in the playlist counts and is held as Next game's is; Next game pulses after a
        minute; the look keeps the rules (no word beyond Play's, motion off honoured)
     6. Khayyam, 8 Dec 2026: only a game that plays inside Play goes into a list (make, add, a new game on Edit; one already in a list
        stays); the names list, the tiles and a game's page say which; add to a list is in the inside page's bar, for everyone
   The whole way in Chrome (phone and computer, light and dark, right to left): portal/tests/playlist.test.mjs. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { env, get, call, importGames, seedGames, rows, one, resetBrakes, setNow } from "./lib.mjs";
import { word } from "../src/words.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const A_DIR = path.join(ROOT, "..", "..", "portal", "a");
const read = (f) => fs.readFileSync(path.join(A_DIR, f), "utf8");
const THU = Date.UTC(2026, 10, 19, 9, 0);
const secret = () => crypto.randomBytes(24).toString("base64url");
const dataOf = (t) => JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec(t)[1]);

/* six English games and two Spanish ones, all playing inside Play (only such a game goes into a list); off(e, ids): their sites stop
   letting Play show them, after a list took them (they stay in it, last) */
async function fresh() {
  const e = env();
  resetBrakes();
  setNow(THU);
  await importGames(e, seedGames("en", 6, "words", "Pl").concat(seedGames("es", 2, "maps", "Pl")));
  const ids = (await rows(e, "SELECT id FROM games WHERE source = 'seed' ORDER BY lang, name")).map((r) => r.id);
  const en = ids.slice(0, 6), es = ids.slice(6);
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();
  await get(e, "/en/");                                    // Logicers' own games are written on the first request
  return { e, en, es };
}
const off = async (e, ids) => { for (const id of ids) await e.DB.prepare("UPDATE games SET frame = 0 WHERE id = ?").bind(id).run(); };
async function make(e, games) {
  const key = secret();
  const r = await call(e, "POST", "/api/sp/make", { key, lang: "en", name: "My mornings", games });
  assert.ok(r.json && r.json.ok, r.text);
  return { code: r.json.code, key };
}

test("1. a list's run: inside Play first, then the others, each part in the maker's order; each game with its name and coin", async () => {
  const { e, en, es } = await fresh();
  const { code } = await make(e, [en[0], en[4], en[1], es[1], en[3], es[0], en[2]]);
  await off(e, [en[0], en[4], es[1], en[2]]);
  const sp = (await get(e, "/api/sp/" + code)).json.space;
  assert.deepEqual(sp.run.map((x) => x.id), [en[1], en[3], es[0], en[0], en[4], es[1], en[2]], "inside first, then the others, each in the maker's order");
  assert.deepEqual(sp.games.map((x) => x.id), [en[0], en[4], en[1], es[1], en[3], es[0], en[2]], "the list keeps the maker's order");
  const names = new Map(sp.games.map((g) => [g.id, g]));
  for (const x of sp.run) {
    const g = names.get(x.id);
    assert.equal(x.name, g.name, "its name");
    assert.equal(x.kind, g.kind, "its kind");
    assert.match(x.ring, /^t\d{1,2}$/, "its ring colour");
    assert.equal(x.ring, g.ring);
    assert.equal(x.pic, g.pic || "", "its picture, if any");
    assert.equal(x.logo, g.logo || "", "Logicers' drawing, if any");
  }
  /* a list made before 8 Dec may hold one of Logicers' own: its drawing, on logicers.com, last */
  await e.DB.prepare("UPDATE spaces SET games = ? WHERE code = ?").bind(JSON.stringify(["lg-club-en", en[1]]), code).run();
  const old = (await get(e, "/api/sp/" + code)).json.space.run;
  assert.deepEqual(old.map((x) => x.id), [en[1], "lg-club-en"]);
  assert.ok(old[1].logo && !old[1].inside && !old[1].pic && /^https:\/\/logicers\.com\//.test(old[1].url), "Logicers' own: its drawing, on logicers.com (it never plays inside Play)");
});

test("2. a list's page: its games in the run's order, and Play opens the run's first game, inside Play", async () => {
  const { e, en } = await fresh();
  const { code } = await make(e, [en[0], en[2], en[1], en[3]]);
  await off(e, [en[0], en[2]]);
  const p = (await get(e, "/s/" + code + "/")).text;
  const section = p.split('<section class="row sp-games"')[1].split("</section>")[0];
  const order = [...section.matchAll(/<li class="[^"]*" data-game="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(order, [en[1], en[3], en[0], en[2]], "the tiles: inside first");
  const slug = (await one(e, "SELECT slug FROM games WHERE id = ?", en[1])).slug;
  assert.match(p, new RegExp(`<a class="btn btn-play" id="sp-play" href="/en/g/${slug}/play/" data-hit data-game="${en[1]}">`), "Play: the first that plays inside");
  const d = dataOf(p);
  assert.deepEqual(d.run.map((x) => x.id), [en[1], en[3], en[0], en[2]]);
  assert.deepEqual(d.space.games, [en[0], en[2], en[1], en[3]], "the list's own order stays for the edit sheet");
});

test("3. the inside page: the playlist's place, Next game's word, and the end of a run, in the page's language", async () => {
  const { e, en, es } = await fresh();
  for (const [id, L] of [[en[1], "en"], [es[0], "es"]]) {
    const g = await one(e, "SELECT slug FROM games WHERE id = ?", id);
    const t = (await get(e, `/${L}/g/${g.slug}/play/`)).text;
    const W = (k) => word(L, k).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    const bar = t.split('<header class="in-bar">')[1].split("</header>")[0];
    assert.match(bar, new RegExp(`<a class="run in-run" id="run" data-hit data-game="" hidden><svg[^>]*><use href="[^"]+#i-play"></use></svg><span class="run-w">${W("run")}</span><span class="run-t"></span></a>`), L + ": Next game says its word (the CSS shows it from 768 px)");
    assert.ok(bar.includes(`<button class="run-done in-run in-fin" type="button" data-rs-end hidden>`) && bar.includes(`<span class="run-w">${W("run_done")}</span>`), L + ": All played today, for the end of a run");
    const main = t.split('<div class="in-main">')[1];
    const nav = /<nav class="in-q" id="in-q" aria-labelledby="in-q-h" hidden>([\s\S]*?)<\/nav>/.exec(main);
    assert.ok(nav, L + ": the playlist's place, hidden until a run draws it");
    assert.ok(main.indexOf('<nav class="in-q"') > main.indexOf('<div class="in-card">'), "after the game: beside it on a computer, under it on a phone");
    assert.ok(nav[1].includes(`<h2 class="in-q-h" id="in-q-h"><a class="in-q-to" href="/${L}/"><span class="in-q-name" dir="auto">${W("mine")}</span></a><span class="in-q-n"></span></h2>`), L + ": headed Yours, back to the language (a list's run: its name, back to it)");
    assert.ok(nav[1].includes('<ol class="in-q-l" role="list"></ol>'), "the games: drawn by portal.js");
    assert.ok(nav[1].includes(`<a class="run in-q-go" id="run-q" data-hit data-game="" hidden>`) && nav[1].includes(`<span class="run-w">${W("run")}</span>`), L + ": Next game at the line's end, for the thumb");
    assert.ok(nav[1].includes(`<button class="run-done in-q-go in-fin" type="button" data-rs-end hidden>`), "and All played today there (a button since chat Score: the end's sheet)");
    assert.equal((t.match(/class="[^"]*\bin-fin\b/g) || []).length, t.includes('<nav class="in-s"') ? 3 : 2);   // and at the end of the phone's line of more games (chat Stay)
    assert.ok(!/[A-Z][a-z]+ [a-z]+/.test(nav[1].replace(/>[^<]*</g, "><").replace(/ (?:aria-label|title)="[^"]*"/g, "")), "no word in the markup beyond the page's words");
  }
});

test("4. portal.js as it stands: My run carries each game's name and coin; Logicers' first, then Yours inside, then the others", () => {
  const js = read("portal.js");
  const body = js.slice(js.indexOf("  function runList() {"), js.indexOf("  function paintRun(m) {"));
  assert.ok(body.includes("function tileMeta("), "the tile's name and coin are read beside the run");
  const node = (text, attrs) => ({ textContent: text, hidden: false, getAttribute: (k) => (attrs || {})[k] ?? null });
  const tile = (gid, o) => {
    o = o || {};
    const kids = { ".tile-name": node("  " + (o.name || gid) + " "), "img.tile-logo": o.pic ? node("", { src: o.pic }) : null, "svg.tile-logo use": o.logo ? node("", { href: "/a/icons.svg?v=x#lg-" + o.logo }) : null };
    return { className: "tile t" + (o.ring || 3) + (o.mine ? " tile-mine" : ""), kids,
      getAttribute: (k) => ({ "data-game": gid, "data-url": "https://" + gid + ".example.com/", "data-inside": o.inside ? "/en/g/" + gid + "/play/" : "", "data-kind": o.kind || "words" })[k] ?? null,
      hasAttribute: (k) => k === "data-any" && !!o.any };
  };
  const lg = tile("lg1", { name: "The Club", logo: "club", kind: "numbers", ring: 4 });
  const yours = [tile("y1", { name: "Out first" }), tile("y2", { inside: true, name: "In one", pic: "/p/ab/0123456789abcdef.png", ring: 7 }), tile("y3", { any: true }),
    tile("y4", { name: "Out two", kind: "maps" }), tile("y5", { inside: true, name: "In two", kind: "bad kind!" })];
  const box = { SAFE: /^https:\/\//i, INSIDE: /^\/en\/g\/[a-z0-9-]+\/play\/$/, $: (s, root) => (root ? root.kids[s] || null : s.startsWith(".row-lg") ? lg : null), $$: () => yours };
  vm.createContext(box);
  vm.runInContext(body + "\n;this.runList = runList;", box);
  const run = JSON.parse(JSON.stringify(box.runList()));
  assert.deepEqual(run.map((p) => p.id), ["lg1", "y2", "y5", "y1", "y4"], "Logicers' first game, then Yours inside Play, then the others; any time stays out");
  assert.deepEqual(run[0], { id: "lg1", url: "https://lg1.example.com/", inside: "", name: "The Club", kind: "numbers", ring: "t4", pic: "", logo: "club", line: "", page: "" });
  assert.deepEqual(run[1], { id: "y2", url: "https://y2.example.com/", inside: "/en/g/y2/play/", name: "In one", kind: "words", ring: "t7", pic: "/p/ab/0123456789abcdef.png", logo: "", line: "", page: "" });   // its line and its page, for today's card (chat Wall)
  assert.equal(run[2].kind, "other", "a kind of the wrong shape: other");
  assert.equal(run[4].kind, "maps");
});

test("5. own lists open to play; the playlist's taps count and are held; Next game pulses after a minute; the look keeps the rules", () => {
  const js = read("portal.js"), sj = read("space.js"), css = read("portal.css");
  /* this device's own and joined lists open to play; since chat Hooks (Look's "Left 1") a 44 px coin in Yours' line: one link, named by the list */
  const tile = js.slice(js.indexOf("  function spTile(code, v) {"), js.indexOf("  var spAsked = 0;"));
  assert.match(tile, /a\.href = "\/s\/" \+ code \+ "\/#play";/);
  assert.match(tile, /a\.setAttribute\("aria-label", name \|\| W\["sp\.lists"\]/);
  /* the list's page: #play goes straight in, counted, where the first game of today plays inside; else Play waits, ready */
  assert.match(sj, /goPlay = window\.location\.hash === "#play"/);
  assert.match(sj, /if \(hk \|\| isNew \|\| goPlay\) \{ try \{ window\.history\.replaceState/, "the #play is taken out of the address");
  const go = sj.slice(sj.indexOf("if (goPlay && play"), sj.indexOf("loadTable();\n    if (isNew) keepLink();"));
  assert.ok(/first\.inside/.test(go) && /handOver\(\);\s*P\.played\(play\);\s*window\.location\.replace\(first\.inside \+ "#run"\);/.test(go), "handed over, counted, then in");
  assert.match(go, /play\.classList\.add\("is-ready"\)/, "a game on its own site waits for a tap: Play is ready");
  assert.match(js, /mePush: mePush, played: played \};/, "Play's own count, shared with space.js");
  /* the playlist on the inside page */
  assert.match(js, /if \(dz \|\| \/\^run\(-\[qsf\]\)\?\$\/\.test\(host\.id\) \|\| closest\(host, "#in-q"\)\)/, "a tap in the playlist is held, then drawn again (and on the dice, the line's and the thumb's Play: chat Stay)");
  const ins = js.slice(js.indexOf("function paintInside()"), js.indexOf("function waitInside()"));
  assert.match(ins, /\(r\.lang === LANG \|\| lst\)/, "a list's run in any language, as before");
  assert.match(ins, /paintQueue\(lst \? run : null, list, m, today, text\)/);
  assert.match(ins, /if \(cur\) a\.setAttribute\("aria-current", "true"\);\s*else \{ openAs\(a, p\); a\.setAttribute\("data-hit", ""\); a\.setAttribute\("data-game", p\.id\); \}/, "the game on screen is no link; the others play and count");
  assert.match(ins, /readyT = window\.setTimeout\(function pulse\(\) \{[\s\S]*?60000\);\s*\}, 60000\);/, "after a minute, then each minute");
  assert.ok(!/innerHTML|insertAdjacentHTML|\.style\./.test(ins), "no HTML strings, no inline style");
  /* the look */
  assert.match(css, /@media \(max-width: 1099px\) \{ \.in\.has-q \.in-bar \.in-run, \.in\.has-strip \.in-bar \.in-run \{ display: none; \} \}/, "a phone: Next game at the line's end, not twice (the line of more games too: chat Stay)");
  assert.match(css, /\.in\.has-q \.in-more \{ display: none; \}/, "a computer: the playlist in More's place");
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{ \.run\.is-ready, \.btn-play\.is-ready \{ animation: none;/, "motion off: a still ring");
  assert.ok(!/\b(left|right|margin-left|margin-right|padding-left|padding-right)\s*:/.test(css.slice(css.indexOf("/* the playlist (chat Playlist"), css.indexOf("@keyframes pl-ready"))), "logical properties only");
});

test("6. only a game that plays inside Play goes into a list; the names list, tiles and a game's page say which; add to a list while playing", async () => {
  const { e, en, es } = await fresh();
  await off(e, [en[5]]);                                   // a site that does not let Play show it
  const lg = "lg-club-en";
  const post = (p, b) => call(e, "POST", "/api/sp/" + p, b);
  const err = (r) => [r.json.e, r.json.field, r.json.game];
  /* make, add, edit */
  assert.deepEqual(err(await post("make", { key: secret(), lang: "en", name: "No", games: [en[0], en[5]] })), ["nogame", "games", en[5]], "make: not one Play may not show");
  assert.deepEqual(err(await post("make", { key: secret(), lang: "en", name: "No", games: [lg, en[0]] })), ["nogame", "games", lg], "make: not Logicers' own (it never plays inside Play)");
  const { code, key } = await make(e, [en[0], en[1]]);
  assert.deepEqual(err(await post("add", { code, key, game: en[5] })), ["nogame", "games", en[5]], "add: not one Play may not show");
  assert.deepEqual(err(await post("add", { code, key, game: lg })), ["nogame", "games", lg], "add: not Logicers' own");
  assert.equal((await post("add", { code, key, game: es[0] })).json.n, 3, "add: one that plays inside, in any language");
  await off(e, [en[1]]);                                   // a game already in the list whose site stopped letting Play show it
  assert.ok((await post("edit", { code, key, name: "Renamed", games: [en[0], en[1], es[0]] })).json.ok, "edit: a game already in the list stays");
  assert.deepEqual(err(await post("edit", { code, key, games: [en[0], en[1], es[0], en[5]] })), ["nogame", "games", en[5]], "edit: no new one Play may not show");
  assert.deepEqual((await get(e, "/api/sp/" + code)).json.space.games.map((g) => g.id), [en[0], en[1], es[0]]);
  /* the names list: a seventh place, 1, for a game that plays inside; Logicers' own and the others have six */
  const names = (await get(e, "/api/en/names")).json.games, byId = new Map(names.map((x) => [x[0], x]));
  assert.deepEqual(byId.get(en[0]).slice(6), [1]);
  assert.equal(byId.get(en[5]).length, 6);
  assert.equal(byId.get(lg).length, 6);
  /* tiles: the inside page on a tile of a game that plays inside (portal.js offers add to a list there only) */
  const page = (await get(e, "/en/")).text;
  const slug0 = (await one(e, "SELECT slug FROM games WHERE id = ?", en[0])).slug;
  assert.ok(page.includes(`data-game="${en[0]}" data-kind="words" data-inside="/en/g/${slug0}/play/">`), "a tile that plays inside says so");
  assert.match(page, new RegExp(`data-game="${en[5]}" data-kind="words"><a`), "one that does not: no mark");
  assert.match(page, new RegExp(`data-game="${lg}" data-kind="[a-z]+" data-inside="/en/g/lg-[a-z0-9]+/play/" data-url="https://logicers\\.com/[^"]*"><a`), "Logicers' own: they play inside Play now (chat Stay), and still go into no list");
  /* a game's page: add to a list beside Save only where the game plays inside */
  const slug5 = (await one(e, "SELECT slug FROM games WHERE id = ?", en[5])).slug;
  assert.ok((await get(e, `/en/g/${slug0}/`)).text.includes(`data-sp-add="${en[0]}"`));
  assert.ok(!(await get(e, `/en/g/${slug5}/`)).text.includes("data-sp-add"), "not on a game that does not play inside");
  /* the inside page: add to a list in the bar, before the arrow, for everyone (not drawn hidden); space.js can be loaded there */
  const t = (await get(e, `/en/g/${slug0}/play/`)).text, bar = t.split('<header class="in-bar">')[1].split("</header>")[0];
  assert.match(bar, new RegExp(`<button class="in-sp" type="button" data-sp-add="${en[0]}" data-kind="words" aria-label="${word("en", "sp.lists")}" title="${word("en", "sp.lists")}" hidden><svg[^>]*><use href="[^"]+#i-list"></use></svg></button>\\n<button class="in-sp in-flag" type="button" data-broken="${en[0]}"[^>]*>[\\s\\S]*?</button>\\n<a class="in-open"`));   // chat Polish (P2): the flag, then the arrow   // for a device that holds a list's key (chat Stay: Save is the bar's +)
  const d = dataOf(t);
  assert.ok(d.sp && /^\/a\/space\.js\?v=[0-9a-f]{10}$/.test(d.sp.js) && /^\/a\/space\.css\?v=[0-9a-f]{10}$/.test(d.sp.css), "the sheet's own files, named for portal.js to load");
  /* the device: only such games in the sheets and on the tiles */
  const js = read("portal.js"), sj = read("space.js");
  assert.match(js, /if \(\$\("\.tile-sp", li\) \|\| !INSIDE\.test\(li\.getAttribute\("data-inside"\) \|\| ""\)\) return;/, "a tile's add to a list: only where it plays inside");
  assert.match(js, /ins = !li && !art && PAGE === "inside"/, "the inside page's game, for the sheet");
  assert.match(sj, /if \(!x\.g\.inside\) return; var r = P\.rankOf/, "the sheet's search finds only those");
  assert.match(sj, /if \(g\.inside\) add\(g\);/, "all of Yours: only those");
  assert.match(sj, /inside: x\[6\] === 1/);
});
