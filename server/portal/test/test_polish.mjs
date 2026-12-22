/* chat Polish (9 Dec 2026, claude/play-stay-9dec.md): the small things after Stay. Each test fails on the code before it.
     P1 the add sheet tells makers: f.first under the link (D2), the answer says whether the game plays here, About says how
     P2 "Doesn't work" from the inside bar: one tap; three browsers in 7 days turn playing here off (frame_off = 2) until the admin's switch
     P3 a game that does not draw: after 10 s the arrow pulses and the card shows a large arrow to its own site
     P4 coins: a game with no logo shows its first letter or two, its kind's icon small; a played coin keeps its look, with a tick
     P5 languages: the sheet's search field and order; a language with one game is a chip on the wall
     P6 the foot: About and logicers.com; the Wanted kinds look live */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, call, importGames, seedGames, one, rows, resetBrakes, device, WEB, admin, A } from "./lib.mjs";
import { word, WORDS, PAGE_SET } from "../src/words.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const PA = path.join(ROOT, "..", "..", "portal", "a");
const JS = fs.readFileSync(path.join(PA, "portal.js"), "utf8"), CSS = fs.readFileSync(path.join(PA, "portal.css"), "utf8");
const re = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
async function fresh(games) {
  const e = env();
  resetBrakes();
  await importGames(e, games || seedGames("es", 6, "words").concat(seedGames("de", 3, "words")));
  await get(e, "/es/");                                     // Logicers' own rows are written on the first request
  return e;
}
const set = (e, id, cols) => e.DB.prepare(`UPDATE games SET ${Object.keys(cols).map((k) => k + " = ?").join(", ")} WHERE id = ?`).bind(...Object.values(cols), id).run();
const bySlug = (e, s) => one(e, "SELECT * FROM games WHERE slug = ?", s);

/* ==== P1 ==== */
test("P1. the add sheet: f.first under the link, in the page set after f.link, in the page's words; English where a file has none", async () => {
  assert.equal(PAGE_SET[PAGE_SET.indexOf("f.link") + 1], "f.first", "the page set: right after f.link");
  assert.equal(WORDS.en["f.first"], "Games you can play here come first. The others go lower.");
  for (const c of ["es", "de", "fr", "tr", "az", "ja", "ar"]) assert.ok(WORDS[c]["f.first"] && WORDS[c]["f.first"] !== WORDS.en["f.first"], c + " in its own words");
  const e = await fresh();
  const es = (await get(e, "/es/")).text;
  assert.match(es, new RegExp(`<input name="url" type="url"[^>]* aria-describedby="add-first"[^>]*>\\s*</label>\\n<p class="fld-first" id="add-first">${re(esc(word("es", "f.first")))}</p>`));
  /* a page-set file still in English shows the English line, marked so */
  await importGames(e, seedGames("xh", 1));
  assert.match((await get(e, "/xh/")).text, /<p class="fld-first" id="add-first" lang="en">Games you can play here come first\. The others go lower\.<\/p>/);
  /* after Send: the two lines, hidden until the answer says which */
  assert.match(es, new RegExp(`<p class="sheet-frame" data-f="1" hidden><svg[^>]*><use href="[^"]+#i-play"></use></svg><span>${re(esc(word("es", "maker.frame")))}</span></p>`));
  assert.match(es, new RegExp(`<p class="sheet-frame" data-f="0" hidden><svg[^>]*><use href="[^"]+#i-out"></use></svg><span>${re(esc(word("es", "open_site")))}</span><a class="sheet-frame-a" href="/about/#frame">${re(esc(word("es", "about")))}</a></p>`));
  assert.match(JS, /function sent\(form, j\)[\s\S]{0,400}\.sheet-frame\[data-f="' \+ j\.frame \+ '"\]/, "portal.js shows the line the answer names");
  assert.match(JS, /if \(j && j\.ok\) return sent\(form, j\);/);
});

