/* Logicers: the intro (12 Dec 2026, claude/intro-12dec.md; the storyboard is the "Intro" page of the Play design canvas).
   About 25 seconds, six scenes of one short line each, then one button into the first game:
     1 A minute a day.            the nine daily games' tiles pop in, each in its own colour with its own sign; then "1 min"
     2 Guess. Then see the truth.  100 of Us: a hundred figures, 59 light up one by one, then the number lands
     3 Climb with words.          Altitude: five words of the language, from two letters to six, row by row from the bottom up
     4 You and the world.         the World table: country bars rise, one is yours; your Logicer number
     5 Find out who you are.      the nine circles of the Find outs fill in their band colours
     6 Play together.             a room code, letter by letter, and friends joining
     End                          the three dots, "Are you a Logicer?" (home.h1), Play, Again, and the quiet way to About
   The home pages load this file only when it is wanted (the "?" or a first visit: the small script at the foot of each home),
   so a returning player's home page loads nothing new. It needs the page's TurnsOut (assets/js/turnsout.js) and LG
   (assets/js/lang.js); every word comes from the dictionary (section Q1 of the strings docs), nothing a player reads lives here.

   How it moves (claude/motion-spec.md): one scene every PACE seconds, by itself; a tap or a click anywhere on the picture goes
   on; Skip is always there and lands on the home page; six thin bars on top say where you are. Arrow keys and Enter go on (the
   left arrow goes back), Escape closes. It holds still while the tab is hidden. With reduced motion the pictures stand still
   and the scenes still change.
   Kept on the device: one mark that the offer was seen (lg.intro.v1, written by the home's script). Nothing goes to a server
   but the anonymous counts of the site's own counter (TurnsOut.count): intro/offer, intro/start/offer, intro/start/q,
   intro/skip/s0 (the offer's "I'll look around") to intro/skip/s6, intro/end, intro/play. */
