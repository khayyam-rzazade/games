/* Chat Links, 6 Dec 2026 (claude/play-findability-6dec.md, "Links"): every game reachable by links, and the games that play
   inside Play first. Each test fails on the code before it.
     1. The games that play inside Play (db.js insideOf) come first: rowOrder (the New places go to the newest of them; then every
        one that plays inside, then the others, each in the earlier order), the API, a language page's row, a kind page, the rail of
        the inside page (inside before daily), the dice (among them where the language has 10 or more), one sentence in About.
     2. A kind has real pages: /<lang>/<kind>/2/ ... of 60 games in the API's order, More a link to the next page, a link back from
        page 2 on, each with its canonical, its title with its number, its own tiles in JSON-LD and the trail, a place in the
        language's sitemap; "/1/" goes to the kind's own address; past the end, 404.
     3. A game page's row of the same kind: the four games that follow it in the kind's order, round at the end.
     4. The claim links say rel="nofollow".
     5. Prove it: a crawl that starts at "/" and follows only <a href> of the HTML (no script, no /api/) reaches every listed game's
        page of a language with 200 games in one kind. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { env, get, importGames, seedGames, one, resetBrakes, SITE } from "./lib.mjs";
import { rowOrder } from "../src/db.js";
import { word } from "../src/words.js";
import { pageName } from "../src/langs.js";

const D = 864e5;
const unesc = (s) => String(s).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const title = (t) => unesc((/<title>([^<]*)<\/title>/.exec(t) || [])[1]);
const canon = (t) => (/<link rel="canonical" href="([^"]*)">/.exec(t) || [])[1];
const graph = (t) => { const s = [...t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])); assert.equal(s.length, 1); return s[0]["@graph"]; };
/* the tiles of a kind page's list, in order (Logicers' own tiles out) */
const kindTiles = (t) => [...t.split('<ul class="tiles tiles-all"')[1].split("</ul>")[0].matchAll(/<li class="tile (?![^"]*tile-lg)[^"]*" data-game="([^"]+)"[^>]*><a class="tile-a[^"]*" href="\/es\/g\/([^/]+)\//g)].map((m) => ({ id: m[1], slug: m[2] }));   // a card's icon since chat Look
const rowSlugs = (html, kind) => [...(html.split(`id="h-${kind}"`)[1] || "").split("</section>")[0].matchAll(/<a class="tile-name" href="\/es\/g\/([^/]+)\/"/g)].map((m) => m[1]);
const sitemapUrls = (t) => [...t.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

/* a game as the code reads it: plays inside Play where listed, of another site, with a page, frame 1 and not turned off */
const ins = (id, at, more) => Object.assign({ id, name: id, listed_at: at * D, status: "listed", source: "seed", slug: id, lang: "es", frame: 1, frame_off: 0 }, more || {});
const out = (id, at, more) => ins(id, at, Object.assign({ frame: null }, more || {}));    // its look has not run: one of the others

test("1. rowOrder: the sold place, then the New places among the games that play inside, then those, then the others", () => {
  /* the New places go to the newest two that play inside, not to the newest of all */
  const games = [ins("in1", 1), ins("in2", 2), ins("in3", 3), out("out1", 9), out("out2", 10), ins("in4", 5, { daily: 0 })];
  const week = { in1: 10, in2: 5, in3: 1, in4: 1000, out1: 999 };
  assert.deepEqual(rowOrder(games, week).map((x) => x.id), ["in4", "in3", "in1", "in2", "out1", "out2"],
    "in4 and in3 are the New places (the newest that play inside, any time or daily); then in1 (10 players), in2 (5); then the others, out1 (999 players) before out2");
  assert.deepEqual(rowOrder(games, week).map((x) => x.place), [1, 2, 3, 4, 5, 6]);
  /* a daily game that plays inside comes before an any-time one that plays inside, then players: the order is the old one inside each part */
  const mix = [ins("a", 1, { daily: 0 }), ins("b", 2), out("c", 3), out("d", 4, { daily: 0 }), ins("e", 6), ins("f", 7), out("g", 8)];
  assert.deepEqual(rowOrder(mix, { a: 900, c: 900 }).map((x) => x.id), ["f", "e", "b", "a", "c", "g", "d"], "e and f the New places; b daily inside, a any time inside; then c, g daily others, d");
  /* the sold place stays first, whatever it is; the New place after it is the newest that plays inside */
  const sold = [ins("s", 4, { slot: 1, frame: null }), ins("i1", 1), out("o1", 9), ins("i2", 2)];
  assert.deepEqual(rowOrder(sold, {}).map((x) => x.id), ["s", "i2", "i1", "o1"]);
  assert.equal(rowOrder(sold, {})[0].sold, true);
  /* one game that plays inside takes one New place; the others follow in the old order (the listing date, the earlier first) */
  assert.deepEqual(rowOrder([ins("only", 1), out("o1", 9), out("o2", 10), out("o3", 4)], {}).map((x) => x.id), ["only", "o3", "o1", "o2"]);
  /* where nothing plays inside (every look still to come), the order is exactly the old one: the two newest first */
  assert.deepEqual(rowOrder([out("p1", 1), out("p2", 2), out("p3", 3), out("p4", 9), out("p5", 10)], { p1: 5, p2: 50 }).map((x) => x.id), ["p5", "p4", "p2", "p1", "p3"]);
  /* a game turned off by its maker (frame_off), a hidden or Logicers' own one does not play inside */
  const off = [ins("x1", 1, { frame_off: 1 }), ins("x2", 2, { status: "hidden" }), ins("x3", 3, { source: "logicers" }), ins("x4", 4, { slug: null }), ins("ok", 5)];
  assert.equal(rowOrder(off, {})[0].id, "ok");
  assert.deepEqual(rowOrder(off, {}).slice(1).map((x) => x.id), ["x1", "x2", "x3", "x4"], "the rest in the old order, none of them first");
});

async function inside(e, ...names) {
  for (const n of names) await e.DB.prepare("UPDATE games SET frame = 1 WHERE name = ?").bind(n).run();
}

test("1. the API, a language page's row and a kind page: the games that play inside first", async () => {
  const e = env();
  resetBrakes();
  await importGames(e, ["a", "b", "c", "d", "e", "f"].map((x, i) => ({ name: "G" + x, url: `https://${x}.example.com/`, lang: "es", kind: "words", line: "x", checked: "2026-11-" + (10 + i) })));
  assert.deepEqual((await get(e, "/api/es/games?kind=words")).json.games.map((x) => x.name), ["Gf", "Ge", "Ga", "Gb", "Gc", "Gd"],
    "nothing looked at yet: the old order (the New places the newest two, then the earlier first)");
  await inside(e, "Ga", "Gb", "Gd");
  const want = ["Gd", "Gb", "Ga", "Gc", "Ge", "Gf"];
  const api = (await get(e, "/api/es/games?kind=words")).json.games;
  assert.deepEqual(api.map((x) => x.name), want, "Gd and Gb the New places, then Ga, then the games not looked at");
  assert.deepEqual(api.map((x) => x.slot), [1, null, null, null, null, null]);
  assert.deepEqual(api.map((x) => !!x.inside), [true, true, true, false, false, false]);
  const slugs = want.map((n) => "g" + n[1].toLowerCase());
  assert.deepEqual(rowSlugs((await get(e, "/es/")).text, "words"), slugs, "the language page's row");
  assert.deepEqual(kindTiles((await get(e, "/es/words/")).text).map((x) => x.slug), slugs, "the kind page");
  /* a maker turns it off: the game goes down with the others */
  await e.DB.prepare("UPDATE games SET frame_off = 1 WHERE name = 'Gd'").run();
  assert.deepEqual((await get(e, "/api/es/games?kind=words")).json.games.map((x) => x.name), ["Gb", "Ga", "Gc", "Gd", "Ge", "Gf"]);
});

test("1. the inside page's rail: the games that play inside come before the daily ones", async () => {
  const e = env();
  await importGames(e, [
    { name: "Here", url: "https://here.example.com/", lang: "es", kind: "words", line: "x", checked: "2026-11-01" },
    { name: "Inside any time", url: "https://ia.example.com/", lang: "es", kind: "words", line: "x", checked: "2026-11-02", daily: 0 },
    { name: "Outside daily", url: "https://od.example.com/", lang: "es", kind: "words", line: "x", checked: "2026-11-03", daily: 1 },
    { name: "Inside daily", url: "https://id.example.com/", lang: "es", kind: "words", line: "x", checked: "2026-11-04", daily: 1 },
  ]);
  await inside(e, "Here", "Inside any time", "Inside daily");
  const id = async (n) => (await one(e, "SELECT id FROM games WHERE name = ?", n)).id;
  const rail = (await get(e, "/es/g/here/play/")).text.split('<aside class="in-more"')[1];
  assert.deepEqual([...rail.matchAll(/data-game="([a-z0-9]+)"/g)].map((m) => m[1]), [await id("Inside daily"), await id("Inside any time"), await id("Outside daily")],
    "the two that play inside (the daily one first), then the daily one that does not");
});

test("1. the dice draws among the games that play inside where the language has 10 or more, else among all", async () => {
  const e = env();
  const games = seedGames("es", 14, "words");
  await importGames(e, games);
  const names = games.map((g) => g.name);
  const dice = async () => (await get(e, "/api/es/dice")).json.games.filter((p) => !p[0].startsWith("lg-"));
  const idOf = async (n) => (await one(e, "SELECT id FROM games WHERE name = ?", n)).id;
  assert.equal((await dice()).length, 14, "no look yet: all of them");
  await inside(e, ...names.slice(0, 9));
  assert.equal((await dice()).length, 14, "9 that play inside: fewer than 10, all of them");
  await inside(e, names[9]);
  const ten = await dice();
  assert.deepEqual(ten.map((p) => p[0]).sort(), (await Promise.all(names.slice(0, 10).map(idOf))).sort(), "10: only those");
  assert.ok(ten.every((p) => p.length === 3 && /^\/es\/g\/[^/]+\/play\/$/.test(p[2])), "each with its inside page");
  /* a game turned off, or one to play any time, does not count among the 10 */
  await e.DB.prepare("UPDATE games SET frame_off = 1 WHERE name = ?").bind(names[0]).run();
  assert.equal((await dice()).length, 14, "9 again");
  await e.DB.prepare("UPDATE games SET frame_off = 0 WHERE name = ?").bind(names[0]).run();
  await e.DB.prepare("UPDATE games SET daily = 0 WHERE name = ?").bind(names[1]).run();
  assert.equal((await dice()).length, 13, "9 daily ones play inside: all the daily ones, and none to play any time");
  /* Logicers' own games of the language stay in the list, as before */
  await inside(e, names[10], names[11]);
  const all = (await get(e, "/api/es/dice")).json.games;
  assert.ok(all.some((p) => p[0].startsWith("lg-")), "Logicers' own are still there");
  assert.equal(all.filter((p) => !p[0].startsWith("lg-")).length, 11);
});

test("1. About says which games come first", async () => {
  const e = env();
  const t = (await get(e, "/about/")).text;
  assert.match(t, /Games that can be played here come first, and a maker's site allows it by letting play\.logicers\.com show it in a frame\./);
});

/* ---- 2. a kind's numbered pages ---- */
async function bigKind() {
  const e = env();
  resetBrakes();
  await importGames(e, seedGames("es", 130, "words"));                // 130 games, and Logicers' three Spanish word games
  return e;
}

test("2. a kind with 130 games has three pages: 60, 60 and 10, in the API's order", async () => {
  const e = await bigKind();
  const api = (await get(e, "/api/es/games?kind=words&n=100")).json.games, api2 = (await get(e, "/api/es/games?kind=words&from=100&n=100")).json.games;
  const order = api.concat(api2).map((g) => g.id);
  assert.equal(order.length, 130);
  const p1 = await get(e, "/es/words/"), p2 = await get(e, "/es/words/2/"), p3 = await get(e, "/es/words/3/");
  assert.deepEqual([p1.status, p2.status, p3.status], [200, 200, 200]);
  assert.deepEqual(kindTiles(p1.text).map((x) => x.id), order.slice(0, 60));
  assert.deepEqual(kindTiles(p2.text).map((x) => x.id), order.slice(60, 120));
  assert.deepEqual(kindTiles(p3.text).map((x) => x.id), order.slice(120), "the last page: what is left");
  assert.match(p1.text, /<li class="tile [^"]*tile-lg/, "Logicers' own word games on page 1");
  assert.doesNotMatch(p2.text, /<li class="tile [^"]*tile-lg/, "and only there");
  assert.doesNotMatch(p3.text, /<li class="tile [^"]*tile-lg/);
  assert.match(p2.text, /<b class="kind-n-n">130<\/b>/, "the count is the kind's whole: the makers' games, as the row's More (8 Dec 2026)");
  /* each page its own address and title; the number counts in the 60 characters */
  assert.equal(canon(p1.text), SITE + "/es/words/");
  assert.equal(canon(p2.text), SITE + "/es/words/2/");
  assert.equal(canon(p3.text), SITE + "/es/words/3/");
  const base = word("es", "seo.words_t") + " · " + pageName("es");
  assert.equal(title(p1.text), base, "page 1 keeps its title");
  assert.equal(title(p2.text), base + " · 2");
  assert.equal(title(p3.text), base + " · 3");
  assert.doesNotMatch(p2.text, /<meta name="robots"[^>]*noindex/, "a page of the kind is for search");
  assert.equal((await get(e, "/es/g/" + kindTiles(p3.text)[0].slug + "/")).status, 200);
});

