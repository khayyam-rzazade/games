/* Chat Alive, 30 Nov 2026 (claude/play-big-29nov.md "Alive"): what the nightly look does to a game whose site stops answering, and
   scripts/alive.mjs, the look Khayyam runs from the Mac. The first four tests are the answers of the report, kept as tests: they
   describe the Worker as it is (no change to it). The others fail without scripts/alive.mjs.
   1. a site that answers 404, 410, 530 or no name: dead on the third night, its page 410 and noindex, off every row, and never
      looked at again (it does not come back by itself; Show again does it)
   2. a site that answers 403, 500 or nothing in time: never hidden, one card; comes back by itself
   3. a page that answers 200 and is parked or empty is not caught: still listed after three nights
   4. a game that failed once or twice comes back by itself the night it answers
   5. judgePage: parked, for sale, a hosting default, "not found" titles, empty; a normal page, a JavaScript shell, a big page are fine
   6. lookAt: 404 410 530 no-name gone; 403 5xx time-out certificate check; 429 held; moves (another site, another host, the front page)
   7. scan: one request at a time to a site, 2 s apart, sites in turn, 429 stops a site for the run
   8. listGames pages of 100 (2,350 games of one language whole), Logicers' own left out; deadCards pages
   9. buildReport: first time against the last run, grouped by site, the caps and --all, the connection warning
   10. against the real Worker: the list, the queue's Dead links, the notes, the second run, --hide (admin key only, asks, hides only
       what section 3 names), the page of a hidden game */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { env, get, admin, importGames, seedGames, one, rows, WEB, page, setNow, NOW, _test, A, R, resetBrakes } from "./lib.mjs";
import { vclock } from "./vclock.mjs";
import { judgePage, lookAt, scan, listGames, deadCards, buildReport, hideGames, hideReason, run, lastNotes, LIMITS, PARKING } from "../scripts/alive.mjs";

const nightly = (e, o) => _test.nightly(e, o);
const mk = (body, status, headers) => new Response(body, { status: status || 200, headers: Object.assign({ "Content-Type": "text/html; charset=utf-8" }, headers || {}) });
const shell = (title) => `<!doctype html><html><head>${title ? `<title>${title}</title>` : ""}<script type="module" src="/a.js"></script></head><body><div id="root"></div><noscript>You need JavaScript.</noscript></body></html>`;
const words = (n) => Array.from({ length: n }, (_, i) => "word" + i).join(" ");
const THU = Date.UTC(2026, 10, 19, 9, 0);
const days = (e, from, n) => (async () => { for (let k = 1; k <= n; k++) { setNow(from + k * 864e5); await nightly(e); } setNow(from); })();
const st = (e, slug) => one(e, "SELECT status, fails, check_state FROM games WHERE slug = ?", slug);

/* ---- 1 to 4: the nightly look, as it is ---- */
test("1. 404, 410, 530 and no name: dead on the third night; the page answers 410 noindex; never looked at again", async () => {
  const e = env(); resetBrakes(); setNow(THU);
  await importGames(e, ["a404", "a410", "a530", "nodns", "fine"].map((n) => ({ name: n, url: `https://${n}.example.com/`, lang: "es", kind: "words", line: "x" })));
  WEB.set("https://a404.example.com/", { status: 404 }); WEB.set("https://a410.example.com/", { status: 410 }); WEB.set("https://a530.example.com/", { status: 530 });
  WEB.set("https://fine.example.com/", { body: page("f", "es") });                                  // nodns: not in WEB, the stand-in throws a DNS failure
  await days(e, THU, 2);
  for (const n of ["a404", "a410", "a530", "nodns"]) assert.equal((await st(e, n)).status, "listed", n + ": two nights are not enough");
  await days(e, THU + 2 * 864e5, 1);
  for (const n of ["a404", "a410", "a530", "nodns"]) assert.deepEqual(await st(e, n), { status: "dead", fails: 3, check_state: "dead" }, n);
  const p = await get(e, "/es/g/a404/");
  assert.equal(p.status, 410); assert.match(p.headers.get("x-robots-tag") || "", /noindex/);
  assert.ok(!(await get(e, "/api/es/games?n=100")).json.games.some((g) => g.slug === "a404"), "off every row");
  /* the site is back: nothing looks at a dead game again */
  WEB.set("https://a404.example.com/", { body: page("back", "es") });
  const seen = [];
  const f = globalThis.fetch; globalThis.fetch = async (u, i) => { seen.push(typeof u === "string" ? u : u.url); return f(u, i); };
  try { setNow(THU + 9 * 864e5); await nightly(e); } finally { globalThis.fetch = f; setNow(THU); }
  assert.ok(!seen.includes("https://a404.example.com/"), "a dead game is not asked again");
  assert.equal((await st(e, "a404")).status, "dead", "and does not come back by itself");
  const g = (await one(e, "SELECT id FROM games WHERE slug = 'a404'")).id;
  assert.equal((await admin(e, "act", { key: R, game: g, action: "show" })).json.card.status, "listed", "Show again does");
});

