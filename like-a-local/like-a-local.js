/* Like a Local: each day you are in one of six countries; five questions; say what most people there would say first (27 Dec 2026).
   days/001.json ...: { day, c country, q: [{ id, t: { en ... }, a: [[id, name or { en ... }, [other spellings], how many in 100 there would say it first]] }], me: { id, t, a } };
   days/index.json says how many there are, after the last the first comes again. Points of an answer: 20 times the root of (its number, over the number of that country's first answer):
   a quarter as many people give 10 points, not 5 (28 Dec 2026: the first day's players had 28 of 100 on average).
   After the five comes one more, without points: what would you say first yourself? It is counted by country at the live server (Who Else?'s count, the question's id with "me-" before it):
   real first answers, for correcting the estimates of both games. Never who gave it.
   Kept (TurnsOut, "like-a-local"): results[day] = { y, a [answer ids], p [points], c country }, run = { i, a, p, e }, told = the last day whose own answer was sent. */
(function () {
  "use strict";
  var F = window.FindAnswer, LIGHTS = window.WHO_ELSE_LIGHTS, SECONDS = 30, Q = null, S = { i: 0, a: [], p: [], end: 0 }, own = false, answered = 0, tick = 0;
  var N = window.NightGame && window.NightGame({
    id: "like-a-local", p: "local", valid: function (r) { return Array.isArray(r.a) && r.a.length === 5 && Array.isArray(r.p) && r.p.length === 5 && !!LIGHTS && !!LIGHTS[r.c]; },
    title: function (r) { return T("local.i_was", { "in": T("else.in_" + r.c) }); }, text: function (r) { return T("local.share", { n: N.day, where: T("local.i_was", { "in": T("else.in_" + r.c) }), score: T("else.says", { n: r.y }) }); },
    stamp: function (r, x, w, h) { dots(x, shape(r.c), { x: 0, y: 0, w: w, h: h }, r.y); return T("else.c_" + r.c); },
    art: function (x, r) { dots(x, shape(r.c), { x: 90, y: 420, w: 900, h: 780 }, r.y); }
  });
  if (!N || !F || !LIGHTS) { if (N) N.broken(); return; }
  var T = N.T, $ = N.$, over = $("over"), head = $("head"), line = $("line"), note = $("note"), word = $("word"), go = $("go"), timer = $("time"), field = $("field"), cv = $("lights"), g = cv.getContext("2d"), L = null, lit = [], from = 0, now = 0, t0 = 0, busy = false;

  /* ---------------- the country: 100 lights, one for each person in 100 ---------------- */
  function shape(c) { var s = LIGHTS[c], d = s.d.split(" ").map(function (p) { p = p.split(","); return [p[0] / 10, p[1] / 100]; }), o = d.map(function (p, i) { return i; }), rnd = N.random(c.charCodeAt(0) * 131 + c.charCodeAt(1)), i, j, t; for (i = o.length - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); t = o[i]; o[i] = o[j]; o[j] = t; } return { w: s.w, h: s.h, d: d, o: o }; }
  function glow() { var c = N.el("canvas"), x = c.getContext("2d"), r; c.width = c.height = 64; r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,196,110,.9)"); r.addColorStop(.25, "rgba(255,196,110,.38)"); r.addColorStop(1, "rgba(255,196,110,0)"); x.fillStyle = r; x.fillRect(0, 0, 64, 64); return c; }
  var WARM = glow();
  function dots(x, s, b, n) {
    var k = Math.min(b.w / (s.w + 1.4), b.h / (s.h + 1.4)), ox = b.x + (b.w - s.w * k) / 2, oy = b.y + (b.h - s.h * k) / 2, r = k * .3, z = k * 2.5;
    s.o.forEach(function (i, q) {
      var X = ox + s.d[i][0] * k, Y = oy + s.d[i][1] * k, v = Math.max(0, Math.min(1, n - q));
      if (v < 1) { x.globalAlpha = 1 - v; x.fillStyle = "rgba(163,171,214,.34)"; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); }
      if (v > 0) { x.globalAlpha = v * .85; x.globalCompositeOperation = "lighter"; x.drawImage(WARM, X - z / 2, Y - z / 2, z, z); x.globalCompositeOperation = "source-over"; x.globalAlpha = v; x.fillStyle = "#FFE2AC"; x.beginPath(); x.arc(X, Y, r * 1.12, 0, 7); x.fill(); }
      x.globalAlpha = 1;
    });
  }
  function frame(t) {
    var R = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), W = Math.round(R.width * d), H = Math.round(R.height * d), e = N.still ? 1 : N.ease((t - t0) / 900), n = from + (now - from) * e;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, R.width, R.height);
    if (L && R.width) dots(g, L, { x: 18, y: 20, w: R.width - 36, h: R.height - 40 }, n); lit = n;
    if (e < 1) window.requestAnimationFrame(frame); else busy = false;
  }
  function light(n) { from = typeof lit === "number" ? lit : 0; now = n; t0 = performance.now(); if (!busy) { busy = true; window.requestAnimationFrame(frame); } }
  if (window.ResizeObserver) new window.ResizeObserver(function () { if (!busy) { busy = true; window.requestAnimationFrame(frame); } }).observe(field);

  /* ---------------- the questions ---------------- */
  function nice(s) { return String(s).replace(/'/g, "\u2019"); }
  function read(q) { return { id: q.id, text: nice(q.t[N.lang] || q.t.en), list: q.a.map(function (x) { return { id: x[0], name: nice(typeof x[1] === "string" ? x[1] : x[1][N.lang] || x[1].en), keys: F.keys(x[1], N.lang, x[2]), n: x[3] || 0 }; }) }; }
  function best(q) { return q.list.slice().sort(function (a, b) { return b.n - a.n; }); }
  function byId(q, id) { var h = null; q.list.forEach(function (x) { if (x.id === id) h = x; }); return h; }
  function inn() { return T("else.in_" + Q.c); }
  $("time").innerHTML = new Array(SECONDS + 1).join("<i></i>");
  function left() { return Math.max(0, (S.end - Date.now()) / 1000); }
  function clock() { if ($("dlg-help").open) { S.end += 200; return; } var n = Math.ceil(left()); Array.prototype.forEach.call(timer.children, function (d, k) { d.classList.toggle("off", k >= n); }); timer.classList.toggle("few", n <= 5); if (left() <= 0) answer(null); }
  function save() { N.keep({ i: S.i, a: S.a, p: S.p, e: S.end }); }
  function ask(end) {
    var q = Q.q[S.i]; own = false; N.phase("ask"); over.textContent = T("else.q_of", { n: S.i + 1, of: 5 }); head.textContent = q.text; head.classList.toggle("long", q.text.length > 36); line.classList.add("ll-m"); line.textContent = T("local.think", { "in": inn() }); note.textContent = ""; word.value = ""; $("skip").hidden = true;
    S.end = end || Date.now() + SECONDS * 1000; light(0); word.focus({ preventScroll: true }); save(); clock(); window.clearInterval(tick); tick = window.setInterval(clock, 200);
  }
  function answer(x) {
    if (N.at !== "ask" || own) return; window.clearInterval(tick); word.blur(); answered = Date.now();
    var top = best(Q.q[S.i])[0].n; S.a[S.i] = x ? x.id : null; S.p[S.i] = x && x.n ? Math.max(1, Math.round(20 * Math.sqrt(x.n / top))) : 0;
    if (S.i === 4) store(); else save(); seen(true);
  }
  function seen(first) {
    var q = Q.q[S.i], x = S.a[S.i] ? byId(q, S.a[S.i]) : null, l = best(q).slice(0, 3), ul = $("top"), max = l[0].n;
    N.phase("seen"); head.textContent = x ? x.name : T("else.time_up"); go.textContent = S.i < 4 ? T("else.next") : T("local.last"); if (x) N.count(over, S.p[S.i], "+"); else over.textContent = "+0";
    line.classList.remove("ll-m"); if (x) line.innerHTML = x.n ? T.n(x.n, "local.first", { "in": inn() }) : T("local.first_0", { "in": inn() }); else line.textContent = T("else.no_answer"); note.textContent = "";
    if (x && x.n && l.indexOf(x) < 0) l.push(x); ul.textContent = "";
    l.forEach(function (y) { var li = N.el("li", y === x ? "me" : ""); li.style.setProperty("--w", Math.round(100 * y.n / max) + "%"); li.appendChild(N.el("span", "", y.name)); li.appendChild(N.el("b", "", String(y.n))); ul.appendChild(li); });
    light(x ? x.n : 0); if (first) go.focus({ preventScroll: true });
  }
  /* the one without points: what would you say? */
  function me() {
    own = true; N.phase("ask"); timer.style.display = "none"; over.textContent = T("local.you"); head.textContent = Q.me.text; head.classList.toggle("long", Q.me.text.length > 36); line.classList.add("ll-m"); line.textContent = T("local.you_line"); note.textContent = ""; word.value = ""; $("skip").hidden = false; light(100); word.focus({ preventScroll: true });
  }
  function sent(id) {
    var W = window.LogicersWorld; own = false; $("skip").hidden = true; line.classList.remove("ll-m");
    if (id && !N.practice && N.day === N.today && W && W.on() && !W.off() && N.TO.game("like-a-local").told !== N.day) { N.TO.update("like-a-local", function (s) { s.told = N.day; }); W.post("/else/send", { d: W.keyForDay(N.G, N.day), first: 0, as: [["me-" + Q.me.id, id]] }).catch(function () { /* not counted: nothing is lost */ }); }
    end(result(), true);
  }
  function result() { return { y: Math.min(100, S.p.reduce(function (a, b) { return a + b; }, 0)), a: S.a.slice(), p: S.p.slice(), c: Q.c }; }
  function store() { N.store(result()); }
  function end(r, fresh) {
    light(r.y); $("top").textContent = ""; line.classList.remove("ll-m");
    N.end(r, fresh, { line: T(r.y >= 80 ? "local.v3" : r.y >= 55 ? "local.v2" : r.y >= 25 ? "local.v1" : "local.v0"), note: T("local.est"), rows: r.a.map(function (id, i) { var q = Q.q[i], x = id ? byId(q, id) : null, b = best(q)[0]; return { t: x ? x.name : "\u2013", s: q.text + (x === b ? "" : " " + T("local.they", { name: b.name })), n: r.p[i] }; }) });
  }
  $("form").addEventListener("submit", function (e) {
    e.preventDefault(); if (N.at !== "ask") return; var v = word.value.trim(), x; if (!v) { word.focus(); return; }
    x = F.find(own ? Q.me.list : Q.q[S.i].list, v); if (x) { if (own) { answered = Date.now(); sent(x.id); } else answer(x); return; }
    note.textContent = T("else.not_on_list", { word: v }); word.classList.remove("no"); void word.offsetWidth; word.classList.add("no"); word.select();
  });
  $("skip").addEventListener("click", function () { if (own) sent(null); });
  go.addEventListener("click", function () { if (Date.now() - answered < 350) return; if (N.at === "start") { N.begun(); ask(); } else if (N.at === "seen") { if (S.i < 4) { S.i++; if (S.i === 2) N.half(); ask(); } else me(); } });
  function pad(n) { return ("00" + n).slice(-3); }
  N.twice(function () { return N.json("days/index.json").then(function (x) { return N.json("days/" + pad((N.day - 1) % Math.max(1, x.days | 0) + 1) + ".json"); }); }).then(function (d) {
    Q = { c: d.c, q: d.q.map(read), me: read(d.me) }; L = shape(d.c); N.ready(); var r = N.had, u = N.run();
    if (r) { if (r.c !== Q.c) L = shape(r.c); S.a = r.a; S.p = r.p; end(r, false); }
    else if (u && Array.isArray(u.a) && Array.isArray(u.p) && u.i >= 0 && u.i < 5) { S.i = u.i; S.a = u.a; S.p = u.p; if (S.p.length > S.i) seen(); else if (u.e > Date.now()) ask(u.e); else { N.phase("ask"); answer(null); } }
    else { N.start({ line: T("local.today", { "in": inn() }), note: T("game.local.pitch") }); light(100); }
  }).catch(N.broken);
  window.LikeALocal = { now: function () { return { at: N.at, i: S.i, a: S.a, p: S.p, own: own, c: Q && Q.c, day: N.day }; }, Q: function () { return Q; }, best: function (i) { return best(Q.q[i]).map(function (x) { return [x.id, x.name, x.n]; }); }, find: function (i, t) { var x = F.find(Q.q[i].list, t); return x ? x.id : null; }, late: function (ms) { S.end = Date.now() + ms; }, N: N };
})();
