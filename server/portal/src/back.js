/* Play Logicers — who comes back, and how long a game takes (chat Fix, 14 Dec 2026; claude/play-best-14dec.md F8, F9). Play sees a game's
   players come back because it sends them there, and knows the time because games play inside it: no list has either number.
     backStmt      one more counted play (api.js hit), for every game, inside or not, Logicers' own too: the device's row of that game
                   begins (first = last = the UTC day, days 1) or, on a new day, days + 1
     POST /api/time { game, id, s }   the seconds a game was on the screen inside Play, as the page is left (portal.js): TIME.min to
                   TIME.max, one a device, game and UTC day, at most NET.time a day from one address -> { counted } or e: bad | busy
     backNight     the nightly job (cron.js): rows not touched for BACK.keep days go; games.back = of the players whose first play was
                   BACK.to to BACK.from days ago, the % who played it on a second day; games.mins = the middle bucket of its times.
                   Both NULL while too few have played (BACK.min, TIME.need): then nothing shows, and no page says so
   What is kept. `back`: a keyed hash of ("b", device id, game) under PORTAL_KEY, never the id; with no day in it, as it must know the
   same device again tomorrow, so it is kept BACK.keep days after its last play and no longer. `times`: how many plays fell in each
   bucket of minutes, with no device, no day and no address. The pages show a % and "~3 min", never how many. */
import { json, bad, utcDay, dayAdd, brake, mac, hashReady, deviceOk, isRobot, netHash } from "./util.js";
import { all, run, st, NET, netStmt, changed } from "./db.js";

export const BACK = { keep: 42, from: 7, to: 35, min: 20 };
export const TIME = { min: 20, max: 3600, need: 10, buckets: [1, 2, 3, 5, 8, 12, 20] };
const GAME = /^[a-z0-9-]{1,40}$/;
const h32 = async (env, s) => (await mac(env, s)).slice(0, 32);

export const backStmt = async (env, id, game, day) => st(env, `INSERT INTO back (h, game, first, last, days) VALUES (?, ?, ?, ?, 1)
  ON CONFLICT(h) DO UPDATE SET days = days + 1, last = excluded.last WHERE last < excluded.last`, await h32(env, "b|" + id + "|" + game), game, day, day);

/* seconds -> the nearest bucket, in minutes (20 s is 1, 4 minutes is 5, an hour is 20) */
export const bucketOf = (s) => TIME.buckets.reduce((a, b) => (Math.abs(s / 60 - b) <= Math.abs(s / 60 - a) ? b : a));
/* a game's rows { b, n }, the buckets in order -> the middle one, or null with fewer than TIME.need plays */
export function middle(rows) {
  const total = rows.reduce((t, r) => t + r.n, 0);
  if (total < TIME.need) return null;
  let k = 0;
  for (const r of rows) { k += r.n; if (k * 2 >= total) return r.b; }
  return null;
}

export async function time(env, req, b) {
  if (!brake("time", req)) return bad("busy", 429);
  if (!b || typeof b.game !== "string" || !GAME.test(b.game) || !deviceOk(b.id) || !Number.isInteger(b.s) || b.s < TIME.min || b.s > TIME.max) return bad("bad");
  if (isRobot(req) || !hashReady(env)) return json({ ok: true, counted: false });
  const day = utcDay();
  const r = await run(env, `INSERT INTO seen (day, h) SELECT ?, ? WHERE EXISTS (SELECT 1 FROM games WHERE id = ? AND status = 'listed')
     ON CONFLICT(day, h) DO NOTHING`, day, await h32(env, day + "|" + b.id + "|time:" + b.game), b.game);
  if (!changed(r)) return json({ ok: true, counted: false });
  if (!changed(await netStmt(env, await netHash(env, req, day, "time"), NET.time).run())) return json({ ok: true, counted: false });
  await run(env, "INSERT INTO times (game, b, n) VALUES (?, ?, 1) ON CONFLICT(game, b) DO UPDATE SET n = n + 1", b.game, bucketOf(b.s));
  return json({ ok: true, counted: true });
}

/* only the games whose number changed are written, in one statement each */
const setStmt = (env, col, list) => st(env, `UPDATE games SET ${col} = j.v FROM (SELECT json_extract(value, '$[0]') AS id, json_extract(value, '$[1]') AS v
  FROM json_each(?)) AS j WHERE games.id = j.id`, JSON.stringify(list));
export async function backNight(env, today) {
  await run(env, "DELETE FROM back WHERE last < ?", dayAdd(today, -BACK.keep));
  const now = new Map((await all(env, "SELECT id, back, mins FROM games WHERE back IS NOT NULL OR mins IS NOT NULL")).map((g) => [g.id, g]));
  const back = new Map((await all(env, `SELECT game, COUNT(*) AS n, SUM(days >= 2) AS k FROM back WHERE first >= ? AND first <= ? GROUP BY game HAVING COUNT(*) >= ?`,
    dayAdd(today, -BACK.to), dayAdd(today, -BACK.from), BACK.min)).map((r) => [r.game, Math.round(100 * r.k / r.n)]));
  const per = new Map(), mins = new Map();
  for (const r of await all(env, "SELECT game, b, n FROM times ORDER BY game, b")) { if (!per.has(r.game)) per.set(r.game, []); per.get(r.game).push(r); }
  for (const [id, rows] of per) { const m = middle(rows); if (m !== null) mins.set(id, m); }
  const out = { back: back.size, mins: mins.size }, stmts = [];
  for (const [col, fresh] of [["back", back], ["mins", mins]]) {
    const list = [];
    for (const id of new Set([...now.keys(), ...fresh.keys()])) {
      const a = now.has(id) ? now.get(id)[col] : null, b = fresh.has(id) ? fresh.get(id) : null;
      if ((a === undefined ? null : a) !== b) list.push([id, b]);
    }
    if (list.length) stmts.push(setStmt(env, col, list));
  }
  if (stmts.length) await env.DB.batch(stmts);
  return out;
}
/* a game deleted whole (admin.js): its rows go with it */
export const backGoneStmts = (env, game) => [st(env, "DELETE FROM back WHERE game = ?", game), st(env, "DELETE FROM times WHERE game = ?", game)];
