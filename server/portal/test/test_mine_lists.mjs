/* Chat Mine, 7 Dec 2026 (claude/play-lists-6dec.md, "Mine: lists in My Logicers"): the keys of the lists a device made and its
   memberships in the lists it joined ride in My Logicers' locked box, as Yours does, so a list made on one device is edited on
   another with the same code. Each test fails on the code before it (no lmMerge, no lists in the bridge, none in the box, no row,
   no word).
     1. The merge (lmMerge, one text in portal/a/portal.js and assets/js/me.js): a list is never lost by a merge, a list that ended
        on one device does not come back from another, the later of two entries wins, what goes is cleaned and capped.
     2. The device (portal.js, run as the page runs it): times kept in portal.lsync, what changed is stamped, a device of unknown age
        stamps t 1, the names of the cache are carried, what comes from My Logicers is written and never stamped again.
     3. Two devices and the box, end to end (made on one, edited on another; left on one, gone on the other; a stale device).
     4. The wiring in the sources: the bridge, My Logicers' script (box, merge, size cut, exit), Play's script (put, hello, export).
     5. The words: one new key, the word Play already has for Lists, in the six languages. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO = path.join(ROOT, "..", "..");
const read = (p) => fs.readFileSync(path.join(REPO, p), "utf8");
const PORTAL = read("portal/a/portal.js"), ME = read("assets/js/me.js"), BRIDGE = read("portal/bridge.js");
const DAY = 864e5, T0 = Date.UTC(2026, 11, 7, 12, 0);

const between = (src, a, b) => {
  const i = src.indexOf(a), j = src.indexOf(b, i);
  assert.ok(i >= 0 && j > i, "found " + a);
  return src.slice(i, j + b.length);
};
const MERGE = (src) => between(src, "/* lists-merge: from here */", "/* lists-merge: to here */");
const PLAYMERGE = (src) => between(src, "/* play-merge: from here */", "/* play-merge: to here */");
const J = (x) => JSON.parse(JSON.stringify(x));                      // out of the page's realm, so deepEqual compares values

/* ---- fixtures: codes, keys, member ids as Lists draws them */
const ALPHA = "23456789abcdefghjkmnpqrstvwxyz", KEYCH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-";
let seed = 12345;
const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >>> 8) % n; };
const pick = (set, n) => Array.from({ length: n }, () => set[rnd(set.length)]).join("");
const code = () => pick(ALPHA, 10), key = () => pick(KEYCH, 32), mid = () => pick(ALPHA, 8);
const made = (k, n, t) => ({ k: k || key(), n: n === undefined ? "" : n, t: t || 1 });
const joined = (name, n, t) => ({ tok: key(), id: mid(), name: name || "Ann", n: n === undefined ? "" : n, t: t || 1 });
const rec = (m, j, off) => ({ v: 1, made: m || {}, joined: j || {}, off: Object.assign({ made: {}, joined: {} }, off || {}) });

/* the merge as the pages run it (pmObj and pmSort come from the block above it), on a clock this test sets */
function merger(clock) {
  const box = { Date: class extends Date { constructor(...a) { if (a.length) super(...a); else super(clock.now); } static now() { return clock.now; } static UTC(...a) { return Date.UTC(...a); } }, JSON, Object, Array, Math, isFinite, String };
  vm.createContext(box);
  vm.runInContext(PLAYMERGE(PORTAL) + "\n" + MERGE(PORTAL) + "\n;this.lmMerge = lmMerge; this.lmClean = lmClean; this.lmHas = lmHas;", box);
  return { lmMerge: (a, b) => J(box.lmMerge(a, b)), lmClean: (x) => J(box.lmClean(x)), lmHas: box.lmHas };
}

/* ---------------------------------------------------------------- 1. the merge */
test("1. the merge is one text, in Play's page script and in My Logicers' script", () => {
  assert.equal(MERGE(PORTAL), MERGE(ME));
  assert.equal(PORTAL.split("lists-merge: from here").length, 2, "once in portal.js");
  assert.equal(ME.split("lists-merge: from here").length, 2, "once in me.js");
});

