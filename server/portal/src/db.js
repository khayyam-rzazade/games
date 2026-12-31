/* Play Logicers — the tables (D1 logicers-portal) and what several routes share (Chat A, 19 Nov 2026). Plan section 3.
   The tables make themselves on the first request, as in the Studio, so a deploy needs no SQL; schema.sql is the same
   text written out for reading (test_misc.mjs checks the two agree).
   Beyond section 3 (all additions, nothing taken away):
     games.norm   the address as the duplicate rule compares it (check.js norm); the unique pair is (lang, norm)
     games.hits   the running total of players sent ("in all"), so a page never sums years of days
     reports.done a report closes with its card; one open report per browser and game
     queue.done   0 while open, else the time it was closed (the nightly tidy-up reads it); queue."by" is who closed it
                  (admin, review, cron), or "left" on a row still open that the review left for Khayyam (a "jump" card
                  is made left: it is Khayyam's)
     an index on counts (day, game) for "today" and "the last 7 days".
   Chat H, 20 Nov 2026 (plan section 10):
     games.block  the blocklist words the last look saw on the game ("" none, NULL never looked), so only a new word hides
     games.off_at when it left the list (rejected, hidden, dead); its senders' names and emails go 90 days later
     nets         keyed hashes of (UTC day, address, what) with a count, for the caps per address; emptied nightly
     queue kinds  "blocked" (a new blocklist word hid a listed game) and "jump" (a game's day passed 100 and ten times its
                  7-day average) beside add, report, dead, moved, check, act; "scam" (23 Dec 2026): a listed game's page names the
                  host of a scam pop-up (check.js SCAM_HOSTS); the game stays on the list
   Chat J, 20 Nov 2026 (plan 2.20), the game of the week:
     wseen        keyed hashes of (UTC week, device id, game) for a counted play: a vote needs one; emptied once the week is past
     votes        this week's votes: d is a keyed hash of (week, device id, language), so one vote a device, language and week;
                  net a keyed hash of (week, address), for the cap per address and the look at a suspicious win; never the
                  id, never an address; the rows of a week go when the nightly job closes it
     gotw         the winner of each closed week and language, with its votes and addresses as numbers (for the queue only:
                  the pages never write a tally); off = 1 once Khayyam has taken the crown off
     queue kind   "gotw": a suspicious win (the two busiest addresses hold more than 80% of its votes), left for Khayyam
   Chat J, stage 2 (plan 2.20), the claim:
     makers       a maker who claimed a game: name, slug (its page /m/<slug>/), key_hash (HMAC of its key with PORTAL_KEY;
                  the key is shown once and kept on the maker's device), made, edited
     tokens       the single-use claim links of the weekly email (/claim/<token>): the keyed hash of the token and its game;
                  made when the To tell list is opened, deleted once one is used (or after TOKEN_DAYS)
     games.maker_id the maker who claimed it; games.claimed_at when; games.line_by "maker" once the maker wrote its line;
                  games.tell_n how many claim links were used (the next link of a game differs); games.claim_hash the keyed
                  hash of the pending code of the meta line (cleared once used)
     queue kind   "edit": a maker's change (name, line, kind), live at once and in the queue for a look (filter Edits)
   Chat J, stage 3: the maker's logo
     pics         a claimed game's picture (PNG, JPEG or WebP, at most 150 KB, 256 px at least): its bytes, type, size,
                  state "wait" (until a look in the queue: kind "pic", filter Edits) or "ok"; one waiting a game (a newer one
                  replaces it); a refused one is deleted. games.pic = "<h>.<ext>" of the one shown, served at /p/<id>/<h>.<ext>
   Chat J, stage 4: games.told_at, when Khayyam marked the weekly email to the game's sender as sent (the queue's To tell)
   Chat Inside, 27 Nov 2026 (play it here, claude/play-here-27nov.md):
     games.frame      may the game be shown in a frame on play.logicers.com? 1 yes, 0 no (its final page's frame-ancestors or
                      X-Frame-Options keeps us out), NULL not known (the look found no page that opened); the add check and the
                      nightly look set it (check.js verdict), scripts/frames.mjs --send sets it too (POST /admin/frames); a look
                      that is held (429, 503) or finds no page changes nothing
     games.frame_at   the origin of the page the look ended on (the game's own, or where it moved on its own site): the
                      frame's address may pass through it, so the inside page's CSP frame-src lets in both
     games.frame_off  1 when the maker (the form's switch) or the admin key turned playing inside off: kept, whatever the site
                      later allows. A game plays inside where frame = 1 and frame_off = 0 (db.js insideOf)
   Chat S, 24 Nov 2026 (search, plan 2.17 item 5):
     misses       the searches on a language's page that found nothing: the term in its matched form (search.js fold, at most
                  40 characters; never one holding "@", "://" or 6 digits in a row), counted per language and UTC day; no
                  device id, no address. Only the admin key sees them (the queue's Searches); the nightly job deletes rows
                  older than 90 days. nets also keeps "miss" (at most 30 a day from one address).
   Chat Beyond, 3 Dec 2026 (claude/play-big-29nov.md, phase 2: "daily and beyond"):
     games.daily  1 a new puzzle every day, 0 not (one short round to play any time: free, in the browser, no sign-up), NULL not
                  known: an older row, taken as 1 (isDaily). Set by the seed (its "daily"), by the add sheet's switch ("New puzzle
                  every day", on by default) and by the queue's cards (both keys); the nightly look never changes it. From place 3
                  of a row the daily games come first (rowOrder); the dice and My run take daily games only (DICE_DAILY, portal.js)
   Chat Topics, 6 Dec 2026 (claude/play-findability-6dec.md, "Topics"; topics.js):
     tags         a game's topics, one row each (game, tag), at most TOPIC_MAX a game, only from the vocabulary (topics.js TOPICS);
                  written by POST /admin/tags (scripts/tags.mjs --send), which replaces a game's set; deleted with the game. A topic
                  of a language in TOPIC_LANGS has its page (/<lang>/<topic>/) once TOPIC_MIN listed games carry it
   Chat Lists, 7 Dec 2026 (claude/play-lists-6dec.md; src/spaces.js says what each column holds and for how long):
     spaces         a list: its code, name, line, maker's name, language, games (a JSON array of ids, the maker's order), the keyed
                    hash of its key, joins (1 joining on), state (live, hidden), featured, made, edited, opened (the UTC day it was
                    last opened: a list nobody opens for 365 days goes)
     spaces_members a member: its public id, the keyed hash of its token, its name and the name folded (unique in a list), joined
     spaces_marks   (list, member, game, the device's day) of a play counted from Play, and the result pasted, if any; this month
                    and the last
   Chat Hooks, 12 Dec 2026 (claude/play-shape-11dec.md H1, H2; src/stars.js says the rules):
     stars        one rating (n, 1 to 5) a device and game: d is a keyed hash of (device id, game), never the id; a new tap replaces it.
                  games.rate_n and games.rate_sum follow the table (stars.js writes both with each rating)
     comments     a game's comments: d a keyed hash of (device id, game) (the writer may delete it by sending its id), the UTC day
                  (one a day a device and game), the name (optional, at most 20) and the text (1 to 200), state live or hidden
                  (two reports from different devices hide it), kept 1 once the admin cleared it (reports no longer hide it)
     creports     a comment's reports: the keyed hash of the reporting device, one each
     queue kind   "comment" (game "cm:<id>"): each new comment, and a comment hidden by reports (filter Comments)
   Chat Fix, 14 Dec 2026 (claude/play-best-14dec.md F8, F9; src/back.js says the rules):
     back         who comes back to a game: h is a keyed hash of (device id, game) with no day in it, never the id; the UTC day of its
                  first and last counted play there and on how many days; a row not touched for 42 days goes. games.back is the % of the
                  games' players who played it on a second day (NULL under 20 players): the nightly job writes it
     times        how long a game is played inside Play: (game, the bucket in minutes, how many), no device, no day. games.mins is the
                  middle bucket (NULL under 10): the nightly job writes it
   Chat Score, 16 Dec 2026 (claude/play-best-14dec.md S3, S6; src/results.js and src/gotd.js say the rules):
     results      what a player's pasted result says, its value alone: (game, UTC day, d, k, v). d is a keyed hash of (day, device id,
                  game), so a device's days cannot be put together; k tries, time or points; v the number read; never the text. 30 days.
                  games.res_kind is how the game's results are read (NULL until the first five settle it; a card may change it)
     gotd         the game of the day: one a language and UTC day, drawn once, at midnight UTC, for the next day, so it never moves with
                  the day's plays and tomorrow's is known today. No person in it. 40 days
   Chat Passport, 17 Dec 2026 (claude/play-best-14dec.md P3; src/shots.js says the rules):
     shots        a picture of a game's page as it opens, one a game: a JPEG of 600 x 375, 70 KB at most, taken by scripts/shots.mjs, served
                  at /s/<game>/<h>.jpg. games.shot is the h of the one shown; games.shot_off 1 once it was taken off: none is kept again
   Chat F2, 27 Nov 2026 (one site at a time in the nightly look, cron.js):
     throttled    the hosts (games.host) that answered 429 or 503 to the nightly look: how many nights in a row (`nights`,
                  counted by calendar day), the UTC `day` of the last and the `status`. Their games go first the next night; at
                  the third night in a row one card for the host is made; a night in which the host is looked at and does not
                  answer 429 or 503 deletes its row; a row not touched for 30 days goes. */