test("2. More is a link to the next page, and from page 2 a link goes back", async () => {
  const e = await bigKind();
  const p1 = (await get(e, "/es/words/")).text, p2 = (await get(e, "/es/words/2/")).text, p3 = (await get(e, "/es/words/3/")).text;
  assert.ok(p1.includes('<a class="btn btn-more" href="/es/words/2/" rel="next" data-more="words" data-from="60">' + word("es", "more") + "</a>"), "More on page 1: a link, still taken over by portal.js (data-more)");
  assert.doesNotMatch(p1, /btn-prev/, "nothing before page 1");
  assert.ok(p2.includes('<a class="btn btn-more" href="/es/words/3/" rel="next" data-more="words" data-from="120">'), "page 2: More goes on from place 120");
  assert.match(p2, /<a class="btn btn-more btn-prev" href="\/es\/words\/" rel="prev"><svg[^>]*><use[^>]*#i-back"><\/use><\/svg><span>1<\/span><\/a>/, "back to page 1: its own address, the number, no word");
  assert.doesNotMatch(p3, /data-more=/, "the last page has no More");
  assert.match(p3, /<a class="btn btn-more btn-prev" href="\/es\/words\/2\/" rel="prev">[\s\S]*?<span>2<\/span><\/a>/);
  assert.doesNotMatch(p1 + p2 + p3, /<(button|a)[^>]*btn-more[^>]*hidden/, "no hidden More: it works without a script");
  /* a link fills its line where a button does not: More, now a link, and the link back keep the button's width (portal.css) */
  const css = fs.readFileSync(new URL("../../../portal/a/portal.css", import.meta.url), "utf8");
  assert.match(css, /\n\.btn-more \{[^}]*\binline-size: fit-content;[^}]*\}/, "More keeps its width");
  /* the same words as before: no new word on a page (the page numbers are digits) */
  const words = (t) => [...t.replace(/<ul class="tiles tiles-all"[\s\S]*?<\/ul>|<head>[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<template[\s\S]*?<\/template>|<svg[\s\S]*?<\/svg>/g, "").matchAll(/>([^<>]*[^\s<>][^<>]*)</g)].map((m) => m[1].trim()).filter((s) => !/^\d+$/.test(s));
  const w1 = new Set(words(p1));
  for (const w of words(p2)) assert.ok(w1.has(w), "no new word on page 2: " + w);
});

