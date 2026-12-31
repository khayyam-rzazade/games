/* Guides and "Who makes this", 30 Dec 2026 (src/guides.js; pages.js pageGuide, pageAbout). Each test fails on the code before it.
     1. The guides' own words: short, whole, no game twice, a real day.
     2. /en/guide/krillion/: only the games listed today, under their names on Play; in Google; in the English sitemap; other languages 404.
     3. A game of a guide links to it from its page; another game does not, nor the same slug in another language.
     4. About says who makes it: the name, the photo, the way to thekhayyam.com, and that Claude writes the words. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { env, get, importGames, seedGames, resetBrakes } from "./lib.mjs";
import { GUIDES, guideSlugs, guideOf } from "../src/guides.js";

const named = (names, lang) => names.map((n, i) => Object.assign(seedGames(lang || "en", 1, "knowledge", "G" + i)[0], { name: n }));
test("1. the guides' words", () => {
  for (const g of GUIDES) {
    const s = guideSlugs(g); assert.equal(new Set(s).size, s.length, g.id + ": no game twice");
    assert.match(g.day, /^\d{4}-\d\d-\d\d$/); assert.ok(g.desc.length <= 160 && g.title.length <= 60, g.id);
    for (const r of g.groups.flatMap((x) => x.rows)) { assert.ok(r.line.length <= 100 && /[.!?]$/.test(r.line), r.slug + ": " + r.line); assert.ok(r.tags.length >= 1 && r.tags.length <= 3 && r.tags.every((t) => t.length <= 30), r.slug); }
    assert.ok(!/[\u2014;]|unlock|dive into|discover|delve/i.test(JSON.stringify(g)), "plain words");
  }
});
test("2. the page: the games listed today, no other; open to Google; in the sitemap", async () => {
  resetBrakes(); const e = env();
  assert.equal((await get(e, "/en/guide/krillion/")).status, 404, "none of its games listed: no page");
  await importGames(e, named(["Wormillion", "Noillirk", "Something Else"]));
  const r = await get(e, "/en/guide/krillion/?z=1");
  assert.equal(r.status, 200); assert.doesNotMatch(r.text, /noindex/); assert.equal(r.headers.get("X-Robots-Tag"), null);
  assert.equal((r.text.match(/class="gd-t"/g) || []).length, 2);
  assert.match(r.text, /<a class="tile-name" href="\/en\/g\/wormillion\/" dir="auto">Wormillion<\/a>/); assert.match(r.text, /A wrong answer costs nothing\.<\/p><p class="gd-t">10 questions · 30 seconds<\/p>/); assert.doesNotMatch(r.text, /Something Else|Footbillion/);
  assert.equal((r.text.match(/class="gd-h"/g) || []).length, 2, "a heading with no game left is not shown");
  assert.match(r.text, /<link rel="canonical" href="https:\/\/play\.logicers\.com\/en\/guide\/krillion\/">/);
  assert.match((await get(e, "/en/sitemap.xml?z=2")).text, /\/en\/guide\/krillion\/<\/loc><lastmod>2026-12-29</);
  assert.equal((await get(e, "/en/guide/nothing/")).status, 404); assert.equal((await get(e, "/en/guide/")).status, 404);
  await importGames(e, seedGames("de", 1)); assert.equal((await get(e, "/de/guide/krillion/")).status, 404);
  assert.doesNotMatch((await get(e, "/de/sitemap.xml")).text, /guide/);
});
test("3. from a game's page to its guide", async () => {
  resetBrakes(); const e = env(); await importGames(e, named(["Wormillion", "Something Else"]).concat(named(["Wormillion"], "de").map((g) => Object.assign(g, { url: "https://de.example.org/w/" }))));
  assert.match((await get(e, "/en/g/wormillion/")).text, /<a class="btn game-guide-a" href="\/en\/guide\/krillion\/">Games like Krillion, compared<\/a>/);
  assert.doesNotMatch((await get(e, "/en/g/something-else/")).text, /game-guide/); assert.doesNotMatch((await get(e, "/de/g/wormillion/")).text, /game-guide/);
  assert.equal(guideOf("en", "nothing"), null);
});
test("4. About: who makes this", async () => {
  const t = (await get(env(), "/about/")).text;
  assert.match(t, /I'm Khayyam Rzazade/); assert.match(t, /<img src="\/a\/khayyam\.v2\.jpg" alt="Khayyam Rzazade"/); assert.match(t, /href="\/khayyam\/"/);
  assert.match(t, /we open the game first, then we write/); assert.match(t, /"@type":"Person","@id":"[^"]+","name":"Khayyam Rzazade"/);
  assert.ok(fs.existsSync(new URL("../../../portal/a/khayyam.v2.jpg", import.meta.url)));
});
