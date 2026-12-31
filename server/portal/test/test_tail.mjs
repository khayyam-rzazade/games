/* Play Logicers, chat Tail (30 Nov 2026; claude/play-big-29nov.md, phase 1): the per-key English fallback, the page set, the
   languages of wave 4 from one table (src/langtable.js), the language race (/langs/, the place on every language page, the
   race's row on the wall), the wall's two numbers, a kind page's count. Each test fails on the code before chat Tail. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, call, importGames, seedGames, resetBrakes, setNow, one, flat, SOON } from "./lib.mjs";
import { WORDS, KEYS, word, withN, num, pluralKey, PAGE_SET, FULL, pluralTag } from "../src/words.js";
import { LANGS, LANG, WAVE4, htmlLang, numTag, pageName } from "../src/langs.js";
import { TABLE, ROWS, parseTable } from "../src/langtable.js";
import { RACE_MIN, raceRank } from "../src/db.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const PLURAL = /\.(zero|one|two|few|many)$/;
const ORDER = ["zero", "one", "two", "few", "many"];
const THU = Date.UTC(2026, 10, 19, 9, 0, 0);
const DAY = 86400000;
const unesc = (s) => String(s).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
/* the words a page shows a reader: its markup without the data blocks, the tags and the marks of "Play" */
const shown = (html) => unesc(flat(html).replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<template[\s\S]*?<\/template>/g, " ").replace(/<[^>]+>/g, " "));
const data = (html) => JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec(html)[1]);
async function fresh(games) {
  const e = env();
  resetBrakes();
  setNow(THU);
  if (games && games.length) await importGames(e, games);
  return e;
}
const dated = (lang, n, day, kind, base) => seedGames(lang, n, kind, base).map((g) => Object.assign(g, { checked: day }));

/* A page-set-only language for the fallback test: Faroese's file is made each page-set key's own mark (⟦key⟧, with the English
   word's {n} and {lang}), so a page shows which words come from the language's file and which fall back to English. */
const FO = "fo", MARK = (k) => `⟦${k}⟧` + ((WORDS.en[k].match(/\{[a-z]+\}/g) || []).map((m) => " " + m).join(""));
const foOwn = { ...WORDS[FO] };
for (const k of Object.keys(WORDS[FO])) delete WORDS[FO][k];
for (const k of PAGE_SET) WORDS[FO][k] = MARK(k);

/* ==== 1. the fallback, key by key ==== */
test("1. a words file with only the page set renders every page of Play: its words where it has them, English key by key elsewhere; no empty string, no key name, no undefined", async () => {
  assert.equal(word(FO, "add"), "⟦add⟧", "a page-set word from the language's own file");
  assert.equal(word(FO, "r.broken"), WORDS.en["r.broken"], "a word outside the page set: English, that key alone");
  assert.equal(word(FO, "claim.h"), WORDS.en["claim.h"]);
  const e = await fresh(seedGames(FO, 3, "words").concat(seedGames(FO, 1, "maps", "Map")));
  const g = await one(e, "SELECT id, slug FROM games WHERE lang = ? AND kind = 'words' ORDER BY slug", FO);
  const pages = ["/fo/", "/fo/words/", "/fo/maps/", `/fo/g/${g.slug}/`, "/fo/nothing-here/", `/claim/?g=${g.id}`, "/about/?l=fo", "/langs/", "/"];
  for (const p of pages) {
    const r = await get(e, p);
    assert.ok([200, 404].includes(r.status), p + ": " + r.status);
    const t = shown(r.text);
    assert.doesNotMatch(t, /\bundefined\b|\bnull\b|\bNaN\b/, p + ": no undefined");
    assert.doesNotMatch(t, /(^|\s)(?:cat|f|r|seo|claim|maker|mail)\.[a-z_]+\b|(^|\s)(?:play_word|from_logicers|today_n|total_n|streak_n|run_done|yours_q|open_site|en_chip|about_en)\b/, p + ": no key name shown");
    assert.doesNotMatch(r.text.replace(/<script[\s\S]*?<\/script>|<template[\s\S]*?<\/template>/g, ""), /\{(?:n|lang|game|url|head|mail|claim|play|page|link|name)\}/, p + ": no mark left unfilled (the page's data keeps them for its script)");
    if (p.startsWith("/fo/") || p.startsWith("/claim/")) {
      const w = data(r.text).words;
      for (const [k, v] of Object.entries(w)) assert.ok(typeof v === "string" && v.trim(), p + ": " + k + " is not empty");
      for (const k of Object.keys(w).filter((x) => !PLURAL.test(x))) assert.equal(w[k], PAGE_SET.includes(k) ? MARK(k) : WORDS.en[k], p + ": " + k);
    }
  }
  /* the language page: its head in its own words, the rest English where the file has nothing */
  const lp = await get(e, "/fo/");
  assert.match(flat(lp.text), /<span class="brand-play">⟦play_word⟧<\/span>|<span class="brand-play">Play<\/span>/);
  for (const k of ["by", "seo.lede", "add", "dice", "from_logicers", "cat.words", "cat.maps", "wanted", "f.link", "f.send", "f.thanks", "about"]) assert.ok(lp.text.includes(`⟦${k}⟧`), "/fo/ shows " + k + " from its file");
  const gp = await get(e, `/fo/g/${g.slug}/`);
  for (const k of ["play", "report", "claim"]) assert.ok(gp.text.includes(`⟦${k}⟧`), "a game page shows " + k + " from its file");
  assert.match(gp.text, /⟦yours_q⟧/, "Your game?");
  assert.ok(gp.text.includes(WORDS.en["r.broken"]), "the report's reasons: English");
  const cp = await get(e, `/claim/?g=${g.id}`);
  assert.match(cp.text, /<html lang="fo"/, "the claim page in the game's language");
  assert.equal(data(cp.text).words["claim.intro"], WORDS.en["claim.intro"], "its words English, key by key");
  assert.equal(data(cp.text).words.add, "⟦add⟧", "and its head's words its own");
});

