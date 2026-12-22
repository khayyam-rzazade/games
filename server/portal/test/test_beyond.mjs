/* Chat Beyond, 3 Dec 2026 (claude/play-big-29nov.md, phase 2: "daily and beyond"). Play lists daily games first and, with them, free
   games of the same pattern to play any time. Each test failed on the code before it.
     1. The mark: games.daily (1, 0, or NULL for an older row, taken as daily), made on the first request in a database that lacks it.
     2. The order: from place 3 of a row the daily games come first, then players, then the listing date; places 1 and 2 stay the
        newest, daily or not; the kind page, the API's More, a game page's same-kind tiles and the inside page's rail likewise.
     3. The dice takes daily games only; the games API marks each game, so My run (portal.js) leaves a game to play any time out.
     4. The add sheet's switch "New puzzle every day" (on by default) goes into the queue: daily 1, 0, or not said.
     5. The queue: each card shows the mark and both keys flip it; a "Not daily" report is a mark change (done with daily 0), never a
        removal; Reject no longer offers "Not daily"; the import carries a seed's mark and keeps a card's flip.
     6. Search engines: seo.desc and the line under the name get seo.more only where the page has a game that is not daily, and only
        where both are in one language; the titles keep "Daily games"; a game's JSON-LD is the same, daily or not.
     7. A game page that is not daily says "Play any time" under its line; the coin carries no mark.
     8. Old rows are daily; the nightly look never changes the mark.
     9. The words: f.daily, anytime and seo.more in every file (English until the words chats Wa and Wb), in the page set; the rule
        in About and on the queue page.
   The look in a browser: portal/tests/check.py section 24 (--only-beyond). */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { env, get, call, importGames, seedGames, admin, A, R, one, rows, WEB, page, device, resetBrakes, _test } from "./lib.mjs";
import { rowOrder, isDaily, dailyOf } from "../src/db.js";
import { WORDS, PAGE_SET, word, isEnglish } from "../src/words.js";
import { RULE, withMore } from "../src/pages.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const D = 864e5;
const id = async (e, name) => (await one(e, "SELECT id FROM games WHERE name = ?", name)).id;
const metaDesc = (t) => (/<meta name="description" content="([^"]*)">/.exec(t) || [])[1];
const lede = (t) => (/<p class="lede(?: lede-foot)?">([^<]*)<\/p>/.exec(t) || [])[1];   // chat Look: the line moved to the foot
const ledeKind = (t) => (/<p class="lede lede-foot lede-kind">([^<]*)<\/p>/.exec(t) || [])[1];   // chat Look: at the foot
const unesc = (s) => String(s).replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const ld = (t) => JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(t)[1]);
/* a row's games on a page, in order: the slugs of a kind row's tiles */
const rowSlugs = (t, kind) => {
  const sec = new RegExp(`<section class="row row-kind" id="k-${kind}"[\\s\\S]*?</section>`).exec(t) || /<section class="row row-all"[\s\S]*?<\/section>/.exec(t);   // fewer than 6 games: one list (chat Look)
  return sec ? [...sec[0].matchAll(/<a class="tile-name" href="\/[a-z-]+\/g\/([^/]+)\/"/g)].map((m) => m[1]) : [];
};

