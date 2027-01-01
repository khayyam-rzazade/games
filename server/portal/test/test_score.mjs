/* Chat Score, 16 Dec 2026 (claude/play-best-14dec.md): S1 the sheet on Next game, S2 the paste, S3 the server reads a result, S4 the place
   and the 7 bars, S5 the day as a picture, S6 the game of the day drawn once at midnight UTC and Tomorrow, S7 About. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { env, get, call, importGames, seedGames, one, rows, resetBrakes, setNow, device, freshIp, admin, worker, ctx, A, R, NOW, SITE, _test } from "./lib.mjs";
import { gotdOf, gotdDraw, gotdPool, nextOf, dayNumber, dayText, daysText, GOTD_POOL, RUN_N } from "../src/pages.js";
import { gotdNight, GOTD, MIDNIGHT } from "../src/gotd.js";
import { RES, parseResult, barsOf, betterThan, clockText, resultsNight } from "../src/results.js";
import { resultOf } from "../src/spaces.js";
import { RATE } from "../src/stars.js";
import { fold } from "../src/search.js";
import { WORDS } from "../src/words.js";
import { PAGE_SET } from "../src/pageset.js";
import { keyHash } from "../src/util.js";

const ROOT = fileURLToPath(new URL("../", import.meta.url)), REPO = path.join(ROOT, "../..");
const read = (p) => fs.readFileSync(path.join(REPO, p), "utf8");
const JS = read("portal/a/portal.js"), CSS = read("portal/a/portal.css"), RESULTS = read("server/portal/src/results.js");
const DAY = 864e5, T0 = Date.UTC(2026, 11, 16, 9), PIC = "0123456789abcdef.png";
const dayOf = (t) => new Date(t).toISOString().slice(0, 10), TODAY = dayOf(T0), TOMORROW = dayOf(T0 + DAY);
const KINDS = ["words", "numbers", "maps", "knowledge", "music", "screen", "sport", "other"];
const between = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return s.slice(i, j); };
async function setup(n, lang, more) {
  setNow(T0); resetBrakes();
  const e = env(more);
  if (n) { await importGames(e, seedGames(lang || "es", n)); await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run(); }
  return e;
}
const paste = (e, game, text, o) => call(e, "POST", "/api/result", { game, id: (o && o.id) || device(), text }, o);
const gameOf = (e, name) => one(e, "SELECT * FROM games WHERE name = ?", name);

/* ==== S3: reading ==== */
/* what games copy at their end, as they write it: the game's name, its address, its kind, the text, what Play reads */
const TEXTS = [
  ["Wordle", "https://www.nytimes.com/games/wordle/index.html", "words", "Wordle 1,277 4/6*\n\n⬛⬛🟨⬛⬛\n⬛🟩⬛⬛🟨\n⬛🟩🟩⬛🟩\n🟩🟩🟩🟩🟩", "tries 4/6"],
  ["Wordle", "https://www.nytimes.com/games/wordle/index.html", "words", "Wordle 1,277 X/6\n\n⬛⬛🟨⬛⬛\n⬛🟩🟩⬛🟩", "tries X/6"],
  ["Worldle", "https://worldle.teuteuf.fr/", "maps", "#Worldle #1060 (16.12.2026) 3/6 (100%)\n🟩🟩🟩🟨⬛➡️\n🟩🟩🟩🟩🟨⬆️\n🟩🟩🟩🟩🟩🎉\n\nhttps://worldle.teuteuf.fr", "tries 3/6"],
  ["Globle", "https://globle-game.com/", "maps", "🌎 Dec 16, 2026 🌍\n🔥 1 | Avg. Guesses: 7.41\n⬜⬜⬜🟨🟨🟧🟧🟧\n🟥🟥🟩 = 11\n\n#globle", "tries 11"],
  ["Travle", "https://travle.earth/", "maps", "#travle #733 +1\n✅✅🟧✅✅\nhttps://travle.earth", "points 4/5"],
  ["Connections", "https://www.nytimes.com/games/connections", "words", "Connections\nPuzzle #554\n🟨🟨🟨🟨\n🟩🟩🟩🟩\n🟦🟦🟦🟦\n🟪🟪🟪🟪", "tries 4"],
  ["Connections", "https://www.nytimes.com/games/connections", "words", "Connections\nPuzzle #554\n🟨🟨🟨🟨\n🟩🟦🟩🟩\n🟩🟩🟩🟩\n🟦🟪🟦🟪\n🟦🟪🟦🟦\n🟦🟪🟪🟦", "tries X"],
  ["The Mini Crossword", "https://www.nytimes.com/crosswords/game/mini", "words", "I solved the 12/16/2026 New York Times Mini Crossword in 0:45! https://www.nytimes.com/crosswords/game/mini", "time 0:45"],
  ["Queens", "https://www.linkedin.com/games/queens", "numbers", "Queens #231 | 0:53 \nFirst 👑s: 🟦 🟩 🟧 \nlnkd.in/queens.", "time 0:53"],
  ["Pinpoint", "https://www.linkedin.com/games/pinpoint", "words", "Pinpoint #231 | 3 guesses\n1️⃣ | 12% match \n2️⃣ | 45% match\n3️⃣ | 100% match 📌", "tries 3"],
  ["Framed", "https://framed.wtf/", "screen", "Framed #1010\n🎥 🟥 🟥 🟩 ⬛ ⬛ ⬛\n\nhttps://framed.wtf", "tries 3"],
  ["Framed", "https://framed.wtf/", "screen", "Framed #1010\n🎥 🟥 🟥 🟥 🟥 🟥 🟥\n\nhttps://framed.wtf", "tries X"],
  ["Quordle", "https://www.merriam-webster.com/games/quordle/", "words", "Daily Quordle 1057\n5️⃣🟥\n4️⃣6️⃣\nm-w.com/games/quordle/\n⬜⬜🟨⬜⬜ ⬜🟩⬜⬜⬜\n🟩🟩🟩🟩🟩 ⬜🟩⬜⬜⬜", "tries X"],
  ["Semantle", "https://semantle.com/", "words", "I solved Semantle #1050 in 56 guesses. My first guess had a similarity of 12.53. My penultimate guess had a similarity of 45.72 (995/1000). https://semantle.com/", "tries 56"],
  ["Contexto", "https://contexto.me/de/", "words", "contexto.me #820\n\n🟩🟩 6\n🟨🟨 9\n🟥🟥🟥🟥 19", "tries 34"],
  ["Cémantix", "https://cemantix.certitudes.org/", "words", "J’ai trouvé #cemantix nº 999 en 45 coups.", "tries 45"],
  ["Waffle", "https://wafflegame.net/", "words", "#waffle1060 5/5\n\n🟩🟩🟩🟩🟩\n🟩⭐🟩⭐🟩\n🟩🟩⭐🟩🟩\n🟩⭐🟩⭐🟩\n🟩🟩🟩🟩🟩", "points 5/5"],
  ["Bandle", "https://bandle.app/", "music", "Bandle #855 1/6\n🟩⬜⬜⬜⬜⬜\nFound: 45/60 (75%)\nCurrent Streak: 1 (max 5)", "tries 1/6"],
  ["Murdle", "https://murdle.com/", "knowledge", "Murdle for Dec 16, 2026\n\n👤🔪🏡\n✅✅✅\n🕰️\n2️⃣:4️⃣5️⃣", "time 2:45"],
  ["TimeGuessr", "https://timeguessr.com/", "knowledge", "TimeGuessr #565 45,231/50,000\n\n🌎🟩🟩🟩 📅🟩🟩🟨", "points 45231/50000"],
  ["Immaculate Grid", "https://www.immaculategrid.com/", "sport", "Immaculate Grid 625 7/9:\nRarity: 345\n🟩🟩⬜\n🟩🟩🟩\n⬜🟩🟩", "points 7/9"],
  ["Dordle", "https://zaratustra.itch.io/dordle", "words", "Daily Dordle 0978 4&5/7\n\n⬜🟨⬜⬜⬜ ⬜⬜⬜🟨⬜\n⬜🟨⬜⬜⬜ ⬜⬜⬜🟨⬜\n⬜🟨⬜⬜⬜ ⬜⬜⬜🟨⬜\n🟩🟩🟩🟩🟩 ⬜⬜⬜🟨⬜\n⬛⬛⬛⬛⬛ 🟩🟩🟩🟩🟩", "tries 5/7"],
  ["Duotrigordle", "https://duotrigordle.com/", "words", "Daily Duotrigordle #1000\nGuesses: 35/37\nTime: 04:12.34", "tries 35/37"],
  ["La palabra del día", "https://lapalabradeldia.com/", "words", "#LaPalabraDelDía #1060 4/6\n\n⬜⬜🟨⬜⬜\n⬜🟩⬜⬜⬜\n⬜🟩🟩⬜⬜\n🟩🟩🟩🟩🟩", "tries 4/6"],
  ["Denní kvíz (Kvizky)", "https://kviz.kvizky.cz/den/", "knowledge", "Denní kvíz: 8/10 správně", "points 8/10"],
  ["الكلمة اليومية", "https://kalima.example.org/", "words", "الكلمة اليومية #٤٥\n٤/٦\n⬛⬛🟨⬛⬛\n⬛🟩⬛⬛🟨\n⬛🟩🟩⬛🟩\n🟩🟩🟩🟩🟩", "tries 4/6"],
  ["꼬들", "https://kordle.kr/", "words", "꼬들 1060 3/6\n\n⬜🟨⬜⬜⬜⬜\n🟩🟩⬜⬜⬜🟩\n🟩🟩🟩🟩🟩🟩", "tries 3/6"],
  ["Daily Quiz", "https://quiz.example.org/", "knowledge", "Daily Quiz 16 Dec\n🟩🟩🟥🟩🟩\nhttps://quiz.example.org", "points 4/5"],
  ["Sudoku", "https://sudoku.example.org/", "numbers", "Daily Sudoku solved in 1:02:46", "time 1:02:46"],
  ["Sudoku", "https://sudoku.example.org/", "numbers", "Daily Sudoku: 12m 46s, no mistakes", "time 12:46"],
  ["Günün Testi", "https://test.example.org/", "knowledge", "Günün Testi: %85", "points 85%"],
  ["Altitude", "https://logicers.com/altitude/", "words", "Logicers Altitude · 7 letters · 14 guesses · 🇮🇹\nhttps://logicers.com/altitude/?beat=7", "tries 14"],
  /* the Krillion family (Q8, 22 Dec 2026): what players posted, and its variants */
  ["Krillion", "https://krillion.io/", "knowledge", "Krillion #127 🦐 410\n🦑🐟🦑🏮🐟🏮🦑", "points 410/700"],
  ["Krillion", "https://krillion.io/", "knowledge", "Krillion #118 🦐 415 🏮⬛⬛🏮🦑🏮🌟", "points 415/700"],
  ["Krillion", "https://krillion.io/", "knowledge", "Krillion #90 440", "points 440/700"],
  ["Krillion", "https://krillion.io/", "knowledge", "Krillion ∞ 🦐 275\n🐟🫧⬛🦑🐟🏮🦑", "points 275/700"],
  ["Krillion auf Deutsch", "https://krillion.de/", "knowledge", "Krillion #12 🦐 360\n🐟🦑🦑🦑🐟🦑🦑", "points 360/700"],
  ["Rekrillion", "https://rekrillion.com/", "knowledge", "Rekrillion #003 245/500\n🐟🦑🏮🐟🦑", "points 245/500"],
  ["Hungerillion", "https://hungerillion.net/", "screen", "Hungerillion #20 · 300 pts\n⬜🟪🟧🟥🟥⬛🟧", "points 300/700"],
  ["Mineillion", "https://mineillion.example.org/", "knowledge", "Mineillion 22/12: 3,000 m\n🟦🟥🟩🟪🟨✨⬛", "points 300/700"],
  ["Football Krillion", "https://footballkrillion.app/", "sport", "Football Krillion\n🐟🦑⬛🏮🐟🏮🦑", null],
  ["Strands", "https://www.nytimes.com/games/strands", "words", "Strands #658\n“Holiday mode”\n🔵🔵🟡🔵\n🔵💡🔵", null],
  /* names the game, holds nothing to read: a date is no result, nor a place among others */
  ["Chronophoto", "https://www.chronophoto.app/", "knowledge", "I got a score of 3245 on today's Chronophoto: 16/12/2026", null],
  ["Squaredle", "https://squaredle.com/", "words", "#squaredle 12/16:\n*48 words (+5 bonus words)\n📖 In the top 20% by bonus words", null],
];
const asGame = ([name, url, kind], more) => Object.assign({ name, url, kind, lang: "en", source: /logicers\.com/.test(url) ? "logicers" : "seed", res_kind: null }, more);
test("S3. a result is read from the text the game copies: tries, a number of tries, a time, points, a grid of squares; a fail is X", () => {
  setNow(T0);
  for (const x of TEXTS) {
    const r = parseResult(x[3], asGame(x));
    assert.ok(r, x[0] + ": the text names the game");
    assert.equal(r.k ? r.k + " " + r.say : null, x[4], x[0] + ": " + x[3].slice(0, 40));
  }
  const v = (text, more) => { const r = parseResult(text, asGame(["Wordle", "https://wordle.example.org/", "words"], more)); return r && [r.k, r.v, r.say]; };
  assert.deepEqual(v("Wordle 9 3/6"), ["tries", 3, "3/6"]);
  assert.deepEqual(v("Wordle 9 X/6"), ["tries", RES.fail, "X/6"], "a fail is worse than any number of tries");
  assert.deepEqual(v("Wordle 9 2:46"), ["time", 166, "2:46"], "a time in seconds");
  assert.deepEqual(v("Wordle 9 45/60"), ["points", 75, "45/60"], "points in 100");
  /* once the game's kind is settled, or set on its card, only that is read */
  assert.deepEqual(v("Wordle 9 3/5", { res_kind: "points" }), ["points", 60, "3/5"], "the card says points: 3/5 is 60 in 100");
  assert.deepEqual(v("Wordle 9 3/5 in 1:05", { res_kind: "time" }), ["time", 65, "1:05"]);
  assert.deepEqual(v("Wordle 9 in 1:05", { res_kind: "tries" }), [null, undefined, undefined].slice(0, 1).concat([undefined, undefined]), "a time where tries are read: nothing");
  assert.equal(clockText(3766), "1:02:46"); assert.equal(clockText(7), "0:07");
});
test("S3. the text must name the game, by its name or its site's host; else it is not this game's result", () => {
  const not = (name, url, text) => assert.equal(parseResult(text, asGame([name, url, "words"])), null, name + ": " + text);
  const yes = (name, url, text) => assert.ok(parseResult(text, asGame([name, url, "words"])), name + ": " + text);
  not("Worldle", "https://worldle.teuteuf.fr/", "Wordle 1,277 4/6");
  not("Framed", "https://framed.wtf/", "hunter2");
  not("Framed", "https://framed.wtf/", "Your code is 123456");
  not("Who?", "https://who.roughly.is/", "The whole world 4/6");                  // a short name is a word of its own
  yes("Who?", "https://who.roughly.is/", "Who? #12 4/6");
  yes("23-0", "https://23-0.com/", "23-0 #12 4/6"); not("23-0", "https://23-0.com/", "Daily 1230 4/6");
  yes("Das Wort", "https://www.wordle.at/de/", "#1060 4/6\nhttps://wordle.at"); not("Das Wort", "https://www.wordle.at/de/", "#1060 4/6 mywordle.at");
  yes("Hive česky (SlovniHry)", "https://slovnihry.cz/hive/", "HIVE CESKY 4/6");   // case, accents and our brackets do not count
  /* Logicers' own games share one host: the name, or the game's own address */
  yes("Pinta el mapa", "https://logicers.com/es/paint-the-map/", "4/6 https://logicers.com/es/paint-the-map/?d=40");
  not("Pinta el mapa", "https://logicers.com/es/paint-the-map/", "4/6 https://logicers.com/es/your-call/?d=40");
  assert.equal(parseResult("Wordle " + "x".repeat(RES.chars), asGame(["Wordle", "https://wordle.example.org/", "words"])), null, "a book is not a result");
  /* the device asks the same question before it sends anything: the same lines, letter for letter */
  const A0 = "  function namesGame(text, name, url, own) {", Z0 = "/* names: to here */";
  assert.equal(between(JS, A0, Z0).trim(), between(RESULTS, A0, Z0).trim(), "portal.js and results.js");
  const send = between(JS, "  function rsSend(text) {", "  function rsNot() {");
  assert.ok(send.indexOf("!namesGame(text, me.name, D.url, /^lg-/.test(D.game))) { rsNot(); return; }") > 0 && send.indexOf("!namesGame(") < send.indexOf('postKeep("/api/result"'), "asked before the text goes");
});
test("S3. the list's cleaner reads a longer text for Score and refuses no word of it, as nothing is kept or shown; a list's own result is as strict as before", () => {
  const long = "Octordle 4/6\n" + "🟩🟩🟩🟩🟩\n".repeat(30);
  assert.equal(resultOf(long, "en").e, "field");
  assert.ok(resultOf(long, "en", { chars: RES.chars, lines: RES.lines, quiet: true }).v);
  assert.equal(resultOf("Le Mot (@WordleFR) 4/6", "fr").e, "words");
  assert.equal(resultOf("Le Mot (@WordleFR) ⁧x⁩ 4/6", "fr", { quiet: true }).v, "Le Mot (@WordleFR) x 4/6");
});

