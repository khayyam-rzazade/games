/* Chat Small, 22 Dec 2026 (claude/play-next-22dec.md). Each test fails on the code before it.
     1. Other comes last: on a language's page, in the search, in today's run, in the pool of the game of the day; the others keep their order.
     2. The share picture of the home, the language, kind and topic pages: one for all, 1200 x 630, under 150 KB, a large card.
     3. Small faults of the look: the home's Add a game at the head's edge; no tap colour on the "?"; the game page's row of buttons. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, admin, importGames, seedGames, resetBrakes, setNow, A, SITE } from "./lib.mjs";
import { KINDS } from "../src/db.js";
import { kindOrder, pageOrder, gotdPool, runOf, GOTD_POOL, ASSET, SHARE } from "../src/pages.js";

const REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (p) => fs.readFileSync(path.join(REPO, p), "utf8");
const T0 = Date.UTC(2026, 11, 22, 9);
const byKind = (o) => Object.fromEntries(KINDS.map((k) => [k, Array.from({ length: o[k] || 0 }, (_, i) => ({ id: k + i, slug: k + i, name: k + " " + i, kind: k, lang: "es", status: "listed", source: "seed",
  url: `https://${k}${i}.example.org/`, frame: 1, frame_off: 0 }))]));
/* a language with 9 Other, 5 Maps, 4 Words and 4 Music: Other holds the most */
async function setup() {
  setNow(T0); resetBrakes();
  const e = env();
  for (const [k, n] of [["other", 9], ["maps", 5], ["words", 4], ["music", 4]]) await importGames(e, seedGames("es", n, k, k[0].toUpperCase() + k.slice(1)));
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();
  return e;
}
const rowsOn = (t) => [...t.matchAll(/<section class="row row-kind" id="k-([a-z]+)"/g)].map((m) => m[1]);

/* ==== 1. Other last ==== */
test("1. kindOrder: by how many a kind holds, ties in the fixed order, and Other last however many it holds", () => {
  assert.deepEqual(kindOrder(byKind({ other: 646, words: 646, knowledge: 517, maps: 290, numbers: 264, screen: 259, sport: 231, music: 109 })),
    ["words", "knowledge", "maps", "numbers", "screen", "sport", "music", "other"], "/en/ on 22 Dec 2026, where Other stood first");
  assert.deepEqual(kindOrder(byKind({ other: 9, maps: 5, words: 4, music: 4 })), ["maps", "words", "music", "other"], "the others keep their order");
  assert.deepEqual(kindOrder(byKind({ other: 1, sport: 3 })), ["sport", "other"], "where it held the fewest nothing changes");
  assert.deepEqual(kindOrder(byKind({ other: 2 })), ["other"], "alone it still shows");
  assert.deepEqual(kindOrder(byKind({})), []);
});
test("1. a language's page, its 404 and the search: Other's row and Other's games last", async () => {
  const e = await setup(), t = (await get(e, "/es/")).text;
  assert.deepEqual(rowsOn(t), ["maps", "words", "music", "other"]);
  assert.deepEqual(rowsOn((await get(e, "/es/nothing-here/")).text), ["maps", "words", "music", "other"], "nothing here, with the language's rows");
  const names = (await get(e, "/api/es/names")).json.games.filter((x) => !String(x[1]).startsWith("https")).map((x) => x[4]);
  assert.equal(names.length, 22);
  assert.deepEqual([...new Set(names)], ["maps", "words", "music", "other"], "the search gives them in the page's order");
  assert.equal(names.indexOf("other"), 13, "all of the others before the first of Other's");
});
test("1. today's run and the 30 games the game of the day is drawn from: Other only after the kinds", () => {
  const d = { lang: "es", byKind: byKind({ other: 40, words: 20, maps: 14, music: 3 }), lgRow: [] };
  assert.deepEqual([...new Set(pageOrder(d.byKind).map((g) => g.kind))], ["words", "maps", "music", "other"]);
  assert.deepEqual(runOf(d, null).map((g) => g.kind), ["words", "maps", "music", "other"], "one of each kind, Other's last");
  const pool = gotdPool(d);
  assert.equal(pool.length, GOTD_POOL);
  assert.deepEqual(KINDS.map((k) => pool.filter((g) => g.kind === k).length), [12, 0, 12, 0, 3, 0, 0, 3], "12 of Words, 12 of Maps, the 3 of Music, and only then Other's");
});

