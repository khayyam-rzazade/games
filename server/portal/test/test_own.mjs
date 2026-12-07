/* Games made in the Studio, on Play (chat Own, 7 Dec 2026; claude/play-lists-6dec.md "Own"; src/studio_in.js).
   The Studio's own directory (GET https://by.logicers.com/list) is the truth: a game listed there is on Play's language page as a
   listed game (source "studio", the maker's Studio name, always playing inside through the Studio's slim /embed/ layout, its
   Play page linking the maker's Studio page); a game off there is off here the same night. Behind STUDIO_IN ("0" until Khayyam
   turns it on). A list that cannot be read, or not all of it, never hides anything. */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, call, admin, importGames, seedGames, A, R, one, rows, WEB, fetched, page, device, _test } from "./lib.mjs";
import { blockText } from "../src/check.js";
import { lookNow } from "../src/cron.js";
import { ensure } from "../src/db.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const STUDIO = "https://by.logicers.com";
const LIST = (from) => `${STUDIO}/list?from=${from || 0}&n=100`;
const nightly = async (e, o) => { await ensure(e); return _test.nightly(e, Object.assign({ checks: 0 }, o || {})); };   // as scheduled() does

/* one card of the Studio's GET /list, as server/studio/src/games.js listPublic writes it */
const card = (maker, slug, o) => Object.assign({
  id: maker + "/" + slug, maker: { slug: maker, name: "Maker " + maker }, slug, title: "Title " + slug, template: "pick", lang: "en", mode: "daily",
  plays: 3, items: 5, code: "ABCDEF", cover_url: null, url: `${STUDIO}/${maker}/${slug}/`, today: true }, o || {});
const serve = (games, next, from) => WEB.set(LIST(from), { body: JSON.stringify({ ok: true, games, next: next === undefined ? null : next }), headers: { "Content-Type": "application/json" } });
const on = (extra) => env(Object.assign({ STUDIO_IN: "1" }, extra || {}));
const studioRows = (e, extra) => rows(e, "SELECT * FROM games WHERE source = 'studio'" + (extra || "") + " ORDER BY slug");
const stateOf = async (e, slug) => (await one(e, "SELECT status, check_state FROM games WHERE source = 'studio' AND slug = ?", slug));

test("off by default: STUDIO_IN \"0\" (and unset) reads nothing and writes nothing", async () => {
  serve([card("khay", "rank")]);
  for (const e of [env(), env({ STUDIO_IN: "0" })]) {
    const n = fetched.length;
    const out = await nightly(e);
    assert.deepEqual(out.studio, { on: false });
    assert.equal(fetched.slice(n).some((u) => u.startsWith(STUDIO)), false, "the Studio is not asked");
    assert.equal((await studioRows(e)).length, 0);
  }
});

