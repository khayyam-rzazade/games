/* Play Logicers, chat Q6, 18 Dec 2026 (claude/play-langs-16dec.md): the import of the new languages is one short command, "npm run langs"
   (import.mjs --since <day>), for a list of 62 files broke when it was copied. A stand-in of the site takes what the script sends. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SCRIPT = path.join(ROOT, "scripts", "import.mjs");

/* runs the script against a stand-in of /admin/import -> { code, out, games: every game it sent, keys } */
async function run(args) {
  const games = [], keys = new Set();
  const srv = http.createServer((req, res) => {
    let b = ""; req.on("data", (c) => { b += c; }); req.on("end", () => {
      const d = JSON.parse(b); keys.add(d.key); games.push(...d.games);
      res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify({ ok: true, added: d.games.length, updated: 0, skipped: [], opened: [] }));
    });
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  try {
    const p = spawn(process.execPath, [SCRIPT, ...args, "--to", "http://127.0.0.1:" + srv.address().port], { env: { ...process.env, ADMIN_KEY: "k" }, stdio: ["ignore", "pipe", "pipe"] });
    let out = ""; p.stdout.on("data", (c) => { out += c; }); p.stderr.on("data", (c) => { out += c; });
    const code = await new Promise((r) => p.on("close", r));
    return { code, out, games, keys: [...keys] };
  } finally { srv.close(); }
}

test("1. npm run langs sends every game checked since the day in package.json, and no older one", async () => {
  const s = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).scripts.langs || "";
  const day = (/^node scripts\/import\.mjs --since (\d{4}-\d\d-\d\d)$/.exec(s) || [])[1];
  assert.ok(day, "package.json: " + s);
  const want = [];
  for (const f of fs.readdirSync(path.join(ROOT, "seed")).filter((x) => x.endsWith(".json") && !/^(tags|how)-/.test(x)))
    for (const g of JSON.parse(fs.readFileSync(path.join(ROOT, "seed", f), "utf8"))) if ((g.checked || "") >= day) want.push(g.lang + " " + g.url);
  const r = await run(["--since", day]);
  if (!want.length) { assert.equal(r.code, 1); assert.match(r.out, /No game checked since/); return; }      // the day is set before the batch's files come (chat Guard, 23 Dec 2026)
  assert.equal(r.code, 0, r.out);
  assert.deepEqual(r.games.map((g) => g.lang + " " + g.url).sort(), want.sort());
  assert.deepEqual(r.keys, ["k"]);
  assert.match(r.out, new RegExp(`^${want.length} games in \\d+ files, checked since ${day}\\.`));
  if (day === "2026-12-16") {   // this batch: the 62 files of chats H1 to H5, 61 languages and one more game in Scots
    assert.ok(want.length >= 67 && new Set(want.map((x) => x.split(" ")[0])).size >= 62, want.length + " games");
    for (const c of ["ky", "cr", "zku", "sco", "tok"]) assert.ok(want.some((x) => x.startsWith(c + " ")), c);
  }
});

test("2. of a file with old and new games only the new go; a day that is no day, or nothing new, sends nothing", async () => {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "seed-")), "xx.json"), g = (n, checked) => ({ name: n, url: "https://" + n + ".example.org/", lang: "es", kind: "words", line: "x", maker: "", checked });
  fs.writeFileSync(f, JSON.stringify([g("old", "2026-11-19"), g("new", "2026-12-17"), g("same", "2026-12-16")]));
  assert.deepEqual((await run(["--since", "2026-12-16", f])).games.map((x) => x.name), ["new", "same"]);
  assert.deepEqual((await run([f])).games.length, 3, "without --since, all of it, as before");
  for (const bad of ["16 Dec", "2027-01-01"]) { const r = await run(["--since", bad, f]); assert.equal(r.code, 1, bad); assert.equal(r.games.length, 0, bad); }
});

test("3. Burmese, Tibetan and Dzongkha: the name smaller on a higher line, so its strokes touch neither Play nor \"by Logicers\"; a Wanted kind holds Ta'angambyry on one line", () => {
  const s = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
  const rule = (sel) => (new RegExp("^" + ["my", "bo", "dz"].map((c) => `html:lang\\(${c}\\) ${sel.replace(".", "\\.")}`).join(", ") + " \\{([^}]*)\\}", "m").exec(s) || [])[1] || "";
  assert.match(rule(".brand"), /line-height: 1\.2;/);
  assert.match(rule(".brand-lang"), /font-size: \.84em;/);
  const k = /^\.wanted-k \{([^}]*)\}/m.exec(s)[1];
  assert.match(k, /padding: 8px 4px;/);                        // 100 px wide: 89 px of words, 81 before ("Ta'angambyry" takes 84)
  assert.ok([...JSON.parse(fs.readFileSync(path.join(ROOT, "words", "gn.json"), "utf8"))["cat.screen"]].length <= 12);
});
