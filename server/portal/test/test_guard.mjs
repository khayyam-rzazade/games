/* Chat Guard, 23 Dec 2026 (claude/next-23dec.md): scam pop-ups (one list of hosts; a card, never a hidden game; the look on the Mac) and
   false dead links (what a person cleared stays quiet for 30 days for the same answer). Each test fails on the code before. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { env, get, call, importGames, admin, A, R, one, rows, WEB, page, device, setNow, NOW, _test, freshIp } from "./lib.mjs";
import { SCAM_HOSTS, scamsIn, addCheck, linkCheck } from "../src/check.js";
import { QUIET_DAYS, saidOf } from "../src/cron.js";
import { SAYS, STUCK, browsers, bySite, hostsOf, lookAt, lookLines, lookNotes, takeShot, listedGames } from "../scripts/shots.mjs";

const DAY = 864e5, START = NOW;
const nightly = (e) => _test.nightly(e);
const cards = (e) => rows(e, `SELECT q.kind, g.slug, q.text, q."by" FROM queue q JOIN games g ON g.id = q.game WHERE q.done = 0 AND q.kind <> 'act' ORDER BY g.slug, q.kind`);
const game = (e, slug) => one(e, "SELECT id, status, fails, check_state FROM games WHERE slug = ?", slug);
const act = async (e, slug, action, more) => { const r = await admin(e, "act", Object.assign({ key: A, game: (await game(e, slug)).id, action }, more || {})); assert.equal(r.status, 200, r.text); };
const list = (...names) => names.map((n) => ({ name: n, url: `https://${n}.example.com/`, lang: "es", kind: "words", line: "x" }));
const popup = (src) => page("ok", "es", { body: `<p>Adivina</p><script src="${src}"></script>` });
/* n nights from the start of a test, the clock put back after */
const nights = async (f) => { let d = 0; try { await f(async (e, days = 1) => { d += days; setNow(START + d * DAY); return nightly(e); }); } finally { setNow(START); } };

test("the list of scam hosts: a site and every host under it, however the page writes it; not a name that only ends or begins like one", () => {
  assert.deepEqual(SCAM_HOSTS, ["bauval.org", "mamshirt.com", "show-sb.com", "show-creative1.com", "bittenjuxtaposition.com", "mks98.com"]);
  for (const s of ['<script src="https://bauval.org/a.js">', "//cdn.show-sb.com/x", '"https:\\/\\/CDN.Show-SB.com\\/x"', "u=https%3A%2F%2Fmks98.com%2Fgo", '"https:\\u002F\\u002Fbauval.org"', "location='https://mks98.com?x=1'", "see bauval.org."])
    assert.equal(scamsIn(s).length, 1, s);
  for (const s of ["https://notbauval.org/", "https://bauval.org.example.com/", "https://bauval.organic/", "https://my-mks98.com/", "https://mks98.community/", "", null]) assert.deepEqual(scamsIn(s), [], String(s));
  assert.deepEqual(scamsIn("mks98.com cdn.show-creative1.com mks98.com"), ["show-creative1.com", "mks98.com"], "once each, in the list's order");
  const src = ["admin.js", "api.js", "cron.js", "pages.js"].map((f) => fs.readFileSync(new URL("../src/" + f, import.meta.url), "utf8")).join("") + fs.readFileSync(new URL("../scripts/shots.mjs", import.meta.url), "utf8");
  for (const h of SCAM_HOSTS) assert.ok(!src.includes(h), h + ": one list, in check.js alone");
});