test("2. 403, 500 and a time-out never hide, however many nights; they come back by themselves", async () => {
  const e = env(); resetBrakes(); setNow(THU);
  await importGames(e, ["b403", "b500", "slow"].map((n) => ({ name: n, url: `https://${n}.example.com/`, lang: "es", kind: "words", line: "x" })));
  WEB.set("https://b403.example.com/", { status: 403 }); WEB.set("https://b500.example.com/", { status: 500 });
  WEB.set("https://slow.example.com/", () => Promise.reject(Object.assign(new Error("The operation was aborted due to timeout"), { name: "TimeoutError" })));
  await days(e, THU, 6);
  for (const n of ["b403", "b500", "slow"]) assert.deepEqual(await st(e, n), { status: "listed", fails: 0, check_state: "check" }, n);
  assert.equal((await one(e, "SELECT COUNT(DISTINCT game) AS n FROM queue WHERE kind = 'check' AND done = 0")).n, 3, "one card each");
  WEB.set("https://b403.example.com/", { body: page("ok", "es") });
  await days(e, THU + 6 * 864e5, 1);
  assert.equal((await st(e, "b403")).check_state, "ok");
});

test("3. a page that answers 200 and is parked or empty is not caught by the nightly look", async () => {
  const e = env(); resetBrakes(); setNow(THU);
  await importGames(e, ["parked", "blank"].map((n) => ({ name: n, url: `https://${n}.example.com/`, lang: "es", kind: "words", line: "x" })));
  WEB.set("https://parked.example.com/", { body: "<html><head><title>parked.example.com</title></head><body><h1>This domain is for sale</h1><p>Make an offer.</p></body></html>" });
  WEB.set("https://blank.example.com/", { body: "<html><head></head><body></body></html>" });
  await days(e, THU, 4);
  for (const n of ["parked", "blank"]) assert.deepEqual(await st(e, n), { status: "listed", fails: 0, check_state: "ok" }, n + ": still listed");
  /* alive.mjs sees both */
  assert.equal((await lookAt("https://parked.example.com/", { fetch: globalThis.fetch })).result, "parked");
  assert.equal((await lookAt("https://blank.example.com/", { fetch: globalThis.fetch })).result, "empty");
});

test("4. a game that failed once or twice comes back by itself; the third night in a row is dead", async () => {
  const e = env(); resetBrakes(); setNow(THU);
  await importGames(e, [{ name: "flaky", url: "https://flaky.example.com/", lang: "es", kind: "words", line: "x" }]);
  WEB.set("https://flaky.example.com/", { status: 404 });
  await days(e, THU, 2);
  assert.deepEqual(await st(e, "flaky"), { status: "listed", fails: 2, check_state: "gone" });
  WEB.set("https://flaky.example.com/", { body: page("back", "es") });
  await days(e, THU + 2 * 864e5, 1);
  assert.deepEqual(await st(e, "flaky"), { status: "listed", fails: 0, check_state: "ok" });
});

