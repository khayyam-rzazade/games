/* Play Logicers — results (chat Score, 16 Dec 2026; claude/play-best-14dec.md S3, S4). Daily games copy a small text when they end
   ("Worldle #1060 3/6"). A player pastes it after the game (the sheet on Next game, portal.js), Play reads one value from it and says
   how it stands among today's: no other list reads results.
     POST /api/result { game, id, text }   -> { say, k, v, day, from, better, bars, me } or e: bad | nogame | not | busy
                                 say     what was read, "3/6", "X/6", "2:46", "85%" (digits 0-9), or null where the text names the game and
                                         holds nothing Play can read (then nothing is kept, and the rest is not there)
                                 better  how many in 100 of the results of the last RES.days days (from to day) this one beats, or null
                                 bars    those days in 7 bars [{ l, p, a, b }]: l the label, p the %, a and b the values it holds (a <= v < b)
                                 me      the index of this result's bar      better, bars and me: only from RES.min results in those days
   The rules.
     The text      must name the game, its name (case, accents, spaces and marks ignored; what stands in brackets at its end is ours) or
                   its site's host, else "not". One of Logicers' own: its name or its own address. The device asks the same before it
                   sends anything (portal.js, the block "names"), so a clipboard that holds something else never leaves it.
     The value     read in this order (valueOf): tries "n/m" (X: a fail), a number of tries written out, a time "m:ss" or "h:mm:ss", points
                   "n/100" or "n%", a grid of squares. Fewer tries and less time are better, more points are. An "n/m" that counts what
                   was right (7/10 in a quiz) is points: told from the grid, the stars, the words around it, the kind of game.
                   The Krillion family (rareOf): its points alone, out of 100 a prompt.
     games.res_kind  how this game's results are read: tries, time or points. The majority of its first RES.settle says; then only that
                   is read, so the day's values can be compared. The queue's card may change it (admin.js, fields.res).
     Kept          `results`: the game, the UTC day, a keyed hash of (day, device id, game), the kind and the value, RES.keep days. Never
                   the text, never the id, never an address; with the day in the hash no two days of a device can be put together. The
                   same device pasting again that day replaces its value.
     One address   at most RATE.perNet new devices a game and day count (stars.js; a school: three), by a keyed hash in `nets`, emptied
                   nightly; past it the place is told all the same and nothing is kept. A robot, or no PORTAL_KEY: the same.
     Shown         only a % and a place, never how many (Khayyam, 21 Nov and 14 Dec 2026), and only from RES.min results in the last
                   RES.days days. Until 22 Dec 2026 it was one day's: no game had ten in a day (Khayyam: count the last 7 days). */
import { json, bad, utcDay, dayAdd, brake, mac, hashReady, deviceOk, isRobot, netHash } from "./util.js";
import { one, all, run, st, NET, netStmt, changed } from "./db.js";
import { RATE } from "./stars.js";
import { resultOf } from "./spaces.js";
import { fold } from "./search.js";

export const RES = { min: 10, days: 7, keep: 30, settle: 5, bars: 7, fail: 1e6, chars: 4000, lines: 120 };   // fail: "X", worse than any number of tries
const END = 1e6;                                                        // the open end of a day's bars: no value reaches it but a fail
export const RES_KINDS = ["tries", "time", "points"];
const GAME = /^[a-z0-9-]{1,40}$/;
const h32 = async (env, s) => (await mac(env, s)).slice(0, 32);

