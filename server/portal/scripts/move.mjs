/* Play Logicers — move listed games to another language, as the queue's Edit does with its language field (chat Q4, 30 Nov 2026;
   claude/play-big-29nov.md: Zidou and 六合 are Cantonese, listed under zh-hant since 24 Nov, now yue).
     cd ~/games/server/portal
     node scripts/move.mjs zh-hant yue https://chaaklau.github.io/zidou/ https://lukhap.jonathanl.dev/
     node scripts/move.mjs --to http://localhost:8787 zh-hant yue <address> ...      (the local run)
   For each address it finds the listed game in the first language (/api/<lang>/games, by its address), then sends the queue's
   "edit" with the new language (POST /admin/act): the game keeps its id, date and counts, and its page moves to
   /<new>/g/<slug>/. Run it BEFORE importing a seed that lists the same games under the new language: the import then updates
   them there (name, line, maker) instead of adding them a second time. Running it again changes nothing ("not found" in the
   first language). The key is read from the variable ADMIN_KEY if set, else asked for (not shown while you type). */
import readline from "node:readline";

const args = process.argv.slice(2);
let to = "https://play.logicers.com";
const rest = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--to") to = args[++i];
  else rest.push(args[i]);
}
const [from, into, ...links] = rest;
if (!from || !into || !links.length) { console.log("node scripts/move.mjs [--to <site>] <from-lang> <to-lang> <address> ..."); process.exit(1); }
const site = to.replace(/\/+$/, "");
const same = (a, b) => { const k = (u) => String(u).toLowerCase().replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, ""); return k(a) === k(b); };

function ask(q) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(q)) rl.output.write(s); };
    rl.question(q, (a) => { rl.close(); process.stdout.write("\n"); resolve(a.trim()); });
  });
}

/* every listed game of the first language, as the page lists them */
const games = [];
for (let at = 0; at !== null && at !== undefined;) {
  const r = await (await fetch(`${site}/api/${from}/games?n=100&from=${at}&r=${Date.now()}`)).json().catch(() => ({ ok: false }));
  if (!r.ok) { console.log(from + ": no such open language at " + site); process.exit(1); }
  games.push(...r.games);
  at = r.next;
}
const key = process.env.ADMIN_KEY || await ask("Admin key: ");
let moved = 0;
for (const link of links) {
  const g = games.find((x) => !x.logicers && same(x.url, link));
  if (!g) { console.log("  not found in " + from + ": " + link); continue; }
  const res = await fetch(site + "/admin/act", { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key, game: g.id, action: "edit", fields: { lang: into } }) });
  const r = await res.json().catch(() => ({ ok: false, e: "answer " + res.status }));
  if (!r.ok) { console.log("  " + g.name + ": " + r.e + (r.field ? " (" + r.field + ")" : "")); if (r.e === "key") process.exit(1); continue; }
  moved++;
  console.log("  " + g.name + ": " + from + " -> " + into + (r.card && r.card.page ? "  " + r.card.page : ""));
}
console.log(`Moved ${moved} of ${links.length}.`);