/* ---- 5 ---- */
test("5. judgePage: parked, for sale, hosting defaults, not found, empty; fine pages stay fine", () => {
  const v = (html) => judgePage(html).verdict;
  const doc = (title, body, head) => `<!doctype html><html><head>${title ? `<title>${title}</title>` : ""}${head || ""}</head><body>${body}</body></html>`;
  assert.equal(v(doc("example.com", "<h1>This domain is for sale</h1><p>Make an offer</p>", '<script src="/p.js"></script>')), "parked");
  assert.equal(v(doc("Wordle", "<p>Domain   FOR   sale!</p>")), "parked", "case and spaces");
  assert.equal(v(doc("x.es", "<p>Este dominio está en venta</p>")), "parked");
  assert.equal(v(doc("x.ru", "<p>Домен продаётся</p>")), "parked");
  assert.equal(v(doc("x.fr", "<p>Ce nom de domaine est à vendre</p>")), "parked");
  assert.equal(v(doc("Welcome to nginx!", "<p>If you see this page, the nginx web server is working.</p>")), "parked");
  assert.equal(v(doc("Index of /", "<pre>a.txt b.txt</pre>")), "parked");
  assert.equal(v(doc("Account Suspended", "<p>x</p>")), "parked");
  assert.match(judgePage(doc("x", "<p>this domain is for sale</p>")).why, /domain is for sale/);
  assert.equal(v(doc("404 Not Found", "<p>nothing</p>", "<script src=a.js></script>")), "notfound");
  assert.equal(v(doc("Page not found | Games", "<p>nothing</p>")), "notfound");
  assert.equal(v(doc("Página no encontrada", "<p>x</p>")), "notfound");
  assert.equal(v(doc("404 Wordle", "<p>A word game every day.</p>", "<script src=a.js></script>")), "ok", "a name that starts with 404 is not a not-found page");
  assert.equal(v(""), "empty"); assert.equal(v("<html></html>"), "empty");
  assert.match(judgePage("<html></html>").why, /no title/);
  assert.equal(v(doc("Hello", "<p>Hi</p>")), "empty", "a title and a few words, nothing that could draw a game");
  assert.equal(v(doc("", "<div id=root></div>", "<script src=a.js></script>")), "empty", "no title and no text, even with a script");
  /* fine */
  assert.equal(v(shell("Wordle")), "ok", "a JavaScript shell with a title is a game that draws itself");
  assert.equal(v(doc("Game", `<p>${words(300)}</p>`)), "ok", "text enough");
  assert.equal(v(doc("Game", `<canvas></canvas>`)), "ok", "a canvas");
  assert.equal(v(doc("Game", `<iframe src="/g"></iframe>`)), "ok", "a frame");
  assert.equal(v(doc("Blog", `<p>On domain parking and why a domain is for sale. ${words(1800)}</p>`)), "ok", "a big page that talks about it is not parked");
  assert.equal(v(doc("Letters", `<p>${words(300)}</p>` , "<script src=a.js></script>")), "ok");
  assert.equal(v("x".repeat(LIMITS.read)), "ok", "a page as big as we read is a real page");
  assert.ok(PARKING.test("PARKED FREE, courtesy of GoDaddy") && !PARKING.test("Park the car"), "the list is words, not letters");
});

