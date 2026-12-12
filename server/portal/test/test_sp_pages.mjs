/* Chat Lists, 7 Dec 2026 (claude/play-lists-6dec.md): the pages of a list, its embed, its QR code, featuring, the queue and the
   words. Every test fails on the code before this chat (no src/spaces.js, no /s/ pages, no filter Lists, no sp.* words).
     1. the list's page /s/<code>/: "{name} · {page name}", its canonical, noindex (meta and header) unless featured, never kept by
        the edge; every word a person wrote shown as text; the games as Play's tiles in the maker's order; Play; the page's data
     2. the embed's headers: any site may frame it (frame-ancestors *, no X-Frame-Options), noindex, no script, one link to the list
        in a new tab; nothing counted; hidden 410, none 404
     3. the QR code /s/<code>/qr.svg: an SVG whose modules, read back here by a decoder of this file's own, say the list's link, with
        error correction that checks; drawn without asking the database
     4. featured: on its language's page, in its language's sitemap, indexed; not when hidden or not featured
     5. the queue: the filter Lists and its count; the review key closes cards, only the admin key hides, shows, features, deletes;
        the queue page draws the cards
     6. the words: the 12 sp.* of en.json at its end, in the plan's English; a file holding any holds all 12 at its end, in order,
        within the plan's lengths; About's paragraph; the README's contract names every call and every error key */
import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, call, importGames, seedGames, admin, A, R, one, rows, resetBrakes, setNow, device, SITE } from "./lib.mjs";
import { WORDS } from "../src/words.js";
import * as PAGES from "../src/pages.js";
const SP = await import("../src/spaces.js").catch(() => ({}));

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const THU = Date.UTC(2026, 10, 19, 9, 0);
const secret = () => crypto.randomBytes(24).toString("base64url");
const post = (e, p, b, o) => call(e, "POST", "/api/sp/" + p, b, o);
const unesc = (s) => String(s).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const title = (t) => unesc((/<title>([^<]*)<\/title>/.exec(t) || [])[1]);
const dataOf = (t) => JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec(t)[1]);
async function fresh() {
  const e = env();
  resetBrakes();
  setNow(THU);
  await importGames(e, seedGames("en", 4, "words", "Pg").concat(seedGames("es", 2, "maps", "Pg")));
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();   // they play inside Play: only such a game goes into a list (chat Playlist)
  const ids = (await rows(e, "SELECT id FROM games WHERE source = 'seed' ORDER BY lang, name")).map((r) => r.id);
  return { e, en: ids.slice(0, 4), es: ids.slice(4) };
}
async function make(e, b) {
  const key = secret();
  const r = await post(e, "make", Object.assign({ key, lang: "en", name: "Class 5B" }, b));
  assert.ok(r.json && r.json.ok, r.text);
  return { code: r.json.code, key };
}

