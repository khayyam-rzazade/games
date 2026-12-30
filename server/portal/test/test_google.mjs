/* Which game pages Google may show, 30 Dec 2026 (src/google.js; claude/search-console-4dec.md, "29 Dec: why"). Each test fails on the
   code before it (every listed game's page was open to Google).
     1. A page with nothing of its own says "noindex, follow" to Google alone, in the page and in the header; the page itself is as before.
     2. A text on how the game plays lets it in, by itself; taking the text off sends it out again.
     3. The pages in KEEP are in without a text; every name there is a slug, none twice.
     4. The sitemap: the pages that are in, and until OUT_UNTIL those that went out, with the day they did; later only those that are in. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { env, get, admin, importGames, seedGames, resetBrakes, setNow, A } from "./lib.mjs";
import { onGoogle, KEEP_N, OUT_DAY, OUT_UNTIL } from "../src/google.js";

const T0 = Date.UTC(2026, 11, 20, 12), DAY = 864e5;
const TEXT = "Each day has four short puzzles: a ranking, an odd one out, a guess at a number and a photo. Every puzzle takes three tries at most.";
async function setup(t) { setNow(t || T0); resetBrakes(); const e = env(); await importGames(e, seedGames("en", 3)); return e; }
const slugs = async (e) => (await e.DB.prepare("SELECT slug FROM games WHERE source = 'seed' ORDER BY slug").all()).results.map((x) => x.slug);
const how = (e, slug, text) => { resetBrakes(); return admin(e, "how", { key: A, games: [{ slug, how: text }] }); };
const says = async (e, slug) => { const r = await get(e, `/en/g/${slug}/?z=${Math.random()}`); return { status: r.status, meta: (/<meta name="googlebot" content="([^"]*)">/.exec(r.text) || [])[1] || null, robots: /<meta name="robots"/.test(r.text), head: r.headers.get("X-Robots-Tag"), text: r.text }; };
const OUT = { meta: "noindex, follow", head: "googlebot: noindex, follow" };

test("1. nothing of its own: out of Google alone; the page is as before", async () => {
  const e = await setup(), [a] = await slugs(e), p = await says(e, a);
  assert.equal(p.status, 200);
  assert.deepEqual({ meta: p.meta, head: p.head }, OUT); assert.equal(p.robots, false, "the other search engines may show it");
  assert.match(p.text, /class="btn btn-play"/); assert.match(p.text, /<link rel="canonical"/);
  for (const u of ["/", "/en/", "/en/words/", "/about/", "/playdle/", "/langs/"]) { const r = await get(e, u); assert.doesNotMatch(r.text, /name="googlebot"/, u); assert.equal(r.headers.get("X-Robots-Tag"), null, u); }
});
test("2. a text lets it in; without it, out again", async () => {
  const e = await setup(), [a, b] = await slugs(e);
  await how(e, a, TEXT);
  let p = await says(e, a); assert.deepEqual([p.meta, p.head], [null, null]);
  p = await says(e, b); assert.deepEqual({ meta: p.meta, head: p.head }, OUT);
  await how(e, a, ""); p = await says(e, a); assert.deepEqual({ meta: p.meta, head: p.head }, OUT);
});
test("3. KEEP: in without a text, by language; whole and without doubles", async () => {
  assert.ok(onGoogle({ lang: "en", slug: "krillion" }) && onGoogle({ lang: "de", slug: "krillion-auf-deutsch" }) && !onGoogle({ lang: "de", slug: "krillion" }) && !onGoogle(null));
  const src = fs.readFileSync(new URL("../src/google.js", import.meta.url), "utf8"), body = src.slice(src.indexOf("const KEEP = {"), src.indexOf("};"));
  const names = [...body.matchAll(/"([^"]+)"/g)].flatMap((m) => m[1].trim().split(/\s+/));
  assert.equal(names.length, KEEP_N, "none twice in a language"); assert.ok(names.every((n) => /^[a-z0-9-]{1,80}$/.test(n)));
});
test("4. the sitemap: in, and until OUT_UNTIL also out with that day; a game listed later and out is not in it", async () => {
  const e = await setup(), [a, b] = await slugs(e); await how(e, a, TEXT);
  const map = async () => (await get(e, "/en/sitemap.xml?z=" + Math.random())).text, day = (t, s) => (new RegExp(`/en/g/${s}/</loc><lastmod>([^<]+)<`).exec(t) || [])[1];
  setNow(Date.parse(OUT_DAY) + DAY);
  let t = await map(); assert.equal(day(t, a), "2026-12-20"); assert.equal(day(t, b), OUT_DAY);
  await importGames(e, seedGames("en", 1, "maps", "Late").map((g) => Object.assign(g, { checked: "2026-12-31" }))); const late = (await slugs(e)).find((s) => s.startsWith("late"));
  assert.ok(late); assert.equal(day(await map(), late), undefined);
  setNow(OUT_UNTIL + DAY); t = await map();
  assert.equal(day(t, a), "2026-12-20"); assert.equal(day(t, b), undefined); assert.match(t, /\/en\/words\//);
  setNow(T0);
});
