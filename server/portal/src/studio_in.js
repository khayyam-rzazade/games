/* Play Logicers — games made in the Logicers Studio, on Play (chat Own, 7 Dec 2026; claude/play-lists-6dec.md, "Own").
   The Studio (by.logicers.com, server/studio) lets anyone make a small daily game and Khayyam lists the good ones in its own
   directory, GET /list. Every night this file reads that directory and keeps Play's games table the same, with the Studio's
   list as the truth: a game listed there is on Play's language page; a game off there is off here the same night.
   Behind STUDIO_IN in wrangler.jsonc: "0" (the start) reads nothing and writes nothing; "1" is on. POST /admin/studio {key, dry}
   (the admin key) shows what a night would do, and with "1" does it now.

   What a Studio game is here (all in the games table; no new column, no new table):
     id        "st-" and 16 hex digits of SHA-256("studio:<maker>/<game>"): the same game is the same row every night, and an id
               stays inside the 40 characters of [a-z0-9-] that every id route accepts
     source    "studio" (Logicers' own are "logicers", a seed "seed", a sent game "add")
     lang      the game's language (en it tr es pt fr: the Studio's six), name the title, maker the maker's Studio name
     url       https://by.logicers.com/<maker>/<game>/, always built here from the two slugs, never taken from the answer. The
               game's page on Play links the maker's name to https://by.logicers.com/<maker>/ (db.js studioMaker)
     frame     1 and frame_at the Studio's origin: it always plays inside Play, in the Studio's slim layout, <url>embed/ (the Studio
               allows any site to frame that and nothing else: db.js frameSrc). frame_off (Khayyam's switch) is never touched.
     daily     1 for the Studio's mode "daily", 0 for "open" (all questions at once, any time)
     kind      set once, when the game first comes, from its template (number and line: numbers; pick, read, picture: knowledge;
               rank and any other: other). A kind, line or logo Khayyam sets on the card stays: the night never writes them
     line      "" (the Studio's list has none, and a line would be a new word); a hidden game can still be shown again without one
     slug      from the title, free in the language; kept for life, a new title changes the name and not the address
     check_state  "studio" while listed by the sync, "studio-off" when the sync hid it because it left the Studio's list
   The night, in order: read the whole list (30 pages of 100 at most); skip an entry whose slugs, language, title or maker's name
   are not right or hit the blocklist; add what is new; update name, maker, daily and language of what is listed; show again what
   the sync hid and the Studio lists again; hide what is listed here and not in the list. A game Khayyam hid himself (his hide
   leaves check_state "studio") is not shown again by the night; one he shows that is off in the Studio is hidden again.
   A list that cannot be read (a status, a page that is not JSON, ok not true, a page number that does not move, no answer) changes
   nothing and says why (`e`). A list cut by the page limit ("partial") adds and updates what was read and hides nothing. An empty
   list read whole is the truth: every Studio game is off. The nightly link look (cron.js) and the frames import (admin.js) leave
   Studio games alone: the list is what says a game is alive, and the Studio's page may not be framed (only /embed/ may).
   A game sent by the add form at the same address (same language and address) is left as it is and counted as a clash.
   A night that changed something writes one closed "act" card ("studio: +2, ..."); a quiet night writes nothing. */
import { json, bad, clock, cleanText, slugify, slugOk, sha, DAY } from "./util.js";
import { all, st, openLangs, NEW_DAYS, STUDIO_SITE } from "./db.js";
import { isLang } from "./langs.js";
import { norm, blockText } from "./check.js";

export const STUDIO = { site: STUDIO_SITE, page: 100, pages: 30, timeout: 10000, read: 2 * 1024 * 1024, batch: 80 };
export const studioOn = (env) => String((env && env.STUDIO_IN) || "") === "1";
/* the Studio's template -> Play's kind, once, when a game first comes */
const KIND = { number: "numbers", line: "numbers", pick: "knowledge", read: "knowledge", picture: "knowledge" };

