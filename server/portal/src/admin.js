/* Play Logicers — the queue (Chat A, 19 Nov 2026; chat H, 20 Nov 2026). Plan 2.12. Two keys, both secrets set by Khayyam,
   compared in constant time: ADMIN_KEY (everything) and REVIEW_KEY (the weekly run: list, reject, leave, show, edit, done;
   never hide, delete or import, and never the address of a game that has been on the list: a page the run opens could ask
   it to point a listed game elsewhere). A wrong key: e "key" (and a brake: 10 wrong keys in ten minutes from one address,
   then "busy").
     POST /admin/queue  { key, filter?, before? }  -> { role, cards, next, open: { todo, left, reports, dead } }
          filter searches (admin key only; chat S, 24 Nov 2026): no cards, and searches: { from, to, langs: [{ code, endonym,
          n, terms: [[term, n], ...] }] }: per language, the last 30 days' searches that found nothing, most first
          filter: todo (new games waiting: cards with no flags first, then oldest first, so a flood sinks below real
                  games) | left (left for Khayyam, and the "numbers jump" cards) | reports (the third browser on top)
                  | dead (dead, moved, blocked, "check by hand", "scam pop-up"; what is closed here stays quiet for the same answer
                  for 30 days, cron.js quietOf) | edits (a maker's changes, live already: a look, then
                  Done, or a fix with Save changes; chat J) | tell (admin key only: games listed in the last 7 days whose
                  sender gave an email, not claimed and not yet told, oldest first; each card carries "tell": the email,
                  a claim link, the ready email in the game's language (chat N) and a Gmail address that writes it from logicers.world@gmail.com;
                  the claim links' keyed hashes are kept when the list is shown; chat J, stage 4) | all (every game but
                  Logicers', newest first); 20 cards
                  a page, before: the "next" of the last answer
          comments (chat Hooks, 12 Dec 2026): the comments with an open card (each new one; one hidden by two reports), oldest card
                  first; each card { comment: true, id, game, gameName, lang, name, text, made, state, kept, reports, page, rows };
                  POST /admin/comment acts on one (src/stars.js)
          lists (chat Lists, 7 Dec 2026): the lists with an open card (made, edited, report), then the featured, then the hidden;
                  each card { space: true, code, name, line, maker, lang, games, members, join, state, featured, made, edited,
                  opened, page, rows }; POST /admin/space acts on one (src/spaces.js)
     POST /admin/game   { key, game }              -> { role, card }
     POST /admin/act    { key, game, action, fields?, reason? }
          list    on the list (needs kind, name, line and lang, here or in fields); the language opens at once if it
                  was closed (a first listed game opens it, 25 Nov 2026); a New place and the ribbon for 7 days
          reject  reason: notdaily | notgame | broken | unsafe | copy | other
          leave   left for Khayyam: a waiting game gets status "left"; a listed game's open rows get the mark
          show    back on the list (hidden, dead, rejected, left)
          edit    fields only: kind, name, maker, line (at most 60 characters), lang, url, daily (1 a new puzzle every day, 0 not;
                  both keys; chat Beyond, 3 Dec 2026: any action may carry it, so a "Not daily" report is closed with done and
                  { daily: 0 }: a mark change, never a removal), res (how its pasted results are read: tries, time or points, or ""
                  for "let the next ones say"; both keys; chat Score, 16 Dec 2026, results.js: what was read another way goes)
          done    the game's open rows closed (a report seen, nothing to change)
          hide    off the list (admin key)          delete   the game and everything of it (admin key)
          nocrown the game of the week's crown taken off (admin key; chat J, 20 Nov 2026, plan 2.20): this week's crown of the
                  game goes, and its "gotw" card closes
          pic_ok  the waiting logo shown (both keys; chat J, stage 3)    pic_no  the waiting logo refused and deleted (both keys)
          told    the weekly email to the sender is sent (admin key; To tell): told_at
          frame_off / frame_on  playing the game inside Play Logicers turned off / on again (admin key only; chat Inside, 27 Nov
                  2026): games.frame_off. frame_on also clears the 2 that three "Doesn't work" reports in 7 days set (api.js report). The maker has the same switch on the maker's form. Players then play it on its own site
                  (frame_off is kept even if the site later allows a frame)
          pic_off the logo shown taken off and deleted (both keys). "done" and the others leave a waiting logo's card open:
                  a logo is decided with pic_ok or pic_no.
          shot_off the game's picture taken off, none is kept again (both keys; chat Passport, 17 Dec 2026; shots.js; pic_off does it
                  too)    shot_on one may be taken again
          Logicers' own games: only "done" (they change in src/logicers.js).
          Studio games (source "studio", chat Own): listed without a line; "hide" is how one is taken off for good (the night would add a deleted
                  one again while the Studio lists it; a hidden one is left as it is); a kind, a logo or a line set here stays.
     POST /admin/pic    { key, game }              -> { data }: the waiting logo as a data: address, for the card (both keys)
     POST /admin/frames { key, games: [{ id, result: "yes" | "no", final? }] }   (admin key; at most 500 a call; chat Inside, 27 Nov
          2026) -> { set, skipped: [{ i, e }] }: what scripts/frames.mjs --send saw, written to games.frame (and frame_at, the
          origin of the page the frame ended on, if it is on the game's own site). Only listed games that are not Logicers';
          frame_off is never touched.
     POST /admin/studio { key, dry? }   (admin key; chat Own, 7 Dec 2026) the Studio's list read now: see adminStudio below
     POST /admin/icons  { key, icons: [{ id, data }] }   (admin key; at most 40 a call; chat Look, 12 Dec 2026; icons.js adminIcons)
          -> { set, skipped: [{ i, e }] }: each game's own icon, as scripts/icons.mjs --send fetched it from its site
     POST /admin/shots  { key, shots: [{ id, data }] }   (admin key; at most 40 a call; chat Passport, 17 Dec 2026; shots.js shotsSave)
          -> { set, skipped: [{ i, e }] }: each game's picture, as scripts/shots.mjs --send took it
     POST /admin/how    { key, games: [{ slug, how, lang? }] }   (admin key; at most 200 a call; 22 Dec 2026; how.js howSave)
          -> { set, same, skipped: [{ i, e }] }: how a game plays, in a few sentences, for its page; scripts/how.mjs --send
     POST /admin/tags   { key, games: [{ url, tags: [topic, ...], lang? }] }   (admin key; at most 500 a call; chat Topics, 6 Dec 2026)
          -> { set, tags, skipped: [{ i, e }] }: a game's topics (topics.js), by its address in its language (lang, "en" when none);
          what scripts/tags.mjs --send reads from seed/tags-<lang>-*.json. Each entry sets the game's topics to exactly its list (an
          empty list takes them off), so a file sent again changes nothing; a game of the makers' only, listed or not.
     POST /admin/import { key, games: [{ name, url, lang, kind, line, maker?, checked?, daily? }] }   (admin key; at most 500 a call;
          daily: 1 or 0, none taken as 1; a seed already there gets it only when the seed says it, so a card's flip stays)
          -> { added, updated, skipped: [{ i, e }], opened }. Idempotent on language + address: a seed already there is
          updated (its name, kind, line, maker), anything else there is skipped ("here"); a claimed seed too ("claimed").
   A card: the game, what was sent (every sender's name, and their email for the admin key only), what the add check saw (check), the flags first
   (hp: the hidden robot field was filled), the last link check, the reports (browsers, reasons), the open rows, its page.
   A game that leaves the list (reject, hide) gets off_at; its senders' names and emails go 90 days later (cron.js). */
