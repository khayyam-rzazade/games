/* Play Logicers: wiring the languages of src/langtable.js (chat Tail, 30 Nov 2026; claude/play-big-29nov.md).
     cd ~/games/server/portal
     node scripts/langs.mjs            (then: python3 scripts/glyphs.py, and npm test)
   For each row of the table:
     words/<code>.json   made when it is missing: the page set (src/pageset.js) in English, the key order of the page set, its
                         lines naming the language in English ("Daily games in Icelandic"), so its pages work before its words
                         chat; a file that is there is never touched (its words chat's work stays)
     src/words.js        the import lines of wave 4 and the object W4, between the marks wave4:start and wave4:end
   langs.js reads the table itself. A row opens nothing: a language opens at its first listed game. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ROWS } from "../src/langtable.js";
import { PAGE_SET } from "../src/pageset.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const en = JSON.parse(fs.readFileSync(path.join(ROOT, "words", "en.json"), "utf8"));
const LINES = /^seo\.(lede|kind\..+|words_d)$/;                 // the English lines that name English
let made = 0;
for (const r of ROWS) {
  const file = path.join(ROOT, "words", r.code + ".json");
  if (fs.existsSync(file)) continue;
  const w = {};
  for (const k of PAGE_SET) {
    if (!(k in en)) throw new Error("the page set names " + k + ", which en.json lacks");
    w[k] = LINES.test(k) ? en[k].replace(/\bin English\b/g, "in " + r.english) : en[k];
  }
  fs.writeFileSync(file, JSON.stringify(w, null, 2) + "\n");
  made++;
}
const id = (c) => "w4_" + c.replace(/-/g, "_");
const block = "/* wave4:start */\n"
  + ROWS.map((r) => `import ${id(r.code)} from "../words/${r.code}.json" with { type: "json" };`).join("\n") + "\n"
  + "const W4 = { " + ROWS.map((r) => (/^[a-z]+$/.test(r.code) ? r.code : JSON.stringify(r.code)) + ": " + id(r.code)).join(", ") + " };\n"
  + "/* wave4:end */";
const wf = path.join(ROOT, "src", "words.js");
const src = fs.readFileSync(wf, "utf8");
const next = src.replace(/\/\* wave4:start \*\/[\s\S]*?\/\* wave4:end \*\//, block);
if (next === src && !src.includes(block)) throw new Error("src/words.js has no wave4 marks");
if (next !== src) fs.writeFileSync(wf, next);
console.log(`${ROWS.length} rows; ${made} words files made; src/words.js ${next !== src ? "written" : "as it was"}`);