test("1. the mark: daily 1, 0 or NULL (taken as daily), and an older database gets the column on the first request", async () => {
  assert.equal(isDaily({ daily: 1 }), true);
  assert.equal(isDaily({ daily: 0 }), false);
  assert.equal(isDaily({ daily: null }), true, "an older row: daily");
  assert.equal(isDaily({}), true);
  assert.deepEqual([1, true, "1", 0, false, "0", undefined, null, ""].map(dailyOf), [1, 1, 1, 0, 0, 0, null, null, null]);
  assert.equal(dailyOf("yes"), undefined, "anything else is refused");
  /* a database made before the column (the games table as it was on 2 Dec 2026) */
  const e = env();
  e.DB.db.exec(`CREATE TABLE games (id TEXT PRIMARY KEY, slug TEXT, lang TEXT NOT NULL, family TEXT, name TEXT NOT NULL DEFAULT '', url TEXT NOT NULL,
    norm TEXT NOT NULL, host TEXT NOT NULL, kind TEXT, line TEXT NOT NULL DEFAULT '', maker TEXT NOT NULL DEFAULT '', status TEXT NOT NULL, source TEXT NOT NULL,
    made INTEGER NOT NULL, listed_at INTEGER, new_until INTEGER, slot INTEGER, last_check INTEGER, check_state TEXT, fails INTEGER NOT NULL DEFAULT 0,
    claim_hash TEXT, notes TEXT NOT NULL DEFAULT '', hits INTEGER NOT NULL DEFAULT 0)`);
  e.DB.db.exec(`INSERT INTO games (id, slug, lang, name, url, norm, host, kind, line, status, source, made, listed_at)
    VALUES ('old1', 'old-game', 'es', 'Old game', 'https://old.example.com/', 'old.example.com', 'old.example.com', 'words', 'Una línea', 'listed', 'seed', 1, 1)`);
  assert.equal((await get(e, "/health")).json.db, true);
  const cols = (await rows(e, "SELECT name FROM pragma_table_info('games')")).map((r) => r.name);
  assert.ok(cols.includes("daily"), "games.daily made on the first request");
  assert.equal((await one(e, "SELECT daily FROM games WHERE id = 'old1'")).daily, null, "an older row keeps NULL");
  const g = (await get(e, "/api/es/games")).json.games.find((x) => x.id === "old1");
  assert.equal(g.daily, 1, "and is daily");
  assert.match(fs.readFileSync(path.join(ROOT, "schema.sql"), "utf8"), /frame_at TEXT,\s*daily INTEGER[,)]/, "schema.sql says so");   // chat Look added the icon's columns after it
});

test("2. the order: from place 3 the daily games first, then players, then the date; places 1 and 2 the newest, daily or not", async () => {
  const g = (id, at, daily) => ({ id, name: id, listed_at: at * D, daily });
  const games = [g("d1", 1, 1), g("a1", 2, 0), g("d2", 3, null), g("a2", 4, 0), g("d3", 5, 1), g("aNew2", 9, 0), g("aNew1", 10, 0)];
  const week = { a1: 500, a2: 400, d1: 5, d2: 50, d3: 0 };
  const o = rowOrder(games, week).map((x) => x.id);
  assert.deepEqual(o, ["aNew1", "aNew2", "d2", "d1", "d3", "a1", "a2"], "1-2 the newest (any time); then the daily by players (NULL is daily), then the rest");
  /* on the page, the kind page, the API and a game page's same-kind tiles */
  const e = env();
  await importGames(e, [
    { name: "Old daily", url: "https://od.example.com/", lang: "en", kind: "words", line: "x", checked: "2026-11-01", daily: 1 },
    { name: "Busy anytime", url: "https://ba.example.com/", lang: "en", kind: "words", line: "x", checked: "2026-11-02", daily: 0 },
    { name: "Quiet daily", url: "https://qd.example.com/", lang: "en", kind: "words", line: "x", checked: "2026-11-03" },
    { name: "Newer daily", url: "https://nd.example.com/", lang: "en", kind: "words", line: "x", checked: "2026-11-10", daily: 1 },
    { name: "Newest anytime", url: "https://na.example.com/", lang: "en", kind: "words", line: "x", checked: "2026-11-12", daily: 0 },
  ]);
  for (let i = 0; i < 4; i++) await call(e, "POST", "/api/hit", { game: await id(e, "Busy anytime"), id: device() });
  await call(e, "POST", "/api/hit", { game: await id(e, "Old daily"), id: device() });
  const want = ["newest-anytime", "newer-daily", "old-daily", "quiet-daily", "busy-anytime"];
  assert.deepEqual((await get(e, "/api/en/games?kind=words")).json.games.map((x) => x.slug), want, "the API (More, a kind page's next tiles)");
  assert.deepEqual(rowSlugs((await get(e, "/en/")).text, "words"), want, "the language page's row");
  const kind = (await get(e, "/en/words/")).text;
  const tiles = [...kind.split('<ul class="tiles tiles-all"')[1].split("</ul>")[0].matchAll(/<a class="tile-name" href="\/en\/g\/([^/]+)\/"/g)].map((m) => m[1]);
  assert.deepEqual(tiles, want, "the kind page");
  const same = (await get(e, "/en/g/newest-anytime/")).text.split('<section class="row row-same"')[1];
  assert.deepEqual([...same.matchAll(/<a class="tile-name" href="\/en\/g\/([^/]+)\/"/g)].map((m) => m[1]), ["newer-daily", "old-daily", "quiet-daily", "busy-anytime"], "a game page's same kind");
  /* the inside page's rail: the same kind first, then the daily ones */
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE lang = 'en' AND source = 'seed'").run();
  await importGames(e, [{ name: "Map daily", url: "https://md.example.com/", lang: "en", kind: "maps", line: "x", checked: "2026-11-05" }]);
  const rail = (await get(e, "/en/g/old-daily/play/")).text.split('<aside class="in-more"')[1];
  assert.deepEqual([...rail.matchAll(/data-game="([a-z0-9]+)"/g)].map((m) => m[1]).slice(0, 5),
    [await id(e, "Newer daily"), await id(e, "Quiet daily"), await id(e, "Busy anytime"), await id(e, "Newest anytime"), await id(e, "Map daily")],
    "the same kind's daily games (by players, then the newest), then its others (Busy anytime has players), then another kind");
});