import { json, bad, clock, sha, same, brake, spent, cleanText, slugify, newId, keyHash, DAY, utcDay, dayAdd, showNums } from "./util.js";
import { one, all, run, st, rowsOf, KINDS, NEW_DAYS, openLangs, crownWeek, picUrl, dailyOf, insideOf } from "./db.js";
import { bytesOf, extOf, picFile } from "./pics.js";
import { iconsSave } from "./icons.js";
import { shotsSave, shotUrl, shotOffStmts, shotOnStmt } from "./shots.js";
import { isLang, pageName, LANG } from "./langs.js";
import { word, fill, num } from "./words.js";
import { tokenFor } from "./claim.js";

import { linkOk, norm, site, originOf } from "./check.js";
import { searchesData } from "./search.js";
import { isTopic, TOPIC_MAX } from "./topics.js";
import { spaceCards, spaceOpen, spaceAct } from "./spaces.js";
import { commentCards, commentOpen, commentAct, gameGoneStmts } from "./stars.js";
import { RES_KINDS, resKindStmts } from "./results.js";
import { backGoneStmts } from "./back.js";
import { studioAct } from "./studio_in.js";
import { howSave } from "./how.js";

export const ACTIONS = ["list", "reject", "leave", "show", "edit", "done", "hide", "delete", "nocrown", "pic_ok", "pic_no", "pic_off", "shot_off", "shot_on", "told", "frame_off", "frame_on"];
export const ADMIN_ONLY = ["hide", "delete", "nocrown", "told", "frame_off", "frame_on"];
export const TELL_DAYS = 7;
export const MAILER = "logicers.world@gmail.com";          // the only address Logicers writes from (never Khayyam's own)
/* queue rows only the admin key closes: Khayyam's own cards */
export const KHAYYAMS = ["jump", "gotw"];
/* the reasons to turn a sent game down. "notdaily" is still taken (an older card or script), but the queue page no longer offers it
   (pages.js pageAdmin): since Khayyam's rule of 26 Nov 2026 a game with the same pattern goes on the list with its daily mark off
   (chat Beyond, 3 Dec 2026; the rule's sentence: pages.js RULE) */
export const REJECT = ["notdaily", "notgame", "broken", "unsafe", "copy", "other"];
export const PAGE = 20;
export const IMPORT_MAX = 500;

/* -> "admin" | "review" | a Response (wrong key, or too many wrong keys) */
async function role(env, req, b) {
  if (spent("admin", req)) return bad("busy", 429);
  const k = typeof b.key === "string" ? b.key : "";
  const hk = await sha(k);
  if (k && env.ADMIN_KEY && same(hk, await sha(env.ADMIN_KEY))) return "admin";
  if (k && env.REVIEW_KEY && same(hk, await sha(env.REVIEW_KEY))) return "review";
  brake("admin", req);
  return bad("key", 403);
}

const FLAG_ORDER = ["scam", "blocklist_host", "blocklist_words", "other_site", "hp", "lang_differs", "noopen"];
const parse = (s) => { try { return s ? JSON.parse(s) : null; } catch (x) { return null; } };

/* the cards of some games, in four database reads whatever their number */
async function cards(env, games, who) {
  if (!games.length) return [];
  const ids = games.map((g) => g.id), q = ids.map(() => "?").join(",");
  const mids = [...new Set(games.map((g) => g.maker_id).filter(Boolean))];
  const [adds, rows, reps, crowns, makers, waits] = (await env.DB.batch([
    st(env, `SELECT game, name, email, made, check_json FROM adds WHERE game IN (${q}) ORDER BY id`, ...ids),
    st(env, `SELECT id, kind, game, text, made, done, "by" FROM queue WHERE game IN (${q}) AND done = 0 AND kind <> 'act' ORDER BY id`, ...ids),
    st(env, `SELECT game, reason, day, browser_hash FROM reports WHERE game IN (${q}) AND done = 0 ORDER BY id`, ...ids),
    st(env, `SELECT game FROM gotw WHERE week = ? AND off = 0 AND game IN (${q})`, crownWeek(), ...ids),
    st(env, `SELECT id, name, slug FROM makers WHERE id IN (${mids.length ? mids.map(() => "?").join(",") : "''"})`, ...mids),
    st(env, `SELECT game, h, type, w, ht, size, made FROM pics WHERE state = 'wait' AND game IN (${q})`, ...ids),
  ])).map(rowsOf);
  const site = String(env.SITE || "https://play.logicers.com");
  return games.map((g) => {
    const a = adds.filter((x) => x.game === g.id);
    const check = a.length ? parse(a[a.length - 1].check_json) : null;
    const r = reps.filter((x) => x.game === g.id);
    const reasons = {};
    for (const x of r) reasons[x.reason] = (reasons[x.reason] || 0) + 1;
    const flags = check ? FLAG_ORDER.filter((f) => (check.flags || []).includes(f)) : [];
    const open = rows.filter((x) => x.game === g.id);
    return {
      flags,
      id: g.id, name: g.name, url: g.url, host: g.host, lang: g.lang, kind: g.kind, line: g.line, maker: g.maker,
      status: g.status, source: g.source, slug: g.slug, family: g.family, made: g.made, listed_at: g.listed_at,
      page: g.slug && g.status === "listed" ? site + "/" + g.lang + "/g/" + g.slug + "/" : null,
      left: g.status === "left" || open.some((x) => x.by === "left"),
      sent: a.map((x) => (who === "admin" ? { name: x.name, email: x.email, made: x.made } : { name: x.name, made: x.made })),   // emails: Khayyam only
      check,
      link: { state: g.check_state, last: g.last_check, fails: g.fails },
      reports: { n: r.length, browsers: new Set(r.map((x) => x.browser_hash)).size, reasons, last: r.length ? r[r.length - 1].day : null },
      rows: open.map((x) => ({ id: x.id, kind: x.kind, text: x.text, made: x.made, left: x.by === "left" })),
      notes: g.notes, hits: g.hits,
      crown: crowns.some((x) => x.game === g.id),                                      // wears this week's crown (plan 2.20)
      maker_of: g.maker_id ? (makers.find((m) => m.id === g.maker_id) || null) : null,   // claimed: the maker (chat J)
      claimed_at: g.claimed_at || null, line_by: g.line_by || null,
      frame: g.frame === 1 || g.frame === 0 ? g.frame : null, frame_off: !!g.frame_off,     // may it play inside the page, and was that turned off (chat Inside)
      frame_reports: g.frame_off === 2,                                  // turned off by three "Doesn't work" in 7 days (chat Polish)
      daily: g.daily === 0 ? 0 : 1, daily_known: g.daily === 0 || g.daily === 1,          // a new puzzle every day (chat Beyond); NULL: not known, daily
      res: g.res_kind || "",                                                           // how its pasted results are read (chat Score)
      pic: picUrl(g),                                                                   // the logo shown (chat J)
      shot: shotUrl(g), shot_off: !!g.shot_off,                                        // the game's picture, and was it taken off (chat Passport)
      pic_wait: (({ w, ht, type, size, made } = {}) => (type ? { w, h: ht, type, size, made } : null))(waits.find((x) => x.game === g.id)),
    };
  });
}

