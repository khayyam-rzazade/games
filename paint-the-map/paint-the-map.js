/* Paint the Map: one real country a day, four colours; two regions that touch never have the same one (27 Dec 2026). Every map can be solved by thinking alone: the regions given
   at the start and the number left of each colour lead to one answer (r/night-games-workshop/paint/make_maps.py proves it for each day).
   days.json: { days: [[country, the colours of its regions "0312...", [the regions given]]] }, after the last day the first comes again. maps/xx.json: { w, h, n names, d paths,
   a who touches whom, c [x, y, room] of each region }. Points: 100; strokes too many cost up to 40 in all (all 40 when they are twice
   the regions there were to colour), hints up to 90 in all (all 90 when every region was a hint), never under 10: who solves it alone always has 60 or more (28 Dec 2026; on the first day it
   was 3 a stroke and 10 a hint, and half of the players ended at 10).
   Kept (TurnsOut, "paint-the-map"): results[day] = { y, c country, s strokes too many, h hints, m the colours }, run = { st, s, h }. */
(function () {
  "use strict";
  var M = null, D = null, st = [], given = {}, S = { s: 0, h: 0 }, pick = 0, P = [], C = [], dots = null, open = 0;
  var N = window.NightGame && window.NightGame({
    id: "paint-the-map", p: "paint", valid: function (r) { return typeof r.c === "string" && typeof r.m === "string"; },
    title: function (r) { return country(r.c); }, text: function (r) { return T("paint.share", { n: N.day, country: country(r.c), score: T("else.says", { n: r.y }) }); },
    stamp: function (r, x, w, h) { var i, s = 26, g = 6; for (i = 0; i < 24; i++) { x.fillStyle = HUE[r.m.charCodeAt(i % r.m.length) - 48]; x.beginPath(); x.rect((w - 6 * (s + g) + g) / 2 + (i % 6) * (s + g), 10 + Math.floor(i / 6) * (s + g), s, s); x.fill(); } return country(r.c); },
    art: function (x) {                               // the map as it was given: nothing of the answer
      if (!M) return; var k = Math.min(900 / M.w, 760 / M.h); x.translate(540 - M.w * k / 2, 820 - M.h * k / 2); x.scale(k, k); x.lineJoin = "round"; x.lineWidth = 5; x.strokeStyle = "#0B0E1E";
      M.d.forEach(function (d, i) { var p = new window.Path2D(d); x.fillStyle = given[i] ? HUE[D[1][i]] : "#38416F"; x.fill(p); x.stroke(p); });
    }
  });
  if (!N) return;
  var T = N.T, $ = N.$, HUE = ["#F07F0A", "#14B4C9", "#F0469F", "#F1EFE4"], svg = $("map"), note = $("note"), line = $("line"), NS = "http://www.w3.org/2000/svg";
  function country(c) { try { return new window.Intl.DisplayNames([N.lang], { type: "region" }).of(c) || c; } catch (e) { return c; } }
  function left(v) { var n = 0, i; for (i = 0; i < D[1].length; i++) { if (+D[1][i] === v) n++; if (st[i] === v) n--; } return n; }
  function clash(i) { return st[i] >= 0 && M.a[i].some(function (j) { return st[j] === st[i]; }); }
  function build() {
    svg.setAttribute("viewBox", "-6 -6 " + (M.w + 12) + " " + (M.h + 12)); svg.setAttribute("aria-label", country(D[0]));
    M.d.forEach(function (d, i) {
      var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.setAttribute("tabindex", "0"); p.setAttribute("role", "button"); svg.appendChild(p); P.push(p);
      p.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!e.repeat) tap(i); } });
    });
    dots = document.createElementNS(NS, "g"); svg.appendChild(dots);
    M.d.forEach(function (d, i) { if (!given[i]) return; var c = document.createElementNS(NS, "circle"); c.setAttribute("cx", M.c[i][0]); c.setAttribute("cy", M.c[i][1]); c.setAttribute("r", Math.min(9, M.c[i][2] * .4)); dots.appendChild(c); });
    [0, 1, 2, 3].forEach(function (v) {
      var b = N.el("button", "pm-c"); b.type = "button"; b.setAttribute("data-v", v); b.addEventListener("click", function () { pick = v; paint(); }); $("paints").appendChild(b); C.push(b);
    });
  }
  function paint() {
    P.forEach(function (p, i) {
      p.setAttribute("data-v", st[i] < 0 ? "" : st[i]); p.setAttribute("class", clash(i) ? "bad" : ""); p.setAttribute("aria-label", M.n[i] + ": " + (st[i] < 0 ? T("paint.empty") : T("paint.c" + st[i])));
    });
    var f = document.activeElement; P.forEach(function (p, i) { if (clash(i)) svg.insertBefore(p, dots); }); if (f && f !== document.activeElement && svg.contains(f)) f.focus({ preventScroll: true });        // a red border lies over its neighbours
    C.forEach(function (b, v) { var n = left(v); b.textContent = n; b.setAttribute("aria-pressed", pick === v ? "true" : "false"); b.classList.toggle("none", n === 0); b.classList.toggle("over", n < 0); b.setAttribute("aria-label", T("paint.c" + v) + ", " + n); });
  }
  function save() { N.keep({ st: st.slice(), s: S.s, h: S.h }); }
  function tap(i) {
    if (N.at === "start") { begin(); return; }
    if (N.at !== "ask") return;
    if (given[i]) { note.textContent = T("paint.given", { region: M.n[i] }); return; }
    if (st[i] === pick) st[i] = -1; else { st[i] = pick; S.s++; }
    paint(); save();
    note.textContent = clash(i) ? T("paint.touches") : M.n[i];
    done();
  }
  function worth(extra, hints) { return Math.max(10, Math.round(100 - 40 * Math.min(1, extra / (2 * open)) - 90 * hints / open)); }
  function done() {
    if (st.some(function (v) { return v < 0; }) || st.some(function (v, i) { return clash(i); })) return;
    if ([0, 1, 2, 3].some(function (v) { return left(v) !== 0; })) { note.textContent = T("paint.too_many"); return; }
    var extra = Math.max(0, S.s - (open - S.h)), r = { y: worth(extra, S.h), c: D[0], s: extra, h: S.h, m: st.join("") };
    N.store(r); N.phase("seen"); note.textContent = ""; line.textContent = T("paint.solved"); $("go").hidden = true;
    window.setTimeout(function () { $("go").hidden = false; end(r, true); }, N.still ? 300 : 1100);
  }
  function end(r, fresh) {
    N.end(r, fresh, { line: T("paint.done", { country: country(r.c), n: M.n.length }), note: [r.s ? T.n(r.s, "paint.extra") : r.h ? "" : T("paint.perfect"), r.h ? T.n(r.h, "paint.hints") : ""].filter(Boolean).join(" ") });
  }
  /* a hint: first a region painted wrong, then one whose neighbours already leave it a single colour, then any */
  function hint() {
    if (N.at !== "ask") return; var all = st.map(function (v, i) { return i; }), wrong = all.filter(function (i) { return st[i] >= 0 && st[i] !== +D[1][i]; }), free = all.filter(function (i) { return st[i] < 0; });
    var sure = free.filter(function (i) { var s = {}; M.a[i].forEach(function (j) { if (st[j] >= 0) s[st[j]] = 1; }); return Object.keys(s).length === 3; }), i = wrong.concat(sure, free)[0];
    if (i === undefined) return; st[i] = +D[1][i]; S.h++; paint(); save(); note.textContent = M.n[i]; done();
  }
  function begin() { N.phase("ask"); $("over").textContent = ""; $("head").textContent = country(D[0]); line.textContent = T("paint.rule"); line.classList.add("ng-keep"); note.textContent = ""; paint(); save(); }
  $("go").addEventListener("click", function () { if (N.at === "start") begin(); });
  $("hint").addEventListener("click", hint);
  svg.addEventListener("click", function (e) {      // a finger beside a small region means the nearest one
    var i = P.indexOf(e.target); if (i >= 0) { tap(i); return; }
    var m = svg.getScreenCTM(); if (!m) return; var x = (e.clientX - m.e) / m.a, y = (e.clientY - m.f) / m.d, b = -1, bd = 34 / m.a;
    M.c.forEach(function (c, k) { var d = Math.hypot(c[0] - x, c[1] - y) - c[2]; if (d < bd) { bd = d; b = k; } }); if (b >= 0) tap(b);
  });
  document.addEventListener("keydown", function (e) { if (N.at === "ask" && /^[1-4]$/.test(e.key) && !e.metaKey && !e.ctrlKey) { pick = +e.key - 1; paint(); } });
  N.twice(function () {
    return N.json("days.json").then(function (x) { D = x.days[(N.day - 1) % x.days.length]; return N.json("maps/" + D[0].toLowerCase() + ".json"); });
  }).then(function (m) {
    var r = N.had, g = N.run(); M = m; D[2].forEach(function (i) { given[i] = 1; }); open = M.n.length - D[2].length;
    st = M.n.map(function (n, i) { return given[i] ? +D[1][i] : -1; }); build(); N.ready();
    if (r) { st = r.m.length === st.length ? r.m.split("").map(Number) : D[1].split("").map(Number); paint(); line.classList.add("ng-keep"); end(r, false); }
    else if (g && Array.isArray(g.st) && g.st.length === st.length) { st = g.st; S.s = g.s | 0; S.h = g.h | 0; begin(); }
    else { N.start({ note: "" }); paint(); }
  }).catch(N.broken);
  window.PaintTheMap = { now: function () { return { at: N.at, st: st, s: S.s, h: S.h, open: open, day: N.day, c: D && D[0] }; }, answer: function () { return D[1]; }, tap: tap, pick: function (v) { pick = v; paint(); }, given: function () { return given; }, worth: worth, N: N };
})();
