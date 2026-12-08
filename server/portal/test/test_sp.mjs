/* Chat Lists, 7 Dec 2026 (claude/play-lists-6dec.md, "Lists: the server"): the calls of a list. Every test fails on the code before
   this chat (there was no src/spaces.js, no table spaces*, no /api/sp/*: each test reads the module through SP, so each fails on its
   own rather than the file not loading).
     1. make: the code, the page, the card in the queue; the key is never stored plain, and the same key makes two different hashes
        in two lists; every refusal named (key, lang, name, line, maker, games: none, unknown, hidden, more than 40; link; blocklist)
     2. a wrong key changes nothing (edit, add, kick, delete; then busy after 20); the right key edits, and only a change of the words
        writes a card; add puts a game at the end, up to 40
     3. joining: a name folded (case, spaces, full width) is taken once a list; the rooms' name rule; the blocklist; no link; the same
        token renames; joining off; 300 members at most
     4. played: /api/hit with the device's memberships marks each list that holds the game, on the device's day (within a day of
        UTC's); the first mark stands; a token of another list, a hidden list, a robot, a game not in the list: no mark
     5. the table (me first, then by today's count, the days in a row) for a member or the key; one member's ticks
     6. results: SPACE_RESULTS "0" takes and shows none; "1": a member sees another's result only after playing that game that day;
        links taken out; @, 7 digits in a row, the blocklist refused
     7. a hidden list answers 410 (API, join, page, embed), and may still be left or deleted with its key
     8. the brakes: 10 lists a day from one address, 2,000 over everyone, unknown codes, wrong keys
     9. leave and kick delete a member's marks at once; the key deletes the list whole
    10. the tidy: marks of this month and the last kept; a list nobody opened for 365 days deleted whole; opening keeps it
    11. GET /api/sp/few: the device's lists with their first coins; hidden and gone named apart
    12. the run's order: those that play inside Play first, then the others, each in the maker's order (chat Playlist, 8 Dec 2026),
        listed games only, inside where a game plays inside; portal.js's runNext over it */
import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { env, get, call, importGames, seedGames, admin, A, R, one, rows, resetBrakes, setNow, NOW, device, _test } from "./lib.mjs";
const SP = await import("../src/spaces.js").catch(() => ({}));

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const THU = Date.UTC(2026, 10, 19, 9, 0);
const secret = () => crypto.randomBytes(24).toString("base64url");     // a key or a token, as the device draws it: 32 characters
const post = (e, p, b, o) => call(e, "POST", "/api/sp/" + p, b, o);
async function fresh(extra) {
  const e = env(extra);
  resetBrakes();
  setNow(THU);
  await importGames(e, seedGames("en", 6, "words", "Sp").concat(seedGames("es", 2, "maps", "Sp")));
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();   // they play inside Play: only such a game goes into a list (chat Playlist)
  const ids = (await rows(e, "SELECT id FROM games WHERE source = 'seed' ORDER BY lang, name")).map((r) => r.id);
  return { e, en: ids.slice(0, 6), es: ids.slice(6) };
}
async function make(e, games, more, o) {
  const key = secret();
  const r = await post(e, "make", Object.assign({ key, lang: "en", name: "Class 5B", games }, more || {}), o);
  assert.ok(r.json && r.json.ok, r.text);
  return { code: r.json.code, key, r };
}
async function join(e, code, name, o) {
  const tok = secret();
  const r = await post(e, "join", { code, tok, name }, o);
  assert.ok(r.json && r.json.ok, r.text);
  return { tok, id: r.json.member };
}
const hit = (e, game, sp, day, o) => call(e, "POST", "/api/hit", Object.assign({ game, id: device(), sp }, day === undefined ? {} : { day }), o);
const marks = (e, code) => rows(e, "SELECT member, game, day, made, result FROM spaces_marks WHERE space = ? ORDER BY member, game, day", code);

