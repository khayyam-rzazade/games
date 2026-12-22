/* Play Logicers — how a game plays: two to four sentences under a game's buttons (22 Dec 2026; claude/play-pages-22dec.md).
   Why: a game's page had one line of its own (60 characters), and Google stopped showing a third of the English ones in December.
   What: true sentences by someone who opened the game, in the language of the page's games, in our own words. games.how; games.how_at the
   day it was written (the sitemap's date, so Google reads the page again; IndexNow tells Bing and the others).
     POST /admin/how { key, games: [{ slug, how, lang? }] }   (admin key; at most HOW.call a call)
          -> { set, same, skipped: [{ i, e }] }: by the game's slug in its language ("en" when none); "" takes the text off. e: slug, lang,
             how (its length, or not whole sentences), twice, nogame (no game of the makers' at that address)
   The page shows it, its description for Google takes the line and as many whole sentences as fit (descOf), and the page's data carries it. */
import { all, st } from "./db.js";
import { json, bad, clock, cleanText, slugOk } from "./util.js";
import { isLang } from "./langs.js";
export const HOW = { min: 120, max: 480, call: 200, desc: 155 };
/* a text as it is kept, or what is wrong with it: { how } or { e }. "" is no text (it takes one off) */
export function howOk(x) {
  if (x === "") return { how: "" };
  const how = typeof x === "string" ? cleanText(x, 1, HOW.max) : null;
  if (how === null) return { e: "longer than " + HOW.max + " characters, or not a text" };
  if ([...how].length < HOW.min) return { e: "shorter than " + HOW.min + " characters" };
  if (!/[.!?。！？।؟]["”»)]?$/.test(how) || !/^["“«(¿¡]?[\p{Lu}\p{Lo}\p{N}]/u.test(how)) return { e: "not whole sentences" };
  if (/https?:|www\.|<|>/i.test(how)) return { e: "holds an address or a tag" };
  return { how };
}
const sentences = (s) => s.match(/[^.!?。！？।؟]+(?:[.!?。！？।؟]+["”»)]?(?=\s|$)|[.!?。！？।؟]+(?!\s|$)[^.!?。！？।؟]*)*\s*/g) || [s];
/* a page's description for Google: the game's line, then as many whole sentences of its text as fit in HOW.desc characters */
export function descOf(line, how) {
  let out = String(line || "").trim();
  if (!how) return out;
  if (out && !/[.!?。！？।؟]$/.test(out)) out += ".";
  for (const x of sentences(how)) {
    const next = (out ? out + " " : "") + x.trim();
    if ([...next].length > HOW.desc) break;
    out = next;
  }
  return out;
}
export async function howSave(env, b) {
  if (!Array.isArray(b.games) || !b.games.length) return bad("games");
  if (b.games.length > HOW.call) return bad("big", 413);
  const skipped = [], items = [], seen = new Set(), at = clock(), stmts = [];
  b.games.forEach((x, i) => {
    const lang = x && x.lang !== undefined ? x.lang : "en";
    if (!x || !slugOk(x.slug)) { skipped.push({ i, e: "slug" }); return; }
    if (!isLang(lang)) { skipped.push({ i, e: "lang" }); return; }
    const r = howOk(x.how);
    if (r.e) { skipped.push({ i, e: "how" }); return; }
    const k = lang + " " + x.slug;
    if (seen.has(k)) { skipped.push({ i, e: "twice" }); return; }
    seen.add(k); items.push({ i, lang, slug: x.slug, how: r.how || null, k });
  });
  const have = new Map();
  for (const lang of [...new Set(items.map((x) => x.lang))]) {
    const slugs = items.filter((x) => x.lang === lang).map((x) => x.slug);
    for (let j = 0; j < slugs.length; j += 90) {
      const part = slugs.slice(j, j + 90);
      for (const g of await all(env, `SELECT id, slug, how FROM games WHERE lang = ? AND source NOT IN ('logicers', 'studio') AND slug IN (${part.map(() => "?").join(",")})`, lang, ...part)) have.set(lang + " " + g.slug, g);
    }
  }
  let same = 0;
  for (const x of items) {
    const g = have.get(x.k);
    if (!g) { skipped.push({ i: x.i, e: "nogame" }); continue; }
    if ((g.how || null) === x.how) { same++; continue; }                     // sent again: its day stays, so Google is not told of a change
    stmts.push(st(env, "UPDATE games SET how = ?, how_at = ? WHERE id = ?", x.how, at, g.id));
  }
  for (let j = 0; j < stmts.length; j += 90) await env.DB.batch(stmts.slice(j, j + 90));
  skipped.sort((p, q) => p.i - q.i);
  return json({ ok: true, set: stmts.length, same, skipped });
}