test("1. the merge: no list is lost; the later entry wins, a tie is b's; a name is not lost for want of one", () => {
  const { lmMerge } = merger({ now: T0 });
  const k1 = key(), k2 = key(), c1 = code(), c2 = code(), c3 = code();
  /* each device knows a list the other does not: both stay */
  let m = lmMerge(rec({ [c1]: made(k1, "One", T0 - 5000) }), rec({ [c2]: made(k2, "Two", T0 - 4000) }));
  assert.deepEqual(Object.keys(m.made).sort(), [c1, c2].sort());
  assert.equal(m.made[c1].k, k1);
  assert.equal(m.made[c2].k, k2);
  /* the same list on both: the later entry wins whichever side it came on */
  const ja = joined("Ann", "Old name", T0 - 9000), jb = Object.assign(joined("Anna", "New name", T0 - 1000));
  m = lmMerge(rec({}, { [c3]: ja }), rec({}, { [c3]: jb }));
  assert.equal(m.joined[c3].tok, jb.tok); assert.equal(m.joined[c3].name, "Anna");
  m = lmMerge(rec({}, { [c3]: jb }), rec({}, { [c3]: ja }));
  assert.equal(m.joined[c3].tok, jb.tok, "the later one, as a or as b");
  /* a tie: b's words win */
  const ta = joined("Ann", "A", T0 - 100), tb = joined("Bea", "B", T0 - 100);
  assert.equal(lmMerge(rec({}, { [c3]: ta }), rec({}, { [c3]: tb })).joined[c3].tok, tb.tok);
  assert.equal(lmMerge(rec({}, { [c3]: tb }), rec({}, { [c3]: ta })).joined[c3].tok, ta.tok);
  /* the winner has no name for the list: the other's is kept (a name once known is not lost) */
  m = lmMerge(rec({ [c1]: made(k1, "Known", T0 - 5000) }), rec({ [c1]: made(k1, "", T0 - 1000) }));
  assert.deepEqual(m.made[c1], { k: k1, n: "Known", t: T0 - 1000 });
});

test("1. the merge: a list that ended stays ended; one made again later comes back; one made at that very moment stays", () => {
  const { lmMerge } = merger({ now: T0 });
  const c = code(), k = key();
  const left = rec({}, {}, { joined: { [c]: T0 - 1000 } });
  /* an older entry loses to the end of its list, whichever side holds it */
  let m = lmMerge(rec({}, { [c]: joined("Ann", "L", T0 - 5000) }), left);
  assert.deepEqual(m.joined, {}); assert.equal(m.off.joined[c], T0 - 1000);
  m = lmMerge(left, rec({}, { [c]: joined("Ann", "L", T0 - 5000) }));
  assert.deepEqual(m.joined, {}); assert.equal(m.off.joined[c], T0 - 1000);
  /* an entry with no time (t 1, from before the times) loses too: it is never newer than an end */
  assert.deepEqual(lmMerge(rec({ [c]: made(k, "", 1) }, {}), rec({}, {}, { made: { [c]: T0 - 1000 } })).made, {});
  /* joined again afterwards: back, and the time off is forgotten */
  const back = joined("Ann", "L", T0 - 500);
  m = lmMerge(left, rec({}, { [c]: back }));
  assert.equal(m.joined[c].tok, back.tok); assert.deepEqual(m.off.joined, {});
  /* the same moment: the entry stays (a key is never lost on a tie) */
  m = lmMerge(left, rec({}, { [c]: joined("Ann", "L", T0 - 1000) }));
  assert.ok(m.joined[c], "a tie keeps the entry");
  /* ended on both: the later end stands; made and joined are apart (the same code can be in both) */
  m = lmMerge(rec({}, {}, { made: { [c]: T0 - 7000 } }), rec({}, {}, { made: { [c]: T0 - 3000 } }));
  assert.equal(m.off.made[c], T0 - 3000);
  m = lmMerge(rec({ [c]: made(k, "", T0 - 2000) }), rec({}, {}, { joined: { [c]: T0 - 1000 } }));
  assert.ok(m.made[c], "leaving a list does not end the key this device made for it");
});

