/* Years Apart: one line from an old event to a newer one, drawn to scale; when did the others happen? Since 28 Dec 2026 five events a day (assets/js/night.js has the shared part);
   until then one a day on a ruler: those results, { g, a, y }, stay in the album as they were. The events, their years and sources are in puzzles.js, the lines in lines.js.
   Day 85 (28 Dec 2026) plays the first line. Points of an event: 20 at the right place, 15 when it is 4% of the line off, 8 at 12%, 3 at 25%.
   Kept: results[day] = { y, e [event ids], g [guesses, thousandths of the line], p [points], l [the two ends] }, run = { i, g, p }. */
(function () {
  "use strict";
  var DATA = (window.TURNSOUT_DATA || {})["years-apart"], LINES = window.YEARS_APART_LINES, FIVE = 85, S = { i: 0, g: [], p: [] }, L = null, EV = DATA ? DATA.events : {}, RAW = {}, at = 500, set = false;
  Object.keys(EV).forEach(function (k) { var y = EV[k].y, n = parseInt(/\d+/.exec(y)[0], 10); RAW[k] = /BC/.test(y) ? 1 - n : n; });          // read here, in English, before the page's language writes the years its own way
  function worth(off) { return off <= 5 ? 20 : Math.round(20 * Math.exp(-off / 130)); }
  var N = window.NightGame && window.NightGame({
    id: "years-apart", p: "apart", from: 85, valid: function (r) { return Array.isArray(r.e) && r.e.length === 5 && Array.isArray(r.g) && Array.isArray(r.p) && Array.isArray(r.l) && r.e.concat(r.l).every(function (k) { return !!EV[k]; }); }, old: function (r) { return !!r && typeof r.g === "number" && typeof r.a === "number"; },
    title: function (r) { return T("apart.from_to", { a: EV[r.l[0]].y, b: EV[r.l[1]].y }); }, text: function (r) { return T("apart.share5", { n: N.day, score: T("else.says", { n: r.y }) }); },
    stamp: function (r, x, w, h, now, day) { if (now) { rail(x, w / 2 - 40, 14, h - 14, 5, r.g, 3); return EV[r.l[0]].y + " \u2013 " + EV[r.l[1]].y; } var p = DATA.puzzles[(day - 1) % DATA.puzzles.length]; rail(x, w / 2 - 40, 14, h - 14, 5, [r.a], 3); return EV[p.mid] ? EV[p.mid].stamp : ""; },
    art: function (x, r, o) { rail(x, 250, 450, 1190, 16, r.g, 16); x.fillStyle = "#F3F4FF"; o.put(EV[r.l[0]].y, 330, 466, 800, 46, 30, true, "#F3F4FF", "left", 600); o.put(EV[r.l[1]].y, 330, 1206, 800, 46, 30, true, "#F3F4FF", "left", 600); r.g.forEach(function (g, i) { o.put(EV[r.e[i]].stamp + ": ?", 330, 450 + 740 * g / 1000 + 14, 600, 40, 26, false, "#FFD894", "left", 660); }); }
  });
  if (!N) return; if (!DATA || !LINES || !LINES.length) { N.broken(); return; }
  var T = N.T, $ = N.$, field = $("field"), note = $("note"), line = $("line"), over = $("over"), head = $("head"), lockB = $("lock"), range = $("range"), go = $("go"), LGE = (window.LG_PUZZLES || {})["years-apart.events"];
  if (LGE) Object.keys(LGE).forEach(function (k) { if (EV[k]) Object.keys(LGE[k]).forEach(function (f) { EV[k][f] = LGE[k][f]; }); });
  function rail(x, X, a, b, w, spots, r) { var g = x.createLinearGradient(0, a, 0, b); g.addColorStop(0, "#6B4A33"); g.addColorStop(1, "#E9B48A"); x.fillStyle = g; x.fillRect(X - w / 2, a, w, b - a); x.fillStyle = "#F3F4FF"; [a, b].forEach(function (y) { x.beginPath(); x.arc(X, y, r * 1.35, 0, 7); x.fill(); }); x.fillStyle = "#FFD894"; spots.forEach(function (s) { x.beginPath(); x.arc(X, a + (b - a) * s / 1000, r * 1.2, 0, 7); x.fill(); }); }
  /* years as numbers, and back into the page's own way of writing them ("323 a.C.") */
  function write(v) { return v <= 0 ? EV.alexander.y.replace(/\d+/, String(1 - v)) : v < 1000 ? EV.pompeii.y.replace(/\d+/, String(v)) : String(v); }
  function lineOf(d) { var n = LINES.length; return LINES[((d - FIVE) % n + n) % n]; }
  function A() { return RAW[L[0]]; } function B() { return RAW[L[1]]; }
  function spot(k) { return Math.round(1000 * (RAW[k] - A()) / (B() - A())); }
  function yearAt(t) { var v = A() + (B() - A()) * t / 1000, s = B() - A() > 900 ? 10 : B() - A() > 350 ? 5 : 1; return Math.max(A(), Math.min(B(), Math.round(v / s) * s)); }

  /* ---------------- the line ---------------- */
  function top(t) { return "calc(22px + (100% - 44px) * " + t / 1000 + ")"; }
  function mark(t, year, words, cls) { var e = N.el("div", "ya-e " + (cls || "")), s = N.el("span"); e.style.top = top(t); if (year) s.appendChild(N.el("b", "", year)); if (words) s.appendChild(N.el("u", "", words)); e.appendChild(s); field.appendChild(e); if (words) ["sm", "xs"].forEach(function (c) { var u = s.lastChild; if (u.scrollWidth > u.clientWidth) e.classList.add(c); }); return e; }
  function draw(all) {
    Array.prototype.slice.call(field.querySelectorAll(".ya-e, .ya-g")).forEach(function (e) { e.remove(); });
    mark(0, EV[L[0]].y, EV[L[0]].stamp, "end"); mark(1000, EV[L[1]].y, EV[L[1]].stamp, "end");
    L[2].forEach(function (k, i) { if (i < all) mark(spot(k), EV[k].y, EV[k].stamp); });
  }
  var cur = null;
  function move(t) { at = Math.max(0, Math.min(1000, Math.round(t))); if (cur) { cur.style.top = top(at); cur.querySelector("b,span").textContent = write(yearAt(at)); } range.value = at; range.setAttribute("aria-valuetext", write(yearAt(at))); }
  function touch(e) { var R = field.getBoundingClientRect(); move(1000 * (e.clientY - R.top - 22) / Math.max(1, R.height - 44)); set = true; lockB.disabled = false; }
  var down = false;
  field.addEventListener("pointerdown", function (e) { if (N.at !== "ask" || e.button) return; e.preventDefault(); down = true; try { field.setPointerCapture(e.pointerId); } catch (x) { /* not fatal */ } touch(e); });
  field.addEventListener("pointermove", function (e) { if (down && N.at === "ask") touch(e); });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (n) { field.addEventListener(n, function () { down = false; }); });
  range.addEventListener("input", function () { if (N.at !== "ask") return; move(+range.value); set = true; lockB.disabled = false; });

  /* ---------------- five events ---------------- */
  function ask() {
    var k = L[2][S.i]; N.phase("ask"); over.textContent = T("else.q_of", { n: S.i + 1, of: 5 }); head.textContent = EV[k].t; head.classList.toggle("long", EV[k].t.length > 30); line.classList.add("ng-keep"); line.textContent = T("apart.drag"); note.textContent = ""; range.disabled = false; lockB.disabled = true; set = false;
    draw(S.i); cur = mark(500, "", "", "now"); cur.firstChild.textContent = ""; move(500); N.keep({ i: S.i, g: S.g, p: S.p }); range.focus({ preventScroll: true });
  }
  function lock() {
    if (N.at !== "ask" || !set) return; N.hold(); S.g[S.i] = at; S.p[S.i] = worth(Math.abs(at - spot(L[2][S.i])));
    if (S.i === 4) N.store(result()); else N.keep({ i: S.i, g: S.g, p: S.p }); seen(true);
  }
  function result() { return { y: Math.min(100, S.p.reduce(function (a, b) { return a + b; }, 0)), e: L[2].slice(), g: S.g.slice(), p: S.p.slice(), l: [L[0], L[1]] }; }
  function seen(fresh) {
    var k = L[2][S.i], t = spot(k), g = S.g[S.i], off = Math.abs(yearAt(g) - RAW[k]), gap;
    N.phase("seen"); range.disabled = true; head.textContent = EV[k].t; head.classList.toggle("long", EV[k].t.length > 30); go.textContent = S.i < 4 ? T("else.next") : T("else.see_day"); line.classList.remove("ng-keep"); note.textContent = ""; draw(S.i);
    gap = N.el("div", "ya-g"); gap.style.top = top(Math.min(t, g)); gap.style.height = "calc((100% - 44px) * " + Math.abs(t - g) / 1000 + ")"; field.appendChild(gap); mark(g, "", "", "miss"); mark(t, EV[k].y, EV[k].stamp);
    if (fresh) N.count(over, S.p[S.i], "+", 500); else over.textContent = "+" + S.p[S.i];
    line.innerHTML = "<b></b> "; line.firstChild.textContent = EV[k].y.replace(/\.$/, "") + "."; line.appendChild(document.createTextNode(off ? T("apart.you_off", { years: T.n(off, "apart.years") }) : T("apart.exact"))); if (fresh) go.focus({ preventScroll: true });
  }
  function end(r, fresh) {
    L = [r.l[0], r.l[1], r.e]; draw(5); line.classList.remove("ng-keep");
    N.end(r, fresh, { line: T("apart.from_to", { a: EV[r.l[0]].y, b: EV[r.l[1]].y }), note: "", rows: r.e.map(function (k, i) { var s = (DATA.events[k].src || [])[0]; return { t: EV[k].t, s: EV[k].y, n: r.p[i], href: s && s.url, from: s && s.name }; }) });
  }
  lockB.addEventListener("click", lock);
  go.addEventListener("click", function () { if (N.soon()) return; if (N.at === "start") { N.begun(); ask(); } else if (N.at === "seen") { if (S.i < 4) { S.i++; if (S.i === 2) N.half(); ask(); } else end(result(), true); } });
  L = lineOf(N.day); N.ready(); var u = N.run(), r = N.had;
  if (r) end(r, false);
  else if (u && Array.isArray(u.g) && Array.isArray(u.p) && u.i >= 0 && u.i < 5) { S = { i: u.i, g: u.g, p: u.p }; if (S.p.length > S.i) seen(false); else ask(); }
  else { N.start(); draw(0); }
  window.YearsApart = { now: function () { return { at: N.at, i: S.i, g: S.g, p: S.p, t: at, day: N.day }; }, L: function () { return L; }, spot: spot, move: function (t) { move(t); set = true; lockB.disabled = false; }, worth: worth, year: function (k) { return RAW[k]; }, N: N };
})();