test("P1. /api/add says whether the game plays here (frame 1 or 0) when the look answers in time; About says how a site allows it", async () => {
  const e = await fresh();
  const addG = (b) => call(e, "POST", "/api/add", Object.assign({ lang: "es", kind: "words", hp: "" }, b));
  WEB.set("https://frames-yes.example.com/", { body: "<!doctype html><html lang=\"es\"><head><title>Sí</title></head><body>Adivina la palabra.</body></html>", headers: { "Content-Type": "text/html; charset=utf-8" } });
  WEB.set("https://frames-no.example.com/", { body: "<!doctype html><html lang=\"es\"><head><title>No</title></head><body>Adivina la palabra.</body></html>", headers: { "Content-Type": "text/html; charset=utf-8", "X-Frame-Options": "DENY" } });
  assert.deepEqual((await addG({ url: "https://frames-yes.example.com/" })).json, { ok: true, frame: 1 });
  assert.deepEqual((await addG({ url: "https://frames-no.example.com/" })).json, { ok: true, frame: 0 });
  assert.deepEqual((await addG({ url: "https://frames-nowhere.example.com/" })).json, { ok: true }, "a page that did not open: no word on it");
  const ab = (await get(e, "/about/")).text;
  assert.match(ab, /<p class="about-p" id="frame">A game plays here when its site allows it\. Games that play here come first; the others go lower\.<\/p>/);
  assert.match(ab, /<code class="about-code" dir="ltr">Content-Security-Policy: frame-ancestors https:\/\/play\.logicers\.com<\/code>/);
  assert.match(ab, /no <code class="about-code" dir="ltr">X-Frame-Options<\/code> header/);
});

/* ==== P2 ==== */
test("P2. the inside bar's flag: Doesn't work, one tap, then Thanks; not on Logicers' own", async () => {
  const e = await fresh();
  const g = await bySlug(e, "game-es-1");
  await set(e, g.id, { frame: 1 });
  const t = (await get(e, "/es/g/game-es-1/play/")).text;
  const bar = /<header class="in-bar">([\s\S]*?)<\/header>/.exec(t)[1];
  assert.match(bar, new RegExp(`<button class="in-sp in-flag" type="button" data-broken="${g.id}" aria-label="${re(esc(word("es", "r.broken")))}" title="${re(esc(word("es", "r.broken")))}"><svg[^>]*><use href="[^"]+#i-flag"></use></svg></button>\\n<a class="in-open"`), "before the arrow");
  assert.match(t, new RegExp(`<p class="in-thanks" role="status" hidden>${re(esc(word("es", "r.thanks")))}</p>`));
  const lg = (await get(e, "/es/g/lg-energy/play/")).text;
  assert.ok(!lg.includes("in-flag") && !lg.includes("in-thanks"), "Logicers' own: no flag");
  const f = /function sendBroken\(b\) \{([\s\S]*?)\n  \}/.exec(JS);
  assert.ok(f, "sendBroken");
  assert.match(f[1], /post\("\/api\/report", \{ game: b\.getAttribute\("data-broken"\), reason: "broken", browser: deviceId\(\) \}\)/);
  assert.match(f[1], /\$\("\.in-thanks"\)/);
  assert.match(JS, /closest\(t, "\[data-broken\]"\)/);
  /* the bar keeps room on a phone: no button smaller than 44 px; below 480 px 4 px gaps and no small coin, so the name keeps its room */
  assert.match(CSS, /\.in-sp \{[^}]*inline-size: 44px; block-size: 44px;/);
  assert.match(CSS, /@media \(max-width: 479px\) \{ \.in-bar \{ gap: 4px; \} \.in-name \.in-coin \{ display: none; \} \}/);
});