test("on: each listed Studio game is a listed game of its language, playing inside through the embed, its maker linked", async () => {
  const e = on();
  serve([card("khay", "rank", { title: "Rank it", template: "rank", maker: { slug: "khay", name: "Khayyam R" } }), card("anna", "history", { title: "History a day", lang: "es" })]);
  const out = await nightly(e);
  assert.equal(out.studio.on, true);
  assert.equal(out.studio.added, 2);
  const r = await one(e, "SELECT * FROM games WHERE source = 'studio' AND slug = 'rank-it'");
  assert.equal(r.status, "listed");
  assert.equal(r.lang, "en");
  assert.equal(r.name, "Rank it");
  assert.equal(r.maker, "Khayyam R");
  assert.equal(r.url, `${STUDIO}/khay/rank/`);
  assert.equal(r.norm, "by.logicers.com/khay/rank");
  assert.equal(r.host, "by.logicers.com");
  assert.equal(r.frame, 1);
  assert.equal(r.frame_off, 0);
  assert.equal(r.frame_at, STUDIO);
  assert.ok(r.listed_at && r.new_until > r.listed_at, "listed now, with the New ribbon");
  assert.match(r.id, /^st-[0-9a-f]{16}$/);
  assert.equal(r.id, (await one(e, "SELECT id FROM games WHERE slug = 'rank-it'")).id);
  /* the language page lists it; the language opened by its first listed game */
  const lp = await get(e, "/en/");
  assert.equal(lp.status, 200);
  assert.match(lp.text, /Rank it/);
  assert.equal((await get(e, "/es/")).status, 200, "es opened with its first game");
  /* its page: the maker's name leads to the maker's Studio page, Play goes inside, no claim button, the contact line instead */
  const gp = await get(e, "/en/g/rank-it/");
  assert.equal(gp.status, 200);
  assert.match(gp.text, /href="https:\/\/by\.logicers\.com\/khay\/"[^>]*>Khayyam R</);
  assert.match(gp.text, /class="btn btn-play" href="\/en\/g\/rank-it\/play\/"/);
  assert.doesNotMatch(gp.text, /\/claim\/\?g=/);
  assert.match(gp.text, /class="yours-q"/);
  assert.doesNotMatch(gp.text, /<meta name="robots" content="noindex/, "its page may be found in search, as any listed game's");
  /* the inside page: the Studio's slim layout in the frame, the CSP lets in the Studio and nothing else */
  const ip = await get(e, "/en/g/rank-it/play/");
  assert.equal(ip.status, 200);
  assert.match(ip.text, /<iframe class="in-frame" src="https:\/\/by\.logicers\.com\/khay\/rank\/embed\/"/);
  assert.match(ip.headers.get("content-security-policy"), /frame-src https:\/\/by\.logicers\.com(;|$| )/);
  /* the sitemap has its page like any listed game */
  assert.match((await get(e, "/en/sitemap.xml")).text, /\/en\/g\/rank-it\//);
  /* the games API gives it its inside page, as a game that plays inside */
  const api = await get(e, "/api/en/games");
  const g = api.json.games.find((x) => x.name === "Rank it");
  assert.equal(g.inside, "/en/g/rank-it/play/");
  assert.equal(g.url, `${STUDIO}/khay/rank/`);
});

test("kind and daily: set once from the template and the mode; a change of kind by hand stays", async () => {
  const e = on();
  serve([card("m", "a", { template: "pick" }), card("m", "b", { template: "number" }), card("m", "c", { template: "line" }), card("m", "d", { template: "rank" }),
    card("m", "e", { template: "picture", mode: "open" }), card("m", "f", { template: "read" }), card("m", "g", { template: "mystery" })]);
  await nightly(e);
  const k = Object.fromEntries((await studioRows(e)).map((r) => [r.slug.replace("title-", ""), r.kind + (r.daily === 0 ? " open" : "")]));
  assert.deepEqual(k, { a: "knowledge", b: "numbers", c: "numbers", d: "other", e: "knowledge open", f: "knowledge", g: "other" });
  const id = (await one(e, "SELECT id FROM games WHERE slug = 'title-a'")).id;
  const r = await admin(e, "act", { key: A, game: id, action: "edit", fields: { kind: "words" } });
  assert.equal(r.status, 200, r.text);
  await nightly(e);
  assert.equal((await one(e, "SELECT kind FROM games WHERE id = ?", id)).kind, "words", "the night leaves the kind alone");
});

test("the nightly look and a report's look never open a Studio game: the list is the truth", async () => {
  const e = on();
  await importGames(e, seedGames("en", 1));
  serve([card("khay", "rank")]);
  WEB.set("https://g1-en.example.org/", { body: page("ok", "en") });
  WEB.set(`${STUDIO}/khay/rank/`, { status: 404 });
  for (let i = 0; i < 4; i++) await _test.nightly(e);       // four nights: a 404 would have it dead after three
  assert.equal(fetched.filter((u) => u.startsWith(`${STUDIO}/khay/`)).length, 0, "its page is never asked for");
  assert.ok(fetched.includes("https://g1-en.example.org/"), "the other game is");
  const r = await one(e, "SELECT status, fails, last_check, check_state FROM games WHERE source = 'studio'");
  assert.deepEqual(r, { status: "listed", fails: 0, last_check: null, check_state: "studio" });
  const id = (await one(e, "SELECT id FROM games WHERE source = 'studio'")).id;
  assert.equal(await lookNow(e, id), null);
});

test("off there, off here: a game gone from the list is hidden the same night, and back when it is back", async () => {
  const e = on();
  serve([card("m", "a"), card("m", "b"), card("m", "c")]);
  await nightly(e);
  assert.equal((await studioRows(e, " AND status = 'listed'")).length, 3);
  serve([card("m", "a"), card("m", "c")]);
  const out = await nightly(e);
  assert.equal(out.studio.hidden, 1);
  assert.deepEqual(await stateOf(e, "title-b"), { status: "hidden", check_state: "studio-off" });
  assert.ok((await one(e, "SELECT off_at FROM games WHERE slug = 'title-b'")).off_at, "off_at is set");
  assert.equal((await get(e, "/en/g/title-b/")).status, 410);
  assert.equal((await get(e, "/en/g/title-b/play/")).status, 404, "no inside page for a game that is off");
  assert.doesNotMatch((await get(e, "/en/")).text, /Title b\b/);
  /* back on */
  serve([card("m", "a"), card("m", "b"), card("m", "c")]);
  const back = await nightly(e);
  assert.equal(back.studio.shown, 1);
  assert.deepEqual(await stateOf(e, "title-b"), { status: "listed", check_state: "studio" });
  assert.equal((await one(e, "SELECT off_at FROM games WHERE slug = 'title-b'")).off_at, null);
  assert.equal((await get(e, "/en/g/title-b/")).status, 200);
  /* Khayyam's own hide is kept, though the game is on in the Studio */
  const id = (await one(e, "SELECT id FROM games WHERE slug = 'title-c'")).id;
  assert.equal((await admin(e, "act", { key: A, game: id, action: "hide" })).status, 200);
  const kept = await nightly(e);
  assert.equal(kept.studio.shown, 0);
  assert.equal((await stateOf(e, "title-c")).status, "hidden");
  /* ... and a game he shows that is off in the Studio is hidden again */
  serve([card("m", "a"), card("m", "c")]);
  assert.equal((await admin(e, "act", { key: A, game: (await one(e, "SELECT id FROM games WHERE slug = 'title-b'")).id, action: "show" })).status, 200, "show needs no line");
  assert.equal((await stateOf(e, "title-b")).status, "listed");
  await nightly(e);
  assert.equal((await stateOf(e, "title-b")).status, "hidden");
});

test("a list that cannot be read changes nothing: a status, bad JSON, a wrong shape, a stuck page number, no answer", async () => {
  const e = on();
  serve([card("m", "a"), card("m", "b")]);
  await nightly(e);
  const bad = {
    status: { status: 500, body: "boom" },
    html: { body: "<html>closed</html>" },
    json: { body: "{\"ok\":" },
    notok: { body: JSON.stringify({ ok: false, e: "later" }) },
    shape: { body: JSON.stringify({ ok: true, games: "none", next: null }) },
    stuck: { body: JSON.stringify({ ok: true, games: [card("m", "a")], next: 0 }) },
    gone: new TypeError("fetch failed"),
  };
  for (const [k, w] of Object.entries(bad)) {
    WEB.set(LIST(0), w);
    const out = await nightly(e);
    assert.ok(out.studio.e, k + ": says why");
    assert.equal(out.studio.hidden || 0, 0, k);
    assert.equal((await studioRows(e, " AND status = 'listed'")).length, 2, k + ": both still listed");
  }
});

test("a list that is not all there hides nothing: it takes what it read and says partial", async () => {
  const e = on();
  serve([card("m", "a"), card("m", "b")]);
  await nightly(e);
  /* every page has one game and a next page: past the cap of pages the list is not complete */
  for (let p = 0; p < 40; p++) serve([card("n", "p" + p)], (p + 1) * 100, p * 100);
  const out = await nightly(e);
  assert.equal(out.studio.partial, true);
  assert.equal(out.studio.hidden, 0, "a and b are not in what was read, and stay");
  assert.equal((await studioRows(e, " AND status = 'listed'")).length, 2 + out.studio.added);
  assert.ok(out.studio.added >= 20 && out.studio.added <= 40);
});

test("an empty list that was read whole is the truth: every Studio game is off", async () => {
  const e = on();
  serve([card("m", "a"), card("m", "b")]);
  await nightly(e);
  serve([]);
  const out = await nightly(e);
  assert.equal(out.studio.hidden, 2);
  assert.equal((await studioRows(e, " AND status = 'listed'")).length, 0);
});

test("what the Studio sends is checked: the address is built from the slugs, never taken; bad slugs, languages, texts and the blocklist are skipped", async () => {
  const e = on();
  assert.ok(blockText("casino", "en"), "the sample word is on the blocklist");
  serve([
    card("good", "game", { title: "Fine game", url: "https://evil.example/x/", id: "good/game" }),
    card("Bad_Maker", "x"), card("ok", "UP"), card("ok", "x/y"),
    card("lang", "zz", { lang: "xx" }), card("lang", "none", { lang: undefined }),
    card("text", "long", { title: "x".repeat(200) }), card("text", "empty", { title: "  " }), card("text", "num", { title: 12 }),
    card("block", "bet", { title: "Casino night" }), card("block", "by", { maker: { slug: "block", name: "Best casino" } }),
    card("id", "mismatch", { id: "other/thing" }),
    card("tag", "html", { title: "<b>Hi</b> & \"you\"" }),
    null, "text", 7, { maker: null },
  ]);
  const out = await nightly(e);
  assert.equal(out.studio.added, 2, JSON.stringify(out.studio));
  assert.equal(out.studio.skipped, 15);
  const r = await studioRows(e);
  assert.deepEqual(r.map((x) => x.url).sort(), [`${STUDIO}/good/game/`, `${STUDIO}/tag/html/`]);
  const g = await get(e, "/en/g/" + r.find((x) => x.url.includes("/tag/")).slug + "/");
  assert.equal(g.status, 200);
  assert.doesNotMatch(g.text, /<b>Hi<\/b>/, "shown as text only");
  assert.match(g.text, /&lt;b&gt;Hi&lt;\/b&gt;/);
});

test("a night with nothing new writes nothing: ids, slugs, dates, counts and a kind set by hand stay; a new title changes the name, not the address", async () => {
  const e = on();
  serve([card("m", "a", { title: "First name" })]);
  await nightly(e);
  const before = await one(e, "SELECT * FROM games WHERE source = 'studio'");
  const r = await call(e, "POST", "/api/hit", { game: before.id, id: device() });
  assert.equal(r.json.counted, true);
  const quiet = await nightly(e);
  assert.deepEqual([quiet.studio.added, quiet.studio.updated, quiet.studio.shown, quiet.studio.hidden], [0, 0, 0, 0]);
  assert.deepEqual(await one(e, "SELECT * FROM games WHERE source = 'studio'"), Object.assign({}, before, { hits: 1 }));
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM queue WHERE text LIKE 'studio%'")).n, 1, "one card for the first night, none for the quiet one");
  serve([card("m", "a", { title: "Second name", mode: "open", maker: { slug: "m", name: "New name" } })]);
  const out = await nightly(e);
  assert.equal(out.studio.updated, 1);
  const after = await one(e, "SELECT * FROM games WHERE source = 'studio'");
  assert.equal(after.name, "Second name");
  assert.equal(after.maker, "New name");
  assert.equal(after.daily, 0);
  assert.equal(after.slug, before.slug, "the page's address stays");
  assert.equal(after.id, before.id);
  assert.equal(after.listed_at, before.listed_at);
  assert.equal(after.hits, 1);
  assert.equal((await get(e, "/en/g/" + before.slug + "/")).status, 200);
});

test("two games with one title get two addresses; a title with no Latin letters takes the maker's and the game's", async () => {
  const e = on();
  serve([card("m", "a", { title: "Same" }), card("n", "b", { title: "Same" }), card("p", "q", { title: "日本語" })]);
  await nightly(e);
  assert.deepEqual((await studioRows(e)).map((r) => r.slug), ["p-q", "same", "same-2"]);
});

test("a game that someone sent by the add form at the same address is left to Khayyam: the clash is counted, nothing is overwritten", async () => {
  const e = on();
  await call(e, "POST", "/api/add", { url: `${STUDIO}/khay/rank/`, lang: "en", kind: "other" });
  serve([card("khay", "rank"), card("m", "a")]);
  const out = await nightly(e);
  assert.equal(out.studio.clash, 1);
  assert.equal(out.studio.added, 1);
  assert.equal((await studioRows(e)).length, 1);
  assert.equal((await one(e, "SELECT status, source FROM games WHERE norm = 'by.logicers.com/khay/rank'")).source, "add");
});

test("a Studio game is not claimed on Play, and the frames import cannot turn its frame off", async () => {
  const e = on();
  serve([card("khay", "rank")]);
  await nightly(e);
  const id = (await one(e, "SELECT id FROM games WHERE source = 'studio'")).id;
  assert.equal((await get(e, "/claim/?g=" + id)).status, 404);
  const c = await call(e, "POST", "/api/claim/code", { game: id });
  assert.equal(c.status, 404, "no claim code for it");
  assert.equal(c.json.e, "nogame");
  const f = await admin(e, "frames", { key: A, games: [{ id, result: "no" }] });
  assert.equal(f.json.set, 0);
  assert.deepEqual(f.json.skipped.map((x) => x.e), ["nogame"]);
  assert.equal((await one(e, "SELECT frame FROM games WHERE id = ?", id)).frame, 1);
});

test("POST /admin/studio: the admin key only; dry shows what would happen and writes nothing, even while off; off says off; on runs it now", async () => {
  const e = env({ STUDIO_IN: "0" });
  serve([card("m", "a"), card("n", "b", { lang: "es" })]);
  assert.equal((await admin(e, "studio", { key: "wrong", dry: true })).status, 403);
  assert.equal((await admin(e, "studio", { key: R, dry: true })).status, 403, "the review key may not");
  const langsBefore = (await rows(e, "SELECT code FROM langs")).length;
  const dry = await admin(e, "studio", { key: A, dry: true });
  assert.equal(dry.status, 200, dry.text);
  assert.equal(dry.json.dry, true);
  assert.deepEqual(dry.json.add.map((x) => [x.lang, x.name, x.maker]), [["en", "Title a", "Maker m"], ["es", "Title b", "Maker n"]]);
  assert.deepEqual([dry.json.show, dry.json.hide], [[], []]);
  assert.equal((await studioRows(e)).length, 0, "nothing written");
  assert.equal((await rows(e, "SELECT code FROM langs")).length, langsBefore, "no language opened");
  const n = fetched.length;
  const off = await admin(e, "studio", { key: A });
  assert.deepEqual(off.json, { ok: true, off: true });
  assert.equal(fetched.length, n, "off: the Studio is not asked");
  const e2 = on({ DB: e.DB });
  const now = await admin(e2, "studio", { key: A });
  assert.equal(now.json.ok, true);
  assert.equal(now.json.added, 2);
  assert.equal((await studioRows(e2)).length, 2);
  const again = await admin(e2, "studio", { key: A, dry: true });
  assert.deepEqual([again.json.add.length, again.json.show.length, again.json.hide.length], [0, 0, 0]);
});

test("the switch and the README: wrangler.jsonc has STUDIO_IN \"0\" and the README says what it does", () => {
  const w = readFileSync(path.join(ROOT, "wrangler.jsonc"), "utf8");
  assert.match(w, /"STUDIO_IN":\s*"0"/);
  const md = readFileSync(path.join(ROOT, "README.md"), "utf8");
  assert.match(md, /## Studio games on Play \(chat Own, 7 Dec 2026/);
  for (const w of ["STUDIO_IN", "/admin/studio", "studio-off", "/embed/", "off there, off here"]) assert.ok(md.includes(w), w + " in the README");
});
