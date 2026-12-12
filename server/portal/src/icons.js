/* Play Logicers — each game's own icon (chat Look, 12 Dec 2026; claude/play-shape-11dec.md L2).
   A listed game with no logo, that is not Logicers' own or the Studio's, shows its own site's icon on its card in place of its letters.
     iconHref(html, base)  the icon's address from the page the look already reads: the largest apple-touch-icon, else the largest
                           icon of ICON.min px or more (by its sizes), else /apple-touch-icon.png on the page's own origin
     iconCheck(bytes)      kept only if it is PNG, JPEG or WebP by its first bytes (pics.js picInfo), ICON.max bytes at most,
                           ICON.min px or more on its short side, not animated -> { ext, type, w, h } | { e }
     fetchIcon(href, o)    one more request, for the picture only (check.js walk: https only, a real host, o.gate paces it by host)
     iconStmts(env, g, r)  the writes: a picture that passed goes into pics as a maker's logo does (state "ok", served from our own
                           address, /p/<id>/<h>.<ext>) and games.pic names it, marked as taken by us (games.pic_by "us"), shown without
                           the admin's yes. A maker's logo always wins: nothing is written over a game whose pic is not ours, and the
                           admin's yes to a maker's logo replaces ours (admin.js pic_ok). "Take the logo off" on our icon deletes it and
                           sets games.icon_off, so none is fetched again. games.icon_at: the last try, kept or not; the next after ICON.again.
   When: the add check (api.js), the nightly look (cron.js; again after 30 days), and scripts/icons.mjs [--send] for the first fill,
   which sends the pictures to POST /admin/icons (admin.js adminIcons, the admin key: iconsSave). */
import { picInfo, picFile } from "./pics.js";
import { walk, linkOk } from "./check.js";
import { st, all } from "./db.js";
import { json, bad, clock, DAY } from "./util.js";

export const ICON = { max: 60 * 1024, min: 96, again: 30 * DAY };
export const ICONS_MAX = 40;                                              // pictures in one POST /admin/icons (each at most 60 KB)

