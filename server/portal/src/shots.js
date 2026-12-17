/* Play Logicers — a picture of each game (chat Passport, 17 Dec 2026; claude/play-best-14dec.md P3, P4). Khayyam, 14 Dec: "screenshots are
   ok too".
   What a player sees before a tap: the game's own page at 1200 x 750, as it opens, at half size (600 x 375), a JPEG of 70 KB at most. The
   Worker cannot take one; scripts/shots.mjs does, on Khayyam's Mac (it clicks nothing, not even a consent banner), and sends them here.
     shotsSave   POST /admin/shots { key, shots: [{ id, data }] } (the admin key; SHOTS_MAX a call; data: base64)
                 -> { set, skipped: [{ i, e }] }: e id | data | big | type (not a JPEG) | size (not 600 x 375) | nogame (not listed) | off
                 (taken off: none is kept again until the card's switch lets it). A new one replaces the old. An empty list answers "shots",
                 so the script knows the key is right before it starts
     serveShot   GET /s/<game>/<h>.jpg: only the one shown, of a listed game; a browser keeps it a year (a new picture has a new address),
                 the edge five minutes, so one taken off is gone soon, as a logo is (pics.js)
     shotUrl     its address, or null
   Kept: `shots` (one a game) and games.shot (its h, so a page needs no second read). games.shot_off 1: "Take the picture off" on the queue's
   card (admin.js shot_off; both keys), and "Take the logo off" too, as a maker who wants no logo wants no picture; shot_on lets one be
   taken again. Logicers' own games have theirs too (their inside page's link in a chat). Shown: pages.js (the game's page, the Today card,
   og:image). No person in any of it. */
import { picInfo, bytesOf } from "./pics.js";
import { st, all, one } from "./db.js";
import { json, bad, clock } from "./util.js";

export const SHOT = { w: 600, h: 375, max: 70 * 1024 };
export const SHOTS_MAX = 40;                                              // pictures in one POST /admin/shots
export const SHOT_FILE = /^([0-9a-f]{16})\.jpg$/;

export const shotUrl = (g) => (g && /^[0-9a-f]{16}$/.test(g.shot || "") ? "/s/" + g.id + "/" + g.shot + ".jpg" : null);

/* what the bytes are -> { type, w, h } | { e } */
export function shotCheck(b) {
  if (!(b instanceof Uint8Array) || !b.length) return { e: "data" };
  if (b.length > SHOT.max) return { e: "big" };
  const i = picInfo(b);
  if (i.e || i.ext !== "jpg") return { e: "type" };
  return i.w === SHOT.w && i.h === SHOT.h ? { type: i.type, w: i.w, h: i.h } : { e: "size" };
}
function fromB64(s) {
  if (typeof s !== "string") return null;
  s = s.replace(/^data:[a-z/+.-]*;base64,/i, "").replace(/\s+/g, "");
  if (!s || s.length > 4 * SHOT.max || !/^[A-Za-z0-9+/]+=*$/.test(s)) return null;
  try { const t = atob(s), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return b; } catch (e) { return null; }
}
const hashOf = async (bytes) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].slice(0, 8).map((x) => x.toString(16).padStart(2, "0")).join("");
/* the game may have one: listed, and not switched off (read again in the same statement as each write) */
const MAY = "EXISTS (SELECT 1 FROM games WHERE id = ? AND status = 'listed' AND COALESCE(shot_off, 0) = 0)";

export async function shotsSave(env, b, who) {
  if (who !== "admin") return bad("admin_only", 403);
  if (!Array.isArray(b.shots) || !b.shots.length) return bad("shots");
  if (b.shots.length > SHOTS_MAX) return bad("big", 413);
  const skipped = [], items = [];
  b.shots.forEach((x, i) => {
    const id = x && typeof x.id === "string" && /^[a-z0-9-]{1,40}$/.test(x.id) ? x.id : null;
    if (!id) { skipped.push({ i, e: "id" }); return; }
    const bytes = fromB64(x.data), info = bytes ? shotCheck(bytes) : { e: "data" };
    if (info.e) { skipped.push({ i, e: info.e }); return; }
    items.push({ i, id, bytes, info });
  });
  const games = new Map();
  if (items.length) for (const g of await all(env, `SELECT id, status, shot_off FROM games WHERE id IN (${items.map(() => "?").join(",")})`, ...items.map((x) => x.id))) games.set(g.id, g);
  const now = clock(), batches = [];
  let set = 0, part = [];
  for (const x of items) {
    const g = games.get(x.id);
    if (!g || g.status !== "listed") { skipped.push({ i: x.i, e: "nogame" }); continue; }
    if (g.shot_off) { skipped.push({ i: x.i, e: "off" }); continue; }
    const h = await hashOf(x.bytes);
    part.push(st(env, `INSERT INTO shots (game, h, type, w, ht, body, made) SELECT ?, ?, ?, ?, ?, ?, ? WHERE ${MAY}
        ON CONFLICT (game) DO UPDATE SET h = excluded.h, type = excluded.type, w = excluded.w, ht = excluded.ht, body = excluded.body, made = excluded.made`,
      x.id, h, x.info.type, x.info.w, x.info.h, x.bytes, now, x.id),
    st(env, "UPDATE games SET shot = ? WHERE id = ? AND status = 'listed' AND COALESCE(shot_off, 0) = 0", h, x.id));
    set++;
    if (part.length >= 16) { batches.push(part); part = []; }            // eight pictures a batch: about half a megabyte at most
  }
  if (part.length) batches.push(part);
  for (const p of batches) await env.DB.batch(p);
  return json({ ok: true, set, skipped: skipped.sort((p, q) => p.i - q.i) });
}

/* the statements that take a game's picture off, and none is taken again (off), or that let one be taken again */
export const shotOffStmts = (env, game) => [st(env, "DELETE FROM shots WHERE game = ?", game), st(env, "UPDATE games SET shot = NULL, shot_off = 1 WHERE id = ?", game)];
export const shotOnStmt = (env, game) => st(env, "UPDATE games SET shot_off = 0 WHERE id = ?", game);

export async function serveShot(env, id, file) {
  const m = SHOT_FILE.exec(file || "");
  if (!m || !/^[a-z0-9-]{1,40}$/.test(id || "")) return null;
  const p = await one(env, "SELECT s.type, s.body FROM shots s JOIN games g ON g.id = s.game AND g.shot = s.h AND g.status = 'listed' WHERE s.game = ? AND s.h = ?", id, m[1]);
  if (!p || p.type !== "image/jpeg") return null;
  return new Response(bytesOf(p.body), { headers: {
    "Content-Type": p.type, "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=31536000, immutable, s-maxage=300",
    "Content-Security-Policy": "default-src 'none'; sandbox", "Content-Disposition": "inline", "Cross-Origin-Resource-Policy": "cross-origin" } });   // a chat's own page may show it
}