/* the Studio's list, all pages -> { games, complete } or { e, status? }. complete is false when 30 pages were not the end. */
async function readList(env) {
  const games = [];
  let from = 0;
  for (let p = 0; p < STUDIO.pages; p++) {
    let r, text;
    try {
      r = await fetch(`${STUDIO.site}/list?from=${from}&n=${STUDIO.page}`, { headers: { Accept: "application/json" }, redirect: "error", signal: AbortSignal.timeout(STUDIO.timeout) });
      if (r.status !== 200) { try { r.body && r.body.cancel(); } catch (x) { /* gone */ } return { e: "status", status: r.status }; }
      text = await r.text();
    } catch (x) { return { e: "fetch" }; }
    if (text.length > STUDIO.read) return { e: "big" };
    let j;
    try { j = JSON.parse(text); } catch (x) { return { e: "json" }; }
    if (!j || j.ok !== true || !Array.isArray(j.games)) return { e: "shape" };
    games.push(...j.games);
    if (j.next === null || j.next === undefined) return { games, complete: true };
    if (!Number.isInteger(j.next) || j.next <= from) return { e: "next" };
    from = j.next;
  }
  return { games, complete: false };
}

/* one card of the list as a row of ours, or null when it is not right */
async function entry(x) {
  const mk = x && typeof x === "object" && x.maker && typeof x.maker === "object" ? x.maker : null;
  if (!mk || typeof mk.slug !== "string" || typeof x.slug !== "string" || !slugOk(mk.slug) || !slugOk(x.slug)) return null;
  if (x.id !== undefined && x.id !== mk.slug + "/" + x.slug) return null;
  if (!isLang(x.lang)) return null;
  const name = cleanText(x.title, 1, 80), by = cleanText(mk.name, 1, 80);
  if (name === null || by === null || blockText(name + " " + by, x.lang)) return null;
  const url = `${STUDIO.site}/${mk.slug}/${x.slug}/`;
  return { id: "st-" + (await sha("studio:" + mk.slug + "/" + x.slug)).slice(0, 16), maker: mk.slug, game: x.slug, lang: x.lang, name, by, url, norm: norm(url),
    kind: KIND[x.template] || "other", daily: x.mode === "open" ? 0 : 1 };
}