test("1. the list's page: title, canonical, noindex unless featured, text only, the games in the maker's order, Play, its data", async () => {
  const { e, en, es } = await fresh();
  const { code } = await make(e, { name: "<b>Tom & Jerry's</b>", line: "\"Quotes\" <i>here</i>", maker: "Ms <A>", games: [en[2], es[1], en[0]] });
  const p = await get(e, "/s/" + code + "/");
  assert.equal(p.status, 200);
  assert.equal(title(p.text), "<b>Tom & Jerry's</b> · Play English");
  assert.match(p.text, new RegExp(`<link rel="canonical" href="${SITE}/s/${code}/">`));
  assert.match(p.text, /<meta name="robots" content="noindex">/); assert.equal(p.headers.get("X-Robots-Tag"), "noindex");
  assert.ok(!/<b>Tom|<i>here|<A>/.test(p.text.replace(/<script[\s\S]*?<\/script>/g, "")), "a person's words are text, never markup");
  assert.match(p.text, /<span class="space-name" dir="auto">&lt;b&gt;Tom &amp; Jerry&#39;s&lt;\/b&gt;<\/span>/);
  assert.match(p.text, /<p class="space-by" dir="auto">Ms &lt;A&gt;<\/p>/);
  assert.equal(p.headers.get("Content-Security-Policy"), PAGES.CSP_PUBLIC, "frame-ancestors 'none': the page itself is never framed");
  assert.doesNotMatch(p.headers.get("Cache-Control"), /s-maxage/, "never kept by the edge: an edit is live at once");
  assert.match(p.text, /<body class="pl pl-kind pl-space /);
  const tiles = [...p.text.split('<ul class="tiles tiles-all"')[1].split("</ul>")[0].matchAll(/<li class="tile [^"]*" data-game="([^"]+)"[^>]*><a class="tile-a" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
  const slug = async (id) => (await one(e, "SELECT lang, slug FROM games WHERE id = ?", id));
  assert.deepEqual(tiles.map((x) => x[0]), [en[2], es[1], en[0]], "the maker's order");
  const s1 = await slug(es[1]);
  assert.equal(tiles[1][1], `/${s1.lang}/g/${s1.slug}/`, "a game of another language goes to its own page");
  assert.match(p.text, /<a class="btn btn-play" id="sp-play" [^>]*data-hit data-game="[^"]+"><svg[^>]*><use href="[^"]+#i-play"><\/use><\/svg><span>Play<\/span><\/a>/);
  /* chat Look: each action a real button (Save a round one, the others pills with an icon and a word), drawn hidden for space.js */
  for (const k of ["save", "share", "join", "leave", "report", "edit", "embed", "delete"]) assert.match(p.text, new RegExp(`<button class="[^"]*" type="button" data-sp="${k}"[^>]* hidden>`), k);
  assert.match(p.text, new RegExp(`<img src="/s/${code}/qr.svg" alt="${SITE}/s/${code}/"`));
  const d = dataOf(p.text);
  assert.equal(d.page, "space"); assert.equal(d.lang, "en");
  assert.deepEqual(d.space, { code, lang: "en", join: 1, results: 0, featured: 0, games: [en[2], es[1], en[0]] });
  assert.equal(d.share, SITE + "/s/" + code + "/"); assert.equal(d.qr, "/s/" + code + "/qr.svg");
  assert.equal(d.embed, `<iframe src="${SITE}/s/${code}/embed/" title="&lt;b&gt;Tom &amp; Jerry's&lt;/b&gt;" width="360" height="280" loading="lazy" style="border:0;max-width:100%"></iframe>\n<p><a href="${SITE}/s/${code}/">&lt;b&gt;Tom &amp; Jerry's&lt;/b&gt;</a></p>`, "the code to copy: the name escaped");
  for (const k of SP.SP_WORDS) assert.equal(d.words[k], WORDS.en[k], k + " rides in the page's data");
  for (const k of ["claim.copy", "claim.copied", "maker.e_blocked"]) assert.ok(d.words[k], k + ": Copy, Copied and the blocklist's sentence, words Play has");
  assert.ok(!d.words["claim.h"] && !d.words["mail.on"], "no other claim or mail words");
  /* in another language, its words; featured: indexed */
  const es1 = await make(e, { lang: "es", name: "Mi lista", games: [es[0]] });
  const pe = await get(e, "/s/" + es1.code + "/");
  assert.match(pe.text, /<html lang="es" dir="ltr">/); assert.equal(title(pe.text), "Mi lista · Play Español");
  await admin(e, "space", { key: A, code: es1.code, action: "feature" });
  const pf = await get(e, "/s/" + es1.code + "/");
  assert.doesNotMatch(pf.text, /<meta name="robots"/); assert.equal(pf.headers.get("X-Robots-Tag"), null, "featured: indexed");
  assert.equal(dataOf(pf.text).space.featured, 1);
  assert.equal((await get(e, "/s/" + code)).headers.get("Location"), SITE + "/s/" + code + "/", "no slash: 301 to it");
  assert.equal((await get(e, "/s/" + code + "/other/")).status, 404);
});

test("2. the embed: framed by any site, noindex, no script, one link to the list in a new tab; nothing counted; hidden 410, none 404", async () => {
  const { e, en, es } = await fresh();
  const { code } = await make(e, { name: "Fun & <games>", games: [en[1], es[0], en[3]] });
  const counts = async () => JSON.stringify([await rows(e, "SELECT * FROM counts"), await rows(e, "SELECT * FROM views"), await rows(e, "SELECT * FROM seen"), await rows(e, "SELECT hits FROM games ORDER BY id")]);
  const before = await counts();
  const r = await get(e, "/s/" + code + "/embed/");
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("Content-Security-Policy"), "default-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors *");
  assert.equal(r.headers.get("X-Frame-Options"), null, "no X-Frame-Options: any site may show it");
  assert.equal(r.headers.get("X-Robots-Tag"), "noindex");
  assert.match(r.headers.get("Content-Type"), /^text\/html; charset=utf-8$/);
  assert.equal(r.headers.get("X-Content-Type-Options"), "nosniff");
  assert.doesNotMatch(r.text, /<script/i, "no script");
  assert.match(r.text, /<meta name="robots" content="noindex">/);
  const links = [...r.text.matchAll(/<a [^>]*>/g)].map((m) => m[0]);
  assert.deepEqual(links, [`<a class="main emb" href="${SITE}/s/${code}/" target="_blank" rel="noopener">`], "one link, to the list on Play, in a new tab");
  assert.match(r.text, /<h1 class="kind-h emb-name"><span dir="auto">Fun &amp; &lt;games&gt;<\/span><\/h1>/);
  assert.equal([...r.text.matchAll(/<li class="tile t\d+ is-0 emb-coin"><span class="tile-a">/g)].length, 3, "its coins, as Play's tiles");
  assert.equal(await counts(), before, "nothing counted");
  await admin(e, "space", { key: A, code, action: "hide" });
  const h = await get(e, "/s/" + code + "/embed/");
  assert.equal(h.status, 410); assert.equal(h.headers.get("Content-Security-Policy"), SP.CSP_EMBED); assert.doesNotMatch(h.text, /Fun &amp;/);
  assert.equal((await get(e, "/s/" + SP.newCode() + "/embed/")).status, 404);
  assert.equal((await get(e, "/s/" + code + "/embed")).status, 301, "no slash: to it");
});

/* ---- a QR decoder of this file's own (version 3 and one block, which a list's link takes), so the test does not trust the encoder:
   the format bits (with their BCH check), the mask, the codewords read in the standard's zigzag, the error correction checked by
   its syndromes, then byte mode ---- */
const EXP = new Array(512), LOG = new Array(256);
{ let x = 1; for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; } for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; }
const gmul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
function readQr(svg) {
  const n = +/viewBox="0 0 (\d+) \1"/.exec(svg)[1], size = n - 8;
  const dark = new Set([...svg.matchAll(/M(\d+) (\d+)h1v1h-1z/g)].map((m) => (+m[1] - 4) + "," + (+m[2] - 4)));
  const at = (x, y) => dark.has(x + "," + y);
  assert.equal(size, 29, "version 3");
  let f = 0;
  const fpos = [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]];
  fpos.forEach(([x, y], i) => { if (at(x, y)) f |= 1 << i; });
  let g = 0;
  for (let i = 0; i < 8; i++) if (at(size - 1 - i, 8)) g |= 1 << i;
  for (let i = 8; i < 15; i++) if (at(8, size - 15 + i)) g |= 1 << i;
  assert.equal(f, g, "the two copies of the format agree");
  const v = f ^ 0x5412, data5 = v >> 10;
  let rem = data5; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  assert.equal(((data5 << 10) | rem), v, "the format's BCH code checks");
  assert.equal(data5 >> 3, 0, "error correction M");
  const mask = data5 & 7;
  const fn = (x, y) => (x <= 8 && y <= 8) || (x >= size - 8 && y <= 8) || (x <= 8 && y >= size - 8) || x === 6 || y === 6 || (Math.abs(x - 22) <= 2 && Math.abs(y - 22) <= 2);
  const M = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
    (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0, (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0][mask];
  const bits = [];
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let k = 0; k < size; k++) for (let j = 0; j < 2; j++) {
      const x = right - j, y = ((right + 1) & 2) === 0 ? size - 1 - k : k;
      if (!fn(x, y)) bits.push(at(x, y) !== M(x, y) ? 1 : 0);
    }
  }
  const words = [];
  for (let i = 0; i + 8 <= bits.length && words.length < 70; i += 8) words.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
  assert.equal(words.length, 70, "70 codewords: 44 of data, 26 of error correction");
  for (let j = 0; j < 26; j++) { let s = 0; for (const w of words) s = gmul(s, EXP[j]) ^ w; assert.equal(s, 0, "syndrome " + j); }
  const rd = (from, n) => words.slice(0, 44).reduce((acc, w) => acc.concat([...w.toString(2).padStart(8, "0")].map(Number)), []).slice(from, from + n).reduce((a, b) => (a << 1) | b, 0);
  assert.equal(rd(0, 4), 4, "byte mode");
  const len = rd(4, 8), out = [];
  for (let i = 0; i < len; i++) out.push(rd(12 + 8 * i, 8));
  return new TextDecoder().decode(new Uint8Array(out));
}

test("3. the QR code: an SVG of the list's link that reads back, error correction checked; the database not asked", async () => {
  const { e, en } = await fresh();
  const { code } = await make(e, { games: [en[0]] });
  e.DB.reset();
  const r = await get(e, "/s/" + code + "/qr.svg");
  assert.equal(e.DB.calls, 0, "drawn from the code alone");
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("Content-Type"), "image/svg+xml; charset=utf-8");
  assert.equal(r.headers.get("Content-Security-Policy"), "default-src 'none'; sandbox");
  assert.equal(r.headers.get("X-Content-Type-Options"), "nosniff");
  assert.match(r.headers.get("Cache-Control"), /max-age=86400/);
  assert.doesNotMatch(r.text, /<script|on[a-z]+=/i);
  assert.equal(readQr(r.text), SITE + "/s/" + code + "/");
  for (let i = 0; i < 20; i++) { const c = SP.newCode(); assert.equal(readQr((await get(e, "/s/" + c + "/qr.svg")).text), SITE + "/s/" + c + "/", c); }
  assert.equal((await get(e, "/s/not-a-code/qr.svg")).status, 404, "a code of the wrong shape: 404");
});