test("the add check: a sent page that names one has it as its card's first flag, for both keys; the game still waits", async () => {
  WEB.set("https://copy.example.org/", { body: page("Copy", "es", { body: '<script src="//cdn.show-sb.com/p.js"></script>' }) });
  WEB.set("https://clean.example.org/", { body: page("Clean", "es") });
  assert.deepEqual((await addCheck("https://clean.example.org/", "es")).scam, []);
  const e = env();
  for (const u of ["https://copy.example.org/", "https://clean.example.org/"]) assert.equal((await call(e, "POST", "/api/add", { url: u, lang: "es", kind: "words", hp: "" })).status, 200);
  for (const key of [A, R]) {
    const q = (await admin(e, "queue", { key, filter: "todo" })).json;
    assert.equal(q.open.todo, 2); assert.equal(q.open.dead, 0, "in To do only");
    const c = q.cards.find((x) => /copy/.test(x.url));
    assert.equal(c.flags[0], "scam"); assert.deepEqual(c.check.scam, ["show-sb.com"]); assert.equal(c.status, "waiting");
    assert.equal(q.cards[0].url, "https://clean.example.org/", "a card with no flags first");
  }
  assert.match(fs.readFileSync(new URL("../../../portal/a/admin.js", import.meta.url), "utf8"), /"Scam pop-up: " \+ \(c\.check && c\.check\.scam \|\| \[\]\)\.join/, "the card says the host");
});

test("the nightly look: one card, \"scam pop-up: <host>\", under Dead links; the game stays on the list; cleared, it is quiet for 30 days, but not for another host", async () => {
  const e = env();
  await importGames(e, list("copy", "good"));
  WEB.set("https://copy.example.com/", { body: popup("https://bauval.org/x.js") }); WEB.set("https://good.example.com/", { body: page("ok", "es") });
  assert.deepEqual((await linkCheck("https://copy.example.com/", "es")).scam, ["bauval.org"]);
  await nights(async (night) => {
    let o = await night(e); assert.equal(o.scam, 1); assert.equal(o.checked, 2);
    assert.deepEqual((await cards(e)).map((c) => [c.kind, c.slug, c.text]), [["scam", "copy", "scam pop-up: bauval.org"]]);
    assert.equal((await game(e, "copy")).status, "listed"); assert.equal((await get(e, "/es/g/copy/")).status, 200, "nothing is hidden by it");
    const q = (await admin(e, "queue", { key: A, filter: "dead" })).json;
    assert.equal(q.open.dead, 1); assert.deepEqual(q.cards[0].rows.map((r) => r.kind + " " + r.text), ["scam scam pop-up: bauval.org"]);
    o = await night(e); assert.equal(o.scam, 0); assert.equal((await cards(e)).length, 1, "one card while it is open");
    await act(e, "copy", "done");
    await night(e); assert.deepEqual(await cards(e), [], "looked at by a person: quiet");
    WEB.set("https://copy.example.com/", { body: popup("https://bauval.org/x.js") + '<a href="https://mks98.com/">' });
    await night(e); assert.deepEqual((await cards(e)).map((c) => c.text), ["scam pop-up: mks98.com"], "a host not seen yet: the new one only");
    await act(e, "copy", "done");
    await night(e, QUIET_DAYS + 1); assert.deepEqual((await cards(e)).map((c) => c.text), ["scam pop-up: bauval.org, mks98.com"], "after 30 days again");
  });
});

test("a \"Not safe\" report's look puts the scam card too, once", async () => {
  const e = env();
  await importGames(e, list("copy"));
  WEB.set("https://copy.example.com/", { body: popup("https://mamshirt.com/x.js") });
  const id = (await game(e, "copy")).id;
  await call(e, "POST", "/api/report", { game: id, reason: "unsafe", browser: device() }, { ip: freshIp() });
  await call(e, "POST", "/api/report", { game: id, reason: "unsafe", browser: device() }, { ip: freshIp() });
  assert.deepEqual((await cards(e)).filter((c) => c.kind === "scam").map((c) => c.text), ["scam pop-up: mamshirt.com"]); assert.equal((await game(e, "copy")).status, "listed");
});

