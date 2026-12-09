/* Chat Q6, 7 Dec 2026 (claude/play-lists-6dec.md, "Q6: the check"): what the check found broken and fixed. Each test fails on the
   code before Q6.
     1. a school is one address: an old link (a deleted list's QR code on a classroom wall, a dead embed on a class blog) opened by a
        whole school in an hour must not shut every list of that school; the brake on unknown codes is wide (600 an hour) and still
        stops a guesser
     2. portal/tests/check.py section 1 reads every tile of a page as a game's coin: New list and a list's tile (chat Look) are not
        one, and the main run stopped on the first language page; section 8 read the focus ring on New list's button, where none is
        drawn (it is on its coin), and now also checks that ring is whole; section 16 counted New list as a game of the page and
        still read the old title order (chat Trail put the searched words first)
     3. on a computer the Lists row slides sideways, so it clips: New list's focus ring (and a list's) was cut at its left and top
        edge; the row now has room for it, and its tiles stay where they were
   Then Khayyam's decisions on Q6's list (7 Dec 2026, "you decide, i trust you"):
     4. a school of many teachers is one address: 50 new lists a day from it (was 10)
     5. the address people see, everywhere (Logicers, Play, the Studio, the live games, Find out, the check-in): khayyam@logicers.com;
        logicers.world@gmail.com stays only where mail arrives or is sent (the Tell form's inbox, the weekly email to makers, web
        push's contact, the Studio's Cloudflare notices)
     6. every script's and stylesheet's address on the site carries its file's current stamp (a phone keeps a stamped file for good;
        the live games' pages had 7 old stamps) */
import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, call, importGames, seedGames, rows, resetBrakes, setNow } from "./lib.mjs";
import { newCode, SP } from "../src/spaces.js";
import { CONTACT } from "../src/pages.js";
import { MAILER } from "../src/admin.js";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const secret = () => crypto.randomBytes(24).toString("base64url");

test("1. a school's old links do not shut its lists: 100 unknown codes from one address in an hour, and a live list still opens", async () => {
  const e = env();
  resetBrakes();
  setNow(Date.UTC(2026, 10, 19, 9, 0));
  await importGames(e, seedGames("en", 3, "words", "Qs"));
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();   // they play inside Play: only such a game goes into a list (chat Playlist)
  const ids = (await rows(e, "SELECT id FROM games WHERE source = 'seed'")).map((r) => r.id);
  const made = await call(e, "POST", "/api/sp/make", { key: secret(), lang: "en", name: "Class 7A", games: ids });
  assert.ok(made.json.ok, made.text);
  const school = "10.66.0.1", gone = newCode();
  for (let i = 0; i < 100; i++) {
    const r = await get(e, "/s/" + gone + "/", { ip: school });
    assert.equal(r.status, 404, "the old list, pupil " + (i + 1));
  }
  assert.equal((await get(e, "/s/" + made.json.code + "/", { ip: school })).status, 200, "the class's live list still opens");
  assert.equal((await get(e, "/api/sp/" + made.json.code, { ip: school })).status, 200);
  /* and a guesser is still stopped */
  resetBrakes();
  const guesser = "10.66.0.2";
  let busy = 0;
  for (let i = 0; i < 700 && !busy; i++) if ((await get(e, "/api/sp/" + newCode(), { ip: guesser })).status === 429) busy = i + 1;
  assert.equal(busy, 601, "busy after 600 unknown codes in an hour");
});