/* ---- 6 ---- */
const web = (m) => async (u) => { const w = m[u]; if (w === undefined) { const e = new TypeError("fetch failed"); e.cause = { code: "ENOTFOUND" }; throw e; } if (w instanceof Error) throw w; return typeof w === "function" ? w(u) : w.clone(); };
const redirect = (to, status) => mk(null, status || 301, { Location: to });
test("6. lookAt: gone, check, held, ok and the moves", async () => {
  const good = shell("Wordle");
  const m = {
    "https://ok.example.com/": mk(good), "https://j.example.com/": mk("{}", 200, { "Content-Type": "application/json" }),
    "https://n404.example.com/": mk("", 404), "https://n410.example.com/": mk("", 410), "https://n530.example.com/": mk("", 530),
    "https://f403.example.com/": mk("", 403), "https://f500.example.com/": mk("", 500), "https://f401.example.com/": mk("", 401),
    "https://busy.example.com/": mk("", 429), "https://down.example.com/": mk("", 503),
    "https://slow.example.com/": Object.assign(new Error("The operation was aborted due to timeout"), { name: "TimeoutError" }),
    "https://cert.example.com/": Object.assign(new TypeError("fetch failed"), { cause: { code: "CERT_HAS_EXPIRED" } }),
    "https://refused.example.com/": Object.assign(new TypeError("fetch failed"), { cause: { code: "ECONNREFUSED" } }),
    "https://www.w.example.com/p": mk(good), "https://w.example.com/p": redirect("https://www.w.example.com/p"),
    "https://old.example.com/g": redirect("https://new.example.org/g"), "https://new.example.org/g": mk(good),
    "https://a.example.com/g": redirect("https://b.example.com/g"), "https://b.example.com/g": mk(good),
    "https://deep.example.com/play/x": redirect("https://deep.example.com/"), "https://deep.example.com/": mk(good),
    "https://q.example.com/play": redirect("https://q.example.com/?x=1"), "https://q.example.com/?x=1": mk(good),
    "https://down2.example.com/": redirect("http://down2.example.com/"),
    "https://loop.example.com/": redirect("https://loop.example.com/"),
    "https://gone2.example.com/g": redirect("https://other.example.org/x"), "https://other.example.org/x": mk("", 404),
    "https://park.example.com/": mk("<title>x</title><p>This domain is for sale</p>"),
  };
  const f = web(m), L = (u) => lookAt(u, { fetch: f });
  assert.equal((await L("https://ok.example.com/")).result, "ok");
  assert.equal((await L("https://j.example.com/")).result, "ok", "not a page: left alone");
  for (const [u, r, w] of [["n404", "gone", "404"], ["n410", "gone", "410"], ["n530", "gone", "530"], ["f403", "check", "403"], ["f500", "check", "500"], ["f401", "check", "401"], ["busy", "held", "429"], ["down", "held", "503"]]) {
    const x = await L(`https://${u}.example.com/`);
    assert.equal(x.result, r, u); assert.equal(x.status, +w, u + " status");
  }
  assert.deepEqual((({ result, why }) => ({ result, why }))(await L("https://nodns.example.com/")), { result: "gone", why: "no such name" });
  assert.deepEqual((({ result, why }) => ({ result, why }))(await L("https://slow.example.com/")), { result: "check", why: "timeout" });
  assert.deepEqual((({ result, why }) => ({ result, why }))(await L("https://cert.example.com/")), { result: "check", why: "certificate" });
  assert.deepEqual((({ result, why }) => ({ result, why }))(await L("https://refused.example.com/")), { result: "check", why: "refused" });
  assert.equal((await L("https://w.example.com/p")).result, "ok", "www is the same host");
  const m1 = await L("https://old.example.com/g");
  assert.deepEqual([m1.result, m1.moved, m1.final], ["moved", "site", "https://new.example.org/g"]);
  assert.deepEqual([(await L("https://a.example.com/g")).result, (await L("https://a.example.com/g")).moved], ["moved", "host"], "another host of the same site: never the other site's word");
  assert.deepEqual([(await L("https://deep.example.com/play/x")).result, (await L("https://deep.example.com/play/x")).moved], ["moved", "front"]);
  assert.equal((await L("https://q.example.com/play")).result, "ok", "a query is not the front page");
  assert.equal((await L("https://down2.example.com/")).result, "check", "a redirect to http is not followed, and is no other site");
  assert.deepEqual((({ result, why }) => ({ result, why }))(await L("https://loop.example.com/")), { result: "check", why: "too many redirects" });
  assert.equal((await L("https://gone2.example.com/g")).result, "moved", "another site first, as the nightly look says");
  assert.equal((await L("https://park.example.com/")).result, "parked");
  assert.equal((await L("http://insecure.example.com/")).result, "gone", "not a web address we open");
});

