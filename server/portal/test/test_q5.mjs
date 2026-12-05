/* Chat Q5, 4 Dec 2026 (claude/play-big-29nov.md and claude/play-beyond-4dec.md: the check of phase 2). It failed on the code before it.
     1. The dice holds every daily game of a language: with phase 2's English seeds (2,600+ daily games) the list stopped at
        DICE_MAX, 2000 in id order, so a quarter of the English daily games could never come up on the dice.
     2. scripts/frames.mjs looks at every listed game, daily or not (5 Dec 2026): it read the dice's list, daily games only since
        Beyond, so a game to play any time never got "Play here" from it.
   The look in a browser: the Q5 report in claude/play-beyond-4dec.md (a run of 20 games through My run, More to the end of a kind
   of 617, search among 2,800 names, the race's English tile, the wall's two numbers). */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, importGames } from "./lib.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

test("1. the dice holds every daily English game of the seeds (phase 2: more than 2000)", async () => {
  const e = env();
  const dir = path.join(ROOT, "seed");
  const games = [];
  for (const f of fs.readdirSync(dir).filter((x) => /^en(-e\d+)?\.json$/.test(x)).sort()) games.push(...JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")));
  for (let i = 0; i < games.length; i += 500) await importGames(e, games.slice(i, i + 500));
  const daily = games.filter((g) => g.daily !== 0).length;
  assert.ok(daily > 2000, daily + " daily English games in the seeds");
  const dice = (await get(e, "/api/en/dice")).json.games;
  assert.equal(dice.filter((p) => !p[0].startsWith("lg-")).length, daily, "every daily game, none left out (and Logicers' own English ones)");
  assert.equal(new Set(dice.map((p) => p[0])).size, dice.length, "each once");
});

test("2. scripts/frames.mjs looks at every listed game, daily or not, Logicers' own left out", async () => {
  const m = await import("../scripts/frames.mjs");
  assert.equal(typeof m.gamesToLook, "function");
  const e = env();
  await importGames(e, [
    { name: "Every day", url: "https://fr-daily.example.org/", lang: "en", kind: "words", line: "x", daily: 1 },
    { name: "Any time", url: "https://fr-any.example.org/", lang: "en", kind: "words", line: "x", daily: 0 },
  ]);
  const got = await m.gamesToLook(async (p) => (await get(e, p)).json);
  const urls = got.entries.map((x) => x.url);
  assert.ok(urls.includes("https://fr-daily.example.org/") && urls.includes("https://fr-any.example.org/"), "both, the one to play any time too");
  assert.ok(!urls.some((u) => /logicers\.com/.test(new URL(u).hostname)), "none of Logicers' own");
  assert.ok(got.langs.includes("en"));
});
