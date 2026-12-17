/* chat Stay (9 Dec 2026, claude/play-stay-9dec.md): players come from Google, choose their own games and stay, playing one after another
   inside Play. Each test fails on the code before it.
     S9 (D1 "yes") Logicers' own games play inside Play: /<lang>/g/lg-<key>/play/ frames the page's row's game in its embed mode
     S1–S3 the inside page: Next game and a Random game at the end of the phone's line, a Random game after the rail, + (Save) in the bar
     S4–S6 the language's page: Yours always there with its "+" coins, Play with its word, a Random game beside All played, Share; the
           Lists row hidden until there is a list, after From Logicers; the list sheet's extras under More
     S7–S8 the thumb's Play on a kind's and a game's page; a game's Play that leaves Play shows its arrow */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, importGames, seedGames, one, resetBrakes } from "./lib.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const A = path.join(ROOT, "..", "..", "portal", "a");
async function fresh(games) {
  const e = env();
  resetBrakes();
  await importGames(e, games || seedGames("es", 6, "words").concat(seedGames("de", 3, "words")));
  await get(e, "/es/");                                     // Logicers' own rows are written on the first request
  return e;
}
const set = (e, id, cols) => e.DB.prepare(`UPDATE games SET ${Object.keys(cols).map((k) => k + " = ?").join(", ")} WHERE id = ?`).bind(...Object.values(cols), id).run();

test("S9. Logicers' own game inside Play: its embed mode, the CSP lets in logicers.com only, back to the language's page, never indexed", async () => {
  const e = await fresh();
  const r = await get(e, "/es/g/lg-energy/play/");
  assert.equal(r.status, 200);
  assert.match(r.text, /<iframe class="in-frame" src="https:\/\/logicers\.com\/es\/same-energy\/\?embed=1" title="La misma energía"/);
  assert.match(r.text, /<a class="back" href="\/es\/"/, "back: the language's page (it has no page of its own here)");
  assert.match(r.headers.get("Content-Security-Policy") || "", /frame-src https:\/\/logicers\.com(;| |$)/);
  assert.match(r.headers.get("X-Robots-Tag") || r.text, /noindex/);
  assert.ok(!r.text.includes('data-sp-add="lg-'), "Logicers' own go into no list");
  /* a word game keeps its language; a language without Logicers plays the English one */
  assert.match((await get(e, "/es/g/lg-altitude/play/")).text, /src="https:\/\/logicers\.com\/altitude\/\?lang=es&amp;embed=1"/);
  const de = await get(e, "/de/g/lg-club/play/");
  assert.equal(de.status, 200);
  assert.match(de.text, /src="https:\/\/logicers\.com\/the-club\/\?embed=1"/);
  assert.match(de.text, /<a class="back" href="\/de\/"/);
  /* no such game, a hidden one: nothing */
  assert.equal((await get(e, "/es/g/lg-nope/play/")).status, 404);
  await set(e, "lg-energy-es", { status: "hidden" });
  assert.equal((await get(e, "/es/g/lg-energy/play/")).status, 404);
});

test("S9. a maker's game whose slug is lg-<key> keeps its address", async () => {
  const e = await fresh(seedGames("es", 2, "words"));
  const g = await one(e, "SELECT id FROM games WHERE source = 'seed' ORDER BY id LIMIT 1");
  await set(e, g.id, { slug: "lg-energy", frame: 1 });
  const t = (await get(e, "/es/g/lg-energy/play/")).text;
  assert.ok(!t.includes("logicers.com/es/same-energy/?embed=1"), "the maker's game, not Logicers'");
});

test("S9. Logicers' tiles open their inside page in this tab and count; the run keeps their own address", async () => {
  const e = await fresh();
  const t = (await get(e, "/es/")).text;
  assert.match(t, /<li class="tile [^"]*tile-lg[^"]*" data-game="lg-energy-es" data-kind="knowledge" data-inside="\/es\/g\/lg-energy\/play\/" data-url="https:\/\/logicers\.com\/es\/same-energy\/"><a class="tile-a gc-i" href="\/es\/g\/lg-energy\/play\/" data-hit tabindex="-1" aria-hidden="true">/);   // a card since chat Look
  const js = fs.readFileSync(path.join(A, "portal.js"), "utf8");
  assert.match(js, /function lgPath\(id\)/, "a tile drawn by portal.js does the same");
});