test("P2. three browsers' Doesn't work in 7 days: playing here off (frame_off 2), one row on the card; the admin's switch clears it", async () => {
  const e = await fresh();
  const g = await bySlug(e, "game-es-2");
  await set(e, g.id, { frame: 1 });
  const rep = (reason) => call(e, "POST", "/api/report", { game: g.id, reason, browser: device() });
  assert.equal((await get(e, "/es/g/game-es-2/play/")).status, 200);
  await rep("broken"); await rep("broken"); await rep("notdaily");
  assert.equal((await bySlug(e, "game-es-2")).frame_off, 0, "two browsers, and another reason: still on");
  /* a report older than 7 days does not count */
  await e.DB.prepare("INSERT INTO reports (game, reason, day, browser_hash) VALUES (?, 'broken', '2020-01-01', 'old-browser-hash')").bind(g.id).run();
  assert.equal((await bySlug(e, "game-es-2")).frame_off, 0);
  await rep("broken");
  assert.equal((await bySlug(e, "game-es-2")).frame_off, 2, "the third browser: off");
  assert.equal((await get(e, "/es/g/game-es-2/play/")).status, 302, "it opens on its own site now");
  const q = await rows(e, "SELECT text FROM queue WHERE game = ? AND kind = 'report' AND text LIKE 'playing here off%'", g.id);
  assert.equal(q.length, 1, "one row on the game's card");
  await rep("broken");
  assert.equal((await rows(e, "SELECT text FROM queue WHERE game = ? AND text LIKE 'playing here off%'", g.id)).length, 1, "still one");
  const card = (await admin(e, "game", { key: A, game: g.id })).json.card;
  assert.equal(card.frame_off, true); assert.equal(card.frame_reports, true);
  assert.equal((await admin(e, "act", { key: A, game: g.id, action: "frame_on" })).json.ok, true);
  assert.equal((await bySlug(e, "game-es-2")).frame_off, 0, "the admin's switch clears it");
  assert.equal((await get(e, "/es/g/game-es-2/play/")).status, 200);
  /* a maker's or the admin's off stays 1 */
  await set(e, g.id, { frame_off: 1 });
  await rep("broken");
  assert.equal((await bySlug(e, "game-es-2")).frame_off, 1);
});

