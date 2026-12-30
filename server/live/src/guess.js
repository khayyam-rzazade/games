/* 100 of Us (30 Dec 2026, Khayyam's yes of 29 Dec; claude/search-console-4dec.md): how the world guesses. For each question, how many guesses were made and their sum, so the
   page logicers.com/guesses/ can say "you all said 37, it is 9". It lives in one object of the class Tally (tally.js), the one named "guess", and is not deleted.

   What it keeps, and nothing else: the question's id, a number of guesses, their sum. No country, no date, never one guess, never an address. A question is read only from
   SHOW guesses on. The brake is that of the world's counts: one address adds at most PER_ADDRESS games a date; its name here is a keyed hash made with the date (worker.js), in memory only. */
const PER_ADDRESS = 100, REMEMBER = 50000, MAX_ROWS = 5000, ID = /^[a-z0-9][a-z0-9-]{0,39}$/;
export const SHOW = 50;

/* the guesses of a day, checked: [[question, 0 to 100]], at most five, each question once; null when they are not that */
export function readGuesses(gs) {
  if (!Array.isArray(gs) || !gs.length || gs.length > 5) return null;
  const seen = new Set();
  for (const x of gs) {
    if (!Array.isArray(x) || x.length !== 2 || typeof x[0] !== "string" || !ID.test(x[0]) || seen.has(x[0]) || !Number.isInteger(x[1]) || x[1] < 0 || x[1] > 100) return null;
    seen.add(x[0]);
  }
  return gs.map((x) => [x[0], x[1]]);
}

export class GuessCount {
  constructor(sql) { this.sql = sql; this.made = false; this.rows = null; this.seen = new Map(); }
  has() {
    if (!this.made) this.made = this.sql.exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'gq'").toArray().length > 0;
    return this.made;
  }
  make() {
    if (this.has()) return;
    this.sql.exec("CREATE TABLE IF NOT EXISTS gq (q TEXT NOT NULL PRIMARY KEY, n INTEGER NOT NULL DEFAULT 0, s INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID");
    this.made = true;
  }
  room(who) {
    const n = this.seen.get(who) || 0;
    if (n >= PER_ADDRESS) return false;
    this.seen.set(who, n + 1);
    if (this.seen.size > REMEMBER) { let k = REMEMBER / 10; for (const w of this.seen.keys()) { if (w !== who) this.seen.delete(w); if (--k <= 0) break; } }
    return true;
  }
  /* { who, gs } -> { took } */
  add(o) {
    if (!this.room(o.who)) return { took: 0 };
    this.make();
    if (this.rows === null) this.rows = this.sql.exec("SELECT COUNT(*) AS n FROM gq").one().n;
    let took = 0;
    for (const [q, g] of o.gs) {
      const had = this.sql.exec("SELECT n FROM gq WHERE q = ?", q).toArray().length > 0;
      if (!had && this.rows >= MAX_ROWS) continue;
      this.sql.exec("INSERT INTO gq (q, n, s) VALUES (?, 1, ?) ON CONFLICT (q) DO UPDATE SET n = n + 1, s = s + excluded.s", q, g);
      if (!had) this.rows++;
      took++;
    }
    return { took };
  }
  /* [[question, guesses, their average to a tenth]], from SHOW guesses on */
  read() {
    if (!this.has()) return [];
    return this.sql.exec("SELECT q, n, s FROM gq WHERE n >= ? ORDER BY q", SHOW).toArray().map((r) => [r.q, r.n, Math.round(r.s * 10 / r.n) / 10]);
  }
}