test("1. the merge: what comes in is cleaned (codes, keys, ids, control characters, lengths, a wrong clock)", () => {
  const { lmClean } = merger({ now: T0 });
  const c = code(), k = key();
  const dirty = {
    v: 7,
    made: { [c]: { k, n: "  A\u0000B\nC " + "x".repeat(80), t: "later" }, "SHORT": { k, n: "bad code" }, [code()]: { k: "tooshort", n: "bad key" }, [code()]: "text", [code()]: null },
    joined: { [c]: { tok: k, id: "not-an-id", name: "N".repeat(40), n: 5, t: T0 + 400 * DAY } },
    off: { made: { [code()]: "soon", ["BAD" + c]: T0 }, joined: { [c]: T0 - 10 } },
    extra: { more: 1 },
  };
  const o = lmClean(dirty);
  assert.deepEqual(Object.keys(o).sort(), ["joined", "made", "off", "v"]);
  assert.deepEqual(Object.keys(o.made), [c], "only the made list with a good code and a good key");
  assert.equal(o.made[c].n.length, 40);
  assert.ok(!/[\u0000-\u001f]/.test(o.made[c].n), "control characters become spaces");
  assert.equal(o.made[c].t, 1, "a time that is not a number is t 1");
  assert.equal(o.joined[c].id, "", "a member id of the wrong shape is none");
  assert.equal(o.joined[c].name.length, 20); assert.equal(o.joined[c].n, "");
  assert.equal(o.joined[c].t, T0 + DAY, "a time a year ahead is cut to a day past now");
  assert.deepEqual(o.off, { made: {}, joined: { [c]: T0 - 10 } });
  for (const bad of [null, undefined, 5, "x", [], [1]]) assert.deepEqual(lmClean(bad), rec());
});

test("1. the merge: at most 60 of a kind (the newest), 60 times off, off forgotten after 400 days, keys in order", () => {
  const { lmMerge, lmClean } = merger({ now: T0 });
  const m = {}, j = {}, f = {};
  for (let i = 0; i < 70; i++) { m[code()] = made(key(), "", T0 - 10000 + i); j[code()] = joined("Ann", "", T0 - 10000 + i); f[code()] = T0 - 20000 + i; }
  const o = lmClean(rec(m, j, { made: f, joined: f }));
  assert.equal(Object.keys(o.made).length, 60); assert.equal(Object.keys(o.joined).length, 60);
  assert.equal(Object.keys(o.off.made).length, 60); assert.equal(Object.keys(o.off.joined).length, 60);
  const times = Object.values(o.made).map((x) => x.t).sort((a, b) => a - b);
  assert.equal(times[0], T0 - 10000 + 10, "the 10 oldest are the ones left out");
  const c = code();
  assert.deepEqual(lmMerge(rec({}, {}, { made: { [c]: T0 - 401 * DAY } }), rec()).off, { made: {}, joined: {} }, "off older than 400 days goes");
  assert.deepEqual(lmMerge(rec({}, {}, { made: { [c]: T0 - 399 * DAY } }), rec()).off.made, { [c]: T0 - 399 * DAY });
  const keys = Object.keys(lmMerge(rec(m, j), rec()).made);
  assert.deepEqual(keys, keys.slice().sort(), "keys are sorted, so two equal records are equal text");
});

test("1. the merge: the same whichever way round and in whichever groups (distinct times; a name is only ever filled in), and again a no-op", () => {
  const { lmMerge } = merger({ now: T0 });
  const pool = Array.from({ length: 6 }, code);
  let t = T0 - 100000;
  const any = () => {
    const m = {}, j = {}, f = { made: {}, joined: {} };
    pool.forEach((c) => {
      const r = rnd(7);
      if (r === 0) m[c] = made(key(), rnd(2) ? "N" + rnd(9) : "", (t += 1 + rnd(50)));
      else if (r === 1) j[c] = joined("Ann", rnd(2) ? "N" + rnd(9) : "", (t += 1 + rnd(50)));
      else if (r === 2) f.made[c] = (t += 1 + rnd(50));
      else if (r === 3) f.joined[c] = (t += 1 + rnd(50));
      else if (r === 4) { m[c] = made(key(), "", (t += 1 + rnd(50))); j[c] = joined("Bea", "", (t += 1 + rnd(50))); }
    });
    return rec(m, j, f);
  };
  const noNames = (r) => { const o = J(r); ["made", "joined"].forEach((k) => Object.values(o[k]).forEach((e) => { e.n = ""; })); return o; };
  for (let i = 0; i < 300; i++) {
    const a = any(), b = any(), c = any();
    assert.deepEqual(lmMerge(a, b), lmMerge(b, a), "commutes");
    const left = lmMerge(lmMerge(a, b), c), right = lmMerge(a, lmMerge(b, c));
    assert.deepEqual(noNames(left), noNames(right), "associates (what is kept, and when)");
    assert.deepEqual(lmMerge(left, right), lmMerge(right, left), "and the two groupings differ at most in a name filled in, which the next merge fills in on both");
    const ab = lmMerge(a, b);
    assert.deepEqual(lmMerge(ab, b), ab, "merging what it already holds changes nothing");
    assert.deepEqual(lmMerge(ab, a), ab);
  }
});