test("2. each page: its own tiles in JSON-LD, with their places in the kind, and the trail", async () => {
  const e = await bigKind();
  const api = (await get(e, "/api/es/games?kind=words&n=100")).json.games, api2 = (await get(e, "/api/es/games?kind=words&from=100&n=100")).json.games;
  const order = api.concat(api2);
  const p2 = (await get(e, "/es/words/2/")).text;
  const g = graph(p2), list = g.find((x) => x["@type"] === "ItemList"), trail = g.find((x) => x["@type"] === "BreadcrumbList");
  assert.equal(list.itemListElement.length, 60);
  assert.equal(list.numberOfItems, 60);
  assert.deepEqual(list.itemListElement.map((x) => x.position), Array.from({ length: 60 }, (_, i) => 61 + i), "places 61 to 120 of the kind");
  assert.deepEqual(list.itemListElement.map((x) => x.url), order.slice(60, 120).map((x) => SITE + "/es/g/" + x.slug + "/"));
  assert.deepEqual(trail.itemListElement.map((x) => [x.position, x.name, x.item]), [
    [1, "Play Logicers", SITE + "/"], [2, pageName("es"), SITE + "/es/"], [3, word("es", "cat.words"), SITE + "/es/words/"], [4, "2", undefined]],
  "the trail goes through the kind's first page; the last item is this page, without an address");
  const p1 = graph((await get(e, "/es/words/")).text);
  assert.deepEqual(p1.find((x) => x["@type"] === "BreadcrumbList").itemListElement.map((x) => x.position), [1, 2, 3], "page 1's trail as before");
  assert.deepEqual(p1.find((x) => x["@type"] === "ItemList").itemListElement.map((x) => x.position).slice(0, 2), [1, 2]);
});

