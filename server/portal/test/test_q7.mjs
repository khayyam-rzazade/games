/* chat Q7, 13 Dec 2026 (claude/play-shape-11dec.md, the check): four small faults of the pages after chats Look and Hooks, found in the
   browser; each fails on the code before.
     1. The wall's Search field (chat Look, L5) was drawn with the browser's own border: its input is .wall-q, and portal.css dressed
        .lang-find .lang-q and .wall-find .lang-q only. The rules name .wall-find .wall-q too now (the input keeps wall-q alone:
        portal.js takes a .lang-q input for the language sheet's).
     2. A card's column on a phone was 306 px whatever the screen: at 320 the round button of every first column was cut by 6 px.
        The column is min(306px, 100%) of its row now; 390 keeps 306 px and the peek of the next column.
     3. Most played today's slim rows were two columns at every width: at 320 "Deutsch", "Nederlands", "Français" and "Русский" were
        cut with …, at 360 "Nederlands". One column under 400 px, two from there.
     4. The language sheet lost its focus on its first open: the page's own language was focused, then langsOrder moved it to the top
        of the list (a moved element loses the focus), so Tab started from the page. The list is ordered first now, then focused.
   The look in a browser: portal/tests/check.py section 26 (--only-shape) measures 1 to 3, section 11 (--only-k) the focus.
     6. (Khayyam, 13 Dec 2026, after the check.) One address could make a game's average with 50 fresh device ids a day. A game now takes
        at most RATE.perNet (3) new ratings a UTC week from one address: each rating keeps the keyed hash of (week, address) it came from
        (stars.net); past the cap the answer is ok with counted: false and nothing is written; a changed rating spends nothing; the next
        week the address may again. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, importGames, seedGames } from "./lib.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const A = path.join(ROOT, "..", "..", "portal", "a");
const CSS = fs.readFileSync(path.join(A, "portal.css"), "utf8"), JS = fs.readFileSync(path.join(A, "portal.js"), "utf8");

test("Q7-1. the wall's Search field is dressed as the sheet's: portal.css names .wall-find .wall-q beside .lang-find .lang-q", async () => {
  const e = env();
  await importGames(e, seedGames("es", 3));
  const t = (await get(e, "/")).text;
  const m = /<label class="find-fld lang-find wall-find">[\s\S]*?<input class="([^"]*)"[^>]*>/.exec(t);
  assert.ok(m, "the wall's Search field");
  assert.equal(m[1], "wall-q", "the input keeps wall-q alone: a .lang-q input is the language sheet's to portal.js");
  assert.match(CSS, /\.lang-find \.lang-q, \.wall-find \.wall-q \{[^}]*border: 0;/, "the field's rule strips the browser's border from the wall's too");
  assert.match(CSS, /\.lang-find \.lang-q::placeholder, \.wall-find \.wall-q::placeholder \{/, "and its placeholder");
  assert.match(CSS, /\.wall-find \.wall-q \{[^}]*font-size: 15px;/, "the wall's own size");
  assert.doesNotMatch(CSS, /\.wall-find \.lang-q/, "no rule left on a class the wall's input never had");
  assert.match(JS, /\$\("\.lang-q, \.wall-q", dlg\)/, "portal.js reads the field by wall-q");
});

test("Q7-2. a card's column on a phone is at most its row's width: min(306px, 100%), so a first column's button is never cut at 320", () => {
  const rule = /:is\(\.row-kind, \.row-auto, \.row-lg, \.row-same\) \.tiles:has\(> \.gc\) \{[^}]*grid-auto-columns: ([^;]+);/.exec(CSS);
  assert.ok(rule, "the columns' rule");
  assert.equal(rule[1], "min(306px, 100%)");
});

test("Q7-3. Most played today's slim rows: one column under 400 px, two from 400, the wider grid from 700", () => {
  const base = /\.race-rows \{ display: grid; grid-template-columns: ([^;]+);/.exec(CSS);
  assert.ok(base, "the rows' rule"); assert.equal(base[1], "minmax(0, 1fr)");
  assert.match(CSS, /@media \(min-width: 400px\) \{ \.race-rows \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); \} \}/);
  assert.match(CSS, /@media \(min-width: 700px\) \{[^\n]*\.race-rows \{ grid-template-columns: repeat\(auto-fill, minmax\(260px, 1fr\)\);/);
});

test("Q7-4. the language sheet is ordered before its focus goes to the page's own language (a moved element loses the focus)", () => {
  const open = /function openSheet\(id, kind\) \{[\s\S]*?\n  \}\n/.exec(JS);
  assert.ok(open, "openSheet");
  const order = open[0].indexOf('if (id === "sheet-langs") { langsOrder(dlg);'), focus = open[0].indexOf("first.focus({ preventScroll: true })");
  assert.ok(order > 0 && focus > 0 && order < focus, "langsOrder before the focus: " + order + " < " + focus);
});

test("Q7-5. the maker's form with 100 games or more: the stars come 90 games a query (D1 binds at most 100 parameters)", async () => {
  const { call, setNow, NOW, resetBrakes } = await import("./lib.mjs");
  const { keyHash } = await import("../src/util.js");
  const e = env(); resetBrakes();
  await importGames(e, seedGames("en", 120));
  const key = "abcdefghijklmnopqrstuvwx";
  await e.DB.prepare("INSERT INTO makers (id, slug, name, key_hash, made) VALUES ('m7', 'big', 'Big', ?, ?)").bind(await keyHash(e, "maker", key), NOW).run();
  await e.DB.prepare("UPDATE games SET maker_id = 'm7', claimed_at = ? WHERE lang = 'en' AND source <> 'logicers'").bind(NOW).run();
  const r = await call(e, "POST", "/api/maker", { key });
  assert.equal(r.json && r.json.ok, true, r.text.slice(0, 200));
  assert.equal(r.json.games.length, 120);
  assert.ok(r.json.games.every((g) => g.stars && g.stars.n === 0 && g.stars.avg === null && Array.isArray(g.stars.comments)), "each game carries its stars");
});

test("Q7-6. a game takes at most RATE.perNet new ratings a week from one address; a changed one spends nothing; the next week counts again", async () => {
  const { call, setNow, NOW, resetBrakes, device, freshIp, one } = await import("./lib.mjs");
  const { RATE } = await import("../src/stars.js");
  const e = env(); resetBrakes(); setNow(NOW);
  await importGames(e, seedGames("es", 3));
  const g = (await one(e, "SELECT id FROM games WHERE name = 'Game es 1'")).id, ip = freshIp(), other = freshIp();
  const hit = (id, o) => call(e, "POST", "/api/hit", { game: g, id }, o), rate = (id, n, o) => call(e, "POST", "/api/rate", { game: g, id, n }, o);
  const devs = [];
  for (let i = 0; i < RATE.perNet + 2; i++) {
    const d = device(); devs.push(d); await hit(d, { ip });
    const r = (await rate(d, 5, { ip })).json;
    assert.equal(r.ok, true, "device " + i);
    assert.equal(r.counted, i < RATE.perNet ? undefined : false, "device " + i + ": the first " + RATE.perNet + " count, the rest answer ok and are not written");
  }
  const n = async () => (await one(e, "SELECT rate_n FROM games WHERE id = ?", g)).rate_n;
  assert.equal(await n(), RATE.perNet);
  assert.equal((await one(e, "SELECT COUNT(*) AS k FROM stars WHERE game = ? AND net IS NOT NULL", g)).k, RATE.perNet, "each row keeps its address's weekly hash");
  const again = (await rate(devs[0], 2, { ip })).json;
  assert.equal(again.ok, true); assert.equal(again.counted, undefined, "a changed rating is its own row: no cap spent");
  assert.equal(await n(), RATE.perNet); assert.equal((await one(e, "SELECT rate_sum FROM games WHERE id = ?", g)).rate_sum, 5 * (RATE.perNet - 1) + 2);
  const d2 = device(); await hit(d2, { ip: other }); assert.equal((await rate(d2, 4, { ip: other })).json.counted, undefined, "another address counts");
  assert.equal(await n(), RATE.perNet + 1);
  setNow(NOW + 8 * 864e5);                                 // next UTC week: the address may again (after a play that week)
  const d3 = device(); await hit(d3, { ip }); assert.equal((await rate(d3, 1, { ip })).json.counted, undefined, "the next week counts again");
  assert.equal(await n(), RATE.perNet + 2);
  setNow(NOW);
});