test("a cleared 403 does not come back for 30 days; a new answer does; a card the night closed itself is no clearing", async () => {
  const e = env();
  await importGames(e, list("wall", "flap"));
  const says = (n, status) => WEB.set(`https://${n}.example.com/`, status === 200 ? { body: page("ok", "es") } : { status });
  says("wall", 403); says("flap", 403);
  await nights(async (night) => {
    await night(e); assert.deepEqual((await cards(e)).map((c) => c.slug + " " + c.text), ["flap check by hand: 403", "wall check by hand: 403"]);
    await act(e, "wall", "done"); says("flap", 200);
    let o = await night(e); assert.equal(o.quiet, 1); assert.deepEqual(await cards(e), [], "wall: a person looked; flap: it opened, the night closed its card");
    says("flap", 403); await night(e); assert.deepEqual((await cards(e)).map((c) => c.slug), ["flap"], "only a person's clearing keeps it quiet");
    says("wall", 200); await night(e); says("wall", 403); await night(e); assert.deepEqual((await cards(e)).map((c) => c.slug), ["flap"], "a good night in between changes nothing");
    says("wall", 500); await night(e); assert.deepEqual((await cards(e)).filter((c) => c.slug === "wall").map((c) => c.text), ["check by hand: 500"], "a new answer comes at once");
    await act(e, "wall", "done"); says("wall", 403);
    await night(e, QUIET_DAYS + 1); assert.deepEqual((await cards(e)).filter((c) => c.slug === "wall").map((c) => c.text), ["check by hand: 403"], "after 30 days it is asked again");
  });
});

test("a page that says 404 and works, shown again by a person, stays on the list; another other site, or a 404 after a cleared 403, still counts", async () => {
  const e = env();
  await importGames(e, list("spa", "gone", "moved"));
  WEB.set("https://spa.example.com/", { status: 404 }); WEB.set("https://gone.example.com/", { status: 403 });
  WEB.set("https://moved.example.com/", { status: 301, headers: { Location: "https://new.example.net/a" } }); WEB.set("https://new.example.net/a", { body: page("ok", "es") }); WEB.set("https://new.example.net/b", { body: page("ok", "es") });
  WEB.set("https://other.example.info/", { body: page("ok", "es") });
  await nights(async (night) => {
    await night(e); assert.equal((await game(e, "moved")).status, "hidden"); await act(e, "moved", "show"); await act(e, "gone", "done");
    WEB.set("https://gone.example.com/", { status: 404 });
    WEB.set("https://moved.example.com/", { status: 301, headers: { Location: "https://new.example.net/b" } });
    await night(e); await night(e);
    assert.equal((await game(e, "spa")).status, "dead"); assert.equal((await game(e, "moved")).status, "listed", "the same other site: a person has seen it");
    await act(e, "spa", "show");
    for (let i = 0; i < 4; i++) await night(e);
    assert.deepEqual([(await game(e, "spa")).status, (await game(e, "spa")).fails], ["listed", 0], "the same 404: no night counts");
    assert.equal((await game(e, "gone")).status, "dead", "404 after a cleared 403 is a new answer: dead on its third night");
    WEB.set("https://spa.example.com/", { status: 410 }); WEB.set("https://moved.example.com/", { status: 301, headers: { Location: "https://other.example.info/" } });
    for (let i = 0; i < 3; i++) await night(e);
    assert.equal((await game(e, "spa")).status, "dead", "410 is not 404: three nights, then dead"); assert.equal((await game(e, "moved")).status, "hidden", "another other site");
  });
});

test("a host's card (429 on three nights): cleared, it is quiet for 30 days for that status, whichever game it stood on", async () => {
  const e = env();
  await importGames(e, [1, 2].map((i) => ({ name: "busy" + i, url: `https://busy.example.org/${i}`, lang: "es", kind: "words", line: "x" })));
  const say = (status) => [1, 2].forEach((i) => WEB.set(`https://busy.example.org/${i}`, { status }));
  say(429);
  await nights(async (night) => {
    for (let i = 0; i < 3; i++) await night(e);
    const c = await cards(e); assert.equal(c.length, 1); assert.match(c[0].text, /^check by hand: the host busy\.example\.org answered 429 on 3 nights/);
    await act(e, c[0].slug, "done");
    for (let i = 0; i < 3; i++) await night(e);
    assert.deepEqual(await cards(e), []);
    say(503); await night(e); assert.match((await cards(e))[0].text, /answered 503/, "another answer");
  });
});

