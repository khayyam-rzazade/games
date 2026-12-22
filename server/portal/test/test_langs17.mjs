/* Play Logicers, chat R2 (17 Dec 2026; claude/play-langs-16dec.md): 23 languages beyond chat R's 222, and Plains Cree's game on Cree, all
   from the hunt H5 (seed/new2/, moved up into seed/); the letter ɬ in Geologica. With both imports Play is open in 164 languages, so the
   home says "in the most languages". Each test fails on the code before chat R2. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, importGames, resetBrakes, flat, SOON } from "./lib.mjs";
import { MOST_LANGS_FROM, claimOf } from "../src/pages.js";
import { LANG, numTag, pageName, htmlLang } from "../src/langs.js";
import { ROWS } from "../src/langtable.js";
import { num, pluralTag, WORDS, PAGE_SET } from "../src/words.js";
import { blockText } from "../src/check.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const FONTS = path.join(ROOT, "..", "..", "portal", "a", "fonts");
const unesc = (s) => String(s).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const seed = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, "seed", f + ".json"), "utf8"));

/* code: its own name, its English name, its script, its digits, its plural forms, the locale of its numbers */
const NEW = {
  crh: ["Qırımtatarca", "Crimean Tatar", "Latn", "latn", "-", "uk"], gom: ["Konknni", "Konkani", "Latn", "latn", "one", "-"],
  ks: ["کٲشُر", "Kashmiri", "Arab", "arabext", "one", "ur"], pdc: ["Deitsch", "Pennsylvania Dutch", "Latn", "latn", "-", "en"],
  bal: ["بلوچی", "Balochi", "Arab", "latn", "one", "ur"], aii: ["ܣܘܪܝܬ", "Assyrian Neo-Aramaic", "Syrc", "latn", "-", "ar"],
  smj: ["Julevsámegiella", "Lule Sami", "Latn", "latn", "one two", "sv"], sma: ["Åarjelsaemien gïele", "Southern Sami", "Latn", "latn", "one two", "no"],
  sje: ["Bidumsámegiella", "Pite Sami", "Latn", "latn", "-", "sv"], izh: ["Ižoran keeli", "Ingrian", "Latn", "latn", "-", "ru"],
  aqc: ["Аршаттен чӀат", "Archi", "Cyrl", "latn", "-", "ru"], nus: ["Thok Nath", "Nuer", "Latn", "latn", "-", "-"],
  pyu: ["Pinuyumayan", "Puyuma", "Latn", "latn", "-", "zh-Hant"], nkr: ["Nukuoro", "Nukuoro", "Latn", "latn", "-", "en"],
  ess: ["Akuzipik", "Siberian Yupik", "Latn", "latn", "-", "en"], mic: ["Mi’gmaq", "Mi'kmaq", "Latn", "latn", "-", "en-CA"],
  crg: ["Michif", "Michif", "Latn", "latn", "-", "en-CA"], kut: ["Ktunaxa", "Ktunaxa (Kutenai)", "Latn", "latn", "-", "en-CA"],
  dih: ["Iipay Aa", "Kumeyaay", "Latn", "latn", "-", "en"], akz: ["Albaamo innaaɬiilka", "Alabama (Albaamo)", "Latn", "latn", "-", "en"],
  mxp: ["Ayuujk", "Mixe", "Latn", "latn", "-", "es-MX"], zku: ["Kaurna Warra", "Kaurna", "Latn", "latn", "-", "en-AU"],
  mpj: ["Martu Wangka", "Martu Wangka", "Latn", "latn", "-", "en-AU"],
};
const RTL = ["aii", "bal", "ks"];
/* the second half of the one import after the words chats (the first 38 files: test_langs16.mjs) */
const IMPORT = Object.keys(NEW).concat("cr");

test("1. the 23 new rows: each a language of Play with its own name, direction, digits and plural forms", () => {
  for (const [c, [endonym, english, script, digits, plural, numbers]] of Object.entries(NEW)) {
    const r = ROWS.find((x) => x.code === c), l = LANG.get(c);
    assert.ok(r && l && l.group === "wave4", c + ": a row of the table");
    assert.deepEqual([r.endonym, r.english, r.script, r.dir, r.digits, r.plural, r.numbers, r.play], [endonym, english, script, RTL.includes(c) ? "rtl" : "ltr", digits, plural, numbers, "Play"], c);
    assert.equal(pageName(c), "Play " + endonym, c);
    assert.equal(htmlLang(c), c);
    assert.equal(num(c, 7), digits === "latn" ? "7" : "۷", c);
    assert.equal(pluralTag(c), plural === "-" ? null : c, c + ": plural rules only where CLDR has them");
    for (const k of PAGE_SET.filter((x) => !SOON.has(x))) assert.ok(WORDS[c][k], c + ": " + k);
  }
  /* Kashmiri writes its own digits, and its dates in the calendar it uses: Persian's locale would write 26 Azar 1405 */
  assert.equal(num("ks", 1234567), new Intl.NumberFormat("ks").format(1234567), "as its own CLDR locale does");
  assert.match(new Intl.DateTimeFormat(numTag("ks"), { year: "numeric", timeZone: "UTC" }).format(Date.UTC(2026, 11, 17)), /۲۰۲۶/);
});