/* the games of a filter, in its order */
async function pick(env, filter, from) {
  const lim = PAGE + 1;
  if (filter === "tell") return all(env, `SELECT g.* FROM games g WHERE g.status = 'listed' AND g.source <> 'logicers' AND g.maker_id IS NULL
     AND g.told_at IS NULL AND g.listed_at >= ? AND EXISTS (SELECT 1 FROM adds a WHERE a.game = g.id AND a.email <> '')
     ORDER BY g.listed_at, g.id LIMIT ? OFFSET ?`, clock() - TELL_DAYS * DAY, lim, from);
  if (filter === "all") return all(env, "SELECT * FROM games WHERE source <> 'logicers' ORDER BY made DESC, id LIMIT ? OFFSET ?", lim, from);
  if (filter === "left") return all(env, `SELECT g.* FROM games g WHERE g.status = 'left' OR EXISTS (SELECT 1 FROM queue q WHERE q.game = g.id AND q.done = 0 AND q."by" = 'left')
     ORDER BY g.made, g.id LIMIT ? OFFSET ?`, lim, from);
  if (filter === "reports") return all(env, `SELECT g.*, COUNT(DISTINCT r.browser_hash) AS nb, MIN(r.id) AS first FROM games g JOIN reports r ON r.game = g.id AND r.done = 0
     WHERE EXISTS (SELECT 1 FROM queue q WHERE q.game = g.id AND q.kind = 'report' AND q.done = 0 AND (q."by" IS NULL OR q."by" <> 'left'))
     GROUP BY g.id ORDER BY (COUNT(DISTINCT r.browser_hash) >= 3) DESC, first LIMIT ? OFFSET ?`, lim, from);
  if (filter === "edits") return all(env, `SELECT g.*, MIN(q.id) AS first FROM games g JOIN queue q ON q.game = g.id AND q.done = 0 AND q.kind IN ('edit', 'pic')
     AND (q."by" IS NULL OR q."by" <> 'left') GROUP BY g.id ORDER BY first LIMIT ? OFFSET ?`, lim, from);
  if (filter === "dead") return all(env, `SELECT g.*, MIN(q.id) AS first FROM games g JOIN queue q ON q.game = g.id AND q.done = 0 AND q.kind IN ('dead', 'moved', 'blocked', 'check', 'scam')
     AND (q."by" IS NULL OR q."by" <> 'left') GROUP BY g.id ORDER BY first LIMIT ? OFFSET ?`, lim, from);
  /* To do: cards with no flags first, then the oldest (a card whose look has not run yet has no flags) */
  return all(env, `SELECT g.*, MIN(q.id) AS first, (SELECT COUNT(*) FROM adds a WHERE a.game = g.id AND json_valid(a.check_json)
       AND json_array_length(json_extract(a.check_json, '$.flags')) > 0) > 0 AS flagged
     FROM games g JOIN queue q ON q.game = g.id AND q.done = 0 AND q.kind = 'add'
     AND (q."by" IS NULL OR q."by" <> 'left') WHERE g.status = 'waiting' GROUP BY g.id ORDER BY flagged, first LIMIT ? OFFSET ?`, lim, from);
}
export const FILTERS = ["todo", "left", "reports", "dead", "edits", "tell", "all", "numbers", "searches", "lists", "comments"];

