/* The intro (22 Dec 2026; claude/play-intro-22dec.md): the "?" stands on the home page and on a language's page and on no other; its two
   files are named in the page's data and asked for only on a tap; every scene has its line in every language, marked where it is still
   English; its numbers are the home page's; its script and its look keep to the CSP and to the motion spec. How it moves, fits and answers
   to taps and keys: portal/tests/intro.test.mjs (Chrome). */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import crypto from "node:crypto";
import { env, get, call, one, importGames, seedGames, admin, A, SITE } from "./lib.mjs";
import { ASSET, INTRO_KEYS, todayWords } from "../src/pages.js";
import { LANGS } from "../src/langs.js";
import { WORDS, word, isEnglish, pluralKey } from "../src/words.js";

const read = (p) => fs.readFileSync(new URL("../../../" + p, import.meta.url), "utf8");
const JS = read("portal/a/portal.js"), CSS = read("portal/a/portal.css"), INTRO = read("portal/a/intro.js"), LOOK = read("portal/a/intro.css");
const code = (t) => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
const data = (t) => JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec(t)[1]);
const marks = (t) => (t.match(/data-intro\b/g) || []).length;
const OPEN = LANGS.map((l) => l.code);
let world = null;                                            // every language Play knows, open, with a game of its own; English with seven
async function all() {
  if (world) return world;
  const e = env({ SHOW_NUMBERS: "0" });
  await importGames(e, OPEN.flatMap((c) => seedGames(c, c === "en" ? 7 : 1)));
  await e.DB.prepare("UPDATE games SET frame = 1").run();
  return (world = e);
}

test("the ? stands on the home page and on every language's page, named About in the page's language", async () => {
  const e = await all(), wall = (await get(e, "/")).text;
  assert.equal(marks(wall), 1); assert.match(wall, /<button class="q-b" type="button" data-intro aria-haspopup="dialog" aria-label="About" title="About">/);
  for (const c of OPEN) {
    const r = await get(e, `/${c}/`), head = /<header class="top[\s\S]*?<\/header>/.exec(r.text)[0], label = word(c, "about").replace(/&/g, "&amp;").replace(/'/g, "&#39;");
    assert.equal(r.status, 200, c); assert.equal(marks(r.text), 2, c + ": one for a phone's head, one for a computer's"); assert.equal(marks(head), 2, c + ": both in the head");
    assert.ok(head.includes(`data-intro aria-haspopup="dialog" aria-label="${label}" title="${label}"${isEnglish(c, "about") ? ' lang="en"' : ""}>`), c + ": its name");
  }
  /* of the two one is drawn: a computer's among the buttons, a phone's after the place; both 44 px */
  assert.match(CSS, /\.q-b \{[^}]*inline-size: 44px; block-size: 44px;/); assert.match(CSS, /\.top-acts \.q-b \{ display: none; \}/);
  assert.match(CSS, /@media \(min-width: 900px\) \{ \.top-quiet:not\(\.q-low\) \.top-acts \.q-b \{ display: inline-flex; \} \.top-quiet:not\(\.q-low\) \.q-at \{ display: none; \} \}/);
});

test("no other page has it: not a kind's, a topic's, a game's, the page a game plays on, a list's, About, the languages, a claim, the queue, a 404", async () => {
  const e = await all(), g = await one(e, "SELECT id, slug FROM games WHERE lang = 'en' AND source <> 'logicers' LIMIT 1");
  const list = await call(e, "POST", "/api/sp/make", { key: crypto.randomBytes(24).toString("base64url"), lang: "en", name: "Mornings", games: [g.id] });
  assert.ok(list.json && list.json.ok, list.text);
  const pages = ["/en/words/", `/en/g/${g.slug}/`, `/en/g/${g.slug}/play/`, "/en/g/lg-paint/play/", `/s/${list.json.code}/`, "/about/", "/langs/", "/playdle/", `/claim/?g=${g.id}`, "/maker/", "/admin/", "/en/nothing-here/", "/nothing-here/"];
  for (const p of pages) {
    const r = await get(e, p);
    assert.ok(r.text.length > 500 && /<body/.test(r.text), p); assert.equal(marks(r.text), 0, p); assert.doesNotMatch(r.text, /\/a\/intro\./, p + " does not name its files");
  }
});