test("what a card's text says, as the quiet rule reads it", () => {
  assert.deepEqual(saidOf("check", "check by hand: timeout"), ["check timeout"]); assert.deepEqual(saidOf("dead", "12 nights: no answer"), ["gone no answer"]);
  assert.deepEqual(saidOf("moved", "now at https://www.b.co.uk/x?y=(1) (200)"), ["moved b.co.uk"]); assert.deepEqual(saidOf("scam", "scam pop-up: a.com, b.com"), ["scam a.com", "scam b.com"]); assert.deepEqual(saidOf("blocked", "blocklist: bet"), []);
});

/* ==== scripts/shots.mjs: the hosts a page asks for, and the look ==== */
const fake = (o) => {
  const on = {}, did = [], frame = (t) => ({ evaluate: async () => t });
  const pg = { url: () => o.ends || "https://a.example/g", goto: async () => { for (const u of o.asks || []) for (const f of on.request || []) f({ url: () => u }); for (const u of o.opens || []) for (const f of on.page || []) f({ url: () => u, close: async () => { did.push("closed"); } }); return { status: () => o.status || 200 }; },
    waitForLoadState: async () => {}, waitForTimeout: async () => {}, on: () => {}, evaluate: async () => 0, frames: () => (o.says || [""]).map(frame), screenshot: async () => { did.push("picture"); return Buffer.from("x"); } };
  const ctx = { on: (k, f) => { (on[k] = on[k] || []).push(f); }, route: async () => {}, newPage: async () => pg, close: async () => {} };
  return { browser: { newContext: async () => ctx }, did };
};
const G = { id: "g", lang: "en", name: "Copy", url: "https://a.example/g", page: "https://play.logicers.com/en/g/copy/" };

test("the pictures: a page that asks for a scam host, or opens a window of one, gets none; the run says which", async () => {
  const helper = { evaluate: async () => ({ data: "eA==", bytes: 1 }) };
  let f = fake({ asks: ["https://a.example/g", "https://cdn.show-creative1.com/p.js"] });
  assert.deepEqual(await takeShot(f.browser, helper, G), { id: "g", ok: false, url: G.url, e: "scam pop-up: show-creative1.com" }); assert.deepEqual(f.did, [], "no picture");
  f = fake({ opens: ["https://mks98.com/jump"] }); assert.equal((await takeShot(f.browser, helper, G)).e, "scam pop-up: mks98.com"); assert.deepEqual(f.did, ["closed"]);
  f = fake({ asks: ["https://cdn.example.net/x.js"] }); assert.equal((await takeShot(f.browser, helper, G)).ok, true);
});