/* a night (or the admin's run): o.dry only plans; o.by is who the card names. -> the summary */
export async function studioRun(env, o) {
  o = o || {};
  const got = await readList(env);
  if (got.e) return { on: true, e: got.e, status: got.status };
  const items = [], seen = new Set();
  let skipped = 0;
  for (const x of got.games) {
    const it = await entry(x);
    if (!it) { skipped++; continue; }
    if (seen.has(it.id)) continue;
    seen.add(it.id);
    items.push(it);
  }
  const have = new Map((await all(env, `SELECT id, lang, name, maker, daily, status, check_state, slug, frame, frame_at FROM games WHERE source = 'studio'`)).map((r) => [r.id, r]));
  /* a new game, or one that changed language, may not take the place of another row (a sent game at this address) */
  const moving = items.filter((it) => !have.has(it.id) || have.get(it.id).lang !== it.lang);
  const taken = new Set();
  for (let i = 0; i < moving.length; i += 80) {
    const part = moving.slice(i, i + 80);
    for (const r of await all(env, `SELECT lang, norm FROM games WHERE norm IN (${part.map(() => "?").join(",")})`, ...part.map((x) => x.norm))) taken.add(r.lang + " " + r.norm);
  }
  const slugs = new Map();                                       // lang -> the slugs there, those given tonight too
  const freeSlug = async (it) => {
    if (!slugs.has(it.lang)) slugs.set(it.lang, new Set((await all(env, "SELECT slug FROM games WHERE lang = ? AND slug IS NOT NULL", it.lang)).map((r) => r.slug)));
    const t = slugs.get(it.lang), base = (slugify(it.name) || slugify(it.maker + " " + it.game)).slice(0, 48).replace(/-+$/, "");
    let s = base;
    for (let j = 2; t.has(s); j++) s = base + "-" + j;
    t.add(s);
    return s;
  };
  const now = clock(), add = [], show = [], hide = [], upd = [], clash = [];
  for (const it of items) {
    const r = have.get(it.id);
    if (!r) {
      if (taken.has(it.lang + " " + it.norm)) { clash.push(it.url); continue; }
      add.push(Object.assign({ slug: await freeSlug(it) }, it));
      continue;
    }
    const back = r.status === "hidden" && r.check_state === "studio-off";
    if (r.status !== "listed" && !back) continue;                // hidden by Khayyam (or anything else): the night leaves it
    const set = {};
    if (r.name !== it.name) set.name = it.name;
    if (r.maker !== it.by) set.maker = it.by;
    if (r.daily !== it.daily) set.daily = it.daily;
    if (r.frame !== 1) set.frame = 1;
    if (r.frame_at !== STUDIO.site) set.frame_at = STUDIO.site;
    if (r.lang !== it.lang) {
      if (taken.has(it.lang + " " + it.norm)) { clash.push(it.url); continue; }
      set.lang = it.lang;
      set.slug = await freeSlug(it);
    }
    if (back) { set.status = "listed"; set.off_at = null; set.check_state = "studio"; show.push({ id: it.id, lang: it.lang, name: it.name, maker: it.by }); }
    if (Object.keys(set).length) upd.push({ id: it.id, set, shown: back });
  }
  if (got.complete) for (const r of have.values()) if (r.status === "listed" && !seen.has(r.id)) hide.push({ id: r.id, lang: r.lang, name: r.name, maker: r.maker });
  const updated = upd.filter((u) => !u.shown).length;
  if (o.dry) {
    return { on: true, dry: true, add: add.map((a) => ({ id: a.id, lang: a.lang, name: a.name, maker: a.by, slug: a.slug, url: a.url, kind: a.kind, daily: !!a.daily })),
      show, hide, update: updated, skipped, clash: clash.length, partial: !got.complete };
  }
  const stmts = [];
  for (const a of add) {
    stmts.push(st(env, `INSERT OR IGNORE INTO games (id, slug, lang, name, url, norm, host, kind, line, maker, status, source, made, listed_at, new_until, check_state, frame, frame_off, frame_at, daily)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, '', ?, 'listed', 'studio', ?, ?, ?, 'studio', 1, 0, ?, ?)`,
      a.id, a.slug, a.lang, a.name, a.url, a.norm, "by.logicers.com", a.kind, a.by, now, now, now + NEW_DAYS * DAY, STUDIO.site, a.daily));
  }
  for (const u of upd) {
    const k = Object.keys(u.set);
    stmts.push(st(env, `UPDATE games SET ${k.map((c) => c + " = ?").join(", ")} WHERE id = ?`, ...k.map((c) => u.set[c]), u.id));
  }
  for (const h of hide) stmts.push(st(env, "UPDATE games SET status = 'hidden', off_at = ?, check_state = 'studio-off' WHERE id = ? AND status = 'listed'", now, h.id));
  for (let i = 0; i < stmts.length; i += STUDIO.batch) await env.DB.batch(stmts.slice(i, i + STUDIO.batch));
  const out = { on: true, seen: items.length, added: 0, updated, shown: show.length, hidden: hide.length, skipped, clash: clash.length, partial: !got.complete };
  if (add.length) {
    const ids = add.map((a) => a.id), have2 = new Set();
    for (let i = 0; i < ids.length; i += 80) for (const r of await all(env, `SELECT id FROM games WHERE source = 'studio' AND id IN (${ids.slice(i, i + 80).map(() => "?").join(",")})`, ...ids.slice(i, i + 80))) have2.add(r.id);
    out.added = ids.filter((id) => have2.has(id)).length;
  }
  if (out.added || out.updated || out.shown || out.hidden) {
    await env.DB.prepare(`INSERT INTO queue (kind, game, text, made, done, "by") VALUES ('act', NULL, ?, ?, ?, ?)`)
      .bind("studio: +" + out.added + ", updated " + out.updated + ", shown " + out.shown + ", hidden " + out.hidden, now, now, o.by || "cron").run();
  }
  if (out.added || out.shown) await openLangs(env);
  return out;
}

/* the nightly part (cron.js) */
export const studioNight = (env) => (studioOn(env) ? studioRun(env, { by: "cron" }) : Promise.resolve({ on: false }));

/* POST /admin/studio { key, dry? } (admin.js; the admin key only): dry plans without writing, even while STUDIO_IN is "0"; else
   "0" says off and "1" runs the night now. */
export async function studioAct(env, who, b) {
  if (who !== "admin") return bad("admin_only", 403);
  if (b.dry !== true && !studioOn(env)) return json({ ok: true, off: true });
  const r = await studioRun(env, { dry: b.dry === true, by: "admin" });
  return r.e ? bad("studio_" + r.e, 502, r.status ? { status: r.status } : null) : json(Object.assign({ ok: true }, r));
}
