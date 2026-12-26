/* Logicers: the big screen of a room (25 Dec 2026), for a class, a talk, a team. One key of the wall for every person (assets/js/crowd.js): it lights up when somebody joins
   and when somebody answers, and at the reveal the keys move and are the chart. live/live.js, find-out/find-out.js and checkin/assets/host.js use it; each keeps its
   own words and its own server, and tells this only how many people there are and where each belongs.
     var H = LogicersHall(root, { tint })      root: the element whose places (.hl-air, .hl-lane) the keys stand on; the canvas goes on top of it, touched by nobody
     H.lobby(n, names)                         everyone who is in, a name under each while they are few
     H.wait(n, lit)                            the room while it answers: lit of n keys are lit
     H.answers(counts, right, hues, then)      a pile over every .hl-lane; right: the place of the right one (or a list), -1 when there is none; then(px one person is high)
     H.line(people)                            [{ v: 0..1, on, tag, hue }] piles along the one .hl-lane
     H.rest(n)                                 everybody lit, in the .hl-air
     H.hide() ; H.end()                        nobody ; and let go of it */
(function () {
  "use strict";
  var Crowd = window.LogicersCrowd;
  if (!Crowd) return;
  var still = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches), wide = window.matchMedia("(min-width: 860px)");
  var COPRIME = [37, 41, 43, 47, 53];
  function letter(s) { s = String(s || "").trim(); var c = Array.from ? Array.from(s)[0] : s.charAt(0); return c ? c.toLocaleUpperCase() : ""; }
  window.LogicersHall = function (root, o) {
    o = o || {};
    var canvas = document.createElement("canvas"), C = null, n = 0, tint = o.tint || "#3D6BFF", now = null, moved = -9999, was = "", eye = null, me = {}, names = [];
    canvas.className = "hl-crowd"; canvas.setAttribute("aria-hidden", "true"); root.appendChild(canvas);
    C = new Crowd(canvas, still);
    function rect(e) { var a = canvas.getBoundingClientRect(), r = e.getBoundingClientRect(); return { x: r.left - a.left, y: r.top - a.top, w: r.width, h: r.height }; }
    function all(s) { return Array.prototype.slice.call(root.querySelectorAll(s)).filter(function (e) { return e.offsetWidth > 0; }); }          // only what is on the screen now
    function people(k) {                                 // as many keys as people; the ones too many go out
      while (C.k.length < k) C.add({ hue: tint, s: 24, a: 0, x: C.w / 2, y: C.h });
      for (var i = k; i < C.k.length; i++) C.move(i, { a: 0 }, 0, 260);
      n = k;
    }
    /* the order in which keys light up while a room answers: scattered, and always the same */
    function order(k) { var p = COPRIME.filter(function (q) { return k % q; })[0] || 1, out = []; for (var i = 0; i < k; i++) out[(i * p) % k] = i; return out; }
    function air() { var a = all(".hl-air").filter(function (e) { return e.offsetWidth > 0 && (e.hasAttribute("data-grow") || e.offsetHeight > 20); })[0]; return a || null; }
    function seats(cap, named) {
      var a = air(), r;
      if (a) {
        if (a.hasAttribute("data-grow")) a.style.minHeight = !wide.matches ? (named ? Math.ceil(n / Math.max(1, Math.floor(a.clientWidth / 66))) * 66 : n ? Math.min(260, 40 + Math.ceil(n / 9) * 34) : 40) + "px" : "";
        r = rect(a);
      } else {
        var l = all(".hl-lane").map(rect); if (!l.length) return [];
        var x = Math.min.apply(null, l.map(function (q) { return q.x; })), y = Math.min.apply(null, l.map(function (q) { return q.y; })), z = Math.max.apply(null, l.map(function (q) { return q.x + q.w; })), d = Math.max.apply(null, l.map(function (q) { return q.y + q.h; }));
        r = { x: x, y: y + 6, w: z - x, h: d - y - 24 };
      }
      return n ? Crowd.seats(n, r, cap, named) : [];
    }
    function each(list, f, wait, ms) { for (var i = 0; i < list.length; i++) if (list[i]) C.move(i, f(list[i], i), (wait || 0) * i / list.length, ms); }
    /* what stands now, drawn: `ms` for the move, `wait` spread over the keys. Drawn again when the page changes its size */
    function show(key, f, ms, wait) {
      now = f; C.size(); C.mark = null;
      if (wait) moved = performance.now();
      f(ms, wait); was = key;
    }
    eye = new ResizeObserver(function () { if (!C || !now) return; C.size(); now(performance.now() - moved < 1200 ? 600 : 0, 0); }); eye.observe(canvas);
    try { document.fonts.load('800 20px "Bricolage Grotesque"').then(function () { if (C) C.wake(); }); } catch (e) { /* the letters come with the next move */ }

    me.tint = function (hex) { tint = hex; };
    me.lobby = function (k, list) {
      var had = was === "lobby" ? n : 0, few = k && k <= (wide.matches ? 40 : 30) && list && list.length >= k;
      names = few ? list.slice() : []; people(k);
      for (var i = 0; i < k; i++) { C.k[i].name = names[i] || ""; C.k[i].tag = list && list[i] && k <= 90 ? letter(list[i]) : ""; }
      show("lobby", function (ms) {
        var s = seats(wide.matches ? 58 : 44, few);
        s.forEach(function (t, i) {
          if (i >= had && ms !== 0) { C.move(i, { x: t.x, y: t.y - 14, s: t.s, a: 0, on: 0, n: 0, hue: tint }, 0, 0); C.move(i, { x: t.x, y: t.y, s: t.s, a: 1, on: 1, n: few ? 1 : 0 }, Math.min(600, (i - had) * 30), 420); }
          else C.move(i, { x: t.x, y: t.y, s: t.s, a: 1, on: 1, n: few ? 1 : 0, hue: tint }, 0, ms);
        });
        had = k;
      }, 380, 0);
    };
    me.wait = function (k, lit) {
      var fresh = was !== "wait" || k !== n, p = order(k); people(k);
      C.k.forEach(function (x) { x.tag = ""; });           // which key lights up is not whose answer it is: no letters here
      function f(ms, wait) { var s = seats(wide.matches ? 48 : 34, 0), on = []; for (var i = 0; i < lit; i++) on[p[i]] = 1; each(s, function (t, i) { return { x: t.x, y: t.y, s: t.s, a: 1, on: on[i] ? 1 : 0, n: 0, hue: tint }; }, wait, ms); }
      if (fresh) show("wait", f, 700, 260); else { now = f; f(320, 0); }
    };
    me.answers = function (counts, right, hues, then) {
      var ok = Array.isArray(right) ? right : [right], sum = counts.reduce(function (a, b) { return a + b; }, 0), k = Math.max(n, sum), p = order(k), who = [], j = 0; people(k);
      counts.forEach(function (c, g) { who[g] = []; for (var i = 0; i < c; i++) who[g].push(p[j++]); });
      var none = p.slice(j);                             // did not answer
      show("answers", function (ms, wait) {
        var l = all(".hl-lane").map(rect), num = all(".hl-n"), big = wide.matches; if (!l.length) return;
        var s = Crowd.fit(counts, l[0].w - (l[0].w > 90 ? 8 : 0), l[0].h - (num.length && big ? 58 : 2), Math.min(big ? 48 : 26, l[0].w / 1.2));
        who.forEach(function (ids, g) {
          if (!l[g]) return;
          var m = Math.max(1, Math.floor(l[g].w / (s * 1.2)));
          if (num[g]) num[g].style.top = big ? Math.max(0, l[g].h - Math.ceil(ids.length / m) * s * 1.2 - num[g].offsetHeight - 8) + "px" : "";
          Crowd.pile(ids.length, l[g], s, big || !num.length).forEach(function (t, i) { C.move(ids[i], { x: t.x, y: t.y, s: t.s, a: 1, on: ok[0] < 0 || ok.indexOf(g) >= 0 ? 1 : .42, n: 0, hue: hues ? hues[g] : Crowd.HUES[g % 7] }, (wait || 0) * ids[i] / k, ms); C.k[ids[i]].tag = ""; });
        });
        none.forEach(function (i) { C.move(i, { a: 0, on: 0 }, 0, 300); });
        if (then) then(s * 1.2 / Math.max(1, Math.floor(l[0].w / (s * 1.2))));          // how high one person makes a pile
      }, 780, 380);
    };
    me.line = function (list) {
      people(Math.max(n, list.length)); var k = C.k.length;
      list.forEach(function (x, i) { C.k[i].tag = x.tag ? letter(x.tag) : ""; });
      show("line", function (ms, wait) {
        var l = all(".hl-lane").map(rect)[0]; if (!l) return;
        var to = Crowd.line(list.map(function (x) { return x.v; }), l, wide.matches ? 42 : 18, list.map(function (x) { return x.on ? 0 : 1; }));
        to.forEach(function (t, i) { C.move(i, { x: t.x, y: t.y, s: t.s, a: 1, on: list[i].on ? 1 : .16, n: 0, hue: list[i].hue || tint }, (wait || 0) * i / to.length, ms); });
        for (var i = to.length; i < k; i++) C.move(i, { a: 0, on: 0 }, 0, 300);
      }, 780, 380);
    };
    me.rest = function (k) {
      people(k); C.k.forEach(function (x) { x.tag = ""; });
      show("rest", function (ms, wait) { each(seats(46, 0), function (t) { return { x: t.x, y: t.y, s: t.s, a: 1, on: 1, n: 0, hue: tint }; }, wait, ms); }, 800, 300);
    };
    me.hide = function () { now = null; was = ""; for (var i = 0; i < C.k.length; i++) C.move(i, { a: 0 }, 0, 240); };
    me.again = function () { if (now) { C.size(); now(400, 0); } };          // something round the places has changed its size
    me.on = function () { return was; };
    me.end = function () { if (eye) eye.disconnect(); if (C) C.end(); C = null; now = null; if (canvas.parentNode) canvas.parentNode.removeChild(canvas); };
    return me;
  };
  /* a letter or a digit as a lit key, in the page (the keys of a code, the letters of the answers) */
  window.LogicersHall.key = function (ch, i, cls) { return '<span class="hl-k' + (cls ? " " + cls : "") + '" style="--k:' + Crowd.HUES[i % 7] + '">' + String(ch).replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span>"; };
  window.LogicersHall.keys = function (code) { return '<p class="hl-keys' + (code.length > 5 ? " six" : "") + '" aria-label="' + code + '">' + code.split("").map(function (c, i) { return window.LogicersHall.key(c, i); }).join("") + "</p>"; };
})();
