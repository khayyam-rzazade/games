/* Play Logicers — the intro (22 Dec 2026; claude/play-intro-22dec.md; the storyboard is the page "Play intro" of the design canvas).
   About 25 seconds, six scenes of one line each, then one button into the day's game. portal.js loads this file and intro.css only on a
   tap on the "?" of the home page or of a language's page: a page that nobody taps loads neither. window.PLIntro.open(button) opens it.
     1  the page's name, the languages rolling   a square for each open language lights up; then how many languages and games
     2  Today (td.today, or Intl's)              the Today card comes in, then the day's five coins
     3  Next game (run)                          a word grid, a map and a number grid slide by; ticks land on the coins
     4  Better than 64% of players (res.better)  3/6 lands, seven bars grow, one is yours
     5  Passport (passport)                      nine stamps, each a language's own name
     6  7 days in a row (streak_n)               the ring of today's five closes, seven days are ticked
     End  the page's name, Play, a round Again, and a small way to About
   No word of its own: every line is one of the page's words (a line still English on the page is marked lang="en", D.intro.en), and the
   controls without a word are named by their numbers, as the ring of today's five is ("2 / 6": the scene a tap goes to). What it shows is
   the page's own: its coins, its day's game, its languages, and the numbers of languages and games the home page says. Nothing about how
   many people play. Nothing is kept on the device and nothing is sent; only its Play counts, as the Today card's does (portal.js played).
   How it moves (claude/motion-spec.md): one scene every --it-pace (intro.css, the one constant), by itself; a tap goes on, the arrow keys
   and Enter too (left and up go back), × and Escape close; six thin bars on top, left to right in every script. It holds still while the
   tab is hidden. With reduced motion the pictures stand still and the scenes still change. The CSP allows no inline style, so an element's
   moment in its scene is two classes: it-a<n> (n x 500 ms) and it-b<n> (n x 50 ms). */
