#!/usr/bin/env node
/* Each game's own icon, the first fill (chat Look, 12 Dec 2026; claude/play-shape-11dec.md L2; src/icons.js).

   It reads the live list (play.logicers.com/api/langs, then /api/<lang>/games in pages of 100: every listed game) and, for each game
   with no logo that is not Logicers' own or the Studio's, opens its address once, as a browser would, reads the icon its page names
   (src/icons.js iconHref: the largest apple-touch-icon, else an icon of 96 px or more, else /apple-touch-icon.png) and fetches that
   picture once. It keeps a picture only if src/icons.js iconCheck says so: PNG, JPEG or WebP by its first bytes, 60 KB at most,
   96 px or more on its short side, not animated. One site at a time per worker, 1 s apart, 8 sites at a time, 12 s a request.
   It prints how many games got an icon and the bytes they add, and keeps the list in notes/icons-<day>.json (no pictures in it).

   Run, on the Mac:   cd ~/games/server/portal && node scripts/icons.mjs
   --send: after the look, sends the pictures to the site (POST /admin/icons, 40 a call, admin key: the variable ADMIN_KEY if set,
   else asked for, as frames.mjs does). The nightly look keeps them fresh after that (again after 30 days) and gives new games theirs.
   --to <address> sends somewhere else (a local run).
     node scripts/icons.mjs --send            node scripts/icons.mjs --send --to http://localhost:8787 */
import fs from "node:fs";
import readline from "node:readline";
import { pathToFileURL } from "node:url";
import { iconHref, iconCheck, ICON, ICONS_MAX } from "../src/icons.js";
import { site } from "../src/check.js";

const BASE = process.env.PLAY_BASE || "https://play.logicers.com";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15";
const PARALLEL = 8, GAP_MS = 1000, TIMEOUT_MS = 12000, READ_BYTES = 256 * 1024;
const OURS = /(^|\.)logicers\.com$/i;

const host = (u) => { try { return new URL(u).hostname.toLowerCase(); } catch { return ""; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const getJson = async (path) => (await fetch(BASE + path, { headers: { "User-Agent": UA } })).json();

/* every listed game with no logo, not Logicers' own nor the Studio's (their pages are ours), one entry per game */
export async function gamesWithout(get) {
  const langs = (await get("/api/langs")).langs.map((l) => l.code), out = [], seen = new Set();
  for (const lang of langs) {
    let from = 0;
    for (let page = 0; page < 300; page++) {
      const d = await get(`/api/${lang}/games?from=${from}&n=100`);
      if (!d || d.ok === false) throw new Error("the list of " + lang + " did not come");
      for (const g of d.games || []) if (!g.logicers && !g.pic && g.url && !OURS.test(host(g.url)) && !seen.has(g.id)) { seen.add(g.id); out.push({ id: g.id, lang, name: g.name, url: g.url }); }
      if (d.next === null || d.next === undefined) break;
      from = d.next;
    }
  }
  return { langs, games: out };
}

async function readBody(r, max) {
  const reader = r.body.getReader(), parts = [];
  let n = 0;
  try { while (n <= max) { const { done, value } = await reader.read(); if (done) break; parts.push(value); n += value.length; } } catch { /* what came */ }
  reader.cancel().catch(() => {});
  return Buffer.concat(parts.map((p) => Buffer.from(p))).subarray(0, max + 1);
}
/* one game: its page, then its icon -> { id, ok, e?, href?, bytes?, data? } */
export async function lookIcon(g, f) {
  f = f || fetch;
  try {
    const r = await f(g.url, { redirect: "follow", headers: { "User-Agent": UA, "Accept": "text/html,*/*" }, signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!r.ok) return { id: g.id, ok: false, e: "page " + r.status };
    if (site(host(r.url || g.url)) !== site(host(g.url))) {             // it ended on another site: not its icon
      try { r.body.cancel(); } catch { /* gone */ }
      return { id: g.id, ok: false, e: "moved" };
    }
    const html = (await readBody(r, READ_BYTES)).toString("utf8"), href = iconHref(html, r.url || g.url);
    if (!href) return { id: g.id, ok: false, e: "nohref" };
    await sleep(GAP_MS);                                                // the same site again: a pause first
    const p = await f(href, { redirect: "follow", headers: { "User-Agent": UA, "Accept": "image/avif,image/webp,image/png,image/*;q=0.8" }, signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!p.ok) return { id: g.id, ok: false, e: "icon " + p.status, href };
    const bytes = new Uint8Array(await readBody(p, ICON.max)), c = iconCheck(bytes);
    if (c.e) return { id: g.id, ok: false, e: c.e, href };
    return { id: g.id, ok: true, href, w: c.w, h: c.h, type: c.type, bytes: bytes.length, data: Buffer.from(bytes).toString("base64") };
  } catch (e) {
    return { id: g.id, ok: false, e: e && e.name === "TimeoutError" ? "timeout" : "no answer" };
  }
}

const args = process.argv.slice(2);
const argOf = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
function ask(q) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(q)) rl.output.write(s); };
    rl.question(q, (a) => { rl.close(); process.stdout.write("\n"); resolve(a.trim()); });
  });
}
/* the pictures -> the site, ICONS_MAX a call; -> { sent, set, skipped: [{ id, e }] } */
export async function send(rows, to, key) {
  const list = rows.filter((r) => r.ok).map((r) => ({ id: r.id, data: r.data }));
  let set = 0;
  const skipped = [];
  for (let i = 0; i < list.length; i += ICONS_MAX) {
    const res = await fetch(to.replace(/\/+$/, "") + "/admin/icons", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, icons: list.slice(i, i + ICONS_MAX) }) });
    const r = await res.json().catch(() => ({ ok: false, e: "answer " + res.status }));
    if (!r.ok) throw new Error("the site said: " + r.e);
    set += r.set;
    for (const s of r.skipped) skipped.push({ id: list[i + s.i].id, e: s.e });
  }
  return { sent: list.length, set, skipped };
}