test("1. plural forms follow the language's own rules for its own words, and English's for an English word (\"1 day in a row\")", async () => {
  /* the English copy of a new language: its streak words are English, so are their forms and their rules (chat Q4, 30 Nov 2026:
     languages no words chat has written, as is, ga, oc and kw were until W4a and W4e; since chat R, 16 Dec 2026, six that have no
     game yet, so the W5 words chats leave them: one, one two few, other alone, none, zero one, one two) */
  for (const c of ["xh", "hsb", "su", "co", "cv", "se"]) {
    assert.equal(withN(c, "streak_n", 1), "1 day in a row", c);
    assert.equal(withN(c, "streak_n", 2), "2 days in a row", c);
    assert.equal(withN(c, "streak_n", 21), "21 days in a row", c + ": English's rule, not the language's");
  }
  /* own words: the language's forms by its own rules (Irish: one, two, few, many); a form never comes from English */
  const ga = { ...WORDS.ga };
  try {
    Object.assign(WORDS.ga, { streak_n: "{n} lá as a chéile", "streak_n.one": "{n} lá amháin", "streak_n.two": "{n} lá dhá", "streak_n.few": "{n} lá trí", "streak_n.many": "{n} lá seacht" });
    assert.equal(pluralKey("ga", "streak_n", 1), "streak_n.one");
    assert.equal(pluralKey("ga", "streak_n", 2), "streak_n.two");
    assert.equal(pluralKey("ga", "streak_n", 4), "streak_n.few");
    assert.equal(pluralKey("ga", "streak_n", 8), "streak_n.many");
    assert.equal(pluralKey("ga", "streak_n", 20), "streak_n");
    delete WORDS.ga["streak_n.two"];
    assert.equal(pluralKey("ga", "streak_n", 2), "streak_n", "a missing form: the plain key, never English's");
  } finally { for (const k of Object.keys(WORDS.ga)) delete WORDS.ga[k]; Object.assign(WORDS.ga, ga); }
  /* a language CLDR has no plural rules for: no Intl.PluralRules is asked (it would answer in the runtime's own language) */
  assert.equal(pluralTag("oc"), null); assert.equal(pluralTag("is"), "is"); assert.equal(pluralTag("xh"), "xh"); assert.equal(pluralTag("es"), "es");
  /* the page tells portal.js the same: pr (its rules) and enk (the keys that are English here, with English's forms) */
  const e = await fresh(seedGames("xh", 3).concat(seedGames("oc", 3), seedGames("es", 3)));
  const d = async (l) => data((await get(e, "/" + l + "/")).text);
  const xh = await d("xh");
  assert.equal(xh.pr, "xh"); assert.deepEqual(xh.enk.sort(), ["players_today", "streak_n"]);
  assert.equal(xh.words["streak_n.one"], "{n} day in a row", "English's own form rides with an English word");
  assert.equal((await d("oc")).pr, "", "Occitan: no plural rules");
  const es = await d("es");
  assert.equal(es.pr, "es"); assert.deepEqual(es.enk, []); assert.equal(es.words["streak_n.one"], WORDS.es["streak_n.one"]);
  const js = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.js"), "utf8");
  assert.match(js, /D\.enk && D\.enk\.indexOf\(key\) >= 0 \? PRE : PR/, "portal.js picks English's rules for an English word");
  assert.match(js, /D\.pr === "" \? null/, "and none where CLDR has none");
});

