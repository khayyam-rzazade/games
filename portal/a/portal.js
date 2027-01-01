/* Play Logicers — the pages' script (chat B, 19 Nov 2026). The pages work without it (every link is a real link); it adds:
     - the device's id (portal.id: 16 random bytes as 22 base64url characters, made once), sent only with a count
     - the counts: a tap on Play or on the big coin of a game page, on a Logicers coin, on the dice or on My run sends /api/hit
       by sendBeacon (the link itself opens the game). Another maker's coin opens its game's page, as its name does, and
       counts nothing (Khayyam, 22 Nov 2026; it played from 20 Nov). A page under /<lang>/ sends /api/view once; the numbers come
       live from /api/counts (on load, and again when the page is shown after a game, so a player back from it sees it
       counted). A 0 is never written: a coin with nobody today shows its kind's icon (.is-0), and the lines "{n} players
       today" and a game page's numbers stay hidden until 1.
     - Yours (portal.mine: saved games and the day each was last played, the device's own day): the Yours row from
       /api/<lang>/games?ids=, the Save buttons, the tick of a game played today
     - the streak (portal.mine.streak: the days in a row on which a game was played from here, the device's own day; a flame and
       the number on the Yours row from 1, grey until today's first game), the run (the Yours row's one-tap run through
       Logicers' first game and your games, each once a day) and the dice (a random game of the language, from /api/<lang>/dice);
       both take daily games only (chat Beyond, 3 Dec 2026: the dice's list has no other, and the run leaves out a Yours game marked
       daily 0)
     - the game of the week (chat J, 20 Nov 2026, plan 2.20): the games played this UTC week (portal.mine.week), the vote on a
       game's page (shown once this device played that game this week; one vote a language and week, final: portal.vote keeps
       { <lang>: { w: the week's Monday, g: the game } }), and the crown on the coins the API marks
     - the language: a language's page is remembered (portal.lang); the home page's button and wall are that one's, or the browser's; the
       language button of a language's page opens the list of the open languages (a sheet, as Add a game: chat K, 20 Nov 2026)
     - the sheets (add a game, report) with every error, and More on a kind's page; the add sheet sends its switch "New puzzle every
       day" as daily 1 or 0 (chat Beyond)
     - search (chat S, 24 Nov 2026): the magnifier of a language with 40 games or more opens a sheet that finds a game by its
       name, its maker or its kind, on the device (the one matching function below, "fold"); a search that finds nothing is
       sent once, as words only (/api/miss), to see which games are missing
     - My Logicers (chat M, 26 Nov 2026): on a language's page, a kind page and a game page, once the page has settled, a hidden
       frame of logicers.com/portal/bridge.html (the one frame the page's CSP lets in). It says whether this device keeps a My
       Logicers code and the player's Logicer number; with a code, Yours (saved games, the day each was played, the streak) is
       merged with the copy kept there (pmMerge below) and every change goes there too, so it follows the code to every device.
       Beside the flame, Logicers' mark (#me-mark) leads to My Logicers, with the Logicer number when the device has one
       (portal.me keeps it, so it shows at once on the next page). Without an answer from logicers.com the page is as before.
     - a picture's letters (chat Fix, 14 Dec 2026): every coin has its letters under its picture (class ov), which gets ov-in once it is in
     - the time a game was on the screen inside Play (chat Fix): /api/time, once, as the page is left; the sheet after a game comes after a minute of it
     - the wall (chat Wall, 22 Dec 2026; claude/play-wall-22dec.md): the home page's stage and its games (wall.js draws them), the big box that
       leans to the mouse, the cards that come forward, and today's card: the box of the game to play now drops into the line of five once it
       was played (portal.now: which game that was, on this device), and at five the room behind the words is lit, once a day (portal.fin)
     - Score (chat Score, 16 Dec 2026; claude/play-best-14dec.md): the sheet on Next game takes the result the player's game copied (read from
       the clipboard on a tap, or pasted into its field; /api/result, only a text that names the game), says the place and draws the day in 7
       bars; this device keeps its last results (portal.res: the value, not the text) and the day's games (portal.day); at five played the
       Today card shows Share (the day as a picture, day.js, loaded only then) and Tomorrow, the next game of the day's coin, blurred
     - Passport (chat Passport, 17 Dec 2026; claude/play-best-14dec.md P1, P2): every counted play stamps its language (portal.pass: the first
       day and the games tried); the first coin of Yours' line shows how many and opens the sheet of stamps; "I'm learning this" on another
       language's Today card adds its game of the day to the run of the device's home language (portal.home, portal.learn). All of it stays
       on the device: the only thing asked of the Worker is that language's /api/<lang>/today, the same for everyone
     - Lists (chat Look, 7 Dec 2026; server/portal/README.md, "Lists"): the device's own and joined lists (portal.lists) on a language's
       page under Yours, drawn at once from the device and then from /api/sp/few; New list; add a game to a list from a game's page
       (and a tile's, on a computer) where the device holds a list's key; a play also marks the lists this device has joined (/api/hit
       carries sp and the device's day); the inside page's Next game follows a list's run across languages. The sheets and a list's
       own page are space.js (loaded only where they are asked for); this file gives it what it shares with Play (window.PL)
   Words come only from the page's own data (#pl-data), never from this file. No inline style, no HTML strings: the CSP
   forbids them, so everything is built with the DOM. */
