/* Playdle (29 Nov 2026; Khayyam: "a directory for the game directories like Listdle"): the list of the sites that collect
   daily games, at /playdle/, in English; Play Logicers among them, marked "Ours", in its alphabetical place; linked from every
   page's foot and from About; in the root sitemap and in IndexNow's first message. */
import test from "node:test";
import assert from "node:assert/strict";
import { env, get, importGames, seedGames, resetBrakes } from "./lib.mjs";
import { HUBS, PDL_CHECKED, PDL_CHECKED_TEXT } from "../src/playdle.js";
import { indexNowUrls } from "../src/indexnow.js";

const unesc = (s) => String(s).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

test("the list: every hub opened on PDL_CHECKED, one Ours, no hub twice, every field there", () => {
  assert.match(PDL_CHECKED, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(PDL_CHECKED + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }), PDL_CHECKED_TEXT);
  assert.ok(HUBS.length >= 15, "the directories we know");
  const ids = new Set(), hosts = new Set();
  for (const h of HUBS) {
    assert.match(h.id, /^[a-z0-9-]+$/, h.name);
    assert.ok(!ids.has(h.id), h.id + " once"); ids.add(h.id);
    const u = new URL(h.url);
    assert.equal(u.protocol, "https:", h.name);
    assert.ok(!hosts.has(u.host + u.pathname), h.name + ": each site once"); hosts.add(u.host + u.pathname);
    assert.ok(Number.isInteger(h.n) && h.n > 0, h.name + ": its number");
    assert.ok(h.unit && h.line && h.line.length <= 130, h.name + ": a line of our own, short");
    assert.ok(Array.isArray(h.tags) && h.tags.length >= 1 && h.tags.length <= 3, h.name + ": one to three tags");
    assert.ok(h.list && h.list.how && h.list.label, h.name + ": how a maker lists a game");
    assert.equal(new URL(h.list.link).protocol, "https:", h.name + ": its way in");
  }
  const ours = HUBS.filter((h) => h.ours);
  assert.equal(ours.length, 1);
  assert.equal(ours[0].url, "https://play.logicers.com/");
  assert.ok(!HUBS.some((h) => /hubdle/i.test(h.url)), "dead hubs stay off");
});

test("the page: English, indexed, every hub in alphabetical order with its number, its line and its way in; Ours once", async () => {
  resetBrakes();
  const e = env();
  const r = await get(e, "/playdle/");
  assert.equal(r.status, 200);
  assert.match(r.text, /<html lang="en"/);
  assert.doesNotMatch(r.text, /<meta name="robots"/, "indexed");
  assert.equal(r.headers.get("X-Robots-Tag"), null);
  assert.match(r.text, /<link rel="canonical" href="https:\/\/play\.logicers\.com\/playdle\/">/);
  assert.match(r.text, /<title>Playdle · Every directory of daily games like Wordle<\/title>/);
  assert.match(r.text, /<h1 class="pdl-h">Playdle<\/h1>/);
  const others = HUBS.filter((h) => !h.ours).length;
  assert.match(r.text, new RegExp(`${others} directories and ours · each opened by hand on <time datetime="${PDL_CHECKED}">${PDL_CHECKED_TEXT}</time>`));
  const order = [...r.text.matchAll(/<li class="pdl-item(?: pdl-ours)?" id="([a-z0-9-]+)">/g)].map((m) => m[1]);
  const want = HUBS.slice().sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" })).map((h) => h.id);
  assert.deepEqual(order, want, "every hub, alphabetical");
  for (const h of HUBS) {
    const li = r.text.match(new RegExp(`<li class="pdl-item(?: pdl-ours)?" id="${h.id}">([\\s\\S]*?)</li>\\n(?=<li class="pdl-item|</ol>)`))[1];
    assert.ok(li.includes(`<a href="${h.url}" rel="noopener">`), h.id + ": its link");
    if (h.ours) assert.ok(li.includes(`<button class="pdl-go" type="button" data-open="sheet-add">${h.list.label}</button>`), "ours: opens the Add sheet here");
    else assert.ok(li.includes(`<a class="pdl-go" href="${h.list.link}" rel="noopener">`), h.id + ": its way in, as a button");
    assert.ok(unesc(li).includes(h.line), h.id + ": its line");
    assert.match(li, new RegExp(`<b>${h.n.toLocaleString("en")}</b>`), h.id + ": its number");
    assert.equal(li.includes("pdl-tag-ours"), !!h.ours, h.id + ": Ours only on ours");
  }
  assert.equal((r.text.match(/class="pdl-tag-ours"/g) || []).length, 1);
  const ld = JSON.parse(r.text.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(ld["@graph"][0]["@type"], "ItemList");
  assert.equal(ld["@graph"][0].numberOfItems, HUBS.length);
  assert.match(r.text, /Write to <span class="mail" dir="ltr">khayyam@logicers\.com<\/span>/);
  assert.equal((await get(e, "/playdle")).status, 301, "without its slash: to its address");
  assert.equal((await get(e, "/playdle/x/")).status, 404);
});

test("found: About names it (every page's foot links About, chat Polish P6); the root sitemap and IndexNow's first message have it", async () => {
  resetBrakes();
  const e = env({ INDEXNOW_KEY: "0123456789abcdef0123456789abcdef" });
  await importGames(e, seedGames("es", 3).concat(seedGames("az", 2)));
  for (const p of ["/", "/es/", "/es/words/", "/es/g/game-es-1/", "/about/", "/az/", "/playdle/"]) {
    const t = (await get(e, p)).text;
    assert.match(t, /<nav class="foot-links"><a class="foot-about" href="\/about\/[^"]*">[^<]+<\/a><a class="foot-lg" href="[^"]+">logicers\.com<\/a><\/nav>/, p + ": the foot: About and logicers.com (chat Polish, P6)");
  }
  assert.match((await get(e, "/about/")).text, /<a class="about-a" href="\/playdle\/">Playdle<\/a>/);
  assert.match((await get(e, "/sitemap-root.xml")).text, new RegExp(`<loc>https://play\\.logicers\\.com/playdle/</loc><lastmod>${PDL_CHECKED}</lastmod>`));
  const urls = await indexNowUrls(e, "https://play.logicers.com", 0);
  assert.ok(urls.includes("https://play.logicers.com/playdle/"));
});
