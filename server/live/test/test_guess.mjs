/* 100 of Us (30 Dec 2026): how the world guesses (src/guess.js), first in plain Node, then against `wrangler dev`:
     npx wrangler dev --port 8787 --var EXTRA_ORIGINS:http://127.0.0.1:8795 --var TEST_GEO:1 --persist-to <a fresh folder>
     LIVE_URL=http://127.0.0.1:8787 node test/test_guess.mjs */
import { DatabaseSync } from "node:sqlite";
import { BASE, ORIGIN, ok, eq, report, someIp } from "./lib.mjs";
import { GuessCount, readGuesses, SHOW } from "../src/guess.js";

const three = [["money-account-ken", 40], ["health-hunger", 37], ["live-india", 0]];
eq(readGuesses(three), three, "three guesses are read, a 0 too");
for (const [x, why] of [[[], "none"], ["x", "no list"], [[["a", 1], ["a", 2]], "a question twice"], [[["a", 101]], "over 100"], [[["a", -1]], "under 0"], [[["a", 1.5]], "no whole number"], [[["a", "1"]], "no number"], [[["A b", 1]], "no id"], [[["a"]], "half a guess"],
  [["a", "b", "c", "d", "e", "f"].map((q) => [q, 1]), "six"]]) eq(readGuesses(x), null, why + " is refused");

function sql() {
  const db = new DatabaseSync(":memory:");
  return { exec(q, ...a) { const r = /^\s*(SELECT)/i.test(q) ? db.prepare(q).all(...a) : (db.prepare(q).run(...a), []); return { toArray: () => r, one: () => r[0] }; }, db };
}
const o = new GuessCount(sql());
eq(o.read(), [], "nothing yet, no table made");
for (let i = 0; i < SHOW - 1; i++) o.add({ who: "p" + i, gs: [["health-hunger", 30]] });
eq(o.read(), [], "under " + SHOW + " guesses a question is not read");
eq(o.add({ who: "last", gs: [["health-hunger", 80], ["live-india", 18]] }), { took: 2 }, "one more");
eq(o.read(), [["health-hunger", SHOW, 31]], "from " + SHOW + " on: how many and their average");
let took = 0;
for (let i = 0; i < 120; i++) took += o.add({ who: "x", gs: [["live-asia", 60]] }).took;
eq(took, 100, "one address adds at most 100 games a day");
const cols = o.sql.db.prepare("SELECT sql FROM sqlite_master").all().map((x) => x.sql).join(" ");
ok(!/who|ip|addr|time|date|country/i.test(cols), "the table holds a question, a number and a sum, nothing about a player or a country");

const up = await fetch(BASE + "/health").then((r) => r.ok, () => false);
if (!up) { console.log("  (no server at " + BASE + ": its part is left out)"); process.exit(report("test_guess") ? 1 : 0); }
const day = (t) => new Date(t).toISOString().slice(0, 10).replace(/-/g, ""), today = day(Date.now()), far = day(Date.now() + 72 * 3600e3);
const post = (path, body, x = {}) => fetch(BASE + path, { method: "POST", headers: { "Content-Type": "application/json", Origin: x.origin || ORIGIN, "CF-Connecting-IP": x.ip || someIp() }, body: typeof body === "string" ? body : JSON.stringify(body) })
  .then(async (r) => ({ status: r.status, ...(await r.json().catch(() => ({}))) }));
const q = "test-" + Math.random().toString(36).slice(2, 8);
let s = await post("/guess/send", { v: 1, d: today, gs: [[q, 10], [q + "-b", 90]] });
ok(s.status === 200 && s.took === 2, "a finished day is counted: " + JSON.stringify(s));
s = await post("/guess/view", { v: 1 }); ok(s.status === 200 && Array.isArray(s.qs) && !s.qs.some((x) => x[0] === q), "one guess alone is not read");
for (let i = 1; i < SHOW; i++) await post("/guess/send", { v: 1, d: today, gs: [[q, 20]] });
s = await post("/guess/view", { v: 1 }); eq(s.qs.find((x) => x[0] === q), [q, SHOW, 19.8], "fifty are, with their average");
eq((await post("/guess/send", { v: 1, d: far, gs: three })).status, 400, "a date nobody is on yet is refused");
eq((await post("/guess/send", { v: 1, d: today, gs: [["a", 101]] })).status, 400, "a guess that is none too");
eq((await post("/guess/send", { v: 9, d: today, gs: three })).status, 409, "an old page is told so");
eq((await post("/guess/view", { v: 9 })).status, 409, "here too");
eq((await post("/guess/send", { v: 1, d: today, gs: three }, { origin: "https://example.com" })).status, 403, "another website may not call it");
eq((await post("/guess/view", "{no")).status, 400, "a body that is no JSON is refused");
process.exit(report("test_guess") ? 1 : 0);
