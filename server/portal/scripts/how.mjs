#!/usr/bin/env node
/* Play Logicers — how a game plays, in two to four sentences, for its page (22 Dec 2026; claude/play-pages-22dec.md; the model:
   scripts/tags.mjs). Google stopped showing the pages of single English games in December: a page had one line of its own. The texts
   are written by a chat that opened each game, never made up and never the maker's own words, into seed/how-<lang>-<n>.json:
     [{ "slug": "daily-orbs", "how": "…" }]     slug: the last part of the page's address, play.logicers.com/en/g/daily-orbs/

   Run, on the Mac:   cd ~/games/server/portal && node scripts/how.mjs
   It reads every seed/how-*.json (or the files named), checks each text (HOW: its length, whole sentences, no text twice) and prints
   the games and the problems. Nothing is sent.

   --send: then sends them to the site (POST /admin/how, admin key: the variable ADMIN_KEY if set, else asked for), 100 a call. A text
   sent again changes nothing; a corrected file corrects; an empty text ("") takes the game's text off.
   --to <address> sends somewhere else (a local run). */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { SEED, ask } from "./tags.mjs";
import { howOk } from "../src/how.js";
import { slugOk } from "../src/util.js";

export const HOW_FILE = /^how-([a-z]{2,3}(?:-[a-z]+)?)(?:-\d+)?\.json$/;
export const PART = 100;
export const howFiles = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => HOW_FILE.test(f)).sort().map((f) => path.join(dir, f)) : []);

/* files -> { entries: [{ slug, how, lang, file }], problems: [text] }: an entry with a problem is left out; a game twice in one
   language keeps the first; a text on two games is a problem on the second */
export function readHow(files) {
  const entries = [], problems = [], games = new Map(), texts = new Map();
  for (const f of files) {
    const name = path.basename(f), m = HOW_FILE.exec(name);
    if (!m) { problems.push(name + ": not a text file's name (how-<lang>-<n>.json)"); continue; }
    let list;
    try { list = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { problems.push(name + ": not JSON (" + e.message + ")"); continue; }
    if (!Array.isArray(list)) { problems.push(name + ": not a list"); continue; }
    list.forEach((x, i) => {
      const at = name + " #" + (i + 1) + (x && x.slug ? " " + x.slug : "");
      if (!x || !slugOk(x.slug)) { problems.push(at + ": no slug"); return; }
      const r = howOk(x.how);
      if (r.e) { problems.push(at + ": " + r.e); return; }
      const k = m[1] + " " + x.slug;
      if (games.has(k)) { problems.push(at + ": also in " + games.get(k) + ", that one kept"); return; }
      if (r.how && texts.has(r.how)) { problems.push(at + ": the same text as " + texts.get(r.how)); return; }
      games.set(k, at); if (r.how) texts.set(r.how, at);
      entries.push({ slug: x.slug, how: r.how, lang: m[1], file: name });
    });
  }
  return { entries, problems };
}

/* entries -> the site, PART a call -> { sent, set, same, skipped: [{ slug, e }] } */
export async function send(entries, to, key) {
  let set = 0, same = 0;
  const skipped = [];
  for (let i = 0; i < entries.length; i += PART) {
    const part = entries.slice(i, i + PART);
    const res = await fetch(to.replace(/\/+$/, "") + "/admin/how", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, games: part.map((x) => ({ slug: x.slug, how: x.how, lang: x.lang })) }) });
    const r = await res.json().catch(() => ({ ok: false, e: "answer " + res.status }));
    if (!r.ok) throw new Error("the site said: " + r.e);
    set += r.set; same += r.same;
    for (const s of r.skipped) skipped.push({ slug: part[s.i].slug, e: s.e });
  }
  return { sent: entries.length, set, same, skipped };
}

async function main() {
  const args = process.argv.slice(2), named = [];
  let to = process.env.PLAY_BASE || "https://play.logicers.com";
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--to") to = args[++i];
    else if (args[i] !== "--send") named.push(path.resolve(args[i]));
  }
  const files = named.length ? named : howFiles(SEED);
  if (!files.length) { console.log("No text files (server/portal/seed/how-<lang>-<n>.json)."); process.exit(1); }
  const { entries, problems } = readHow(files);
  console.log(`${files.length} files: ${files.map((f) => path.basename(f)).join(", ")}. ${entries.length} games with a text.`);
  if (problems.length) { console.log(`Left out (${problems.length}):`); for (const p of problems) console.log("  " + p); }
  if (!args.includes("--send")) { console.log("\nTo send them to the site: node scripts/how.mjs --send"); return; }
  const key = process.env.ADMIN_KEY || (await ask("Admin key: "));
  const r = await send(entries, to, key);
  console.log(`\nSent ${r.sent}. Written: ${r.set}. Already there: ${r.same}. Not written: ${r.skipped.length}.`);
  for (const s of r.skipped.slice(0, 40)) console.log(`  ${s.e}  ${s.slug}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => { console.error("Stopped:", e.message); process.exit(1); });
