/* Chat Q4, 30 Nov 2026 (claude/play-big-29nov.md, the check of phase 1). Tests 1, 2, 3 and 5 failed on the code and seeds before
   them; test 4 is the new script's.
     1. Digits: workerd, the Worker's runtime, has a smaller ICU than Node's. For a locale it lacks it writes 0123 the American way,
        so Play नेपाली said "#93 · जम्मा 1" while the device wrote १. A language whose digits are not 0123 now formats its numbers
        in a locale workerd has that writes them exactly as its own CLDR locale does (the table's numbers column: ne hi ...).
     2. Icelandic "sex" is six ("fimm, sex eða sjö stafir" on Orðla): an everyday word in page text, as in Swedish; never in a host.
     3. One game, one page: Zidou and 六合 were in seed/zh-hant.json and seed/yue.json; seed/wait/'s files are seeds (30 Nov: one
        game opens a language); Latin's two and Ojibwe's two are in.
     5. The footer's three links (About, Playdle since 29 Nov, logicers.com) wrap rather than push a phone's page wider: with words
        half as long again Play മലയാളം was 391 px wide at 360, Play Türkçe 326 at 320.
     7, 8. (3 Dec) Hokkien and Hakka tone marks Geologica lacks take the system font; Chinese ledes break only at punctuation.
     6. (3 Dec) Where even "#9" drops below "by Logicers" (Play Soomaaliga at 320 px: "#99" took a line of its own, +23 px), the
        place's gap gets smaller, then "by Logicers" a size smaller, before the place would take a line; it failed on the code before.
     4. scripts/move.mjs moves listed games to another language as the queue's Edit does, so the live Zidou and 六合 (zh-hant since
        24 Nov) are not listed twice when seed/yue.json is imported.
   The look in a browser: portal/tests/check.py section 23 (--only-q4); sections 1 to 20 look at every open language. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { env, worker, ctx, SITE, UA, importGames, seedGames, one, rows } from "./lib.mjs";
import { LANGS, LANG, numTag } from "../src/langs.js";
import { num } from "../src/words.js";
import { blockText, blockFlags, norm, EVERYDAY } from "../src/check.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

/* the locales workerd has numbers for (wrangler 4.145.0's workerd, Intl.NumberFormat.supportedLocalesOf over the 206 languages and
   24 more, 30 Nov 2026): every language whose digits are not 0123 must format in one of these */
const WORKERD = new Set(("en es pt fr de it tr ru pl nl ja ko uk sv no da fi cs hu ro el he ca id vi th ar fa zh-hans zh-hant az hr sr bg sk sl lt " +
  "lv et ms fil hi bn ur ta sw kk af bs uz sd mr gu pa te kn ml am ak zh").split(" "));

test("1. a language whose digits are not 0123 writes them in a locale the Worker's runtime has, exactly as its own CLDR locale does", () => {
  const own = LANGS.filter((l) => l.nu && l.nu !== "latn");
  assert.ok(own.length >= 10, own.map((l) => l.code).join(" "));
  for (const l of own) {
    const tag = numTag(l.code), loc = tag.split("-u-")[0].toLowerCase();
    assert.ok(WORKERD.has(loc), l.code + ": " + tag + " (workerd has no numbers for " + loc + ": it would write 0123)");
    const f = (t) => [1234567, 12345, 1234, 93, 1].map((n) => new Intl.NumberFormat(t + "-u-nu-" + l.nu).format(n)).join(" ");
    if (Intl.NumberFormat.supportedLocalesOf([l.code]).length) assert.equal(f(loc), f(l.code), l.code + ": " + loc + " writes its numbers as " + l.code + " does");
    else assert.match(f(loc), /^\D/, l.code + ": CLDR has no numbers for it; " + loc + " writes its own digits");   // Egyptian Arabic as Arabic
  }
  assert.equal(numTag("ne"), "hi-u-nu-deva");
  assert.equal(num("ne", 93), "९३");
  assert.equal(numTag("mr"), "mr-u-nu-deva", "Marathi: workerd has it");
  assert.equal(numTag("sd"), "sd-u-nu-latn", "Sindhi: 0123, as Sindhi MediaWiki writes (W4c)");
  assert.equal(numTag("bn"), "bn-u-nu-beng");
  assert.equal(numTag("ar"), "ar-u-nu-arab");
});

