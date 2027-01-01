/* The rooms at the turn of a month and of the year (31 Dec 2026), with the clock moved: `node test/test_turn.mjs` from server/rooms/.
   1. A clock east of UTC on the 1st of a month (Rome at 00:30 on 1 Jan is 23:30 UTC on 31 Dec): the day it has just sent can be read.
   2. The nightly tidy-up, run every night from 1 Dec to 30 Apr: a room is deleted 60 days after it was last played, never sooner
      (before the fix a room last played on 30 Nov went on 1 Jan, after 32 days), and a database made before the column "last" gets it. */
import { D1 } from "./d1shim.mjs";
import * as W from "../worker.js";
const RealDate = Date;
function at(iso) {              // move the clock
  const t = new RealDate(iso).getTime();
  globalThis.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(t); } static now() { return t; } };
}
const tok = (n) => String(n).padStart(32, "0");
async function hit(env, call, body) {
  const res = await W.handle(new Request("https://rooms.example/api/" + call, { method: "POST", body: JSON.stringify(body) }), env);
  return { status: res.status, body: await res.json() };
}
let bad = 0; const ok = (m, c) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) bad++; };

// 1. a clock east of UTC on the 1st of the month: Rome 00:30 on 1 Jan 2027 is 23:30 UTC on 31 Dec
const env = { DB: new D1() };
at("2026-12-31T23:30:00Z");
let r = await hit(env, "make", { tok: tok(1), name: "Rome" }); const code = r.body.code;
await hit(env, "join", { code, tok: tok(2), name: "Tokyo" });
r = await hit(env, "send", { code, tok: tok(1), day: "20270101", scores: { hundred: 3 } });
ok("the new day's result is taken (send 20270101 at 23:30 UTC 31 Dec): " + JSON.stringify(r.body), r.status === 200 && r.body.took === 1);
r = await hit(env, "view", { code, tok: tok(1), day: "20270101" });
ok("...and the table of that day can be read: " + r.status + " " + JSON.stringify(r.body.err || ""), r.status === 200);
r = await hit(env, "view", { code, tok: tok(1), day: "20270102" });
ok("a day no clock is on yet is still refused", r.status === 400);
r = await hit(env, "view", { code, tok: tok(1), day: "20261231" });
ok("the day before is read as always", r.status === 200);
at("2027-01-01T00:30:00Z");
r = await hit(env, "view", { code, tok: tok(1), day: "20270101" });
ok("after 00:00 UTC it reads, and the week holds both years: " + r.status, r.status === 200);
r = await hit(env, "view", { code, tok: tok(1), day: "20261130" });
ok("November is still not read in December/January rules (older than last month)... on 1 Jan: " + r.status, r.status === 400);

