/* chat Hooks, 12 Dec 2026 (claude/play-shape-11dec.md, Look's "Left 1" and H1-H7): the device's lists in Yours' line; stars (one a device and
   game, a play first, the average from 5, never the number); comments (the filters, one a day, text only, reports, the writer's delete,
   the queue); the sheet after a game; New and Top; the ring of today's five; stars on Google; the maker's form. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { env, get, call, admin, A, R, importGames, seedGames, one, rows, setNow, NOW, resetBrakes, device, freshIp } from "./lib.mjs";
import { newRow, topRow, topScore, rateOf, RATE_SHOW, NEW_ROW, TOP_ROW } from "../src/db.js";
import { commentText, commentName, COMMENTS, RATE } from "../src/stars.js";
import { WORDS, PAGE_SET } from "../src/words.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const JS = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.js"), "utf8");
const CSS = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
const DAY = 864e5;
const hit = (e, game, id, o) => call(e, "POST", "/api/hit", { game, id }, o);
const rate = (e, game, id, n, o) => call(e, "POST", "/api/rate", { game, id, n }, o);
const say = (e, game, id, text, name, o) => call(e, "POST", "/api/comment", { game, id, text, name }, o);
const gameOf = (e, name) => one(e, "SELECT id, slug FROM games WHERE name = ?", name);
const card = (t, id) => (new RegExp(`<li class="tile [^"]*\\bgc" data-game="${id}"[\\s\\S]*?</li>`).exec(t) || [""])[0];
const ld = (t) => JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(t)[1]);
const rateBox = (t) => (/<section class="rate-c"[\s\S]*?<\/section>/.exec(t) || [""])[0];
async function setup(n) {
  const e = env();
  resetBrakes();
  await importGames(e, seedGames("es", n || 8));
  return e;
}
/* a device that played the game (a counted play this week) and rated it */
async function rated(e, game, n) { const d = device(); await hit(e, game, d); const r = await rate(e, game, d, n); assert.ok(r.json.ok, JSON.stringify(r.json)); return d; }

/* ==== Look's "Left 1": the device's lists in Yours' line ==== */
test("Left 1. the device's lists are coins at the start of Yours' line; the Lists row is the Worker's alone (featured), never shown or hidden by the script", async () => {
  const pl = JS.slice(JS.indexOf("  function paintLists(fresh) {"), JS.indexOf("  /* add to a list: where this device holds a list's key"));
  assert.match(pl, /var ul = PAGE === "lang" \? \$\("#row-mine ul\.mine-l"\) : null;/, "drawn into Yours' line, on a language's page");
  assert.doesNotMatch(pl, /\.row-spaces|sec\.hidden/, "the Lists row is not touched");
  assert.match(pl, /ul\.insertBefore\(spTile\(c, cache\[c\]\), at\)/, "first, in the device's order");
  assert.match(JS, /keep = function \(n\) \{ \$\$\("li:not\(\.mine-plus\):not\(\.space-own\)", ul\)/, "Yours' games, drawn later, leave the lists in place");
  assert.match(CSS, /\.mine-l \.space-own \.space-a \{ inline-size: 44px; block-size: 44px;/, "a coin of 44 px, as Yours' games");
  const e = await setup(6);
  const t = (await get(e, "/es/")).text;
  assert.match(t, /<section class="row row-spaces" aria-labelledby="h-spaces" hidden>/, "no featured list: the row stays hidden, whatever the device holds");
  assert.ok(t.indexOf('id="row-mine"') < t.indexOf("row-spaces"));
});

/* ==== H1: stars ==== */
test("H1. one rating a device and game, a new tap replaces it; kept as a keyed hash, never the id; Logicers' own take none", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1"), d = device();
  await hit(e, g.id, d);
  assert.equal((await rate(e, g.id, d, 2)).json.ok, true);
  assert.equal((await rate(e, g.id, d, 5)).json.ok, true);
  const s = await rows(e, "SELECT * FROM stars WHERE game = ?", g.id);
  assert.equal(s.length, 1, "one row a device and game");
  assert.equal(s[0].n, 5, "the new tap replaced the old one");
  assert.ok(!JSON.stringify(s).includes(d), "never the id");
  assert.match(s[0].d, /^[0-9a-f]{32}$/);
  const gg = await one(e, "SELECT rate_n, rate_sum FROM games WHERE id = ?", g.id);
  assert.deepEqual([gg.rate_n, gg.rate_sum], [1, 5], "the game's count and sum follow the table");
  for (const n of [0, 6, 2.5, "4", null]) assert.equal((await rate(e, g.id, d, n)).json.e, "bad", String(n));
  assert.equal((await rate(e, "lg-hundred-es", d, 4)).json.e, "nogame", "Logicers' own take none");
  assert.equal((await call(e, "POST", "/api/rate", { game: g.id, id: d, n: 4 }, { origin: "https://evil.example" })).status, 403, "only from Play's own pages");
});

test("H1. a rating needs a counted play of that game from this device this week, as a vote does", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1"), other = await gameOf(e, "Game es 2"), d = device();
  assert.equal((await rate(e, g.id, d, 4)).json.e, "notplayed", "no play: refused");
  await hit(e, other.id, d);
  assert.equal((await rate(e, g.id, d, 4)).json.e, "notplayed", "a play of another game is not one");
  assert.equal((await rate(e, g.id, device(), 4)).json.e, "notplayed", "another device's play is not one");
  await hit(e, g.id, d);
  assert.equal((await rate(e, g.id, d, 4)).json.ok, true, "after a counted play: kept");
  assert.equal((await rate(e, g.id, d, 4, { ua: "Googlebot/2.1" })).json.e, "notplayed", "a robot: none");
});