(function () {
  "use strict";
  var doc = document;
  var D = {};
  try { D = JSON.parse(doc.getElementById("pl-data").textContent) || {}; } catch (e) { D = {}; }
  /* the numbers of players are counted and, for now, not shown (Khayyam, 21 Nov 2026): the page says so (nums: 0), and then
     no counts are asked for and a tap turns no coin into a number; the tap itself is still counted */
  var NUMS = D.nums !== 0;
  var W = D.words || {}, LANG = D.lang || "en", TAG = D.tag || LANG, PAGE = D.page || "";
  var IN_LANG = PAGE === "lang" || PAGE === "kind" || PAGE === "game";
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function closest(el, s) { return el && el.closest ? el.closest(s) : null; }

  /* ---- the device's storage (a private window may refuse it: then nothing is kept) ---- */
  function get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  var ID_OK = /^[A-Za-z0-9_-]{21}[AQgw]$/;
  var idMemo = null;
  function deviceId() {
    if (idMemo) return idMemo;
    var id = get("portal.id");
    if (!id || !ID_OK.test(id)) {
      var b = new Uint8Array(16), s = "";
      window.crypto.getRandomValues(b);
      for (var i = 0; i < 16; i++) s += String.fromCharCode(b[i]);
      id = window.btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      put("portal.id", id);
    }
    idMemo = id;
    return id;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  /* the UTC week of now, as its Monday ("2026-11-16"): the week of the game of the week runs from Monday 00:00 UTC */
  function utcWeek() { var d = new Date(), k = (d.getUTCDay() + 6) % 7; return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - k)).toISOString().slice(0, 10); }
  function localDay(t) { var d = t ? new Date(t) : new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function dayBack(k) { var d = new Date(); d.setDate(d.getDate() - k); return localDay(d.getTime()); }   // by the calendar: a day with 23 or 25 hours is still a day
  var GAME_ID = /^[a-z0-9-]{1,40}$/;
  function readMine() {
    var m = null;
    try { m = JSON.parse(get("portal.mine") || "null"); } catch (e) { m = null; }
    var out = { v: 1, star: [], played: {}, streak: { n: 0, last: "" }, week: { w: "", ids: [] } };
    if (m && typeof m === "object") {
      if (Array.isArray(m.star)) out.star = m.star.filter(function (x) { return typeof x === "string" && GAME_ID.test(x); }).slice(0, 200);
      if (m.played && typeof m.played === "object") Object.keys(m.played).forEach(function (k) { if (GAME_ID.test(k) && /^\d{4}-\d{2}-\d{2}$/.test(m.played[k])) out.played[k] = m.played[k]; });
    }
    if (m && m.streak && typeof m.streak === "object" && /^\d{4}-\d{2}-\d{2}$/.test(m.streak.last || "") && m.streak.n >= 1 && m.streak.n <= 9999 && m.streak.n === Math.floor(m.streak.n)) out.streak = { n: m.streak.n, last: m.streak.last };
    if (m && m.week && typeof m.week === "object" && m.week.w === utcWeek() && Array.isArray(m.week.ids)) out.week = { w: m.week.w, ids: m.week.ids.filter(function (x) { return typeof x === "string" && GAME_ID.test(x); }).slice(0, 300) };
    var c = pmClean(m);                                     // when each game was saved or unsaved, and what My Logicers shows of it (chat M)
    out.t = c.t; out.g = c.g;
    return out;
  }
  function saveMine(m) {
    var cut = localDay(Date.now() - 8 * 864e5), old = Date.now() - PM_KEEP * 864e5;
    Object.keys(m.played).forEach(function (k) { if (m.played[k] < cut) delete m.played[k]; });
    m.t = m.t || {}; m.g = m.g || {};
    Object.keys(m.g).forEach(function (k) { if (m.star.indexOf(k) < 0) delete m.g[k]; });
    Object.keys(m.t).filter(function (k) { return m.star.indexOf(k) < 0; }).sort(function (x, y) { return m.t[y] - m.t[x]; })
      .forEach(function (k, i) { if (i >= PM_OFF || m.t[k] < old) delete m.t[k]; });
    put("portal.mine", JSON.stringify(m));
  }

  /* ---- numbers and words ---- */
  var NF = null, PR = null, PRE = null;
  try { NF = new Intl.NumberFormat(D.nt || TAG); } catch (e) { NF = null; }   // nt: the language's own digits (chat R: ١٢٣ in Arabic, ۱۲۳ in Persian), as the server writes them
  /* the plural rules (chat Tail, 30 Nov 2026): the language's own (pr, "" where CLDR has none: then every form is the plain key),
     and English's for a word that is English on this page (enk: the page carries English's forms for it), as words.js does */
  try { PR = D.pr === "" ? null : new Intl.PluralRules(D.pr || TAG); } catch (e) { PR = null; }
  try { PRE = new Intl.PluralRules("en"); } catch (e) { PRE = null; }
  function fmt(n) { return NF ? NF.format(n) : String(n); }
  function wordN(key, n) {
    var R = D.enk && D.enk.indexOf(key) >= 0 ? PRE : PR;
    var cat = R ? R.select(n) : "other";
    var s = cat !== "other" && W[key + "." + cat] != null ? W[key + "." + cat] : W[key];
    return s == null ? "" : String(s);
  }
  function aroundN(key, n) { var s = wordN(key, n), i = s.indexOf("{n}"); return i < 0 ? [s.trim(), ""] : [s.slice(0, i).trim(), s.slice(i + 3).trim()]; }
  function withN(key, n) { return wordN(key, n).replace("{n}", fmt(n)); }
  function numCls(s) { var n = Array.from(String(s)).length; return n >= 7 ? "n7" : n === 6 ? "n6" : n === 5 ? "n5" : ""; }   // as pages.js: every character, its separators too (chat R)
  function setNum(el, n) {
    if (!el || el.hasAttribute("data-mark")) return;
    var s = n ? fmt(n) : "";
    if (el.textContent !== s) el.textContent = s;
    if (el.classList.contains("tile-n")) {
      el.classList.remove("n5", "n6", "n7"); var c = numCls(s); if (c) el.classList.add(c);
      var li = closest(el, "li.tile");
      if (li) li.classList.toggle("is-0", !n);
    }
  }
  function setLabel(el, n) { if (el) el.textContent = n ? ", " + withN("today_n", n) : ""; }
  function setWords(box, key, n) {                          // "{n} players today": the words before and after the number
    var w = $$(".today-w, .num-w", box), a = aroundN(key, n);
    if (w.length === 2) { w[0].textContent = a[0]; w[1].textContent = a[1]; }
  }

  /* ---- search: the matching (chat S, 24 Nov 2026). The one function the search compares with; src/search.js keeps the same
     text, letter for letter (test/test_s.mjs), so the Worker keeps a search that found nothing exactly as it was compared. ---- */
  /* fold: from here */
  /* The search's one matching function (chat S, 24 Nov 2026). A name, a maker, a kind's word or what was typed, as the search
     compares them: case and accents go (NFKD; the marks of Latin, Greek and Cyrillic letters, Hebrew points and Arabic,
     Persian and Urdu marks are taken off, and Devanagari's nukta, as Hindi is often typed without it: ज़ is ज (chat Q3);
     the vowel signs of Indic and Thai letters stay, as they are letters there); ı, İ
     and i are one, ß is ss, Greek's final sigma is sigma; the forms of alef, yeh, kaf and heh are one; katakana is
     hiragana; full and half width are one (NFKD); every script's digits are 0-9; spaces, punctuation and symbols go. On a
     Serbian page Cyrillic reads as Latin, so a game named in either script is found from the other. */
  var FOLD_ONE = { "ı": "i", "ß": "ss", "ς": "σ", "ə": "e", "ø": "o", "æ": "ae", "œ": "oe", "đ": "d", "ł": "l", "ħ": "h", "þ": "th", "ð": "d",
    "ٱ": "ا", "ى": "ی", "ي": "ی", "ك": "ک", "ة": "ه", "ە": "ه", "ہ": "ه", "ھ": "ه" };
  var FOLD_SR = { "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "ђ": "d", "е": "e", "ж": "z", "з": "z", "и": "i", "ј": "j", "к": "k",
    "л": "l", "љ": "lj", "м": "m", "н": "n", "њ": "nj", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "ћ": "c", "у": "u", "ф": "f",
    "х": "h", "ц": "c", "ч": "c", "џ": "dz", "ш": "s" };
  var FOLD_ZERO = [0x660, 0x6F0, 0x7C0, 0x966, 0x9E6, 0xA66, 0xAE6, 0xB66, 0xBE6, 0xC66, 0xCE6, 0xD66, 0xDE6, 0xE50, 0xED0, 0xF20, 0x1040, 0x1090, 0x17E0, 0x1810, 0x1946, 0x19D0];
  function fold(s, lang) {
    s = String(s == null ? "" : s).normalize("NFKD").toLowerCase()
      .replace(/[\u0300-\u036F\u1AB0-\u1AFF\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F\u0591-\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u093C\uFE00-\uFE0F]/g, "")
      .replace(/[ıßςəøæœđłħþðٱىيكةەہھ]/g, function (c) { return FOLD_ONE[c]; });
    if (lang === "sr") s = s.replace(/[\u0430-\u0448\u0452\u0458-\u045B\u045F]/g, function (c) { return FOLD_SR[c] || c; });
    return s.replace(/[\u30A1-\u30F6\u30FD\u30FE]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); })
      .replace(/\p{Nd}/gu, function (c) {
        var n = c.codePointAt(0), i = FOLD_ZERO.length;
        while (i--) if (n >= FOLD_ZERO[i] && n < FOLD_ZERO[i] + 10) return String(n - FOLD_ZERO[i]);
        return c;
      })
      .replace(/[\p{Z}\p{P}\p{S}\p{Cc}\p{Cf}\u0640]/gu, "")
      .normalize("NFC");
  }
  /* a game as the search compares it, folded once: its name (with where each of its words starts), its maker, its kind's word */
  function foldGame(name, maker, kindWord, lang) {
    var parts = String(name == null ? "" : name).split(/[\p{Z}\p{P}\p{S}]+/u), at = [], n = "";
    for (var i = 0; i < parts.length; i++) { var f = fold(parts[i], lang); if (f) { at.push(n.length); n += f; } }
    return { n: n, at: at, m: fold(maker, lang), k: fold(kindWord, lang) };
  }
  /* where a game goes among the results for a folded query q: 0 its name starts with q, 1 a word of its name does, 2 its
     name holds q, 3 its maker or its kind's word holds it; -1 not found. Chinese, Japanese and Thai write no spaces, so
     there it is the name's start, then anywhere in it (by substring). */
  function rankOf(g, q) {
    if (!q || !g) return -1;
    var i = g.n.indexOf(q);
    if (i === 0) return 0;
    for (var w = 1; w < g.at.length; w++) if (g.n.substr(g.at[w], q.length) === q) return 1;
    if (i > 0) return 2;
    return g.m.indexOf(q) >= 0 || g.k.indexOf(q) >= 0 ? 3 : -1;
  }
  /* fold: to here */

  /* play-merge: from here */
  /* Play Logicers' Yours as My Logicers carries it from device to device (chat M, 26 Nov 2026):
       { v: 1, star: [game ids, newest first], t: { id: when it was last saved or unsaved, ms }, g: { id: [language, slug, name,
         address] } (what My Logicers needs to name and link a saved game: its page on play.logicers.com, or the address of one of
         Logicers' own games), played: { id: the device's day it was last played }, streak: { n, last }, lang }
     An id in t that is not in star was unsaved at that time. Two copies merge so that a saved game is never lost, a streak is
     never lowered, and a game unsaved on one device stays unsaved on the others: of a game's two states the later one wins (a
     save kept with no time, from before 26 Nov 2026, loses only to an unsave that has one); two streaks that touch or overlap
     are one (days in a row on any of the devices are days in a row); a game's last day played is the later one. b is the copy
     of the side that merges: its words win (a game's name, the language). The same text is in portal/a/portal.js and
     assets/js/me.js (server/portal/test/test_m.mjs compares them). */
  var PM_ID = /^[a-z0-9-]{1,40}$/, PM_DAY = /^\d{4}-\d{2}-\d{2}$/, PM_LANG = /^[a-z]{2,3}(-[a-z]{4})?$/, PM_SLUG = /^(?:[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?)?$/;
  var PM_STAR = 200, PM_OFF = 100, PM_KEEP = 400, PM_PLAYED = 8;       // saved games; unsaved ones remembered (at most, and days); days of plays kept
  function pmObj(x) { return x && typeof x === "object" && !Array.isArray(x) ? x : null; }
  function pmDay(s) { return Math.round(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5); }
  function pmToday() { var d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  function pmSort(o) { var out = {}; Object.keys(o).sort().forEach(function (k) { out[k] = o[k]; }); return out; }
  function pmClean(x) {
    var o = { v: 1, star: [], t: {}, g: {}, played: {}, streak: { n: 0, last: "" } };
    x = pmObj(x);
    if (!x) return o;
    (Array.isArray(x.star) ? x.star : []).forEach(function (id) { if (typeof id === "string" && PM_ID.test(id) && o.star.indexOf(id) < 0 && o.star.length < PM_STAR) o.star.push(id); });
    var t = pmObj(x.t) || {}, g = pmObj(x.g) || {}, p = pmObj(x.played) || {}, s = pmObj(x.streak);
    Object.keys(t).forEach(function (id) { var v = t[id]; if (PM_ID.test(id) && typeof v === "number" && isFinite(v) && v > 0) o.t[id] = Math.floor(v); });
    Object.keys(g).forEach(function (id) {
      var v = g[id];
      if (!PM_ID.test(id) || !Array.isArray(v) || !PM_LANG.test(String(v[0])) || !PM_SLUG.test(String(v[1] == null ? "" : v[1])) || typeof v[2] !== "string" || !v[2].trim()) return;
      var u = typeof v[3] === "string" && /^https:\/\/[^\s"'<>\\]{1,200}$/.test(v[3]) ? v[3] : "";
      if (!v[1] && !u) return;                                         // nothing to link to
      o.g[id] = [v[0], v[1] || "", v[2].replace(/[\u0000-\u001f]/g, " ").trim().slice(0, 80), u];
    });
    Object.keys(p).forEach(function (id) { if (PM_ID.test(id) && PM_DAY.test(String(p[id])) && isFinite(pmDay(p[id]))) o.played[id] = p[id]; });
    if (s && PM_DAY.test(String(s.last)) && isFinite(pmDay(s.last)) && typeof s.n === "number" && s.n >= 1 && s.n <= 9999 && Math.floor(s.n) === s.n) o.streak = { n: s.n, last: s.last };
    if (typeof x.lang === "string" && PM_LANG.test(x.lang)) o.lang = x.lang;
    o.t = pmSort(o.t); o.g = pmSort(o.g); o.played = pmSort(o.played);
    return o;
  }
  function pmStreak(x, y) {
    if (!x.n) return { n: y.n, last: y.last };
    if (!y.n) return { n: x.n, last: x.last };
    var ex = pmDay(x.last), ey = pmDay(y.last), sx = ex - x.n + 1, sy = ey - y.n + 1;
    if (Math.max(sx, sy) <= Math.min(ex, ey) + 1) {
      var e = Math.max(ex, ey);
      return { n: Math.min(9999, e - Math.min(sx, sy) + 1), last: e === ex ? x.last : y.last };
    }
    return ex > ey ? { n: x.n, last: x.last } : { n: y.n, last: y.last };
  }
  function pmMerge(a, b) {
    a = pmClean(a); b = pmClean(b);
    var o = { v: 1, star: [], t: {}, g: {}, played: {}, streak: pmStreak(a.streak, b.streak) }, seen = {}, on = [];
    a.star.concat(b.star, Object.keys(a.t), Object.keys(b.t)).forEach(function (id) {
      if (seen[id]) return;
      seen[id] = 1;
      var ia = a.star.indexOf(id), ib = b.star.indexOf(id), ta = a.t[id] || 0, tb = b.t[id] || 0, t = Math.max(ta, tb);
      var saved = ta === tb ? ia >= 0 || ib >= 0 : ta > tb ? ia >= 0 : ib >= 0;
      if (t) o.t[id] = t;
      if (saved) on.push({ id: id, t: t, i: Math.min(ia < 0 ? 1e9 : ia, ib < 0 ? 1e9 : ib) });
    });
    on.sort(function (x, y) { return y.t - x.t || x.i - y.i || (x.id < y.id ? -1 : 1); });
    o.star = on.slice(0, PM_STAR).map(function (x) { return x.id; });
    on.slice(PM_STAR).forEach(function (x) { delete o.t[x.id]; });  // past the most Play keeps: gone, not an unsave
    var cut = Date.now() - PM_KEEP * 864e5;
    Object.keys(o.t).filter(function (id) { return o.star.indexOf(id) < 0; }).sort(function (x, y) { return o.t[y] - o.t[x] || (x < y ? -1 : 1); })
      .forEach(function (id, i) { if (i >= PM_OFF || o.t[id] < cut) delete o.t[id]; });
    o.star.forEach(function (id) { var v = b.g[id] || a.g[id]; if (v) o.g[id] = v; });
    var from = pmToday() - PM_PLAYED;
    [a.played, b.played].forEach(function (p) { Object.keys(p).forEach(function (id) { if (pmDay(p[id]) >= from && p[id] > (o.played[id] || "")) o.played[id] = p[id]; }); });
    if (b.lang || a.lang) o.lang = b.lang || a.lang;
    o.t = pmSort(o.t); o.g = pmSort(o.g); o.played = pmSort(o.played);
    return o;
  }
  /* play-merge: to here */

  /* lists-merge: from here */
  /* Play Logicers' Lists as My Logicers carries them from device to device (chat Mine, 7 Dec 2026). What a device keeps of its lists
     in portal.lists (the keys of the lists it made, its memberships in the lists it joined), with each list's name where the
     device knows it and the time each entry last changed:
       { v: 1, made: { code: { k: the key, n: the list's name, t: when, ms } },
         joined: { code: { tok, id, name: the member's name, n: the list's name, t } },
         off: { made: { code: when the list was deleted here }, joined: { code: when the list was left } } }
     A code in off and in neither made nor joined was taken off at that time. Two copies merge so that a list is never lost by a
     merge and never comes back from a device that missed its end: of one list's two entries the later one wins (a tie: b's; an entry
     with no time, from before the times, has t 1); an entry older than the time off of its list loses to it, one made at that very
     moment stays; times are cut to a day past now, so a wrong clock cannot make an entry that nothing ends. At most 60 of a kind
     and 60 times off are carried (the newest); off is forgotten after 400 days. The server never reads any of it. b is the copy of
     the side that merges: its words win a tie. The same text is in portal/a/portal.js and assets/js/me.js
     (server/portal/test/test_mine_lists.mjs compares them). */
  var LM_CODE = /^[23456789abcdefghjkmnpqrstvwxyz]{10}$/, LM_KEY = /^[A-Za-z0-9_-]{32}$/, LM_MID = /^[23456789abcdefghjkmnpqrstvwxyz]{8}$/;
  var LM_MAX = 60, LM_OFF = 60, LM_KEEP = 400;                         // lists of a kind carried; times off remembered (at most, and days)
  function lmNew() { return { v: 1, made: {}, joined: {}, off: { made: {}, joined: {} } }; }
  function lmT(v) { return typeof v === "number" && isFinite(v) && v >= 1 ? Math.min(Math.floor(v), Date.now() + 864e5) : 1; }
  function lmWord(v, n) { return typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n) : ""; }
  function lmCap(o) {
    var cut = Date.now() - LM_KEEP * 864e5;
    ["made", "joined"].forEach(function (kind) {
      var e = o[kind], f = o.off[kind];
      Object.keys(e).sort(function (x, y) { return e[y].t - e[x].t || (x < y ? -1 : 1); }).forEach(function (c, i) { if (i >= LM_MAX) delete e[c]; });
      Object.keys(f).sort(function (x, y) { return f[y] - f[x] || (x < y ? -1 : 1); }).forEach(function (c, i) { if (i >= LM_OFF || f[c] < cut) delete f[c]; });
      o[kind] = pmSort(e); o.off[kind] = pmSort(f);
    });
    return o;
  }
  function lmClean(x) {
    var o = lmNew();
    x = pmObj(x);
    if (!x) return o;
    var m = pmObj(x.made) || {}, j = pmObj(x.joined) || {}, f = pmObj(x.off) || {}, fm = pmObj(f.made) || {}, fj = pmObj(f.joined) || {};
    Object.keys(m).forEach(function (c) {
      var v = pmObj(m[c]);
      if (LM_CODE.test(c) && v && typeof v.k === "string" && LM_KEY.test(v.k)) o.made[c] = { k: v.k, n: lmWord(v.n, 40), t: lmT(v.t) };
    });
    Object.keys(j).forEach(function (c) {
      var v = pmObj(j[c]);
      if (LM_CODE.test(c) && v && typeof v.tok === "string" && LM_KEY.test(v.tok)) o.joined[c] = { tok: v.tok, id: LM_MID.test(String(v.id)) ? v.id : "", name: lmWord(v.name, 20), n: lmWord(v.n, 40), t: lmT(v.t) };
    });
    Object.keys(fm).forEach(function (c) { if (LM_CODE.test(c) && typeof fm[c] === "number") o.off.made[c] = lmT(fm[c]); });
    Object.keys(fj).forEach(function (c) { if (LM_CODE.test(c) && typeof fj[c] === "number") o.off.joined[c] = lmT(fj[c]); });
    return lmCap(o);
  }
  function lmHas(r) { return !!(r && (Object.keys(r.made).length || Object.keys(r.joined).length || Object.keys(r.off.made).length || Object.keys(r.off.joined).length)); }
  function lmMerge(a, b) {
    a = lmClean(a); b = lmClean(b);
    var o = lmNew();
    ["made", "joined"].forEach(function (kind) {
      var seen = {};
      Object.keys(a[kind]).concat(Object.keys(b[kind]), Object.keys(a.off[kind]), Object.keys(b.off[kind])).forEach(function (c) {
        if (seen[c]) return;
        seen[c] = 1;
        var ea = a[kind][c], eb = b[kind][c], off = Math.max(a.off[kind][c] || 0, b.off[kind][c] || 0);
        var pick = ea && eb ? (ea.t > eb.t ? ea : eb) : ea || eb, other = pick === ea ? eb : ea;
        if (pick && pick.t >= off) {
          o[kind][c] = JSON.parse(JSON.stringify(pick));
          if (!o[kind][c].n && other && other.n) o[kind][c].n = other.n;
        } else if (off) o.off[kind][c] = off;
      });
    });
    return lmCap(o);
  }
  /* lists-merge: to here */

  /* ---- icons (the sprite the page already uses, with its stamp) ---- */
  var SPRITE = (function () { var u = $("svg use"); var h = u ? u.getAttribute("href") || "" : ""; return h.split("#")[0] || "/a/icons.svg"; })();
  var SVG = "http://www.w3.org/2000/svg";                // the SVG namespace, not an address
  function icon(id, cls) {
    var s = doc.createElementNS(SVG, "svg"), u = doc.createElementNS(SVG, "use");
    s.setAttribute("class", "ico" + (cls ? " " + cls : ""));
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("focusable", "false");
    u.setAttribute("href", SPRITE + "#" + id);
    s.appendChild(u);
    return s;
  }
  function clear(el) { while (el && el.firstChild) el.removeChild(el.firstChild); }
  /* a coin's picture over its letters (chat Fix, 14 Dec 2026, F1; portal.css .ov): until it is in, and where it never comes, the letters
     show; once in, it takes its ground and the letters go. Loads do not bubble: the page hears them on the way down. */
  function picIn(i) { if (i && i.classList && i.classList.contains("ov")) i.classList.add("ov-in"); }
  function picOut(i) { if (i && i.classList && i.classList.contains("ov")) i.classList.add("ov-out"); }   // it will not come: no broken mark over the letters
  function letterUnder(name, cls) {
    var l = doc.createElement("span"); l.className = cls; l.setAttribute("aria-hidden", "true"); l.setAttribute("dir", "auto"); l.textContent = letters(name);
    return l;
  }
  doc.addEventListener("load", function (e) { picIn(e.target); }, true);
  doc.addEventListener("error", function (e) { picOut(e.target); }, true);
  $$("img.ov").forEach(function (i) { if (i.complete && i.getAttribute("src")) { if (i.naturalWidth) picIn(i); else picOut(i); } });

  /* ---- the counts ---- */
  function beacon(path, body) {
    var s = JSON.stringify(body);
    try { if (navigator.sendBeacon && navigator.sendBeacon(path, s)) return; } catch (e) { /* the fetch below */ }
    try { window.fetch(path, { method: "POST", body: s, keepalive: true, credentials: "omit", headers: { "Content-Type": "application/json" } }); } catch (e) { /* not counted */ }
  }
  var lastCounts = 0, lastGames = {};
  /* the number an element shows now (the page's own, or the last count): an older answer never lowers it. Since chat N (22 Nov
     2026) a play happens on the game's page, so a player comes back to a new page with a newer number than the counts the
     browser may still hold; the counts are also asked again each time (no-cache), as the pages are. */
  function shownNum(x) { return +(x.getAttribute("data-today") || 0) || +(x.textContent || "").replace(/\D/g, "") || 0; }
  function counts() {
    if (!NUMS || !window.fetch) return;
    lastCounts = Date.now();
    window.fetch(IN_LANG ? "/api/counts?lang=" + encodeURIComponent(LANG) : "/api/counts", { credentials: "omit", cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.ok) return;
        var g = j.games || {};
        lastGames = g;
        $$("[data-game]").forEach(function (el) {
          var c = g[el.getAttribute("data-game")];
          if (!c || el.tagName === "FORM") return;
          var t = Math.max(c.t, bumped[el.getAttribute("data-game")] || 0);
          $$('[data-count="today"]', el).forEach(function (x) { if (x.hasAttribute("data-mark")) return; t = Math.max(t, shownNum(x)); });
          $$('[data-count="today"]', el).forEach(function (x) { if (x.classList.contains("tile-n")) x.setAttribute("data-today", String(t)); setNum(x, t); });
          $$('[data-count="all"]', el).forEach(function (x) { setNum(x, Math.max(c.a, shownNum(x), t)); });
          $$('[data-count-label="today"]', el).forEach(function (x) { setLabel(x, t); });
          var art = el.classList.contains("game-more") ? el : null;   // a game's page: its numbers
          if (art) {
            $$(".num-today", art).forEach(function (b) { setWords(b, "today_n", t); b.hidden = !t; });
            $$(".num-all", art).forEach(function (b) { setWords(b, "total_n", c.a); b.hidden = !c.a; });
            $$(".game-nums", art).forEach(function (b) { b.hidden = !t && !c.a; });
          }
        });
        if (typeof j.page === "number") $$(".today").forEach(function (p) { var n = Math.max(j.page, shownNum($(".today-n", p))); setNum($(".today-n", p), n); setWords(p, "players_today", n); p.hidden = !n; });
        paintMarks(readMine());
      })
      .catch(function () { /* the numbers the page came with stay */ });
  }

  /* ---- Yours: saved games, ticks, the row ---- */
  function paintStars(m) {
    m = m || readMine();
    $$("[data-star]").forEach(function (b) {
      var on = m.star.indexOf(b.getAttribute("data-star")) >= 0;
      if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", on ? "true" : "false");
      var li = closest(b, ".tile");
      if (li) li.classList.toggle("is-star", on);
      if (li && closest(li, ".is-pick")) {                    // the picker: a tick on each game kept (chat Stay)
        var k = $(".pick-i", li), ta = $(".tile-a", li);
        if (on && !k && ta) ta.appendChild(icon("i-check", "pick-i"));
        if (!on && k) k.parentNode.removeChild(k);
      }
    });
  }
  function paintTicks(m) {
    m = m || readMine();
    var today = localDay();
    $$(".tile[data-game]").forEach(function (li) {                  // a card, a coin, the Today card's game and its run (chat Look)
      var on = m.played[li.getAttribute("data-game")] === today, a = $(".tile-a", li), i = $(".tile-tick-i", li);
      li.classList.toggle("tile-tick", on);
      if (on && !i && a) { var k = $(".tile-kind", a); a.insertBefore(icon("i-check", "tile-tick-i"), k || null); }
      if (!on && i) i.parentNode.removeChild(i);
    });
    $$(".in-s-c[data-id]").forEach(function (c) {                      // the phone's line under a game (chat Polish, P4)
      var li = c.parentNode && c.parentNode.parentNode, on = m.played[c.getAttribute("data-id")] === today, a = c.parentNode, i = a && $(".in-q-s", a);
      if (!li || !a) return;
      li.classList.toggle("is-done", on);
      if (on && !i && a) a.appendChild(icon("i-check", "in-q-s"));
      if (!on && i) i.parentNode.removeChild(i);
    });
    paintMarks(m);
    paintStreak(m);
    paintRun(m);
    fitMark();
  }
  /* the streak: shown while it is alive (today or yesterday was the last day), from 1; grey until today's first game */
  function paintStreak(m) {
    var el = $("#streak");
    if (!el) return;
    var s = m.streak, today = localDay(), alive = s.n >= 1 && (s.last === today || s.last === dayBack(1));
    el.hidden = !alive;
    if (!alive) return;
    var label = withN("streak_n", s.n);
    $(".streak-n", el).textContent = fmt(s.n);
    el.classList.toggle("is-wait", s.last !== today);
    el.setAttribute("aria-label", label);
    el.setAttribute("title", label);
  }
  /* the run: Logicers' first game (where the page has Logicers in its own language), then Yours in its order, each once; the
     link goes to the first not played today. A tap on it counts as any Play does. Held still for a moment after a tap on
     it, so the tab it opens gets the address it had when it was tapped. Daily games only (chat Beyond, 3 Dec 2026: a run is a daily
     routine): a Yours game to play any time (data-any) stays in the row and out of the run. */
  var held = false;
  /* run-next: from here */
  /* Where a game opens and which game a run goes to next (chat Inside, 27 Nov 2026; server/portal/test/test_inside.mjs runs this
     block as it stands): a game that plays inside Play opens its inside page in this tab ("#run" on the page of a run, so the bar
     there offers Next game), any other on its own site in a new tab. runNext: the run's games (id, url, inside), the days they were
     played (id -> the device's day), today, and the game now on screen (none on a language's page) -> how many were played today,
     how many there are, and the first not played today. */
  var INSIDE = /^\/[a-z]{2,3}(?:-[a-z]{4})?\/g\/[a-z0-9-]{1,64}\/play\/$/;
  function openOf(p, run) {
    return p.inside && INSIDE.test(p.inside) ? { href: p.inside + (run === false ? "" : "#run"), blank: false } : { href: p.url, blank: true };
  }
  function runNext(list, played, today, current) {
    var k = 0, next = null;
    list.forEach(function (p) { if (played[p.id] === today) k++; else if (p.id !== current && !next) next = p; });
    return { k: k, n: list.length, next: next };
  }
  /* run-next: to here */
  function openAs(a, p, run) {
    var o = openOf(p, run);
    a.setAttribute("href", o.href);
    if (o.blank) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); } else { a.removeAttribute("target"); a.removeAttribute("rel"); }
    if (p.l) a.setAttribute("data-l", p.l); else a.removeAttribute("data-l");   // a game of a language the player learns (chat Passport): its play stamps that one
  }
  function runList() {
    var out = [], seen = {}, cap = typeof D !== "undefined" ? +(D.runN || 0) || 0 : 0;
    function add(li) {                                      // the game's own address: a Yours tile keeps it (data-url); a Logicers coin is it
      var id = li && li.getAttribute("data-game"), a = li && $(".tile-a", li), u = li && (li.getAttribute("data-url") || (a && a.getAttribute("href")));
      var ins = li && li.getAttribute("data-inside") || "";    // a game that plays inside Play (chat Inside): its inside page
      if (!id || seen[id] || !(SAFE.test(u || "") || INSIDE.test(ins)) || li.hasAttribute("data-any")) return;   // a run is a daily routine: daily games only (chat Beyond)
      var p = { id: id, url: SAFE.test(u || "") ? u : "", inside: INSIDE.test(ins) ? ins : "" }, t = tileMeta(li);   // its name and coin, for the playlist (chat Playlist)
      p.name = t.name; p.kind = t.kind; p.ring = t.ring; p.pic = t.pic; p.logo = t.logo; p.line = t.line; p.page = t.page;   // and its line and its page, for today's card (chat Wall)
      seen[id] = 1; out.push(p);
    }
    /* today's run (chat Look, 12 Dec 2026; L3): the game of the day, Logicers' own first game, then Yours as before (the games that play
       inside Play first: chat Playlist); with nothing in Yours, or too little for five (chat Wall, 22 Dec 2026: the day's five are five boxes),
       today's picks: the first game that plays here of each next kind's row; D.runN in all */
    add($(".td-g"));
    add($(".row-lg:not(.row-lg-en) li.tile"));
    var lg = out.length, mine = [];
    $$("#row-mine li.tile[data-game]").forEach(add);
    mine = out.splice(lg);
    mine = mine.filter(function (p) { return p.inside; }).concat(mine.filter(function (p) { return !p.inside; }));
    out = out.concat(mine);
    if (cap ? out.length < cap : !mine.length) {
      var rows = $$(".row-kind");
      if (rows.length) rows.forEach(function (r) { add($("li.tile[data-inside]:not([data-any])", r)); });
      else $$(".row-all li.tile[data-inside]:not([data-any])").forEach(add);   // a language with few games: its one list
    }
    return cap ? out.slice(0, cap) : out;
  }
  /* a tile's name and coin as the page draws them (its name, kind, ring colour, logo): the inside page shows them in the playlist; its line
     and the address of its page for today's card */
  var PAGE_OK = /^\/[a-z]{2,3}(?:-[a-z]{4})?\/g\/[a-z0-9-]{1,64}\/$/;
  function tileMeta(li) {
    var nm = $(".tile-name", li), cls = String(li.className || ""), ring = /\bt(\d{1,2})\b/.exec(cls), kind = String(li.getAttribute("data-kind") || "");
    var img = $("img.tile-logo", li), use = $("svg.tile-logo use", li), pic = img && !img.hidden ? img.getAttribute("src") || "" : "";
    var logo = use ? String(use.getAttribute("href") || "").split("#lg-")[1] || "" : "";
    var ln = $(".gc-l", li), line = li.getAttribute("data-line") || (ln && !ln.hidden ? ln.textContent : "") || "", page = li.getAttribute("data-page") || (nm && nm.getAttribute("href")) || "";
    return { name: nm ? String(nm.textContent || "").trim().slice(0, 80) : "", kind: /^[a-z]{1,12}$/.test(kind) ? kind : "other", ring: ring ? "t" + ring[1] : "",
      line: String(line).trim().slice(0, 160), page: PAGE_OK.test(page) ? page : "",
      pic: /^\/p\/[a-z0-9-]{1,40}\/[0-9a-f]{16}\.(png|jpg|webp)$/.test(pic) ? pic : "", logo: /^[a-z0-9]{2,12}$/.test(logo) ? logo : "" };
  }
  function paintRun(m) {
    var a = $("#run"), done = $("#run-done"), sec = $("#row-mine");
    if (!a || !done || !sec || held) return;
    m = m || readMine();
    var list = learnRun(runList()), today = localDay(), r, k, next;
    list = dayRun(list, keptRun(today), m, today);
    r = runNext(list, m.played, today); k = r.k; next = r.next;
    var df = $(".run-x.dice-fin");                         // the pill's (the Today card's dice is its own: paintGoal)
    paintToday(list, m, today);
    if (list.length < 2) { a.hidden = true; done.hidden = true; if (df) df.hidden = true; return; }
    var text = k ? fmt(k) + "/" + fmt(list.length) : fmt(list.length);   // a 0 is never written
    if (list.length >= 2) put("portal.run", JSON.stringify({ lang: LANG, day: today, list: list, tm: tmOf() }));   // for the inside page's Next game
    if (next) {
      var label = (W.play || W.run) + " " + text;            // what it says: Play 2/5 (chat Stay)
      done.hidden = true; a.hidden = false; if (df) df.hidden = true;
      openAs(a, next);
      a.setAttribute("data-game", next.id);
      a.setAttribute("aria-label", label); a.setAttribute("title", label);
      $(".run-t", a).textContent = text;
    } else {
      var all = W.run_done + ", " + text;
      a.hidden = true; a.removeAttribute("href"); a.setAttribute("data-game", "");
      done.hidden = false; if (df) df.hidden = diceNone;
      done.setAttribute("aria-label", all); done.setAttribute("title", all);
      $(".run-t", done).textContent = text;
    }
  }
  /* today's run of this page as it was drawn last (portal.run), whole: each game with its name; a list's run, another day's or language's: none */
  function keptRun(today) {
    var r = readObj("portal.run"), l = r.lang === LANG && r.day === today && !r.sp && Array.isArray(r.list) ? r.list.filter(function (p) { return okP(p) && typeof p.name === "string" && p.name; }) : [], g = $(".td-g");
    return l.length > 1 && l.length === r.list.length && g && l[0].id === g.getAttribute("data-game") ? l : null;
  }
  /* the day's five stay the day's five (chat Wall): until Yours is here, the run as it was, so the card does not change twice; and once one of
     them was played, those played keep their places, then come the ones that are still in the run, then what is new in it, and at the end, up
     to five, those that left it (a game played enters Yours, and Yours takes the kinds' games' place) */
  function dayRun(list, kept, m, today) {
    if (!kept) return list;
    if (!mineGot) return kept;
    var cap = Math.max(list.length, Math.min(kept.length, +(D.runN || 0) || kept.length)), ids = function (l) { return l.map(function (p) { return p.id; }); }, now = ids(list), out, late;
    if (!kept.some(function (p) { return m.played[p.id] === today; })) return list;
    out = kept.filter(function (p) { return m.played[p.id] === today || now.indexOf(p.id) >= 0; });
    late = list.filter(function (p) { return ids(kept).indexOf(p.id) < 0; }).concat(kept.filter(function (p) { return !p.l && out.indexOf(p) < 0; }));
    return out.concat(late).slice(0, cap);
  }
  /* tomorrow's game of the day, as the page drew it for five (chat Score, S6): the sheet of the run's last game shows it too. d: the UTC
     day the page was drawn on; once that day is over, its tomorrow is today and the coin shows nowhere */
  function tmOf() {
    var c = $("#td-c"), t = c && $(".td-tm", c), img = t && $("img", t), ring = t && /\bt(\d{1,2})\b/.exec(String(t.className));
    return t ? { d: c.getAttribute("data-day"), id: t.getAttribute("data-tm"), kind: t.getAttribute("data-kind"), name: t.getAttribute("data-n"), ring: ring ? "t" + ring[1] : "", pic: img ? img.getAttribute("src") : "" } : null;
  }
  function utcDay() { return new Date().toISOString().slice(0, 10); }
  /* ---- today's card (chat Look, 12 Dec 2026, L3; since chat Wall, 22 Dec 2026; claude/play-wall-22dec.md W5) ----
     The big box is the game to play now: the first of today's run not played yet (all of them played and five not reached: the game of the
     day). Under it the run's games as small boxes, each lit once it was played today, the next one a little higher. Back from a game its big
     box drops into its small one, that lights up, and the next comes up (dayDrop). At five the card is the day's end (paintFive, dayFin).
     TD.on: the game in the big box; TD.hold: a game just played, still shown as the one to play until its box drops; TD.busy: it is dropping;
     TD.away: a game was opened from here a moment ago: the card waits for the player to come back. */
  var TD = { on: "", hold: "", busy: false, five: false, away: false };
  function dayGame(p, today, m) { return m.played[p.id] === today && p.id !== TD.hold; }
  function paintToday(list, m, today) {
    var c = $("#td-c"), g = $(".td-g"), was, first = !TD.on;
    if (!c || !g || TD.busy || TD.hold || TD.away) return;    // a box on its way: it paints the card itself when it lands
    if (first) { was = readObj("portal.now"); was = was.lang === LANG && was.day === today ? was.id : ""; TD.on = g.getAttribute("data-game"); }
    else was = TD.on;
    var fresh = !!was && m.played[was] === today && !TD.five && list.some(function (p) { return p.id === was; }) && $(".td-c:not(.is-five)") && (first || !$('#td-coins li[data-game="' + was + '"] .coin:not(.is-off)'));
    if (fresh && !STILL && c.animate) TD.hold = was;
    dayDraw(list, m, today);
    paintGoal(m);
    if (TD.hold) window.setTimeout(function () { vtThen(function () { dayDrop(list, today); }); }, first ? 420 : 60);      // a page just opened shows itself first
    else if (TD.five) dayFin(fresh);
    if (goalK(m) >= goalOf() - 1) roomSoon();
  }
  /* at five: the run's played games, then the others played today, in the order they were played; any still missing: the run's, dark */
  function dayFive(list, m, today) {
    var day = readObj("portal.day"), has = {}, out = list.filter(function (p) { return m.played[p.id] === today; });
    out.forEach(function (p) { has[p.id] = 1; });
    (day.day === today && Array.isArray(day.g) ? day.g : []).forEach(function (x) { if (x && GAME_ID.test(x.id || "") && x.name && !has[x.id] && m.played[x.id] === today) { has[x.id] = 1; out.push({ id: x.id, name: String(x.name), kind: x.kind, ring: x.ring, pic: x.pic, logo: x.logo, url: "", inside: "" }); } });
    return out.concat(list.filter(function (p) { return !has[p.id]; })).slice(0, goalOf());
  }
  /* a box's face, as pages.js cardIcon draws it: Logicers' drawing, or the letters with the picture over them */
  function dayFace(el, p) {
    var keep = $(".big-gl", el), im;
    clear(el);
    if (p.logo && /^[a-z0-9]{2,12}$/.test(p.logo)) el.appendChild(icon("lg-" + p.logo, "tile-logo tile-logo-lg"));
    else {
      el.appendChild(letterUnder(p.name, "tile-l"));
      if (p.pic && /^\/p\/[a-z0-9-]{1,40}\/[0-9a-f]{16}\.(png|jpg|webp)$/.test(p.pic)) { im = doc.createElement("img"); im.className = "tile-logo ov"; im.setAttribute("alt", ""); im.width = im.height = 52; im.setAttribute("src", p.pic); if (im.complete && im.naturalWidth) picIn(im); el.appendChild(im); }
    }
    if (keep) el.appendChild(keep);
  }
  function dayDraw(list, m, today) {
    var c = $("#td-c"), ol = $("#td-coins"), g = $(".td-g"), full = goalFull(m) && !TD.hold, now = null;
    var boxes = full ? dayFive(list, m, today) : list, own = g.getAttribute("data-game"), rest = boxes.filter(function (p) { return p.id !== own; }), ids = rest.map(function (p) { return p.id; }).join(",");
    list.forEach(function (p) { if (!now && !dayGame(p, today, m)) now = p; });
    now = now || list[0];
    if (ol.getAttribute("data-ids") !== ids) {
      $$("li", ol).forEach(function (li) { if (li !== g) ol.removeChild(li); });
      rest.forEach(function (p) {
        var li = doc.createElement("li"), a = doc.createElement(p.url || p.inside ? "a" : "span"), nm = doc.createElement("span");
        li.className = "tile td-coin " + (/^t\d{1,2}$/.test(p.ring || "") ? p.ring : ringOf(p.id)) + (p.logo ? " tile-lg" : "");
        li.setAttribute("data-game", p.id); li.setAttribute("data-kind", p.kind || "other"); if (p.line) li.setAttribute("data-line", p.line); if (p.page) li.setAttribute("data-page", p.page);
        a.className = "td-coin-a coin is-off"; dayFace(a, p); a.setAttribute("title", p.name);
        if (a.tagName === "A") { openAs(a, p); a.setAttribute("data-hit", ""); a.setAttribute("aria-label", (W.play || "") + " " + p.name); }
        nm.className = "tile-name"; nm.hidden = true; nm.textContent = p.name;
        if (p.l) { a.appendChild(langChip(p.l)); a.setAttribute("aria-label", (W.play || "") + " " + p.name + ", " + (p.ln || p.l)); }
        li.appendChild(a); li.appendChild(nm); ol.appendChild(li);
      });
      ol.setAttribute("data-ids", ids);
    }
    g.hidden = !boxes.some(function (p) { return p.id === own; });      // five others were played: the day's game waits beside Share
    $$("li", ol).forEach(function (li) {
      var x = $(".coin", li), id = li.getAttribute("data-game"), on = dayGame({ id: id }, today, m);
      x.classList.toggle("is-off", !on); x.classList.toggle("is-now", !full && id === now.id);
    });
    if (ol.parentNode) ol.parentNode.hidden = boxes.length < 2 && !(LANG === homeLang() && readLearn().l.length);      // a run of one game is the card itself: no line under it (a learner's waits for its game, so nothing moves when it comes: chat Passport)
    TD.five = full;
    dayBig(now);
    put("portal.now", JSON.stringify({ lang: LANG, day: today, id: full || dayGame(now, today, m) ? "" : now.id }));   // to know, on the way back, which box was the big one
  }
  function dayBig(p) {
    var c = $("#td-c"), box = $(".td-i", c), a = $(".td-n-a", c), l = $(".td-l", c), go = $("#td-play"), save = $(".td-save", c), page = p.page || (INSIDE.test(p.inside || "") && !/\/g\/lg-/.test(p.inside) ? p.inside.replace(/play\/$/, "") : "");
    if (TD.on === p.id && c.getAttribute("data-on") === p.id) return;
    c.className = c.className.replace(/\bt\d{1,2}\b/, /^t\d{1,2}$/.test(p.ring || "") ? p.ring : ringOf(p.id));
    if (TD.on !== p.id || c.hasAttribute("data-on")) {        // as the page came it is there already
      dayFace(box, p); dayFace($(".big-m .coin", c), p);
      a.textContent = p.name; l.textContent = p.line || ""; l.hidden = !p.line;
      [box, a].forEach(function (x) {                         // to the game's page; one with none (Logicers' own) plays
        if (page) { x.setAttribute("href", page); ["target", "rel", "data-hit", "data-game"].forEach(function (k) { x.removeAttribute(k); }); }
        else { openAs(x, p); x.setAttribute("data-hit", ""); x.setAttribute("data-game", p.id); }
      });
      openAs(go, p); go.setAttribute("data-game", p.id);
      var gi = $("svg.ico", go); if (gi) go.replaceChild(icon(openOf(p).blank ? "i-out" : "i-play"), gi);
      save.setAttribute("data-star", p.id); save.setAttribute("aria-pressed", readMine().star.indexOf(p.id) >= 0 ? "true" : "false");
      save.hidden = !!p.l;                                    // a learned language's game is not one of this language's Yours
    }
    $(".td-n", c).classList.toggle("is-long", p.name.length > 18);
    TD.on = p.id; c.setAttribute("data-on", p.id);
  }
  /* the box drops into its place in the line and lights up; the next one comes up out of the line, or, after the fifth, the room is lit */
  function dayDrop(list, today) {
    var c = $("#td-c"), id = TD.hold, li = $('#td-coins li[data-game="' + id + '"]'), small = li && $(".coin", li), box = $(".big-b", c), b = $(".td-b", c), mir = $(".big-m", c), moves = [];
    var end = function () {
      var m = readMine(), next, from, r, s;
      TD.hold = ""; TD.busy = false;
      moves.forEach(function (x) { x.cancel(); });
      dayDraw(list, m, today); paintGoal(m);
      c.classList.remove("is-dim");
      if (TD.five) { dayFin(true); return; }
      next = $("#td-coins .is-now");
      if (!next || !small) return;
      from = next.getBoundingClientRect(); r = box.getBoundingClientRect(); s = from.width / r.width;
      box.animate([{ transform: "translate(" + (from.left + from.width / 2 - r.left - r.width / 2) + "px," + (from.top + from.height / 2 - r.top - r.height / 2) + "px) scale(" + s + ")" }, { transform: "none" }], { duration: 460, easing: "cubic-bezier(.2,.8,.2,1)" });
      mir.animate([{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: 1 }], 620);
      b.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: 120, fill: "backwards", easing: "cubic-bezier(.2,.7,.2,1)" });
    };
    if (!small || !small.getClientRects().length || doc.visibilityState === "hidden") { end(); return; }
    TD.busy = true;
    c.classList.add("is-dim");
    var f = box.getBoundingClientRect(), t = small.getBoundingClientRect();
    moves = [box.animate([{ transform: "none" }, { transform: "translate(" + (t.left + t.width / 2 - f.left - f.width / 2) + "px," + (t.top + t.height / 2 - f.top - f.height / 2) + "px) scale(" + t.width / f.width + ")" }], { duration: 340, easing: "cubic-bezier(.5,0,.3,1)", fill: "forwards" }),
      b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" }), mir.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" })];
    moves[0].onfinish = end;
  }
  /* the five are done (dayFin): once a day waves of the five colours run over the room, the five hop and the words come; later that day the
     room stands lit and still. The room is wall.js, asked for once four are played (roomSoon). It has the games of this page: the pictures the
     page has loaded already, the kinds' signs for the rest, so nothing more is asked for */
  var ROOM = null, roomAsk = null, ROOM_KINDS = ["words", "knowledge", "maps", "numbers", "screen", "sport", "music", "other"];
  function roomGames() {
    var seen = {}, out = [];
    $$("#td-coins li.tile, .main .tiles > .gc[data-game]").forEach(function (li) {
      var id = li.getAttribute("data-game"), t, img;
      if (!id || seen[id]) return;
      seen[id] = 1; t = tileMeta(li); img = $("img.tile-logo", li);
      out.push({ name: t.name, c: +((t.ring || ringOf(id)).slice(1)), k: ROOM_KINDS.indexOf(t.kind) + 1 || 8, pic: img && img.complete && img.naturalWidth ? img : null });
    });
    return out.filter(function (g) { return g.pic; }).concat(out.filter(function (g) { return !g.pic; })).slice(0, 72);
  }
  function room() {                                         // the living room behind the words, once: wall.js, or null where it cannot be
    var R = D.room || {};
    if (roomAsk) return roomAsk;
    roomAsk = new Promise(function (ok, no) {
      if (window.WallUI) { ok(); return; }
      if (!/^\/a\/wall\.js\?v=[0-9a-f]{10}$/.test(R.js || "")) { no(new Error("no room here")); return; }
      var js = doc.createElement("script"); js.src = R.js; js.async = true; js.onload = ok; js.onerror = no; doc.head.appendChild(js);
    }).then(function () {
      var games = roomGames(), w = games.length ? window.WallUI.day($(".td-w"), { games: games, signs: { src: R.src, n: R.n } }) : null;
      if (!w || !w.live) return null;
      ROOM = w;
      return w.load(12).then(function () { return w; });
    }).catch(function () { return null; });
    return roomAsk;
  }
  var roomWait = false;
  function roomSoon() {                                     // in the browser's next quiet time
    if (roomWait) return;
    roomWait = true;
    var go = function () { room(); };
    window.setTimeout(function () { if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 1500 }); else go(); }, 300);
  }
  function dayFin(show) {
    var c = $("#td-c"), day = localDay(), five = $$("#td-coins li:not([hidden]) .coin");
    if (!c || c.classList.contains("is-room")) return;
    show = show && !STILL && get("portal.fin") !== day && !!c.animate;
    if (show) {
      put("portal.fin", day);
      five.forEach(function (x, i) { x.animate([{ transform: "none" }, { transform: "translateY(-26px) scale(1.34)", offset: .42 }, { transform: "translateY(-4px) scale(1.12)" }], { duration: 620, delay: i * 80, easing: "cubic-bezier(.3,.6,.3,1)", fill: "backwards" }); });
      $$("#td-five > *").forEach(function (e, i) { e.animate([{ opacity: 0, transform: "translateY(18px) scale(" + (i ? 1 : .9) + ")" }, { opacity: 1, transform: "none" }], { duration: 460, delay: 200 + i * 100, fill: "backwards", easing: "cubic-bezier(.2,.8,.2,1)" }); });
    }
    room().then(function (w) {
      if (!w || !TD.five) return;                             // no room: the picture of it stays behind the words
      w.boxes.forEach(function (b) { b.amp = show ? 0 : 1; });
      w.size(); w.draw(); c.classList.add("is-room");
      if (show) w.cheer($$("#td-coins li:not([hidden])").map(function (li) { return +(/\bt(\d{1,2})\b/.exec(li.className) || [0, 8])[1]; }), [c.clientWidth / 2, c.clientHeight * .46]);
    });
  }
  /* a day and the time left in the page's language (chat Fix, 14 Dec 2026, F3; the Worker's intlKnows is the same test): where the device's
     Intl does not know the language it answers in English, in the device's own language or with a raw pattern ("M12 14"), so it is asked
     once: a day is then written in digits, in the language's order (D.dp), and the time left as a clock, 4:22 */
  var DAY_O = { day: "numeric", month: "short", timeZone: "UTC" }, daysOk = null, unitsOk = null;
  function daysKnown(tag) {
    if (daysOk !== null) return daysOk;
    if (LANG === "en") return (daysOk = true);
    try {
      var f = new Intl.DateTimeFormat(tag, DAY_O), en = new Intl.DateTimeFormat("en", DAY_O), raw = false, own = false;
      for (var i = 0; i < 12; i++) { var t = Date.UTC(2026, i, 14), s = f.format(t); if (/M\d/.test(s)) raw = true; if (s !== en.format(t)) own = true; }
      daysOk = Intl.DateTimeFormat.supportedLocalesOf([tag]).length > 0 && own && !raw;
    } catch (e) { daysOk = false; }
    return daysOk;
  }
  function dayText(when, tag) {
    if (daysKnown(tag)) { try { return new Intl.DateTimeFormat(tag, DAY_O).format(when); } catch (e) { /* digits */ } }
    return String(D.dp || "d/m").replace(/[dm]/g, function (c) { return fmt(c === "d" ? when.getUTCDate() : when.getUTCMonth() + 1); });
  }
  function daysText(a, b, tag) {                            // the days from a to b, "16–22 Dec" (pages.js daysText)
    var x = new Date(a + "T12:00:00Z"), y = new Date(b + "T12:00:00Z");
    if (daysKnown(tag) && String(a).slice(0, 4) === String(b).slice(0, 4)) { try { return new Intl.DateTimeFormat(tag, DAY_O).formatRange(x, y); } catch (e) { /* the two days */ } }
    return dayText(x, tag) + " – " + dayText(y, tag);                 // also over the turn of the year, where Intl would write both years
  }
  function unitsKnown(tag) {
    if (unitsOk !== null) return unitsOk;
    try {
      var say = function (l, n, u) { return new Intl.NumberFormat(l, { style: "unit", unit: u, unitDisplay: "narrow", numberingSystem: "latn" }).format(n); };
      unitsOk = LANG === "en" ? !!say("en", 4, "hour")
        : Intl.NumberFormat.supportedLocalesOf([tag]).length > 0 && !(say(tag, 4, "hour") === say("en", 4, "hour") && say(tag, 22, "minute") === say("en", 22, "minute"));
    } catch (e) { unitsOk = false; }
    return unitsOk;
  }
  function two(n) { try { return new Intl.NumberFormat(D.nt || TAG, { minimumIntegerDigits: 2 }).format(n); } catch (e) { return (n < 10 ? "0" : "") + n; } }
  /* the time left to the next UTC day, when the next game of the day comes */
  function leftText(tag) {
    var now = new Date(), left = Math.max(0, Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1) - now.getTime()), h = Math.floor(left / 36e5), mn = Math.floor(left % 36e5 / 6e4);
    var unit = function (n, u) { return new Intl.NumberFormat(tag, { style: "unit", unit: u, unitDisplay: "narrow" }).format(n); };
    return unitsKnown(tag) ? (h ? unit(h, "hour") + " " : "") + unit(mn, "minute") : fmt(h) + ":" + two(mn);
  }
  /* at five, All played today is whole in every language: a step smaller where one of its words would be cut (Tamil on a 320 px phone) */
  function fitFive() {
    var e = $(".td-c.is-five .td-done-t"), steps = ["td-fit", "td-fit2", "td-fit3"];
    if (!e) return;
    steps.forEach(function (x) { e.classList.remove(x); });
    for (var i = 0; i < steps.length && e.scrollWidth > e.clientWidth; i++) { if (i) e.classList.remove(steps[i - 1]); e.classList.add(steps[i]); }
  }
  /* the Today card's head: "today" and the date in the page's language (Intl, on this device), and the time left; at five the time
     stands beside Tomorrow instead (chat Score, S6) */
  function paintTodayTime() {
    var c = $("#td-c");
    if (!c) return;
    var tag = c.getAttribute("data-tag") || "en", now = new Date(), day = now.toISOString().slice(0, 10), t = $(".td-left-t", c), n = $(".td-next-t", c), tm = $(".td-tm", c);
    if (day !== c.getAttribute("data-day")) { $(".td-date", c).textContent = dayText(now, tag); if (tm) tm.hidden = true; }   // a page from yesterday's cache: its date as the device has it; the game stays
    var left = leftText(tag);
    if (t) t.textContent = left;
    if (n) n.textContent = left;
  }
  /* the fixed Play shows only while the Today card is out of view */
  function watchToday() {
    var c = $("#td-c");
    if (!c) return;
    paintTodayTime();
    window.setInterval(paintTodayTime, 30000);
    if (!window.IntersectionObserver) { doc.body.classList.add("today-off"); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { doc.body.classList.toggle("today-off", !e.isIntersecting); }); }, { threshold: 0 }).observe(c);
  }
  /* the inside page's Next game (chat Inside, 27 Nov 2026): only in a run (the page's address ends in #run, which the run's link and
     this one add); the next game of today's run that this device has not played today, from portal.run (kept by the language's
     page whenever it draws the run: { lang, day, list: [{ id, url, inside }] }); it opens inside in this tab where it can, else
     on its own site in a new tab. A tap counts as any Play does. Without a run for this language and day: no link. */
  function okP(p) { return p && GAME_ID.test(p.id || "") && (SAFE.test(p.url || "") || INSIDE.test(p.inside || "")); }
  /* the next game's coin in the button (chat Stay): the button says where it goes */
  function runCoin(x, p) {
    var c = $(".run-c", x);
    if (c) c.parentNode.removeChild(c);
    x.classList.toggle("has-c", !!p);
    if (!p) return;
    c = spCoin({ id: p.id, kind: p.kind, ring: p.ring, pic: p.pic, logo: p.logo, name: p.name });
    c.classList.add("run-c"); c.setAttribute("aria-hidden", "true");
    x.insertBefore(c, x.firstChild);
  }
  /* the thumb's Play on a kind's, a topic's and a game's page (chat Stay, S7): today's run as the language's page kept it */
  function paintFix() {
    var a = $("#run-f");
    if (!a || held) return;
    var r = null;
    try { r = JSON.parse(get("portal.run") || "null"); } catch (e) { r = null; }
    var list = r && r.lang === LANG && r.day === localDay() && Array.isArray(r.list) && !r.sp ? r.list.filter(okP) : [];
    var x = runNext(list, readMine().played, localDay(), D.game);
    if (list.length < 2 || !x.next) { a.hidden = true; a.removeAttribute("href"); return; }
    var text = x.k ? fmt(x.k) + "/" + fmt(list.length) : fmt(list.length), label = (W.play || W.run) + " " + text;
    openAs(a, x.next);
    a.setAttribute("data-game", x.next.id); a.setAttribute("aria-label", label); a.setAttribute("title", label);
    $(".run-t", a).textContent = text;
    a.hidden = false;
  }
  function paintInside() {
    paintFix();
    paintGoal();
    var a = $("#run");
    if (PAGE !== "inside" || !a || held) return;
    var r = null;
    try { r = JSON.parse(get("portal.run") || "null"); } catch (e) { r = null; }
    var lst = r && typeof r.sp === "string" && SP_CODE.test(r.sp);   // a list's run (chat Look): any language, its back button to the list
    var lrn = r && !lst ? learnedIn(r) : null;                  // the home page's run, this game of a language the player learns (chat Passport): the way back is the home page
    var show = /^#run$/.test(window.location.hash) && r && ((r.lang === LANG || lst) || lrn) && r.day === localDay() && Array.isArray(r.list);
    var back = $(".in-bar .back"), run = r;
    if (show && lrn && back) { back.setAttribute("href", "/" + r.lang + "/"); back.setAttribute("aria-label", lrn.h.nm.join(" ").trim()); }
    if (show && lst && back) { back.setAttribute("href", "/s/" + r.sp + "/"); if (typeof r.name === "string" && r.name.trim()) back.setAttribute("aria-label", r.name.slice(0, 40)); }
    var list = show ? r.list.filter(okP) : [];
    var go = [a, $("#run-q"), $("#run-s")].filter(Boolean), fin = $$(".in-fin");   // Next game: in the bar, and at the end of the playlist's (or More's) line on a phone
    /* no run (chat Stay, 9 Dec 2026, S1): Next game all the same, to the rail's next game that plays here and is not played today; no
       count, and no #run on its address, so the page it opens does the same: there is always a next game */
    if (!show) {
      var own = [{ id: D.game }];
      $$(".in-more li.tile[data-inside]").forEach(function (li) {
        var id = li.getAttribute("data-game"), ins = li.getAttribute("data-inside"), t = tileMeta(li);
        if (GAME_ID.test(id || "") && INSIDE.test(ins || "") && id !== D.game) own.push({ id: id, url: "", inside: ins, name: t.name, kind: t.kind, ring: t.ring, pic: t.pic, logo: t.logo });
      });
      var mo = readMine(), nx = runNext(own, mo.played, localDay(), D.game).next;
      paintQueue(null, [], mo, localDay(), "");
      fin.forEach(function (x) { x.hidden = !!nx || own.length < 2; x.setAttribute("aria-label", W.run_done); x.setAttribute("title", W.run_done); });
      go.forEach(function (x) {
        if (!nx) { x.hidden = true; x.removeAttribute("href"); x.setAttribute("data-game", ""); runCoin(x, null); return; }
        openAs(x, nx, false); runCoin(x, nx);
        x.setAttribute("data-game", nx.id); x.setAttribute("aria-label", W.run + ", " + nx.name); x.setAttribute("title", W.run + ", " + nx.name);
        $(".run-t", x).textContent = ""; x.hidden = false;
      });
      if (nx) readySoon();
      return;
    }
    var m = readMine(), today = localDay(), r = runNext(list, m.played, today, D.game), k = r.k, next = r.next;
    var text = k ? fmt(k) + "/" + fmt(list.length) : fmt(list.length), label = W.run + ", " + text, all = W.run_done + ", " + text;
    paintQueue(lst ? run : null, list, m, today, text);
    if (lrn && $("#in-q .in-q-to")) { $("#in-q .in-q-to").setAttribute("href", "/" + run.lang + "/"); $("#in-q .in-q-name").textContent = lrn.h.nm.join(" ").trim(); }
    fin.forEach(function (x) { x.hidden = !!next || list.length < 2; x.setAttribute("aria-label", all); x.setAttribute("title", all); });
    if (!next || list.length < 2) { go.forEach(function (x) { x.hidden = true; x.removeAttribute("href"); x.setAttribute("data-game", ""); runCoin(x, null); }); if (list.length >= 2) readySoon(); return; }   // at the end All played today asks to be tapped (chat Score)
    go.forEach(function (x) {
      openAs(x, next); runCoin(x, next);
      x.setAttribute("data-game", next.id); x.setAttribute("aria-label", label); x.setAttribute("title", label);
      $(".run-t", x).textContent = text;
      x.hidden = false;
    });
    readySoon();
  }
  /* the playlist beside the game (chat Playlist, 8 Dec 2026; Khayyam: "when we play one, other games can be shown on the side of
     window + when one game is done they are shown the Next game button"): in a run, its games in the run's order, each with its coin
     and its name; the game on screen is marked (and is no link), a game played today has a tick, one that opens on its own site an
     arrow. A tap plays it as Play does (inside, in this tab, with #run; else its own site in a new tab) and counts. On a computer
     (1100 px and wider) a column beside the game in the place of More, headed by the list's name (Yours on a language's run), a link
     back to it; narrower, one line of coins under the game, Next game at its end, where the thumb is. Drawn again only when it changed. */
  var queueKey = "";
  function paintQueue(run, list, m, today, text) {
    var q = $("#in-q"), ol = q && $(".in-q-l", q), box = $(".in");
    if (!q || !ol) return;
    var on = list.length >= 2;
    q.hidden = !on;
    if (box) box.classList.toggle("has-q", on);
    var to = $(".in-q-to", q), nm = $(".in-q-name", q), n = $(".in-q-n", q);
    if (n) n.textContent = on ? text : "";
    if (run && to && nm && typeof run.name === "string" && run.name.trim()) { to.setAttribute("href", "/s/" + run.sp + "/"); nm.textContent = run.name.trim().slice(0, 40); }
    var key = on ? list.map(function (p) { return p.id + (p.id === D.game ? "*" : "") + (m.played[p.id] === today ? "+" : ""); }).join(",") : "";
    if (key === queueKey) return;
    queueKey = key;
    clear(ol);
    if (!on) return;
    var now = null;
    list.forEach(function (p) {
      var li = doc.createElement("li"), cur = p.id === D.game, done = m.played[p.id] === today, out = !(p.inside && INSIDE.test(p.inside));
      var name = typeof p.name === "string" && p.name.trim() ? p.name.trim().slice(0, 80) : hostOf(p.url);
      var a = doc.createElement(cur ? "span" : "a"), t = doc.createElement("span");
      li.className = "in-q-i" + (cur ? " is-now" : "") + (done ? " is-done" : "") + (out ? " is-out" : "");
      a.className = "in-q-a";
      if (cur) a.setAttribute("aria-current", "true");
      else { openAs(a, p); a.setAttribute("data-hit", ""); a.setAttribute("data-game", p.id); }
      a.setAttribute("title", name);
      var c = spCoin({ id: p.id, kind: p.kind, ring: p.ring, pic: p.pic, logo: p.logo, name: p.name });
      c.classList.add("in-q-c"); c.setAttribute("aria-hidden", "true");
      t.className = "in-q-t"; t.setAttribute("dir", "auto"); t.textContent = name;
      a.appendChild(c); a.appendChild(t);
      if (p.l) a.appendChild(langChip(p.l));                // of a language the player learns (chat Passport)
      if (done || (out && !cur)) a.appendChild(icon(done ? "i-check" : "i-out", "in-q-s"));
      li.appendChild(a); ol.appendChild(li);
      if (cur) now = li;
    });
    if (now && now.scrollIntoView) { try { now.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e) { /* an old browser: it stays at the start */ } }
  }
  /* the run kept is another language's (the home page's) and holds this inside page's game as one of a language the player learns (chat
     Passport, P2) -> that entry, with what the home page wrote in it (h: homeOf), else null */
  function learnedIn(r) {
    var p = r && r.lang !== LANG && LANG_OK.test(r.lang || "") && Array.isArray(r.list) ? r.list.filter(function (x) { return x && x.id === D.game && x.l === LANG && x.h && Array.isArray(x.h.nm); })[0] : null;
    return p || null;
  }
  function hostOf(u) { var h = /^https:\/\/([^\/?#:]+)/i.exec(u || ""); return h ? h[1].replace(/^www\./, "") : ""; }
  /* Next game asks to be tapped (chat Playlist): Play cannot see inside another site's game, so it cannot know the moment one ends;
     after a minute on the page the button pulses three times, then again every minute (still, with a ring, where motion is off) */
  var readyT = 0;
  function readySoon() {
    if (readyT) return;
    readyT = window.setTimeout(function pulse() {
      [$("#run"), $("#run-q"), $("#run-s")].concat($$(".in-fin")).forEach(function (x) { if (!x) return; x.classList.remove("is-ready"); void x.offsetWidth; x.classList.add("is-ready"); });
      readyT = window.setTimeout(pulse, 60000);
    }, 60000);
  }
  /* the inside page's card shows the game's coin until the game has drawn itself (chat Frame, 27 Nov 2026): it goes on the frame's
     load; a frame that loaded before this script ran is known by the browser's timing of it (an iframe's entry is written at its
     load); and after 12 s at most */
  function waitInside() {
    var c = $(".in-card"), f = c && $(".in-frame", c);
    if (PAGE !== "inside" || !c || !f) return;
    var drawn = false, stuck = $(".in-stuck", c), out = $(".in-open");
    var on = function (x) {
      if (x === true || (x && x.type === "load")) {               // drawn: its load, or the browser's timing of it (not the 12 s)
        drawn = true;
        if (stuck) stuck.hidden = true;
        c.classList.remove("is-stuck"); if (out) out.classList.remove("is-stuck");
      }
      c.classList.add("is-on");
    };
    f.addEventListener("load", on);
    var src = f.getAttribute("src") || "";
    try {
      if (window.performance && performance.getEntriesByType && performance.getEntriesByType("resource").some(function (e) { return e.initiatorType === "iframe" && e.name.indexOf(src) === 0; })) on(true);
    } catch (e) { /* no timing: the load or the 12 s */ }
    /* a game that does not draw (chat Polish, P3): no load 10 s after the page opened: the bar's arrow pulses and the card shows a
       large arrow, "Open its own site"; a load after that takes them away */
    window.setTimeout(function () {
      if (drawn) return;
      on(); c.classList.add("is-stuck");
      if (stuck) stuck.hidden = false;
      if (out) out.classList.add("is-stuck");
    }, 10000);
    window.setTimeout(on, 12000);
  }
  /* "Doesn't work" from the inside bar (chat Polish, P2): one tap, no menu, then "Thanks. We'll look." for a moment */
  function sendBroken(b) {
    if (b.getAttribute("aria-disabled") === "true") return;
    b.setAttribute("aria-disabled", "true"); b.setAttribute("aria-busy", "true");
    post("/api/report", { game: b.getAttribute("data-broken"), reason: "broken", browser: deviceId() })
      .then(function (j) {
        b.removeAttribute("aria-busy");
        if (!(j && (j.ok || j.e === "nogame"))) { b.removeAttribute("aria-disabled"); return; }
        b.classList.add("is-sent");
        var p = $(".in-thanks");
        if (p) { p.hidden = false; window.setTimeout(function () { p.hidden = true; }, 4000); }
      })
      .catch(function () { b.removeAttribute("aria-busy"); b.removeAttribute("aria-disabled"); });
  }
  /* the dice: the language's games (id and address) are fetched once, and the link is given a random one it can open at once
     (a tap is a real link in a new tab: no script between the tap and the page). Games played today are left out unless
     they are all played, and so is the last one picked. */
  var diceList = null, diceAt = 0, diceLast = "", diceNone = false;   // diceNone: fewer than two daily games here, so no Random game anywhere on the page
  function diceInit() {
    var els = $$("[data-dice]"), a = { set hidden(v) { els.forEach(function (x) { x.hidden = v; }); } };   // chat Stay: every Random game of the page
    if (!els.length || (PAGE !== "lang" && PAGE !== "inside") || !window.fetch) return;
    els.forEach(function (x) { if (!x.classList.contains("dice-fin")) x.hidden = false; if (!x.getAttribute("href")) x.setAttribute("aria-disabled", "true"); });   // in its place from the start; it gets its address with the list (beside All played: only then)
    fitDice();
    diceAt = Date.now();
    window.fetch("/api/" + encodeURIComponent(LANG) + "/dice", { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.ok || !Array.isArray(j.games)) return;
        diceList = j.games.filter(function (p) { return Array.isArray(p) && GAME_ID.test(p[0] || "") && SAFE.test(p[1] || ""); });
        if (diceList.length < 2) { a.hidden = true; diceNone = true; diceList = null; return; }
        fitDice();
        pickDice();
      })
      .catch(function () { a.hidden = true; diceNone = true; });
  }
  function pickDice() {
    var els = $$("[data-dice]");
    if (!els.length || !diceList || held) return;
    var m = readMine(), today = localDay(), ok = function (p) { return p[0] !== diceLast && p[0] !== D.game; };
    var pool = diceList.filter(function (p) { return ok(p) && m.played[p[0]] !== today; });
    if (!pool.length) pool = diceList.filter(ok);
    var ins = pool.filter(function (p) { return p[2]; });
    if (ins.length) pool = ins;                              // the games that play here first (chat Stay: players stay in Play)
    if (!pool.length) return;
    var p = pool[Math.floor(Math.random() * pool.length)];
    els.forEach(function (a) {
      openAs(a, { url: p[1], inside: p[2] || "" }, false);      // a third entry: the game plays inside Play (chat Inside)
      a.setAttribute("data-game", p[0]); a.removeAttribute("aria-disabled");
    });
  }
  function paintMarks(m) {                                  // a Yours tile: a tick if played today, the Save mark if saved, else today's number
    var today = localDay();
    $$("li.tile-mine").forEach(function (li) {
      var id = li.getAttribute("data-game"), n = $(".tile-n", li), mark = m.played[id] === today ? "i-check" : m.star.indexOf(id) >= 0 ? "i-star" : "";
      if (!n) return;
      if (mark) {
        if (n.getAttribute("data-mark") !== mark) { clear(n); n.appendChild(icon(mark, mark === "i-star" ? "is-on" : "")); n.setAttribute("data-mark", mark); n.classList.remove("n5", "n6", "n7"); }
        li.classList.remove("is-0");
      } else if (n.hasAttribute("data-mark")) {
        n.removeAttribute("data-mark"); clear(n); setNum(n, +(n.getAttribute("data-today") || 0));
      }
    });
  }
  function yoursIds(m) {
    var week = localDay(Date.now() - 6 * 864e5), ids = m.star.slice();
    var played = Object.keys(m.played).filter(function (id) { return m.played[id] >= week && ids.indexOf(id) < 0; })
      .sort(function (a, b) { return m.played[a] < m.played[b] ? 1 : m.played[a] > m.played[b] ? -1 : 0; });
    return ids.concat(played).slice(0, 60);
  }
  /* one tile from the template, for a game as /api/<lang>/games gives it: the coin and the name under it (the same link, out of
     the tab order) open the game's page in this tab and count nothing (Khayyam, 22 Nov 2026). A Logicers game has no page
     here: its coin opens the game in a new tab and counts. The tile keeps the game's own address (data-url) for My run. */
  var SAFE = /^https:\/\//i;
  /* Logicers' own game inside Play, on this page's language (chat Stay, D1; the Worker's lgInside) */
  function lgPath(id) { var k = /^lg-([a-z0-9]+)-[a-z]{2,3}(?:-[a-z]{4})?$/.exec(id || ""); return k ? "/" + LANG + "/g/lg-" + k[1] + "/play/" : ""; }
  /* one card from the template (chat Look, 12 Dec 2026; the Worker's tile): the icon and the name open the game's page in this tab and
     count nothing; the round button plays (▶, its inside page) or opens its own site (↗, a new tab) and counts. A Logicers game has no
     page here: its icon and name play too. In Yours (mine) the card is its icon alone, a coin, and the icon is its link. */
  function build(g, mine) {
    var tpl = $("#tpl-tile");
    if (!tpl || !tpl.content || ((g.logicers || !g.slug || g.url) && !SAFE.test(g.url || ""))) return null;   // the search names a maker's game by its page alone (no url)
    var li = tpl.content.firstElementChild.cloneNode(true), a = $(".tile-a", li), nm = $(".tile-name", li), go = $(".gc-go", li);
    var cls = ["tile", /^t\d{1,2}$/.test(g.ring) ? g.ring : "t8"];
    if (g.logicers) cls.push("tile-lg");
    else { if (g.new) cls.push("tile-new"); if (g.sold && !mine) cls.push("tile-sold"); }
    if (mine) cls.push("tile-mine");
    cls.push("gc");
    li.className = cls.join(" ");
    li.setAttribute("data-game", g.id);
    li.setAttribute("data-kind", g.kind);
    if (g.url) li.setAttribute("data-url", g.url);
    var lgIn = g.logicers ? lgPath(g.id) : "", ins = lgIn || (g.inside && INSIDE.test(g.inside) ? g.inside : "");
    if (lgIn) li.setAttribute("data-inside", lgIn);
    else if (g.inside && INSIDE.test(g.inside)) li.setAttribute("data-inside", g.inside);   // for My run (chat Inside)
    if (g.daily === 0) li.setAttribute("data-any", "");    // a game to play any time: My run leaves it out (chat Beyond)
    var page = "/" + (g.lang || LANG) + "/g/" + encodeURIComponent(g.slug) + "/";
    a.setAttribute("href", g.logicers ? lgIn || g.url : page);
    nm.setAttribute("href", g.logicers ? lgIn || g.url : page);
    if (g.logicers) {
      [a, nm].forEach(function (x) { if (!lgIn) { x.setAttribute("target", "_blank"); x.setAttribute("rel", "noopener"); } x.setAttribute("data-hit", ""); });
    }
    if (mine) { a.removeAttribute("tabindex"); a.removeAttribute("aria-hidden"); a.setAttribute("aria-label", g.name); a.setAttribute("title", g.name); }
    $(".gc-new", li).hidden = !(g.new && !g.logicers);
    var gr = $(".gc-rate", li);                               // the average where it shows (chat Hooks), never the number of ratings
    if (gr) { if (typeof g.rate === "number" && g.rate >= 1 && g.rate <= 5 && !g.logicers) { $(".gc-rate-v", gr).textContent = rateFmt(g.rate); gr.hidden = false; } else gr.parentNode.removeChild(gr); }
    var bk = $(".gc-back", li), mi = $(".gc-mins", li), nums = $(".gc-nums", li);   // who comes back (%) and its minutes, once known (chat Fix)
    if (bk) { if (typeof g.back === "number" && g.back >= 20 && g.back <= 100) { var bt = (W.back || "{p}").replace("{p}", pct(g.back)); $(".gc-back-v", bk).textContent = pct(g.back); bk.setAttribute("aria-label", bt); bk.setAttribute("title", bt); bk.hidden = false; } else bk.parentNode.removeChild(bk); }
    if (mi) { if (g.mins >= 1) { mi.textContent = minsText(g.mins); mi.hidden = false; } else mi.parentNode.removeChild(mi); }
    if (nums && !nums.firstElementChild) nums.parentNode.removeChild(nums);
    $(".gc-en", li).hidden = !g.en;
    if (g.crown && !g.logicers) { li.classList.add("tile-crown"); $(".gc-crown", li).hidden = false; }
    var ln = $(".gc-l", li);
    if (g.line && typeof g.line === "string") { ln.textContent = g.line; ln.hidden = false; } else ln.parentNode.removeChild(ln);
    var tl = $(".tile-l", li); if (tl) tl.textContent = letters(g.name);        // its letters (chat Polish, P4), where it has no picture
    /* the picture: a maker's logo or the game's own icon from our own /p/, or the drawing of one of Logicers' games */
    var img = $("img.tile-logo", li), lgo = $("svg.tile-logo", li);
    var drop = function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); };
    if (g.logo && /^[a-z0-9]{2,12}$/.test(g.logo)) { $("use", lgo).setAttribute("href", SPRITE + "#lg-" + g.logo); lgo.removeAttribute("hidden"); drop(img); }   // an svg has no .hidden to set
    else if (g.pic && /^\/p\/[a-z0-9-]{1,40}\/[0-9a-f]{16}\.(png|jpg|webp)$/.test(g.pic)) { img.setAttribute("src", g.pic); img.hidden = false; drop(lgo); }
    else { drop(img); drop(lgo); }
    if (lgo.parentNode) drop($(".tile-l", li));                 // a picture keeps its letters under it (chat Fix, F1)
    nm.textContent = g.name;
    if (g.en) nm.setAttribute("lang", "en");
    /* the button: ▶ plays inside, ↗ opens its own site; a game the search knows by its page alone (no address) has none */
    var pw = go.getAttribute("data-play") || W.play || "", ow = go.getAttribute("data-out") || "";
    go.removeAttribute("data-play"); go.removeAttribute("data-out");
    if (ins) { go.setAttribute("href", ins); go.setAttribute("aria-label", pw + " " + g.name); go.setAttribute("title", pw); drop($(".gc-go-o", go)); }
    else if (SAFE.test(g.url || "")) { go.setAttribute("href", g.url); go.setAttribute("target", "_blank"); go.setAttribute("rel", "noopener"); go.classList.add("gc-out"); go.setAttribute("aria-label", ow + ": " + g.name); go.setAttribute("title", ow); drop($(".gc-go-p", go)); }
    else drop(go);
    return li;
  }
  var mineAsked = 0;
  /* Yours' line shows its coins once its games and the device's lists are both in place (chat Hooks, Look's "Left 1"): a page that
     paints before this script runs would otherwise see the "+" coins slide aside as they come. Its height is kept the whole time. */
  var mineGot = false, listsGot = false;
  function mineShow() {
    var ul = $("#row-mine ul.mine-l");
    if (ul && mineGot && listsGot) { ul.classList.add("is-ready"); passMark(); }
  }
  function renderMine(focusAt) {
    var sec = $("#row-mine");
    if (!sec || !window.fetch) return;
    var ul = $("ul", sec), m = readMine(), ids = yoursIds(m), ask = ++mineAsked;
    function refocus() {                                    // a game taken out of Yours: the focus goes to its neighbour, or to the top
      if (typeof focusAt !== "number" || focusAt < 0) return;
      var links = $$("li:not(.space-own) > .tile-a", ul), t = links[Math.min(focusAt, links.length - 1)] || $(".chip-lang, .back, .brand-a");
      if (t) { try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); } }
    }
    /* chat Stay, 9 Dec 2026 (S4): the row stays; its "+" coins stay after the games (three with none, one with any) */
    var plus = $$("li.mine-plus", ul), keep = function (n) { $$("li:not(.mine-plus):not(.space-own)", ul).forEach(function (li) { if (!li.classList.contains("mine-pass")) ul.removeChild(li); }); plus.forEach(function (p, i) { p.hidden = n ? i > 0 : false; }); sec.hidden = false; };
    if (!ids.length) { keep(0); paintShare(); refocus(); mineGot = true; mineShow(); paintRun(m); return; }
    window.fetch("/api/" + encodeURIComponent(LANG) + "/games?ids=" + ids.join(","), { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (ask !== mineAsked || !j || !j.ok) return;
        var list = (j.games || []).filter(function (g) { return !D.kind || g.kind === D.kind; });
        meNames(j.games || []);
        keep(list.length);
        list.forEach(function (g) { var li = build(g, true); if (li) ul.insertBefore(li, plus[0] || null); });
        paintShare();
        paintStars(m);
        mineGot = true;                                       // the run is drawn with them
        paintTicks(m);
        fitMark();
        refocus();
        mineShow();
      })
      .catch(function () { mineGot = true; mineShow(); /* the row stays as it was */ });
  }
  /* Share in Yours' head (chat Stay, S6): a list of Yours' games that play here, made in one step */
  function paintShare() { var b = $("[data-sp-share]"); if (b) b.hidden = !$("#row-mine li.tile[data-inside]:not(.tile-lg)"); }
  function yoursForList() {
    return $$("#row-mine li.tile[data-inside]:not(.tile-lg)").map(function (li) {
      var id = li.getAttribute("data-game"), t = tileMeta(li), nm = $(".tile-name", li), p = /^\/([a-z]{2,3}(?:-[a-z]{4})?)\/g\/([a-z0-9-]{1,64})\//.exec(nm ? nm.getAttribute("href") || "" : "");
      return { id: id, name: t.name, lang: p ? p[1] : LANG, slug: p ? p[2] : "", kind: t.kind, ring: t.ring || ringOf(id), pic: t.pic, logo: t.logo, logicers: false, url: "", inside: true };
    }).filter(function (g) { return GAME_ID.test(g.id || ""); }).slice(0, 40);
  }
  /* a "+" of Yours (S4): Search as a picker; where the page has no Search, the first kind's row */
  function pickOpen() {
    var dlg = $("#sheet-find");
    if (!dlg) { var k = $(".row-kind"); if (k && k.scrollIntoView) k.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    dlg.classList.add("is-pick");
    openSheet("sheet-find");
  }
  function toggleStar(btn) {
    var id = btn.getAttribute("data-star");
    if (!GAME_ID.test(id || "")) return;
    var m = readMine(), i = m.star.indexOf(id);
    if (i >= 0) m.star.splice(i, 1); else { m.star.unshift(id); var g = metaOf(btn); if (g) m.g[id] = g; }
    m.t[id] = Date.now();                                   // when: an unsave on one device stays an unsave on the others (chat M)
    saveMine(m);
    mePush();
    paintStars(m);
    var inMine = closest(btn, "#row-mine");
    if ($("#row-mine")) renderMine(inMine && i >= 0 ? $$(".tile-star", inMine).indexOf(btn) : undefined);
  }
  /* a game played from here: the count goes by beacon; the first play today on this device also turns its coins' number
     one up at once (an icon becomes a 1), until /api/counts says the real number on the way back */
  var bumped = {}, hitAt = 0;
  function played(el) {
    var host = closest(el, "[data-game]"), id = host ? host.getAttribute("data-game") : "";
    if (!GAME_ID.test(id || "")) return;
    beacon("/api/hit", hitBody(id));
    hitAt = Date.now();
    var m = readMine(), first = m.played[id] !== localDay();
    m.played[id] = localDay();
    var wk = utcWeek();                                     // the games played this UTC week, for the vote
    if (m.week.w !== wk) m.week = { w: wk, ids: [] };
    if (m.week.ids.indexOf(id) < 0) m.week.ids.unshift(id);
    var s = m.streak, today = localDay();                   // the streak: the same day changes nothing; the day after the last adds one; any other starts again
    if (s.last !== today) { s.n = s.last === dayBack(1) ? s.n + 1 : 1; s.last = today; }
    saveMine(m);
    mePush();
    if (PAGE === "lang") {                                  // today's card shows what was played when the player is back (chat Wall); a game opened behind this page: in a moment
      TD.away = true;
      window.setTimeout(function () { if (TD.away && doc.visibilityState === "visible") { TD.away = false; paintRun(); } }, 2500);
    }
    dayNote(id, coinOf(id));                                // for the day's picture (chat Score, S5)
    stamp(playLang(el, host, id), id);                      // the passport (chat Passport, P1)
    if (closest(el, '[target="_blank"]')) window.setTimeout(function () { paintPass(); passMark(); }, 600);   // a game in another tab; one in this tab leaves the page, which paints its coin on the way back
    var dz = host.hasAttribute("data-dice");
    if (dz || /^run(-[qsf])?$/.test(host.id) || closest(host, "#in-q")) {   // the tap's own link opens first; the next address comes a moment later
      held = true;
      window.setTimeout(function () { held = false; if (dz) diceLast = id; pickDice(); paintRun(); paintInside(); }, 80);
    }
    if (first && NUMS) {
      $$('[data-game="' + id + '"]').forEach(function (g) {
        $$('.tile-n[data-count="today"]', g).forEach(function (x) {
          var t = (+(x.getAttribute("data-today") || 0) || +(x.textContent || "").replace(/\D/g, "") || 0) + 1;
          bumped[id] = Math.max(bumped[id] || 0, t);
          x.setAttribute("data-today", String(t)); setNum(x, t);
          setLabel($('[data-count-label="today"]', g), t);
        });
      });
    }
    paintTicks(m);
    paintVote(m);
    spEvent("pl:played", id);
  }

  /* ---- the passport (chat Passport, 17 Dec 2026; claude/play-best-14dec.md P1) ----
     A stamp for each language the player has played in, on this device only: portal.pass = { v: 1, l: { <lang>: { d: the first day (the
     device's own), g: [the games tried] } }, s: how many stamps the coin has shown }, the languages in the order they came. */
  var LANG_OK = /^[a-z]{2,3}(?:-[a-z]{4})?$/, PASS_G = 400;
  function readPass() {
    var o = readObj("portal.pass"), l = pmObj(o.l) || {}, out = { v: 1, l: {}, s: Math.max(0, Math.floor(+o.s || 0)) };
    Object.keys(l).forEach(function (c) {
      var x = l[c];
      if (LANG_OK.test(c) && x && /^\d{4}-\d{2}-\d{2}$/.test(x.d || "")) out.l[c] = { d: x.d, g: (Array.isArray(x.g) ? x.g : []).filter(function (i) { return typeof i === "string" && GAME_ID.test(i); }).slice(0, PASS_G) };
    });
    return out;
  }
  /* the language a play is in: Logicers' own say theirs (the English ones shown on a page of another language are English), a learned
     language's game carries it (data-l), a game's address here names it; else the page's */
  function playLang(el, host, id) {
    var lg = /^lg-[a-z0-9]+-([a-z]{2,3}(?:-[a-z]{4})?)$/.exec(id), dl = closest(el, "[data-l]"), nm = $(".tile-name[href], .tile-a[href]", host), at = null;
    if (lg) return lg[1];
    if (dl) return dl.getAttribute("data-l");
    [closest(el, "a[href]"), nm].forEach(function (a) { if (!at && a) at = /^\/([a-z]{2,3}(?:-[a-z]{4})?)\/g\//.exec(a.getAttribute("href") || ""); });
    return at ? at[1] : LANG;
  }
  function stamp(lang, id) {
    if (!LANG_OK.test(lang || "")) return;
    var p = readPass(), x = p.l[lang] || (p.l[lang] = { d: localDay(), g: [] });
    if (x.g.indexOf(id) < 0 && x.g.length < PASS_G) x.g.push(id);
    put("portal.pass", JSON.stringify(p));
  }
  function paintPass() {                                    // the coin: the passport and its number of stamps (a 0 is never written)
    var b = $("#pass-b"), t = b && $(".pass-n", b), n = b ? Object.keys(readPass().l).length : 0, label = W.passport + (n ? ", " + fmt(n) : "");
    if (!b) return;
    t.textContent = n ? fmt(n) : ""; t.hidden = !n;
    b.setAttribute("aria-label", label); b.setAttribute("title", label);
  }
  function passMark() {                                     // a new stamp: its mark falls on the coin once, when the coin is on the screen
    var b = $("#pass-b"), p = readPass(), ls = Object.keys(p.l), k = b && $(".pass-mark", b);
    if (!b || ls.length <= p.s || !$("#row-mine ul.mine-l.is-ready") || doc.visibilityState !== "visible") return;
    if (k) b.removeChild(k);
    k = doc.createElement("span");
    k.className = "pass-mark " + ringOf(ls[ls.length - 1]); k.setAttribute("aria-hidden", "true");
    b.appendChild(k);
    p.s = ls.length;
    put("portal.pass", JSON.stringify(p));
  }
  /* the sheet: a stamp for every open language, by its own name, the inked ones first as they came (the first day, the games tried), then
     the others, faint, in the order of the languages' sheet (the device's and the browser's languages, the biggest, the rest) */
  var PASS_FIT = ["pass-fit", "pass-fit2", "pass-fit3"];
  function passOpen() {
    var dlg = $("#sheet-pass"), src = $("#sheet-langs"), ul = dlg && $(".pass-l", dlg);
    if (!dlg || !src) return;
    langsOrder(src);
    var p = readPass(), by = {}, rest = [], inked;
    $$("li[data-lang]", src).forEach(function (li) { var c = li.getAttribute("data-lang"); by[c] = $(".lang-opt", li); if (!p.l[c]) rest.push(c); });
    inked = Object.keys(p.l).filter(function (c) { return by[c]; });
    clear(ul);
    inked.concat(rest).forEach(function (c, i) {
      var from = by[c], x = p.l[c], li = doc.createElement("li"), a = doc.createElement("a"), name = String($(".lang-opt-t", from).textContent || "");
      var part = function (cls, text) { var s = doc.createElement("span"); s.className = cls; s.textContent = text; a.appendChild(s); return s; };
      li.className = "pass-i " + ringOf(c) + (x ? " is-in pass-r" + i % 5 : "");
      a.className = "pass-a"; a.setAttribute("href", from.getAttribute("href"));
      part("pass-c", c.split("-")[0].toUpperCase()).setAttribute("aria-hidden", "true");
      var t = part("pass-t", name); t.setAttribute("lang", from.getAttribute("lang")); t.setAttribute("dir", from.getAttribute("dir") || "auto");
      if (x) {
        var day = dayText(new Date(x.d + "T12:00:00Z"), D.ot || TAG), g = part("pass-d", "");
        var d = doc.createElement("span"), n = doc.createElement("span");
        d.setAttribute("dir", "auto"); d.textContent = day; g.appendChild(d);
        if (x.g.length) { n.className = "pass-g"; n.appendChild(icon("i-play")); n.appendChild(doc.createTextNode(fmt(x.g.length))); g.appendChild(n); }
      }
      if (c === LANG) a.setAttribute("aria-current", "page");
      li.appendChild(a); ul.appendChild(li);
    });
    $(".pass-k", dlg).textContent = (inked.length ? fmt(inked.length) + " / " : "") + fmt(inked.length + rest.length);
    openSheet("sheet-pass");
    fitNames($$(".pass-t", ul), PASS_FIT);
  }

  /* ---- "I'm learning this" (chat Passport, P2) ----
     The device's home is the first language page it opened (portal.home; a device from before this: the last one it was on; with nothing
     kept: the browser's language). On any other language's Today card a button says "I'm learning this", two languages at most (a third
     takes the place of the first): that language's game of the day is then the last game of the home page's run, five in all as ever, its
     coin with the language's code on it. portal.learn = { v: 1, l: [langs], g: { <lang>: { d: the UTC day, n: the language's own name,
     p: that day's game } } }; the game is asked for once a day, on the home page. */
  var LEARN_MAX = 2;
  function homeLang() {
    var h = get("portal.home") || "";
    return LANG_OK.test(h) ? h : bestOf($$("#sheet-langs li[data-lang]").map(function (li) { return li.getAttribute("data-lang"); })) || LANG;
  }
  function readLearn() {
    var o = readObj("portal.learn"), g = pmObj(o.g) || {}, h = homeLang(), out = { v: 1, l: [], g: {} };
    (Array.isArray(o.l) ? o.l : []).forEach(function (c) { if (typeof c === "string" && LANG_OK.test(c) && c !== h && out.l.indexOf(c) < 0 && out.l.length < LEARN_MAX) out.l.push(c); });
    out.l.forEach(function (c) { var x = pmObj(g[c]); if (x && okP(x.p)) out.g[c] = { d: String(x.d || ""), n: String(x.n || "").slice(0, 60), p: x.p }; });
    return out;
  }
  function keepLearn(o) { put("portal.learn", JSON.stringify(o)); }
  function langChip(c) { var s = doc.createElement("span"); s.className = "lang-chip"; s.setAttribute("aria-hidden", "true"); s.textContent = c.split("-")[0].toUpperCase(); return s; }
  /* the page's run with the learned languages' games of the day at its end, on the home page only */
  function learnRun(list) {
    if (PAGE !== "lang" || LANG !== homeLang()) return list;
    var o = readLearn(), day = utcDay(), add = [];
    o.l.forEach(function (c) {
      var x = o.g[c], p = {};
      if (!x || x.d !== day) return;
      ["id", "url", "inside", "name", "kind", "ring", "pic", "line"].forEach(function (k) { p[k] = x.p[k] || ""; });
      p.logo = ""; p.l = c; p.ln = x.n; p.h = homeOf();
      add.push(p);
    });
    return add.length ? list.slice(0, Math.max(1, (+(D.runN || 0) || 5) - add.length)).concat(add) : list;
  }
  /* what a learned game's page needs of the home page: its name (the way back, the line's head, the day's picture), today as it writes it
     and its side */
  function homeOf() { return { nm: (D.day && D.day.name) || ["Play", ""], date: dayText(new Date(localDay() + "T12:00:00Z"), D.ot || TAG), rtl: doc.documentElement.dir === "rtl" }; }
  function learnAsk() {                                     // the home page: today's game of each learned language, where it is not kept yet
    if (PAGE !== "lang" || LANG !== homeLang() || !window.fetch) return;
    var o = readLearn(), day = utcDay();
    o.l.forEach(function (c) {
      if (o.g[c] && o.g[c].d === day) return;
      window.fetch("/api/" + c + "/today", { credentials: "omit" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (!j || !j.ok || !j.gotd || !okP(j.gotd)) return;
        var now = readLearn();
        if (now.l.indexOf(c) < 0) return;
        now.g[c] = { d: /^\d{4}-\d{2}-\d{2}$/.test(j.day || "") ? j.day : day, n: j.rest || "", p: j.gotd };
        keepLearn(now);
        paintRun();
      }).catch(function () { /* the next visit asks again */ });
    });
  }
  function paintLearn() {
    var b = $("#td-learn"), c = $("#td-c"), on;
    if (!b || !c) return;
    if (LANG === homeLang() || !get("portal.home")) return;        // a browser that keeps nothing cannot keep this
    on = readLearn().l.indexOf(LANG) >= 0;
    b.hidden = false; b.setAttribute("aria-pressed", on ? "true" : "false");
    c.classList.add("has-learn");
  }
  function toggleLearn() {
    var o = readLearn(), i = o.l.indexOf(LANG), g = $(".td-g"), t, u;
    if (i >= 0) { o.l.splice(i, 1); delete o.g[LANG]; } else {
      o.l = o.l.concat(LANG).slice(-LEARN_MAX);
      Object.keys(o.g).forEach(function (c) { if (o.l.indexOf(c) < 0) delete o.g[c]; });
      if (g) {                                              // today's game is on this page: the home page need not ask for it
        t = tileMeta(g); u = g.getAttribute("data-url") || "";
        o.g[LANG] = { d: $("#td-c").getAttribute("data-day") || "", n: String((D.day && D.day.name && D.day.name[1]) || ""), p: { id: g.getAttribute("data-game"), url: SAFE.test(u) ? u : "", inside: g.getAttribute("data-inside") || "", name: t.name, kind: t.kind, ring: t.ring, pic: t.pic, line: t.line } };
      }
    }
    keepLearn(o);
    paintLearn();
  }

  /* ---- the game of the week: the vote on a game's page ---- */
  function readVote() { var v = null; try { v = JSON.parse(get("portal.vote") || "null"); } catch (e) { v = null; } return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function keepVote(game) { var v = readVote(); v[LANG] = { w: utcWeek(), g: game }; put("portal.vote", JSON.stringify(v)); }
  /* shown once this device played the game this UTC week (a vote counts only then); a tick on the game voted for this
     week; gone on the other games of the language until next Monday (one vote a language and week, final) */
  /* Edit, for the maker only (chat J, plan 2.20): maker.js keeps on the device which maker its key opens and that maker's
     games ("portal.makerof"); a game's page or the maker's page shows Edit there, and nowhere else */
  function paintEdit() {
    var o = null;
    try { o = JSON.parse(get("portal.makerof") || "null"); } catch (e) { o = null; }
    var games = o && Array.isArray(o.games) ? o.games : [], slug = o && typeof o.slug === "string" ? o.slug : "";
    $$("[data-maker-game]").forEach(function (a) { a.hidden = games.indexOf(a.getAttribute("data-maker-game")) < 0; });
    $$("[data-maker-slug]").forEach(function (a) { a.hidden = !slug || a.getAttribute("data-maker-slug") !== slug; });
    $$("[data-own-nums]").forEach(function (a) { a.hidden = games.indexOf(a.getAttribute("data-own-nums")) < 0; });   // its days and countries, while nobody else sees numbers
  }
  function paintVote(m) {
    var b = $("[data-vote]");
    if (!b) return;
    m = m || readMine();
    var id = b.getAttribute("data-vote"), v = readVote()[LANG], wk = utcWeek(), mine = v && v.w === wk;
    var on = mine && v.g === id;
    b.setAttribute("aria-pressed", on ? "true" : "false");
    if (on) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled");
    b.hidden = mine ? !on : !(m.week.w === wk && m.week.ids.indexOf(id) >= 0);
    fitActs();
  }
  /* a game page that plays inside has the small arrow in the row (chat Inside, 27 Nov 2026): Play, the arrow, the vote and Save stay on one
     line, so the page is no higher. Where the vote's word does not fit beside them, the vote is its crown alone (the word stays its name
     and its title); on a wider screen the word comes back. The vote is hidden until it is wanted, so nothing jumps. */
  var actsAt = 0;
  function fitActs() {
    var a = $(".game-acts"), v = a && $(".btn-vote", a);
    if (!a || !v || !$(".btn-site", a)) return;
    a.classList.remove("acts-tight"); v.removeAttribute("title");
    if (v.hidden) return;
    var kids = [].slice.call(a.children).filter(function (e) { return !e.hidden; }), first = kids[0].getBoundingClientRect();
    var wraps = function () { return kids.some(function (e) { return e.getBoundingClientRect().top >= first.bottom - 2; }); };
    if (!wraps()) return;
    a.classList.add("acts-tight"); v.setAttribute("title", (v.textContent || "").trim());
  }
  if (window.addEventListener) window.addEventListener("resize", function () { if (!actsAt) actsAt = window.requestAnimationFrame(function () { actsAt = 0; fitActs(); }); });
  function sendVote(b) {
    var id = b.getAttribute("data-vote");
    if (!GAME_ID.test(id || "") || b.getAttribute("aria-pressed") === "true" || b.getAttribute("aria-busy") === "true" || !window.fetch) return;
    b.setAttribute("aria-busy", "true");
    post("/api/vote", { game: id, id: deviceId() })
      .then(function (j) {
        b.removeAttribute("aria-busy");
        if (j && (j.ok || (j.e === "voted" && j.same))) keepVote(id);
        else if (j && j.e === "voted") keepVote("");          // this week's vote went to another game of the language
        else if (j && j.e === "notplayed") { var m = readMine(); m.week.ids = m.week.ids.filter(function (x) { return x !== id; }); saveMine(m); }
        paintVote();
        if (b.getAttribute("aria-pressed") === "true") { try { b.focus({ preventScroll: true }); } catch (e) { b.focus(); } }
      })
      .catch(function () { b.removeAttribute("aria-busy"); });
  }

  /* ---- the language ---- */
  function bestOf(codes) { return mineOf(codes)[0] || null; }
  /* the device's language, then the browser's ones, among codes, in that order (the wall's first tile; the languages' sheet, P5) */
  function mineOf(codes) {
    var out = [], add = function (c) { if (c && codes.indexOf(c) >= 0 && out.indexOf(c) < 0) out.push(c); };
    add(get("portal.lang"));
    var tags = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]);
    for (var i = 0; i < tags.length; i++) {
      var t = String(tags[i] || "").toLowerCase(), base = t.split("-")[0], c = null;
      if (base === "zh") c = /-(tw|hk|mo|hant)\b/.test(t) ? "zh-hant" : "zh-hans";
      else if (base === "nb" || base === "nn") c = "no";
      else if (base === "tl") c = "fil";
      else c = base;
      if (codes.indexOf(t) >= 0) add(t); else add(c);
    }
    return out;
  }
  /* the languages' sheet (chat Polish, P5): the device's and the browser's languages first, then the eight biggest, then all; the
     field finds a language by its own name, its English name, its name in the page's language or its code */
  function langsOrder(dlg) {
    var ul = $(".lang-opts", dlg);
    if (!ul || ul.getAttribute("data-mine")) return;
    ul.setAttribute("data-mine", "1");
    var items = $$("li[data-lang]", ul), codes = items.map(function (li) { return li.getAttribute("data-lang"); });
    mineOf(codes).reverse().forEach(function (c) { ul.insertBefore(items[codes.indexOf(c)], ul.firstElementChild); });
  }
  function langsFind(dlg) {
    var inp = $(".lang-q, .wall-q", dlg), q = fold(inp ? inp.value : "").trim(), n = 0;
    $$(".lang-opts > li[data-lang]", dlg).forEach(function (li) {
      if (li.plQ === undefined) li.plQ = fold(li.getAttribute("data-q") || "");
      var on = !q || li.plQ.indexOf(q) >= 0;
      li.hidden = !on; if (on) n++;
    });
    var nf = $(".lang-nf", dlg); if (nf) nf.hidden = n > 0 || !q && dlg.classList.contains("race-c");
    dlg.classList.toggle("is-q", !!q);                       // the wall: while a word is typed, the matches stand in for the race (chat Look)
  }
  /* the big box, on a game's page and today's: it leans to the mouse, and its gloss runs over it (chat Wall, 22 Dec 2026). No inline style:
     the places come from the Web Animations API. Not with a finger, nor where motion is off */
  var STILL = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  function holdAt(el) {                                     // holds an element where it is told to be, frame by frame
    var a = el.animate([{ transform: "none" }, { transform: "none" }], { duration: 1, fill: "both" });
    a.pause();
    return function (f) { a.effect.setKeyframes([f, f]); };
  }
  function lean(root, box) {
    if (!root || !box || STILL || !box.animate || !window.matchMedia || !window.matchMedia("(hover: hover)").matches) return;
    var gl = $(".big-gl", box), put = holdAt(box), shine = gl && holdAt(gl), x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    var near = function (v) { return v < -1 ? -1 : v > 1 ? 1 : v; };
    var step = function () {
      x += (tx - x) * .14; y += (ty - y) * .14;
      put({ transform: "rotateY(" + (x * 15).toFixed(2) + "deg) rotateX(" + (-y * 12).toFixed(2) + "deg)" });
      if (shine) shine({ transform: "translateX(" + (x * 26).toFixed(1) + "%)" });
      raf = Math.abs(tx - x) + Math.abs(ty - y) > .002 ? window.requestAnimationFrame(step) : 0;
    };
    root.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var r = box.getBoundingClientRect();
      tx = near((e.clientX - r.left - r.width / 2) / 420); ty = near((e.clientY - r.top - r.height / 2) / 320);
      if (!raf) raf = window.requestAnimationFrame(step);
    });
    root.addEventListener("pointerleave", function () { tx = ty = 0; if (!raf) raf = window.requestAnimationFrame(step); });
  }

  /* the cards (chat Wall, 22 Dec 2026): the one under the mouse, the finger or the keyboard comes forward (.is-up), its list knows (.has-up);
     one listener for the page, so a card drawn later has it too. Not in a sheet, not Yours' line of coins */
  /* ---- a box grows into its page (chat Wall, 22 Dec 2026; claude/play-wall-22dec.md W6) ----
     From one page to the next the browser joins what has the same name on both (portal.css, @view-transition; not where motion is off, and a
     browser without it opens pages as ever: nothing waits for it). The page's own room is "stage" and its big box "coin", in the style sheet:
     so a page that arrives before this script has them too. Leaving by a card, the card and its icon take the two names and the page's own
     give theirs up; leaving by the wall, the box that came forward is "coin". Coming back, the card of the page left behind takes them, if it
     is on the screen; the page's own room off the screen takes part in nothing. */
  var VT = null, vtWent = null, vtLeft, VT_PAGE = /^\/[a-z]{2,3}(?:-[a-z]{4})?\/(?:g\/[a-z0-9-]{1,64}\/)?$/, VT_CARD = ".gc, .race-e, li.race-row", VT_COIN = ".gc-i, .race-c-g .tile-a";
  function vtPath(u) { try { var x = new URL(u, window.location.href); return x.origin === window.location.origin ? x.pathname : ""; } catch (e) { return ""; } }
  function vtSeen(el) {                                     // its middle is on the screen
    var r = el && el.getBoundingClientRect(), x = r && r.left + r.width / 2, y = r && r.top + r.height / 2;
    return !!r && r.width > 0 && x > 0 && y > 0 && x < window.innerWidth && y < window.innerHeight;
  }
  function vtName(card, coin, off) {
    $$(".is-vt-stage, .is-vt-coin").forEach(function (x) { x.classList.remove("is-vt-stage", "is-vt-coin"); });
    doc.documentElement.classList.toggle("is-vt", !!card || !!off);
    if (card) card.classList.add("is-vt-stage");
    if (coin) coin.classList.add("is-vt-coin");
  }
  function vtBack(from) {                                   // the card on this page that leads to the page one comes from
    var own = $(".td-i"), room = $(".stage, .td-c"), a;
    if (!VT_PAGE.test(from)) return;
    if (own && vtSeen(own) && vtPath(own.getAttribute("href")) === from) return;                                      // today's card itself
    a = vtLeft !== undefined && vtLeft !== from ? null : $$(VT_CARD).filter(function (c) { return vtSeen(c) && !closest(c, "dialog") && $$("a[href]", c).some(function (x) { return !x.target && vtPath(x.getAttribute("href")) === from; }); })[0];
    if (a) vtName(a, $(VT_COIN, a)); else if (room && !vtSeen(room)) vtName(null, null, true);
  }
  doc.addEventListener("click", function (e) {
    var a = closest(e.target, "a[href]"), c = a && closest(a, VT_CARD), to = c && vtPath(a.getAttribute("href"));
    vtWent = c && !a.target && !e.button && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && VT_PAGE.test(to) && !closest(c, "dialog") ? { card: c, to: to } : null;
  }, true);
  window.addEventListener("pageswap", function (e) {
    var on = e.activation, to = on && on.entry ? vtPath(on.entry.url) : "", p = $(".pick.is-going .coin");
    vtLeft = !p && vtWent && vtWent.to === to && on.navigationType !== "traverse" ? to : "";      // left by this card: a page that is still there when one comes back knows it
    if (!e.viewTransition) return;
    e.viewTransition.ready.catch(function () {}); e.viewTransition.finished.catch(function () {});      // the next page did not take it up: it opens as ever
    if (p) vtName(null, p); else if (vtLeft) vtName(vtWent.card, $(VT_COIN, vtWent.card));
    else if (/\/play\/$/.test(to)) vtName(null, null, true);      // a game that opens inside has no room: this one goes with the rest of its page
  });
  window.addEventListener("pagereveal", function (e) {
    var on = window.navigation && window.navigation.activation, root = doc.documentElement, end = function () { VT = null; vtName(); root.classList.remove("is-vt-one"); };
    vtName(); vtWent = null; VT = null;
    if (!e.viewTransition) return;
    if (on && on.from) vtBack(vtPath(on.from.url));
    e.viewTransition.ready.then(function () {               // a room on one of the two pages alone has no frame to grow or shrink
      root.classList.toggle("is-vt-one", !doc.getAnimations().some(function (a) { return !!a.effect && a.effect.pseudoElement === "::view-transition-group(stage)"; }));
    }).catch(function () { /* the page is simply there */ });
    VT = e.viewTransition.finished.then(end, end);
  });
  function vtThen(f) { if (VT) VT.then(f, f); else f(); }   // after the page has turned
  function cards() {
    var OF = PAGE === "wall" ? ".race-e, li.race-row" : /^(lang|kind|game|mk)$/.test(PAGE) ? ".tiles > .gc" : "", up = null;
    if (!OF) return;
    var set = function (c) {
      if (c === up) return;
      if (up) { up.classList.remove("is-up"); if (up.parentNode) up.parentNode.classList.remove("has-up"); }
      up = c;
      if (c) { c.classList.add("is-up"); c.parentNode.classList.add("has-up"); }
    };
    var at = function (e) { var c = closest(e.target, OF); return c && !closest(c, "dialog") ? c : null; }, none = function () { set(null); };
    doc.addEventListener("pointerover", function (e) { if (e.pointerType !== "touch") set(at(e)); });
    doc.addEventListener("pointerdown", function (e) { if (e.pointerType === "touch") set(at(e)); });
    doc.addEventListener("pointerup", function (e) { if (e.pointerType === "touch") window.setTimeout(none, 220); });
    doc.addEventListener("pointercancel", none);
    doc.documentElement.addEventListener("pointerleave", none);
    doc.addEventListener("focusin", function (e) { if (e.target.matches && e.target.matches(":focus-visible")) set(at(e)); });
    doc.addEventListener("focusout", none);
    window.addEventListener("pagehide", none);              // the page may come back as it was left
  }

  /* ---- the home page's wall (chat Wall, 22 Dec 2026; claude/play-wall-22dec.md) ----
     The device's language (else the browser's, else English as the page came): the white button goes to its page and says that page's name, and
     its games stand on the wall, from /api/<lang>/today. The wall is lit once, when the language is known, never English first and then
     again; it is wall.js that draws it and listens to the hand. A tap on a box opens the game's page (one of Logicers' own, which has none,
     plays). The dice: a game that plays here first; the wall turns, one box comes forward, and the game opens as a Random game does. */
  var STAGE = null, onWall = [];
  function wallGames(list) {                                // pages.js wallOf: [id, slug, language, name, kind, ring, picture, plays inside]
    var bare = !!(navigator.connection && navigator.connection.saveData);   // Save-Data: no picture is asked for, the kinds' signs stand in
    return (Array.isArray(list) ? list : []).filter(function (x) { return Array.isArray(x) && GAME_ID.test(x[0] || "") && LANG_OK.test(x[2] || "") && /^[a-z0-9-]{1,64}$/.test(x[1] || ""); }).map(function (x) {
      var own = (/^lg-([a-z0-9]{2,12})$/.exec(x[6] || "") || [])[1] || "", path = "/" + x[2] + "/g/" + x[1] + "/", file = /^[0-9a-f]{16}\.(png|jpg|webp)$/.test(x[6] || "") ? "/p/" + x[0] + "/" + x[6] : "";
      return { id: x[0], lang: x[2], name: String(x[3] || ""), k: +x[4] || 8, c: +x[5] >= 0 && +x[5] < 12 ? +x[5] : 8, src: file, pic: bare ? "" : file, own: own, href: own ? path + "play/" : path, play: x[7] ? path + "play/" : "" };
    });
  }
  /* Logicers' own are drawings in the sprite: each its own small picture for the wall, white, as a data address (the CSP lets those in) */
  function ownPics(games) {
    var own = games.filter(function (g) { return g.own; });
    if (!own.length || !window.fetch || !window.DOMParser) return Promise.resolve();
    return window.fetch(SPRITE, { credentials: "omit" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (s) {
      var svg = new DOMParser().parseFromString(s, "image/svg+xml"), ser = new XMLSerializer();
      own.forEach(function (g) {
        var sym = svg.getElementById("lg-" + g.own);
        if (!sym) return;
        var o = doc.createElementNS(SVG, "svg");
        [["width", "168"], ["height", "168"], ["viewBox", "-4 -4 108 108"], ["color", "#fff"]].forEach(function (a) { o.setAttribute(a[0], a[1]); });
        Array.prototype.forEach.call(sym.childNodes, function (n) { o.appendChild(doc.importNode(n, true)); });
        g.pic = "data:image/svg+xml," + encodeURIComponent(ser.serializeToString(o));
      });
    }).catch(function () { /* their kinds' signs stay */ });
  }
  function litCoin(g) {                                     // a box as markup, over the drawn one while its page opens
    var s = doc.createElement("span"), i;
    s.className = "coin t" + g.c;
    if (g.own) s.appendChild(icon("lg-" + g.own, "tile-logo"));
    else if (g.src) { i = doc.createElement("img"); i.setAttribute("src", g.src); i.setAttribute("alt", ""); i.width = i.height = 58; s.appendChild(i); }
    return s;
  }
  function langName(c) { var x = $('.wall-opts li[data-lang="' + c + '"] .lang-opt-t'); return x ? String(x.textContent || "") : ""; }
  function wallOpen(g, dice) {
    var p = $(".stage .pick"), plays = g.own || (dice && g.play);
    if (plays) { p.setAttribute("href", g.play || g.href); p.setAttribute("data-game", g.id); played(p); p.removeAttribute("data-game"); }   // counted, as a tap on Play is
    window.location.assign(plays ? g.play || g.href : g.href);
  }
  function wallDice() {
    if (STAGE && STAGE.dice()) return;
    var pool = onWall.filter(function (g) { return g.play; });      // no wall here: the game opens at once
    if (!pool.length) pool = onWall;
    if (pool.length) wallOpen(pool[Math.floor(Math.random() * pool.length)], true);
  }
  function wallUp(list, home) {
    var root = $("#stage"), games = wallGames(list), S = D.signs || {};
    if (!root || !games.length) return;
    onWall = games;
    Promise.race([ownPics(games), new Promise(function (r) { window.setTimeout(r, 1200); })]).then(function () {
      var st = new window.WallUI.Stage(root, { games: games, signs: { src: S.src, n: S.n }, first: 0, coin: litCoin,
        name: function (g) { var a = doc.createElement("span"), b; a.setAttribute("dir", "auto"); a.textContent = g.name; if (g.lang === home) return [a]; b = doc.createElement("span"); b.setAttribute("dir", "auto"); b.textContent = langName(g.lang); return [a, b]; },
        say: function (g) { var l = g.lang === home ? "" : langName(g.lang); return g.name + (l ? ", " + l : ""); },
        may: function (g) { return !!g.play; }, open: wallOpen });
      if (!st.wall.live) return;
      STAGE = st; root.classList.add("is-alive");
      return st.start();
    }).catch(function () { root.classList.remove("is-alive"); /* the picture of the room stays */ });
  }
  window.addEventListener("pageshow", function (e) { if (e.persisted && STAGE) STAGE.back(); });   // back from a game: its box goes home into the wall
  function wallCard() {
    var b = $("#wall-go"), have = b && b.getAttribute("data-lang"), code = bestOf(D.langs || []) || have;
    if (!b) return;
    onWall = wallGames(D.wall);
    var up = function (list, home) {                        // once wall.js is in, and after the page's first paint
      var s = $('script[src^="/a/wall.js"]'), go = function () { window.requestAnimationFrame(function () { window.setTimeout(function () { wallUp(list, home); }, 0); }); };
      if (window.WallUI) go(); else if (s) s.addEventListener("load", go);
    };
    if (code === have || !window.fetch) { up(D.wall, have); return; }
    window.fetch("/api/" + encodeURIComponent(code) + "/today", { credentials: "omit" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.ok || !j.name) throw new Error("today");
      b.setAttribute("href", "/" + j.code + "/"); b.setAttribute("data-lang", j.code); b.setAttribute("lang", j.code); b.setAttribute("dir", j.dir || "auto");
      $(".go-t", b).textContent = j.name;
      if (Array.isArray(j.wall) && j.wall.length) up(j.wall, j.code); else up(D.wall, have);
    }).catch(function () { up(D.wall, have); /* English stays */ });
  }
  function wall() {
    $$(".langs").forEach(function (ul) {
      var items = $$("li.lang", ul), codes = items.map(function (li) { return li.getAttribute("data-lang"); });
      var best = bestOf(codes);
      if (!best) return;
      var li = items[codes.indexOf(best)];
      li.classList.add("lang-best");
      if (ul.firstElementChild !== li) ul.insertBefore(li, ul.firstElementChild);
    });
    fitLangs();
    var at = 0;
    window.addEventListener("resize", function () { if (!at) at = window.requestAnimationFrame(function () { at = 0; fitLangs(); }); });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fitLangs);
  }
  /* a language's name on the wall is never cut inside its word ("Azərbaycan-ca" at 390 px, "Portu-guês" at 320): where it would
     be, it is drawn a step smaller, three steps at most (chat Q3, 27 Nov 2026) */
  var LANG_FIT = ["lang-name-fit", "lang-name-fit2", "lang-name-fit3"];
  function fitLangs() {
    fitNames($$(".langs .lang-name"), LANG_FIT);
    fitNames($$(".race .race-name"), RACE_FIT);                  // the race's names under their coins (chat Tail), the same way
  }
  var RACE_FIT = ["race-name-fit", "race-name-fit2", "race-name-fit3"];
  function fitNames(list, steps) {
    list.forEach(function (e) {
      steps.forEach(function (c) { e.classList.remove(c); });
      for (var i = 0; i < steps.length && cutWord(e); i++) { if (i) e.classList.remove(steps[i - 1]); e.classList.add(steps[i]); }
    });
  }

  /* ---- the sheets ---- */
  function errs(form) { return $$(".sheet-err", form); }
  function showErr(form, key) { errs(form).forEach(function (p) { p.hidden = p.getAttribute("data-e") !== key; }); }
  function clearMarks(form) {
    errs(form).forEach(function (p) { p.hidden = true; });
    $$(".sheet-claim", form).forEach(function (x) { x.hidden = true; x.setAttribute("href", "/claim/"); });
    $$("[aria-invalid]", form).forEach(function (x) { x.removeAttribute("aria-invalid"); });
    $$("[data-invalid]", form).forEach(function (x) { x.removeAttribute("data-invalid"); });
  }
  function resetForm(form) {
    form.reset();
    form.classList.remove("is-sent");
    clearMarks(form);
    $$(".sheet-ok, .btn-done, .sheet-frame", form).forEach(function (x) { x.hidden = true; });
    var b = $(".btn-send", form);
    if (b) b.removeAttribute("aria-busy");
    var sel = $('select[name="lang"]', form);
    if (sel) { var codes = $$("option", sel).map(function (o) { return o.value; }).filter(Boolean), best = bestOf(codes); if (best) sel.value = best; }
  }
  function openSheet(id, kind) {
    var dlg = doc.getElementById(id);
    if (!dlg) return;
    var form = $("form", dlg);
    if (form && (form.classList.contains("is-sent") || !form.getAttribute("data-ready"))) { resetForm(form); form.setAttribute("data-ready", "1"); }
    if (form && kind) { var r = $('input[name="kind"][value="' + kind + '"]', form); if (r) r.checked = true; }
    dlg.plOpener = doc.activeElement;                     // each sheet its own: Add a game can open over the search's
    if (typeof dlg.showModal === "function") { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute("open", "");
    if (id === "sheet-langs") { langsOrder(dlg); var lq = $(".lang-q", dlg); if (lq && lq.value) { lq.value = ""; langsFind(dlg); } fitNames($$(".lang-opt-t", dlg), LANGOPT_FIT); }   // a long name (Davvisámegiella) a step smaller, never cut (chat Tail); before the focus: moving the focused language lost it (Q7)
    var first = form ? ($('input[name="url"]', form) || $('input[name="reason"]', form) || $(".find-q", form)) : $('[aria-current="page"]', dlg) || $("a[href]", dlg);   // the languages: the page's own
    if (first) { try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); } }
    if (id === "sheet-find") { if (first && first.select) first.select(); findOpen(); }
  }
  var LANGOPT_FIT = ["lang-opt-fit", "lang-opt-fit2", "lang-opt-fit3"];
  function closeSheet(dlg) {
    if (!dlg) return;
    if (typeof dlg.close === "function" && dlg.open) dlg.close(); else dlg.removeAttribute("open");
  }
  function busy(form, on) { var b = $(".btn-send", form); if (b) { if (on) b.setAttribute("aria-busy", "true"); else b.removeAttribute("aria-busy"); } }
  function sent(form, j) {
    form.classList.add("is-sent");
    $$(".sheet-ok, .btn-done", form).forEach(function (x) { x.hidden = false; });
    var f = j && (j.frame === 0 || j.frame === 1) ? $('.sheet-frame[data-f="' + j.frame + '"]', form) : null;   // P1: plays here, or its own site
    if (f) f.hidden = false;
    var d = $(".btn-done", form);
    if (d) d.focus();
  }
  function post(path, body) {
    return window.fetch(path, { method: "POST", credentials: "omit", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, e: r.status === 429 ? "busy" : "server" }; }); });
  }
  function invalid(el) { if (el) el.setAttribute("aria-invalid", "true"); }
  function sendAdd(form) {
    clearMarks(form);
    var urlIn = form.elements.namedItem("url"), raw = (urlIn.value || "").trim();
    if (raw && !/^[a-z][a-z0-9+.-]*:/i.test(raw) && /^[^\s/?#]+\.[^\s/?#]+/.test(raw)) raw = "https://" + raw;   // a bare "contexto.me" gets its https:// in front
    raw = raw.replace(/^http:\/\//i, "https://");
    urlIn.value = raw;
    var u = null;
    try { u = new URL(raw); } catch (e) { u = null; }
    var langEl = form.elements.namedItem("lang"), kindEl = $('input[name="kind"]:checked', form), email = form.elements.namedItem("email");
    var nameEl = form.elements.namedItem("name"), hpEl = form.elements.namedItem("pl_x9");   // the robots' field (its name no autofill knows)
    var dailyEl = form.elements.namedItem("daily");          // "New puzzle every day", on by default (chat Beyond, 3 Dec 2026)
    var first = null;
    if (!u || u.protocol !== "https:" || !/\./.test(u.hostname)) { showErr(form, "link"); invalid(urlIn); first = first || urlIn; }
    if (langEl && !langEl.value) { invalid(langEl); first = first || langEl; }
    if (!kindEl) { var ks = $(".kinds", form); if (ks) ks.setAttribute("data-invalid", ""); first = first || $('input[name="kind"]', form); }
    if (email && email.value.trim() && !email.checkValidity()) { invalid(email); first = first || email; }
    if (first) { first.focus(); return; }
    busy(form, true);
    post("/api/add", { url: raw, lang: langEl ? langEl.value : LANG, kind: kindEl.value, daily: dailyEl && !dailyEl.checked ? 0 : 1, name: nameEl ? (nameEl.value || "").trim() : "",
      email: (email.value || "").trim(), hp: hpEl ? hpEl.value : "" })
      .then(function (j) {
        busy(form, false);
        if (j && j.ok) return sent(form, j);
        var e = j && j.e;
        if (e === "link") { showErr(form, "link"); invalid(urlIn); urlIn.focus(); }
        else if (e === "here") {                            // a listed game, not claimed: Claim beside "It's already here" (chat N)
          var cl = $(".sheet-claim", form);
          if (cl && j.game && GAME_ID.test(j.game.id || "")) { cl.setAttribute("href", "/claim/?g=" + encodeURIComponent(j.game.id)); cl.hidden = false; }
          showErr(form, "here"); urlIn.focus();
        }
        else if (e === "bad" && email.value.trim()) { invalid(email); email.focus(); }
        else if (e === "bad") { showErr(form, "link"); invalid(urlIn); urlIn.focus(); }
        else showErr(form, "busy");
      })
      .catch(function () { busy(form, false); showErr(form, "busy"); });
  }
  function sendReport(form) {
    clearMarks(form);
    var r = $('input[name="reason"]:checked', form);
    if (!r) { var box = $(".reasons", form); if (box) box.setAttribute("data-invalid", ""); var f = $('input[name="reason"]', form); if (f) f.focus(); return; }
    busy(form, true);
    post("/api/report", { game: form.getAttribute("data-game"), reason: r.value, browser: deviceId() })
      .then(function (j) {
        busy(form, false);
        if (j && (j.ok || j.e === "nogame")) return sent(form);
        showErr(form, "busy");
      })
      .catch(function () { busy(form, false); showErr(form, "busy"); });
  }

  /* ---- More on a kind's page: the rest of the kind, a page at a time (a topic's page, chat Topics: data-topic, the topic's games) ---- */
  function more(btn) {
    var kind = btn.getAttribute("data-more"), topic = btn.getAttribute("data-topic"), from = parseInt(btn.getAttribute("data-from"), 10) || 0, ul = $(".tiles-all");
    if (!ul || !window.fetch) return;
    btn.setAttribute("aria-busy", "true");
    window.fetch("/api/" + encodeURIComponent(LANG) + "/games?" + (topic ? "topic=" + encodeURIComponent(topic) : "kind=" + encodeURIComponent(kind)) + "&from=" + from + "&n=60", { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        btn.removeAttribute("aria-busy");
        if (!j || !j.ok) return;
        var firstNew = null;
        (j.games || []).forEach(function (g) {
          if ($('li.tile[data-game="' + g.id + '"]', ul)) return;
          var li = build(g, false);
          if (li) { ul.appendChild(li); firstNew = firstNew || li; }
        });
        paintStars();
        paintTicks();
        if (j.next == null) btn.hidden = true; else btn.setAttribute("data-from", String(j.next));
        var a = firstNew && $(".tile-a", firstNew);
        if (a) { try { a.focus({ preventScroll: true }); } catch (e) { a.focus(); } }
      })
      .catch(function () { btn.removeAttribute("aria-busy"); });
  }

  /* ---- search (chat S, 24 Nov 2026; plan 2.17 item 5) ----
     The magnifier (#find-b, drawn by the Worker where the language has 40 games or more) opens #sheet-find: a field and the
     rows' own tiles, at most FIND_MAX, best match first (rankOf above), then in the order of the page's rows. The list comes
     once, when the sheet first opens (/api/<lang>/names, kept 5 minutes like the dice's). Nothing typed, nothing shown;
     nothing found: "Nothing here." and Add a game. A search that finds nothing, at FIND_MISS characters or more, is sent once
     per term and page view, as words only, when the player stops typing (FIND_WAIT), presses search or closes the sheet;
     never one that holds "@", "://" or 6 digits in a row (a person's address or number), which the Worker drops anyway.
     On a computer "/" opens it too, except while typing in a field. */
  var FIND_MAX = 24, FIND_MISS = 3, FIND_WAIT = 1500, KIND_OK = /^(words|numbers|maps|knowledge|music|screen|sport|other)$/;
  var findList = null, findAsk = null, findSent = {}, findTimer = 0, findLast = null;
  function ringOf(id) {                                     // a coin's ring colour from the game's id, as the Worker draws it (util.js ring)
    var h = 2166136261;
    for (var i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return "t" + (h % 12);
  }
  function findLoad() {
    if (findList || findAsk || !window.fetch) return;
    findAsk = window.fetch("/api/" + encodeURIComponent(LANG) + "/names", { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        findAsk = null;
        if (!j || !j.ok || !Array.isArray(j.games)) return;
        var en = !!D.lgLang && D.lgLang !== LANG, list = [];
        j.games.forEach(function (x, i) {
          if (!Array.isArray(x) || !GAME_ID.test(x[0] || "") || typeof x[2] !== "string") return;
          var lg = SAFE.test(x[1] || ""), kind = KIND_OK.test(x[4] || "") ? x[4] : "other";
          if (!lg && !/^[a-z0-9-]{1,64}$/.test(x[1] || "")) return;
          list.push({ i: i, f: foldGame(x[2], x[3], W["cat." + kind], LANG), g: { id: x[0], slug: lg ? "" : x[1], url: lg ? x[1] : "", name: x[2], kind: kind,
            ring: ringOf(x[0]), logicers: lg, en: lg && en, pic: lg ? null : x[5], logo: lg ? x[5] : null, inside: !lg && x[6] === 1 ? "/" + LANG + "/g/" + x[1] + "/play/" : "",
            rate: !lg && typeof x[7] === "number" ? x[7] : null,       // the average where it shows (chat Hooks)
            back: !lg && typeof x[8] === "number" ? x[8] : null, mins: !lg && x[9] >= 1 ? x[9] : null } });   // who comes back, its minutes (chat Fix)
        });
        findList = list;
        findRun();
      })
      .catch(function () { findAsk = null; });
  }
  function findRun() {
    var dlg = $("#sheet-find");
    if (!dlg) return;
    var input = $(".find-q", dlg), ul = $(".find-tiles", dlg), nf = $(".find-nf", dlg);
    var raw = input ? input.value : "", q = fold(raw, LANG);
    if (q && findList && q === findLast) return;            // the same search (a space typed): nothing changes, its wait runs on
    window.clearTimeout(findTimer);
    if (!q && findList && dlg.classList.contains("is-pick")) {   // the picker before a word: the page's top games that play here (chat Stay)
      clear(ul); nf.hidden = true; findLast = "";
      findList.filter(function (x) { return x.g.inside; }).slice(0, FIND_MAX).forEach(function (x) { var li = build(x.g, false); if (li) ul.appendChild(li); });
      var pm = readMine(); paintStars(pm); paintTicks(pm);
      return;
    }
    if (!q || !findList) { clear(ul); nf.hidden = true; findLast = q && !findList ? null : ""; return; }
    findLast = q;
    var hits = [];
    findList.forEach(function (x) { var r = rankOf(x.f, q); if (r >= 0) hits.push({ r: r, i: x.i, g: x.g }); });
    hits.sort(function (a, b) { return a.r - b.r || a.i - b.i; });
    clear(ul);
    hits.slice(0, FIND_MAX).forEach(function (h) { var li = build(h.g, false); if (li) ul.appendChild(li); });
    nf.hidden = !!ul.children.length;
    if (!ul.children.length) findTimer = window.setTimeout(function () { findMiss(q, raw); }, FIND_WAIT);
    var m = readMine();
    paintStars(m);
    paintTicks(m);
  }
  function findMiss(q, raw) {                               // sent once per term and page view, as words only
    if (Array.from(q).length < FIND_MISS || findSent[q] || /@|:\/\//.test(String(raw).normalize("NFKC")) || /\d{6}/.test(q)) return;
    findSent[q] = 1;
    beacon("/api/miss", { lang: LANG, q: String(raw).trim().slice(0, 200) });
  }
  function findDone() {                                     // pressed search, or closed the sheet: a search that found nothing goes now
    var dlg = $("#sheet-find"), input = dlg && $(".find-q", dlg);
    window.clearTimeout(findTimer);
    if (!input || !findList) return;
    var q = fold(input.value, LANG);
    if (q && q === findLast && !$(".find-tiles", dlg).children.length) findMiss(q, input.value);
  }
  function findOpen() { findLast = null; findLoad(); findRun(); }
  /* the head with search: four 44 px buttons would push the page's name onto another line on a phone, so there the dice gives
     way (search takes its place). Measured, not guessed: it shows wherever it fits beside the name as it is, adding no line
     and breaking no word ("Portu-guês"). */
  function nameLines(h) {
    var r = doc.createRange(), t = {};
    r.selectNodeContents(h);
    Array.prototype.forEach.call(r.getClientRects(), function (x) { if (x.width > 1) t[Math.round(x.top)] = 1; });
    return Object.keys(t).length;
  }
  /* Chat Q3, 27 Nov 2026: and never a word of the name cut in two, with search or without. On a narrow phone "Play Azərbaycanca"
     (360 px), "Play ქართული" or "Play Українська" (320 px) cut the name inside its word: there the dice gives way where that mends
     it, and where even that is not enough, the name is drawn a step smaller (two steps at most). */
  function cutWord(h) {
    var w = doc.createTreeWalker(h, 4), n, m, re = /\S+/g;
    while ((n = w.nextNode())) {
      re.lastIndex = 0;
      while ((m = re.exec(n.textContent))) {
        var r = doc.createRange(), t = {}, k = 0;
        r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        Array.prototype.forEach.call(r.getClientRects(), function (x) { if (x.width > 1 && !t[Math.round(x.top)]) { t[Math.round(x.top)] = 1; k++; } });
        if (k > 1) return true;
      }
    }
    return false;
  }
  /* the language's place in the race (chat Tail, 30 Nov 2026) sits on the line of "by Logicers": where it would drop to a line of
     its own (a 320 px phone with three buttons), it keeps only its place ("#9"), and if even that would drop, the dice gives way
     for it, as for the name, so the head is no higher */
  function placeOff(top) {
    var p = $(".place", top), by = $(".brand-by", top);
    return !!(p && by && Math.abs(p.getBoundingClientRect().top - by.getBoundingClientRect().top) > 3);
  }
  /* "#9 · 12 in all", then "#9" alone; with all (the last pass, once the dice has had its turn) a smaller gap, then "by Logicers"
     a size smaller, before the place would take a line of its own (chat Q4, 3 Dec 2026: Somali at 320 px, "Logicers ayaa sameeyay") */
  function fitPlace(top, all) {
    var p = $(".place", top), by = $(".brand-by", top);
    if (!p) return;
    p.classList.remove("place-short", "place-tight", "place-sm");
    if (by) by.classList.remove("brand-by-sm");
    if (!placeOff(top)) return;
    p.classList.add("place-short");
    if (!all || !placeOff(top)) return;
    p.classList.add("place-tight");
    if (by && placeOff(top)) { by.classList.add("brand-by-sm"); p.classList.add("place-sm"); }   // both a size smaller: one line, no height more
  }
  function fitDice() {
    var top = $(".top-lang"), h = top && $(".brand", top), a = top && $("#dice", top);
    if (!h) return;
    if (a) a.classList.remove("dice-off");
    fitPlace(top);
    h.classList.remove("brand-fit", "brand-fit2", "brand-fit3");
    if (a && !a.hidden) {
      var find = !!$("#find-b", top), words = String(h.textContent || "").trim().split(/\s+/).length;
      a.classList.remove("dice-off");
      var on = nameLines(h), cut = cutWord(h), off = placeOff(top);
      if (find || cut || off) {
        a.classList.add("dice-off");
        if (find && on <= nameLines(h) && on <= words && !cut && !off) a.classList.remove("dice-off");   // never a line more, never a word broken in two
      }
      if (a.classList.contains("dice-off")) fitPlace(top);                // with the dice away, the place may have its whole line back
    }
    fitPlace(top, true);
    if (cutWord(h)) { h.classList.add("brand-fit"); if (cutWord(h)) { h.classList.remove("brand-fit"); h.classList.add("brand-fit2"); if (cutWord(h)) { h.classList.remove("brand-fit2"); h.classList.add("brand-fit3"); } } }
    /* chat Frame, 27 Nov 2026 (check.py section 12, Malay with every word half as long again): on a computer the name keeps to one
       line; where the buttons' words would push it onto a second, it is drawn a step smaller (two steps at most). A phone may take two. */
    h.classList.remove("brand-wide", "brand-wide2"); top.classList.remove("q-low");
    if (nameLines(h) > 1) top.classList.add("q-low");       // the intro's "?" takes no line from the name (22 Dec 2026)
    if ((doc.documentElement.clientWidth || 0) >= 1024 && nameLines(h) > 1) {
      h.classList.add("brand-wide");
      if (nameLines(h) > 1) { h.classList.remove("brand-wide"); h.classList.add("brand-wide2"); }
    }
    fitQ(top);
  }
  /* the small "?" of a phone's head (22 Dec 2026; portal.css .q-at): after the place, or, where that line has too little room left before the
     buttons and the name's first line has more, at that line's end; drawn only once it has its place */
  var Q_ROOM = 42;
  function fitQ(top) {
    var q = $(".q-at", top), acts = $(".top-acts", top), rtl = doc.documentElement.dir === "rtl", a, b, r, l;
    if (!q || !acts) return;
    q.classList.remove("is-up", "is-near");
    a = acts.getBoundingClientRect(); b = q.getBoundingClientRect();
    b = rtl ? b.left - a.right : a.left - b.left;
    if (b < Q_ROOM) {
      r = doc.createRange(); r.selectNodeContents($(".brand", top));
      l = Array.prototype.filter.call(r.getClientRects(), function (x, i, all) { return x.width && x.top < all[0].top + all[0].height / 2; });
      if (b < Math.min.apply(null, l.map(function (x) { return rtl ? x.left - a.right : a.left - x.right; }))) q.classList.add("is-up"); else q.classList.add("is-near");
    }
    q.classList.add("is-in");
  }

  /* a kind page's head (chat Q5, 4 Dec 2026): it has no dice to give way, so where the magnifier pushes the name onto a second line
     on a phone ("Play Nederlands" at 320 px, once Dutch passed 40 games), the name is drawn a step smaller, two steps at most; where
     even that is not one line, it stays as it was */
  function fitSub() {
    var h = $(".top-sub.has-find .brand");
    if (!h) return;
    h.classList.remove("brand-fit", "brand-fit2");
    if (nameLines(h) < 2) return;
    h.classList.add("brand-fit");
    if (nameLines(h) < 2) return;
    h.classList.remove("brand-fit"); h.classList.add("brand-fit2");
    if (nameLines(h) > 1) h.classList.remove("brand-fit2");
  }

  /* ---- My Logicers (chat M, 26 Nov 2026) ----
     The page data's "me" (pages.js meOf): the bridge's address on logicers.com, My Logicers' address in the page's language (or
     English) and its name there, and how Logicers writes a Logicer number in that language ("№{n}", "n.º {n}"…). The bridge is
     opened once a page view, after the page has settled, in a hidden frame; every message waits a few seconds at most, and a
     page whose bridge never answers works exactly as before. Nothing about the player goes anywhere but logicers.com, and Yours
     goes there only when the device keeps a My Logicers code (the bridge refuses it otherwise). */
  var ME = D.me && typeof D.me === "object" && typeof D.me.bridge === "string" ? D.me : null;
  var meBr = null, meCode = false, meT = 0, meAsk = 0;
  function bridge(op, data) {
    if (!ME || !window.postMessage || !IN_LANG) return Promise.resolve(null);
    if (!meBr) {
      var origin = "";
      try { origin = new URL(ME.bridge).origin; } catch (e) { origin = ""; }
      if (!/^https:\/\/|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return Promise.resolve(null);
      meBr = { origin: origin, wait: {} };
      meBr.ready = new Promise(function (resolve) { meBr.go = resolve; window.setTimeout(function () { resolve(false); }, 8000); });
      window.addEventListener("message", function (e) {
        var x = e.data;
        if (!meBr || e.origin !== meBr.origin || !x || typeof x !== "object" || x.lg !== "play" || e.source !== (meBr.frame && meBr.frame.contentWindow)) return;
        if (x.op === "ready") { meBr.go(true); return; }
        var w = meBr.wait[x.id];
        if (w) { delete meBr.wait[x.id]; w(x); }
      });
      var f = doc.createElement("iframe");
      f.className = "me-frame"; f.src = ME.bridge; f.title = "My Logicers"; f.tabIndex = -1; f.hidden = true;
      f.setAttribute("aria-hidden", "true");
      doc.body.appendChild(f);
      meBr.frame = f;
    }
    var b = meBr;
    return b.ready.then(function (ok) {
      if (!ok || !b.frame.contentWindow) return null;
      return new Promise(function (resolve) {
        var id = "m" + (++meAsk) + "-" + Date.now().toString(36);
        b.wait[id] = resolve;
        window.setTimeout(function () { if (b.wait[id]) { delete b.wait[id]; resolve(null); } }, op === "hello" ? 9000 : 6000);
        b.frame.contentWindow.postMessage({ lg: "play", op: op, id: id, data: data || null }, b.origin);
      });
    });
  }
  /* Yours as it goes to My Logicers (pmClean keeps the rest out: the week's games stay on this device, for its vote) */
  function meRec(m) { return pmClean({ star: m.star, t: m.t, g: m.g, played: m.played, streak: m.streak, lang: get("portal.lang") || "" }); }
  /* what came from My Logicers, merged into Yours here; the page is drawn again where it changed. push: send the merged copy back
     when it holds something the other did not */
  function meTake(remote, push) {
    var m = readMine(), was = JSON.stringify(meRec(m)), merged = pmMerge(remote, meRec(m));
    if (JSON.stringify(merged) !== was) {
      var ids = JSON.stringify(yoursIds(m));
      m.star = merged.star.slice(); m.t = merged.t; m.g = merged.g; m.played = merged.played; m.streak = merged.streak;
      saveMine(m);
      paintStars(m); paintTicks(m); paintVote(m);
      if (JSON.stringify(yoursIds(m)) !== ids) renderMine();
    }
    if (push && JSON.stringify(merged) !== JSON.stringify(pmClean(remote))) mePut();
  }
  function mePut() {
    var data = { play: meRec(readMine()) }, ls = lsLook();
    if (lmHas(ls)) data.lists = ls;                                   // Lists (7 Dec 2026): a device with none sends none
    return bridge("put", data).then(function (r) {
      if (r && r.ok && r.kept && r.play) meTake(r.play, false);
      if (r && r.ok && r.kept && r.lists) lsTake(r.lists, false);
    });
  }
  /* a change here (a game saved or unsaved, a game played) goes to My Logicers a moment later, on a device that keeps a code */
  function mePush() {
    if (!meCode) return;
    window.clearTimeout(meT);
    meT = window.setTimeout(mePut, 300);
  }
  /* the names of the saved games as the API gives them now (a game's name can change), for My Logicers' list */
  function meNames(list) {
    var m = readMine(), ch = false;
    list.forEach(function (g) {
      if (!g || m.star.indexOf(g.id) < 0 || typeof g.name !== "string") return;
      var v = g.logicers ? [LANG, "", g.name, SAFE.test(g.url || "") ? g.url : ""] : [LANG, g.slug || "", g.name, ""];
      if (!v[1] && !v[3]) return;
      if (JSON.stringify(m.g[g.id]) !== JSON.stringify(v)) { m.g[g.id] = v; ch = true; }
    });
    if (ch) { saveMine(m); mePush(); }
  }
  /* a game saved here: its language, its slug and its name as the page shows them (a Logicers game: its own address) */
  function metaOf(btn) {
    var li = closest(btn, "li.tile"), art = closest(btn, "article.game");
    var nm = li ? $(".tile-name", li) : art ? $(".game-name", art) : null, name = nm ? String(nm.textContent || "").trim() : "";
    if (!name) return null;
    if (art) { var g = /^\/([a-z]{2,3}(?:-[a-z]{4})?)\/g\/([a-z0-9-]{1,64})\/$/.exec(window.location.pathname); return g ? [g[1], g[2], name, ""] : null; }
    var href = nm.getAttribute("href") || "", p = /^\/([a-z]{2,3}(?:-[a-z]{4})?)\/g\/([a-z0-9-]{1,64})\/$/.exec(href);
    if (p) return [p[1], p[2], name, ""];
    var own = li.getAttribute("data-url") || href;          // Logicers' own play inside Play: their own address is on the tile (chat Stay)
    return li.classList.contains("tile-lg") && SAFE.test(own) ? [LANG, "", name, own] : null;
  }
  /* the mark: Logicers' three dots, and the Logicer number of this device when it has one (portal.me, as the bridge last said) */
  function meNum(n) {
    if (typeof n === "number" && n >= 1 && n <= 1e9 && Math.floor(n) === n) put("portal.me", String(n));
    else if (n === null) { try { window.localStorage.removeItem("portal.me"); } catch (e) { /* nothing kept */ } }
    paintMark();
  }
  function paintMark() {
    var a = $("#me-mark"), t = a && $(".me-mark-n", a);
    if (!a || !t || !ME) return;
    var n = +(get("portal.me") || 0), txt = n >= 1 ? String(ME.nf || "№{n}").replace("{n}", fmt(n)) : "", label = ME.name + (txt ? ", " + txt : "");
    if (t.textContent !== txt) t.textContent = txt;
    t.hidden = !txt;
    a.setAttribute("aria-label", label);
    a.setAttribute("title", label);
    fitMark();
  }
  /* the number shows where it fits beside Yours, the flame and the run without a line more; else the dots alone (the number stays
     in the mark's name); and where even the dots would push Yours onto another line or cut its word, the mark gives way, as the
     dice gives way to search: the row is never fuller than it would be without the mark */
  function fitMark() {
    var a = $("#me-mark"), t = a && $(".me-mark-n", a), top = closest(a, ".row-top, .row-mine"), h = top && $(".row-h, .mine-h", top);
    if (!a || !t || !top || !h) return;
    a.classList.remove("me-mark-tight", "me-mark-off");
    if (top.offsetParent === null) return;
    var size = function () { return [nameLines(h), h.scrollWidth > h.clientWidth + 1 ? 1 : 0, top.scrollWidth > top.clientWidth + 1 ? 1 : 0]; };
    a.classList.add("me-mark-off");
    var base = size();
    a.classList.remove("me-mark-off");
    var worse = function () { var x = size(); return x[0] > base[0] || x[1] > base[1] || x[2] > base[2]; };
    if (!worse()) return;
    if (!t.hidden) { a.classList.add("me-mark-tight"); if (!worse()) return; }
    a.classList.add("me-mark-off");
  }
  function meHello() {
    bridge("hello").then(function (r) {
      if (!r || !r.ok) return;
      meNum(typeof r.n === "number" ? r.n : null);
      meCode = r.code === true;
      if (meCode) { meTake(r.play || null, true); if ("lists" in r) lsTake(r.lists || null, true); }
    });
  }
  /* after the page has settled: its load, a moment, and the browser's next quiet time */
  function meStart() {
    if (!ME || !IN_LANG) return;
    var go = function () {
      window.setTimeout(function () {
        if (window.requestIdleCallback) window.requestIdleCallback(meHello, { timeout: 2000 }); else meHello();
      }, 1200);
    };
    if (doc.readyState === "complete") go(); else window.addEventListener("load", go);
  }

  /* ---- Lists (chat Look, 7 Dec 2026; server/portal/README.md, "Lists") ----
     What the device keeps (the contract chat Mine carries to My Logicers): portal.lists = { v: 1, made: { <code>: <key> },
     joined: { <code>: { tok, id, name } } }; nothing else of a list is a secret. portal.spc is this device's own cache of what its
     lists look like (name, how many games, the first coins), so the row under Yours is drawn at once and the answer moves nothing.
     A list this device made is never dropped here: only Delete takes its key away (and Leave a membership). */
  /* lists-store: from here (server/portal/test/test_look.mjs runs this block as it stands) */
  var SP_CODE = /^[23456789abcdefghjkmnpqrstvwxyz]{10}$/, SP_SECRET = /^[A-Za-z0-9_-]{32}$/, SP_MID = /^[23456789abcdefghjkmnpqrstvwxyz]{8}$/;
  var HOVER = !!(window.matchMedia && window.matchMedia("(hover: hover)").matches);
  function readLists() {
    var x = null, out = { v: 1, made: {}, joined: {} };
    try { x = JSON.parse(get("portal.lists") || "null"); } catch (e) { x = null; }
    if (!x || typeof x !== "object") return out;
    var made = pmObj(x.made) || {}, joined = pmObj(x.joined) || {};
    Object.keys(made).forEach(function (c) { if (SP_CODE.test(c) && typeof made[c] === "string" && SP_SECRET.test(made[c])) out.made[c] = made[c]; });
    Object.keys(joined).forEach(function (c) {
      var j = pmObj(joined[c]);
      if (SP_CODE.test(c) && j && typeof j.tok === "string" && SP_SECRET.test(j.tok)) out.joined[c] = { tok: j.tok, id: SP_MID.test(j.id || "") ? j.id : "", name: typeof j.name === "string" ? j.name.slice(0, 20) : "" };
    });
    return out;
  }
  function saveLists(l) { put("portal.lists", JSON.stringify({ v: 1, made: l.made || {}, joined: l.joined || {} })); }
  /* the device's lists in the row's order (after New list): the ones it made, then the ones it joined; 20 at most (what /api/sp/few
     answers) */
  function listCodes(l) {
    var out = [];
    Object.keys(l.made).concat(Object.keys(l.joined)).forEach(function (c) { if (out.indexOf(c) < 0) out.push(c); });
    return out.slice(0, 20);
  }
  function readCache() { var c = null; try { c = JSON.parse(get("portal.spc") || "null"); } catch (e) { c = null; } return pmObj(c) || {}; }
  function keepCache(code, v) {
    var c = readCache();
    if (v) c[code] = v; else delete c[code];
    var keys = Object.keys(c);
    if (keys.length > 40) keys.slice(0, keys.length - 40).forEach(function (k) { delete c[k]; });
    put("portal.spc", JSON.stringify(c));
  }
  /* a play marks the lists this device has joined that hold the game (the server checks each one) on the device's own day */
  function hitBody(id) {
    var b = { game: id, id: deviceId() }, j = readLists().joined, sp = Object.keys(j).slice(0, 20).map(function (c) { return [c, j[c].tok]; });
    if (sp.length) { b.sp = sp; b.day = localDay(); }
    return b;
  }
  /* lists-store: to here */

  /* ---- Lists in My Logicers (chat Mine, 7 Dec 2026; server/portal/README.md, "Lists in My Logicers") ----
     On a device that keeps a My Logicers code, the lists it made (their keys) and the lists it joined (its memberships) ride in the
     locked box as Yours does: the bridge carries them (lmMerge, above), so a list made on one device is edited on another with the
     same code. portal.lists stays as Look wrote it; portal.lsync is this device's own note of when each entry last changed (never
     synced), so a merge can tell a new entry from an old one and a list that ended from one never heard of:
       { v: 1, e: { "m<code>" | "j<code>": { s: what the entry was, cn: the name the cache gave, n: the name carried, t } },
         off: { made: { code: when }, joined: { code: when } } }
     A change made on a page that has no bridge (a list's own page) is stamped when it is made and reaches My Logicers at the next
     language, kind or game page. */
  function lsLoad() {
    var m = null;
    try { m = JSON.parse(get("portal.lsync") || "null"); } catch (e) { m = null; }
    m = pmObj(m);
    if (!m) return { e: null, off: { made: {}, joined: {} } };
    var f = pmObj(m.off) || {};
    return { e: pmObj(m.e) || {}, off: { made: pmObj(f.made) || {}, joined: pmObj(f.joined) || {} } };
  }
  function lsName(code) { var c = readCache()[code]; return c && typeof c.name === "string" ? c.name : ""; }
  function lsSig(kind, v) { return kind === "made" ? v : [v.tok, v.id, v.name].join("|"); }
  /* the device's lists as a record; what changed since the last look (an entry new, changed, named or gone) is stamped now, and
     on a device with no note yet what it holds is of unknown age (t 1) */
  function lsLook() {
    var L = readLists(), m = lsLoad(), unknown = !m.e, was = m.e || {}, now = {}, rec = lmNew(), at = Date.now();
    [["made", "m"], ["joined", "j"]].forEach(function (kk) {
      var kind = kk[0], p = kk[1];
      Object.keys(L[kind]).forEach(function (c) {
        var v = L[kind][c], w = was[p + c], cur = lsName(c), s = lsSig(kind, v);
        var named = !!(cur && (!w || cur !== w.cn)), n = named ? cur : w ? w.n : cur;
        var t = w && w.s === s && !named ? w.t : unknown ? 1 : at;
        now[p + c] = { s: s, cn: cur, n: n || "", t: t };
        rec[kind][c] = kind === "made" ? { k: v, n: n || "", t: t } : { tok: v.tok, id: v.id, name: v.name, n: n || "", t: t };
        delete m.off[kind][c];
      });
      Object.keys(was).forEach(function (k) { if (k.charAt(0) === p && !now[k]) m.off[kind][k.slice(1)] = at; });
    });
    rec.off = m.off;
    var out = lmClean(rec), note = JSON.stringify({ v: 1, e: now, off: out.off });
    if (note !== get("portal.lsync")) put("portal.lsync", note);
    return out;
  }
  /* a merged record becomes the device's lists: an entry that came or changed is written, one that ended is taken off; an entry the
     merge only left out for its cap stays */
  function lsApply(merged) {
    var L = readLists(), m = lsLoad(), e = m.e || {}, ch = false;
    [["made", "m"], ["joined", "j"]].forEach(function (kk) {
      var kind = kk[0], p = kk[1];
      Object.keys(merged[kind]).forEach(function (c) {
        var x = merged[kind][c], v = kind === "made" ? x.k : { tok: x.tok, id: x.id, name: x.name };
        if (JSON.stringify(L[kind][c]) !== JSON.stringify(v)) { L[kind][c] = v; ch = true; }
        e[p + c] = { s: lsSig(kind, v), cn: lsName(c), n: x.n, t: x.t };
      });
      Object.keys(merged.off[kind]).forEach(function (c) { if (L[kind][c]) { delete L[kind][c]; ch = true; } delete e[p + c]; });
    });
    if (ch) saveLists(L);
    put("portal.lsync", JSON.stringify({ v: 1, e: e, off: merged.off }));
    if (ch) paintLists(true);
  }
  /* what came from My Logicers, merged into the device's lists; push: send the merged copy back when it holds something the other did not */
  function lsTake(remote, push) {
    var rec = lsLook(), merged = lmMerge(remote, rec);
    if (JSON.stringify(merged) !== JSON.stringify(rec)) lsApply(merged);
    if (push && JSON.stringify(merged) !== JSON.stringify(lmClean(remote))) { window.clearTimeout(meT); meT = window.setTimeout(mePut, 300); }
  }
  /* saveLists as space.js and the sheets call it (window.PL.saveLists): the same write, with the change stamped and sent on */
  function lsSave(l) { lsLook(); saveLists(l); lsLook(); mePush(); }
  function spEvent(name, id) { try { doc.dispatchEvent(new CustomEvent(name, { detail: { id: id } })); } catch (e) { /* an old browser: space.js asks again on its own */ } }
  /* a list's coin, as the Worker draws it (space_pages.js mosaic): up to four of its games' coins; past four, "+n" in the fourth place */
  /* a coin with no logo (chat Polish, P4): its first letter or two in its ring colour, its kind's icon small in the corner; the
     Worker's coinLetters (pages.js) is the same rule: the first letter of the first two words where the script has capitals,
     one letter in any other, up to two digits for a name that starts with a number */
  var SEG = null, NOTW = /[\s.,:;!?'"()\[\]\/&+_\-–—·]+/, NUM0 = /^[0-9]/, CASED = null;
  try { SEG = window.Intl && Intl.Segmenter ? new Intl.Segmenter("en", { granularity: "grapheme" }) : null; } catch (e) { SEG = null; }
  try { NOTW = new RegExp("[^\\p{L}\\p{M}\\p{N}]+", "u"); NUM0 = new RegExp("^\\p{N}", "u"); CASED = new RegExp("^[\\p{Lu}\\p{Ll}\\p{Lt}]", "u"); } catch (e) { /* an old browser: spaces and marks only */ }
  function firstOf(w) {
    if (SEG) { var it = SEG.segment(w)[Symbol.iterator]().next(); return it.done ? "" : it.value.segment; }
    return Array.from ? Array.from(w)[0] || "" : w.charAt(0);
  }
  function letters(name) {
    var words = String(name || "").normalize ? String(name || "").normalize("NFC").split(NOTW).filter(Boolean) : String(name || "").split(NOTW).filter(Boolean);
    if (!words.length) return "";
    if (NUM0.test(words[0])) return (Array.from ? Array.from(words[0]) : words[0].split("")).filter(function (c) { return NUM0.test(c); }).slice(0, 2).join("");
    var a = firstOf(words[0]), cased = CASED ? CASED.test(a) : a.toUpperCase() !== a.toLowerCase();
    return (a + (words[1] && cased ? firstOf(words[1]) : "")).toUpperCase();
  }
  function face(el, name, kind) {
    var l = doc.createElement("span"); l.className = "cl"; l.setAttribute("aria-hidden", "true"); l.setAttribute("dir", "auto"); l.textContent = letters(name);
    el.appendChild(l); el.appendChild(icon("k-" + kind, "ck"));
  }
  function spCoin(c) {
    var lg = !!c.logo && /^[a-z0-9]{2,12}$/.test(c.logo), kind = KIND_OK.test(c.kind || "") ? c.kind : "other";
    var el = doc.createElement("span");
    el.className = "sp-mc " + (/^t\d{1,2}$/.test(c.ring || "") ? c.ring : ringOf(c.id || "")) + (lg ? " sp-mc-lg" : "");
    if (lg) { var s = icon("lg-" + c.logo, "sp-ml sp-ml-lg"); s.setAttribute("class", "sp-ml sp-ml-lg"); el.appendChild(s); }
    else if (c.pic && /^\/p\/[a-z0-9-]{1,40}\/[0-9a-f]{16}\.(png|jpg|webp)$/.test(c.pic)) {
      if (typeof c.name === "string" && letters(c.name)) el.appendChild(letterUnder(c.name, "cl"));
      var i = doc.createElement("img"); i.className = "sp-ml ov"; i.src = c.pic; i.alt = ""; i.width = 64; i.height = 64; i.decoding = "async"; el.appendChild(i);
    } else if (typeof c.name === "string" && letters(c.name)) face(el, c.name, kind);
    else el.appendChild(icon("k-" + kind, "sp-mi"));
    return el;
  }
  function spMosaic(coins, n) {
    coins = (coins || []).slice(0, 4);
    var box = doc.createElement("span"), more = n > 4, cells = [];
    box.setAttribute("aria-hidden", "true");
    if (!coins.length) { var z = doc.createElement("span"); z.className = "sp-mc sp-mz"; z.appendChild(icon("k-other", "sp-mi")); cells.push(z); }
    else coins.slice(0, more ? 3 : 4).forEach(function (c) { cells.push(spCoin(c)); });
    if (coins.length && more) {
      var m = doc.createElement("span"), t = doc.createElement("span");
      m.className = "sp-mc sp-mn"; t.className = "sp-mn-t"; t.setAttribute("dir", "ltr"); t.textContent = "+" + fmt(n - 3); m.appendChild(t); cells.push(m);
    }
    box.className = "sp-mo mo" + cells.length;
    cells.forEach(function (c) { box.appendChild(c); });
    return box;
  }
  /* a list of this device's own or one it joined, as a 44 px coin in Yours' line (chat Hooks, 12 Dec 2026, Look's "Left 1": in the Lists
     row it showed only after the page had drawn, and the rows under it moved). Its coin is the list's coins in one, in the list's ring
     colour; one link, named by the list. It opens to play (chat Playlist, 8 Dec 2026: "everyday i open the list and just play it"):
     /s/<code>/#play goes straight into the first game of today not played yet (space.js); the list's page is one tap back from there */
  function spTile(code, v) {
    var li = doc.createElement("li"), a = doc.createElement("a");
    var name = v && typeof v.name === "string" ? v.name : "";
    li.className = "tile " + ringOf(code) + " is-0 space-tile space-own mine-sp" + (name ? "" : " is-wait");
    li.setAttribute("data-space", code);
    a.className = "tile-a space-a"; a.href = "/s/" + code + "/#play";
    a.setAttribute("aria-label", name || W["sp.lists"] || ""); a.setAttribute("title", name || W["sp.lists"] || "");
    a.setAttribute("dir", "auto");
    a.appendChild(spMosaic(v ? v.c : [], v ? v.n : 0));
    li.appendChild(a);
    return li;
  }
  var spAsked = 0;
  function paintLists(fresh) {
    /* the device's lists sit at the start of Yours' line on a language's page (chat Hooks: Look's "Left 1"), so nothing moves when
       they come; the Lists row keeps what the Worker drew (New list and the language's featured lists) and is never shown or hidden here */
    var ul = PAGE === "lang" ? $("#row-mine ul.mine-l") : null;
    if (!ul) { listsGot = true; mineShow(); return; }
    var codes = listCodes(readLists()), cache = readCache();
    $$("li.space-own", ul).forEach(function (li) { ul.removeChild(li); });
    var ps = $("li.mine-pass", ul), at = ps ? ps.nextSibling : ul.firstChild;   // the passport stays the first coin (chat Passport)
    codes.forEach(function (c) {                              // then these, in the device's order
      if (cache[c] && cache[c].gone) return;
      ul.insertBefore(spTile(c, cache[c]), at);
    });
    listsGot = true; mineShow();
    if (!fresh || !codes.length || !window.fetch) return;
    var ask = ++spAsked;
    window.fetch("/api/sp/few?c=" + codes.join(","), { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (ask !== spAsked || !j || !j.ok) return;
        (j.lists || []).forEach(function (x) {
          if (!SP_CODE.test(x.code || "")) return;
          keepCache(x.code, { name: String(x.name || "").slice(0, 40), n: +x.n || 0, c: (x.coins || []).slice(0, 4).map(function (c) { return { id: c.id, kind: c.kind, ring: c.ring, pic: c.pic || "", logo: c.logo || "" }; }) });
        });
        (j.hidden || []).concat(j.gone || []).forEach(function (c) { if (SP_CODE.test(c)) keepCache(c, { gone: 1 }); });
        paintLists(false);
      })
      .catch(function () { /* the row stays as the device drew it */ });
  }
  /* add to a list: where this device holds a list's key, beside Save on a game's page, and on each tile on a computer */
  function hasKey() { return Object.keys(readLists().made).length > 0; }
  function paintSpAdd(root) {
    var on = hasKey();
    $$("[data-sp-add].game-sp, .in-sp[data-sp-add]").forEach(function (b) { b.hidden = !on; });   // the inside page's too (chat Stay: its + is Save)
    if (!on || !HOVER || PAGE === "space" || PAGE === "inside") return;
    $$("li.tile[data-game]:not(.space-tile):not(.emb-coin):not(.tile-lg)", root || doc).forEach(function (li) {
      if ($(".tile-sp", li) || !INSIDE.test(li.getAttribute("data-inside") || "")) return;   // only a game that plays inside Play goes into a list (chat Playlist)
      var id = li.getAttribute("data-game"), star = $(".tile-star", li);
      if (!GAME_ID.test(id || "") || !star) return;
      var b = doc.createElement("button");
      b.className = "tile-sp"; b.type = "button"; b.setAttribute("data-sp-add", id);
      b.setAttribute("aria-label", W["sp.lists"] || ""); b.setAttribute("title", W["sp.lists"] || "");
      b.appendChild(icon("i-list"));
      li.insertBefore(b, star);
    });
  }
  /* what a tile or a game's page says of its game, for the sheet that adds it to a list */
  function gameOf(btn) {
    var id = btn.getAttribute("data-sp-add"), li = closest(btn, "li.tile"), art = li ? null : $("article.game"), ins = !li && !art && PAGE === "inside";
    var nm = li ? $(".tile-name", li) : art ? $(".game-name", art) : ins ? $(".in-name-t") : null, href = li ? (nm ? nm.getAttribute("href") : "") : window.location.pathname;
    var p = /^\/([a-z]{2,3}(?:-[a-z]{4})?)\/g\/([a-z0-9-]{1,64})\//.exec(href || ""), host = li || art || (ins ? $(".in-name") : null);   // the inside page's bar (chat Playlist)
    var img = host && $("img.tile-logo, img.game-logo, img.in-logo", host), lgo = host && $("svg.tile-logo use", host);
    var ring = host && /\bt(\d{1,2})\b/.exec(host.className), kind = ins ? btn.getAttribute("data-kind") : host ? host.getAttribute("data-kind") : "";
    return { id: id, name: nm ? String(nm.textContent || "").trim() : "", lang: p ? p[1] : LANG, slug: p ? p[2] : "", kind: KIND_OK.test(kind || "") ? kind : "other",
      ring: ring ? "t" + ring[1] : ringOf(id), pic: img ? img.getAttribute("src") : "", logo: lgo ? String(lgo.getAttribute("href") || "").split("#lg-")[1] || "" : "",
      logicers: !!(li && li.classList.contains("tile-lg")), url: li && li.classList.contains("tile-lg") ? (href || "") : "",
      inside: ins || !!(li ? INSIDE.test(li.getAttribute("data-inside") || "") : art && $('.game-acts a.btn-play[href$="/play/"]', art)) };
  }
  /* space.js and space.css, loaded once, when a sheet of Lists is asked for (a list's own page has them from the start) */
  var spWait = null;
  function loadSpace() {
    if (window.PLS) return Promise.resolve(window.PLS);
    if (spWait) return spWait;
    var L = D.sp && typeof D.sp === "object" ? D.sp : null, ok = /^\/a\/space\.(js|css)\?v=[0-9a-f]{10}$/;
    if (!L || !ok.test(L.js || "") || !ok.test(L.css || "")) return Promise.reject(new Error("no lists here"));
    spWait = new Promise(function (resolve, reject) {
      var css = doc.createElement("link"), js = doc.createElement("script"), n = 0;
      var done = function () { if (++n === 2) { if (window.PLS) resolve(window.PLS); else { spWait = null; reject(new Error("space.js")); } } };
      css.rel = "stylesheet"; css.href = L.css; css.onload = done; css.onerror = done;
      js.src = L.js; js.async = true; js.onload = done; js.onerror = function () { spWait = null; reject(new Error("space.js")); };
      doc.head.appendChild(css); doc.head.appendChild(js);
    });
    return spWait;
  }
  function spOpen(btn, run) {
    btn.setAttribute("aria-busy", "true");
    loadSpace().then(function (S) { btn.removeAttribute("aria-busy"); run(S); }).catch(function () { btn.removeAttribute("aria-busy"); });
  }
  /* the intro (22 Dec 2026; claude/play-intro-22dec.md): intro.js and intro.css, loaded once, on a tap on the "?" (pages.js qBtn). Where they do
     not come (or the browser has no dialogs) the tap opens About, whose name the button has */
  var introWait = null;
  function loadIntro() {
    if (window.PLIntro) return Promise.resolve(window.PLIntro);
    if (introWait) return introWait;
    var I = D.intro && typeof D.intro === "object" ? D.intro : null, ok = /^\/a\/intro\.(js|css)\?v=[0-9a-f]{10}$/;
    if (!I || !ok.test(I.js || "") || !ok.test(I.css || "") || !window.HTMLDialogElement) return Promise.reject(new Error("no intro here"));
    introWait = Promise.all([["link", I.css], ["script", I.js]].map(function (x) {
      return new Promise(function (resolve, reject) {
        var e = doc.createElement(x[0]);
        if (x[0] === "link") { e.rel = "stylesheet"; e.href = x[1]; } else { e.src = x[1]; e.async = true; }
        e.onload = resolve;
        e.onerror = function () { e.parentNode.removeChild(e); reject(new Error(x[1])); };
        doc.head.appendChild(e);
      });
    })).then(function () { if (!window.PLIntro) throw new Error("intro.js"); return window.PLIntro; });
    introWait.catch(function () { introWait = null; });
    return introWait;
  }
  function introOpen(b) {
    if (b.hasAttribute("aria-busy")) return;
    b.setAttribute("aria-busy", "true");
    loadIntro().then(function (P) { b.removeAttribute("aria-busy"); P.open(b); }).catch(function () {
      var a = $('.foot a[href^="/about/"]');
      b.removeAttribute("aria-busy");
      window.location.assign(a ? a.getAttribute("href") : "/about/");
    });
  }
  /* what space.js and intro.js share with Play: one copy of each thing (the words, the storage, the matching, the run, the sheets) */
  window.PL = { D: D, W: W, LANG: LANG, $: $, $$: $$, closest: closest, icon: icon, clear: clear, get: get, put: put, localDay: localDay, dayBack: dayBack,
    fmt: fmt, pct: pct, wordN: wordN, withN: withN, fold: fold, foldGame: foldGame, rankOf: rankOf, ringOf: ringOf, readMine: readMine, saveMine: saveMine,
    paintStars: paintStars, paintTicks: paintTicks, post: post, SAFE: SAFE, GAME_ID: GAME_ID, INSIDE: INSIDE, KIND_OK: KIND_OK, openOf: openOf,
    runNext: runNext, yoursIds: yoursIds, readLists: readLists, saveLists: lsSave, readCache: readCache, keepCache: keepCache, spMosaic: spMosaic,
    spCoin: spCoin, letters: letters, paintLists: paintLists, paintSpAdd: paintSpAdd, hold: function (on) { held = !!on; }, drawBars: drawBars, dayText: dayText, daysText: daysText, wall: function () { return onWall; }, mePush: mePush, played: played };

  /* ---- stars, comments and the ring of today's five (chat Hooks, 12 Dec 2026; claude/play-shape-11dec.md H1-H3, H5) ---- */
  var RF = null;
  try { RF = new Intl.NumberFormat(D.nt || TAG, { minimumFractionDigits: 1, maximumFractionDigits: 1 }); } catch (e) { RF = null; }
  function rateFmt(v) { return RF ? RF.format(v) : Number(v).toFixed(1); }
  /* who comes back, as a %, and a game's minutes (chat Fix, 14 Dec 2026; the Worker's pctText and minsText) */
  function pct(n) { try { return new Intl.NumberFormat(D.nt || TAG, { style: "percent", maximumFractionDigits: 0 }).format(n / 100); } catch (e) { return n + "%"; } }
  function minsText(n) {
    try { if (Intl.NumberFormat.supportedLocalesOf([D.ot || TAG]).length) return "~" + new Intl.NumberFormat(D.ot || TAG, { style: "unit", unit: "minute", unitDisplay: "short" }).format(n); } catch (e) { /* min */ }
    return "~" + fmt(n) + " min";
  }
  function paintMins() {                                    // the device's Intl may know the language's minutes where the Worker's does not
    $$(".gc-mins[data-mins]").forEach(function (x) { var n = +x.getAttribute("data-mins"), t = n >= 1 ? minsText(n) : ""; if (t && x.textContent !== t) x.textContent = t; });
  }
  /* what this device rated (game -> 1..5), the games it was asked about after a game, its own comments: kept here only */
  function readObj(k) { var o = null; try { o = JSON.parse(get(k) || "null"); } catch (e) { o = null; } return o && typeof o === "object" && !Array.isArray(o) ? o : {}; }
  function keepObj(k, o, max) { var ks = Object.keys(o); if (ks.length > max) ks.slice(0, ks.length - max).forEach(function (x) { delete o[x]; }); put(k, JSON.stringify(o)); }
  function rated(id) { var n = readObj("portal.rated")[id]; return n >= 1 && n <= 5 ? n : 0; }
  function keepRated(id, n) { var o = readObj("portal.rated"); delete o[id]; o[id] = n; keepObj("portal.rated", o, 600); }
  function playedWeek(id) { var m = readMine(); return m.week.w === utcWeek() && m.week.ids.indexOf(id) >= 0; }
  function postKeep(path, body) {                         // a POST that outlives a page left at once (the sheet's stars go on)
    return window.fetch(path, { method: "POST", credentials: "omit", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return null; }); });
  }
  /* the ring: five steps for the games played today on this device, any game; at five full, with a tick. The Today card shows
     All played today and the dice beside it then (the time to the next day is in its head). The step just made is drawn in. */
  var goalWas = -1;
  function goalK(m) { var t = localDay(), k = 0; Object.keys(m.played).forEach(function (x) { if (m.played[x] === t) k++; }); return k; }
  function goalOf() { var r = $(".gr"); return r && +r.getAttribute("data-of") || 5; }
  function goalFull(m) { return goalK(m) >= goalOf(); }
  function paintGoal(m) {
    var rings = $$(".gr");
    if (!rings.length) return;
    m = m || readMine();
    var of = +(rings[0].getAttribute("data-of") || 5) || 5, k = Math.min(goalK(m), of), full = k >= of;
    rings.forEach(function (r) {
      $$(".gr-s", r).forEach(function (c, i) {
        c.classList.toggle("is-on", i < k);
        if (i >= k) c.classList.remove("is-new");
        else if (i === k - 1 && goalWas !== k && (goalWas >= 0 || PAGE === "inside")) c.classList.add("is-new");   // the step just made is drawn in
      });
      r.classList.toggle("is-full", full);
      r.setAttribute("aria-label", full ? W.run_done + ", " + fmt(k) + " / " + fmt(of) : fmt(k) + " / " + fmt(of));
    });
    goalWas = k;
    var ol = $("#td-coins"); if (ol) ol.setAttribute("aria-label", full ? W.run_done + ", " + fmt(k) + " / " + fmt(of) : fmt(k) + " / " + fmt(of));   // today's five, by name (chat Wall)
    paintFive(full && !TD.hold && !TD.busy, m);
  }
  /* the Today card at five (chat Score, 16 Dec 2026, S5, S6; chat Wall): the day's end in the same room, so nothing moves: All played today,
     the streak, Share with a Random game beside it (or, where the day's game was not played yet, its own ▶), Tomorrow and the time left beside
     tomorrow's covered game; the head's clock goes */
  function paintFive(full, m) {
    var c = $("#td-c"), five = $("#td-five"), g = $(".td-g"), done = !!g && m.played[g.getAttribute("data-game")] === localDay(), st = $(".td-streak", c || doc);
    if (!c || !five) return;
    var show = function (s, on) { var x = $(s, c); if (x) x.hidden = !on; };
    c.classList.toggle("is-five", full);
    five.hidden = !full;
    show("#td-left", !full); show(".td-dice", full && done && !diceNone); show(".td-first", full && !done);
    if (!full) c.classList.remove("is-room");
    if (st) { st.hidden = !(m.streak.last === localDay() && m.streak.n >= 1); $(".td-streak-t", st).textContent = st.hidden ? "" : withN("streak_n", m.streak.n); }
    if (full) { fitFive(); daySoon(); }
  }
  /* ---- the game's page: its stars and comments ---- */
  var rateCard = null;
  function paintRate() {
    var c = rateCard; if (!c) return;
    var n = rated(c.getAttribute("data-game"));
    $$(".rate-b", c).forEach(function (b) { var v = +b.getAttribute("data-rate"); b.classList.toggle("is-on", v <= n); b.setAttribute("aria-checked", v === n ? "true" : "false"); });
    var mine = readObj("portal.cms");
    $$(".cm-del", c).forEach(function (b) { b.hidden = !mine[b.getAttribute("data-cm-del")]; });
  }
  function nudgePlay() {                                    // a star before a play this week: Play asks to be tapped (no word)
    var p = $(".game-acts .btn-play");
    if (!p) return;
    p.classList.remove("is-ready"); void p.offsetWidth; p.classList.add("is-ready");
    try { p.focus({ preventScroll: true }); } catch (e) { p.focus(); }
  }
  function sendRate(b) {
    var c = rateCard, id = c && c.getAttribute("data-game"), n = +b.getAttribute("data-rate");
    if (!id || !(n >= 1 && n <= 5) || !window.fetch) return;
    if (!playedWeek(id)) { nudgePlay(); return; }
    var was = rated(id);
    keepRated(id, n); paintRate();
    post("/api/rate", { game: id, id: deviceId(), n: n }).then(function (j) {
      if (!j || !j.ok) { if (was) keepRated(id, was); else { var o = readObj("portal.rated"); delete o[id]; put("portal.rated", JSON.stringify(o)); } paintRate(); if (j && j.e === "notplayed") nudgePlay(); return; }
      var av = $(".rate-avg", c);
      if (av && typeof j.rate === "number") { $(".rate-v", av).textContent = rateFmt(j.rate); av.hidden = false; }
      var fr = $(".game-fact-rate");                        // and in the line under the buttons (chat Fix, F10)
      if (fr && typeof j.rate === "number") { $(".game-fact-v", fr).textContent = rateFmt(j.rate); fr.hidden = false; fr.parentNode.hidden = false; }
      var f = $("#rate-f"), day = readObj("portal.cmday")[id];
      if (f && day !== localDay()) { f.hidden = false; var ta = $(".rate-t", f); if (ta && !was) { try { ta.focus({ preventScroll: true }); } catch (e) { ta.focus(); } } }
    }).catch(function () { /* the stars stay as the device drew them */ });
  }
  function cmLi(x) {                                        // one comment, as the Worker draws it (pages.js commentLi): text only
    var li = doc.createElement("li"), h = doc.createElement("p"), t = doc.createElement("p"), acts = doc.createElement("p"), d = doc.createElement("time");
    li.className = "cm"; li.setAttribute("data-cm", String(x.id));
    h.className = "cm-h";
    if (x.name) { var nm = doc.createElement("b"); nm.className = "cm-n"; nm.setAttribute("dir", "auto"); nm.textContent = x.name; h.appendChild(nm); }
    var when = new Date(x.made);
    d.className = "cm-d"; d.setAttribute("datetime", when.toISOString().slice(0, 10));
    d.textContent = dayText(when, D.ot || TAG);
    h.appendChild(d);
    t.className = "cm-t"; t.setAttribute("dir", "auto"); t.textContent = x.text;
    acts.className = "cm-acts";
    var flag = doc.createElement("button"), del = doc.createElement("button"), th = doc.createElement("span");
    flag.className = "cm-b cm-flag"; flag.type = "button"; flag.setAttribute("data-cm-flag", String(x.id)); flag.setAttribute("aria-label", W.report || ""); flag.setAttribute("title", W.report || ""); flag.appendChild(icon("i-flag"));
    del.className = "cm-b cm-del"; del.type = "button"; del.setAttribute("data-cm-del", String(x.id)); del.setAttribute("aria-label", W["sp.delete"] || ""); del.setAttribute("title", W["sp.delete"] || ""); del.appendChild(icon("i-trash")); del.hidden = true;
    th.className = "cm-thanks"; th.setAttribute("role", "status"); th.hidden = true; th.textContent = W["r.thanks"] || "";
    acts.appendChild(flag); acts.appendChild(del); acts.appendChild(th);
    li.appendChild(h); li.appendChild(t); li.appendChild(acts);
    return li;
  }
  function rateErr(f, text) { var p = $(".rate-err", f); if (!p) return; p.textContent = text || ""; p.hidden = !text; }
  function sendComment(f) {
    var c = rateCard, id = c && c.getAttribute("data-game"), ta = $(".rate-t", f), nm = $(".rate-n", f);
    if (!id || !ta || !window.fetch || f.getAttribute("aria-busy") === "true") return;
    rateErr(f, "");
    if (!ta.value.trim()) { ta.setAttribute("aria-invalid", "true"); ta.focus(); return; }
    f.setAttribute("aria-busy", "true"); busy(f, true);
    post("/api/comment", { game: id, id: deviceId(), text: ta.value, name: nm ? nm.value : "" }).then(function (j) {
      f.removeAttribute("aria-busy"); busy(f, false);
      if (j && j.ok && j.comment) {
        var ol = $("#cms"), li = cmLi(j.comment);
        if (ol) { ol.insertBefore(li, ol.firstChild); ol.hidden = false; }
        var mine = readObj("portal.cms"); mine[j.comment.id] = 1; keepObj("portal.cms", mine, 300);
        var dd = readObj("portal.cmday"); dd[id] = localDay(); keepObj("portal.cmday", dd, 300);
        ta.value = ""; f.hidden = true; paintRate();
        return;
      }
      var e = j && j.e;
      if (e === "today") { f.hidden = true; return; }
      if (e === "field") { var bad = j.field === "name" ? nm : ta; if (bad) { bad.setAttribute("aria-invalid", "true"); bad.focus(); } return; }
      if (e === "norate") { var s1 = $(".rate-b", c); if (s1) s1.focus(); return; }
      rateErr(f, e === "link" || e === "words" ? (D.sp && D.sp.e) || "" : W["f.e_busy"] || "");
    }).catch(function () { f.removeAttribute("aria-busy"); busy(f, false); rateErr(f, W["f.e_busy"] || ""); });
  }
  function flagComment(b) {
    if (b.getAttribute("aria-disabled") === "true") return;
    b.setAttribute("aria-disabled", "true");
    post("/api/comment/report", { comment: +b.getAttribute("data-cm-flag"), id: deviceId() }).then(function (j) {
      if (!j || !j.ok) { b.removeAttribute("aria-disabled"); return; }
      b.classList.add("is-sent");
      var th = $(".cm-thanks", closest(b, ".cm"));
      if (th) { th.hidden = false; window.setTimeout(function () { th.hidden = true; }, 4000); }
    }).catch(function () { b.removeAttribute("aria-disabled"); });
  }
  function deleteComment(b) {
    var cid = +b.getAttribute("data-cm-del"), li = closest(b, ".cm");
    if (!cid || b.getAttribute("aria-busy") === "true") return;
    b.setAttribute("aria-busy", "true");
    post("/api/comment/delete", { comment: cid, id: deviceId() }).then(function (j) {
      b.removeAttribute("aria-busy");
      if (!j || !(j.ok || j.e === "gone")) return;
      var mine = readObj("portal.cms"); delete mine[cid]; put("portal.cms", JSON.stringify(mine));
      var ol = li && li.parentNode;
      if (li && ol) { var nx = li.nextElementSibling || li.previousElementSibling; ol.removeChild(li); ol.hidden = !ol.children.length; var to = nx ? $(".cm-flag", nx) : $(".rate-b", rateCard); if (to) to.focus(); }
    }).catch(function () { b.removeAttribute("aria-busy"); });
  }
  function moreComments(b) {
    var c = rateCard, id = c && c.getAttribute("data-game"), from = +b.getAttribute("data-cms-more") || 0;
    if (!id || !window.fetch || b.getAttribute("aria-busy") === "true") return;
    b.setAttribute("aria-busy", "true");
    window.fetch("/api/comments?g=" + encodeURIComponent(id) + "&from=" + from, { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        b.removeAttribute("aria-busy");
        if (!j || !j.ok) return;
        var ol = $("#cms"), have = {};
        $$(".cm", ol).forEach(function (li) { have[li.getAttribute("data-cm")] = 1; });
        (j.comments || []).forEach(function (x) { if (x && x.id && !have[x.id]) ol.appendChild(cmLi(x)); });
        paintRate();
        if (j.next === null || j.next === undefined) b.hidden = true; else b.setAttribute("data-cms-more", String(j.next));
      })
      .catch(function () { b.removeAttribute("aria-busy"); });
  }
  /* ---- the time a game is on the screen (chat Fix, 14 Dec 2026; claude/play-best-14dec.md F4, F9): counted while the inside page is
     visible, and no more. Sent once, as the page is left (pagehide: the back button, Next game in this tab; or a tap on Next game that
     opens a new one): whole seconds, 20 to an hour; the server keeps one a device, game and day, in a bucket of minutes ---- */
  var seenMs = 0, seenAt = PAGE === "inside" && doc.visibilityState !== "hidden" ? Date.now() : 0, timeSent = false;
  function seenSec() { return Math.floor((seenMs + (seenAt ? Math.max(0, Date.now() - seenAt) : 0)) / 1000); }
  function sendTime() {
    var s = seenSec();
    if (timeSent || PAGE !== "inside" || !GAME_ID.test(D.game || "") || s < 20 || s > 3600) return;
    timeSent = true;
    beacon("/api/time", { game: D.game, id: deviceId(), s: s });
  }
  if (PAGE === "inside") {
    doc.addEventListener("visibilitychange", function () {
      if (doc.visibilityState === "hidden") { if (seenAt) seenMs += Math.max(0, Date.now() - seenAt); seenAt = 0; } else if (!seenAt) seenAt = Date.now();
    });
    window.addEventListener("pagehide", sendTime);
  }
  /* ---- the sheet after a game (chat Hooks, H3: its stars; since chat Score, 16 Dec 2026, claude/play-best-14dec.md S1, the result's): on
     Next game of the inside page, every time and for any game, Logicers' own too; after a real play only: a minute of it on the screen (chat
     Fix, F4). The stars in it keep their rules: once a game, two a day at most, never on Logicers' own ---- */
  var RS_DAY = 2, RS_MIN = 60, rsGo = null, rsPass = false;
  function rsWants(go) {
    return PAGE === "inside" && !!$("#sheet-rate") && GAME_ID.test(D.game || "") && !!go.getAttribute("href") && seenSec() >= RS_MIN;
  }
  function rsStars() {
    var o = readObj("portal.rs"), seen = o.day === localDay() ? +o.n || 0 : 0, asked = o.ids && typeof o.ids === "object" ? o.ids : {};
    return !/^lg-/.test(D.game || "") && !rated(D.game) && !asked[D.game] && seen < RS_DAY;
  }
  function rsMark() {
    var o = readObj("portal.rs"), ids = o.ids && typeof o.ids === "object" ? o.ids : {};
    ids[D.game] = 1;
    var ks = Object.keys(ids); if (ks.length > 300) ks.slice(0, ks.length - 300).forEach(function (x) { delete ids[x]; });
    put("portal.rs", JSON.stringify({ day: localDay(), n: (o.day === localDay() ? +o.n || 0 : 0) + 1, ids: ids }));
  }
  /* go: the link that was tapped, where Close and the sheet's own button lead on to. end: the run is over, so there is no next game (All
     played today was tapped, or the Random game beside it): Tomorrow, Share and a Random game stand in its place */
  function rsOpen(go, end) {
    var dlg = $("#sheet-rate"), nx = dlg && $(".rs-next", dlg), st = dlg && $(".rs-s", dlg);
    if (!dlg || !nx) return false;
    rsGo = go;
    nx.hidden = !!end;
    if (go && !end) {
      nx.setAttribute("href", go.getAttribute("href"));
      if (go.getAttribute("target")) { nx.setAttribute("target", go.getAttribute("target")); nx.setAttribute("rel", "noopener"); } else { nx.removeAttribute("target"); nx.removeAttribute("rel"); }
    }
    if (st) {
      st.hidden = !rsStars();
      if (!st.hidden) rsMark();
      $$(".rs-b", st).forEach(function (b) { b.classList.remove("is-on"); b.setAttribute("aria-checked", "false"); b.removeAttribute("aria-disabled"); });
      $(".rs-thanks", dlg).hidden = true;
    }
    rsFresh(dlg);
    rsEnd(dlg, !!end);
    openSheet("sheet-rate");
    rsFocus(dlg);
    return true;
  }
  function rsFocus(dlg) {                                   // where the next tap is: Paste, and once a result is in, the way on
    var f = dlg.classList.contains("is-read") ? $$(".rs-next, .rs-share, .rs-dice", dlg).filter(function (x) { return x.getClientRects().length; })[0] : $(".rs-paste", dlg);
    if (f) { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } }
  }
  function rsOn() {                                         // go on to the next game, as its own Next game would; at the run's end only close
    var go = rsGo, dlg = $("#sheet-rate");
    rsGo = null;
    closeSheet(dlg);
    if (go && doc.contains(go)) { rsPass = true; try { go.click(); } finally { rsPass = false; } }
  }
  function rsStar(b) {                                      // a star saves at once; the sheet stays for the result (it went on by itself before)
    var dlg = $("#sheet-rate"), n = +b.getAttribute("data-rs");
    if (!dlg || !(n >= 1 && n <= 5) || b.getAttribute("aria-disabled") === "true") return;
    $$(".rs-b", dlg).forEach(function (x) { var v = +x.getAttribute("data-rs"); x.classList.toggle("is-on", v <= n); x.setAttribute("aria-checked", v === n ? "true" : "false"); x.setAttribute("aria-disabled", "true"); });
    keepRated(D.game, n);
    if (window.fetch) postKeep("/api/rate", { game: D.game, id: deviceId(), n: n }).catch(function () { /* kept on the device */ });
    $(".rs-thanks", dlg).hidden = false;
  }

  /* ---- Score: the result a game copied (chat Score, S2, S4; server/portal/src/results.js) ----
     Paste reads the clipboard on the tap; where that is refused, missing or empty, the field opens to paste into. The text goes to the
     Worker only when it names this game, so whatever else the clipboard holds never leaves the device. Back come what was read, the place
     as a % and the last 7 days in 7 bars. The device keeps the value it read (not the text), for its own bar and the day's picture: portal.res =
     { <game>: { d: the UTC day, t: the device's day, k, v, s: as it is written } }. */
  /* names: from here (src/results.js holds the same lines) */
  function namesGame(text, name, url, own) {
    var split = function (s) { return String(s == null ? "" : s).split(/[\p{Z}\p{P}\p{S}\p{C}]+/u).map(function (w) { return fold(w); }).filter(Boolean); };
    var n = split(String(name || "").replace(/\s*[(（][^()（）]*[)）]\s*$/, "") || name), t = split(text), all = n.join("");
    if (all && (/^[a-z0-9]{1,4}$/.test(all) ? (" " + t.join(" ") + " ").indexOf(" " + n.join(" ") + " ") >= 0 : t.join("").indexOf(all) >= 0)) return true;
    if (n.length > 1 && /^(?!(?:m|b|tr)illion$)[a-z]+(?:illion|rdle|ldle)$/.test(n[0]) && t.indexOf(n[0]) >= 0) return true;      // "Krillion auf Deutsch" copies "Krillion #12"
    var u = /^https?:\/\/(?:www\.)?([^\/?#:]+)[^\/?#]*([^?#]*)/i.exec(url || ""), low = String(text || "").toLowerCase();
    if (!u) return false;
    var need = u[1].toLowerCase() + (own ? (u[2] || "").toLowerCase().replace(/\/+$/, "") : ""), i = low.indexOf(need);
    for (; i >= 0; i = low.indexOf(need, i + 1)) if (!/[\p{L}\p{N}-]/u.test(low.charAt(i - 1)) && !/[\p{L}\p{N}-]/u.test(low.charAt(i + need.length))) return true;
    return false;
  }
  /* names: to here */
  function digits(t) { return String(t).replace(/\d/g, function (c) { return fmt(+c); }); }
  function said(t) {                                        // a result as the page writes it: its digits, a % the language's own way
    var m = /^(\d+(?:\.\d+)?)%$/.exec(t);
    if (m) { try { return new Intl.NumberFormat(D.nt || TAG, { style: "percent", maximumFractionDigits: 1 }).format(m[1] / 100); } catch (e) { /* as it came */ } }
    return digits(t);
  }
  function resOf(id, day) { var r = readObj("portal.res")[id]; return r && r.s && (!day || r.d === day) ? r : null; }
  function rsErr(key) { $$("#sheet-rate .rs-err").forEach(function (p) { p.hidden = p.getAttribute("data-e") !== key; }); }
  function rsBusy(on) {
    [$("#sheet-rate .rs-paste"), $("#sheet-rate .rs-t")].forEach(function (x) { if (!x) return; if (on) x.setAttribute("aria-busy", "true"); else x.removeAttribute("aria-busy"); });
  }
  /* the sheet as it opens: the button, or the result this device pasted for this game today (a new one replaces it) */
  function rsFresh(dlg) {
    var r = resOf(D.game, utcDay());
    dlg.classList.remove("is-read");
    $(".rs-f", dlg).hidden = true; $(".rs-t", dlg).value = ""; $(".rs-paste", dlg).hidden = false;
    $(".rs-say", dlg).hidden = true; $(".rs-better", dlg).hidden = true; $(".rs-rb", dlg).hidden = true;
    rsErr(""); rsBusy(false);
    if (r) rsShow(dlg, { say: r.s });
  }
  function rsShow(dlg, j) {                                 // say null: it is this game's, and holds nothing Play can read: a tick
    var v = $(".rs-v", dlg), bt = $(".rs-better", dlg), rb = $(".rs-rb", dlg), bars = Array.isArray(j.bars) && j.bars.length ? j.bars : null;
    dlg.classList.add("is-read");
    $(".rs-f", dlg).hidden = true; $(".rs-paste", dlg).hidden = false;
    v.textContent = j.say ? said(j.say) : ""; v.hidden = !j.say;
    $(".rs-say", dlg).hidden = false;
    bt.textContent = typeof j.better === "number" ? (W["res.better"] || "").replace("{p}", pct(j.better)) : ""; bt.hidden = !bt.textContent;
    if (bars) { drawBars($(".rb-l", rb), bars, j.me); $(".rb-h", rb).textContent = daysText(j.from, j.day, D.ot || TAG); }
    rb.hidden = !bars;
  }
  function rsField() {                                      // the field in the button's place
    var dlg = $("#sheet-rate"), t = $(".rs-t", dlg);
    $(".rs-paste", dlg).hidden = true; $(".rs-f", dlg).hidden = false;
    t.value = ""; rsLen = 0;
    try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); }
  }
  function rsPaste() {
    var c = navigator.clipboard, p = null, b = $("#sheet-rate .rs-paste");
    if (b.hasAttribute("aria-busy")) return;
    rsErr("");
    try { p = c && c.readText ? c.readText() : null; } catch (e) { p = null; }
    if (!p) { rsField(); return; }
    rsBusy(true);
    p.then(function (t) { rsBusy(false); if (String(t || "").trim()) rsSend(t); else rsField(); }, function () { rsBusy(false); rsField(); });
  }
  /* what is pasted into the field goes at once (a phone's keyboard may put it in as typed text); what is typed, on Enter or as the field is left */
  var rsLen = 0, rsLast = "";
  function rsTyped(t, e) {
    var by = t.value.length - rsLen;
    rsLen = t.value.length; rsErr("");
    if (/^insertFrom(Paste|Drop)/.test(e.inputType || "") || (by >= 6 && /\d/.test(t.value))) rsSend(t.value);
  }
  function rsSend(text) {
    var dlg = $("#sheet-rate"), me = D.day && D.day.g || {}, busy = $(".rs-paste", dlg).hasAttribute("aria-busy");
    text = String(text || "").trim();
    if (!text || busy || !window.fetch) return;
    rsLast = text;
    if (text.length > 4000 || !namesGame(text, me.name, D.url, /^lg-/.test(D.game))) { rsNot(); return; }
    rsErr(""); rsBusy(true);
    postKeep("/api/result", { game: D.game, id: deviceId(), text: text }).then(function (j) {
      rsBusy(false);
      if (!j || !j.ok) { if (j && (j.e === "not" || j.e === "big")) rsNot(); else rsErr("busy"); return; }
      if (j.k) {
        var o = readObj("portal.res"), old = dayBack(7);
        Object.keys(o).forEach(function (x) { if (!o[x] || !(o[x].t > old)) delete o[x]; });
        o[D.game] = { d: j.day, t: localDay(), k: j.k, v: j.v, s: j.say };
        put("portal.res", JSON.stringify(o));
      }
      rsShow(dlg, j);
      if (!$(".rs-end", dlg).hidden) rsEnd(dlg, true);       // the day's picture has it too
      rsFocus(dlg);
    }).catch(function () { rsBusy(false); rsErr("busy"); });
  }
  function rsNot() {                                        // not this game's: the field keeps it, marked, so the next paste replaces it
    var t = $("#sheet-rate .rs-t");
    rsErr("not");
    if (!closest(t, ".rs-f").hidden) { t.select(); rsLen = 0; }
  }
  /* the end of a run (S6): Tomorrow, the next game of the day's coin, blurred, and the time left (a language's run: a list has none);
     Share once five are played today */
  function rsEnd(dlg, end) {
    var tm = $(".rs-tm", dlg), c = $(".rs-tm-c", tm), sh = $(".rs-share", dlg), r = readObj("portal.run"), t = r.tm, full = end && goalFull(readMine());
    $(".rs-end", dlg).hidden = !end;
    sh.hidden = !full;
    tm.hidden = !(end && (r.lang === LANG || learnedIn(r)) && r.day === localDay() && !r.sp);
    clear(c);
    if (t && t.d === utcDay() && GAME_ID.test(t.id || "") && t.id !== D.game) c.appendChild(spCoin(t));
    c.hidden = !c.firstChild;
    $(".rs-tm-t", tm).textContent = leftText(D.ot || TAG);
    if (full) dayReady();
  }
  /* a day in 7 bars, as the Worker draws it on a game's page (pages.js barsHtml): the %, the bar, what it stands for; me: the player's own.
     The maker's form draws it too (window.PL) */
  var BAR_H = 76;
  function drawBars(ol, bars, me) {
    var top = Math.max.apply(null, [1].concat(bars.map(function (b) { return b.p; })));
    clear(ol);
    bars.forEach(function (b, i) {
      var li = doc.createElement("li"), n = doc.createElement("span"), p = doc.createElement("b"), v = doc.createElementNS(SVG, "svg"), r = doc.createElementNS(SVG, "rect");
      var h = b.p ? Math.max(4, Math.round(BAR_H * b.p / top)) : 2;
      li.className = "rb-i" + (b.p ? "" : " is-0") + (i === me ? " is-me" : "");
      if (i === me) li.setAttribute("aria-current", "true");
      n.className = "rb-n"; n.textContent = digits(b.l);
      p.className = "rb-p"; p.textContent = pct(b.p);
      v.setAttribute("class", "rb-v"); v.setAttribute("height", String(h)); v.setAttribute("aria-hidden", "true"); v.setAttribute("focusable", "false");
      r.setAttribute("width", "100%"); r.setAttribute("height", String(h + 6)); r.setAttribute("rx", b.p ? "4" : "0");
      v.appendChild(r); li.appendChild(n); li.appendChild(doc.createTextNode(" ")); li.appendChild(p); li.appendChild(v); ol.appendChild(li);
    });
  }
  function paintChart() {                                   // on a game's page: the bar of this device's own last result, of one of those days
    var c = $("#res-c"), r = c && resOf(c.getAttribute("data-game"));
    if (!c) return;
    if (r && !(r.d >= c.getAttribute("data-from") && r.d <= c.getAttribute("data-day"))) r = null;
    $$(".rb-i", c).forEach(function (li) {
      var me = !!r && r.k === c.getAttribute("data-k") && r.v >= +li.getAttribute("data-a") && r.v < +li.getAttribute("data-b");
      li.classList.toggle("is-me", me);
      if (me) li.setAttribute("aria-current", "true"); else li.removeAttribute("aria-current");
    });
  }

  /* ---- the day as a picture (chat Score, S5; portal/a/day.js draws it, loaded only at five) ----
     The day's games in the order they were played, each with its name and coin: portal.day = { day, g: [{ id, name, kind, ring, pic, logo }] },
     on this device only. The picture is made ahead, once Share shows, as a browser hands a file over only right after a tap. On a phone the
     browser's own share sheet takes the picture and the text; on a computer the text is copied and the picture saved. */
  function coinOf(id) {                                     // what this page knows of a game: its tile, the run's list, the game's own page
    var li = $('li.tile[data-game="' + id + '"]'), t = li && tileMeta(li), r = readObj("portal.run"), art = PAGE === "game" && id === D.game ? $("article.game") : null;
    if (t && t.name) return t;
    if (PAGE === "inside" && id === D.game && D.day && D.day.g) return D.day.g;
    if (art && $(".game-name", art)) {
      var img = $("img.game-logo", art), ring = /\bt(\d{1,2})\b/.exec(art.className);
      return { name: String($(".game-name", art).textContent || "").trim().slice(0, 80), kind: art.getAttribute("data-kind") || "other", ring: ring ? "t" + ring[1] : "", pic: img ? img.getAttribute("src") || "" : "", logo: "" };
    }
    return (Array.isArray(r.list) ? r.list : []).filter(function (p) { return p && p.id === id && p.name; })[0] || null;
  }
  function dayNote(id, t) {
    var o = readObj("portal.day"), day = localDay(), g = o.day === day && Array.isArray(o.g) ? o.g.filter(function (x) { return x && x.id; }) : [];
    var x = g.filter(function (y) { return y.id === id; })[0];
    if (!x) { x = { id: id }; g.push(x); }
    if (t && t.name) { x.name = t.name; x.kind = t.kind; x.ring = t.ring; x.pic = t.pic; x.logo = t.logo; }
    put("portal.day", JSON.stringify({ day: day, g: g.slice(0, 40) }));
  }
  function dayGames(m) {
    var day = localDay(), o = readObj("portal.day"), seen = {}, out = [];
    (o.day === day && Array.isArray(o.g) ? o.g : []).concat(Object.keys(m.played).map(function (id) { return { id: id }; })).forEach(function (x) {
      if (!x || !GAME_ID.test(x.id || "") || seen[x.id] || m.played[x.id] !== day) return;
      var t = x.name ? x : coinOf(x.id) || (m.g[x.id] ? { name: m.g[x.id][2] } : null), r = resOf(x.id);
      if (!t || !t.name) return;                            // a Random game on its own site: its name never reached this device
      seen[x.id] = 1;
      out.push({ id: x.id, name: t.name, ring: t.ring || ringOf(x.id), pic: t.pic || "", logo: t.logo || "", l: letters(t.name), say: r && r.t === day ? r.s : "" });
    });
    var five = out.filter(function (x) { return x.say; }).concat(out.filter(function (x) { return !x.say; })).slice(0, 5);   // more than five: those with a result first
    return out.filter(function (x) { return five.indexOf(x) >= 0; });
  }
  function dayData() {
    var m = readMine(), day = localDay(), n = +(get("portal.me") || 0), d = D.day || {}, nm = Array.isArray(d.name) ? d.name : ["Play", ""], lang = LANG, rtl = doc.documentElement.dir === "rtl";
    var r = PAGE === "inside" ? readObj("portal.run") : null, lr = r && r.day === day ? learnedIn(r) : null;   // a learned language's game ends the home page's run: the day is the home page's
    if (lr) { nm = lr.h.nm; lang = r.lang; rtl = !!lr.h.rtl; }
    return { name: nm, date: lr && lr.h.date ? String(lr.h.date) : dayText(new Date(day + "T12:00:00Z"), D.ot || TAG), games: dayGames(m).map(function (g) { g.fail = /^X/.test(g.say); g.say = said(g.say); return g; }),
      streak: m.streak.last === day && m.streak.n >= 1 ? fmt(m.streak.n) : "", no: n >= 1 ? String(d.nf || "№{n}").replace("{n}", fmt(n)) : "",
      url: String(D.site || "") + "/" + lang + "/", rtl: rtl, lang: TAG, icons: SPRITE };
  }
  function dayWords(o) {                                    // the text, like Wordle's
    return [(o.name[0] + " " + o.name[1]).trim() + " · " + o.date].concat(o.games.map(function (g) { return (g.fail ? "❌ " : "✅ ") + g.name + (g.say ? " " + g.say : ""); }), o.streak ? ["🔥" + o.streak] : [], [o.url + "?s=1"]).join("\n");
  }
  var dayWait = null, dayKey = "", dayPic = null;
  function loadDay() {
    if (window.PLDay) return Promise.resolve(window.PLDay);
    var u = D.day && D.day.js;
    return new Promise(function (resolve, reject) {
      if (!/^\/a\/day\.js\?v=[0-9a-f]{10}$/.test(u || "")) { reject(new Error("no picture here")); return; }
      var js = doc.createElement("script");
      js.src = u; js.async = true;
      js.onload = function () { if (window.PLDay) resolve(window.PLDay); else reject(new Error("day.js")); };
      js.onerror = function () { js.parentNode.removeChild(js); reject(new Error("day.js")); };
      doc.head.appendChild(js);
    });
  }
  function dayReady() {
    var o = dayData(), key = JSON.stringify(o);
    if (dayWait && key === dayKey) return dayWait;
    dayKey = key; dayPic = null;
    dayWait = loadDay().then(function (P) { return P.draw(o); }).then(function (b) { if (key === dayKey) dayPic = b; return b; })
      .catch(function () { if (key === dayKey) dayWait = null; return null; });   // no picture: the text alone
    return dayWait;
  }
  var daySoonT = 0;
  function daySoon() {                                      // in the browser's next quiet time
    if (daySoonT) return;
    daySoonT = window.setTimeout(function () { daySoonT = 0; if (window.requestIdleCallback) window.requestIdleCallback(dayReady, { timeout: 2000 }); else dayReady(); }, 400);
  }
  function saveFile(b, name) {
    var a = doc.createElement("a"), u = URL.createObjectURL(b);
    a.href = u; a.download = name; a.hidden = true;
    doc.body.appendChild(a); a.click(); doc.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(u); }, 20000);
  }
  function copyText(t) {
    var old = function () {                                 // an old browser
      var x = doc.createElement("textarea"); x.value = t; x.className = "vh"; (doc.querySelector("dialog[open]") || doc.body).appendChild(x); x.select();
      try { doc.execCommand("copy"); } catch (e) { /* the picture is saved all the same */ } x.parentNode.removeChild(x);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(old); else old();
  }
  function shareDay(b) {
    if (b.hasAttribute("aria-busy")) return;
    var text = dayWords(dayData()), file = "play-logicers-" + localDay() + ".png", wait = dayReady(), use = $("use", b);
    var phone = !!navigator.share && !!window.matchMedia && window.matchMedia("(hover: none), (pointer: coarse)").matches;
    var keep = function (p) { if (p) saveFile(p, file); if (use) { use.setAttribute("href", SPRITE + "#i-check"); window.setTimeout(function () { use.setAttribute("href", SPRITE + "#i-share"); }, 2000); } };
    var go = function (p) {
      if (!phone) { keep(p); return null; }
      var f = p && window.File ? new File([p], file, { type: "image/png" }) : null, x = f && navigator.canShare && navigator.canShare({ files: [f] }) ? { files: [f], text: text } : { text: text };
      return navigator.share(x).catch(function (e) { if (!e || e.name !== "AbortError") { copyText(text); keep(p); } });   // closed without sharing: nothing
    };
    if (!phone) copyText(text);
    b.setAttribute("aria-busy", "true");
    var done = function () { b.removeAttribute("aria-busy"); };
    if (dayPic) Promise.resolve(go(dayPic)).then(done, done); else wait.then(go).then(done, done);
  }
  /* ---- one listener for every tap ---- */
  doc.addEventListener("click", function (e) {
    var t = e.target;
    var rb = closest(t, "#rate-c .rate-b");                 // chat Hooks: a star of the game's page
    if (rb) { e.preventDefault(); sendRate(rb); return; }
    var rs = closest(t, "[data-rs]");                       // a star of the sheet after a game
    if (rs) { e.preventDefault(); rsStar(rs); return; }
    var rg = closest(t, "[data-rs-go]");                    // its Close and its Next game: on, without a rating
    if (rg) { e.preventDefault(); rsOn(); return; }
    var rp = closest(t, "[data-rs-paste]");                 // chat Score: Paste your result; All played today, the run's end; Share, the day
    if (rp) { e.preventDefault(); rsPaste(); return; }
    var rend = closest(t, "[data-rs-end]");
    if (rend) { e.preventDefault(); rsOpen(null, true); return; }
    var dy = closest(t, "[data-day-share]");
    if (dy) { e.preventDefault(); shareDay(dy); return; }
    var cf = closest(t, "[data-cm-flag]");
    if (cf) { e.preventDefault(); flagComment(cf); return; }
    var cd = closest(t, "[data-cm-del]");
    if (cd) { e.preventDefault(); deleteComment(cd); return; }
    var cmo = closest(t, "[data-cms-more]");
    if (cmo) { e.preventDefault(); moreComments(cmo); return; }
    var ng = !rsPass && closest(t, "#run, #run-q, #run-s");
    if (ng) sendTime();
    if (ng && PAGE === "inside" && rsWants(ng) && rsOpen(ng)) { e.preventDefault(); return; }
    var de = !rsPass && PAGE === "inside" && $(".in-fin:not([hidden])") && closest(t, ".in-dice");   // at the run's end the Random game is the next one
    if (de && rsWants(de) && rsOpen(de, true)) { e.preventDefault(); return; }
    var star = closest(t, "[data-star]");
    if (star) { e.preventDefault(); toggleStar(star); return; }
    var brk = closest(t, "[data-broken]");
    if (brk) { e.preventDefault(); sendBroken(brk); return; }
    var vt = closest(t, "[data-vote]");
    if (vt) { e.preventDefault(); sendVote(vt); return; }
    var pk = closest(t, "[data-pick]");
    if (pk) { e.preventDefault(); pickOpen(); return; }
    var ps = closest(t, "[data-pass]");                     // chat Passport: the passport, and "I'm learning this"
    if (ps) { e.preventDefault(); passOpen(); return; }
    var lr = closest(t, "[data-learn]");
    if (lr) { e.preventDefault(); toggleLearn(); return; }
    var sh = closest(t, "[data-sp-share]");
    if (sh) { e.preventDefault(); var yg = yoursForList(); spOpen(sh, function (S) { S.make({ games: yg, opener: sh }); }); return; }
    var pt = closest(t, "#sheet-find.is-pick li.tile[data-game]");
    if (pt) { e.preventDefault(); if (!pt.hasAttribute("data-star")) pt.setAttribute("data-star", pt.getAttribute("data-game")); toggleStar(pt); return; }   // the picker keeps, it does not leave (a card has no Save of its own: the card is the button, chat Look)
    var spn = closest(t, "[data-sp-new]");
    if (spn) { e.preventDefault(); spOpen(spn, function (S) { S.make({ opener: spn }); }); return; }
    var spa = closest(t, "[data-sp-add]");
    if (spa) { e.preventDefault(); var sg = gameOf(spa); spOpen(spa, function (S) { S.addTo(sg, spa); }); return; }
    var hit = closest(t, "[data-hit]");
    if (hit && !hit.getAttribute("href")) { e.preventDefault(); return; }   // the dice before its list has come
    if (hit) { played(hit); var hd = closest(hit, "#sheet-rate"); if (hd) closeSheet(hd); return; }   // the link opens the game as it is (the sheet's Random game: and the sheet goes)
    if (closest(t, "#wall-dice")) { e.preventDefault(); wallDice(); return; }
    var iq = closest(t, "[data-intro]");                    // the "?": Play's introduction
    if (iq) { e.preventDefault(); introOpen(iq); return; }
    var open = closest(t, "[data-open]");
    if (open) { e.preventDefault(); openSheet(open.getAttribute("data-open"), open.getAttribute("data-kind")); return; }
    var x = closest(t, "[data-close]");
    if (x) { e.preventDefault(); closeSheet(closest(x, "dialog")); return; }
    var m = closest(t, "[data-more]");
    if (m) { e.preventDefault(); more(m); return; }
    if (t && t.tagName === "DIALOG" && t.classList.contains("sheet")) {   // a tap on the shade around the sheet
      var r = t.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeSheet(t);
    }
  });
  doc.addEventListener("auxclick", function (e) { if (e.button === 1) { var hit = closest(e.target, "[data-hit]"); if (hit) played(hit); } });
  doc.addEventListener("submit", function (e) {
    var f = e.target;
    if (f && f.id === "rate-f") { e.preventDefault(); sendComment(f); return; }   // a comment (chat Hooks)
    if (!f || !f.classList || !f.classList.contains("sheet-form")) return;
    e.preventDefault();
    if (!window.fetch) return;
    if (f.getAttribute("data-api") === "add") sendAdd(f); else if (f.getAttribute("data-api") === "report") sendReport(f);
    else if (f.classList.contains("find-form")) { findRun(); findDone(); var q = $(".find-q", f); if (q && window.matchMedia && window.matchMedia("(hover: none)").matches) q.blur(); }   // a phone's keyboard goes, the results stay
  });
  doc.addEventListener("change", function (e) {             // a choice made clears its own mark
    var t = e.target, f = closest(t, ".sheet-form");
    if (t && t.classList && t.classList.contains("rs-t") && t.value.trim() !== rsLast) rsSend(t.value);
    if (!f) return;
    if (t.name === "kind") { var k = $(".kinds", f); if (k) k.removeAttribute("data-invalid"); }
    if (t.name === "reason") { var r = $(".reasons", f); if (r) r.removeAttribute("data-invalid"); }
    if (t.getAttribute("aria-invalid")) t.removeAttribute("aria-invalid");
  });
  doc.addEventListener("input", function (e) {
    var t = e.target;
    if (t && t.getAttribute && t.getAttribute("aria-invalid")) t.removeAttribute("aria-invalid");
    if (t && t.classList && t.classList.contains("rs-t")) rsTyped(t, e);
    if (t && t.classList && t.classList.contains("find-q")) findRun();
    if (t && t.classList && t.classList.contains("lang-q")) langsFind(closest(t, "dialog"));
    if (t && t.classList && t.classList.contains("wall-q")) langsFind(closest(t, ".race-c"));   // the wall's Search over every language (chat Look)
  });
  $$("dialog.sheet").forEach(function (dlg) {
    dlg.addEventListener("close", function () {
      if (dlg.id === "sheet-find") { findDone(); dlg.classList.remove("is-pick"); }
      var o = dlg.plOpener;
      if (o && doc.contains(o) && o.focus) { try { o.focus({ preventScroll: true }); } catch (e) { o.focus(); } }
      dlg.plOpener = null;
    });
  });
  if ($("#sheet-rate")) $("#sheet-rate").addEventListener("cancel", function (e) { e.preventDefault(); rsOn(); });   // Esc goes on, as Close does (S1)
  /* "/" opens the search on a computer, except while typing in a field or with a sheet open */
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.target && e.target.classList && e.target.classList.contains("rs-t")) { e.preventDefault(); rsSend(e.target.value); return; }
    if (e.key === "Escape" && e.target && e.target.classList && e.target.classList.contains("find-q")) {   // a search field would only clear itself first
      e.preventDefault(); closeSheet(closest(e.target, "dialog")); return;
    }
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    var b = $("#find-b"), t = e.target;
    if (!b || $("dialog[open]") || (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "")))) return;
    e.preventDefault();
    try { b.focus({ preventScroll: true }); } catch (x) { b.focus(); }
    openSheet("sheet-find");
  });

  /* ---- start ---- */
  if (IN_LANG) {
    if (!LANG_OK.test(get("portal.home") || "")) put("portal.home", LANG_OK.test(get("portal.lang") || "") ? get("portal.lang") : LANG);   // the device's home language: its first page (chat Passport)
    put("portal.lang", LANG);
    beacon("/api/view", { lang: LANG, id: deviceId() });
  }
  if (PAGE === "wall" || PAGE === "nf" || PAGE === "race") wall();
  if (PAGE === "wall") wallCard();
  if (PAGE === "game") lean($(".g-stage"), $(".g-stage .big"));
  if (PAGE === "lang") lean($("#td-c"), $("#td-c .big"));
  cards();
  $$(".btn-more[data-more]").forEach(function (b) { b.hidden = false; });
  var mine = readMine();
  paintLearn();
  paintPass();
  paintStars(mine);
  paintTicks(mine);
  paintVote(mine);
  paintEdit();
  paintMark();
  renderMine();
  paintLists(true);
  window.setTimeout(function () { mineGot = listsGot = true; mineShow(); }, 2500);   // a slow answer: the coins show all the same
  paintSpAdd();
  if (window.MutationObserver && HOVER && hasKey() && PAGE !== "space") {   // tiles drawn later (Yours, More, search) get theirs too
    new MutationObserver(function (rec) { rec.forEach(function (r) { Array.prototype.forEach.call(r.addedNodes, function (n) { if (n.nodeType === 1) paintSpAdd(n.parentNode || n); }); }); })
      .observe(doc.body, { childList: true, subtree: true });
  }
  paintInside();
  waitInside();
  rateCard = $("#rate-c");
  paintRate();
  paintChart();
  if (PAGE === "inside" && mine.played[D.game] === localDay()) dayNote(D.game, coinOf(D.game));   // its name and coin, for a game a Random game opened
  paintGoal();
  paintMins();
  /* the inside page's address ends in #run, the id of its Next game: a browser takes that as the place to focus on arrival, and a
     ring stays around the button until the first tap (chat Playlist). The ring is for a keyboard's own steps: on arrival, none. */
  if (PAGE === "inside") {
    var unring = function () { var r = $("#run"); if (r && doc.activeElement === r) r.blur(); };
    unring(); window.addEventListener("load", function () { unring(); window.setTimeout(unring, 0); });
  }
  counts();
  learnAsk();
  diceInit();
  meStart();
  watchToday();
  if ($("#td-five") && doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fitFive);
  if ($("#me-mark")) {                                      // the mark's number fits beside Yours, or keeps to its name (chat M)
    var markAt = 0;
    window.addEventListener("resize", function () { if (!markAt) markAt = window.requestAnimationFrame(function () { markAt = 0; fitMark(); }); });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fitMark);
    /* and again at once when a word of the row changes (the flame's number, the run's, a longer name): never a moment with Yours cut */
    var markBox = closest($("#me-mark"), ".row-top, .row-mine");
    if (window.MutationObserver && markBox) new MutationObserver(fitMark).observe(markBox, { subtree: true, childList: true, characterData: true });
  }
  if ($(".top-sub.has-find .brand")) {                     // a kind page's head with search: the name on one line (chat Q5)
    var subAt = 0;
    window.addEventListener("resize", function () { if (!subAt) subAt = window.requestAnimationFrame(function () { subAt = 0; fitSub(); }); });
    fitSub();
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fitSub);
  }
  if ($(".top-lang .brand")) {                              // the head: the dice fits beside the name, or gives way (search; a cut word)
    var fitAt = 0, refit = function () { if (!fitAt) fitAt = window.requestAnimationFrame(function () { fitAt = 0; fitDice(); }); };
    window.addEventListener("resize", refit);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fitDice);
    /* and again when a word of the head changes (the dice's word, a longer name): chat Frame. Only words are watched, not the classes
       fitDice itself sets, so it never calls itself again. */
    if (window.MutationObserver) new MutationObserver(refit).observe($(".top-lang"), { subtree: true, childList: true, characterData: true });
  }
  function shown() {                                        // the page is looked at again: after a game in another tab, or back to it
    if (doc.visibilityState !== "visible") return;
    var m = readMine();
    TD.away = false;
    paintStars(m);
    paintTicks(m);
    paintVote(m);
    paintInside();
    paintGoal(m);
    paintRate();
    paintChart();
    paintLists(false);
    paintSpAdd();
    paintPass(); passMark();
    paintLearn(); learnAsk();
    if (diceList && Date.now() - diceAt > 600000) { diceAt = Date.now(); diceList = null; diceInit(); } else pickDice();
    if (Date.now() - lastCounts > 30000 || hitAt > lastCounts) { counts(); renderMine(); }
  }
  doc.addEventListener("visibilitychange", shown);
  window.addEventListener("pageshow", function (e) { if (e.persisted) shown(); });
})();