/* ---------------------------------------------------------------- 2. the device (portal.js as the page runs it) */
const SYNC = between(PORTAL, "/* ---- Lists in My Logicers (chat Mine", "  function lsSave(l) { lsLook(); saveLists(l); lsLook(); mePush(); }");
const MEPUT = PORTAL.match(/  function mePut\(\) \{[\s\S]*?\n  \}\n/)[0];

/* one device: its own storage, its own clock source, a stand-in for the bridge on logicers.com (the real merge, the real mePut) */
function device(clock, name) {
  const store = new Map(), timers = [], sent = [];
  const dev = { name, store, sent, site: null, painted: 0, pushed: 0, bridgeOn: true };
  const Dt = class extends Date { constructor(...a) { if (a.length) super(...a); else super(clock.now); } static now() { return clock.now; } static UTC(...a) { return Date.UTC(...a); } };
  const box = {
    Date: Dt, JSON, Object, Array, Math, isFinite, String, Promise,
    window: { matchMedia: () => ({ matches: false }), setTimeout: (f) => { timers.push(f); return timers.length; }, clearTimeout: (i) => { if (i) timers[i - 1] = null; } },
    get: (k) => (store.has(k) ? store.get(k) : null), put: (k, v) => { store.set(k, String(v)); return true; },
    deviceId: () => "dev-" + name, localDay: () => "2026-12-07", meT: 0,
    mePush: () => { dev.pushed++; timers.push(() => box.mePut()); },       // portal.js: a change goes to My Logicers 300 ms later (the phone keeps a code)
    paintLists: () => { dev.painted++; },
    readMine: () => ({}), meRec: () => ({ v: 1 }), meTake: () => {},
    bridge: (op, data) => {                                           // what bridge.js does on logicers.com, with the same merge
      sent.push({ op, data: J(data) });
      if (!dev.bridgeOn) return Promise.resolve(null);
      const out = { ok: true, kept: false };
      if (op === "put" && data.lists) { dev.site = J(box.lmMerge(dev.site, data.lists)); out.kept = true; out.lists = dev.site; }
      return Promise.resolve(out);
    },
  };
  vm.createContext(box);
  vm.runInContext([PLAYMERGE(PORTAL), between(PORTAL, "/* lists-store: from here", "/* lists-store: to here */"), MERGE(PORTAL), SYNC, MEPUT,
    ";this.readLists = readLists; this.lsSave = lsSave; this.keepCache = keepCache; this.lsLook = lsLook; this.lsTake = lsTake; this.mePut = mePut; this.lmMerge = lmMerge;"].join("\n"), box);
  dev.ctx = box;
  dev.lists = () => J(box.readLists());                              // portal.lists as Look reads it
  dev.save = (fn) => { const L = box.readLists(); fn(L); box.lsSave(L); };      // as space.js does: P.readLists, change, P.saveLists
  dev.look = () => J(box.lsLook());
  dev.note = () => JSON.parse(store.get("portal.lsync") || "null");
  dev.flush = async () => { while (timers.length) { const f = timers.shift(); if (f) await f(); } };   // the 300 ms push
  return dev;
}
/* My Logicers on a phone with a code, and the server's box between phones: sync = apply the box here, then put the merged copy back */
function syncPhone(dev, boxState) {
  const merged = dev.ctx.lmMerge(boxState.lists, dev.site);
  dev.site = J(merged); boxState.lists = J(merged);
}
/* a language page opening on that phone: hello takes what logicers.com keeps, pushes what it has that the box lacks */
async function page(dev) { dev.ctx.lsTake(dev.site, true); await dev.flush(); }