test("H1. the average shows from 5 ratings, one decimal in the language's own form, on the card, the game's page, in search and in the API; the count never shows on a page", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1");
  for (const n of [5, 4, 4, 4]) await rated(e, g.id, n);
  let lang = (await get(e, "/es/")).text, page = (await get(e, `/es/g/${g.slug}/`)).text;
  assert.doesNotMatch(card(lang, g.id), /gc-rate/, "4 ratings: no average on the card");
  assert.match(rateBox(page), /<p class="rate-avg" hidden>/, "nor on its page");
  assert.equal((await get(e, "/api/es/games?kind=words")).json.games.find((x) => x.id === g.id).rate, null);
  assert.equal((await get(e, "/api/es/names")).json.games.find((x) => x[0] === g.id).length, 6, "nor in search");
  await rated(e, g.id, 4);
  await rated(e, g.id, 4);
  await rated(e, g.id, 4);                                   // 7 ratings: 29 / 7 = 4.142... -> 4.1
  lang = (await get(e, "/es/")).text; page = (await get(e, `/es/g/${g.slug}/`)).text;
  assert.match(card(lang, g.id), /<span class="gc-rate" dir="ltr"><svg[^>]*><use href="[^"]*#i-rate"><\/use><\/svg><span class="gc-rate-v">4,1<\/span><\/span>/, "on the card beside the name, in Spanish's form");
  assert.match(rateBox(page), /<p class="rate-avg">[\s\S]*?<b class="rate-v">4,1<\/b><\/p>/, "on the game's page");
  assert.equal((await get(e, "/api/es/games?kind=words")).json.games.find((x) => x.id === g.id).rate, 4.1);
  const nm = (await get(e, "/api/es/names")).json.games.find((x) => x[0] === g.id);
  assert.equal(nm.length, 8); assert.equal(nm[7], 4.1, "search: an eighth place, the average");
  /* the count (7) is nowhere a person reads it */
  const visible = (t) => t.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  assert.doesNotMatch(visible(rateBox(page)), /\b7\b|\b٧\b/, "the page's card never says how many");
  assert.doesNotMatch(visible(card(lang, g.id)), /\b7\b/, "nor the card");
  assert.doesNotMatch(JSON.stringify((await get(e, "/api/es/games?kind=words")).json), /rate_n|rate_sum/, "nor the API");
  const ar = env(); resetBrakes(); await importGames(ar, seedGames("ar", 6));
  const ga = await gameOf(ar, "Game ar 1");
  for (const n of [5, 4, 4, 4, 4]) await rated(ar, ga.id, n);
  assert.match((await get(ar, "/ar/")).text, /<span class="gc-rate-v">٤٫٢<\/span>/, "Arabic's own digits");
  assert.equal(rateOf({ rate_n: RATE_SHOW - 1, rate_sum: 20 }), null);
});