/* ---- does the text name the game? ---- */
/* names: from here (portal.js holds the same lines; test/test_score.mjs compares them) */
  function namesGame(text, name, url, own) {
    var split = function (s) { return String(s == null ? "" : s).split(/[\p{Z}\p{P}\p{S}\p{C}]+/u).map(function (w) { return fold(w); }).filter(Boolean); };
    var n = split(String(name || "").replace(/\s*[(（][^()（）]*[)）]\s*$/, "") || name), t = split(text), all = n.join("");
    if (all && (/^[a-z0-9]{1,4}$/.test(all) ? (" " + t.join(" ") + " ").indexOf(" " + n.join(" ") + " ") >= 0 : t.join("").indexOf(all) >= 0)) return true;
    if (n.length > 1 && /^(?!(?:m|b|tr)illion$)[a-z]+(?:illion|rdle|ldle)$/.test(n[0]) && t.indexOf(n[0]) >= 0) return true;      // "Krillion auf Deutsch" copies "Krillion #12"
    var u = /^https?:\/\/(?:www\.)?([^\/?#:]+)[^\/?#]*([^?#]*)/i.exec(url || ""), low = String(text || "").toLowerCase();
    if (!u) return false;
    var need = u[1].toLowerCase() + (own ? (u[2] || "").toLowerCase().replace(/\/+$/, "") : ""), i = low.indexOf(need);
    for (; i >= 0; i = low.indexOf(need, i + 1)) if (!/[\p{L}\p{N}-]/u.test(low.charAt(i - 1)) && !/[\p{L}\p{N}-]/u.test(low.charAt(i + need.length))) return true;
    return false;
  }
/* names: to here */

/* ---- reading it ---- */
/* the squares a result is drawn with: won (right, whatever its colour), near and lost (a colour that is not right yet), none (an empty or
   grey one) */
const WON = "🟩🟢💚✅🟦🔵🟪🟣", NEAR = "🟨🟡🟧🟠💛🧡", LOST = "🟥🔴❌🟫🟤❤", NONE = "⬛⬜⚫⚪🔳🔲🖤🤍▪▫◼◻";
const SQ = new RegExp("[" + WON + NEAR + LOST + NONE + "]", "gu"), DEAD = new RegExp("[" + LOST + NONE + "]", "u"), GOOD = /[🟩🟢💚✅]/u;
/* the words for tries, and for a score, in the languages with most games: only beside a number, or beside "n/m" */
const TRY = "guess(?:es)?|tr(?:y|ies)|attempts?|turns?|coups?|essais?|tentatives?|tentativas?|intentos?|tentativ[io]|versuch(?:e|en)?|pogingen|försök|forsøg|forsøk|yritystä|prób|pokus[ůy]?|попыт(?:ка|ки|ок)|спроб[аи]?|tahmin|deneme|percobaan|kali";
const TRIES = new RegExp("(?<![\\d.,/:#])(\\d{1,4})\\s*(?:(?:" + TRY + ")(?![\\p{L}\\p{N}])|回|手|번|次)", "iu"), TRIED = new RegExp("(?<!\\p{L})(?:" + TRY + ")(?!\\p{L})", "iu");
const SCORE = /(?<!\p{L})(?:scor\w*|points?|pts|correct|right|richtig\w*|punkt\w*|puntos?|punt[io]|pontos?|punktów|poeng|poäng|pistettä|aciert\w*|acert\w*|corrett\w*|bonnes?|juist\w*|goed|rätt|riktig\w*|rigtig\w*|poprawn\w*|správn\w*|правильн\w*|очк\w*|doğru|puan|正解|点|分|점)(?!\p{L})/iu;
/* "7/10", "X/6", "45,231/50,000"; never a date (12/16/2026) or a part of an address */
const PART = "\\d{1,3}(?:[.,'\\u00a0\\u202f]\\d{3})+|\\d{1,6}";
const OVER = new RegExp("(?<![\\p{L}\\p{N}/.,-]|\\d:)(" + PART + "|[xX✗✘❌💀])\\s?/\\s?(" + PART + ")(?![\\d/]|[.,]\\d)", "gu");
const CLOCK = /(?<![\d:.])(?:(\d{1,2}):)?(\d{1,3}):([0-5]\d)(?:[.,]\d+)?(?![\d:]|\s?[ap]\.?m\b)/i;
const SPELT = /(?<![\p{L}\p{N}])(?:(\d{1,2})\s?h\w*\s?)?(\d{1,3})\s?m(?:in\w*)?\s?([0-5]?\d)(?:[.,]\d+)?(?:\s?s(?:ec\w*)?)?(?![\p{L}\p{N}])/iu;
const PERCENT = /(?<![\d.,])(\d{1,3})(?:[.,](\d{1,2}))?\s?[%٪]|(?<!\d\s?)[%٪]\s?(\d{1,3})(?:[.,](\d{1,2}))?(?!\d)/gu;
const numOf = (s) => +s.replace(/[^\d]/g, "");
const two = (n) => (n < 10 ? "0" : "") + n;
export const clockText = (s) => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ":" + two(m) : m) + ":" + two(s % 60); };
/* the rows of a grid: a line of squares alone (other pictures may stand in it, letters and numbers may not) */
function grid(lines) {
  const rows = [];
  for (const l of lines) { const sq = l.match(SQ); if (sq && !/[\p{L}\p{N}]/u.test(l)) rows.push({ sq, parts: l.split(/\s+/).map((p) => p.match(SQ)).filter(Boolean) }); }
  return rows;
}
const tries = (v, m) => ({ k: "tries", v, say: (v === RES.fail ? "X" : v) + (m ? "/" + m : "") });
const share = (n, m) => ({ k: "points", v: Math.round(1000 * n / m) / 10, say: n + "/" + m });
/* "n/m" counts what was right: n stars, n right squares of m, or with no grid a word for a score beside it, a quiz of five, ten and more.
   It counts tries: the one right square is the nth, the grid has n rows, or the text says tries */
