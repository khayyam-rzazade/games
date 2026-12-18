/* Play Logicers — import the starting lists (Chat A, 19 Nov 2026).
     cd ~/games/server/portal
     npm run import                       every seed/*.json to https://play.logicers.com (asks for the admin key)
     npm run import -- seed/es.json       one file
     npm run import -- --to http://localhost:8787     the local run (wrangler dev)
     npm run langs                        only the games checked since the day in package.json ("--since 2026-12-16"; chat Q6, 18 Dec
                                          2026: a list of 62 files broke when it was copied); the next batch changes the day there
   Each file is an array of { name, url, lang, kind, line, maker, checked } (chats S1–S4), and since chat Beyond (3 Dec 2026)
   "daily": 1 or 0 (a new puzzle every day or not; none is 1). The games go in as listed, in parts of 200; running it again
   changes nothing that is already there except a seed's name, kind, line and maker, and its daily mark where the seed gives one.
   The key is read from the variable ADMIN_KEY if set, else asked for (not shown while you type).
   Chat Topics, 6 Dec 2026: seed/tags-<lang>-<n>.json are the games' topics, not games: left out here (scripts/tags.mjs sends them). */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";
import { isGameSeed } from "./tags.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
let to = "https://play.logicers.com", since = "";
const files = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--to") to = args[++i];
  else if (args[i] === "--since") { since = args[++i] || ""; if (!/^\d{4}-\d\d-\d\d$/.test(since)) { console.log("--since wants a day: --since 2026-12-16"); process.exit(1); } }
  else files.push(args[i]);
}
if (!files.length) {
  const dir = path.join(HERE, "..", "seed");
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).sort()) if (isGameSeed(f)) files.push(path.join(dir, f));
}
if (!files.length) { console.log("No seed files (server/portal/seed/*.json)."); process.exit(1); }

/* --since: of each file only the games checked that day or later, so a file's older games keep what was changed on their cards */
const fresh = (games) => since && Array.isArray(games) ? games.filter((g) => String(g.checked || "") >= since) : games;
if (since) {
  const has = files.map((f) => { try { return fresh(JSON.parse(fs.readFileSync(f, "utf8"))).length; } catch { return 1; } });   // a broken file stays, to be named below
  const n = has.reduce((a, x) => a + x, 0);
  files.splice(0, files.length, ...files.filter((_, i) => has[i]));
  if (!files.length) { console.log("No game checked since " + since + "."); process.exit(1); }
  console.log(`${n} games in ${files.length} files, checked since ${since}.`);
}

function ask(q) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(q)) rl.output.write(s); };
    rl.question(q, (a) => { rl.close(); process.stdout.write("\n"); resolve(a.trim()); });
  });
}
const key = process.env.ADMIN_KEY || await ask("Admin key: ");

let added = 0, updated = 0, skipped = 0;
for (const f of files) {
  let games;
  try { games = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { console.log(path.basename(f) + ": not JSON (" + e.message + ")"); continue; }
  if (!Array.isArray(games)) { console.log(path.basename(f) + ": not a list"); continue; }
  games = fresh(games);
  for (let i = 0; i < games.length; i += 200) {
    const part = games.slice(i, i + 200);
    const res = await fetch(to.replace(/\/+$/, "") + "/admin/import", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, games: part }) });
    const r = await res.json().catch(() => ({ ok: false, e: "answer " + res.status }));
    if (!r.ok) { console.log(path.basename(f) + ": " + r.e); process.exit(1); }
    added += r.added; updated += r.updated; skipped += r.skipped.length;
    for (const s of r.skipped) console.log("  " + path.basename(f) + " #" + (i + s.i + 1) + " skipped: " + s.e + "  " + (part[s.i] && part[s.i].url || ""));
    if (r.opened && r.opened.length) console.log("  opened: " + r.opened.join(", "));
  }
  console.log(path.basename(f) + ": done");
}
console.log(`Added ${added}, updated ${updated}, skipped ${skipped}.`);