// 2. the nightly tidy-up at 03:17 UTC on 1 Jan 2027: a room last played on 30 Nov (32 days ago)
const e2 = { DB: new D1() };
at("2026-10-10T12:00:00Z");
r = await hit(e2, "make", { tok: tok(1), name: "Class" }); const c2 = r.body.code;
await hit(e2, "join", { code: c2, tok: tok(2), name: "Second" });
r = await hit(e2, "make", { tok: tok(3), name: "Quiet" }); const c3 = r.body.code;   // last played 20 Oct: 73 days idle on 1 Jan
at("2026-10-20T12:00:00Z");
await hit(e2, "send", { code: c3, tok: tok(3), day: "20261020", scores: { hundred: 3 } });
for (const d of ["2026-11-01", "2026-11-30"]) { at(d + "T12:00:00Z"); await hit(e2, "send", { code: c2, tok: tok(1), day: d.replace(/-/g, ""), scores: { hundred: 3 } }); }
// every night from 1 Dec to 31 Mar
const gone = {};
for (let t = RealDate.UTC(2026, 11, 1, 3, 17); t <= RealDate.UTC(2027, 3, 30, 3, 17); t += 864e5) {
  at(new RealDate(t).toISOString());
  await W.tidy(e2.DB, new Date());
  for (const [n, c] of [["class", c2], ["quiet", c3]]) {
    if (!gone[n] && !(await e2.DB.prepare("SELECT 1 AS k FROM rooms WHERE code = ?").bind(c).first())) gone[n] = new RealDate(t).toISOString().slice(0, 10);
  }
}
const idle = (a, z) => Math.round((new RealDate(z) - new RealDate(a)) / 864e5);
console.log("  room last played 30 Nov deleted on", gone.class, "after", gone.class ? idle("2026-11-30", gone.class) : "-", "idle days");
console.log("  room last played 20 Oct deleted on", gone.quiet, "after", gone.quiet ? idle("2026-10-20", gone.quiet) : "-", "idle days");
ok("a room is never deleted before 60 idle days", !gone.class || idle("2026-11-30", gone.class) >= 60);
ok("...and both are deleted in the end", !!gone.class && !!gone.quiet);
ok("the one idle since 20 Oct too, not before 60 days", !gone.quiet || idle("2026-10-20", gone.quiet) >= 60);
const left = await e2.DB.prepare("SELECT (SELECT COUNT(*) FROM members) AS m, (SELECT COUNT(*) FROM results) AS r, (SELECT COUNT(*) FROM rooms) AS o").first();
ok("nothing of them is left: " + JSON.stringify(left), left.m === 0 && left.r === 0 && left.o === 0);
// 3. a database made before 31 Dec 2026 (no column "last"), with a room last played on 30 Nov: the first night's run fills it in
const e3 = { DB: new D1() };
await e3.DB.batch([
  e3.DB.prepare("CREATE TABLE rooms (code TEXT PRIMARY KEY, made TEXT NOT NULL, maker TEXT NOT NULL)"),
  e3.DB.prepare("CREATE TABLE members (room TEXT NOT NULL, tok TEXT NOT NULL, name TEXT NOT NULL, folded TEXT NOT NULL, joined TEXT NOT NULL, PRIMARY KEY (room, tok))"),
  e3.DB.prepare("CREATE TABLE results (room TEXT NOT NULL, tok TEXT NOT NULL, game TEXT NOT NULL, day TEXT NOT NULL, score REAL NOT NULL, guess REAL, PRIMARY KEY (room, tok, game, day))"),
  e3.DB.prepare("INSERT INTO rooms (code, made, maker) VALUES ('2345678923', '20261010', ?)").bind(tok(1)),
  e3.DB.prepare("INSERT INTO members (room, tok, name, folded, joined) VALUES ('2345678923', ?, 'Old', 'old', '20261010')").bind(tok(1)),
  e3.DB.prepare("INSERT INTO results (room, tok, game, day, score) VALUES ('2345678923', ?, 'hundred', '20261130', 4)").bind(tok(1)),
  e3.DB.prepare("INSERT INTO rooms (code, made, maker) VALUES ('2345678924', '20261010', ?)").bind(tok(2))      // never played, 83 days old
]);
at("2027-01-01T03:17:00Z");
await W.tidy(e3.DB, new Date());
let row = await e3.DB.prepare("SELECT last FROM rooms WHERE code = '2345678923'").first();
ok("an older database: the room last played on 30 Nov is still there on 1 Jan, with its day: " + JSON.stringify(row), !!row && row.last === "20261130");
ok("...its November results are gone, as before", (await e3.DB.prepare("SELECT COUNT(*) AS n FROM results").first()).n === 0);
ok("...and a room never played, made 83 days ago, is deleted as before", !(await e3.DB.prepare("SELECT 1 AS k FROM rooms WHERE code = '2345678924'").first()));
r = await hit(e3, "view", { code: "2345678923", tok: tok(1), day: "20270101" });
ok("the room opens: " + r.status, r.status === 200 && r.body.count === 1);
at("2027-01-29T03:17:00Z"); await W.tidy(e3.DB, new Date());
ok("it is there on 29 Jan (60 days)", !!(await e3.DB.prepare("SELECT 1 AS k FROM rooms WHERE code = '2345678923'").first()));
at("2027-01-30T03:17:00Z"); await W.tidy(e3.DB, new Date());
ok("and gone on 30 Jan (61 days)", !(await e3.DB.prepare("SELECT 1 AS k FROM rooms WHERE code = '2345678923'").first()));
console.log(bad ? "FAILED " + bad : "ALL PASSED");
process.exit(bad ? 1 : 0);