/* ==== 2. the page set ==== */
const tableKeys = () => {
  const md = fs.readFileSync(path.join(ROOT, "notes", "words-tail.md"), "utf8");
  const out = [];
  for (const m of md.matchAll(/^\| ([a-z_.…]+(?: … [a-z_.]+)?) \| [^|]+ \| (\d+) \|/gm)) {
    const k = m[1], max = +m[2];
    if (k.includes("…")) { const [a] = k.split(" … "), pre = a.slice(0, a.lastIndexOf(".") + 1); for (const x of PAGE_SET.filter((y) => y.startsWith(pre))) out.push([x, max]); }
    else out.push([k, max]);
  }
  return out;
};
test("2. the page set: the list in notes/words-tail.md, each key's place and length; every key in en.json", () => {
  const t = tableKeys();
  assert.deepEqual(t.map((x) => x[0]), PAGE_SET, "words-tail.md lists the page set in its order");
  assert.equal(PAGE_SET.length, 69);                         // res.today went on 22 Dec 2026; 56, chat Beyond's f.daily, anytime and seo.more (3 Dec 2026), chat Polish's f.first (9 Dec 2026), chat Hooks's top and c.comment (12 Dec 2026)
  for (const k of PAGE_SET) assert.ok(k in WORDS.en, k);
  for (const k of ["play_word", "by", "add", "search", "seo.lede", "seo.daily", "seo.desc", "seo.words_t", "seo.words_d", "total_n", "f.send", "play", "report", "yours_q", "claim", "nf", "cat.words", "cat.other", "seo.kind.sport"]) assert.ok(PAGE_SET.includes(k), k);
  for (const k of ["players_today", "en_chip", "vote", "gotw", "r.broken", "claim.h", "maker.h", "mail.on", "days90", "about_en"]) assert.ok(!PAGE_SET.includes(k), k + " is not in the page set");
  /* the 51 keep whole files; each length within the table's limit, the same as for every whole file (the English here) */
  for (const [k, max] of t) assert.ok([...WORDS.en[k]].length <= max, "en " + k);
});

/* the words test for a file of wave 4: exactly the page set in its order, a plural key's forms right after it (only those its
   grammar has), every mark of en.json, nothing empty, within the lengths. -> the problems found, [] when none */
