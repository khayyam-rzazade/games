/* Khayyam's check of Play as a player (8 Dec 2026, in Chrome): what was broken, fixed. Each test fails on the code before it.
     1. a game whose own script refuses a frame plays on its own site: Teuteuf's games (all of teuteuf.fr: their script covers the game
        with "ERROR! ... a website that has stolen it") from the deploy on (db.js insideOf), and a page whose script written in it alerts,
        stops or writes over itself in a frame (Movie to Movie: an alert, then window.stop(), a blank frame); a script that only sends
        the top away stays inside (the sandbox stops it; Noillirk plays); the nightly look, the add check and scripts/frames.mjs say so
     2. one count everywhere: the wall's tiles and its line count the makers' games as the race and each language's place do, and a
        kind's page counts them as the row's More on the language's page; "1 game" on a tile of one
     3. Playdle's own row says what the wall says today, not the 51 languages of 29 November
     4. the inside page on a phone: the rail's games as a line of coins under the game (it led nowhere but back); a run's line takes its
        place, and from 1100 px the rail beside the game shows them */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, importGames, seedGames, one, resetBrakes, setNow, WEB, page, _test } from "./lib.mjs";
import * as CHECK from "../src/check.js";
import * as DB from "../src/db.js";
import { HUBS } from "../src/playdle.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const A_DIR = path.join(ROOT, "..", "..", "portal", "a");
const THU = Date.UTC(2026, 10, 19, 9, 0);
const H = (o) => new Headers(o || {});
const set = (e, id, cols) => e.DB.prepare(`UPDATE games SET ${Object.keys(cols).map((k) => k + " = ?").join(", ")} WHERE id = ?`).bind(...Object.values(cols), id).run();
async function fresh(games) {
  const e = env();
  resetBrakes();
  setNow(THU);
  WEB.clear();
  if (games && games.length) await importGames(e, games);
  return e;
}
const doc = (script) => `<!doctype html><html lang="en"><head><title>A game</title><script>${script}</script></head><body>Guess.</body></html>`;

/* Movie to Movie's own script, as it stood on 8 Dec 2026 (the words changed) */
const STOPS = 'if (window.top !== window) { alert("Please play this game directly at its own site"); window.stop(); }';
/* scripts that leave a frame alone or only try to send the top away (Play's sandbox stops that, and the game plays on) */
const FINE = [
  "if (top !== self) top.location = self.location;",
  "if (window.top !== window.self) document.body.classList.add('embedded');",
  "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());",
  "button.addEventListener('click', (e) => { e.stopPropagation(); alert('hi'); });",
];

/* ---- 1 ---- */
test("1. the page's own script: Teuteuf's sites by name, a script written in the page that alerts, stops or writes over itself in a frame", () => {
  for (const u of ["https://worldle.teuteuf.fr/", "https://statele.teuteuf.fr/", "https://wheretaken.teuteuf.fr/x", "https://teuteuf.fr/"]) assert.equal(CHECK.refusesHost(u), true, u);
  for (const u of ["https://notteuteuf.fr/", "https://teuteuf.fr.example.org/", "https://globle-game.com/", "not an address", ""]) assert.equal(CHECK.refusesHost(u), false, u);
  assert.equal(CHECK.bustsFrame(doc(STOPS)), true, "alert, then window.stop()");
  assert.equal(CHECK.bustsFrame(doc("if (self !== top) { document.body.innerHTML = 'Play it on our site'; }")), true, "writes over itself");
  assert.equal(CHECK.bustsFrame(doc("if (window.self !== window.top) document.documentElement.style.display = 'none';")), true, "hides itself");
  for (const s of FINE) assert.equal(CHECK.bustsFrame(doc(s)), false, s);
  assert.equal(CHECK.bustsFrame(`<script src="/a.js">${STOPS}</script>`), false, "a script with src: its text is not run");
  assert.equal(CHECK.bustsFrame(`<script type="application/ld+json">{"a": "${STOPS.replace(/"/g, "'")}"}</script>`), false, "data, not a script");
  assert.equal(CHECK.bustsFrame(""), false); assert.equal(CHECK.bustsFrame(null), false);
  /* the whole answer: the script, then the headers */
  assert.deepEqual(CHECK.verdictPage(H(), "https://worldle.teuteuf.fr/", doc("")).result, "no");
  assert.deepEqual(CHECK.verdictPage(H(), "https://m2m.example.org/", doc(STOPS)).result, "no");
  assert.deepEqual(CHECK.verdictPage(H(), "https://ok.example.org/", doc(FINE[0])).result, "yes");
  assert.deepEqual(CHECK.verdictPage(H({ "X-Frame-Options": "DENY" }), "https://ok.example.org/", doc("")).result, "no", "the headers still say");
  assert.equal(CHECK.framePage(H(), "https://ok.example.org/", ""), 1);
});

