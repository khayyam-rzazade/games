/* Who Else?: five questions a day, "Name a fruit." Give a right answer that few people would say (chat Else, 26 Dec 2026; claude/who-else-26dec.md).
   Six countries are drawn with 100 lights each; one light is one person in 100, and it means one thing everywhere: a person who would say what you said.
   The same answer has a different price in each country; the points are those of the country the player's connection is in (the server says it, nobody is asked).
   A day's questions are one file, days/001.json, 002.json ...; days/index.json says how many there are, and after the last one the first comes again.
     { day, q: [{ id, t: { en, it, tr, es, pt, fr }, a: [[id, name or { en, it ... }, [other spellings], [us, it, tr, mx, br, fr], { AZ: 12 }?]] }] }
   The fifth part of an answer is only for later: a country's own number, once enough of its people have played (for now such a country counts with the average of the six).
   Kept in the browser (TurnsOut, "who-else"): results[day] = { y points 0-100, a [answer ids or null], p [points], h the country it counted for, k the country the player
   thinks like, f the day file, l the language }, and run = the game going on, so that a page opened again goes on where it was, its clock too. */
(function () {
  "use strict";
  var TO = window.TurnsOut, LG = window.LG, LIGHTS = window.WHO_ELSE_LIGHTS, GAME = "who-else";
  var $ = function (id) { return document.getElementById(id); };
  var T = LG ? LG.t : function (k) { return k; }, lang = LG ? LG.lang : "en", app = $("app"), G = null;
  if (TO) TO.GAMES.concat(TO.RETIRED || []).forEach(function (x) { if (x.id === GAME) G = x; });
  function broken() { app.dataset.phase = "gone"; $("head").textContent = T("else.not_loaded"); $("say").removeAttribute("aria-busy"); }
  if (!TO || !G || !LIGHTS || !LG) { broken(); return; }

  var CODES = ["us", "it", "tr", "mx", "br", "fr"], HOME = { US: "us", IT: "it", TR: "tr", MX: "mx", BR: "br", FR: "fr" };
  var SECONDS = 30, MANY = 100, still = TO.reducedMotion(), embed = document.documentElement.classList.contains("embed");
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function whole(v) { return typeof v === "number" && isFinite(v) && Math.round(v) === v; }

  /* ---------------- which day: today's, yesterday's as practice (?p=), a friend's link (?d=, ?g= the friend's points) ---------------- */
  var today = Math.max(1, TO.dayNumber(G.start)), params = new URLSearchParams(window.location.search);
  function int(v) { return v !== null && /^\d{1,5}$/.test(v) ? parseInt(v, 10) : null; }
  var day = today, practice = false, friend = null, pDay = int(params.get("p")), cDay = int(params.get("d")), cG = int(params.get("g"));
  if (pDay !== null && pDay >= 1 && pDay === today - 1) { day = pDay; practice = true; }
  else if (cDay !== null && cDay >= 1 && cDay >= today - 1 && cDay <= today + 1) { day = cDay; practice = cDay < today; if (cG !== null && cG <= 100) friend = cG; }
  function slot(s) { return practice ? s.practice : s.results; }
  function valid(r) { return !!r && whole(r.y) && r.y >= 0 && r.y <= 100 && Array.isArray(r.a) && r.a.length === 5 && Array.isArray(r.p) && r.p.length === 5; }

  /* ---------------- words: what is typed, made plain; and the answer it is ----------------
     Any of the six languages is taken on every page; accents, capitals, articles, one or many, spaces and a wrong letter are forgiven. The page's own language is
     looked at first ("citron" is a lemon in French and a citron in English). */
  function plain(s) {
    return String(s).toLowerCase().replace(/ı/g, "i").replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/ß/g, "ss").replace(/ø/g, "o").replace(/ł/g, "l").replace(/ə/g, "e")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function bare(s) { return s.replace(/^(a|an|the|la|le|les|l|il|lo|i|gli|el|los|las|o|os|as|un|una|uno|une|um|uma|des|du|d|dei|bir) (?=.)/, ""); }
  function tight(s) { return s.replace(/\b(de|da|do|dos|das|du|des|di|del|della|dello|dei|al|alla|allo|au|aux|a|of|the|la|le|el|il|d|l|and|e|et|y|ve)\b/g, "").replace(/ /g, ""); }
  var ODD = { mice: "mouse", geese: "goose", feet: "foot", teeth: "tooth", men: "man", women: "woman", children: "child", people: "person", uomini: "uomo", uova: "uovo", yeux: "oeil", oxen: "ox" };
  /* one of a word that may be many, in any of the six languages: every form it could come from */
  function ones(w) {
    var out = [], m;
    function add(re, to) { if (re.test(w)) (Array.isArray(to) ? to : [to]).forEach(function (t) { m = w.replace(re, t); if (m.length > 1) out.push(m); }); }
    if (ODD[w]) out.push(ODD[w]);
    if (w.length < 3) return out;
    add(/s$/, ""); add(/es$/, ""); add(/ies$/, "y"); add(/ves$/, ["f", "fe"]); add(/ces$/, "z");                                   // English, Spanish, French
    add(/oes$|aes$|aos$/, "ao"); add(/ais$/, "al"); add(/eis$/, "el"); add(/ois$/, "ol"); add(/ns$/, "m"); add(/aux$/, ["al", "au"]); add(/x$/, "");
    if (w.length > 5) add(/l[ae]r$/, "");
    if (w.length > 3) { add(/chi$/, "co"); add(/ghi$/, "go"); add(/che$/, "ca"); add(/ghe$/, "ga"); add(/ce$/, "cia"); add(/ge$/, "gia"); add(/i$/, ["o", "e", "io", "a"]); add(/e$/, "a"); }   // Italian
    return out;
  }
  function forms(s) {                                 // the word itself, and its first, its last or all of its words as one
    var w = s.split(" "), out = [s], n = w.length;
    ones(w[n - 1]).forEach(function (x) { out.push(w.slice(0, n - 1).concat(x).join(" ")); });
    if (n > 1) ones(w[0]).forEach(function (x) { out.push([x].concat(w.slice(1)).join(" ")); ones(w[n - 1]).forEach(function (y) { out.push([x].concat(w.slice(1, n - 1), y).join(" ")); }); });
    return out;
  }
  function far(a, b) {                                // letters to change; two swapped letters count once
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) d[i][j] = i ? 0 : j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1] ? 1 : 0));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function find(list, typed) {
    var t = plain(typed), tb = bare(t), tf = forms(tb), tt = tight(tb), hit = null;
    if (!t) return null;
    function first(test) { [true, false].some(function (own) { return list.some(function (x) { if (x.keys.some(function (k) { return k.own === own && test(k); })) hit = x; return !!hit; }); }); return hit; }
    if (first(function (k) { return k.k === t; }) || first(function (k) { return k.b === tb; })) return hit;
    /* one for many, many for one: of all that fit, the one written most like what was typed, in the page's language first */
    var best = null, bd = 99;
    list.forEach(function (x) { x.keys.forEach(function (k) {
      if (!k.f) k.f = forms(k.b); if (tf.some(function (f) { return k.f.indexOf(f) >= 0; })) { var d = far(tb, k.b) + (k.own ? 0 : .5); if (d < bd) { bd = d; best = x; } }
    }); });
    if (best) return best;
    if (tt.length > 3 && first(function (k) { return k.t === tt; })) return hit;
    /* a wrong letter (two in a long word); between two answers equally near, none */
    var tie = false; bd = 99;
    if (tb.length >= 5) list.forEach(function (x) { x.keys.forEach(function (k) {
      if (Math.abs(k.b.length - tb.length) > 2) return;
      var d = far(tb, k.b); if (d > (tb.length >= 9 ? 2 : 1)) return;
      d += k.own ? 0 : .5;
      if (d < bd) { bd = d; best = x; tie = false; } else if (d === bd && x !== best) tie = true;
    }); });
    return tie ? null : best;
  }

  /* ---------------- the points ---------------- */
  function worth(n) { return Math.max(1, Math.round(20 - 5.4 * Math.log(1 + n))); }
  function nice(s) { return String(s).replace(/'/g, "\u2019"); }                    // the site's own apostrophe
  function read(file) {
    if (!file || !Array.isArray(file.q) || file.q.length !== 5) throw new Error("day");
    return file.q.map(function (q) {
      return { id: q.id, text: nice(q.t[lang] || q.t.en), list: q.a.map(function (x) {
        var names = x[1], own = typeof names === "string" ? names : names[lang] || names.en, seen = {}, keys = [], n = {}, sum = 0;
        function key(s, mine) { var k = plain(s); if (!k || seen[k]) return; seen[k] = 1; var b = bare(k); keys.push({ k: k, b: b, own: mine, f: null, t: tight(b) }); }
        key(own, true);
        if (typeof names !== "string") Object.keys(names).forEach(function (l) { key(names[l], false); });
        (x[2] || []).forEach(function (s) { key(s, false); });
        CODES.forEach(function (c, i) { n[c] = x[3][i] || 0; sum += n[c]; });
        n.xx = x[4] && whole(x[4][S.cc]) ? x[4][S.cc] : Math.round(sum / 6);
        return { id: x[0], name: nice(own), keys: keys, n: n, more: x[4] || null, avg: Math.round(sum / 6) };
      }) };
    });
  }
  function byId(i, id) { var hit = null; if (id !== null) S.q[i].list.forEach(function (x) { if (x.id === id) hit = x; }); return hit; }

  /* ---------------- the lights: one canvas behind the country buttons; it draws only while something moves ---------------- */
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function disc() {                                   // 100 lights in a round: the six together
    var p = [], r, c;
    for (r = -7; r <= 7; r++) for (c = -8; c <= 8; c++) p.push([c + (r & 1 ? .5 : 0), r * .866]);
    p.sort(function (a, b) { return Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]); });
    var q = p.slice(0, 100), mx = Math.min.apply(null, q.map(function (a) { return a[0]; })), my = Math.min.apply(null, q.map(function (a) { return a[1]; }));
    q = q.map(function (a) { return [a[0] - mx, a[1] - my]; });
    return { d: q, w: Math.max.apply(null, q.map(function (a) { return a[0]; })), h: Math.max.apply(null, q.map(function (a) { return a[1]; })) };
  }
  function shape(L) { return { w: L.w, h: L.h, d: L.d.split(" ").map(function (p) { p = p.split(","); return [p[0] / 10, p[1] / 100]; }) }; }
  function country(s) {
    var order = s.d.map(function (p, i) { return i; }), i, j, t;
    for (i = order.length - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); t = order[i]; order[i] = order[j]; order[j] = t; }
    return { w: s.w, h: s.h, d: s.d, order: order, l: s.d.map(function () { return { a: 0, b: 0, t: 0, v: 0 }; }), me: 0, box: null, from: null, now: null };
  }
  var land = {};
  CODES.forEach(function (c) { land[c] = country(shape(LIGHTS[c])); });
  land.xx = country(disc());

  var sky = $("sky"), cv = $("lights"), g = cv.getContext("2d"), dpr = 1, moved = 0, busy = false;
  function glow(rgb) {
    var c = document.createElement("canvas"), x = c.getContext("2d"), r; c.width = c.height = 64;
    r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(" + rgb + ",.9)"); r.addColorStop(.25, "rgba(" + rgb + ",.38)"); r.addColorStop(1, "rgba(" + rgb + ",0)");
    x.fillStyle = r; x.fillRect(0, 0, 64, 64); return c;
  }
  var WARM = glow("255,196,110"), GREEN = glow("63,224,122");
  function ease(t) { return t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3); }
  function dots(x, L, box, me) {                      // one country in its box
    var k = Math.min(box.w / (L.w + 1.4), box.h / (L.h + 1.4)), ox = box.x + (box.w - L.w * k) / 2, oy = box.y + (box.h - L.h * k) / 2, r = k * .3, s = k * 2.5;
    x.fillStyle = "rgba(163,171,214,.34)"; x.beginPath();
    L.d.forEach(function (p, i) { if (L.l[i].v < .98) { var X = ox + p[0] * k, Y = oy + p[1] * k; x.moveTo(X + r, Y); x.arc(X, Y, r, 0, 7); } }); x.fill();
    x.globalCompositeOperation = "lighter";
    L.d.forEach(function (p, i) { var v = L.l[i].v; if (v > .02) { x.globalAlpha = v * .85; x.drawImage(WARM, ox + p[0] * k - s / 2, oy + p[1] * k - s / 2, s, s); } });
    x.globalCompositeOperation = "source-over"; x.fillStyle = "#FFE2AC";
    L.d.forEach(function (p, i) { var v = L.l[i].v; if (v > .02) { x.globalAlpha = v; x.beginPath(); x.arc(ox + p[0] * k, oy + p[1] * k, r * (1 + .12 * v), 0, 7); x.fill(); } });
    if (me > .02) {                                   // the player: the one green light
      var m = L.d[L.order[0]], X = ox + m[0] * k, Y = oy + m[1] * k, z = k * 5.4;
      x.globalAlpha = me; x.drawImage(GREEN, X - z / 2, Y - z / 2, z, z);
      x.fillStyle = "#3FE07A"; x.beginPath(); x.arc(X, Y, r * 1.6, 0, 7); x.fill(); x.fillStyle = "#EFFFF5"; x.beginPath(); x.arc(X, Y, r * .62, 0, 7); x.fill();
    }
    x.globalAlpha = 1;
  }
  function frame(now) {
    var on = false, e = still ? 1 : ease((now - moved) / 620);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    if (e < 1) on = true;
    Object.keys(land).forEach(function (c) {
      var L = land[c]; if (!L.box) return;
      var f = L.from || L.box; function m(k) { return f[k] + (L.box[k] - f[k]) * e; }
      L.now = { x: m("x"), y: m("y"), w: m("w"), h: m("h") };
      L.l.forEach(function (l) { var t = still ? 1 : ease((now - l.t) / 320); l.v = l.a + (l.b - l.a) * t; if (t < 1) on = true; });
      var want = c === S.home ? 1 : 0; L.me += (want - L.me) * (still ? 1 : .16); if (Math.abs(want - L.me) > .01) on = true; else L.me = want;
      dots(g, L, L.now, L.me);
    });
    busy = on; if (on) window.requestAnimationFrame(frame);
  }
  function wake() { if (!busy) { busy = true; window.requestAnimationFrame(frame); } }
  /* read where the buttons stand now, and let the countries go there */
  function place(jump) {
    var R = cv.getBoundingClientRect(), W, H; dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.round(R.width * dpr); H = Math.round(R.height * dpr);
    if (!W || !H) return;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    Object.keys(land).forEach(function (c) {
      var b = ct(c), p = b ? b.querySelector(".pic").getBoundingClientRect() : { width: 0 }, L = land[c];
      if (!p.width || !p.height) { L.box = L.from = L.now = null; return; }
      L.from = jump === true || !L.now ? null : L.now; L.box = { x: p.left - R.left, y: p.top - R.top, w: p.width, h: p.height };
    });
    moved = jump === true ? -1e9 : performance.now(); wake();
  }
  function light(c, n, spread) {                      // n of the 100 on, one after the other; the first of the order is the player's own place
    var L = land[c], t = performance.now(), s = spread || 900;
    L.order.forEach(function (i, k) { var l = L.l[i], b = k > 0 && k <= n ? 1 : 0; if (l.b !== b) { l.a = l.v; l.b = b; l.t = t + (b ? 160 + s * k / Math.max(n, 1) : 0); } }); wake();
  }
  function dark() { Object.keys(land).forEach(function (c) { light(c, 0); }); }

  /* ---------------- the page ---------------- */
  var S = { phase: "load", home: "xx", cc: "", need: null, i: 0, got: [], left: SECONDS, end: 0, q: null, f: 0 };
  var over = $("over"), head = $("head"), line = $("line"), note = $("note"), word = $("word"), go = $("go"), form = $("form"), timer = $("time"), tick = 0, counting = 0, answered = 0;
  $("time").innerHTML = new Array(SECONDS + 1).join("<i></i>");
  function ct(c) { return sky.querySelector('.ct[data-c="' + c + '"]'); }
  function nameOf(c) { return c === "xx" ? T("else.six") : HOME[c.toUpperCase()] ? T("else.c_" + c) : ownName(); }
  function ownName() { try { return new window.Intl.DisplayNames([lang], { type: "region" }).of(S.cc) || S.cc; } catch (e) { return S.cc; } }
  function inOf(c) { return T("else.in_" + (HOME[c.toUpperCase()] ? c : "xx")); }
  function button(c) {
    var b = el("button", "ct"); b.type = "button"; b.setAttribute("data-c", c);
    b.appendChild(el("span", "pic")); b.appendChild(el("b", "", nameOf(c))); b.appendChild(el("i")); sky.appendChild(b);
  }
  CODES.concat("xx").forEach(button);
  /* the countries a screen shows: the six, and the player's own place when it is not one of them */
  function shown() { return CODES.concat(HOME[S.home.toUpperCase()] ? [] : [S.home]); }
  function nOf(x, c) { return HOME[c.toUpperCase()] ? x.n[c] : x.n.xx; }
  function count(node, to, before) {
    var me = ++counting, t0 = performance.now(); before = before || "";
    if (still) { node.textContent = before + to; return; }
    (function f(now) { if (me !== counting) return; var t = Math.min(1, Math.max(0, now - t0) / 900); node.textContent = before + Math.round(to * ease(t)); if (t < 1) window.requestAnimationFrame(f); })(t0);
  }
  function phase(p) {
    S.phase = p; counting++; app.dataset.phase = p; document.body.dataset.phase = p;
    Array.prototype.forEach.call(sky.querySelectorAll(".ct"), function (b) { var c = b.dataset.c; b.classList.toggle("home", c === S.home); b.disabled = p !== "seen"; b.hidden = shown().indexOf(c) < 0; });
    app.style.setProperty("--n", HOME[S.home.toUpperCase()] ? 5 : 6);
  }
  function hello() { shown().forEach(function (c) { light(c, c === S.home ? 99 : 36, 1000); }); }
  function moreLine() { return S.need > 0 && S.cc && !HOME[S.cc] ? T.n(S.need, "else.more", { country: ownName() }) : ""; }
  function wherefrom() {                              // the start screen's small line: the country that counts
    var own = S.q && S.q.some(function (q) { return q.list.some(function (x) { return x.more && whole(x.more[S.cc]); }); });        // its people's own numbers are in today's file
    note.textContent = HOME[S.home.toUpperCase()] ? T("else.play_in", { "in": inOf(S.home) }) : !S.cc ? "" : own ? ownName() : [moreLine(), T("else.six_count")].filter(Boolean).join(" ");
  }
  function start() {
    phase("start"); over.textContent = T("site.day_n", { n: day }) + (practice ? T("site.practice_suffix") : ""); head.textContent = T("game.else.name"); line.textContent = T("game.else.pitch");
    go.textContent = T("site.play"); wherefrom(); hello(); place();
  }
  function keep() { TO.update(GAME, function (s) { s.run = { d: day, x: practice ? 1 : 0, f: S.f, h: S.home, c: S.cc, i: S.i, got: S.got.map(function (r) { return [r.id, r.p]; }), e: S.end }; }); }

  function ask(end) {
    phase("ask"); over.textContent = T("else.q_of", { n: S.i + 1, of: 5 }); head.textContent = S.q[S.i].text; head.classList.toggle("long", S.q[S.i].text.length > 36); note.textContent = ""; word.value = ""; S.end = end || Date.now() + SECONDS * 1000; S.pause = 0; dark(); place();
    word.focus({ preventScroll: true }); keep(); paint(); window.clearInterval(tick); tick = window.setInterval(run, 200);
  }
  function left() { return Math.max(0, (S.end - Date.now()) / 1000); }
  function paint() { var n = Math.ceil(left()); Array.prototype.forEach.call(timer.children, function (d, k) { d.classList.toggle("off", k >= n); }); timer.classList.toggle("few", n <= 5); }
  /* the clock is the wall's: it goes on in another tab and after a reload; only the help window stops it */
  function run() { if ($("dlg-help").open) { S.end += 200; return; } paint(); if (left() <= 0) answer(null); }
  function answer(x) {
    if (S.phase !== "ask") return;
    window.clearInterval(tick); word.blur(); answered = Date.now();
    S.got[S.i] = { id: x ? x.id : null, p: x ? worth(nOf(x, S.home)) : 0 };
    if (S.i === 4) store(); else keep();
    seen(true);
  }
  function seen(first) {
    var r = S.got[S.i], x = byId(S.i, r.id), h = S.home, n = x ? nOf(x, h) : 0, top;
    phase("seen"); head.textContent = x ? x.name : r.id ? r.id : T("else.time_up"); go.textContent = S.i < 4 ? T("else.next") : T("else.see_day");
    if (x) count(over, r.p, "+"); else over.textContent = "+" + r.p;
    line.textContent = "";
    if (x) {
      top = CODES.slice().sort(function (a, b) { return x.n[b] - x.n[a]; })[0];
      line.innerHTML = n ? T.n(n, "else.would", { "in": inOf(h) }) : T("else.would_0", { "in": inOf(h) });
      if (top !== h && x.n[top] > n && x.n[top] >= 2) line.appendChild(document.createTextNode(" " + T("else.more_there", { country: nameOf(top), n: x.n[top] })));
      else if (top === h && n >= 2) line.appendChild(document.createTextNode(" " + T("else.top_here")));
    } else line.textContent = r.id ? "" : T("else.no_answer");
    note.textContent = T("else.tap"); place();
    shown().forEach(function (c) { var v = x ? nOf(x, c) : 0; light(c, v); ct(c).querySelector("i").textContent = x ? v : "–"; });
    if (first) go.focus({ preventScroll: true });
  }

  /* ---------------- the end ---------------- */
  function sum() { return Math.min(100, S.got.reduce(function (a, r) { return a + r.p; }, 0)); }
  function same(c) { return Math.min(99, S.got.reduce(function (a, r, i) { var x = byId(i, r.id); return a + (x ? nOf(x, c) : 0); }, 0)); }        // people in 100 who would say one of your answers
  function like() { var l = CODES.slice().sort(function (a, b) { return same(b) - same(a) || (b === S.home) - (a === S.home); })[0]; return same(l) ? l : "no"; }
  function store() {
    var r = { y: sum(), a: S.got.map(function (x) { return x.id; }), p: S.got.map(function (x) { return x.p; }), h: S.home, k: like(), f: S.f, l: lang }, firstEver = false;
    TO.update(GAME, function (s) { firstEver = !Object.keys(s.results).length && !practice; if (!valid(slot(s)[day])) slot(s)[day] = r; delete s.run; });
    TO.count(practice ? "who-else/practice-played" : "who-else/played/day-" + day);
    if (!practice && day === today) tell(firstEver);
  }
  function end(fresh) {
    var y = sum(), k = like(), ul = $("list"), v = friend === null ? "" : T(y > friend ? "else.friend_better" : y === friend ? "else.friend_tie" : "else.friend_ahead", { n: friend });
    phase("end"); over.textContent = ""; head.textContent = "";
    var big = el("span"), of = el("small", "", T("else.of_100")); head.appendChild(big); head.appendChild(document.createTextNode(" ")); head.appendChild(of);
    if (fresh) count(big, y); else big.textContent = y;
    line.textContent = S.got.some(function (r) { return r.id; }) ? T("else.like_" + k) : T("else.zero");
    note.textContent = [v, (!HOME[S.home.toUpperCase()] && moreLine()) || (S.got.some(function (r) { return r.id; }) ? T("else.light_note") : "")].filter(Boolean).join(" ");
    ul.textContent = "";
    S.got.forEach(function (r, i) {
      var li = el("li"), x = byId(i, r.id), d = el("div"); d.appendChild(el("b", "", x ? x.name : r.id || "–")); d.appendChild(el("small", "", S.q[i].text)); li.appendChild(d); li.appendChild(el("em", "", String(r.p))); ul.appendChild(li);
    });
    $("acts").hidden = false; $("mine").hidden = false; $("after").hidden = false;
    $("practice").hidden = practice || today < 2 || embed; $("practice").href = TO.here("?p=" + (today - 1));
    var next = $("next"); next.textContent = "";
    if (practice || day !== today) { var a = el("a", "", T("else.back_today")); a.href = TO.here("./"); next.appendChild(a); } else next.textContent = T("else.new_at_midnight");
    place(); shown().forEach(function (c) { var t = same(c); light(c, t); ct(c).querySelector("i").textContent = t; });
    chip(); prepare(); if (fresh) window.scrollTo(0, 0);
    TO.onward({ game: GAME, day: day, today: today, practice: practice, wait: fresh ? 5000 : 0 });
  }

  /* ---------------- the album and the streak ---------------- */
  function chip() {
    var res = TO.game(GAME).results, s = TO.streak(res, today), album = $("album"), pts = 0;
    var days = Object.keys(res).map(Number).filter(function (n) { return n >= 1 && valid(res[n]); }).sort(function (a, b) { return b - a; });
    $("streak-chip").textContent = T("site.streak") + " " + s.current; $("st-played").textContent = String(s.played); $("st-streak").textContent = String(s.current); $("st-best").textContent = String(s.best);
    album.textContent = "";
    days.forEach(function (n) {
      var r = res[n], st = el("div", "stamp we-stamp"), c = document.createElement("canvas"), k = land[r.k] ? r.k : "xx", L = land[k], x; pts += r.y;
      c.width = 220; c.height = 150; x = c.getContext("2d");
      dots(x, { w: L.w, h: L.h, d: L.d, order: L.order, l: L.d.map(function (p, i) { return { v: L.order.indexOf(i) <= r.y ? 1 : 0 }; }) }, { x: 0, y: 0, w: 220, h: 150 }, 0);
      st.appendChild(c); st.appendChild(el("span", "n", String(r.y))); st.appendChild(el("span", "what", land[r.k] ? nameOf(r.k) : "")); st.appendChild(el("span", "of", T("site.day_n", { n: n }))); album.appendChild(st);
    });
    $("st-avg").textContent = LG.num(days.length ? Math.round(pts / days.length) : 0); $("album-empty").hidden = days.length > 0;
  }

  /* ---------------- the picture friends get: six countries, lit; never an answer ---------------- */
  var blob = null, url = "", layout = null;
  function shareUrl() { return window.location.href.split("#")[0].split("?")[0] + "?d=" + day + "&g=" + sum(); }
  function shareText() { return T("else.share", { n: day, score: T("else.says", { n: sum() }), like: T("else.ilike_" + like()), ask: T("else.who_like") }) + " " + shareUrl(); }
  function picture() {
    var c = document.createElement("canvas"), x = c.getContext("2d"), y = sum(), D = '"Bricolage Grotesque", Figtree, sans-serif', F = 'Figtree, sans-serif', bg, fits = true; c.width = 1080; c.height = 1350;
    bg = x.createLinearGradient(0, 0, 0, 1350); bg.addColorStop(0, "#080A15"); bg.addColorStop(.62, "#151C40"); bg.addColorStop(1, "#0A0D1C");      /* straight, not round: the file is a third of the size */ x.fillStyle = bg; x.fillRect(0, 0, 1080, 1350);
    /* one line of words, made smaller until it has its room */
    function put(t, X, Y, w, size, floor, fam, col, al, room, space) {
      x.textAlign = al || "left"; x.fillStyle = col;
      do { x.font = w + " " + size + "px " + fam; if ("letterSpacing" in x) x.letterSpacing = (space || 0) * size + "px"; size -= 2; } while (x.measureText(t).width > room && size >= floor);
      if (x.measureText(t).width > room) fits = false; x.fillText(t, X, Y);
    }
    put(T("game.else.name"), 72, 150, 800, 92, 50, D, "#F3F4FF", "left", 600, -.03); put(String(y), 1008, 182, 800, 170, 100, D, "#3FE07A", "right", 330, -.05);
    put(T("else.ilike_" + like()), 72, 300, 800, 60, 34, D, "#F3F4FF", "left", 936, -.03); put(T("else.who_like"), 72, 366, 600, 40, 28, F, "#A3A9CB", "left", 936);
    CODES.forEach(function (k, i) {
      var X = 60 + (i % 3) * 325, Y = 440 + Math.floor(i / 3) * 400, n = same(k), L = land[k];
      dots(x, { w: L.w, h: L.h, d: L.d, order: L.order, l: L.d.map(function (p, d) { var q = L.order.indexOf(d); return { v: q > 0 && q <= n ? 1 : 0 }; }) }, { x: X, y: Y, w: 310, h: 262 }, k === S.home ? 1 : 0);
      put(nameOf(k), X + 155, Y + 308, 600, 32, 22, F, k === S.home ? "#3FE07A" : "#A3A9CB", "center", 300); put(String(n), X + 155, Y + 356, 800, 46, 40, D, k === S.home ? "#3FE07A" : "#FFD894", "center", 300);
    });
    put(TO.address() || "logicers.com", 540, 1310, 700, 36, 24, F, "#A3A9CB", "center", 900); layout = { fits: fits }; return c;
  }
  function prepare() {
    function make() { try { picture().toBlob(function (b) { if (!b) return; blob = b; if (url) window.URL.revokeObjectURL(url); url = window.URL.createObjectURL(b); }, "image/png"); } catch (e) { blob = null; } }
    if (document.fonts && document.fonts.load) Promise.all(['800 60px "Bricolage Grotesque"', '600 40px "Figtree"', '700 36px "Figtree"'].map(function (f) { return document.fonts.load(f, "Kim? ığş"); })).then(make, make); else make();
  }
  $("share").addEventListener("click", function () {
    TO.count("who-else/share");
    TO.share({ blob: blob, filename: "who-else-day-" + day + ".png", text: shareText() }).then(function (how) {
      if (how !== "fallback") return;
      var img = $("share-img"), save = $("share-save"); img.hidden = save.hidden = !url;
      if (url) { img.src = url; save.href = url; save.setAttribute("download", "who-else-day-" + day + ".png"); }
      $("share-copied").textContent = ""; TO.openDialog($("dlg-share"));
    });
  });
  $("share-copy").addEventListener("click", function () { TO.copyText(shareText()).then(function (ok) { $("share-copied").textContent = ok ? T("world.copied") : T("world.copy_failed", { url: shareUrl() }); }); });

  /* ---------------- the server: which country this is, how many of its people have played, and today's answers for its count ----------------
     Counts only: the question, the answer, the country (server/live/src/else.js). A player who left the world's counts is not counted here either. */
  function post(path, body) { var W = window.LogicersWorld; if (!W || !W.on()) return Promise.reject(new Error("off")); return W.post(path, body).then(function (r) { if (r.status !== 200) throw new Error(String(r.status)); return r.data; }); }
  function here(d) {
    var c = d && d.you && /^[A-Z]{2}$/.test(d.you.c) && d.you.c !== "XX" ? d.you.c : "";
    if (whole(d.n)) S.need = Math.max(0, MANY - d.n);
    if (S.got.length || S.phase === "end") { if (S.home === "xx" && !S.cc && !HOME[c]) S.cc = c; if (S.phase === "end" && !HOME[S.home.toUpperCase()] && moreLine() && friend === null) note.textContent = moreLine(); return; }         // a game that has begun keeps its country
    S.cc = c; settle();
  }
  function settle() {                                 // the country counts, on whatever screen the player is
    var h = HOME[S.cc] || "xx", own = !HOME[S.cc] && S.cc && S.need === 0;
    if (S.q) S.q.forEach(function (q) { q.list.forEach(function (x) { x.n.xx = x.more && whole(x.more[S.cc]) ? x.more[S.cc] : x.avg; }); });
    function set(c) { S.home = c; if (S.phase === "start") { phase("start"); wherefrom(); hello(); place(); } else if (S.phase === "ask") { phase("ask"); dark(); place(); keep(); } }
    if (!own) { set(h); return; }
    if (land[S.cc.toLowerCase()]) { set(S.cc.toLowerCase()); return; }
    set("xx");
    json("lands.json").then(function (all) {          // its own map: 100 of its players have answered
      var L = all[S.cc], c = S.cc.toLowerCase(); if (!L || S.got.length || HOME[S.cc] || land[c]) return;
      land[c] = country(shape(L)); button(c); set(c);
    }).catch(function () { /* the round one stays */ });
  }
  function tell(first) {
    var W = window.LogicersWorld; if (!W || !W.on() || W.off()) return;
    if (TO.game(GAME).told === day) return;
    TO.update(GAME, function (s) { s.told = day; });
    post("/else/send", { d: W.keyForDay(G, day), first: first ? 1 : 0, as: S.got.map(function (r, i) { return [S.q[i].id, r.id || "-"]; }) }).then(here, function () { /* not counted: nothing is lost for the player */ });
  }

  /* ---------------- hands ---------------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault(); if (S.phase !== "ask") return;
    var v = word.value.trim(), x; if (!v) { word.focus(); return; }
    x = find(S.q[S.i].list, v); if (x) { answer(x); return; }
    note.textContent = T("else.not_on_list", { word: v }); word.classList.remove("no"); void word.offsetWidth; word.classList.add("no"); word.select();
  });
  go.addEventListener("click", function () {
    if (Date.now() - answered < 350) return;          // the Enter that sent the answer is not the one that goes on
    if (S.phase === "start") { S.i = 0; S.got = []; if (!practice) TO.count("who-else/started"); ask(); } else if (S.phase === "seen") { if (S.i < 4) { S.i++; if (S.i === 2 && !practice) TO.count("who-else/half"); ask(); } else end(true); }
  });
  sky.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".ct") : null, c, l; if (!b || S.phase !== "seen") return; c = b.dataset.c;
    l = S.q[S.i].list.slice().sort(function (p, q) { return nOf(q, c) - nOf(p, c); }).slice(0, 3).filter(function (y) { return nOf(y, c) > 0; }).map(function (y) { return y.name + "\u00a0" + nOf(y, c); }).join(", ");
    note.textContent = T("else.first", { "in": HOME[c.toUpperCase()] ? inOf(c) : inOf("xx"), list: l });
    if (lang !== "en") note.textContent = LG.upperFirst(note.textContent);
  });
  var width = 0;
  window.addEventListener("resize", function () { place(true); });
  if (window.ResizeObserver) new window.ResizeObserver(function () { var w = sky.offsetWidth + "x" + sky.offsetHeight; if (w !== width) { width = w; if (performance.now() - moved > 700) place(true); } }).observe(sky);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(true); }, function () { /* as it is */ });
  document.addEventListener("visibilitychange", function () {                 // a new day while the page is open, never in the middle of a game
    if (document.visibilityState === "visible" && !practice && day === today && (S.phase === "start" || S.phase === "end") && Math.max(1, TO.dayNumber(G.start)) !== today && (!window.location.search || embed)) window.location.reload();
  });

  /* ---------------- the day's file, then the page ---------------- */
  function json(p) { return window.fetch(TO.siteRoot() + "who-else/" + p).then(function (r) { if (!r.ok) throw new Error(p + " " + r.status); return r.json(); }); }
  function pad(n) { return ("00" + n).slice(-3); }
  var stored = TO.game(GAME), had = slot(stored)[day], going = stored.run, notice = $("notice");
  if (!valid(had)) had = null;
  if (!going || going.d !== day || !!going.x !== practice || !Array.isArray(going.got) || had) going = null;
  if (friend !== null && !had) { notice.textContent = T("else.friend", { n: friend }) + (practice ? " " + T("site.practice_notice") : ""); notice.hidden = false; TO.count("who-else/challenge-opened"); }
  else if (practice) { notice.textContent = T("site.practice_notice"); notice.hidden = false; }
  TO.wireDialogs(); TO.fixLocalLinks(); chip();
  function load() {
    var fixed = had ? had.f : going ? going.f : 0;
    return json("days/index.json").then(function (x) { var n = Math.max(1, x.days | 0); S.f = whole(fixed) && fixed >= 1 && fixed <= n ? fixed : (day - 1) % n + 1; return json("days/" + pad(S.f) + ".json"); });
  }
  load().catch(function () { return new Promise(function (ok) { window.setTimeout(ok, 1500); }).then(load); }).then(function (file) {
    if (had) { S.home = had.h || "xx"; if (S.home !== "xx" && !HOME[S.home.toUpperCase()]) { S.cc = S.home.toUpperCase(); S.home = "xx"; } } else if (going) { S.home = HOME[String(going.h).toUpperCase()] ? going.h : "xx"; S.cc = going.c || ""; }
    S.q = read(file); $("say").removeAttribute("aria-busy");
    if (had) { S.got = had.a.map(function (id, i) { return { id: id, p: had.p[i] }; }); end(false); }
    else if (going && going.got.length <= 5) {
      S.got = going.got.map(function (r) { return { id: r[0], p: r[1] }; }); S.i = Math.min(4, going.i | 0);
      if (S.got[S.i]) seen(); else if (going.e > Date.now()) ask(going.e); else { phase("ask"); answer(null); }
    } else start();
    if (!had || !HOME[S.home.toUpperCase()]) post("/else/view", {}).then(here, function () { /* no country known: the six count together */ });
  }).catch(broken);

  /* a small way in for the browser checks */
  window.WhoElse = { now: function () { return { day: day, f: S.f, phase: S.phase, home: S.home, cc: S.cc, need: S.need, i: S.i, got: S.got, sum: sum(), left: left(), busy: busy, layout: layout }; }, find: function (i, t) { var x = find(S.q[i].list, t); return x ? x.id : null; }, questions: function () { return S.q; }, text: shareText, late: function (ms) { S.end = Date.now() + ms; } };
})();