function pageSetProblems(code, w) {
  const bad = [], en = WORDS.en, lim = Object.fromEntries(tableKeys());
  const plain = Object.keys(w).filter((k) => !PLURAL.test(k)), set = PAGE_SET.filter((k) => !(SOON.has(k) && !(k in w)));   // SOON: not written yet, English shows (chat Fix)
  if (JSON.stringify(plain) !== JSON.stringify(set)) bad.push("not the page set in its order");
  const marks = (s) => (String(s).match(/\{[a-z_]+\}/g) || []).sort().join(" ");
  for (const k of set) {
    if (typeof w[k] !== "string" || !w[k].trim()) { bad.push(k + " missing or empty"); continue; }
    if (marks(w[k]) !== marks(en[k])) bad.push(k + ": marks");
    if ([...w[k]].length > lim[k]) bad.push(k + ": longer than " + lim[k]);
  }
  const forms = Object.keys(w).filter((k) => PLURAL.test(k));
  const l = LANG.get(code), cats = l.plural === "-" || l.plural === "other" ? [] : l.plural.split(" ");
  const keys = Object.keys(w);
  if (forms.length) {
    const want = cats.map((c) => "streak_n." + c);
    if (JSON.stringify(forms) !== JSON.stringify(want)) bad.push("the forms of streak_n are not " + want.join(" "));
    if (keys.slice(keys.indexOf("streak_n") + 1, keys.indexOf("streak_n") + 1 + forms.length).join() !== forms.join()) bad.push("the forms are not right after streak_n");
    for (const k of forms) if (!/\{n\}/.test(w[k])) bad.push(k + ": {n}");
  }
  return bad;
}
test("2. every file of wave 4 holds the page set (its English copy until its words chat), and the words test refuses anything else", () => {
  assert.equal(WAVE4.length, ROWS.length);
  for (const c of WAVE4) {
    if (c === FO) continue;                                   // made marks above for test 1
    const w = WORDS[c];
    assert.ok(w, c + ": its words file is imported");
    assert.deepEqual(pageSetProblems(c, w), [], c);
    assert.ok(!FULL.has(c), c + ": a page set, not a whole file");
  }
  for (const c of LANGS.filter((l) => l.group !== "wave4").map((l) => l.code)) assert.ok(FULL.has(c), c + ": the 51 keep whole files");
  /* the test refuses: a missing key, a key out of order, a key beyond the page set, a lost mark, a form the grammar lacks */
  const ok = { ...WORDS.xh };                                // an English copy (chat Q4: Icelandic has its own words since W4a; chat R: Kyrgyz from W5)
  const drop = { ...ok }; delete drop.add;
  assert.match(pageSetProblems("xh", drop).join(), /add missing|not the page set/);
  const extra = { ...ok, "r.broken": "x" };
  assert.match(pageSetProblems("xh", extra).join(), /not the page set/);
  assert.match(pageSetProblems("xh", { ...ok, "seo.desc": "no mark" }).join(), /seo\.desc: marks/);
  const swapped = Object.fromEntries(Object.entries(ok).reverse());
  assert.match(pageSetProblems("xh", swapped).join(), /not the page set in its order/);
  const forms = {}; for (const k of Object.keys(ok)) { forms[k] = ok[k]; if (k === "streak_n") { forms["streak_n.one"] = "{n} dagur"; forms["streak_n.two"] = "{n} x"; } }
  assert.match(pageSetProblems("xh", forms).join(), /forms of streak_n are not streak_n\.one/, "Xhosa has one, not two");
  const right = {}; for (const k of Object.keys(ok)) { right[k] = ok[k]; if (k === "streak_n") right["streak_n.one"] = "{n} dagur í röð"; }
  assert.deepEqual(pageSetProblems("xh", right), [], "the form its grammar has, right after its key");
  /* and a whole file stays required for the 51: a page-set-only Spanish file fails the whole-file test */
  const es = Object.fromEntries(PAGE_SET.map((k) => [k, WORDS.es[k]]));
  assert.ok(KEYS.some((k) => !PLURAL.test(k) && es[k] === undefined), "a page set is not a whole file");
  /* the English copy names the language in English, never "in English" */
  assert.equal(WORDS.xh["seo.lede"], "Daily games in Xhosa: a new game every day. Word games, quizzes, maps and more. Free, no sign-up.");
  for (const c of WAVE4.filter((x) => x !== FO)) for (const k of PAGE_SET.filter((x) => /^seo\.(lede|kind\.|words_d)/.test(x))) assert.doesNotMatch(WORDS[c][k], /in English/, c + " " + k);
});

/* ==== 3. the table ==== */
const SCRIPTS = { Latn: 1, Cyrl: 1, Grek: 1, Armn: 0, Hebr: 0, Arab: 0, Thaa: 0, Syrc: 0, Deva: 0, Beng: 0, Guru: 0, Gujr: 0, Orya: 0, Taml: 0, Telu: 0, Knda: 0, Mlym: 0,
  Sinh: 0, Thai: 0, Laoo: 0, Tibt: 0, Mymr: 0, Khmr: 0, Ethi: 0, Cher: 0, Cans: 0, Hans: 0, Hant: 0 };
