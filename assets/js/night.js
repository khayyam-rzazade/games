/* The night games' shared part (27 Dec 2026): Paint the Map, Night Owls, Like a Local, and since the same day 100 of Us and Years Apart with five questions. The day (today's,
   yesterday's as practice, a friend's link), the streak and the album, a game going on after a reload, the end screen, the picture friends get, and the way on (TO.onward).
   A page carries who-else.css (the look) and night-games.css; its screens are told apart by data-phase: load, start, ask, seen, end, gone, as in Who Else?.
   Every result has y, the points from 0 to 100. The game's own file makes one with NightGame({ ... }) and draws only what is its own:
     id "paint-the-map", p "paint" (its words: paint.page_title ...), valid(r) more than the points must be right, stamp(r, x, w, h) draws the album's picture and gives its words,
     art(x, r) draws the middle of the share picture (1080 wide, from 420 to 1220), text(r) the words sent with it, title() the picture's second line. */
window.NightGame = function (O) {
  "use strict";
  var TO = window.TurnsOut, LG = window.LG, T = LG ? LG.t : function (k) { return k; }, $ = function (id) { return document.getElementById(id); }, app = $("app"), G = null, N = {};
  function broken() { app.dataset.phase = document.body.dataset.phase = "gone"; $("head").textContent = T(O.p + ".not_loaded"); $("say").removeAttribute("aria-busy"); }
  if (TO) TO.GAMES.concat(TO.RETIRED || []).forEach(function (x) { if (x.id === O.id) G = x; });
  if (!TO || !G || !LG) { broken(); return null; }
  var embed = document.documentElement.classList.contains("embed"), over = $("over"), head = $("head"), line = $("line"), note = $("note"), go = $("go"), counting = 0;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function whole(v) { return typeof v === "number" && isFinite(v) && Math.round(v) === v; }

  /* ---------------- which day ---------------- */
  var today = Math.max(1, TO.dayNumber(G.start)), q = new URLSearchParams(window.location.search);
  function int(v) { return v !== null && /^\d{1,5}$/.test(v) ? parseInt(v, 10) : null; }
  var day = today, practice = false, friend = null, pDay = int(q.get("p")), cDay = int(q.get("d")), cG = int(q.get("g"));
  if (pDay !== null && pDay >= 1 && pDay === today - 1) { day = pDay; practice = true; }
  else if (cDay !== null && cDay >= 1 && cDay >= today - 1 && cDay <= today + 1) { day = cDay; practice = cDay < today; if (cG !== null && cG <= 100 && cDay >= (O.from || 1)) friend = cG; }
  function slot(s) { return practice ? s.practice : s.results; }
  function valid(r) { return !!r && whole(r.y) && r.y >= 0 && r.y <= 100 && (!O.valid || O.valid(r)); }

  /* ---------------- small things ---------------- */
  var still = TO.reducedMotion();
  function ease(t) { return t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3); }
  function count(node, to, before, ms) {
    var me = ++counting, t0 = performance.now(); before = before || "";
    if (still) { node.textContent = before + to; return; }
    (function f(now) { if (me !== counting) return; var t = Math.min(1, Math.max(0, now - t0) / (ms || 900)); node.textContent = before + Math.round(to * ease(t)); if (t < 1) window.requestAnimationFrame(f); })(t0);
  }
  function phase(p) { counting++; N.at = p; app.dataset.phase = p; document.body.dataset.phase = p; }
  function random(seed) { var t = seed >>> 0; return function () { t += 0x6D2B79F5; var r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }       // the same for everyone on the same day
  function json(p) { return window.fetch(TO.siteRoot() + O.id + "/" + p).then(function (r) { if (!r.ok) throw new Error(p + " " + r.status); return r.json(); }); }
  function twice(f) { return f().catch(function () { return new Promise(function (ok) { window.setTimeout(ok, 1500); }).then(f); }); }

  /* ---------------- a game going on, and its end ---------------- */
  var slotName = (practice ? "p" : "d") + day;                  // one for each day, so that a friend's link to yesterday never wipes today's
  function run() { var r = (TO.game(O.id).runs || {})[slotName]; return r && typeof r === "object" ? r : null; }
  function keep(o) { TO.update(O.id, function (s) { var a = s.runs || {}, b = {}; Object.keys(a).forEach(function (k) { if (+k.slice(1) >= today - 1) b[k] = a[k]; }); b[slotName] = o; s.runs = b; }); }
  function store(r) {
    TO.update(O.id, function (s) { if (!valid(slot(s)[day])) slot(s)[day] = r; if (s.runs) delete s.runs[slotName]; });
    TO.count(practice ? O.id + "/practice-played" : O.id + "/played/day-" + day);
  }
  /* the last screen: the points, a line, and a list of what was asked ({ t: the thing, s: a small line, n: its points }) */
  function end(r, fresh, o) {
    var v = friend === null ? "" : T(r.y > friend ? "else.friend_better" : r.y === friend ? "else.friend_tie" : "else.friend_ahead", { n: friend }), big = el("span"), ul = $("list");
    N.r = r; phase("end"); over.textContent = ""; head.textContent = ""; head.classList.remove("long");
    head.appendChild(big); head.appendChild(document.createTextNode(" ")); head.appendChild(el("small", "", T("else.of_100")));
    if (fresh) count(big, r.y); else big.textContent = r.y;
    line.textContent = o.line || ""; note.textContent = [v, o.note].filter(Boolean).join(" ");
    ul.textContent = "";
    (o.rows || []).forEach(function (x) {
      var li = el("li"), d = el("div"); d.appendChild(el("b", "", x.t)); if (x.s) d.appendChild(el("small", "", x.s)); li.appendChild(d); if (x.n !== undefined) li.appendChild(el("em", "", String(x.n))); if (x.href) { var a = el("a", "", x.from); a.href = x.href; a.target = "_blank"; a.rel = "noopener"; d.appendChild(a); } ul.appendChild(li);
    });
    ul.hidden = !(o.rows && o.rows.length); $("acts").hidden = false; $("mine").hidden = false; $("after").hidden = false;
    $("practice").hidden = practice || today < 2 || embed; $("practice").href = TO.here("?p=" + (today - 1));
    var next = $("next"); next.textContent = "";
    if (practice || day !== today) { var a = el("a", "", T(O.p + ".back_today")); a.href = TO.here("./"); next.appendChild(a); } else next.textContent = T(O.p + ".new_at_midnight");
    chip(); prepare(); if (fresh) window.scrollTo(0, 0);
    TO.onward({ game: O.id, day: day, today: today, practice: practice, wait: fresh ? 5000 : 0 });
  }

  /* ---------------- the album and the streak ---------------- */
  function chip() {
    var res = TO.game(O.id).results, s = TO.streak(res, today), album = $("album"), pts = 0, n5 = 0;
    var days = Object.keys(res).map(Number).filter(function (n) { return n >= 1 && (valid(res[n]) || (O.old && O.old(res[n]))); }).sort(function (a, b) { return b - a; });
    $("streak-chip").textContent = T("site.streak") + " " + s.current; $("st-played").textContent = String(s.played); $("st-streak").textContent = String(s.current); $("st-best").textContent = String(s.best);
    album.textContent = "";
    days.forEach(function (n) {
      var r = res[n], now = valid(r), st = el("div", "stamp we-stamp"), c = el("canvas"), x = c.getContext("2d"), w; c.width = 220; c.height = 150;
      if (r.me) now = false; else try { w = O.stamp(r, x, 220, 150, now, n); } catch (e) { w = ""; }           // r.me: a day brought from another phone, only that it was played is known (me.js, fake)
      st.appendChild(c); if (now) { pts += r.y; n5++; st.appendChild(el("span", "n", String(r.y))); } st.appendChild(el("span", "what", w || "")); st.appendChild(el("span", "of", T("site.day_n", { n: n }))); album.appendChild(st);
    });
    $("st-avg").textContent = LG.num(n5 ? Math.round(pts / n5) : 0); $("album-empty").hidden = days.length > 0;
  }

  /* ---------------- the picture friends get: never an answer ---------------- */
  var blob = null, url = "", layout = null;
  function shareUrl() { return window.location.href.split("#")[0].split("?")[0] + "?d=" + day + "&g=" + N.r.y; }
  function shareText() { return O.text(N.r) + " " + shareUrl(); }
  function picture() {
    var c = el("canvas"), x = c.getContext("2d"), D = '"Bricolage Grotesque", Figtree, sans-serif', F = 'Figtree, sans-serif', you = getComputedStyle(document.body).getPropertyValue("--you").trim() || "#3FE07A", fits = true, bg; c.width = 1080; c.height = 1350;
    bg = x.createLinearGradient(0, 0, 0, 1350); bg.addColorStop(0, "#080A15"); bg.addColorStop(.62, "#151C40"); bg.addColorStop(1, "#0A0D1C"); x.fillStyle = bg; x.fillRect(0, 0, 1080, 1350);
    function put(t, X, Y, w, size, floor, big, col, al, room, space) {
      x.textAlign = al || "left"; x.fillStyle = col;
      do { x.font = w + " " + size + "px " + (big ? D : F); if ("letterSpacing" in x) x.letterSpacing = (space || 0) * size + "px"; size -= 2; } while (x.measureText(t).width > room && size >= floor);
      if (x.measureText(t).width > room) fits = false; x.fillText(t, X, Y);
    }
    put(T("game." + G.key + ".name"), 72, 150, 800, 92, 44, true, "#F3F4FF", "left", 640, -.03); put(String(N.r.y), 1008, 182, 800, 170, 100, true, you, "right", 330, -.05);
    put(O.title(N.r), 72, 300, 800, 60, 30, true, "#F3F4FF", "left", 936, -.03); put(T("night.beat"), 72, 366, 600, 40, 28, false, "#A3A9CB", "left", 936);
    x.save(); O.art(x, N.r, { you: you, put: put }); x.restore();
    put(TO.address() || "logicers.com", 540, 1310, 700, 36, 24, false, "#A3A9CB", "center", 900); layout = { fits: fits }; return c;
  }
  function prepare() {
    function make() { try { picture().toBlob(function (b) { if (!b) return; blob = b; if (url) window.URL.revokeObjectURL(url); url = window.URL.createObjectURL(b); }, "image/png"); } catch (e) { blob = null; } }
    if (document.fonts && document.fonts.load) Promise.all(['800 60px "Bricolage Grotesque"', '600 40px "Figtree"', '700 36px "Figtree"'].map(function (f) { return document.fonts.load(f, "Kim? ığş"); })).then(make, make); else make();
  }
  $("share").addEventListener("click", function () {
    var file = O.id + "-day-" + day + ".png"; TO.count(O.id + "/share");
    TO.share({ blob: blob, filename: file, text: shareText() }).then(function (how) {
      if (how !== "fallback") return;
      var img = $("share-img"), save = $("share-save"); img.hidden = save.hidden = !url;
      if (url) { img.src = url; save.href = url; save.setAttribute("download", file); }
      $("share-copied").textContent = ""; TO.openDialog($("dlg-share"));
    });
  });
  $("share-copy").addEventListener("click", function () { TO.copyText(shareText()).then(function (ok) { $("share-copied").textContent = ok ? T("world.copied") : T("world.copy_failed", { url: shareUrl() }); }); });

  /* ---------------- the page ---------------- */
  document.addEventListener("visibilitychange", function () {                 // a new day while the page is open, never in the middle of a game
    if (document.visibilityState === "visible" && !practice && day === today && (N.at === "start" || N.at === "end" || !begun) && Math.max(1, TO.dayNumber(G.start)) !== today && (!window.location.search || embed)) window.location.reload();
  });
  var had = slot(TO.game(O.id))[day], notice = $("notice");
  if (!valid(had)) had = null;
  if (friend !== null && !had) { notice.textContent = T("else.friend", { n: friend }) + (practice ? " " + T("site.practice_notice") : ""); notice.hidden = false; TO.count(O.id + "/challenge-opened"); }
  else if (practice) { notice.textContent = T("site.practice_notice"); notice.hidden = false; }
  TO.wireDialogs(); TO.fixLocalLinks();
  function ready() { $("say").removeAttribute("aria-busy"); chip(); }
  function start(o) { phase("start"); over.textContent = T("site.day_n", { n: day }) + (practice ? T("site.practice_suffix") : ""); head.textContent = o && o.head || T("game." + G.key + ".name"); line.textContent = o && o.line || T("game." + G.key + ".pitch"); note.textContent = o && o.note || ""; go.textContent = T("site.play"); }

  /* the first hand on today's game, and its middle: counted once each, so that it can be seen where people leave (29 Dec 2026) */
  var begun = !!run(), marks = {};                    // a game going on after a reload has begun
  function mark(name) { if (practice || had || marks[name]) return; marks[name] = 1; TO.count(O.id + "/" + name); }
  N.begun = function (again) { if (!begun && !again) mark("started"); begun = true; }; N.half = function () { mark("half"); };

  var held = 0; N.hold = function () { held = Date.now(); }; N.soon = function () { return Date.now() - held < 380; };          // the button that comes up under the finger waits a moment
  N.G = G; N.T = T; N.LG = LG; N.TO = TO; N.$ = $; N.el = el; N.whole = whole; N.lang = LG.lang; N.today = today; N.day = day; N.practice = practice; N.friend = friend; N.had = had; N.embed = embed; N.still = still; N.app = app; N.r = had; N.at = "load";
  N.ease = ease; N.count = count; N.phase = phase; N.random = random; N.json = json; N.twice = twice; N.run = run; N.keep = keep; N.store = store; N.end = end; N.ready = ready; N.start = start; N.broken = broken;
  N.sharePicture = picture; N.layout = function () { return layout; }; N.shareText = shareText;
  return N;
};