function counts(n, m, t, rows, game) {
  const sq = rows.flatMap((r) => r.sq), good = sq.filter((s) => GOOD.test(s)).length;
  if (rows.length === 1 && good === 1 && GOOD.test(sq[n - 1] || "") && sq.slice(n).every((s) => NONE.includes(s))) return false;
  if ((t.match(/[⭐🌟★]/gu) || []).length === n || (sq.length === m && good === n)) return true;
  if (rows.length || TRIED.test(t)) return false;
  return SCORE.test(t) || (m === 5 && !!game && game.kind === "knowledge") || m >= 10;
}
/* big: the points of a game that gives them out of many (45,231/50,000), read after tries and time; else "n/m" up to 50 */
function overOf(t, rows, game, only, big) {
  const now = Date.parse(utcDay() + "T00:00:00Z"), md = [-1, 0, 1].map((i) => new Date(now + i * 864e5)).map((x) => (x.getUTCMonth() + 1) + "/" + x.getUTCDate());
  for (const r of t.matchAll(OVER)) {
    const m = numOf(r[2]), n = /^\d/.test(r[1]) ? numOf(r[1]) : -1;
    if (m < 2 || (m > 50) !== !!big || n > m || (m > 12 && md.includes(r[0].replace(/\s/g, "")))) continue;      // 12/16 on 16 December is the day
    if (n < 0) { if (only !== "points" && !big) return tries(RES.fail, m); continue; }
    if (big || (only ? only === "points" : n === 0 || counts(n, m, t, rows, game))) return share(n, m);
    if (n) return tries(n, m);
  }
  return null;
}
function timeOf(t) {
  const c = CLOCK.exec(t) || SPELT.exec(t);
  if (!c) return null;
  const s = (+(c[1] || 0)) * 3600 + (+c[2]) * 60 + (+c[3]);
  return s > 0 && s < 86400 ? { k: "time", v: s, say: clockText(s) } : null;
}
function percentOf(t) {
  for (const r of t.matchAll(PERCENT)) {
    const v = +((r[1] || r[3]) + "." + (r[2] || r[4] || 0));
    if (v <= 100 && !/(?:top|bottom)\s*$/i.test(t.slice(Math.max(0, r.index - 8), r.index))) return { k: "points", v, say: v + "%" };   // "in the top 20%" is a place already
  }
  return null;
}
/* a grid alone. Its numbers first: "🟧🟥🟩 = 4" is the tries, and so is the sum of lines like "🟩🟩 5". One line: the only right square is the
   try that won (Framed); with more of them it is a round of answers (points). More lines: one a try, won when the last is all of one
   colour that is not a miss */
function gridOf(lines, rows, only) {
  const eq = lines.map((l) => (SQ.lastIndex = 0, SQ.test(l) ? /=\s*(\d{1,4})$/.exec(l) : null)).filter(Boolean).pop();
  if (eq && only !== "points") return tries(+eq[1]);
  const sums = lines.map((l) => /^([^\p{L}\p{N}]+)\s(\d{1,4})$/u.exec(l)).filter((m) => m && m[1].match(SQ));
  if (sums.length >= 2 && only !== "points") return tries(sums.reduce((s, m) => s + +m[2], 0));
  if (only !== "points" && lines.some((l) => /^[\d\s🟥]*$/u.test(l) && /\d/.test(l) && /🟥/u.test(l))) return tries(RES.fail);    // "47 / 9🟥": one of four boards lost (Quordle)
  if (!rows.length) return null;
  const last = rows[rows.length - 1], sq = last.sq, good = sq.filter((s) => GOOD.test(s)).length;
  if (rows.length === 1) {
    const at = sq.findIndex((s) => GOOD.test(s)), after = sq.slice(at + 1).some((s) => !NONE.includes(s));
    if (only === "points" || (!only && (good > 1 || (good === 1 && after)))) return share(good, sq.length);
    return sq.length > 1 ? tries(at < 0 ? RES.fail : at + 1) : null;
  }
  if (only === "points") { const all = rows.flatMap((r) => r.sq); return share(all.filter((s) => GOOD.test(s)).length, all.length); }
  const won = last.parts.some((p) => p.length > 1 && new Set(p).size === 1 && !DEAD.test(p[0]));
  return tries(won ? rows.length : RES.fail);
}
/* the Krillion family (Q8, 22 Dec 2026), the games most played from Play: seven prompts, up to 100 points each, more for a rarer answer.
   It copies "Krillion #127 🦐 410" and a picture for each prompt. The pictures say how rare an answer was, not right or wrong (⬛ is one
   prompt missed, not a game lost), so only the points are read: "n/m", the number after the day's, beside a word for points, or the
   depth (10 m a point). The most there is to win: 100 for each picture, else 700 */