test("3. the table: every row parses, one per language, as CLDR and the language's own sites have it; each is a row of langs.js with its words file", () => {
  assert.ok(ROWS.length >= 150, "about 150 languages: " + ROWS.length);
  assert.deepEqual(parseTable(TABLE), ROWS);
  assert.throws(() => parseTable("xx | Name | Name | Latn | ltr | latn | one"), /9 columns/);
  const the51 = new Set(LANGS.filter((l) => l.group !== "wave4").map((l) => l.code));
  const seen = new Set();
  const groups = { g1: "is fo ga gd br oc lb fy af sq mk bs mt be hy la eo yi mn uz ky tg tk ug ps ku ckb sd ne si mr gu pa te kn ml or as my km lo bo jv su ceb am ti so ha yo ig zu xh",
    g2: "ast an scn nap vec pms lmo fur sc co gsw nds bar szl csb hsb wa gv kw sco rm se kl tt ba cv ce os ab sah av kbd xal bua mdf myv udm kv vro mai bho sa dv dz ilo hil war bcl pam min ace ban bug",
    g3: "om st tn sn ny rw rn lg mg wo ff bm ee ak kg ln arz kab tzm ht qu ay gn nah yua nv iu cr oj chr pap jam srn mi haw sm to fj ty ch tpi bi mh na yue nan hak wuu" };
  for (const g of Object.values(groups)) for (const c of g.split(" ")) assert.ok(ROWS.some((r) => r.code === c), c + ": the doc's groups 1-3, every one wired");
  for (const r of ROWS) {
    const l = LANG.get(r.code);
    assert.ok(l && l.group === "wave4", r.code + ": a row of langs.js");
    assert.ok(!the51.has(r.code) && !seen.has(r.code), r.code + ": once"); seen.add(r.code);
    assert.match(r.code, /^[a-z]{2,3}$/);
    assert.equal(r.endonym, r.endonym.normalize("NFC").trim(), r.code + ": composed, trimmed");
    assert.ok(r.english && r.play === "Play", r.code);
    assert.ok(r.script in SCRIPTS, r.code + ": " + r.script);
    assert.equal(r.dir, ["Arab", "Hebr", "Thaa", "Syrc"].includes(r.script) ? "rtl" : "ltr", r.code + ": right to left exactly for Arabic, Hebrew, Thaana and Syriac");
    /* digits: a real numbering system, and every number of the page in it */
    const f = new Intl.NumberFormat(numTag(r.code)).formatToParts(1234567);
    assert.equal(new Intl.NumberFormat(numTag(r.code)).resolvedOptions().numberingSystem, r.digits, r.code + ": " + numTag(r.code));
    assert.ok(f.some((p) => p.type === "integer"));
    if (r.digits === "latn") assert.match(num(r.code, 1234), /^1\D?234$/, r.code);
    /* plural categories: as CLDR has them (Intl), or "-" exactly where CLDR has none; Interlingue's are in CLDR since 48, so a Node
       from before it does not know them (Cloudflare's runtime does: read there on 16 Dec 2026, chat R) */
    const has = Intl.PluralRules.supportedLocalesOf([r.code]).length > 0;
    if (r.plural === "-") assert.ok(!has, r.code + ": CLDR has plural rules for it");
    else if (r.code === "ie" && !has) assert.equal(r.plural, "one", "ie");
    else {
      assert.ok(has, r.code + ": CLDR has no plural rules for it");
      const cats = new Intl.PluralRules(r.code).resolvedOptions().pluralCategories.filter((x) => x !== "other").sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
      assert.equal(r.plural, cats.length ? cats.join(" ") : "other", r.code + ": CLDR's categories");
    }
    /* numbers: in its own locale where CLDR has them, else in the one the row names; and (chat Q4) where the digits are not 0123
       and the Worker's runtime lacks the language, in a locale that writes them exactly as its own (test_q4.mjs). Toki Pona writes its
       numbers as English does: CLDR's pattern for it groups by two (1234 is "12 34"; chat R) */
    if (Intl.NumberFormat.supportedLocalesOf([r.code]).length > 0) assert.ok(r.numbers === "-" || r.digits !== "latn" || (r.code === "tok" && r.numbers === "en"), r.code + ": a locale for numbers only where CLDR has none, or for its own digits");
    else assert.notEqual(r.numbers, "-", r.code + ": a locale for numbers where CLDR has none");
    assert.equal(pageName(r.code), "Play " + r.endonym);
    assert.equal(htmlLang(r.code), r.code);
    assert.ok(fs.existsSync(path.join(ROOT, "words", r.code + ".json")), r.code + ": its words file");
  }
  /* the scripts the doc names, right to left, Mongolian in Cyrillic, Sorani in Arabic, Cantonese in traditional characters */
  assert.deepEqual(ROWS.filter((r) => r.dir === "rtl").map((r) => r.code).sort(), ["aii", "arz", "bal", "ckb", "dv", "ks", "pnb", "ps", "sd", "ug", "yi"]);
  assert.match(LANG.get("mn").endonym, /^[Ѐ-ӿ]+$/, "Mongolian in Cyrillic, as mn.wikipedia");
  for (const [c, s] of [["hy", "Armn"], ["am", "Ethi"], ["ti", "Ethi"], ["bo", "Tibt"], ["dz", "Tibt"], ["my", "Mymr"], ["km", "Khmr"], ["lo", "Laoo"], ["si", "Sinh"], ["dv", "Thaa"], ["chr", "Cher"], ["iu", "Cans"], ["yue", "Hant"], ["wuu", "Hans"]])
    assert.equal(LANG.get(c).script, s, c);
  /* the import block of words.js is what scripts/langs.mjs writes */
  const src = fs.readFileSync(path.join(ROOT, "src", "words.js"), "utf8");
  for (const r of ROWS) assert.match(src, new RegExp(`import w4_${r.code} from "\\.\\./words/${r.code}\\.json" with \\{ type: "json" \\};`), r.code);
  assert.ok(fs.existsSync(path.join(ROOT, "scripts", "langs.mjs")), "adding a language is one row, then node scripts/langs.mjs");
});

