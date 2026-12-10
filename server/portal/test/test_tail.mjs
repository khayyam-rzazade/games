/* Play Logicers, chat Tail (30 Nov 2026; claude/play-big-29nov.md, phase 1): the per-key English fallback, the page set, the
   languages of wave 4 from one table (src/langtable.js), the language race (/langs/, the place on every language page, the
   race's row on the wall), the wall's two numbers, a kind page's count. Each test fails on the code before chat Tail. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env, get, call, importGames, seedGames, resetBrakes, setNow, one, flat } from "./lib.mjs";
import { WORDS, KEYS, word, withN, num, pluralKey, PAGE_SET, FULL, pluralTag } from "../src/words.js";
import { LANGS, LANG, WAVE4, htmlLang, numTag, pageName } from "../src/langs.js";
import { TABLE, ROWS, parseTable } from "../src/langtable.js";
import { RACE_MIN, RACE_DAYS, raceRank } from "../src/db.js";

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
     languages no words chat has written, as is, ga, oc and kw were until W4a and W4e: one, one two few many, none, zero one,
     one two few many) */
  for (const c of ["ky", "br", "yo", "tg", "cv", "gv"]) {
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
  assert.equal(pluralTag("oc"), null); assert.equal(pluralTag("is"), "is"); assert.equal(pluralTag("ky"), "ky"); assert.equal(pluralTag("es"), "es");
  /* the page tells portal.js the same: pr (its rules) and enk (the keys that are English here, with English's forms) */
  const e = await fresh(seedGames("ky", 3).concat(seedGames("oc", 3), seedGames("es", 3)));
  const d = async (l) => data((await get(e, "/" + l + "/")).text);
  const ky = await d("ky");
  assert.equal(ky.pr, "ky"); assert.deepEqual(ky.enk.sort(), ["players_today", "streak_n"]);
  assert.equal(ky.words["streak_n.one"], "{n} day in a row", "English's own form rides with an English word");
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
  assert.equal(PAGE_SET.length, 60);                         // 56, chat Beyond's f.daily, anytime and seo.more (3 Dec 2026), chat Polish's f.first (9 Dec 2026)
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
  const plain = Object.keys(w).filter((k) => !PLURAL.test(k));
  if (JSON.stringify(plain) !== JSON.stringify(PAGE_SET)) bad.push("not the page set in its order");
  const marks = (s) => (String(s).match(/\{[a-z_]+\}/g) || []).sort().join(" ");
  for (const k of PAGE_SET) {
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
  const ok = { ...WORDS.ky };                                // an English copy (chat Q4: Icelandic has its own words since W4a)
  const drop = { ...ok }; delete drop.add;
  assert.match(pageSetProblems("ky", drop).join(), /add missing|not the page set/);
  const extra = { ...ok, "r.broken": "x" };
  assert.match(pageSetProblems("ky", extra).join(), /not the page set/);
  assert.match(pageSetProblems("ky", { ...ok, "seo.desc": "no mark" }).join(), /seo\.desc: marks/);
  const swapped = Object.fromEntries(Object.entries(ok).reverse());
  assert.match(pageSetProblems("ky", swapped).join(), /not the page set in its order/);
  const forms = {}; for (const k of Object.keys(ok)) { forms[k] = ok[k]; if (k === "streak_n") { forms["streak_n.one"] = "{n} dagur"; forms["streak_n.two"] = "{n} x"; } }
  assert.match(pageSetProblems("ky", forms).join(), /forms of streak_n are not streak_n\.one/, "Kyrgyz has one, not two");
  const right = {}; for (const k of Object.keys(ok)) { right[k] = ok[k]; if (k === "streak_n") right["streak_n.one"] = "{n} dagur í röð"; }
  assert.deepEqual(pageSetProblems("ky", right), [], "the form its grammar has, right after its key");
  /* and a whole file stays required for the 51: a page-set-only Spanish file fails the whole-file test */
  const es = Object.fromEntries(PAGE_SET.map((k) => [k, WORDS.es[k]]));
  assert.ok(KEYS.some((k) => !PLURAL.test(k) && es[k] === undefined), "a page set is not a whole file");
  /* the English copy names the language in English, never "in English" */
  assert.equal(WORDS.ky["seo.lede"], "Daily games in Kyrgyz: a new game every day. Word games, quizzes, maps and more. Free, no sign-up.");
  for (const c of WAVE4.filter((x) => x !== FO)) for (const k of PAGE_SET.filter((x) => /^seo\.(lede|kind\.|words_d)/.test(x))) assert.doesNotMatch(WORDS[c][k], /in English/, c + " " + k);
});

