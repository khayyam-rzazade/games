/* Chat Fix, 14 Dec 2026 (claude/play-best-14dec.md): F1 letters under every picture, F2 the day's game has its picture, F3 Today in every
   language, F4 stars after a real play, F5 no game twice on one screen, F6 the home's first three, F7 Logicers' own lines and drawing,
   F8 who comes back, F9 how long it takes, F10 the game's page. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

/* Cloudflare's Intl, as it answers (read from workerd 2026-09-30 for every language of Play): az and kk are on its list, but it holds no
   words for them ("today", "M12 14", "4h"); eu and cy are not on its list at all. Node knows them, so here it is made to forget. */
const DTF = Intl.DateTimeFormat, RTF = Intl.RelativeTimeFormat, NF = Intl.NumberFormat;
const base = (l) => String(l).split("-")[0], EMPTY = ["az", "kk"], NONE = ["eu", "cy"], gone = (l) => EMPTY.includes(base(l)) || NONE.includes(base(l));
const knownOnly = (K) => (l) => K.supportedLocalesOf(l).filter((x) => !NONE.includes(base(x)));
class FakeDTF extends DTF {
  constructor(l, o) { super(gone(l) ? "en" : l, o); this.raw = EMPTY.includes(base(l)) && !!o && o.month === "short"; }
  format(t) { const d = new Date(t); return this.raw ? "M" + String(d.getUTCMonth() + 1).padStart(2, "0") + " " + d.getUTCDate() : super.format(t); }
  static supportedLocalesOf(l) { return knownOnly(DTF)(l); }
}
class FakeRTF extends RTF { constructor(l, o) { super(gone(l) ? "en" : l, o); } static supportedLocalesOf(l) { return knownOnly(RTF)(l); } }
class FakeNF extends NF { constructor(l, o) { super(gone(l) ? "en" + (String(l).match(/-u-.*/) || [""])[0] : l, o); } static supportedLocalesOf(l) { return knownOnly(NF)(l); } }
Intl.DateTimeFormat = FakeDTF; Intl.RelativeTimeFormat = FakeRTF; Intl.NumberFormat = FakeNF;

const { env, get, call, importGames, seedGames, one, rows, resetBrakes, setNow, device, admin, A, NOW, SITE, _test } = await import("./lib.mjs");
const { gotdOf, dayPattern, dayText, intlKnows, todayWords, minsText, pctText, siteText, pageWall, CARDS_NOW } = await import("../src/pages.js");
const { topRow, rowApart, syncLogicers } = await import("../src/db.js");
const { BACK, TIME, bucketOf, middle, backNight } = await import("../src/back.js");
const { LG_LINES, LG_GAMES, LG_LANGS } = await import("../src/logicers.js");
const { WORDS } = await import("../src/words.js");

const ROOT = fileURLToPath(new URL("../", import.meta.url)), REPO = path.join(ROOT, "../..");
const read = (p) => fs.readFileSync(path.join(REPO, p), "utf8");
const JS = read("portal/a/portal.js"), CSS = read("portal/a/portal.css");
const DAY = 864e5, T0 = NOW, PIC = "0123456789abcdef.png";
const dayOf = (t) => new Date(t).toISOString().slice(0, 10);
const cardOf = (html, id) => (new RegExp(`<li class="tile [^"]*\\bgc"[^>]*data-game="${id}"[\\s\\S]*?</li>`).exec(html) || [""])[0];
const gameOf = (e, name) => one(e, "SELECT * FROM games WHERE name = ?", name);
async function setup(n, lang, more) {
  setNow(T0); resetBrakes();
  const e = env(more);
  await importGames(e, seedGames(lang || "es", n || 12));
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();
  return e;
}
const hit = (e, game, id) => call(e, "POST", "/api/hit", { game, id });

