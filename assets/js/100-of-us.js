/* 100 of Us: how many of 100 people in the world? Press and hold to count people (a tap adds one; holding and sliding sideways changes the number), lock in, see how it really is.
   Three questions a day since day 90 (31 Dec 2026; assets/js/night.js has the shared part). Five on days 87 to 89: of those who opened the page 78 in 100 finished, with one question it had been 93.
   One question until day 86: those results, { g, a, id }, stay in the album as they were. The page opens on the first question, without a Play button before it.
   Day 87 begins with question 87, the first nobody had played, and each day takes the next ones; after the last the first comes again.
   Points of an answer: its share of 100 (33, 33 and 34; 20 each with five) at the right number, nine tenths of it when 3 off, seven when 8 off, nearly half when 20 off, a fifth when 40 off. Kept: results[day] = { y, q [ids], g [guesses], p [points] }, run = { i, g, p }. */
(function () {
  "use strict";
  var DATA = (window.TURNSOUT_DATA || {})["100-of-us"], FIVE = 87, THREE = 90, OF = 3, S = { i: 0, g: [], p: [] }, Q = [], byId = {}, figs = [], count = 0;
  function worth(off, i) { return Math.round((OF === 5 ? 20 : i === 2 ? 34 : 33) * Math.exp(-off / 25)); }
  var N = window.NightGame && window.NightGame({
    id: "100-of-us", p: "hund", from: 87, valid: function (r) { return Array.isArray(r.q) && (r.q.length === 3 || r.q.length === 5) && Array.isArray(r.g) && Array.isArray(r.p) && r.q.every(function (id) { return DATA.questions.some(function (x) { return x.id === id; }); }); }, old: function (r) { return !!r && typeof r.g === "number" && typeof r.a === "number"; },
    title: function (r) { return T("hund.off_avg", { n: avg(r) }); }, text: function (r) { return T("hund.share5", { n: N.day, score: T("else.says", { n: r.y }), off: T("hund.off_avg", { n: avg(r) }) }); },
    stamp: function (r, x, w, h, now, day) { var o = !now && (byId[r.id] || DATA.questions[(day - 1) % DATA.questions.length]); people(x, w / 2 - 68, 4, 136, h - 8, now ? r.y : r.a); return o ? T("else.says", { n: r.a }) + ": " + o.stamp : ""; },
    art: function (x, r) { people(x, 200, 430, 680, 770, r.y); }
  });
  if (!N) return; if (!DATA || !DATA.questions || !DATA.questions.length) { N.broken(); return; }
  var T = N.T, $ = N.$, LG = N.LG, field = $("field"), crowd = $("crowd"), num = $("num"), line = $("line"), note = $("note"), over = $("over"), head = $("head"), lockB = $("lock"), redo = $("redo"), range = $("range"), go = $("go");
  function avg(r) { return Math.round(r.q.reduce(function (a, id, i) { return a + Math.abs(r.g[i] - (byId[id] ? byId[id].answer : r.g[i])); }, 0) / r.q.length); }
  function person(x, X, Y, w) { var s = w / 20; x.beginPath(); x.arc(X + 10 * s, Y + 5 * s, 4.4 * s, 0, 7); x.fill(); x.beginPath(); x.moveTo(X + 2.2 * s, Y + 22 * s); x.lineTo(X + 2.2 * s, Y + 17.8 * s); x.arc(X + 10 * s, Y + 17.8 * s, 7.8 * s, Math.PI, 0); x.lineTo(X + 17.8 * s, Y + 22 * s); x.closePath(); x.fill(); }
  function people(x, X, Y, w, h, on) { for (var k = 0; k < 100; k++) { x.fillStyle = k < on ? "#FFD894" : "rgba(163,171,214,.26)"; person(x, X + (k % 10) * w / 10, Y + Math.floor(k / 10) * h / 10, Math.min(w / 10.6, h / 10 / 1.16)); } }

  DATA.questions.forEach(function (x) { byId[x.id] = x; });
  LG.puzzleAll("100-of-us", function (n) { return DATA.questions[(n - 1) % DATA.questions.length]; });
  (function () { var n = DATA.questions.length, d = N.day, a, k; OF = N.had ? N.had.q.length : d >= THREE ? 3 : 5; a = FIVE - 1 + (Math.min(d, THREE) - FIVE) * 5 + Math.max(0, d - THREE) * 3; a = (a % n + n) % n; if (N.had) Q = N.had.q.map(function (id) { return byId[id]; }); else for (k = 0; k < OF; k++) Q.push(DATA.questions[(a + k) % n]); })();
  for (var f = 0; f < 100; f++) { var one = N.TO.figure(); crowd.appendChild(one); figs.push(one); }

  /* ---------------- counting ---------------- */
  var holding = false, raf = 0, nextAt = 0, steps = 0, press = null, SLIDE = 10, STEP = 4;
  function show() { figs.forEach(function (e, k) { e.setAttribute("class", k < count ? "on" : ""); }); num.textContent = count; range.value = count; crowd.setAttribute("aria-label", T("hund.counted_aria", { n: count })); }
  function ready(on) { lockB.disabled = !on; redo.disabled = !on; }
  function add() { if (count < 100) { count++; show(); } }
  function hold(e) { if (N.at !== "ask" || holding || e.button) return; N.begun(); e.preventDefault(); try { field.setPointerCapture(e.pointerId); } catch (x) { /* not fatal */ } holding = true; press = { id: e.pointerId, x: e.clientX, y: e.clientY, before: count, slide: null }; add(); steps = 0; nextAt = performance.now() + 280; raf = window.requestAnimationFrame(tick); }
  function tick(now) { if (!holding || press.slide) return; while (now >= nextAt && count < 100) { add(); steps++; nextAt += Math.max(55, 150 - steps * 9); } if (count >= 100) { stop(); return; } raf = window.requestAnimationFrame(tick); }
  function stop() { if (!holding) return; holding = false; window.cancelAnimationFrame(raf); ready(true); line.textContent = count >= 100 ? T("hund.hint_full") : T("hund.hint_more"); }
  field.addEventListener("pointerdown", hold);
  field.addEventListener("pointermove", function (e) {
    if (!holding || e.pointerId !== press.id) return; var dx = e.clientX - press.x, n;
    if (!press.slide) { if (Math.abs(dx) < SLIDE || Math.abs(dx) < Math.abs(e.clientY - press.y)) return; window.cancelAnimationFrame(raf); press.slide = { x: e.clientX, base: steps ? count : press.before }; }
    n = Math.max(0, Math.min(100, press.slide.base + Math.round((e.clientX - press.slide.x) / STEP))); if (n === count) return;
    if (Math.floor(n / 10) !== Math.floor(count / 10) && window.navigator.vibrate) { try { window.navigator.vibrate(4); } catch (x) { /* no matter */ } } count = n; show();
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (n) { field.addEventListener(n, stop); }); window.addEventListener("blur", stop);
  field.addEventListener("contextmenu", function (e) { if (N.at === "ask") e.preventDefault(); });
  range.addEventListener("input", function () { if (N.at !== "ask") return; N.begun(); count = Math.max(0, Math.min(100, parseInt(range.value, 10) || 0)); show(); ready(true); });
  redo.addEventListener("click", function () { if (N.at !== "ask") return; count = 0; show(); ready(false); line.textContent = T("hund.hint_start"); });

  /* ---------------- the questions ---------------- */
  function ask(first) { N.phase("ask"); over.textContent = T("else.q_of", { n: S.i + 1, of: OF }); head.textContent = Q[S.i].q; head.classList.add("long"); line.classList.add("ng-keep"); line.textContent = T("hund.hint_start"); note.textContent = ""; range.disabled = false; count = 0; show(); ready(false); if (!first) { N.keep({ i: S.i, g: S.g, p: S.p }); range.focus({ preventScroll: true }); } if (S.i) N.half(); }
  function lock() {
    if (N.at !== "ask" || lockB.disabled) return; stop(); N.hold(); S.g[S.i] = count; S.p[S.i] = worth(Math.abs(count - Q[S.i].answer), S.i);
    if (S.i === OF - 1) { N.store(result()); tell(); } else N.keep({ i: S.i, g: S.g, p: S.p }); seen(true);
  }
  /* the world's average guess of each question, for logicers.com/guesses/ (30 Dec 2026; server/live/src/guess.js): the guesses of today's game, once, with nothing about the player; not from someone who left the world's counts */
  function tell() {
    var W = window.LogicersWorld, day = N.day; if (!W || !W.on() || W.off() || N.practice || day !== N.today || N.TO.game("100-of-us").told === day) return;
    N.TO.update("100-of-us", function (s) { s.told = day; });
    W.post("/guess/send", { d: W.keyForDay(N.G, day), gs: Q.map(function (q, i) { return [q.id, S.g[i]]; }) }).catch(function () { /* not counted: nothing is lost for the player */ });
  }
  function result() { return { y: Math.min(100, S.p.reduce(function (a, b) { return a + b; }, 0)), q: Q.map(function (x) { return x.id; }), g: S.g.slice(), p: S.p.slice() }; }
  function seen(fresh) {
    var q = Q[S.i], g = S.g[S.i], a = q.answer, gap = Math.abs(g - a), t0;
    N.phase("seen"); range.disabled = true; head.textContent = q.q; head.classList.add("long"); go.textContent = S.i < OF - 1 ? T("else.next") : T("else.see_day"); over.textContent = "\u00a0"; line.textContent = ""; note.textContent = "";
    function finish() {
      figs.forEach(function (e, k) { e.setAttribute("class", k < a ? (k < g ? "real" : "real missed") : k < g ? "phantom" : ""); }); crowd.setAttribute("aria-label", T("hund.answer_aria", { a: a, g: g })); num.textContent = a;
      N.count(over, S.p[S.i], "+", 500); line.textContent = T("hund.you_said", { g: g }) + " " + (gap ? T("hund.off_by_dot", { n: gap }) : T("hund.spot_on_dot")); note.textContent = q.sentence || "";
    }
    if (!fresh || N.still) { finish(); if (fresh) go.focus({ preventScroll: true }); return; }
    figs.forEach(function (e) { e.setAttribute("class", ""); }); num.textContent = 0; t0 = performance.now() + 260; var per = Math.max(10, Math.min(34, 1200 / Math.max(1, a))), me = S.i;
    (function step(now) { if (N.at !== "seen" || S.i !== me) return; var n = Math.max(0, Math.min(a, Math.floor((now - t0) / per))); figs.forEach(function (e, k) { if (k < n) e.setAttribute("class", "real"); }); num.textContent = n; if (n < a) window.requestAnimationFrame(step); else window.setTimeout(function () { if (N.at === "seen" && S.i === me) finish(); }, 260); })(t0);
    go.focus({ preventScroll: true });
  }
  function end(r, fresh) {
    figs.forEach(function (e, k) { e.setAttribute("class", k < r.y ? "on" : ""); }); crowd.setAttribute("aria-label", T("else.says", { n: r.y })); line.classList.remove("ng-keep");
    N.end(r, fresh, { line: T("hund.off_avg", { n: avg(r) }), note: "", rows: r.q.map(function (id, i) { var q = byId[id]; return { t: T("hund.a_you", { a: q.answer, g: r.g[i] }), s: q.q, n: r.p[i], href: q.link, from: (!q.source || q.source === "World Bank" ? T("hund.world_bank") : q.source) + (q.year ? ", " + q.year : "") }; }) });
  }
  lockB.addEventListener("click", lock);
  go.addEventListener("click", function () { if (N.soon()) return; if (N.at === "seen") { if (S.i < OF - 1) { S.i++; ask(); } else end(result(), true); } });
  N.ready(); var u = N.run(), r = N.had;
  if (r) end(r, false);
  else if (u && Array.isArray(u.g) && Array.isArray(u.p) && u.i >= 0 && u.i < OF && (u.i || u.p.length)) { N.begun(true); S = { i: u.i, g: u.g, p: u.p }; if (S.p.length > S.i) seen(false); else ask(); }
  else ask(true);
  window.HundredOfUs = { now: function () { return { at: N.at, of: OF, i: S.i, g: S.g, p: S.p, count: count, day: N.day }; }, Q: function () { return Q; }, set: function (n) { count = n; show(); ready(true); }, worth: worth, N: N };
})();