/* ---- 7 ---- */
test("7. scan: one request at a time to a site, 2 s apart, 6 sites at a time, a 429 stops the site", async () => {
  const v = vclock(), at = [], run1 = {};
  const doFetch = async (u) => {
    const h = new URL(u).hostname; at.push({ h, u, t: v.now() });
    run1[h] = (run1[h] || 0) + 1;
    await v.sleep(500);
    if (h === "stop.example.com" && run1[h] >= 2) return mk("", 429);
    return mk(shell("Wordle"));
  };
  const hosts = ["a", "b", "c", "stop", "d"];
  const entries = [];
  for (let i = 0; i < 4; i++) for (const h of hosts) entries.push({ url: `https://${h}.example.com/${i}`, lang: "es" });
  const looks = await scan(entries, { fetch: doFetch, io: v, parallel: 8 });
  for (const h of hosts.filter((x) => x !== "stop")) {
    const t = at.filter((x) => x.h === h + ".example.com").map((x) => x.t);
    assert.equal(t.length, 4, h + ": every game");
    for (let i = 1; i < t.length; i++) assert.ok(t[i] - t[i - 1] >= 500 + 2000, h + ": the answer (0.5 s) and 2 s after it: " + (t[i] - t[i - 1]));
  }
  assert.deepEqual(at.slice(0, 5).map((x) => x.h.replace(".example.com", "")), hosts, "different sites side by side at the start");
  assert.equal(at.filter((x) => x.h === "stop.example.com").length, 2, "stopped after its 429: nothing more asked");
  const stop = looks.filter((l, i) => entries[i].url.includes("stop"));
  assert.deepEqual(stop.map((l) => l.result), ["ok", "held", "held", "held"]);
  assert.equal(stop[1].status, 429);
  assert.equal(looks.filter((l) => l.result === "ok").length, 17);
  /* the list's order: with two at a time, the next site comes before the next game of a busy one */
  const v2 = vclock(), order = [];
  await scan([1, 2, 3].map((i) => ({ url: `https://a.example.com/${i}`, lang: "es" })).concat([{ url: "https://b.example.com/1", lang: "es" }, { url: "https://c.example.com/1", lang: "es" }]),
    { fetch: async (u) => { order.push(u.replace("https://", "").replace(".example.com", "")); await v2.sleep(100); return mk(shell("x")); }, io: v2, parallel: 2 });
  assert.deepEqual(order.slice(0, 3), ["a/1", "b/1", "c/1"], "a's second game waits for its pause; b and c go first");
});

/* ---- 8 ---- */
test("8. listGames and deadCards page through; Logicers' own games are left out", async () => {
  const mkGames = (lang, n, p) => Array.from({ length: n }, (_, i) => ({ id: p + i, slug: p + i, name: "G" + i, url: `https://${p}${i}.example.org/`, logicers: false }));
  const big = mkGames("en", 2350, "e"), calls = [];
  const get1 = async (p) => {
    calls.push(p);
    if (p === "/api/langs") return { ok: true, langs: [{ code: "en" }, { code: "es" }, { code: "ga" }] };
    const m = /^\/api\/(\w+)\/games\?from=(\d+)&n=(\d+)$/.exec(p), from = +m[2], n = +m[3];
    assert.equal(n, 100);
    const list = m[1] === "en" ? big : m[1] === "es" ? mkGames("es", 3, "s").concat([{ id: "lg1", name: "Club", url: "https://logicers.com/es/club/", logicers: true }, { id: "lg2", name: "x", url: "https://logicers.com/es/x/", logicers: false }]) : [];
    return { ok: true, games: list.slice(from, from + n), next: from + n < list.length ? from + n : null };
  };
  const r = await listGames(get1);
  assert.equal(r.games.filter((g) => g.lang === "en").length, 2350, "2,350 games of one language whole (the dice list stops at 2,000)");
  assert.equal(r.games.filter((g) => g.lang === "es").length, 3, "Logicers' own left out, by flag and by host");
  assert.deepEqual(r.langs, ["en", "es", "ga"]);
  assert.equal((await listGames(get1, ["es"])).games.length, 3, "--langs");
  const dead = Array.from({ length: 45 }, (_, i) => ({ id: "d" + i, status: "hidden", rows: [{ kind: "dead", text: "3 nights: 404" }] }));
  const post = async (p, b) => { assert.equal(b.filter, "dead"); const from = b.before || 0; return { ok: true, role: "admin", cards: dead.slice(from, from + 20), next: from + 20 < dead.length ? from + 20 : null }; };
  const d = await deadCards(post, "k");
  assert.equal(d.cards.length, 45); assert.equal(d.role, "admin");
  await assert.rejects(deadCards(async () => ({ ok: false, e: "key" }), "bad"), /key was refused/);
});