export async function adminQueue(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  const filter = b.filter === undefined ? "todo" : b.filter;
  if (!FILTERS.includes(filter)) return bad("filter");
  if (filter === "tell" && who !== "admin") return bad("admin_only", 403);          // emails: Khayyam only
  if (filter === "searches" && who !== "admin") return bad("admin_only", 403);      // what people searched for: Khayyam only (chat S)
  const from = Number.isInteger(b.before) && b.before > 0 ? b.before : 0;
  const games = filter === "numbers" || filter === "searches" || filter === "lists" || filter === "comments" ? [] : await pick(env, filter, from);
  const [todo, left, reports, dead, edits] = (await env.DB.batch([
    st(env, "SELECT COUNT(DISTINCT q.game) AS n FROM queue q JOIN games g ON g.id = q.game WHERE q.done = 0 AND q.kind = 'add' AND (q.\"by\" IS NULL OR q.\"by\" <> 'left') AND g.status = 'waiting'"),
    st(env, "SELECT COUNT(*) AS n FROM games g WHERE g.status = 'left' OR EXISTS (SELECT 1 FROM queue q WHERE q.game = g.id AND q.done = 0 AND q.\"by\" = 'left')"),
    st(env, "SELECT COUNT(DISTINCT game) AS n FROM queue WHERE done = 0 AND kind = 'report' AND (\"by\" IS NULL OR \"by\" <> 'left')"),
    st(env, "SELECT COUNT(DISTINCT game) AS n FROM queue WHERE done = 0 AND kind IN ('dead', 'moved', 'blocked', 'check', 'scam') AND (\"by\" IS NULL OR \"by\" <> 'left')"),
    st(env, "SELECT COUNT(DISTINCT game) AS n FROM queue WHERE done = 0 AND kind IN ('edit', 'pic') AND (\"by\" IS NULL OR \"by\" <> 'left')"),
  ])).map((r) => (rowsOf(r)[0] || { n: 0 }).n);
  const open = { todo, left, reports, dead, edits, lists: await spaceOpen(env), comments: await commentOpen(env) };
  if (filter === "lists") return json(Object.assign({ ok: true, role: who, filter, open }, await spaceCards(env, from)));   // chat Lists: a list's cards
  if (filter === "comments") return json(Object.assign({ ok: true, role: who, filter, open }, await commentCards(env, from)));   // chat Hooks: a comment's cards
  if (who === "admin") open.tell = (await one(env, `SELECT COUNT(*) AS n FROM games g WHERE g.status = 'listed' AND g.source <> 'logicers' AND g.maker_id IS NULL
     AND g.told_at IS NULL AND g.listed_at >= ? AND EXISTS (SELECT 1 FROM adds a WHERE a.game = g.id AND a.email <> '')`, clock() - TELL_DAYS * DAY)).n;
  const shown = games.slice(0, PAGE), list = await cards(env, shown, who);
  if (filter === "tell") await tellCards(env, shown, list);
  const out = { ok: true, role: who, filter, cards: list, next: games.length > PAGE ? from + PAGE : null, open };
  if (filter === "numbers") out.numbers = await numbers(env);
  if (filter === "searches") out.searches = await searchesData(env);
  return json(out);
}

/* POST /admin/space { key, code, action } (chat Lists, 7 Dec 2026; src/spaces.js spaceAct): done (both keys); hide, show, feature,
   unfeature, delete (the admin key) */
export async function adminSpace(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  return spaceAct(env, who, b);
}

/* POST /admin/comment { key, comment, action } (chat Hooks, 12 Dec 2026; src/stars.js commentAct): done (both keys); hide, show (the
   admin clears it: reports no longer hide it), delete (the admin key) */
export async function adminComment(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  return commentAct(env, who, b);
}

/* POST /admin/studio { key, dry? } (chat Own, 7 Dec 2026; src/studio_in.js studioAct): the admin key only. dry shows what tonight's
   read of the Studio's list would do and writes nothing, even while STUDIO_IN is "0"; without dry, "0" answers { ok, off: true }
   and "1" runs the read now. A game the Studio lists here, off the Studio's list off here. -> { ok, added, updated, shown, hidden,
   skipped, clash, partial } (dry: { add: [...], show, hide, update, skipped, clash, partial }) or { ok: false, e: "studio_status" |
   "studio_fetch" | "studio_json" | "studio_shape" | "studio_next" | "studio_big" } (502) when the list cannot be read. */
export async function adminStudio(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  return studioAct(env, who, b);
}

/* Numbers (chat K, 21 Nov 2026): what is counted, for Khayyam to look at while the pages show none of it (util.js showNums).
   Both keys may see it: counts only, nothing about a person. "Opened" is devices that opened a language's page (views: one
   a device, language and UTC day); "sent" is players sent to games (counts: one a device, game and UTC day). Each as today
   (UTC), the last 7 days and in all; then the last 14 days, and the 40 games that sent most in 7 days. */
async function numbers(env) {
  const day = utcDay(), w = dayAdd(day, -6), f = dayAdd(day, -13);
  const sums = "SUM(CASE WHEN x.day = ? THEN x.n ELSE 0 END) AS t, SUM(CASE WHEN x.day >= ? THEN x.n ELSE 0 END) AS w, SUM(x.n) AS a";
  const [vl, cl, lg, vd, cd, top, listed] = (await env.DB.batch([
    st(env, `SELECT x.lang AS lang, ${sums} FROM views x GROUP BY x.lang`, day, w),
    st(env, `SELECT g.lang AS lang, ${sums} FROM counts x JOIN games g ON g.id = x.game GROUP BY g.lang`, day, w),
    st(env, `SELECT ${sums} FROM counts x JOIN games g ON g.id = x.game WHERE g.source = 'logicers'`, day, w),
    st(env, "SELECT day, SUM(n) AS n FROM views WHERE day >= ? GROUP BY day", f),
    st(env, "SELECT day, SUM(n) AS n FROM counts WHERE day >= ? GROUP BY day", f),
    st(env, `SELECT g.id, g.name, g.lang, g.source, g.status, ${sums} FROM counts x JOIN games g ON g.id = x.game GROUP BY g.id ORDER BY w DESC, a DESC, g.name LIMIT 40`, day, w),
    st(env, "SELECT lang, COUNT(*) AS n FROM games WHERE status = 'listed' GROUP BY lang"),
  ])).map(rowsOf);
  const tri = (r) => (r ? [r.t || 0, r.w || 0, r.a || 0] : [0, 0, 0]), by = (rows) => Object.fromEntries(rows.map((r) => [r.lang, r]));
  const V = by(vl), C = by(cl), G = by(listed), add = (x, y) => x.map((n, i) => n + y[i]);
  const langs = [...new Set([...Object.keys(V), ...Object.keys(C), ...Object.keys(G)])].filter((c) => LANG.has(c))
    .map((c) => ({ code: c, endonym: LANG.get(c).endonym, games: G[c] ? G[c].n : 0, opened: tri(V[c]), sent: tri(C[c]) }))
    .sort((x, y) => y.sent[1] - x.sent[1] || y.opened[1] - x.opened[1] || y.sent[2] - x.sent[2] || x.code.localeCompare(y.code));
  const vdm = Object.fromEntries(vd.map((r) => [r.day, r.n])), cdm = Object.fromEntries(cd.map((r) => [r.day, r.n]));
  return { day, shown: showNums(env),
    total: { opened: langs.reduce((s, l) => add(s, l.opened), [0, 0, 0]), sent: langs.reduce((s, l) => add(s, l.sent), [0, 0, 0]), logicers: tri(lg[0]) },
    langs, days: Array.from({ length: 14 }, (_, i) => { const d = dayAdd(day, -i); return { day: d, opened: vdm[d] || 0, sent: cdm[d] || 0 }; }),
    games: top.map((r) => ({ id: r.id, name: r.name, lang: r.lang, logicers: r.source === "logicers", status: r.status, sent: tri(r) })) };
}

