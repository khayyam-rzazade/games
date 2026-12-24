/* chat Look, 12 Dec 2026 (claude/play-shape-11dec.md, L1-L8): the cards, each game's own icon, the language page's Today card and run, the
   home with the claim, the race by today's plays, Playdle's new hubs and the maker's lines. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { env, get, admin, A, importGames, seedGames, one, rows, WEB, setNow, NOW, resetBrakes, call, device, _test } from "./lib.mjs";
import { iconHref, iconCheck, wantsIcon, ICON } from "../src/icons.js";
import { gotdOf, runOf, dayNumber, CLAIM, GOTD_POOL } from "../src/pages.js";
import { raceRank, keepPlaces } from "../src/db.js";
import { tellText } from "../src/admin.js";
import { HUBS } from "../src/playdle.js";
import { word, fill } from "../src/words.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const JS = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.js"), "utf8");
const DAY = 864e5;
const card = (t, id) => (new RegExp(`<li class="tile [^"]*\\bgc" data-game="${id}"[\\s\\S]*?</li>`).exec(t) || [""])[0];
const idOf = async (e, slug, lang) => (await one(e, "SELECT id FROM games WHERE slug = ? AND lang = ?", slug, lang || "es")).id;
const frame = (e, where) => e.DB.prepare(`UPDATE games SET frame = 1 WHERE ${where}`).run();

/* a PNG of w x h by its first bytes (signature, IHDR, an optional acTL, IDAT), padded to n bytes */
function png(w, h, o) {
  o = o || {};
  const chunk = (type, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(type, 4, "ascii"); data.copy(b, 8); return b; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  const parts = [Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk("IHDR", ihdr)];
  if (o.anim) parts.push(chunk("acTL", Buffer.alloc(8)));
  parts.push(chunk("IDAT", Buffer.alloc(Math.max(0, (o.n || 200) - 57))), chunk("IEND", Buffer.alloc(0)));
  return new Uint8Array(Buffer.concat(parts));
}
const asResponse = (bytes, type) => () => new Response(bytes, { status: 200, headers: { "Content-Type": type || "image/png" } });

/* ==== L1: the card ==== */
test("L1. a card: icon, name, line, one round button (▶ plays here, ↗ its own site, both count); icon and name to the game's page; no star, no number", async () => {
  const e = env();
  await importGames(e, seedGames("es", 8));
  await frame(e, "slug = 'game-es-1'");
  const t = (await get(e, "/es/")).text, i1 = await idOf(e, "game-es-1"), i2 = await idOf(e, "game-es-2");
  const c1 = card(t, i1), c2 = card(t, i2);
  assert.match(c1, /<a class="tile-a gc-i" href="\/es\/g\/game-es-1\/" tabindex="-1" aria-hidden="true"><span class="tile-l" aria-hidden="true" dir="auto">GE<\/span><\/a>/, "the icon: its letters, a link to its page out of the tab order");
  assert.match(c1, /<div class="gc-b"><p class="gc-h"><a class="tile-name" href="\/es\/g\/game-es-1\/" dir="auto">Game es 1<\/a><\/p><p class="gc-l" dir="auto">Guess the word in six tries<\/p><\/div>/, "the name, then the line");
  assert.match(c1, /<a class="gc-go" href="\/es\/g\/game-es-1\/play\/" data-hit aria-label="Jugar Game es 1" title="Jugar">/, "▶: its inside page, this tab, counted");
  assert.match(c2, /<a class="gc-go gc-out" href="https:\/\/g2-es\.example\.org\/" target="_blank" rel="noopener" data-hit aria-label="[^"]+: Game es 2"/, "↗: its own site, a new tab, counted");
  for (const c of [c1, c2]) { assert.doesNotMatch(c, /tile-star|data-star|data-count|tile-n"/, "no Save, no number"); assert.equal((c.match(/data-hit/g) || []).length, 1, "only the button counts"); }
  /* no line: the card is just shorter */
  await e.DB.prepare("UPDATE games SET line = '' WHERE slug = 'game-es-3'").run();
  assert.doesNotMatch(card((await get(e, "/es/?x=1")).text, await idOf(e, "game-es-3")), /gc-l/);
  /* the picker's and the search's card come from the same template; portal.js draws ▶ or ↗ and no button without an address */
  const tpl = /<template id="tpl-tile">([\s\S]*?)<\/template>/.exec(t)[1];
  assert.match(tpl, /<a class="gc-go" href="" data-hit data-play="Jugar" data-out="[^"]+">/);
  assert.match(JS, /function build\(g, mine\)[\s\S]*?go\.classList\.add\("gc-out"\)[\s\S]*?else drop\(go\);/);
  /* where: rows, the kind page, the game page's row of its kind (cards); the inside page's rail stays coins */
  assert.match((await get(e, "/es/words/")).text, /<ul class="tiles tiles-all" role="list" data-kind="words">\n<li class="tile t\d+ gc"/);
  assert.match((await get(e, "/es/g/game-es-1/")).text, /<section class="row row-same"[\s\S]*?<li class="tile t\d+ gc"/);
  assert.doesNotMatch((await get(e, "/es/g/game-es-1/play/")).text, /class="tile t\d+ gc"/, "the rail keeps its coins");
});

/* ==== L2: each game's own icon ==== */
test("L2. the icon's address from the page: the largest apple-touch-icon, else an icon of 96 px or more, else /apple-touch-icon.png", () => {
  const base = "https://game.example.com/play/";
  assert.equal(iconHref('<link rel="icon" href="/f.ico"><link rel="apple-touch-icon" sizes="120x120" href="a120.png"><link rel="apple-touch-icon" sizes="180x180" href="/a180.png">', base), "https://game.example.com/a180.png");
  assert.equal(iconHref('<link rel="icon" sizes="32x32" href="/i32.png"><link rel="icon" sizes="192x192" href="/i192.png">', base), "https://game.example.com/i192.png");
  assert.equal(iconHref('<link rel="icon" sizes="32x32" href="/i32.png">', base), "https://game.example.com/apple-touch-icon.png");
  assert.equal(iconHref('<link rel="apple-touch-icon" href="http://game.example.com/x.png">', base), "https://game.example.com/apple-touch-icon.png", "never plain http");
  assert.equal(iconHref("", "http://x.example.com/"), null);
});

test("L2. kept only if PNG, JPEG or WebP by its bytes, 60 KB at most, 96 px or more, not animated", () => {
  assert.equal(iconCheck(png(180, 180)).ext, "png");
  assert.equal(iconCheck(png(64, 64)).e, "small");
  assert.equal(iconCheck(png(180, 180, { anim: true })).e, "animated");
  assert.equal(iconCheck(png(180, 180, { n: ICON.max + 1 })).e, "big");
  assert.equal(iconCheck(new Uint8Array(Buffer.from("GIF89a" + "x".repeat(60)))).e, "type");
  assert.equal(iconCheck(new Uint8Array(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"></svg>'))).e, "type", "SVG never");
});

test("L2. the nightly look fetches it once, keeps it on our own address, shows it without a yes; a maker's logo wins; taken off stays off; again after 30 days", async () => {
  resetBrakes(); WEB.clear();
  const start = NOW;
  const e = env();
  await importGames(e, [{ name: "Icon Game", url: "https://icon.example.com/", lang: "en", kind: "words", line: "x", checked: "2026-11-18" }]);
  const g = await one(e, "SELECT id FROM games WHERE name = 'Icon Game'");
  WEB.set("https://icon.example.com/", { body: '<!doctype html><html lang="en"><head><title>Icon Game</title><link rel="apple-touch-icon" href="/apple-icon.png"></head><body>Daily</body></html>' });
  const bytes = png(180, 180);
  WEB.set("https://icon.example.com/apple-icon.png", asResponse(bytes));
  try {
    await _test.nightly(e, { checks: 5, gap: 0 });
    let r = await one(e, "SELECT pic, pic_by, icon_at, icon_off FROM games WHERE id = ?", g.id);
    assert.match(r.pic || "", /^[0-9a-f]{16}\.png$/, "kept");
    assert.equal(r.pic_by, "us", "marked as taken by us");
    assert.equal((await one(e, "SELECT state FROM pics WHERE game = ?", g.id)).state, "ok", "shown without the admin's yes");
    const served = await get(e, `/p/${g.id}/${r.pic}`);
    assert.equal(served.status, 200, "served from our own address");
    assert.match((await get(e, "/en/")).text, new RegExp(`<img class="tile-logo ov" src="/p/${g.id}/${r.pic}"`), "on the card");
    /* within 30 days: not again; after: again */
    assert.equal(wantsIcon(Object.assign({ source: "sent" }, r)), false);
    assert.equal(wantsIcon(Object.assign({ source: "sent" }, r), r.icon_at + 31 * DAY), true);
    /* a maker's logo replaces it (the admin's yes to a waiting logo) and nothing is fetched over it again */
    const logo = png(400, 400);
    await e.DB.prepare("INSERT INTO pics (game, h, type, w, ht, size, data, state, made) VALUES (?, 'aaaaaaaaaaaaaaaa', 'image/png', 400, 400, ?, ?, 'wait', 1)").bind(g.id, logo.length, logo).run();
    assert.equal((await admin(e, "act", { key: A, game: g.id, action: "pic_ok" })).json.ok, true);
    r = await one(e, "SELECT pic, pic_by FROM games WHERE id = ?", g.id);
    assert.deepEqual([r.pic, r.pic_by], ["aaaaaaaaaaaaaaaa.png", null], "the maker's logo, not ours");
    assert.equal(wantsIcon(Object.assign({ source: "sent", icon_at: 0 }, r)), false, "a maker's logo is never fetched over");
    /* "Take the logo off" on our icon: deleted, and none is fetched again */
    await e.DB.prepare("UPDATE games SET pic = NULL, pic_by = NULL, icon_at = NULL WHERE id = ?").bind(g.id).run();
    setNow(start + 40 * DAY);
    await _test.nightly(e, { checks: 5, gap: 0 });
    assert.equal((await one(e, "SELECT pic_by FROM games WHERE id = ?", g.id)).pic_by, "us", "fetched again");
    assert.equal((await admin(e, "act", { key: A, game: g.id, action: "pic_off" })).json.ok, true);
    r = await one(e, "SELECT pic, pic_by, icon_off FROM games WHERE id = ?", g.id);
    assert.deepEqual([r.pic, r.icon_off], [null, 1], "off, and marked");
    setNow(start + 80 * DAY);
    await _test.nightly(e, { checks: 5, gap: 0 });
    assert.equal((await one(e, "SELECT pic FROM games WHERE id = ?", g.id)).pic, null, "taken off stays off");
    /* a refusal: no icon, the try counted (30 days) */
    WEB.set("https://icon.example.com/apple-icon.png", asResponse(new Uint8Array(Buffer.from("GIF89a" + "x".repeat(60))), "image/gif"));
    await e.DB.prepare("UPDATE games SET icon_off = 0, icon_at = NULL WHERE id = ?").bind(g.id).run();
    setNow(start + 120 * DAY);
    await _test.nightly(e, { checks: 5, gap: 0 });
    r = await one(e, "SELECT pic, icon_at FROM games WHERE id = ?", g.id);
    assert.equal(r.pic, null, "a GIF is never kept");
    assert.ok(r.icon_at > 0, "and the try waits 30 days");
  } finally { setNow(start); WEB.clear(); }
});

test("L2. POST /admin/icons (scripts/icons.mjs --send): the admin key; each picture checked again; a maker's logo and a game switched off are left", async () => {
  const e = env();
  await importGames(e, seedGames("en", 3));
  const ids = (await rows(e, "SELECT id FROM games WHERE lang = 'en' AND source = 'seed' ORDER BY slug")).map((r) => r.id);
  await e.DB.prepare("UPDATE games SET pic = 'bbbbbbbbbbbbbbbb.png' WHERE id = ?").bind(ids[1]).run();
  await e.DB.prepare("UPDATE games SET icon_off = 1 WHERE id = ?").bind(ids[2]).run();
  const b64 = (u) => Buffer.from(u).toString("base64");
  const r = await admin(e, "icons", { key: A, icons: [{ id: ids[0], data: b64(png(192, 192)) }, { id: ids[1], data: b64(png(192, 192)) }, { id: ids[2], data: b64(png(192, 192)) }, { id: ids[0], data: b64(png(50, 50)) }] });
  assert.equal(r.json.ok, true);
  assert.equal(r.json.set, 1);
  assert.deepEqual(r.json.skipped.map((x) => x.e), ["small", "logo", "logo"]);
  assert.equal((await one(e, "SELECT pic_by FROM games WHERE id = ?", ids[0])).pic_by, "us");
  assert.equal((await admin(e, "icons", { key: "weekly-review-key-0123456789abcdef", icons: [{ id: ids[0], data: b64(png(192, 192)) }] })).json.e, "admin_only");
  assert.ok(fs.existsSync(path.join(ROOT, "scripts", "icons.mjs")), "the first fill");
  assert.match(fs.readFileSync(path.join(ROOT, "src", "pages.js"), "utf8"), /A game's icon comes from its own site\. To change it or take it off, its maker claims the game\./, "About says so");
});

/* ==== L3: the language page ==== */
test("L3. the game of the day: the same for everyone, one per day, from the first 30 that play here and are daily; none plays here: the first game, ↗", async () => {
  const e = env();
  await importGames(e, seedGames("es", 40));
  await frame(e, "lang = 'es' AND source = 'seed'");
  const g1 = /<li class="tile td-coin t\d+(?: tile-lg)? td-g" data-game="([a-z0-9]+)"/.exec((await get(e, "/es/")).text)[1];
  assert.equal(/<li class="tile td-coin t\d+(?: tile-lg)? td-g" data-game="([a-z0-9]+)"/.exec((await get(e, "/es/?y=1")).text)[1], g1, "the same for everyone");
  const d = { byKind: { words: [], numbers: [], maps: [], knowledge: [], music: [], screen: [], sport: [], other: [] } };
  for (let i = 0; i < 40; i++) d.byKind.words.push({ id: "g" + i, status: "listed", source: "seed", slug: "s" + i, lang: "es", frame: i % 2, url: "https://g" + i + ".example.org/", daily: 1 });
  const pool = d.byKind.words.slice(0, 12).filter((g) => g.frame === 1);   // the row shows 12: the pool is what the page shows
  const days = ["2026-12-12", "2026-12-13", "2026-12-14"];
  const picks = days.map((x) => gotdOf(d, x).id);
  assert.deepEqual(picks, days.map((x) => pool[dayNumber(x) % pool.length].id), "drawn by the day's number");
  assert.notEqual(picks[0], picks[1], "it changes with the day");
  assert.ok(GOTD_POOL === 30);
  for (const g of d.byKind.words) g.frame = 0;
  assert.equal(gotdOf(d, days[0]).id, "g0", "none plays here: the first listed game");
  await e.DB.prepare("UPDATE games SET frame = 0 WHERE lang = 'es'").run();
  const t = (await get(e, "/es/?z=1")).text;
  assert.match(t, /<a class="td-play go" id="td-play" href="https:\/\/g[0-9]+-es\.example\.org\/" target="_blank" rel="noopener" data-hit/, "and its Play opens its own site");
});

test("L3. the Today card: today and the date from Intl, the time left (the script), the game with its line, Play and Save, the run's other games and n / 5; first on the page", async () => {
  const e = env();
  await importGames(e, seedGames("es", 9).concat(seedGames("es", 4, "maps", "Map"), seedGames("es", 3, "numbers", "Num")));
  await frame(e, "lang = 'es' AND source = 'seed'");
  const t = (await get(e, "/es/")).text;
  const c = /<section class="td-c lit on-night t\d+"[\s\S]*?<\/section>/.exec(t)[0];
  const day = new Date(NOW).toISOString().slice(0, 10);
  assert.match(c, new RegExp(`data-day="${day}" data-tag="es"`));
  assert.match(c, new RegExp(`<span class="td-rel">${new Intl.RelativeTimeFormat("es", { numeric: "auto" }).format(0, "day")}</span>`), "\"hoy\", from Intl: no word of ours");
  assert.match(c, /<p class="td-left" id="td-left"><svg class="ico"[^>]*><use href="[^"]*#i-clock"><\/use><\/svg><span class="td-left-t" dir="auto"><\/span><\/p>/);
  assert.match(c, /<h2 class="td-n(?: is-long)?" id="td-h"><a class="td-n-a" href="\/es\/g\/[a-z0-9-]+\/" dir="auto">[^<]+<\/a><\/h2><p class="td-l" dir="auto">Guess/);
  assert.match(c, /<a class="td-play go" id="td-play" href="\/es\/g\/[a-z0-9-]+\/play\/#run" data-hit data-game="[a-z0-9]+"><svg[^>]*><use href="[^"]*#i-play"><\/use><\/svg><span>Jugar<\/span><\/a><button class="td-save rnd" type="button" aria-pressed="false" aria-label="Guardar"/);
  assert.equal((c.match(/<li class="tile td-coin/g) || []).length, 5, "the run's five games, the day's game first (chat Wall)"); assert.match(c, /<ol class="td-coins"[^>]*>\n<li class="tile td-coin t\d+ td-g"[^>]*><a class="td-coin-a coin is-off is-now"/);
  /* chat Wall (22 Dec 2026): the line of five boxes is the count, by name; at five All played today, the streak, Share with the dice, Tomorrow (hidden until then) */
  assert.match(c, /<ol class="td-coins" id="td-coins" role="list" aria-label="0 \/ 5"/); assert.doesNotMatch(c, /class="gr |<circle/, "no ring");
  assert.match(c, /<div class="td-five" id="td-five" hidden>\n<h2 class="td-done" id="td-done"><span class="td-done-t">[^<]+<\/span><\/h2>\n<p class="td-streak" hidden>[\s\S]*?<button class="td-share go" type="button" data-day-share aria-label="[^"]+">[\s\S]*?<\/button><a class="td-dice rnd dice-fin" data-dice data-hit data-game="" aria-label="[^"]+" title="[^"]+" hidden>[\s\S]*?<p class="td-next">/, "the day's end, hidden");
  assert.ok(t.indexOf('<section class="td-c ') < t.indexOf('id="row-mine"') && t.indexOf('id="row-mine"') < t.indexOf("row-spaces") && t.indexOf("row-spaces") < t.indexOf('class="row row-lg"') && t.indexOf('class="row row-lg"') < t.indexOf('class="row row-kind"'), "Today, Yours, Lists, From Logicers, the kinds");
  assert.ok(t.indexOf('class="lede lede-foot"') > t.indexOf('class="row row-wanted"'), "the line for Google at the foot");
  assert.match(t, /<a class="run run-x" id="run"/, "the fixed Play, shown by the script only while the card is out of view");
  assert.match(JS, /new IntersectionObserver\(function \(es\) \{ es\.forEach\(function \(e\) \{ doc\.body\.classList\.toggle\("today-off", !e\.isIntersecting\); \}\); \}/);
});

test("L3. today's run: the game of the day, Logicers' own first, then Yours (inside first); with no Yours the first game that plays here of the next kinds; five in all", async () => {
  const d = { lang: "es", lgRow: [{ id: "lg-energy-es", key: "energy", url: "https://logicers.com/es/same-energy/", kind: "knowledge", name: "La misma energía" }],
    byKind: { words: [], numbers: [], maps: [], knowledge: [], music: [], screen: [], sport: [], other: [] } };
  const mk = (k, i, frame) => ({ id: k + i, status: "listed", source: "seed", slug: k + i, lang: "es", kind: k, frame, url: "https://" + k + i + ".example.org/", daily: 1 });
  d.byKind.words = [mk("w", 1, 1), mk("w", 2, 1), mk("w", 3, 1)]; d.byKind.maps = [mk("m", 1, 0), mk("m", 2, 1)]; d.byKind.numbers = [mk("n", 1, 1)]; d.byKind.music = [mk("u", 1, 1)];
  const gotd = d.byKind.words[1];
  assert.deepEqual(runOf(d, gotd).map((g) => g.id), ["w2", "lg-energy-es", "w1", "m2", "n1"], "five: the game of the day, Logicers', then each kind's first that plays here");
  /* portal.js: the page's run as it stands, with Yours */
  const body = JS.slice(JS.indexOf("  function runList() {"), JS.indexOf("  function paintRun(m) {"));
  const tile = (gid, inside) => ({ className: "tile t3", kids: { ".tile-name": { textContent: gid, getAttribute: () => null } }, getAttribute: (k) => ({ "data-game": gid, "data-url": "https://" + gid + ".example.com/", "data-inside": inside ? "/es/g/" + gid + "/play/" : "", "data-kind": "words" })[k] ?? null, hasAttribute: () => false });
  const box = { D: { runN: 5 }, SAFE: /^https:\/\//i, INSIDE: /^\/es\/g\/[a-z0-9-]+\/play\/$/,
    $: (s, root) => (root ? root.kids[s] || null : s === ".td-g" ? tile("gotd", true) : s.startsWith(".row-lg") ? tile("lg1", true) : null),
    $$: (s) => (s.startsWith("#row-mine") ? [tile("y1"), tile("y2", true), tile("y3", true), tile("y4"), tile("y5", true)] : []) };
  vm.createContext(box);
  vm.runInContext(body + "\n;this.runList = runList;", box);
  assert.deepEqual(Array.from(box.runList(), (p) => p.id), ["gotd", "lg1", "y2", "y3", "y5"], "the game of the day, Logicers', Yours inside first; five");
});

test("L3. a language with fewer than 6 games: the Today card and one plain list of cards", async () => {
  const e = env();
  await importGames(e, seedGames("is", 2).concat(seedGames("is", 1, "maps", "Map")));
  const t = (await get(e, "/is/")).text;
  assert.match(t, /<main class="main main-lang main-small">/);
  assert.match(t, /<section class="td-c lit on-night t\d+"/);
  assert.doesNotMatch(t, /class="row row-kind"/, "no kind rows");
  const list = /<section class="row row-all"[\s\S]*?<\/section>/.exec(t)[0];
  assert.equal((list.match(/<li class="tile t\d+ gc"/g) || []).length, 3, "its three games, as cards");
});

/* ==== L4: the game page ==== */
test("L4. a game page: the big box, name, kind and maker, the line, Play an ink pill with ↗ and Save beside it; the maker's three pills", async () => {
  const e = env();
  await importGames(e, seedGames("es", 3));
  await frame(e, "slug = 'game-es-1'");
  const p1 = (await get(e, "/es/g/game-es-1/")).text, p2 = (await get(e, "/es/g/game-es-2/")).text;
  assert.match(p1, /<div class="big-b"><a class="game-icon coin big" href="\/es\/g\/game-es-1\/play\/" data-hit tabindex="-1" aria-hidden="true"><span class="tile-l" dir="auto">GE<\/span><span class="big-gl"><\/span><\/a><span class="big-m" aria-hidden="true">[\s\S]*?<\/div>\n<h1 class="game-name" dir="auto">/);
  assert.match(p1, /<a class="btn btn-play" href="\/es\/g\/game-es-1\/play\/" data-hit>[\s\S]*?<a class="btn-site"[\s\S]*?class="tile-star game-star"/);
  /* L8: the maker's row: Claim, Badge, and Play it here where the game does not play here; each to its place */
  assert.match(p1, /<p class="maker-pills"><a class="btn btn-claim" href="\/claim\/\?g=[a-z0-9]+" rel="nofollow">Reclamar<\/a><a class="maker-pill" href="\/about\/\?l=es#badge"[^>]*>[^<]+<\/a><\/p>/, "plays here: no Play it here");
  assert.match(p2, /<a class="maker-pill" href="\/about\/\?l=es#frame"[^>]*>[^<]+<\/a><\/p>/, "does not play here: Play it here");
  const about = (await get(e, "/about/")).text;
  assert.match(about, /id="badge"/); assert.match(about, /id="frame"/);
  assert.match(about, /<figure class="about-badge"><svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[\s\S]*?<\/svg><figcaption class="about-p" lang="en">Optional\./, "the badge, and that it is optional (maker.badge_p)");
});

/* ==== L5 and L6: the home and the race ==== */
test("L5. the home: the claim (h1, meta and og), the two numbers, the button to the visitor's language, Most played today with its Search and More", async () => {
  const e = env();
  await importGames(e, seedGames("en", 8).concat(seedGames("es", 4), seedGames("fr", 2)));
  await frame(e, "source = 'seed'");
  const w = (await get(e, "/")).text;
  assert.equal(CLAIM, "One of the world's biggest lists of daily games");
  assert.match(w, /<h1 class="claim">One of the world&#39;s biggest lists of daily games<\/h1>/);
  assert.match(w, /<meta name="description" content="One of the world&#39;s biggest lists of daily games: /);
  assert.match(w, /<meta property="og:description" content="One of the world&#39;s biggest lists of daily games: /);
  assert.doesNotMatch(w, /most languages/i, "never \"most languages\"");
  assert.match(w, /<a class="go" id="wall-go" href="\/en\/" data-lang="en" lang="en" dir="ltr"><span class="go-t">Play English<\/span>/, "English until the script knows the visitor's language");
  assert.match(w, /<button class="rnd" id="wall-dice" type="button" aria-label="Random game" title="Random game">/);
  assert.match(w, /<h2 class="row-h" id="h-race">Most played today<\/h2>/);
  assert.match(w, /<input class="wall-q" type="search"/);
  const api = (await get(e, "/api/es/today")).json;
  assert.equal(api.ok, true); assert.equal(api.code, "es"); assert.equal(api.name, "Play Español"); assert.ok(api.gotd && api.gotd.inside);
  assert.equal((await get(e, "/api/de/today")).status, 404, "a language that is not open");
  assert.match(JS, /function wallCard\(\)/);
});

test("L6. the place by today's plays (makers' games only), each tie; ▲ and ▼ from the nightly's places; no number of plays on any page", async () => {
  resetBrakes();
  const e = env();
  await importGames(e, seedGames("es", 5).concat(seedGames("fr", 2), seedGames("it", 3), seedGames("pt", 3)));
  await get(e, "/es/");                                                    // Logicers' own rows are written
  const day = new Date(NOW).toISOString().slice(0, 10);
  const id = async (l) => (await one(e, "SELECT id FROM games WHERE lang = ? AND source = 'seed' LIMIT 1", l)).id;
  const put = (g, d, n) => e.DB.prepare("INSERT INTO counts (game, day, country, n) VALUES (?, ?, 'IT', ?)").bind(g, d, n).run();
  await put(await id("fr"), day, 4);                                        // today: French first
  await put("lg-club-es", day, 50);                                         // Logicers' own: not the race's
  await put(await id("it"), new Date(NOW - 3 * DAY).toISOString().slice(0, 10), 2);   // no play today: the 7 days decide between it and pt
  const race = (await get(e, "/langs/")).text;
  const order = [...race.matchAll(/<li class="race-e[^"]*" data-lang="([a-z-]+)"/g)].map((m) => m[1]);
  assert.deepEqual(order.slice(0, 4), ["fr", "it", "es", "pt"], "today's plays, then 7 days (it), then the games (es 5 before pt 3)");
  /* the nightly keeps yesterday's last places; the arrows compare with them */
  setNow(NOW + DAY);
  try {
    await _test.nightly(e, { checks: 0 });
    const kept = await rows(e, "SELECT code, place FROM places ORDER BY place");
    assert.deepEqual(kept.slice(0, 2).map((r) => [r.code, r.place]), [["fr", 1], ["it", 2]]);
    await put(await id("pt"), new Date(NOW).toISOString().slice(0, 10), 1);   // NOW is the next day now (setNow above)
    const r2 = (await get(e, "/langs/?n=1")).text;
    assert.match(r2, /data-lang="pt">[\s\S]*?<span class="race-mv is-up">[\s\S]*?3<\/span>/, "Portuguese from 4th to 1st: ▲ 3");
    const lp = (await get(e, "/pt/")).text;
    assert.match(lp, /<span class="place-n" dir="ltr">#1<\/span><\/a><\/p>/, "its page says #1");
    for (const t of [r2, lp, (await get(e, "/")).text]) assert.doesNotMatch(t.replace(/<script[\s\S]*?<\/script>/g, ""), /data-count="(?:today|all)"[^>]*>\d/, "no number of plays");
    assert.equal(await keepPlaces(e, new Date(NOW).toISOString().slice(0, 10)), order.length, "every language of the race kept");
    assert.ok((await rows(e, "SELECT DISTINCT day FROM places")).length <= 2, "two days kept");
  } finally { setNow(NOW - DAY); }
});

/* ==== L7, L8 ==== */
test("L7. Playdle: the new hubs, each once, and Alldle's number, of 11 Dec or later", () => {
  for (const id of ["todaysdailies", "dlenow", "bestdaily", "dlearena", "wordel"]) assert.ok(HUBS.some((h) => h.id === id), id);
  assert.ok(HUBS.find((h) => h.id === "alldle").n >= 3618);
  assert.ok(!HUBS.some((h) => /rdle\.me|likewordle/.test(h.url)), "not a list: left out");
});

test("L8. the maker mail: Play it here only for a game that does not play here, the badge if they like, Nothing else is needed; never \"to take it off, reply\"", async () => {
  const e = env();
  await importGames(e, seedGames("en", 2));
  const g = await one(e, "SELECT * FROM games WHERE slug = 'game-en-1' AND lang = 'en'");
  const out = tellText(g, "https://play.logicers.com/en/g/game-en-1/", "https://play.logicers.com/claim/x/", "Ana", false).text;
  assert.ok(out.includes(fill("en", "mail.claim", { link: "https://play.logicers.com/claim/x/" }) + "\n" + fill("en", "mail.inside", { play: "Play English", link: "https://play.logicers.com/about/#frame" })), "after mail.claim");
  assert.ok(out.includes(fill("en", "mail.badge", { play: "Play English", link: "https://play.logicers.com/about/#badge" })));
  assert.ok(out.includes("Nothing else is needed.\n"));
  assert.doesNotMatch(out, /take it off|just reply/i);
  const inside = tellText(Object.assign({}, g, { frame: 1 }), "https://play.logicers.com/en/g/game-en-1/", "L", "", false).text;
  assert.ok(!inside.includes("right on Play English"), "it plays here: no such line");
  assert.equal(word("en", "mail.reply"), "Nothing else is needed.");
});