/* ==== P3 ==== */
test("P3. a game that does not draw: the large arrow in the card, hidden; after 10 s with no load, it shows and the bar's arrow pulses", async () => {
  const e = await fresh();
  const g = await bySlug(e, "game-es-1");
  await set(e, g.id, { frame: 1 });
  const t = (await get(e, "/es/g/game-es-1/play/")).text;
  const card = /<div class="in-card">([\s\S]*?)<\/div>/.exec(t)[1];
  assert.match(card, new RegExp(`<a class="in-stuck" href="${re(g.url)}" target="_blank" rel="noopener" hidden><span class="in-stuck-c"><svg[^>]*><use href="[^"]+#i-out"></use></svg></span><span class="in-stuck-t">${re(esc(word("es", "open_site")))}</span></a>`));
  const f = /function waitInside\(\) \{([\s\S]*?)\n  \}/.exec(JS)[1];
  assert.match(f, /setTimeout\(function \(\) \{\s*if \(drawn\) return;\s*on\(\); c\.classList\.add\("is-stuck"\);\s*if \(stuck\) stuck\.hidden = false;\s*if \(out\) out\.classList\.add\("is-stuck"\);\s*\}, 10000\)/);
  assert.match(f, /x === true \|\| \(x && x\.type === "load"\)/, "a load (or its timing) takes them away; the 12 s do not");
  assert.match(CSS, /\.in-open\.is-stuck \{[^}]*animation: pl-ready/);
  assert.match(CSS, /prefers-reduced-motion: reduce\) \{ \.in-open\.is-stuck \{ animation: none;/);
});

/* ==== P4 ==== */
test("P4. a coin's letters: the first letter of the first two words where the script has capitals, else one; digits; the client's rule is the same", async () => {
  const { coinLetters } = await import("../src/pages.js");
  const cases = { "Movie to Movie": "MT", "Contexto": "C", "100 of Us": "10", "Wordle AZ": "WA", "汉字游戏": "汉", "शब्द पहेली": "श", "كلمة اليوم": "ك", "Слово дня": "СД", "  ": "" };
  for (const [n, l] of Object.entries(cases)) assert.equal(coinLetters(n), l, n);
  const a = JS.indexOf("  var SEG = null"), b = JS.indexOf("  function face(");
  assert.ok(a > 0 && b > a, "portal.js letters");
  const letters = new Function("window", JS.slice(a, b) + "; return letters;")({ Intl });
  for (const [n, l] of Object.entries(cases)) assert.equal(letters(n), l, "portal.js " + n);
});

test("P4. every coin with no logo shows its letters and its kind small: tiles, the template, the bar, the waiting card, a game's page, the phone's line, a list's coins", async () => {
  const e = await fresh();
  const g = await bySlug(e, "game-es-1");
  await set(e, g.id, { frame: 1 });
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed' AND lang = 'es'").run();
  const lp = (await get(e, "/es/")).text;
  const tile = new RegExp(`<li class="tile [^"]*" data-game="${g.id}"[\\s\\S]*?</li>`).exec(lp)[0];
  /* chat Look: a card's icon with no picture is its letters in the ring colour (no kind icon on a card) */
  assert.match(tile, /<span class="tile-l" aria-hidden="true" dir="auto">GE<\/span>/);
  assert.match(lp, /<template id="tpl-tile">[\s\S]*?<span class="tile-l" aria-hidden="true" dir="auto"><\/span>/);
  assert.match(JS, /var tl = \$\("\.tile-l", li\); if \(tl\) tl\.textContent = letters\(g\.name\);/);
  const ins = (await get(e, "/es/g/game-es-1/play/")).text;
  assert.match(ins, /<span class="in-coin t\d+"><span class="cl in-l" aria-hidden="true" dir="auto">GE<\/span><svg class="ico ck"/);
  assert.match(ins, /<span class="in-wait-c t\d+"><span class="cl in-wait-l" aria-hidden="true" dir="auto">GE<\/span><svg class="ico ck"/);
  assert.match(ins, /<span class="sp-mc in-s-c t\d+" aria-hidden="true" data-id="[a-z0-9]+"><span class="cl" aria-hidden="true" dir="auto">GE<\/span><svg class="ico ck"/);
  const gp = (await get(e, "/es/g/game-es-1/")).text;
  assert.match(gp, /<a class="game-icon coin big"[^>]*><span class="tile-l" dir="auto">GE<\/span><span class="big-gl"><\/span><\/a>/);   // the game's icon of chat Look
  /* a logo stays a logo */
  await set(e, g.id, { pic: "0123456789abcdef.png" });
  const withPic = new RegExp(`<li class="tile [^"]*" data-game="${g.id}"[\\s\\S]*?</li>`).exec((await get(e, "/es/")).text)[0];
  assert.match(withPic, /<span class="tile-l" aria-hidden="true" dir="auto">GE<\/span><img class="tile-logo ov"/, "a logo: its letters under it, gone once it is in (chat Fix, F1)");
  /* the client's coins: Next game's, the playlist's and a list's sheets pass the name */
  assert.match(JS, /else if \(typeof c\.name === "string" && letters\(c\.name\)\) face\(el, c\.name, kind\);/);
  assert.match(JS, /spCoin\(\{ id: p\.id, kind: p\.kind, ring: p\.ring, pic: p\.pic, logo: p\.logo, name: p\.name \}\)/);
  assert.match(fs.readFileSync(path.join(PA, "space.js"), "utf8"), /P\.spCoin\(\{ id: g\.id, kind: g\.kind, ring: g\.ring, pic: g\.pic, logo: g\.logo, name: g\.name \}\)/);
  assert.match(CSS, /\.tile-zero\.tile-l \{/); assert.match(CSS, /\.ck \{ position: absolute;/);
});

test("P4. a played coin keeps its look, with a small tick: the playlist's coins are not dimmed; the phone's line gets its ticks", () => {
  assert.doesNotMatch(CSS, /\.in-q-i\.is-done:not\(\.is-now\) \.in-q-c \{ opacity/);
  const f = /function paintTicks\(m\) \{([\s\S]*?)\n  \}/.exec(JS)[1];
  assert.match(f, /\$\$\("\.in-s-c\[data-id\]"\)/);
  assert.match(f, /icon\("i-check", "in-q-s"\)/);
});

/* ==== P5 ==== */
test("P5. the languages' sheet: a search field, each language findable by its names and code, the eight biggest first; the device's first in portal.js", async () => {
  const e = await fresh(seedGames("es", 2).concat(seedGames("de", 2), seedGames("ja", 2), seedGames("hi", 2)));
  const t = (await get(e, "/es/")).text;
  const dlg = /<dialog class="sheet sheet-langs"[^>]*>([\s\S]*?)<\/dialog>/.exec(t)[1];
  assert.match(dlg, new RegExp(`<label class="find-fld lang-find"><svg[^>]*><use href="[^"]+#i-search"></use></svg><span class="vh">${re(esc(word("es", "search")))}</span><input class="lang-q" type="search"[^>]* placeholder="${re(esc(word("es", "search")))}" dir="auto"></label>\\n<ul class="lang-opts" role="list">`));
  const codes = [...dlg.matchAll(/<li data-lang="([a-z-]+)"/g)].map((m) => m[1]);
  assert.deepEqual(codes.slice(0, 5), ["en", "hi", "es", "fr", "pt"], "the eight biggest that are open, first");
  assert.deepEqual(codes.slice(5), ["de", "it", "tr", "ja"], "then the others as before");
  assert.match(dlg, /<li data-lang="de" data-q="deutsch german aleman de">/, "its own name, its English name, its name in the page's language, its code");
  assert.match(dlg, new RegExp(`<p class="lang-nf" role="status" hidden>${re(esc(word("es", "nf")))}</p>`));
  assert.match(JS, /function langsOrder\(dlg\)[\s\S]*?mineOf\(codes\)\.reverse\(\)/);
  assert.match(JS, /function langsFind\(dlg\)[\s\S]*?fold\(li\.getAttribute\("data-q"\)/);
  assert.match(JS, /t\.classList\.contains\("lang-q"\)\) langsFind\(closest\(t, "dialog"\)\)/);
});

test("P5. the wall: every language is found, a language with one game too (chat Look: the race and its Search in place of the tiles and chips)", async () => {
  const e = await fresh(seedGames("es", 3).concat(seedGames("ka", 1), seedGames("is", 1)));
  const w = (await get(e, "/")).text;
  assert.ok(!/<li class="lang" data-lang=/.test(w) && !/class="lang-chips"/.test(w), "no tile, no chip: the home of chat Look");
  const opts = w.split('<ul class="lang-opts wall-opts" role="list">')[1].split("</ul>")[0];
  for (const c of ["es", "ka", "is"]) assert.match(opts, new RegExp(`<li data-lang="${c}" data-q="[^"]+"><a class="lang-opt" href="/${c}/"`), c + ": in the Search's list");
  assert.match(w, /<li class="race-e [^"]*" data-lang="es">/, "es in the race");
  assert.match(CSS, /\.race-row-a \{[^}]*min-block-size: 52px;/);
});

/* ==== P6 ==== */
test("P6. the foot shows About and logicers.com (Playdle from About); the Wanted kinds look live", async () => {
  const e = await fresh();
  for (const p of ["/", "/es/", "/about/"]) {
    const t = (await get(e, p)).text;
    assert.match(t, /<nav class="foot-links"><a class="foot-about" href="\/about\/[^"]*">[^<]+<\/a><a class="foot-lg" href="https:\/\/logicers\.com\/[^"]*">logicers\.com<\/a><\/nav>/, p);
    assert.ok(!t.includes('class="foot-pdl"'), p + ": no Playdle in the foot");
  }
  assert.match((await get(e, "/about/")).text, /<a class="about-a" href="\/playdle\/">Playdle<\/a>/);
  const w = /\.wanted-k \{([^}]*)\}/.exec(CSS)[1];
  assert.doesNotMatch(w, /dashed/); assert.doesNotMatch(w, /color: var\(--soft\)/);
  assert.match(w, /border: 1\.5px solid var\(--line\)/);
});