test("2. an address past the end, or not a page, is a 404; /1/ goes to the kind's own address", async () => {
  const e = await bigKind();
  await importGames(e, seedGames("es", 60, "maps", "Map").concat(seedGames("es", 61, "numbers", "Num")));
  for (const p of ["/es/words/4/", "/es/words/99/", "/es/words/0/", "/es/words/02/", "/es/words/x/", "/es/words/2x/", "/es/words/-1/", "/es/screen/2/", "/es/screen/", "/es/maps/2/", "/es/numbers/3/", "/es/g/2/"]) {
    const r = await get(e, p);
    assert.equal(r.status, 404, p);
    assert.match(r.text, /<meta name="robots" content="noindex">/, p + " is not indexed");
  }
  const one1 = await get(e, "/es/words/1/");
  assert.equal(one1.status, 301);
  assert.equal(one1.headers.get("Location"), SITE + "/es/words/");
  assert.equal((await get(e, "/es/maps/")).status, 200);
  assert.doesNotMatch((await get(e, "/es/maps/")).text, /data-more=/, "60 games: one page, no More");
  const n1 = (await get(e, "/es/numbers/")).text, n2 = await get(e, "/es/numbers/2/");
  assert.match(n1, /<a class="btn btn-more" href="\/es\/numbers\/2\/"/, "61 games: a second page");
  assert.equal(n2.status, 200);
  assert.equal(kindTiles(n2.text).length, 1);
  assert.equal((await get(e, "/de/words/2/")).status, 302, "a language that is not open goes to the wall, as before");
});