test("4. featured: on its language's page, in its sitemap, indexed; not when hidden, not when not featured", async () => {
  const { e, en, es } = await fresh();
  const a = await make(e, { name: "Best of English", games: [en[1], en[0]] }), b = await make(e, { name: "Not featured", games: [en[2]] });
  const c = await make(e, { lang: "es", name: "Lo mejor", games: [es[0]] });
  for (const x of [a, c]) assert.equal((await admin(e, "space", { key: A, code: x.code, action: "feature" })).json.card.featured, 1);
  const en1 = await get(e, "/en/");
  const row = /<section class="row row-spaces" aria-labelledby="h-spaces">[\s\S]*?<\/section>/.exec(en1.text);
  assert.ok(row, "a row of lists on the English page");
  assert.match(row[0], /<span class="row-t">Lists<\/span>/);
  assert.match(row[0], new RegExp(`<li class="tile t\\d+ is-0 space-tile"><a class="tile-a space-a" href="/s/${a.code}/">`)); assert.match(row[0], /<a class="tile-name space-t" href="[^"]+" tabindex="-1" aria-hidden="true" dir="auto">Best of English<\/a>/);
  assert.doesNotMatch(row[0], /Not featured|Lo mejor/, "only the featured lists of this language");
  assert.ok(en1.text.indexOf('id="row-mine"') < en1.text.indexOf("row-spaces") && en1.text.indexOf("row-spaces") < en1.text.indexOf("row-lg"), "under Yours, before From Logicers (chat Look)");
  const map = await get(e, "/en/sitemap.xml");
  assert.match(map.text, new RegExp(`<loc>${SITE}/s/${a.code}/</loc><lastmod>2026-11-19</lastmod>`));
  assert.doesNotMatch(map.text, new RegExp(b.code + "|" + c.code));
  assert.match((await get(e, "/es/sitemap.xml")).text, new RegExp(`/s/${c.code}/`));
  await admin(e, "space", { key: A, code: a.code, action: "hide" });
  /* chat Look: the row stays on every language's page (its head and New list), with no tile of a hidden or unfeatured list */
  assert.doesNotMatch((await get(e, "/en/")).text, new RegExp("/s/" + a.code + "/"), "hidden: off the page");
  assert.doesNotMatch((await get(e, "/en/sitemap.xml")).text, new RegExp(a.code), "and out of the sitemap");
  await admin(e, "space", { key: A, code: a.code, action: "show" });
  await admin(e, "space", { key: A, code: a.code, action: "unfeature" });
  assert.doesNotMatch((await get(e, "/en/")).text, /space-tile/, "no featured list: no tile in the row");
  assert.equal((await get(e, "/s/" + a.code + "/")).headers.get("X-Robots-Tag"), "noindex");
});