test("2. Icelandic \"sex\" is six: an everyday word in page text, never in a host; \"sexy\" and the rest still hit", () => {
  assert.ok(EVERYDAY.is && EVERYDAY.is.some((x) => x.words.includes("sex") && x.text && x.src), "with its meaning and its source");
  assert.equal(blockText("Giskaðu á orð dagsins – fimm, sex eða sjö stafir.", "is"), false);
  assert.equal(blockText("Finndu orðluna í sex tilraunum, ný á hverjum degi.", "is"), false);
  assert.equal(blockText("fimm, sex eða sjö stafir", "en"), true, "in English it stays a hit");
  assert.equal(blockText("sexy", "is"), true);
  assert.deepEqual(blockFlags(["sex.is"], "Orðla", "", "is"), ["blocklist_host"], "a host stays a hit");
});

test("3. the seeds: one game, one page; seed/wait/ gone; each file's games in its language; Latin 4 and Ojibwe 2", () => {
  const dir = path.join(ROOT, "seed");
  /* seed/wait/ is closed (30 Nov 2026): each of its files is a seed now, the same games in seed/<code>.json; the folder can go */
  const wait = path.join(dir, "wait");
  for (const f of fs.existsSync(wait) ? fs.readdirSync(wait).filter((x) => x.endsWith(".json")) : []) {
    assert.ok(fs.existsSync(path.join(dir, f)), "seed/wait/" + f + " is moved up to seed/" + f);
    const up = new Set(JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")).map((g) => g.url));
    for (const g of JSON.parse(fs.readFileSync(path.join(wait, f), "utf8"))) assert.ok(up.has(g.url), "seed/" + f + " holds " + g.name);
  }
  const at = new Map();
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json") && !/^(tags|how)-/.test(x)).sort()) {   // tags-*.json: topics (chat Topics)
    const code = f.replace(/\.json$/, "").replace(/-(\d+|e\d+)$/, "");   // phase 2 (Q5): es-2.json, en-e1.json… are more games of one language
    const games = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    assert.ok(LANG.has(code), f + ": a language of Play");
    for (const g of games) {
      assert.equal(g.lang, code, f + ": " + g.name);
      assert.ok([...g.line].length <= 60 && g.line.trim(), f + ": " + g.name + ": its line, 60 at most");
      assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(g.checked || ""), f + ": " + g.name + ": checked");
      const k = norm(new URL(g.url));
      assert.ok(!at.has(k), g.name + " (" + g.url + ") in " + at.get(k) + " and " + f + ": one game, one page");
      at.set(k, f);
    }
  }
  const la = JSON.parse(fs.readFileSync(path.join(dir, "la.json"), "utf8")), oj = JSON.parse(fs.readFileSync(path.join(dir, "oj.json"), "utf8"));
  assert.deepEqual(la.map((g) => g.name), ["Verbdum", "Linkdle", "Conexus", "Dictum"]);
  assert.deepEqual(oj.map((g) => g.name), ["Minoo Crossword", "Minoo Matcher"]);
  const zh = JSON.parse(fs.readFileSync(path.join(dir, "zh-hant.json"), "utf8")).map((g) => g.name);
  assert.ok(!zh.includes("Zidou") && !zh.includes("六合"), "Cantonese games on the Cantonese page");
});

/* the Worker on a port, for scripts that call it as Khayyam's Terminal does */
function serve(e) {
  const srv = http.createServer(async (req, res) => {
    const chunks = []; for await (const c of req) chunks.push(c);
    const r = new Request(SITE + req.url, { method: req.method, body: ["GET", "HEAD"].includes(req.method) ? undefined : Buffer.concat(chunks),
      headers: { "Content-Type": req.headers["content-type"] || "text/plain", "CF-Connecting-IP": "10.4.4.4", "User-Agent": UA } });
    Object.defineProperty(r, "cf", { value: { country: "IT" } });
    const c = ctx(), out = await worker.fetch(r, e, c); await c.done();
    res.writeHead(out.status, { "Content-Type": out.headers.get("Content-Type") || "text/plain" }); res.end(Buffer.from(await out.arrayBuffer()));
  });
  return new Promise((ok) => srv.listen(0, "127.0.0.1", () => ok(srv)));
}
const run = (args, key) => new Promise((ok) => {
  const p = spawn(process.execPath, [path.join(ROOT, "scripts", "move.mjs"), ...args], { env: { ...process.env, ADMIN_KEY: key } });
  let out = ""; p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (out += d)); p.on("close", (code) => ok({ code, out }));
});