import { clock, utcDay, dayAdd, weekOf, DAY } from "./util.js";
import { LOGICERS, lgEmbed } from "./logicers.js";
import { CODES, LANG } from "./langs.js";
import { norm, refusesHost } from "./check.js";
import { topicsOn, isTopic, inOrder, TOPICS, TOPIC_MIN } from "./topics.js";

export const KINDS = ["words", "numbers", "maps", "knowledge", "music", "screen", "sport", "other"];
export const STATUSES = ["waiting", "listed", "rejected", "hidden", "dead", "left"];
export const OPEN_AT = 1;            // a language page opens with 1 listed game in that language (Khayyam, 25 Nov 2026; it was 5; 2.13)
export const NEW_DAYS = 7;           // the New ribbon (2.6)
/* the games the dice picks from (plan 2.19): every listed game of the language, Logicers' own only where Logicers has the
   language (an English row with the EN chip is not "a game of this language"). Binds (lang, own): own is 1 where Logicers
   has the language. The search's head button counts the same games (chat S, 24 Nov 2026). */
export const DICE_WHERE = "status = 'listed' AND lang = ? AND (source <> 'logicers' OR ? = 1)";
/* the dice itself takes daily games only (chat Beyond, 3 Dec 2026: a run and the dice are a daily routine); NULL is daily. The
   count of DICE_WHERE (search's magnifier) still counts every game: search finds all */
export const DICE_DAILY = DICE_WHERE + " AND COALESCE(daily, 1) <> 0";
/* a game is daily unless its mark says 0 (NULL, an older row: daily) */
export const isDaily = (g) => !(g && (g.daily === 0 || g.daily === "0"));
/* the daily mark as a sender (the add sheet's switch), a seed or a card gives it: 1 or true daily, 0 or false not, none (undefined,
   null, "") not known (NULL, taken as daily); anything else undefined (refused) */
export function dailyOf(v) {
  if (v === undefined || v === null || v === "") return null;
  if (v === 1 || v === true || v === "1") return 1;
  if (v === 0 || v === false || v === "0") return 0;
  return undefined;
}
/* search on a language page and its kind pages (chat S, 24 Nov 2026; plan 2.17 item 5): the magnifier is drawn once the
   language has this many games, counted as the dice list counts them (DICE_WHERE); below it nothing is drawn */