test("2. a device that has lists from before the times stamps them t 1, its changes now, and keeps the lists as Look wrote them", () => {
  const clock = { now: T0 }, d = device(clock, "a");
  const c1 = code(), k1 = key(), c2 = code(), tok = key(), id = mid();
  d.store.set("portal.lists", JSON.stringify({ v: 1, made: { [c1]: k1 }, joined: { [c2]: { tok, id, name: "Ann" } } }));
  let r = d.look();
  assert.deepEqual(r.made[c1], { k: k1, n: "", t: 1 });
  assert.deepEqual(r.joined[c2], { tok, id, name: "Ann", n: "", t: 1 });
  assert.equal(d.note().v, 1);
  clock.now = T0 + 1000;
  const c3 = code(), k3 = key();
  d.save((L) => { L.made[c3] = k3; });                               // New list, through space.js's P.saveLists
  r = d.look();
  assert.equal(r.made[c3].t, T0 + 1000, "the new list is stamped when it was made");
  assert.equal(r.made[c1].t, 1, "the old one keeps its age");
  assert.deepEqual(d.lists().made, { [c1]: k1, [c3]: k3 }, "portal.lists is still { v, made: {code: key}, joined }");
  assert.deepEqual(Object.keys(JSON.parse(d.store.get("portal.lists"))).sort(), ["joined", "made", "v"], "nothing but what Look wrote");
  assert.equal(d.pushed, 1, "a change is sent on (mePush)");
  /* nothing changed: nothing new is stamped */
  clock.now = T0 + 5000;
  assert.deepEqual(d.look(), r);
});

test("2. a list deleted or left is stamped when it ended; the note forgets the entry", () => {
  const clock = { now: T0 }, d = device(clock, "a");
  const c1 = code(), c2 = code();
  d.save((L) => { L.made[c1] = key(); L.joined[c2] = { tok: key(), id: mid(), name: "Ann" }; });
  clock.now = T0 + 7000;
  d.save((L) => { delete L.made[c1]; });                             // Delete
  clock.now = T0 + 9000;
  d.save((L) => { delete L.joined[c2]; });                           // Leave
  const r = d.look();
  assert.deepEqual(r.made, {}); assert.deepEqual(r.joined, {});
  assert.deepEqual(r.off, { made: { [c1]: T0 + 7000 }, joined: { [c2]: T0 + 9000 } });
  assert.deepEqual(Object.keys(d.note().e), [], "no entry kept for a list that is gone");
  /* a list made again with the same code (the edit link opened on this device later) is an entry again, and off is forgotten */
  clock.now = T0 + 20000;
  d.save((L) => { L.made[c1] = key(); });
  const r2 = d.look();
  assert.equal(r2.made[c1].t, T0 + 20000); assert.deepEqual(r2.off.made, {});
});

test("2. the list's name comes from the cache; a new name stamps; what came from another device is not stamped again", () => {
  const clock = { now: T0 }, d = device(clock, "a");
  const c = code(), k = key();
  d.save((L) => { L.made[c] = k; });
  assert.equal(d.look().made[c].n, "", "no name known yet");
  clock.now = T0 + 1000;
  d.ctx.keepCache(c, { name: "Week 3", n: 4, c: [] });              // the row's answer from /api/sp/few
  assert.deepEqual(d.look().made[c], { k, n: "Week 3", t: T0 + 1000 });
  clock.now = T0 + 2000;
  assert.equal(d.look().made[c].t, T0 + 1000, "the same name: the same time");
  clock.now = T0 + 3000;
  d.ctx.keepCache(c, { name: "Week 4", n: 4, c: [] });
  assert.deepEqual(d.look().made[c], { k, n: "Week 4", t: T0 + 3000 });
  /* a device that has no name for the list yet gets one from the other device, and does not send it back as news */
  const e = device(clock, "b"), c2 = code();
  e.save((L) => { L.joined[c2] = { tok: key(), id: mid(), name: "Bea" }; });
  clock.now = T0 + 4000;
  const remote = rec({}, { [c2]: { tok: e.lists().joined[c2].tok, id: e.lists().joined[c2].id, name: "Bea", n: "Poems", t: T0 + 3500 } });
  e.ctx.lsTake(remote, true);
  assert.equal(e.look().joined[c2].n, "Poems"); assert.equal(e.look().joined[c2].t, T0 + 3500, "the time of the entry it took, not now");
  assert.equal(e.sent.length, 0, "nothing to send back: it took, it holds nothing the box lacks");
  e.ctx.keepCache(c2, { name: "Poems", n: 3, c: [] });              // the row asks the server and gets the same name
  clock.now = T0 + 6000;
  assert.equal(e.look().joined[c2].n, "Poems");
});