const RARE = /(?<!\p{L})(?!(?:m|b|tr|verm)illions?(?!\p{L}))\p{L}*(?:illion|krill)/iu;
const PTS = "points?|pts|punkte?|pkt|puntos?|pts\\.|punti|pontos?|punkt\\p{L}*|poäng|poeng|puan|xal|очк\\p{L}*|点|分|점|points";
const NUM = "(\\d{1,3})(?![\\d/%:]|[.,]\\d)";
const RARE_AT = [new RegExp("(?:[#№＃]\\s?\\d{1,4}|∞)[^\\p{L}\\p{N}/(+%.,-]*" + NUM, "u"), new RegExp("(?<![\\d.,/#])" + NUM + "\\s?(?:" + PTS + ")(?!\\p{L})", "iu"),
  new RegExp("(?<!\\p{L})(?:score|" + PTS + ")\\s?[:=]?\\s?" + NUM, "iu")];
const DEPTH = /(?<![\d.,/#])(\d{1,2}[.,]?\d{3}|\d{3})\s?m(?![\p{L}\p{N}])/iu;
function rareOf(t, lines) {
  for (const r of t.matchAll(OVER)) { const m = numOf(r[2]), n = /^\d/.test(r[1]) ? numOf(r[1]) : -1; if (n >= 0 && n <= m && m >= 300 && m % 100 === 0) return share(n, m); }
  const pics = Math.max(0, ...lines.map((l) => (l.replace(/^.*\p{N}/u, "").match(/\p{Extended_Pictographic}/gu) || []).length)), max = pics >= 4 && pics <= 10 ? 100 * pics : 700;
  let n = null;
  for (const re of RARE_AT) { const m = re.exec(t); if (m) { n = +m[1]; break; } }
  if (n === null) { const m = DEPTH.exec(t); if (m) n = Math.round(numOf(m[1]) / 10); }
  return n === null || n > max ? null : share(n, max);
}
const STRANDS = /(?<!\p{L})strands(?!\p{L})/iu;                          // its dots are the order of the words found, two rows of them on every day: no result to read
export const isRare = (name) => RARE.test(name || "");
/* the value of a text that names the game -> { k, v, say } or null. game: its kind of game, and res_kind once it is settled */
export function valueOf(text, game) {
  const t = text.replace(/[︎️⃣]/g, "").replace(/[⁄／]/g, "/").replace(/：/g, ":").replace(/🔟/gu, "10").replace(/\p{Nd}/gu, (c) => fold(c));
  const lines = t.split("\n").map((l) => l.trim()).filter(Boolean), rows = grid(lines), only = game && RES_KINDS.includes(game.res_kind) ? game.res_kind : null;
  if (game && isRare(game.name)) return rareOf(t, lines);
  const want = (k) => !only || only === k;
  const said = () => { const m = TRIES.exec(t); return m && +m[1] ? tries(+m[1]) : null; };
  return (only !== "time" ? overOf(t, rows, game, only) : null) || (want("tries") ? said() : null) || (want("time") ? timeOf(t) : null)
    || (want("points") ? overOf(t, rows, game, only, true) || percentOf(t) : null) || (only !== "time" && !(game && STRANDS.test(game.name)) ? gridOf(lines, rows, only) : null);
}
/* a pasted text -> null when it does not name the game, { k: null } when it holds nothing to read, else { k, v, say } */
export function parseResult(text, game) {
  if (typeof text !== "string" || text.length > RES.chars || !namesGame(text, game.name, game.url, game.source === "logicers")) return null;
  const c = resultOf(text, game.lang, { chars: RES.chars, lines: RES.lines, quiet: true });         // cleaned as a list's result is; nothing of it is shown, so no word is refused
  return (c.v ? valueOf(c.v, game) : null) || { k: null };
}

/* ---- the last days: rows [{ v, n }] of one game, all of its kind ---- */
const sum = (rows) => rows.reduce((s, r) => s + r.n, 0);
const beats = (k, a, b) => (k === "points" ? a > b : a < b);
/* how many in 100 of the results a value beats, itself among them; null under RES.min, and where it beats nobody */
export function betterThan(rows, k, v) {
  const n = sum(rows);
  return n < RES.min ? null : Math.floor(100 * sum(rows.filter((r) => beats(k, v, r.v))) / n) || null;
}
/* the value at or under which a share of the rows lies */
function quantile(rows, q) {
  const n = sum(rows); let k = 0;
  for (const r of rows) { k += r.n; if (k >= q * n) return r.v; }
  return rows[rows.length - 1].v;
}
const STEPS = { tries: [1, 2, 3, 4, 5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 300, 500, 1000, 2000], points: [1, 2, 5, 10, 15],
  time: [5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240, 300, 600, 900, 1800, 3600, 7200, 14400] };
/* the results in 7 bars. Tries: six for the tries and the last for a fail, 1 to 6 where that holds them, else in even steps. Time: even steps
   from the fastest. Points: even steps down from the best. The far end, where a few are far off (a game left open), is one open bar */
export function barsOf(rows, k) {
  const n = sum(rows), N = RES.bars;
  if (n < RES.min) return null;
  rows = rows.slice().sort((a, b) => a.v - b.v);
  const here = k === "tries" ? rows.filter((r) => r.v !== RES.fail) : rows, M = k === "tries" ? N - 1 : N, edges = [];
  if (k === "points") {
    const hi = rows[rows.length - 1].v, lo = quantile(rows, 0.1), step = STEPS.points.find((s) => Math.floor(hi / s) * s - (M - 1) * s <= lo) || 15, top = Math.floor(hi / step) * step;
    const from = Math.max(0, top - (M - 1) * step);
    for (let i = 0; i < M; i++) edges.push(from + i * step);
  } else {
    const base = k === "tries" ? 1 : 0, lo = here.length ? here[0].v : base, hi = here.length ? quantile(here, 0.9) : base, max = here.length ? here[here.length - 1].v : base;
    const start = (s) => (k === "tries" && s === 1 ? (max <= M ? 1 : Math.max(1, Math.min(lo, max - M + 1))) : Math.floor((lo - base) / s) * s + base);
    const step = STEPS[k].find((s) => start(s) + M * s > (s === 1 ? max : hi)) || STEPS[k][STEPS[k].length - 1], from = start(step);
    for (let i = 0; i < M; i++) edges.push(from + i * step);
  }
  /* the label: the bar's first value; tries in steps say both ends where all seven are short ("4–6"); the open end "16+", points under the first "<50" */
  const text = (v) => (k === "time" ? clockText(v) : String(v)), w = edges[1] - edges[0], both = k === "tries" && w > 1 && edges[M - 1] + w - 1 < 100;
  const out = edges.map((e, i) => {
    const a = i === 0 ? -1 : e, b = i === M - 1 ? END : edges[i + 1], mine = here.filter((r) => r.v >= a && r.v < b);
    const open = i === M - 1 && k !== "points" && mine.some((r) => r.v >= e + w), low = i === 0 && mine.some((r) => r.v < e);
    return { l: low ? "<" + text(edges[1]) : open ? text(e) + "+" : both ? e + "–" + (e + w - 1) : text(e), a, b, n: sum(mine) };
  });
  if (k === "tries") out.push({ l: "X", a: RES.fail, b: RES.fail + 1, n: n - sum(here) });
  return out.map((x) => ({ l: x.l, p: Math.round(100 * x.n / n), a: x.a, b: x.b }));
}
const barAt = (bars, v) => (bars ? bars.findIndex((b) => v >= b.a && v < b.b) : -1);
const fromDay = (day) => dayAdd(day, 1 - RES.days);                      // the first of the last RES.days days, today among them
const lastRows = (env, game, k, day) => all(env, "SELECT v, COUNT(*) AS n FROM results WHERE game = ? AND k = ? AND day >= ? GROUP BY v", game, k, fromDay(day));

/* ---- POST /api/result ---- */
export async function result(env, req, b) {
  if (!brake("result", req)) return bad("busy", 429);
  if (!b || typeof b.game !== "string" || !GAME.test(b.game) || !deviceOk(b.id) || typeof b.text !== "string" || !b.text.trim()) return bad("bad");
  const g = await one(env, "SELECT id, name, url, lang, kind, status, source, res_kind FROM games WHERE id = ?", b.game);
  if (!g || g.status !== "listed") return bad("nogame", 404);
  const r = parseResult(b.text, g);
  if (!r) return bad("not");
  if (!r.k) return json({ ok: true, say: null });
  const day = utcDay();
  let kind = g.res_kind, kept = false;
  if (kind && kind !== "points" && r.k === "points" && isRare(g.name)) {   // settled before 22 Dec 2026, when its pictures were read as tries
    await env.DB.batch([st(env, "UPDATE games SET res_kind = 'points' WHERE id = ?", g.id), ...resKindStmts(env, g.id, "points")]);
    kind = "points";
  }
  if (!isRobot(req) && hashReady(env)) {
    const d = await h32(env, "r|" + day + "|" + b.id + "|" + g.id);
    kept = !!(await one(env, "SELECT 1 AS k FROM results WHERE game = ? AND day = ? AND d = ?", g.id, day, d));
    if (!kept) {                                                       // a new device for this game today: the address's caps, as a rating's
      if (!changed(await netStmt(env, await netHash(env, req, day, "result"), NET.result).run())) return bad("busy", 429);
      kept = changed(await netStmt(env, await netHash(env, req, day, "res:" + g.id), RATE.perNet).run());
    }
    if (kept) {
      await run(env, "INSERT INTO results (game, day, d, k, v) VALUES (?, ?, ?, ?, ?) ON CONFLICT(game, day, d) DO UPDATE SET k = excluded.k, v = excluded.v", g.id, day, d, r.k, r.v);
      if (!kind) kind = await settle(env, g.id);
    }
  }
  const out = { ok: true, say: r.say, k: r.k, v: r.v, day, from: fromDay(day), better: null, bars: null, me: null };
  if (kind === r.k) {
    let rows = await lastRows(env, g.id, kind, day);
    if (!kept) rows = rows.concat([{ v: r.v, n: 1 }]);                 // not counted: its place among them all the same
    out.bars = barsOf(rows, kind);
    if (out.bars) { out.better = betterThan(rows, kind, r.v); out.me = barAt(out.bars, r.v); }
  }
  return json(out);
}
/* the game's first RES.settle results say how it is read: the kind most of them have; the others go, as they cannot be compared */
async function settle(env, game) {
  const rows = await all(env, "SELECT k, COUNT(*) AS n FROM results WHERE game = ? GROUP BY k", game);
  if (sum(rows) < RES.settle) return null;
  const k = rows.sort((a, b) => b.n - a.n || RES_KINDS.indexOf(a.k) - RES_KINDS.indexOf(b.k))[0].k;
  await env.DB.batch([st(env, "UPDATE games SET res_kind = ? WHERE id = ? AND res_kind IS NULL", k, game), st(env, "DELETE FROM results WHERE game = ? AND k <> ?", game, k)]);
  return k;
}

/* ---- the chart on a game's page and on the maker's form: the results of the last RES.days days in 7 bars -> { from, day, k, bars } or null
   (under RES.min). One read for many games (ids, at most 90 a query: D1 binds 100) ---- */
export async function chartsOf(env, ids) {
  const day = utcDay(), from = fromDay(day), out = {}, by = {};
  for (let i = 0; i < ids.length; i += 90) {
    const part = ids.slice(i, i + 90);
    for (const r of await all(env, `SELECT r.game, r.k, r.v, COUNT(*) AS n FROM results r JOIN games g ON g.id = r.game AND g.res_kind = r.k
       WHERE r.game IN (${part.map(() => "?").join(",")}) AND r.day >= ? GROUP BY r.game, r.v`, ...part, from)) (by[r.game] = by[r.game] || []).push(r);
  }
  for (const id of Object.keys(by)) {
    const bars = barsOf(by[id], by[id][0].k);
    if (bars) out[id] = { from, day, k: by[id][0].k, bars };
  }
  return out;
}
export const chartOf = async (env, id) => (await chartsOf(env, [id]))[id] || null;

/* the nightly job (cron.js): RES.keep days */
export const resultsNight = async (env, today) => { const r = await run(env, "DELETE FROM results WHERE day < ?", dayAdd(today, -RES.keep)); return r.meta ? r.meta.changes : 0; };
/* the card changed how a game's results are read (admin.js): what was read another way goes */
export const resKindStmts = (env, game, k) => (k ? [st(env, "DELETE FROM results WHERE game = ? AND k <> ?", game, k)] : []);
