/* Reach in search (29 Nov 2026, Khayyam: "one short line ... slightly longer if it will help google"; "the individual game pages
   are hidden from Google: undo it"; "do other things whatever is possible to expand the reach"):
     1. every language's page says what it is under its name, in its own words (words seo.lede), in the head only;
     2. game pages are indexed and in the sitemaps (test_h 16, test_j3 and test_pages hold the rest);
     3. IndexNow: the key at /<key>.txt; the night's message carries everything the first time, then only what changed; a refused
        message is sent again the next night; no key, no message. */
import test from "node:test";
import assert from "node:assert/strict";
import { env, get, importGames, seedGames, one, WEB, fetched, _test, NOW, setNow, resetBrakes, flat } from "./lib.mjs";
import { WORDS, word } from "../src/words.js";
import { LANGS } from "../src/langs.js";
import { INDEXNOW, pingIndexNow, indexNowUrls } from "../src/indexnow.js";

const KEY = "0123456789abcdef0123456789abcdef";
const unesc = (s) => String(s).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const ledeOf = (html) => { const m = /<p class="lede lede-foot">([\s\S]*?)<\/p>/.exec(html); return m ? unesc(m[1]) : null; };   // at the foot since chat Look

/* ==== 1. the line under the name ==== */
test("1. every language has its own line (seo.lede): words of its own, no mark, no Wordle, short enough to read", () => {
  assert.equal(Object.keys(WORDS).length, LANGS.length, "a words file for every language");
  for (const l of LANGS) {
    const w = WORDS[l.code], s = w && w["seo.lede"];
    assert.equal(typeof s, "string", l.code);
    assert.ok(s.trim() === s && s.length > 30, l.code + ": not empty, no stray spaces");
    assert.doesNotMatch(s, /\{[a-z]+\}/, l.code + ": names its language itself, no mark");
    assert.doesNotMatch(s, /Wordle/i, l.code + ": Wordle only in seo.words_t and seo.words_d (chat X)");
    assert.ok([...s].length <= 160, l.code + ": at most 160 characters");
    if (l.code !== "en") assert.notEqual(s, WORDS.en["seo.lede"], l.code + ": not the English");
  }
  assert.equal(WORDS.az["seo.lede"], "Azərbaycanca gündəlik oyunlar: hər gün yeni oyun. Söz oyunları, viktorina, xəritələr və daha çox. Pulsuz, qeydiyyatsız.");
});

test("1. a language page shows its line in the head, under the name; kind pages, game pages and the wall do not", async () => {
  resetBrakes();
  const e = env();
  await importGames(e, seedGames("es", 3).concat(seedGames("az", 2), seedGames("ar", 2)));
  for (const l of ["es", "az", "ar"]) {
    const r = await get(e, "/" + l + "/");
    assert.equal(r.status, 200, l);
    assert.equal(ledeOf(r.text), word(l, "seo.lede"), l + ": its own line");
    /* chat Look (L3): the line for Google moved to the foot of the page, its text unchanged */
    assert.ok(r.text.indexOf('<p class="lede lede-foot">') > r.text.indexOf('class="row row-wanted"') && r.text.indexOf('<p class="lede lede-foot">') < r.text.indexOf("</main>"), l + ": at the foot, before the page's foot");
    assert.equal((r.text.match(/class="lede[ "]/g) || []).length, 1, l + ": once");
  }
  assert.equal(ledeOf((await get(e, "/es/words/")).text), null, "not on a kind page");
  assert.equal(ledeOf((await get(e, "/es/g/game-es-1/")).text), null, "not on a game page");
  assert.equal(ledeOf((await get(e, "/")).text), null, "not on the wall");
  assert.match(flat((await get(e, "/az/")).text), /Gündəlik oyunlar/, "the Azerbaijani page says gündəlik oyunlar");
});

/* ==== 1b. the kind pages' lines (29 Nov 2026, the same day) ==== */
const KINDS8 = ["words", "numbers", "maps", "knowledge", "music", "screen", "sport", "other"];
const kindLineOf = (html) => { const m = /<p class="lede lede-foot lede-kind">([\s\S]*?)<\/p>\n<\/main>/.exec(html); return m ? unesc(m[1]) : null; };   // at the foot since chat Look