test("2. what comes from My Logicers is written as Look reads it: new lists, a changed membership, an ended list; the row is drawn again", () => {
  const clock = { now: T0 }, d = device(clock, "a");
  const c1 = code(), c2 = code(), c3 = code(), k1 = key();
  d.save((L) => { L.made[c1] = key(); L.joined[c2] = { tok: key(), id: mid(), name: "Ann" }; });
  clock.now = T0 + 1000;
  const tok = key(), id = mid();
  d.ctx.lsTake(rec({ [c3]: made(k1, "Mine", T0 + 500) }, { [c2]: { tok, id, name: "Anna", n: "Club", t: T0 + 900 } }, { made: { [c1]: T0 + 800 } }), false);
  const L = d.lists();
  assert.deepEqual(Object.keys(L.made).sort(), [c3], "c1 ended elsewhere (after it was made here): gone; c3 came");
  assert.equal(L.made[c3], k1);
  assert.deepEqual(L.joined[c2], { tok, id, name: "Anna" }, "the later membership replaces this one");
  assert.ok(d.painted >= 1, "the row is drawn again");
  assert.deepEqual(d.look().made[c3], { k: k1, n: "Mine", t: T0 + 500 }, "the times of the entries it took");
  assert.deepEqual(d.look().off.made, { [c1]: T0 + 800 });
  /* the same again: nothing changes, nothing is drawn */
  const n = d.painted;
  d.ctx.lsTake(rec({ [c3]: made(k1, "Mine", T0 + 500) }, { [c2]: { tok, id, name: "Anna", n: "Club", t: T0 + 900 } }, { made: { [c1]: T0 + 800 } }), false);
  assert.equal(d.painted, n);
});

test("2. a list left out of the merge only for the cap stays on the device; and a device with no lists sends none", async () => {
  const clock = { now: T0 }, d = device(clock, "a"), codes = [];
  d.save((L) => { for (let i = 0; i < 70; i++) { const c = code(); codes.push(c); L.made[c] = key(); } });
  assert.equal(Object.keys(d.look().made).length, 60, "the record carries 60");
  const other = code();
  d.ctx.lsTake(rec({ [other]: made(key(), "", T0) }), false);
  const L = d.lists();
  assert.equal(Object.keys(L.made).length, 71, "the 70 it had and the one that came: no key was taken off for the cap");
  const e = device(clock, "b");
  e.dev = null;
  await e.ctx.mePut();
  assert.equal(e.sent.length, 1);
  assert.equal(e.sent[0].data.lists, undefined, "nothing of lists in the put of a device that has none");
  assert.ok(e.sent[0].data.play, "Yours goes as before");
  await d.ctx.mePut();
  assert.ok(d.sent[0].data.lists && Object.keys(d.sent[0].data.lists.made).length === 60, "a device that has some sends them with Yours");
});