/* ==== 3b. every endonym drawn ==== */
test("3. Geologica holds every Latin, Cyrillic and Greek name (the extra file: ʻ ɣ ʋ ṭ ṣ ԥ ʉ Ἀ ἑ ɬ and the line under a letter); the badge draws them, the visitor's fonts draw the rest", async () => {
  const css = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
  const ranges = [...css.matchAll(/@font-face \{ font-family: "Geologica";[^}]*unicode-range: ([^;]+);/g)].flatMap((m) => m[1].split(",").map((x) => x.trim().slice(2).split("-").map((h) => parseInt(h, 16))));
  const covered = (cp) => ranges.some(([a, b]) => cp >= a && cp <= (b === undefined ? a : b));
  assert.match(css, /src: url\("fonts\/geologica-extra\.v3\.woff2"\) format\("woff2"\); unicode-range: U\+02BB, U\+0263, U\+026C, U\+0289, U\+028B, U\+0331, U\+0525, U\+1E63, U\+1E6D, U\+1F08, U\+1F11;/);
  assert.ok(fs.existsSync(path.join(ROOT, "..", "..", "portal", "a", "fonts", "geologica-extra.v3.woff2")));
  const { NAMES, SRC } = await import("../src/glyphs.js");
  assert.deepEqual(SRC, LANGS.map((l) => [l.code, l.play_word, l.name_lang || l.endonym]), "glyphs.js made from these names: python3 scripts/glyphs.py");
  for (const r of ROWS) {
    if (SCRIPTS[r.script]) {
      for (const ch of r.endonym) if (ch.trim()) assert.ok(covered(ch.codePointAt(0)), r.code + ": " + ch + " (U+" + ch.codePointAt(0).toString(16) + ") in a Geologica face");
      assert.ok(NAMES[r.code], r.code + ": the badge draws its name in Geologica");
    } else assert.equal(NAMES[r.code], undefined, r.code + ": its script is the visitor's fonts'");
  }
  for (const c of ["uz", "haw", "ab", "ee", "tzm", "com", "git", "grc", "akz"]) assert.ok(NAMES[c], c + ": a letter of the extra file");
  /* the badge: Play and its name, its width as the others', its words escaped, the coin at the right in a right-to-left one */
  const { badgeSvg, badgeLayout } = await import("../src/badge.js");
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/'/g, "&#39;").replace(/</g, "&lt;");
  for (const r of ROWS) {
    const L = badgeLayout(r.code), s = badgeSvg({ id: "g-" + r.code, lang: r.code, kind: "words" }, {});
    assert.ok(L.W >= 130 && L.W <= 300, r.code + ": " + L.W);
    assert.ok(s.includes(`aria-label="${esc(pageName(r.code))} ${esc(word(r.code, "by"))}"`), r.code);
    assert.ok(s.includes(`lang="${r.code}"`), r.code);
  }
});