(function () {
  "use strict";
  var P = window.PL, doc = document, SVG = "http://www.w3.org/2000/svg";
  if (!P || window.PLIntro) return;
  var D = P.D, W = P.W, I = D.intro && typeof D.intro === "object" ? D.intro : {}, WALL = D.page === "wall", SCENES = 6;
  var EN = Array.isArray(I.en) ? I.en : [];
  var CALM = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  /* ---- small things ---- */
  function el(tag, cls, text) {
    var e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = String(text);
    return e;
  }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function draw(tag, o, cls) {
    var e = doc.createElementNS(SVG, tag);
    Object.keys(o || {}).forEach(function (k) { e.setAttribute(k, String(o[k])); });
    if (cls) e.setAttribute("class", cls);
    return e;
  }
  function picture(box, cls) { return draw("svg", { viewBox: box, "aria-hidden": "true", focusable: "false" }, cls); }
  function button(cls, label) { var b = el("button", cls); b.type = "button"; if (label) b.setAttribute("aria-label", label); return b; }
  function at(e, ms, kind) {                                // its moment in the scene, to 50 ms, and its motion
    e.classList.add("it-m", "it-" + kind, "it-a" + Math.floor(ms / 500), "it-b" + Math.floor(ms % 500 / 50));
    return e;
  }
  function text(e) { return e ? String(e.textContent || "").trim() : ""; }
  function step(n) { return P.fmt(n) + " / " + P.fmt(SCENES); }

  /* ---- what the page has: its name, its languages, the day's coins ---- */
  var brand = P.$(".top .brand"), PAGE_NAME = text(brand).replace(/\s+/g, " ") || "Play Logicers";
  function word(cls) {                                      // "Play" as the head draws it: its letters in their colours
    var s = el("span", "brand-play " + (cls || "")), from = brand && P.$(".brand-play", brand);
    if (!from) { s.textContent = "Play"; return s; }
    Array.prototype.forEach.call(from.childNodes, function (n) { s.appendChild(n.cloneNode(true)); });
    return s;
  }
  function ownName() { return brand ? text(P.$(".brand-lang", brand)) : "Logicers"; }
  function languages() {                                    // the open languages, each by its own name
    return P.$$(WALL ? ".wall-opts li[data-lang]" : "#sheet-langs li[data-lang]").map(function (li) {
      var a = P.$(".lang-opt", li);
      return { c: li.getAttribute("data-lang"), n: text(P.$(".lang-opt-t", li)), lang: a ? a.getAttribute("lang") : "", dir: (a && a.getAttribute("dir")) || "auto" };
    }).filter(function (l) { return l.c && l.n; });
  }
  function some(codes, n) {                                 // the first n of these that are open, then any others
    var all = languages(), by = {}, out = [];
    all.forEach(function (l) { by[l.c] = l; });
    codes.concat(all.map(function (l) { return l.c; })).forEach(function (c) { if (by[c] && out.length < n) { out.push(by[c]); by[c] = null; } });
    return out;
  }
  /* today's five: the Today card's (on the home page the first five on its wall), in the lit boxes of the page itself (portal.css part 2,
     .coin), each with its name and line; a language with fewer shows the kinds' own drawings in their place */
  var KIND = [["k-words", "t3"], ["k-maps", "t1"], ["k-numbers", "t2"], ["k-music", "t4"], ["k-knowledge", "t5"]];
  function coins() {
    var from = WALL ? [] : P.$$("#td-coins li.tile");
    var out = WALL ? P.wall().slice(0, 5).map(function (x) { return { ring: "t" + x.c, l: P.letters(x.name), pic: x.src, logo: x.own ? "lg-" + x.own : "", name: x.name || "", line: "" }; }) : from.slice(0, 5).map(function (e) {
      var img = P.$("img.tile-logo", e), use = P.$("svg.tile-logo use", e), ring = /\bt\d{1,2}\b/.exec(String(e.className || ""));
      return { ring: ring ? ring[0] : "t8", l: text(P.$(".tile-l", e)), pic: img && !img.classList.contains("ov-out") ? img.getAttribute("src") || "" : "",
        logo: use ? String(use.getAttribute("href") || "").split("#")[1] || "" : "", name: text(P.$(".tile-name", e)), line: e.getAttribute("data-line") || "" };
    });
    KIND.forEach(function (k) { if (out.length < 5) out.push({ ring: k[1], kind: k[0] }); });
    return out;
  }
  function coin(c, cls) {
    var s = el("span", "coin on-night " + c.ring + (cls ? " " + cls : ""));
    if (c.kind || c.logo) return add(s, P.icon(c.kind || c.logo, "tile-logo" + (c.logo ? " it-lg" : "")));
    var l = el("b", "tile-l", c.l);
    l.setAttribute("dir", "auto");
    s.appendChild(l);
    if (c.pic) {
      var img = el("img");
      img.alt = "";
      img.addEventListener("load", function () { s.classList.add("is-pic"); });                        // its letters go, so no edge of them shows
      img.addEventListener("error", function () { if (img.parentNode) img.parentNode.removeChild(img); });   // the letters stay
      img.src = c.pic; s.appendChild(img);
    }
    return s;
  }

  /* ---- the six pictures ---- */
  function picLangs() {
    var box = el("div", "it-pic it-p1"), n = languages().length, cols = 1, best = -1, i, k;
    if (I.langs > 0 && I.langs < n) n = I.langs;
    if (n <= 60) cols = Math.max(1, Math.ceil(Math.sqrt(n * 1.2)));
    else for (i = 12; i <= 16; i++) { k = ((n - 1) % i + 1) / i; if (k > best) { best = k; cols = i; } }      // the columns that leave the last row fullest
    var rows = Math.ceil(n / cols), s = picture("0 0 " + (cols * 24 - 7) + " " + (rows * 24 - 7), "it-langs"), all = languages();
    for (i = 0; i < n; i++) {
      var o = { x: (i % cols) * 24, y: Math.floor(i / cols) * 24, width: 17, height: 17, rx: 5 };
      s.appendChild(draw("rect", o, "it-off"));
      s.appendChild(at(draw("rect", o, P.ringOf(all[i].c)), 200 + 50 * ((i * 37) % 34), "lit"));
    }
    var nums = el("div", "it-nums");
    add(nums, at(add(el("span", "it-num"), P.icon("i-globe"), el("b", "", P.fmt(n))), 2100, "enter"),
      I.games > 0 ? at(add(el("span", "it-num"), P.icon("i-play", "it-fill"), el("b", "", P.fmt(I.games))), 2300, "enter") : null);
    return add(box, s, nums);
  }
  function picToday() {
    /* the card as it stands on a language's page since the wall (24 Dec 2026): the dark room in the game's colour, the big box on its floor */
    var list = coins(), g = list[0], box = el("div", "it-pic it-p2"), card = el("div", "it-card lit on-night " + g.ring), b = el("div", "it-card-b"), run = el("div", "it-card-r");
    var big = add(el("div", "big-b"), add(coin(g, "big"), el("span", "big-gl")), add(el("span", "big-m"), coin(g)));
    if (g.name) { var nm = el("b", "it-card-n" + (g.name.length > 18 ? " is-long" : ""), g.name); nm.setAttribute("dir", "auto"); add(b, at(nm, 750, "enter")); }
    if (g.line) { var ln = el("span", "it-card-l", g.line); ln.setAttribute("dir", "auto"); add(b, at(ln, 850, "enter")); }
    list.forEach(function (c, i) { run.appendChild(at(add(el("span", "it-box"), coin(c, i ? "is-off" : "is-off is-now")), 1600 + i * 250, "pop")); });
    var play = add(el("span", "it-card-p"), P.icon("i-play", "it-fill"), el("span", "", W.play || "Play"));
    add(card, at(big, 550, "pop"), b, at(add(el("div", "it-card-a"), play, add(el("span", "it-card-s"), P.icon("i-star"))), 1100, "enter"), run);
    return add(box, at(card, 100, "rise"));
  }
  function tile(cls, ms, on, off) {                         // a square that turns over (off: what it says before, on: after)
    return at(add(el("span", "it-t"), el("b", "it-t-off", off || ""), at(el("b", "it-t-on " + cls, on || ""), ms, "face")), ms, "turn");
  }
  function picGames() {
    var box = el("div", "it-pic it-p3"), win = el("div", "it-win"), strip = el("div", "it-slide"), i;
    var letters = Array.from(((D.day && D.day.name) || ["Play"])[0] || "Play").slice(0, 4), words = el("div", "it-grid it-grid-w");
    "0100 1020 2022 2222".split(" ").forEach(function (row, r) {
      for (i = 0; i < 4; i++) words.appendChild(tile("is-" + row.charAt(i), 150 + r * 200 + i * 50, r === 3 ? (letters[i] || "").toUpperCase() : ""));
    });
    var map = picture("0 0 230 230", "it-map"), pin = draw("g", {});
    add(map, draw("circle", { cx: 115, cy: 115, r: 96 }, "it-sea"), draw("path", { d: "M19 115h192M115 19c46 46 46 146 0 192M115 19c-46 46-46 146 0 192M36 64h158M36 166h158" }, "it-net"),
      add(at(pin, 2050, "drop"), draw("path", { d: "M150 44c-17 0-30 13-30 30c0 22 30 50 30 50s30-28 30-50c0-17-13-30-30-30z" }, "it-pin"), draw("circle", { cx: 150, cy: 74, r: 11 }, "it-hole")));
    var nums = el("div", "it-grid it-grid-n");
    [8, 1, 6, 3, 5, 7, 4, 9, 2].forEach(function (x, n) { nums.appendChild(tile(n === 4 ? "is-3" : "is-4", 3000 + n * 50, P.fmt(x), P.fmt(x))); });
    [words, map, nums].forEach(function (x) { strip.appendChild(add(el("div", "it-pane"), x)); });
    win.appendChild(strip);
    var q = el("div", "it-q");
    coins().forEach(function (c, n) {
      var s = add(el("span", "it-box"), coin(c, "is-off")), ms = [1650, 2800, 3800][n];                 // dark until it is played, as on the card
      if (ms) add(s, at(coin(c), ms, "light"), at(add(el("i", "it-tick"), P.icon("i-check")), ms, "pop"));
      q.appendChild(s);
    });
    return add(box, win, q);
  }
  function picResult() {
    var box = el("div", "it-pic it-p4"), say = el("span", "it-res"), bars = el("div", "it-chart");
    add(say, P.icon("i-check"), el("b", "", P.fmt(3) + "/" + P.fmt(6)));
    for (var i = 1; i <= 7; i++) bars.appendChild(add(el("span", "it-bar it-h" + i + (i === 3 ? " is-me" : "")), at(el("i"), 550 + i * 100, "grow"), el("b", "", i === 7 ? "X" : P.fmt(i))));
    return add(box, at(say, 100, "pop"), bars);
  }
  function picStamps() {
    var box = el("div", "it-pic it-p5"), first = ["es", "tr", "ja", "az", "cy", "ar", "sw", "eu", "mi"], own = WALL ? "" : D.lang;
    if (own && first.indexOf(own) < 0) first.unshift(own);
    some(first, 9).forEach(function (l, i) {
      var s = el("span", "it-stamp " + P.ringOf(l.c) + " it-r" + i % 5), n = el("span", "it-stamp-n", l.n);
      n.setAttribute("lang", l.lang); n.setAttribute("dir", l.dir);
      box.appendChild(add(s, at(add(el("span", "it-stamp-i"), el("b", "", l.c.split("-")[0].toUpperCase()), n), 250 + i * 300, "stamp")));
    });
    return box;
  }
  function picStreak() {
    var box = el("div", "it-pic it-p6"), ring = el("div", "it-ring"), s = picture("0 0 36 36", "it-ring-s"), g = draw("g", { transform: "rotate(-90 18 18)" }), days = el("div", "it-days"), i;
    var part = function (n, cls) { return draw("circle", { cx: 18, cy: 18, r: 15, pathLength: 100, "stroke-dasharray": "13 87", "stroke-dashoffset": -(n * 20 + 3.5) }, cls); };
    for (i = 0; i < 5; i++) g.appendChild(part(i, "it-ring-0"));
    for (i = 0; i < 5; i++) g.appendChild(at(part(i, "it-ring-1"), 500 + i * 400, "step"));
    add(ring, add(s, g), at(P.icon("i-flame", "it-flame"), 200, "pop"));
    for (i = 0; i < 7; i++) days.appendChild(at(add(el("span", "it-day"), P.icon("i-check")), 700 + i * 300, "pop"));
    return add(box, ring, days);
  }
  var PICS = [null, picLangs, picToday, picGames, picResult, picStamps, picStreak];

  /* ---- the lines ---- */
  function upper(t, l) {                                    // Intl's "today" as a line starts: its first letter a capital, in the scripts that have them so
    try { return /^[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}\p{Script=Armenian}]/u.test(t) ? t.charAt(0).toLocaleUpperCase(l) + t.slice(1) : t; } catch (e) { return t; }
  }
  var LINES = [null, null,
    ["td.today", function () { return upper(String(I.rel || W["td.today"] || ""), D.tag || D.lang); }],
    ["run", function () { return W.run || ""; }],
    ["res.better", function () { return String(W["res.better"] || "").replace("{p}", EN.indexOf("res.better") >= 0 ? "64%" : P.pct(64)); }],
    ["passport", function () { return W.passport || ""; }],
    ["streak_n", function () { return P.withN("streak_n", 7); }]];
  function line(n) {
    var p = el("p", "it-line");
    if (n > 1) {
      var key = LINES[n][0];
      p.appendChild(el("span", "it-line-t", LINES[n][1]()));
      if (EN.indexOf(key) >= 0) { p.setAttribute("lang", "en"); p.setAttribute("dir", "ltr"); }
      return at(p, n === 4 ? 1500 : 100, "enter");
    }
    var reel = el("span", "it-reel"), roll = some(["es", "tr", "ja", "ar", "az", "sw", "de"].filter(function (c) { return c !== D.lang || WALL; }), 5);
    roll.forEach(function (l, i) {
      var s = at(el("span", "it-roll", l.n), 200 + i * 550, "pass");
      s.setAttribute("lang", l.lang); s.setAttribute("dir", l.dir); reel.appendChild(s);
    });
    reel.appendChild(at(el("span", "it-roll is-own" + (WALL ? " is-l" : ""), ownName()), 200 + roll.length * 550, "come"));
    var show = add(el("span", "it-name"), word(), reel);
    show.setAttribute("aria-hidden", "true");
    return add(p, el("span", "vh", PAGE_NAME), show);
  }
  /* a line keeps to its two rows, a name to its one: a step smaller where it would not, four steps */
  function fitOne(e, over) {
    var i;
    for (i = 1; i <= 4; i++) e.classList.remove("it-f" + i);
    for (i = 1; i <= 4 && over(e); i++) { if (i > 1) e.classList.remove("it-f" + (i - 1)); e.classList.add("it-f" + i); }
  }
  function fit() {
    if (!host) return;
    P.$$(".it-line", host).forEach(function (p) { fitOne(p, function (e) { var t = e.firstChild; return e.scrollHeight > e.clientHeight + 1 || (t && t.scrollWidth > e.clientWidth + 1); }); });
    P.$$(".it-roll", host).forEach(function (s) { fitOne(s, function (e) { return e.scrollWidth > e.clientWidth + 1; }); });
    P.$$(".it-stamp-n", host).forEach(function (s) { fitOne(s, function (e) { return e.scrollWidth > e.clientWidth + 1; }); });
    P.$$(".it-end-h", host).forEach(function (h) { fitOne(h, function (e) { return e.scrollWidth > e.clientWidth + 1; }); });
  }

  /* ---- where Play goes: the day's game, as the Today card's Play; on the home page the visitor's own language's page (its button has it) ---- */
  function playLink() {
    var a = el("a", "it-go"), from = WALL ? P.$("#wall-go") : P.$("#td-play") || P.$(".main a.gc-go[href]"), host1 = from && P.closest(from, "[data-game]");
    a.setAttribute("href", (from && from.getAttribute("href")) || (WALL ? "/en/" : "/" + D.lang + "/"));
    if (from && !WALL) {
      if (from.getAttribute("target") === "_blank") { a.target = "_blank"; a.rel = "noopener"; }
      if (host1) { a.setAttribute("data-hit", ""); a.setAttribute("data-game", host1.getAttribute("data-game")); }
    }
    add(a, P.icon("i-play", "it-fill"), el("span", "", W.play || "Play"));
    a.addEventListener("click", function () { window.setTimeout(function () { close(); }, 400); });      // it is gone when the player comes back to this page
    return a;
  }
  function endScreen() {
    var box = el("section", "it-end"), h = el("h2", "it-end-h"), go = el("div", "it-end-go"), again = button("it-round it-again", step(1)), foot = P.$('.foot a[href^="/about/"]');
    var w = word("it-end-w"), rest = el("span", "brand-lang", ownName());
    if (WALL) rest.className = "brand-lang is-l";
    if (w.children.length) Array.prototype.forEach.call(w.children, function (c, i) { at(c, 100 + i * 100, "pop"); }); else at(w, 100, "pop");
    add(h, w, doc.createTextNode(" "), at(rest, 600, "enter"));
    again.appendChild(P.icon("i-again"));
    again.addEventListener("click", function () { toScene(1); });
    add(go, playLink(), again);
    add(box, h, at(go, 900, "enter"));
    if (foot) {
      var a = el("a", "it-about", text(foot));
      a.setAttribute("href", foot.getAttribute("href"));
      if (foot.getAttribute("lang")) a.setAttribute("lang", foot.getAttribute("lang"));
      box.appendChild(at(a, 1200, "enter"));
    }
    return box;
  }

  /* ---- the window ---- */
  var dlg = null, host, next, bars, now = 0, timer = 0, due = 0, left = 0, held = false, closing = false, opener = null, pace = 4200;
  function build() {
    dlg = el("dialog", "it");
    dlg.id = "intro";
    dlg.setAttribute("aria-label", PAGE_NAME);
    dlg.tabIndex = -1;                                      // the window takes the focus when it opens: no ring on a button nobody chose
    var top = el("div", "it-top"), x = button("it-round it-x", W.close || "Close"), main = el("div", "it-main");
    bars = el("div", "it-bars"); bars.setAttribute("aria-hidden", "true");
    for (var i = 0; i < SCENES; i++) bars.appendChild(add(el("i"), el("b")));
    x.appendChild(P.icon("i-close"));
    host = el("div", "it-host"); host.setAttribute("aria-live", "polite");        // each scene's line is read aloud as it comes
    next = button("it-next");
    add(dlg, add(top, bars, x), add(main, host, next));
    doc.body.appendChild(dlg);
    next.addEventListener("click", function () { toScene(now + 1); });
    x.addEventListener("click", function () { close(); });
    dlg.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
    dlg.addEventListener("click", function (e) {            // the dimmed page around the card, on a computer
      if (e.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
    });
    dlg.addEventListener("keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var k = e.key, on = e.target !== next && P.closest(e.target, "button, a");
      if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown") { e.preventDefault(); if (now <= SCENES) toScene(now + 1); }
      else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") { e.preventDefault(); if (now > 1) toScene(now - 1); }
      else if ((k === "Enter" || k === " ") && !on) { e.preventDefault(); if (!e.repeat && now <= SCENES) toScene(now + 1); }
    });
    doc.addEventListener("visibilitychange", function () { if (doc.hidden) hold(); else release(); });
    window.addEventListener("resize", function () { if (dlg.open) fit(); });
    var p = parseFloat(window.getComputedStyle(dlg).getPropertyValue("--it-pace"));
    if (p > 0) pace = p * 1000;
  }
  function stop() { if (timer) { window.clearTimeout(timer); timer = 0; } }
  function arm(ms) {
    stop();
    left = ms; due = Date.now() + ms;
    if (!held) timer = window.setTimeout(function () { timer = 0; toScene(now + 1); }, ms);
  }
  function hold() {
    if (!dlg || !dlg.open || held) return;
    held = true; dlg.classList.add("is-held");
    if (timer) { left = Math.max(0, due - Date.now()); stop(); }
  }
  function release() {
    if (!held) return;
    held = false; dlg.classList.remove("is-held");
    if (dlg.open && now >= 1 && now <= SCENES) arm(left || 300);
  }
  function toScene(n) {
    if (!dlg || !dlg.open || closing || n < 1 || n > SCENES + 1) return;
    var from = now;
    now = n;
    Array.prototype.forEach.call(host.children, function (c) {      // what is there goes as the next one comes
      if (c.classList.contains("is-out")) return;
      c.classList.add("is-out"); c.setAttribute("aria-hidden", "true"); c.setAttribute("inert", "");
      window.setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, CALM.matches ? 0 : 200);
    });
    Array.prototype.forEach.call(bars.children, function (s, i) {
      s.className = i + 1 < n ? "is-done" : i + 1 === n ? "is-now" : "";
      if (i + 1 === n) s.replaceChild(el("b"), s.firstChild);        // it fills from its start again
    });
    bars.classList.toggle("is-off", n > SCENES);
    next.hidden = n > SCENES;
    if (n <= SCENES) {
      var scene = el("section", "it-scene"), stage = el("div", "it-stage");
      stage.setAttribute("aria-hidden", "true");
      next.setAttribute("aria-label", n < SCENES ? step(n + 1) : PAGE_NAME);
      add(host, add(scene, add(stage, PICS[n]()), line(n)));
      if (from > SCENES || !dlg.contains(doc.activeElement)) dlg.focus({ preventScroll: true });
      arm(pace);
    } else {
      stop();
      host.appendChild(endScreen());
      P.$(".it-go", host).focus({ preventScroll: true });
    }
    fit();
  }
  /* the page behind stays where it is: listened to on the whole page, as the dimmed part is not the window's own */
  function stay(e) { if (!e.ctrlKey && e.cancelable && !(e.touches && e.touches.length > 1)) e.preventDefault(); }
  function lock(on) { ["wheel", "touchmove"].forEach(function (t) { if (on) doc.addEventListener(t, stay, { passive: false }); else doc.removeEventListener(t, stay, { passive: false }); }); }
  function close() {
    if (!dlg || !dlg.open || closing) return;
    closing = true;
    stop();
    dlg.classList.add("is-shut");
    window.setTimeout(function () {
      closing = false; held = false; now = 0;
      dlg.classList.remove("is-shut", "is-held");
      dlg.close();
      lock(false);
      P.clear(host);
      if (opener && doc.contains(opener)) opener.focus({ preventScroll: true });
      opener = null;
    }, CALM.matches ? 0 : 180);
  }
  function open(from) {
    if (!dlg) build();
    if (dlg.open) return;
    opener = from || doc.activeElement;
    dlg.showModal();
    lock(true);
    dlg.focus({ preventScroll: true });
    now = 0; held = false;
    if (doc.hidden) hold();
    toScene(1);
  }
  window.PLIntro = { open: open };
})();