/* <link> tags of a page's head -> the icon's address (absolute, https), or null where the base is not an address */
export function iconHref(html, base) {
  let at;
  try { at = new URL(String(base || "")); } catch (e) { return null; }
  const links = String(html || "").slice(0, 256 * 1024).match(/<link\b[^>]*>/gi) || [];
  const touch = [], icons = [];
  for (const l of links) {
    const rel = (/\brel\s*=\s*["']?([^"'>]+)/i.exec(l) || [])[1];
    const href = (/\bhref\s*=\s*"([^"]+)"/i.exec(l) || /\bhref\s*=\s*'([^']+)'/i.exec(l) || /\bhref\s*=\s*([^\s"'>]+)/i.exec(l) || [])[1];
    if (!rel || !href || /^data:/i.test(href.trim())) continue;
    const r = rel.toLowerCase().split(/\s+/), sizes = (/\bsizes\s*=\s*["']?([^"'>]+)/i.exec(l) || [])[1] || "";
    const px = Math.max(0, ...sizes.split(/\s+/).map((s) => { const m = /^(\d{1,4})x(\d{1,4})$/i.exec(s); return m ? Math.min(+m[1], +m[2]) : 0; }));
    let u;
    try { u = new URL(href.trim().replace(/&amp;/g, "&"), at.href); } catch (e) { continue; }
    if (u.protocol !== "https:") continue;
    if (r.includes("apple-touch-icon") || r.includes("apple-touch-icon-precomposed")) touch.push({ u: u.href, px: px || 180 });
    else if (r.includes("icon") && px >= ICON.min) icons.push({ u: u.href, px });
  }
  const best = (l) => l.sort((a, b) => b.px - a.px)[0];
  if (touch.length) return best(touch).u;
  if (icons.length) return best(icons).u;
  return at.protocol === "https:" ? at.origin + "/apple-touch-icon.png" : null;
}

/* what the bytes are, under the icon's own limits (pics.js reads the type and the size from the bytes) */
export function iconCheck(b) {
  if (!(b instanceof Uint8Array) || !b.length) return { e: "bad" };
  if (b.length > ICON.max) return { e: "big" };
  const i = picInfo(b);
  if (i.e) return i;                                                        // type (SVG, GIF, ICO...), animated, bad
  if (!i.w || !i.h) return { e: "bad" };
  if (Math.min(i.w, i.h) < ICON.min) return { e: "small" };
  return i;
}

/* may this game get our icon now? g: { source, pic, pic_by, icon_off, icon_at, status } */
export const wantsIcon = (g, now) => !!g && g.source !== "logicers" && g.source !== "studio" && !g.icon_off
  && (!g.pic || g.pic_by === "us") && (!g.icon_at || g.icon_at <= (now === undefined ? clock() : now) - ICON.again);

/* a body's first bytes, max + 1 at most (one more says "too big" without reading the rest) */
async function firstBytes(res, max, signal) {
  if (!res.body) return new Uint8Array(0);
  const reader = res.body.getReader(), parts = [];
  let n = 0;
  try {
    while (n <= max) {
      if (signal && signal.aborted) break;
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value); n += value.byteLength;
    }
  } catch (e) { /* what came is what we have */ }
  try { await reader.cancel(); } catch (e) { /* done */ }
  const out = new Uint8Array(Math.min(n, max + 1));
  let off = 0;
  for (const p of parts) { const k = Math.min(p.byteLength, out.length - off); if (k <= 0) break; out.set(p.subarray(0, k), off); off += k; }
  return out;
}

/* the picture at href -> { bytes, info } | { e } */
export async function fetchIcon(href, o) {
  o = o || {};
  if (!linkOk(String(href || ""))) return { e: "link" };
  const w = await walk(href, { gate: o.gate, hops: 3, timeout: o.timeout });
  try {
    if (w.held) return { e: "held" };
    if (!w.res || w.status < 200 || w.status >= 300) { if (w.res) { try { w.res.body && w.res.body.cancel(); } catch (x) { /* gone */ } } return { e: "status" }; }
    if (+(w.res.headers.get("Content-Length") || 0) > ICON.max) { try { w.res.body && w.res.body.cancel(); } catch (x) { /* gone */ } return { e: "big" }; }
    const bytes = await firstBytes(w.res, ICON.max, w.signal), info = iconCheck(bytes);
    return info.e ? { e: info.e } : { bytes, info };
  } finally { if (w.release) w.release(); }
}

const hashOf = async (bytes) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].slice(0, 8).map((x) => x.toString(16).padStart(2, "0")).join("");
/* the game may take our icon: no logo of a maker's, and not switched off (read in the same statement as each write) */
const OURS_OK = "EXISTS (SELECT 1 FROM games WHERE id = ? AND (pic IS NULL OR pic_by = 'us') AND COALESCE(icon_off, 0) = 0 AND source NOT IN ('logicers', 'studio'))";
/* r: fetchIcon's answer (or { e } when no try was made) -> the statements; every try stamps icon_at (a refusal waits 30 days too) */
export async function iconStmts(env, g, r, now) {
  now = now === undefined ? clock() : now;
  const out = [st(env, "UPDATE games SET icon_at = ? WHERE id = ?", now, g.id)];
  if (!r || !r.bytes || !r.info) return out;
  const h = await hashOf(r.bytes), file = picFile(h, r.info.ext);
  out.push(
    st(env, `INSERT INTO pics (game, h, type, w, ht, size, data, state, made) SELECT ?, ?, ?, ?, ?, ?, ?, 'ok', ? WHERE ${OURS_OK}
      ON CONFLICT (game, h) DO UPDATE SET state = 'ok'`, g.id, h, r.info.type, r.info.w, r.info.h, r.bytes.length, r.bytes, now, g.id),
    st(env, `DELETE FROM pics WHERE game = ? AND state = 'ok' AND h <> ? AND ${OURS_OK}`, g.id, h, g.id),
    st(env, `UPDATE games SET pic = ?, pic_by = 'us' WHERE id = ? AND (pic IS NULL OR pic_by = 'us') AND COALESCE(icon_off, 0) = 0 AND source NOT IN ('logicers', 'studio')`, file, g.id));
  return out;
}

/* the icon of one game from the page its look read: html and the address it ended on -> the statements (none where it wants none) */
export async function iconFor(env, g, href, o) {
  if (!wantsIcon(g) || !href) return [];
  let r;
  try { r = await fetchIcon(href, o); } catch (e) { r = { e: "throw" }; }
  if (r.e === "held") return [];                                            // its host is stopped for the night: no try counted
  return iconStmts(env, g, r);
}

/* POST /admin/icons { key, icons: [{ id, data }] } (the admin key; at most ICONS_MAX a call): what scripts/icons.mjs --send fetched,
   each picture as base64. -> { set, skipped: [{ i, e }] }: e id | data | big | type | small | animated | bad | nogame (not listed, or
   Logicers' own or the Studio's) | logo (a maker's logo is there, or "Take the logo off" switched icons off) */
export async function iconsSave(env, b, who) {
  if (who !== "admin") return bad("admin_only", 403);
  if (!Array.isArray(b.icons) || !b.icons.length) return bad("icons");
  if (b.icons.length > ICONS_MAX) return bad("big", 413);
  const skipped = [], items = [];
  b.icons.forEach((x, i) => {
    const id = x && typeof x.id === "string" && /^[a-z0-9-]{1,40}$/.test(x.id) ? x.id : null;
    if (!id) { skipped.push({ i, e: "id" }); return; }
    const bytes = fromB64(x.data);
    if (!bytes) { skipped.push({ i, e: "data" }); return; }
    const info = iconCheck(bytes);
    if (info.e) { skipped.push({ i, e: info.e }); return; }
    items.push({ i, id, bytes, info });
  });
  const games = new Map();
  if (items.length) {
    for (const g of await all(env, `SELECT id, source, status, pic, pic_by, icon_off FROM games WHERE id IN (${items.map(() => "?").join(",")})`, ...items.map((x) => x.id))) games.set(g.id, g);
  }
  const stmts = [];
  let set = 0;
  const now = clock();
  for (const x of items) {
    const g = games.get(x.id);
    if (!g || g.status !== "listed" || g.source === "logicers" || g.source === "studio") { skipped.push({ i: x.i, e: "nogame" }); continue; }
    if (g.icon_off || (g.pic && g.pic_by !== "us")) { skipped.push({ i: x.i, e: "logo" }); continue; }
    stmts.push(...await iconStmts(env, g, { bytes: x.bytes, info: x.info }, now));
    set++;
  }
  for (let j = 0; j < stmts.length; j += 80) await env.DB.batch(stmts.slice(j, j + 80));
  return json({ ok: true, set, skipped });
}
function fromB64(s) {
  if (typeof s !== "string") return null;
  s = s.replace(/^data:[a-z/+.-]*;base64,/i, "").replace(/\s+/g, "");
  if (!s || s.length > Math.ceil(ICON.max * 4 / 3) + 8 || !/^[A-Za-z0-9+/]+=*$/.test(s)) return null;
  try { const t = atob(s), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return b; } catch (e) { return null; }
}
