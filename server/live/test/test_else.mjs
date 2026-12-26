/* Who Else? (26 Dec 2026): the count of the answers (src/else.js), first in plain Node, then against `wrangler dev`:
     npx wrangler dev --port 8787 --var EXTRA_ORIGINS:http://127.0.0.1:8795 --var TEST_GEO:1 --var ADMIN_KEY:only-for-the-test --persist-to <a fresh folder>
     LIVE_URL=http://127.0.0.1:8787 ADMIN_KEY=only-for-the-test node test/test_else.mjs */
import { DatabaseSync } from "node:sqlite";
import { BASE, ORIGIN, ok, eq, report, someIp } from "./lib.mjs";
import { ElseCount, readAnswers } from "../src/else.js";
import "../src/points.js";
const P = globalThis.LogicersPoints;

/* ---------------- the points: what a result sends ---------------- */
eq(P.read("else", { y: 71, a: [], p: [] }), { e: 29, k: "else" }, "71 points are sent as 29 missing");
eq(P.points("else", 29), 71, "and read back as 71");
eq(P.points("else", 0), 100, "100 of 100 is 100");
eq(P.points("else", 100), 0, "nothing said is 0");
ok(P.valid({ k: "else", e: 100 }) && !P.valid({ k: "else", e: 101 }) && !P.valid({ k: "else", e: -1 }), "no more than 100 can be missing");
ok(P.SCORED.includes("else") && !P.SCORED.includes("gets"), "it stands in Who Gets What's place");
ok(P.valid({ k: "gets", e: 15 }), "a page opened before the change may still send its result");

/* ---------------- the five answers, checked ---------------- */
const five = [["fruit", "quince"], ["sea-animal", "octopus"], ["instrument", "-"], ["painter", "frida-kahlo"], ["dessert", "ice-cream"]];
eq(readAnswers(five), five, "five answers are read, a dash too");
eq(readAnswers([["fruit", "quince"], ["fruit", "apple"]]), null, "a question twice is refused");
eq(readAnswers(five.concat([["x", "y"]])), null, "six are refused");
eq(readAnswers([["Fruit", "quince"]]), null, "capitals are refused");
eq(readAnswers([["fruit", "<b>"]]), null, "so is anything but the form of an id");
eq(readAnswers([["fruit", "a".repeat(41)]]), null, "and one too long");
eq(readAnswers([["fruit"]]), null, "and one without its answer");
eq(readAnswers([]), null, "and none");
eq(readAnswers("x"), null, "and what is no list");

/* ---------------- the object, with SQLite as Cloudflare gives it ---------------- */
function sql() {
  const db = new DatabaseSync(":memory:");
  return { exec(q, ...a) { const r = /^\s*(SELECT)/i.test(q) ? db.prepare(q).all(...a) : (db.prepare(q).run(...a), []); return { toArray: () => r, one: () => r[0] }; }, db };
}
const o = new ElseCount(sql());
eq(o.players("IT"), 0, "nothing yet: nobody");
eq(o.read({ q: ["fruit"] }), { players: [], questions: [], rows: [] }, "and nothing to read, no table made");
eq(o.add({ who: "a", c: "IT", as: five, first: true }), { took: 5, n: 1 }, "a first game: five answers, one player");
eq(o.add({ who: "a", c: "IT", as: five, first: false }), { took: 5, n: 1 }, "the next day: the answers count, the player is no new one");
eq(o.add({ who: "b", c: "??", as: five, first: true }), { took: 5, n: 0 }, "no country known: the answers count, no country gets a player");
const rd = o.read({ q: ["fruit", "nope", 7] });
eq(rd.players, [["IT", 1]], "the players by country");
eq(rd.rows, [["fruit", "quince", "IT", 2], ["fruit", "quince", "??", 1]], "the rows of a question");
eq(rd.questions.find((x) => x[0] === "fruit"), ["fruit", 3], "and each question's sum");
let took = 0;
for (let i = 0; i < 120; i++) took += o.add({ who: "c", c: "TR", as: [["fruit", "fig"]], first: false }).took;
eq(took, 100, "one address adds at most 100 games a day");
const cols = o.sql.db.prepare("SELECT sql FROM sqlite_master").all().map((x) => x.sql).join(" ");
ok(!/who|ip|addr|time|date/i.test(cols), "the tables hold a question, an answer, a country and a number, nothing about a player");