test("2. check.py: New list and a list's tile are no game's coin (sections 1, 16); the focus ring read where it is drawn; Trail's titles", () => {
  const py = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "tests", "check.py"), "utf8");
  const zero = /\nZERO = r"""([\s\S]*?)"""/.exec(py);
  assert.ok(zero, "check.py has its ZERO check");
  assert.match(zero[1], /li\.matches\('\.sp-plus, \.space-tile'\)\) continue/, "New list and a list's tile are skipped");
  assert.match(py, /FOCUS_RING = r"""[\s\S]*?\.sp-plus-b[\s\S]*?sp-plus-c/, "the focus ring is read where New list draws it");
  assert.match(py, /New list: its focus ring is shown whole, not cut by the row/, "and checked whole");
  assert.match(py, /main li\.tile:not\(\.tile-lg\):not\(\.sp-plus\):not\(\.space-tile\)/, "section 16: only the page's games");
  assert.match(py, /z\[3\]\.endswith\(" · Play " \+ nm\)/, "section 16: the title as chat Trail made it");
  assert.ok(!/z\[3\]\.startswith\("Play " \+ nm\)/.test(py), "no check of the old title order");
});

test("3. the Lists row on a computer has room for the focus ring inside its scroller; its tiles do not move", () => {
  const css = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
  const ring = /\.sp-plus-b:focus-visible \.sp-plus-c \{ outline: (\d+)px solid [^;]+; outline-offset: (\d+)px; \}/.exec(css);
  assert.ok(ring, "New list's ring");
  const reach = +ring[1] + +ring[2];
  const at700 = css.indexOf("@media (min-width: 700px) {\n  .row-spaces .tiles {");
  assert.ok(at700 > 0, "the Lists row's rule for a computer");
  const rule = /\.row-spaces \.tiles \{([^}]*)\}/.exec(css.slice(at700))[1];
  const m = /margin: (-?\d+)px (-?\d+)px 0;/.exec(rule), p = /padding: (\d+)px (\d+)px (\d+)px;/.exec(rule);
  assert.ok(m && p, "margin and padding of the row: " + rule);
  assert.ok(+p[2] >= reach && +p[1] >= reach, "room for the ring at the sides and the top (" + reach + " px)");
  assert.equal(+m[2], -p[2], "the sides: the tiles stay where they were");
  assert.equal(+p[1] + +m[1], 4, "the top: the row starts where it did (4 px of padding before)");
});

const REPO = path.join(ROOT, "..", "..");

test("4. a school of many teachers: 50 new lists a day from one address, the 51st waits for tomorrow", async () => {
  const e = env();
  resetBrakes();
  setNow(Date.UTC(2026, 10, 19, 9, 0));
  await importGames(e, seedGames("en", 2, "words", "Qt"));
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();   // they play inside Play: only such a game goes into a list (chat Playlist)
  const ids = (await rows(e, "SELECT id FROM games WHERE source = 'seed'")).map((r) => r.id);
  assert.equal(SP.perAddress, 50);
  const school = "10.67.0.1";
  for (let i = 0; i < 50; i++) {
    const r = await call(e, "POST", "/api/sp/make", { key: secret(), lang: "en", name: "Class " + (i + 1), games: ids }, { ip: school });
    assert.ok(r.json && r.json.ok, "teacher " + (i + 1) + ": " + r.text);
  }
  const r = await call(e, "POST", "/api/sp/make", { key: secret(), lang: "en", name: "Class 51", games: ids }, { ip: school });
  assert.equal(r.status, 429);
});

/* the files of the site, as served (no tests, no notes, no tools' own folders) */
function siteFiles(dir, out = []) {
  for (const n of fs.readdirSync(dir, { withFileTypes: true })) {
    if (n.name.startsWith(".") || ["node_modules", "Claude outputs", "notes"].includes(n.name)) continue;
    const p = path.join(dir, n.name);
    if (n.isDirectory()) siteFiles(p, out);
    else if (/\.(html|js|mjs|json|md|py|txt)$/.test(n.name)) out.push(p);
  }
  return out;
}
/* the files the repo holds or will hold (9 Dec 2026): what git tracks and what it would add, never what it ignores. The Mac's r/
   workshop is ignored by git (.gitignore, "/r/*") and never published, so its notes may name the Gmail. Without git: the walk. */
function repoFiles() {
  try {
    const all = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { cwd: REPO, encoding: "utf8", maxBuffer: 1 << 26 }).split("\0").filter(Boolean);
    if (all.length) return all.filter((f) => /\.(html|js|mjs|json|md|py|txt)$/.test(f) && !f.split("/").some((x) => x.startsWith(".") || ["node_modules", "Claude outputs", "notes"].includes(x)))
      .map((f) => path.join(REPO, f)).filter((f) => fs.existsSync(f));
  } catch (e) { /* no git here */ }
  return siteFiles(REPO);
}
const GMAIL = "logicers.world@gmail.com";
/* where the Gmail stays: mail that arrives (the Tell form's inbox) or is sent (the weekly email to makers), web push's contact,
   the Studio's Cloudflare notices; and the tests and notes that say so */
const KEEPS = ["assets/js/turnsout.js", "server/portal/src/admin.js", "portal/a/admin.js", "server/portal/README.md", "server/live/src/push.js",
  "server/studio/README.md", "server/live/test/test_push.mjs", "server/portal/test/test_j4.mjs", "server/portal/test/test_q6.mjs", "portal/tests/check.py"];

test("5. the address people see is khayyam@logicers.com everywhere; the Gmail only where mail arrives or is sent", async () => {
  assert.equal(CONTACT, "khayyam@logicers.com", "Play's pages");
  assert.equal(MAILER, GMAIL, "the weekly email to makers is still written from the Gmail");
  const found = repoFiles().filter((p) => fs.readFileSync(p, "utf8").includes(GMAIL)).map((p) => path.relative(REPO, p).split(path.sep).join("/"));
  assert.deepEqual(found.filter((f) => !KEEPS.includes(f)), [], "nothing else shows the Gmail");
  const py = fs.readFileSync(path.join(REPO, "portal", "tests", "check.py"), "utf8");
  assert.deepEqual(py.split("\n").filter((l) => l.includes(GMAIL)).map((l) => /To tell|ana\.j4@example\.com/.test(l)), [true], "check.py: only the weekly email's sender");
  for (const f of ["index.html", "assets/lang/en.js", "assets/lang/tell.js", "live/terms/index.html", "studio/words.js", "find-out/data.js", "checkin/strings.en.json"])
    assert.ok(fs.readFileSync(path.join(REPO, f), "utf8").includes("khayyam@logicers.com"), f + " shows the address");
  const e = env();
  const about = await get(e, "/about/?l=en");
  assert.match(about.text, /<span class="mail" dir="ltr">khayyam@logicers\.com<\/span>/);
});

test("6. every script's and stylesheet's address on the site carries its file's stamp as it is now", () => {
  const stamp = (p) => { const b = fs.readFileSync(p); return [createHash("sha256").update(b).digest("hex").slice(0, 10), createHash("sha1").update(b).digest("hex").slice(0, 10)]; };
  const bad = []; let n = 0;
  for (const p of siteFiles(REPO).filter((f) => /\.(html|js)$/.test(f) && !/[\\/](tests?)[\\/]/.test(f))) {
    const rel = path.relative(REPO, p).split(path.sep).join("/"), top = rel.split("/")[0];
    for (const m of fs.readFileSync(p, "utf8").matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))\?v=([0-9a-f]{6,})"/g)) {
      const ref = m[1];
      if (/^[a-z]+:|^\/\//.test(ref)) continue;
      const t = ref.startsWith("/") ? path.join(["studio", "portal"].includes(top) ? path.join(REPO, top) : REPO, ref.slice(1)) : path.join(path.dirname(p), ref);
      if (!fs.existsSync(t)) continue;
      n++;
      if (!stamp(t).includes(m[2])) bad.push(rel + " " + ref + "?v=" + m[2]);
    }
  }
  assert.ok(n > 1000, "the site's stamped addresses were read (" + n + ")");
  assert.deepEqual(bad, []);
});