export async function adminGame(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  const g = typeof b.game === "string" && b.game.length <= 40 ? await one(env, "SELECT * FROM games WHERE id = ?", b.game) : null;
  if (!g) return bad("nogame", 404);
  return json({ ok: true, role: who, card: (await cards(env, [g], who))[0] });
}

/* fields of a card, checked -> { set: {...} } | { e, field } */
function fieldsOf(f) {
  const set = {};
  if (f === undefined || f === null) return { set };
  if (typeof f !== "object" || Array.isArray(f)) return { e: "field", field: "fields" };
  if (f.kind !== undefined) { if (!KINDS.includes(f.kind)) return { e: "field", field: "kind" }; set.kind = f.kind; }
  if (f.name !== undefined) { const s = cleanText(f.name, 1, 80); if (s === null) return { e: "field", field: "name" }; set.name = s; }
  if (f.maker !== undefined) { const s = cleanText(f.maker, 0, 80); if (s === null) return { e: "field", field: "maker" }; set.maker = s; }
  if (f.line !== undefined) { const s = cleanText(f.line, 0, 60); if (s === null) return { e: "field", field: "line" }; set.line = s; }
  if (f.lang !== undefined) { if (!isLang(f.lang)) return { e: "field", field: "lang" }; set.lang = f.lang; }
  if (f.url !== undefined) { const u = linkOk(f.url); if (!u) return { e: "field", field: "url" }; set.url = u.href; set.norm = norm(u); set.host = u.hostname.replace(/^www\./, ""); }
  if (f.daily !== undefined) { const d = dailyOf(f.daily); if (d !== 0 && d !== 1) return { e: "field", field: "daily" }; set.daily = d; }   // chat Beyond
  if (f.res !== undefined) { if (f.res !== "" && !RES_KINDS.includes(f.res)) return { e: "field", field: "res" }; set.res_kind = f.res || null; }   // chat Score
  return { set };
}
/* a slug free in the language: from the name, else from the site's name, else from the id */
async function freeSlug(env, lang, g) {
  let base = slugify(g.name) || slugify(String(g.host || "").split(".").slice(0, -1).join(" ")) || g.id;
  base = base.slice(0, 48).replace(/-+$/, "") || g.id;
  const taken = new Set((await all(env, "SELECT slug FROM games WHERE lang = ? AND (slug = ? OR slug LIKE ?) AND id <> ?", lang, base, base + "-%", g.id)).map((r) => r.slug));
  if (!taken.has(base)) return base;
  for (let i = 2; ; i++) if (!taken.has(base + "-" + i)) return base + "-" + i;
}
/* a game made in the Studio has no line (the Studio's list has none, and a line is Play's new word), so it is listed without one */
const listable = (g) => (!g.kind ? "kind" : !g.name ? "name" : !g.line && g.source !== "studio" ? "line" : !isLang(g.lang) ? "lang" : null);