(function () {
  "use strict";
  var TO = window.TurnsOut, LG = window.LG;
  if (!TO || !LG || window.LogicersIntro) return;
  var T = LG.t;
  var PACE = 4.2;                                   // seconds a scene: the one constant
  var SCENES = 6;
  var SVGNS = "http://www.w3.org/2000/svg";
  var calm = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = String(text);
    return e;
  }
  function button(cls, label, text) {
    var b = el("button", cls, text);
    b.type = "button";
    if (label) b.setAttribute("aria-label", label);
    return b;
  }
  function delay(e, ms, kind) {           // one element of a picture, its moment in the scene's timeline and its motion
    e.style.setProperty("--d", Math.round(ms) + "ms");
    if (kind) e.classList.add("in-a-" + kind);
    return e;
  }
  function count(name) { try { TO.count("intro/" + name); } catch (e) { /* counting never breaks the page */ } }
  var PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.6v12.8c0 .9 1 1.5 1.8 1L19 13c.8-.5.8-1.6 0-2.1L9.8 4.6c-.8-.5-1.8.1-1.8 1z"/></svg>';
  var DOTS = '<svg class="in-dots" viewBox="0 0 64 58" aria-hidden="true" focusable="false"><circle cx="32" cy="13" r="12" style="--i:0"/><circle cx="14" cy="44" r="12" style="--i:1"/><circle cx="50" cy="44" r="12" style="--i:2"/></svg>';
  var PERSON = "M-5.6 9v-4.4a5.6 5.6 0 0 1 11.2 0V9z";       // the body of a figure, under a head of r 3.8 at 0,0 (as on the 100 of Us tile)

  /* ---------- the pictures: each returns the element to fit into the stage ---------- */
  function sceneGames() {
    var box = el("div"), grid = el("div", "in-coins");
    var games = (TO.GAMES || []).slice(0, 9);
    games.forEach(function (G, i) {
      var c = el("i", "in-coin");
      c.setAttribute("data-g", G.key);
      if (typeof TO.pipFill === "function") TO.pipFill(c, G.key);
      grid.appendChild(delay(c, 220 + i * 110, "pop"));
    });
    box.appendChild(grid);
    var min = el("span", "in-min");
    min.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7.2v5l3.2 2"/></svg>';
    min.appendChild(el("b", "", T("site.one_min")));
    box.style.display = "flex"; box.style.flexDirection = "column"; box.style.alignItems = "center";
    box.appendChild(delay(min, 1600, "enter"));
    return box;
  }
  var crowdSvg = null;
  function sceneHundred() {
    var box = el("div", "in-hundred");
    box.setAttribute("data-g", "hundred");
    box.style.display = "flex"; box.style.flexDirection = "column"; box.style.alignItems = "center";
    if (!crowdSvg) {
      var s = '<svg class="in-crowd" viewBox="0 0 250 272" aria-hidden="true" focusable="false">', lit = "";
      for (var i = 0; i < 100; i++) {
        var x = 12.5 + (i % 10) * 25, y = 8 + Math.floor(i / 10) * 27;
        var fig = '<circle cx="' + x + '" cy="' + y + '" r="3.8"/><path transform="translate(' + x + ' ' + (y + 6.4) + ')" d="' + PERSON + '"/>';
        s += '<g class="o">' + fig + "</g>";
        if (i < 59) lit += '<g class="l" style="--d:' + (300 + i * 22) + 'ms">' + fig + "</g>";
      }
      crowdSvg = s + lit + "</svg>";
    }
    box.innerHTML = crowdSvg;
    box.appendChild(delay(el("span", "in-num", LG.num ? LG.num(59) : "59"), 1950, "pop"));
    return box;
  }
  function sceneWords() {
    var box = el("div", "in-climb");
    var words = String(T("intro.s3_words") || "").split(/\s+/).filter(Boolean).slice(0, 5);
    var at = 240;
    words.forEach(function (w) {
      var row = el("div", "in-row"), letters = Array.from(w);
      var green = at + letters.length * 70 + 260;
      letters.forEach(function (ch, j) {
        var t = el("span", "in-t");
        t.style.setProperty("--g", green + "ms");
        t.appendChild(el("i"));
        t.appendChild(el("b", "", ch));
        t.appendChild(el("b", "w", ch));
        row.appendChild(delay(t, at + j * 70, "pop"));
      });
      box.appendChild(row);
      at += 400;
    });
    return box;
  }
  function logicerNumber() {
    /* the device's own number where it has one, else the next number the home page shows (assets/js/logicer.js) */
    try {
      var L = TO.worldStore().logicer;
      if (L && Number.isInteger(L.n) && L.n > 0) return T("logicer.number", { n: LG.num ? LG.num(L.n) : String(L.n) });
    } catch (e) { /* no number kept here */ }
    var box = document.getElementById("logicer"), big = box && !box.hidden ? box.querySelector(".logicer-big") : null;
    return big && big.textContent ? big.textContent : "";
  }
  function sceneWorld() {
    var box = el("div", "in-world");
    var no = el("span", "in-no", logicerNumber());
    if (!no.textContent) no.hidden = true;
    box.appendChild(delay(no, 1700, "enter"));
    var bars = el("div", "in-bars-w");
    [0.44, 0.74, 0.56, 0.92, 0.64].forEach(function (h, i) {
      var b = el("span", "in-bw" + (i === 3 ? " you" : ""));
      b.style.height = Math.round(h * 230) + "px";
      var s = el("s");
      s.style.setProperty("--d", (200 + i * 160) + "ms");
      b.appendChild(s);
      if (i === 3) {
        var me = el("span", "in-me");
        me.innerHTML = '<svg viewBox="-8 -8 16 22" aria-hidden="true" focusable="false"><circle cx="0" cy="-1.4" r="4.2"/><path transform="translate(0 6)" d="' + PERSON + '"/></svg>';
        b.appendChild(delay(me, 1300, "pop"));
      }
      bars.appendChild(b);
    });
    box.appendChild(bars);
    return box;
  }
  function sceneFindOuts() {
    var box = el("div", "in-rings");
    var fill = [0.8, 0.45, 0.66, 0.3, 0.9, 0.55, 0.72, 0.4, 0.6], band = [0, 1, 2, 1, 2, 0, 2, 0, 1];
    var C = 2 * Math.PI * 29;
    fill.forEach(function (f, i) {
      var s = document.createElementNS(SVGNS, "svg");
      s.setAttribute("viewBox", "0 0 84 84"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
      s.innerHTML = '<circle class="bg" cx="42" cy="42" r="29"/><circle class="fg b' + band[i] + '" cx="42" cy="42" r="29" transform="rotate(-90 42 42)" style="--to:' +
        (C * (1 - f)).toFixed(1) + ';--d:' + (220 + i * 140) + 'ms"/>';
      box.appendChild(s);
    });
    return box;
  }
  function sceneTogether() {
    var box = el("div", "in-together"), code = el("div", "in-code"), friends = el("div", "in-friends");
    "K7Q2M".split("").forEach(function (ch, i) { code.appendChild(delay(el("span", "", ch), 220 + i * 140, "pop")); });
    [["hundred", "A"], ["cousin", "M"], ["club", "S"], ["gets", "J"], ["call", "L"], ["o24", "D"]].forEach(function (f, i) {
      var s = el("span", "", f[1]);
      s.setAttribute("data-g", f[0]);
      friends.appendChild(delay(s, 1300 + i * 170, "pop"));
    });
    box.appendChild(code); box.appendChild(friends);
    return box;
  }
  var PICTURES = [null, sceneGames, sceneHundred, sceneWords, sceneWorld, sceneFindOuts, sceneTogether];

  /* ---------- the target of Play: today's first game not yet played, as the Today box has it ---------- */
  function playTarget() {
    var a = document.getElementById("today-go");
    if (a && !a.hidden && a.getAttribute("href")) return a.href;
    a = document.getElementById("words-go");
    if (a && !a.hidden && a.getAttribute("href")) return a.href;
    return "";
  }

  /* ---------- the intro itself ---------- */
  var dlg = null, host, next, skip, x, bars, now = 0, timer = 0, due = 0, left = 0, held = false, fitter = null;

  function build() {
    dlg = el("dialog", "in-dlg");
    dlg.setAttribute("aria-label", "Logicers");
    dlg.tabIndex = -1;                                     // it takes the focus itself when it opens (no ring on a button nobody chose)
    dlg.setAttribute("data-stay", "");                     // TurnsOut's own "tap the dark area" never closes it: this file does
    dlg.style.setProperty("--in-pace", PACE + "s");
    var top = el("div", "in-top");
    bars = el("div", "in-bars");
    bars.setAttribute("aria-hidden", "true");
    for (var i = 0; i < SCENES; i++) { var seg = el("i"); seg.appendChild(el("b")); bars.appendChild(seg); }
    skip = button("in-skip", "", T("intro.skip"));
    x = button("in-x", T("site.close"), "×");
    x.hidden = true;
    top.appendChild(bars); top.appendChild(skip); top.appendChild(x);
    var main = el("div", "in-main");
    host = el("div", "in-host");
    host.setAttribute("aria-live", "polite");               // each scene's line is heard as it comes
    next = button("in-next", T("intro.next"));
    main.appendChild(host); main.appendChild(next);
    dlg.appendChild(top); dlg.appendChild(main);
    document.body.appendChild(dlg);

    next.addEventListener("click", function () { go(now + 1); });
    skip.addEventListener("click", function () { count("skip/s" + now); close(); });
    x.addEventListener("click", function () { close(); });
    dlg.addEventListener("cancel", function (e) { e.preventDefault(); if (now >= 1 && now <= SCENES) count("skip/s" + now); close(); });
    dlg.addEventListener("click", function (e) {           // a click on the dimmed page around the card (a computer)
      if (e.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { if (now >= 1 && now <= SCENES) count("skip/s" + now); close(); }
    });
    dlg.addEventListener("keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var k = e.key, onControl = e.target && e.target !== next && e.target.closest && e.target.closest("button, a");
      if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown") { e.preventDefault(); if (now <= SCENES) go(now + 1); }
      else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") { e.preventDefault(); if (now > 1) go(now - 1); }
      else if ((k === "Enter" || k === " ") && !onControl && now <= SCENES) { e.preventDefault(); go(now + 1); }
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden) hold(); else release(); });
    if (window.ResizeObserver) fitter = new ResizeObserver(function () { fitAll(); });
    window.addEventListener("resize", fitAll);
  }

  /* a picture is drawn at its own size and scaled to the room it has: the same picture on a 320 × 568 phone and a computer */
  function fit(scene) {
    var stage = scene && scene.querySelector(".in-stage"), f = stage && stage.querySelector(".in-fit");
    if (!f) return;
    var w = f.offsetWidth, h = f.offsetHeight, aw = stage.clientWidth - 8, ah = stage.clientHeight - 8;
    if (!w || !h || aw <= 0 || ah <= 0) return;
    var s = Math.min(1.12, aw / w, ah / h);
    f.style.transform = "scale(" + s.toFixed(3) + ")";
  }
  function fitAll() { if (host) Array.prototype.forEach.call(host.children, fit); }

  function setBars() {
    var segs = bars.children;
    for (var i = 0; i < segs.length; i++) {
      segs[i].className = i + 1 < now ? "done" : i + 1 === now ? "now" : "";
    }
    bars.style.visibility = now > SCENES ? "hidden" : "";
    var b = now >= 1 && now <= SCENES ? segs[now - 1].firstChild : null;
    if (b) { var c = b.cloneNode(false); segs[now - 1].replaceChild(c, b); }   // the bar of this scene fills from the start again
  }
  function clearTimer() { if (timer) { window.clearTimeout(timer); timer = 0; } }
  function arm(ms) {
    clearTimer();
    left = ms; due = Date.now() + ms;
    if (held) return;
    timer = window.setTimeout(function () { timer = 0; go(now + 1); }, ms);
  }
  function hold() {
    if (!dlg || !dlg.open || held) return;
    held = true;
    dlg.classList.add("held");
    if (timer) { left = Math.max(0, due - Date.now()); clearTimer(); }
  }
  function release() {
    if (!held) return;
    held = false;
    if (!dlg) return;
    dlg.classList.remove("held");
    if (dlg.open && now >= 1 && now <= SCENES) arm(left || 300);
  }

  function leave() {                                   // what is on the stage goes, as the new scene comes (motion: leave)
    Array.prototype.forEach.call(host.children, function (c) {
      if (c.classList.contains("leaving")) return;
      c.classList.add("leaving");
      c.setAttribute("aria-hidden", "true");
      window.setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 220);
    });
  }
  function go(n) {
    if (!dlg || !dlg.open) return;
    if (n < 1) n = 1;
    if (n > SCENES + 1) return;
    var before = now;
    now = n;
    leave();
    setBars();
    if (n <= SCENES) {
      var scene = el("section", "in-scene");
      var stage = el("div", "in-stage"), f = el("div", "in-fit");
      stage.setAttribute("aria-hidden", "true");
      f.appendChild(PICTURES[n]());
      stage.appendChild(f);
      scene.appendChild(stage);
      scene.appendChild(el("p", "in-line", T("intro.s" + n)));
      host.appendChild(scene);
      fit(scene);
      if (fitter) { fitter.disconnect(); fitter.observe(stage); }   // only the scene on the stage is measured again
      next.hidden = false; skip.hidden = false; x.hidden = true;
      if (before > SCENES || !dlg.contains(document.activeElement)) dlg.focus({ preventScroll: true });
      arm(PACE * 1000);
    } else {
      clearTimer();
      if (before >= 1 && before <= SCENES) count("end");
      host.appendChild(endScreen());
      next.hidden = true; skip.hidden = true; x.hidden = false;
      var play = host.querySelector(".in-play");
      if (play) play.focus({ preventScroll: true });
    }
  }

  function endScreen() {
    var end = el("section", "in-end");
    end.innerHTML = DOTS;
    var h = el("h2", "in-end-h");
    h.innerHTML = T("home.h1");                           // "Are you a <em>Logicer</em>?", the home's own line
    end.appendChild(delay(h, 520, "enter"));
    var row = el("div", "in-end-go");
    var play = button("in-pill dark in-play", "");
    play.innerHTML = PLAY_ICON;
    play.appendChild(el("span", "", T("site.play")));
    play.addEventListener("click", function () {
      count("play");
      var to = playTarget();
      if (to) { window.setTimeout(function () { window.location.assign(to); }, 160); return; }
      close(function () { try { TO.openDialog(document.getElementById("dlg-games")); window.dispatchEvent(new Event("resize")); } catch (e) { /* the home is there */ } });
    });
    var again = button("in-again", T("intro.again"));
    again.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4.2v4.3h4.3"/></svg>';
    again.addEventListener("click", function () { go(1); });
    row.appendChild(play); row.appendChild(again);
    end.appendChild(delay(row, 820, "enter"));
    var aboutBtn = document.querySelector('.foot-note [data-open="dlg-about"]');
    var about = document.getElementById("dlg-about");
    if (aboutBtn && about) {
      var a = button("in-pill soft in-about", "", aboutBtn.textContent);
      a.addEventListener("click", function () { close(function () { TO.openDialog(about); }); });
      end.appendChild(delay(a, 1080, "enter"));
    }
    return end;
  }

  var closing = false;
  function close(after) {
    if (!dlg || !dlg.open || closing) return;
    closing = true;
    clearTimer();
    dlg.classList.add("out");
    window.setTimeout(function () {
      closing = false;
      dlg.classList.remove("out", "held");
      held = false;
      try { dlg.close(); } catch (e) { dlg.removeAttribute("open"); }
      host.textContent = "";
      now = 0;
      if (typeof after === "function") after();
    }, calm ? 0 : 190);
  }

  function open(why) {
    if (!dlg) build();
    if (dlg.open) return;
    count("start/" + (why === "offer" ? "offer" : "q"));
    try { dlg.showModal(); } catch (e) { dlg.setAttribute("open", ""); }
    dlg.focus({ preventScroll: true });
    now = 0; held = false;
    if (document.hidden) hold();
    go(1);
  }

  /* ---------- the offer: a small card with the two ways, once per device ---------- */
  var card = null;
  function offer() {
    if (card && card.open) return;
    if (dlg && dlg.open) return;
    count("offer");
    card = el("dialog", "in-offer");
    card.setAttribute("aria-labelledby", "in-offer-h");
    card.setAttribute("data-stay", "");
    card.tabIndex = -1;
    var box = el("div", "in-offer-box");
    box.innerHTML = DOTS;
    var h = el("h2", "in-offer-h", "Logicers");
    h.id = "in-offer-h";
    box.appendChild(h);
    var go2 = el("div", "in-offer-go");
    var show = button("in-pill dark", "");
    show.innerHTML = PLAY_ICON;
    show.appendChild(el("span", "", T("intro.show_me")));
    var look = button("in-pill soft", "", T("intro.look_around"));
    go2.appendChild(show); go2.appendChild(look);
    box.appendChild(go2);
    card.appendChild(box);
    document.body.appendChild(card);
    function shut(then) {
      if (!card.open || card.classList.contains("out")) return;
      card.classList.add("out");
      window.setTimeout(function () {
        try { card.close(); } catch (e) { card.removeAttribute("open"); }
        if (card.parentNode) card.parentNode.removeChild(card);
        if (then) then();
      }, calm ? 0 : 190);
    }
    show.addEventListener("click", function () { shut(function () { open("offer"); }); });
    look.addEventListener("click", function () { count("skip/s0"); shut(); });
    card.addEventListener("cancel", function (e) { e.preventDefault(); count("skip/s0"); shut(); });
    card.addEventListener("click", function (e) {
      if (e.target !== card) return;
      var r = card.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { count("skip/s0"); shut(); }
    });
    try { card.showModal(); } catch (e) { card.setAttribute("open", ""); }
    card.focus({ preventScroll: true });
  }

  window.LogicersIntro = { open: open, offer: offer, PACE: PACE };
})();
