#!/usr/bin/env node
/* Is every listed game still alive? (30 Nov 2026, chat Alive; claude/play-big-29nov.md.)

   Run, on the Mac:   cd ~/games/server/portal && node scripts/alive.mjs
   It reads the live list (play.logicers.com/api/langs, then /api/<lang>/games page by page, so a language of more than 2,000
   games is whole), opens every listed game's address once, as a browser would, and prints a short list for Khayyam:
     1  hidden by the nightly look and waiting for a hand (the queue's Dead links), with what the site answers now
     2  failed now for the first time (not failing in the last run's notes/alive-<day>.json), grouped by site
     3  answered 200 but look empty or parked: a known parking phrase (domain for sale, parked, expired, a hosting default
        page) in a page of under 8 KB of text; a title that says "not found"; or under 2 KB of text with no title or with no
        script, frame, canvas or form on the page (nothing that could draw a game)
     4  moved: the address ended on another host (another site: the nightly look will hide it at its next look; the same
        site: it stays listed), or on the site's front page from a deeper address (probably gone)
     5  not looked at: the site answered 429 or 503, so it was left alone for the rest of the run (as the nightly look does)
   The pace is the nightly look's (src/cron.js Gate, NIGHT.gap): one request at a time to one site, at least 2 s after its last
   answer, 8 sites at a time, so the site with most games sets the time (60 games of one site take about 2 min 15 s; the rest
   runs beside it). Nothing is written to the site unless --hide. The details are kept in notes/alive-<day>.json (the next run
   reads the last one to know what is new).

   What it cannot see: a page that opens, has a title and a script and draws its game with that script (a JavaScript app whose
   files are gone still looks alive here; the Monday review plays the games), a parking page in a language not in PARKING, and a
   game that opens but is not daily any more.

   Usage:  node scripts/alive.mjs [--hide] [--yes] [--langs es,fr] [--all] [--to <address>]
     --hide     after printing, hide the games of 3 (admin key; POST /admin/act hide, reason "alive <day>: ..."), after asking
                "yes"; --yes does not ask. The Worker has no "dead" action: hidden has the same effect (off every row, the page
                answers 410 and noindex, the nightly look no longer reads it) and shows again with Show again on its card
     --langs    only these languages (a quick try:  --langs ga)
     --all      print every line (each section stops at 15 lines otherwise)
     --to       another site (a local run); PLAY_BASE does the same
   The key: the variable ADMIN_KEY (or REVIEW_KEY) if set, else asked for (Enter: the hidden games of 1 are left out). */
import fs from "node:fs";
import readline from "node:readline";
import { pathToFileURL } from "node:url";
import { linkOk, site, hostKey, readHead } from "../src/check.js";
import { Gate, NIGHT } from "../src/cron.js";

export const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15";
export const LIMITS = { parallel: 8, timeout: 12000, read: 300000, hops: 5, emptyBytes: 2048, parkedBytes: 8192, show: 15, failShare: 0.4 };
const OURS = /(^|\.)logicers\.com$/i;
const hostOf = (u) => { try { return new URL(u).hostname.toLowerCase(); } catch (e) { return ""; } };
const REAL = { now: () => Date.now(), sleep: (ms) => new Promise((r) => setTimeout(r, ms)) };

/* ---- what a page is ---- */

/* Words of a parking page, a page for sale or expired, and a hosting default page: English and the languages of the list. A page
   is parked when one of them is in its title or text and it has under LIMITS.parkedBytes of text. Short, on purpose: a page in
   another language is not caught. */