export async function adminAct(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  if (!ACTIONS.includes(b.action)) return bad("action");
  if (ADMIN_ONLY.includes(b.action) && who !== "admin") return bad("admin_only", 403);
  const g = typeof b.game === "string" && b.game.length <= 40 ? await one(env, "SELECT * FROM games WHERE id = ?", b.game) : null;
  if (!g) return bad("nogame", 404);
  if (g.source === "logicers" && b.action !== "done") return bad("logicers", 403);
  const f = fieldsOf(b.fields);
  if (f.e) return bad(f.e, 400, { field: f.field });
  /* the address of a game that has been on the list: the admin key only (plan 2.12, 20 Nov 2026) */
  if (f.set.url !== undefined && who !== "admin" && g.listed_at && f.set.url !== g.url) return bad("admin_only", 403, { field: "url" });
  const now = clock(), stmts = [];
  const next = Object.assign({}, g, f.set);
  if (f.set.norm && (f.set.norm !== g.norm || next.lang !== g.lang)) {
    if (await one(env, "SELECT id FROM games WHERE lang = ? AND norm = ? AND id <> ?", next.lang, next.norm, g.id)) return bad("here");
  }
  if (f.set.lang && f.set.lang !== g.lang && !f.set.norm) {
    if (await one(env, "SELECT id FROM games WHERE lang = ? AND norm = ? AND id <> ?", next.lang, g.norm, g.id)) return bad("here");
  }
  /* a "numbers jump" card and a suspicious game of the week are Khayyam's: only the admin key closes them */
  const close = (by) => {
    stmts.push(st(env, `UPDATE queue SET done = ?, "by" = ? WHERE game = ? AND done = 0 AND kind <> 'pic' AND (? = 'admin' OR kind NOT IN (${KHAYYAMS.map(() => "?").join(",")}))`, now, by, g.id, by, ...KHAYYAMS));
    stmts.push(st(env, "UPDATE reports SET done = 1 WHERE game = ? AND done = 0", g.id));
  };
  let status = g.status;
  if (b.action === "list" || b.action === "show") {
    const miss = listable(next);
    if (miss) return bad("field", 400, { field: miss });
    status = "listed";
    if (!next.slug || next.lang !== g.lang) next.slug = await freeSlug(env, next.lang, next);
    if (!g.listed_at) { next.listed_at = now; next.new_until = now + NEW_DAYS * DAY; }      // a game listed before keeps its date
    next.fails = 0; next.check_state = null; next.off_at = null;
    close(who);
  } else if (b.action === "reject") {
    if (!REJECT.includes(b.reason)) return bad("reason");
    if (g.status === "listed") return bad("action");                       // a listed game is hidden, not rejected
    status = "rejected";
    next.off_at = now;
    next.notes = (g.notes ? g.notes + " " : "") + "[rejected: " + b.reason + "]";
    close(who);
  } else if (b.action === "leave") {
    if (g.status === "waiting") status = "left";
    stmts.push(st(env, `UPDATE queue SET "by" = 'left' WHERE game = ? AND done = 0`, g.id));
  } else if (b.action === "done") {
    close(who);
  } else if (b.action === "nocrown") {
    stmts.push(st(env, "UPDATE gotw SET off = 1 WHERE game = ? AND week >= ?", g.id, crownWeek()));
    stmts.push(st(env, `UPDATE queue SET done = ?, "by" = ? WHERE game = ? AND done = 0 AND kind = 'gotw'`, now, who, g.id));
  } else if (b.action === "pic_ok" || b.action === "pic_no" || b.action === "pic_off") {     // the logo (chat J)
    const w = await one(env, "SELECT h, type FROM pics WHERE game = ? AND state = 'wait'", g.id);
    if (b.action !== "pic_off" && !w) return bad("nopic", 404);
    if (b.action === "pic_off" && !g.pic) return bad("nopic", 404);
    if (b.action === "pic_ok") {
      stmts.push(st(env, "DELETE FROM pics WHERE game = ? AND h <> ?", g.id, w.h));
      stmts.push(st(env, "UPDATE pics SET state = 'ok' WHERE game = ? AND h = ?", g.id, w.h));
      stmts.push(st(env, "UPDATE games SET pic = ?, pic_by = NULL WHERE id = ?", picFile(w.h, extOf(w.type)), g.id));   // a maker's logo replaces our icon (chat Look)
    } else if (b.action === "pic_no") stmts.push(st(env, "DELETE FROM pics WHERE game = ? AND state = 'wait'", g.id));
    /* "Take the logo off": on the icon we took from its site (chat Look, icons.js) it also stops any new one being fetched */
    else stmts.push(st(env, "DELETE FROM pics WHERE game = ? AND state = 'ok'", g.id), st(env, "UPDATE games SET pic = NULL, icon_off = CASE WHEN pic_by = 'us' THEN 1 ELSE COALESCE(icon_off, 0) END, pic_by = NULL WHERE id = ?", g.id), ...shotOffStmts(env, g.id));   // and the game's picture with it (chat Passport)
    if (b.action !== "pic_off") stmts.push(st(env, `UPDATE queue SET done = ?, "by" = ? WHERE game = ? AND done = 0 AND kind = 'pic'`, now, who, g.id));
  } else if (b.action === "shot_off" || b.action === "shot_on") {        // the game's picture (chat Passport, 17 Dec 2026)
    if (b.action === "shot_off") stmts.push(...shotOffStmts(env, g.id)); else stmts.push(shotOnStmt(env, g.id));
  } else if (b.action === "frame_off" || b.action === "frame_on") {      // playing inside Play Logicers (chat Inside, 27 Nov 2026)
    stmts.push(st(env, "UPDATE games SET frame_off = ? WHERE id = ?", b.action === "frame_off" ? 1 : 0, g.id));
  } else if (b.action === "told") {                                      // the weekly email is sent (To tell)
    stmts.push(st(env, "UPDATE games SET told_at = ? WHERE id = ?", now, g.id));
  } else if (b.action === "hide") {
    status = "hidden";
    next.off_at = now;
    close(who);
  } else if (b.action === "delete") {
    await env.DB.batch(["adds", "reports", "queue", "counts", "pics", "tokens", "tags", "results", "gotd", "shots"].map((t) => st(env, `DELETE FROM ${t} WHERE game = ?`, g.id))
      .concat(gameGoneStmts(env, g.id), backGoneStmts(env, g.id), [st(env, "DELETE FROM games WHERE id = ?", g.id),
        /* a maker left with no game goes too, so its key opens nothing (chat Q, 23 Nov 2026: the claim test's third note) */
        st(env, "DELETE FROM makers WHERE id = ? AND NOT EXISTS (SELECT 1 FROM games WHERE maker_id = ?)", g.maker_id || "", g.maker_id || ""),
        st(env, `INSERT INTO queue (kind, game, text, made, done, "by") VALUES ('act', NULL, ?, ?, ?, ?)`, "delete " + g.id + " " + g.lang + " " + g.norm, now, now, who)]));
    return json({ ok: true, deleted: g.id });
  }
  if (next.lang !== g.lang && g.slug && b.action === "edit" && g.status === "listed") next.slug = await freeSlug(env, next.lang, next);
  /* a claimed game's maker is the maker's own name: a fix here renames the maker on all its games (chat J) */
  if (f.set.maker !== undefined && f.set.maker !== g.maker && g.maker_id && f.set.maker) {
    stmts.push(st(env, "UPDATE makers SET name = ? WHERE id = ?", f.set.maker, g.maker_id));
    stmts.push(st(env, "UPDATE games SET maker = ? WHERE maker_id = ? AND id <> ?", f.set.maker, g.maker_id, g.id));
  }
  stmts.unshift(st(env, `UPDATE games SET status = ?, lang = ?, kind = ?, name = ?, maker = ?, line = ?, url = ?, norm = ?, host = ?, slug = ?,
      listed_at = ?, new_until = ?, fails = ?, check_state = ?, notes = ?, off_at = ?, daily = ?, res_kind = ? WHERE id = ?`,
    status, next.lang, next.kind, next.name, next.maker, next.line, next.url, next.norm, next.host, next.slug,
    next.listed_at ?? null, next.new_until ?? null, next.fails ?? 0, next.check_state ?? null, next.notes || "", next.off_at ?? null, next.daily ?? null, next.res_kind ?? null, g.id));
  if (f.set.res_kind !== undefined && f.set.res_kind !== (g.res_kind || null)) stmts.push(...resKindStmts(env, g.id, f.set.res_kind));
  stmts.push(st(env, `INSERT INTO queue (kind, game, text, made, done, "by") VALUES ('act', ?, ?, ?, ?, ?)`, g.id,
    b.action + (b.reason ? ": " + b.reason : "") + (Object.keys(f.set).length ? " " + JSON.stringify(f.set) : ""), now, now, who));
  try { await env.DB.batch(stmts); }
  catch (e) { if (/UNIQUE/i.test(String(e && e.message))) return bad("here"); throw e; }
  const opened = status === "listed" ? await openLangs(env) : [];
  const card = (await cards(env, [await one(env, "SELECT * FROM games WHERE id = ?", g.id)], who))[0];
  return json({ ok: true, role: who, card, opened });
}

/* To tell (chat J, stage 4, plan section 11): each card gets the sender's email, a single-use claim link (its keyed hash is
   kept now, so the link works from today for 90 days; the same link again until one of the game's links is used) and the
   ready email, with a Gmail address that opens it written from logicers.world@gmail.com. The email is in the game's language
   (chat N, 22 Nov 2026: the words mail.* of words/<lang>.json); the queue page around it stays English. */
