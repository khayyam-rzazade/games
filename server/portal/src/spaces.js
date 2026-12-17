/* Play Logicers — Lists (chat Lists, 7 Dec 2026; claude/play-lists-6dec.md). On the page the word is List; in the code and the
   addresses it is "space": /s/<code>/, the tables spaces, spaces_members, spaces_marks, the words sp.*. The contract (every call,
   its body, its answer, its error keys and limits) is README.md, "Lists"; the pages are src/space_pages.js (chat Look redraws them).

   A list is a named set of up to SP.games games (any language, the maker's order) at its own link, made by anyone with no sign-in.
     The code       10 letters and digits drawn here (the rooms' alphabet: no 0 1 i l o u, so a code read out loud is not misheard).
                    The link is the permission to see it; the page is noindex unless Khayyam features it.
     The key        drawn on the device when the list is made (SP_SECRET), sent once with the make call; kept only as its keyed hash
                    (HMAC-SHA256 with PORTAL_KEY of "sp-key|<code>|<key>", as makers.key_hash is kept). It edits, deletes, turns
                    joining on or off and removes a member. A wrong key changes nothing, and 20 wrong keys in ten minutes from
                    one address brake (spkey). The device keeps the keys of the lists it made; the make sheet shows the edit link
                    once (/s/<code>/#k=<key>: the part after # never reaches the server).
     Joining        on by default: a name (1-SP.member characters, no two alike in a list once folded, the rooms' name rule, Play's
                    blocklist in the list's language, no link) and a random token drawn on the device (SP_SECRET), kept as its keyed
                    hash ("sp-tok|<code>|<tok>"); the member's public id is 8 letters drawn here. At most SP.members members.
     Played         /api/hit carries the device's memberships (sp: [[code, tok], ...]) and its own day: a list the device is a
                    member of and that holds the game gets (member, game, day), the device's day taken only within one day of
                    UTC's; the first mark of a day stands.
     Result         behind SPACE_RESULTS ("0" at the start: none taken, none shown): a member may paste what the game gave (up to
                    SP.result characters; links taken out; no @, no 7 digits in a row, the blocklist). Other members see it only
                    once they have played that game that day.
     Kept           marks and results for this month and the last (UTC); a member who leaves goes at once with its marks; the key
                    deletes the list whole; a list nobody opened (its page, its embed or GET /api/sp/<code>) for SP.idleDays days
                    is deleted by the nightly tidy (cron.js).
     Safety         every name, line, member name and result: the length, no link, Play's blocklist; shown as text only. A new
                    list, and an edit of its words, is live at once and writes one card to the queue (kind "space", game
                    "sp:<code>", filter Lists); Report writes one too (one open at a time). Khayyam hides (410, "Nothing here."),
                    shows, features (indexed, in its language's sitemap, on its language's page) or deletes. No email, no address
                    kept: the brakes as Play's others (util.js BRAKE sp*), SP.perAddress lists a day from one address (nets),
                    SP.perDay a day over everyone (caps). */
import { json, bad, clock, utcDay, dayAdd, DAY, brake, spent, mac, same, hashReady, cleanText, netHash, ring, isRobot } from "./util.js";
import { one, all, run, st, rowsOf, KINDS, capOk, queueRow, netStmt, changed, insideOf, insideFirst, isDaily, picUrl, lgLogo } from "./db.js";
import { isLang, LANG } from "./langs.js";
import { blockText } from "./check.js";
import { CSP_PUBLIC } from "./pages.js";
import { qrSvg } from "./qr.js";
import { pageSpace, pageSpaceEmbed, pageEmbedGone } from "./space_pages.js";

export const SP = {
  games: 40, members: 300, name: 40, line: 60, maker: 30, member: 20, result: 300, resultLines: 15,
  perAddress: 50, perDay: 2000, joinsPerAddress: 600, reportsPerDay: 2000, hitMax: 20, fewMax: 20, coins: 4,
  featuredMax: 12, idleDays: 365, streakDays: 62, page: 20,
};
export const SP_ALPHA = "23456789abcdefghjkmnpqrstvwxyz";
export const SP_CODE = /^[23456789abcdefghjkmnpqrstvwxyz]{10}$/;
/* a list's key and a member's token: 32 characters of base64url (24 random bytes), drawn on the device */
export const SP_SECRET = /^[A-Za-z0-9_-]{32}$/;
const MID = /^[23456789abcdefghjkmnpqrstvwxyz]{8}$/;
const GAME = /^[a-z0-9-]{1,40}$/;
/* the 12 words of Lists (outside the page set: a language without them shows English), in en.json's order, with the most
   characters each may have in any language (the words chats Wl1-Wl3; test_sp_pages.mjs holds every file to them) */
export const SP_WORDS = ["sp.lists", "sp.new", "sp.name", "sp.join", "sp.leave", "sp.share", "sp.delete", "sp.embed", "sp.keep", "sp.taken", "sp.full", "sp.paste"];
export const SP_WORD_MAX = { "sp.lists": 12, "sp.new": 16, "sp.name": 24, "sp.join": 12, "sp.leave": 12, "sp.share": 12, "sp.delete": 12,
  "sp.embed": 14, "sp.keep": 60, "sp.taken": 30, "sp.full": 20, "sp.paste": 28 };
export const resultsOn = (env) => String((env && env.SPACE_RESULTS) || "") === "1";
const siteOf = (env) => String((env && env.SITE) || "https://play.logicers.com").replace(/\/+$/, "");

function draw(n) {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  let s = "";
  for (const x of b) s += SP_ALPHA[x % SP_ALPHA.length];   // 256 = 8 x 30 + 16: the first 16 letters a hair likelier; 49 bits either way
  return s;
}
export const newCode = () => draw(10);
const keyOf = (env, code, key) => mac(env, "sp-key|" + code + "|" + key);
const tokOf = (env, code, tok) => mac(env, "sp-tok|" + code + "|" + tok);

