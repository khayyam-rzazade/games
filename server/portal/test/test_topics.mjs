/* Chat Topics, 6 Dec 2026 (claude/play-findability-6dec.md, "Topics"): pages for the topics people type ("dle games anime"), in
   their own words: /en/anime/. Each test fails on the code before it (there was no src/topics.js, no table tags, no /admin/tags).
     1. The vocabulary (src/topics.js): the plan's 26 topics, none a kind's name, each with an English name and a line in the kind
        lines' pattern; English only (TOPIC_LANGS).
     2. The table tags and POST /admin/tags: the admin key only, by address in a language (English when none), a game's topics
        replaced by the call's list, every refusal named; a deleted game takes its topics with it.
     3. A topic's page from 12 listed games: its name, line, count, the games in row order (those that play inside first), its title
        from the line, canonical, JSON-LD list and trail; no page in a language without topics, for a word not in the vocabulary, or
        under 12 games (a hidden game does not count).
     4. Paged as the kinds (chat Links): 60 a page in the API's order, More a link that carries the topic, the way back, "/1/" and
        past the end, and every page in the language's sitemap (a topic under 12 games in none).
     5. Where they show: one row of chips on the English page (names only, the topics that have a page, most games first), on a kind
        page the topics that have games of the kind, on a game page its topics beside its kind; nothing in Spanish.
     6. A crawl from "/" that follows only <a href> of the HTML reaches every page of every topic.
     7. scripts/tags.mjs reads seed/tags-<lang>-<n>.json, leaves out what is not in the vocabulary, counts, and sends (again: nothing
        changes); the import and the seed tests leave the tag files out; the tag files in seed/ (Tag1, Tag2) name seed games and
        topics of the vocabulary only. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, admin, importGames, seedGames, resetBrakes, A, R, SITE, WEB } from "./lib.mjs";
import { TOPICS, TOPIC_LANGS, TOPIC_MIN, TOPIC_MAX, TOPIC_ICON, topicName, topicLine, isTopic } from "../src/topics.js";
import { KINDS } from "../src/db.js";
import { topicTitle, KIND_MAX } from "../src/pages.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const unesc = (s) => String(s).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const title = (t) => unesc((/<title>([^<]*)<\/title>/.exec(t) || [])[1]);
const canon = (t) => (/<link rel="canonical" href="([^"]*)">/.exec(t) || [])[1];
const desc = (t) => unesc((/<meta name="description" content="([^"]*)">/.exec(t) || [])[1]);
const graph = (t) => { const s = [...t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])); assert.equal(s.length, 1); return s[0]["@graph"]; };
const sitemapUrls = (t) => [...t.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
/* the tiles of a kind or topic page's list, in order (Logicers' own out) */
const listTiles = (t, lang) => [...t.split('<ul class="tiles tiles-all"')[1].split("</ul>")[0].matchAll(new RegExp(`<li class="tile (?![^"]*tile-lg)[^"]*" data-game="([^"]+)"[^>]*><a class="tile-a[^"]*" href="/${lang || "en"}/g/([^/]+)/`, "g"))].map((m) => m[1]);   // a card's icon (chat Look)
/* the chips of a page: [[href, name], ...], or null where it has none */
const chips = (t) => { const m = /<nav class="topics[^"]*" aria-label="([^"]*)"><ul class="topics-l" role="list">([\s\S]*?)<\/ul><\/nav>/.exec(t); return m ? [...m[2].matchAll(/<a class="topic-a" href="([^"]+)">([^<]+)<\/a>/g)].map((x) => [x[1], unesc(x[2])]) : null; };
const tag = async (e, list) => { const r = await admin(e, "tags", { key: A, games: list }); assert.ok(r.json && r.json.ok, r.text); return r.json; };
const tagRows = async (e) => (await e.DB.prepare("SELECT g.name, t.tag FROM tags t JOIN games g ON g.id = t.game ORDER BY g.name, t.tag").all()).results.map((r) => r.name + ":" + r.tag);

test("1. the vocabulary: the plan's 26 topics, none a kind's name, an English name and a line each; English only", () => {
  assert.deepEqual(TOPICS, ["anime", "movies", "tv", "video-games", "pokemon", "football", "basketball", "american-football", "baseball", "hockey",
    "motorsport", "flags", "countries", "cities", "history", "science", "animals", "food", "cars", "books", "art", "math", "sudoku", "crossword",
    "chess", "kids"], "the plan's list, in its order: the whole vocabulary");
  assert.deepEqual(TOPIC_LANGS, ["en"]);
  assert.equal(TOPIC_MIN, 12); assert.equal(TOPIC_MAX, 3);
  for (const t of TOPICS) {
    assert.ok(!KINDS.includes(t) && t !== "g" && t !== "sitemap.xml", t + ": never a kind's name (nor a game's or the sitemap's address)");
    assert.match(t, /^[a-z]+(-[a-z]+)*$/, t + ": an address word");
    assert.ok(isTopic(t));
    assert.ok(topicName("en", t).trim(), t + ": a name");
    assert.match(topicLine("en", t), /^Daily [^:]+ in English: a new (game|puzzle) every day\. Free, no sign-up\.$/, t + ": the kind lines' pattern");
    assert.doesNotMatch(topicName("en", t) + topicLine("en", t), /Wordle/, t + ": no Wordle");
    assert.ok(KINDS.includes(TOPIC_ICON[t]), t + ": a kind's icon");
    assert.ok([...topicTitle("en", t, "Play English", 1)].length <= 60, t + ": its title fits 60 characters");
    assert.ok(topicTitle("en", t, "Play English", 1).endsWith(" · Play English"), t + ": with the page's name");
  }
  assert.equal(topicTitle("en", "anime", "Play English", 1), "Daily anime games in English · Play English");
  assert.equal(topicTitle("en", "anime", "Play English", 3), "Daily anime games in English · Play English · 3");
  assert.ok(!isTopic("music") && !isTopic("zombies") && !isTopic("") && !isTopic(undefined));
});

test("2. POST /admin/tags: the admin key, by address (English when no language), a game's topics replaced, every refusal named", async () => {
  const e = env();
  resetBrakes();
  const g = seedGames("en", 4, "words", "Tg").concat(seedGames("es", 1, "words", "Tg"));
  await importGames(e, g);
  assert.equal((await admin(e, "tags", { key: R, games: [{ url: g[0].url, tags: ["anime"] }] })).json.e, "admin_only", "the weekly review's key cannot");
  assert.equal((await admin(e, "tags", { key: "wrong", games: [{ url: g[0].url, tags: ["anime"] }] })).json.e, "key");
  assert.equal((await admin(e, "tags", { key: A, games: [] })).json.e, "games");
  const big = await admin(e, "tags", { key: A, games: Array.from({ length: 501 }, () => ({ url: g[0].url, tags: [] })) });
  assert.equal(big.status, 413); assert.equal(big.json.e, "big");
  const r = await tag(e, [
    { url: g[0].url, tags: ["anime", "kids"] },                                   // 0 written
    { url: "https://www." + g[1].url.slice(8) + "?utm_source=x", tags: ["flags", "flags"] },   // 1 the address as the duplicate rule reads it; once
    { url: "https://nowhere.example.org/", tags: ["art"] },                       // 2 nogame
    { url: g[0].url, tags: ["art"] },                                             // 3 twice
    { url: g[2].url, tags: ["zombies"] },                                         // 4 tag
    { url: g[2].url, tags: ["anime", "tv", "movies", "kids"] },                   // 5 tags (more than 3)
    { url: "not an address", tags: [] },                                          // 6 url
    { url: g[3].url, lang: "xx", tags: ["art"] },                                 // 7 lang
    { url: "https://logicers.com/paint-the-map/", tags: ["kids"] },                 // 8 Logicers' own: not a game of the makers'
    { url: g[4].url, tags: ["art"] },                                             // 9 a Spanish game, no language given: English, none there
    { url: g[4].url, lang: "es", tags: ["art"] },                                 // 10 the Spanish game
    { url: g[2].url, tags: "anime" },                                             // 11 tags (not a list)
  ]);
  assert.deepEqual(r.skipped, [{ i: 2, e: "nogame" }, { i: 3, e: "twice" }, { i: 4, e: "tag", tag: "zombies" }, { i: 5, e: "tags" }, { i: 6, e: "url" },
    { i: 7, e: "lang" }, { i: 8, e: "nogame" }, { i: 9, e: "nogame" }, { i: 11, e: "tags" }]);
  assert.equal(r.set, 3); assert.equal(r.tags, 4);
  assert.deepEqual(await tagRows(e), ["Tg en 1:anime", "Tg en 1:kids", "Tg en 2:flags", "Tg es 1:art"]);
  /* a game's topics are the call's list: replaced, and taken off with an empty one; the same call again changes nothing */
  await tag(e, [{ url: g[0].url, tags: ["tv"] }, { url: g[1].url, tags: [] }]);
  assert.deepEqual(await tagRows(e), ["Tg en 1:tv", "Tg es 1:art"]);
  await tag(e, [{ url: g[0].url, tags: ["tv"] }, { url: g[1].url, tags: [] }]);
  assert.deepEqual(await tagRows(e), ["Tg en 1:tv", "Tg es 1:art"]);
  /* a deleted game takes its topics with it */
  const id = (await e.DB.prepare("SELECT id FROM games WHERE name = 'Tg en 1'").first()).id;
  assert.equal((await admin(e, "act", { key: A, game: id, action: "delete" })).json.ok, true);
  assert.deepEqual(await tagRows(e), ["Tg es 1:art"]);
  assert.equal((await e.DB.prepare("SELECT COUNT(*) AS n FROM tags WHERE game = ?").bind(id).first()).n, 0);
});

/* English games with a topic: n games of `kind`, named <base> en 1..n, with the topics given */
async function topicGames(e, n, kind, base, tags) {
  const g = seedGames("en", n, kind, base);
  await importGames(e, g);
  await tag(e, g.map((x) => ({ url: x.url, tags })));
  return g;
}

test("3. a topic's page from 12 listed games: name, line, count, the games in row order, title, canonical, JSON-LD list and trail", async () => {
  const e = env();
  resetBrakes();
  const g = await topicGames(e, 11, "words", "An", ["anime"]);
  assert.equal((await get(e, "/en/anime/")).status, 404, "11 games: no page yet");
  const g12 = await topicGames(e, 1, "screen", "Ax", ["anime"]);
  /* two that play inside Play come first (chat Links' order), whatever their date */
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE name IN ('An en 2', 'An en 3')").run();
  const r = await get(e, "/en/anime/");
  assert.equal(r.status, 200);
  const t = r.text;
  assert.equal(title(t), "Daily anime games in English · Play English");
  assert.equal(canon(t), SITE + "/en/anime/");
  assert.equal(desc(t), "Daily anime games in English: a new game every day. Free, no sign-up.");
  assert.doesNotMatch(t, /<meta name="robots"/, "a topic's page is for search");
  assert.match(t, /<body class="pl pl-kind pl-topic[ "]/);
  assert.match(t, /<h1 class="kind-h"><svg class="ico kind-ico"[^>]*><use href="[^"]*#k-screen"><\/use><\/svg><span>Anime<\/span><span class="kind-n"><b class="kind-n-n">12<\/b><span class="kind-n-w">in all<\/span><\/span><\/h1>/);
  assert.match(t, /<p class="lede lede-foot lede-kind">Daily anime games in English: a new game every day\. Free, no sign-up\.<\/p>/);   // at the foot (chat Look)
  const ids = listTiles(t);
  assert.equal(ids.length, 12, "the twelve, and no Logicers tile");
  assert.doesNotMatch(t.split('<ul class="tiles tiles-all"')[1].split("</ul>")[0], /tile-lg/);
  const byName = Object.fromEntries((await e.DB.prepare("SELECT id, name FROM games WHERE lang = 'en'").all()).results.map((x) => [x.id, x.name]));
  assert.deepEqual(ids.slice(0, 2).map((id) => byName[id]).sort(), ["An en 2", "An en 3"], "the games that play inside first");
  const api = (await get(e, "/api/en/games?topic=anime&n=100")).json;
  assert.deepEqual(api.games.map((x) => x.id), ids, "the API's topic order is the page's");
  assert.doesNotMatch(t, /class="btn btn-more"/, "one page: no More");
  assert.doesNotMatch(t, /id="row-mine"/, "no Yours row (it is a kind's)");
  const [list, trail] = graph(t);
  assert.equal(list["@type"], "ItemList"); assert.equal(list.name, "Anime"); assert.equal(list.numberOfItems, 12);
  assert.equal(list.itemListElement[0].position, 1);
  assert.match(list.itemListElement[0].url, /^https:\/\/play\.logicers\.com\/en\/g\/[^/]+\/$/);
  assert.equal(trail["@type"], "BreadcrumbList");
  assert.deepEqual(trail.itemListElement.map((x) => [x.position, x.name, x.item]), [[1, "Play Logicers", SITE + "/"], [2, "Play English", SITE + "/en/"], [3, "Anime", undefined]]);
  /* the page's data: a kind page's for portal.js (the view counted, More), with its topic */
  const data = JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec(t)[1]);
  assert.equal(data.page, "kind"); assert.equal(data.topic, "anime"); assert.equal(data.kind, undefined);
  /* a game that is not daily: "and more", as the kinds' lines */
  await e.DB.prepare("UPDATE games SET daily = 0 WHERE name = 'An en 5'").run();
  assert.match((await get(e, "/en/anime/")).text, /<p class="lede lede-foot lede-kind">Daily anime games in English: a new game every day\. Free, no sign-up\. Plus games to play any time\.<\/p>/);
  /* a hidden game does not count: 11 again, no page */
  await e.DB.prepare("UPDATE games SET status = 'hidden' WHERE name = 'An en 1'").run();
  assert.equal((await get(e, "/en/anime/")).status, 404);
  await e.DB.prepare("UPDATE games SET status = 'listed' WHERE name = 'An en 1'").run();
  /* no page for a word not in the vocabulary, in a language without topics, or through the API */
  assert.equal((await get(e, "/en/zombies/")).status, 404);
  const es = seedGames("es", 12, "words", "Es");
  await importGames(e, es);
  await tag(e, es.map((x) => ({ url: x.url, tags: ["anime"], lang: "es" })));
  assert.equal((await get(e, "/es/anime/")).status, 404, "Spanish has no topic names yet");
  assert.equal((await get(e, "/api/es/games?topic=anime")).json.e, "bad");
  assert.equal((await get(e, "/api/en/games?topic=zombies")).json.e, "bad");
  /* the kinds are untouched */
  assert.equal((await get(e, "/en/words/")).status, 200);
  assert.ok(g.length && g12.length);
});

