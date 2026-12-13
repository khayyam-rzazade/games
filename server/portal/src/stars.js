/* Play Logicers — stars and comments (chat Hooks, 12 Dec 2026; claude/play-shape-11dec.md H1, H2, H7). Khayyam, 11 Dec 2026: "a more
   proper evaluation", stars, and comments if possible.
     POST /api/rate            { game, id, n }            one rating of 1 to 5 a device and game; a new tap replaces the old one
                                                          -> { rate } (the average where it shows, else null) or e: bad | nogame |
                                                          notplayed | busy
     POST /api/comment         { game, id, text, name? }  -> { comment: { id, name, text, made } } or e: bad | nogame | norate |
                                                          field (with field: text | name) | link | words | today | busy
     POST /api/comment/report  { comment, id }            -> {} always, once a device (e: bad | busy)
     POST /api/comment/delete  { comment, id }            the device that wrote it -> { deleted } or e: bad | gone | notyours | busy
     GET  /api/comments?g=<game>&from=<n>                  the live comments, newest first, COMMENTS.more a call -> { comments, next }
     POST /admin/comment       { key, comment, action }   done (both keys); hide, show (the admin clears it: reports no longer hide
                                                          it), delete (the admin key) -> { card } or { deleted }
   The rules.
     A rating      needs a counted play of that game from this device this UTC week, as a vote does (api.js wseen); Logicers' own
                   games take none. Kept as (game, d, n): d a keyed hash of (device id, game) under PORTAL_KEY, never the id, never
                   an address. games.rate_n and rate_sum are written with it. The average shows (one decimal, in the language's own
                   digits) once a game has RATE_SHOW ratings (db.js rateOf): on its card, its page, in search, in its JSON-LD. The
                   number of ratings never shows on a page; the maker's own form shows it (claim.js).
     A comment     follows a rating of this device for the game (the page offers the field after a star). 1 to COMMENTS.text
                   characters, a name of up to 20 (optional; the lists' name rule: spaces.js memberName), shown as text only,
                   dir="auto", in any language. Play's blocklist (in the game's language), no link, no @, no 7 digits in a row. One a
                   UTC day a device and game. Live at once, newest first. Each writes one queue card (kind "comment", game
                   "cm:<id>", filter Comments). Report: one tap a device; two devices hide it (a card says so) until the admin's
                   Show again, after which reports no longer hide it. The device that wrote it deletes it by sending its id (the
                   keyed hash matches). No email, no address kept.
     Brakes        per address, wide enough for a school on one address (util.js BRAKE rate, comment, cflag, cdel) and a day's cap per
                   address (db.js NET rate, comment: keyed hashes in nets, emptied nightly); COMMENTS.perDay over everyone (caps).
     One address   (Khayyam, 13 Dec 2026, after Q7: one address could make a game's average with 50 fresh device ids a day) a game takes at
                   most RATE.perNet new ratings a UTC week from one address (IPv4 whole, IPv6 /64): each rating row keeps the keyed hash of
                   (week, address) it came from (stars.net), the week's count is read before a new row is written, and a rating past the
                   cap answers ok with counted: false (the device keeps its stars, nothing is written, as a play past its cap). A changed
                   rating is the same row and spends nothing. */
import { json, bad, clock, utcDay, weekOf, brake, mac, hashReady, deviceOk, isRobot, cleanText, netHash } from "./util.js";
import { one, all, run, st, rowsOf, capOk, queueRow, netStmt, changed, NET, rateOf, COMMENT_PAGE } from "./db.js";
import { blockText } from "./check.js";
import { hasLink, memberName } from "./spaces.js";