/* About's part on a matter (#frame, #badge), on the site of the game's page, with the game's language beside it */
const aboutOf = (page, L, part) => { let o = "https://play.logicers.com"; try { o = new URL(page).origin; } catch (e) { /* the site */ } return o + "/about/" + (L === "en" ? "" : "?l=" + L) + "#" + part; };
export function tellText(g, page, link, name, show) {
  const L = g.lang, play = pageName(L);
  const n = show === false ? 0 : g.hits || 0;                               // while the numbers are not shown, the email names none either
  const lines = [
    fill(L, "mail.on", { game: `${g.name} (${g.host})`, play, page }),
    n >= 1 ? fill(L, "mail.n", { n: num(L, n) }) : null,
    fill(L, "mail.claim", { link }),
    /* chat Look, 12 Dec 2026 (L8): two kind lines, never a condition. How to play it here only where it does not play here yet */
    insideOf(g) ? null : fill(L, "mail.inside", { play, link: aboutOf(page, L, "frame") }),
    fill(L, "mail.badge", { play, link: aboutOf(page, L, "badge") }),
    word(L, "mail.reply"),
  ].filter(Boolean);
  return { subject: fill(L, "mail.subject", { game: g.name, play }), text: `${name ? fill(L, "mail.hi", { name }) : word(L, "mail.hi0")}\n\n${lines.join("\n")}\n\nLogicers` };
}
async function tellCards(env, games, list) {
  if (!games.length) return;
  const site = String(env.SITE || "https://play.logicers.com").replace(/\/+$/, ""), now = clock();
  const q = games.map(() => "?").join(",");
  const adds = await all(env, `SELECT game, name, email FROM adds WHERE email <> '' AND game IN (${q}) ORDER BY id`, ...games.map((g) => g.id));
  const stmts = [];
  for (const g of games) {
    const a = adds.find((x) => x.game === g.id);
    const c = list.find((x) => x.id === g.id);
    if (!a || !c) continue;
    const token = await tokenFor(env, g), link = site + "/claim/" + token + "/";
    stmts.push(st(env, "INSERT INTO tokens (h, game, made) VALUES (?, ?, ?) ON CONFLICT (h) DO NOTHING", await keyHash(env, "tell", token), g.id, now));
    const page = site + "/" + g.lang + "/g/" + g.slug + "/", m = tellText(g, page, link, a.name, showNums(env));
    const gmail = "https://mail.google.com/mail/?authuser=" + encodeURIComponent(MAILER) + "&view=cm&fs=1&to=" + encodeURIComponent(a.email)
      + "&su=" + encodeURIComponent(m.subject) + "&body=" + encodeURIComponent(m.text);
    c.tell = { email: a.email, name: a.name || "", link, page, subject: m.subject, text: m.text, gmail, from: MAILER };
  }
  if (stmts.length) await env.DB.batch(stmts);
}

/* the waiting logo, for the card: a data: address (the queue's CSP allows data: pictures) */
export async function adminPic(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  const p = typeof b.game === "string" && b.game.length <= 40 ? await one(env, "SELECT type, data FROM pics WHERE game = ? AND state = 'wait'", b.game) : null;
  if (!p) return bad("nopic", 404);
  const bytes = bytesOf(p.data);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return json({ ok: true, data: "data:" + p.type + ";base64," + btoa(bin) });
}

/* POST /admin/how (22 Dec 2026): how a game plays, for its page (how.js howSave) */
export async function adminHow(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  if (who !== "admin") return bad("admin_only", 403);
  return howSave(env, b);
}
/* POST /admin/shots (chat Passport, 17 Dec 2026): each game's picture, as scripts/shots.mjs --send took it (shots.js shotsSave) */
export async function adminShots(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  return shotsSave(env, b, who);
}

/* POST /admin/icons (chat Look, 12 Dec 2026): each game's own icon, as scripts/icons.mjs --send fetched it (icons.js iconsSave) */
export async function adminIcons(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  return iconsSave(env, b, who);
}