/* ==== S3: the server ==== */
test("S3. POST /api/result keeps the value alone: a keyed hash of the day, the device and the game; never the text; the same device replaces its own", async () => {
  const e = await setup(3), g = await gameOf(e, "Game es 1"), id = device();
  const r = await paste(e, g.id, "Game es 1 #7 4/6\n⬛🟩⬛⬛🟨", { id });
  assert.deepEqual(r.json, { ok: true, say: "4/6", k: "tries", v: 4, day: TODAY, from: dayOf(T0 - 6 * DAY), better: null, bars: null, me: null }, "one result: its value, no place, no word about few");
  let all = await rows(e, "SELECT * FROM results");
  assert.equal(all.length, 1);
  assert.deepEqual(Object.keys(all[0]).sort(), ["d", "day", "game", "k", "v"]);
  assert.match(all[0].d, /^[0-9a-f]{32}$/); assert.ok(!all[0].d.includes(id));
  await paste(e, g.id, "Game es 1 #7 3/6", { id });
  all = await rows(e, "SELECT v FROM results");
  assert.deepEqual(all.map((x) => x.v), [3], "pasted again the same day: replaced");
  /* nothing of the text is in the database */
  for (const { name } of await rows(e, "SELECT name FROM sqlite_master WHERE type = 'table'")) for (const x of await rows(e, `SELECT * FROM "${name}"`)) assert.ok(!/⬛|#7/.test(JSON.stringify(x)), name);
  /* the next day the same device has another hash: two days of a device cannot be put together */
  setNow(T0 + DAY); await paste(e, g.id, "Game es 1 #8 3/6", { id });
  const two = await rows(e, "SELECT day, d FROM results ORDER BY day");
  assert.equal(two.length, 2); assert.notEqual(two[0].d, two[1].d);
  setNow(T0);
  /* the answers of a refusal */
  assert.equal((await paste(e, g.id, "Wordle 1,277 4/6")).json.e, "not");
  assert.equal((await paste(e, "nogame", "x 4/6")).json.e, "nogame");
  for (const b of [{ game: g.id, id }, { game: g.id, id, text: " " }, { game: g.id, id: "x", text: "a" }, { id, text: "a" }]) assert.equal((await call(e, "POST", "/api/result", b)).json.e, "bad");
  assert.equal((await paste(e, g.id, "Game es 1 4/6", { origin: "https://elsewhere.example" })).status, 403);
  /* named, nothing to read: taken, nothing kept */
  const n = (await rows(e, "SELECT 1 AS k FROM results")).length;
  assert.deepEqual((await paste(e, g.id, "Game es 1: I won!")).json, { ok: true, say: null });
  assert.equal((await rows(e, "SELECT 1 AS k FROM results")).length, n);
});
test("S3. one address counts at most RATE.perNet new devices a game and day; past it the place is told and nothing is kept; a robot's neither", async () => {
  const e = await setup(2), g = await gameOf(e, "Game es 1"), ip = freshIp();
  assert.equal(RATE.perNet, 3);
  for (let i = 0; i < 5; i++) assert.equal((await paste(e, g.id, "Game es 1 4/6", { ip })).json.ok, true);
  assert.equal((await rows(e, "SELECT 1 AS k FROM results")).length, 3);
  const again = device();
  await paste(e, g.id, "Game es 1 4/6", { id: again });
  await paste(e, g.id, "Game es 1 2/6", { id: again });
  assert.equal((await rows(e, "SELECT 1 AS k FROM results WHERE v = 2")).length, 1, "a changed result spends nothing");
  const n = (await rows(e, "SELECT 1 AS k FROM results")).length;
  assert.equal((await paste(e, g.id, "Game es 1 4/6", { ua: "Googlebot/2.1 (+http://www.google.com/bot.html)" })).json.say, "4/6");
  assert.equal((await rows(e, "SELECT 1 AS k FROM results")).length, n);
  const net = (await rows(e, "SELECT h FROM nets")).map((x) => x.h).join(" ");
  assert.ok(!net.includes(ip), "the address is never kept");
});
const day10 = ["1/6", "2/6", "3/6", "3/6", "4/6", "4/6", "4/6", "5/6", "X/6"];
test("S3, S4. the place as a % and the last 7 days in 7 bars, only from 10 results in them; never how many", async () => {
  const e = await setup(2), g = await gameOf(e, "Game es 1");
  for (const x of day10) { const r = (await paste(e, g.id, "Game es 1 " + x)).json; assert.deepEqual([r.better, r.bars, r.me], [null, null, null], "fewer than 10: nothing"); }
  setNow(T0 + 6 * DAY);                                    // Khayyam, 22 Dec 2026: the last 7 days count, not one
  const r = (await paste(e, g.id, "Game es 1 3/6")).json;
  assert.deepEqual([r.from, r.day], [TODAY, dayOf(T0 + 6 * DAY)], "six days later the first nine still count");
  assert.equal(r.better, 50, "better than the five of ten with more tries (4, 4, 4, 5, X)");
  assert.deepEqual(r.bars.map((b) => [b.l, b.p]), [["1", 10], ["2", 10], ["3", 30], ["4", 30], ["5", 10], ["6", 0], ["X", 10]]);
  assert.equal(r.me, 2);
  assert.deepEqual(Object.keys(r.bars[0]).sort(), ["a", "b", "l", "p"], "no number of players in an answer");
  assert.equal(r.bars.length, RES.bars); assert.equal(RES.min, 10);
  const x = (await paste(e, g.id, "Game es 1 X/6")).json;
  assert.equal(x.better, null, "a result that beats nobody is told no place"); assert.equal(x.me, 6);
  /* the first five settled the kind; a text of another kind is read no more */
  assert.equal((await one(e, "SELECT res_kind FROM games WHERE id = ?", g.id)).res_kind, "tries");
  assert.equal((await paste(e, g.id, "Game es 1 in 2:46")).json.say, null);
  setNow(T0 + 7 * DAY); resetBrakes();
  const late = (await paste(e, g.id, "Game es 1 2/6")).json;
  assert.deepEqual([late.better, late.bars], [null, null], "the eighth day: the first nine are out, three are left");
  setNow(T0);
});
test("S3. games.res_kind is the majority of the first five; what was read another way goes; the queue's card changes it", async () => {
  const e = await setup(2), g = await gameOf(e, "Game es 1"), kind = async () => (await one(e, "SELECT res_kind FROM games WHERE id = ?", g.id)).res_kind;
  for (const x of ["4/6", "in 2:46", "3/6", "in 1:10"]) await paste(e, g.id, "Game es 1 " + x);
  assert.equal(await kind(), null, "four: not yet");
  await paste(e, g.id, "Game es 1 5/6");
  assert.equal(await kind(), "tries");
  assert.deepEqual((await rows(e, "SELECT DISTINCT k FROM results")).map((x) => x.k), ["tries"]);
  const card = (await admin(e, "game", { key: R, game: g.id })).json.card;
  assert.equal(card.res, "tries");
  assert.equal((await admin(e, "act", { key: R, game: g.id, action: "edit", fields: { res: "score" } })).json.field, "res");
  const r = (await admin(e, "act", { key: R, game: g.id, action: "edit", fields: { res: "points" } })).json;
  assert.equal(r.card.res, "points"); assert.equal(await kind(), "points");
  assert.equal((await rows(e, "SELECT 1 AS k FROM results")).length, 0, "tries cannot be compared with points");
  assert.deepEqual([(await paste(e, g.id, "Game es 1 4/5")).json.k], ["points"], "now 4/5 is 80 in 100, more is better");
  assert.equal((await admin(e, "act", { key: R, game: g.id, action: "edit", fields: { res: "" } })).json.card.res, "", "and back to what the next ones say");
  assert.match(read("portal/a/admin.js"), /field\("Results pasted here", fRes, true\)/);
  await admin(e, "act", { key: A, game: g.id, action: "delete" });
  assert.equal((await rows(e, "SELECT 1 AS k FROM results")).length, 0, "a game deleted takes its results with it");
});
test("S4. the bars: 1 to 6 and X for tries; even steps for a wide day, a time and points, the far end open; nothing under 10", () => {
  const of = (list) => [...list.reduce((m, v) => m.set(v, (m.get(v) || 0) + 1), new Map())].map(([v, n]) => ({ v, n })), L = (list, k) => barsOf(of(list), k).map((b) => b.l);
  assert.equal(barsOf(of([1, 2, 3, 4, 5, 6, 1, 2, 3]), "tries"), null, "nine: none");
  assert.deepEqual(L([5, 6, 7, 7, 8, 8, 9, 9, 9, RES.fail], "tries"), ["4", "5", "6", "7", "8", "9", "X"]);
  assert.deepEqual(L([2, 3, 4, 5, 5, 6, 7, 8, 9, 12], "tries"), ["1–2", "3–4", "5–6", "7–8", "9–10", "11–12", "X"]);
  assert.deepEqual(L([12, 20, 34, 45, 51, 60, 70, 90, 150, 400], "tries"), ["1", "26", "51", "76", "101", "126+", "X"]);
  assert.deepEqual(L([17, 22, 25, 31, 33, 40, 45, 52, 60, 75, 90, 300], "time"), ["0:15", "0:30", "0:45", "1:00", "1:15", "1:30", "1:45+"], "one game left open does not stretch the day");
  assert.deepEqual(L([100, 90, 80, 80, 70, 70, 70, 60, 50, 40, 20], "points"), ["<50", "50", "60", "70", "80", "90", "100"]);
  for (const [list, k] of [[[5, 6, 7, 7, 8, 8, 9, 9, 9, RES.fail], "tries"], [[17, 22, 25, 31, 33, 40, 45, 52, 60, 75, 90, 300], "time"], [[100, 90, 80, 80, 70, 70, 70, 60, 50, 40, 0], "points"], [Array(12).fill(45), "time"]]) {
    const bars = barsOf(of(list), k);
    for (const v of list) assert.equal(bars.filter((b) => v >= b.a && v < b.b).length, 1, k + " " + v + " stands in one bar");
    assert.ok(Math.abs(bars.reduce((s, b) => s + b.p, 0) - 100) <= 3);
  }
  assert.equal(betterThan(of([60, 70, 70, 80, 90, 100, 50, 40, 30, 20]), "points", 80), 70, "more points are better");
  assert.equal(betterThan(of([60, 70, 70, 80, 90, 100, 50, 40, 30, 20]), "time", 80), 20, "less time is");
});
test("S3. kept 30 days: the nightly job", async () => {
  const e = await setup(1), g = await gameOf(e, "Game es 1");
  await paste(e, g.id, "Game es 1 4/6");
  setNow(T0 + 30 * DAY); assert.equal((await _test.nightly(e, { checks: 0 })).results, 0); assert.equal((await rows(e, "SELECT 1 AS k FROM results")).length, 1);
  setNow(T0 + 31 * DAY); assert.equal((await _test.nightly(e, { checks: 0 })).results, 1); assert.equal((await rows(e, "SELECT 1 AS k FROM results")).length, 0);
  assert.equal(RES.keep, 30); assert.equal(await resultsNight(e, TODAY), 0);
  setNow(T0);
});

/* ==== S6: the game of the day, drawn once ==== */
const shownOf = async (e, lang) => /<li class="tile td-coin t\d+(?: tile-lg)? td-g" data-game="([a-z0-9]+)"/.exec((await get(e, `/${lang || "es"}/`)).text)[1];
test("S6. the game of the day is drawn once, for the whole UTC day: the day's plays do not move it; the wall and the page say the same", async () => {
  const e = await setup(30), first = await shownOf(e), seen = new Set([first]);
  const ids = (await rows(e, "SELECT id FROM games WHERE source = 'seed' ORDER BY id")).map((r) => r.id);
  for (let i = 0; i < 20; i++) { for (let k = 0; k <= i; k++) await call(e, "POST", "/api/hit", { game: ids[i], id: device() }); seen.add(await shownOf(e)); }
  assert.deepEqual([...seen], [first], "20 games' plays: one game all day");
  assert.equal((await get(e, "/api/es/today")).json.gotd.id, first);
  setNow(Date.UTC(2026, 11, 16, 23, 59)); assert.equal(await shownOf(e), first);
  const next = (await one(e, "SELECT game FROM gotd WHERE lang = 'es' AND day = ?", TOMORROW)).game;
  assert.notEqual(next, first);
  setNow(Date.UTC(2026, 11, 17, 0, 1)); assert.equal(await shownOf(e), next, "at midnight, the one that was tomorrow's");
  setNow(T0);
});
test("S6. at midnight UTC every open language's next game is drawn, from the 30 as they stand then; each has its day before one comes back", async () => {
  const e = await setup(12); await importGames(e, seedGames("fr", 3)); await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();
  assert.equal(MIDNIGHT, "0 0 * * *");
  const days = { es: [], fr: [] };
  for (let i = 0; i < 14; i++) {
    setNow(Date.UTC(2026, 11, 16 + i, 0, 0, 5));
    const c = ctx(); await worker.scheduled({ cron: MIDNIGHT }, e, c); await c.done();
    const day = dayOf(Date.UTC(2026, 11, 16 + i));
    for (const l of ["es", "fr"]) {
      const r = await rows(e, "SELECT day, game FROM gotd WHERE lang = ? AND day >= ? ORDER BY day", l, day);
      assert.equal(r.length, 2, l + ": today's and tomorrow's"); days[l].push(r[0].game);
      assert.equal(await shownOf(e, l), r[0].game);
    }
  }
  assert.equal(new Set(days.es.slice(0, 12)).size, 12, "twelve games, twelve days");
  assert.equal(new Set(days.fr.slice(0, 3)).size, 3); assert.deepEqual(days.fr.slice(3, 6), days.fr.slice(0, 3), "three games: round and round");
  setNow(Date.UTC(2026, 11, 16 + GOTD.keep + 20, 0, 1)); await gotdNight(e);
  assert.equal((await rows(e, "SELECT 1 AS k FROM gotd WHERE day < ?", dayOf(Date.UTC(2026, 11, 16 + 20)))).length, 0, "old days go");
  setNow(T0);
});
test("S6. a game of the day that leaves the list is drawn again; tomorrow's also once it no longer plays here; a language's first view draws both", async () => {
  const e = await setup(10), today = await shownOf(e), of = async (day) => (await one(e, "SELECT game FROM gotd WHERE lang = 'es' AND day = ?", day)).game, next = await of(TOMORROW);
  await e.DB.prepare("UPDATE games SET frame_off = 1 WHERE id = ?").bind(today).run();
  assert.equal(await shownOf(e), today, "it opens its own site now, and stays the day's game");
  await e.DB.prepare("UPDATE games SET frame_off = 1 WHERE id = ?").bind(next).run();
  await shownOf(e); const other = await of(TOMORROW); assert.notEqual(other, next); assert.notEqual(other, today);
  await e.DB.prepare("UPDATE games SET status = 'hidden' WHERE id = ?").bind(today).run();
  const now = await shownOf(e); assert.notEqual(now, today); assert.equal(await shownOf(e), now);
  /* two views at the same moment: one draw */
  await e.DB.prepare("DELETE FROM gotd").run();
  await Promise.all([get(e, "/es/"), get(e, "/api/es/today"), get(e, "/es/?a=1")]);
  assert.equal((await rows(e, "SELECT 1 AS k FROM gotd WHERE lang = 'es'")).length, 2);
});
test("S6. the draw is from the same 30: the first that play here and are daily, with a picture where five have one", () => {
  const g = (i, o) => Object.assign({ id: "g" + i, name: "G" + i, status: "listed", source: "seed", slug: "g" + i, lang: "es", url: `https://g${i}.example.org/`, frame: 1, frame_off: 0 }, o);
  const d = { byKind: Object.fromEntries(KINDS.map((k, i) => [k, [...Array(12).keys()].map((j) => g(i * 12 + j, { pic: j % 2 ? PIC : null, frame: j < 9 ? 1 : 0 }))])) };
  const pool = gotdPool(d);
  assert.equal(pool.length, GOTD_POOL); assert.equal(GOTD_POOL, 30);
  assert.ok(pool.every((x) => x.pic && x.frame === 1));
  assert.equal(gotdOf(d, TODAY).id, pool[dayNumber(TODAY) % 30].id, "with nothing kept: the day's number, as before");
  const kept = {}; for (let i = 0; i < 30; i++) { const day = dayOf(T0 + i * DAY); kept[day] = gotdDraw(d, day, kept).id; }
  assert.equal(new Set(Object.values(kept)).size, 30, "thirty days, thirty games");
  d.gotds = { [TODAY]: "g0", [TOMORROW]: "g1" };
  assert.equal(gotdOf(d, TODAY).id, "g0"); assert.equal(nextOf(Object.assign({ day: TODAY }, d), g(0)).id, "g1");
  assert.equal(nextOf(Object.assign({ day: TODAY }, d), g(1)), null, "the same game again is not shown as tomorrow's");
});

/* ==== S1, S2: the sheet ==== */
const sheetOf = (t) => /<dialog class="sheet sheet-rate" id="sheet-rate" aria-labelledby="rs-h">[\s\S]*?<\/dialog>/.exec(t)[0];
test("S1. the sheet on Next game, for every game: coin and name, a big Paste your result, the stars (never on Logicers' own), Next game, Close; the run's end: Tomorrow, Share, a Random game", async () => {
  const e = await setup(6), g = await gameOf(e, "Game es 1"), s = sheetOf((await get(e, `/es/g/${g.slug}/play/`)).text);
  assert.match(s, /<h2 class="rs-h" id="rs-h" dir="auto">Game es 1<\/h2>/);
  assert.match(s, new RegExp(`<button class="btn rs-paste" type="button" data-rs-paste><svg[\\s\\S]*?</svg><span>${WORDS.es["sp.paste"]}</span></button>`), "the Lists' own words");
  assert.match(s, /<label class="rs-f" hidden><span class="rs-f-l">[^<]+<\/span><textarea class="rs-t" rows="3" dir="auto"/, "the field, hidden");
  assert.equal((s.match(/role="alert"[^>]* hidden>/g) || []).length, 2, "not this game's; busy");
  assert.ok(s.includes(`<p class="rs-err" data-e="not" role="alert" dir="auto" hidden>Ese no es un resultado de este juego.</p>`), "the language's own words");
  assert.match(s, /<div class="rs-ok" role="status"><p class="rs-say" hidden>/, "what was read is said");
  assert.match(s, /<div class="rs-s" role="radiogroup" aria-labelledby="rs-h" hidden>/, "the stars wait for rsStars");
  assert.ok(s.indexOf("rs-paste") < s.indexOf("rs-s\"") && s.indexOf("rs-s\"") < s.indexOf("rs-next"), "Paste, the stars, Next game");
  assert.match(s, /<button class="sheet-x" type="button" data-rs-go aria-label="Cerrar">/);
  assert.match(s, /<p class="rs-tm" hidden>[\s\S]*?<\/p>\n<a class="btn btn-send rs-next" href="" data-rs-go>[\s\S]*?<\/a>\n<div class="rs-end" hidden><button class="btn btn-send rs-share" type="button" data-day-share hidden>[\s\S]*?<a class="btn btn-send rs-dice" data-dice data-hit data-game="" hidden>/);
  const own = (await get(e, "/es/g/lg-hundred/play/")).text, o = sheetOf(own);
  assert.match(o, /<span class="rs-c t\d+ is-lg" aria-hidden="true"><svg class="rs-lg"/, "their drawing"); assert.match(o, /data-rs-paste/); assert.doesNotMatch(o, /rate-b|rs-thanks/);
  /* All played today is a button now, in the bar and at the end of each line */
  assert.equal((own.match(/<button class="run-done [^"]*in-fin" type="button" data-rs-end hidden>/g) || []).length, (own.match(/\bin-fin\b/g) || []).length);
  /* the script: every time after a minute; Esc goes on as Close does; All played today opens the end's sheet, and so does the dice beside it */
  assert.match(JS, /function rsWants\(go\) \{\n    return PAGE === "inside" && !!\$\("#sheet-rate"\) && GAME_ID\.test\(D\.game \|\| ""\) && !!go\.getAttribute\("href"\) && seenSec\(\) >= RS_MIN;\n  \}/);
  assert.match(JS, /\$\("#sheet-rate"\)\.addEventListener\("cancel", function \(e\) \{ e\.preventDefault\(\); rsOn\(\); \}\)/);
  assert.match(JS, /closest\(t, "\[data-rs-end\]"\);\n    if \(rend\) \{ e\.preventDefault\(\); rsOpen\(null, true\); return; \}/);
  assert.match(JS, /\$\("\.in-fin:not\(\[hidden\]\)"\) && closest\(t, "\.in-dice"\)/);
});
test("S2. the tap reads the clipboard; refused, missing or empty: the field; what is pasted into it goes at once, what is typed on Enter", () => {
  const p = between(JS, "  function rsPaste() {", "  /* what is pasted into the field goes at once");
  assert.match(p, /c\.readText\(\)/); assert.match(p, /if \(!p\) \{ rsField\(\); return; \}/);
  assert.match(p, /if \(String\(t \|\| ""\)\.trim\(\)\) rsSend\(t\); else rsField\(\); \}, function \(\) \{ rsBusy\(false\); rsField\(\); \}\);/);
  const sent = [], box = vm.createContext({ rsSend: (t) => sent.push(t), rsErr: () => {} });
  vm.runInContext(between(JS, "  var rsLen = 0, rsLast", "  function rsSend(text) {") + "\nthis.rsTyped = rsTyped;", box);
  const type = (v, kind) => box.rsTyped({ value: v }, { inputType: kind });
  type("Wordle 4/6", "insertFromPaste"); assert.equal(sent.length, 1, "pasted");
  box.rsLen = 0; type("Wordle", "insertText"); assert.equal(sent.length, 1, "a word typed by a phone's keyboard waits");
  type("Wordle 4", "insertText"); type("Wordle 4/", "insertText"); type("Wordle 4/6", "insertText"); assert.equal(sent.length, 1, "and so does the rest");
  box.rsLen = 0; type("Wordle 1,277 4/6", "insertText"); assert.equal(sent.length, 2, "a keyboard's paste chip");
  assert.match(JS, /e\.key === "Enter" && !e\.shiftKey && !e\.isComposing && [\s\S]{0,80}contains\("rs-t"\)\) \{ e\.preventDefault\(\); rsSend\(e\.target\.value\); return; \}/);
});