test("3. the dice takes daily games only; the games API marks each game for My run", async () => {
  const e = env();
  await importGames(e, [
    { name: "Daily one", url: "https://d1.example.com/", lang: "es", kind: "words", line: "x", daily: 1 },
    { name: "Any one", url: "https://a1.example.com/", lang: "es", kind: "words", line: "x", daily: 0 },
    { name: "Old one", url: "https://o1.example.com/", lang: "es", kind: "maps", line: "x" },
  ]);
  await e.DB.prepare("UPDATE games SET daily = NULL WHERE name = 'Old one'").run();
  const dice = (await get(e, "/api/es/dice")).json.games.map((p) => p[0]);
  assert.ok(dice.includes(await id(e, "Daily one")) && dice.includes(await id(e, "Old one")), "daily and older rows");
  assert.ok(!dice.includes(await id(e, "Any one")), "never a game to play any time");
  const api = (await get(e, "/api/es/games?ids=" + [await id(e, "Daily one"), await id(e, "Any one"), await id(e, "Old one")].join(","))).json.games;
  assert.deepEqual(api.map((g) => [g.name, g.daily]), [["Daily one", 1], ["Any one", 0], ["Old one", 1]]);
  /* search finds all: the names list keeps every game */
  const names = (await get(e, "/api/es/names")).json.games.map((x) => x[0]);
  assert.ok(names.includes(await id(e, "Any one")));
  /* portal.js: a Yours tile of a game to play any time carries data-any, and the run leaves it out */
  const js = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.js"), "utf8");
  assert.match(js, /if \(g\.daily === 0\) li\.setAttribute\("data-any", ""\);/);
  assert.match(js, /\|\| li\.hasAttribute\("data-any"\)\) return;/);
  /* runList as it stands, on a tiny stand-in of the page: Logicers' first coin, then Yours; the game to play any time is skipped */
  const body = js.slice(js.indexOf("  function runList() {"), js.indexOf("  function paintRun(m) {"));
  const tile = (gid, any) => ({ getAttribute: (k) => ({ "data-game": gid, "data-url": "https://" + gid + ".example.com/", "data-inside": "" })[k] ?? null,
    hasAttribute: (k) => k === "data-any" && any });
  const lg = tile("lg1", false), yours = [tile("y1", false), tile("y2", true), tile("y3", false)];
  const box = { SAFE: /^https:\/\//i, INSIDE: /^\/x\/$/, $: (s) => (s.startsWith(".row-lg") ? lg : null), $$: () => yours };
  vm.createContext(box);
  vm.runInContext(body + "\n;this.runList = runList;", box);
  assert.deepEqual(Array.from(box.runList(), (p) => p.id), ["lg1", "y1", "y3"]);
});