export const COMMENTS = { text: 200, perDay: 5000, more: 20, admin: 20, hideAt: 2 };
export const RATE = { perNet: 3 };                         // new ratings of one game from one address in a UTC week
const GAME = /^[a-z0-9-]{1,40}$/;
const h32 = async (env, s) => (await mac(env, s)).slice(0, 32);
const rateHash = (env, id, game) => h32(env, "s|" + id + "|" + game);
const commentHash = (env, id, game) => h32(env, "c|" + id + "|" + game);
const reportHash = (env, id) => h32(env, "cr|" + id);
/* the keyed hash of (UTC week, device id, game) api.js keeps with a counted play (its playHash, the vote's): the same text, so the same hash */
const playHash = (env, week, id, game) => h32(env, "w|" + week + "|" + id + "|" + game);
const gameOk = async (env, game) => {
  const g = typeof game === "string" && GAME.test(game) ? await one(env, "SELECT id, lang, status, source, rate_n, rate_sum FROM games WHERE id = ?", game) : null;
  return g && g.status === "listed" && g.source !== "logicers" ? g : null;
};
/* ---- a rating ---- */
export async function rate(env, req, b) {
  if (!brake("rate", req)) return bad("busy", 429);
  const n = b && Number.isInteger(b.n) ? b.n : 0;
  if (!b || n < 1 || n > 5 || !deviceOk(b.id) || typeof b.game !== "string") return bad("bad");
  const g = await gameOk(env, b.game);
  if (!g) return bad("nogame", 404);
  if (isRobot(req) || !hashReady(env)) return bad("notplayed");
  const week = weekOf();
  if (!(await one(env, "SELECT 1 AS k FROM wseen WHERE week = ? AND h = ?", week, await playHash(env, week, b.id, g.id)))) return bad("notplayed");
  const d = await rateHash(env, b.id, g.id);
  let net = null;
  if (!(await one(env, "SELECT 1 AS k FROM stars WHERE game = ? AND d = ?", g.id, d))) {      // a new rating: the address's caps; a changed one is its own row
    if (!changed(await netStmt(env, await netHash(env, req, utcDay(), "rate"), NET.rate).run())) return bad("busy", 429);
    net = await netHash(env, req, week, "rate");
    const had = await one(env, "SELECT COUNT(*) AS n FROM stars WHERE game = ? AND net = ?", g.id, net);
    if (had && had.n >= RATE.perNet) return json({ ok: true, rate: rateOf(g), counted: false });
  }
  await env.DB.batch([
    st(env, "INSERT INTO stars (game, d, n, net, made) VALUES (?, ?, ?, ?, ?) ON CONFLICT(game, d) DO UPDATE SET n = excluded.n, made = excluded.made", g.id, d, n, net, clock()),
    st(env, "UPDATE games SET rate_n = (SELECT COUNT(*) FROM stars WHERE game = ?), rate_sum = (SELECT COALESCE(SUM(n), 0) FROM stars WHERE game = ?) WHERE id = ?", g.id, g.id, g.id),
  ]);
  return json({ ok: true, rate: rateOf(await one(env, "SELECT rate_n, rate_sum FROM games WHERE id = ?", g.id)) });
}

/* ---- a comment ---- */
/* the text of a comment: 1 to COMMENTS.text characters, no link, no @, no 7 digits in a row, Play's blocklist -> { v } | { e, field } */
export function commentText(x, lang) {
  const s = cleanText(x, 1, COMMENTS.text);
  if (s === null) return { e: "field", field: "text" };
  if (hasLink(s)) return { e: "link", field: "text" };
  if (/[@＠]/.test(s) || /\p{Nd}{7}/u.test(s.replace(/[\s.\-]/g, ""))) return { e: "words", field: "text" };
  if (blockText(s, lang)) return { e: "words", field: "text" };
  return { v: s };
}
export function commentName(x, lang) {
  if (x === undefined || x === null || (typeof x === "string" && !x.trim())) return { v: "" };
  const r = memberName(x, lang);
  if (r.v !== undefined && (/[@＠]/.test(r.v) || /\p{Nd}{7}/u.test(r.v))) return { e: "words", field: "name" };
  return r;
}
export async function comment(env, req, b) {
  if (!brake("comment", req)) return bad("busy", 429);
  if (!b || !deviceOk(b.id) || typeof b.game !== "string") return bad("bad");
  const g = await gameOk(env, b.game);
  if (!g) return bad("nogame", 404);
  const t = commentText(b.text, g.lang), nm = commentName(b.name, g.lang);
  if (t.e) return bad(t.e, 400, { field: t.field });
  if (nm.e) return bad(nm.e, 400, { field: nm.field });
  if (isRobot(req) || !hashReady(env)) return bad("norate");
  if (!(await one(env, "SELECT 1 AS k FROM stars WHERE game = ? AND d = ?", g.id, await rateHash(env, b.id, g.id)))) return bad("norate");
  const d = await commentHash(env, b.id, g.id), day = utcDay();
  if (await one(env, "SELECT 1 AS k FROM comments WHERE game = ? AND d = ? AND day = ?", g.id, d, day)) return bad("today");
  if (!changed(await netStmt(env, await netHash(env, req, day, "comment"), NET.comment).run())) return bad("busy", 429);
  if (!(await capOk(env, "comment", COMMENTS.perDay))) return bad("busy", 429);
  const now = clock();
  let row;
  try {
    row = await one(env, "INSERT INTO comments (game, d, day, name, text, made) VALUES (?, ?, ?, ?, ?, ?) RETURNING id", g.id, d, day, nm.v, t.v, now);
  } catch (e) {
    if (/UNIQUE/i.test(String(e && e.message))) return bad("today");                 // two taps at the same moment
    throw e;
  }
  await queueRow(env, "comment", "cm:" + row.id, (nm.v ? nm.v + ": " : "") + t.v).run();
  return json({ ok: true, comment: { id: row.id, name: nm.v, text: t.v, made: now } });
}