export const SEARCH_MIN = 40;

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS langs (code TEXT PRIMARY KEY, open INTEGER NOT NULL DEFAULT 0, opened_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS games (
     id TEXT PRIMARY KEY, slug TEXT, lang TEXT NOT NULL, family TEXT, name TEXT NOT NULL DEFAULT '', url TEXT NOT NULL,
     norm TEXT NOT NULL, host TEXT NOT NULL, kind TEXT, line TEXT NOT NULL DEFAULT '', maker TEXT NOT NULL DEFAULT '',
     status TEXT NOT NULL, source TEXT NOT NULL, made INTEGER NOT NULL, listed_at INTEGER, new_until INTEGER, slot INTEGER,
     last_check INTEGER, check_state TEXT, fails INTEGER NOT NULL DEFAULT 0, claim_hash TEXT, notes TEXT NOT NULL DEFAULT '',
     hits INTEGER NOT NULL DEFAULT 0, block TEXT, off_at INTEGER, maker_id TEXT, claimed_at INTEGER, line_by TEXT,
     tell_n INTEGER NOT NULL DEFAULT 0, pic TEXT, told_at INTEGER, frame INTEGER, frame_off INTEGER NOT NULL DEFAULT 0, frame_at TEXT,
     daily INTEGER, pic_by TEXT, icon_at INTEGER, icon_off INTEGER NOT NULL DEFAULT 0, rate_n INTEGER NOT NULL DEFAULT 0,
     rate_sum INTEGER NOT NULL DEFAULT 0, back INTEGER, mins INTEGER, res_kind TEXT, shot TEXT, shot_off INTEGER NOT NULL DEFAULT 0,
     how TEXT, how_at INTEGER)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS games_url ON games (lang, norm)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS games_slug ON games (lang, slug) WHERE slug IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS games_rows ON games (status, lang, kind)`,
  `CREATE INDEX IF NOT EXISTS games_check ON games (status, fails, last_check)`,
  `CREATE TABLE IF NOT EXISTS adds (
     id INTEGER PRIMARY KEY AUTOINCREMENT, game TEXT NOT NULL, name TEXT NOT NULL DEFAULT '', email TEXT NOT NULL DEFAULT '',
     made INTEGER NOT NULL, check_json TEXT)`,
  `CREATE INDEX IF NOT EXISTS adds_game ON adds (game)`,
  `CREATE TABLE IF NOT EXISTS counts (game TEXT NOT NULL, day TEXT NOT NULL, country TEXT NOT NULL, n INTEGER NOT NULL,
     PRIMARY KEY (game, day, country))`,
  `CREATE INDEX IF NOT EXISTS counts_day ON counts (day, game)`,
  `CREATE TABLE IF NOT EXISTS views (lang TEXT NOT NULL, day TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (lang, day))`,
  `CREATE TABLE IF NOT EXISTS seen (day TEXT NOT NULL, h TEXT NOT NULL, PRIMARY KEY (day, h))`,
  `CREATE TABLE IF NOT EXISTS nets (day TEXT NOT NULL, h TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, h))`,
  `CREATE TABLE IF NOT EXISTS reports (
     id INTEGER PRIMARY KEY AUTOINCREMENT, game TEXT NOT NULL, reason TEXT NOT NULL, day TEXT NOT NULL,
     browser_hash TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS reports_once ON reports (game, browser_hash) WHERE done = 0`,
  `CREATE TABLE IF NOT EXISTS queue (
     id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, game TEXT, text TEXT, made INTEGER NOT NULL,
     done INTEGER NOT NULL DEFAULT 0, "by" TEXT)`,
  `CREATE INDEX IF NOT EXISTS queue_open ON queue (done, kind, game)`,
  `CREATE INDEX IF NOT EXISTS queue_game ON queue (game)`,
  `CREATE TABLE IF NOT EXISTS caps (day TEXT NOT NULL, kind TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, kind))`,
  `CREATE TABLE IF NOT EXISTS wseen (week TEXT NOT NULL, h TEXT NOT NULL, PRIMARY KEY (week, h))`,
  `CREATE TABLE IF NOT EXISTS votes (week TEXT NOT NULL, lang TEXT NOT NULL, d TEXT NOT NULL, game TEXT NOT NULL, net TEXT NOT NULL,
     made INTEGER NOT NULL, PRIMARY KEY (week, lang, d))`,
  `CREATE INDEX IF NOT EXISTS votes_net ON votes (week, lang, net)`,
  `CREATE TABLE IF NOT EXISTS gotw (week TEXT NOT NULL, lang TEXT NOT NULL, game TEXT NOT NULL, votes INTEGER NOT NULL, nets INTEGER NOT NULL,
     made INTEGER NOT NULL, off INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (week, lang))`,
  `CREATE INDEX IF NOT EXISTS gotw_game ON gotw (game)`,
  `CREATE TABLE IF NOT EXISTS makers (id TEXT PRIMARY KEY, slug TEXT NOT NULL, name TEXT NOT NULL, key_hash TEXT NOT NULL,
     made INTEGER NOT NULL, edited INTEGER)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS makers_slug ON makers (slug)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS makers_key ON makers (key_hash)`,
  `CREATE TABLE IF NOT EXISTS tokens (h TEXT PRIMARY KEY, game TEXT NOT NULL, made INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS tokens_game ON tokens (game)`,
  `CREATE TABLE IF NOT EXISTS pics (game TEXT NOT NULL, h TEXT NOT NULL, type TEXT NOT NULL, w INTEGER NOT NULL, ht INTEGER NOT NULL,
     size INTEGER NOT NULL, data BLOB NOT NULL, state TEXT NOT NULL, made INTEGER NOT NULL, PRIMARY KEY (game, h))`,
  `CREATE TABLE IF NOT EXISTS misses (day TEXT NOT NULL, lang TEXT NOT NULL, q TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, lang, q))`,
  `CREATE TABLE IF NOT EXISTS throttled (host TEXT PRIMARY KEY, nights INTEGER NOT NULL, day TEXT NOT NULL, status INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS marks (k TEXT PRIMARY KEY, at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS places (day TEXT NOT NULL, code TEXT NOT NULL, place INTEGER NOT NULL, PRIMARY KEY (day, code))`,
  `CREATE TABLE IF NOT EXISTS tags (game TEXT NOT NULL, tag TEXT NOT NULL, PRIMARY KEY (game, tag))`,
  `CREATE INDEX IF NOT EXISTS tags_tag ON tags (tag, game)`,
  `CREATE TABLE IF NOT EXISTS spaces (code TEXT PRIMARY KEY, name TEXT NOT NULL, line TEXT NOT NULL DEFAULT '', maker TEXT NOT NULL DEFAULT '',
     lang TEXT NOT NULL, games TEXT NOT NULL DEFAULT '[]', key_hash TEXT NOT NULL, joins INTEGER NOT NULL DEFAULT 1, state TEXT NOT NULL DEFAULT 'live',
     featured INTEGER NOT NULL DEFAULT 0, made INTEGER NOT NULL, edited INTEGER, opened TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS spaces_featured ON spaces (featured, lang)`,
  `CREATE INDEX IF NOT EXISTS spaces_opened ON spaces (opened)`,
  `CREATE TABLE IF NOT EXISTS spaces_members (space TEXT NOT NULL, id TEXT NOT NULL, tok TEXT NOT NULL, name TEXT NOT NULL, folded TEXT NOT NULL,
     joined INTEGER NOT NULL, PRIMARY KEY (space, id))`,
  `CREATE UNIQUE INDEX IF NOT EXISTS spaces_members_tok ON spaces_members (space, tok)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS spaces_members_name ON spaces_members (space, folded)`,
  `CREATE TABLE IF NOT EXISTS spaces_marks (space TEXT NOT NULL, member TEXT NOT NULL, game TEXT NOT NULL, day TEXT NOT NULL, made INTEGER NOT NULL,
     result TEXT, PRIMARY KEY (space, member, game, day))`,
  `CREATE INDEX IF NOT EXISTS spaces_marks_day ON spaces_marks (space, day)`,
  `CREATE INDEX IF NOT EXISTS spaces_marks_old ON spaces_marks (day)`,
  `CREATE TABLE IF NOT EXISTS stars (game TEXT NOT NULL, d TEXT NOT NULL, n INTEGER NOT NULL, made INTEGER NOT NULL, net TEXT, PRIMARY KEY (game, d))`,
  `CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY AUTOINCREMENT, game TEXT NOT NULL, d TEXT NOT NULL, day TEXT NOT NULL,
     name TEXT NOT NULL DEFAULT '', text TEXT NOT NULL, made INTEGER NOT NULL, state TEXT NOT NULL DEFAULT 'live', kept INTEGER NOT NULL DEFAULT 0)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS comments_day ON comments (game, d, day)`,
  `CREATE INDEX IF NOT EXISTS comments_game ON comments (game, state, id)`,
  `CREATE TABLE IF NOT EXISTS creports (comment INTEGER NOT NULL, d TEXT NOT NULL, PRIMARY KEY (comment, d))`,
  `CREATE TABLE IF NOT EXISTS back (h TEXT PRIMARY KEY, game TEXT NOT NULL, first TEXT NOT NULL, last TEXT NOT NULL, days INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS back_game ON back (game)`,
  `CREATE TABLE IF NOT EXISTS times (game TEXT NOT NULL, b INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (game, b))`,
  `CREATE TABLE IF NOT EXISTS results (game TEXT NOT NULL, day TEXT NOT NULL, d TEXT NOT NULL, k TEXT NOT NULL, v REAL NOT NULL, PRIMARY KEY (game, day, d))`,
  `CREATE TABLE IF NOT EXISTS gotd (lang TEXT NOT NULL, day TEXT NOT NULL, game TEXT NOT NULL, PRIMARY KEY (lang, day))`,
  `CREATE TABLE IF NOT EXISTS shots (game TEXT PRIMARY KEY, h TEXT NOT NULL, type TEXT NOT NULL, w INTEGER NOT NULL, ht INTEGER NOT NULL,
     body BLOB NOT NULL, made INTEGER NOT NULL)`,
];
/* indexes on columns an older database gets from MIGRATE: made after it */
export const AFTER = [
  `CREATE INDEX IF NOT EXISTS games_maker ON games (maker_id)`,
];

export const one = (env, sql, ...a) => env.DB.prepare(sql).bind(...a).first();
export const all = async (env, sql, ...a) => (await env.DB.prepare(sql).bind(...a).all()).results || [];
export const run = (env, sql, ...a) => env.DB.prepare(sql).bind(...a).run();
export const st = (env, sql, ...a) => env.DB.prepare(sql).bind(...a);
export const rowsOf = (r) => (r && r.results) || [];

/* the tables, then Logicers' own games (logicers.js) into the games table, then the opening rule: once per running copy */
const ready = new WeakSet();
/* columns added after the first build (chat H, 20 Nov 2026): a database made before them (a local run) gets them here */
export const MIGRATE = [["games", "block", "TEXT"], ["games", "off_at", "INTEGER"],
  ["games", "maker_id", "TEXT"], ["games", "claimed_at", "INTEGER"], ["games", "line_by", "TEXT"], ["games", "tell_n", "INTEGER NOT NULL DEFAULT 0"], ["games", "pic", "TEXT"], ["games", "told_at", "INTEGER"],
  ["games", "frame", "INTEGER"], ["games", "frame_off", "INTEGER NOT NULL DEFAULT 0"], ["games", "frame_at", "TEXT"],
  ["games", "daily", "INTEGER"],
  /* each game's own icon (chat Look, 12 Dec 2026; icons.js): pic_by "us" marks a picture we took from its site (a maker's logo has
     none); icon_at the last try; icon_off 1 after "Take the logo off" on ours: none is fetched again */
  ["games", "pic_by", "TEXT"], ["games", "icon_at", "INTEGER"], ["games", "icon_off", "INTEGER NOT NULL DEFAULT 0"],
  /* the stars (chat Hooks, 12 Dec 2026; stars.js): how many ratings a game has and their sum, kept with each rating, so a page never
     adds up the table */
  ["games", "rate_n", "INTEGER NOT NULL DEFAULT 0"], ["games", "rate_sum", "INTEGER NOT NULL DEFAULT 0"],
  /* a rating's address (Q7, 13 Dec 2026; stars.js RATE.perNet): the keyed hash of (UTC week, address) a new rating came from, so a game
     takes at most RATE.perNet new ratings a week from one address; NULL on the ratings made before */
  ["stars", "net", "TEXT"],
  /* who comes back, in %, and how long it takes, in minutes (chat Fix, 14 Dec 2026; back.js): the nightly job writes both, NULL while
     too few have played */
  ["games", "back", "INTEGER"], ["games", "mins", "INTEGER"],
  /* how a game's pasted results are read: tries, time or points (chat Score, 16 Dec 2026; results.js); NULL until its first five say */
  ["games", "res_kind", "TEXT"],
  /* the game's picture (chat Passport, 17 Dec 2026; shots.js): the h of the one shown, and 1 once it was taken off */
  ["games", "shot", "TEXT"], ["games", "shot_off", "INTEGER NOT NULL DEFAULT 0"],
  /* how a game plays, in a few sentences, and when that was written (22 Dec 2026; how.js) */
  ["games", "how", "TEXT"], ["games", "how_at", "INTEGER"]];
async function migrate(env) {
  const have = {};
  for (const [t, c, type] of MIGRATE) {
    if (!(t in have)) { try { have[t] = new Set((await all(env, `SELECT name FROM pragma_table_info('${t}')`)).map((r) => r.name)); } catch (e) { have[t] = null; } }
    if (have[t] && have[t].has(c)) continue;
    try { await run(env, `ALTER TABLE ${t} ADD COLUMN ${c} ${type}`); } catch (e) { /* there already */ }
  }
}
export async function ensure(env) {
  if (ready.has(env.DB)) return;
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  await migrate(env);
  await env.DB.batch(AFTER.map((s) => env.DB.prepare(s)));
  await syncLogicers(env);
  await openLangs(env);
  ready.add(env.DB);
}

/* logicers.js -> games (source "logicers"): new or changed rows written, rows no longer in the file hidden. One read when
   nothing changed. A sent game holding the same address in the same language gives way (it is marked, never deleted). */
export async function syncLogicers(env) {
  const have = new Map((await all(env, "SELECT id, name, url, kind, lang, family, line, status FROM games WHERE source = 'logicers'")).map((r) => [r.id, r]));
  const now = clock(), stmts = [], wanted = new Set();
  const changed = [];
  for (const g of LOGICERS) {
    wanted.add(g.id);
    const h = have.get(g.id);
    if (h && h.name === g.name && h.url === g.url && h.kind === g.kind && h.lang === g.lang && h.family === g.family && h.line === g.line && h.status === "listed") continue;
    changed.push(g);
  }
  if (changed.length) {
    /* 90 addresses a query: D1 binds at most 100 parameters, and a first deploy with more than 100 Logicers rows (a 9th
       language, or 17 games in 6) would otherwise fail here on every request (general check, 19 Nov 2026) */
    const norms = [...new Set(changed.map((g) => norm(g.url)))], clash = [];
    for (let i = 0; i < norms.length; i += 90) {
      const part = norms.slice(i, i + 90);
      clash.push(...await all(env, `SELECT id, lang, norm FROM games WHERE source <> 'logicers' AND norm IN (${part.map(() => "?").join(",")})`, ...part));
    }
    for (const c of clash) {
      if (changed.some((g) => g.lang === c.lang && norm(g.url) === c.norm)) {
        stmts.push(st(env, "UPDATE games SET norm = norm || '#' || id, status = CASE WHEN status = 'listed' THEN 'hidden' ELSE status END, notes = notes || ' [the address of a Logicers game]' WHERE id = ?", c.id));
      }
    }
    for (const g of changed) {
      stmts.push(st(env, `INSERT INTO games (id, slug, lang, family, name, url, norm, host, kind, line, maker, status, source, made, listed_at)
          VALUES (?, NULL, ?, ?, ?, ?, ?, 'logicers.com', ?, ?, 'Logicers', 'listed', 'logicers', ?, ?)
          ON CONFLICT(id) DO UPDATE SET lang = excluded.lang, family = excluded.family, name = excluded.name, url = excluded.url,
            norm = excluded.norm, kind = excluded.kind, line = excluded.line, status = 'listed'`,
        g.id, g.lang, g.family, g.name, g.url, norm(g.url), g.kind, g.line, now, now));
    }
  }
  for (const [id, h] of have) if (!wanted.has(id) && h.status !== "hidden") stmts.push(st(env, "UPDATE games SET status = 'hidden' WHERE id = ?", id));
  if (stmts.length) await env.DB.batch(stmts);
  return changed.length;
}

/* the opening rule (2.13): a language opens with OPEN_AT listed games in that language: since 25 Nov 2026 (Khayyam) one is
   enough (it was 5), so every language with a listed game has its page and its tile; with none it stays closed and its
   address forwards to the wall. Logicers' own games count only in their own language (they are rows of that language, en
   it tr es pt fr; the English ones shown elsewhere are English rows). A waiting game does not count. A language is never
   closed by this: Khayyam may close one by hand (langs.open = 0), and it stays closed. -> the codes opened now */
export async function openLangs(env) {
  const rows = await all(env, `SELECT g.lang, COUNT(*) AS n FROM games g LEFT JOIN langs l ON l.code = g.lang
     WHERE g.status = 'listed' AND l.code IS NULL GROUP BY g.lang HAVING COUNT(*) >= ?`, OPEN_AT);
  const now = clock();
  const opened = rows.map((r) => r.lang).filter((c) => CODES.includes(c));
  if (opened.length) await env.DB.batch(opened.map((c) => st(env, "INSERT INTO langs (code, open, opened_at) VALUES (?, 1, ?) ON CONFLICT(code) DO NOTHING", c, now)));
  return opened;
}
export async function openSet(env) {
  return new Set((await all(env, "SELECT code FROM langs WHERE open = 1")).map((r) => r.code));
}

export function queueRow(env, kind, game, text) {
  return st(env, "INSERT INTO queue (kind, game, text, made) VALUES (?, ?, ?, ?)", kind, game || null, text == null ? null : String(text).slice(0, 2000), clock());
}

/* the caps per address and UTC day (plan 2.8, 2.11; chat H, 20 Nov 2026): one more of `what` from this address today,
   true while within max. Kept as a keyed hash of (day, address, what) with its count, in `nets`, until the night; never
   the address. `what`: a game's id (50), "all" (300 counts), "view:<lang>" (50), "add" (10), "miss" (30 searches that found
   nothing, chat S). */
export const NET = { game: 50, all: 300, view: 50, add: 10, miss: 30, rate: 600, comment: 60, time: 300, result: 600 };   // rate, comment: chat Hooks (a school on one address); time: chat Fix, as "all"; result: chat Score, as "rate"
export function netStmt(env, h, max) {
  return st(env, "INSERT INTO nets (day, h, n) VALUES (?, ?, 1) ON CONFLICT(day, h) DO UPDATE SET n = n + 1 WHERE n < ?", utcDay(), h, max);
}
export const changed = (r) => !!(r && r.meta && r.meta.changes === 1);

/* one more of something for the whole site today: true while within max (the Studio's caps) */
export async function capOk(env, kind, max) {
  const day = utcDay();
  const r = await one(env, "SELECT n FROM caps WHERE day = ? AND kind = ?", day, kind);
  if (r && r.n >= max) return false;
  await run(env, "INSERT INTO caps (day, kind, n) VALUES (?, ?, 1) ON CONFLICT(day, kind) DO UPDATE SET n = n + 1", day, kind);
  return true;
}

/* ---- the order inside a row (2.6) ----
   Places 1 and 2 are the New places: the two most recently listed games of the row, newest first, whatever their players
   (they keep the place after the ribbon goes, until newer games arrive). From place 3: players sent in the last 7 days,
   then the listing date (the earlier first), then the name. Phase 3: a game with slot = 1 (sold) takes place 1; the newest
   game keeps place 2; the second newest joins the earned order where its players put it. Place 1 is marked slot 1 in what
   the pages get (drawn with a filled ring), from day one. `week`: { id: players in the last 7 days }.
   Chat Beyond, 3 Dec 2026: from place 3 the daily games come before the rest (isDaily), then the order above; places 1 and 2 stay
   the newest, daily or not.
   Chat Links, 6 Dec 2026 (Khayyam: "games that do not open inside Play are pushed down"): the games that play inside Play (insideOf)
   come first. The sold place stays first; the New places go to the newest games that play inside (to the newest of all only where
   the row has none, so a row of games not looked at yet is ordered as before); then every game that plays inside, in the order
   above (daily first, then the week's players, the listing date, the name); then the others in that same order. A game whose look
   has not run (frame NULL) is one of the others until the nightly look reaches it. Logicers' own rows are not ordered here. */
export function rowOrder(games, week) {
  week = week || {};
  const byNew = (a, b) => (b.listed_at || 0) - (a.listed_at || 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  const plays = (g) => (insideOf(g) ? 0 : 1);
  const sold = games.filter((g) => g.slot === 1).sort(byNew)[0] || null;
  const rest = games.filter((g) => g !== sold).sort(byNew);
  const inside = rest.filter((g) => plays(g) === 0);
  const news = (inside.length ? inside : rest).slice(0, sold ? 1 : 2);
  const earned = rest.filter((g) => !news.includes(g)).sort((a, b) => plays(a) - plays(b) || (isDaily(b) ? 1 : 0) - (isDaily(a) ? 1 : 0) || (week[b.id] || 0) - (week[a.id] || 0)
    || (a.listed_at || 0) - (b.listed_at || 0) || String(a.name).localeCompare(String(b.name)) || (a.id < b.id ? -1 : 1));
  return (sold ? [sold] : []).concat(news, earned).map((g, i) => Object.assign({}, g, { place: i + 1, sold: g === sold }));
}

/* ---- the game of the week (plan 2.20): the winner of last week wears the crown for the whole of this week. A mark only:
   it takes no place in a row and adds no row. Closed by the nightly job on Monday (cron.js closeWeek). ---- */
/* a game's logo (chat J, plan 2.20): a maker's picture once a key said yes (/p/<id>/<h>.<ext>), or the drawing of one of
   Logicers' own games (the sprite's lg-<key>) */
export const picUrl = (g) => (g && g.pic && /^[0-9a-f]{16}\.(png|jpg|webp)$/.test(g.pic) ? "/p/" + g.id + "/" + g.pic : null);
export const LG_LOGOS = ["energy", "hundred", "call", "cousin", "club", "apart", "gets", "else", "paint", "owls", "local", "every", "o24", "altitude", "lookalike", "passport"];
export const lgLogo = (g) => { const m = /^lg-([a-z0-9]+)-/.exec((g && g.id) || ""); return m && LG_LOGOS.includes(m[1]) ? m[1] : null; };
export const crownWeek = (t) => dayAdd(weekOf(t), -7);
export const crownStmt = (env, lang) => st(env, "SELECT lang, game FROM gotw WHERE week = ? AND off = 0" + (lang ? " AND lang = ?" : ""), ...[crownWeek()].concat(lang ? [lang] : []));
export const crownSet = (rows) => new Set(rows.map((r) => r.game));

/* ---- topics (chat Topics, 6 Dec 2026; topics.js) ----
   the topics of a language with their listed games, by kind: rows (tag, kind, n). Logicers' own games carry none. */
export const topicCountStmt = (env, lang) => st(env, `SELECT t.tag, g.kind, COUNT(*) AS n FROM tags t JOIN games g ON g.id = t.game
     WHERE g.lang = ? AND g.status = 'listed' AND g.source <> 'logicers' GROUP BY t.tag, g.kind`, lang);
/* rows of topicCountStmt -> the topics that have a page (TOPIC_MIN listed games or more), most games first (ties in the vocabulary's
   order), each { tag, n, kinds: { kind: n } } (a game of no known kind counts in "other", as the rows count it) */
export function topicList(rows) {
  const m = new Map();
  for (const r of rows) {
    if (!isTopic(r.tag)) continue;
    const t = m.get(r.tag) || { tag: r.tag, n: 0, kinds: {} }, k = KINDS.includes(r.kind) ? r.kind : "other";
    t.n += r.n; t.kinds[k] = (t.kinds[k] || 0) + r.n;
    m.set(r.tag, t);
  }
  return [...m.values()].filter((t) => t.n >= TOPIC_MIN).sort((a, b) => b.n - a.n || TOPICS.indexOf(a.tag) - TOPICS.indexOf(b.tag));
}
const topicIdsStmt = (env, lang, topic) => st(env, `SELECT t.game FROM tags t JOIN games g ON g.id = t.game
     WHERE t.tag = ? AND g.lang = ? AND g.status = 'listed' AND g.source <> 'logicers'`, topic, lang);

/* ---- what a language page needs, in one database call ----
   Chat Topics: where the language has topics (topics.js TOPIC_LANGS), the same call also brings its topics (topics: topicList) and,
   for a topic's page (topic), that topic's games in row order (topicGames: rowOrder over the topic's games alone, with the same
   week's players as the kinds' rows, so the API's topic order is the page's) */
export async function langData(env, lang, lgLang, topic) {
  const day = utcDay(), from = dayAdd(day, -6), tl = topicsOn(lang), tp = tl && isTopic(topic);
  const res = (await env.DB.batch([
    st(env, `SELECT id, slug, lang, name, kind, line, maker, url, listed_at, new_until, slot, hits, pic, maker_id, daily, status, source, frame, frame_off, rate_n, rate_sum, back, mins, shot FROM games
       WHERE lang = ? AND status = 'listed' AND source <> 'logicers'`, lang),
    st(env, `SELECT c.game, SUM(c.n) AS n FROM counts c JOIN games g ON g.id = c.game
       WHERE c.day = ? AND ((g.lang = ? AND g.status = 'listed') OR (g.source = 'logicers' AND g.lang = ?)) GROUP BY c.game`, day, lang, lgLang),
    st(env, `SELECT c.game, SUM(c.n) AS n FROM counts c JOIN games g ON g.id = c.game
       WHERE c.day >= ? AND g.lang = ? AND g.status = 'listed' AND g.source <> 'logicers' GROUP BY c.game`, from, lang),
    lgStmt(env, lgLang, day, from),
    st(env, "SELECT n FROM views WHERE lang = ? AND day = ?", lang, day),
    crownStmt(env, lang),
    st(env, `SELECT COUNT(*) AS n FROM games WHERE ${DICE_WHERE}`, lang, lgLang === lang ? 1 : 0),
    ...(tl ? [topicCountStmt(env, lang)] : []), ...(tp ? [topicIdsStmt(env, lang, topic)] : []),
    raceStmt(env), ownStmt(env),
  ])).map(rowsOf);
  const [games, today, week, lg, views, crown, dice] = res, race = res[res.length - 2], own = res[res.length - 1];
  const crowned = crownSet(crown);
  const ranked = raceRank(race), place = ranked.find((r) => r.code === lang) || null;     // its place in the race, or null with no game of the makers
  const t = Object.fromEntries(today.map((r) => [r.game, r.n]));
  const w = Object.fromEntries(week.map((r) => [r.game, r.n]));
  const now = clock();
  const byKind = Object.fromEntries(KINDS.map((k) => [k, []]));
  for (const g of games) {
    g.today = t[g.id] || 0; g.all = g.hits || 0; g.isNew = !!(g.new_until && g.new_until > now); g.crown = crowned.has(g.id);
    (byKind[g.kind] || byKind.other).push(g);
  }
  for (const k of KINDS) byKind[k] = rowOrder(byKind[k], w);
  const news = newRow(games, now);
  const out = { byKind, lg: lgMap(lg), page: views[0] ? views[0].n : 0, count: games.length, dice: dice[0] ? dice[0].n : 0, place,
    play: { langs: ranked.length, games: gamesTotal(ranked.map((r) => ({ games: r.n })), own[0] ? own[0].n : 0) },      // all of Play, as the wall counts it (the intro, 22 Dec 2026)
    newRow: news, topRow: topRow(games, w, news) };
  if (tl) out.topics = topicList(res[7]);
  if (tp) { const ids = new Set(res[8].map((r) => r.game)); out.topicGames = rowOrder(games.filter((g) => ids.has(g.id)), w); }
  return out;
}

/* ---- the rows that change by themselves (chat Hooks, 12 Dec 2026; claude/play-shape-11dec.md H4), after From Logicers ----
   New: the games listed in the last NEW_ROW.days days, newest first; hidden with fewer than NEW_ROW.min. Top: the last 7 days' plays
   weighed with the stars (a game whose average shows: plays x average / 3, so 5 stars count 5/3 and 1 star 1/3 of its plays), the
   games that play here first; only games played in those 7 days; hidden with fewer than TOP_ROW.min. Each at most ROW_N cards.
   Chat Fix, 14 Dec 2026 (claude/play-best-14dec.md F5, F8): Top leaves out the games New shows (no game twice on one screen). Once
   TOP_ROW.back of the language's games have their comeback (games.back, %), Top is ranked by it: the most come back to first, then
   (as many, or not known yet) the games that play here, then the week's plays as above. */
export const NEW_ROW = { days: 14, min: 3 }, TOP_ROW = { min: 6, back: 6 }, ROW_N = 12;
export function newRow(games, now) {
  const from = (now === undefined ? clock() : now) - NEW_ROW.days * DAY;
  const list = games.filter((g) => (g.listed_at || 0) >= from).sort((a, b) => (b.listed_at || 0) - (a.listed_at || 0) || (a.id < b.id ? -1 : 1));
  return list.length >= NEW_ROW.min ? list.slice(0, ROW_N) : [];
}
export const topScore = (g, week) => { const p = (week && week[g.id]) || 0, r = rateOf(g); return r === null ? p : p * r / 3; };
export function topRow(games, week, news) {
  const out = new Set((news || []).map((g) => g.id)), known = (g) => (typeof g.back === "number" ? g.back : -1);
  const byBack = games.filter((g) => known(g) >= 0).length >= TOP_ROW.back;
  const list = games.filter((g) => ((week && week[g.id]) || 0) > 0 && !out.has(g.id))
    .sort((a, b) => (byBack ? known(b) - known(a) : 0) || (insideOf(a) ? 0 : 1) - (insideOf(b) ? 0 : 1) || topScore(b, week) - topScore(a, week) || String(a.name).localeCompare(String(b.name)) || (a.id < b.id ? -1 : 1));
  return list.length >= TOP_ROW.min ? list.slice(0, ROW_N) : [];
}
/* a kind's row on a language's page (chat Fix, F5): its first FREE_FIRST cards leave out the games New or Top shows above it (they come
   right after, in their order); a sold place stays where it was sold. shown: a Set of ids. The kind's own page keeps rowOrder's order. */
export const FREE_FIRST = 4;
export function rowApart(games, shown) {
  if (!shown || !shown.size) return games;
  const first = games.filter((g) => g.sold || !shown.has(g.id)).slice(0, FREE_FIRST), at = new Set(first.map((g) => g.id));
  return first.concat(games.filter((g) => !at.has(g.id)));
}
/* a game's average once it shows (RATE_SHOW ratings: chat Hooks), one decimal; else null. The number of ratings never shows on a page. */
export const RATE_SHOW = 5;
export const rateOf = (g) => (g && (g.rate_n || 0) >= RATE_SHOW ? Math.round((g.rate_sum || 0) * 10 / g.rate_n) / 10 : null);

/* Logicers' own games of a language with today's players, the last 7 days' and the total, in one statement (chat H: the
   row's order where Logicers lacks the language, and the Logicers tiles of kind and game pages) */
function lgStmt(env, lgLang, day, from) {
  return st(env, `SELECT g.id, g.status, g.hits, g.back, g.mins, COALESCE(SUM(CASE WHEN c.day = ? THEN c.n END), 0) AS t, COALESCE(SUM(c.n), 0) AS w
     FROM games g LEFT JOIN counts c ON c.game = g.id AND c.day >= ? WHERE g.source = 'logicers' AND g.lang = ? GROUP BY g.id`, day, from, lgLang);
}
const lgMap = (rows) => Object.fromEntries(rows.map((r) => [r.id, { today: r.t || 0, week: r.w || 0, all: r.hits || 0, status: r.status, back: r.back, mins: r.mins }]));

/* ---- the language race (chat Tail, 30 Nov 2026; chat Look, 12 Dec 2026: claude/play-shape-11dec.md L6) ----
   Every open language with a game of the makers' (RACE_MIN: even 1 opens a language, 30 Nov 2026) ranked by its plays of today (the
   table counts, the UTC day), the makers' games only (Logicers' own rows aside). Ties: the plays of the last 7 days, then its listed
   games, then its name. Khayyam, 11 Dec 2026: ranked by games, "it is obviously english always first". ▲ and ▼ compare with
   yesterday's last places, which the nightly job keeps (cron.js "places": the table places, two days). Only the place and the arrows
   show, never a number of plays (21 Nov 2026); a language's games stay a plain number. One statement for every language (raceStmt),
   cached with the page it is on. day: the UTC day ranked (the nightly ranks yesterday). ---- */
export const RACE_MIN = 1;
export const raceStmt = (env, day) => {
  day = day || utcDay();
  return st(env, `WITH n AS (SELECT lang, COUNT(*) AS n FROM games WHERE status = 'listed' AND source <> 'logicers' GROUP BY lang),
     t AS (SELECT g.lang, SUM(c.n) AS n FROM counts c JOIN games g ON g.id = c.game WHERE c.day = ? AND g.source <> 'logicers' GROUP BY g.lang),
     w AS (SELECT g.lang, SUM(c.n) AS n FROM counts c JOIN games g ON g.id = c.game WHERE c.day >= ? AND c.day <= ? AND g.source <> 'logicers' GROUP BY g.lang)
     SELECT l.code, COALESCE(n.n, 0) AS n, COALESCE(t.n, 0) AS t, COALESCE(w.n, 0) AS w, p.place AS was FROM langs l
     LEFT JOIN n ON n.lang = l.code LEFT JOIN t ON t.lang = l.code LEFT JOIN w ON w.lang = l.code LEFT JOIN places p ON p.day = ? AND p.code = l.code
     WHERE l.open = 1`, day, dayAdd(day, -6), day, dayAdd(day, -1));
};
const nameOf = (code) => (LANG.get(code) || {}).endonym || code;
/* rows of raceStmt -> the entries in race order: { code, n (its listed games), place, was (yesterday's place, or null), move (places won,
   from yesterday: + up, - down, 0 none or not known) } */
export function raceRank(rows) {
  return rows.filter((r) => CODES.includes(r.code) && r.n >= RACE_MIN)
    .sort((a, b) => (b.t || 0) - (a.t || 0) || (b.w || 0) - (a.w || 0) || b.n - a.n || nameOf(a.code).localeCompare(nameOf(b.code), "en") || (a.code < b.code ? -1 : 1))
    .map((r, i) => ({ code: r.code, n: r.n, place: i + 1, was: r.was || null, move: r.was ? r.was - (i + 1) : 0 }));
}
export async function raceData(env) {
  return raceRank(rowsOf(await raceStmt(env).all()));
}
/* the games that fill the home page's wall where a language has few with a picture (chat Wall, 22 Dec 2026; pages.js wallFill): of every other
   language in the race its most played ones with a picture, in the race's order, first one of each, then a second, WALL_EACH in all */
const WALL_EACH = 3;
export async function wallMore(env, lang) {
  const [race, rows] = (await env.DB.batch([raceStmt(env), st(env, `SELECT * FROM (SELECT id, slug, lang, name, kind, url, pic, status, source, frame, frame_off,
     ROW_NUMBER() OVER (PARTITION BY lang ORDER BY hits DESC, listed_at, id) AS nth FROM games
     WHERE status = 'listed' AND source <> 'logicers' AND lang <> ? AND kind <> 'other' AND pic IS NOT NULL AND slug IS NOT NULL) WHERE nth <= ?`, lang, WALL_EACH)])).map(rowsOf);
  const at = new Map(raceRank(race).map((r) => [r.code, r.place]));
  return rows.filter((g) => at.has(g.lang) && picUrl(g)).sort((a, b) => a.nth - b.nth || at.get(a.lang) - at.get(b.lang));
}
/* the nightly job (cron.js): yesterday's last places, kept for the arrows; two days are kept */
export async function keepPlaces(env, today) {
  const y = dayAdd(today, -1), r = raceRank(rowsOf(await raceStmt(env, y).all()));
  await env.DB.batch([st(env, "DELETE FROM places WHERE day < ? OR day = ?", dayAdd(today, -2), y),
    st(env, "INSERT INTO places (day, code, place) SELECT ?, json_extract(value, '$[0]'), json_extract(value, '$[1]') FROM json_each(?)", y, JSON.stringify(r.map((x) => [x.code, x.place])))]);
  return r.length;
}

/* the wall: every open language with its number of listed games and its players today, and the day's total. The games are counted
   as the race and each language's page count them, Logicers' own rows aside (8 Dec 2026: the wall's tiles said English 2,973 under a
   race that said 2,961, and the two lists were in different orders). own: Logicers' own rows in the open languages; only the one big
   total adds them (gamesTotal; Khayyam, 30 Dec 2026: "we have more than 5k games, but the main page says 4900 something") */
export const gamesTotal = (langs, own) => { const n = (langs || []).reduce((a, l) => a + (l.games || 0), 0); return n ? n + (own || 0) : 0; };
const ownStmt = (env) => st(env, "SELECT COUNT(*) AS n FROM games g JOIN langs l ON l.code = g.lang AND l.open = 1 WHERE g.status = 'listed' AND g.source = 'logicers'");
export async function wallData(env) {
  const day = utcDay();
  const [langs, totals, own] = (await env.DB.batch([
    st(env, `SELECT l.code, (SELECT COUNT(*) FROM games g WHERE g.lang = l.code AND g.status = 'listed' AND g.source <> 'logicers') AS games,
       COALESCE((SELECT v.n FROM views v WHERE v.lang = l.code AND v.day = ?), 0) AS today FROM langs l WHERE l.open = 1`, day),
    st(env, "SELECT COALESCE(SUM(n), 0) AS n FROM views WHERE day = ?", day),
    ownStmt(env),
  ])).map(rowsOf);
  return { langs, today: totals[0] ? totals[0].n : 0, own: own[0] ? own[0].n : 0 };
}

/* a game plays inside Play Logicers' own page (/<lang>/g/<slug>/play/) where its site allows a frame (games.frame = 1) and
   nobody turned it off (frame_off); one of Logicers' own games never (its site is ours), nor a game with no page, nor one whose site's
   own script refuses a frame (check.js refusesHost, 8 Dec 2026: read here too, so it holds before the nightly look writes frame = 0)
   -> the path, or null */
export const insideOf = (g) => (g && g.status === "listed" && g.source !== "logicers" && g.slug && g.frame === 1 && !g.frame_off && !refusesHost(g.url) ? "/" + g.lang + "/g/" + g.slug + "/play/" : null);
/* a playlist's order (chat Playlist, 8 Dec 2026; Khayyam: the games that do not let us show them inside Play go down the list): the
   games that play inside Play first, then the others, each part in the order it had */
export const insideFirst = (games) => games.filter((g) => insideOf(g)).concat(games.filter((g) => !insideOf(g)));

/* games made in the Logicers Studio (chat Own, 7 Dec 2026; claude/play-lists-6dec.md; studio_in.js): source "studio", the address
   https://by.logicers.com/<maker>/<game>/ (built from two slugs, never taken from the Studio's answer). The Studio frames only the
   game's /embed/ page (its game page allows Logicers alone), so the inside page frames that; the maker's name links to the maker's
   page in the Studio (the maker's slug is the first part of the address, no new column). */
export const STUDIO_SITE = "https://by.logicers.com";
export const isStudio = (g) => !!(g && g.source === "studio");
const STUDIO_URL = /^https:\/\/by\.logicers\.com\/([a-z0-9-]+)\/[a-z0-9-]+\/$/;
export const frameSrc = (g) => (isStudio(g) && STUDIO_URL.test(g.url || "") ? g.url + "embed/" : g.source === "logicers" ? lgEmbed(g.url) : g.url);   // Logicers' own: its embed mode (chat Stay)
export function studioMaker(g) {
  const m = isStudio(g) && g.maker ? STUDIO_URL.exec(g.url || "") : null;
  return m ? { name: g.maker, url: STUDIO_SITE + "/" + m[1] + "/" } : null;
}

/* the inside page's rail (chat Frame, 27 Nov 2026, claude/play-here-27nov.md): RAIL_N more games of the game's language, beside the
   game on a computer (1100 px and wider). The same kind first; within that, those that play inside Play first (a tap goes on playing
   in Play); then the most players in the last 7 days, then the newest. Chat Beyond, 3 Dec 2026: the daily ones before the rest,
   right after the kind; chat Links, 6 Dec 2026: the games that play inside come before the daily ones. Never this game, never
   Logicers' own (they have no inside page). Each comes with its inside page (insideOf) or none. */
export const RAIL_N = 6;
export async function railData(env, g) {
  const from = dayAdd(utcDay(), -6);
  const [games, week, crown] = (await env.DB.batch([
    st(env, `SELECT id, slug, lang, name, kind, url, listed_at, new_until, slot, hits, pic, maker_id, status, source, frame, frame_off, daily FROM games
       WHERE lang = ? AND status = 'listed' AND source <> 'logicers' AND slug IS NOT NULL AND id <> ?`, g.lang, g.id),
    st(env, `SELECT c.game, SUM(c.n) AS n FROM counts c JOIN games x ON x.id = c.game
       WHERE c.day >= ? AND x.lang = ? AND x.status = 'listed' GROUP BY c.game`, from, g.lang),
    crownStmt(env, g.lang),
  ])).map(rowsOf);
  const w = Object.fromEntries(week.map((r) => [r.game, r.n])), crowned = crownSet(crown), now = clock();
  const rank = (x) => [x.kind === g.kind ? 0 : 1, insideOf(x) ? 0 : 1, isDaily(x) ? 0 : 1, -(w[x.id] || 0), -(x.listed_at || 0)];   // after the kind: the games that play inside, then the daily ones (chat Beyond, chat Links 6 Dec 2026)
  const order = (a, b) => { const p = rank(a), q = rank(b); for (let i = 0; i < p.length; i++) if (p[i] !== q[i]) return p[i] - q[i]; return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; };
  return games.sort(order).slice(0, RAIL_N).map((x) => Object.assign({}, x, { today: 0, inside: insideOf(x),
    isNew: !!(x.new_until && x.new_until > now), crown: crowned.has(x.id) }));
}

export const gameBySlug = (env, lang, slug) => one(env, "SELECT * FROM games WHERE lang = ? AND slug = ?", lang, slug);
export const gameById = (env, id) => (typeof id === "string" && id.length <= 40 ? one(env, "SELECT * FROM games WHERE id = ?", id) : null);

/* a game page's numbers, its row (for "same kind") and Logicers' games of the row's language (two tiles) */
export async function gameData(env, g, lgLang) {
  const day = utcDay(), from = dayAdd(day, -6), tl = topicsOn(g.lang);
  const [today, kind, week, lg, crown, cms, tags] = (await env.DB.batch([
    st(env, "SELECT COALESCE(SUM(n), 0) AS n FROM counts WHERE game = ? AND day = ?", g.id, day),
    st(env, `SELECT id, slug, lang, name, kind, line, maker, url, listed_at, new_until, slot, hits, pic, maker_id, daily, status, source, frame, frame_off, rate_n, rate_sum, back, mins FROM games
       WHERE lang = ? AND kind = ? AND status = 'listed' AND source <> 'logicers'`, g.lang, g.kind),
    st(env, `SELECT c.game, SUM(c.n) AS n FROM counts c JOIN games g ON g.id = c.game
       WHERE c.day >= ? AND g.lang = ? AND g.kind = ? AND g.status = 'listed' GROUP BY c.game`, from, g.lang, g.kind),
    lgStmt(env, lgLang || g.lang, day, from),
    crownStmt(env, g.lang),
    /* its newest live comments (chat Hooks): the page shows COMMENT_PAGE, one more says More */
    st(env, "SELECT id, name, text, made FROM comments WHERE game = ? AND state = 'live' ORDER BY id DESC LIMIT ?", g.id, COMMENT_PAGE + 1),
  /* its topics (chat Topics), each with the language's listed games that carry it: only a topic with a page is shown */
  ].concat(tl ? [st(env, `SELECT t.tag, (SELECT COUNT(*) FROM tags u JOIN games x ON x.id = u.game WHERE u.tag = t.tag AND x.lang = ?
       AND x.status = 'listed' AND x.source <> 'logicers') AS n FROM tags t WHERE t.game = ?`, g.lang, g.id)] : []))).map(rowsOf);
  const crowned = crownSet(crown);
  const w = Object.fromEntries(week.map((r) => [r.game, r.n]));
  /* Chat Links, 6 Dec 2026 (every game reachable by links): the games that follow this one in the kind's order, round at the end
     (not the first of the kind, which every page linked): each game points on, so a crawl walks the whole kind. Chat Fix, 14 Dec 2026
     (F10): SAME_N of them, the ones that play here first */
  const order = rowOrder(kind, w), at = order.findIndex((x) => x.id === g.id);
  const same = insideFirst(at < 0 ? order : order.slice(at + 1).concat(order.slice(0, at))).slice(0, SAME_N);
  const t = same.length ? Object.fromEntries((await all(env, `SELECT game, SUM(n) AS n FROM counts WHERE day = ? AND game IN (${same.map(() => "?").join(",")}) GROUP BY game`,
    day, ...same.map((x) => x.id))).map((r) => [r.game, r.n])) : {};
  const now = clock();
  for (const x of same) { x.today = t[x.id] || 0; x.all = x.hits || 0; x.isNew = !!(x.new_until && x.new_until > now); x.crown = crowned.has(x.id); }
  const topics = inOrder((tags || []).filter((r) => isTopic(r.tag) && r.n >= TOPIC_MIN).map((r) => r.tag));
  return { today: today[0] ? today[0].n : 0, all: g.hits || 0, same, more: kind.length > SAME_N + 1, lg: lgMap(lg), crown: crowned.has(g.id), topics,
    comments: cms.slice(0, COMMENT_PAGE), commentsMore: cms.length > COMMENT_PAGE };
}

/* a claimed game's numbers (chat J, plan 2.20): players sent by UTC day for the last 90 days and the countries they came from
   (counts keeps both from day one, plan 2.8) */
export const SAME_N = 6;              // a game's page shows six more of its kind (chat Fix; four until then)
export const COMMENT_PAGE = 5;        // a game's page shows its five newest comments, then More (chat Hooks)
export const NUM_DAYS = 90;
export async function gameNumbers(env, g) {
  const from = dayAdd(utcDay(), -(NUM_DAYS - 1));
  const [days, countries] = (await env.DB.batch([
    st(env, "SELECT day, SUM(n) AS n FROM counts WHERE game = ? AND day >= ? GROUP BY day", g.id, from),
    st(env, "SELECT country, SUM(n) AS n FROM counts WHERE game = ? AND day >= ? GROUP BY country ORDER BY n DESC, country LIMIT 12", g.id, from),
  ])).map(rowsOf);
  const maker = await one(env, "SELECT name, slug FROM makers WHERE id = ?", g.maker_id);
  return { numbers: { from, to: utcDay(), days: Object.fromEntries(days.map((r) => [r.day, r.n])), countries }, maker };
}
/* a game page that search may index: every listed game of another site that has its address here (Khayyam, 29 Nov 2026: "show
   the individual game names on google"; people search games by name, and the game pages carry the names). Until then only a
   claimed game with the maker's own line and a logo (plan 2.15, 2.20). Hidden, dead and rejected games answer 410, noindex. */
export const indexable = (g) => !!(g && g.status === "listed" && g.source !== "logicers" && g.slug);

/* a maker's page: the maker and its listed games with today's players; its words in ?l= when that language is open and
   one of its games is in it, else in the language most of its games are in */
export async function makerData(env, slug, l, open) {
  if (!/^[a-z0-9-]{1,48}$/.test(slug || "")) return null;
  const m = await one(env, "SELECT id, name, slug FROM makers WHERE slug = ?", slug);
  if (!m) return null;
  const day = utcDay();
  const [games, today, crown] = (await env.DB.batch([
    st(env, `SELECT id, slug, lang, name, kind, line, maker, url, listed_at, new_until, slot, hits, pic, maker_id, daily FROM games
       WHERE maker_id = ? AND status = 'listed' AND source <> 'logicers' AND slug IS NOT NULL ORDER BY claimed_at, id`, m.id),
    st(env, "SELECT c.game, SUM(c.n) AS n FROM counts c JOIN games g ON g.id = c.game WHERE g.maker_id = ? AND c.day = ? GROUP BY c.game", m.id, day),
    crownStmt(env),
  ])).map(rowsOf);
  const shown = games.filter((g) => open.has(g.lang));
  if (!shown.length) return null;
  const t = Object.fromEntries(today.map((r) => [r.game, r.n])), crowned = crownSet(crown), now = clock();
  for (const g of shown) { g.today = t[g.id] || 0; g.all = g.hits || 0; g.isNew = !!(g.new_until && g.new_until > now); g.crown = crowned.has(g.id); }
  const n = {};
  for (const g of shown) n[g.lang] = (n[g.lang] || 0) + 1;
  const lang = l && n[l] ? l : Object.keys(n).sort((a, b) => n[b] - n[a])[0];
  return { lang, maker: m, games: shown };
}

export { DAY };