export async function adminFrames(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  if (who !== "admin") return bad("admin_only", 403);
  if (!Array.isArray(b.games) || !b.games.length) return bad("games");
  if (b.games.length > IMPORT_MAX) return bad("big", 413);
  const skipped = [], items = [];
  b.games.forEach((x, i) => {
    const id = x && typeof x.id === "string" && /^[a-z0-9-]{1,40}$/.test(x.id) ? x.id : null;
    const f = x && x.result === "yes" ? 1 : x && x.result === "no" ? 0 : null;
    if (!id) { skipped.push({ i, e: "id" }); return; }
    if (f === null) { skipped.push({ i, e: "result" }); return; }
    items.push({ i, id, f, final: typeof x.final === "string" ? x.final.slice(0, 500) : "" });
  });
  const hosts = new Map();
  for (let j = 0; j < items.length; j += 80) {
    const part = items.slice(j, j + 80);
    for (const r of await all(env, `SELECT id, host FROM games WHERE status = 'listed' AND source NOT IN ('logicers', 'studio') AND id IN (${part.map(() => "?").join(",")})`, ...part.map((x) => x.id))) hosts.set(r.id, r.host);
  }
  const stmts = [];
  for (const x of items) {
    if (!hosts.has(x.id)) { skipped.push({ i: x.i, e: "nogame" }); continue; }
    let at = null;
    if (x.final) {
      const o = originOf(x.final);
      if (!/^https:\/\//.test(o)) { skipped.push({ i: x.i, e: "final" }); continue; }
      if (site(new URL(o).hostname) !== site(hosts.get(x.id))) { skipped.push({ i: x.i, e: "moved" }); continue; }     // another site is a move, not an answer
      at = o;
    }
    stmts.push(st(env, "UPDATE games SET frame = ?, frame_at = ? WHERE id = ? AND status = 'listed' AND source NOT IN ('logicers', 'studio')", x.f, at, x.id));
  }
  for (let j = 0; j < stmts.length; j += 90) await env.DB.batch(stmts.slice(j, j + 90));
  return json({ ok: true, set: stmts.length, skipped });
}

/* a game's topics, by address (chat Topics, 6 Dec 2026; claude/play-findability-6dec.md). skipped e: url (not an address), lang, tags
   (not a list, or more than TOPIC_MAX), tag (not in the vocabulary; with the tag), twice (the same game twice in one call), nogame (no
   game of the makers' at that address in that language). A game's DELETE and its INSERTs go in one batch, so a game is never half set. */
export async function adminTags(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  if (who !== "admin") return bad("admin_only", 403);
  if (!Array.isArray(b.games) || !b.games.length) return bad("games");
  if (b.games.length > IMPORT_MAX) return bad("big", 413);
  const skipped = [], items = [], seen = new Set();
  b.games.forEach((x, i) => {
    if (!x || typeof x !== "object") { skipped.push({ i, e: "url" }); return; }
    const u = linkOk(x.url), lang = x.lang === undefined ? "en" : x.lang;
    if (!u) { skipped.push({ i, e: "url" }); return; }
    if (!isLang(lang)) { skipped.push({ i, e: "lang" }); return; }
    if (!Array.isArray(x.tags) || x.tags.length > TOPIC_MAX) { skipped.push({ i, e: "tags" }); return; }
    const bad1 = x.tags.find((t) => !isTopic(t));
    if (bad1 !== undefined) { skipped.push({ i, e: "tag", tag: String(bad1).slice(0, 40) }); return; }
    const k = lang + " " + norm(u);
    if (seen.has(k)) { skipped.push({ i, e: "twice" }); return; }
    seen.add(k);
    items.push({ i, lang, norm: norm(u), tags: [...new Set(x.tags)] });
  });
  const ids = new Map();
  for (const lang of [...new Set(items.map((x) => x.lang))]) {
    const norms = items.filter((x) => x.lang === lang).map((x) => x.norm);
    for (let j = 0; j < norms.length; j += 90) {
      const part = norms.slice(j, j + 90);
      for (const r of await all(env, `SELECT id, norm FROM games WHERE lang = ? AND source <> 'logicers' AND norm IN (${part.map(() => "?").join(",")})`, lang, ...part)) ids.set(lang + " " + r.norm, r.id);
    }
  }
  let set = 0, rows = 0, stmts = [];
  for (const x of items) {
    const id = ids.get(x.lang + " " + x.norm);
    if (!id) { skipped.push({ i: x.i, e: "nogame" }); continue; }
    if (stmts.length + 1 + x.tags.length > 90) { await env.DB.batch(stmts); stmts = []; }
    stmts.push(st(env, "DELETE FROM tags WHERE game = ?", id));
    for (const t of x.tags) stmts.push(st(env, "INSERT INTO tags (game, tag) VALUES (?, ?)", id, t));
    set++; rows += x.tags.length;
  }
  if (stmts.length) await env.DB.batch(stmts);
  skipped.sort((p, q) => p.i - q.i);
  return json({ ok: true, set, tags: rows, skipped });
}

export async function adminImport(env, req, b) {
  const who = await role(env, req, b);
  if (who instanceof Response) return who;
  if (who !== "admin") return bad("admin_only", 403);
  if (!Array.isArray(b.games) || !b.games.length) return bad("games");
  if (b.games.length > IMPORT_MAX) return bad("big", 413);
  const now = clock(), skipped = [], seen = new Set();
  const items = [];
  b.games.forEach((x, i) => {
    if (!x || typeof x !== "object") { skipped.push({ i, e: "game" }); return; }
    const u = linkOk(x.url);
    if (!u) { skipped.push({ i, e: "url" }); return; }
    if (!isLang(x.lang)) { skipped.push({ i, e: "lang" }); return; }
    if (!KINDS.includes(x.kind)) { skipped.push({ i, e: "kind" }); return; }
    const name = cleanText(x.name, 1, 80), line = cleanText(x.line, 1, 60), maker = cleanText(x.maker, 0, 80);
    if (name === null) { skipped.push({ i, e: "name" }); return; }
    if (line === null) { skipped.push({ i, e: "line" }); return; }
    if (maker === null) { skipped.push({ i, e: "maker" }); return; }
    const daily = dailyOf(x.daily);                                        // chat Beyond: 1, 0, or none (taken as 1)
    if (daily === undefined) { skipped.push({ i, e: "daily" }); return; }
    const n = norm(u), k = x.lang + " " + n;
    if (seen.has(k)) { skipped.push({ i, e: "twice" }); return; }
    seen.add(k);
    const t = typeof x.checked === "string" && /^\d{4}-\d{2}-\d{2}/.test(x.checked) ? Date.parse(x.checked.slice(0, 10) + "T12:00:00Z") : NaN;
    items.push({ i, url: u.href, host: u.hostname.replace(/^www\./, ""), norm: n, lang: x.lang, kind: x.kind, name, line, maker, daily,
      listed_at: Number.isFinite(t) && t <= now ? t : now });
  });
  const have = new Map();
  for (const lang of [...new Set(items.map((x) => x.lang))]) {
    for (const r of await all(env, "SELECT id, norm, source, slug, maker_id FROM games WHERE lang = ?", lang)) have.set(lang + " " + r.norm, r);
  }
  const taken = new Map();
  const slugIn = (lang, name, host, id) => {
    if (!taken.has(lang)) taken.set(lang, new Set([...have.entries()].filter(([k, r]) => k.startsWith(lang + " ") && r.slug).map(([, r]) => r.slug)));
    const t = taken.get(lang);
    const base = (slugify(name) || slugify(host.split(".").slice(0, -1).join(" ")) || id).slice(0, 48).replace(/-+$/, "") || id;
    let s = base;
    for (let j = 2; t.has(s); j++) s = base + "-" + j;
    t.add(s);
    return s;
  };
  const stmts = [];
  let added = 0, updated = 0;
  for (const x of items) {
    const h = have.get(x.lang + " " + x.norm);
    if (h) {
      if (h.source !== "seed") { skipped.push({ i: x.i, e: "here" }); continue; }
      if (h.maker_id) { skipped.push({ i: x.i, e: "claimed" }); continue; }   // its words are the maker's now (chat J)
      stmts.push(st(env, "UPDATE games SET name = ?, kind = ?, line = ?, maker = ?, daily = COALESCE(?, daily) WHERE id = ?", x.name, x.kind, x.line, x.maker, x.daily, h.id));
      updated++;
      continue;
    }
    const id = newId();
    stmts.push(st(env, `INSERT INTO games (id, slug, lang, name, url, norm, host, kind, line, maker, status, source, made, listed_at, new_until, daily)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'listed', 'seed', ?, ?, NULL, ?)`,
      id, slugIn(x.lang, x.name, x.host, id), x.lang, x.name, x.url, x.norm, x.host, x.kind, x.line, x.maker, now, x.listed_at, x.daily === 0 ? 0 : 1));
    added++;
  }
  if (stmts.length) {
    stmts.push(st(env, `INSERT INTO queue (kind, game, text, made, done, "by") VALUES ('act', NULL, ?, ?, ?, 'admin')`, "import: " + added + " added, " + updated + " updated", now, now));
    await env.DB.batch(stmts);
  }
  const opened = await openLangs(env);
  skipped.sort((a, b) => a.i - b.i);
  return json({ ok: true, added, updated, skipped, opened });
}
