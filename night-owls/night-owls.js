/* Night Owls: a house at night, some windows are lit; the lights go out; who was awake? (27 Dec 2026). Eight nights a day, the same for everyone, one more light each time (3 to 10,
   52 in all); three mistakes and the day is over. Points: the people found, of 52, as a part of 100; with everyone found, 2 less for each mistake.
   The nights come from the day's number alone, so there is no file. Kept (TurnsOut, "night-owls"): results[day] = { y, n found, x mistakes, w nights done }, run = { i, n, m mistakes, l 1 once the lights of night i went out }. */
(function () {
  "use strict";
  var SIZE = [[3, 3], [4, 3], [4, 4], [4, 4], [5, 4], [5, 4], [5, 5], [5, 5]], ALL = 52, LIVES = 3;
  var N = window.NightGame && window.NightGame({
    id: "night-owls", p: "owls", valid: function (r) { return typeof r.n === "number"; }, title: function (r) { return mine(r); },
    text: function (r) { return T("owls.share", { n: N.day, found: mine(r) }); },
    stamp: function (r, x, w, h) { house(x, w / 2 - 50, 6, 100, h - 12, 5, 6, Math.round(30 * r.n / ALL), N.random(r.n * 97 + 5)); return T("owls.stamp", { n: r.n, of: ALL }); },
    art: function (x, r) { house(x, 330, 440, 420, 760, 6, 9, Math.round(54 * r.n / ALL), N.random(N.day * 31 + r.n)); }
  });
  if (!N) return;
  var T = N.T, $ = N.$, grid = $("house"), line = $("line"), over = $("over"), note = $("note"), owl = $("owl"), S = { i: 0, n: 0, x: 0 }, lit = {}, got = 0, W = [], wait = 0, busy = true;
  function mine(r) { return r.n >= ALL ? T("owls.i_all") : T("owls.i_found", { n: r.n, of: ALL }); }
  function found(r) { return r.n >= ALL ? T("owls.all") : T("owls.found", { n: r.n, of: ALL }); }
  function house(x, X, Y, w, h, c, rows, on, rnd) {
    var k = [], i, g = w / (c * 1.45 + .45), a, b; x.fillStyle = "#273060"; x.fillRect(X, Y, w, h); x.fillStyle = "#3B4585"; x.fillRect(X - w * .03, Y - h * .02, w * 1.06, h * .035);
    for (i = 0; i < c * rows; i++) k.push(i); k.sort(function () { return 0; }); for (i = k.length - 1; i > 0; i--) { a = Math.floor(rnd() * (i + 1)); b = k[i]; k[i] = k[a]; k[a] = b; }
    k.forEach(function (n, j) { x.fillStyle = j < on ? "#FFC766" : "#0C1028"; x.fillRect(X + g * .45 + (n % c) * g * 1.45, Y + h * .06 + Math.floor(n / c) * (h * .92 / rows), g, h * .92 / rows * .68); });
  }
  function night(i) {                                 // which windows are lit on night i of this day
    var s = SIZE[i], rnd = N.random(N.day * 7919 + i * 104729 + 11), k = [], j, a, b; for (j = 0; j < s[0] * s[1]; j++) k.push(j);
    for (j = k.length - 1; j > 0; j--) { a = Math.floor(rnd() * (j + 1)); b = k[j]; k[j] = k[a]; k[a] = b; } return k.slice(0, i + 3);
  }
  function lives() { var s = $("lives"); s.textContent = ""; for (var i = 0; i < LIVES; i++) s.appendChild(N.el("i", i < LIVES - S.x ? "" : "gone")); s.setAttribute("aria-label", T.n(LIVES - S.x, "owls.lives")); }
  function draw(i) {
    var s = SIZE[i]; grid.style.setProperty("--c", s[0]); grid.textContent = ""; W = []; lit = {}; night(i).forEach(function (k) { lit[k] = 1; });
    for (var k = 0; k < s[0] * s[1]; k++) { (function (k) { var b = N.el("button", "no-w"); b.type = "button"; b.disabled = true; b.setAttribute("aria-label", T("owls.window", { r: Math.floor(k / s[0]) + 1, c: k % s[0] + 1 })); b.addEventListener("click", function () { tap(k); }); grid.appendChild(b); W.push(b); })(k); }
  }
  function look(dark) {                               // dark: the page was opened again after the lights of this night went out
    var i = S.i, ms = 1000 + 190 * (i + 3), keys = grid.contains(document.activeElement); N.phase("ask"); got = 0; busy = true; draw(i); lives(); over.textContent = T("else.q_of", { n: i + 1, of: 8 }); $("head").textContent = ""; line.classList.add("no-t"); line.textContent = T("owls.look"); note.textContent = ""; owl.setAttribute("data-eyes", "open"); if (!dark) N.keep({ i: i, n: S.n, m: S.x });
    window.clearTimeout(wait);
    function out() { W.forEach(function (b) { b.classList.remove("on"); b.disabled = false; }); line.textContent = T("owls.who", { n: i + 3 }); owl.setAttribute("data-eyes", "shut"); busy = false; if (keys) W[0].focus({ preventScroll: true }); N.keep({ i: i, n: S.n, m: S.x, l: 1 }); }
    if (dark) { out(); return; } wait = window.setTimeout(function () {
      Object.keys(lit).forEach(function (k) { W[k].classList.add("on"); });
      wait = window.setTimeout(out, ms);
    }, i ? 420 : 650);
  }
  function tap(k) {
    if (busy || W[k].classList.contains("on") || W[k].classList.contains("no")) return;
    if (lit[k]) { W[k].classList.add("on"); got++; S.n++; if (got === S.i + 3) next(); return; }
    W[k].classList.add("no"); S.x++; lives(); if (S.x < LIVES) N.keep({ i: S.i, n: S.n - got, m: S.x, l: 1 }); if (window.navigator.vibrate) { try { window.navigator.vibrate(30); } catch (e) { /* no matter */ } }
    if (S.x >= LIVES) { busy = true; Object.keys(lit).forEach(function (j) { if (!W[j].classList.contains("on")) W[j].classList.add("was"); }); finish(1500); }
  }
  function next() { busy = true; owl.setAttribute("data-eyes", "open"); line.textContent = T("owls.right"); if (S.i >= 7) finish(850); else wait = window.setTimeout(function () { S.i++; if (S.i === 4) N.half(); look(); }, 850); }
  function finish(ms) {                               // kept at once: a reload gives no second try
    var r = { y: S.n >= ALL ? 100 - 2 * S.x : Math.min(99, Math.round(100 * S.n / ALL)), n: S.n, x: S.x, w: S.x >= LIVES ? S.i : 8 }; N.store(r); wait = window.setTimeout(function () { end(r, true); }, ms);
  }
  function end(r, fresh) {
    if (!W.length) { S.i = Math.min(7, r.w); draw(S.i); Object.keys(lit).forEach(function (k) { W[k].classList.add(r.w > 7 ? "on" : "was"); }); }
    W.forEach(function (b) { b.disabled = true; }); line.classList.remove("no-t"); $("lives").hidden = true; owl.setAttribute("data-eyes", "open");
    N.end(r, fresh, { line: found(r), note: r.w > 7 ? T("owls.nights_all") : T("owls.nights", { n: r.w + 1 }) });
  }
  $("go").addEventListener("click", function () { if (N.at === "start") { N.begun(); look(); } });
  var g = N.run(); N.ready(); owl.setAttribute("data-eyes", "open");
  if (N.had) end(N.had, false);
  else if (g && g.i >= 0 && g.i < 8 && (g.m | 0) < LIVES) { S = { i: g.i | 0, n: g.n | 0, x: g.m | 0 }; look(!!g.l); }
  else { N.start(); draw(3); [1, 6, 11, 12].forEach(function (k) { W[k].classList.add("on"); }); }
  window.NightOwls = { now: function () { return { at: N.at, i: S.i, n: S.n, x: S.x, busy: busy, day: N.day }; }, lit: function () { return Object.keys(lit).map(Number); }, night: night, tap: tap, N: N };
})();
