/* Play Logicers — the game of the day, drawn once a day (chat Score, 16 Dec 2026; claude/play-best-14dec.md S6). Khayyam, 16 Dec 2026:
   "pick the game of the day once a day, at midnight UTC, from the same 30 games". Until then every page view drew it from the page's
   order, which moves with each play: a test gave 9 games in one day, and tomorrow's could not be shown.
     gotdNight   the cron of midnight UTC (wrangler.jsonc, MIDNIGHT): for every open language the next day's game is drawn and kept, so on
                 any day today's and tomorrow's are known; the new day's, drawn the midnight before, is looked at once more: one that
                 left the list, or no longer plays here or is no longer daily, is drawn again. Rows older than GOTD.keep days go
     gotdKeep    a page that shows the day's game (a language's page, its card on the wall): reads the two, and draws what is missing (a
                 language that opened today, the day of the deploy, a midnight that failed) or has left the list. Two views at the same
                 moment: the first one's draw stays, and both show it
   The draw itself is pages.js gotdDraw: the pool of 30 as before, and a game comes back only once the others have had their day.
   Kept: `gotd` (language, UTC day, game), no person in it. */
import { utcDay, dayAdd } from "./util.js";
import { all, st, rowsOf, KINDS, rowOrder, insideOf, isDaily } from "./db.js";
import { gotdPool, gotdDraw, listedOf } from "./pages.js";

export const GOTD = { keep: 40 };
export const MIDNIGHT = "0 0 * * *";

/* does the kept one stand? On its day it is enough that it is on the list: the day's game does not change under the players. Before its
   day (strict) it must also still play here and be daily, as a draw's must, where any game does */
const stands = (d, id, strict) => { const g = listedOf(d, id); return !!g && (!strict || (!!insideOf(g) && isDaily(g)) || !gotdPool(d).length); };
/* today's and tomorrow's: what has to be drawn -> [[day, the game's id, the id it takes the place of, or null]]; kept is filled in */
function draws(d, kept, day, midnight) {
  const out = [];
  for (const [x, strict] of [[day, midnight], [dayAdd(day, 1), true]]) {
    if (stands(d, kept[x], strict)) continue;
    const g = gotdDraw(d, x, kept);
    if (!g || g.id === kept[x]) continue;
    out.push([x, g.id, kept[x] || null]);
    kept[x] = g.id;
  }
  return out;
}
/* a new draw never takes a kept one's place, and one drawn again only the place of the one that fell */
const put = (env, lang, [day, id, was]) => (was === null
  ? st(env, "INSERT INTO gotd (lang, day, game) VALUES (?, ?, ?) ON CONFLICT(lang, day) DO NOTHING", lang, day, id)
  : st(env, "UPDATE gotd SET game = ? WHERE lang = ? AND day = ? AND game = ?", id, lang, day, was));

/* d: index.js langPageData -> the same, with d.gotds { today: id, tomorrow: id } */
export async function gotdKeep(env, lang, d) {
  const day = utcDay(), next = dayAdd(day, 1);
  const read = async () => Object.fromEntries((await all(env, "SELECT day, game FROM gotd WHERE lang = ? AND day >= ?", lang, dayAdd(day, -GOTD.keep))).map((r) => [r.day, r.game]));
  let kept = await read();
  const want = draws(d, kept, day, false);
  if (want.length) { await env.DB.batch(want.map((w) => put(env, lang, w))); kept = await read(); }
  d.gotds = { [day]: kept[day], [next]: kept[next] };
  return d;
}

/* every open language at midnight, in one read and one write */
export async function gotdNight(env) {
  const day = utcDay();
  const [langs, games, week, rows] = (await env.DB.batch([
    st(env, "SELECT code FROM langs WHERE open = 1"),
    st(env, `SELECT id, slug, lang, name, kind, url, listed_at, slot, pic, daily, status, source, frame, frame_off FROM games
       WHERE status = 'listed' AND source <> 'logicers'`),
    st(env, "SELECT game, SUM(n) AS n FROM counts WHERE day >= ? GROUP BY game", dayAdd(day, -6)),      // as the page's order counts them (db.js langData)
    st(env, "SELECT lang, day, game FROM gotd WHERE day >= ?", dayAdd(day, -GOTD.keep)),
  ])).map(rowsOf);
  const w = Object.fromEntries(week.map((r) => [r.game, r.n])), kept = {}, by = {};
  for (const r of rows) (kept[r.lang] = kept[r.lang] || {})[r.day] = r.game;
  for (const g of games) { const b = by[g.lang] || (by[g.lang] = Object.fromEntries(KINDS.map((k) => [k, []]))); (b[g.kind] || b.other).push(g); }
  const stmts = [st(env, "DELETE FROM gotd WHERE day < ?", dayAdd(day, -GOTD.keep))], fresh = [];
  let drawn = 0;
  for (const { code } of langs) {
    if (!by[code]) continue;
    const d = { byKind: Object.fromEntries(KINDS.map((k) => [k, rowOrder(by[code][k], w)])) };
    for (const x of draws(d, kept[code] || {}, day, true)) { drawn++; if (x[2] === null) fresh.push([code, x[0], x[1]]); else stmts.push(put(env, code, x)); }
  }
  if (fresh.length) stmts.push(st(env, `INSERT OR IGNORE INTO gotd (lang, day, game) SELECT json_extract(value, '$[0]'), json_extract(value, '$[1]'), json_extract(value, '$[2]')
     FROM json_each(?)`, JSON.stringify(fresh)));
  await env.DB.batch(stmts);
  return { langs: langs.length, drawn };
}