const PHRASES = [
  // for sale, parked, expired
  "domain is for sale", "domain for sale", "domain may be for sale", "domain name is for sale", "this domain is available", "buy this domain",
  "inquire about this domain", "make an offer on this domain", "domain has expired", "domain name has expired", "website has expired",
  "domain is parked", "parked domain", "domain parking", "parked free", "this web page is parked", "this page is parked", "this site is parked",
  "parkingcrew", "sedoparking", "sedo domain parking", "hugedomains", "afternic", "sponsored listings", "future home of something quite cool",
  "domain is not connected to a website",
  // a hosting default page, an account that is shut
  "welcome to nginx", "apache2 ubuntu default page", "apache2 debian default page", "test page for the apache", "default web site page",
  "iis windows server", "index of /", "account suspended", "account has been suspended",
  // es pt fr de it nl pl tr ru ja ko zh sv
  "dominio en venta", "dominio está en venta", "dominio a la venta", "comprar este dominio", "domínio à venda", "domínio está à venda",
  "nom de domaine est à vendre", "domaine est à vendre", "domaine à vendre", "domain steht zum verkauf", "domain ist zu verkaufen",
  "dominio in vendita", "dominio è in vendita", "dit domein is te koop", "domeinnaam te koop", "domein te koop", "domena na sprzedaż",
  "domena jest na sprzedaż", "domena zaparkowana", "alan adı satılık", "satılık alan adı", "домен продаётся", "домен продается", "домен припаркован",
  "домен выставлен на продажу", "このドメインは販売", "ドメインパーキング", "도메인 판매", "이 도메인은 판매", "域名出售", "域名待售", "域名已过期",
  "domänen är till salu", "denna domän är till salu",
];
const esc = (p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ +/g, "\\s+");
export const PARKING = new RegExp(PHRASES.map(esc).join("|"), "iu");
/* a title that says the page is not there (a "soft 404": the page answered 200 anyway), in a page of under parkedBytes of text */
export const NOTFOUND = new RegExp("^\\s*(?:error\\s*)?404\\s*(?:$|[-–—:|.!]|not\\s+found|page|error)|\\bnot\\s+found\\s*$|^\\s*(?:the\\s+)?(?:page|site|app|project|deployment)\\b[^|–—-]{0,30}\\bnot\\s+found"
  + "|p[aá]gina\\s+no\\s+encontrada|p[aá]gina\\s+n[aã]o\\s+encontrada|page\\s+introuvable|seite\\s+nicht\\s+gefunden|pagina\\s+non\\s+trovata|pagina\\s+niet\\s+gevonden"
  + "|sayfa\\s+bulunamad[ıi]|страница\\s+не\\s+найдена|nie\\s+znaleziono\\s+strony|ページが見つかりません|페이지를\\s+찾을\\s+수\\s+없|找不到(?:页面|網頁|页)|页面未找到|sidan\\s+hittades\\s+inte", "iu");

/* the title, the visible text (no script, style, head, comments, tags) with its size in bytes, and whether the page has anything
   that could draw a game: a script, a frame, an embed, a canvas, a video, a form, a meta refresh */