/* ==== 2. the share picture ==== */
/* a JPEG's width and height, from its frame header; the other segments (the Content Credentials label among them) are stepped over */
function jpegSize(b) {
  assert.equal(b.readUInt16BE(0), 0xFFD8, "a JPEG");
  for (let i = 2; i < b.length;) {
    assert.equal(b[i], 0xFF);
    const m = b[i + 1], n = b.readUInt16BE(i + 2);
    if (m >= 0xC0 && m <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(m)) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
    i += 2 + n;
  }
}
const metas = (t) => Object.fromEntries([...t.matchAll(/<meta (?:property|name)="((?:og:image|twitter:)[^"]*)" content="([^"]*)">/g)].map((m) => [m[1], m[2]]));
test("2. the share picture: 1200 x 630, under 150 KB, and one for the home, the language, the kind (every page of it) and the topic pages, a large card on X", async () => {
  const b = fs.readFileSync(path.join(REPO, "portal/a/share.jpg"));
  assert.deepEqual(jpegSize(b), { w: 1200, h: 630 }); assert.deepEqual(SHARE, { w: 1200, h: 630 });
  assert.ok(b.length < 150 * 1024, "under 150 KB: " + b.length);
  const e = await setup(), u = SITE + ASSET.share;
  assert.match(ASSET.share, /^\/a\/share\.jpg\?v=[0-9a-f]{10}$/);
  await importGames(e, seedGames("es", 61, "sport", "Sport"));
  const an = seedGames("en", 12, "words", "An");
  await importGames(e, an);
  const r = await admin(e, "tags", { key: A, games: an.map((g) => ({ url: g.url, tags: ["anime"] })) }); assert.ok(r.json.ok, r.text);
  const want = { "og:image": u, "og:image:type": "image/jpeg", "og:image:width": "1200", "og:image:height": "630", "og:image:alt": "Play Logicers", "twitter:image": u, "twitter:card": "summary_large_image" };
  for (const p of ["/", "/es/", "/en/", "/es/maps/", "/es/sport/", "/es/sport/2/", "/en/anime/"]) {
    const x = await get(e, p);
    assert.equal(x.status, 200, p); assert.deepEqual(metas(x.text), want, p);
    assert.equal((x.text.match(/property="og:image"/g) || []).length, 1, p + ": one");
  }
  /* a game's page keeps its own (its logo), and without one it has none, as before; so has a page that is not there */
  const g = await e.DB.prepare("SELECT * FROM games WHERE name = 'Maps es 1'").first();
  assert.deepEqual(metas((await get(e, `/es/g/${g.slug}/`)).text), { "twitter:card": "summary" });
  await e.DB.prepare("UPDATE games SET pic = '0123456789abcdef.png' WHERE id = ?").bind(g.id).run();
  assert.deepEqual(metas((await get(e, `/es/g/${g.slug}/`)).text), { "og:image": `${SITE}/p/${g.id}/0123456789abcdef.png`, "twitter:card": "summary" });
  assert.deepEqual(metas((await get(e, "/es/nothing-here/")).text), { "twitter:card": "summary" });
});

/* ==== 3. small faults (the look in a browser: portal/tests/check.py, sections 20 and 26) ==== */
test("3. the home's head has two columns at every width; the ? has no tap colour; the game page's small buttons are equal circles and the row may wrap", () => {
  const css = read("portal/a/portal.css"), wall = [...css.matchAll(/^\.top-wall \{([^}]*)\}/gm)].map((m) => m[1]);
  assert.match(wall.at(-1), /grid-template-columns: minmax\(0, 1fr\) auto; grid-template-areas: "brand add";/, "the last word on the head, after the rule for a computer: no empty third column");
  assert.match(css, /\.q-b \{[^}]*-webkit-tap-highlight-color: transparent;/);
  assert.match(css, /\.game-acts \{ display: flex; flex-wrap: wrap; gap: 12px; \}/);
  assert.match(css, /\.game-acts:has\(> \.game-sp:not\(\[hidden\]\)\) \.game-star, \.game-acts:has\(> \.game-sp:not\(\[hidden\]\)\) \.game-sp, \.game-acts:has\(> \.game-sp:not\(\[hidden\]\)\) \.btn-site \{ inline-size: 48px; block-size: 48px; \}/);
});
