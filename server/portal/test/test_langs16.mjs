/* Play Logicers, chat R (16 Dec 2026; claude/play-langs-16dec.md): 16 languages beyond the 206, each with its first game; the home's
   claim gets "in the most languages" from 159 open ones; the letters of their names in Geologica. Each test fails on the code
   before chat R. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, importGames, seedGames, resetBrakes, one, flat } from "./lib.mjs";
import * as pages from "../src/pages.js";
import { LANGS, LANG, numTag, pageName } from "../src/langs.js";
import { ROWS } from "../src/langtable.js";
import { num, pluralTag } from "../src/words.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const unesc = (s) => String(s).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const css = () => fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
const seed = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, "seed", f + ".json"), "utf8"));

/* code: its own name, its English name, its script, its plural forms, the locale of its numbers (as their speakers write them) */
const NEW = {
  ik: ["Iñupiatun", "Iñupiaq", "Latn", "-", "en"], ia: ["Interlingua", "Interlingua", "Latn", "one", "-"], ie: ["Interlingue", "Interlingue", "Latn", "one", "-"],
  ltg: ["Latgaļu", "Latgalian", "Latn", "-", "lv"], mhr: ["Олык марий", "Meadow Mari", "Cyrl", "-", "ru"], tok: ["toki pona", "Toki Pona", "Latn", "-", "en"],
  jbo: ["la .lojban.", "Lojban", "Latn", "other", "en"], pau: ["Tekoi er a Belau", "Palauan", "Latn", "-", "en"], com: ["Nʉmʉ Tekwapʉ̱", "Comanche", "Latn", "-", "en"],
  git: ["Gitsenimx̱", "Gitxsan", "Latn", "-", "en-CA"], str: ["SENĆOŦEN", "SENĆOŦEN (Saanich)", "Latn", "-", "en-CA"],
  pqm: ["Wolastoqey", "Wolastoqey (Maliseet)", "Latn", "-", "en-CA"], kld: ["Gamilaraay", "Gamilaraay", "Latn", "-", "en-AU"], bcj: ["Bardi", "Bardi", "Latn", "-", "en-AU"],
  mzs: ["Patuá", "Macanese Patois", "Latn", "-", "pt"], grc: ["Ἀρχαία ἑλληνική", "Ancient Greek", "Grek", "-", "el"],
};
/* the one import after the words chats: every file the hunts H1-H4 wrote */
const IMPORT = ("ky tg tk ug ps ckb si or my km dv bo br fur an gv sco-3 yo rw mi ht gn " + Object.keys(NEW).join(" ")).split(" ");

test("1. the 16 new rows: each a language of Play with its own name, left to right, 0123, as its speakers write it", () => {
  for (const [c, [endonym, english, script, plural, numbers]] of Object.entries(NEW)) {
    const r = ROWS.find((x) => x.code === c), l = LANG.get(c);
    assert.ok(r && l && l.group === "wave4", c + ": a row of the table");
    assert.deepEqual([r.endonym, r.english, r.script, r.dir, r.digits, r.plural, r.numbers, r.play], [endonym, english, script, "ltr", "latn", plural, numbers, "Play"], c);
    assert.equal(pageName(c), "Play " + endonym, c);
    assert.equal(num(c, 7), "7", c);
    assert.equal(pluralTag(c), plural === "-" ? null : c, c + ": plural rules only where CLDR has them");
    assert.ok(fs.existsSync(path.join(ROOT, "words", c + ".json")), c + ": its words file");
  }
  assert.equal(num("tok", 1234), num("en", 1234), "toki pona: numbers as English writes them, never CLDR's 12 34");
  assert.equal(numTag("grc"), "el-u-nu-latn");
});