test("its files are asked for on a tap and never before: named in the page's data alone, loaded by the tap's own listener", async () => {
  const e = await all();
  for (const p of ["/", "/en/", "/ar/"]) {
    const t = (await get(e, p)).text, d = data(t);
    assert.equal(d.intro.js, ASSET.intro); assert.equal(d.intro.css, ASSET.introCss);
    assert.match(d.intro.js, /^\/a\/intro\.js\?v=[0-9a-f]{10}$/); assert.match(d.intro.css, /^\/a\/intro\.css\?v=[0-9a-f]{10}$/);
    assert.doesNotMatch(t.replace(/<script type="application\/json"[\s\S]*?<\/script>/, ""), /intro\.(js|css)/, p + ": no link, script or preload");
  }
  const js = code(JS);
  assert.equal((js.match(/loadIntro\(\)/g) || []).length, 2, "said once, called once"); assert.equal((js.match(/introOpen\(/g) || []).length, 2);
  assert.match(js, /var iq = closest\(t, "\[data-intro\]"\);[^\n]*\n\s*if \(iq\) \{ e\.preventDefault\(\); introOpen\(iq\); return; \}/);
});

test("every scene has its line in every language, and the page says which are still English", async () => {
  const e = await all();
  assert.deepEqual(INTRO_KEYS, ["run", "res.better", "passport", "streak_n"]);
  for (const c of OPEN) {
    const d = data((await get(e, `/${c}/`)).text), w = d.words, day = new Date().toISOString().slice(0, 10);
    for (const k of ["run", "res.better", "passport", "streak_n", "about", "close", "play"]) assert.ok(w[k] && w[k].trim(), `${c}: ${k}`);
    assert.equal(w["res.better"].split("{p}").length, 2, c + ": the 64% once");
    const seven = w[pluralKey(c, "streak_n", 7)] || w.streak_n; assert.ok(seven.includes("{n}"), c + ": the 7");
    assert.ok(d.intro.rel && d.intro.rel.trim(), c + ": today");
    assert.deepEqual(d.intro.en, (todayWords(c, day).en ? ["td.today"] : []).concat(INTRO_KEYS.filter((k) => isEnglish(c, k))), c);
  }
  assert.deepEqual(data((await get(e, "/en/")).text).intro.en, []);
  assert.ok(data((await get(e, "/az/")).text).intro.rel === "bu gün" || isEnglish("az", "td.today"));
  /* the script writes a word of the page's and marks an English one; it brings none of its own */
  for (const k of ["td.today", ...INTRO_KEYS]) assert.ok(INTRO.includes(`["${k}", function`), k);
  assert.match(INTRO, /if \(EN\.indexOf\(key\) >= 0\) \{ p\.setAttribute\("lang", "en"\);/);
  assert.ok(Object.keys(WORDS.en).every((k) => !/^intro/.test(k)), "no new word");
});

test("the numbers of languages and games are the home page's, on every page that has the ?", async () => {
  const e = await all(), t = (await get(e, "/")).text, n = (s) => +new RegExp(`data-${s}>([\\d,]+)<`).exec(t)[1].replace(/,/g, "");
  const wall = data(t).intro; assert.equal(wall.langs, n("langs")); assert.equal(wall.games, n("games")); assert.equal(wall.games, OPEN.length + 6 + (await one(e, "SELECT COUNT(*) AS n FROM games WHERE source = 'logicers' AND status = 'listed'")).n, "the makers' games and Logicers' own");
  for (const c of ["en", "az", "ta"]) { const i = data((await get(e, `/${c}/`)).text).intro; assert.deepEqual([i.langs, i.games], [wall.langs, wall.games], c); }
  /* a game taken off is gone from both */
  const g = await one(e, "SELECT id FROM games WHERE lang = 'en' AND source <> 'logicers' LIMIT 1");
  await e.DB.prepare("UPDATE games SET status = 'removed' WHERE id = ?").bind(g.id).run();
  assert.equal(data((await get(e, "/az/")).text).intro.games, wall.games - 1); assert.equal(data((await get(e, "/")).text).intro.games, wall.games - 1);
});

test("the script keeps to the CSP, keeps nothing and sends nothing", () => {
  const js = code(INTRO);
  assert.doesNotMatch(js, /\beval\(|new Function\(|innerHTML|outerHTML|insertAdjacentHTML|document\.write/);
  assert.doesNotMatch(js, /\.style\b|["']style["']/, "no inline style");
  assert.doesNotMatch(js, /https?:\/\/(?!www\.w3\.org\/2000\/svg)/);
  assert.doesNotMatch(js, /fetch\(|sendBeacon|XMLHttpRequest|WebSocket|localStorage|sessionStorage|cookie|P\.put|P\.post|saveMine/);
  for (const id of [...js.matchAll(/["']((?:k|i)-[a-z]+)["']/g)].map((m) => m[1])) assert.match(read("portal/a/icons.svg"), new RegExp(`<symbol id="${id}" `), id);
  for (const f of [...js.matchAll(/\bP\.(\w+)/g)].map((m) => m[1])) if (f !== "$") assert.match(JS, new RegExp(`window\\.PL = \\{[\\s\\S]*?\\b${f}: `), "window.PL has " + f);
});

test("its look: one pace, the motion spec's three durations and curves, only transform and opacity, nothing that loops, still where motion is off", () => {
  const css = code(LOOK);
  assert.equal((css.match(/--it-pace:/g) || []).length, 1); assert.match(css, /--it-pace: 4\.2s;/); assert.match(INTRO, /getPropertyValue\("--it-pace"\)/); assert.doesNotMatch(code(INTRO), /4\.2\b/);
  assert.match(css, /--m-fast: 180ms; --m-base: 340ms; --m-slow: 600ms;/);
  assert.match(css, /--e-out: cubic-bezier\(\.3, \.55, \.35, 1\); --e-in: cubic-bezier\(\.4, 0, 1, 1\); --e-spring: cubic-bezier\(\.2, 1\.1, \.3, 1\);/);
  const props = new Set([...css.matchAll(/@keyframes [\w-]+ \{((?:[^{}]*\{[^{}]*\})*)[^{}]*\}/g)].flatMap((m) => [...m[1].matchAll(/([\w-]+):/g)].map((x) => x[1])));
  assert.deepEqual([...props].sort(), ["opacity", "stroke-dasharray", "transform"]);
  assert.doesNotMatch(css, /infinite|alternate/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\s*\.it, [^{]*\{ animation: none !important; transition: none !important; \}/);
  assert.match(css, /prefers-color-scheme: dark/);
  assert.doesNotMatch(css, /(margin|padding|border)-(left|right)\b|(^|[;{\s])(left|right)\s*:|text-align:\s*(left|right)/m, "logical, as portal.css");
  assert.match(css, /\.it-bars \{[^}]*direction: ltr;/); assert.match(css, /\.it-chart \{[^}]*direction: ltr;/);
  /* the moments it uses all have their class */
  for (let i = 0; i < 8; i++) assert.ok(css.includes(`.it-a${i} { --a: ${i}; }`)); for (let i = 0; i < 10; i++) assert.ok(css.includes(`.it-b${i} { --b: ${i}; }`));
});

test("scene 2 is the Today card as it stands since the wall, from the page's own boxes; scene 3 lights a box as its game is played (24 Dec 2026)", async () => {
  const e = await all(), js = code(INTRO), css = code(LOOK), t = (await get(e, "/en/")).text;
  /* the room, the big box and the small ones are portal.css's: no second look of them here */
  for (const c of [".lit::after", ".coin", ".big-b", ".big", ".big-gl", ".big-m"]) assert.ok(new RegExp("\\n\\" + c + " \\{").test(CSS), c);
  assert.match(js, /el\("div", "it-card lit on-night " \+ g\.ring\)/); assert.match(js, /coin\(g, "big"\), el\("span", "big-gl"\)/); assert.match(js, /el\("span", "coin on-night " \+ c\.ring/);
  assert.doesNotMatch(js + css, /it-coin|it-strip|linear-gradient\(90deg/, "the old card is gone"); assert.doesNotMatch(css, /wall-dark/, "one picture of the room");
  /* the first of the day's five, with its own name and line, whichever game the card stands at */
  const five = /<ol class="td-coins"[\s\S]*?<\/ol>|<ul class="td-coins"[\s\S]*?<\/ul>/.exec(t)[0], first = /<li class="tile td-coin[^>]*data-line="([^"]*)"[\s\S]*?<span class="tile-name" hidden>([^<]+)</.exec(five);
  assert.ok(first[1] && first[2]); assert.equal(first[2], /<a class="td-n-a"[^>]*>([^<]+)</.exec(t)[1], "the day's game first");
  assert.match(js, /name: text\(P\.\$\("\.tile-name", e\)\), line: e\.getAttribute\("data-line"\) \|\| ""/);
  assert.match(js, /coin\(c, i \? "is-off" : "is-off is-now"\)/); assert.match(js, /at\(coin\(c\), ms, "light"\)/);
  assert.match(css, /\.it \*, \.it \*::before, \.it \*::after \{ animation: none !important;/, "still where motion is off, the room too");
});