/* ==== 3. the table ==== */
const SCRIPTS = { Latn: 1, Cyrl: 1, Grek: 1, Armn: 0, Hebr: 0, Arab: 0, Thaa: 0, Deva: 0, Beng: 0, Guru: 0, Gujr: 0, Orya: 0, Taml: 0, Telu: 0, Knda: 0, Mlym: 0,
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
    assert.equal(r.dir, ["Arab", "Hebr", "Thaa"].includes(r.script) ? "rtl" : "ltr", r.code + ": right to left exactly for Arabic, Hebrew and Thaana");
    /* digits: a real numbering system, and every number of the page in it */
    const f = new Intl.NumberFormat(numTag(r.code)).formatToParts(1234567);
    assert.equal(new Intl.NumberFormat(numTag(r.code)).resolvedOptions().numberingSystem, r.digits, r.code + ": " + numTag(r.code));
    assert.ok(f.some((p) => p.type === "integer"));
    if (r.digits === "latn") assert.match(num(r.code, 1234), /^1\D?234$/, r.code);
    /* plural categories: as CLDR has them (Intl), or "-" exactly where CLDR has none */
    const has = Intl.PluralRules.supportedLocalesOf([r.code]).length > 0;
    if (r.plural === "-") assert.ok(!has, r.code + ": CLDR has plural rules for it");
    else {
      assert.ok(has, r.code + ": CLDR has no plural rules for it");
      const cats = new Intl.PluralRules(r.code).resolvedOptions().pluralCategories.filter((x) => x !== "other").sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
      assert.equal(r.plural, cats.length ? cats.join(" ") : "other", r.code + ": CLDR's categories");
    }
    /* numbers: in its own locale where CLDR has them, else in the one the row names; and (chat Q4) where the digits are not 0123
       and the Worker's runtime lacks the language, in a locale that writes them exactly as its own (test_q4.mjs) */
    if (Intl.NumberFormat.supportedLocalesOf([r.code]).length > 0) assert.ok(r.numbers === "-" || r.digits !== "latn", r.code + ": a locale for numbers only where CLDR has none, or for its own digits");
    else assert.notEqual(r.numbers, "-", r.code + ": a locale for numbers where CLDR has none");
    assert.equal(pageName(r.code), "Play " + r.endonym);
    assert.equal(htmlLang(r.code), r.code);
    assert.ok(fs.existsSync(path.join(ROOT, "words", r.code + ".json")), r.code + ": its words file");
  }
  /* the scripts the doc names, right to left, Mongolian in Cyrillic, Sorani in Arabic, Cantonese in traditional characters */
  assert.deepEqual(ROWS.filter((r) => r.dir === "rtl").map((r) => r.code).sort(), ["arz", "ckb", "dv", "pnb", "ps", "sd", "ug", "yi"]);
  assert.match(LANG.get("mn").endonym, /^[Ѐ-ӿ]+$/, "Mongolian in Cyrillic, as mn.wikipedia");
  for (const [c, s] of [["hy", "Armn"], ["am", "Ethi"], ["ti", "Ethi"], ["bo", "Tibt"], ["dz", "Tibt"], ["my", "Mymr"], ["km", "Khmr"], ["lo", "Laoo"], ["si", "Sinh"], ["dv", "Thaa"], ["chr", "Cher"], ["iu", "Cans"], ["yue", "Hant"], ["wuu", "Hans"]])
    assert.equal(LANG.get(c).script, s, c);
  /* the import block of words.js is what scripts/langs.mjs writes */
  const src = fs.readFileSync(path.join(ROOT, "src", "words.js"), "utf8");
  for (const r of ROWS) assert.match(src, new RegExp(`import w4_${r.code} from "\\.\\./words/${r.code}\\.json" with \\{ type: "json" \\};`), r.code);
  assert.ok(fs.existsSync(path.join(ROOT, "scripts", "langs.mjs")), "adding a language is one row, then node scripts/langs.mjs");
});