test("5. the queue: the filter Lists; the review key closes, the admin key hides, shows, features and deletes; the page draws the cards", async () => {
  const { e, en } = await fresh();
  const a = await make(e, { name: "First", line: "Its line", games: [en[0]] });
  const b = await make(e, { name: "Second", games: [en[1]] });
  await post(e, "report", { code: b.code }); await post(e, "report", { code: b.code });
  const q = await admin(e, "queue", { key: A, filter: "lists" });
  assert.equal(q.json.ok, true); assert.equal(q.json.open.lists, 2);
  assert.deepEqual(q.json.cards.map((x) => [x.code, x.name, x.rows.map((r) => r.text)]), [[a.code, "First", ["made: First | Its line"]], [b.code, "Second", ["made: Second", "report"]]],
    "oldest card first; one report card however many reports");
  assert.deepEqual(Object.keys(q.json.cards[0]).sort(), ["code", "edited", "featured", "games", "join", "lang", "line", "made", "maker", "members", "opened", "page", "rows", "space", "state", "name"].sort());
  assert.equal((await admin(e, "queue", { key: R, filter: "lists" })).json.cards.length, 2, "the review key sees them");
  for (const action of ["hide", "show", "feature", "unfeature", "delete"]) {
    const r = await admin(e, "space", { key: R, code: a.code, action });
    assert.equal(r.status, 403, action); assert.equal(r.json.e, "admin_only", action);
  }
  const done = await admin(e, "space", { key: R, code: a.code, action: "done" });
  assert.deepEqual([done.json.role, done.json.card.rows], ["review", []]);
  assert.equal((await admin(e, "space", { key: "wrong", code: a.code, action: "done" })).json.e, "key");
  assert.equal((await admin(e, "space", { key: A, code: a.code, action: "list" })).json.e, "action");
  assert.equal((await admin(e, "space", { key: A, code: SP.newCode(), action: "done" })).json.e, "gone");
  const q2 = await admin(e, "queue", { key: A, filter: "lists" });
  assert.equal(q2.json.open.lists, 1); assert.deepEqual(q2.json.cards.map((x) => x.code), [b.code], "a closed card leaves the filter");
  /* an edit of its words opens a card again */
  await post(e, "edit", { code: a.code, key: a.key, line: "A new line" });
  assert.deepEqual((await admin(e, "queue", { key: A, filter: "lists" })).json.cards.map((x) => x.code), [b.code, a.code], "by its oldest open card");
  const hid = await admin(e, "space", { key: A, code: b.code, action: "hide" });
  assert.deepEqual([hid.json.card.state, hid.json.card.rows.length], ["hidden", 0], "hidden, its cards closed");
  assert.equal((await get(e, "/s/" + b.code + "/")).status, 410);
  assert.deepEqual((await admin(e, "queue", { key: A, filter: "lists" })).json.cards.map((x) => [x.code, x.state]), [[a.code, "live"], [b.code, "hidden"]], "a hidden list stays findable");
  assert.equal((await admin(e, "space", { key: A, code: b.code, action: "show" })).json.card.state, "live");
  assert.equal((await get(e, "/s/" + b.code + "/")).status, 200);
  assert.deepEqual((await admin(e, "space", { key: A, code: b.code, action: "delete" })).json, { ok: true, deleted: b.code });
  assert.equal((await get(e, "/s/" + b.code + "/")).status, 404);
  /* the queue page: the filter, and the script that draws a list's card */
  const page = await get(e, "/admin/");
  assert.match(page.text, /<button class="admin-filter" type="button" data-filter="lists" aria-pressed="false">Lists<span class="admin-filter-n"><\/span><\/button>/);
  const js = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "admin.js"), "utf8");
  assert.match(js, /if \(c\.space\) return spaceCard\(c\);/); assert.match(js, /post\("\/admin\/space", \{ key: key, code: c\.code, action: action \}\)/);
  for (const w of ["Hide", "Show again", "Feature", "Unfeature", "Delete", "Done"]) assert.ok(js.includes('"' + w + '"'), w);
});