test("H1. one address: 40 devices behind it all answer ok, but a game takes RATE.perNet of them a week (Khayyam, 13 Dec 2026, after Q7); other games as many", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1"), g2 = await gameOf(e, "Game es 2"), ip = freshIp();
  for (let i = 0; i < 40; i++) { const d = device(); await hit(e, g.id, d, { ip }); const r = (await rate(e, g.id, d, 3, { ip })).json; assert.equal(r.ok, true, "device " + i); assert.equal(r.counted, i < RATE.perNet ? undefined : false, "device " + i); }
  assert.equal((await one(e, "SELECT rate_n FROM games WHERE id = ?", g.id)).rate_n, RATE.perNet);
  for (let i = 0; i < 5; i++) { const d = device(); await hit(e, g2.id, d, { ip }); await rate(e, g2.id, d, 4, { ip }); }
  assert.equal((await one(e, "SELECT rate_n FROM games WHERE id = ?", g2.id)).rate_n, RATE.perNet, "each game its own count");
});

/* ==== H2: comments ==== */
test("H2. a comment: after this device's rating; 1 to 200, a name of 20 at most, no link, no @, no 7 digits, the blocklist and the name rule", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1"), d = device();
  await hit(e, g.id, d);
  assert.equal((await say(e, g.id, d, "Muy bueno")).json.e, "norate", "a comment follows a rating");
  await rate(e, g.id, d, 5);
  const bad = async (text, name) => { const r = (await say(e, g.id, d, text, name)).json; return r.ok ? "ok" : r.e + (r.field ? ":" + r.field : ""); };
  assert.equal(await bad(""), "field:text");
  assert.equal(await bad("x".repeat(COMMENTS.text + 1)), "field:text");
  assert.equal(await bad("play it at games.example.com"), "link:text");
  assert.equal(await bad("see https://x.org"), "link:text");
  assert.equal(await bad("write me at me@mail"), "words:text");
  assert.equal(await bad("call 0551234567"), "words:text");
  assert.equal(await bad("call 055 123 45 67"), "words:text", "spaced digits too");
  assert.equal(await bad("casino tonight"), "words:text", "the blocklist");
  assert.equal(await bad("Muy bueno", "x".repeat(21)), "field:name");
  assert.equal(await bad("Muy bueno", "a<b"), "field:name");
  assert.equal(await bad("Muy bueno", "casino"), "words:name");
  assert.equal(await bad("Muy bueno", "x.com"), "link:name");
  assert.equal(commentText("Juego del día: 12/12", "es").v, "Juego del día: 12/12", "a date is fine");
  assert.equal(commentName("", "es").v, "", "no name is fine");
  const ok = (await say(e, g.id, d, "  Muy   bueno, ¡cada día!  ", "Ana")).json;
  assert.equal(ok.ok, true);
  assert.deepEqual([ok.comment.text, ok.comment.name], ["Muy bueno, ¡cada día!", "Ana"], "kept as cleaned text");
  assert.equal((await say(e, g.id, d, "Otra vez")).json.e, "today", "one a day a device and game");
  setNow(NOW + DAY);
  try { assert.equal((await say(e, g.id, d, "Otra vez")).json.ok, true, "the next UTC day: again"); } finally { setNow(NOW); }
  const c = await rows(e, "SELECT * FROM comments WHERE game = ?", g.id);
  assert.ok(!JSON.stringify(c).includes(d), "never the id");
  assert.doesNotMatch(JSON.stringify(c), /10\.7\./, "never an address");
});