test("4. the add sheet's switch: on by default; daily 1, 0 or not said goes into the queue", async () => {
  const e = env();
  await importGames(e, seedGames("es", 1));
  const sheet = (await get(e, "/es/")).text.split('<dialog class="sheet sheet-add"')[1].split("</dialog>")[0];
  const en = isEnglish("es", "f.daily");                   // English (and marked so) until the words chats write it
  assert.ok(sheet.includes(`<label class="fld-daily"><input type="checkbox" name="daily" value="1" role="switch" checked><span class="sw" aria-hidden="true"></span><span class="fld-l"${en ? ' lang="en"' : ""}>${word("es", "f.daily")}</span></label>`),
    "a switch, on, after the kinds");
  assert.ok(sheet.indexOf('name="daily"') > sheet.indexOf('name="kind"') && sheet.indexOf('name="daily"') < sheet.indexOf('name="name"'));
  assert.match((await get(e, "/")).text, /<span class="fld-l">New puzzle every day<\/span>/, "the wall's sheet is English: no lang mark");
  const send = (url, daily) => call(e, "POST", "/api/add", Object.assign({ url, lang: "es", kind: "words" }, daily === undefined ? {} : { daily }));
  assert.equal((await send("https://every.example.com/", 1)).json.ok, true);
  assert.equal((await send("https://anytime.example.com/", 0)).json.ok, true);
  assert.equal((await send("https://older.example.com/")).json.ok, true);
  assert.equal((await send("https://odd.example.com/", "maybe")).json.e, "bad");
  const of = async (host) => (await one(e, "SELECT daily FROM games WHERE host = ?", host)).daily;
  assert.deepEqual([await of("every.example.com"), await of("anytime.example.com"), await of("older.example.com")], [1, 0, null]);
  const q = await one(e, "SELECT text FROM queue WHERE kind = 'add' AND game = (SELECT id FROM games WHERE host = 'anytime.example.com')");
  assert.match(q.text, /not daily/, "the card's row says so");
  const cards = (await admin(e, "queue", { key: R, filter: "todo" })).json.cards;
  const card = (h) => cards.find((c) => c.host === h);
  assert.deepEqual([card("every.example.com").daily, card("anytime.example.com").daily, card("older.example.com").daily], [1, 0, 1]);
  assert.deepEqual([card("every.example.com").daily_known, card("older.example.com").daily_known], [true, false]);
  /* listing it keeps the sender's mark; the reviewer may turn it on with the list */
  const g = card("anytime.example.com");
  const listed = await admin(e, "act", { key: R, game: g.id, action: "list", fields: { name: "Any", line: "Juega cuando quieras." } });
  assert.equal(listed.json.ok, true);
  assert.equal(listed.json.card.daily, 0);
  assert.equal(await of("anytime.example.com"), 0);
});