/* ---- 9 ---- */
test("9. buildReport: first time against the last run, by site, the caps, the connection warning", () => {
  const r = (id, lang, host, result, extra) => Object.assign({ id, lang, name: "Game " + id, url: `https://${host}/${id}`, result, status: result === "gone" ? 404 : result === "check" ? 403 : 200, final: `https://${host}/${id}`, kind: "listed" }, extra || {});
  const rows = [r("a", "en", "x.example.com", "ok"), r("b", "en", "s.example.com", "check"), r("c", "fr", "s.example.com", "check"), r("d", "es", "s.example.com", "check"),
    r("e", "es", "gone.example.com", "gone"), r("f", "de", "old.example.com", "check", { status: 403 }),
    r("g", "it", "p.example.com", "parked", { why: '"domain is for sale"' }), r("h", "ja", "m.example.com", "moved", { moved: "site", final: "https://new.example.org/h" }),
    r("i", "pl", "n.example.com", "moved", { moved: "front", final: "https://n.example.com/" }), r("j", "ko", "geo.example.com", "held", { status: 429 }), r("k", "ko", "geo.example.com", "held", { status: 429 })]
    .concat(Array.from({ length: 9 }, (_, i) => r("ok" + i, "en", `fine${i}.example.com`, "ok")));
  const prev = { rows: [{ id: "e", kind: "listed", result: "gone" }, { id: "f", kind: "listed", result: "check" }] };
  const base = { rows, hidden: [{ id: "z", lang: "es", name: "Zeta", nightly: "dead", text: "3 nights: 404", result: "gone", status: 404 }, { id: "y", lang: "fr", name: "Yota", nightly: "moved", text: "now at https://q.example.org/", result: "ok", status: 200 }],
    prev, day: "2026-11-30", langs: 9, sites: 18, took: 612, checkCards: 2, cards: new Set(["c"]) };
  const rep = buildReport(base), text = rep.lines.join("\n");
  assert.equal(rep.counts.first, 3, "b, c, d are new; e and f failed in the last run too");
  assert.equal(rep.counts.still, 2);
  assert.match(text, /fine 10 · failed 5 · empty or parked 1 · moved 2 · not looked at 2/);
  assert.match(text, /403 · s\.example\.com · 3 games \(en fr es\)/, "three games of one site are one line");
  assert.match(text, /\(2 more were failing already\)/);
  assert.match(text, /1\. Hidden by the nightly look, waiting for a hand: 2\n\s+dead 1 · moved 1 · 1 answer again now · and 2 still listed with a "check by hand" card/);
  assert.match(text, /dead · es · Zeta · 3 nights: 404 · now: 404/);
  assert.match(text, /moved · fr · Yota · .* now: ok/);
  assert.match(text, /3\. 200, but empty or parked: 1  \(--hide writes these as hidden\)\n\s+parked · it · Game g · "domain is for sale"/);
  assert.match(text, /ja · Game h .* → new\.example\.org\/h · another site: the nightly look will hide it/);
  assert.match(text, /pl · Game i .* sent to the front page/);
  assert.match(text, /geo\.example\.com · 2 games · 429/);
  assert.ok(!/first run/.test(text) && !/did not open/.test(text));
  assert.equal(buildReport(Object.assign({}, base, { prev: null })).lines.join("\n").match(/Failed now, for the first time: (\d+) .*first run/)[1], "5", "no last run: every failure counts as new");
  /* a night with nothing: five short sections */
  const none = buildReport({ rows: [r("a", "en", "x.example.com", "ok")], hidden: [], prev: null, day: "2026-11-30", langs: 1, sites: 1, took: 3, noKey: true }).lines.join("\n");
  assert.match(none, /\(no key given: the queue was not read\)/); assert.match(none, /Moved: 0/);
  /* the caps: 15 lines a section, --all lifts them */
  const many = Array.from({ length: 40 }, (_, i) => r("m" + i, "es", `h${i}.example.com`, "parked", { why: '"parked"' }));
  const capped = buildReport({ rows: many, prev: null, day: "2026-11-30", langs: 1, sites: 40, took: 1 }).lines.join("\n");
  assert.equal(capped.split("\n").filter((l) => /^\s+parked · /.test(l)).length, 15); assert.match(capped, /and 25 more \(--all, or notes\/alive-2026-11-30\.json\)/);
  assert.equal(buildReport({ rows: many, prev: null, day: "2026-11-30", langs: 1, sites: 40, took: 1, all: true }).lines.filter((l) => /^\s+parked · /.test(l)).length, 40);
  /* the connection: many failures together say the Mac, not the games */
  const off = Array.from({ length: 10 }, (_, i) => r("o" + i, "es", `o${i}.example.com`, i < 5 ? "gone" : "ok"));
  assert.match(buildReport({ rows: off, prev: null, day: "2026-11-30", langs: 1, sites: 10, took: 1 }).lines.join("\n"), /50% did not open: look at the connection first/);
  assert.equal(hideReason("2026-11-30", { result: "parked", why: '"domain is for sale"' }), 'alive 2026-11-30: parked "domain is for sale"');
});