test("H2. shown at once, newest first, five and then More; text only, dir auto; script in a comment stays text", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1");
  const ds = [];
  for (let i = 1; i <= 7; i++) { const d = await rated(e, g.id, 4); ds.push(d); assert.equal((await say(e, g.id, d, i === 7 ? "<script>alert(1)</script> & <b>hi</b>" : "Comentario " + i, i === 7 ? "<img src=x>" : "")).json.e, i === 7 ? "field" : undefined); }
  /* the name rule refuses < > in a name: the 7th with a plain name */
  await say(e, g.id, ds[6], "<script>alert(1)</script> & <b>hi</b>", "Zoë");
  const t = rateBox((await get(e, `/es/g/${g.slug}/`)).text);
  const items = [...t.matchAll(/<li class="cm" data-cm="(\d+)">/g)];
  assert.equal(items.length, 5, "five on the page");
  assert.match(t, /<button class="btn btn-more cms-more" type="button" data-cms-more="5">Más<\/button>/, "then More");
  assert.ok(t.indexOf("&lt;script&gt;alert(1)&lt;/script&gt; &amp; &lt;b&gt;hi&lt;/b&gt;") > 0 && t.indexOf("<script>alert") < 0, "text only");
  assert.ok(t.indexOf("&lt;script&gt;") < t.indexOf("Comentario 6"), "newest first");
  assert.match(t, /<p class="cm-t" dir="auto">/);
  assert.match(t, /<button class="cm-b cm-flag" type="button" data-cm-flag="\d+" aria-label="Reportar" title="Reportar">/, "Report, named");
  assert.match(t, /<button class="cm-b cm-del" type="button" data-cm-del="\d+" aria-label="[^"]+" title="[^"]+" hidden>/, "Delete, for the device that wrote it (the script shows it)");
  const more = (await get(e, `/api/comments?g=${g.id}&from=5`)).json;
  assert.deepEqual(more.comments.map((x) => x.text), ["Comentario 2", "Comentario 1"]);
  assert.equal(more.next, null);
  assert.equal((await get(e, "/api/comments?g=nope")).status, 404);
  /* the form: c.comment, the name (optional) and Send */
  const p = (await get(e, `/es/g/${g.slug}/`)).text;
  assert.match(p, /<form class="rate-f" id="rate-f" novalidate hidden>\n<label class="fld fld-cm"><span class="fld-l">Comentario<\/span><textarea class="rate-t" name="text" maxlength="200" rows="3" dir="auto" required><\/textarea><\/label>/, "c.comment (Spanish since Words A, 13 Dec 2026)");
  assert.match(p, /<button class="btn btn-send rate-send" type="submit"><span>Enviar<\/span><\/button>/);
  assert.equal((p.match(/<button class="rate-b" type="button" role="radio" aria-checked="false" data-rate="\d" aria-label="\d \/ 5">/g) || []).length, 5, "five stars, each named");
  assert.match(CSS, /\.rate-b \{ display: grid; place-items: center; inline-size: 52px; block-size: 52px;/, "of 52 px");
});

test("H2. two reports from different devices hide it until the admin clears it; the same device counts once; a card says so", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1"), d = await rated(e, g.id, 2);
  const id = (await say(e, g.id, d, "Malo")).json.comment.id;
  const flag = (dev) => call(e, "POST", "/api/comment/report", { comment: id, id: dev });
  const state = async () => (await one(e, "SELECT state FROM comments WHERE id = ?", id)).state;
  const r1 = device();
  await flag(r1); await flag(r1);
  assert.equal(await state(), "live", "one device, twice: still shown");
  await flag(device());
  assert.equal(await state(), "hidden", "two devices: hidden");
  assert.doesNotMatch((await get(e, `/es/g/${g.slug}/`)).text, /Malo/);
  const q = await admin(e, "queue", { key: A, filter: "comments" });
  const c = q.json.cards.find((x) => x.id === id);
  assert.ok(c && c.state === "hidden" && c.reports === 2 && c.rows.some((r) => /hidden: 2 devices/.test(r.text)), JSON.stringify(c));
  assert.equal(q.json.open.comments, 1);
  assert.equal((await admin(e, "comment", { key: R, comment: id, action: "show" })).json.e, "admin_only", "the review key: Done only");
  const s = await admin(e, "comment", { key: A, comment: id, action: "show" });
  assert.equal(s.json.card.state, "live"); assert.equal(s.json.card.kept, 1);
  await flag(device()); await flag(device());
  assert.equal(await state(), "live", "cleared: reports no longer hide it");
  assert.match((await get(e, `/es/g/${g.slug}/`)).text, /Malo/);
});

test("H2. the writer deletes it with its own id, no one else; each new comment writes one queue card (Comments) with Hide and Delete", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1"), d = await rated(e, g.id, 5), d2 = await rated(e, g.id, 5);
  const id = (await say(e, g.id, d, "Genial")).json.comment.id, id2 = (await say(e, g.id, d2, "Bien", "Leo")).json.comment.id;
  const cards = (await admin(e, "queue", { key: A, filter: "comments" })).json.cards;
  assert.deepEqual(cards.map((c) => c.id), [id, id2], "one card each, oldest first");
  assert.equal(cards[1].rows[0].text, "Leo: Bien");
  assert.equal((await call(e, "POST", "/api/comment/delete", { comment: id, id: d2 })).json.e, "notyours");
  assert.equal((await call(e, "POST", "/api/comment/delete", { comment: id, id: d })).json.deleted, id);
  assert.equal(await one(e, "SELECT id FROM comments WHERE id = ?", id), null);
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM queue WHERE game = ? AND done = 0", "cm:" + id)).n, 0, "its card closes");
  assert.equal((await admin(e, "comment", { key: A, comment: id2, action: "hide" })).json.card.state, "hidden");
  assert.equal((await admin(e, "comment", { key: A, comment: id2, action: "delete" })).json.deleted, id2);
  assert.equal((await admin(e, "queue", { key: A, filter: "comments" })).json.cards.length, 0);
  /* a game deleted whole takes its stars and comments with it */
  const d3 = await rated(e, g.id, 3); await say(e, g.id, d3, "Adiós");
  await admin(e, "act", { key: A, game: g.id, action: "delete" });
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM stars WHERE game = ?", g.id)).n, 0);
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM comments WHERE game = ?", g.id)).n, 0);
  const page = (await get(e, "/admin/")).text;
  assert.match(page, /data-filter="comments" aria-pressed="false">Comments/, "the queue's filter");
});