/* ==== 3b. every endonym drawn ==== */
test("3. Geologica holds every Latin and Cyrillic name (the extra file: ʻ ɣ ʋ ṭ ṣ ԥ); the badge draws them, the visitor's fonts draw the rest", async () => {
  const css = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
  const ranges = [...css.matchAll(/@font-face \{ font-family: "Geologica";[^}]*unicode-range: ([^;]+);/g)].flatMap((m) => m[1].split(",").map((x) => x.trim().slice(2).split("-").map((h) => parseInt(h, 16))));
  const covered = (cp) => ranges.some(([a, b]) => cp >= a && cp <= (b === undefined ? a : b));
  assert.match(css, /src: url\("fonts\/geologica-extra\.v1\.woff2"\) format\("woff2"\); unicode-range: U\+02BB, U\+0263, U\+028B, U\+0525, U\+1E63, U\+1E6D;/);
  assert.ok(fs.existsSync(path.join(ROOT, "..", "..", "portal", "a", "fonts", "geologica-extra.v1.woff2")));
  const { NAMES, SRC } = await import("../src/glyphs.js");
  assert.deepEqual(SRC, LANGS.map((l) => [l.code, l.play_word, l.name_lang || l.endonym]), "glyphs.js made from these names: python3 scripts/glyphs.py");
  for (const r of ROWS) {
    if (SCRIPTS[r.script]) {
      for (const ch of r.endonym) if (ch.trim()) assert.ok(covered(ch.codePointAt(0)), r.code + ": " + ch + " (U+" + ch.codePointAt(0).toString(16) + ") in a Geologica face");
      assert.ok(NAMES[r.code], r.code + ": the badge draws its name in Geologica");
    } else assert.equal(NAMES[r.code], undefined, r.code + ": its script is the visitor's fonts'");
  }
  for (const c of ["uz", "haw", "ab", "ee", "tzm"]) assert.ok(NAMES[c], c + ": a letter of the extra file");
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
test("4. the wall: \"{games} games in {languages} languages\", both live, the open languages only, English grouping, from 1; a link to the race", async () => {
  const line = (t) => { const m = /<p class="brand-n" id="brand-n">(?:<a class="brand-n-a" href="\/langs\/">)?<b class="brand-n-n" data-games>([^<]+)<\/b> <span class="brand-n-w" lang="en">(games?) in<\/span> <b class="brand-n-n" data-langs>([^<]+)<\/b> <span class="brand-n-w" lang="en">(languages?)<\/span>/.exec(t); return m ? [m[1], m[2], m[3], m[4]] : null; };
  const tiles = (t) => [...t.matchAll(/<span class="lang-n[^"]*">([^<]*)<\/span>/g)].map((m) => Number(m[1].replace(/,/g, "")))
    .concat((t.match(/<li class="lang-chip"/g) || []).map(() => 1));    // a language with one game is a chip with its name (chat Polish, P5)
  const e = await fresh([]);
  const w0 = (await get(e, "/")).text, t0 = tiles(w0);
  assert.deepEqual(t0, [0, 0, 0, 0, 0, 0], "Logicers' six open at once; their tiles count the makers' games, as the race (8 Dec 2026)");
  assert.equal(line(w0), null, "and no line while there is none (from 1, never a 0)");
  await importGames(e, seedGames("is", 3).concat(seedGames("gn", 1)));
  const big = seedGames("es", 1400, "words", "Big");
  for (let i = 0; i < big.length; i += 400) await importGames(e, big.slice(i, i + 400));
  const w1 = (await get(e, "/")).text, t1 = tiles(w1);
  const [g, , n] = line(w1);
  assert.equal(g, num("en", t1.reduce((a, b) => a + b, 0)), "the sum of the wall's tiles");
  assert.match(g, /^\d,\d{3}$/, "English grouping");
  assert.equal(Number(n), t1.filter((x) => x > 0).length, "the open languages with a game of the makers'");
  assert.equal(Number(n), 3, "Spanish (1,400), and two that opened (Icelandic with 3, Guarani with 1); Logicers' other five have none of the makers' here");
  assert.ok(w1.includes(`href="/langs/"`), "a link to the race");
  assert.ok(w1.indexOf('id="brand-n"') < w1.indexOf('class="brand"'), "on top, before Play Logicers");
  assert.match(flat(w1), /<h1 class="brand"><a class="brand-a" href="\/" aria-current="page"><span class="brand-play">Play<\/span> <span class="brand-lang">Logicers<\/span><\/a><\/h1>/, "Play in its look");
  assert.equal((await get(e, "/es/")).text.includes('id="brand-n"'), false, "only on the wall");
  /* hidden numbers hide players, never games */
  const quiet = env({ SHOW_NUMBERS: "0" }); quiet.DB = e.DB;
  assert.deepEqual(line((await get(quiet, "/")).text), line(w1));
});

/* ==== 5. the race ==== */
test("5. the race: ranked by the makers' listed games (Logicers' own aside), from the first game; ties to the newer gain; the gain of 30 days", () => {
  assert.equal(RACE_MIN, 1, "30 Nov 2026: even 1 game opens a language, and every open language is in the race"); assert.equal(RACE_DAYS, 30);
  const r = raceRank([
    { code: "es", n: 9, gain: 2, last: 50 }, { code: "is", n: 5, gain: 5, last: 40 }, { code: "ga", n: 5, gain: 1, last: 70 },
    { code: "fr", n: 3, gain: 0, last: 10 }, { code: "de", n: 2, gain: 2, last: 99 }, { code: "xx", n: 99, gain: 0, last: 1 }, { code: "it", n: 0, gain: 0, last: 0 }]);
  assert.deepEqual(r.map((x) => [x.code, x.place]), [["es", 1], ["ga", 2], ["is", 3], ["fr", 4], ["de", 5]], "the tie of ga and is goes to the newer gain; de with 2 is in; a language with none and an unknown code never");
  assert.deepEqual(r[2], { code: "is", n: 5, gain: 5, place: 3 });
  assert.deepEqual(raceRank([{ code: "es", n: 4, gain: 0, last: 5 }, { code: "fr", n: 4, gain: 0, last: 5 }]).map((x) => x.code), ["es", "fr"], "then the code");
});

test("5. /langs/: every language with a game of the makers' as a coin, ranked; its place, its games, the ▲ of 30 days from 1; place 1 filled; the endonyms and \"games\" alone", async () => {
  const day = (t) => new Date(t).toISOString().slice(0, 10);
  const e = await fresh(dated("es", 6, day(THU - 2 * DAY)).concat(dated("is", 4, day(THU - 40 * DAY)), dated("ga", 4, day(THU - 3 * DAY)),
    dated("ga", 1, day(THU - 45 * DAY), "maps", "Old"), dated("gn", 2, day(THU - DAY)), dated("am", 3, day(THU - 5 * DAY))));
  const r = await get(e, "/langs/");
  assert.equal(r.status, 200);
  assert.match(r.text, /<title>Languages · Play Logicers<\/title>/);
  assert.match(r.text, /<link rel="canonical" href="https:\/\/play\.logicers\.com\/langs\/">/);
  const coins = [...r.text.matchAll(/<li class="race-e (t\d+)( race-one)?" data-lang="([a-z-]+)"><a class="race-a" href="\/([a-z-]+)\/"><span class="race-p">#(\d+)<\/span>(?:<span class="race-up"><span class="race-up-i" aria-hidden="true"><\/span>(\d+)<\/span>)?<span class="race-n[^"]*">(\d+)<\/span>/g)]
    .map((m) => ({ code: m[3], one: !!m[2], place: +m[5], up: m[6] ? +m[6] : 0, n: +m[7], href: m[4] }));
  assert.deepEqual(coins.map((c) => c.code), ["es", "ga", "is", "am", "gn"], "Logicers' own rows aside (en, it, tr, pt, fr have none of the makers' here); Guarani with 2 is in");
  assert.deepEqual(coins.map((c) => [c.place, c.n, c.up]), [[1, 6, 6], [2, 5, 4], [3, 4, 0], [4, 3, 3], [5, 2, 2]], "the place, the games, the ▲ (games of the last 30 days, not drawn at 0)");
  assert.deepEqual(coins.map((c) => c.one), [true, false, false, false, false], "place 1 is the filled coin");
  for (const c of coins) assert.equal(c.href, c.code);
  assert.match(r.text, /<a class="race-name" href="\/am\/" tabindex="-1" aria-hidden="true" lang="am" dir="ltr">አማርኛ<\/a>/, "its own name under the coin");
  /* no words beyond "games" (the wall's line) and the endonyms; no flag */
  const main = shown(/<main class="main main-race">([\s\S]*?)<\/main>/.exec(r.text)[1]).replace(/\s+/g, " ").trim();
  assert.equal(main.replace(/[\d,#]+/g, "").replace(/\s+/g, " ").trim(), "games in languages Español Español Gaeilge Gaeilge Íslenska Íslenska አማርኛ አማርኛ Avañe'ẽ Avañe'ẽ");
  assert.doesNotMatch(r.text, /[\u{1F1E6}-\u{1F1FF}]/u, "no flag");
  /* ties: the newer gain first */
  const t = await fresh(dated("is", 4, day(THU - 9 * DAY)).concat(dated("fo", 4, day(THU - 2 * DAY))));
  const order = [...(await get(t, "/langs/")).text.matchAll(/data-lang="([a-z-]+)"><a class="race-a"/g)].map((m) => m[1]);
  assert.deepEqual(order, ["fo", "is"], "four each: Faroese gained last, so it goes first");
  /* the wall carries the race's first coins, More to the whole race */
  const w = (await get(e, "/")).text;
  assert.match(w, /<section class="row row-race" aria-labelledby="brand-n">[\s\S]*?<a class="row-more" href="\/langs\/" lang="en">More/);
  assert.deepEqual([...w.matchAll(/<li class="race-e [^"]*" data-lang="([a-z-]+)"/g)].map((m) => m[1]), ["es", "ga", "is", "am", "gn"]);
  /* in the root sitemap; numbers hidden do not hide games */
  assert.match((await get(e, "/sitemap-root.xml")).text, /<loc>https:\/\/play\.logicers\.com\/langs\/<\/loc>/);
  const quiet = env({ SHOW_NUMBERS: "0" }); quiet.DB = e.DB;
  assert.match((await get(quiet, "/langs/")).text, /data-lang="es"><a class="race-a" href="\/es\/"><span class="race-p">#1<\/span><span class="race-up"><span class="race-up-i" aria-hidden="true"><\/span>6<\/span><span class="race-n">6<\/span>/);
});

/* ==== 6. the place on a language page, a kind page's count ==== */
test("6. a language page shows its place beside \"by Logicers\": \"#2 · 5 in all\" (total_n), a link to the race; from its first game", async () => {
  const day = (t) => new Date(t).toISOString().slice(0, 10);
  const e = await fresh(dated("es", 6, day(THU - 2 * DAY)).concat(dated("ky", 5, day(THU - 3 * DAY)), dated("gn", 2, day(THU - DAY)),
    dated("bn", 3, day(THU - 4 * DAY))));
  const place = (t) => { const m = /<p class="place"><a class="place-a" href="\/langs\/"><span class="place-n" dir="ltr">#([^<]+)<\/span><span class="place-sep" aria-hidden="true">·<\/span><span class="place-g">([^<]+)<\/span><\/a><\/p>/.exec(t); return m ? [m[1], unesc(m[2])] : null; };
  const es = (await get(e, "/es/")).text;
  assert.deepEqual(place(es), ["1", "6 en total"], "Spanish: first, its own words for \"in all\"");
  assert.match(es, /<p class="brand-by">[\s\S]*?<\/p>\n<p class="place">[\s\S]*?<\/p><\/div>\n<p class="lede">/, "beside by Logicers, in the name's box, before the line");
  assert.deepEqual(place((await get(e, "/ky/")).text), ["2", "5 in all"], "Kyrgyz: second, the English copy's words (chat Q4: not Icelandic, which has its own since W4a)");
  assert.deepEqual(place((await get(e, "/bn/")).text), [num("bn", 3), withN("bn", "total_n", 3)], "Bengali: third, in its own digits");
  assert.equal(num("bn", 3), "৩");
  assert.deepEqual(place((await get(e, "/gn/")).text), ["4", "2 in all"], "Guarani with 2: its place too (30 Nov 2026: one game opens a language)");
  const one1 = await fresh(seedGames("fo", 1));
  assert.deepEqual(place((await get(one1, "/fo/")).text), ["1", word("fo", "total_n").replace("{n}", "1")], "one game: #1 of a race of one");
  assert.equal(place((await get(e, "/en/")).text), null, "English: Logicers' own rows are not the race's, and it has no maker's game here");
  /* a kind page: its count in its head, total_n, quiet as the place */
  const k = (await get(e, "/ky/words/")).text;
  assert.match(k, /<span class="kind-n"><b class="kind-n-n">5<\/b><span class="kind-n-w">in all<\/span><\/span>/);
  assert.match((await get(e, "/es/words/")).text, /<span class="kind-n"><b class="kind-n-n">6<\/b><span class="kind-n-w">en total<\/span><\/span>/, "Spanish: the makers' 6, as its place counts them (Logicers' three word games aside, 8 Dec 2026)");
  /* one query for every language's place, kept as the page is */
  const db = fs.readFileSync(path.join(ROOT, "src", "db.js"), "utf8");
  assert.match(db, /raceStmt\(env\),\n  \]\)\)\.map\(rowsOf\);/, "the race is one statement of the language page's one batch");
});