/* ---- the words people write ---- */
const TLD = "com|net|org|info|biz|io|co|me|app|dev|ai|gg|tv|ly|to|xyz|site|online|club|shop|store|live|link|top|page|fun|pro|vip|win|bet|xxx|mobi|ws|cc|tk|ml|ga|cf|gq|ru|su|by|kz|ua|az|tr|de|fr|es|it|nl|pl|pt|br|uk|eu|us|ca|au|in|jp|cn|kr|ir|рф|онлайн";
const DOMAIN = "(?<![\\p{L}\\p{N}_-])[\\p{L}\\p{N}](?:[\\p{L}\\p{N}-]*[\\p{L}\\p{N}])?(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{N}-]*[\\p{L}\\p{N}])?)*\\.(?:" + TLD + ")(?![\\p{L}\\p{N}_-])";
const LINK = new RegExp("[a-z][a-z0-9+.-]*:\\/\\/|(?<![\\p{L}\\p{N}])www\\d{0,3}\\.|" + DOMAIN, "iu");
const LINK_ALL = new RegExp("[a-z][a-z0-9+.-]*:\\/\\/\\S*|(?<![\\p{L}\\p{N}])www\\d{0,3}\\.\\S*|" + DOMAIN + "(?:[/?#]\\S*)?", "giu");
export const hasLink = (s) => LINK.test(String(s || ""));
/* the rooms' name rule (server/rooms/worker.js nameOk), so one name fits everywhere */
const NAME_BAD = /[\u0000-\u001F\u007F<>&=#?\/\\"`|{}\[\]^~\u200B-\u200F\u2028\u2029]/;
export const foldName = (s) => String(s || "").normalize("NFKC").toLowerCase().replace(/\s+/g, "");
/* one field of a list: { v } | { e, field } (e: field, link, words) */
function textOf(x, min, max, lang, field) {
  const s = cleanText(x, min, max);
  if (s === null) return { e: "field", field };
  if (s && hasLink(s)) return { e: "link", field };
  if (s && blockText(s, lang)) return { e: "words", field };
  return { v: s };
}
export function memberName(x, lang) {
  const s = cleanText(x, 1, SP.member);
  if (s === null || NAME_BAD.test(s) || !/[^\s'.\-]/.test(s)) return { e: "field", field: "name" };
  if (hasLink(s)) return { e: "link", field: "name" };
  if (blockText(s, lang)) return { e: "words", field: "name" };
  return { v: s };
}
/* a pasted result: its lines kept (a grid of squares is a result), the links taken out (a game's share text often ends with its
   address), then at most SP.result characters and SP.resultLines lines, no @, no 7 digits in a row, the blocklist.
   o (chat Score, 16 Dec 2026; results.js): { chars, lines, quiet }: other limits, and with quiet nothing is refused for its words, as
   nothing of the text is kept or shown: marks that steer a line are taken out instead */
const STEER = /[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/;
export function resultOf(x, lang, o) {
  const chars = (o && o.chars) || SP.result, most = (o && o.lines) || SP.resultLines, quiet = !!(o && o.quiet);
  if (typeof x !== "string" || x.length > chars * 8) return { e: "field", field: "text" };
  let s = x.normalize("NFC").replace(/\r\n?/g, "\n").replace(/[\u200B\uFEFF]/g, "").replace(/\t/g, " ");
  if (quiet) s = s.replace(new RegExp(STEER.source, "g"), "");
  else if (STEER.test(s)) return { e: "field", field: "text" };
  s = s.replace(LINK_ALL, "").split("\n").map((l) => l.replace(/[^\S\n]+/g, " ").trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
  if (!s || [...s].length > chars || s.split("\n").length > most) return { e: "field", field: "text" };
  if (quiet) return { v: s };
  if (/[@\uFF20]/.test(s) || /\p{Nd}{7}/u.test(s)) return { e: "words", field: "text" };
  if (hasLink(s)) return { e: "link", field: "text" };
  if (blockText(s, lang)) return { e: "words", field: "text" };
  return { v: s };
}
/* the device's own day ("YYYY-MM-DD"), taken only within one day of UTC's (the rooms' rule); none given: UTC's; else null */
export function dayOf(x) {
  const t = utcDay();
  if (x === undefined || x === null || x === "") return t;
  if (typeof x !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(x)) return null;
  const ms = Date.parse(x + "T00:00:00Z");
  if (!isFinite(ms) || new Date(ms).toISOString().slice(0, 10) !== x) return null;
  return Math.abs(ms - Date.parse(t + "T00:00:00Z")) <= DAY ? x : null;
}

/* ---- reading a list ---- */
export const gamesIn = (s) => { try { const a = JSON.parse(s.games); return Array.isArray(a) ? a.filter((x) => typeof x === "string" && GAME.test(x)) : []; } catch (e) { return []; } };
const load = (env, code) => (typeof code === "string" && SP_CODE.test(code) ? one(env, "SELECT * FROM spaces WHERE code = ?", code) : null);
/* the list of a call -> { s } | { r: the answer }. An unknown code is counted against the asker (spmiss: 600 an hour from one
   address, then busy), as the rooms brake code guessing; o.hidden: a hidden list may still be left or deleted */
async function find(env, req, code, o) {
  if (spent("spmiss", req)) return { r: bad("busy", 429) };
  const s = await load(env, code);
  if (!s) { brake("spmiss", req); return { r: bad("gone", 404) }; }
  if (s.state === "hidden" && !(o && o.hidden)) return { r: bad("hidden", 410) };
  return { s };
}
async function keyOk(env, req, s, key) {
  if (typeof key === "string" && SP_SECRET.test(key) && same(await keyOf(env, s.code, key), s.key_hash)) return true;
  brake("spkey", req);
  return false;
}
async function memberOf(env, s, tok) {
  if (typeof tok !== "string" || !SP_SECRET.test(tok)) return null;
  return one(env, "SELECT id, name FROM spaces_members WHERE space = ? AND tok = ?", s.code, await tokOf(env, s.code, tok));
}
/* opened today: the day kept (at most one write a list and day); a list nobody opens for SP.idleDays goes */
const opened = (env, s) => (s.opened < utcDay() ? run(env, "UPDATE spaces SET opened = ? WHERE code = ? AND opened < ?", utcDay(), s.code, utcDay()) : null);

/* the listed games among ids, in the order of ids (a game taken off the list stays in the list's own order, and shows again
   when it is listed again); 90 ids a query (D1 binds at most 100 parameters: GET /api/sp/few asks for up to 160) */
export async function gamesOf(env, ids) {
  if (!ids.length) return [];
  const m = new Map();
  for (let i = 0; i < ids.length; i += 90) {
    const part = ids.slice(i, i + 90);
    for (const g of await all(env, `SELECT id, slug, lang, name, kind, url, pic, status, source, frame, frame_off, daily, new_until, listed_at, hits
       FROM games WHERE status = 'listed' AND id IN (${part.map(() => "?").join(",")})`, ...part)) m.set(g.id, g);
  }
  return ids.map((id) => m.get(id)).filter(Boolean);
}
/* a game as the list's page and the API give it */
export function shapeGame(site, g) {
  const lg = g.source === "logicers";
  return { id: g.id, slug: lg ? null : g.slug, lang: g.lang, name: g.name, kind: KINDS.includes(g.kind) ? g.kind : "other", url: g.url,
    page: lg || !g.slug ? null : site + "/" + g.lang + "/g/" + g.slug + "/", ring: ring(g.id), pic: lg ? null : picUrl(g), logo: lg ? lgLogo(g) : null,
    inside: insideOf(g), daily: isDaily(g) ? 1 : 0, logicers: lg };
}
/* the run (Play on the list's page): the list's listed games, each with where it opens: its inside page where it plays inside Play
   (the inside page offers Next game), else its own site in a new tab while the run waits. The device leaves out the games it played
   today (portal.js runNext over this list). The playlist (chat Playlist, 8 Dec 2026): the games that play inside Play first, then the
   others, each part in the maker's order (db.js insideFirst); each game carries its name and coin (kind, ring colour, logo), so the
   inside page can show the rest of the list beside the game without asking the server. */
export const runOf = (games) => insideFirst(games).map((g) => {
  const lg = g.source === "logicers";
  return { id: g.id, url: g.url, inside: insideOf(g) || "", lang: g.lang, name: g.name, kind: KINDS.includes(g.kind) ? g.kind : "other",
    ring: ring(g.id), pic: lg ? "" : picUrl(g) || "", logo: lg ? lgLogo(g) || "" : "" };
});
/* a list as GET /api/sp/<code> gives it */
function view(env, s, games, members) {
  const site = siteOf(env);
  return { code: s.code, name: s.name, line: s.line, maker: s.maker, lang: s.lang, join: s.joins ? 1 : 0, members, featured: s.featured ? 1 : 0,
    results: resultsOn(env) ? 1 : 0, page: site + "/s/" + s.code + "/", games: games.map((g) => shapeGame(site, g)), run: runOf(games) };
}
/* the HTML to put a list on another site: the frame and a plain link under it (the name escaped: it is a person's words) */
export function embedCode(site, s) {
  const e = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const u = site + "/s/" + s.code + "/";
  return `<iframe src="${u}embed/" title="${e(s.name)}" width="360" height="280" loading="lazy" style="border:0;max-width:100%"></iframe>\n<p><a href="${u}">${e(s.name)}</a></p>`;
}

/* ---- the fields of make and edit -> { set } | { e, field, game? } ---- */
/* kept: the games already in the list (Edit). Chat Playlist, 8 Dec 2026 (Khayyam: "only games that can be played within the Play may
   be added, not others"): a game comes into a list only where it plays inside Play (db.js insideOf); one already in it stays, even
   if its site has since stopped allowing it (the run puts it last) */
async function fieldsOf(env, b, lang, fresh, kept) {
  const set = {};
  if (fresh || b.name !== undefined) { const r = textOf(b.name, 1, SP.name, lang, "name"); if (r.e) return r; set.name = r.v; }
  if (b.line !== undefined) { const r = textOf(b.line, 0, SP.line, lang, "line"); if (r.e) return r; set.line = r.v; }
  if (b.maker !== undefined) { const r = textOf(b.maker, 0, SP.maker, lang, "maker"); if (r.e) return r; set.maker = r.v; }
  if (b.join !== undefined) {
    if (![0, 1, true, false, "0", "1"].includes(b.join)) return { e: "field", field: "join" };
    set.joins = b.join === 1 || b.join === true || b.join === "1" ? 1 : 0;
  }
  if (fresh || b.games !== undefined) {
    if (!Array.isArray(b.games) || b.games.length > SP.games * 2) return { e: "field", field: "games" };
    const ids = [...new Set(b.games)];
    if (ids.length < 1 || ids.some((x) => typeof x !== "string" || !GAME.test(x))) return { e: "field", field: "games" };
    if (ids.length > SP.games) return { e: "full", field: "games" };
    const keep = new Set(kept || []);
    const have = new Set((await gamesOf(env, ids)).filter((g) => insideOf(g) || keep.has(g.id)).map((g) => g.id));
    const miss = ids.find((x) => !have.has(x));
    if (miss) return { e: "nogame", field: "games", game: miss };
    set.games = JSON.stringify(ids);
  }
  return { set };
}
const refuse = (f) => bad(f.e, f.e === "full" ? 409 : 400, Object.assign({ field: f.field }, f.game ? { game: f.game } : {}));
const card = (env, code, text) => queueRow(env, "space", "sp:" + code, text);
const words = (s) => [s.name, s.line, s.maker].filter(Boolean).join(" | ");

/* ---- the calls (POST, JSON; index.js lets in the portal's own Origin only) ---- */
/* POST /api/sp/make { key, lang, name, games, line?, maker?, join? } -> { code, page } */
export async function spMake(env, req, b) {
  if (!hashReady(env)) return bad("server", 503);
  if (!brake("spmake", req)) return bad("busy", 429);
  if (typeof b.key !== "string" || !SP_SECRET.test(b.key)) return bad("field", 400, { field: "key" });
  if (!isLang(b.lang)) return bad("field", 400, { field: "lang" });
  const f = await fieldsOf(env, b, b.lang, true);
  if (f.e) return refuse(f);
  if (!changed(await netStmt(env, await netHash(env, req, utcDay(), "sp-make"), SP.perAddress).run())) return bad("busy", 429);
  if (!(await capOk(env, "spmake", SP.perDay))) return bad("busy", 429);
  const now = clock(), x = Object.assign({ line: "", maker: "", joins: 1 }, f.set);
  for (let i = 0; i < 4; i++) {
    const code = newCode();
    try {
      await env.DB.batch([
        st(env, `INSERT INTO spaces (code, name, line, maker, lang, games, key_hash, joins, state, featured, made, edited, opened)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'live', 0, ?, NULL, ?)`, code, x.name, x.line, x.maker, b.lang, x.games, await keyOf(env, code, b.key), x.joins, now, utcDay(now)),
        card(env, code, "made: " + words(x)),
      ]);
      return json({ ok: true, code, page: siteOf(env) + "/s/" + code + "/" });
    } catch (e) { if (!/UNIQUE|constraint/i.test(String(e && e.message))) throw e; }    // a code drawn twice: draw again
  }
  return bad("server", 500);
}

/* POST /api/sp/edit { code, key, name?, line?, maker?, games?, join? } -> {} ; a change of its words writes a card */
export async function spEdit(env, req, b) {
  if (spent("spkey", req) || !brake("spedit", req)) return bad("busy", 429);
  const o = await find(env, req, b.code);
  if (o.r) return o.r;
  if (!(await keyOk(env, req, o.s, b.key))) return bad("key", 403);
  const f = await fieldsOf(env, b, o.s.lang, false, gamesIn(o.s));
  if (f.e) return refuse(f);
  const keys = Object.keys(f.set).filter((k) => f.set[k] !== o.s[k]);
  if (!keys.length) return json({ ok: true });
  const stmts = [st(env, `UPDATE spaces SET ${keys.map((k) => k + " = ?").join(", ")}, edited = ? WHERE code = ?`, ...keys.map((k) => f.set[k]), clock(), o.s.code)];
  if (keys.some((k) => k === "name" || k === "line" || k === "maker")) stmts.push(card(env, o.s.code, "edited: " + words(Object.assign({}, o.s, f.set))));
  await env.DB.batch(stmts);
  return json({ ok: true });
}

/* POST /api/sp/add { code, key, game } -> { n } : one game at the end (the tiles' and the game page's control) */
export async function spAdd(env, req, b) {
  if (spent("spkey", req) || !brake("spedit", req)) return bad("busy", 429);
  const o = await find(env, req, b.code);
  if (o.r) return o.r;
  if (!(await keyOk(env, req, o.s, b.key))) return bad("key", 403);
  if (typeof b.game !== "string" || !GAME.test(b.game)) return bad("field", 400, { field: "game" });
  const ids = gamesIn(o.s);
  if (ids.includes(b.game)) return json({ ok: true, n: ids.length });
  if (ids.length >= SP.games) return bad("full", 409, { field: "games" });
  if (!(await gamesOf(env, [b.game])).some((g) => insideOf(g))) return bad("nogame", 400, { field: "games", game: b.game });   // only a game that plays inside Play (chat Playlist)
  ids.push(b.game);
  await run(env, "UPDATE spaces SET games = ?, edited = ? WHERE code = ?", JSON.stringify(ids), clock(), o.s.code);
  return json({ ok: true, n: ids.length });
}

/* everything of a list, at once */
export function deleteStmts(env, code, by) {
  return [st(env, "DELETE FROM spaces_marks WHERE space = ?", code), st(env, "DELETE FROM spaces_members WHERE space = ?", code),
    st(env, "DELETE FROM spaces WHERE code = ?", code), st(env, "DELETE FROM queue WHERE game = ?", "sp:" + code),
    st(env, `INSERT INTO queue (kind, game, text, made, done, "by") VALUES ('act', NULL, ?, ?, ?, ?)`, "delete list " + code, clock(), clock(), by)];
}
/* POST /api/sp/delete { code, key } -> {} (a hidden list too) */
export async function spDelete(env, req, b) {
  if (spent("spkey", req) || !brake("spedit", req)) return bad("busy", 429);
  const o = await find(env, req, b.code, { hidden: true });
  if (o.r) return o.r;
  if (!(await keyOk(env, req, o.s, b.key))) return bad("key", 403);
  await env.DB.batch(deleteStmts(env, o.s.code, "key"));
  return json({ ok: true });
}

/* POST /api/sp/join { code, tok, name } -> { member, name } ; the same token again: its name changes (if free) */
export async function spJoin(env, req, b) {
  if (!hashReady(env)) return bad("server", 503);
  if (!brake("spjoin", req)) return bad("busy", 429);
  const o = await find(env, req, b.code);
  if (o.r) return o.r;
  const s = o.s;
  if (!s.joins) return bad("nojoin", 403);
  if (typeof b.tok !== "string" || !SP_SECRET.test(b.tok)) return bad("field", 400, { field: "tok" });
  const nm = memberName(b.name, s.lang);
  if (nm.e) return refuse(nm);
  const tok = await tokOf(env, s.code, b.tok), me = await one(env, "SELECT id, name FROM spaces_members WHERE space = ? AND tok = ?", s.code, tok);
  try {
    if (me) {
      if (me.name !== nm.v) await run(env, "UPDATE spaces_members SET name = ?, folded = ? WHERE space = ? AND id = ?", nm.v, foldName(nm.v), s.code, me.id);
      return json({ ok: true, member: me.id, name: nm.v });
    }
    if (!changed(await netStmt(env, await netHash(env, req, utcDay(), "sp-join"), SP.joinsPerAddress).run())) return bad("busy", 429);
    for (let i = 0; i < 4; i++) {
      const id = draw(8);
      try {
        const r = await run(env, `INSERT INTO spaces_members (space, id, tok, name, folded, joined) SELECT ?, ?, ?, ?, ?, ?
           WHERE (SELECT COUNT(*) FROM spaces_members WHERE space = ?) < ?`, s.code, id, tok, nm.v, foldName(nm.v), clock(), s.code, SP.members);
        if (!changed(r)) return bad("full", 409);
        return json({ ok: true, member: id, name: nm.v });
      } catch (e) {
        if (!/UNIQUE|constraint/i.test(String(e && e.message))) throw e;
        if (await one(env, "SELECT 1 AS k FROM spaces_members WHERE space = ? AND folded = ?", s.code, foldName(nm.v))) throw e;   // the name: taken
      }
    }
    return bad("server", 500);
  } catch (e) {
    if (/UNIQUE|constraint/i.test(String(e && e.message))) return bad("taken", 409, { field: "name" });
    throw e;
  }
}
const dropMember = (env, code, id) => env.DB.batch([st(env, "DELETE FROM spaces_marks WHERE space = ? AND member = ?", code, id),
  st(env, "DELETE FROM spaces_members WHERE space = ? AND id = ?", code, id)]);
/* POST /api/sp/leave { code, tok } -> {} : the member and its marks, at once (a hidden list too) */
export async function spLeave(env, req, b) {
  if (!brake("sp", req)) return bad("busy", 429);
  const o = await find(env, req, b.code, { hidden: true });
  if (o.r) return o.r;
  const me = await memberOf(env, o.s, b.tok);
  if (!me) return bad("nomember", 403);
  await dropMember(env, o.s.code, me.id);
  return json({ ok: true });
}
/* POST /api/sp/kick { code, key, member } -> {} : the key removes a member and its marks */
export async function spKick(env, req, b) {
  if (spent("spkey", req) || !brake("spedit", req)) return bad("busy", 429);
  const o = await find(env, req, b.code);
  if (o.r) return o.r;
  if (!(await keyOk(env, req, o.s, b.key))) return bad("key", 403);
  if (typeof b.member !== "string" || !MID.test(b.member)) return bad("field", 400, { field: "member" });
  await dropMember(env, o.s.code, b.member);
  return json({ ok: true });
}

/* who asks: a member (tok) or the key -> { me, owner } | { r } */
async function asker(env, req, s, b) {
  if (b.tok !== undefined) { const me = await memberOf(env, s, b.tok); if (me) return { me, owner: false }; }
  if (b.key !== undefined) {
    if (spent("spkey", req)) return { r: bad("busy", 429) };
    if (await keyOk(env, req, s, b.key)) return { me: null, owner: true };
    return { r: bad("key", 403) };
  }
  return { r: bad("nomember", 403) };
}
/* days in a row ending on day (or the day before, while today is still to play), from a set of days */
function streakOf(days, day) {
  let d = days.has(day) ? day : dayAdd(day, -1), n = 0;
  while (days.has(d) && n < SP.streakDays + 2) { n++; d = dayAdd(d, -1); }
  return n;
}
/* POST /api/sp/table { code, tok? | key?, day? } -> { day, me, games, members: [{ id, name, you, n, ticks, streak }] }:
   a member, or the key; me first, then by the day's count, then the days in a row, then the name */
export async function spTable(env, req, b) {
  if (!brake("sp", req)) return bad("busy", 429);
  const o = await find(env, req, b.code);
  if (o.r) return o.r;
  const a = await asker(env, req, o.s, b);
  if (a.r) return a.r;
  const day = dayOf(b.day);
  if (!day) return bad("field", 400, { field: "day" });
  const [members, ticks, days] = (await env.DB.batch([
    st(env, "SELECT id, name, joined FROM spaces_members WHERE space = ?", o.s.code),
    st(env, "SELECT member, game FROM spaces_marks WHERE space = ? AND day = ?", o.s.code, day),
    st(env, "SELECT member, day FROM spaces_marks WHERE space = ? AND day >= ? AND day <= ? GROUP BY member, day", o.s.code, dayAdd(day, -SP.streakDays), day),
  ])).map(rowsOf);
  const shown = new Set((await gamesOf(env, gamesIn(o.s))).map((g) => g.id));
  const t = {}, d = {};
  for (const r of ticks) if (shown.has(r.game)) (t[r.member] = t[r.member] || []).push(r.game);
  for (const r of days) (d[r.member] = d[r.member] || new Set()).add(r.day);
  const me = a.me ? a.me.id : null;
  const list = members.map((m) => ({ id: m.id, name: m.name, you: m.id === me, n: (t[m.id] || []).length, ticks: t[m.id] || [], streak: streakOf(d[m.id] || new Set(), day) }))
    .sort((x, y) => (y.you ? 1 : 0) - (x.you ? 1 : 0) || y.n - x.n || y.streak - x.streak || x.name.localeCompare(y.name) || (x.id < y.id ? -1 : 1));
  return json({ ok: true, day, me, games: [...shown], members: list });
}
/* POST /api/sp/member { code, tok? | key?, member, day? } -> { member: { id, name }, ticks, results }: one member's games of the
   day and, behind SPACE_RESULTS and for a member asking, the results of the games the asker has played that day (its own: all) */
export async function spMember(env, req, b) {
  if (!brake("sp", req)) return bad("busy", 429);
  const o = await find(env, req, b.code);
  if (o.r) return o.r;
  const a = await asker(env, req, o.s, b);
  if (a.r) return a.r;
  const day = dayOf(b.day);
  if (!day) return bad("field", 400, { field: "day" });
  if (typeof b.member !== "string" || !MID.test(b.member)) return bad("field", 400, { field: "member" });
  const [who, marks, mine] = (await env.DB.batch([
    st(env, "SELECT id, name FROM spaces_members WHERE space = ? AND id = ?", o.s.code, b.member),
    st(env, "SELECT game, result FROM spaces_marks WHERE space = ? AND member = ? AND day = ?", o.s.code, b.member, day),
    st(env, "SELECT game FROM spaces_marks WHERE space = ? AND member = ? AND day = ?", o.s.code, a.me ? a.me.id : "", day),
  ])).map(rowsOf);
  if (!who.length) return bad("nomember", 404);
  const shown = new Set((await gamesOf(env, gamesIn(o.s))).map((g) => g.id)), played = new Set(mine.map((r) => r.game)), results = {};
  if (resultsOn(env) && a.me) for (const r of marks) if (r.result && shown.has(r.game) && (b.member === a.me.id || played.has(r.game))) results[r.game] = r.result;
  return json({ ok: true, day, member: who[0], ticks: marks.map((r) => r.game).filter((g) => shown.has(g)), results });
}
/* POST /api/sp/result { code, tok, game, text, day? } -> {} : behind SPACE_RESULTS; a member's result for a game of the list on
   its day (the mark too, if the play was not counted here); pasted again, it replaces its own; text "" takes it off */
export async function spResult(env, req, b) {
  if (!resultsOn(env)) return bad("noresults", 404);
  if (!brake("sp", req)) return bad("busy", 429);
  const o = await find(env, req, b.code);
  if (o.r) return o.r;
  const me = await memberOf(env, o.s, b.tok);
  if (!me) return bad("nomember", 403);
  const day = dayOf(b.day);
  if (!day) return bad("field", 400, { field: "day" });
  if (typeof b.game !== "string" || !gamesIn(o.s).includes(b.game) || !(await gamesOf(env, [b.game])).length) return bad("nogame", 400, { field: "game" });
  if (b.text === "") { await run(env, "UPDATE spaces_marks SET result = NULL WHERE space = ? AND member = ? AND game = ? AND day = ?", o.s.code, me.id, b.game, day); return json({ ok: true }); }
  const r = resultOf(b.text, o.s.lang);
  if (r.e) return refuse(r);
  await run(env, `INSERT INTO spaces_marks (space, member, game, day, made, result) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(space, member, game, day) DO UPDATE SET result = excluded.result`, o.s.code, me.id, b.game, day, clock(), r.v);
  return json({ ok: true });
}
/* POST /api/sp/report { code } -> {} : one card for Khayyam (one open at a time a list) */
export async function spReport(env, req, b) {
  if (!brake("spreport", req)) return bad("busy", 429);
  const o = await find(env, req, b.code);
  if (o.r) return o.r;
  if (await one(env, "SELECT 1 AS k FROM queue WHERE game = ? AND kind = 'space' AND done = 0 AND text = 'report'", "sp:" + o.s.code)) return json({ ok: true });
  if (!(await capOk(env, "spreport", SP.reportsPerDay))) return json({ ok: true });
  await card(env, o.s.code, "report").run();
  return json({ ok: true });
}
export const SP_POSTS = { "/api/sp/make": spMake, "/api/sp/edit": spEdit, "/api/sp/add": spAdd, "/api/sp/delete": spDelete, "/api/sp/join": spJoin,
  "/api/sp/leave": spLeave, "/api/sp/kick": spKick, "/api/sp/table": spTable, "/api/sp/member": spMember, "/api/sp/result": spResult, "/api/sp/report": spReport };

/* ---- reads (GET; the read brake of index.js) ---- */
/* GET /api/sp/<code> -> { space } (a hidden list: 410 hidden; none: 404 gone) */
export async function spGet(env, req, code) {
  const o = await find(env, req, code);
  if (o.r) return o.r;
  const [games, n] = await Promise.all([gamesOf(env, gamesIn(o.s)), one(env, "SELECT COUNT(*) AS n FROM spaces_members WHERE space = ?", o.s.code)]);
  await opened(env, o.s);
  return json({ ok: true, space: view(env, o.s, games, n ? n.n : 0) });
}
/* GET /api/sp/few?c=<code>,<code>... (at most SP.fewMax) -> { lists: [{ code, name, n, coins }], hidden: [codes], gone: [codes] }:
   the device's own and joined lists beside Yours, each with its first SP.coins coins; not counted as opened */
export async function spFew(env, req, url) {
  const codes = [...new Set(String(url.searchParams.get("c") || "").split(",").map((x) => x.trim()).filter((x) => SP_CODE.test(x)))].slice(0, SP.fewMax);
  if (!codes.length) return json({ ok: true, lists: [], hidden: [], gone: [] });
  const rows = new Map((await all(env, `SELECT code, name, games, state FROM spaces WHERE code IN (${codes.map(() => "?").join(",")})`, ...codes)).map((r) => [r.code, r]));
  const live = codes.filter((c) => rows.has(c) && rows.get(c).state === "live");
  const ids = [...new Set(live.flatMap((c) => gamesIn(rows.get(c)).slice(0, SP.coins * 2)))];
  const games = new Map((await gamesOf(env, ids)).map((g) => [g.id, g])), site = siteOf(env);
  return json({ ok: true, lists: live.map((c) => {
    const r = rows.get(c), mine = gamesIn(r).filter((id) => games.has(id));
    return { code: c, name: r.name, n: gamesIn(r).length, coins: mine.slice(0, SP.coins).map((id) => { const g = shapeGame(site, games.get(id)); return { id: g.id, kind: g.kind, ring: g.ring, pic: g.pic, logo: g.logo }; }) };
  }), hidden: codes.filter((c) => rows.has(c) && rows.get(c).state !== "live"), gone: codes.filter((c) => !rows.has(c)) });
}

/* ---- the pages: /s/<code>/, /s/<code>/embed/, /s/<code>/qr.svg (index.js page() sends every /s/ path here) ----
   h: { site, nf(status) }: Play's "Nothing here." page with that status (index.js notFound) */
const HTML_HEAD = { "Content-Type": "text/html; charset=utf-8", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()" };
/* the embed: any site may frame it (frame-ancestors *, no X-Frame-Options), no script at all, our own CSS and fonts only */
export const CSP_EMBED = "default-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors *";
export async function spaceRoute(req, env, segs, h) {
  const code = segs[1] || "";
  if (!SP_CODE.test(code)) return h.nf(404);
  /* the QR code of the list's link: drawn from the code alone (the database is not asked, so it tells nothing about a code) */
  if (segs.length === 3 && segs[2] === "qr.svg") {
    return new Response(qrSvg(h.site + "/s/" + code + "/"), { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=86400",
      "Content-Security-Policy": "default-src 'none'; sandbox", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex" } });
  }
  const embed = segs.length === 3 && segs[2] === "embed";
  if (segs.length !== 2 && !embed) return h.nf(404);
  if (spent("spmiss", req)) return new Response("Too many at once.", { status: 429, headers: { "Content-Type": "text/plain; charset=utf-8", "Retry-After": "600" } });
  const s = await load(env, code);
  if (!s) brake("spmiss", req);
  if (embed) {
    const head = Object.assign({}, HTML_HEAD, { "Content-Security-Policy": CSP_EMBED, "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=300" });
    if (!s || s.state !== "live") return new Response(pageEmbedGone({ site: h.site, lang: s && isLang(s.lang) ? s.lang : "en" }), { status: s ? 410 : 404, headers: Object.assign(head, { "Cache-Control": "public, max-age=60" }) });
    const games = await gamesOf(env, gamesIn(s));
    await opened(env, s);
    return new Response(pageSpaceEmbed({ site: h.site, lang: isLang(s.lang) ? s.lang : "en", space: s, games }), { headers: head });
  }
  if (!s) return h.nf(404);
  if (s.state !== "live") return h.nf(410, isLang(s.lang) ? s.lang : null);   // hidden: "Nothing here.", gone
  const lang = isLang(s.lang) ? s.lang : "en";
  const [games, n] = await Promise.all([gamesOf(env, gamesIn(s)), one(env, "SELECT COUNT(*) AS c FROM spaces_members WHERE space = ?", s.code)]);
  if (!isRobot(req)) await opened(env, s);
  const v = view(env, s, games, n ? n.c : 0);
  const head = Object.assign({}, HTML_HEAD, { "Content-Security-Policy": CSP_PUBLIC, "Cache-Control": "public, max-age=0, must-revalidate" });
  if (!s.featured) head["X-Robots-Tag"] = "noindex";
  return new Response(pageSpace({ site: h.site, lang, space: s, view: v, games, embed: embedCode(h.site, s), nums: false }), { headers: head });
}

/* ---- featured lists (Khayyam marks them in the queue): indexed, in their language's sitemap, on their language's page ---- */
export async function featuredOf(env, lang) {
  const rows = await all(env, "SELECT code, name, line, maker, lang, games, made FROM spaces WHERE featured = 1 AND state = 'live' AND lang = ? ORDER BY made DESC LIMIT ?", lang, SP.featuredMax);
  if (!rows.length) return [];
  const games = new Map((await gamesOf(env, [...new Set(rows.flatMap((r) => gamesIn(r).slice(0, SP.coins * 2)))])).map((g) => [g.id, g]));
  return rows.map((r) => Object.assign({}, r, { n: gamesIn(r).length, games: gamesIn(r).filter((id) => games.has(id)).map((id) => games.get(id)) }));
}
export async function sitemapSpaces(env, site, lang) {
  return (await all(env, "SELECT code, COALESCE(edited, made) AS t FROM spaces WHERE featured = 1 AND state = 'live' AND lang = ? ORDER BY code", lang))
    .map((r) => ({ loc: site + "/s/" + r.code + "/", lastmod: new Date(r.t).toISOString().slice(0, 10) }));
}

/* ---- the queue (admin.js: the filter Lists, POST /admin/space) ---- */
export const SP_ACTIONS = ["done", "hide", "show", "feature", "unfeature", "delete"];
export const SP_ADMIN_ONLY = ["hide", "show", "feature", "unfeature", "delete"];
/* the lists with an open card (oldest first), then the featured, then the hidden; 20 a page */
export async function spaceCards(env, from) {
  const rows = await all(env, `SELECT * FROM (SELECT s.*, (SELECT MIN(q.id) FROM queue q WHERE q.game = 'sp:' || s.code AND q.done = 0) AS first FROM spaces s)
     WHERE first IS NOT NULL OR featured = 1 OR state = 'hidden' ORDER BY first IS NULL, first, featured DESC, made DESC LIMIT ? OFFSET ?`, SP.page + 1, from || 0);
  const shown = rows.slice(0, SP.page);
  return { cards: await cardsOf(env, shown), next: rows.length > SP.page ? (from || 0) + SP.page : null };
}
async function cardsOf(env, list) {
  if (!list.length) return [];
  const keys = list.map((s) => "sp:" + s.code), codes = list.map((s) => s.code), q = (a) => a.map(() => "?").join(",");
  const [rows, mem] = (await env.DB.batch([
    st(env, `SELECT id, game, text, made FROM queue WHERE game IN (${q(keys)}) AND done = 0 ORDER BY id`, ...keys),
    st(env, `SELECT space, COUNT(*) AS n FROM spaces_members WHERE space IN (${q(codes)}) GROUP BY space`, ...codes),
  ])).map(rowsOf);
  const site = String(env.SITE || "https://play.logicers.com");
  return list.map((s) => ({ space: true, code: s.code, name: s.name, line: s.line, maker: s.maker, lang: s.lang, games: gamesIn(s).length,
    members: (mem.find((m) => m.space === s.code) || { n: 0 }).n, join: s.joins ? 1 : 0, state: s.state, featured: s.featured ? 1 : 0,
    made: s.made, edited: s.edited, opened: s.opened, page: site + "/s/" + s.code + "/",
    rows: rows.filter((r) => r.game === "sp:" + s.code).map((r) => ({ id: r.id, text: r.text, made: r.made })) }));
}
export const spaceOpen = async (env) => (await one(env, "SELECT COUNT(DISTINCT game) AS n FROM queue WHERE kind = 'space' AND done = 0")).n;
/* POST /admin/space { key, code, action } (admin.js checks the key) -> { role, card } or { deleted } */
export async function spaceAct(env, who, b) {
  if (!SP_ACTIONS.includes(b.action)) return bad("action");
  if (SP_ADMIN_ONLY.includes(b.action) && who !== "admin") return bad("admin_only", 403);
  const s = await load(env, b.code);
  if (!s) return bad("gone", 404);
  const now = clock(), close = st(env, `UPDATE queue SET done = ?, "by" = ? WHERE game = ? AND done = 0`, now, who, "sp:" + s.code);
  if (b.action === "delete") { await env.DB.batch(deleteStmts(env, s.code, who)); return json({ ok: true, deleted: s.code }); }
  const set = { done: null, hide: "state = 'hidden'", show: "state = 'live'", feature: "featured = 1", unfeature: "featured = 0" }[b.action];
  await env.DB.batch((set ? [st(env, `UPDATE spaces SET ${set} WHERE code = ?`, s.code)] : []).concat([close]));
  return json({ ok: true, role: who, card: (await cardsOf(env, [await load(env, s.code)]))[0] });
}

/* ---- the nightly tidy (cron.js): marks and results of the months before the last go; a list nobody opened for SP.idleDays
   days goes whole (members, marks, its cards) ---- */
export const monthBefore = (day) => { const d = new Date(day + "T00:00:00Z"); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 1, 1)).toISOString().slice(0, 10); };
export async function spacesTidy(env, now) {
  const today = utcDay(now);
  const r = await run(env, "DELETE FROM spaces_marks WHERE day < ?", monthBefore(today));
  const idle = (await all(env, "SELECT code FROM spaces WHERE opened < ? LIMIT 500", dayAdd(today, -SP.idleDays))).map((x) => x.code);
  for (let i = 0; i < idle.length; i += 20) await env.DB.batch(idle.slice(i, i + 20).flatMap((c) => deleteStmts(env, c, "cron")));
  return { marks: r && r.meta ? r.meta.changes : 0, lists: idle.length };
}

/* ---- /api/hit: the marks of a play (api.js calls this for a device that counts a play) ----
   b.sp: [[code, tok], ...] (at most SP.hitMax: the device's memberships), b.day: the device's own day. Each list the token is a
   member of, that is live and holds the game (a listed one), gets (member, game, day); the first mark of a day stands. -> marks made */
export async function markPlays(env, b, game) {
  if (!Array.isArray(b.sp) || !b.sp.length) return 0;
  const day = dayOf(b.day);
  if (!day || typeof game !== "string" || !GAME.test(game)) return 0;
  const pairs = [], seen = new Set();
  for (const p of b.sp.slice(0, SP.hitMax)) {
    if (!Array.isArray(p) || typeof p[0] !== "string" || !SP_CODE.test(p[0]) || typeof p[1] !== "string" || !SP_SECRET.test(p[1]) || seen.has(p[0])) continue;
    seen.add(p[0]);
    pairs.push(p[0], await tokOf(env, p[0], p[1]));
  }
  if (!pairs.length) return 0;
  const rows = await all(env, `SELECT m.space, m.id, s.games FROM spaces_members m JOIN spaces s ON s.code = m.space AND s.state = 'live'
     WHERE (${Array.from({ length: pairs.length / 2 }, () => "(m.space = ? AND m.tok = ?)").join(" OR ")})
     AND EXISTS (SELECT 1 FROM games WHERE id = ? AND status = 'listed')`, ...pairs, game);
  const now = clock();
  const stmts = rows.filter((r) => gamesIn(r).includes(game)).map((r) => st(env, `INSERT INTO spaces_marks (space, member, game, day, made) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(space, member, game, day) DO NOTHING`, r.space, r.id, game, day, now));
  if (stmts.length) await env.DB.batch(stmts);
  return stmts.length;
}

export { LANG };