/* ---------------------------------------------------------------- 3. two devices and the box */
test("3. made on one device, edited on another with the same code; left on one, gone on the other; a stale device cannot bring it back", async () => {
  const clock = { now: T0 }, srv = { lists: null };
  const A = device(clock, "a"), B = device(clock, "b"), C = device(clock, "c");
  const mine = code(), key1 = key(), room = code(), tok1 = key(), id1 = mid();
  /* A makes a list and joins a room; the page sends it to My Logicers, which syncs it to the box */
  A.save((L) => { L.made[mine] = key1; L.joined[room] = { tok: tok1, id: id1, name: "Ann" }; });
  A.ctx.keepCache(mine, { name: "Week 3", n: 2, c: [] });
  await A.ctx.mePut(); syncPhone(A, srv);
  assert.deepEqual(Object.keys(A.site.made), [mine]);
  /* B has the same code: the box brings the key and the membership; B's Play gets them at its next language page */
  syncPhone(B, srv);
  await page(B);
  assert.deepEqual(B.lists().made, { [mine]: key1 }, "the key came: the list can be edited here");
  assert.deepEqual(B.lists().joined[room], { tok: tok1, id: id1, name: "Ann" });
  assert.equal(B.look().made[mine].n, "Week 3", "and the name of the list");
  assert.ok(B.painted >= 1);
  /* C is a device from before the times: it holds the room already, of unknown age */
  C.store.set("portal.lists", JSON.stringify({ v: 1, made: {}, joined: { [room]: { tok: tok1, id: id1, name: "Ann" } } }));
  /* B leaves the room and deletes the list */
  clock.now = T0 + 10 * 60000;
  B.save((L) => { delete L.joined[room]; delete L.made[mine]; });
  await B.flush(); syncPhone(B, srv);
  assert.deepEqual(srv.lists.joined, {}); assert.ok(srv.lists.off.joined[room] && srv.lists.off.made[mine]);
  /* A, on its next page: both gone, and nothing it sends brings them back */
  clock.now = T0 + 20 * 60000;
  syncPhone(A, srv);
  await page(A);
  assert.deepEqual(A.lists(), { v: 1, made: {}, joined: {} });
  syncPhone(A, srv);
  assert.deepEqual(srv.lists.made, {}); assert.deepEqual(srv.lists.joined, {});
  /* C has not been seen since: its old membership is of unknown age, so the end wins */
  syncPhone(C, srv);
  await page(C);
  assert.deepEqual(C.lists().joined, {}, "a stale device does not bring a left list back");
  syncPhone(C, srv);
  assert.deepEqual(srv.lists.joined, {});
  /* A joins the same room again later (a new membership): it is back everywhere */
  clock.now = T0 + 30 * 60000;
  const tok2 = key(), id2 = mid();
  A.save((L) => { L.joined[room] = { tok: tok2, id: id2, name: "Ann" }; });
  await A.ctx.mePut(); syncPhone(A, srv);
  syncPhone(B, srv); await page(B);
  assert.equal(B.lists().joined[room].tok, tok2);
  assert.deepEqual(srv.lists.off.joined, {}, "the time off is forgotten once it is joined again");
});

test("3. a change made where the page has no bridge is sent at the next page that has one", async () => {
  const clock = { now: T0 }, srv = { lists: null };
  const A = device(clock, "a");
  A.bridgeOn = false;                                               // a list's own page: no frame, bridge() answers null
  const c = code(), k = key();
  A.save((L) => { L.made[c] = k; });
  await A.ctx.mePut();
  assert.equal(A.site, null, "nothing reached logicers.com there");
  assert.equal(A.look().made[c].t, T0, "but the change is stamped when it was made");
  clock.now = T0 + 3 * 3600000;
  A.bridgeOn = true; A.site = null;
  await page(A);                                                     // a language page opens: hello answers { lists: null }, the merged copy is pushed
  assert.equal(Object.keys(A.site.made).length, 1);
  assert.equal(A.site.made[c].t, T0, "with the time it was made, not the time of the push");
});