/* ---- 10: against the real Worker ---- */
async function world(day) {
  const e = env(); resetBrakes(); setNow(THU);
  await importGames(e, seedGames("es", 8, "words", "Palabra").concat(seedGames("fr", 2, "words", "Mot")).concat([{ name: "Perdido", url: "https://perdido.example.com/", lang: "es", kind: "words", line: "x" }]));
  const u = (i, l, b) => `https://g${i}-${l}-${b}.example.org/`;
  WEB.set(u(1, "es", "palabra"), { body: shell("Palabra 1") });
  WEB.set(u(2, "es", "palabra"), { status: 404 });
  WEB.set(u(3, "es", "palabra"), { body: "<html><head><title>x</title></head><body><h1>Este dominio está en venta</h1></body></html>" });
  WEB.set(u(4, "es", "palabra"), { status: 301, headers: { Location: "https://elsewhere.example.net/p" } }); WEB.set("https://elsewhere.example.net/p", { body: shell("e") });
  WEB.set(u(5, "es", "palabra"), { status: 403 });
  WEB.set(u(6, "es", "palabra"), { body: "<html></html>" });
  WEB.set(u(7, "es", "palabra"), { body: shell("Palabra 7") });
  WEB.set(u(8, "es", "palabra"), { body: shell("Palabra 8") });
  WEB.set(u(1, "fr", "mot"), { body: shell("Mot 1") }); WEB.set(u(2, "fr", "mot"), { body: shell("Mot 2") });
  WEB.set("https://perdido.example.com/", { status: 404 });
  await days(e, THU, 3);                                  // three nights: Perdido and Palabra es 2 are dead, Palabra es 4 hidden as moved
  WEB.set(u(8, "es", "palabra"), { status: 301, headers: { Location: "https://elsewhere2.example.net/p" } });     // after the nights: a game that moves now
  WEB.set("https://elsewhere2.example.net/p", { body: shell("e2") });
  return e;
}
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "alive-"));
const tools = (e) => ({ get: async (p) => (await get(e, p)).json, post: async (p, b) => (await admin(e, p.replace("/admin/", ""), b)).json, fetch: globalThis.fetch, io: vclock() });