test("the look: the hosts asked for, a scam's words in the page or a frame, another site by itself; no picture; three lists, a game in the first it belongs to", async () => {
  let f = fake({ asks: ["https://a.example/g", "https://x.bauval.org/1", "data:image/png;base64,x"], says: ["Guess", "Confirm you are not a robot"], ends: "https://bets.example.net/" });
  const r = await lookAt(f.browser, G); assert.deepEqual(r, { id: "g", ok: true, hosts: ["a.example", "x.bauval.org"], scams: ["bauval.org"], says: "Confirm you are not a robot", moved: "example.net" }); assert.deepEqual(f.did, []);
  f = fake({ says: ["(1) New Message!"] }); const s = await lookAt(f.browser, G); assert.equal(s.says, "(1) New Message");
  f = fake({ ends: "https://bets.example.net/" }); const m = await lookAt(f.browser, G);
  f = fake({ status: 404, asks: ["https://a.example/g"] }); const no = await lookAt(f.browser, G); assert.deepEqual([no.ok, no.e, no.hosts], [false, "page 404", ["a.example"]]);
  const clean = await lookAt(fake({}).browser, G);
  assert.deepEqual(lookLines([r, s, m, clean].map((x) => ({ g: G, r: x }))), ["Scam pop-ups: 1", "  bauval.org · Copy (en) · https://a.example/g · https://play.logicers.com/en/g/copy/",
    "A scam's words, its host not in the list yet: 1", "  \"(1) New Message\" · Copy (en) · https://a.example/g · https://play.logicers.com/en/g/copy/",
    "Gone to another site by itself: 1", "  example.net · Copy (en) · https://a.example/g · https://play.logicers.com/en/g/copy/"]);
  assert.equal(lookLines([])[0], "Scam pop-ups: none");
  for (const t of ["Confirm that you're not a robot", "Your bonus has been approved!", "Click \"Allow\" to continue", "Press Allow if you are 18"]) assert.match(t, SAYS);
  for (const t of ["I'm not a robot", "Verify you are human", "Messages (1)", "Allow 3 guesses", "Tap to play"]) assert.doesNotMatch(t, SAYS, t);
});

test("a browser that stands still, falls or is old: the game is not lost, a new browser goes on (24 Dec 2026)", async () => {
  const never = () => new Promise(() => {});
  assert.equal((await lookAt({ newContext: never }, G, 20)).e, STUCK); assert.equal((await takeShot({ newContext: never }, {}, G, 20)).e, STUCK);
  const f = fake({}), ctx = await f.browser.newContext();
  assert.equal((await lookAt({ newContext: async () => Object.assign({}, ctx, { newPage: never }) }, G, 20)).e, STUCK, "nor a page");
  let shut = 0; const late = lookAt({ newContext: () => new Promise((ok) => setTimeout(() => ok({ close: async () => { shut++; } }), 60)) }, G, 20);
  assert.equal((await late).e, STUCK); await new Promise((ok) => setTimeout(ok, 80)); assert.equal(shut, 1, "a window that opens too late is closed");

  const made = [], said = [], start = async () => { const b = { n: made.length, up: true, isConnected: () => b.up, close: async () => { b.up = false; }, newContext: async () => ({ close: async () => {} }) }; made.push(b); return b; };
  const p = browsers(start, { fresh: 3, say: (s) => said.push(s) }), soon = () => new Promise((ok) => setTimeout(ok, 5));
  const [a, b] = [await p.take(), await p.take()]; assert.equal(a, b, "one for all");
  assert.equal(await p.good(a, "page 404"), true); assert.equal(await p.good(a, "timeout"), true, "it answers: the page was slow");
  assert.equal(await p.good(a, STUCK), false); assert.equal(await p.good(b, "no answer"), false, "what the others heard from it does not count"); assert.equal(said.length, 1);
  p.give(a); p.give(b); const c = await p.take(); assert.equal(c.n, 1);
  c.up = false; assert.equal(await p.good(c, "no answer"), false, "it fell"); p.give(c);
  const d = [await p.take(), await p.take(), await p.take()]; assert.deepEqual(d.map((x) => x.n), [2, 2, 2]);
  const e = await p.take(); assert.equal(e.n, 3, "after three games a new one"); assert.equal(d[0].up, true, "the old one ends its games first");
  d.forEach((x) => p.give(x)); await soon(); assert.equal(d[0].up, false); assert.equal(e.up, true);
  p.give(e); await p.end(); assert.ok(made.every((x) => !x.up)); assert.equal(said.length, 1);
});