/* ---------------------------------------------------------------- 4. the sources */
test("4. the bridge: lists in hello (with a code only) and in put, beside Yours, written under their own key", () => {
  assert.match(BRIDGE, /K_LISTS = "logicers-play:lists"/);
  assert.match(BRIDGE, /out\.lists = out\.code \? obj\(get\(K_LISTS\)\) : null;/, "hello: kept lists, with a code only");
  assert.match(BRIDGE, /if \(!out\.code \|\| \(!obj\(data\.play\) && !obj\(data\.lists\)\)\) return Promise\.resolve\(out\);/, "put: nothing without a code, nothing without a play or lists");
  assert.match(BRIDGE, /L\.listsMerge\(get\(K_LISTS\), data\.lists\)/);
  assert.match(BRIDGE, /typeof L\.listsMerge === "function"/, "an older me.js leaves them for the next page");
  assert.match(BRIDGE, /L\.playMerge\(get\(K_PLAY\), data\.play\)/, "Yours is merged as before");
  assert.ok(!/localStorage\.(getItem|setItem)\([^)]*lists/i.test(BRIDGE.replace(/\/\*[\s\S]*?\*\//g, "")), "no other way in");
  assert.equal((BRIDGE.match(/set\(K_/g) || []).length, 2, "two writes: Yours and Lists");
});

test("4. My Logicers' script: the lists are in the box only (collected, sealed, merged, applied, cut last, taken off on Exit)", () => {
  assert.match(ME, /var LISTS = "logicers-play:lists";/);
  assert.match(ME, /var ls = get\(LISTS\);\s*\n\s*if \(obj\(ls\)\) \{ var lc = lmClean\(ls\); if \(lmHas\(lc\)\) open\.lists = lc; \}/, "local(): the box's contents, never the open record");
  assert.ok(!/rec\.lists|record\.lists|rec\.lm/.test(ME), "nothing of lists on the open record");
  assert.match(ME, /lists: L\.open\.lists \|\| null \}, enumerable: false/, "collect(): in _open");
  assert.match(ME, /try \{ writeLists\(open\.lists\); \} catch/, "apply(): written from the box");
  assert.match(ME, /maker: L\.open\.maker \|\| null, play: L\.open\.play \|\| null, lists: L\.open\.lists \|\| null \};/, "sealed(): in the data");
  assert.match(ME, /lists: a\.lists \|\| b\.lists \? lmMerge\(a\.lists, b\.lists\) : null/, "mergeOpen()");
  const cut = ME.indexOf("if (d.lists) { d.lists = null; return fit(d); }");
  assert.ok(cut > ME.indexOf("d.ci = d.ci.slice(") && cut < ME.indexOf("delete rec.box;"), "the keys go last of what the box drops");
  assert.match(ME, /"logicers-studio:played", PLAY, LISTS\];/, "Exit takes the key off the phone");
  assert.match(ME, /logicers-play:\)/, "a write of the key is an action the watcher syncs");
  assert.match(ME, /lists: function \(\) \{ var p = obj\(get\(LISTS\)\); return p \? lmClean\(p\) : null; \}, listsMerge: lmMerge,/);
  assert.match(ME, /function writeLists\(p\) \{\s*\n\s*if \(!obj\(p\)\) return;\s*\n\s*var here = get\(LISTS\), merged = lmMerge\(p, here\);/);
});

test("4. Play's script: the sync is after the contract, the bridge carries it, space.js's saveLists is the stamping one", () => {
  assert.equal(PORTAL.split("/* lists-store: from here").length, 2, "Look's block is still one, and the sync is outside it");
  assert.ok(PORTAL.indexOf("function lsLook()") > PORTAL.indexOf("/* lists-store: to here */"));
  assert.match(PORTAL, /window\.PL = \{[^}]*readLists: readLists, saveLists: lsSave,/, "space.js's P.saveLists stamps what it changes");
  assert.match(MEPUT, /if \(lmHas\(ls\)\) data\.lists = ls;/);
  assert.match(MEPUT, /if \(r && r\.ok && r\.kept && r\.lists\) lsTake\(r\.lists, false\);/);
  assert.match(PORTAL, /if \(meCode\) \{ meTake\(r\.play \|\| null, true\); if \("lists" in r\) lsTake\(r\.lists \|\| null, true\); \}/, "hello: only a bridge that answers lists is pushed to");
  const space = read("portal/a/space.js");
  assert.ok(!/lsLook|lsSave|portal\.lsync|logicers-play/.test(space), "space.js is as Look wrote it");
  assert.ok(/P\.saveLists\(L\)/.test(space) && !/saveLists = |var save = P\.saveLists/.test(space), "and calls P.saveLists at the time of each change");
});

/* ---------------------------------------------------------------- 5. the words */
test("5. one new word of My Logicers, the word Play already has for Lists, in the six languages; the files stay in step", () => {
  const LANGS = ["en", "es", "fr", "it", "pt", "tr"];
  const mine = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(read("me/lang/" + l + ".json"))]));
  const play = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(read("server/portal/words/" + l + ".json"))]));
  for (const l of LANGS) {
    assert.equal(mine[l]["play.lists"], play[l]["sp.lists"], l + ": Play's own word for Lists");
    assert.deepEqual(Object.keys(mine[l]).filter((k) => /^play\./.test(k)), ["play.note", "play.lists"], l);
    assert.deepEqual(Object.keys(mine[l]), Object.keys(mine.en), l + ": same keys, same order as English");
    assert.ok(!/Wordle/i.test(mine[l]["play.lists"]));
  }
  assert.equal(mine.en["play.lists"], "Lists");
  const me = read("me/me.js");
  assert.match(me, /T\('play\.lists'\)/);
  assert.ok(!/Wordle/i.test(me.slice(me.indexOf("function listsOf"), me.indexOf("function openStudioMore"))));
});