test("1. make: a code, its page and a card; the key never stored plain; every refusal named", async () => {
  const { e, en, es } = await fresh();
  const { code, key, r } = await make(e, [en[2], en[0], es[1], en[0]], { line: "Our games this week", maker: "Ms Aliyeva" });
  assert.match(code, SP.SP_CODE);
  assert.equal(r.json.page, "https://play.logicers.com/s/" + code + "/");
  const s = await one(e, "SELECT * FROM spaces WHERE code = ?", code);
  assert.deepEqual(JSON.parse(s.games), [en[2], en[0], es[1]], "the maker's order, any language, a game twice kept once");
  assert.equal(s.name, "Class 5B"); assert.equal(s.line, "Our games this week"); assert.equal(s.maker, "Ms Aliyeva");
  assert.equal(s.lang, "en"); assert.equal(s.joins, 1, "joining on by default"); assert.equal(s.state, "live"); assert.equal(s.featured, 0);
  /* the key: only its keyed hash, in no column as it is, and a hash that differs per list */
  assert.match(s.key_hash, /^[0-9a-f]{64}$/);
  for (const [k, v] of Object.entries(s)) assert.ok(!String(v).includes(key), "the key is not kept in " + k);
  const dump = JSON.stringify(await rows(e, "SELECT * FROM spaces")) + JSON.stringify(await rows(e, "SELECT * FROM queue"));
  assert.ok(!dump.includes(key), "nowhere in the tables");
  const other = await post(e, "make", { key, lang: "en", name: "Same key", games: [en[1]] });
  assert.notEqual((await one(e, "SELECT key_hash FROM spaces WHERE code = ?", other.json.code)).key_hash, s.key_hash, "the same key, another list: another hash");
  const card = await one(e, "SELECT kind, game, text, done FROM queue WHERE game = ?", "sp:" + code);
  assert.deepEqual(card, { kind: "space", game: "sp:" + code, text: "made: Class 5B | Our games this week | Ms Aliyeva", done: 0 }, "one card in the queue");
  /* chat Playlist, 8 Dec 2026: only a game that plays inside Play goes into a list; Logicers' own never plays inside Play (its
     progress would split from logicers.com), and a game whose site does not let Play show it stays out too */
  const lg = (await one(e, "SELECT id FROM games WHERE source = 'logicers' AND lang = 'en' LIMIT 1")).id;
  const wl = await post(e, "make", { key: secret(), lang: "en", name: "With Logicers", games: [lg, en[0]] });
  assert.deepEqual([wl.json.e, wl.json.field, wl.json.game], ["nogame", "games", lg], "Logicers' own: not in a list");
  await e.DB.prepare("UPDATE games SET frame = 0 WHERE id = ?").bind(en[4]).run();
  const nf = await post(e, "make", { key: secret(), lang: "en", name: "Not here", games: [en[0], en[4]] });
  assert.deepEqual([nf.json.e, nf.json.game], ["nogame", en[4]], "a game Play may not show: not in a list");
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE id = ?").bind(en[4]).run();
  /* refusals, each named */
  const no = async (b, e1, field, status) => {
    const x = await post(e, "make", Object.assign({ key: secret(), lang: "en", name: "A list", games: [en[0]] }, b));
    assert.equal(x.json.e, e1, JSON.stringify(b) + " " + x.text);
    if (field) assert.equal(x.json.field, field);
    assert.equal(x.status, status || (e1 === "full" ? 409 : 400));
  };
  await no({ key: "short" }, "field", "key");
  await no({ key: undefined }, "field", "key");
  await no({ lang: "xx" }, "field", "lang");
  await no({ name: "" }, "field", "name");
  await no({ name: "x".repeat(41) }, "field", "name");
  await no({ line: "y".repeat(61) }, "field", "line");
  await no({ maker: "z".repeat(31) }, "field", "maker");
  await no({ name: "Play at https://x.example.org" }, "link", "name");
  await no({ line: "see bit.ly/abc" }, "link", "line");
  await no({ maker: "www.example.org" }, "link", "maker");
  await no({ name: "Best casino games" }, "words", "name");
  await no({ line: "porn" }, "words", "line");
  await no({ maker: "sexy" }, "words", "maker");
  await no({ games: [] }, "field", "games");
  await no({ games: "a,b" }, "field", "games");
  await no({ games: ["Not An Id"] }, "field", "games");
  const nog = await post(e, "make", { key: secret(), lang: "en", name: "A list", games: [en[0], "nosuchgame1"] });
  assert.deepEqual([nog.json.e, nog.json.game], ["nogame", "nosuchgame1"]);
  await e.DB.prepare("UPDATE games SET status = 'hidden' WHERE id = ?").bind(en[5]).run();
  assert.equal((await post(e, "make", { key: secret(), lang: "en", name: "A list", games: [en[5]] })).json.e, "nogame", "a game off the list cannot go into one");
  await e.DB.prepare("UPDATE games SET status = 'listed' WHERE id = ?").bind(en[5]).run();
  const many = Array.from({ length: 41 }, (_, i) => "g" + i);
  await no({ games: many }, "full", "games", 409);
  assert.equal((await post(e, "make", { key: secret(), lang: "en", name: "A list", games: [en[0]] }, { origin: "https://evil.example.org" })).json.e, "origin", "only Play's own pages");
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM spaces")).n, 2, "nothing refused was kept (the list with Logicers' own is refused now: chat Playlist)");
});

test("2. a wrong key changes nothing; the right key edits (a card only for its words); add at the end, up to 40", async () => {
  const { e, en, es } = await fresh();
  const { code, key } = await make(e, [en[0], en[1]]);
  const before = await one(e, "SELECT * FROM spaces WHERE code = ?", code);
  const wrong = secret();
  for (const [p, b] of [["edit", { name: "Hacked" }], ["edit", { games: [en[3]] }], ["edit", { join: 0 }], ["add", { game: en[4] }], ["delete", {}], ["kick", { member: "abcdefgh" }]]) {
    const r = await post(e, p, Object.assign({ code, key: wrong }, b));
    assert.equal(r.status, 403, p); assert.equal(r.json.e, "key", p);
  }
  assert.equal((await post(e, "edit", { code, name: "Hacked" })).json.e, "key", "no key at all");
  assert.equal((await post(e, "edit", { code, key: before.key_hash, name: "Hacked" })).json.e, "key", "its hash is not a key");
  assert.deepEqual(await one(e, "SELECT * FROM spaces WHERE code = ?", code), before, "nothing changed");
  /* the right key */
  const cards = async () => (await rows(e, "SELECT text FROM queue WHERE game = ? ORDER BY id", "sp:" + code)).map((r) => r.text);
  assert.ok((await post(e, "edit", { code, key, games: [en[1], en[0], es[0]] })).json.ok);
  assert.ok((await post(e, "edit", { code, key, join: 0 })).json.ok);
  assert.deepEqual(await cards(), ["made: Class 5B"], "the games and the switch: no card");
  assert.ok((await post(e, "edit", { code, key, name: "Class 5B, week 2", line: "Mondays" })).json.ok);
  assert.deepEqual(await cards(), ["made: Class 5B", "edited: Class 5B, week 2 | Mondays"], "its words: a card");
  assert.ok((await post(e, "edit", { code, key, name: "Class 5B, week 2" })).json.ok);
  assert.equal((await cards()).length, 2, "the same words again: no card");
  assert.equal((await post(e, "edit", { code, key, name: "casino night" })).json.e, "words");
  assert.equal((await post(e, "edit", { code, key, lang: "es" })).json.ok, true, "the language is not changed by an edit");
  const s = await one(e, "SELECT * FROM spaces WHERE code = ?", code);
  assert.deepEqual([JSON.parse(s.games), s.joins, s.name, s.line, s.lang], [[en[1], en[0], es[0]], 0, "Class 5B, week 2", "Mondays", "en"]);
  assert.ok(s.edited > 0);
  /* add: at the end, once, a listed game, up to 40 */
  assert.deepEqual((await post(e, "add", { code, key, game: en[4] })).json, { ok: true, n: 4 });
  assert.deepEqual((await post(e, "add", { code, key, game: en[4] })).json, { ok: true, n: 4 }, "already there");
  assert.equal((await post(e, "add", { code, key, game: "nosuchgame1" })).json.e, "nogame");
  assert.deepEqual(JSON.parse((await one(e, "SELECT games FROM spaces WHERE code = ?", code)).games), [en[1], en[0], es[0], en[4]]);
  const forty = Array.from({ length: 36 }, (_, i) => "x" + i);
  await e.DB.prepare("UPDATE spaces SET games = ? WHERE code = ?").bind(JSON.stringify([en[1], en[0], es[0], en[4]].concat(forty)), code).run();
  const full = await post(e, "add", { code, key, game: en[5] });
  assert.equal(full.status, 409); assert.equal(full.json.e, "full");
  /* 20 wrong keys in ten minutes from one address: busy, even with the right key then */
  resetBrakes();
  const ip = "10.9.9.9";
  for (let i = 0; i < 20; i++) assert.equal((await post(e, "edit", { code, key: secret(), name: "x" }, { ip })).json.e, "key");
  assert.equal((await post(e, "edit", { code, key, name: "x" }, { ip })).json.e, "busy");
  assert.equal((await post(e, "edit", { code, key, name: "From elsewhere" }, { ip: "10.9.9.10" })).json.ok, true, "another address");
});

test("3. joining: folded names taken once, the rooms' rule, the blocklist, no link; the same token renames; joining off; 300 at most", async () => {
  const { e, en } = await fresh();
  const { code, key } = await make(e, [en[0], en[1]]);
  const ann = await join(e, code, "Ann");
  assert.match(ann.id, /^[23456789abcdefghjkmnpqrstvwxyz]{8}$/);
  const m = await one(e, "SELECT * FROM spaces_members WHERE space = ?", code);
  assert.deepEqual([m.name, m.folded], ["Ann", "ann"]);
  assert.match(m.tok, /^[0-9a-f]{64}$/); assert.notEqual(m.tok, ann.tok, "the token: its keyed hash only");
  for (const n of ["ann", "ANN", "A nn", " Ann ", "ＡＮＮ"]) {
    const r = await post(e, "join", { code, tok: secret(), name: n });
    assert.equal(r.status, 409, n); assert.deepEqual([r.json.e, r.json.field], ["taken", "name"], n);
  }
  for (const [n, e1] of [["", "field"], ["x".repeat(21), "field"], ["<b>", "field"], ["a/b", "field"], ["...", "field"], ["Bo\u200db", "field"],
    ["Bob.com", "link"], ["see www.x.org", "link"], ["casino", "words"], ["Porn", "words"]]) {
    const r = await post(e, "join", { code, tok: secret(), name: n });
    assert.deepEqual([r.json.e, r.json.field], [e1, "name"], JSON.stringify(n));
  }
  assert.equal((await post(e, "join", { code, tok: "short", name: "Kim" })).json.field, "tok");
  /* the same token: a new name, if it is free */
  const again = await post(e, "join", { code, tok: ann.tok, name: "Annie" });
  assert.deepEqual([again.json.member, again.json.name], [ann.id, "Annie"]);
  const bob = await join(e, code, "Bob");
  assert.equal((await post(e, "join", { code, tok: ann.tok, name: "bob" })).json.e, "taken", "a rename cannot take another's name");
  assert.equal((await one(e, "SELECT name FROM spaces_members WHERE id = ?", ann.id)).name, "Annie");
  assert.equal((await rows(e, "SELECT id FROM spaces_members WHERE space = ?", code)).length, 2);
  /* another list: the same name is free there */
  const other = await make(e, [en[0]]);
  assert.ok((await post(e, "join", { code: other.code, tok: secret(), name: "Bob" })).json.ok);
  /* joining off */
  await post(e, "edit", { code, key, join: 0 });
  const off = await post(e, "join", { code, tok: secret(), name: "Cem" });
  assert.equal(off.status, 403); assert.equal(off.json.e, "nojoin");
  await post(e, "edit", { code, key, join: 1 });
  /* 300 at most */
  const stmts = Array.from({ length: 298 }, (_, i) => e.DB.prepare("INSERT INTO spaces_members (space, id, tok, name, folded, joined) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(code, "m" + String(i).padStart(7, "0"), "t" + i, "P" + i, "p" + i, 1));
  await e.DB.batch(stmts);
  assert.equal((await rows(e, "SELECT id FROM spaces_members WHERE space = ?", code)).length, 300);
  const full = await post(e, "join", { code, tok: secret(), name: "Late" });
  assert.equal(full.status, 409); assert.equal(full.json.e, "full");
  assert.ok((await post(e, "join", { code, tok: bob.tok, name: "Bobby" })).json.ok, "a member renames even when full");
});

test("4. played: /api/hit marks each list of the device that holds the game, on the device's day; the first mark stands", async () => {
  const { e, en, es } = await fresh();
  const a = await make(e, [en[0], en[1], es[0]]), b = await make(e, [en[0]]), c = await make(e, [en[2]]);
  const ma = await join(e, a.code, "Ann"), mb = await join(e, b.code, "Ann"), mc = await join(e, c.code, "Ann");
  const sp = [[a.code, ma.tok], [b.code, mb.tok], [c.code, mc.tok]];
  const r = await hit(e, en[0], sp, "2026-11-19");
  assert.equal(r.json.counted, true, "the play counts as always");
  assert.deepEqual((await marks(e, a.code)).map((x) => [x.member, x.game, x.day]), [[ma.id, en[0], "2026-11-19"]]);
  assert.deepEqual((await marks(e, b.code)).map((x) => [x.member, x.game, x.day]), [[mb.id, en[0], "2026-11-19"]]);
  assert.deepEqual(await marks(e, c.code), [], "a list without the game: no mark");
  const first = (await marks(e, a.code))[0].made;
  setNow(THU + 3600e3);
  await hit(e, en[0], sp, "2026-11-19");
  assert.equal((await marks(e, a.code))[0].made, first, "the first mark of a day stands");
  /* the device's own day, within one day of UTC's */
  await hit(e, en[1], [[a.code, ma.tok]], "2026-11-20");
  await hit(e, es[0], [[a.code, ma.tok]], "2026-11-18");
  await hit(e, en[1], [[a.code, ma.tok]], "2026-11-21");
  await hit(e, en[1], [[a.code, ma.tok]], "2026-11-17");
  await hit(e, en[1], [[a.code, ma.tok]], "2026-02-30");
  await hit(e, es[0], [[a.code, ma.tok]]);
  assert.deepEqual((await marks(e, a.code)).map((x) => x.game + " " + x.day).sort(),
    [en[0] + " 2026-11-19", en[1] + " 2026-11-20", es[0] + " 2026-11-18", es[0] + " 2026-11-19"].sort(), "two days off, or no such day: no mark; no day: UTC's");
  /* no mark: another list's token, a wrong token, a robot, a game not listed, a hidden list, nonsense */
  const n0 = (await marks(e, b.code)).length;
  await hit(e, en[0], [[b.code, ma.tok]], "2026-11-20");
  await hit(e, en[0], [[b.code, secret()]], "2026-11-20");
  await hit(e, en[0], [[b.code, mb.tok]], "2026-11-20", { ua: "Googlebot/2.1 (+http://www.google.com/bot.html)" });
  await hit(e, en[0], [["nope", mb.tok], [b.code], "x", null], "2026-11-20");
  await hit(e, en[0], "everything", "2026-11-20");
  assert.equal((await marks(e, b.code)).length, n0, "no mark");
  await admin(e, "space", { key: A, code: b.code, action: "hide" });
  await hit(e, en[0], [[b.code, mb.tok]], "2026-11-20");
  assert.equal((await marks(e, b.code)).length, n0, "a hidden list takes no mark");
  await admin(e, "space", { key: A, code: b.code, action: "show" });
  await e.DB.prepare("UPDATE games SET status = 'hidden' WHERE id = ?").bind(en[0]).run();
  await hit(e, en[0], [[b.code, mb.tok]], "2026-11-20");
  assert.equal((await marks(e, b.code)).length, n0, "a game off the list: no mark");
  await e.DB.prepare("UPDATE games SET status = 'listed' WHERE id = ?").bind(en[0]).run();
  await hit(e, en[0], [[b.code, mb.tok]], "2026-11-20");
  assert.equal((await marks(e, b.code)).length, n0 + 1, "and back");
  /* at most 20 memberships a call; the plain hit is unchanged */
  const many = Array.from({ length: 25 }, () => [SP.newCode(), secret()]);
  assert.equal((await hit(e, en[3], many.concat([[c.code, mc.tok]]))).json.ok, true);
  assert.equal((await call(e, "POST", "/api/hit", { game: en[3], id: device() })).json.counted, true, "a hit with no lists counts as before");
});

test("5. the table: a member or the key; me first, then today's count, then the days in a row; a member's ticks", async () => {
  const { e, en } = await fresh();
  const { code, key } = await make(e, [en[0], en[1], en[2]]);
  const ann = await join(e, code, "Ann"), bob = await join(e, code, "Bob"), cem = await join(e, code, "Cem"), dan = await join(e, code, "Dan");
  const play = (m, g, d) => hit(e, g, [[code, m.tok]], d);
  await play(bob, en[0], "2026-11-19"); await play(bob, en[1], "2026-11-19");
  await play(cem, en[0], "2026-11-19");
  for (const d of ["2026-11-18", "2026-11-19"]) await play(cem, en[2], d);
  await e.DB.batch(["2026-11-14", "2026-11-15", "2026-11-16", "2026-11-17"].map((d) => e.DB.prepare("INSERT INTO spaces_marks (space, member, game, day, made) VALUES (?, ?, ?, ?, 1)").bind(code, cem.id, en[0], d)));
  await e.DB.prepare("INSERT INTO spaces_marks (space, member, game, day, made) VALUES (?, ?, ?, ?, 1)").bind(code, dan.id, en[0], "2026-11-18").run();
  const t = await post(e, "table", { code, tok: ann.tok, day: "2026-11-19" });
  assert.equal(t.json.day, "2026-11-19"); assert.equal(t.json.me, ann.id);
  assert.deepEqual(t.json.games, [en[0], en[1], en[2]]);
  assert.deepEqual(t.json.members.map((m) => [m.name, m.you, m.n, m.streak]), [["Ann", true, 0, 0], ["Cem", false, 2, 6], ["Bob", false, 2, 1], ["Dan", false, 0, 1]],
    "me first; then today's count; Cem and Bob both 2: Cem's 6 days in a row first; Dan played yesterday: 1 day in a row");
  assert.deepEqual(t.json.members.find((m) => m.name === "Bob").ticks.sort(), [en[0], en[1]].sort());
  const byKey = await post(e, "table", { code, key, day: "2026-11-19" });
  assert.equal(byKey.json.me, null, "the key sees the table, as nobody in it");
  assert.equal(byKey.json.members.length, 4);
  assert.equal((await post(e, "table", { code, tok: secret() })).json.e, "nomember");
  assert.equal((await post(e, "table", { code })).json.e, "nomember");
  assert.equal((await post(e, "table", { code, key: secret() })).json.e, "key");
  assert.equal((await post(e, "table", { code, tok: ann.tok, day: "2026-11-25" })).json.e, "field", "a day too far from UTC's");
  const one1 = await post(e, "member", { code, tok: ann.tok, member: cem.id, day: "2026-11-19" });
  assert.deepEqual([one1.json.member.name, one1.json.ticks.sort()], ["Cem", [en[0], en[2]].sort()]);
  assert.deepEqual(one1.json.results, {});
  assert.equal((await post(e, "member", { code, tok: ann.tok, member: "zzzzzzzz" })).json.e, "nomember");
});

test("6. results: SPACE_RESULTS \"0\" takes and shows none; \"1\": seen only after playing that game that day; the text's rules", async () => {
  const { e, en } = await fresh({ SPACE_RESULTS: "1" });
  const { code, key } = await make(e, [en[0], en[1]]);
  const ann = await join(e, code, "Ann"), bob = await join(e, code, "Bob");
  await hit(e, en[0], [[code, ann.tok]], "2026-11-19");
  const grid = "Wordle 1,234 3/6\n\n⬛🟨⬛⬛⬛\n🟩🟩⬛🟩⬛\n🟩🟩🟩🟩🟩\nhttps://www.nytimes.com/games/wordle";
  assert.ok((await post(e, "result", { code, tok: ann.tok, game: en[0], text: grid, day: "2026-11-19" })).json.ok);
  const kept = (await one(e, "SELECT result FROM spaces_marks WHERE space = ? AND member = ? AND game = ?", code, ann.id, en[0])).result;
  assert.equal(kept, "Wordle 1,234 3/6\n\n⬛🟨⬛⬛⬛\n🟩🟩⬛🟩⬛\n🟩🟩🟩🟩🟩", "its lines kept, the link taken out");
  const see = (asker) => post(e, "member", { code, tok: asker.tok, member: ann.id, day: "2026-11-19" });
  assert.deepEqual((await see(ann)).json.results, { [en[0]]: kept }, "its own: always");
  assert.deepEqual((await see(bob)).json.results, {}, "Bob has not played it today: nothing");
  await hit(e, en[1], [[code, bob.tok]], "2026-11-19");
  assert.deepEqual((await see(bob)).json.results, {}, "another game played: still nothing");
  await hit(e, en[0], [[code, bob.tok]], "2026-11-19");
  assert.deepEqual((await see(bob)).json.results, { [en[0]]: kept }, "once Bob played it that day: Ann's result");
  assert.deepEqual((await post(e, "member", { code, tok: bob.tok, member: ann.id, day: "2026-11-20" })).json.results, {}, "another day: none");
  assert.equal((await post(e, "member", { code, member: ann.id })).json.e, "nomember", "nobody asking");
  assert.deepEqual((await post(e, "member", { code, key, member: ann.id, day: "2026-11-19" })).json.results, {}, "the key, not a member: no results");
  /* the rules */
  const no = async (text, e1) => assert.equal((await post(e, "result", { code, tok: bob.tok, game: en[0], text, day: "2026-11-19" })).json.e, e1, text);
  await no("write me at bob@x", "words");
  await no("call 5551234567", "words");
  await no("call ٥٥٥١٢٣٤٥٦٧", "words");
  await no("casino winnings", "words");
  await no("x".repeat(301), "field");
  await no("https://only-a-link.example.org/", "field");
  await no(Array.from({ length: 16 }, () => "a").join("\n"), "field");
  await no("bad \u202e text", "field");
  assert.ok((await post(e, "result", { code, tok: bob.tok, game: en[0], text: "4/6 visit contexto.me today", day: "2026-11-19" })).json.ok, "a bare address taken out too");
  assert.equal((await one(e, "SELECT result FROM spaces_marks WHERE space = ? AND member = ? AND game = ?", code, bob.id, en[0])).result, "4/6 visit today");
  assert.equal((await post(e, "result", { code, tok: secret(), game: en[0], text: "1/6" })).json.e, "nomember");
  assert.equal((await post(e, "result", { code, tok: bob.tok, game: en[2], text: "1/6" })).json.e, "nogame", "a game not in the list");
  assert.ok((await post(e, "result", { code, tok: bob.tok, game: en[0], text: "", day: "2026-11-19" })).json.ok);
  assert.equal((await one(e, "SELECT result FROM spaces_marks WHERE space = ? AND member = ? AND game = ?", code, bob.id, en[0])).result, null, "taken off");
  /* SPACE_RESULTS "0" (what wrangler.jsonc sets): none taken, none shown, even one kept before */
  for (const off of [{ SPACE_RESULTS: "0" }, {}]) {
    const e0 = Object.assign({}, e, off);
    if (!("SPACE_RESULTS" in off)) delete e0.SPACE_RESULTS;
    const r = await post(e0, "result", { code, tok: ann.tok, game: en[1], text: "2/6", day: "2026-11-19" });
    assert.equal(r.status, 404); assert.equal(r.json.e, "noresults");
    assert.deepEqual((await post(e0, "member", { code, tok: bob.tok, member: ann.id, day: "2026-11-19" })).json.results, {}, "none shown");
    assert.deepEqual((await post(e0, "member", { code, tok: ann.tok, member: ann.id, day: "2026-11-19" })).json.results, {}, "not even its own");
    assert.equal((await call(e0, "GET", "/api/sp/" + code, undefined, { origin: null })).json.space.results, 0);
  }
  assert.equal((await call(e, "GET", "/api/sp/" + code, undefined, { origin: null })).json.space.results, 1);
  const cfg = fs.readFileSync(path.join(ROOT, "wrangler.jsonc"), "utf8");
  assert.match(cfg, /"SPACE_RESULTS": "0"/, "off at the start");
});

test("7. a hidden list answers 410 (API, join, table, page, embed); its members may leave, its key may delete it", async () => {
  const { e, en } = await fresh();
  const { code, key } = await make(e, [en[0]]);
  const ann = await join(e, code, "Ann");
  assert.equal((await admin(e, "space", { key: A, code, action: "hide" })).json.ok, true);
  const api = await get(e, "/api/sp/" + code);
  assert.equal(api.status, 410); assert.equal(api.json.e, "hidden");
  for (const [p, b] of [["join", { tok: secret(), name: "Bob" }], ["table", { tok: ann.tok }], ["edit", { key, name: "x" }], ["add", { key, game: en[1] }], ["report", {}]]) {
    const r = await post(e, p, Object.assign({ code }, b));
    assert.equal(r.status, 410, p); assert.equal(r.json.e, "hidden", p);
  }
  const page = await get(e, "/s/" + code + "/");
  assert.equal(page.status, 410); assert.match(page.text, /<p class="nf">Nothing here\.<\/p>/); assert.match(page.headers.get("X-Robots-Tag") || "", /noindex/);
  const emb = await get(e, "/s/" + code + "/embed/");
  assert.equal(emb.status, 410); assert.match(emb.text, /Nothing here\./);
  assert.ok((await post(e, "leave", { code, tok: ann.tok })).json.ok, "leaving still works");
  assert.ok((await post(e, "delete", { code, key })).json.ok, "the key still deletes it");
  assert.equal((await get(e, "/api/sp/" + code)).status, 404);
  assert.equal((await get(e, "/s/" + code + "/")).status, 404);
  assert.equal((await get(e, "/s/" + SP.newCode() + "/")).status, 404, "a code that never was: 404");
  assert.equal((await get(e, "/s/not-a-code/")).status, 404);
});

test("8. the brakes: 50 lists a day from one address (a school of many teachers), 2,000 a day over everyone, unknown codes, joins", async () => {
  const { e, en } = await fresh();
  const ip = "10.20.30.40";
  for (let i = 0; i < 50; i++) assert.ok((await post(e, "make", { key: secret(), lang: "en", name: "L" + i, games: [en[0]] }, { ip })).json.ok, "list " + (i + 1));
  const r = await post(e, "make", { key: secret(), lang: "en", name: "L51", games: [en[0]] }, { ip });
  assert.equal(r.status, 429); assert.equal(r.json.e, "busy");
  resetBrakes();
  assert.equal((await post(e, "make", { key: secret(), lang: "en", name: "L51", games: [en[0]] }, { ip })).json.e, "busy", "kept in the database (nets), not only in memory");
  setNow(THU + 86400e3);
  assert.ok((await post(e, "make", { key: secret(), lang: "en", name: "Next day", games: [en[0]] }, { ip })).json.ok, "the next UTC day");
  /* a refused list spends nothing */
  setNow(THU + 2 * 86400e3);
  for (let i = 0; i < 12; i++) await post(e, "make", { key: secret(), lang: "en", name: "casino", games: [en[0]] }, { ip: "10.20.30.41" });
  assert.ok((await post(e, "make", { key: secret(), lang: "en", name: "Fine", games: [en[0]] }, { ip: "10.20.30.41" })).json.ok);
  /* 2,000 a day over everyone */
  await e.DB.prepare("INSERT INTO caps (day, kind, n) VALUES (?, 'spmake', 2000) ON CONFLICT(day, kind) DO UPDATE SET n = 2000").bind("2026-11-21").run();
  assert.equal((await post(e, "make", { key: secret(), lang: "en", name: "Over", games: [en[0]] })).json.e, "busy");
  /* unknown codes: 600 an hour from one address (wide: a school is one address; chat Q6), then busy (and the page too) */
  resetBrakes();
  const ip2 = "10.20.30.42";
  for (let i = 0; i < 600; i++) assert.equal((await get(e, "/api/sp/" + SP.newCode(), { ip: ip2 })).json.e, "gone");
  assert.equal((await get(e, "/api/sp/" + SP.newCode(), { ip: ip2 })).json.e, "busy");
  assert.equal((await get(e, "/s/" + SP.newCode() + "/", { ip: ip2 })).status, 429);
  /* a class joins from one address: wide */
  resetBrakes();
  setNow(THU + 3 * 86400e3);
  const { code } = await make(e, [en[0]]);
  for (let i = 0; i < 40; i++) assert.ok((await post(e, "join", { code, tok: secret(), name: "Kid " + i }, { ip: "10.20.30.43" })).json.ok);
});

test("9. leave and kick take a member's marks at once; the key deletes the list whole", async () => {
  const { e, en } = await fresh({ SPACE_RESULTS: "1" });
  const { code, key } = await make(e, [en[0], en[1]]);
  const ann = await join(e, code, "Ann"), bob = await join(e, code, "Bob");
  await hit(e, en[0], [[code, ann.tok]]); await hit(e, en[0], [[code, bob.tok]]);
  await post(e, "result", { code, tok: ann.tok, game: en[0], text: "3/6" });
  assert.equal((await post(e, "leave", { code, tok: secret() })).json.e, "nomember");
  assert.ok((await post(e, "leave", { code, tok: ann.tok })).json.ok);
  assert.deepEqual((await rows(e, "SELECT member FROM spaces_marks WHERE space = ?", code)).map((r) => r.member), [bob.id], "Ann's day and result gone");
  assert.equal((await rows(e, "SELECT id FROM spaces_members WHERE space = ?", code)).length, 1);
  assert.equal((await post(e, "table", { code, tok: ann.tok })).json.e, "nomember", "gone from the table");
  assert.ok((await post(e, "kick", { code, key, member: bob.id })).json.ok);
  assert.deepEqual(await rows(e, "SELECT * FROM spaces_marks WHERE space = ?", code), []);
  assert.deepEqual(await rows(e, "SELECT * FROM spaces_members WHERE space = ?", code), []);
  const cem = await join(e, code, "Cem");
  await hit(e, en[1], [[code, cem.tok]]);
  await post(e, "report", { code });
  assert.ok((await post(e, "delete", { code, key })).json.ok);
  for (const t of ["spaces", "spaces_members", "spaces_marks"]) assert.equal((await one(e, `SELECT COUNT(*) AS n FROM ${t} WHERE ${t === "spaces" ? "code" : "space"} = ?`, code)).n, 0, t);
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM queue WHERE game = ?", "sp:" + code)).n, 0, "its cards");
  assert.match((await one(e, "SELECT text, \"by\" FROM queue WHERE kind = 'act' ORDER BY id DESC LIMIT 1")).text, new RegExp("delete list " + code));
});

test("10. the tidy: this month's and last month's marks kept; a list nobody opened for 365 days deleted whole; opening keeps it", async () => {
  const { e, en } = await fresh();
  setNow(Date.UTC(2026, 11, 7, 9));                                         // 7 Dec 2026
  const keep = await make(e, [en[0]]), idle = await make(e, [en[0]]), near = await make(e, [en[0]]), third = await make(e, [en[1]]);
  const ann = await join(e, keep.code, "Ann"), bob = await join(e, idle.code, "Bob");
  const mark = (code, m, d) => e.DB.prepare("INSERT INTO spaces_marks (space, member, game, day, made) VALUES (?, ?, ?, ?, 1)").bind(code, m.id, en[0], d).run();
  for (const d of ["2026-10-31", "2026-11-01", "2026-11-30", "2026-12-07"]) await mark(keep.code, ann, d);
  await mark(idle.code, bob, "2026-12-01");
  await e.DB.prepare("UPDATE spaces SET opened = ? WHERE code = ?").bind("2025-12-06", idle.code).run();     // 366 days ago
  await e.DB.prepare("UPDATE spaces SET opened = ? WHERE code = ?").bind("2025-12-07", near.code).run();     // 365 days ago
  const out = await _test.nightly(e, { checks: 0 });
  assert.deepEqual(out.spaces, { marks: 1, lists: 1 });
  assert.deepEqual((await rows(e, "SELECT day FROM spaces_marks WHERE space = ? ORDER BY day", keep.code)).map((r) => r.day), ["2026-11-01", "2026-11-30", "2026-12-07"]);
  assert.equal(await one(e, "SELECT code FROM spaces WHERE code = ?", idle.code), null, "gone");
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM spaces_members WHERE space = ?", idle.code)).n, 0);
  assert.equal((await one(e, "SELECT COUNT(*) AS n FROM spaces_marks WHERE space = ?", idle.code)).n, 0);
  assert.ok(await one(e, "SELECT code FROM spaces WHERE code = ?", near.code), "365 days: kept another night");
  /* opening a list (its page, its embed, the API) keeps it; the few tiles do not */
  await e.DB.prepare("UPDATE spaces SET opened = '2026-01-01'").run();
  await get(e, "/api/sp/few?c=" + near.code);
  assert.equal((await one(e, "SELECT opened FROM spaces WHERE code = ?", near.code)).opened, "2026-01-01", "a tile beside Yours is not an opening");
  for (const [p, code] of [["/s/%/", keep.code], ["/s/%/embed/", near.code], ["/api/sp/%", third.code]]) assert.equal((await get(e, p.replace("%", code))).status, 200, p);
  for (const x of [keep, near, third]) assert.equal((await one(e, "SELECT opened FROM spaces WHERE code = ?", x.code)).opened, "2026-12-07", "opened today");
  setNow(THU);
});

test("11. GET /api/sp/few: the device's lists, each with its name and first coins; hidden and gone apart", async () => {
  const { e, en, es } = await fresh();
  const a = await make(e, [en[3], en[1], es[0], en[0], en[2]]), b = await make(e, [en[0]]), c = await make(e, [en[1]]);
  await admin(e, "space", { key: A, code: b.code, action: "hide" });
  const gone = SP.newCode();
  const r = await get(e, `/api/sp/few?c=${a.code},${b.code},${gone},${c.code},bad,${a.code}`);
  assert.deepEqual(r.json.lists.map((l) => [l.code, l.name, l.n]), [[a.code, "Class 5B", 5], [c.code, "Class 5B", 1]]);
  assert.deepEqual(r.json.lists[0].coins.map((x) => x.id), [en[3], en[1], es[0], en[0]], "its first 4, in its order");
  assert.deepEqual(Object.keys(r.json.lists[0].coins[0]).sort(), ["id", "kind", "logo", "pic", "ring"]);
  assert.deepEqual(r.json.hidden, [b.code]); assert.deepEqual(r.json.gone, [gone]);
  assert.deepEqual((await get(e, "/api/sp/few?c=")).json, { ok: true, lists: [], hidden: [], gone: [] });
  /* 20 lists of 8 games each, all different: more ids than D1 binds in one query (100), read in parts */
  await importGames(e, seedGames("en", 160, "numbers", "Few"));
  await e.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();   // they play inside Play: only such a game goes into a list (chat Playlist)
  const many = (await rows(e, "SELECT id FROM games WHERE name LIKE 'Few %' ORDER BY id")).map((r) => r.id);
  const codes = [];
  for (let i = 0; i < 20; i++) codes.push((await post(e, "make", { key: secret(), lang: "en", name: "Many " + i, games: many.slice(i * 8, i * 8 + 8) }, { ip: "10.40.0." + i })).json.code);
  const big = await get(e, "/api/sp/few?c=" + codes.join(","));
  assert.equal(big.status, 200, big.text);
  assert.deepEqual(big.json.lists.map((l) => [l.code, l.n, l.coins.length]), codes.map((c) => [c, 8, 4]));
  assert.deepEqual(big.json.lists[3].coins.map((x) => x.id), many.slice(24, 28));
});

test("12. the run: the games that play inside Play first, then the others, each in the maker's order (chat Playlist); listed games only, each with where it opens; portal.js's runNext goes to the first not played today", async () => {
  const { e, en, es } = await fresh();
  const { code } = await make(e, [en[2], en[1], es[1], en[0], es[0]]);
  await e.DB.prepare("UPDATE games SET frame = 0 WHERE id IN (?, ?, ?)").bind(en[2], en[0], es[0]).run();   // their sites stopped letting Play show them: they stay, last
  await e.DB.prepare("UPDATE games SET status = 'dead' WHERE id = ?").bind(en[0]).run();
  const g = (await get(e, "/api/sp/" + code)).json.space;
  const slugOf = async (id) => (await one(e, "SELECT slug FROM games WHERE id = ?", id)).slug;
  assert.deepEqual(g.run.map((x) => x.id), [en[1], es[1], en[2], es[0]], "inside first, then the others, each part in the maker's order; a game off the list left out");
  assert.deepEqual(g.run.map((x) => x.inside), ["/en/g/" + await slugOf(en[1]) + "/play/", "/es/g/" + await slugOf(es[1]) + "/play/", "", ""], "inside where it plays inside");
  assert.ok(g.run.every((x) => /^https:\/\/g\d-(en|es)-sp\.example\.org\/$/.test(x.url)));
  assert.deepEqual(g.games.map((x) => x.id), [en[2], en[1], es[1], es[0]], "the list itself keeps the maker's order (the edit sheet shows it)");
  /* the page's Play: the first game of the run, opening as the run opens it */
  const p = await get(e, "/s/" + code + "/");
  assert.match(p.text, new RegExp(`<a class="btn btn-play" id="sp-play" href="${g.run[0].inside}" data-hit data-game="${en[1]}">`));
  const data = JSON.parse(/<script type="application\/json" id="pl-data">([\s\S]*?)<\/script>/.exec(p.text)[1]);
  assert.deepEqual(data.run, g.run, "the page carries the run");
  /* portal.js's run-next block, as it stands, over the list's run */
  const src = fs.readFileSync(path.join(ROOT, "..", "..", "portal", "a", "portal.js"), "utf8");
  const box = vm.createContext({});
  vm.runInContext(src.slice(src.indexOf("/* run-next: from here */"), src.indexOf("/* run-next: to here */")) + "\n;this.runNext = runNext; this.openOf = openOf;", box);
  const t = "2026-11-19";
  assert.equal(box.runNext(g.run, {}, t).next.id, en[1]);
  const r2 = box.runNext(g.run, { [en[1]]: t, [es[1]]: t }, t);
  assert.deepEqual([r2.k, r2.n, r2.next.id], [2, 4, en[2]], "the two inside played today: the third, on its own site");
  assert.deepEqual({ ...box.openOf(r2.next) }, { href: g.run[2].url, blank: true });
  assert.equal(box.runNext(g.run, Object.fromEntries(g.run.map((x) => [x.id, t])), t).next, null, "all played today");
});
