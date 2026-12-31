/* How a game plays, 22 Dec 2026 (claude/play-pages-22dec.md; src/how.js). Each test fails on the code before it (no src/how.js, no
   games.how, no /admin/how).
     1. What a text must be: 120 to 480 characters, whole sentences, no address; the description for Google: the line, then whole
        sentences of the text while they fit.
     2. POST /admin/how: the admin key only, by the game's slug in its language; sent again nothing changes, not its day either; "" takes
        it off; every refusal named; never Logicers' own games.
     3. The page: the text under the buttons, once, escaped; in the description, in the page's data; the sitemap's day and IndexNow follow;
        a page without a text is as before, and no list says it.
     4. scripts/how.mjs reads seed/how-<lang>-<n>.json, names each problem, sends; the import leaves these files out; the files in seed/
        are whole. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, admin, importGames, seedGames, resetBrakes, setNow, A, R, WEB } from "./lib.mjs";
import { HOW, howOk, descOf } from "../src/how.js";
import { indexNowUrls } from "../src/indexnow.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const T0 = Date.UTC(2026, 11, 23, 12), DAY = 864e5;
const TEXT = "Each day has four short puzzles: a ranking, an odd one out, a guess at a number & a photo. Every puzzle takes three tries at most. At the end you get one score for the day, and the next set comes at midnight.";
const unesc = (s) => String(s).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const desc = (t) => unesc((/<meta name="description" content="([^"]*)">/.exec(t) || [])[1]);
const vg = (t) => JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(t)[1])["@graph"].find((x) => x["@type"] === "VideoGame");
async function setup(n) { setNow(T0); resetBrakes(); const e = env(); await importGames(e, seedGames("en", n || 3)); return e; }
const one = async (e, slug) => (await e.DB.prepare("SELECT * FROM games WHERE lang = 'en' AND slug = ?").bind(slug).all()).results[0];
const how = async (e, games, key) => { resetBrakes(); return (await admin(e, "how", { key: key || A, games })).json; };

test("1. a text: 120 to 480 characters, whole sentences, no address; the description takes the line and the sentences that fit", () => {
  assert.deepEqual([HOW.min, HOW.max, HOW.desc], [120, 480, 155]);
  assert.equal(howOk("  " + TEXT + "\n").how, TEXT); assert.equal(howOk("").how, "");
  for (const [x, e] of [["Too short.", /shorter/], ["A".repeat(481) + ".", /longer/], [null, /not a text/], [TEXT.slice(0, -1), /whole sentences/], [TEXT[0].toLowerCase() + TEXT.slice(1), /whole sentences/],
    [TEXT + " See https://x.com.", /address/], [TEXT + " <b>Now</b>.", /address or a tag/]]) assert.match(howOk(x).e || "", e, String(x).slice(0, 30));
  assert.equal(descOf("Four short trivia puzzles each day", ""), "Four short trivia puzzles each day", "no text: as before");
  const d = descOf("Four short trivia puzzles each day", TEXT);
  assert.equal(d, "Four short trivia puzzles each day. Each day has four short puzzles: a ranking, an odd one out, a guess at a number & a photo.");
  assert.equal(descOf("Win by 3.5 points.", "It is 2.5 km long. " + TEXT), "Win by 3.5 points. It is 2.5 km long. Each day has four short puzzles: a ranking, an odd one out, a guess at a number & a photo.", "a point inside a number ends nothing");
  assert.ok([...descOf("x".repeat(60), "y".repeat(200) + ".")].length <= HOW.desc, "never half a sentence");
});
test("2. POST /admin/how: the admin key, by slug; again nothing changes; an empty text takes it off; each refusal named", async () => {
  const e = await setup(3), [a, b] = (await e.DB.prepare("SELECT slug FROM games WHERE source = 'seed' ORDER BY slug").all()).results.map((x) => x.slug);
  assert.equal((await how(e, [{ slug: a, how: TEXT }], R)).e, "admin_only"); assert.equal((await how(e, [{ slug: a, how: TEXT }], "no")).e, "key");
  const lg = (await e.DB.prepare("SELECT id, slug FROM games WHERE source = 'logicers' AND lang = 'en' LIMIT 1").all()).results[0];
  if (!lg.slug) await e.DB.prepare("UPDATE games SET slug = 'own-one' WHERE id = ?").bind(lg.id).run();
  const r = await how(e, [{ slug: a, how: TEXT }, { slug: b, how: "Short." }, { slug: "nowhere", how: TEXT }, { slug: a, how: TEXT }, { slug: a, how: TEXT, lang: "zz" }, { how: TEXT }, { slug: lg.slug || "own-one", how: TEXT }]);
  assert.deepEqual([r.set, r.same, r.skipped], [1, 0, [{ i: 1, e: "how" }, { i: 2, e: "nogame" }, { i: 3, e: "twice" }, { i: 4, e: "lang" }, { i: 5, e: "slug" }, { i: 6, e: "nogame" }]]);
  assert.deepEqual([(await one(e, a)).how, (await one(e, a)).how_at], [TEXT, T0]);
  setNow(T0 + DAY);
  assert.deepEqual(await how(e, [{ slug: a, how: TEXT }]), { ok: true, set: 0, same: 1, skipped: [] }); assert.equal((await one(e, a)).how_at, T0, "its day stays");
  await how(e, [{ slug: a, how: "" }]); assert.equal((await one(e, a)).how, null);
  assert.equal((await how(e, Array.from({ length: HOW.call + 1 }, () => ({ slug: a, how: TEXT })))).e, "big");
  setNow(T0);
});
test("3. the page: the text once under the buttons, in the description and the data; the sitemap's day and IndexNow follow; without one, as before", async () => {
  const e = await setup(3), [a, b] = (await e.DB.prepare("SELECT slug FROM games WHERE source = 'seed' ORDER BY slug").all()).results.map((x) => x.slug);
  const page = async (s) => (await get(e, `/en/g/${s}/?z=${Math.random()}`)).text, was = await page(a);
  assert.doesNotMatch(was, /game-how/);
  const line = (await one(e, a)).line;
  assert.equal(desc(was), line); assert.equal(vg(was).description, line);
  setNow(T0 + 9 * DAY); await how(e, [{ slug: a, how: TEXT }]);
  const t = await page(a);
  assert.equal(t.split('<p class="game-how">').length, 2);
  assert.ok(t.includes(`<p class="game-how">${TEXT.replace("&", "&amp;")}</p>\n<p class="by">`) && t.indexOf('class="by"') < t.indexOf('class="game-at"'), "under the facts, his name under it, above the address");
  assert.ok(t.indexOf('class="btn btn-play"') < t.indexOf("game-how"), "Play comes first");
  assert.ok(desc(t).startsWith(line) && desc(t).length > line.length && desc(t).length <= HOW.desc); assert.equal(vg(t).description, TEXT);
  assert.doesNotMatch(await page(b), /game-how/);
  const map = (await get(e, "/en/sitemap.xml")).text, day = (s) => new RegExp(`/en/g/${s}/</loc><lastmod>([^<]+)<`).exec(map)[1];
  assert.equal(day(a), "2027-01-01"); assert.equal(day(b), "2026-12-30", "one without a text shows the day it went out of Google (test_google)");
  const urls = await indexNowUrls(e, "https://play.logicers.com", T0 + 8 * DAY); assert.ok(urls.some((u) => u.endsWith(`/en/g/${a}/`)) && !urls.some((u) => u.endsWith(`/en/g/${b}/`)));
  assert.doesNotMatch((await get(e, "/api/en/games")).text, /four short puzzles/, "no list carries it");
  setNow(T0);
});
test("4. scripts/how.mjs: reads, names each problem, sends; the import leaves the files out; the files in seed/ are whole", async () => {
  const m = await import("../scripts/how.mjs"), { isGameSeed } = await import("../scripts/tags.mjs"), dir = fs.mkdtempSync(path.join(os.tmpdir(), "how-"));
  const e = await setup(3), [a, b] = (await e.DB.prepare("SELECT slug FROM games WHERE source = 'seed' ORDER BY slug").all()).results.map((x) => x.slug);
  const other = TEXT.replace("four short", "five short");
  fs.writeFileSync(path.join(dir, "how-en-1.json"), JSON.stringify([{ slug: a, how: TEXT }, { slug: "x-y", how: TEXT }, { slug: b, how: "no" }, { how: TEXT }]));
  fs.writeFileSync(path.join(dir, "how-en-2.json"), JSON.stringify([{ slug: a, how: other }, { slug: "nowhere", how: other }]));
  fs.writeFileSync(path.join(dir, "en.json"), "[]");
  const files = m.howFiles(dir); assert.deepEqual(files.map((f) => path.basename(f)), ["how-en-1.json", "how-en-2.json"]);
  const { entries, problems } = m.readHow(files);
  assert.deepEqual(entries.map((x) => [x.slug, x.lang]), [[a, "en"], ["nowhere", "en"]]); assert.equal(problems.length, 4, problems.join("\n"));
  assert.ok(problems.some((p) => /the same text as how-en-1\.json #1/.test(p)) && problems.some((p) => /shorter/.test(p)) && problems.some((p) => /no slug/.test(p)) && problems.some((p) => /also in/.test(p)));
  WEB.set("https://how.example/admin/how", async (href, init) => { const r = await admin(e, "how", JSON.parse(init.body)); return new Response(r.text, { status: r.status }); });
  resetBrakes();
  assert.deepEqual(await m.send(entries, "https://how.example/", A), { sent: 2, set: 1, same: 0, skipped: [{ slug: "nowhere", e: "nogame" }] });
  assert.equal((await one(e, a)).how, TEXT);
  assert.equal(isGameSeed("how-en-1.json"), false); assert.equal(isGameSeed("en-e1.json"), true);
  fs.rmSync(dir, { recursive: true, force: true });
  const real = m.readHow(m.howFiles(path.join(ROOT, "seed")));
  assert.deepEqual(real.problems, [], "every text in seed/ is whole");
  for (const x of real.entries) assert.doesNotMatch(x.how, /\b(addictive|exciting|perfect for|dive into|test your|challenge yourself|whether you)/i, x.slug + ": plain words");
});
