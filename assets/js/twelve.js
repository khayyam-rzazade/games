/* Logicers: the twelve games of the day on the wall (chat Twelve, 23 Dec 2026; claude/logicers-wall-23dec.md).
   assets/js/wall.js draws; this file says what stands where and what a hand does. Two places share it:
     the home page        LogicersTwelve.home()    the dark first screen of index.html
     the card after a game LogicersTwelve.card(o)  turnsout.js asks for it after the reveal, while the card waits
   The twelve links are the page's own (a real <a> each, with its name); once the wall is drawn they lie over the drawn boxes. Where it cannot be
   drawn, or while it is not, the page draws the boxes itself (logicers.css, .bx). Nothing here can break a game. */
(function () {
  "use strict";
  var TO = window.TurnsOut, LG = window.LG, T = LG ? LG.t : function (k) { return k; };
  if (!TO || !TO.chain) return;
  /* one white sign for each game, in the order of TO.chain(); the home page carries the same twelve in its own boxes */
  var SIGNS = [
    { key: "else", view: "7.5 8 88 88", sign: '<g fill="currentColor"><g opacity=".38"><circle cx="41" cy="22" r="4.7"/><circle cx="55" cy="22" r="4.7"/><circle cx="69" cy="22" r="4.7"/><circle cx="20" cy="34" r="4.7"/><circle cx="34" cy="34" r="4.7"/><circle cx="48" cy="34" r="4.7"/><circle cx="62" cy="34" r="4.7"/><circle cx="76" cy="34" r="4.7"/><circle cx="27" cy="46" r="4.7"/><circle cx="41" cy="46" r="4.7"/><circle cx="55" cy="46" r="4.7"/><circle cx="69" cy="46" r="4.7"/><circle cx="83" cy="46" r="4.7"/><circle cx="34" cy="58" r="4.7"/><circle cx="62" cy="58" r="4.7"/><circle cx="76" cy="58" r="4.7"/><circle cx="41" cy="70" r="4.7"/><circle cx="55" cy="70" r="4.7"/><circle cx="69" cy="70" r="4.7"/><circle cx="62" cy="82" r="4.7"/><circle cx="76" cy="82" r="4.7"/></g><circle cx="48" cy="58" r="8.6"/><circle cx="48" cy="58" r="14.6" fill="none" stroke="currentColor" stroke-width="2.6"/></g>' },
    { key: "paint", view: "8 8 84 84", sign: '<g fill="currentColor"><path d="M19 27l14-8 15 3-3 13 5 9-12 8-17-3-6-9z"/><path d="M54 21l20-3 9 12-4 15-14 4-12-6-4-9z" opacity=".55"/><path d="M17 55l19 1 10-6 6 9-5 12 3 10-16 1-14-9z" opacity=".55"/><path d="M57 54l9 1 14-4 3 13-8 14-20 4-3-11 5-11z" opacity=".3"/><path d="M57 54l9 1 14-4 3 13-8 14-20 4-3-11 5-11z" fill="none" stroke="currentColor" stroke-width="2.6"/></g>' },
    { key: "owls", view: "7 7 86 86", sign: '<g fill="currentColor"><path fill-rule="evenodd" d="M20 13c6 8 14 9 22 9h16c8 0 16-1 22-9v45a30 30 0 0 1-60 0zM37 29a12.5 12.5 0 1 0 0 25 12.5 12.5 0 0 0 0-25zM63 29a12.5 12.5 0 1 0 0 25 12.5 12.5 0 0 0 0-25zM45 57h10l-5 9z"/><circle cx="40" cy="42" r="6"/><circle cx="60" cy="42" r="6"/></g>' },
    { key: "hundred", view: "7.5 11 85 85", sign: '<g fill="currentColor"><circle cx="18" cy="23.4" r="3.6"/><path d="M12.4 33a5.6 5.6 0 0 1 11.2 0z"/><circle cx="34" cy="23.4" r="3.6"/><path d="M28.4 33a5.6 5.6 0 0 1 11.2 0z"/><circle cx="50" cy="23.4" r="3.6"/><path d="M44.4 33a5.6 5.6 0 0 1 11.2 0z"/><circle cx="66" cy="23.4" r="3.6"/><path d="M60.4 33a5.6 5.6 0 0 1 11.2 0z"/><circle cx="82" cy="23.4" r="3.6"/><path d="M76.4 33a5.6 5.6 0 0 1 11.2 0z"/><circle cx="18" cy="41.4" r="3.6"/><path d="M12.4 51a5.6 5.6 0 0 1 11.2 0z"/><circle cx="34" cy="41.4" r="3.6"/><path d="M28.4 51a5.6 5.6 0 0 1 11.2 0z"/><g opacity=".35"><circle cx="50" cy="41.4" r="3.6"/><path d="M44.4 51a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="66" cy="41.4" r="3.6"/><path d="M60.4 51a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="82" cy="41.4" r="3.6"/><path d="M76.4 51a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="18" cy="59.4" r="3.6"/><path d="M12.4 69a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="34" cy="59.4" r="3.6"/><path d="M28.4 69a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="50" cy="59.4" r="3.6"/><path d="M44.4 69a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="66" cy="59.4" r="3.6"/><path d="M60.4 69a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="82" cy="59.4" r="3.6"/><path d="M76.4 69a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="18" cy="77.4" r="3.6"/><path d="M12.4 87a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="34" cy="77.4" r="3.6"/><path d="M28.4 87a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="50" cy="77.4" r="3.6"/><path d="M44.4 87a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="66" cy="77.4" r="3.6"/><path d="M60.4 87a5.6 5.6 0 0 1 11.2 0z"/></g><g opacity=".35"><circle cx="82" cy="77.4" r="3.6"/><path d="M76.4 87a5.6 5.6 0 0 1 11.2 0z"/></g></g>' },
    { key: "club", view: "3.5 4 93 93", sign: '<g fill="currentColor"><circle cx="50" cy="50" r="27" fill="none" stroke="currentColor" stroke-width="3" opacity=".6"/><circle cx="42" cy="41" r="5.2"/><circle cx="57" cy="39" r="5.2"/><circle cx="45" cy="56" r="5.2"/><circle cx="60" cy="54" r="5.2"/><circle cx="51" cy="67" r="5.2"/><g opacity=".35"><circle cx="13" cy="28" r="4.8"/><circle cx="87" cy="32" r="4.8"/><circle cx="15" cy="73" r="4.8"/><circle cx="85" cy="70" r="4.8"/></g></g>' },
    { key: "cousin", view: "11.5 5 77 77", sign: '<g fill="currentColor"><circle cx="50" cy="22" r="9.5"/><path d="M50 31.5v9M27 40.5h46M27 40.5v10M73 40.5v10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="27" cy="63" r="11"/><circle cx="73" cy="63" r="11" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4.5 3.6"/><path d="M69 60.2a4 4 0 1 1 5.6 3.7c-1.2.6-1.6 1.4-1.6 2.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="73" cy="70.6" r="1.8"/></g>' },
    { key: "call", view: "8.5 8.5 83 83", sign: '<g fill="currentColor"><path d="M22.5 14h55.0a9.5 9.5 0 0 1 0 19h-55.0a9.5 9.5 0 0 1 0 -19z" fill="none" stroke="currentColor" stroke-width="2.5" opacity=".35"/><g opacity=".35"><circle cx="25" cy="23.5" r="3.6"/><rect x="33" y="21.5" width="34" height="4" rx="2"/></g><path fill-rule="evenodd" d="M22.5 40.5h55.0a9.5 9.5 0 0 1 0 19h-55.0a9.5 9.5 0 0 1 0 -19zM20.4 50a4.6 4.6 0 1 0 9.2 0a4.6 4.6 0 1 0 -9.2 0zM35.0 48h38.0a2.0 2.0 0 0 1 0 4h-38.0a2.0 2.0 0 0 1 0 -4z"/><path d="M22.5 67h55.0a9.5 9.5 0 0 1 0 19h-55.0a9.5 9.5 0 0 1 0 -19z" fill="none" stroke="currentColor" stroke-width="2.5" opacity=".35"/><g opacity=".35"><circle cx="25" cy="76.5" r="3.6"/><rect x="33" y="74.5" width="26" height="4" rx="2"/></g></g>' },
    { key: "local", view: "8 7 86 86", sign: '<g fill="currentColor"><path fill-rule="evenodd" d="M24 17h52a11 11 0 0 1 11 11v31a11 11 0 0 1-11 11H50L34 85V70H24a11 11 0 0 1-11-11V28a11 11 0 0 1 11-11zM50 25c-9 0-15 6.5-15 14.5C35 49 50 62 50 62s15-13 15-22.5C65 31.5 59 25 50 25z"/><circle cx="50" cy="39.5" r="6"/></g>' },
    { key: "apart", view: "2.5 10.5 95 95", sign: '<g fill="currentColor"><rect x="12" y="40" width="76" height="17" rx="2" opacity=".35"/><path d="M17 40v6M21 40v3.5M25 40v3.5M29 40v3.5M33 40v6M37 40v3.5M41 40v3.5M45 40v3.5M49 40v6M53 40v3.5M57 40v3.5M61 40v3.5M65 40v6M69 40v3.5M73 40v3.5M77 40v3.5M81 40v6" fill="none" stroke="currentColor" stroke-width="1.3" opacity=".7"/><rect x="7" y="37" width="7" height="23" rx="2.2"/><rect x="86" y="37" width="7" height="23" rx="2.2"/><rect x="51" y="29" width="10" height="39" rx="3"/><path d="M56 68v6" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="38" y="74" width="36" height="13" rx="3.5" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="44.5" y="79" width="23" height="3.4" rx="1.7" opacity=".35"/></g>' },
    { key: "altitude", view: "5.5 5 90 90", sign: '<g fill="currentColor"><path d="M41 10v17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M42.5 10.5l11 4-11 4z"/><rect x="37.0" y="28.0" width="26" height="7.5" rx="1.5" opacity=".35"/><rect x="31.5" y="37.5" width="37" height="7.5" rx="1.5" opacity=".35"/><rect x="26.0" y="47.0" width="48" height="7.5" rx="1.5"/><rect x="20.5" y="56.5" width="59" height="7.5" rx="1.5"/><rect x="15.0" y="66.0" width="70" height="7.5" rx="1.5"/><rect x="9.5" y="75.5" width="81" height="7.5" rx="1.5"/><rect x="12" y="87" width="76" height="2.6" rx="1.3" opacity=".5"/></g>' },
    { key: "lookalike", view: "4.5 4.5 91 91", sign: '<g fill="currentColor"><g opacity=".35"><path d="M17 46h28a8 8 0 0 1 8 8v11a8 8 0 0 1 -8 8h-28a8 8 0 0 1 -8 -8v-11a8 8 0 0 1 8 -8z"/><path d="M17 72v11l11-11z"/></g><rect x="17" y="54" width="22" height="4.2" rx="2.1"/><rect x="17" y="61.6" width="15" height="4.2" rx="2.1"/><path fill-rule="evenodd" d="M53 17h30a8 8 0 0 1 8 8v14a8 8 0 0 1 -8 8h-30a8 8 0 0 1 -8 -8v-14a8 8 0 0 1 8 -8zM55.8 25.5h21.4a2.3 2.3 0 0 1 0 4.6h-21.4a2.3 2.3 0 0 1 0 -4.6zM55.8 34.5h12.4a2.3 2.3 0 0 1 0 4.6h-12.4a2.3 2.3 0 0 1 0 -4.6z"/><path d="M76 46l10 11v-11z"/></g>' },
    { key: "passport", view: "1.5 -2.5 98 98", sign: '<g fill="currentColor"><g opacity=".35"><ellipse cx="31" cy="64" rx="22" ry="14" transform="rotate(-14 31 64)"/><ellipse cx="66" cy="38" rx="23" ry="13" transform="rotate(-8 66 38)"/></g><path d="M27 68C33 55 45 52 52 48S64 37 71 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray=".1 5.2"/><circle cx="27" cy="68" r="5.4"/><circle cx="53" cy="47.5" r="4.8"/><path d="M70 26.5l9.5 3.5-8 6.5z"/><rect x="79" y="20" width="16" height="11" rx="5.5"/></g>' }
  ];
  /* Play Logicers' games on the big wall: assets/img/wall-play.webp holds their logos, 168 pixels each, ten in a row; here the colour of each one's
     ring (its place in wall.js, RINGS) and the middle colour of its logo, so that no two alike stand side by side. Pictures only, no links. */
  var PLAY = [[4,230,202,174],[5,207,201,180],[9,205,197,89],[2,201,119,143],[8,111,144,154],[7,43,33,53],[5,185,143,130],[9,173,118,85],[3,188,187,137],[4,123,188,137],[2,126,137,118],[4,83,71,56],[3,62,101,208],[2,196,192,191],[1,186,185,181],[0,81,55,53],[9,186,94,100],[8,81,58,80],[10,35,35,35],[2,112,112,112],[10,78,38,34],[11,38,45,50],[1,113,137,119],[0,53,56,82],[2,69,98,79],[5,46,53,57],[2,66,96,118],[9,34,58,53],[3,31,58,61],[10,80,103,69],[10,93,125,109],[1,113,175,102],[6,67,73,61],[1,53,46,45],[11,181,169,121],[10,39,45,57],[2,23,44,69],[9,34,33,45],[11,42,34,35],[11,156,182,175],[10,45,42,52],[9,59,61,80],[9,197,168,150],[11,129,114,102],[2,96,122,109],[4,131,139,120],[9,76,106,169],[0,229,227,221],[11,237,227,222],[11,145,126,97],[3,69,80,80],[6,113,100,72],[7,37,25,56],[3,43,48,86],[4,58,54,38],[2,174,185,188],[7,27,45,48],[5,164,183,140],[4,108,140,152],[5,60,48,38],[2,45,82,104],[10,133,133,133],[0,153,146,159],[5,190,98,91],[5,73,79,82],[10,83,87,96],[1,98,100,105],[7,25,41,43],[5,54,63,69],[4,147,145,143],[9,185,198,187],[10,86,67,41],[5,79,152,166],[10,183,197,154],[11,59,58,83],[2,122,82,56],[8,209,196,181],[4,200,191,173],[8,39,54,45],[3,50,51,59],[9,185,92,169],[7,136,118,113],[7,142,103,51],[5,117,129,88],[9,65,45,43],[6,46,68,56],[6,72,71,69],[1,87,91,113],[0,54,84,68]];
  var PLAY_PIC = "assets/img/wall-play.webp?v=4c22e21881";
  var N = 12, still = TO.reducedMotion();
  var WIDE = window.matchMedia("(min-width: 900px), (min-width: 640px) and (max-height: 500px)");

  function picOf(i) {
    var m = new Image(), g = SIGNS[i];
    m.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="' + g.view + '" color="#fff">' + g.sign + "</svg>");
    return m;
  }
  var sheet = null;
  function logos() {                                  // once, when eleven or more are played, or when the big wall opens
    if (!sheet) { sheet = new Image(); sheet.src = TO.siteRoot() + PLAY_PIC; sheet = sheet.decode().then((function (m) { return function () { return m; }; })(sheet), function () { sheet = null; return null; }); }
    return sheet;
  }
  function playGame(m, i) {
    return { c: m[0], pic: function () {
      return logos().then(function (s) {
        if (!s) return null;
        var k = document.createElement("canvas"); k.width = k.height = 168;
        k.getContext("2d").drawImage(s, i % 10 * 168, Math.floor(i / 10) * 168, 168, 168, 0, 0, 168, 168);
        return k;
      });
    } };
  }
  /* which of them stands where: the places near the middle first, no two alike side by side */
  var maps = {};
  function other(c, r, cols, rows) {
    var key = cols + "x" + rows;
    if (!maps[key]) {
      var at = maps[key] = {}, spots = [], m = (cols - 1) / 2, pool = PLAY.map(function (g, i) { return i; }), x, y;
      for (y = 0; y < rows; y++) for (x = 0; x < cols; x++) spots.push({ x: x, y: y, l: Math.hypot(x - m, y - rows * .45) });
      spots.sort(function (a, b) { return a.l - b.l; });
      var far = function (a, b) { return (a[0] === b[0] ? 0 : .55) + .45 * Math.min(1, Math.hypot(a[1] - b[1], a[2] - b[2], a[3] - b[3]) / 220); };
      spots.forEach(function (s) {
        var best = 0, top = -9;
        for (var k = 0; k < Math.min(pool.length, 16); k++) {
          var d = 2;
          for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var n = at[(s.y + dy) * 100 + s.x + dx]; if ((dx || dy) && n != null) d = Math.min(d, n === pool[k] ? -5 : far(PLAY[n], PLAY[pool[k]])); }
          if (d - k * .02 > top) { top = d - k * .02; best = k; }
        }
        at[s.y * 100 + s.x] = pool.splice(best, 1)[0];
        if (!pool.length) pool = PLAY.map(function (g, i) { return i; });
      });
    }
    return N + maps[key][r * 100 + c];
  }

  /* ---------------------------------------------------------------- the twelve on their stage ----
     o.root   the dark place; .tw-live on it while the wall is drawn
     o.stage  where the canvas goes ; o.slot  the place of the twelve, with their links (.bx) in it
     o.shape(w, h, box)  what LogicersWall.home gives back; box(el) = an element's place on the stage, in pixels
     o.chosen(i)  a box came forward (-1: none) ; o.rest()  the one that stands in front when no hand is near ; o.back()  the drawn wall came back */
  function Stage(o) {
    var me = this, links = Array.prototype.slice.call(o.slot.querySelectorAll(".bx"));
    this.o = o; this.links = links; this.sel = -1; this.touch = false; this.timer = 0; this.live = false; this.cell = []; this.at = [];
    try {
      if (!window.LogicersWall || !("ResizeObserver" in window)) throw new Error("no wall");
      var c = document.createElement("canvas");
      o.stage.appendChild(c);
      this.wall = new window.LogicersWall(c, {
        games: SIGNS.map(function (g, i) { return { c: 12 + i, pic: picOf(i) }; }).concat(PLAY.map(playGame)), own: N, still: still,
        shape: function (w, h) { var s = o.shape(w, h, me.box.bind(me)); me.measure(); return s; }, onmove: function (w) { me.follow(w); }
      });
      this.live = this.wall.live;
      if (!this.live) o.stage.removeChild(c);
    } catch (e) { this.live = false; o.stage.textContent = ""; }
    if (this.live) {
      this.wall.guard(function () { me.live = false; me.plain(); }, function () { me.live = true; me.over(); if (o.back) o.back(); });
      this.eye = new ResizeObserver(function () { if (me.live) me.wall.size(); });
      this.eye.observe(o.stage); this.eye.observe(o.slot);
    }
    this.hands();
  }
  Stage.prototype = {
    box: function (el) { var a = this.o.stage.getBoundingClientRect(), r = el.getBoundingClientRect(); return { x: r.left - a.left, y: r.top - a.top, w: r.width, h: r.height }; },
    /* where each link stands by itself: the page's own grid keeps it there, the wall only moves it from there (so nothing jumps) */
    measure: function () { var b = this.box(this.o.slot); this.at = []; this.cell = this.links.map(function (a) { return { x: b.x + a.offsetLeft, y: b.y + a.offsetTop, w: a.offsetWidth || 1, h: a.offsetHeight || 1 }; }); },
    /* the links lie over the drawn boxes */
    over: function () { this.o.root.classList.add("tw-live"); this.wall.size(); },
    /* the wall is gone: the page's own boxes, each in its own place again */
    plain: function () { this.o.root.classList.remove("tw-live"); this.at = []; this.links.forEach(function (a) { a.style.transform = ""; }); },
    follow: function (w) {
      if (!w.twelve || !this.live) return;
      for (var i = 0; i < N; i++) {
        var r = w.rect(w.twelve[i]), b = this.cell[i], t = "translate(" + (r.x - b.x).toFixed(1) + "px," + (r.y - b.y).toFixed(1) + "px) scale(" + (r.w / b.w).toFixed(3) + "," + (r.h / b.h).toFixed(3) + ")";
        if (t !== this.at[i]) { this.at[i] = t; this.links[i].style.transform = t; }
      }
    },
    /* what the boxes say to everyone: played or not, and which one is next */
    marks: function (list, next) {
      this.links.forEach(function (a, i) { a.classList.toggle("lit", !!list[i].done); a.classList.toggle("now", i === next); });
    },
    choose: function (i, quiet) {
      this.sel = i;
      if (this.live) this.wall.choose(i);
      this.links.forEach(function (a, k) { a.classList.toggle("now", k === i); });
      if (!quiet && this.o.chosen) this.o.chosen(i);
    },
    later: function () { var me = this; window.clearTimeout(this.timer); this.timer = window.setTimeout(function () { if (!me.touch) me.choose(me.o.rest()); }, 500); },
    /* A finger: the first tap brings another box forward, the second opens it. A mouse: over it brings it forward, a click opens it, and what
       the hand chose stays chosen on the way to the button. Keys: the arrows walk, Enter opens. */
    hands: function () {
      var me = this, root = this.o.root, stage = this.o.stage;
      function which(t) { var a = t && t.closest ? t.closest(".bx") : null; return a ? me.links.indexOf(a) : -1; }
      root.addEventListener("pointerdown", function (e) { me.touch = e.pointerType === "touch"; });
      root.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        me.touch = false;
        var i = which(e.target), r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        if (i >= 0) { window.clearTimeout(me.timer); if (i !== me.sel) me.choose(i); }
        if (!me.live) return;
        me.wall.look((x / r.width - .5) * 2, (.5 - y / r.height) * 1.2); me.wall.torch(x, y);
        if (i >= 0 && me.wall.twelve) { var q = me.wall.twelve[i], u = q.u * .7; me.wall.lean = [Math.max(-1, Math.min(1, (x - q.px) / u)), Math.max(-1, Math.min(1, (y - q.py) / u))]; me.wall.wake(); }
      });
      root.addEventListener("pointerleave", function (e) {
        if (e.pointerType === "touch") return;
        if (me.live) { me.wall.look(null, null); me.wall.torch(null); me.wall.lean = [0, 0]; }
        if (me.sel !== me.o.rest()) me.later();
      });
      this.links.forEach(function (a, i) {
        a.addEventListener("focus", function () { try { if (a.matches(":focus-visible") && me.sel !== i) { window.clearTimeout(me.timer); me.choose(i); } } catch (e) { /* an old browser */ } });
        a.addEventListener("click", function (e) {
          if (me.touch && e.detail > 0 && me.sel !== i) { e.preventDefault(); me.choose(i); return; }
          if (me.o.open) me.o.open(i);
        });
        a.addEventListener("keydown", function (e) {
          var d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[e.key], j = i + (d || 0);
          if (!d || e.altKey || e.ctrlKey || e.metaKey) return;
          e.preventDefault();
          if (j >= 0 && j < N && (Math.abs(d) === 3 || Math.floor(j / 3) === Math.floor(i / 3))) me.links[j].focus();
        });
      });
    },
    release: function () {
      window.clearTimeout(this.timer);
      if (this.eye) this.eye.disconnect();
      if (this.wall) { this.live = false; this.plain(); this.wall.release(); this.o.stage.textContent = ""; this.wall = null; }
    }
  };

  /* what each of the twelve should be on the wall: its glass and its ring. `dark` = one that is not lit yet (it falls in a moment) */
  function lights(list, next, dark) {
    return list.map(function (g, i) { var on = g.done && i !== dark; return { fill: on ? 1 : 0, amp: on || i === next ? 1 : 0 }; });
  }
  /* the finished wall's shape: the twelve near in their place, far in the middle of the whole wall; the words stand on the dark */
  function open_(w, h, box, slot, words, act, head) {
    var s = box(slot), W = box(words), A = box(act), big = WIDE.matches, H = head ? head.getBoundingClientRect() : { width: W.w };
    var calm = big ? [[W.x - 90, W.y - 26, Math.min(W.x + W.w, W.x + H.width) - 10, A.y + A.h + 26], [0, 0, W.x + 190, 70], [w - W.x - 290, 0, w, 60]]
      : [[0, 0, w, W.y + W.h + 6], [0, A.y - 2, w, h]];
    return window.LogicersWall.home(w, h, { slot: s, far: big ? Math.max(46, Math.min(74, w * .040)) : Math.max(37.5, w * .098), at: [s.x + s.w / 2, s.y + s.h * (big ? .47 : .5)], ground: big ? .87 : 1.02, other: other, words: calm, soft: big ? 120 : 46 });
  }

  /* ---------------------------------------------------------------- the card after a game ---- */
  function card(o) {
    var last = o.what === "last", list = o.list, S = new Stage({
      root: o.root, stage: o.stage, slot: o.slot,
      shape: function (w, h, box) {
        if (last) return open_(w, h, box, o.slot, o.root.querySelector(".hw-words"), o.root.querySelector(".hw-act"), o.root.querySelector(".hw-h"));
        var s = box(o.slot);
        return window.LogicersWall.home(w, h, { slot: s, far: 30, at: [s.x + s.w / 2, s.y + s.h / 2], ground: 1.1, other: other, words: null });
      },
      rest: function () { return last ? -1 : o.next; },
      back: function () { S.wall.set(lights(list, o.next, -1)); if (last) S.wall.far(true); else S.wall.choose(S.sel); }
    });
    if (!S.live) return null;
    var w = S.wall, done = false;
    /* the signs are read while the card still waits */
    var signs = w.load(12);
    if (last) logos();
    return {
      start: function () {
        S.over();
        w.set(lights(list, o.fall >= 0 ? -1 : o.next, o.fall));
        if (last && o.fall < 0) { w.far(true); w.draw(); return; }
        if (o.fall < 0) { S.choose(o.next); w.draw(); return; }
        var b = w.twelve[o.fall]; b.held = true; b.amp = 1; b.fill = 0; b.drop = 1; w.draw();
        var fall = function () {
          if (done) return;
          w.fall(o.fall, 480, function () {
            if (last) { w.walkBack(); return; }
            window.setTimeout(function () { if (done || !S.live || S.sel >= 0) return; w.mine[o.next] = { fill: 0, amp: 1 }; S.choose(o.next); }, still ? 0 : 170);
          });
        };
        if (still) fall(); else window.setTimeout(fall, 280);        // the card is up first
        signs.then(function () { if (S.live) w.wake(); });
      },
      release: function () { done = true; S.release(); }
    };
  }

  /* ---------------------------------------------------------------- the home page ---- */
  function $(id) { return document.getElementById(id); }
  function home() {
    var hw = $("hw"), slot = $("hw-slot"); if (!hw || !slot) return;
    var go = $("today-go"), goB = $("today-go-b"), goN = $("today-next"), pitch = $("hw-pitch"), words = $("hw-words"), act = $("hw-act"), head = $("hw-h"), eyebrow = $("eyebrow");
    var list = TO.chain(), first = TO.chainNext(list), next = first ? list.indexOf(first) : -1, clock = false;
    function all() { return next < 0; }
    function says(g, i) {                             // how it went, as the game's tile says it
      if (i >= TO.GAMES.length) return T("fin.played");
      var G = TO.GAMES[i], r = null;
      try { r = TO.game(G.id).results[TO.todayOf(G)]; var st = TO.stampFor(G, r), s = G.says(r); return st && s && s !== st.words ? st.words + " \u00B7 " + s : (st ? st.words : s); } catch (e) { return ""; }
    }
    function names() {
      S.links.forEach(function (a, i) { var g = list[i]; a.setAttribute("aria-label", g.name + ". " + (g.done ? says(g, i) + ". " + T("site.see_again") : T("site.play"))); });
    }
    function swap(el) { if (still) return; el.classList.remove("tw-swap"); void el.offsetWidth; el.classList.add("tw-swap"); }
    function chosen(i) {                              // the button says the name of the box in front and wears its colour
      if (i < 0) return;
      var g = list[i];
      go.setAttribute("data-g", g.key); go.href = TO.chainHref(g);
      goB.textContent = T(g.done ? "site.see_again" : "site.play"); goN.textContent = g.name;
      pitch.textContent = g.done ? says(g, i) : g.pitch;
      skipping(i);
    }
    /* Skip beside Play (30 Dec 2026): only for the next game, once it was opened today and left (turnsout.js, "Leaving a game") */
    var skip = document.createElement("button");
    skip.type = "button"; skip.id = "today-skip"; skip.className = "hw-share"; skip.hidden = true; skip.textContent = T("intro.skip");
    go.parentNode.insertBefore(skip, go.nextSibling);
    function skipping(i) { var on = i >= 0 && i === next && !!TO.canSkip && TO.canSkip(list, list[i].id); skip.hidden = !on; act.classList.toggle("has-skip", on); }
    skip.addEventListener("click", function () {
      if (next < 0) return;
      TO.skip(list[next].id); TO.count("skip/home/" + list[next].id);
      list = TO.chain(); first = TO.chainNext(list); next = first ? list.indexOf(first) : -1;
      S.marks(list, next); names(); if (S.live) S.wall.set(lights(list, next, -1), true);
      S.choose(next); go.focus({ preventScroll: true });
    });
    var S = new Stage({
      root: hw, stage: $("hw-stage"), slot: slot, chosen: chosen,
      shape: function (w, h, box) { return open_(w, h, box, slot, words, act, head); },
      rest: function () { return next; },
      open: function (i) { TO.count("today-card/" + list[i].id); },
      back: function () { S.wall.set(lights(list, next, -1)); if (all()) S.wall.far(true); else S.wall.choose(S.sel); }
    });
    go.addEventListener("click", function () { TO.count("today-card/" + list[S.sel >= 0 ? S.sel : Math.max(0, next)].id); });
    var more = null, share = null;
    /* the finished day: the clock, the player's number, Play Logicers, Share my day */
    function finished(anew) {
      hw.classList.toggle("is-all", all());
      hw.classList.remove("is-late");
      go.hidden = all();
      if (!all()) { if (more) { more.hidden = share.hidden = true; } return; }
      if (!more) { more = TO.allDay.play(); share = TO.allDay.share(); act.appendChild(more); act.appendChild(share); }
      more.hidden = share.hidden = false;
      headline(anew);
      if (!clock) { clock = true; TO.allDay.clock(eyebrow, function () { window.location.reload(); }); }
    }
    function headline(anew) {
      var had = head.getAttribute("data-n") || "", n = TO.allDay.number();
      if (all() && had !== String(n || "?")) { head.setAttribute("data-n", String(n || "?")); TO.allDay.head(head); if (anew) swap(head); }
      document.body.classList.toggle("has-number", all() && n > 0);
    }
    /* the calm strip under the wall, once the nine daily games are played; it takes the reactions from world.js, which comes later in the page */
    var strip = $("tw-after"), stripAs = "";
    function calm() {
      var nine = list.every(function (g) { return g.word || g.done; }), as = nine ? (all() ? "all" : "nine") : "";
      if (!strip) return;
      strip.hidden = !nine;
      if (as === stripAs) return;
      stripAs = as; strip.textContent = "";
      if (nine) strip.appendChild(TO.strip({ share: !all() }));
      window.setTimeout(function () { strip.style.minHeight = ""; TO.dayMark(nine ? strip.offsetHeight : 0); }, 1500);
    }
    /* first the words, then the wall over the page's own boxes */
    S.marks(list, next); names(); chosen(next); finished(false);
    if (list.filter(function (g) { return g.done; }).length >= N - 1) logos();
    if (S.live) {
      S.over();
      var w = S.wall, opened = function () { if (!S.live) return; if (all()) w.walkBack(); else if (S.sel < 0) S.choose(next, true); };
      w.set(list.map(function () { return { fill: 0, amp: 0 }; })); w.load(12);
      if (still) { w.set(lights(list, next, -1)); if (all()) w.far(true); else S.choose(next, true); }
      else if (all()) { w.set(lights(list, next, -1)); w.walkBack(); }
      else w.wakeUp(lights(list, next, -1), opened);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (S.live) { S.wall.size(); } });
    } else S.sel = next;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", calm); else calm();
    /* the number may come a moment later (logicer.js asks for it once) */
    var mine = $("logicer");
    if (mine && window.MutationObserver) new MutationObserver(function () { headline(true); }).observe(mine, { childList: true, attributes: true, attributeFilter: ["hidden"] });
    /* back from a game to this same page (the browser kept it): the box just played fills, the next one comes forward */
    function again() {
      var now = TO.chain(), news = now.some(function (g, i) { return g.done !== list[i].done || g.skip !== list[i].skip; });
      if (!news) { list = now; skipping(S.sel); return; }
      list = now; first = TO.chainNext(list); next = first ? list.indexOf(first) : -1;
      S.marks(list, next); names(); finished(true); calm();
      if (S.live) { S.wall.set(lights(list, next, -1), true); if (all()) { S.choose(-1); S.wall.walkBack(); return; } }
      S.choose(next);
    }
    window.addEventListener("pageshow", function (e) { if (e.persisted) again(); });
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") again(); });
    window.LogicersHome = { stage: S, again: again };
  }

  window.LogicersTwelve = { SIGNS: SIGNS, PLAY: PLAY, Stage: Stage, card: card, home: home };
})();