test("5. the queue: both keys flip the mark; a Not daily report is a mark change; Reject no longer offers Not daily; the import", async () => {
  const e = env();
  await importGames(e, seedGames("es", 3));
  const [a, b] = (await rows(e, "SELECT id FROM games WHERE lang = 'es' AND source = 'seed' ORDER BY name")).map((r) => r.id);
  const flip = await admin(e, "act", { key: R, game: a, action: "edit", fields: { daily: 0 } });
  assert.equal(flip.json.ok, true, "the review key may");
  assert.equal(flip.json.card.daily, 0);
  assert.equal((await admin(e, "act", { key: A, game: a, action: "edit", fields: { daily: 1 } })).json.card.daily, 1, "and back");
  assert.equal((await admin(e, "act", { key: R, game: a, action: "edit", fields: { daily: "x" } })).json.field, "daily");
  /* a "Not daily" report: the card, then done with the mark off; the game stays listed */
  resetBrakes();
  for (let i = 0; i < 3; i++) assert.equal((await call(e, "POST", "/api/report", { game: b, reason: "notdaily", browser: device() })).json.ok, true);
  const rep = (await admin(e, "queue", { key: R, filter: "reports" })).json.cards.find((c) => c.id === b);
  assert.equal(rep.reports.reasons.notdaily, 3);
  assert.equal(rep.daily, 1);
  const done = await admin(e, "act", { key: R, game: b, action: "done", fields: { daily: 0 } });
  assert.equal(done.json.ok, true);
  const after = await one(e, "SELECT status, daily FROM games WHERE id = ?", b);
  assert.deepEqual([after.status, after.daily], ["listed", 0], "still listed, now to play any time");
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM reports WHERE game = ? AND done = 0", b)).n, 0, "the report is closed");
  assert.equal((await admin(e, "queue", { key: R, filter: "reports" })).json.cards.length, 0);
  /* the queue page: Reject's reasons without "Not daily"; admin.js offers "Mark not daily" for such a report */
  const q = (await get(e, "/admin/")).text;
  const data = JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec(q)[1]);
  assert.deepEqual(data.reasons, ["notgame", "broken", "unsafe", "copy", "other"]);
  const adm = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "admin.js"), "utf8");
  assert.match(adm, /btn\("Mark not daily", "btn-send", function \(\) \{ act\(a, c, "done", \{ daily: 0 \}\); \}\)/);
  assert.match(adm, /"New puzzle every day"/);
  /* the import: a seed's mark goes in; a seed again without a mark keeps a card's flip; with one, sets it */
  const seed = { name: "Seeded", url: "https://seeded.example.com/", lang: "es", kind: "words", line: "x", daily: 0 };
  assert.equal((await importGames(e, [seed])).added, 1);
  const s = await id(e, "Seeded");
  assert.equal((await one(e, "SELECT daily FROM games WHERE id = ?", s)).daily, 0);
  await admin(e, "act", { key: A, game: s, action: "edit", fields: { daily: 1 } });
  await importGames(e, [Object.assign({}, seed, { daily: undefined, line: "y" })]);
  assert.equal((await one(e, "SELECT daily, line FROM games WHERE id = ?", s)).daily, 1, "the card's flip stays");
  await importGames(e, [seed]);
  assert.equal((await one(e, "SELECT daily FROM games WHERE id = ?", s)).daily, 0, "a seed that says it sets it");
  assert.equal((await importGames(e, [{ name: "Odd", url: "https://odd.example.com/", lang: "es", kind: "words", line: "x", daily: "x" }])).skipped[0].e, "daily");
  assert.equal((await importGames(e, [{ name: "Plain", url: "https://plain.example.com/", lang: "es", kind: "words", line: "x" }])).added, 1);
  assert.equal((await one(e, "SELECT daily FROM games WHERE name = 'Plain'")).daily, 1, "a seed with no mark is daily");
});