test("2. H5's seeds: every file goes in whole, each language opens under its own name; with all the seeds Play is open in 164 languages and the home says so", async () => {
  resetBrakes();
  const e = env();
  for (const f of IMPORT) {
    const games = seed(f);
    for (const g of games) {
      assert.equal(g.lang, f, f + ": " + g.name);
      assert.match(g.url, /^https:\/\//, f + ": " + g.name);
      assert.ok([...g.line].length <= 60 && g.line === g.line.trim(), f + ": " + g.name + ": its line");
      assert.equal(blockText(g.name + " " + g.line, f), false, f + ": nothing the nightly look would hide (Pennsylvania Dutch \"sex\" is six: the line says 6)");
    }
    const r = await importGames(e, games);
    assert.deepEqual([r.added, r.updated, r.skipped], [games.length, 0, []], f + ".json");
  }
  for (const c of IMPORT) {
    const r = await get(e, "/" + c + "/");
    assert.equal(r.status, 200, c);
    assert.ok(unesc(flat(r.text)).includes(`<span class="brand-lang">${LANG.get(c).endonym}</span>`), c + ": its name on its page");
    assert.match(r.text, new RegExp(`<html lang="${c}"[^>]* dir="${RTL.includes(c) ? "rtl" : "ltr"}"`), c);
    for (const g of seed(c)) assert.ok(unesc(r.text).includes(g.name), c + ": " + g.name);
  }
  /* what is live, chat R's import and this one: one game of each language with a seed file is enough to open it */
  const open = new Map();
  for (const f of fs.readdirSync(path.join(ROOT, "seed")).filter((x) => x.endsWith(".json") && !/^(tags|how)-/.test(x))) for (const g of seed(f.slice(0, -5))) if (!open.has(g.lang)) open.set(g.lang, g);
  for (const c of IMPORT) open.delete(c);
  await importGames(e, [...open.values()]);
  const w = (await get(e, "/?r=2")).text, n = +/data-langs>([^<]+)</.exec(w)[1];
  assert.ok(n >= 164 && n >= MOST_LANGS_FROM, "open after both imports: " + n);
  assert.equal(unesc(/<h1 class="claim">([^<]+)<\/h1>/.exec(w)[1]).replace("&nbsp;", " "), claimOf(n));
  assert.match(claimOf(n), /, in the most languages$/);
  /* the folder the hunt wrote them in: each of its files is up in seed/ now, two under another code (the folder can go) */
  const wait = path.join(ROOT, "seed", "new2"), CODE = { crk: "cr", wbv: "mpj" };
  for (const f of fs.existsSync(wait) ? fs.readdirSync(wait).filter((x) => x.endsWith(".json")) : []) {
    const c = f.slice(0, -5), to = CODE[c] || c;
    assert.ok(LANG.has(to) && fs.existsSync(path.join(ROOT, "seed", to + ".json")), "seed/new2/" + f + ": its row, and the file moved up");
  }
});

test("3. one page for one language: Plains Cree's game is on Cree, whose name is the Plains Cree one; Wangkle is Martu Wangka, not Wajarri", () => {
  assert.equal(LANG.get("cr").endonym, "Nēhiyawēwin");
  assert.equal(LANG.has("crk"), false); assert.equal(LANG.has("wbv"), false);
  assert.deepEqual(seed("cr").map((g) => g.url), ["https://wordle.kiyanaw.net/"]);
  assert.deepEqual(seed("mpj").map((g) => [g.name, g.maker]), [["Wangkle", "Jacqui Battin"]]);
});

test("4. a language is found by the names people type: kashmiri, konkani, assyrian, mi'kmaq, kutenai, pennsylvania dutch", async () => {
  resetBrakes();
  const e = env();
  for (const c of ["ks", "gom", "aii", "mic", "kut", "pdc", "akz"]) await importGames(e, seed(c));
  const w = (await get(e, "/")).text;
  const q = (c) => unesc(new RegExp(`<li data-lang="${c}" data-q="([^"]+)"`).exec(w)[1]);
  for (const [c, t] of [["ks", "kashmiri"], ["gom", "konkani"], ["aii", "assyrian"], ["mic", "mi'kmaq"], ["mic", "mi’gmaq"], ["kut", "kutenai"], ["pdc", "pennsylvania dutch"], ["akz", "alabama"]]) assert.ok(q(c).includes(t), c + ": " + t + " in " + q(c));
});

test("5. ɬ (Albaamo innaaɬiilka) in Geologica's extra file, under a new name; the badge draws every letter of the new names", async () => {
  const s = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
  assert.match(s, /src: url\("fonts\/geologica-extra\.v3\.woff2"\) format\("woff2"\); unicode-range: [^;]*U\+026C/);
  assert.doesNotMatch(s, /geologica-extra\.v[12]\b/, "a changed font file has a new name (/a/ is kept a year)");
  assert.ok(fs.existsSync(path.join(FONTS, "geologica-extra.v3.woff2")));
  const { NAMES } = await import("../src/glyphs.js");
  for (const [c, [endonym, , script]] of Object.entries(NEW)) {
    if (["Latn", "Cyrl"].includes(script)) assert.equal(NAMES[c][1].length, [...endonym.replace(/\s/g, "")].length, c + ": " + endonym);
    else assert.equal(NAMES[c], undefined, c + ": the visitor's own fonts");
  }
});