test("H2. About says what a rating and a comment keep", async () => {
  const e = await setup();
  const t = (await get(e, "/about/")).text;
  assert.match(t, /<p class="about-p" id="stars">When you rate a game, we keep your stars with a scrambled form of your device's number/);
  assert.match(t, /Neither keeps your IP address or any email\./);
});

/* ==== H3: the sheet after a game ==== */
test("H3. the sheet after a game: drawn on a maker's game inside (icon, name, five stars of 60 px, Close, Next game); no stars on Logicers' own", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1");
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE id = ?").bind(g.id).run();
  const t = (await get(e, `/es/g/${g.slug}/play/`)).text;
  const s = /<dialog class="sheet sheet-rate" id="sheet-rate" aria-labelledby="rs-h">[\s\S]*?<\/dialog>/.exec(t);
  assert.ok(s, "the sheet");
  assert.match(s[0], /<h2 class="rs-h" id="rs-h" dir="auto">Game es 1<\/h2>/);
  assert.equal((s[0].match(/<button class="rate-b rs-b" type="button" role="radio" aria-checked="false" data-rs="\d" aria-label="\d \/ 5">/g) || []).length, 5);
  assert.match(s[0], /<button class="sheet-x" type="button" data-rs-go aria-label="Cerrar">/, "Close goes on");
  assert.match(s[0], /<a class="btn btn-send rs-next" href="" data-rs-go>[\s\S]*?<span>Siguiente juego<\/span><\/a>/, "Next game");
  assert.match(CSS, /\.rs-b \{ inline-size: 60px; block-size: 60px; \}/);
  const lg = (await get(e, "/es/g/lg-hundred/play/")).text;
  if (/class="in-bar"/.test(lg)) {                            // the sheet is the result's too since chat Score (16 Dec 2026, S1): drawn there, without the stars
    const own = /<dialog class="sheet sheet-rate" id="sheet-rate"[\s\S]*?<\/dialog>/.exec(lg);
    assert.ok(own); assert.doesNotMatch(own[0], /rate-b|rs-thanks|data-rs="/, "never the stars on Logicers' own");
  }
});

/* the hooks block of portal.js, run with stand-ins: the sheet's rules and the ring */
function hooks(o) {
  const store = new Map(Object.entries(o.store || {}));
  const box = vm.createContext({
    diceNone: false,
    get: (k) => (store.has(k) ? store.get(k) : null), put: (k, v) => { store.set(k, v); return true; },
    D: { nt: "es", game: o.game || "g1" }, TAG: "es", PAGE: o.page || "inside", GAME_ID: /^[a-z0-9-]{1,40}$/, W: { run_done: "Todo jugado hoy" },
    localDay: () => o.day || "2026-12-12", utcWeek: () => "2026-12-07", fmt: (n) => String(n), readMine: () => o.mine || { played: {}, week: { w: "", ids: [] } },
    $: (s, r) => (o.$ ? o.$(s, r) : s === "#sheet-rate" ? {} : null), $$: (s, r) => (o.$$ ? o.$$(s, r) : []), Intl, JSON, Object, Math, Number, String, Array,
    window: { setTimeout: () => 0, fetch: null, addEventListener: () => {} }, doc: { visibilityState: "visible", addEventListener: () => {} }, closest: () => null,
    beacon: () => {}, deviceId: () => "x", fitFive: () => {}, daySoon: () => {}, TD: { hold: "", busy: false }, Date: { now: () => at },
  });
  let at = 1000;                                                // the page opens; then the game was o.sec seconds on the screen: a real play (chat Fix, F4)
  const a = JS.indexOf("  /* ---- stars, comments and the ring of today's five"), b = JS.indexOf("  /* ---- one listener for every tap ---- */");
  vm.runInContext(JS.slice(a, b) + "\n;this.rsWants = rsWants; this.rsStars = rsStars; this.rsMark = rsMark; this.paintGoal = paintGoal; this.goalK = goalK; this.keepRated = keepRated;", box);
  at += (o.sec === undefined ? 90 : o.sec) * 1000;
  box.store = store;
  return box;
}
test("H3. asked once a game, two a day at most, only where this device has not rated it, never on Logicers' own", () => {
  const go = { getAttribute: (k) => (k === "href" ? "/es/g/next/play/#run" : null) };
  /* chat Score (16 Dec 2026, S1): the sheet comes on every Next game, for the result; the stars in it keep these limits (rsStars) */
  let h = hooks({ game: "g1" });
  assert.equal(h.rsStars(), true, "a first game today");
  h.rsMark();
  assert.equal(h.rsStars(), false, "asked once for this game");
  const s1 = h.store.get("portal.rs");
  h = hooks({ game: "g2", store: { "portal.rs": s1 } });
  assert.equal(h.rsStars(), true, "a second game");
  h.rsMark();
  const s2 = h.store.get("portal.rs");
  assert.equal(hooks({ game: "g3", store: { "portal.rs": s2 } }).rsStars(), false, "two a day at most");
  assert.equal(hooks({ game: "g3", store: { "portal.rs": s2 }, day: "2026-12-13" }).rsStars(), true, "the next day: again");
  assert.equal(hooks({ game: "g4", store: { "portal.rated": JSON.stringify({ g4: 3 }) } }).rsStars(), false, "rated already: never");
  assert.equal(hooks({ game: "lg-hundred-es" }).rsStars(), false, "Logicers' own: never");
  assert.equal(hooks({ game: "g5", page: "game" }).rsWants(go), false, "only on the inside page");
  assert.equal(hooks({ game: "g6", $: () => null }).rsWants(go), false, "no sheet drawn: never");
  assert.equal(hooks({ game: "g7", sec: 59 }).rsWants(go), false, "under a minute on the screen: not asked (chat Fix, F4)");
  /* it shows only on Next game, and goes on after Close or Next game; a star saves and the sheet stays, for the result (chat Score) */
  assert.match(JS, /var ng = !rsPass && closest\(t, "#run, #run-q, #run-s"\);\n    if \(ng\) sendTime\(\);\n    if \(ng && PAGE === "inside" && rsWants\(ng\) && rsOpen\(ng\)\) \{ e\.preventDefault\(\); return; \}/);
  assert.match(JS, /function rsStar\(b\) \{[\s\S]*?postKeep\("\/api\/rate"/, "a star saves at once");
});

/* ==== H4: New and Top ==== */
test("H4. New: listed in the last 14 days, newest first, hidden under 3; Top: the week's plays weighed with the stars, inside first, hidden under 6", () => {
  const now = NOW, g = (id, o) => Object.assign({ id, name: id, status: "listed", source: "seed", slug: id, lang: "es", url: "https://" + id + ".example.org/", frame: 0, frame_off: 0 }, o);
  const two = [g("a", { listed_at: now - DAY }), g("b", { listed_at: now - 2 * DAY }), g("c", { listed_at: now - 20 * DAY })];
  assert.deepEqual(newRow(two, now), [], "two new: hidden");
  const three = two.concat([g("d", { listed_at: now - 13 * DAY })]);
  assert.deepEqual(newRow(three, now).map((x) => x.id), ["a", "b", "d"], "three new, newest first");
  assert.equal(NEW_ROW.days, 14); assert.equal(NEW_ROW.min, 3); assert.equal(TOP_ROW.min, 6);
  const many = ["p", "q", "r", "s", "t"].map((id) => g(id));
  const week = { p: 10, q: 9, r: 8, s: 7, t: 6 };
  assert.deepEqual(topRow(many, week), [], "five played: hidden");
  const six = many.concat([g("u", { frame: 1 })]);
  assert.deepEqual(topRow(six, Object.assign({ u: 1 }, week)).map((x) => x.id), ["u", "p", "q", "r", "s", "t"], "the game that plays here first");
  const starred = six.map((x) => (x.id === "t" ? Object.assign({}, x, { rate_n: 5, rate_sum: 25 }) : x.id === "p" ? Object.assign({}, x, { rate_n: 5, rate_sum: 5 }) : x));
  assert.equal(topScore(starred.find((x) => x.id === "t"), week), 10, "6 plays at 5 stars weigh 10");
  assert.equal(topScore(starred.find((x) => x.id === "p"), week), 10 / 3, "10 plays at 1 star weigh 3.3");
  assert.deepEqual(topRow(starred, Object.assign({ u: 1 }, week)).map((x) => x.id), ["u", "t", "q", "r", "s", "p"]);
  assert.deepEqual(topRow(six.concat([g("v")]), Object.assign({ u: 1 }, week)).map((x) => x.id).includes("v"), false, "a game not played this week: not in Top");
});

test("H4. the rows on a language's page, after From Logicers, in the card look, their heads New and Top; hidden where too few", async () => {
  const e = await setup(10);
  let t = (await get(e, "/es/")).text;
  assert.match(t, /<section class="row row-auto" id="r-new" aria-labelledby="h-new">\n<div class="row-top"><h2 class="row-h" id="h-new"><span class="row-t">Nuevo<\/span><\/h2><\/div>/, "New: just imported, so listed now");
  assert.ok(t.indexOf('class="row row-lg"') < t.indexOf('id="r-new"') && t.indexOf('id="r-new"') < t.indexOf('class="row row-kind"'), "after From Logicers, before the kinds");
  assert.doesNotMatch(t, /id="r-top"/, "nobody played: no Top");
  for (let i = 1; i <= 6; i++) { const x = await gameOf(e, "Game es " + i); await hit(e, x.id, device()); }
  await e.DB.prepare("UPDATE games SET listed_at = listed_at - ? WHERE lang = 'es' AND name IN ('Game es 1','Game es 2','Game es 3','Game es 4','Game es 5','Game es 6')").bind(20 * DAY).run();   // not new any more: Top leaves out what New shows (chat Fix, F5)
  t = (await get(e, "/es/")).text;
  assert.match(t, /<section class="row row-auto" id="r-top" aria-labelledby="h-top">\n<div class="row-top"><h2 class="row-h" id="h-top"><span class="row-t">Más jugados<\/span><\/h2><\/div>/, "six played this week: Top (Spanish since Words A, 13 Dec 2026)");
  assert.equal(((/<section class="row row-auto" id="r-top"[\s\S]*?<\/section>/.exec(t) || [""])[0].match(/<li class="tile [^"]*\bgc"/g) || []).length, 6);
  setNow(NOW + 15 * DAY);
  try { assert.doesNotMatch((await get(e, "/es/")).text, /id="r-new"/, "15 days later: nothing new"); } finally { setNow(NOW); }
  assert.ok(PAGE_SET.includes("top") && PAGE_SET.includes("c.comment"), "both in the page set");
  assert.equal(PAGE_SET[PAGE_SET.indexOf("new") + 1], "top"); assert.equal(PAGE_SET[PAGE_SET.indexOf("report") + 1], "c.comment");
  assert.equal(WORDS.en.top, "Top"); assert.equal(WORDS.en["c.comment"], "Comment");
});

/* ==== H5: the ring ==== */
test("H5. the ring of today's five: drawn empty, filled for each game played today on this device (any game), full with a tick at five", async () => {
  const e = await setup(9);
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE lang = 'es' AND source = 'seed'").run();
  const t = (await get(e, "/es/")).text;
  assert.match(t, /<ol class="td-coins" id="td-coins" role="list" aria-label="0 \/ 5"/, "the Today card: since chat Wall (22 Dec 2026) the five boxes themselves, named by the count"); assert.doesNotMatch(t, /gr td-k/);
  assert.match(t, /<span class="gr run-gr" role="img"/, "the fixed pill");
  const g = await gameOf(e, "Game es 1");
  assert.match((await get(e, `/es/g/${g.slug}/play/`)).text, /<span class="gr in-gr" role="img"[\s\S]*?<\/span>\n<a class="run in-run" id="run"/, "the inside bar, beside Next game");
  const ring = (k, other) => {
    const segs = Array.from({ length: 5 }, () => { const c = new Set(); return { c, classList: { toggle: (x, on) => (on ? c.add(x) : c.delete(x)), add: (x) => c.add(x), remove: (x) => c.delete(x) } }; });
    const rc = new Set(), at = { "data-of": "5" }, done = { hidden: true }, dice = { hidden: true }, line = {}, day = { getAttribute: () => "g0" }, card = { classList: { toggle: () => {}, remove: () => {} } };   // the day's game: played first
    const r = { getAttribute: (x) => at[x], setAttribute: (x, v) => { at[x] = v; }, classList: { toggle: (x, on) => (on ? rc.add(x) : rc.delete(x)) } };
    const played = {};
    for (let i = 0; i < k; i++) played["g" + i] = "2026-12-12";
    for (let i = 0; i < (other || 0); i++) played["old" + i] = "2026-12-11";
    const h = hooks({ page: "lang", mine: { played, week: { w: "", ids: [] } }, $$: (s) => (s === ".gr" ? [r] : s === ".gr-s" ? segs : []), $: (s) => ({ "#td-c": card, "#td-five": done, ".td-g": day, ".td-dice": dice, "#td-coins": { setAttribute: (x, v) => { line[x] = v; } } })[s] || null });
    h.paintGoal();
    assert.equal(line["aria-label"], at["aria-label"], "the line of five says the same");
    return { on: segs.filter((s) => s.c.has("is-on")).length, full: rc.has("is-full"), label: at["aria-label"], done: !done.hidden, dice: !dice.hidden };
  };
  assert.deepEqual(ring(0, 3), { on: 0, full: false, label: "0 / 5", done: false, dice: false }, "0: yesterday's games do not count");
  assert.deepEqual(ring(3), { on: 3, full: false, label: "3 / 5", done: false, dice: false }, "3");
  assert.deepEqual(ring(5), { on: 5, full: true, label: "Todo jugado hoy, 5 / 5", done: true, dice: true }, "5: full, the tick, All played today and the dice");
  assert.equal(ring(8).on, 5, "more than five: still five");
  assert.match(CSS, /@media \(prefers-reduced-motion: reduce\) \{ \.gr-s\.is-on\.is-new \{ animation: none; \} \}/, "with reduced motion the step is still made, at once");
  assert.match(JS, /  function paintInside\(\) \{\n    paintFix\(\);\n    paintGoal\(\);/, "the inside bar's ring steps after every game");
});

/* ==== H6: stars on Google ==== */
test("H6. a game page whose stars show adds aggregateRating to its JSON-LD; none before", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1");
  for (const n of [5, 5, 4, 4]) await rated(e, g.id, n);
  const vg = (t) => ld(t)["@graph"].find((x) => x["@type"] === "VideoGame");
  assert.equal(vg((await get(e, `/es/g/${g.slug}/`)).text).aggregateRating, undefined, "4 ratings: none");
  await rated(e, g.id, 3);
  assert.deepEqual(vg((await get(e, `/es/g/${g.slug}/`)).text).aggregateRating, { "@type": "AggregateRating", ratingValue: 4.2, bestRating: 5, worstRating: 1, ratingCount: 5 });
});

/* ==== H7: the maker's form ==== */
test("H7. the maker's form shows each game's average, its number of ratings and its comments, to the maker only", async () => {
  const e = await setup();
  const g = await gameOf(e, "Game es 1");
  const key = "abcdefghijklmnopqrstuvwx", now = NOW;
  const { keyHash } = await import("../src/util.js");
  await e.DB.prepare("INSERT INTO makers (id, slug, name, key_hash, made) VALUES ('m1', 'ana', 'Ana', ?, ?)").bind(await keyHash(e, "maker", key), now).run();
  await e.DB.prepare("UPDATE games SET maker_id = 'm1', claimed_at = ? WHERE id = ?").bind(now, g.id).run();
  const d = await rated(e, g.id, 5); await rated(e, g.id, 3);
  await say(e, g.id, d, "Me encanta", "Leo");
  const r = await call(e, "POST", "/api/maker", { key });
  assert.equal(r.json.ok, true, JSON.stringify(r.json));
  const s = r.json.games.find((x) => x.id === g.id).stars;
  assert.deepEqual([s.avg, s.n], [4, 2], "the average and the number, even under 5: the maker's own");
  assert.deepEqual(s.comments.map((c) => [c.name, c.text]), [["Leo", "Me encanta"]]);
  assert.equal((await call(e, "POST", "/api/maker", { key: "zzzzzzzzzzzzzzzzzzzzzzzz" })).json.ok, false, "another key sees nothing");
  const mk = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "maker.js"), "utf8");
  assert.match(mk, /function starsPart\(g\)/);
});