test("10. against the Worker: the list, Dead links, the notes, --hide (admin key, asks, only section 3), the page of a hidden game", async () => {
  const e = await world();
  assert.equal((await st(e, "perdido")).status, "dead"); assert.equal((await st(e, "palabra-es-2")).status, "dead"); assert.equal((await st(e, "palabra-es-4")).status, "hidden", "moved: hidden at once by the nightly look");
  const out = [], dir = tmp(), t = tools(e);
  const r1 = await run(Object.assign({ key: A, out: (l) => out.push(l), notesDir: dir, day: "2026-11-30", base: "https://play.logicers.com" }, t));
  const text = out.join("\n");
  assert.equal(r1.rep.counts.looked, 8, "listed games: 8 of 10 (two dead and one moved are hidden already)");
  assert.deepEqual(r1.rep.sections.empty.map((x) => x.name).sort(), ["Palabra es 3", "Palabra es 6"], "parked and empty");
  assert.deepEqual(r1.rep.sections.moved.map((x) => x.name), ["Palabra es 8"], "moved since the last night");
  assert.deepEqual(r1.rep.sections.failed.map((x) => x.name), ["Palabra es 5"], "the 403 is a failure, the site-wide 404s were hidden at night");
  assert.equal(r1.rep.sections.hidden.length, 3, "the nightly look's two dead games and the moved one");
  assert.deepEqual(r1.rep.sections.hidden.map((h) => h.nightly).sort(), ["dead", "dead", "moved"]);
  assert.ok(r1.rep.sections.hidden.filter((h) => h.nightly === "dead").every((h) => h.result === "gone" && h.status === 404), "looked at again: still 404");
  assert.equal(r1.rep.sections.hidden.find((h) => h.nightly === "moved").result, "moved", "and the moved one still moves");
  assert.match(text, /dead · es · (Perdido|Palabra es 2) · 3 nights: 404 · now: 404/);
  const notes = JSON.parse(fs.readFileSync(path.join(dir, "alive-2026-11-30.json"), "utf8"));
  assert.equal(notes.counts.fine, 4); assert.equal(notes.previous, null); assert.equal(notes.rows.length, 4, "what is not fine: es 3, 5, 6, 8");
  assert.ok(notes.rows.every((x) => x.result !== "ok" && x.kind === "listed" && x.url));
  assert.equal(notes.hidden.length, 3);
  /* a second run, a week on: what failed before is not new */
  WEB.set("https://g7-es-palabra.example.org/", { status: 500 });
  const out2 = [];
  const r2 = await run(Object.assign({ key: A, out: (l) => out2.push(l), notesDir: dir, day: "2026-12-07" }, tools(e)));
  assert.equal(lastNotes(dir, "2026-12-07").day, "2026-11-30");
  assert.deepEqual(r2.rep.sections.failed.map((x) => x.name), ["Palabra es 7"], "only the 500 is new; the 403 failed last time too");
  assert.equal(r2.rep.counts.still, 1);
  assert.equal(r2.notes.previous, "alive-2026-11-30.json");
  /* --hide needs the admin key and a yes */
  await assert.rejects(run(Object.assign({ key: R, hide: true, yes: true, out: () => {}, day: "2026-12-07" }, tools(e))), /needs the admin key; this key is the review key/);
  await assert.rejects(run(Object.assign({ key: "", hide: true, yes: true, out: () => {}, day: "2026-12-07" }, tools(e))), /needs the admin key/);
  const no = [];
  await run(Object.assign({ key: A, hide: true, confirm: async () => "no", out: (l) => no.push(l), day: "2026-12-07" }, tools(e)));
  assert.match(no.join("\n"), /Nothing hidden/);
  assert.equal((await st(e, "palabra-es-3")).status, "listed", "no yes, nothing hidden");
  const yes = [];
  await run(Object.assign({ key: A, hide: true, confirm: async () => "yes", out: (l) => yes.push(l), day: "2026-12-07" }, tools(e)));
  assert.match(yes.join("\n"), /Hidden 2 of 2/);
  for (const s of ["palabra-es-3", "palabra-es-6"]) assert.equal((await st(e, s)).status, "hidden", s);
  for (const s of ["palabra-es-1", "palabra-es-5", "palabra-es-7", "palabra-es-8", "mot-fr-1", "mot-fr-2"]) assert.equal((await st(e, s)).status, "listed", s + " untouched");
  assert.equal((await st(e, "palabra-es-4")).status, "hidden", "and the nightly look's own hidden game is not touched");
  const act = await rows(e, "SELECT text FROM queue WHERE kind = 'act' AND text LIKE 'hide:%' ORDER BY id");
  assert.equal(act.length, 2);
  assert.ok(act.some((a) => /^hide: alive 2026-12-07: parked "dominio está en venta"$/.test(a.text)), "the reason says what it saw: " + act.map((a) => a.text).join(" | "));
  assert.ok(act.some((a) => /^hide: alive 2026-12-07: empty no title, no script or frame, \d+ bytes of text$/.test(a.text)));
  const p = await get(e, "/es/g/palabra-es-3/");
  assert.equal(p.status, 410); assert.match(p.headers.get("x-robots-tag") || "", /noindex/);
  assert.ok(!(await get(e, "/api/es/games?n=100")).json.games.some((g) => g.slug === "palabra-es-3"));
  /* nothing to hide the next time */
  const again = [];
  await run(Object.assign({ key: A, hide: true, yes: true, out: (l) => again.push(l), day: "2026-12-08" }, tools(e)));
  assert.match(again.join("\n"), /Nothing to hide/);
  /* without a key: the list is the games', and says the queue was not read */
  const nk = [];
  await run(Object.assign({ key: "", out: (l) => nk.push(l), day: "2026-12-09" }, tools(e)));
  assert.match(nk.join("\n"), /no key given: the queue was not read/);
  /* --langs */
  const only = [];
  const r3 = await run(Object.assign({ key: A, langs: ["fr"], out: (l) => only.push(l), day: "2026-12-10" }, tools(e)));
  assert.equal(r3.rep.counts.looked, 2, "--langs fr: the two French games");
  assert.equal(r3.rep.sections.hidden.length, 3, "the queue is not split by language");
  assert.deepEqual(await hideGames(async () => ({ ok: false, e: "nogame" }), A, [{ id: "x", result: "empty" }], "2026-12-10", vclock()), { done: 0, failed: [{ id: "x", e: "nogame" }] });
});