test("1. a Teuteuf game plays on its own site from the deploy on, whatever games.frame says; its play address goes to its page", async () => {
  const e = await fresh([{ name: "Worldle", url: "https://worldle.teuteuf.fr/", lang: "en", kind: "maps", line: "Guess the country", maker: "", checked: "2026-11-18" },
    { name: "Globe Game", url: "https://globe.example.org/", lang: "en", kind: "maps", line: "Guess the country", maker: "", checked: "2026-11-18" }]);
  const w = await one(e, "SELECT * FROM games WHERE url = ?", "https://worldle.teuteuf.fr/"), g = await one(e, "SELECT * FROM games WHERE url = ?", "https://globe.example.org/");
  await set(e, w.id, { frame: 1 }); await set(e, g.id, { frame: 1 });
  assert.equal(DB.insideOf({ ...w, frame: 1 }), null, "never inside");
  assert.equal(DB.insideOf({ ...g, frame: 1 }), `/en/g/${g.slug}/play/`, "another site still plays inside");
  const r = await get(e, `/en/g/${w.slug}/play/`);
  assert.equal(r.status, 302); assert.equal(r.headers.get("Location"), `https://play.logicers.com/en/g/${w.slug}/`);
  const p = (await get(e, `/en/g/${w.slug}/`)).text;
  assert.ok(!p.includes(`/en/g/${w.slug}/play/`), "its page's Play opens its own site");
  assert.match(p, /href="https:\/\/worldle\.teuteuf\.fr\/" target="_blank" rel="noopener"/);
  assert.equal((await get(e, `/en/g/${g.slug}/play/`)).status, 200);
});

test("1. the nightly look and the add check write frame = 0 for a page whose own script refuses it; one that only sends the top away stays 1", async () => {
  const e = await fresh(seedGames("en", 3, "words", "Look"));
  const ids = [];
  for (let i = 1; i <= 3; i++) ids.push((await one(e, "SELECT id FROM games WHERE url = ?", `https://g${i}-en-look.example.org/`)).id);
  const html = (body) => ({ headers: { "Content-Type": "text/html; charset=utf-8" }, body });
  WEB.set("https://g1-en-look.example.org/", html(doc(STOPS)));
  WEB.set("https://g2-en-look.example.org/", html(doc(FINE[0])));
  WEB.set("https://g3-en-look.example.org/", html(page("A game", "en")));
  await _test.nightly(e);
  const f = async (id) => (await one(e, "SELECT frame FROM games WHERE id = ?", id)).frame;
  assert.equal(await f(ids[0]), 0, "an alert and window.stop() in a frame: not inside");
  assert.equal(await f(ids[1]), 1, "a script that only sends the top away: inside (the sandbox stops it)");
  assert.equal(await f(ids[2]), 1);
  /* the add check */
  WEB.set("https://new-stop.example.org/", html(doc(STOPS)));
  const c = await CHECK.addCheck("https://new-stop.example.org/", "en");
  assert.equal(c.frame, 0);
  WEB.set("https://new-ok.example.org/", html(doc(FINE[1])));
  assert.equal((await CHECK.addCheck("https://new-ok.example.org/", "en")).frame, 1);
  /* scripts/frames.mjs --send sends the same answer */
  const src = fs.readFileSync(path.join(ROOT, "scripts", "frames.mjs"), "utf8");
  assert.match(src, /import \{ verdict, verdictPage \} from "\.\.\/src\/check\.js";/);
  assert.match(src, /const v = verdictPage\(r\.headers, final, text\);/);
});