test("6. search engines: \"and more\" only where the page has a game that is not daily, and only in one language; titles keep Daily games", async () => {
  const e = env();
  await importGames(e, [
    { name: "Word daily", url: "https://wd.example.com/", lang: "en", kind: "words", line: "x" },
    { name: "Map daily", url: "https://md.example.com/", lang: "en", kind: "maps", line: "x" },
    { name: "Palabra", url: "https://pa.example.com/", lang: "es", kind: "words", line: "x" },
    { name: "Inye", url: "https://inye.example.com/", lang: "xh", kind: "words", line: "x" },
  ]);
  const en = word("en", "seo.desc").replace("{lang}", "English"), more = word("en", "seo.more");
  let p = (await get(e, "/en/")).text;
  assert.equal(unesc(metaDesc(p)), en, "no game to play any time: as before");
  assert.equal(unesc(lede(p)), word("en", "seo.lede"));
  assert.equal(unesc(ledeKind((await get(e, "/en/words/")).text)), word("en", "seo.kind.words"));
  await importGames(e, [{ name: "Word any", url: "https://wa.example.com/", lang: "en", kind: "words", line: "x", daily: 0 }]);
  p = (await get(e, "/en/")).text;
  assert.equal(unesc(metaDesc(p)), en + " " + more, "one game to play any time: the description gets its second half");
  assert.equal(unesc(lede(p)), word("en", "seo.lede") + " " + more, "and the line under the name");
  assert.match(p, /<title>Daily games · [^<]*<\/title>/, "the title keeps Daily games, now first (chat Trail, 6 Dec 2026)");
  const words = (await get(e, "/en/words/")).text;
  assert.equal(unesc(ledeKind(words)), word("en", "seo.kind.words") + " " + more, "the kind that holds it");
  assert.equal(unesc(metaDesc(words)), word("en", "seo.words_d") + " " + more);
  const maps = (await get(e, "/en/maps/")).text;
  assert.equal(unesc(ledeKind(maps)), word("en", "seo.kind.maps"), "a kind without one: as before");
  assert.equal(unesc(metaDesc(maps)), word("en", "seo.kind.maps"));
  /* Spanish has its own seo.more since chat Wa (4 Dec 2026): it follows its own line and description */
  await importGames(e, [{ name: "Cuando quieras", url: "https://cq.example.com/", lang: "es", kind: "words", line: "x", daily: 0 }]);
  const es = (await get(e, "/es/")).text, esMore = word("es", "seo.more");
  assert.notEqual(esMore, more, "Spanish's seo.more is its own");
  assert.equal(unesc(lede(es)), word("es", "seo.lede") + " " + esMore);
  assert.equal(unesc(metaDesc(es)), word("es", "seo.desc").replace("{lang}", "Español") + " " + esMore, "and its description");
  /* Icelandic: its line is its own (W4a) and seo.more still English: the line stays alone, no English tacked on (Q5 moved this
     case here from Spanish) */
  assert.equal(word("is", "seo.more"), more, "Icelandic's seo.more is still the English copy");
  assert.notEqual(word("is", "seo.lede"), word("en", "seo.lede"), "and its line is its own");
  await importGames(e, [{ name: "Hvenær sem er", url: "https://hse.example.com/", lang: "is", kind: "words", line: "x", daily: 0 }]);
  const is = (await get(e, "/is/")).text;
  assert.equal(unesc(lede(is)), word("is", "seo.lede"));
  assert.equal(unesc(metaDesc(is)), word("is", "seo.desc").replace("{lang}", "Íslenska"), "nor in its description");
  /* once a language has its own seo.more (the words chats), it follows its own line (Portuguese: no page of it was drawn before here,
     so words.js has not kept its words yet) */
  const was = WORDS.pt["seo.more"];
  WORDS.pt["seo.more"] = "E jogos para jogar quando quiser.";
  try {
    assert.equal(withMore("pt", "seo.lede", "L", true), "L E jogos para jogar quando quiser.");
    assert.equal(withMore("pt", "seo.lede", "L", false), "L");
  } finally { WORDS.pt["seo.more"] = was; }
  /* a wave-4 language whose line is still the English copy: English after English */
  await importGames(e, [{ name: "Any xh", url: "https://anyxh.example.com/", lang: "xh", kind: "maps", line: "x", daily: 0 }]);
  assert.equal(unesc(lede((await get(e, "/xh/")).text)), word("xh", "seo.lede") + " " + more);
  /* a game's JSON-LD is the same, daily or not */
  const a = ld((await get(e, "/en/g/word-any/")).text)["@graph"][0], d = ld((await get(e, "/en/g/word-daily/")).text)["@graph"][0];   // the VideoGame is first in the @graph (chat Trail)
  assert.deepEqual(Object.keys(a).sort(), Object.keys(d).sort());
  assert.equal(a["@type"], "VideoGame");
});