test("the look's notes and its order: one site is one worker's; every host with how many asked for it", () => {
  const g = (id, url) => ({ id, url });
  assert.deepEqual(bySite([g(1, "https://b.com/"), g(2, "https://x.a.com/1"), g(3, "https://a.com/2")]).map((l) => l.map((x) => x.id)), [[2, 3], [1]]);
  const n = lookNotes({ base: "b", of: 3, seen: 2, left: ["z"], rows: [], hosts: new Map([["one.com", [1, "a"]], ["two.com", [2, "a", "b"]]]) });
  assert.deepEqual([n.of, n.seen, n.left, Object.keys(n.hosts)], [3, 2, ["z"], ["two.com", "one.com"]]);
  assert.equal(JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8")).scripts.look, "caffeinate -i node scripts/shots.mjs --look");
});

test("npm run langs sends this batch's new games only", () => {
  assert.equal(JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8")).scripts.langs, "node scripts/import.mjs --since 2026-12-23");
});

/* ==== the check of what went live on 22 Dec ==== */
const asset = (f) => fs.readFileSync(new URL("../../../portal/a/" + f, import.meta.url), "utf8");
test("the home line's look is the home page's alone: the makers' claim pages have a box of the same name", () => {
  const css = asset("portal.css");
  assert.equal(css.match(/(^|\n)\s*h1\.claim \{/g).length, 2); assert.doesNotMatch(css.slice(css.indexOf("\n.stage {")), /(^|[\s,}])\.claim\b/, "no bare .claim in the wall's part");
});
test("the wall: a device that is slow gets fewer pixels; one that only draws 30 times a second (it saves power) gets them all back", () => {
  const window = {}, b = vm.createContext({ window, matchMedia: () => ({ matches: false }), Math, Array }); vm.runInContext(asset("wall.js"), b);
  const run = (frame) => { const w = Object.create(window.Wall.prototype), seen = []; w.size = function () { seen.push(this.less); }; for (let i = 0; i < 200; i++) w.pace(frame(w.less || 1)); return seen; };
  assert.deepEqual(run(() => 16), []); assert.deepEqual(run(() => 33.3), [.75, 1], "fewer pixels changed nothing: whole again, for good");
  assert.deepEqual(run((l) => 60 * l * l), [.75, .5625], "slow by its pixels: twice, no more"); assert.deepEqual(run((l) => l < 1 ? 16 : 30), [.75], "once was enough");
});
test("the wall: when the graphics chip takes its memory back the still picture is there again, with no name left hanging; the hidden parts first where Safari 15 knows no clip", () => {
  const js = asset("wall.js"), css = asset("portal.css");
  assert.equal(js.match(/webglcontextlost/g).length, 1, "one place for both rooms"); assert.equal(js.match(/\bw\.guard\(/g).length, 2);
  assert.match(js, /guard\(\(\) => \{[^}]*root\.classList\.remove\("is-alive"\)[^}]*this\.pick\.hidden = this\.name\.hidden = true/);
  for (const c of [".stage", ".td-c"]) assert.match(css, new RegExp("\\n\\" + c + " \\{[^}]*overflow: hidden; overflow: clip;"), c);
});
test("a % with an ending (64%-indən) is never broken at its hyphen; a Latin name on an Arabic page begins at the page's side", () => {
  const dir = new URL("../words/", import.meta.url), found = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const w = JSON.parse(fs.readFileSync(new URL(f, dir), "utf8")), all = w.strings || w.words || w;
    for (const k of ["res.better", "back"]) if (/\{p\}[-\u2010]/.test(all[k] || "")) { found.push(f.slice(0, -5) + " " + k); assert.match(all[k], /\{p\}-\u2060\p{L}/u, f + " " + k); }
  }
  assert.deepEqual(found.sort(), ["az res.better", "hu res.better", "hy back", "hy res.better", "ka res.better", "mn res.better"]);
  assert.match(asset("portal.css"), /\.td-n-a, \.td-l \{ text-align: -webkit-match-parent; text-align: match-parent; \}/);
});