test("4. scripts/move.mjs: the live Zidou and 六合 go from zh-hant to yue as the queue's Edit moves them; then seed/yue.json updates them, never twice", async () => {
  const e = env();
  const zidou = "https://chaaklau.github.io/zidou/", lukhap = "https://lukhap.jonathanl.dev/";
  const old = [{ name: "Zidou", url: zidou, lang: "zh-hant", kind: "words", line: "用粵拼字母猜字，每天一題", maker: "阿揼", checked: "2026-11-18" },
    { name: "六合", url: lukhap, lang: "zh-hant", kind: "words", line: "粵拼版 Wordle，每天一題，用拼音猜答案", maker: "", checked: "2026-11-18" }];
  await importGames(e, old.concat(seedGames("zh-hant", 2)));
  const srv = await serve(e), site = "http://127.0.0.1:" + srv.address().port;
  try {
    const bad = await run(["--to", site, "zh-hant", "yue", zidou], "not-the-key-0123456789abcdef0000");
    assert.match(bad.out, /key/, "a wrong key moves nothing");
    let r = await run(["--to", site, "zh-hant", "yue", zidou, lukhap], "khayyam-admin-key-0123456789abcdef");
    assert.match(r.out, /Moved 2 of 2\./, r.out);
    assert.match(r.out, /Zidou: zh-hant -> yue {2}https:\/\/play\.logicers\.com\/yue\/g\/zidou\//);
    const moved = await rows(e, "SELECT lang, status, listed_at FROM games WHERE url IN (?, ?)", zidou, lukhap);
    assert.deepEqual(moved.map((g) => [g.lang, g.status]), [["yue", "listed"], ["yue", "listed"]]);
    assert.ok(moved.every((g) => g.listed_at), "each keeps its listing date");
    assert.ok(await one(e, "SELECT 1 FROM langs WHERE code = 'yue' AND open = 1"), "Cantonese opens");
    assert.equal((await one(e, "SELECT COUNT(*) AS n FROM games WHERE lang = 'zh-hant' AND status = 'listed'")).n, 2, "the others stay");
    const seed = JSON.parse(fs.readFileSync(path.join(ROOT, "seed", "yue.json"), "utf8"));
    const imp = await importGames(e, seed);
    assert.deepEqual([imp.added, imp.updated, imp.skipped.length], [1, 2, 0], "粵道 added; Zidou and 六合 updated, not listed twice");
    assert.equal((await one(e, "SELECT line FROM games WHERE url = ?", zidou)).line, seed[0].line, "the Cantonese line");
    assert.equal((await one(e, "SELECT COUNT(*) AS n FROM games WHERE url = ?", zidou)).n, 1);
    r = await run(["--to", site, "zh-hant", "yue", zidou], "khayyam-admin-key-0123456789abcdef");
    assert.match(r.out, /not found in zh-hant/); assert.match(r.out, /Moved 0 of 1\./, "again: nothing changes");
  } finally { srv.close(); }
});

test("5. the footer's links wrap rather than push a phone's page wider (three since Playdle)", () => {
  const css = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
  assert.match(css, /\.foot-links \{ display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 16px;/);
  assert.doesNotMatch(fs.readFileSync(path.join(ROOT, "src", "pages.js"), "utf8"), /class="foot-pdl"/, "two links again: Playdle is linked from About (chat Polish, P6)");
});

test("6. the place keeps the line of \"by Logicers\": \"#9\" alone, then a smaller gap, then \"by Logicers\" a size smaller (Somali at 320 px)", () => {
  const js = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.js"), "utf8");
  const src = (name) => { const i = js.indexOf("function " + name + "("), j = js.indexOf("\n  }", i); assert.ok(i > 0 && j > i, name); return js.slice(i, j + 4); };
  const el = () => { const c = new Set(); return { classList: { add: (...a) => a.forEach((x) => c.add(x)), remove: (...a) => a.forEach((x) => c.delete(x)), contains: (x) => c.has(x) }, c }; };
  /* a head where the place drops below "by Logicers" until `need` of its steps are on */
  const head = (need) => {
    const p = el(), by = el(), steps = () => ["place-short", "place-tight"].filter((x) => p.c.has(x)).length + (by.c.has("brand-by-sm") ? 1 : 0);
    p.getBoundingClientRect = () => ({ top: steps() >= need ? 86 : 109 }); by.getBoundingClientRect = () => ({ top: 86 });
    return { p, by, $: (s) => (s === ".place" ? p : by) };
  };
  const run = (h, all) => new Function("$", src("placeOff") + "\n" + src("fitPlace") + "\nreturn fitPlace;")(h.$)({}, all);
  for (const [need, all, want] of [[0, true, []], [1, true, ["place-short"]], [2, true, ["place-short", "place-tight"]], [3, true, ["place-short", "place-tight", "place-sm", "brand-by-sm"]],
    [2, false, ["place-short"]]]) {
    const h = head(need); run(h, all);
    assert.deepEqual([...h.p.c, ...h.by.c].sort(), want.sort(), `need ${need}, last pass ${all}`);
  }
  const h = head(3); run(h, true); h.p.getBoundingClientRect = () => ({ top: 86 }); run(h, true);   // a wider screen: every step undone
  assert.deepEqual([...h.p.c, ...h.by.c], []);
  assert.match(js, /\n    fitPlace\(top, true\);\n/, "the last pass runs once the dice has had its turn");
  const css = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
  assert.match(css, /\.top-lang \.place\.place-tight \{ margin-inline-start: 4px; \} \.top-lang \.brand-by\.brand-by-sm, \.top-lang \.place\.place-sm \{ font-size: 11px; \}/);
});

test("7. no tone or accent mark drawn by another font than its letter: a Latin, Cyrillic or Greek page whose words need a mark Geologica lacks takes the system font (Hokkien, Hakka; since chat R, 16 Dec 2026, six more)", () => {
  const css = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
  const ranges = [...css.matchAll(/font-family: "Geologica";[^}]*unicode-range: ([^;]+);/g)].flatMap(([, r]) => r.split(",").map((x) => x.trim().slice(2).split("-").map((h) => parseInt(h, 16))));
  assert.ok(ranges.length > 10, "Geologica's ranges read");
  const inGeo = (cp) => ranges.some(([a, b = a]) => cp >= a && cp <= b);
  const rule = /\n(html:lang\([a-z-]+\) body\.pl(?:, html:lang\([a-z-]+\) body\.pl)*) \{ font-family: var\(--f-sys\); \}/.exec(css);
  assert.ok(rule, "the rule");
  const sys = new Set([...rule[1].matchAll(/lang\(([a-z-]+)\)/g)].map((m) => m[1]));
  assert.deepEqual([...sys].sort(), ["com", "git", "gn", "grc", "hak", "ik", "nan", "str"]);
  /* the line under a letter (U+0331) is in the extra file, with ʉ alone: under any other letter it is another font's */
  const other = (l, m) => !inGeo(m) || (m === 0x331 && l !== 0x289);
  const need = [];
  for (const l of LANGS) {
    const w = JSON.parse(fs.readFileSync(path.join(ROOT, "words", l.code + ".json"), "utf8"));
    for (const v of Object.values(w)) for (const m of String(v).normalize("NFC").matchAll(/(\p{L})(\p{Mn}+)/gu))
      if (inGeo(m[1].codePointAt(0)) && [...m[2]].some((c) => other(m[1].codePointAt(0), c.codePointAt(0)))) need.push(l.code);
  }
  assert.deepEqual([...new Set(need)].filter((c) => !sys.has(c)), [], "a page whose marks Geologica lacks, and its text is still in Geologica");
  assert.ok(need.includes("nan") && need.includes("hak"), "Hokkien and Hakka need it (their words have a̍ ô͘ ṳ̂)");
});

test("8. Chinese and Cantonese ledes break at their punctuation, never inside a word (問答 at 320 px)", () => {
  const css = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.css"), "utf8");
  assert.match(css, /\nhtml:lang\(yue\) \.lede, html:lang\(zh\) \.lede \{ word-break: keep-all; \}/);
  /* keep-all breaks only at spaces and punctuation: each lede must have one at least every 12 characters, or a phone could not fit it */
  for (const c of ["yue", "zh-hant", "zh-hans"]) {
    const w = JSON.parse(fs.readFileSync(path.join(ROOT, "words", c + ".json"), "utf8"));
    for (const k of Object.keys(w).filter((k) => k === "seo.lede" || k.startsWith("seo.kind.")))
      for (const run of w[k].split(/[\s、，。：；！？,.:;!?（）()「」]+/)) assert.ok([...run].length <= 12, `${c} ${k}: "${run}"`);
  }
});