/* GET /api/comments?g=<game>&from=<n>: the live comments after the page's first ones, newest first */
export async function commentsApi(env, req, url) {
  const g = await gameOk(env, url.searchParams.get("g") || "");
  if (!g) return bad("nogame", 404);
  const from = Math.max(0, Math.min(5000, parseInt(url.searchParams.get("from"), 10) || 0));
  const rows = await all(env, "SELECT id, name, text, made FROM comments WHERE game = ? AND state = 'live' ORDER BY id DESC LIMIT ? OFFSET ?", g.id, COMMENTS.more + 1, from);
  return json({ ok: true, comments: rows.slice(0, COMMENTS.more), next: rows.length > COMMENTS.more ? from + COMMENTS.more : null }, 200, { "Cache-Control": "no-store" });
}

/* a report: one a device and comment; COMMENTS.hideAt devices hide it (one card says so) until the admin shows it again (kept 1) */
export async function commentReport(env, req, b) {
  if (!brake("cflag", req)) return bad("busy", 429);
  if (!b || !Number.isInteger(b.comment) || !deviceOk(b.id)) return bad("bad");
  const c = await one(env, "SELECT id, state, kept FROM comments WHERE id = ?", b.comment);
  if (!c || c.state !== "live" || !hashReady(env) || isRobot(req)) return json({ ok: true });
  const r = await run(env, "INSERT INTO creports (comment, d) VALUES (?, ?) ON CONFLICT DO NOTHING", c.id, await reportHash(env, b.id));
  if (!changed(r) || c.kept) return json({ ok: true });
  const n = await one(env, "SELECT COUNT(*) AS n FROM creports WHERE comment = ?", c.id);
  if (n && n.n >= COMMENTS.hideAt && changed(await run(env, "UPDATE comments SET state = 'hidden' WHERE id = ? AND state = 'live' AND kept = 0", c.id)))
    await queueRow(env, "comment", "cm:" + c.id, "hidden: " + n.n + " devices reported it").run();
  return json({ ok: true });
}

/* the device that wrote it deletes it: its id gives the same keyed hash */
const deleteStmts = (env, id, who) => [
  st(env, "DELETE FROM creports WHERE comment = ?", id),
  st(env, "DELETE FROM comments WHERE id = ?", id),
  st(env, `UPDATE queue SET done = ?, "by" = ? WHERE game = ? AND done = 0`, clock(), who, "cm:" + id),
];
export async function commentDelete(env, req, b) {
  if (!brake("cdel", req)) return bad("busy", 429);
  if (!b || !Number.isInteger(b.comment) || !deviceOk(b.id)) return bad("bad");
  const c = await one(env, "SELECT id, game, d FROM comments WHERE id = ?", b.comment);
  if (!c) return bad("gone", 404);
  if (!hashReady(env) || c.d !== await commentHash(env, b.id, c.game)) return bad("notyours", 403);
  await env.DB.batch(deleteStmts(env, c.id, "writer"));
  return json({ ok: true, deleted: c.id });
}
/* a game deleted whole (admin.js): its ratings, comments and their reports and cards go with it */
export const gameGoneStmts = (env, game) => [
  st(env, "DELETE FROM stars WHERE game = ?", game),
  st(env, "DELETE FROM creports WHERE comment IN (SELECT id FROM comments WHERE game = ?)", game),
  st(env, `DELETE FROM queue WHERE game IN (SELECT 'cm:' || id FROM comments WHERE game = ?)`, game),
  st(env, "DELETE FROM comments WHERE game = ?", game),
];