test("S1–S3. the inside page: + is Save; the line's Next game, All played and a Random game; a Random game after the rail", async () => {
  const e = await fresh();
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();
  const g = await one(e, "SELECT * FROM games WHERE source = 'seed' AND lang = 'es' ORDER BY id LIMIT 1");
  const t = (await get(e, `/es/g/${g.slug}/play/`)).text;
  assert.match(t, new RegExp(`<button class="in-sp in-save" type="button" data-star="${g.id}" aria-pressed="false" aria-label="Guardar" title="Guardar">`), "+ keeps the game in Yours");
  assert.match(t, /<button class="in-sp" type="button" data-sp-add="[^"]+"[^>]*hidden>/, "add to a list: only where the device holds a list");
  const strip = /<nav class="in-s"[\s\S]*?<\/nav>/.exec(t)[0];
  assert.match(strip, /<a class="run in-q-go" id="run-s" data-hit data-game="" hidden>/, "Next game at the line's end");
  assert.match(strip, /<button class="run-done in-q-go in-fin" type="button" data-rs-end hidden>/);
  assert.match(strip, /<a class="run in-q-go in-dice" data-dice data-hit data-game="" aria-label="[^"]+" title="[^"]+" hidden>/, "and a Random game: never a dead end");
  assert.match(t, /<\/ul>\n<a class="run in-more-dice in-dice" data-dice data-hit/, "the rail's last: a Random game");
  assert.match(/<nav class="in-q" id="in-q"[\s\S]*?<\/nav>/.exec(t)[0], /in-dice/, "and the run's line");
  const js = fs.readFileSync(path.join(A, "portal.js"), "utf8");
  assert.match(js, /no run \(chat Stay, 9 Dec 2026, S1\)/, "Next game without a run");
  assert.match(js, /if \(ins\.length\) pool = ins;/, "the dice: the games that play here first");
});

test("S4–S6. the language's page: Yours always with its + coins; Play with its word; a Random game beside All played; Share; Lists after From Logicers, hidden", async () => {
  const e = await fresh();
  const t = (await get(e, "/es/")).text;
  const mine = /<section class="row row-mine" id="row-mine" aria-labelledby="h-mine">[\s\S]*?<\/section>/.exec(t);
  assert.ok(mine, "Yours: not hidden");
  assert.equal((mine[0].match(/<li class="tile sp-plus mine-plus"><button class="mine-plus-b" type="button" data-pick aria-label="Buscar"/g) || []).length, 3, "three + coins (the Yours line of chat Look)");
  /* chat Look: the run's Play left Yours: the Today card's, and a fixed pill while the card is out of view */
  /* chat Hooks (H5): the count is the ring of today's five (its numbers stay for screen readers) */
  assert.match(t, /<a class="run run-x" id="run"[^>]*>[\s\S]*?<span class="run-w">Jugar<\/span><span class="run-t vh"><\/span><span class="gr run-gr" role="img"[\s\S]*?<\/span><\/a>/, "Play, with its word");
  assert.match(t, /<a class="run run-dice dice-fin run-x" data-dice data-hit data-game=""[^>]*hidden>/, "a Random game for All played");
  assert.match(mine[0], /<button class="mine-share" type="button" data-sp-share aria-label="[^"]+" title="[^"]+" hidden>/, "Share: a list of Yours");
  assert.match(t, /<section class="row row-spaces" aria-labelledby="h-spaces" hidden>/, "Lists: hidden with no list");
  assert.ok(t.indexOf("row-spaces") < t.indexOf('class="row row-lg'), "before From Logicers (chat Look: Today, Yours, Lists, the topics, From Logicers)");
  const js = fs.readFileSync(path.join(A, "portal.js"), "utf8"), sp = fs.readFileSync(path.join(A, "space.js"), "utf8");
  assert.match(js, /function pickOpen\(\)/, "a + opens Search as a picker");
  assert.match(js, /today's picks: the first game that plays here/, "Play for everyone");
  assert.match(sp, /h\("details\.sp-more"/, "the list sheet's extras under More");
});

test("S7–S8. the thumb's Play on a kind's and a game's page; Play that leaves Play shows its arrow", async () => {
  const e = await fresh();
  const g = await one(e, "SELECT * FROM games WHERE source = 'seed' AND lang = 'es' ORDER BY id LIMIT 1");
  await set(e, g.id, { frame: 0 });
  const gp = (await get(e, `/es/g/${g.slug}/`)).text;
  assert.match(gp, /<a class="btn btn-play" href="https:[^"]+" target="_blank" rel="noopener" data-hit><svg class="ico" aria-hidden="true" focusable="false"><use href="[^"]+#i-out">/, "its own site: the arrow");
  assert.match(gp, /<a class="run run-f" id="run-f" data-hit data-game="" hidden>/);
  assert.match((await get(e, "/es/words/")).text, /<a class="run run-f" id="run-f" data-hit data-game="" hidden>/);
  await set(e, g.id, { frame: 1 });
  assert.match((await get(e, `/es/g/${g.slug}/`)).text, /<a class="btn btn-play" href="\/es\/g\/[^"]+\/play\/" data-hit><svg class="ico" aria-hidden="true" focusable="false"><use href="[^"]+#i-play">/, "inside: the triangle");
  const css = fs.readFileSync(path.join(A, "portal.css"), "utf8");
  assert.match(css, /body:has\(dialog\[open\]\) #run, body:has\(dialog\[open\]\) \.dice-fin, body:has\(dialog\[open\]\) \.run-f \{ display: none !important; \}/, "gone while a sheet is open");
});
