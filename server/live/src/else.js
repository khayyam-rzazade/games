/* Who Else? (26 Dec 2026; claude/who-else-26dec.md): how often each answer was given, question by question and country by country. It lives in one object of the class
   Tally (tally.js), the one named "else", which is not tied to a date and is never deleted: the counts correct our estimates before a question comes back.

   What it keeps, and nothing else: for each question, each answer and each country, how many times it was given ("-": the time ran out), and for each country how many
   players it has (a browser is counted once, at its first finished game: the page says so with `first`). Counts only: never who gave an answer, never an address, never
   the five answers of one player together.

   The brake is the one of the world's counts (tally.js): one address may add at most PER_ADDRESS games a date, its name here is a keyed hash made with the date
   (worker.js), held in memory only. The ids are short words of a fixed form, and no more than MAX_ROWS different rows are ever made, so a script cannot fill the disk. */
const PER_ADDRESS = 100;
const REMEMBER = 50000;
const MAX_ROWS = 200000;            // 300 questions x some 60 answers given x the countries that play; a row is about 40 bytes
const ID = /^[a-z0-9][a-z0-9-]{0,39}$/;
const CC = /^[A-Z]{2}$/;

/* the five answers of a page, checked: [[question, answer]], each question once; null when they are not that */
export function readAnswers(as) {
  if (!Array.isArray(as) || !as.length || as.length > 5) return null;
  const seen = new Set(), out = [];
  for (const x of as) {
    if (!Array.isArray(x) || x.length !== 2 || typeof x[0] !== "string" || typeof x[1] !== "string") return null;
    if (!ID.test(x[0]) || !(x[1] === "-" || ID.test(x[1])) || seen.has(x[0])) return null;
    seen.add(x[0]);
    out.push([x[0], x[1]]);
  }
  return out;
}

export class ElseCount {
  constructor(sql) {
    this.sql = sql;
    this.made = false;
    this.rows = null;               // how many rows there are (counted once, then kept up)
    this.seen = new Map();          // address hash -> games today: memory only
  }
  has() {
    if (!this.made) this.made = this.sql.exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'ep'").toArray().length > 0;
    return this.made;
  }
  make() {
    if (this.has()) return;
    this.sql.exec("CREATE TABLE IF NOT EXISTS e (q TEXT NOT NULL, a TEXT NOT NULL, c TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (q, a, c)) WITHOUT ROWID");
    this.sql.exec("CREATE TABLE IF NOT EXISTS ep (c TEXT NOT NULL PRIMARY KEY, n INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID");
    this.made = true;
  }
  room(who) {
    const n = this.seen.get(who) || 0;
    if (n >= PER_ADDRESS) return false;
    this.seen.set(who, n + 1);
    if (this.seen.size > REMEMBER) { let k = REMEMBER / 10; for (const w of this.seen.keys()) { if (w !== who) this.seen.delete(w); if (--k <= 0) break; } }
    return true;
  }
  /* { who, c, as: [[question, answer]], first } -> { took, n: the country's players } */
  add(o) {
    const c = CC.test(o.c) ? o.c : "??";
    if (!this.room(o.who)) return { took: 0, n: this.players(c) };
    this.make();
    if (this.rows === null) this.rows = this.sql.exec("SELECT COUNT(*) AS n FROM e").one().n;
    let took = 0;
    for (const [q, a] of o.as) {
      const had = this.sql.exec("SELECT n FROM e WHERE q = ? AND a = ? AND c = ?", q, a, c).toArray().length > 0;
      if (!had && this.rows >= MAX_ROWS) continue;
      this.sql.exec("INSERT INTO e (q, a, c, n) VALUES (?, ?, ?, 1) ON CONFLICT (q, a, c) DO UPDATE SET n = n + 1", q, a, c);
      if (!had) this.rows++;
      took++;
    }
    if (o.first && c !== "??") this.sql.exec("INSERT INTO ep (c, n) VALUES (?, 1) ON CONFLICT (c) DO UPDATE SET n = n + 1", c);
    return { took, n: this.players(c) };
  }
  players(c) {
    if (!CC.test(c) || !this.has()) return 0;
    const r = this.sql.exec("SELECT n FROM ep WHERE c = ?", c).toArray()[0];
    return r ? r.n : 0;
  }
  /* for the next round of the estimates (/else/admin): the players of every country, the questions counted, and the rows of up to 20 questions, the most given first */
  read(o) {
    if (!this.has()) return { players: [], questions: [], rows: [] };
    const qs = (Array.isArray(o.q) ? o.q : []).filter((q) => typeof q === "string" && ID.test(q)).slice(0, 20), rows = [];
    for (const q of qs) for (const r of this.sql.exec("SELECT a, c, n FROM e WHERE q = ? ORDER BY n DESC, a, c LIMIT 3000", q).toArray()) rows.push([q, r.a, r.c, r.n]);
    return {
      players: this.sql.exec("SELECT c, n FROM ep ORDER BY n DESC, c").toArray().map((r) => [r.c, r.n]),
      questions: this.sql.exec("SELECT q, SUM(n) AS n FROM e GROUP BY q ORDER BY q").toArray().map((r) => [r.q, r.n]), rows
    };
  }
}