test("6. the words: 12 sp.* at the end of en.json; any file holding one holds all 12 at its end, within the lengths; About; the README's contract", () => {
  const en = WORDS.en;
  assert.deepEqual(SP.SP_WORDS, ["sp.lists", "sp.new", "sp.name", "sp.join", "sp.leave", "sp.share", "sp.delete", "sp.embed", "sp.keep", "sp.taken", "sp.full", "sp.paste"]);
  assert.deepEqual(Object.keys(en).slice(-12), SP.SP_WORDS, "after en.json's last key, in the plan's order");
  assert.deepEqual(SP.SP_WORDS.map((k) => en[k]), ["Lists", "New list", "Name of the list", "Join", "Leave", "Share", "Delete", "Embed",
    "Keep this link. It opens your list for editing.", "This name is taken.", "It's full.", "Paste your result"], "the plan's English");
  assert.equal(Object.keys(en).filter((k) => k.startsWith("sp.")).length, 12, "no other new word");
  assert.deepEqual(SP.SP_WORD_MAX, { "sp.lists": 12, "sp.new": 16, "sp.name": 24, "sp.join": 12, "sp.leave": 12, "sp.share": 12, "sp.delete": 12, "sp.embed": 14,
    "sp.keep": 60, "sp.taken": 30, "sp.full": 20, "sp.paste": 28 });
  for (const [code, w] of Object.entries(WORDS)) {
    const keys = Object.keys(w), mine = keys.filter((k) => k.startsWith("sp."));
    if (!mine.length) continue;                                             // English until its words chat (Wl1, Wl2, Wl3)
    assert.deepEqual(mine, SP.SP_WORDS, code + ": all 12, in order");
    assert.deepEqual(keys.slice(-12), SP.SP_WORDS, code + ": after the file's last key");
    for (const k of SP.SP_WORDS) {
      assert.ok(typeof w[k] === "string" && w[k].trim() === w[k] && w[k], code + " " + k + ": a word");
      assert.ok([...w[k]].length <= SP.SP_WORD_MAX[k], code + " " + k + ": at most " + SP.SP_WORD_MAX[k] + " characters");
      assert.doesNotMatch(w[k], /\{[a-z]+\}/, code + " " + k + ": no marks");
    }
  }
  /* About: what a list keeps and how to delete it, in English */
  const about = PAGES.pageAbout({ site: SITE, nums: false, lgHome: "https://logicers.com/" });
  assert.match(about, /Anyone can make a list of games at its own link, with no sign-up\. [^<]*Leave deletes you and your days at once; the key deletes the whole list; a list nobody opens for a year is deleted\./);
  /* the README's contract */
  const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8"), sec = readme.split("\n## Lists")[1] || "";
  assert.ok(sec, "README.md has a section Lists");
  const part = sec.split("\n## ")[0];
  for (const p of Object.keys(SP.SP_POSTS)) assert.ok(part.includes("`POST " + p + "`"), p);
  for (const p of ["`GET /api/sp/<code>`", "`GET /api/sp/few`", "`POST /admin/space`", "`/s/<code>/`", "`/s/<code>/embed/`", "`/s/<code>/qr.svg`", "`POST /api/hit`"]) assert.ok(part.includes(p), p);
  const src = fs.readFileSync(path.join(ROOT, "src", "spaces.js"), "utf8");
  const keys = new Set([...src.matchAll(/bad\("([a-z_]+)"/g)].map((m) => m[1]).concat([...src.matchAll(/\{ e: "([a-z_]+)"/g)].map((m) => m[1])));
  for (const k of keys) assert.ok(part.includes("`" + k + "`"), "the error key " + k);
});
