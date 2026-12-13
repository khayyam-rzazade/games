/* Play Logicers, chat Words A (13 Dec 2026; claude/play-shape-11dec.md, "Words A and Words B"): the words of the new look in Words A's
   languages. Each test fails on the words files before Words A (all of these were still English, or the old seo.desc).
     1. The 25 full files (es pt fr de it tr ru pl nl ja ko uk cs ro hu sv no da fi el ca az id vi he): top, c.comment, mail.inside,
        mail.badge and mail.reply are the language's own, with the marks of the English line and the length the page has room for.
     2. Their seo.desc says "like Wordle" in the form the language's own seo.words_t and seo.words_d use, with {lang} once, first.
     3. The 13 page-set files whose f.first was English (am as fo fy ga gd hak haw hy jv kw lb lg) have their own line; with the 16
        other open files a to m (af ast be bs eo gsw gu is kn ku la mk ml mn mr mt) top and c.comment are their own too.
        hak, kw and lg keep "Top": no native source was found for a short word (notes/words-A.md). */
import test from "node:test";
import assert from "node:assert/strict";
import { WORDS, PAGE_SET, isEnglish } from "../src/words.js";

const FULL_A = "es pt fr de it tr ru pl nl ja ko uk cs ro hu sv no da fi el ca az id vi he".split(" ");
const FIRST_A = "am as fo fy ga gd hak haw hy jv kw lb lg".split(" ");
const TWO_A = "af ast be bs eo gsw gu is kn ku la mk ml mn mr mt".split(" ");
const KEEP_TOP = ["hak", "kw", "lg"];
const en = WORDS.en;
const marks = (s) => (String(s).match(/\{[a-z]+\}/g) || []).sort().join();
/* the form of the name each language's own Wordle line uses (seo.words_t, seo.words_d) */
const WORDLE = { ko: "워들", he: "וורדל", fi: "Wordlen", hu: "Wordle-hoz" };
const form = (c) => WORDLE[c] || "Wordle";

test("1. the 25 full files: top, c.comment and the mail lines are the language's own, with the English marks and lengths", () => {
  assert.equal(FULL_A.length, 25);
  for (const c of FULL_A) {
    const w = WORDS[c];
    for (const k of ["top", "c.comment", "mail.inside", "mail.badge", "mail.reply"]) {
      assert.notEqual(w[k], en[k], c + " " + k + " is not English");
      assert.equal(marks(w[k]), marks(en[k]), c + " " + k + " keeps the marks of the English line");
      assert.ok(!/\n/.test(w[k]) && w[k] === w[k].trim(), c + " " + k + " is one clean line");
    }
    assert.ok(w.top.length <= 14, c + " top fits its row heading (" + w.top.length + ")");
    assert.ok(w["c.comment"].length <= 18, c + " c.comment fits its label (" + w["c.comment"].length + ")");
    assert.ok(/\{play\}/.test(w["mail.inside"]) && /\{link\}/.test(w["mail.inside"]), c + " mail.inside names Play and the link");
    assert.ok(/\{play\}/.test(w["mail.badge"]) && /\{link\}/.test(w["mail.badge"]), c + " mail.badge names Play and the link");
    assert.ok(!/\{/.test(w["mail.reply"]), c + " mail.reply has no mark");
  }
});

test("2. the 25 full files' seo.desc says 'like Wordle' as that language's own seo.words_t and seo.words_d do", () => {
  for (const c of FULL_A) {
    const w = WORDS[c], d = w["seo.desc"], f = form(c);
    assert.equal((d.match(/\{lang\}/g) || []).length, 1, c + " {lang} once");
    assert.ok(d.startsWith("{lang}"), c + " starts with the language's name");
    assert.ok(d.includes(f), c + " seo.desc says " + f);
    assert.ok(w["seo.words_t"].includes(f) && w["seo.words_d"].includes(f), c + " seo.words_t and seo.words_d say it the same way");
    assert.ok(d.length <= 155, c + " seo.desc fits a search result (" + d.length + ")");
    assert.notEqual(d, en["seo.desc"], c + " is not English");
  }
});

test("3. the page-set files: f.first for 13, top and c.comment for those and 16 more", () => {
  assert.equal(FIRST_A.length, 13);
  assert.equal(TWO_A.length, 16);
  for (const c of FIRST_A) {
    const w = WORDS[c];
    assert.ok(!isEnglish(c, "f.first"), c + " f.first is its own line");
    assert.ok(w["f.first"].length <= 120, c + " f.first fits (" + w["f.first"].length + ")");
    assert.equal(marks(w["f.first"]), marks(en["f.first"]), c + " f.first marks");
  }
  for (const c of FIRST_A.concat(TWO_A)) {
    const w = WORDS[c];
    assert.ok(PAGE_SET.includes("top") && PAGE_SET.includes("c.comment"));
    assert.ok(!isEnglish(c, "c.comment"), c + " c.comment is its own word");
    assert.ok(w["c.comment"].length <= 18, c + " c.comment fits (" + w["c.comment"].length + ")");
    if (KEEP_TOP.includes(c)) assert.equal(w.top, en.top, c + " keeps Top (no native source)");
    else {
      assert.ok(!isEnglish(c, "top"), c + " top is its own word");
      assert.ok(w.top.length <= 14, c + " top fits (" + w.top.length + ")");
    }
  }
});