/* ---------------- the server ---------------- */
const up = await fetch(BASE + "/health").then((r) => r.ok, () => false);
if (!up) { console.log("  (no server at " + BASE + ": its part is left out)"); process.exit(report("test_else") ? 1 : 0); }
const day = (t) => new Date(t).toISOString().slice(0, 10).replace(/-/g, ""), today = day(Date.now()), far = day(Date.now() + 72 * 3600e3);
function post(path, body, x = {}) {
  const h = { "Content-Type": "application/json", Origin: x.origin || ORIGIN, "CF-Connecting-IP": x.ip || someIp() };
  if (x.geo) h["X-Test-Geo"] = x.geo;
  return fetch(BASE + path, { method: "POST", headers: h, body: typeof body === "string" ? body : JSON.stringify(body) }).then(async (r) => ({ status: r.status, ...(await r.json().catch(() => ({}))) }));
}
const L = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", two = () => { for (;;) { const c = L[Math.floor(Math.random() * 26)] + L[Math.floor(Math.random() * 26)]; if (c !== "XX") return c; } };
const A = two(), q = "test-" + Math.random().toString(36).slice(2, 8), as = [[q, "quince"], [q + "-b", "-"]];
let s = await post("/else/view", { v: 1 }, { geo: A + ",EU" });
ok(s.status === 200 && s.you.c === A && s.you.ct === "EU" && s.n === 0, "a page learns its country, and that nobody has played there");
s = await post("/else/send", { v: 1, d: today, as, first: 1 }, { geo: A + ",EU" });
ok(s.status === 200 && s.took === 2 && s.n === 1, "a finished game is counted, with its player");
s = await post("/else/send", { v: 1, d: today, as, first: 0 }, { geo: A + ",EU" });
ok(s.took === 2 && s.n === 1, "a later game of the same browser is no new player");
s = await post("/else/view", { v: 1 }, { geo: A + ",EU" });
eq(s.n, 1, "the next page sees one player");
s = await post("/else/send", { v: 1, d: today, as, first: 1 }, { geo: "XX,EU" });
ok(s.status === 200 && s.you.c === "??" && s.n === 0, "an unknown country is no country");
eq((await post("/else/send", { v: 1, d: far, as })).status, 400, "a date nobody is on yet is refused");
eq((await post("/else/send", { v: 1, d: today, as: [["A b", "c"]] })).status, 400, "answers that are none are refused");
eq((await post("/else/send", { v: 9, d: today, as })).status, 409, "an old page is told so");
eq((await post("/else/view", { v: 9 })).status, 409, "here too");
eq((await post("/else/send", { v: 1, d: today, as }, { origin: "https://example.com" })).status, 403, "another website may not call it");
eq((await post("/else/view", "{not json")).status, 400, "a body that is no JSON is refused");
eq((await post("/else/send", { v: 1, d: today, as, pad: "x".repeat(6000) })).status, 413, "one too big too");
eq((await post("/else/admin", { key: "wrong", q: [q] })).status, 404, "without the key the counts are nowhere");
if (process.env.ADMIN_KEY) {
  s = await post("/else/admin", { key: process.env.ADMIN_KEY, q: [q] });
  ok(s.status === 200 && JSON.stringify(s.rows) === JSON.stringify([[q, "quince", A, 2], [q, "quince", "??", 1]]), "with it, the counts of a question: " + JSON.stringify(s.rows));
}
/* its points in the world's counts, and Who Gets What's from a page that was open */
s = await post("/stats/send", { v: 1, d: today, rs: [{ k: "else", e: 29 }], k: "else" }, { geo: A + ",EU" });
ok(s.status === 200 && s.took === 1 && s.view.h.n === 1 && s.view.h.p === 71 && s.view.h.h[7] === 1, "71 points in the country's row, in the tenth of 70 to 79");
s = await post("/stats/send", { v: 1, d: today, rs: [{ k: "gets", e: 15 }], k: "gets" }, { geo: A + ",EU" });
ok(s.status === 200 && s.took === 1 && s.view.h.p === 100, "a result of Who Gets What is still taken");
s = await post("/stats/world", { v: 1, d: today, span: "day" }, { geo: A + ",EU" });
eq(s.status, 200, "the world page reads the day");
process.exit(report("test_else") ? 1 : 0);