/* ---- 2 ---- */
test("2. one count: the wall's race and numbers count the makers' games as /langs/ and /api/langs do; a kind's page as the row's pill; 1 game (chat Look: the race by today's plays)", async () => {
  const e = await fresh(seedGames("es", 14, "words").concat(seedGames("es", 2, "maps", "Map"), seedGames("fr", 3, "words"), seedGames("is", 1, "words")));
  await get(e, "/es/");                                                    // Logicers' own games are written on the first request
  assert.ok((await one(e, "SELECT COUNT(*) AS n FROM games WHERE source = 'logicers' AND lang = 'es'")).n > 0, "Spanish has Logicers' own rows");
  const wall = (await get(e, "/")).text;
  /* the wall: the first three as ring tiles ("16 games"), the next as slim rows (the number alone, its words for a screen reader) */
  const tiles = Object.fromEntries([...wall.matchAll(/<li class="race-e[^"]*" data-lang="([a-z-]+)">[\s\S]*?<span class="race-g">([\d,]+) (games?)<\/span>/g)].map((m) => [m[1], [Number(m[2].replace(/,/g, "")), m[3]]]));
  assert.deepEqual(tiles.es, [16, "games"], "Spanish: the makers' 16, Logicers' own aside");
  assert.deepEqual(tiles.fr, [3, "games"]);
  assert.deepEqual(tiles.is, [1, "game"], "one game: in the race like any other");
  const race = (await get(e, "/langs/")).text;
  const raceN = Object.fromEntries([...race.matchAll(/<li class="race-e[^"]*" data-lang="([a-z-]+)">[\s\S]*?<span class="race-g" aria-hidden="true">([\d,]+) games?<\/span>/g)].map((m) => [m[1], Number(m[2].replace(/,/g, ""))]));
  const api = Object.fromEntries((await get(e, "/api/langs")).json.langs.map((l) => [l.code, l.games]));
  for (const c of ["es", "fr", "is"]) {
    assert.equal(tiles[c][0], raceN[c], c + ": the wall and the race agree");
    assert.equal(api[c], raceN[c], c + ": and /api/langs");
  }
  const own = (await one(e, "SELECT COUNT(*) AS n FROM games WHERE source = 'logicers' AND status = 'listed'")).n, n20 = /<b class="wall-num-n" data-games>([\d,]+)<\/b>/.exec(wall)[1];
  assert.equal(n20, String(20 + own), "the makers' 20 games and Logicers' own (30 Dec 2026)");
  assert.match(wall, /<b class="wall-num-n" data-games>[\d,]+<\/b><span class="wall-num-w">games<\/span><\/p><span class="wall-sep" aria-hidden="true"><\/span><p class="wall-num"><b class="wall-num-n" data-langs>3<\/b>/, "the numbers: the games, 3 languages");
  /* nobody played today: the plays of 7 days, then the games decide (db.js raceRank) */
  const order = [...wall.split('class="race race-top"')[1].matchAll(/data-lang="([a-z-]+)"/g)].map((m) => m[1]);
  assert.deepEqual(order.slice(0, 3), ["es", "fr", "is"], "with no plays, the most games first");
  /* a kind's page counts what the row's pill on the language's page counts */
  const lp = (await get(e, "/es/")).text;
  const more = /<section class="row row-kind" id="k-words"[\s\S]*?<span class="row-pill-n">([^<]*)<\/span>/.exec(lp);
  assert.ok(more, "the Words row's pill has its number");
  const kp = (await get(e, "/es/words/")).text;
  const head = /<b class="kind-n-n">([^<]*)<\/b>/.exec(kp);
  assert.equal(head[1], more[1], "the kind's page and the row's pill say the same");
  assert.equal(head[1], "14");
  /* the language's place: "#k" alone, never a number of plays (chat Look, L6) */
  assert.match(lp, /<span class="place-n" dir="ltr">#1<\/span><\/a><\/p>/);
});

/* ---- 3 ---- */
test("3. Playdle: our own row says what the wall says today (games and languages); the other hubs keep the number their site showed", async () => {
  const e = await fresh(seedGames("es", 4).concat(seedGames("fr", 2), seedGames("is", 1)));
  const t = (await get(e, "/playdle/")).text;
  const ours = /<li class="pdl-item pdl-ours" id="play-logicers">([\s\S]*?)<\/li>\n(?=<li class="pdl-item|<\/ol>)/.exec(t)[1];
  assert.match(ours, new RegExp(`<p class="pdl-n"><b>${7 + (await one(e, "SELECT COUNT(*) AS n FROM games WHERE source = 'logicers' AND status = 'listed'")).n}</b> <span>games in 3 languages</span></p>`));
  assert.match(ours, /a page for each of 3 languages, written in that language\./);
  assert.match(ours, /<li>3 languages<\/li>/);
  assert.ok(!/51 languages|1,028/.test(ours), "not the numbers of 29 November");
  const n = HUBS.find((h) => h.id === "alldle").n.toLocaleString("en-US");      // the number is checked again now and then (playdle.js PDL_CHECKED): read there, not written here (22 Dec 2026)
  assert.match(t, new RegExp(`<li class="pdl-item" id="alldle">[\\s\\S]*?<p class="pdl-n"><b>${n}</b> <span>games</span></p>`), "another hub: as checked");
});

/* ---- 4 ---- */
test("4. the inside page on a phone: the rail's games as a line of coins under the game; a run's line and the computer's rail take its place", async () => {
  const e = await fresh(seedGames("en", 4, "words", "In"));
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();
  await set(e, (await one(e, "SELECT id FROM games WHERE url = ?", "https://g4-en-in.example.org/")).id, { frame: 0 });
  const g1 = await one(e, "SELECT * FROM games WHERE url = ?", "https://g1-en-in.example.org/");
  const t = (await get(e, `/en/g/${g1.slug}/play/`)).text;
  assert.match(t, /<div class="in has-strip">/);
  const strip = /<nav class="in-s" aria-labelledby="h-in-s">\n<h2 class="in-s-h" id="h-in-s">More<\/h2>\n<ol class="in-s-l" role="list">\n([\s\S]*?)\n<\/ol>\n[\s\S]*?<\/nav>/.exec(t);   // Next game, All played today and a Random game at its end (chat Stay)
  assert.ok(strip, "the line, named by More");
  const items = [...strip[1].matchAll(/<li class="in-s-i"><a class="in-s-a" ([^>]*)>/g)].map((m) => m[1]);
  assert.equal(items.length, 3, "the rail's games: the three others");
  const inside = items.filter((a) => /href="\/en\/g\/[a-z0-9-]+\/play\/" data-hit data-game="[a-z0-9]+"/.test(a));
  assert.equal(inside.length, 2, "two play inside: here, counted");
  assert.ok(items.some((a) => /^href="\/en\/g\/[a-z0-9-]+\/" title=/.test(a)), "the other opens its page on Play");
  assert.ok(!strip[1].includes(g1.slug + "/"), "never the game on screen");
  assert.ok(t.indexOf('class="in-card"') < t.indexOf('class="in-s"') && t.indexOf('class="in-s"') < t.indexOf('class="in-more"'), "under the card, before the rail");
  assert.match(strip[1], /<span class="sp-mc in-s-c t\d+" aria-hidden="true" data-id="[a-z0-9]+"><span class="cl" aria-hidden="true" dir="auto">IE<\/span><svg class="ico ck"/, "each with its coin: its letters (chat Polish, P4)");
  /* no other game: no line */
  const lone = await fresh(seedGames("fr", 1, "words", "Lone"));
  await lone.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();
  const l1 = await one(lone, "SELECT * FROM games WHERE source = 'seed'");
  const lt = (await get(lone, `/fr/g/${l1.slug}/play/`)).text;
  assert.match(lt, /<div class="in">/); assert.ok(!lt.includes('class="in-s"'));
  /* the look: under the game below 1100 px, gone in a run (.has-q) and from 1100 px */
  const css = fs.readFileSync(path.join(A_DIR, "portal.css"), "utf8");
  assert.match(css, /\n\.in\.has-strip \.in-main \{ flex-direction: column; gap: 6px; \}/);
  assert.match(css, /\n\.in\.has-q \.in-s \{ display: none; \}/);
  assert.match(css, /\n\.in-q, \.in-s \{ flex: none; display: flex;/, "the run's line's look");
  assert.match(css, /@media \(min-width: 1100px\) \{\n  \.in\.has-strip \.in-main \{ flex-direction: row; gap: 20px; \}\n  \.in-s \{ display: none; \}\n\}/);
});