export function pageFacts(html) {
  const s = String(html || "");
  const title = readHead(s).title;
  const app = /<(?:script|iframe|embed|object|canvas|video|audio|form)\b/i.test(s) || /<meta\b[^>]*http-equiv\s*=\s*["']?refresh/i.test(s);
  const text = s.replace(/<!--[\s\S]*?-->/g, " ").replace(/<(script|style|noscript|template|svg|head)\b[\s\S]*?<\/\1\s*>/gi, " ").replace(/<[^>]*>/g, " ")
    .replace(/&#(\d+);/g, (m, n) => { try { return String.fromCodePoint(+n); } catch (e) { return " "; } })
    .replace(/&#x([0-9a-f]+);/gi, (m, n) => { try { return String.fromCodePoint(parseInt(n, 16)); } catch (e) { return " "; } })
    .replace(/&[a-z]+;/gi, " ").replace(/\s+/g, " ").trim();
  return { title, app, text, bytes: Buffer.byteLength(text) };
}
/* -> { verdict: "ok" | "parked" | "empty" | "notfound", why, title, bytes }. A page of LIMITS.read bytes or more is a real page. */
export function judgePage(html) {
  const f = pageFacts(html), out = { title: f.title, bytes: f.bytes };
  if (String(html || "").length >= LIMITS.read) return Object.assign(out, { verdict: "ok" });
  if (f.bytes < LIMITS.parkedBytes) {
    const m = PARKING.exec((f.title || "") + " " + f.text);
    if (m) return Object.assign(out, { verdict: "parked", why: "\"" + m[0].replace(/\s+/g, " ").toLowerCase() + "\"" });
    if (f.title && NOTFOUND.test(f.title)) return Object.assign(out, { verdict: "notfound", why: "title \"" + f.title.slice(0, 40) + "\"" });
  }
  if (f.bytes < LIMITS.emptyBytes && (!f.title || !f.app)) {
    const why = [!f.title && "no title", !f.app && "no script or frame", f.bytes + " bytes of text"].filter(Boolean).join(", ");
    return Object.assign(out, { verdict: "empty", why });
  }
  return Object.assign(out, { verdict: "ok" });
}

/* ---- one look ---- */

async function readText(res, ct) {
  if (!res.body) return "";
  const reader = res.body.getReader(), parts = [];
  let n = 0;
  try { while (n < LIMITS.read) { const { done, value } = await reader.read(); if (done) break; parts.push(Buffer.from(value.buffer, value.byteOffset, value.byteLength)); n += value.byteLength; } } catch (e) { /* what came is enough */ }
  try { await reader.cancel(); } catch (e) { /* done */ }
  const buf = Buffer.concat(parts);
  const cs = (/charset=([\w-]+)/i.exec(ct || "") || /<meta[^>]+charset\s*=\s*["']?([\w-]+)/i.exec(buf.subarray(0, 2048).toString("latin1")) || [])[1] || "utf-8";
  try { return new TextDecoder(cs).decode(buf); } catch (e) { return buf.toString("utf8"); }
}
const failWhy = (e) => {
  const msg = String(e && (e.name + " " + e.message + " " + (e.cause && (e.cause.code || e.cause.message))) || e);
  if (/timeout|abort/i.test(msg)) return { result: "check", why: "timeout" };
  if (/ENOTFOUND|EAI_AGAIN|getaddrinfo|dns|resolve/i.test(msg)) return { result: "gone", why: "no such name" };
  if (/CERT|TLS|SSL|altname|issuer|self.signed/i.test(msg)) return { result: "check", why: "certificate" };
  if (/ECONNREFUSED/i.test(msg)) return { result: "check", why: "refused" };
  return { result: "check", why: "no answer" };
};

/* the look at one address -> { result: ok | parked | empty | notfound | moved | gone | check | held, status, final, why, moved?, title?, bytes? }
   gone: 404, 410, 530 or a name that does not resolve (what the nightly look counts toward dead); check: anything else that
   did not open (403, 5xx, a time-out, a certificate); held: the site answered 429 or 503 earlier in the run and is left alone.
   Every request waits for the site's turn at the gate. */
export async function lookAt(url, o) {
  o = o || {};
  const doFetch = o.fetch || globalThis.fetch, gate = o.gate;
  const first = linkOk(url);
  if (!first) return { result: "gone", status: 0, final: url, why: "not a web address" };
  const from = hostKey(first.hostname);
  let at = first;
  for (let hop = 0; ; hop++) {
    const rel = gate ? await gate.enter(hostKey(at.hostname)) : () => {};
    if (!rel) return { result: "held", status: gate.stopped(hostKey(at.hostname)), final: at.href, why: "the site answered " + gate.stopped(hostKey(at.hostname)) };
    let res;
    try {
      res = await doFetch(at.href, { method: "GET", redirect: "manual", signal: AbortSignal.timeout(o.timeout || LIMITS.timeout),
        headers: { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5", "Accept-Language": o.lang || "en" } });
    } catch (e) { rel(0); return Object.assign({ status: 0, final: at.href }, failWhy(e)); }
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      try { res.body && res.body.cancel(); } catch (e) { /* gone */ }
      rel(res.status);
      if (hop >= LIMITS.hops) return { result: "check", status: res.status, final: at.href, why: "too many redirects" };
      let next;
      try { next = new URL(res.headers.get("location"), at.href); } catch (e) { return { result: "check", status: res.status, final: at.href, why: "bad redirect" }; }
      const ok = linkOk(next.href);
      if (!ok) {
        const other = site(next.hostname) !== site(first.hostname);
        return other ? { result: "moved", moved: "site", status: res.status, final: next.href, why: "to an address we do not open" } : { result: "check", status: res.status, final: next.href, why: "to an address we do not open" };
      }
      at = ok;
      continue;
    }
    const status = res.status, ct = res.headers.get("content-type") || "";
    let html = null;
    if (status >= 200 && status < 300 && (/html|xml|text\/plain/i.test(ct) || !ct)) html = await readText(res, ct);
    else { try { res.body && res.body.cancel(); } catch (e) { /* gone */ } }
    rel(status);
    const final = at.href, to = hostKey(at.hostname);
    const base = { status, final };
    if (to !== from) return Object.assign(base, { result: "moved", moved: site(to) !== site(from) ? "site" : "host" });
    if (status === 429 || status === 503) return Object.assign(base, { result: "held", why: "the site answered " + status });
    if (status === 404 || status === 410 || status === 530) return Object.assign(base, { result: "gone" });
    if (status < 200 || status >= 300) return Object.assign(base, { result: "check" });
    if (hop > 0 && at.pathname === "/" && first.pathname !== "/" && !at.search) return Object.assign(base, { result: "moved", moved: "front", why: "sent to the front page" });
    if (html === null) return Object.assign(base, { result: "ok" });
    const j = judgePage(html);
    return Object.assign(base, { result: j.verdict, why: j.why, title: j.title, bytes: j.bytes });
  }
}

/* the whole list, one site at a time, 8 sites at a time -> the looks, in the list's order. entries: [{ url, lang, ... }]. The next
   look is the first of those waiting whose site is free; a site that answered 429 or 503 is left alone (its games: held). */
export async function scan(entries, o) {
  o = o || {};
  const io = o.io || REAL, gate = new Gate(io, o.gap === undefined ? NIGHT.gap : o.gap);
  const looks = new Array(entries.length).fill(null), pending = entries.map((e, i) => i), hosts = entries.map((e) => hostKey(hostOf(e.url)));
  let done = 0;
  const take = () => {
    for (let k = 0; k < pending.length; k++) {
      const i = pending[k], h = hosts[i];
      if (gate.stopped(h)) { pending.splice(k--, 1); looks[i] = { result: "held", status: gate.stopped(h), final: entries[i].url, why: "the site answered " + gate.stopped(h) }; done++; continue; }
      if (gate.free(h)) { pending.splice(k, 1); return i; }
    }
    return -1;
  };
  const worker = async () => {
    for (;;) {
      if (!pending.length) return;
      const i = take();
      if (i < 0) {
        if (!pending.length) return;
        let w = Infinity;
        for (const j of pending) w = Math.min(w, gate.wait(hosts[j]));
        await io.sleep(Math.min(Math.max(w === Infinity ? 100 : w, 1), 250));
        continue;
      }
      let r;
      try { r = await lookAt(entries[i].url, { fetch: o.fetch, gate, lang: entries[i].lang, timeout: o.timeout }); } catch (e) { r = { result: "check", status: 0, final: entries[i].url, why: "no answer" }; }
      looks[i] = r;
      if (o.progress && ++done % 50 === 0) o.progress(done);
    }
  };
  await Promise.all(Array.from({ length: Math.min(o.parallel || LIMITS.parallel, entries.length) }, worker));
  return looks;
}

/* ---- the site: the list, the queue, hide ---- */

/* every listed game that is not Logicers' own, from /api/<lang>/games pages of 100 -> [{ id, lang, name, url }] */
export async function listGames(get, only) {
  const langs = (await get("/api/langs")).langs.map((l) => l.code).filter((c) => !only || only.includes(c));
  const out = [], seen = new Set();
  for (const lang of langs) {
    let from = 0;
    for (let page = 0; page < 300; page++) {
      const d = await get(`/api/${lang}/games?from=${from}&n=100`);
      if (!d || d.ok === false) throw new Error("the list of " + lang + " did not come");
      for (const g of d.games || []) if (!g.logicers && g.url && !OURS.test(hostOf(g.url)) && !seen.has(g.id)) { seen.add(g.id); out.push({ id: g.id, lang, name: g.name, url: g.url }); }
      if (d.next === null || d.next === undefined) break;
      from = d.next;
    }
  }
  return { langs, games: out };
}
/* the queue's Dead links: the games the nightly look hid (and the listed ones with a "check by hand" card) -> { role, cards } */
export async function deadCards(post, key) {
  const cards = [];
  let role = "", before;
  for (let page = 0; page < 100; page++) {
    const r = await post("/admin/queue", Object.assign({ key, filter: "dead" }, before ? { before } : {}));
    if (!r || !r.ok) throw new Error(r && r.e === "key" ? "the key was refused" : "the queue said: " + (r && r.e));
    role = r.role; cards.push(...r.cards);
    if (r.next === null || r.next === undefined) break;
    before = r.next;
  }
  return { role, cards };
}
export const hideReason = (day, r) => ("alive " + day + ": " + r.result + (r.why ? " " + r.why : "")).slice(0, 120);
/* hide the games -> { done, failed: [{ id, e }] } */
export async function hideGames(post, key, rows, day, io) {
  const out = { done: 0, failed: [] };
  for (const r of rows) {
    const a = await post("/admin/act", { key, game: r.id, action: "hide", reason: hideReason(day, r) });
    if (a && a.ok) out.done++; else out.failed.push({ id: r.id, e: a && a.e });
    await (io || REAL).sleep(150);
  }
  return out;
}

/* ---- the short list ---- */

const clip = (s, n) => { s = String(s || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
const where = (u) => { try { const x = new URL(u); return x.host.replace(/^www\./, "") + (x.pathname === "/" ? "" : x.pathname); } catch (e) { return String(u); } };
const reasonOf = (r) => (r.status ? String(r.status) : r.why || "no answer");
const num = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const dur = (s) => (s < 90 ? Math.round(s) + " s" : Math.floor(s / 60) + " min " + String(Math.round(s % 60)).padStart(2, "0") + " s");

/* rows: the looks of the listed games ({ id, lang, name, url, result, ... }); hidden: the looks of the hidden ones ({ ..., nightly,
   text }); prev: the last run's notes (or null); cards: ids of listed games the nightly look has a "check by hand" card for;
   checkCards: how many. -> { counts, sections: { hidden, failed, empty, moved, held }, lines } */
export function buildReport(o) {
  const rows = o.rows, hidden = o.hidden || [], prev = o.prev || null, all = !!o.all;
  const by = (re) => rows.filter((r) => re.test(r.result));
  const failing = by(/^(gone|check)$/), empty = by(/^(parked|empty|notfound)$/), moved = by(/^moved$/), held = by(/^held$/);
  const prevFailing = new Set(prev ? (prev.rows || []).filter((r) => r.kind === "listed" && /^(gone|check)$/.test(r.result)).map((r) => r.id) : []);
  const fresh = failing.filter((r) => !prevFailing.has(r.id)), still = failing.length - fresh.length;
  const counts = { looked: rows.length, fine: by(/^ok$/).length, failed: failing.length, first: fresh.length, still, empty: empty.length, moved: moved.length, held: held.length,
    hidden: hidden.length, hiddenAnswering: hidden.filter((h) => h.result === "ok").length };
  const lines = [];
  const cap = (list) => (all ? list : list.slice(0, LIMITS.show));
  const more = (list) => (!all && list.length > LIMITS.show ? ["   … and " + (list.length - LIMITS.show) + " more (--all, or notes/alive-" + o.day + ".json)"] : []);
  const head = (n, t) => { lines.push(""); lines.push(n + ". " + t); };

  lines.push(`Alive, ${o.day}: looked at ${num(rows.length)} listed games (${o.langs} languages, ${num(o.sites)} sites) in ${dur(o.took)}.`);
  lines.push(`  fine ${num(counts.fine)} · failed ${counts.failed} · empty or parked ${counts.empty} · moved ${counts.moved} · not looked at ${counts.held}`);
  const share = rows.length ? counts.failed / rows.length : 0;
  if (share >= LIMITS.failShare) lines.push(`  ${Math.round(share * 100)}% did not open: look at the connection first, these numbers are probably not the games' fault.`);

  /* 1 hidden by the nightly look */
  const kinds = {};
  for (const h of hidden) kinds[h.nightly] = (kinds[h.nightly] || 0) + 1;
  const nowOf = (r) => (r.result === "held" ? "not looked at" : /^(gone|check)$/.test(r.result) ? reasonOf(r) : r.result);
  head(1, `Hidden by the nightly look, waiting for a hand: ${hidden.length}`);
  if (o.noKey) lines.push("   (no key given: the queue was not read)");
  else {
    lines.push("   " + (Object.entries(kinds).map(([k, n]) => k + " " + n).join(" · ") || "none") + (counts.hiddenAnswering ? ` · ${counts.hiddenAnswering} answer again now` : "")
      + (o.checkCards ? ` · and ${o.checkCards} still listed with a "check by hand" card` : ""));
    for (const h of cap(hidden)) lines.push(`   ${h.nightly} · ${h.lang} · ${clip(h.name, 26)} · ${clip(h.text, 44)} · now: ${nowOf(h)}`);
    lines.push(...more(hidden));
  }

  /* 2 failed, first time, by site */
  head(2, `Failed now, for the first time: ${fresh.length}` + (still ? ` (${still} more were failing already)` : "") + (prev ? "" : " (the first run: every failure counts as new)"));
  const groups = new Map();
  for (const r of fresh) { const k = hostKey(hostOf(r.url)) + "|" + reasonOf(r); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r); }
  const glist = [...groups.values()].sort((a, b) => b.length - a.length || a[0].lang.localeCompare(b[0].lang));
  for (const g of cap(glist)) {
    const r = g[0], tag = o.cards && o.cards.has(r.id) ? " (the nightly look has a card)" : "";
    lines.push(g.length > 1 ? `   ${reasonOf(r)} · ${hostKey(hostOf(r.url))} · ${g.length} games (${[...new Set(g.map((x) => x.lang))].slice(0, 6).join(" ")})`
      : `   ${reasonOf(r)} · ${r.lang} · ${clip(r.name, 28)} · ${clip(where(r.url), 52)}${tag}`);
  }
  lines.push(...more(glist));

  /* 3 empty or parked */
  head(3, `200, but empty or parked: ${empty.length}` + (empty.length ? "  (--hide writes these as hidden)" : ""));
  const elist = empty.slice().sort((a, b) => a.result.localeCompare(b.result) || a.lang.localeCompare(b.lang));
  for (const r of cap(elist)) lines.push(`   ${r.result} · ${r.lang} · ${clip(r.name, 26)} · ${clip(r.why, 40)} · ${clip(where(r.url), 44)}`);
  lines.push(...more(elist));

  /* 4 moved */
  head(4, `Moved: ${moved.length}`);
  const how = { site: "another site: the nightly look will hide it", host: "same site, other host: stays listed", front: "sent to the front page: probably gone" };
  const rank = { site: 0, front: 1, host: 2 };
  const mlist = moved.slice().sort((a, b) => (rank[a.moved] - rank[b.moved]) || a.lang.localeCompare(b.lang));
  for (const r of cap(mlist)) lines.push(`   ${r.lang} · ${clip(r.name, 24)} · ${clip(where(r.url), 36)} → ${clip(where(r.final), 44)} · ${how[r.moved] || r.moved}`);
  lines.push(...more(mlist));

  /* 5 not looked at */
  const hostsHeld = new Map();
  for (const r of held) { const h = hostKey(hostOf(r.url)); const x = hostsHeld.get(h) || { n: 0, status: r.status }; x.n++; hostsHeld.set(h, x); }
  head(5, `Not looked at (the site answered 429 or 503, left alone for this run): ${held.length}`);
  for (const [h, x] of [...hostsHeld.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, all ? 1e9 : LIMITS.show)) lines.push(`   ${h} · ${x.n} games · ${x.status || "429/503"}`);
  return { counts, sections: { hidden, failed: fresh, empty, moved, held }, lines };
}

/* ---- notes ---- */

export function lastNotes(dir, day) {
  let best = null;
  try { for (const f of fs.readdirSync(dir)) { const m = /^alive-(\d{4}-\d{2}-\d{2})\.json$/.exec(f); if (m && m[1] < day && (!best || m[1] > best.day)) best = { day: m[1], file: f }; } } catch (e) { return null; }
  if (!best) return null;
  try { const n = JSON.parse(fs.readFileSync(new URL(best.file, dirUrl(dir)), "utf8")); n.file = best.file; return n; } catch (e) { return null; }
}
const dirUrl = (dir) => (dir instanceof URL ? dir : pathToFileURL(String(dir).replace(/\/*$/, "/")));

/* ---- the run ---- */

/* o: { get(path), post(path, body), fetch, io, key, hide, yes, confirm(q), langs, all, out(line), notesDir, day, base, progress, parallel, gap, timeout } */
export async function run(o) {
  const io = o.io || REAL, out = o.out || ((l) => console.log(l));
  const day = o.day || new Date().toISOString().slice(0, 10);
  let hiddenCards = [], role = "";
  if (o.key) {
    const d = await deadCards(o.post, o.key);
    role = d.role; hiddenCards = d.cards;
    if (o.hide && role !== "admin") throw new Error("--hide needs the admin key; this key is the " + role + " key");
  } else if (o.hide) throw new Error("--hide needs the admin key");
  const list = await listGames(o.get, o.langs);
  const entries = list.games.map((g) => Object.assign({ kind: "listed" }, g));
  const ids = new Set(entries.map((e) => e.id));
  for (const c of hiddenCards) if (c.status !== "listed" && c.url && !ids.has(c.id)) entries.push({ kind: "hidden", id: c.id, lang: c.lang, name: c.name, url: c.url, card: c });
  const sites = new Set(entries.map((e) => hostKey(hostOf(e.url))));
  out(`${num(list.games.length)} listed games (${num(sites.size)} sites) in ${list.langs.length} languages` + (hiddenCards.length ? `, and ${hiddenCards.filter((c) => c.status !== "listed").length} hidden ones to look at again` : "") + ". One request at a time to a site, 2 s apart. Looking…");
  const t0 = io.now();
  const looks = await scan(entries, { fetch: o.fetch, io, parallel: o.parallel, gap: o.gap, timeout: o.timeout, progress: o.progress });
  const took = (io.now() - t0) / 1000;
  const rows = [], hidden = [];
  entries.forEach((e, i) => {
    const r = Object.assign({ id: e.id, lang: e.lang, name: e.name, url: e.url, kind: e.kind }, looks[i]);
    if (e.kind === "listed") { rows.push(r); return; }
    const kinds = (e.card.rows || []).map((x) => x.kind);
    hidden.push(Object.assign(r, { status_was: e.card.status, nightly: kinds.find((k) => k !== "check") || (kinds.length ? "check" : e.card.status),
      text: ((e.card.rows || [])[0] || {}).text || e.card.status }));
  });
  const listedCards = hiddenCards.filter((c) => c.status === "listed" && (c.rows || []).some((x) => x.kind === "check"));   // not a "scam pop-up" card (23 Dec 2026): the page opens
  const prev = o.notesDir ? lastNotes(o.notesDir, day) : null;
  const cardIds = new Set(listedCards.map((c) => c.id));
  const rep = buildReport({ rows, hidden, prev, day, langs: list.langs.length, sites: sites.size, took, all: o.all, noKey: !o.key, cards: cardIds, checkCards: listedCards.length });
  for (const l of rep.lines) out(l);
  if (prev) out(`\n(compared with ${prev.file})`);

  const notes = { when: new Date().toISOString(), day, base: o.base || "", took_s: Math.round(took), counts: rep.counts, previous: prev ? prev.file : null,
    rows: rows.filter((r) => r.result !== "ok").map((r) => ({ id: r.id, lang: r.lang, name: r.name, url: r.url, kind: "listed", result: r.result, status: r.status, final: r.final, moved: r.moved, why: r.why, title: r.title, bytes: r.bytes })),
    hidden: hidden.map((h) => ({ id: h.id, name: h.name, lang: h.lang, status: h.status_was, nightly: h.nightly, text: h.text, now: h.result, final: h.final })), check_cards: listedCards.length };
  let file = null;
  if (o.notesDir) { file = new URL("alive-" + day + ".json", dirUrl(o.notesDir)); fs.writeFileSync(file, JSON.stringify(notes, null, 1)); out(`\nDetails: ${file.pathname}`); }

  if (o.hide) {
    const targets = rows.filter((r) => /^(parked|empty|notfound)$/.test(r.result));
    if (!targets.length) out("\nNothing to hide.");
    else {
      const yes = o.yes || /^y(es)?$/i.test(await o.confirm(`\nHide these ${targets.length} (section 3)? Type yes: `));
      if (!yes) out("Nothing hidden.");
      else {
        const r = await hideGames(o.post, o.key, targets, day, io);
        out(`Hidden ${r.done} of ${targets.length}: they leave every row within 5 minutes and their pages answer 410. Show again: the queue, filter All, the game, Show again.`);
        for (const f of r.failed.slice(0, 20)) out(`  ${f.id}: ${f.e}`);
      }
    }
  } else if (rep.counts.empty) out("\nTo hide section 3: node scripts/alive.mjs --hide");
  return { rep, notes, file };
}

/* ---- from the Terminal ---- */

function ask(q) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(q)) rl.output.write(s); };
    rl.question(q, (a) => { rl.close(); process.stdout.write("\n"); resolve(a.trim()); });
  });
}
const confirm = (q) => new Promise((resolve) => {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  rl.question(q, (a) => { rl.close(); resolve(a.trim()); });
});

async function main() {
  const args = process.argv.slice(2), argOf = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
  if (args.includes("--help") || args.includes("-h")) { console.log("Usage: node scripts/alive.mjs [--hide] [--yes] [--langs es,fr] [--all] [--to <address>]"); return; }
  const base = (argOf("--to") || process.env.PLAY_BASE || "https://play.logicers.com").replace(/\/+$/, "");
  const get = async (path) => {
    for (let k = 0; ; k++) {
      try { const r = await fetch(base + path, { headers: { "User-Agent": UA } }); if (r.ok) return await r.json(); if (k >= 2) throw new Error("answer " + r.status); } catch (e) { if (k >= 2) throw e; }
      await REAL.sleep(3000);
    }
  };
  const post = async (path, body) => (await fetch(base + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })).json().catch(() => ({ ok: false, e: "no answer" }));
  let key = process.env.ADMIN_KEY || process.env.REVIEW_KEY || "";
  if (!key) key = await ask(args.includes("--hide") ? "Admin key: " : "Admin key (Enter: leave out the hidden games): ");
  const langs = argOf("--langs") ? argOf("--langs").split(",").map((s) => s.trim()).filter(Boolean) : null;
  await run({ get, post, key, base, hide: args.includes("--hide"), yes: args.includes("--yes"), confirm, langs, all: args.includes("--all"),
    notesDir: new URL("../notes/", import.meta.url), progress: () => process.stdout.write(".") });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => { console.error("Stopped:", e.message); process.exit(1); });