/* ---- the queue's Comments (admin.js): the comments with an open card, oldest card first ---- */
export async function commentCards(env, from) {
  const rows = await all(env, `SELECT c.*, g.name AS game_name, g.lang, g.slug, (SELECT COUNT(*) FROM creports r WHERE r.comment = c.id) AS reports,
     (SELECT MIN(q.id) FROM queue q WHERE q.game = 'cm:' || c.id AND q.done = 0) AS first
     FROM comments c JOIN games g ON g.id = c.game WHERE EXISTS (SELECT 1 FROM queue q WHERE q.game = 'cm:' || c.id AND q.done = 0)
     ORDER BY first LIMIT ? OFFSET ?`, COMMENTS.admin + 1, from || 0);
  const shown = rows.slice(0, COMMENTS.admin);
  return { cards: await cardsOf(env, shown), next: rows.length > COMMENTS.admin ? (from || 0) + COMMENTS.admin : null };
}
async function cardsOf(env, list) {
  if (!list.length) return [];
  const keys = list.map((c) => "cm:" + c.id);
  const q = rowsOf(await st(env, `SELECT id, game, text, made FROM queue WHERE game IN (${keys.map(() => "?").join(",")}) AND done = 0 ORDER BY id`, ...keys).all());
  const site = String(env.SITE || "https://play.logicers.com");
  return list.map((c) => ({ comment: true, id: c.id, game: c.game, gameName: c.game_name, lang: c.lang, name: c.name, text: c.text, made: c.made,
    state: c.state, kept: c.kept ? 1 : 0, reports: c.reports || 0, page: c.slug ? site + "/" + c.lang + "/g/" + c.slug + "/" : null,
    rows: q.filter((r) => r.game === "cm:" + c.id).map((r) => ({ id: r.id, text: r.text, made: r.made })) }));
}
export const commentOpen = async (env) => (await one(env, "SELECT COUNT(DISTINCT game) AS n FROM queue WHERE kind = 'comment' AND done = 0")).n;
const C_ACTIONS = ["done", "hide", "show", "delete"], C_ADMIN_ONLY = ["hide", "show", "delete"];
export async function commentAct(env, who, b) {
  if (!C_ACTIONS.includes(b.action)) return bad("action");
  if (C_ADMIN_ONLY.includes(b.action) && who !== "admin") return bad("admin_only", 403);
  const c = Number.isInteger(b.comment) ? await one(env, "SELECT id FROM comments WHERE id = ?", b.comment) : null;
  if (!c) return bad("gone", 404);
  if (b.action === "delete") { await env.DB.batch(deleteStmts(env, c.id, who)); return json({ ok: true, deleted: c.id }); }
  const close = st(env, `UPDATE queue SET done = ?, "by" = ? WHERE game = ? AND done = 0`, clock(), who, "cm:" + c.id);
  const set = { done: null, hide: "state = 'hidden'", show: "state = 'live', kept = 1" }[b.action];
  await env.DB.batch((set ? [st(env, `UPDATE comments SET ${set} WHERE id = ?`, c.id)] : []).concat([close]));
  const row = await one(env, `SELECT c.*, g.name AS game_name, g.lang, g.slug, (SELECT COUNT(*) FROM creports r WHERE r.comment = c.id) AS reports
     FROM comments c JOIN games g ON g.id = c.game WHERE c.id = ?`, c.id);
  return json({ ok: true, role: who, card: (await cardsOf(env, [row]))[0] });
}

/* ---- the maker's form (claim.js, H7): each game's average and number of ratings, and its newest comments, to the maker only ---- */
export async function makerStars(env, ids) {
  const out = {};
  for (let i = 0; i < ids.length; i += 90) {          // 90 games a query: D1 binds at most 100 parameters (Q7: a maker with 100 games got a 500)
    const part = ids.slice(i, i + 90), q = part.map(() => "?").join(",");
    const [games, cms] = (await env.DB.batch([
      st(env, `SELECT id, rate_n, rate_sum FROM games WHERE id IN (${q})`, ...part),
      st(env, `SELECT game, id, name, text, made FROM (SELECT c.*, ROW_NUMBER() OVER (PARTITION BY game ORDER BY id DESC) AS k FROM comments c
         WHERE game IN (${q}) AND state = 'live') WHERE k <= ? ORDER BY game, id DESC`, ...part, COMMENT_PAGE * 2),
    ])).map(rowsOf);
    for (const g of games) out[g.id] = { n: g.rate_n || 0, avg: g.rate_n ? Math.round(g.rate_sum * 10 / g.rate_n) / 10 : null, comments: [] };
    for (const c of cms) if (out[c.game]) out[c.game].comments.push({ id: c.id, name: c.name, text: c.text, made: c.made });
  }
  return out;
}