test("2. the language's sitemap lists the pages of a kind", async () => {
  const e = await bigKind();
  await importGames(e, seedGames("es", 60, "maps", "Map").concat(seedGames("es", 61, "numbers", "Num")));
  const urls = sitemapUrls((await get(e, "/es/sitemap.xml")).text);
  for (const u of ["/es/", "/es/words/", "/es/words/2/", "/es/words/3/", "/es/maps/", "/es/numbers/", "/es/numbers/2/"]) assert.ok(urls.includes(SITE + u), u);
  for (const u of ["/es/words/4/", "/es/words/1/", "/es/maps/2/", "/es/numbers/3/", "/es/screen/"]) assert.ok(!urls.includes(SITE + u), "not " + u);
  assert.equal(urls.filter((u) => /\/es\/g\//.test(u)).length, 130 + 60 + 61, "and every game's page, as before");
  assert.equal(new Set(urls).size, urls.length, "each once");
});

/* ---- 3. a game's neighbours ---- */
test("3. a game page's row of the same kind: the six games that follow it, round at the end (four until chat Fix, 14 Dec 2026)", async () => {
  const e = env();
  resetBrakes();
  await importGames(e, seedGames("es", 9, "words").concat(seedGames("es", 2, "maps", "Map")));
  const order = (await get(e, "/api/es/games?kind=words")).json.games;
  assert.equal(order.length, 9);
  const same = async (slug) => {
    const t = (await get(e, "/es/g/" + slug + "/")).text;
    return [...t.match(/id="h-same"[\s\S]*?<\/section>/)[0].matchAll(/<a class="tile-name" href="\/es\/g\/([^/]+)\/"/g)].map((m) => m[1]);
  };
  for (const i of [0, 3, 4, 5, 8]) {
    const want = [1, 2, 3, 4, 5, 6].map((k) => order[(i + k) % 9].slug);
    assert.deepEqual(await same(order[i].slug), want, "game " + (i + 1) + " of 9: the six after it" + (i > 2 ? " (round at the end)" : ""));
  }
  /* a kind of five: the four others, from the one after it; of three: the two others */
  const e2 = env();
  await importGames(e2, seedGames("es", 5, "words"));
  const o2 = (await get(e2, "/api/es/games?kind=words")).json.games;
  const t2 = (await get(e2, "/es/g/" + o2[3].slug + "/")).text.match(/id="h-same"[\s\S]*?<\/section>/)[0];
  assert.deepEqual([...t2.matchAll(/<a class="tile-name" href="\/es\/g\/([^/]+)\/"/g)].map((m) => m[1]), [o2[4].slug, o2[0].slug, o2[1].slug, o2[2].slug]);
  const e3 = env();
  await importGames(e3, seedGames("es", 3, "words"));
  const o3 = (await get(e3, "/api/es/games?kind=words")).json.games;
  const t3 = (await get(e3, "/es/g/" + o3[1].slug + "/")).text.match(/id="h-same"[\s\S]*?<\/section>/)[0];
  assert.deepEqual([...t3.matchAll(/<a class="tile-name" href="\/es\/g\/([^/]+)\/"/g)].map((m) => m[1]), [o3[2].slug, o3[0].slug]);
});

/* ---- 4. the claim links ---- */
test("4. the claim links say nofollow", async () => {
  const e = env();
  await importGames(e, seedGames("es", 2, "words"));
  const g = (await get(e, "/es/g/game-es-1/")).text;
  assert.match(g, /<a class="btn btn-claim" href="\/claim\/\?g=[a-z0-9-]+" rel="nofollow">/, "Claim on a game's page");
  assert.match(g, /<a class="btn btn-claim sheet-claim" href="\/claim\/" rel="nofollow" hidden>/, "and the one in the add sheet");
  for (const p of ["/", "/es/", "/es/words/", "/about/"]) {
    const t = (await get(e, p)).text;
    for (const m of t.matchAll(/<a [^>]*href="\/claim\/[^"]*"[^>]*>/g)) assert.match(m[0], /rel="nofollow"/, p + ": " + m[0]);
  }
});

/* ---- 5. prove it ---- */
test("5. a crawl from / that follows only links in the HTML reaches every game of a language with 200 games in one kind", async () => {
  const e = env();
  resetBrakes();
  const games = seedGames("es", 200, "other", "Other");
  await importGames(e, games);
  const SKIP = /^\/(api|admin|claim|maker|a|p|b)\//;
  const seen = new Set(["/"]), queue = ["/"], gamePages = new Set();
  while (queue.length) {
    const path = queue.shift();
    const r = await get(e, path);
    if (r.status !== 200) continue;
    if (/^\/es\/g\/[^/]+\/$/.test(path)) gamePages.add(path);
    const html = r.text.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<template[\s\S]*?<\/template>/g, "");
    for (const m of html.matchAll(/<a\s[^>]*?href="([^"#?]*)"/g)) {
      const href = unesc(m[1]);
      if (!href.startsWith("/") || href.startsWith("//") || SKIP.test(href) || /\.[a-z0-9]{1,8}$/i.test(href) || seen.has(href)) continue;
      seen.add(href);
      queue.push(href);
    }
  }
  const slugs = (await e.DB.prepare("SELECT slug FROM games WHERE lang = 'es' AND source = 'seed' AND kind = 'other'").all()).results.map((r) => "/es/g/" + r.slug + "/");
  assert.equal(slugs.length, 200);
  const missed = slugs.filter((p) => !gamePages.has(p));
  assert.equal(missed.length, 0, missed.length + " of 200 game pages no link leads to, e.g. " + missed.slice(0, 3).join(" "));
  assert.ok(seen.has("/es/other/2/") && seen.has("/es/other/4/") && !seen.has("/es/other/5/"), "through the kind's four pages");
});