async function main() {
  const { langs, games } = await gamesWithout(getJson);
  const byHost = new Map();
  for (const g of games) { const h = host(g.url); if (!byHost.has(h)) byHost.set(h, []); byHost.get(h).push(g); }
  const queue = [...byHost.values()].sort((a, b) => b.length - a.length);    // the biggest sites start first
  const rows = [];
  let done = 0;
  const t0 = Date.now();
  process.stdout.write(`${games.length} listed games with no logo, on ${byHost.size} sites, in ${langs.length} languages. Looking`);
  const worker = async () => {
    while (queue.length) {
      const list = queue.shift();
      for (const g of list) {
        rows.push(await lookIcon(g));
        if (++done % 50 === 0) process.stdout.write(".");
        if (list.length > 1) await sleep(GAP_MS);                     // one site, one request at a time
      }
    }
  };
  await Promise.all(Array.from({ length: PARALLEL }, worker));
  const ok = rows.filter((r) => r.ok), bytes = ok.reduce((n, r) => n + r.bytes, 0);
  console.log(` done in ${Math.round((Date.now() - t0) / 1000)} s.\n`);
  console.log(`Icons found: ${ok.length} of ${rows.length}. They add ${(bytes / 1048576).toFixed(1)} MB to the database (${Math.round(bytes / Math.max(1, ok.length) / 1024)} KB each on average).`);
  const why = new Map();
  for (const r of rows.filter((x) => !x.ok)) { const k = String(r.e).split(" ")[0]; why.set(k, (why.get(k) || 0) + 1); }
  console.log("Not kept: " + ([...why.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(", ") || "none"));
  const out = new URL(`../notes/icons-${new Date().toISOString().slice(0, 10)}.json`, import.meta.url);
  fs.writeFileSync(out, JSON.stringify({ when: new Date().toISOString(), base: BASE, found: ok.length, of: rows.length, bytes, games: rows.map(({ data, ...r }) => r) }, null, 1));
  console.log(`Details: ${out.pathname}`);
  if (args.includes("--send")) {
    const to = argOf("--to") || BASE, key = process.env.ADMIN_KEY || (await ask("Admin key: "));
    const r = await send(rows, to, key);
    console.log(`Sent ${r.sent}. Written: ${r.set}. Not written: ${r.skipped.length}.`);
    for (const s of r.skipped.slice(0, 20)) console.log(`  ${s.id}: ${s.e}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => { console.error(e.message || e); process.exit(1); });