test("7. a game page that is not daily says Play any time, first under its stage; its coin carries no mark", async () => {
  const e = env();
  await importGames(e, [
    { name: "Loose", url: "https://at.example.com/", lang: "en", kind: "words", line: "Find the word.", daily: 0 },
    { name: "Daily", url: "https://dl.example.com/", lang: "en", kind: "words", line: "Find the word." },
    { name: "Juego", url: "https://jg.example.com/", lang: "es", kind: "words", line: "Encuentra la palabra.", daily: 0 },
  ]);
  const a = (await get(e, "/en/g/loose/")).text;
  assert.match(a, /<div class="game-more t\d+" data-game="[^"]+" data-kind="words">\n<p class="game-any">Play any time<\/p>\n<p class="game-nums"/);
  assert.doesNotMatch((await get(e, "/en/g/daily/")).text, /game-any/);
  assert.ok((await get(e, "/es/g/juego/")).text.includes(`<p class="game-any"${isEnglish("es", "anytime") ? ' lang="en"' : ""}>${word("es", "anytime")}</p>`), "English until the words chats: marked so");
  /* the coin: the same parts as a daily game's coin (its id, ring, place and name aside), and nothing that says "any time" */
  const row = (await get(e, "/en/")).text;
  const coin = (n) => new RegExp(`<li class="tile [^"]*\\bgc" data-game="${n}"[\\s\\S]*?</li>`).exec(row)[0];   // its card: today's five are boxes (chat Wall)
  const parts = (h) => [...h.matchAll(/<([a-z]+)[^>]*?(?: class="([^"]*)")?[^>]*>/g)].map((m) => m[1] + "." + String(m[2] || "").split(" ").filter((c) => !/^(t\d+|tile-one|tile-new)$/.test(c)).sort().join("."));
  const any = coin(await id(e, "Loose"));
  assert.deepEqual(parts(any), parts(coin(await id(e, "Daily"))));
  assert.doesNotMatch(any, /any time|anytime|game-any|daily/i);   // data-any is no mark: it keeps the game out of today's run (chat Look)
});

test("8. old rows are daily, and the nightly look never changes the mark", async () => {
  const e = env();
  await importGames(e, [{ name: "Night", url: "https://night.example.com/", lang: "es", kind: "words", line: "x", daily: 0 }]);
  WEB.set("https://night.example.com/", { body: page("Night", "es") });
  await _test.nightly(e);
  const g = await one(e, "SELECT daily, last_check, check_state FROM games WHERE name = 'Night'");
  assert.ok(g.last_check, "the look ran");
  assert.equal(g.daily, 0, "and left the mark alone");
  const src = fs.readFileSync(path.join(ROOT, "src", "cron.js"), "utf8");
  assert.doesNotMatch(src, /\bdaily\b/, "cron.js never names it");
  await e.DB.prepare("UPDATE games SET daily = NULL").run();
  assert.doesNotMatch((await get(e, "/es/g/night/")).text, /game-any/, "NULL: daily");
});

test("9. the words: f.daily, anytime and seo.more in every file (English until the words chats) and in the page set; the rule in About and on the queue", async () => {
  const NEW = { "f.daily": "New puzzle every day", anytime: "Play any time", "seo.more": "Plus games to play any time." };
  const MAX = { "f.daily": 30, anytime: 24, "seo.more": 60 };
  for (const [k, v] of Object.entries(NEW)) assert.equal(WORDS.en[k], v);
  for (const k of Object.keys(NEW)) assert.ok(PAGE_SET.includes(k), k + " in the page set");
  assert.equal(PAGE_SET[PAGE_SET.indexOf("f.kind") + 1], "f.daily");
  assert.equal(PAGE_SET[PAGE_SET.indexOf("open_site") + 1], "anytime");
  assert.equal(PAGE_SET[PAGE_SET.indexOf("seo.desc") + 1], "seo.more");
  const dir = path.join(ROOT, "words");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  assert.ok(files.length >= 206);
  for (const f of files) {
    const w = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")), keys = Object.keys(w);
    for (const k of Object.keys(NEW)) {
      assert.ok(typeof w[k] === "string" && w[k].trim(), f + " " + k);
      assert.ok([...w[k]].length <= MAX[k], f + " " + k + " at most " + MAX[k]);
      assert.doesNotMatch(w[k], /\{|Wordle/, f + " " + k + ": no mark, no Wordle");
    }
    assert.equal(keys[keys.indexOf("f.kind") + 1], "f.daily", f);
    assert.equal(keys[keys.indexOf("seo.desc") + 1], "seo.more", f);
  }
  const notes = fs.readFileSync(path.join(ROOT, "notes", "words-beyond.md"), "utf8");
  for (const k of Object.keys(NEW)) assert.match(notes, new RegExp("\\| " + k.replace(".", "\\.") + " \\|"), "words-beyond.md tells " + k);
  const e = env();
  const about = (await get(e, "/about/")).text, q = (await get(e, "/admin/")).text;
  const esc = (s) => s.replace(/'/g, "&#39;");
  const says = (t) => t.includes(RULE) || t.includes(esc(RULE));
  assert.ok(says(about), "About says the rule");
  assert.ok(says(q), "the queue page too");
  assert.match(RULE, /free/); assert.match(RULE, /browser/); assert.match(RULE, /one short round/); assert.match(RULE, /no sign-up/);
  assert.match(RULE, /adult, gambling, hateful or scammy/); assert.match(RULE, /daily games come first/);
  assert.doesNotMatch(about, /A game must be new every day/, "the old daily-only rule is gone");
});