/* ==== S4: the chart on the pages ==== */
test("S4. a game's page shows the last 7 days' bars under their dates, or none while they hold fewer than 10; the maker's form too; never how many", async () => {
  const e = await setup(3), g = await gameOf(e, "Game es 1"), page = async () => { const t = (await get(e, `/es/g/${g.slug}/?z=${Math.random()}`)).text, m = /<section class="rb rb-game"[\s\S]*?<\/section>/.exec(t); return m ? m[0] : null; };
  for (const x of day10) await paste(e, g.id, "Game es 1 " + x);
  assert.equal(await page(), null, "nine: nothing, and no word about it");
  await paste(e, g.id, "Game es 1 3/6");
  const c = await page();
  assert.match(c, new RegExp(`id="res-c" data-game="${g.id}" data-from="${dayOf(T0 - 6 * DAY)}" data-day="${TODAY}" data-k="tries" aria-labelledby="h-res"`));
  assert.match(c, /<h2 class="rb-h" id="h-res" dir="auto">10\s?[–-]\s?16 dic<\/h2>/, "dates, no words");
  const li = [...c.matchAll(/<li class="rb-i( is-0)?" data-a="(-?[\d.]+)" data-b="([\d.]+)"><span class="rb-n">([^<]+)<\/span> <b class="rb-p">([^<]+)<\/b><svg class="rb-v" height="(\d+)"/g)].map((m) => [m[4], m[5].replace(/\s/g, " "), +m[6], !!m[1]]);
  assert.deepEqual(li.map((x) => [x[0], x[1]]), [["1", "10 %"], ["2", "10 %"], ["3", "30 %"], ["4", "30 %"], ["5", "10 %"], ["6", "0 %"], ["X", "10 %"]], "each bar its label and its %");
  assert.deepEqual(li.map((x) => x[2]), [25, 25, 76, 76, 25, 2, 25], "as tall as its %"); assert.equal(li[5][3], true);
  assert.doesNotMatch(c.replace(/data-[a-z]+="[^"]*"/g, ""), /\bstyle=|players|jugador/);
  setNow(T0 + 6 * DAY); assert.match(await page(), /id="h-res" dir="auto">16\s?[–-]\s?22 dic</, "six days later they still count");
  setNow(T0 + 7 * DAY); assert.equal(await page(), null, "a week later: none");
  setNow(T0);
  /* a language Intl lacks has the two dates in digits */
  assert.equal(daysText("jbo", "2026-12-10", "2026-12-16"), "10/12 – 16/12");
  /* over the turn of the year: the two days, without the years Intl would add (31 Dec 2026) */
  assert.equal(daysText("en", "2026-12-26", "2027-01-01"), "Dec 26 – Jan 1"); assert.equal(daysText("es", "2026-12-28", "2027-01-03"), "28 dic – 3 ene"); assert.match(daysText("en", "2027-01-01", "2027-01-07"), /^Jan 1\s?–\s?7$/); assert.equal(dayText("jbo", "2026-12-10T12:00:00Z"), "10/12");
  /* Arabic writes its own digits; the bars run left to right in every script */
  await importGames(e, seedGames("ar", 1)); const a = await one(e, "SELECT * FROM games WHERE lang = 'ar' AND source = 'seed'");
  for (const x of day10.concat("3/6")) await paste(e, a.id, a.name + " #7 " + x);
  const ar = (await get(e, `/ar/g/${a.slug}/`)).text;
  assert.match(ar, /<ol class="rb-l" role="list" dir="ltr">\n<li class="rb-i" data-a="-1" data-b="2"><span class="rb-n">١<\/span>/);
  /* the maker's form: the same bars, for each of the maker's games */
  const key = "abcdefghijklmnopqrstuvwx", h = await gameOf(e, "Game es 2");
  await e.DB.prepare("INSERT INTO makers (id, slug, name, key_hash, made) VALUES ('m1', 'ana', 'Ana', ?, ?)").bind(await keyHash(e, "maker", key), T0).run();
  await e.DB.prepare("UPDATE games SET maker_id = 'm1', claimed_at = ? WHERE id IN (?, ?)").bind(T0, g.id, h.id).run();
  const mine = (await call(e, "POST", "/api/maker", { key })).json.games, of = (id) => mine.find((x) => x.id === id).chart;
  assert.deepEqual([of(g.id).from, of(g.id).day, of(g.id).k, of(g.id).bars.map((b) => b.p)], [dayOf(T0 - 6 * DAY), TODAY, "tries", [10, 10, 30, 30, 10, 0, 10]]);
  assert.match(read("portal/a/maker.js"), /window\.PL\.daysText\(c\.from, c\.day,/);
  assert.equal(of(h.id), null, "a game with none");
  assert.match(read("portal/a/maker.js"), /if \(g\.chart && window\.PL && window\.PL\.drawBars\) a\.appendChild\(resPart\(g\.chart\)\);/);
  assert.match(JS, /drawBars: drawBars, dayText: dayText, /);
});

/* ==== S5: the day as a picture ==== */
function dayBox(o) {
  const store = new Map(Object.entries(o.store || {}).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)]));
  const box = vm.createContext({ GAME_ID: /^[a-z0-9-]{1,40}$/, PAGE: o.page || "lang", D: Object.assign({ site: SITE, ot: "en", day: { name: ["Play", "English"], nf: "N°{n}" } }, o.D), TAG: "en", LANG: "en", SPRITE: "/a/icons.svg?v=1",
    localDay: () => TODAY, readMine: () => Object.assign({ played: {}, g: {}, streak: { n: 0, last: "" } }, o.mine), get: (k) => store.get(k) || null, put: (k, v) => store.set(k, v),
    readObj: (k) => JSON.parse(store.get(k) || "{}"), $: () => null, tileMeta: () => null, ringOf: () => "t1", letters: (n) => n[0], fmt: (n) => n.toLocaleString("en"), said: (s) => s,
    resOf: (id) => { const r = JSON.parse(store.get("portal.res") || "{}")[id]; return r || null; }, dayText: () => "Dec 16", doc: { documentElement: { dir: "ltr" } }, JSON, Object, Array, String, Date });
  vm.runInContext(between(JS, "  function coinOf(id) {", "  var dayWait = null") + "\nthis.dayNote = dayNote; this.dayGames = dayGames; this.dayData = dayData; this.dayWords = dayWords;", box);
  box.store = store;
  return box;
}
const onDay = (ids) => Object.fromEntries(ids.map((x) => [x, TODAY]));
test("S5. the day's games in the order they were played, with their results; the text like Wordle's; up to five, those with a result first", () => {
  const g = (id, more) => Object.assign({ id, name: "Game " + id, kind: "words", ring: "t2", pic: "", logo: "" }, more), res = (s, t) => ({ d: TODAY, t: t || TODAY, k: "tries", v: 3, s });
  const b = dayBox({ store: { "portal.day": { day: TODAY, g: [g("b"), g("a"), g("c")] }, "portal.res": { a: res("3/6"), c: res("X/6"), b: res("2/6", "2026-12-15") }, "portal.me": "3915" }, mine: { played: Object.assign(onDay(["a", "b", "c"]), { z: "2026-12-15" }), streak: { n: 4, last: TODAY } } });
  assert.deepEqual(Array.from(b.dayGames(b.readMine()), (x) => [x.name, x.say]), [["Game b", ""], ["Game a", "3/6"], ["Game c", "X/6"]], "as they were played; a result of another day is not today's");
  const o = b.dayData();
  assert.equal(o.no, "N°3,915"); assert.equal(o.streak, "4"); assert.equal(o.url, SITE + "/en/");
  assert.equal(b.dayWords(o), `Play English · Dec 16\n✅ Game b\n✅ Game a 3/6\n❌ Game c X/6\n🔥4\n${SITE}/en/?s=1`);
  /* no Logicer number, no streak: neither is written */
  const c = dayBox({ store: { "portal.day": { day: TODAY, g: [g("a")] } }, mine: { played: onDay(["a"]) } }).dayData();
  assert.equal(c.no, ""); assert.equal(c.streak, "");
  /* seven played: five, the three with a result among them, in their order */
  const ids = ["a", "b", "c", "d", "e", "f", "h"], x = dayBox({ store: { "portal.day": { day: TODAY, g: ids.map((i) => g(i)) }, "portal.res": { d: res("1/6"), f: res("2/6"), h: res("3/6") } }, mine: { played: onDay(ids) } });
  assert.deepEqual(Array.from(x.dayGames(x.readMine()), (y) => y.id), ["a", "b", "d", "f", "h"]);
  /* a play writes it down once; a new day starts again; one played on another device comes from what is saved of it */
  const n = dayBox({ store: { "portal.day": { day: "2026-12-15", g: [g("old")] } }, mine: { played: onDay(["a", "q"]), g: { q: ["en", "q", "Saved Q", ""] } } });
  n.dayNote("a", null); n.dayNote("a", g("a")); n.dayNote("a", g("a"));
  assert.deepEqual(JSON.parse(n.store.get("portal.day")).g.map((y) => y.name), ["Game a"]);
  assert.deepEqual(Array.from(n.dayGames(n.readMine()), (y) => y.name), ["Game a", "Saved Q"]);
});
test("S5. Share waits for five on the Today card; the picture is drawn on the device, in the card's colours; nothing of it is sent", async () => {
  const e = await setup(9), t = (await get(e, "/es/")).text, card = /<section class="td-c lit on-night t\d+"[\s\S]*?<\/section>/.exec(t)[0], d = JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec(t)[1]);
  assert.match(card, new RegExp(`<div class="td-five" id="td-five" hidden>[\\s\\S]*?<button class="td-share go" type="button" data-day-share aria-label="${WORDS.es["sp.share"]}">`));
  assert.match(d.day.js, /^\/a\/day\.js\?v=[0-9a-f]{10}$/); assert.deepEqual(d.day.name, ["Play", "Español"]); assert.match(d.day.nf, /\{n\}/);
  assert.doesNotMatch(t, /<script[^>]*day\.js/, "loaded only when it is wanted");
  const g = await gameOf(e, "Game es 1"), ins = JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec((await get(e, `/es/g/${g.slug}/play/`)).text)[1]);
  assert.equal(ins.url, g.url); assert.equal(ins.day.g.name, "Game es 1"); assert.match(ins.day.g.ring, /^t\d+$/);
  const DAYJS = read("portal/a/day.js"), code = DAYJS.replace(/\/\*[\s\S]*?\*\//g, "");
  assert.match(DAYJS, /W = 1080, H = 1350/);
  assert.doesNotMatch(code, /innerHTML|insertAdjacent|\.style\b|eval\(|https?:\/\/(?!www\.w3\.org)/, "the CSP's rules");
  assert.equal((code.match(/fetch\(/g) || []).length, 1, "the sprite alone"); assert.match(code, /window\.fetch\(o\.icons, \{ credentials: "omit" \}\)/);
  /* the coins' colours are portal.css's */
  const rings = [...CSS.matchAll(/^\.t(\d+) \{ --r: [^;]+; --rt: [^;]+; --rf: (#[0-9A-F]{6}); --ro: (#[0-9A-F]{6}); \}/gm)].map((m) => [m[2], m[3]]);
  const box = vm.createContext({}); vm.runInContext(between(DAYJS, '  var INK = ', "  var SIMPLE") + "\nthis.RING = RING; this.INK = INK; this.STRIP = STRIP;", box);
  assert.equal(rings.length, 12); assert.deepEqual(JSON.parse(JSON.stringify(box.RING)), rings); assert.equal(box.INK, "#0B0C10");
  assert.match(JS, /navigator\.share\(x\)/); assert.match(JS, /if \(!phone\) copyText\(text\);/);
});

/* ==== S6: Tomorrow on the card ==== */
test("S6. at five the card says Tomorrow and the time left beside tomorrow's coin, which is named to nobody; a language with one game has none", async () => {
  const e = await setup(5), t = (await get(e, "/es/")).text, card = /<section class="td-c lit on-night t\d+"[\s\S]*?<\/section>/.exec(t)[0], next = (await one(e, "SELECT game FROM gotd WHERE lang = 'es' AND day = ?", TOMORROW)).game;
  assert.match(card, new RegExp(`<div class="td-five" id="td-five" hidden>[\\s\\S]*?<p class="td-next"><span class="td-tm t\\d+" aria-hidden="true" data-tm="${next}"`));
  assert.match(card, /<span><span>Mañana<\/span> <b class="td-next-t" dir="auto"><\/b><\/span><\/p>/);
  assert.match(CSS, /\.td-tm > \* \{ grid-area: 1 \/ 1; filter: blur\(5px\); \}/); assert.match(CSS, /\.rs-tm-c > \.sp-mc \{[^}]*filter: blur\(5px\)/);
  const f = await setup(1); assert.doesNotMatch((await get(f, "/es/")).text, /td-tm t\d/);
  /* the script (since chat Wall, 22 Dec 2026): the day's end takes the big box's place whole (.is-five); the line of five stays under it */
  const seen = {}, box = vm.createContext({ diceNone: false, localDay: () => TODAY, withN: (k, n) => k + " " + n, daySoon: () => { seen.soon = true; }, fitFive: () => { seen.fit = true; },
    $: (s, r) => ({ "#td-c": { classList: { toggle: (c, on) => { seen[c] = on; }, remove: () => {} } }, "#td-five": seen.five = seen.five || {}, ".td-g": { getAttribute: () => "g1" } })[s] || (r ? (seen[s] = seen[s] || {}) : null) });
  vm.runInContext(between(JS, "  function paintFive(full, m) {", "  /* ---- the game's page: its stars and comments ---- */") + "\nthis.paintFive = paintFive;", box);
  const S = { n: 3, last: TODAY }, at = () => [seen["is-five"], !seen.five.hidden, !seen["#td-left"].hidden, !seen[".td-dice"].hidden, !seen[".td-first"].hidden, seen[".td-streak"].hidden ? "" : seen[".td-streak-t"].textContent];
  box.paintFive(false, { played: { g1: TODAY }, streak: S }); assert.deepEqual(at().slice(0, 5), [false, false, true, false, false]);
  box.paintFive(true, { played: { g1: TODAY }, streak: S }); assert.deepEqual(at(), [true, true, false, true, false, "streak_n 3"], "the streak, Share, the dice, Tomorrow; the head's clock goes"); assert.ok(seen.soon && seen.fit);
  box.paintFive(true, { played: {}, streak: { n: 3, last: "2026-01-01" } }); assert.deepEqual(at(), [true, true, false, false, true, ""], "the day's game still waits: its Play beside Share; a streak that ended is not said");
  /* a language with fewer than two daily games has no Random game (17 Dec 2026: the dice came back at five and opened nothing) */
  box.diceNone = true; box.paintFive(true, { played: { g1: TODAY }, streak: S }); assert.deepEqual(at().slice(3, 5), [false, false], "no list: Share alone");
  const none = between(JS, "  function diceInit() {", "  function pickDice() {");
  assert.match(none, /if \(diceList\.length < 2\) \{ a\.hidden = true; diceNone = true; diceList = null; return; \}/); assert.match(none, /\.catch\(function \(\) \{ a\.hidden = true; diceNone = true; \}\)/);
  assert.match(JS, /done\.hidden = false; if \(df\) df\.hidden = diceNone;/, "nor does the fixed line's come back");
  const cardOf = async (n, daily) => { const x = env(); await importGames(x, seedGames("fo", n)); if (daily === 0) await x.DB.prepare("UPDATE games SET daily = 0 WHERE name = 'Game fo 1'").run(); return /<section class="td-c lit on-night t\d+"[\s\S]*?<\/section>/.exec((await get(x, "/fo/")).text)[0]; };
  assert.match(await cardOf(2), /class="td-dice rnd dice-fin"/); assert.doesNotMatch(await cardOf(1), /td-dice/, "one game: not even drawn"); assert.doesNotMatch(await cardOf(2, 0), /td-dice/, "the dice takes daily games only");
});

/* ==== S7 and the words ==== */
test("S7. About says what is read, what is kept and for how long, and that the place is a %", async () => {
  const e = await setup(1), t = (await get(e, "/about/")).text, p = /<p class="about-p" id="results">([\s\S]*?)<\/p>/.exec(t);
  assert.ok(p); for (const x of [/any other text never leaves it/, /keep only that value/, /deleted after 30 days/, /never keep the text/, /share, \u201cBetter than 64% of players\u201d/, /only once 10 results were pasted for the game in the last 7 days/]) assert.match(p[1], x);
  const md = read("server/portal/README.md"); assert.match(md, /^## Score \(chat Score, 16 Dec 2026/m); assert.match(md, /`results`, the value read from a pasted result[\s\S]{0,160}30 days, never the text/);
});
test("the three new words: in en.json and the page set; no other new one; a page without them shows English, marked so", async () => {
  const NEW = { tomorrow: "Tomorrow", "res.better": "Better than {p} of players", "res.not": "That's not this game's result." };
  for (const [k, v] of Object.entries(NEW)) { assert.equal(WORDS.en[k], v); assert.ok(PAGE_SET.includes(k), k); }
  for (const l of Object.keys(WORDS)) assert.ok(!("res.today" in WORDS[l]), l + ": the chart has its dates, no words (22 Dec 2026)");
  assert.equal(PAGE_SET[PAGE_SET.indexOf("td.today") + 1], "tomorrow"); assert.equal(PAGE_SET[PAGE_SET.indexOf("c.comment") + 1], "res.better");
  for (const k of ["sp.paste", "sp.share"]) assert.ok(WORDS.es[k] && WORDS.es[k] !== WORDS.en[k], k + " was there already");
});

/* ==== Q8, 22 Dec 2026: the Krillion family ==== */
test("a Krillion game settled as tries before is read as points from its next result on, and what was read wrongly goes", async () => {
  const e = await setup(2, "en"), g = await one(e, "SELECT * FROM games WHERE source = 'seed' LIMIT 1");
  await e.DB.prepare("UPDATE games SET name = 'Krillion', res_kind = 'tries' WHERE id = ?").bind(g.id).run();
  for (let i = 0; i < 9; i++) await e.DB.prepare("INSERT INTO results (game, day, d, k, v) VALUES (?, ?, ?, 'tries', 1000000)").bind(g.id, TODAY, "old" + i).run();
  const r = await paste(e, g.id, "Krillion #118 🦐 415 🏮⬛⬛🏮🦑🏮🌟");
  assert.equal(r.json.say, "415/700"); assert.equal(r.json.k, "points"); assert.equal(r.json.bars, null);
  assert.equal((await one(e, "SELECT res_kind AS k FROM games WHERE id = ?", g.id)).k, "points");
  assert.deepEqual(await rows(e, "SELECT k, v FROM results WHERE game = ?", g.id), [{ k: "points", v: 59.3 }]);
});
test("a name with words of Play's own after the game's: the game's own word names it, an everyday word does not", () => {
  const says = (name, text) => !!parseResult(text, asGame([name, "https://x.example.org/", "words"]));
  assert.ok(says("Krillion auf Deutsch", "Krillion #12 🦐 360"));
  assert.ok(says("Wordle på dansk", "Wordle 312 4/6"));
  assert.ok(!says("Krillion auf Deutsch", "Wordle 312 4/6"));
  assert.ok(!says("Football Wordle", "Wordle 312 4/6"), "only the first word");
  assert.ok(!says("Billion Dollar Quiz", "a billion things 4/6"));
  assert.ok(!says("Daily Trivia", "my daily shop: 4/6 eggs"));
});