test("1b. every language has a line for each of the 8 kinds: its own words, no mark, no Wordle, each different", () => {
  for (const l of LANGS) {
    const w = WORDS[l.code], seen = new Set();
    for (const k of KINDS8) {
      const s = w["seo.kind." + k];
      assert.equal(typeof s, "string", l.code + " " + k);
      assert.ok(s.trim() === s && s.length > 20 && [...s].length <= 160, l.code + " " + k + ": a line, at most 160 characters");
      assert.doesNotMatch(s, /\{[a-z]+\}|Wordle/i, l.code + " " + k);
      if (l.code !== "en") assert.notEqual(s, WORDS.en["seo.kind." + k], l.code + " " + k + ": not the English");
      seen.add(s);
    }
    assert.equal(seen.size, 8, l.code + ": eight different lines");
  }
  assert.equal(WORDS.az["seo.kind.words"], "Azərbaycanca gündəlik söz oyunları: hər gün yeni oyun. Pulsuz, qeydiyyatsız.");
});

test("1b. a kind page shows its line under its name; it is the page's description, the Words page keeps seo.words_d", async () => {
  resetBrakes();
  const e = env();
  await importGames(e, seedGames("es", 3).concat(seedGames("es", 2, "maps", "Map"), seedGames("az", 2)));
  for (const [l, k] of [["es", "words"], ["es", "maps"], ["az", "words"]]) {
    const r = await get(e, `/${l}/${k}/`);
    assert.equal(r.status, 200);
    assert.equal(kindLineOf(r.text), word(l, "seo.kind." + k), `${l} ${k}: the line right under the name`);
    assert.equal((r.text.match(/class="lede/g) || []).length, 1, `${l} ${k}: one line, and not the language page's`);
    const desc = unesc(/<meta name="description" content="([^"]*)">/.exec(r.text)[1]);
    assert.equal(desc, k === "words" ? word(l, "seo.words_d") : word(l, "seo.kind." + k), `${l} ${k}: description`);
  }
  assert.equal(kindLineOf((await get(e, "/es/")).text), null, "the language page has its own line, not a kind's");
  assert.equal(kindLineOf((await get(e, "/es/g/game-es-1/")).text), null, "a game page has none");
});

/* ==== 3. IndexNow ==== */
test("3. the key answers at /<key>.txt; no key, no address", async () => {
  const e = env({ INDEXNOW_KEY: KEY });
  const r = await get(e, "/" + KEY + ".txt");
  assert.equal(r.status, 200);
  assert.equal(r.text, KEY);
  assert.match(r.headers.get("Content-Type"), /^text\/plain/);
  assert.equal((await get(e, "/0123456789abcdef0123456789abcdee.txt")).status, 404, "another name: nothing");
  assert.equal((await get(env(), "/" + KEY + ".txt")).status, 404, "no key set: nothing");
  assert.equal((await get(env({ INDEXNOW_KEY: "bad key!" }), "/bad key!.txt")).status, 404, "a key of the wrong shape counts as none");
});

function catcher(status) {
  const got = [];
  WEB.set(INDEXNOW.endpoint, (href, init) => { got.push(JSON.parse(init.body)); return new Response("", { status: typeof status === "function" ? status() : status }); });
  return got;
}

test("3. the first message carries every page; then only what changed; nothing new, nothing sent", async () => {
  resetBrakes();
  const e = env({ INDEXNOW_KEY: KEY });
  await importGames(e, seedGames("es", 3).concat(seedGames("es", 2, "maps", "Map"), seedGames("az", 1)));
  const got = catcher(200), site = "https://play.logicers.com";
  const t0 = NOW;
  const a = await pingIndexNow(e, site, t0);
  assert.equal(got.length, 1);
  const m = got[0];
  assert.equal(m.host, "play.logicers.com");
  assert.equal(m.key, KEY);
  assert.equal(m.keyLocation, site + "/" + KEY + ".txt");
  for (const u of ["/", "/about/", "/es/", "/es/words/", "/es/maps/", "/az/", "/az/words/", "/es/g/game-es-1/", "/es/g/map-es-2/", "/az/g/game-az-1/"])
    assert.ok(m.urlList.includes(site + u), "the first message has " + u);
  assert.equal(m.urlList.filter((u) => /\/g\//.test(u)).length, 6, "every listed game's page");
  assert.ok(m.urlList.every((u) => u.startsWith(site + "/")), "only our own addresses (Logicers' own games are on logicers.com)");
  assert.equal(new Set(m.urlList).size, m.urlList.length, "each once");
  assert.equal(a.sent, m.urlList.length);
  assert.equal((await one(e, "SELECT at FROM marks WHERE k = 'indexnow'")).at, t0, "the time it was taken");

  /* nothing new: nothing sent, the time moves on */
  const b = await pingIndexNow(e, site, t0 + 1000);
  assert.equal(got.length, 1);
  assert.equal(b.sent, 0);

  /* one game listed and one gone since: those, their language page, the listed one's kind page */
  const g1 = await one(e, "SELECT id FROM games WHERE slug = 'game-es-2'"), g2 = await one(e, "SELECT id FROM games WHERE slug = 'map-es-1'");
  await e.DB.prepare("UPDATE games SET listed_at = ? WHERE id = ?").bind(t0 + 5000, g1.id).run();
  await e.DB.prepare("UPDATE games SET status = 'hidden', off_at = ? WHERE id = ?").bind(t0 + 6000, g2.id).run();
  await pingIndexNow(e, site, t0 + 10000);
  assert.equal(got.length, 2);
  assert.deepEqual(got[1].urlList.slice().sort(), [site + "/es/", site + "/es/g/game-es-2/", site + "/es/g/map-es-1/", site + "/es/words/"].sort());
  WEB.delete(INDEXNOW.endpoint);
});

test("3. a refused or unanswered message is sent again the next night, from the same time", async () => {
  resetBrakes();
  const e = env({ INDEXNOW_KEY: KEY });
  await importGames(e, seedGames("es", 2));
  let code = 403;
  const got = catcher(() => code);
  const r1 = await pingIndexNow(e, "https://play.logicers.com", NOW);
  assert.deepEqual([r1.sent, r1.status], [0, 403]);
  assert.equal(await one(e, "SELECT at FROM marks WHERE k = 'indexnow'"), null, "no time kept");
  WEB.set(INDEXNOW.endpoint, new TypeError("fetch failed"));
  await assert.rejects(pingIndexNow(e, "https://play.logicers.com", NOW + 1));
  assert.equal(await one(e, "SELECT at FROM marks WHERE k = 'indexnow'"), null, "still none");
  code = 202;
  WEB.set(INDEXNOW.endpoint, (href, init) => { got.push(JSON.parse(init.body)); return new Response("", { status: code }); });
  const r2 = await pingIndexNow(e, "https://play.logicers.com", NOW + 2);
  assert.equal(r2.status, 202);
  assert.equal(got.length, 2);
  assert.deepEqual(got[1].urlList, got[0].urlList, "the whole first message again");
  assert.equal((await one(e, "SELECT at FROM marks WHERE k = 'indexnow'")).at, NOW + 2);
  WEB.delete(INDEXNOW.endpoint);
});

test("3. the night sends it when a key is set, and never without one; a closed language's games are not sent", async () => {
  resetBrakes();
  const e = env({ INDEXNOW_KEY: KEY });
  await importGames(e, seedGames("es", 2));
  await e.DB.prepare("UPDATE langs SET open = 0 WHERE code = 'es'").run();
  const urls = await indexNowUrls(e, "https://play.logicers.com", 0);
  assert.ok(!urls.some((u) => u.includes("/es/")), "es closed: none of its pages");
  await e.DB.prepare("UPDATE langs SET open = 1 WHERE code = 'es'").run();
  const got = catcher(200);
  const out = await _test.nightly(e, { checks: 0 });
  assert.equal(got.length, 1, "the night sent one message");
  assert.equal(out.indexnow.sent, got[0].urlList.length);
  const before = fetched.filter((u) => u === INDEXNOW.endpoint).length;
  const out2 = await _test.nightly(env(), { checks: 0 });
  assert.equal(out2.indexnow, undefined, "no key: no message");
  assert.equal(fetched.filter((u) => u === INDEXNOW.endpoint).length, before);
  WEB.delete(INDEXNOW.endpoint);
});
