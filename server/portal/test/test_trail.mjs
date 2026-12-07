/* Chat Trail, 6 Dec 2026 (claude/play-google-details-29nov.md): four small details for Google, each test failing on the code
   before it.
     1. A language page's title says the searched words first: "{seo.daily} · {page name}" in every language.
     2. The site's name: JSON-LD WebSite (name, url; no alternateName: Google's "site names" asks for one name, and
        alternateName is optional) on the wall only, in an @graph with the wall's ItemList.
     3. The trail: BreadcrumbList in each kind page's and each game page's @graph (the game page's VideoGame and the trail go
        together); names as the pages show them, canonical addresses, the last item without `item` as Google's own example.
     4. A kind page's title in the searched words: the first part of seo.kind.<kind> (up to its first : or ：), then " · {page
        name}" while the whole stays within 60 characters, else the first part alone; a line with no colon keeps the old title
        (ja, th, hy, am: 28 pages); the Words page keeps seo.words_t. */
import test from "node:test";
import assert from "node:assert/strict";
import { env, get, importGames, seedGames, SITE, flat } from "./lib.mjs";
import { word } from "../src/words.js";
import { LANGS, pageName } from "../src/langs.js";
import { KINDS } from "../src/db.js";

const unesc = (s) => String(s).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const title = (t) => unesc((/<title>([^<]*)<\/title>/.exec(t) || [])[1]);
const canon = (t) => (/<link rel="canonical" href="([^"]*)">/.exec(t) || [])[1];
const scripts = (t) => [...t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const graph = (t) => { const s = scripts(t); assert.equal(s.length, 1, "one JSON-LD block"); assert.equal(s[0]["@context"], "https://schema.org"); return s[0]["@graph"]; };
const len = (s) => [...s].length;
const COLON = /^([^:：]*)[:：]/;

/* what a kind page's title must be, worked out from the words alone */
function kindTitle(c, k) {
  const name = pageName(c);
  if (k === "words") return word(c, "seo.words_t") + " · " + name;
  const m = COLON.exec(word(c, "seo.kind." + k));
  if (!m) return word(c, "cat." + k) + " · " + word(c, "seo.daily") + " · " + name;
  const first = m[1].trim(), whole = first + " · " + name;
  return len(whole) <= 60 ? whole : first;
}

/* one game of every kind in every wired language: every language page and every kind page opens */
async function everywhere() {
  const e = env();
  const games = [];
  for (const l of LANGS) for (const k of KINDS) games.push(...seedGames(l.code, 1, k, k[0].toUpperCase() + k.slice(1)));
  for (let i = 0; i < games.length; i += 400) await importGames(e, games.slice(i, i + 400));   // the import takes 500 at most
  return e;
}

test("1. a language page's title: the searched words first, then the page's name, in every language, within 60 characters", async () => {
  const e = await everywhere();
  let longest = 0;
  for (const l of LANGS) {
    const r = await get(e, "/" + l.code + "/");
    assert.equal(r.status, 200, l.code);
    const want = word(l.code, "seo.daily") + " · " + pageName(l.code);
    assert.equal(title(r.text), want, l.code + ": {seo.daily} · {page name}");
    assert.equal(unesc((/<meta property="og:title" content="([^"]*)">/.exec(r.text) || [])[1]), want, l.code + ": og:title follows");
    longest = Math.max(longest, len(want));
  }
  assert.ok(longest <= 60, "no language's title runs past what Google shows (the longest is " + longest + ")");
  assert.equal(title((await get(e, "/az/")).text), "Gündəlik oyunlar · Play Azərbaycanca", "the example of the brief");
  assert.equal(title((await get(e, "/")).text), "Play Logicers", "the wall keeps its name");
});

test("4. a kind page's title: the first part of its line, then the page's name while it fits in 60, else the first part alone", async () => {
  const e = await everywhere();
  const seen = { withName: 0, alone: 0, old: 0, words: 0 };
  for (const l of LANGS) for (const k of KINDS) {
    const r = await get(e, "/" + l.code + "/" + k + "/");
    assert.equal(r.status, 200, l.code + "/" + k);
    const want = kindTitle(l.code, k);
    assert.equal(title(r.text), want, l.code + "/" + k);
    assert.equal(unesc((/<meta property="og:title" content="([^"]*)">/.exec(r.text) || [])[1]), want, l.code + "/" + k + ": og:title follows");
    if (k !== "words") assert.equal(/wordle/i.test(want), false, l.code + "/" + k + ": no Wordle outside seo.words_t");
    if (k === "words") seen.words++;
    else if (!COLON.test(word(l.code, "seo.kind." + k))) seen.old++;
    else if (want.endsWith(" · " + pageName(l.code))) seen.withName++;
    else seen.alone++;
  }
  assert.ok(seen.withName > 1000 && seen.alone > 100 && seen.old === 28 && seen.words === LANGS.length, JSON.stringify(seen));
  /* the examples of the brief */
  assert.equal(title((await get(e, "/en/screen/")).text), "Daily film and TV games in English · Play English");
  assert.equal(title((await get(e, "/en/knowledge/")).text), "Daily quiz and trivia games in English · Play English");
  assert.equal(title((await get(e, "/en/other/")).text), "More daily games in English · Play English");
  assert.equal(title((await get(e, "/en/words/")).text), word("en", "seo.words_t") + " · Play English", "the Words page keeps seo.words_t");
  assert.equal(title((await get(e, "/es/maps/")).text), "Juegos diarios de mapas y geografía en español", "61 characters with the name: the first part alone");
  /* no colon: the title stays as it was (cat · seo.daily · page name) */
  for (const c of ["ja", "th", "hy", "am"]) assert.equal(title((await get(e, "/" + c + "/screen/")).text), word(c, "cat.screen") + " · " + word(c, "seo.daily") + " · " + pageName(c), c + ": no colon, the old title");
  /* the description does not change: it is the kind's whole line */
  assert.equal(unesc((/<meta name="description" content="([^"]*)">/.exec((await get(e, "/en/screen/")).text) || [])[1]), word("en", "seo.kind.screen"));
});

test("2. the wall carries the site's name (JSON-LD WebSite: name and url, one name) beside its ItemList; no other page does", async () => {
  const e = env();
  await importGames(e, seedGames("es", 3, "words"));
  const r = await get(e, "/");
  const g = graph(r.text);
  assert.deepEqual(g.map((x) => x["@type"]).sort(), ["ItemList", "WebSite"], "both in one @graph");
  assert.equal(g[0]["@type"], "ItemList", "the wall's list is kept where it was");
  const ws = g.find((x) => x["@type"] === "WebSite");
  assert.deepEqual(ws, { "@type": "WebSite", name: "Play Logicers", url: "https://play.logicers.com/" });
  assert.equal(ws.url, canon(r.text), "the canonical home page");
  assert.equal(ws.name, title(r.text), "the name the home page gives itself");
  assert.match(r.text, /<meta property="og:site_name" content="Play Logicers">/);
  assert.equal(JSON.stringify(g).includes("alternateName"), false, "Google asks for one name; alternateName is optional");
  for (const p of ["/es/", "/es/words/", "/es/g/game-es-1/", "/langs/", "/about/", "/playdle/"]) {
    const x = await get(e, p);
    assert.equal(x.status, 200, p);
    assert.equal(x.text.includes('"WebSite"'), false, p + ": WebSite is for the home page only");
  }
});

test("3. a kind page's trail: Play Logicers › the language's page › the kind; names as the page shows them, canonical addresses, the last without item", async () => {
  const e = env();
  await importGames(e, seedGames("es", 3, "words").concat(seedGames("es", 2, "maps", "Map")));
  for (const k of ["words", "maps"]) {
    const r = await get(e, "/es/" + k + "/");
    const g = graph(r.text);
    assert.deepEqual(g.map((x) => x["@type"]), ["ItemList", "BreadcrumbList"], k + ": the list stays first, the trail follows");
    const bc = g[1], items = bc.itemListElement;
    assert.equal(items.length, 3);
    assert.deepEqual(items.map((x) => x["@type"]), ["ListItem", "ListItem", "ListItem"]);
    assert.deepEqual(items.map((x) => x.position), [1, 2, 3]);
    assert.deepEqual(items.map((x) => x.name), ["Play Logicers", "Play Español", word("es", "cat." + k)]);
    assert.deepEqual(items.map((x) => x.item), [SITE + "/", SITE + "/es/", undefined], "addresses; the last item has none, as in Google's example");
    assert.equal("item" in items[2], false);
    /* the names are what the pages show: the kind's name in its heading, the language's name in the head */
    const h = flat(r.text);
    assert.ok(h.includes(`<span>${word("es", "cat." + k)}</span>`), "the heading shows the kind's name");
    assert.ok(h.includes(`<span class="brand-lang">Español</span>`), "the head shows the language's name");
    /* every address is the canonical address of the page it names */
    assert.equal(canon((await get(e, "/")).text), items[0].item);
    assert.equal(canon((await get(e, "/es/")).text), items[1].item);
    assert.equal(canon(r.text), SITE + "/es/" + k + "/", "and the last item is this page");
  }
});

test("3. a game page's trail with its VideoGame in one @graph: Play Logicers › language › kind › game; every VideoGame field kept", async () => {
  const e = env();
  await importGames(e, [{ name: "Termo X", url: "https://termo.example.org/", lang: "es", kind: "words", line: "Adivina la palabra del día", maker: "Acme", checked: "2026-11-18" }]);
  const r = await get(e, "/es/g/termo-x/");
  assert.equal(r.status, 200);
  const g = graph(r.text);
  assert.deepEqual(g.map((x) => x["@type"]), ["VideoGame", "BreadcrumbList"]);
  const vg = g[0];
  assert.equal("@context" in vg, false, "the @graph carries the one @context");
  assert.deepEqual(Object.keys(vg).sort(), ["@type", "author", "description", "gamePlatform", "genre", "inLanguage", "mainEntityOfPage", "name", "url"], "every field it had");
  assert.equal(vg.name, "Termo X");
  assert.equal(vg.url, "https://termo.example.org/");
  assert.equal(vg.inLanguage, "es");
  assert.equal(vg.genre, word("es", "cat.words"));
  assert.equal(vg.gamePlatform, "Web browser");
  assert.equal(vg.mainEntityOfPage, SITE + "/es/g/termo-x/");
  assert.equal(vg.description, "Adivina la palabra del día");
  assert.deepEqual(vg.author, { "@type": "Organization", name: "Acme" });
  const items = g[1].itemListElement;
  assert.deepEqual(items.map((x) => x.position), [1, 2, 3, 4]);
  assert.deepEqual(items.map((x) => x.name), ["Play Logicers", "Play Español", word("es", "cat.words"), "Termo X"]);
  assert.deepEqual(items.map((x) => x.item), [SITE + "/", SITE + "/es/", SITE + "/es/words/", undefined]);
  assert.equal("item" in items[3], false);
  assert.ok(flat(r.text).includes(`<h1 class="game-name" dir="auto">Termo X</h1>`), "the last name is the game's heading");
  assert.equal(canon((await get(e, "/es/words/")).text), items[2].item, "the kind's address is its canonical");
  assert.equal(canon(r.text), SITE + "/es/g/termo-x/");
  assert.equal(JSON.stringify(scripts(r.text)).includes("Wordle"), false, "no Wordle in the markup or the title (it stays in seo.words_t / seo.words_d)");
  assert.equal(title(r.text).includes("Wordle"), false);
});