test("2. the hunts' seeds: every file of the one import goes in whole (no game left out), each language opens under its own name", async () => {
  resetBrakes();
  const e = env(), langs = new Set();
  let n = 0;
  for (const f of IMPORT) {
    const games = seed(f), code = f.replace(/-\d+$/, "");
    for (const g of games) {
      assert.equal(g.lang, code, f + ": " + g.name);
      assert.match(g.url, /^https:\/\//, f + ": " + g.name + ": the import takes https alone");
      assert.ok([...g.line].length <= 60 && g.line === g.line.trim(), f + ": " + g.name + ": its line");
    }
    const r = await importGames(e, games);
    assert.deepEqual([r.added, r.updated, r.skipped], [games.length, 0, []], f + ".json");
    n += games.length; langs.add(code);
  }
  assert.equal(langs.size, 38, "37 that open with it, and Scots, open before");
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM games WHERE source = 'seed' AND status = 'listed'")).n, n);
  for (const c of Object.keys(NEW)) {
    const r = await get(e, "/" + c + "/");
    assert.equal(r.status, 200, c);
    assert.ok(flat(r.text).includes(`<span class="brand-lang">${NEW[c][0]}</span>`), c + ": its name on its page");
    assert.match(r.text, new RegExp(`<html lang="${c}"`), c);
    for (const g of seed(c)) assert.ok(unesc(r.text).includes(g.name), c + ": " + g.name);
  }
  /* the folder the hunts wrote a new language in: each of its files is up in seed/ now (the folder can go) */
  const wait = path.join(ROOT, "seed", "new");
  for (const f of fs.existsSync(wait) ? fs.readdirSync(wait).filter((x) => x.endsWith(".json")) : []) {
    assert.ok(LANG.has(f.slice(0, -5)) && fs.existsSync(path.join(ROOT, "seed", f)), "seed/new/" + f + ": its row, and the file moved up");
  }
});

test("3. a language is found by its English names too: Saanich, Maliseet, inupiaq without its mark", async () => {
  resetBrakes();
  const e = env();
  for (const c of ["str", "pqm", "ik", "git", "com"]) await importGames(e, seed(c));
  const w = (await get(e, "/")).text;
  const q = (c) => unesc(new RegExp(`<li data-lang="${c}" data-q="([^"]+)"`).exec(w)[1]);
  assert.ok(q("str").includes("saanich")); assert.ok(q("pqm").includes("maliseet")); assert.ok(q("ik").includes("inupiaq"));
  assert.ok(q("git").includes("gitxsan") && q("com").includes("comanche"));
});

test("4. the home's claim says \"in the most languages\" from 159 open languages, never below: h1, description and og, in English", async () => {
  const { CLAIM, MOST_LANGS_FROM, claimOf } = pages;
  assert.equal(MOST_LANGS_FROM, 159, "one more than Wordles of the World (158 on 16 Dec 2026)");
  assert.equal(claimOf(0), CLAIM); assert.equal(claimOf(158), CLAIM);
  assert.equal(claimOf(159), "One of the world's biggest lists of daily games, in the most languages"); assert.equal(claimOf(222), claimOf(159));
  resetBrakes();
  const e = env(), codes = LANGS.map((l) => l.code);
  assert.ok(codes.length >= 159, "enough languages to get there: " + codes.length);
  const all = codes.slice(0, 158).flatMap((c) => seedGames(c, 1));
  await importGames(e, all);
  const at = async () => {
    const w = (await get(e, "/?n=" + Math.random())).text, m = (re) => unesc((re.exec(w) || [])[1] || "");
    return { langs: m(/data-langs>([^<]+)</), h1: m(/<h1 class="claim">([^<]+)<\/h1>/).replace("&nbsp;", " "), desc: m(/<meta name="description" content="([^"]+)"/), og: m(/<meta property="og:description" content="([^"]+)"/) };
  };
  const tail = ": words, numbers, maps and more, one page for each language.";
  assert.deepEqual(await at(), { langs: "158", h1: CLAIM, desc: CLAIM + tail, og: CLAIM + tail }, "158: as before");
  await importGames(e, seedGames(codes[158], 1));
  const more = CLAIM + ", in the most languages";
  assert.deepEqual(await at(), { langs: "159", h1: more, desc: more + tail, og: more + tail }, "159: one more than the list that had the most");
  assert.ok((more + tail).length <= 160, "a description Google shows whole: " + (more + tail).length);
});

test("5. the new names in Geologica: ʉ, the line under a letter, Ἀ and ἑ in the extra file; Gitsenimx̱'s x rides in the same file as its line", async () => {
  const s = css();
  assert.match(s, /@font-face \{ font-family: "Geologica line";[^}]*src: url\("fonts\/geologica-extra\.v3\.woff2"\) format\("woff2"\); unicode-range: U\+0078, U\+0331; \}/);
  const rule = /\n((?:\.[a-z-]+:lang\(git\)(?:, )?)+) \{ font-family: "Geologica line", var\(--f\); \}/.exec(s);
  assert.ok(rule, "the rule for Gitsenimx̱");
  assert.deepEqual(rule[1].split(", ").sort(), [".go", ".lang-chip-a", ".lang-name", ".race-name", ".race-row-t"].map((x) => x + ":lang(git)"), "where the home and the race write a language's name");
  /* a name that puts a line under a letter other than ʉ needs the same: today only Gitsenimx̱ */
  assert.deepEqual(LANGS.filter((l) => /[^ʉ]̱/.test(l.endonym.normalize("NFC"))).map((l) => l.code), ["git"]);
  assert.doesNotMatch(s, /geologica-extra\.v[12]\b/, "a changed font file has a new name (/a/ is kept a year)");
  for (const f of [path.join(ROOT, "scripts", "glyphs.py"), path.join(ROOT, "scripts", "fontextra.py")]) assert.match(fs.readFileSync(f, "utf8"), /\bv3\b/, f);   // v3: ɬ (chat R2, test_langs17.mjs)
  /* the badge: every letter of the name drawn, and nothing for a space (a box stood in Nʉmʉ Tekwapʉ̱ until looked at) */
  const { NAMES } = await import("../src/glyphs.js");
  for (const c of ["com", "git", "grc", "pau", "mhr", "jbo", "tok"]) assert.equal(NAMES[c][1].length, [...NEW[c][0].replace(/\s/g, "")].length, c + ": " + NEW[c][0]);
});
