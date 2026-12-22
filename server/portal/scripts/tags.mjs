#!/usr/bin/env node
/* Play Logicers — the games' topics to the site (chat Topics, 6 Dec 2026; claude/play-findability-6dec.md, "Topics"; the model:
   scripts/frames.mjs). The topics are src/topics.js (26, the whole vocabulary); the chats Tag1 and Tag2 wrote them for the English
   games into seed/tags-en-1.json and seed/tags-en-2.json: [{ "url": "<the seed's address>", "tags": ["anime"] }], only games with a tag.

   Run, on the Mac:   cd ~/games/server/portal && node scripts/tags.mjs
   It reads every seed/tags-<lang>-<n>.json (or the files named), checks each entry against the vocabulary (at most 3 topics a game,
   each from src/topics.js) and prints the games, the problems and the count per topic, with the topics that reach a page
   (12 games; the site counts only listed games). Nothing is sent.

   --send: then sends them to the site (POST /admin/tags, admin key: the variable ADMIN_KEY if set, else asked for, as import.mjs
   does), 200 a call. Each game's topics become exactly the file's, so sending again changes nothing and a corrected file corrects.
   --to <address> sends somewhere else (a local run).
     node scripts/tags.mjs --send            node scripts/tags.mjs --send --to http://localhost:8787 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath, pathToFileURL } from "node:url";
import { TOPICS, TOPIC_MAX, TOPIC_MIN, isTopic } from "../src/topics.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const SEED = path.join(HERE, "..", "seed");
/* a tag file's name: tags-<lang>-<n>.json (or tags-<lang>.json); the language is the game's */
export const TAG_FILE = /^tags-([a-z]{2,3}(?:-[a-z]+)?)(?:-\d+)?\.json$/;
export const PART = 200;
/* a game seed of seed/ (the import's): every .json but the tag files and the texts (how.mjs), which sit beside them (import.mjs and the seed tests skip them) */
export const isGameSeed = (f) => f.endsWith(".json") && !/^(?:tags|how)-/.test(path.basename(f));

/* every tag file of a folder, in name order */
export function tagFiles(dir) {
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => TAG_FILE.test(f)).sort().map((f) => path.join(dir, f)) : [];
}

/* files -> { entries: [{ url, tags, lang, file }], problems: [text] }: an entry with a problem is left out; the same address twice
   in one language keeps the first */
export function readTags(files) {
  const entries = [], problems = [], seen = new Map();
  for (const f of files) {
    const name = path.basename(f), m = TAG_FILE.exec(name);
    if (!m) { problems.push(name + ": not a tag file's name (tags-<lang>-<n>.json)"); continue; }
    let list;
    try { list = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { problems.push(name + ": not JSON (" + e.message + ")"); continue; }
    if (!Array.isArray(list)) { problems.push(name + ": not a list"); continue; }
    list.forEach((x, i) => {
      const at = name + " #" + (i + 1);
      if (!x || typeof x.url !== "string" || !/^https:\/\//.test(x.url)) { problems.push(at + ": no address"); return; }
      if (!Array.isArray(x.tags)) { problems.push(at + ": no tags  " + x.url); return; }
      const bad = x.tags.filter((t) => !isTopic(t));
      if (bad.length) { problems.push(at + ": not a topic: " + bad.join(", ") + "  " + x.url); return; }
      const tags = [...new Set(x.tags)];
      if (tags.length > TOPIC_MAX) { problems.push(at + ": more than " + TOPIC_MAX + " topics  " + x.url); return; }
      const k = m[1] + " " + x.url;
      if (seen.has(k)) { problems.push(at + ": also in " + seen.get(k) + ", that one kept  " + x.url); return; }
      seen.set(k, at);
      entries.push({ url: x.url, tags, lang: m[1], file: name });
    });
  }
  return { entries, problems };
}

/* entries -> { lang: { topic: games } } */
export function countOf(entries) {
  const out = {};
  for (const e of entries) {
    const c = out[e.lang] || (out[e.lang] = Object.fromEntries(TOPICS.map((t) => [t, 0])));
    for (const t of e.tags) c[t]++;
  }
  return out;
}

/* entries -> the site, PART a call -> { sent, set, tags, skipped: [{ url, e }] } */
export async function send(entries, to, key) {
  let set = 0, tags = 0;
  const skipped = [];
  for (let i = 0; i < entries.length; i += PART) {
    const part = entries.slice(i, i + PART);
    const res = await fetch(to.replace(/\/+$/, "") + "/admin/tags", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, games: part.map((x) => ({ url: x.url, tags: x.tags, lang: x.lang })) }) });
    const r = await res.json().catch(() => ({ ok: false, e: "answer " + res.status }));
    if (!r.ok) throw new Error("the site said: " + r.e);
    set += r.set; tags += r.tags;
    for (const s of r.skipped) skipped.push({ url: part[s.i].url, e: s.e });
  }
  return { sent: entries.length, set, tags, skipped };
}

export function ask(q) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(q)) rl.output.write(s); };
    rl.question(q, (a) => { rl.close(); process.stdout.write("\n"); resolve(a.trim()); });
  });
}

async function main() {
  const args = process.argv.slice(2), named = [];
  let to = process.env.PLAY_BASE || "https://play.logicers.com";
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--to") to = args[++i];
    else if (args[i] !== "--send") named.push(path.resolve(args[i]));
  }
  const files = named.length ? named : tagFiles(SEED);
  if (!files.length) { console.log("No tag files (server/portal/seed/tags-<lang>-<n>.json)."); process.exit(1); }
  const { entries, problems } = readTags(files);
  console.log(`${files.length} files: ${files.map((f) => path.basename(f)).join(", ")}. ${entries.length} games with topics.`);
  if (problems.length) {
    console.log(`Left out (${problems.length}):`);
    for (const p of problems.slice(0, 30)) console.log("  " + p);
    if (problems.length > 30) console.log("  … and " + (problems.length - 30) + " more");
  }
  for (const [lang, c] of Object.entries(countOf(entries))) {
    const list = TOPICS.map((t) => [t, c[t]]).sort((a, b) => b[1] - a[1]);
    console.log(`\n${lang}, games per topic (a page from ${TOPIC_MIN} listed games):`);
    console.log(list.map(([t, n]) => `  ${(n >= TOPIC_MIN ? "page " : "     ")}${t} ${n}`).join("\n"));
  }
  if (!args.includes("--send")) { console.log("\nTo send them to the site: node scripts/tags.mjs --send"); return; }
  const key = process.env.ADMIN_KEY || (await ask("Admin key: "));
  const r = await send(entries, to, key);
  console.log(`\nSent ${r.sent}. Written: ${r.set} games, ${r.tags} topics. Not written: ${r.skipped.length}.`);
  for (const s of r.skipped.slice(0, 20)) console.log(`  ${s.e}  ${s.url}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => { console.error("Stopped:", e.message); process.exit(1); });