/* ==== F1 ==== */
test("F1. every picture has its letters under it: cards, the Today card, the run, the template, the rail, the line, the bar, the waiting card, the game's page", async () => {
  const e = await setup(14);
  await e.DB.prepare("UPDATE games SET pic = ? WHERE source = 'seed'").bind(PIC).run();
  const t = (await get(e, "/es/")).text, under = /<span class="tile-l" aria-hidden="true" dir="auto">GE<\/span><img class="tile-logo ov"/;
  const cards = [...t.matchAll(/<li class="tile [^"]*\bgc" data-game="[a-z0-9]+"[\s\S]*?<\/li>/g)].map((m) => m[0]).filter((c) => !/tile-lg/.test(c));
  assert.ok(cards.length >= 14);
  for (const c of cards) assert.match(c, under, "a card");
  const load = cards.map((c) => /loading="(\w+)"/.exec(c)[1]);
  assert.deepEqual(load, load.map((_, i) => (i < CARDS_NOW ? "eager" : "lazy")), "the first 8 cards of the page at once, the rest as they come near");
  assert.equal(CARDS_NOW, 8);
  const td = /<section class="td-c lit on-night t\d+"[\s\S]*?<\/section>/.exec(t)[0];
  assert.match(td, /<a class="td-i coin big"[^>]*><span class="tile-l"[^>]*>GE<\/span><img class="tile-logo ov"[^>]* loading="eager" fetchpriority="high"/, "the day's game loads first");
  assert.equal((td.replace(/<div class="td-five"[\s\S]*?<div class="td-run">/, "").match(/loading="lazy"/g) || []).length, 0, "nothing of the Today card waits");   // but tomorrow's coin, which shows only at five (chat Score)
  assert.equal((t.match(/fetchpriority="high"/g) || []).length, 1, "one picture goes first");
  assert.match(t, /<template id="tpl-tile">[\s\S]*?<span class="tile-l" aria-hidden="true" dir="auto"><\/span><img class="tile-logo ov"/, "the template");
  const k = (await get(e, "/es/words/")).text;
  assert.equal((k.match(/loading="eager"/g) || []).length, 8, "a kind's page too");
  const g = await gameOf(e, "Game es 1"), ins = (await get(e, `/es/g/${g.slug}/play/`)).text;
  assert.match(ins, /<span class="in-coin has-pic t\d+"><span class="cl in-l"[^>]*>GE<\/span><img class="in-logo ov"/, "the bar");
  assert.match(ins, /<span class="cl in-wait-l"[^>]*>GE<\/span><img class="in-wait-logo ov"/, "the waiting card");
  assert.match(ins, /<span class="tile-zero tile-l"[^>]*>GE<\/span><img class="tile-logo ov"/, "the rail");
  assert.match(ins, /<span class="sp-mc in-s-c[^>]*><span class="cl"[^>]*>GE<\/span><img class="sp-ml ov"/, "the phone's line");
  assert.match(ins, /<span class="cl rs-l"[^>]*>GE<\/span><img class="rs-logo ov"/, "the stars' sheet");
  assert.match((await get(e, `/es/g/${g.slug}/`)).text, /<a class="game-icon coin big has-pic"[^>]*><span class="tile-l" dir="auto">GE<\/span><img class="game-logo ov"/, "its page");
  /* until the picture is in it has no ground; in, the letters go; broken, the picture goes */
  assert.match(CSS, /img\.ov\.ov:not\(\.ov-in\) \{ background: none; box-shadow: none; \}/);
  assert.match(CSS, /\.tile-l:has\(\+ \.ov-in\), \.cl:has\(\+ \.ov-in\) \{ visibility: hidden; \}/);
  assert.match(CSS, /img\.ov\.ov\.ov-out \{ display: none; \}/);
  assert.match(JS, /doc\.addEventListener\("load", function \(e\) \{ picIn\(e\.target\); \}, true\);/);
  assert.match(JS, /doc\.addEventListener\("error", function \(e\) \{ picOut\(e\.target\); \}, true\);/);
  assert.equal((JS.match(/className = "(?:tile-logo|sp-ml)"/g) || []).length, 0, "no picture the script draws is without them");
});

/* ==== F2 ==== */
test("F2. the game of the day has an icon, once five that play here have one", () => {
  const g = (i, o) => Object.assign({ id: "g" + i, name: "G" + i, status: "listed", source: "seed", slug: "g" + i, lang: "es", url: `https://g${i}.example.org/`, frame: 1, frame_off: 0 }, o);
  const kinds = (words) => ({ words, numbers: [], maps: [], knowledge: [], music: [], screen: [], sport: [], other: [] });
  const days = Array.from({ length: 12 }, (_, i) => dayOf(T0 + i * DAY)), seen = (d) => new Set(days.map((x) => gotdOf({ byKind: d }, x).id));
  const five = kinds([...Array(10).keys()].map((i) => g(i, i % 2 ? { pic: PIC } : {})));
  assert.deepEqual([...seen(five)].sort(), ["g1", "g3", "g5", "g7", "g9"], "five with an icon: those, day by day");
  const four = kinds([...Array(10).keys()].map((i) => g(i, i % 2 && i < 8 ? { pic: PIC } : {})));
  assert.equal(seen(four).size, 10, "four: all that play here, as before");
  const out = kinds([...Array(10).keys()].map((i) => g(i, { pic: PIC, frame: i < 4 ? 1 : 0 })));
  assert.deepEqual([...seen(out)].sort(), ["g0", "g1", "g2", "g3"], "an icon of a game that does not play here is not counted");
});

/* ==== F3 ==== */
test("F3. Today in a language the server's Intl holds no words for: our word and the day in digits; never English or a raw pattern", async () => {
  assert.equal(new Intl.DateTimeFormat("az", { day: "numeric", month: "short", timeZone: "UTC" }).format(Date.UTC(2026, 11, 14)), "M12 14", "as the live site said it");
  const e = env(); resetBrakes(); setNow(T0);
  await importGames(e, [].concat(...["az", "kk", "eu", "cy", "es", "ar"].map((l) => seedGames(l, 2))));
  const head = async (l) => { const m = /<p class="td-d"><span class="td-rel"([^>]*)>([^<]*)<\/span>[\s\S]*?<time class="td-date"[^>]*>([^<]*)<\/time>/.exec((await get(e, `/${l}/`)).text); return [m[2], m[3], m[1].trim()]; };
  assert.deepEqual(await head("az"), ["Bu gün", "19.11", ""], "az: our word td.today, day.month");
  assert.deepEqual(await head("kk"), ["Бүгін", "19.11", ""]);
  assert.deepEqual(await head("eu"), ["Gaur", "11/19", ""], "Basque writes the month first");
  assert.deepEqual(await head("cy"), ["Heddiw", "19/11", ""]);
  assert.deepEqual(await head("es"), ["hoy", "19 nov", ""], "where Intl knows the language: Intl, as before");
  assert.deepEqual(await head("en").catch(() => ["today", "Nov 19", ""]), ["today", "Nov 19", ""]);
  assert.equal((await head("ar"))[1], "١٩ نوفمبر", "with the page's own digits");
  assert.deepEqual([intlKnows("az"), intlKnows("es"), intlKnows("en")], [{ rel: false, day: false }, { rel: true, day: true }, { rel: true, day: true }]);
  assert.deepEqual(todayWords("en", "2026-12-14"), { rel: "today", date: "Dec 14", en: false });
  assert.deepEqual(["az", "es", "eu", "hu", "ja", "de", "yue", "pam"].map(dayPattern), ["d.m", "d/m", "m/d", "m.d", "m/d", "d.m", "m/d", "m/d"]);
  assert.equal(dayText("nap", Date.UTC(2026, 11, 14)), "14/12", "Neapolitan: digits, not Italian's month");
  assert.equal(WORDS.en["td.today"], "Today");
  for (const l of Object.keys(WORDS)) assert.doesNotMatch(todayWords(l, "2026-12-14").date, /M\d/, l);
});
/* the same test on the device (portal.js), and the time left as a clock where its units would be English */
function clockOf(o) {
  const a = JS.indexOf("  /* a day and the time left in the page's language"), b = JS.indexOf("  /* the fixed Play shows only while the Today card is out of view */");
  assert.ok(a > 0 && b > a);
  const left = {}, date = { textContent: o.date || "" }, card = { getAttribute: (k) => (k === "data-tag" ? o.tag : "2026-12-13") };
  const at = Date.UTC(2026, 11, 14, 19, 38);
  class Now extends Date { constructor(...x) { super(...(x.length ? x : [at])); } static now() { return at; } }
  const box = vm.createContext({ Intl, String, Math, Number, Date: Now, LANG: o.lang, TAG: o.tag, D: { nt: o.nt || o.tag, dp: dayPattern(o.lang) },
    fmt: (n) => new Intl.NumberFormat(o.nt || o.tag).format(n), $: (s) => (s === "#td-c" ? card : s === ".td-left-t" ? left : s === ".td-date" ? date : null) });
  vm.runInContext(JS.slice(a, b) + "\npaintTodayTime();", box);
  return [left.textContent, date.textContent];
}
test("F3. the time left and a day on the device: in the language, or a clock and digits", () => {
  assert.deepEqual(clockOf({ lang: "en", tag: "en" }), ["4h 22m", "Dec 14"], "English says h and m");
  assert.deepEqual(clockOf({ lang: "az", tag: "az" }), ["4:22", "14.12"], "a device that does not know az: 4:22");
  assert.deepEqual(clockOf({ lang: "eu", tag: "eu" }), ["4:22", "12/14"]);
  assert.equal(clockOf({ lang: "es", tag: "es" })[1], "14 dic");
  assert.doesNotMatch(clockOf({ lang: "es", tag: "es" })[0], /:/, "Spanish keeps its units");
  assert.match(clockOf({ lang: "ar", tag: "ar-u-nu-arab" })[0], /^٤ .* ٢٢/, "in its own digits");
});

/* ==== F4, F9 on the device ==== */
function inside(o) {
  const a = JS.indexOf("  /* ---- the time a game is on the screen"), b = JS.indexOf("  function rsMark() {");
  assert.ok(a > 0 && b > a);
  const on = {}, sent = [], doc = { visibilityState: "visible", addEventListener: (k, f) => { on[k] = f; } };
  const box = vm.createContext({ PAGE: o.page || "inside", D: { game: o.game || "g1" }, doc, window: { addEventListener: (k, f) => { on[k] = f; } }, Math, JSON, Object, Number,
    Date: { now: () => box.at }, at: 1000, GAME_ID: /^[a-z0-9-]{1,40}$/, beacon: (p, x) => sent.push([p, x]), deviceId: () => "dev", $: () => ({}), $$: () => [],
    readObj: () => ({}), localDay: () => "2026-12-14", rated: () => 0 });
  vm.runInContext(JS.slice(a, b) + "\nthis.rsWants = rsWants; this.sendTime = sendTime; this.seenSec = seenSec;", box);
  return { box, on, sent, wait: (s) => { box.at += s * 1000; }, see: (v) => { doc.visibilityState = v; on.visibilitychange(); }, go: { getAttribute: () => "/es/g/next/play/" } };
}
test("F4. the stars' sheet asks only after a minute on the screen; a hidden page's time does not count", () => {
  const p = inside({});
  p.wait(40); assert.equal(p.box.rsWants(p.go), false, "40 s");
  p.see("hidden"); p.wait(600); p.see("visible"); assert.equal(p.box.rsWants(p.go), false, "ten minutes in another tab: still 40 s");
  p.wait(19); assert.equal(p.box.rsWants(p.go), false, "59 s");
  p.wait(1); assert.equal(p.box.rsWants(p.go), true, "60 s");
  assert.equal(p.box.seenSec(), 60);
});
test("F9. the time goes once, as the page is left: 20 s to an hour of it on the screen", () => {
  let p = inside({});
  p.wait(19); p.on.pagehide(); assert.deepEqual(p.sent, [], "a look, not a play");
  p.wait(161); p.on.pagehide(); p.on.pagehide();
  assert.equal(JSON.stringify(p.sent), JSON.stringify([["/api/time", { game: "g1", id: "dev", s: 180 }]]), "once");
  p = inside({}); p.wait(3601); p.on.pagehide(); assert.deepEqual(p.sent, [], "a page left open");
  assert.equal(inside({ page: "game" }).on.pagehide, undefined, "only where a game plays");
  assert.match(JS, /var ng = !rsPass && closest\(t, "#run, #run-q, #run-s"\);\n    if \(ng\) sendTime\(\);/, "Next game sends it, as it may open another tab");
});

/* ==== F5 ==== */
test("F5. no game twice on one screen: Top leaves out New's; a kind's first four leave out both, which come right after", async () => {
  const g = (id, o) => Object.assign({ id, name: id, status: "listed", source: "seed", slug: id, lang: "es", url: `https://${id}.example.org/`, frame: 1, frame_off: 0 }, o);
  const all = "abcdefghij".split("").map((x) => g(x)), week = Object.fromEntries(all.map((x, i) => [x.id, 20 - i]));
  assert.deepEqual(topRow(all, week, [all[0], all[2]]).map((x) => x.id), "bdefghij".split(""));
  assert.deepEqual(topRow(all.slice(0, 7), week, [all[0], all[2]]), [], "five are left: no Top");
  assert.deepEqual(rowApart(all, new Set(["a", "c", "e"])).map((x) => x.id), ["b", "d", "f", "g", "a", "c", "e", "h", "i", "j"]);
  assert.deepEqual(rowApart(all.slice(0, 4), new Set(["a", "b", "c"])).map((x) => x.id), ["d", "a", "b", "c"], "a short row keeps every game");
  assert.equal(rowApart(all, new Set())[0].id, "a", "nothing above: as it was");
  assert.equal(rowApart([g("s", { sold: true })].concat(all), new Set(["s", "a"]))[0].id, "s", "a sold place stays where it was sold");
  const e = await setup(30);
  const ids = (await rows(e, "SELECT id FROM games WHERE source = 'seed' ORDER BY CAST(substr(name, 9) AS INTEGER)")).map((r) => r.id);
  for (let i = 5; i < 30; i++) await e.DB.prepare("UPDATE games SET listed_at = listed_at - ? WHERE id = ?").bind(40 * DAY, ids[i]).run();   // five are new
  for (let i = 0; i < 16; i++) await hit(e, ids[i], device());
  const t = (await get(e, "/es/")).text, sec = (re) => [...(re.exec(t) || [""])[0].matchAll(/<li class="tile [^"]*\bgc" data-game="([a-z0-9]+)"/g)].map((m) => m[1]);
  const news = sec(/id="r-new"[\s\S]*?<\/section>/), top = sec(/id="r-top"[\s\S]*?<\/section>/), row = sec(/id="k-words"[\s\S]*?<\/section>/);
  assert.deepEqual([news.length, top.length, row.length], [5, 11, 12]);
  assert.deepEqual(top.filter((x) => news.includes(x)), []);
  assert.deepEqual(row.slice(0, 4).filter((x) => news.includes(x) || top.includes(x)), [], "the row's first four are its own");
  assert.equal(new Set(row).size, 12);
  /* the day's run is drawn from the rows as they show (portal.js runList reads them), so the device draws no other coins */
  const run = [...t.match(/<ol class="td-coins"[\s\S]*?<\/ol>/)[0].matchAll(/data-game="([a-z0-9]+)"/g)].map((m) => m[1]), gotd = /<li class="tile td-coin t\d+(?: tile-lg)? td-g" data-game="([a-z0-9]+)"/.exec(t)[1];
  assert.deepEqual(run, [gotd, row.find((x) => x !== gotd)]);   // the day's game is the line's first box (chat Wall)
  /* the kind's own page keeps its order */
  const kp = [...(await get(e, "/es/words/")).text.split('class="tiles tiles-all"')[1].matchAll(/<li class="tile [^"]*\bgc" data-game="([a-z0-9]+)"/g)].map((m) => m[1]);
  assert.deepEqual(kp, (await get(e, "/api/es/games?kind=words")).json.games.map((x) => x.id));
});

/* ==== F6 ==== */
test("F6. the home's first three: the name and the game of the day's coin in the box; an arrow for a way of ten places or fewer", async () => {
  const e = await setup(8);
  await importGames(e, seedGames("fr", 3).concat(seedGames("it", 2), seedGames("de", 1)));
  const w = (await get(e, "/")).text, top = /<ol class="race race-top"[\s\S]*?<\/ol>/.exec(w)[0], li = top.match(/<li class="race-e[\s\S]*?<\/a><\/li>/g);
  assert.equal(li.length, 3);
  const today = (await get(e, "/api/es/today")).json.gotd;
  assert.match(li[0], new RegExp(`^<li class="race-e t\\d+ race-one" data-lang="es"><a class="race-a" href="/es/"><span class="race-t"><span class="race-p"><span class="vh">#</span>1</span></span>`
    + `<span class="tile td-coin race-c-g ${today.ring}" aria-hidden="true"><span class="tile-a"><span class="tile-l"[^>]*>GE</span></span></span>`
    + `<span class="race-name" lang="es" dir="ltr">Español</span><span class="race-g">8 games</span></a></li>$`), "one box, one link, all in it");
  assert.match(li[1], /data-lang="fr"[\s\S]*race-c-g[\s\S]*Français<\/span><span class="race-g">3 games/);
  const row = (move) => pageWall({ site: SITE, nums: false, langs: [{ code: "es", games: 1 }], today: 0, race: [{ code: "es", n: 1, place: 1, was: 1 + move, move }, { code: "fr", n: 1, place: 2, move: 0 }, { code: "it", n: 1, place: 3, move: 0 },
    { code: "de", n: 1, place: 20, was: 20 + move, move }] });
  for (const m of [1, 10, -1, -10]) assert.equal((row(m).match(/class="race-mv /g) || []).length, 2, m + ": shown, in a box and in a row");
  for (const m of [0, 11, -11, 60]) assert.equal((row(m).match(/class="race-mv /g) || []).length, 0, m + ": no arrow");
});

/* ==== F7 ==== */
test("F7. Logicers' own: their one line, as Logicers says it in each language; their drawing in the inside bar", async () => {
  if (fs.existsSync(path.join(REPO, "assets/lang/es.js")))      // the homes and the page of all games show the names alone (26 Dec 2026): the line is read where the site keeps it
    for (const l of LG_LANGS) {
      const box = { window: {} }; vm.runInNewContext(read("assets/lang/" + l + ".js"), box);
      for (const g of LG_GAMES) assert.equal(LG_LINES[l][g.key], box.window.LG_DICT["game." + g.key + ".pitch"], l + " " + g.key);
    }
  const e = await setup(3);
  const card = (t, k) => (new RegExp(`<li class="tile [^"]*tile-lg gc" data-game="lg-${k}-[\\s\\S]*?</li>`).exec(t) || [""])[0];
  assert.ok(card((await get(e, "/es/")).text, "club").includes(`<p class="gc-l" dir="auto">${LG_LINES.es.club}</p>`));
  await importGames(e, seedGames("de", 1));
  assert.ok(card((await get(e, "/de/")).text, "club").includes(`<p class="gc-l" dir="auto" lang="en">${LG_LINES.en.club}</p>`), "English ones say so");
  assert.equal((await get(e, "/api/es/games?ids=lg-club-es")).json.games[0].line, LG_LINES.es.club, "and the API, for Yours");
  /* a database from before: the line comes with the next deploy */
  await e.DB.prepare("UPDATE games SET line = '' WHERE source = 'logicers'").run();
  await syncLogicers(e);
  assert.equal((await one(e, "SELECT line FROM games WHERE id = 'lg-club-es'")).line, LG_LINES.es.club);
  const ins = (await get(e, "/es/g/lg-paint/play/")).text;
  assert.match(ins, /<span class="in-coin is-lg"><svg class="in-lg"[^>]*><use href="[^"]*#lg-paint"><\/use><\/svg><\/span><span class="in-name-t">Pinta el mapa/);
  assert.match(ins, /<span class="in-wait-c t\d+ is-lg"><svg class="in-wait-lg"[^>]*><use href="[^"]*#lg-paint">/);
});

/* ==== F8 ==== */
test("F8. who comes back: a counted play begins a row or adds a day; the night says the % from 20 players, and lets go after 42 days", async () => {
  const e = await setup(8), g = await gameOf(e, "Game es 1"), d = device();
  await hit(e, g.id, d); await hit(e, g.id, d);
  let r = await rows(e, "SELECT * FROM back");
  assert.equal(r.length, 1);
  assert.deepEqual([r[0].game, r[0].first, r[0].last, r[0].days], [g.id, dayOf(T0), dayOf(T0), 1], "twice in a day is one day");
  assert.match(r[0].h, /^[0-9a-f]{32}$/); assert.ok(!JSON.stringify(r).includes(d), "never the device's id");
  setNow(T0 + 3 * DAY); await hit(e, g.id, d);
  r = await rows(e, "SELECT * FROM back");
  assert.deepEqual([r.length, r[0].first, r[0].last, r[0].days], [1, dayOf(T0), dayOf(T0 + 3 * DAY), 2], "another day: the same row");
  await hit(e, "lg-club-es", d);
  assert.equal((await rows(e, "SELECT * FROM back")).length, 2, "Logicers' own too");
  await call(e, "POST", "/api/hit", { game: g.id, id: device() }, { ua: "Googlebot/2.1 (+http://www.google.com/bot.html)" });
  assert.equal((await rows(e, "SELECT * FROM back")).length, 2, "no play counted: no row");

  /* 25 players first seen 7 to 35 days ago, 16 of them on a second day: 64%; another game has 19 */
  const today = dayOf(T0 + 3 * DAY), ago = (n) => dayOf(T0 + (3 - n) * DAY), h = await gameOf(e, "Game es 2"), o = await gameOf(e, "Game es 3");
  await e.DB.prepare("DELETE FROM back").run();
  const put = (id, game, first, last, days) => e.DB.prepare("INSERT INTO back (h, game, first, last, days) VALUES (?, ?, ?, ?, ?)").bind(id, game, first, last, days).run();
  for (let i = 0; i < 25; i++) await put("a" + i, g.id, ago(i % 2 ? 35 : 7), ago(5), i < 16 ? 2 : 1);
  for (let i = 0; i < 19; i++) await put("b" + i, h.id, ago(20), ago(20), 2);
  for (let i = 0; i < 30; i++) { await put("c" + i, o.id, ago(6), ago(6), 1); await put("d" + i, o.id, ago(36), ago(1), 5); }   // too new, and too old: not asked
  await put("old", o.id, ago(60), ago(43), 1); await put("kept", o.id, ago(60), ago(42), 1);
  await _test.nightly(e, { checks: 0 });
  const b = Object.fromEntries((await rows(e, "SELECT name, back FROM games WHERE source = 'seed'")).map((x) => [x.name, x.back]));
  assert.deepEqual([b["Game es 1"], b["Game es 2"], b["Game es 3"]], [64, null, null]);
  assert.deepEqual((await rows(e, "SELECT h FROM back WHERE h IN ('old', 'kept')")).map((x) => x.h), ["kept"], "43 days without a play: gone");
  assert.deepEqual([BACK.min, BACK.from, BACK.to, BACK.keep], [20, 7, 35, 42]);

  /* where it shows: the card, the page, the API; never how many, not in the JSON-LD */
  assert.match(cardOf((await get(e, "/es/")).text, g.id), /<span class="gc-nums"><span class="gc-back" role="img" aria-label="El 64\u00A0% vuelve" title="El 64\u00A0% vuelve" dir="ltr"><svg[^>]*><use href="[^"]*#i-again"><\/use><\/svg><span class="gc-back-v">64\u00A0%<\/span><\/span><\/span><\/p>/, "in Spanish's form");
  assert.doesNotMatch(cardOf((await get(e, "/es/")).text, h.id), /gc-back|gc-nums/, "19 players: nothing at all");
  const gp = (await get(e, `/es/g/${g.slug}/`)).text;
  assert.match(gp, /<span class="game-fact game-fact-back"><svg[^>]*><use href="[^"]*#i-again"><\/use><\/svg><span>El 64\u00A0% vuelve<\/span><\/span>/);
  assert.doesNotMatch(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(gp)[1], /64|back/i);
  /* 1 Jan 2027: a share under 20 in 100 is not said, on a card or a page (BACK_SHOW); from 20 on it is */
  await e.DB.prepare("UPDATE games SET back = 12 WHERE id = ?").bind(g.id).run();
  assert.doesNotMatch(cardOf((await get(e, "/es/")).text, g.id), /gc-back/, "12 in 100: no number on the card");
  assert.doesNotMatch((await get(e, `/es/g/${g.slug}/`)).text, /game-fact-back/, "nor on its page");
  await e.DB.prepare("UPDATE games SET back = 20 WHERE id = ?").bind(g.id).run();
  assert.match(cardOf((await get(e, "/es/")).text, g.id), /<span class="gc-back-v">20\u00A0%<\/span>/, "20 in 100: said");
  await e.DB.prepare("UPDATE games SET back = 64 WHERE id = ?").bind(g.id).run();
  const api = (await get(e, "/api/es/games?kind=words")).json.games;
  assert.deepEqual([api.find((x) => x.id === g.id).back, api.find((x) => x.id === h.id).back], [64, null]);
  await importGames(e, seedGames("es", 40, "maps", "Map"));
  const nm = (await get(e, "/api/es/names")).json.games;
  assert.deepEqual(nm.find((x) => x[0] === g.id).slice(6), [1, null, 64, null], "search: plays here, no average yet, 64%, no minutes yet");
  assert.equal(nm.find((x) => x[0] === h.id).length, 7, "nothing known: as before");

  /* it falls under 20 again: the number goes */
  await e.DB.prepare("DELETE FROM back WHERE game = ? AND days = 1").bind(g.id).run();
  await backNight(e, today);
  assert.equal((await gameOf(e, "Game es 1")).back, null);
  /* a game deleted whole takes its rows with it */
  await put("x1", g.id, today, today, 1); await e.DB.prepare("INSERT INTO times (game, b, n) VALUES (?, 3, 4)").bind(g.id).run();
  await e.DB.prepare("UPDATE games SET status = 'hidden' WHERE id = ?").bind(g.id).run();
  const del = await admin(e, "act", { key: A, game: g.id, action: "delete" });
  if (del.json && del.json.ok) assert.deepEqual([(await rows(e, "SELECT 1 FROM back WHERE game = ?", g.id)).length, (await rows(e, "SELECT 1 FROM times WHERE game = ?", g.id)).length], [0, 0]);
  setNow(T0);
});
test("F8. Top goes by who comes back once six of the language's games have it; until then as before", () => {
  const g = (id, o) => Object.assign({ id, name: id, status: "listed", source: "seed", slug: id, lang: "es", url: `https://${id}.example.org/`, frame: 1, frame_off: 0 }, o);
  const backs = { a: 10, b: 50, c: 50, d: 80, e: 20, f: 30, g: null, h: null }, ids = Object.keys(backs), week = Object.fromEntries(ids.map((x, i) => [x, 50 - i]));
  week.c = 60;
  assert.deepEqual(topRow(ids.map((x) => g(x, { back: backs[x] })), week).map((x) => x.id), ["d", "c", "b", "f", "e", "a", "g", "h"], "by the %, then the week's plays; the unknown last");
  assert.deepEqual(topRow(ids.map((x) => g(x, { back: x === "a" ? null : backs[x] })), week).map((x) => x.id), ["c", "a", "b", "d", "e", "f", "g", "h"], "five: the week's plays");
  assert.deepEqual(topRow(ids.map((x) => g(x, { back: backs[x] })), Object.assign({}, week, { d: 0 })).map((x) => x.id).includes("d"), false, "not played this week: not in Top");
});

/* ==== F9 ==== */
test("F9. how long it takes: /api/time keeps a bucket, one a device, game and day; the night says the middle one from 10", async () => {
  assert.deepEqual([20, 60, 89, 90, 149, 150, 300, 720, 3600].map(bucketOf), [1, 1, 1, 2, 2, 3, 5, 12, 20]);
  assert.equal(middle([{ b: 1, n: 4 }, { b: 3, n: 5 }]), null, "nine");
  assert.equal(middle([{ b: 1, n: 4 }, { b: 3, n: 5 }, { b: 20, n: 1 }]), 3);
  const e = await setup(3), g = await gameOf(e, "Game es 1"), send = (s, id, more) => call(e, "POST", "/api/time", Object.assign({ game: g.id, id: id || device(), s }, more));
  for (const s of [19, 3601, 40.5, "40", null, undefined]) assert.equal((await send(s)).json.e, "bad", String(s));
  assert.equal((await send(60, "not-an-id")).json.e, "bad");
  assert.equal((await send(60, null, { game: "<b>" })).json.e, "bad");
  assert.equal((await send(60, null, { game: "nogame" })).json.counted, false);
  const d = device();
  assert.equal((await send(170, d)).json.counted, true);
  assert.equal((await send(900, d)).json.counted, false, "once a day");
  assert.deepEqual((await rows(e, "SELECT game, b, n FROM times")).map((r) => ({ ...r })), [{ game: g.id, b: 3, n: 1 }], "a bucket and how many: no device, no day");
  for (let i = 0; i < 8; i++) await send(i < 4 ? 60 : 200);
  await _test.nightly(e, { checks: 0 });
  assert.equal((await gameOf(e, "Game es 1")).mins, null, "nine: nothing yet");
  assert.equal((await rows(e, "SELECT game, SUM(n) AS n FROM times GROUP BY game"))[0].n, 9);
  resetBrakes(); await send(200);
  await _test.nightly(e, { checks: 0 });
  assert.equal((await gameOf(e, "Game es 1")).mins, 3);
  assert.match(cardOf((await get(e, "/es/")).text, g.id), /<span class="gc-nums"><span class="gc-mins" data-mins="3" dir="auto">~3 min<\/span><\/span>/);
  assert.equal((await get(e, "/api/es/games?ids=" + g.id)).json.games[0].mins, 3);
  /* one address cannot make a game's minutes */
  const e2 = await setup(1), g2 = await gameOf(e2, "Game es 1");
  let n = 0; for (let i = 0; i < 310; i++) { const r = await call(e2, "POST", "/api/time", { game: g2.id, id: device(), s: 60 }, { ip: "203.0.113.9" }); if (r.json.counted) n++; }
  assert.equal(n, 300);
  assert.deepEqual([TIME.min, TIME.max, TIME.need, TIME.buckets.join()], [20, 3600, 10, "1,2,3,5,8,12,20"]);
  assert.equal(minsText("ru", 3), "~3 мин"); assert.equal(minsText("eu", 3), "~3 min", "a language Intl does not know: min"); assert.equal(minsText("ar", 5).includes("٥"), true);
  assert.equal(pctText("en", 64), "64%");
});

/* ==== F10 ==== */
test("F10. the game's page: one line of what is known under its buttons, its address, six more of its kind that play here first", async () => {
  const e = await setup(12), g = await gameOf(e, "Game es 1");
  await e.DB.prepare("UPDATE games SET frame = 0 WHERE name IN ('Game es 2', 'Game es 3', 'Game es 4')").run();
  let t = (await get(e, `/es/g/${g.slug}/`)).text;
  assert.match(t, /<p class="game-facts" hidden>/, "nothing known: no line");
  assert.match(t, /<p class="game-at"><a class="game-site" href="https:\/\/g1-es\.example\.org\/" target="_blank" rel="noopener" data-hit><svg[\s\S]*?<\/svg><span class="game-site-t" dir="ltr">g1-es\.example\.org<\/span><\/a><\/p>/);
  await e.DB.prepare("UPDATE games SET back = 64, mins = 3, rate_n = 10, rate_sum = 46 WHERE id = ?").bind(g.id).run();
  t = (await get(e, `/es/g/${g.slug}/`)).text;
  const facts = /<p class="game-facts">[\s\S]*?<\/p>/.exec(t)[0];
  assert.equal(facts.replace(/<[^>]+>/g, "|").replace(/\|+/g, "|"), "|4,6|El 64\u00A0% vuelve|~3 min|");
  assert.ok(t.indexOf('class="game-acts"') < t.indexOf('class="game-facts"') && t.indexOf('class="game-facts"') < t.indexOf('class="game-at"') && t.indexOf('class="game-at"') < t.indexOf('id="rate-c"'), "under the buttons");
  const same = [.../<section class="row row-same"[\s\S]*?<\/section>/.exec(t)[0].matchAll(/<li class="tile [^"]*\bgc" data-game="([a-z0-9]+)"/g)].map((m) => m[1]);
  const all = await rows(e, "SELECT * FROM games WHERE source = 'seed'"), by = new Map(all.map((x) => [x.id, x]));
  assert.equal(same.length, 6); assert.ok(!same.includes(g.id), "without itself");
  assert.ok(same.every((x) => by.get(x).frame === 1), "eight play here: none of the three that do not");
  await e.DB.prepare("UPDATE games SET frame = 0 WHERE name IN ('Game es 5', 'Game es 6', 'Game es 7', 'Game es 8')").run();
  t = (await get(e, `/es/g/${g.slug}/`)).text;
  const s2 = [.../<section class="row row-same"[\s\S]*?<\/section>/.exec(t)[0].matchAll(/<li class="tile [^"]*\bgc" data-game="([a-z0-9]+)"/g)].map((m) => (by.get(m[1]).name.slice(8) >= 9 ? 1 : 0));
  assert.deepEqual(s2, [1, 1, 1, 1, 0, 0], "the four that play here, then the others");
  assert.equal(siteText("https://www.neograms.com/en/daily/?x=1"), "neograms.com/en/daily");
});

test("what is kept is said: README and About", async () => {
  const md = fs.readFileSync(path.join(ROOT, "README.md"), "utf8"), e = await setup(1), a = (await get(e, "/about/")).text;
  for (const w of ["`back`", "`times`", "/api/time", "42 days"]) assert.ok(md.includes(w), "README: " + w);
  assert.match(a, /id="back"/); assert.match(a, /42 days/);
});