/* ==== 4. the wall's two numbers ==== */
test("4. the wall: the claim, then the two numbers (games, languages), both live, the open languages with a maker's game only, English grouping, from 1 (chat Look, L5)", async () => {
  const nums = (t) => { const m = /<b class="wall-num-n" data-games>([^<]+)<\/b><span class="wall-num-w">(games?)<\/span><\/p><span class="wall-sep" aria-hidden="true"><\/span><p class="wall-num"><b class="wall-num-n" data-langs>([^<]+)<\/b><span class="wall-num-w">(languages?)<\/span>/.exec(t); return m ? [m[1], m[2], m[3], m[4]] : null; };
  const e = await fresh([]);
  const w0 = (await get(e, "/")).text;
  assert.equal(nums(w0), null, "no numbers while the makers have no game (from 1, never a 0)");
  for (const c of ["en", "it", "tr", "es", "pt", "fr"]) assert.match(w0, new RegExp(`<li data-lang="${c}" data-q=`), c + ": Logicers' six open at once, in the wall's Search");
  await importGames(e, seedGames("is", 3).concat(seedGames("gn", 1)));
  const big = seedGames("es", 1400, "words", "Big");
  for (let i = 0; i < big.length; i += 400) await importGames(e, big.slice(i, i + 400));
  const w1 = (await get(e, "/")).text;
  assert.deepEqual(nums(w1), [(1404 + (await one(e, "SELECT COUNT(*) AS n FROM games WHERE source = 'logicers' AND status = 'listed'")).n).toLocaleString("en-US"), "games", "3", "languages"], "Spanish (1,400), Icelandic (3), Guarani (1); English grouping; Logicers' other five have none of the makers' here");
  assert.ok(w1.includes(`href="/langs/"`), "a link to the race");
  assert.match(w1, /<h1 class="claim">One of the world&#39;s biggest lists of daily games<\/h1>\n<div class="wall-nums"/, "the claim, then the numbers");
  assert.match(flat(w1), /<p class="brand"><a class="brand-a" href="\/" aria-current="page"><span class="brand-play">Play<\/span> <span class="brand-lang">Logicers<\/span><\/a><\/p>/, "Play in its look, small in the head");
  assert.equal((await get(e, "/es/")).text.includes('class="wall-nums"'), false, "only on the wall");
  /* hidden numbers hide players, never games */
  const quiet = env({ SHOW_NUMBERS: "0" }); quiet.DB = e.DB;
  assert.deepEqual(nums((await get(quiet, "/")).text), nums(w1));
});

/* ==== 5. the race ==== */
test("5. the race: ranked by today's plays (the makers' games), then the last 7 days, then the games, then the name; ▲ and ▼ from yesterday's places (chat Look, L6)", () => {
  assert.equal(RACE_MIN, 1, "30 Nov 2026: even 1 game opens a language, and every open language is in the race");
  const r = raceRank([
    { code: "es", n: 9, t: 2, w: 10, was: 1 }, { code: "is", n: 5, t: 7, w: 7, was: 4 }, { code: "ga", n: 5, t: 2, w: 30, was: null },
    { code: "fr", n: 3, t: 0, w: 0, was: 2 }, { code: "de", n: 2, t: 0, w: 0, was: null }, { code: "xx", n: 99, t: 99, w: 99 }, { code: "it", n: 0, t: 5, w: 5 }]);
  assert.deepEqual(r.map((x) => [x.code, x.place]), [["is", 1], ["ga", 2], ["es", 3], ["fr", 4], ["de", 5]], "today's plays first; es and ga tie on today, ga has more in 7 days; a language with no game and an unknown code never");
  assert.deepEqual(r.map((x) => x.move), [3, 0, -2, -2, 0], "places won (+) and lost (-) since yesterday; none where yesterday is not known");
  assert.deepEqual(raceRank([{ code: "fr", n: 4, t: 0, w: 0 }, { code: "es", n: 4, t: 0, w: 0 }]).map((x) => x.code), ["es", "fr"], "then the name (Español before Français)");
});

test("5. /langs/: every language with a game of the makers' as a tile, ranked by today's plays; its place huge, its games; the endonyms and \"games\" alone (chat Look)", async () => {
  const day = (t) => new Date(t).toISOString().slice(0, 10);
  const e = await fresh(dated("es", 6, day(THU - 2 * DAY)).concat(dated("is", 4, day(THU - 40 * DAY)), dated("ga", 4, day(THU - 3 * DAY)),
    dated("ga", 1, day(THU - 45 * DAY), "maps", "Old"), dated("gn", 2, day(THU - DAY)), dated("am", 3, day(THU - 5 * DAY))));
  const r = await get(e, "/langs/");
  assert.equal(r.status, 200);
  assert.match(r.text, /<title>Languages · Play Logicers<\/title>/);
  assert.match(r.text, /<link rel="canonical" href="https:\/\/play\.logicers\.com\/langs\/">/);
  const coins = [...r.text.matchAll(/<li class="race-e (t\d+)( race-one)?" data-lang="([a-z-]+)"><a class="race-a" href="\/([a-z-]+)\/"><span class="race-p"><span class="vh">#<\/span>(\d+)<\/span>[\s\S]*?<span class="race-g" aria-hidden="true">(\d+) games?<\/span><\/li>/g)]
    .map((m) => ({ code: m[3], place: +m[5], n: +m[6], href: m[4] }));
  assert.deepEqual(coins.map((c) => c.code), ["es", "ga", "is", "am", "gn"], "nobody played: the games decide; Logicers' own rows aside; Guarani with 2 is in");
  assert.deepEqual(coins.map((c) => [c.place, c.n]), [[1, 6], [2, 5], [3, 4], [4, 3], [5, 2]], "the place and the games");
  for (const c of coins) assert.equal(c.href, c.code);
  assert.match(r.text, /<a class="race-name" href="\/am\/" tabindex="-1" aria-hidden="true" lang="am" dir="ltr">አማርኛ<\/a>/, "its own name under the place");
  assert.doesNotMatch(r.text, /race-mv/, "no ▲ or ▼ before the nightly job has kept a day");
  assert.doesNotMatch(r.text, /[\u{1F1E6}-\u{1F1FF}]/u, "no flag");
  /* plays of today move a language up, and the nightly's places give the arrows */
  const ga = (await one(e, "SELECT id FROM games WHERE lang = 'ga' LIMIT 1")).id;
  await e.DB.prepare("INSERT INTO counts (game, day, country, n) VALUES (?, ?, 'IE', 3)").bind(ga, day(THU)).run();
  await e.DB.prepare("INSERT INTO places (day, code, place) VALUES (?, 'ga', 2), (?, 'es', 1)").bind(day(THU - DAY), day(THU - DAY)).run();
  const r2 = (await get(e, "/langs/?x=1")).text;
  const order = [...r2.matchAll(/<li class="race-e[^"]*" data-lang="([a-z-]+)"><a class="race-a"/g)].map((m) => m[1]);
  assert.deepEqual(order.slice(0, 2), ["ga", "es"], "Irish played today: first");
  assert.match(r2, /data-lang="ga">[\s\S]*?<span class="race-mv is-up">[\s\S]*?1<\/span>/, "▲ 1 for Irish");
  assert.match(r2, /data-lang="es">[\s\S]*?<span class="race-mv is-down">[\s\S]*?1<\/span>/, "▼ 1 for Spanish");
  assert.doesNotMatch(r2, /data-count|plays/i, "never a number of plays");
  /* the wall carries the race's first three, More to the whole race */
  const w = (await get(e, "/")).text;
  assert.match(w, /<h2 class="row-h" id="h-race">Most played today<\/h2><a class="row-pill" href="\/langs\/"/);
  /* in the root sitemap; numbers hidden do not hide games */
  assert.match((await get(e, "/sitemap-root.xml")).text, /<loc>https:\/\/play\.logicers\.com\/langs\/<\/loc>/);
});

/* ==== 6. the place on a language page, a kind page's count ==== */
test("6. a language page shows its place beside \"by Logicers\": \"#2\", a link to the race; from its first game (chat Look: by today's plays, the place alone)", async () => {
  const day = (t) => new Date(t).toISOString().slice(0, 10);
  const e = await fresh(dated("es", 6, day(THU - 2 * DAY)).concat(dated("xh", 5, day(THU - 3 * DAY)), dated("gn", 2, day(THU - DAY)),
    dated("bn", 3, day(THU - 4 * DAY))));
  /* chat Look (L6): the place alone, "#k", by today's plays; never a number of plays */
  const place = (t) => { const m = /<p class="place"><a class="place-a" href="\/langs\/"><span class="place-n" dir="ltr">#([^<]+)<\/span><\/a><\/p>/.exec(t); return m ? m[1] : null; };
  const es = (await get(e, "/es/")).text;
  assert.equal(place(es), "1", "Spanish: first (nobody played: the most games)");
  assert.match(es, /<p class="brand-by">[\s\S]*?<\/p>\n<p class="place">[\s\S]*?<\/p><\/div>/, "beside by Logicers, in the name's box");
  assert.equal(place((await get(e, "/xh/")).text), "2");
  assert.equal(place((await get(e, "/bn/")).text), num("bn", 3), "Bengali: third, in its own digits");
  assert.equal(num("bn", 3), "৩");
  assert.equal(place((await get(e, "/gn/")).text), "4", "Guarani with 2: its place too (30 Nov 2026: one game opens a language)");
  const one1 = await fresh(seedGames("fo", 1));
  assert.equal(place((await get(one1, "/fo/")).text), "1", "one game: #1 of a race of one");
  assert.equal(place((await get(e, "/en/")).text), null, "English: Logicers' own rows are not the race's, and it has no maker's game here");
  /* a kind page: its count in its head, total_n, quiet as the place */
  const k = (await get(e, "/xh/words/")).text;                // Xhosa: an English copy until it has a game (Kyrgyz until W5)
  assert.match(k, /<span class="kind-n"><b class="kind-n-n">5<\/b><span class="kind-n-w">in all<\/span><\/span>/);
  assert.match((await get(e, "/es/words/")).text, /<span class="kind-n"><b class="kind-n-n">6<\/b><span class="kind-n-w">en total<\/span><\/span>/, "Spanish: the makers' 6, as its place counts them (Logicers' three word games aside, 8 Dec 2026)");
  /* one query for every language's place, kept as the page is */
  const db = fs.readFileSync(path.join(ROOT, "src", "db.js"), "utf8");
  assert.match(db, /raceStmt\(env\), ownStmt\(env\),\n  \]\)\)\.map\(rowsOf\);/, "the race is one statement of the language page's one batch");
});