test("4. paged as the kinds: 60 a page in the API's order, More with its topic, the way back, /1/ and past the end, the sitemap", async () => {
  const e = env();
  resetBrakes();
  await topicGames(e, 70, "words", "Pw", ["football"]);
  await topicGames(e, 60, "sport", "Ps", ["football", "kids"]);
  await topicGames(e, 5, "maps", "Fl", ["flags"]);
  const p1 = (await get(e, "/en/football/")).text, p2 = (await get(e, "/en/football/2/")).text, p3r = await get(e, "/en/football/3/");
  assert.equal(p3r.status, 200);
  const p3 = p3r.text;
  assert.deepEqual([listTiles(p1).length, listTiles(p2).length, listTiles(p3).length], [KIND_MAX, KIND_MAX, 10]);
  const api = [];
  for (let from = 0; from !== null;) { const j = (await get(e, `/api/en/games?topic=football&from=${from}&n=100`)).json; api.push(...j.games.map((x) => x.id)); from = j.next; }
  assert.deepEqual(listTiles(p1).concat(listTiles(p2), listTiles(p3)), api, "the pages are the API's order, cut in 60s");
  assert.equal(new Set(api).size, 130);
  assert.match(p1, /<a class="btn btn-more" href="\/en\/football\/2\/" rel="next" data-more="football" data-topic="football" data-from="60">More<\/a>/);
  assert.match(p2, /<a class="btn btn-more" href="\/en\/football\/3\/" rel="next" data-more="football" data-topic="football" data-from="120">More<\/a>/);
  assert.match(p2, /<a class="btn btn-more btn-prev" href="\/en\/football\/" rel="prev">/);
  assert.match(p3, /<a class="btn btn-more btn-prev" href="\/en\/football\/2\/" rel="prev">/);
  assert.doesNotMatch(p3, /rel="next"/);
  assert.equal(title(p2), "Daily football (soccer) games in English · Play English · 2");
  assert.equal(canon(p2), SITE + "/en/football/2/");
  const [list, trail] = graph(p2);
  assert.equal(list.itemListElement[0].position, 61, "page 2's list starts at place 61");
  assert.deepEqual(trail.itemListElement.map((x) => [x.name, x.item]), [["Play Logicers", SITE + "/"], ["Play English", SITE + "/en/"], ["Football", SITE + "/en/football/"], ["2", undefined]]);
  const one = await get(e, "/en/football/1/");
  assert.equal(one.status, 301); assert.equal(one.headers.get("Location"), SITE + "/en/football/");
  for (const p of ["/en/football/4/", "/en/football/0/", "/en/football/x/", "/en/football/2/3/", "/en/flags/", "/en/flags/2/"]) assert.equal((await get(e, p)).status, 404, p);
  const urls = sitemapUrls((await get(e, "/en/sitemap.xml")).text);
  for (const u of ["/en/football/", "/en/football/2/", "/en/football/3/", "/en/kids/"]) assert.ok(urls.includes(SITE + u), u + " in the sitemap");
  assert.ok(!urls.includes(SITE + "/en/football/4/") && !urls.includes(SITE + "/en/kids/2/"));
  assert.ok(!urls.some((u) => u.includes("/en/flags/")), "a topic with 5 games has no page and no place in the sitemap");
  assert.ok(!sitemapUrls((await get(e, "/en/sitemap.xml")).text).some((u) => /\/en\/(anime|tv)\//.test(u)));
});

test("5. where they show: chips on the English page and its kind pages, a game's topics beside its kind; none in Spanish", async () => {
  const e = env();
  resetBrakes();
  const an = await topicGames(e, 10, "words", "Aw", ["anime"]);
  await topicGames(e, 4, "screen", "As", ["anime"]);
  await topicGames(e, 12, "sport", "Fo", ["football"]);
  await topicGames(e, 5, "maps", "Fl", ["flags"]);
  await tag(e, [{ url: an[0].url, tags: ["anime", "flags", "kids"] }]);
  const en = (await get(e, "/en/")).text;
  assert.deepEqual(chips(en), [["/en/anime/", "Anime"], ["/en/football/", "Football"]], "the topics with a page, most games first; no Flags (6), no Kids (1)");
  assert.match(en, /<nav class="topics" aria-label="Topics">/, "named for a screen reader; no word on the page");
  const at = en.indexOf('<nav class="topics"');
  assert.ok(at < en.indexOf('<section class="row row-lg') && at > en.indexOf('id="row-mine"'), "after Yours and the lists, before From Logicers (chat Look)");
  assert.deepEqual(chips((await get(e, "/en/words/")).text), [["/en/anime/", "Anime"]], "Words: the topics that have word games");
  assert.deepEqual(chips((await get(e, "/en/screen/")).text), [["/en/anime/", "Anime"]]);
  assert.deepEqual(chips((await get(e, "/en/sport/")).text), [["/en/football/", "Football"]]);
  assert.equal(chips((await get(e, "/en/maps/")).text), null, "Maps: Flags has no page, so no row");
  const kw = (await get(e, "/en/words/")).text;
  assert.ok(kw.indexOf('<nav class="topics topics-kind"') > kw.indexOf('<p class="lede lede-kind">') && kw.indexOf('<nav class="topics topics-kind"') < kw.indexOf('<ul class="tiles tiles-all"'), "under the kind's line, before its games");
  /* a game page: its topics with a page, beside its kind, in the vocabulary's order */
  const slug = (await e.DB.prepare("SELECT slug FROM games WHERE name = 'Aw en 1'").first()).slug;
  const gp = (await get(e, `/en/g/${slug}/`)).text;
  assert.match(gp, /<p class="game-meta"><a class="game-kind-a" href="\/en\/words\/">Words<\/a><span class="game-dot" aria-hidden="true">·<\/span><a class="game-topic-a" href="\/en\/anime\/">Anime<\/a>(<span class="game-dot"|<\/p>)/);
  assert.doesNotMatch(gp, /href="\/en\/(flags|kids)\/"/, "no link to a topic without a page");
  const other = (await e.DB.prepare("SELECT slug FROM games WHERE name = 'Fo en 1'").first()).slug;
  assert.match((await get(e, `/en/g/${other}/`)).text, /<a class="game-topic-a" href="\/en\/football\/">Football<\/a>/);
  /* Spanish: tagged games, and still no chips, no topic links */
  const es = seedGames("es", 12, "words", "Es");
  await importGames(e, es);
  await tag(e, es.map((x) => ({ url: x.url, tags: ["anime"], lang: "es" })));
  const esPage = (await get(e, "/es/")).text, esKind = (await get(e, "/es/words/")).text;
  assert.equal(chips(esPage), null); assert.equal(chips(esKind), null);
  const esSlug = (await e.DB.prepare("SELECT slug FROM games WHERE name = 'Es es 1'").first()).slug;
  assert.doesNotMatch((await get(e, `/es/g/${esSlug}/`)).text, /game-topic-a/);
  /* a language page with no topic that has a page: no row at all */
  const e2 = env();
  await topicGames(e2, 3, "words", "Few", ["anime"]);
  assert.equal(chips((await get(e2, "/en/")).text), null);
});

test("6. a crawl from / that follows only links in the HTML reaches every page of every topic", async () => {
  const e = env();
  resetBrakes();
  await topicGames(e, 130, "other", "Cr", ["chess"]);
  await topicGames(e, 12, "numbers", "Su", ["sudoku"]);
  const SKIP = /^\/(api|admin|claim|maker|a|p|b)\//;
  const seen = new Set(["/"]), queue = ["/"];
  while (queue.length) {
    const p = queue.shift();
    const r = await get(e, p);
    if (r.status !== 200 || /^\/en\/g\//.test(p)) continue;                       // the topic pages are what this looks for
    const html = r.text.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<template[\s\S]*?<\/template>/g, "");
    for (const m of html.matchAll(/<a\s[^>]*?href="([^"#?]*)"/g)) {
      const href = unesc(m[1]);
      if (!href.startsWith("/") || href.startsWith("//") || SKIP.test(href) || /\.[a-z0-9]{1,8}$/i.test(href) || seen.has(href)) continue;
      seen.add(href);
      queue.push(href);
    }
  }
  for (const p of ["/en/chess/", "/en/chess/2/", "/en/chess/3/", "/en/sudoku/"]) assert.ok(seen.has(p), p + " is reached by links");
  assert.ok(!seen.has("/en/chess/4/"));
});

test("7. scripts/tags.mjs: reads the tag files, leaves out what is not in the vocabulary, counts, sends; the import skips them", async () => {
  const m = await import("../scripts/tags.mjs");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tags-"));
  const g = seedGames("en", 3, "words", "Sc");
  fs.writeFileSync(path.join(dir, "tags-en-1.json"), JSON.stringify([{ url: g[0].url, tags: ["anime", "kids"] }, { url: g[1].url, tags: ["zombies"] },
    { url: g[2].url, tags: ["art", "tv", "food", "math"] }, { tags: ["art"] }]));
  fs.writeFileSync(path.join(dir, "tags-en-2.json"), JSON.stringify([{ url: g[1].url, tags: ["flags"] }, { url: g[0].url, tags: ["tv"] }]));
  fs.writeFileSync(path.join(dir, "en.json"), "[]");
  const files = m.tagFiles(dir);
  assert.deepEqual(files.map((f) => path.basename(f)), ["tags-en-1.json", "tags-en-2.json"], "the tag files only, in name order");
  const { entries, problems } = m.readTags(files);
  assert.deepEqual(entries.map((x) => [x.url, x.tags, x.lang]), [[g[0].url, ["anime", "kids"], "en"], [g[1].url, ["flags"], "en"]]);
  assert.equal(problems.length, 4, problems.join("\n"));
  assert.ok(problems.some((p) => /not a topic: zombies/.test(p)) && problems.some((p) => /more than 3/.test(p)) && problems.some((p) => /no address/.test(p))
    && problems.some((p) => /also in tags-en-1\.json #1/.test(p)), "each problem named");
  const c = m.countOf(entries).en;
  assert.equal(c.anime, 1); assert.equal(c.flags, 1); assert.equal(c.tv, 0); assert.equal(Object.keys(c).length, TOPICS.length);
  /* sent to the Worker, as from Terminal (the tests' fetch hands the address to the Worker) */
  const e = env();
  resetBrakes();
  await importGames(e, g);
  WEB.set("https://tags.example/admin/tags", async (href, init) => { const r = await admin(e, "tags", JSON.parse(init.body)); return new Response(r.text, { status: r.status }); });
  const s = await m.send(entries.concat([{ url: "https://nowhere.example.org/", tags: ["art"], lang: "en" }]), "https://tags.example/", A);
  assert.deepEqual(s, { sent: 3, set: 2, tags: 3, skipped: [{ url: "https://nowhere.example.org/", e: "nogame" }] });
  assert.deepEqual(await tagRows(e), ["Sc en 1:anime", "Sc en 1:kids", "Sc en 2:flags"]);
  await m.send(entries, "https://tags.example/", A);
  assert.deepEqual(await tagRows(e), ["Sc en 1:anime", "Sc en 1:kids", "Sc en 2:flags"], "sent again: nothing changes");
  await assert.rejects(m.send(entries, "https://tags.example/", "wrong"), /the site said: key/);
  /* the import and the seed tests leave the tag files out */
  assert.equal(m.isGameSeed("tags-en-1.json"), false); assert.equal(m.isGameSeed("en-e1.json"), true); assert.equal(m.isGameSeed("notes.md"), false);
  assert.match(fs.readFileSync(path.join(ROOT, "scripts", "import.mjs"), "utf8"), /if \(isGameSeed\(f\)\) files\.push/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("7. the tag files in seed/ (Tag1, Tag2), where they are: seed games of their language and topics of the vocabulary only", async () => {
  const m = await import("../scripts/tags.mjs");
  const files = m.tagFiles(m.SEED);
  const seeds = new Map();
  for (const f of fs.readdirSync(m.SEED).filter((x) => m.isGameSeed(x))) for (const g of JSON.parse(fs.readFileSync(path.join(m.SEED, f), "utf8"))) seeds.set(g.lang + " " + g.url, g);
  const { entries, problems } = m.readTags(files);
  assert.deepEqual(problems, [], "every entry of the tag files is whole");
  const none = entries.filter((x) => !seeds.has(x.lang + " " + x.url));
  assert.deepEqual(none.map((x) => x.file + " " + x.url), [], "every address is a seed game's of the file's language");
});
