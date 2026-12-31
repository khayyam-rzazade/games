/* Logicers (first called Turns Out): the frame every game uses.
   The daily change, what is kept in the browser, streaks, sharing, dialogs, the list of games and the way onward.
   No login, no server, no tracking. */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     The free visitor counter (GoatCounter).
     To switch it on, put your GoatCounter code between the quotes,
     for example "turnsout" if your counter lives at turnsout.goatcounter.com.
     Empty quotes: nothing is counted and no outside service is contacted.
     ------------------------------------------------------------------ */
  var COUNTER = "khayyam";

  /* ------------------------------------------------------------------
     The second visitor counter, a double check on the first (16 Oct 2026, Khayyam: "goatcounter is ok but
     i want to have a double check"): Cloudflare Web Analytics. It counts page visits only (the plays stay
     GoatCounter's), sets no cookies and keeps nothing in the browser. It runs wherever GoatCounter runs, except
     on the pages that load no script from outside (data-count="pixel": the editor and the report form).
     Put the site's token from Cloudflare (Web Analytics, logicers.com) between the quotes.
     Empty quotes: Cloudflare is never contacted, and the privacy lines name GoatCounter only.
     ------------------------------------------------------------------ */
  var WEB_ANALYTICS = "44a4c8f907a04a778c876ab1eb1c9667";

  /* ------------------------------------------------------------------
     The address printed on every share picture, so that people who only
     get the picture know where to play.
     Empty quotes: the site's own web address is used.
     Once the site has its own domain, write it here, for example "turnsout.games".
     ------------------------------------------------------------------ */
  var ADDRESS = "logicers.com";

  /* ------------------------------------------------------------------
     "Tell Khayyam" (17 Oct 2026): the end-of-day card's three short questions go by Web3Forms (a free form service)
     to Logicers' inbox, logicers.world@gmail.com. Get the access key at web3forms.com (enter that address; the key
     is sent to it) and put it between the quotes. A key of this kind is meant to be public: it only lets a form
     send to that one inbox.
     Empty quotes: there is no "Tell Khayyam" (no hello at the bottom corner, no cell in the card), nothing is sent
     anywhere, and the privacy lines say nothing of it. The rest of the end-of-day card works without it.
     ------------------------------------------------------------------ */
  var FEEDBACK_KEY = "178c5d15-c4af-419e-8199-a5b233101978";

  /* The Reddit community the end-of-day card points to (16 Oct 2026). */
  var REDDIT = "https://www.reddit.com/r/Logicers/";
  var SELF = (document.currentScript && document.currentScript.src) || "";

  var KEY = "turnsout:v1";
  var LG = window.LG, T = LG ? LG.t : function (k) { return k; };   // the language layer (assets/js/lang.js): every word a player reads
  var EMBED = !!(LG && LG.embed);        // ?embed=1: the slim layout inside someone else's page (lang.js sets html.embed)
  var memory = null; // used when the browser will not let us store anything (private mode)

  function obj(v) { return (v && typeof v === "object" && !Array.isArray(v)) ? v : null; }
  function readAll() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) return obj(JSON.parse(raw)) || {};          // anything that is not a plain object counts as empty
    } catch (e) { /* fall through */ }
    return memory || {};
  }
  function writeAll(all) {
    memory = all;
    try { window.localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) { /* keep in memory only */ }
  }
  function blank() { return { results: {}, practice: {} }; }

  /* What one game has stored: { results: {day: {...}}, practice: {day: {...}} }.
     Damaged data (a number where a list of results should be, and the like) is treated as nothing played. */
  function game(id) {
    var all = readAll();
    var g = obj(obj(all.games) && all.games[id]) || blank();
    g.results = obj(g.results) || {};
    g.practice = obj(g.practice) || {};
    return g;
  }
  function update(id, change) {
    var all = readAll();
    all.games = obj(all.games) || {};
    var g = obj(all.games[id]) || blank();
    g.results = obj(g.results) || {};
    g.practice = obj(g.practice) || {};
    change(g);
    all.games[id] = g;
    var reached = milestones(all);      // returning players: see below
    writeAll(all);
    reached.forEach(count);
    return g;
  }

  /* ---- the daily change: day 1 is the start date, a new day begins at the player's own midnight ---- */
  function dayNumber(startISO, now) {
    var p = String(startISO || "").split("-");
    var d = now || new Date();
    var a = Date.UTC(+p[0], +p[1] - 1, +p[2]);
    var b = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    if (isNaN(a)) return 1;
    return Math.floor((b - a) / 86400000) + 1;
  }

  /* ---- streak: days played in a row. A bad guess never breaks it.
     Streak insurance (17 Oct 2026, Khayyam): one missed day never breaks it either. Two missed days in a row do.
     A streak counts the days played, so a forgiven day adds nothing. It is alive while the last day played was today,
     yesterday, or the day before (today is then still there to save it). ---- */
  function streak(results, today) {
    var days = Object.keys(results || {}).map(Number).filter(function (n) { return n >= 1 && n <= today; });
    var played = {};
    days.forEach(function (n) { played[n] = true; });
    var current = 0, n = today;
    if (!played[n]) n = played[n - 1] ? n - 1 : (played[n - 2] ? n - 2 : 0);
    while (n >= 1 && played[n]) {
      current++; n--;
      if (!played[n] && played[n - 1]) n--;           // one missed day is forgiven
    }
    var best = 0, run = 0;
    days.sort(function (x, y) { return x - y; }).forEach(function (d, i, arr) {
      run = (i > 0 && d - arr[i - 1] <= 2) ? run + 1 : 1;
      if (run > best) best = run;
    });
    return { current: current, best: Math.max(best, current), played: days.length };
  }

  /* ---- sharing ----
     On a phone or a tablet: the phone's own share sheet, which can also save the picture.
     On a computer (16 Oct 2026): the system's share menu there has no Save (Khayyam: "on mac safari i don't have
     save option, i can just share with apps"), so the frame shows its own small window instead, the same for every
     game: the picture, Save picture, Copy text, and the system's menu one tap away ("More ways"). A browser with no
     share menu at all is left as it was: the caller shows its own window ("fallback"). */
  function computer() {
    try { return !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches); } catch (e) { return false; }
  }
  function share(o) {
    var file = null;
    try {
      if (o.blob && typeof File === "function") file = new File([o.blob], o.filename || "turns-out.png", { type: "image/png" });
    } catch (e) { file = null; }
    var nav = window.navigator, ok = false;
    if (file && nav.canShare && nav.share) {
      try { ok = nav.canShare({ files: [file] }); } catch (e) { ok = false; }
    }
    if (!ok) return Promise.resolve("fallback");
    if (computer()) return saveSheet(o, file);
    return nav.share({ files: [file], text: o.text }).then(
      function () { return "shared"; },
      function (err) { return (err && err.name === "AbortError") ? "closed" : "fallback"; }
    );
  }

  /* the frame's own window, made once and reused; it answers "sheet", so the caller shows nothing more */
  var sheetUrl = null;
  function saveSheet(o, file) {
    var dlg = document.getElementById("to-save");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "to-save";
      dlg.className = "to-save";
      dlg.setAttribute("aria-labelledby", "to-save-h");
      dlg.innerHTML = '<div class="sheet">' +
        '<button class="chip round close" type="button" id="to-save-x" aria-label="' + esc(T("site.close")) + '">\u00d7</button>' +
        '<h2 id="to-save-h">' + esc(T("share.title")) + '</h2>' +
        '<p class="quiet">' + esc(T("share.lead")) + '</p>' +
        '<img class="shot" id="to-save-img" alt="' + esc(T("share.alt")) + '">' +
        '<div class="actions to-save-acts">' +
          '<a class="btn solid" id="to-save-pic" download="logicers.png">' + esc(T("share.save")) + '</a>' +
          '<button class="btn ghost" id="to-save-copy" type="button">' + esc(T("share.copy")) + '</button>' +
          '<button class="btn ghost" id="to-save-more" type="button">' + esc(T("share.more")) + '</button>' +
        '</div>' +
        '<p class="copied" id="to-save-note" role="status"></p>' +
        '</div>';
      document.body.appendChild(dlg);
      document.getElementById("to-save-x").addEventListener("click", function () { closeDialog(dlg); });
      dlg.addEventListener("close", function () {
        if (sheetUrl) { try { window.URL.revokeObjectURL(sheetUrl); } catch (e) { /* nothing to free */ } sheetUrl = null; }
      });
    }
    if (sheetUrl) { try { window.URL.revokeObjectURL(sheetUrl); } catch (e) { /* nothing to free */ } }
    sheetUrl = window.URL.createObjectURL(o.blob);
    var img = document.getElementById("to-save-img"), pic = document.getElementById("to-save-pic"), note = document.getElementById("to-save-note");
    img.src = sheetUrl;
    pic.href = sheetUrl;
    pic.setAttribute("download", o.filename || "logicers.png");
    note.textContent = "";
    var copy = document.getElementById("to-save-copy"), more = document.getElementById("to-save-more");
    copy.hidden = !o.text;
    more.hidden = !file;                                   // no system menu here (the end of the day's own picture): no "More ways"
    copy.onclick = function () {
      copyText(o.text || "").then(function (done) {
        note.textContent = done ? T("share.copied") : T("share.copy_failed");
      });
    };
    pic.onclick = function () { note.textContent = T("share.saved"); };
    more.onclick = function () {
      window.navigator.share({ files: [file], text: o.text }).then(function () { closeDialog(dlg); }, function () { /* closed: the window stays */ });
    };
    openDialog(dlg);
    return Promise.resolve("sheet");
  }

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function copyText(text) {
    if (window.navigator.clipboard && window.navigator.clipboard.writeText) {
      return window.navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      var t = document.createElement("textarea");
      t.value = text;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(t);
      return ok;
    } catch (e) { return false; }
  }

  /* ---- dialogs ---- */
  function openDialog(el) {
    if (!el) return;
    if (typeof el.showModal === "function") { if (!el.open) el.showModal(); }
    else el.setAttribute("open", "");
  }
  function closeDialog(el) {
    if (!el) return;
    if (typeof el.close === "function") { if (el.open) el.close(); }
    else el.removeAttribute("open");
  }
  function wireDialogs() {
    document.addEventListener("click", function (e) {
      var opener = e.target.closest ? e.target.closest("[data-open]") : null;
      if (opener) { openDialog(document.getElementById(opener.getAttribute("data-open"))); return; }
      var closer = e.target.closest ? e.target.closest("[data-close]") : null;
      if (closer) { closeDialog(closer.closest("dialog")); return; }
      /* a tap on the dark area around it; not on a dialog marked data-stay (the editor's keep screen, which
         closes only once the edit link is kept somewhere) */
      if (e.target && e.target.nodeName === "DIALOG" && !e.target.hasAttribute("data-stay")) closeDialog(e.target);
    });
  }

  /* ---- one little figure, as SVG. The shape lives once in the page as <symbol id="p">. ---- */
  var SVGNS = "http://www.w3.org/2000/svg";
  function figure() {
    var s = document.createElementNS(SVGNS, "svg");
    s.setAttribute("class", "fig");
    s.setAttribute("viewBox", "0 0 20 22");
    s.setAttribute("aria-hidden", "true");
    var u = document.createElementNS(SVGNS, "use");
    u.setAttribute("href", "#p");
    s.appendChild(u);
    return s;
  }

  /* The colour of each topic. Yellow is kept for one meaning only: the part you got wrong. */
  var COLOURS = {
    blue: "#1f3a7a",
    teal: "#0e5f63",
    red: "#a8322b",
    violet: "#4c3a8f",
    green: "#1c6b47",
    magenta: "#8f2a5f"
  };
  function colour(name) { return COLOURS[name] || COLOURS.blue; }

  /* On a web server "games/" opens "games/index.html" by itself. Opened from a folder it does not,
     so there we add the file name. */
  var LOCAL = window.location.protocol === "file:";
  function here(href) {
    if (!LOCAL) return href;
    var parts = String(href).split(/(?=[?#])/);
    if (parts[0] === "" || parts[0].slice(-1) === "/") parts[0] += "index.html";
    return parts.join("");
  }
  function fixLocalLinks() {
    if (!LOCAL) return;
    Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function (a) {
      var h = a.getAttribute("href");
      if (/^(https?:|mailto:|#|blob:)/.test(h)) return;
      a.setAttribute("href", here(h));
    });
  }

  /* ---- where to play: "name.github.io/turns-out" or, later, the site's own domain ---- */
  function address() {
    if (ADDRESS) return ADDRESS;
    if (!/^https?:/.test(SELF)) return "";       // opened from a folder: there is no web address yet
    return SELF.replace(/^https?:\/\//, "").replace(/assets\/js\/turnsout\.js.*$/, "").replace(/\/$/, "").replace(/^www\./, "");
  }

  /* ---- counting visits and plays, without cookies and without identifying anyone ---- */
  var waiting = [];
  function counterOn() {              // not from a folder and not on a test server on this computer
    return !!COUNTER && window.location.protocol !== "file:" && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
  }
  /* The pages where people type what is theirs (the editor of a game people build, the report form: a game's
     words, an email, an edit link in the address) load no script from outside (15 Oct 2026). There, marked
     <html data-count="pixel">, each visit and each event goes to GoatCounter as a small picture, with what its
     count.js itself sends (the path, the title, the page before, the screen size) and nothing of the page:
     never what is typed, never the part of the address after "#" or "?". Their CSP lets only the site's own
     scripts run. As with count.js, a browser where skipgc is set (GoatCounter's way to leave out one's own
     visits) is not counted. */
  function pixelMode() { return document.documentElement.getAttribute("data-count") === "pixel"; }
  var pixels = [];
  function pixel(path, title, ev) {
    try {
      if (window.localStorage && window.localStorage.getItem("skipgc") === "t") return;
    } catch (e) { /* no storage: counted as usual */ }
    try {
      var sc = window.screen || {};
      var q = "p=" + encodeURIComponent(path) + "&t=" + encodeURIComponent(title || path) + "&e=" + (ev ? "true" : "false") +
              "&r=" + encodeURIComponent(String(document.referrer || "").replace(/[?#].*$/, "")) +
              "&s=" + encodeURIComponent([sc.width || 0, sc.height || 0, window.devicePixelRatio || 1].join(",")) +
              (window.navigator.webdriver ? "&b=153" : "") + "&rnd=" + Math.random().toString(36).slice(2);
      var img = new Image();           // the browser sends it the site's name only (no path, never the "#" part)
      pixels.push(img);                // held until it has gone, so the browser never drops it half-way
      img.onload = img.onerror = function () { var i = pixels.indexOf(img); if (i >= 0) pixels.splice(i, 1); };
      img.src = "https://" + COUNTER + ".goatcounter.com/count?" + q;
    } catch (e) { /* counting must never break a page */ }
  }
  function count(name) {              // an event, for example "100-of-us/played/day-7"
    if (!counterOn()) return;
    if (pixelMode()) { pixel(name, name, true); return; }
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: name, title: name, event: true });
      } else {
        waiting.push(name);
      }
    } catch (e) { /* counting must never break a game */ }
  }
  function startCounter() {
    if (!counterOn()) return;
    if (pixelMode()) {                  // the visit itself, once the page has its title
      var visit = function () { pixel(window.location.pathname || "/", document.title, false); };
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", visit); else visit();
      return;
    }
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + COUNTER + ".goatcounter.com/count");
    s.onload = function () { var q = waiting; waiting = []; q.forEach(count); };
    document.head.appendChild(s);
    if (secondOn()) {                   // Cloudflare's own snippet, exactly as its dashboard gives it (16 Oct 2026)
      try {
        var c = document.createElement("script");
        c.type = "module";
        c.src = "https://static.cloudflareinsights.com/beacon.min.js";
        c.setAttribute("data-cf-beacon", JSON.stringify({ token: WEB_ANALYTICS }));
        document.head.appendChild(c);
      } catch (e) { /* counting must never break a page */ }
    }
  }
  function secondOn() { return counterOn() && !pixelMode() && /^[0-9a-f]{32}$/.test(WEB_ANALYTICS); }
  /* What the pages say about privacy must match what the site does. The world's counts (16 Oct 2026) add their
     own sentence to these lines, from assets/js/world.js, on the pages that send (as Rooms add theirs). */
  /* the end-of-day card's form, said where the privacy lines are, only on the pages that have it (the daily games' pages) */
  function feedbackNote(kind) {
    if (!feedbackKey() || (kind !== "long" && kind !== "short")) return "";
    return " " + T("priv.feedback");
  }
  /* the daily reminder (18 Oct 2026): said where the privacy lines are, on the pages that offer it */
  function reminderNote(kind) {
    if (!pushKey() || (kind !== "long" && kind !== "short")) return "";
    return " " + T("priv.reminder");
  }
  function privacyNotes() {
    if (!counterOn()) return;
    var VP = T(secondOn() ? "priv.counted_vp2" : "priv.counted_vp");
    var V = T(secondOn() ? "priv.counted_v2" : "priv.counted_v");
    Array.prototype.forEach.call(document.querySelectorAll("[data-privacy]"), function (el) {
      var kind = el.getAttribute("data-privacy");
      el.textContent = (kind === "short"
        ? T("priv.short")
        : kind === "group"
        ? T("priv.group") + " " + VP
        : kind === "names"
        ? T("priv.names") + " " + VP
        : kind === "duel"
        ? T("priv.duel") + " " + V
        : kind === "rooms"
        ? T("priv.rooms") + " " + V
        : kind === "live"
        ? T("priv.live") + " " + VP
        : kind === "live-all"
        ? T("priv.live_all") + " " + VP
        : kind === "table"
        ? T("priv.table") + " " + VP
        : kind === "world"
        ? T("priv.world") + " " + V
        : T("priv.long") + " " + VP) + feedbackNote(kind) + reminderNote(kind);
    });
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* ------------------------------------------------------------------
     The games of the site, in the order of the shelf: the newest game first, then the others in the
     order they arrived (100 of Us, Your Call, ...). One list for the home page and for the way onward
     at the end of every game. The way onward goes round this list, so which game stands first does not
     change which game comes next.
     "start" repeats day 1 from each game's own file, because a game's page loads only its own file.
     The browser checks compare the two (r/site-workshop/checks/t_onward.py).
     "done" says whether a stored result is a finished game, "says" puts it into a few words.
     To add a game: add it here, give it a colour in logicers.css and a tile in r/site-workshop/build_home.py.
     Same Street was taken off this list on 9 Oct 2026 on Khayyam's word, after bad feedback. Its page,
     its puzzles and its photos are untouched and logicers.com/same-street/ still works for anyone with
     a link or coming from Listdle or Alldle; it is simply no longer one of the daily games, so it is
     not on the shelf, not in the Today card, not in the streak, not in the way onward and not in a
     duel. Putting it back is this one entry.
     ------------------------------------------------------------------ */
  function num(v) { return typeof v === "number" && isFinite(v); }
  function whole(v) { return num(v) && Math.round(v) === v; }
  /* the words a stored result carries (t) are the language it was played in (l, from 30 Oct 2026): in another language they are left out rather than shown in the wrong one */
  function words(r) { return !r.l || !LG || r.l === LG.lang ? r.t : ""; }
  var GAMES = [
    { id: "who-else", key: "else", name: T("game.else.name"), href: "who-else/", start: "2026-12-26",
      pitch: T("game.else.pitch"),
      score: function (r) { return r.y; }, wins: "high",
      ok: function (v) { return whole(v) && v >= 0 && v <= 100; },
      done: function (r) { return !!r && whole(r.y) && r.y >= 0 && r.y <= 100 && Array.isArray(r.a); },
      tier: function (r) { return r.y >= 80 ? 3 : r.y >= 60 ? 2 : r.y >= 35 ? 1 : 0; },
      stampWords: elseWords(), noStamp: true, pts: true,      /* its last screen says the points in big letters: no stamp on the page, its words only on the card */
      says: function (r) { return T("else.says", { n: r.y }); } },
    { id: "paint-the-map", key: "paint", name: T("game.paint.name"), href: "paint-the-map/", start: "2026-12-27",
      pitch: T("game.paint.pitch"),
      score: function (r) { return r.y; }, wins: "high",
      ok: function (v) { return whole(v) && v >= 0 && v <= 100; },
      done: function (r) { return !!r && whole(r.y) && r.y >= 0 && r.y <= 100 && typeof r.c === "string"; },
      tier: function (r) { return r.y >= 97 ? 3 : r.y >= 80 ? 2 : r.y >= 50 ? 1 : 0; }, stampWords: nightWords(), noStamp: true, pts: true,
      says: function (r) { return T("else.says", { n: r.y }); } },
    { id: "night-owls", key: "owls", name: T("game.owls.name"), href: "night-owls/", start: "2026-12-27",
      pitch: T("game.owls.pitch"),
      score: function (r) { return r.y; }, wins: "high",
      ok: function (v) { return whole(v) && v >= 0 && v <= 100; },
      done: function (r) { return !!r && whole(r.y) && r.y >= 0 && r.y <= 100 && num(r.n); },
      tier: function (r) { return r.y >= 80 ? 3 : r.y >= 60 ? 2 : r.y >= 35 ? 1 : 0; }, stampWords: nightWords(), noStamp: true, pts: true,
      says: function (r) { return T("else.says", { n: r.y }); } },
    { id: "100-of-us", key: "hundred", name: T("game.hundred.name"), href: "100-of-us/", start: "2026-10-03",      /* three questions a day since 31 Dec 2026 (five on 28 to 30 Dec): { y: 0 to 100, q, g, p }; before, one: { g, a } */
      pitch: T("game.hundred.pitch"),
      score: function (r) { return Array.isArray(r.p) ? 100 - r.y : Math.abs(r.g - r.a); }, wins: "low",
      ok: function (v) { return whole(v) && v >= 0 && v <= 100; },
      done: function (r) { return !!r && (Array.isArray(r.p) ? whole(r.y) && r.y >= 0 && r.y <= 100 : num(r.g) && num(r.a)); },
      tier: function (r) { if (Array.isArray(r.p)) return r.y >= 80 ? 3 : r.y >= 60 ? 2 : r.y >= 35 ? 1 : 0; var a = Math.abs(r.g - r.a); return a === 0 ? 3 : a <= 3 ? 2 : a <= 8 ? 1 : 0; },
      stampWords: nightWords(), noStamp: true, pts: true,
      says: function (r) { if (Array.isArray(r.p)) return T("else.says", { n: r.y }); var gap = Math.abs(r.g - r.a); return gap === 0 ? T("says.spot_on") : T("says.off_by", { n: gap }); } },
    { id: "the-club", key: "club", name: T("game.club.name"), href: "the-club/", start: "2026-10-04",
      pitch: T("game.club.pitch"),
      score: function (r) { return r.r; }, wins: "high",
      ok: function (v) { return whole(v) && v >= 0 && v <= 5; },
      done: function (r) { return !!r && Array.isArray(r.c) && r.c.length === 5 && num(r.r) && r.r >= 0 && r.r <= 5; },
      tier: function (r) { return r.r >= 5 ? 3 : r.r === 4 ? 2 : r.r === 3 ? 1 : 0; },
      says: function (r) { return T("says.n_of_5", { n: r.r }); } },
    { id: "long-lost-cousin", key: "cousin", name: T("game.cousin.name"), href: "long-lost-cousin/", start: "2026-10-04",
      pitch: T("game.cousin.pitch"),
      score: function (r) { return r.r; }, wins: "low",
      ok: function (v) { return whole(v) && v >= 0 && v <= 2; },
      done: function (r) { return !!r && num(r.c); },
      tuckMax: 0.5,      /* the stamp may rest on the foot of the tree, which carries no words */
      tier: function (r) { return r.r === 0 ? 3 : r.r === 1 ? 2 : 0; },
      stampWords: { 3: T("stamp.found_it") },
      says: function (r) { return r.r === 0 ? T("says.found_it") : r.r === 1 ? T("says.one_branch") : T("says.two_branches"); } },
    { id: "your-call", key: "call", name: T("game.call.name"), href: "your-call/", start: "2026-10-03",
      pitch: T("game.call.pitch"),
      score: function (r) { return r.c === r.r ? 1 : 0; }, wins: "match",
      ok: function (v) { return v === 0 || v === 1; },
      done: function (r) { return !!r && num(r.c); },
      tier: function (r) { return r.c === r.r ? 3 : 0; },
      stampWords: { 3: T("stamp.same_call") }, tuck: false,      /* the stamp may never cover a choice's words */
      says: function (r) { return r.c === r.r ? T("says.same_call") : T("says.different_call"); } },
    { id: "like-a-local", key: "local", name: T("game.local.name"), href: "like-a-local/", start: "2026-12-27",
      pitch: T("game.local.pitch"),
      score: function (r) { return r.y; }, wins: "high",
      ok: function (v) { return whole(v) && v >= 0 && v <= 100; },
      done: function (r) { return !!r && whole(r.y) && r.y >= 0 && r.y <= 100 && Array.isArray(r.a); },
      tier: function (r) { return r.y >= 70 ? 3 : r.y >= 45 ? 2 : r.y >= 25 ? 1 : 0; }, stampWords: nightWords(), noStamp: true, pts: true,
      says: function (r) { return T("else.says", { n: r.y }); } },
    { id: "years-apart", key: "apart", name: T("game.apart.name"), href: "years-apart/", start: "2026-10-05",      /* five events a day since 28 Dec 2026: { y: 0 to 100, e, g, p, l }; before, one: { g, a, y years off } */
      pitch: T("game.apart.pitch"),
      score: function (r) { return Array.isArray(r.p) ? 100 - r.y : r.y; }, wins: "low",
      ok: function (v) { return num(v) && v >= 0 && v <= 9999999; },
      done: function (r) { return !!r && (Array.isArray(r.p) ? whole(r.y) && r.y >= 0 && r.y <= 100 : num(r.g) && num(r.a) && num(r.y) && r.g >= 0 && r.g <= 1000 && r.y >= 0); },
      tier: function (r) { if (Array.isArray(r.p)) return r.y >= 80 ? 3 : r.y >= 60 ? 2 : r.y >= 35 ? 1 : 0; var a = Math.abs(r.g - r.a); return a <= 5 ? 3 : a <= 40 ? 2 : a <= 120 ? 1 : 0; },
      stampWords: nightWords(), noStamp: true, pts: true,
      says: function (r) { if (Array.isArray(r.p)) return T("else.says", { n: r.y }); return Math.abs(r.g - r.a) <= 5 ? T("says.spot_on") : r.y < 1 ? T("says.under_a_year") : T.n(Math.round(r.y), "says.off_by_years", { n: commas(r.y) }); } }
  ];
  function nightWords() { return { 0: T("night.st_0"), 1: T("night.st_1"), 2: T("night.st_2"), 3: T("night.st_3") }; }
  function elseWords() { return { 0: T("else.st_0"), 1: T("else.st_1"), 2: T("else.st_2"), 3: T("else.st_3") }; }
  /* Off the list since 26 Dec 2026 (Khayyam: a new game takes the place of the weakest): Who Gets What. Its page works for anyone with a link, and the days played there still
     count in the site's streak and are shown where they were; nothing else reads this list. */
  var RETIRED = [
    /* and since 28 Dec 2026 Same Energy, Every Beat and Out of 24 (Khayyam: no great fit); Paint the Map, Night Owls and Like a Local came in their place */
    { id: "same-energy", key: "energy", name: T("game.energy.name"), href: "same-energy/", start: "2026-10-10",
      pitch: T("game.energy.pitch"),
      score: function (r) { return r.y; }, wins: "low",
      ok: function (v) { return whole(v) && Math.abs(v) <= 120; },
      done: function (r) { return !!r && num(r.g) && r.g >= 0 && r.g <= 60 && num(r.y) && typeof r.t === "string"; },
      tier: function (r) { var a = Math.abs(r.y); return a === 0 ? 3 : a <= 2 ? 2 : a <= 4 ? 1 : 0; },
      says: function (r) { return words(r); } },
    { id: "every-beat", key: "every", name: T("game.every.name"), href: "every-beat/", start: "2026-10-09",
      pitch: T("game.every.pitch"),
      score: function (r) { return r.y; }, wins: "low",
      ok: function (v) { return whole(v) && (v === 0 || Math.abs(v) >= 11) && Math.abs(v) <= 20000; },
      done: function (r) { return !!r && num(r.g) && r.g >= 1 && r.g <= 2000 && num(r.y) && typeof r.t === "string"; },
      tier: function (r) { var a = Math.abs(r.y); return a === 0 ? 3 : a <= 13 ? 2 : a <= 20 ? 1 : 0; },
      says: function (r) { return words(r); } },
    { id: "out-of-24", key: "o24", name: T("game.o24.name"), href: "out-of-24/", start: "2026-10-09",
      pitch: T("game.o24.pitch"),
      score: function (r) { return r.y; }, wins: "low",
      ok: function (v) { return whole(v) && (v === 0 || Math.abs(v) > 15) && Math.abs(v) <= 1440; },
      done: function (r) { return !!r && num(r.g) && r.g >= 0 && r.g <= 1440 && num(r.y) && typeof r.t === "string"; },
      tier: function (r) { var a = Math.abs(r.y); return a === 0 ? 3 : a <= 45 ? 2 : a <= 120 ? 1 : 0; },
      says: function (r) { return words(r); } },
    { id: "who-gets-what", key: "gets", name: T("game.gets.name"), href: "who-gets-what/", start: "2026-10-08",
      pitch: T("game.gets.pitch"),
      score: function (r) { return r.y; }, wins: "low",
      ok: function (v) { return whole(v) && v >= 0 && v <= 9999999; },
      done: function (r) { return !!r && Array.isArray(r.g) && r.g.length >= 3 && r.g.length <= 4 && num(r.y) && r.y >= 0 && typeof r.t === "string"; },
      tier: function (r) { return r.y <= 15 ? 3 : r.y <= 50 ? 2 : r.y <= 120 ? 1 : 0; },
      says: function (r) { return words(r); } }
  ];
  var EVER = GAMES.concat(RETIRED);
  function commas(n) { return LG ? LG.num(Math.round(n)) : String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  /* The games' names and lines in the language the page has just started to speak (29 Oct 2026): LG.speak, when
     Logicers Live plays a made game in its own language, calls this, so the way on to today's games reads in it. */
  function relabel() {
    EVER.forEach(function (g) {
      g.name = T("game." + g.key + ".name");
      g.pitch = T("game." + g.key + ".pitch");
      if (g.id === "your-call") g.stampWords = { 3: T("stamp.same_call") };
      if (g.id === "long-lost-cousin") g.stampWords = { 3: T("stamp.found_it") };
      if (g.id === "who-else") g.stampWords = elseWords(); else if (g.pts) g.stampWords = nightWords();
    });
  }

  /* ------------------------------------------------------------------
     The games for groups ("Pass the phone" on the home page): one phone, a group of players, any time and as
     often as they like. In the order of their row: the newest first, then the others in the order they arrived
     (since the night of 6 to 7 Oct 2026: Twin or Trap, One of 193, Still In, So-Called Expert, Beat the Phone). They are not daily: no day number, no streak, no album. Nothing they store counts in the
     Today card, the streak of the site, the way onward or the returning-player events, which all read GAMES only.
     Their own records (a table's best result or journey, the countries, rules, cards, stops and words it had lately) are kept
     apart, under "groups". Since 6 Oct 2026 the players' names, the wins and a game going on are never stored: every
     opening of a game's page starts afresh.
     To add one: add it here and to GROUP in r/site-workshop/build_home.py, and give it a colour in logicers.css.
     ------------------------------------------------------------------ */
  var GROUP = [
    { id: "twin-or-trap", key: "twin", name: T("group.twin.name"), href: "twin-or-trap/", players: T("group.players_2"), pitch: T("group.twin.pitch") },
    { id: "one-of-193", key: "o193", name: T("group.o193.name"), href: "one-of-193/", players: T("group.players_2"), pitch: T("group.o193.pitch") },
    { id: "still-in", key: "still", name: T("group.still.name"), href: "still-in/", players: T("group.players_2"), pitch: T("group.still.pitch") },
    { id: "so-called-expert", key: "expert", name: T("group.expert.name"), href: "so-called-expert/", players: T("group.players_3"), pitch: T("group.expert.pitch") },
    { id: "beat-the-phone", key: "beat", name: T("group.beat.name"), href: "beat-the-phone/", players: T("group.players_2"), pitch: T("group.beat.pitch") }
  ];
  function group(id) {
    var all = readAll();
    return obj(obj(all.groups) && all.groups[id]) || {};
  }
  function groupUpdate(id, change) {
    var all = readAll();
    all.groups = obj(all.groups) || {};
    var g = obj(all.groups[id]) || {};
    change(g);
    all.groups[id] = g;
    writeAll(all);                        // no milestones here: a group game is not a daily play
    return g;
  }
  /* ------------------------------------------------------------------
     Who Was Closer (the duel): what one phone has merged from the links it has opened.
     It lives beside "games" and "groups", never inside them, so a duel can never touch a
     streak, an album, the Today card or the returning-player events, which all read "games" only.
       duels: { me: "copper-llama",
                days: { "20261009": { p: [ { n: "ana-otter", s: { hundred: 3, club: 4 } } ] } } }
     Only the last few dates are kept, so it never grows. Nothing about a friend is kept but the
     nickname they chose themselves and the scores their link carried.
     ------------------------------------------------------------------ */
  var DUEL_DAYS = 3;                       // how many dates are remembered
  function duels() {
    var all = readAll();
    var d = obj(all.duels) || {};
    d.days = obj(d.days) || {};
    if (typeof d.me !== "string") d.me = "";
    return d;
  }
  function duelsUpdate(change) {
    var all = readAll();
    all.duels = obj(all.duels) || {};
    var d = all.duels;
    d.days = obj(d.days) || {};
    if (typeof d.me !== "string") d.me = "";
    change(d);
    var keys = Object.keys(d.days).sort();                  // dates sort as text, so the newest are last
    while (keys.length > DUEL_DAYS) delete d.days[keys.shift()];
    writeAll(all);
    return d;
  }

  /* ------------------------------------------------------------------
     Rooms: which rooms this browser is in, its own random token, and what still waits to be sent.
     It lives beside "games", "groups" and "duels", never inside them, so a room can never touch a
     streak, an album, the Today card or the returning-player events, which all read "games" only.
       rooms: { tok: "4f...", list: [ { code: "...", label: "Ana's room" } ], out: { "20261012": ["code"] } }
     The token stands for this browser on the room's own server; the name shown at the table is the
     one the duel's window asked for. A browser in no room has nothing here and sends nothing anywhere.
     ------------------------------------------------------------------ */
  function roomsStore() {
    var all = readAll();
    var r = obj(all.rooms) || {};
    if (typeof r.tok !== "string") r.tok = "";
    r.list = Array.isArray(r.list) ? r.list : [];
    r.out = obj(r.out) || {};
    return r;
  }
  function roomsUpdate(change) {
    var all = readAll();
    all.rooms = obj(all.rooms) || {};
    var r = all.rooms;
    if (typeof r.tok !== "string") r.tok = "";
    r.list = Array.isArray(r.list) ? r.list : [];
    r.out = obj(r.out) || {};
    change(r);
    writeAll(all);
    return r;
  }

  /* ------------------------------------------------------------------
     The world's counts (16 Oct 2026, assets/js/world.js): which of today's finished games this browser has
     already added to the world's counts (and which of those the server counted), and whether its player has
     chosen to leave them out.
       world: { off: false, sent: { "20261016": ["hundred", "club"] }, got: { "20261016": ["hundred", "club"] } }
     It lives beside "games", "groups", "duels" and "rooms", never inside them, so it can never touch a streak,
     an album, the Today card or the returning-player events. Only the last two dates are kept.
     ------------------------------------------------------------------ */
  function worldStore() {
    var all = readAll();
    var w = obj(all.world) || {};
    w.off = w.off === true;
    w.sent = obj(w.sent) || {};
    return w;
  }
  function worldUpdate(change) {
    var all = readAll();
    all.world = obj(all.world) || {};
    var w = all.world;
    w.off = w.off === true;
    w.sent = obj(w.sent) || {};
    change(w);
    writeAll(all);
    return w;
  }

  /* Every game counts its days from its own start date, so "today" is worked out for each game on its own. */
  function todayOf(G) { return Math.max(1, dayNumber(G.start)); }

  /* ---- returning players, counted without identifying anyone ----
     Each time a game stores something, the frame looks at the calendar days on which this browser finished
     at least one game (practice does not count). The first time a milestone is reached it sends one event,
     once per browser, and notes it under "sent" in the stored data so that it is never sent again:
       players/new                 finished a first game
       players/2-days              finished games on 2 different days
       players/7-days              ... on 7 different days
       players/2-days-in-a-row     played yesterday and today
       players/7-days-in-a-row     played 7 days in a row, up to today
     Together they show how many come back the next day and within a week. */
  var MILESTONES = [["players/new", 1, 0], ["players/2-days", 2, 0], ["players/7-days", 7, 0],
                    ["players/2-days-in-a-row", 0, 2], ["players/7-days-in-a-row", 0, 7]];
  function calendarDay(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
  function milestones(all) {
    try {
      var today = calendarDay(new Date()), on = {}, days = 0, run = 0;
      EVER.forEach(function (G) {
        var res = obj(obj(obj(all.games) && all.games[G.id]) && all.games[G.id].results);
        if (!res) return;
        var p = String(G.start).split("-"), first = Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
        Object.keys(res).forEach(function (k) {
          var n = Number(k), d = first + n - 1;
          if (n >= 1 && Math.floor(n) === n && d <= today && G.done(res[k]) && !on[d]) { on[d] = true; days++; }
        });
      });
      for (var d = today; on[d]; d--) run++;
      var sent = obj(all.sent) || {}, reached = [];
      MILESTONES.forEach(function (m) {
        if (!sent[m[0]] && days >= m[1] && run >= m[2] && days > 0) { sent[m[0]] = 1; reached.push(m[0]); }
      });
      all.sent = sent;
      return reached;
    } catch (e) { return []; }            // counting must never break a game
  }
  function playedToday(G) {
    try { return !!G.done(game(G.id).results[todayOf(G)]); } catch (e) { return false; }
  }

  /* ------------------------------------------------------------------
     The result stamp (11 Oct 2026, Khayyam: "stamp idea is great!!!!"). At every reveal of a daily
     game a big white stamp lands just above the game's own verdict, in the game's own colour: one
     of four words, so a result can be seen at a glance and a miss still earns something. Each game
     says how good a result is with its own "tier" in GAMES (3 spot on, 2 so close, 1 not far,
     0 now you know); the frame draws the stamp, so no game script changed. It is never red or
     green (yellow already means the part you got wrong, and Same Energy's guardrails forbid
     judging colours), and a miss is a light bulb, never an X: the site promises one true thing
     every time, and a miss is exactly when the fact lands. Tapping it scrolls to the full results.
     ------------------------------------------------------------------ */
  var STAMP_ICONS = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4.5 9.5c2.5-2.4 5-2.4 7.5 0s5 2.4 7.5 0M4.5 15.5c2.5-2.4 5-2.4 7.5 0s5 2.4 7.5 0"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.6 4.6L19 7.6"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/></svg>'
  ];
  var STAMP_WORDS = [T("stamp.learn"), T("stamp.near"), T("stamp.close"), T("stamp.spot")];
  var stampResize = false;
  function stampFor(G, r) {
    if (!G || typeof G.tier !== "function" || !G.done(r)) return null;
    var t = G.tier(r);
    if (!(t >= 0 && t <= 3)) return null;
    var words = (G.stampWords && G.stampWords[t]) || STAMP_WORDS[t];
    return { tier: t, words: words, kind: ["learn", "near", "close", "spot"][t] };
  }
  function stamp(o) {
    var old = document.getElementById("vstamp");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var G = null;
    EVER.forEach(function (x) { if (x.id === o.game) G = x; });
    var verdict = document.getElementById("verdict");
    if (!G || G.noStamp || !verdict || !verdict.parentNode || !num(o.day)) return null;
    var r = null;
    try { var g = game(G.id); r = (o.practice ? g.practice : g.results)[o.day]; } catch (e) { r = null; }
    var st = stampFor(G, r);
    if (!st) return null;
    var row = el("div", "vstamp-row");
    row.id = "vstamp";
    row.setAttribute("data-tier", String(st.tier));
    var b = el("button", "vstamp vstamp-" + st.kind);
    b.type = "button";
    b.setAttribute("aria-label", st.words + " " + T("stamp.aria_tail"));
    var i = el("i", "vstamp-icon");
    i.innerHTML = STAMP_ICONS[st.tier];
    b.appendChild(i);
    var t = el("span", "vstamp-text");
    t.appendChild(el("span", "vstamp-word", st.words));
    t.appendChild(el("span", "vstamp-note", T("stamp.note")));
    b.appendChild(t);
    b.addEventListener("click", function () {
      var after = document.getElementById("after");
      if (!after) return;
      try { after.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" }); }
      catch (e) { after.scrollIntoView(); }
    });
    row.appendChild(b);
    verdict.parentNode.insertBefore(row, verdict);
    /* Every game was laid out so that its whole result fits on the screen, above the bar to the next
       game, on the smallest phone. The stamp must not undo that: where the room is short, it tucks up
       into its own top margin (never over anything of the picture above),
       and if that is still not enough it takes its smaller size; on the very smallest phones the last
       line of the verdict may then sit under the bar, which steps aside once the reader scrolls. Measured, not guessed, because each game's picture
       ends differently. */
    function lowest() {
      var low = 0;
      [verdict].concat(Array.prototype.slice.call(verdict.querySelectorAll("*"))).forEach(function (x) {
        var r = x.getBoundingClientRect();
        if (r.height) low = Math.max(low, r.bottom + window.scrollY);
      });
      return low;
    }
    function fit() {
      row.style.marginTop = "";
      row.classList.remove("tight");
      if (EMBED) return;                       // no bar to the next game in a frame, and the frame's height is not the screen's
      var room = window.innerHeight - 76;                     // the bar to the next game and its shadow: the last 76 pixels (as t_energy.py measures)
      var over = lowest() - room;
      if (over <= 0) return;
      if (G.tuck === false) { row.classList.add("tight"); row.style.marginTop = "12px"; return; }
      var base = parseFloat(window.getComputedStyle(row).marginTop) || 0;
      var tuck = Math.min(over, base + Math.round(row.offsetHeight * (G.tuckMax || 0)));
      row.style.marginTop = (base - tuck) + "px";
      if (lowest() - room > 0) {
        row.classList.add("tight");
        over = lowest() - room + tuck;
        tuck = Math.max(0, Math.min(over, base + Math.round(row.offsetHeight * (G.tuckMax || 0))));
        row.style.marginTop = (base - tuck) + "px";
      }
    }
    /* Several games fit themselves to the screen when it changes size (Same Energy, Out of 24 and others
       take their own smaller steps), and they last did so before the stamp existed: one resize event lets
       each game make its own room for it, in its own way, before the stamp measures what is left. */
    function refit() {
      if (!row.parentNode) return;
      try { window.dispatchEvent(new Event("resize")); } catch (e) { /* an old browser: the stamp still fits itself */ }
      fit();
    }
    refit();
    /* again once the reveal has settled: several games slide their real answer in over a second, and a
       measure taken mid-slide would tuck the stamp over words that end up with room to spare */
    [450, 1300].forEach(function (ms) { window.setTimeout(refit, ms); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (row.parentNode) fit(); }, function () {});
    if (!stampResize) {
      stampResize = true;
      window.addEventListener("resize", function () { var r = document.getElementById("vstamp"); if (r && r.__fit) r.__fit(); });
    }
    row.__fit = fit;
    if (!reducedMotion()) {
      b.classList.add("thud");
      window.setTimeout(function () { b.classList.remove("thud"); }, 700);
    }
    document.body.classList.add("stamped");
    return row;
  }

  /* ------------------------------------------------------------------
     The way onward. A game calls TO.onward({ game, day, today, practice }) when its answer is shown.
     1. A block at the very end of the page, after the story, the sources and the Share button:
        how many of today's games are played, a big button to the next game not yet played today,
        and a link back to all games.
     2. On screens where that block is below the fold, a slim bar at the bottom edge: "Next: ..." and
        a quiet "Stay and read" that puts it away. It hides for good once the block has come into view,
        and it steps aside while the Share button would lie under it.
     Nothing pops up over the text and nothing moves on by itself.
     ------------------------------------------------------------------ */
  var ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11M10.5 5.5L15 10l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  /* the play sign of the finish card's button (19 Oct 2026, Khayyam: "not just 'next' but we have to say
     'next game' with a play symbol to make it easy to understand") */
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.6v12.8c0 .9 1 1.5 1.8 1L19 13c.8-.5.8-1.6 0-2.1L9.8 4.6c-.8-.5-1.8.1-1.8 1z" fill="currentColor"/></svg>';
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  /* ------------------------------------------------------------------
     Embeds (8 Nov 2026). A daily game's page opened with ?embed=1 (assets/js/lang.js sets html.embed and the slim layout
     is CSS) lives in a frame on someone else's page. Here: the "powered by Logicers" footer that leads to the full page,
     the frame's height posted to the host, the world box under the game, and the "Embed" button of the finish card that
     copies the <iframe> to paste. The host hears  { source: "logicers-embed", type: "height", height: N, game: id }  on
     load and after every change of the page, and may set the frame to N pixels. No way on to other games, no home-screen
     offers, no reminders: those are for a phone's own browser.
     ------------------------------------------------------------------ */
  /* The embed words (strings docs, section V: claude/logicers-strings-embed*.md). They come from the page's dictionary. A word game's
     page carries the English dictionary only (its words are its own, in the language it is played in), so for it they come from
     assets/lang/tell.js in that language (11 Nov 2026). The English below is only the safe fallback, for a dictionary that has
     not been built with them yet; it is never the place to change a word. */
  var EMBED_EN = {
    "embed.button": "Embed", "embed.powered": "powered by Logicers",
    "embed.what": "Put this game on your own page, like a video.", "embed.s1": "Copy the code.",
    "embed.s2": "In Moodle or any site, switch to code view and paste.", "embed.s3": "In WordPress, just paste the game’s link.",
    "embed.code": "Copy the code", "embed.link": "Copy the link", "embed.done": "Copied", "share.copy_failed": "Copying did not work here."
  };
  function embedLang() { return String(document.documentElement.lang || "en").slice(0, 2).toLowerCase(); }
  function embedWords(key) {
    var l = embedLang(), D = window.LG_TELL;
    try {
      if (T.has && T.has(key) && (!LG || LG.lang === l)) return T(key);                          // the page's own dictionary, in the page's own language
      if (D && D[l] && typeof D[l][key] === "string") return D[l][key];                           // a word game, played in another language than its page's dictionary
      if (T.has && T.has(key)) return T(key);
    } catch (e) { /* the English below */ }
    return EMBED_EN[key] || "";
  }
  function fullPage() { return String(window.location.href).split(/[?#]/)[0].replace(/index\.html$/, ""); }
  var EMBED_IDS = { street: "same-street" };       // a page's data-g where it is not the game's id
  function embedGame() {
    var key = document.body && document.body.getAttribute("data-g"), id = EMBED_IDS[key] || "";
    EVER.concat(WORDS).forEach(function (G) { if (G.key === key) id = G.id; });
    return id;
  }
  function embedName(id) {
    var name = id === "same-street" ? "Same Street" : "";
    EVER.concat(WORDS).forEach(function (x) { if (x.id === id) name = x.name; });
    return name;
  }
  /* the address a frame loads: the page itself, slim. A word game's language is a choice of the player's (one page for all six),
     so the frame is told it; a daily game's language is its folder. */
  function embedSrc() {
    var l = embedLang(), src = fullPage() + "?embed=1";
    WORDS.forEach(function (w) { if (document.body && document.body.getAttribute("data-g") === w.key && l !== "en") src += "&lang=" + l; });
    return src;
  }
  /* the iframe, and the one line that lets it fit its game (by.logicers.com/embed.js listens to the height the page posts;
     without the line, or where a site removes scripts, the frame simply stays 600 px tall) */
  function embedSnippet(o) {
    var name = embedName(o && o.game);
    var title = (name ? name + " · " : "") + "Logicers";
    return '<iframe src="' + embedSrc() + '" width="100%" height="600" loading="lazy" allow="clipboard-write" style="border:0;border-radius:24px" title="' + esc(title) + '"></iframe>\n' +
           '<script src="https://by.logicers.com/embed.js" async></script>';
  }
  /* 9 Nov 2026 (Khayyam could not tell what Embed is): the button opens a small panel: what it is, in one line, then how, in
     three short steps, with the code and the link to copy. Its words are in the strings docs (11 Nov 2026). */
  function embedSay(k) { return embedWords("embed." + k); }
  function embedButton(o) {
    var box = el("div", "fin-embed-box");
    var b = el("button", "fin-embed");
    b.type = "button";
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 7 3.5 12l5 5"/><path d="M15.5 7l5 5-5 5"/></svg>';   // F: a chip with its icon, not underlined text
    b.appendChild(document.createTextNode(embedWords("embed.button")));
    b.setAttribute("aria-expanded", "false");
    var panel = el("div", "fin-embed-panel");
    panel.hidden = true;
    panel.id = "fin-embed-panel";
    b.setAttribute("aria-controls", panel.id);
    panel.appendChild(el("p", "fin-embed-what", embedSay("what")));
    var steps = el("ol", "fin-embed-steps");
    var status = el("p", "fin-embed-hint");
    status.setAttribute("role", "status");
    function copyBtn(label, cls, text, what) {
      var c = el("button", cls, label);
      c.type = "button";
      c.addEventListener("click", function () {
        count_("embed/" + what + (o && o.game ? "/" + o.game : ""));
        copyText(text()).then(function (done) { status.textContent = done ? embedSay("done") : embedWords("share.copy_failed"); });
      });
      return c;
    }
    var s1 = el("li"); s1.appendChild(el("span", "", embedSay("s1"))); s1.appendChild(copyBtn(embedSay("code"), "fin-embed-copy", function () { return embedSnippet(o); }, "copy"));
    var s2 = el("li"); s2.appendChild(el("span", "", embedSay("s2")));
    var s3 = el("li"); s3.appendChild(el("span", "", embedSay("s3"))); s3.appendChild(copyBtn(embedSay("link"), "fin-embed-link", fullPage, "link"));
    steps.appendChild(s1); steps.appendChild(s2); steps.appendChild(s3);
    panel.appendChild(steps);
    panel.appendChild(status);
    b.addEventListener("click", function () {
      var open = panel.hidden;
      panel.hidden = !open;
      b.setAttribute("aria-expanded", String(open));
      status.textContent = "";
      if (open) count_("embed/open" + (o && o.game ? "/" + o.game : ""));
    });
    box.appendChild(b);
    box.appendChild(panel);
    return box;
  }
  var embedSent = -1, embedLog = [], embedTimer = 0;
  function embedHeight() {
    if (!EMBED || window.parent === window || !document.body) return;
    var cs = window.getComputedStyle(document.body);
    var foot = document.querySelector(".embed-foot");
    var h = Math.ceil(Math.max(document.body.scrollHeight, foot ? foot.getBoundingClientRect().bottom + window.pageYOffset + (parseFloat(cs.paddingBottom) || 0) : 0));
    if (!(h > 0) || Math.abs(h - embedSent) < 2) return;
    var now = Date.now();
    embedLog = embedLog.filter(function (t) { return now - t < 2000; });
    if (embedLog.length >= 20) { embedSoon(400); return; }       // a page and its host chasing each other: slow down, never loop
    embedLog.push(now);
    embedSent = h;
    try { window.parent.postMessage({ source: "logicers-embed", type: "height", height: h, game: embedGame() }, "*"); } catch (e) { /* no host to tell */ }
  }
  function embedSoon(ms) {
    window.clearTimeout(embedTimer);
    embedTimer = window.setTimeout(embedHeight, ms === undefined ? 40 : ms);
  }
  function embedStart() {
    if (!EMBED || document.getElementById("embed-foot")) return;
    var foot = el("footer", "embed-foot");
    foot.id = "embed-foot";
    var a = el("a");
    a.href = fullPage();
    a.target = "_blank";
    a.rel = "noopener";
    function words() {                                  // again when a word game sets its language (after the page has loaded)
      var w = embedWords("embed.powered"), at = w.indexOf("Logicers");
      a.textContent = "";
      if (at < 0) a.textContent = w;
      else {
        a.appendChild(document.createTextNode(w.slice(0, at)));
        a.appendChild(el("b", "", "Logicers"));
        a.appendChild(document.createTextNode(w.slice(at + 8)));
      }
    }
    words();
    if (window.MutationObserver) new window.MutationObserver(function () { words(); embedSoon(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    a.addEventListener("click", function () { count_("embed/full-page/" + embedGame()); });
    foot.appendChild(a);
    document.body.appendChild(foot);
    if (window.ResizeObserver) {
      var ro = new window.ResizeObserver(function () { embedSoon(); });
      ro.observe(document.documentElement);
      ro.observe(document.body);
    }
    if (window.MutationObserver) {
      new window.MutationObserver(function () { embedSoon(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class", "data-phase"] });
    }
    window.addEventListener("load", function () { embedSoon(0); });
    window.addEventListener("resize", function () { embedSoon(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { embedSoon(0); }, function () {});
    [150, 600, 1500, 3500].forEach(function (ms) { embedSoon(ms); });
    embedSoon(0);
  }
  /* what follows a game's answer in a frame: the world box under the game (it also sends the result to the world's table,
     like any play), and the new height; nothing that leads away */
  function embedOnward(o, after) {
    var old = document.getElementById("below");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var below = el("div", "below");
    below.id = "below";
    if (typeof window.TurnsOut.worldHook === "function") {
      try { window.TurnsOut.worldHook(below, o, GAMES.map(playedToday)); } catch (e) { /* the world's counts must never break a game */ }
    }
    after.appendChild(below);
    embedSoon(0);
    return below;
  }

  /* ------------------------------------------------------------------
     The day's chips (17 Nov 2026, Khayyam: "it is too messy"). The row of dashes that shows how far through the day
     a player is ("pips") now carries one small sign per game, so the row itself says there are nine different
     games; a played game shows a tick on its own colour. They stand in the block under a game (until 23 Dec 2026 on
     the home page and the finish card too, where the wall of twelve is now). One switch of the same clean-up:
       ONWARD_SLIM   after a game that is not the day's last, the block under it holds only the day, the way on
                     and "All games" (and, last, the name and "Send my day"); the reminder offers, today's thread,
                     Tell Khayyam, Share my day and the message wait for the end of the day.
     ------------------------------------------------------------------ */
  var ONWARD_SLIM = true;
  var GLYPH = {
    energy: '<path d="M4 5.2h6M4 8.8h6"/>',
    hundred: '<circle cx="7" cy="4.6" r="2"/><path d="M3.2 11.4c.4-2.2 1.9-3.3 3.8-3.3s3.4 1.1 3.8 3.3"/>',
    call: '<path d="M3 4h8M3 7h8M3 10h8"/>',
    cousin: '<path d="M7 2.8v4M3.2 11.2V6.8h7.6v4.4"/>',
    club: '<circle cx="7" cy="7" r="4.4"/><circle cx="7" cy="7" r="1" fill="currentColor" stroke="none"/>',
    apart: '<circle cx="7" cy="7" r="4.4"/><path d="M7 4.6V7l1.9 1.2"/>',
    "else": '<path d="M3 4h.01M7 4h.01M11 4h.01M5 7h.01M11 7h.01M3 10h.01M11 10h.01" stroke-width="2.2"/><circle cx="7.6" cy="8.6" r="1.9" fill="currentColor"/>',
    paint: '<path d="M2.5 4l4-1.5v3.7L3 7.5zM8 2.7l3.5.8v4L8 7zM3 9l3.5-1v3.5L3.5 11.5zM8 8.5l3.5.5-.8 2.5L8 11.5z" fill="currentColor" stroke="none"/>',
    owls: '<circle cx="4.6" cy="6.6" r="2.3"/><circle cx="9.4" cy="6.6" r="2.3"/><path d="M7 9.2v1.600"/>',
    local: '<path d="M2.5 3h9v6H7l-2.5 2.5V9h-2z"/>',
    every: '<path d="M1.8 7h2.6L6 4l2 6 1.5-3h2.7"/>',
    o24: '<circle cx="7" cy="7" r="2.2"/><path d="M7 1.8v1.4M7 10.8v1.4M1.8 7h1.4M10.8 7h1.4"/>',
    altitude: '<path d="M1.8 11l3.6-6.2L8 9l1.4-2 2.8 4z"/>',
    lookalike: '<rect x="2.4" y="2.4" width="6" height="6" rx="1.5"/><rect x="5.6" y="5.6" width="6" height="6" rx="1.5"/>',
    passport: '<circle cx="7" cy="7" r="4.4"/><path d="M2.6 7h8.8M7 2.6c1.9 2 1.9 6.8 0 8.8"/>'
  };
  function pipFill(i, key) {
    if (!i || !GLYPH[key] || i.firstChild) return i;
    i.innerHTML = '<svg class="pip-g" viewBox="0 0 14 14" aria-hidden="true" focusable="false">' + GLYPH[key] + '</svg>' +
      '<svg class="pip-k" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M3 7.4l2.7 2.7L11 4.4"/></svg>';
    return i;
  }
  function pip(key, on) {
    var p = el("i", on ? "on" : "");
    p.setAttribute("data-g", key);
    return pipFill(p, key);
  }

  /* ------------------------------------------------------------------
     The wall of twelve (chat Twelve, 23 Dec 2026; claude/logicers-wall-23dec.md). The nine daily games and the three word games are one
     chain: the first of the twelve not played yet is "next", on the home page and in every card. The cards after a game carry the wall
     as their top (logicers.css, .fw): the game's box falls into its place, fills with its colour, and the next one steps out.
     A game's page asks for the drawn wall (assets/js/wall.js and twelve.js) only after its reveal, while the card waits; if it is not
     there when the card rises, or cannot be drawn at all, the card shows the same twelve boxes as the page draws them.
     ------------------------------------------------------------------ */
  /* the versions of the files this script asks for by itself: r/site-workshop/stamp.py writes them, never by hand */
  var FILES = {
    "assets/js/wall.js": "649c23b04e",
    "assets/js/twelve.js": "5aea0f07b5",
    "assets/js/points.js": "e398b6306e",
    "assets/js/world.js": "0234cc52d6",
    "assets/js/said.js": "5d6cde48e4"
  };
  var asked = {};
  function ask(file) {                                // a script of the site's own, once
    if (asked[file]) return asked[file];
    asked[file] = new Promise(function (done, fail) {
      var x = document.createElement("script");
      x.src = siteRoot() + file + (FILES[file] ? "?v=" + FILES[file] : "");
      x.async = false; x.onload = function () { done(true); }; x.onerror = function () { asked[file] = null; fail(new Error(file)); };
      document.head.appendChild(x);
    });
    return asked[file];
  }
  function askAll(list) { return Promise.all(list.map(ask)); }
  /* where a game of the chain is, from this page, in this phone's language (a word game's page is one for all six languages) */
  function chainHref(g) {
    if (!LG) return here("../" + g.href);
    if (g.word) return here(LG.root + g.href);
    var pick = document.documentElement.hasAttribute("data-lg-only") && LG.lang === "en" && LG.saved ? LG.saved() : "";
    return here(pick && pick !== "en" ? LG.root + pick + "/" + g.href : LG.href(g.href));
  }
  function chain() {
    return GAMES.map(function (G) {
      return { id: G.id, key: G.key, name: G.name, pitch: G.pitch, href: G.href, word: false, done: playedToday(G), skip: skips(G.id) };
    }).concat(WORDS.map(function (w) {
      return { id: w.id, key: w.key, name: T("game." + w.key + ".name") || w.name, pitch: T("game." + w.key + ".pitch"), href: w.href, word: true, done: wordDone(w), mins: w.mins, skip: skips(w.id) };
    }));
  }
  /* The first of the twelve not played yet; `not` = the id of a game that is not to be it. While nothing is played it is the wall's first. Once one is, the quick games come
     first (29 Dec 2026): most people arrive at 100 of Us from a list of games, and with a long game after it 49 in 100 went on, before the new games 79. */
  var AFTER = ["hundred", "club", "cousin", "call", "owls", "else", "apart", "paint", "local"];
  function chainNext(list, not) {
    var all = list.filter(function (g) { return !g.done && g.id !== not; }), left = all.filter(function (g) { return !g.skip; });
    if (!left.length) return all.sort(function (a, b) { return a.skip - b.skip; })[0] || null;          // what was skipped comes once more, after all the others
    if (!not && left.length === list.length) return list[0];
    for (var i = 0; i < AFTER.length; i++) for (var j = 0; j < left.length; j++) if (left[j].key === AFTER[i]) return left[j];
    return left[0] || null;
  }
  /* ---- skipping a game (30 Dec 2026, Khayyam: "sometimes i feel like i do not want to play a certain game, but without this it doesn't let me go to the next one").
     Kept for the day only, on this device: o = the games opened today, s = the ones skipped, in that order. A skipped game is not played: its box stays dark and it can be
     played any time; it only stops being the next one until all the others are played. ---- */
  var SKIP = "lg.skip", skipDay = null;
  function skipRead() {
    var d = new Date().toDateString(), v = null;
    try { v = obj(JSON.parse(window.localStorage.getItem(SKIP) || "null")); } catch (e) { v = skipDay; }
    return v && v.d === d && Array.isArray(v.o) && Array.isArray(v.s) ? v : { d: d, o: [], s: [] };
  }
  function skipWrite(v) { skipDay = v; try { window.localStorage.setItem(SKIP, JSON.stringify(v)); } catch (e) { /* for this page only */ } }
  function skips(id) { return skipRead().s.indexOf(id) + 1; }             // 0: not skipped; else its place among the skipped
  function skipGame(id) { var v = skipRead(); v.s = v.s.filter(function (x) { return x !== id; }).concat(id); skipWrite(v); }
  function opened(id) { var v = skipRead(); if (v.o.indexOf(id) < 0) { v.o.push(id); skipWrite(v); } }
  /* the game to play in place of this one, or null: one that is neither played nor skipped */
  function skipTo(list, id) { var n = chainNext(list, id); return n && !n.skip ? n : null; }
  /* on the home: a game that was opened today and left can be skipped there too */
  function canSkip(list, id) { return skipRead().o.indexOf(id) >= 0 && list.some(function (g) { return g.id === id && !g.done && !g.skip; }) && !!skipTo(list, id); }

  /* how long a game takes, as the button says it: a promise, so change it with the game (29 Dec 2026: until then it said 15 seconds for all) */
  var TAKES = { cousin: "fin.about_15s", hundred: "fin.about_30s", club: "fin.about_30s", call: "fin.about_30s", owls: "site.one_min", apart: "site.one_min", "else": "site.two_min", paint: "site.two_min", local: "site.two_min" };
  function takes(g) { return T(g.word ? (g.mins === 2 ? "site.two_min" : "site.one_min") : TAKES[g.key] || "site.one_min"); }
  function placeOf(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return i; return -1; }
  var before = null, fell = {};                       // what was played already when this page opened; the boxes that fell on this page
  function noteBefore() { try { before = {}; chain().forEach(function (g) { before[g.id] = g.done; }); } catch (e) { before = {}; } dayMark(); }
  /* A day that is nearly or wholly played is marked for the home page's first drawing (two lines of script in its HTML read it, before any
     file is there): the finished day's words do not show the first game for a moment, and the calm strip has its room from the start.
     n: 12 or 9 played; h: how high the strip was, w: on how wide a page. */
  function dayMark(h) {
    try {
      var list = chain(), n = !chainNext(list) ? 12 : list.every(function (g) { return g.word || g.done; }) ? 9 : 0, d = new Date().toDateString(), was = null;
      try { was = JSON.parse(window.localStorage.getItem("lg.day")); } catch (e) { was = null; }
      if (!n) { if (was) window.localStorage.removeItem("lg.day"); return; }
      var m = { d: d, n: n };
      if (h) { m.h = h; m.w = window.innerWidth; } else if (was && was.d === d && was.n === n) { m.h = was.h; m.w = was.w; }
      window.localStorage.setItem("lg.day", JSON.stringify(m));
    } catch (e) { /* the page draws itself a moment later */ }
  }
  /* a box falls once: for a game of today that was not played when the page opened */
  function falls(id, list) {
    var i = placeOf(list, id);
    return i >= 0 && list[i].done && !!before && !before[id] && !fell[id];
  }

  /* the page's own twelve boxes: real links with their names, lit where played; twelve.js lays them over the drawn wall */
  function boxes(list, now, again) {
    var nav = el("nav", "tw-slot"), grid = el("div", "tw-grid");
    nav.setAttribute("aria-label", T("end.today_games"));
    list.forEach(function (g, i) {
      var a = el("a", "bx" + (g.done ? " lit" : "") + (i === now ? " now" : ""));
      a.href = chainHref(g);
      a.setAttribute("data-g", g.key);
      a.setAttribute("aria-label", g.name + ". " + (g.done ? again : T("site.play")));
      a.innerHTML = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">' + (GLYPH[g.key] || "") + "</svg>";
      grid.appendChild(a);
    });
    nav.appendChild(grid);
    return nav;
  }
  /* the wall for a card. what: "card" (near, beside the result) or "last" (it opens to the whole wall). fall: the place of the box that
     falls, or -1. Gives { root, slot, on(), off() }: on() when the card is on the screen, off() when it goes. */
  function cardWall(root, list, next, fall, what, into, before) {
    var stage = el("div", "tw-stage"), slot = boxes(list, next, T("site.see_again")), W = null, up = false, gone = false;
    stage.setAttribute("aria-hidden", "true");
    root.classList.add("tw");
    root.insertBefore(stage, root.firstChild);
    into.insertBefore(slot, before);
    if (fall >= 0) slot.querySelectorAll(".bx")[fall].classList.remove("lit");
    function make() {
      if (up || gone || !window.LogicersTwelve) return;           // the card is up already: it keeps the page's boxes
      try { W = window.LogicersTwelve.card({ root: root, stage: stage, slot: slot, list: list, next: next, fall: fall, what: what }); } catch (e) { W = null; stage.textContent = ""; }
    }
    if (window.LogicersTwelve && window.LogicersWall) make();
    else askAll(["assets/js/wall.js", "assets/js/twelve.js"]).then(make, function () { /* the page's own boxes */ });
    return {
      on: function () {
        up = true;
        if (W) { try { W.start(); } catch (e) { try { W.release(); } catch (err) { /* gone */ } W = null; } }
        if (fall >= 0) window.setTimeout(function () { var b = slot.querySelectorAll(".bx")[fall]; if (b) b.classList.add("lit"); }, reducedMotion() ? 0 : 420);
      },
      off: function () { gone = true; if (W) { try { W.release(); } catch (e) { /* gone */ } W = null; } }
    };
  }
  /* the box one leaves by grows into the page it leads to: it is named as this page goes (lang.js switches the page turn on) */
  window.addEventListener("pageswap", function (e) {
    try {
      var a = e.activation, u = a && a.entry ? new URL(a.entry.url) : null, door = null;
      if (!e.viewTransition || !u || a.navigationType === "traverse") return;
      e.viewTransition.ready.catch(function () {}); e.viewTransition.finished.catch(function () {});
      Array.prototype.forEach.call(document.querySelectorAll(document.getElementById("fin") ? "#fin .bx" : ".bx"), function (b) {
        if (!door && b.pathname === u.pathname && b.getClientRects().length) door = b;
      });
      if (!door) return;
      door.classList.add("is-door");
      window.sessionStorage.setItem("lg.door", u.pathname);
    } catch (err) { /* the page simply opens */ }
  });
  window.addEventListener("pageshow", function () {
    Array.prototype.forEach.call(document.querySelectorAll(".bx.is-door"), function (b) { b.classList.remove("is-door"); });
  });

  /* the button to the next game: never its name; how long it takes, as its tile says it */
  function nextButton(next, label) {
    var a = el("a", "fin-next"), t = el("span", "fin-next-words");
    a.href = chainHref(next);
    a.setAttribute("data-g", next.key);
    a.insertAdjacentHTML("beforeend", PLAY);
    t.appendChild(el("span", "", label || T("end.next_game")));
    t.appendChild(el("small", "", takes(next)));
    a.appendChild(t);
    a.addEventListener("click", function () { count_("onward-sheet/" + (next.word ? "word-" : "") + next.id); });
    return a;
  }

  /* ---- one score for the whole day (26 Dec 2026): eight games of 100 points each; Your Call has no right answer, so it has no points. The points are those of the world's
          counts (points.js), which the home page and the games' pages carry; a word game's page asks for them. On the card after a daily game, in the calm strip and on the
          day's picture: how many of 800, and a bar of eight parts in the games' colours. ---- */
  function dayScore() {
    var P = window.LogicersPoints, parts, n = 0, played = 0;
    if (!P) return null;
    parts = GAMES.filter(function (G) { return P.SCORED.indexOf(G.key) >= 0; }).map(function (G) {
      var r = null, x = null, p = null;
      try { r = game(G.id).results[todayOf(G)]; x = r && G.done(r) ? P.read(G.key, r) : null; p = x ? P.points(G.key, x.e) : r && G.done(r) ? 0 : null; } catch (e) { p = null; }
      if (p !== null) { n += p; played++; }
      return { key: G.key, name: G.name, p: p };
    });
    return { n: n, of: parts.length * 100, played: played, parts: parts };
  }
  function dayBar() {
    var box = el("div", "day-score");
    box.hidden = true;
    function fill() {
      var s = dayScore(), row = el("p", ""), n = el("span", "day-n"), bar = el("div", "day-bar");
      if (!s || !s.played) return;
      n.innerHTML = T("day.n_of", { n: s.n, of: s.of });
      row.appendChild(el("span", "", T("day.yours"))); row.appendChild(document.createTextNode(" ")); row.appendChild(n);
      bar.setAttribute("aria-hidden", "true");
      s.parts.forEach(function (x) { var i = el("i", x.p === null ? "no" : ""); i.setAttribute("data-g", x.key); i.style.setProperty("--p", (x.p || 0) + "%"); bar.appendChild(i); });
      box.textContent = ""; box.appendChild(row); box.appendChild(bar); box.hidden = false;
    }
    if (window.LogicersPoints) fill(); else ask("assets/js/points.js").then(fill, function () { /* the strip without it */ });
    return box;
  }

  /* ---- the calm strip: how the day's last daily game felt, Tell Khayyam with his photo, today's thread, and Share my day until the
          twelfth game is played (then it stands beside the big button). On the home, right under the wall, once the nine daily games are
          played; in the day's last card under its wall. o.share: with Share my day. o.word: the language of a word game's page. ---- */
  function lastDaily() {
    var e = eodStore().last, G = null;
    GAMES.forEach(function (x) { if (e && e.g === x.id && e.d === calendarDay(new Date()) && playedToday(x)) G = x; });
    if (!G) GAMES.forEach(function (x) { if (playedToday(x)) G = x; });
    return G;
  }
  function dayStrip(o) {
    o = o || {};
    var box = el("section", "tw-strip"), rx = el("div", "tw-rx"), say = el("div", "tw-say"), n = 1, G = lastDaily(), row = null;
    box.setAttribute("aria-label", T("end.today"));
    try { if (G && typeof window.TurnsOut.reactHook === "function") row = window.TurnsOut.reactHook({ game: G.id, day: todayOf(G), today: todayOf(G) }); } catch (e) { row = null; }
    box.appendChild(dayBar());
    rx.hidden = !row;
    if (row) { rx.setAttribute("data-g", G.key); rx.appendChild(el("p", "tw-rx-n", G.name)); rx.appendChild(row); }
    box.appendChild(rx);
    if (khayReady()) {
      var tell = el("button", "tw-cell"); tell.type = "button";
      tell.appendChild(khayFace(40)); tell.appendChild(el("span", "", T("tell.title")));
      tell.addEventListener("click", function () { if (o.word) tellIn(o.word, "strip"); else khayOpenPanel("strip"); });
      say.appendChild(tell); n++;
    }
    var th = el("a", "tw-cell");
    th.href = REDDIT; th.target = "_blank"; th.rel = "noopener noreferrer";
    th.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6.8A2.8 2.8 0 0 1 6.8 4h10.4A2.8 2.8 0 0 1 20 6.8v6.4a2.8 2.8 0 0 1-2.8 2.8H11l-4.6 3.9V16A2.6 2.6 0 0 1 4 13.2z"/></svg>';
    th.appendChild(el("span", "", T("eod.thread")));
    th.addEventListener("click", function () { count_("eod/reddit"); });
    say.appendChild(th);
    if (o.share) {
      var sh = el("button", "tw-cell"); sh.type = "button";
      sh.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 14.5V3.5M8 7.2l4-3.9 4 3.9M6.5 11H6a2 2 0 0 0-2 2v5.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V13a2 2 0 0 0-2-2h-.5"/></svg>';
      sh.appendChild(el("span", "", T("eod.share_day")));
      sh.addEventListener("click", function () { shareDay(sh); });
      say.appendChild(sh); n++;
    }
    say.style.setProperty("--n", String(n));
    box.appendChild(say);
    return box;
  }

  /* ---- all twelve played: the finished wall's words and buttons, the same on the home page and in the day's last card ---- */
  var PLAY_N = 4800;                                  // Play Logicers' games on the day of the build, rounded down to the hundred (23 Dec 2026)
  function myNumber() { try { var L = worldStore().logicer; return L && L.n > 0 ? L.n : 0; } catch (e) { return 0; } }
  /* the headline: the player's own number; without one on this device the home's question stays */
  function allHead(h) {
    var n = myNumber();
    if (n) {                                          // the number opens My Logicers, as its box does
      var a = el("a");
      a.href = here(siteRoot() + "me/");
      a.appendChild(el("em", "", T("logicer.number", { n: LG ? LG.num(n) : String(n) })));
      h.textContent = T("logicer.you_are") + " "; h.appendChild(a);
    }
    else h.innerHTML = T("home.h1");
    return n;
  }
  /* the time to the new games, on the turn of each second; at midnight over() is called, once */
  function allClock(p, over) {
    var day = calendarDay(new Date()), seen = false;
    (function paint() {
      var now = new Date(), on = document.documentElement.contains(p);
      if (on) seen = true; else if (seen) return;                         // the card was put away: the clock stops
      if (calendarDay(now) !== day) { over(p); return; }
      p.innerHTML = T("eod.new_games_in", { t: clockLeft(now) });
      window.setTimeout(paint, 1015 - now.getMilliseconds());
    })();
  }
  /* Play Logicers, in the page's language, with its number. The short line of the foot: the long one says "in Italian", and the number is all languages' */
  function playMore() {
    var a = el("a", "hw-go hw-more");
    a.href = "https://play.logicers.com/" + ((LG && LG.lang) || "en") + "/";
    a.appendChild(el("b", "", LG ? LG.num(PLAY_N) : String(PLAY_N)));
    a.appendChild(el("span", "", T("home.play_more_short").replace(/\s*\u2192\s*$/, "")));
    a.insertAdjacentHTML("beforeend", ARROW);
    a.addEventListener("click", function () { count_("wall/play"); });
    return a;
  }
  function shareButton() {
    var b = el("button", "hw-share", T("eod.share_day"));
    b.type = "button";
    b.addEventListener("click", function () { shareDay(b); });
    return b;
  }

  function onward(o) {
    o = o || {};
    var after = document.getElementById("after");
    if (!after) return null;
    try { stamp(o); } catch (e) { /* a stamp must never break a game */ }
    if (EMBED) {                          // in a frame: the world box and the height, no way on, no reminders
      try { return embedOnward(o, after); } catch (e) { return null; }
    }
    window.clearTimeout(finTimer);        // a card that still waits belongs to the result before this one
    try { afterPlay(); } catch (e) { /* a reminder must never break a game */ }
    var old = document.getElementById("onward"), oldBar = document.getElementById("onbar");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    if (oldBar && oldBar.parentNode) oldBar.parentNode.removeChild(oldBar);

    var mine = -1;
    GAMES.forEach(function (G, i) { if (G.id === o.game) mine = i; });
    var played = GAMES.map(playedToday);
    var count = played.filter(Boolean).length;
    var twelve = chain(), nineDone = count === GAMES.length;

    /* where to go: the first of the twelve not played yet (23 Dec 2026: one chain, the same on the home, here and in the card); on a page
       that showed another day, back to this game's own puzzle of today first. Once the nine daily games are played this block ends the
       day (17 Oct 2026), and the card, the bar and the home lead on to the word games. */
    var otherDay = !!o.practice || (num(o.day) && num(o.today) && o.day !== o.today);
    var go1 = chainNext(twelve, otherDay ? "" : o.game), kicker = T("end.next_game");
    if (mine >= 0 && otherDay && !played[mine]) { go1 = twelve[mine]; kicker = T("end.not_played_today"); }
    var next = nineDone ? null : go1;
    var href = go1 ? chainHref(go1) : "";
    var fall = !otherDay && mine >= 0 && falls(o.game, twelve) ? mine : -1;
    if (fall >= 0) { try { eodUpdate(function (x) { x.last = { d: calendarDay(new Date()), g: o.game }; }); } catch (e) { /* the strip takes the last of the row */ } }

    var below = document.getElementById("below");
    if (below && below.parentNode) below.parentNode.removeChild(below);
    below = el("div", "below");               // the boxes under a game: "Today" first, then the world, a friend's duel, a room
    below.id = "below";

    var box = el("section", "onward");
    box.id = "onward";
    box.setAttribute("aria-label", T("end.today_games"));
    var slim = ONWARD_SLIM && !!next;       // 17 Nov 2026: not the day's last game, so the block stays short
    var who = null;
    if (typeof window.TurnsOut.duelBar === "function") {
      try { who = window.TurnsOut.duelBar(o); if (who && !slim) box.appendChild(who); } catch (e) { who = null; /* the name and Send my day are optional */ }
    }
    var top = el("div", "onward-top");
    top.appendChild(el("h2", "", T("end.today")));
    var c = el("span", "onward-count");
    c.innerHTML = T("end.of_played", { n: count, of: GAMES.length });
    top.appendChild(c);
    box.appendChild(top);
    var pips = el("div", "pips chips");
    pips.setAttribute("aria-hidden", "true");
    GAMES.forEach(function (G, i) {
      pips.appendChild(pip(G.key, played[i]));
    });
    box.appendChild(pips);
    if (next) {
      var a = el("a", "onward-next");
      a.href = href;
      a.setAttribute("data-g", next.key);
      /* 24 Oct 2026, Khayyam: "Next game" is the big line (it is the thing to do), the game's name small under it */
      var t = el("span", "onward-text");
      t.appendChild(el("span", "onward-name", kicker));
      t.appendChild(el("span", "onward-kicker", next.name + " · " + next.pitch));
      a.appendChild(t);
      a.insertAdjacentHTML("beforeend", ARROW);
      a.addEventListener("click", function () { count_("onward/" + next.id); });
      box.appendChild(a);
      /* 19 Oct 2026, Khayyam: "it must be same for all the games". The cells that used to come only with the
         last game (the offers, today's thread, Tell Khayyam, Share my day) now follow every game; only the
         clock and the country's place wait for the end of the day. */
      if (!slim) { try { box.appendChild(endOfDay(false)); } catch (e) { /* the end of the day must never break a game */ } }
    } else {
      /* A day with everything played can end somewhere better than a sentence: a member of a
         room goes back to its table (assets/js/rooms.js fills this hook in). Wrapped whole,
         like the duel's and the room's own hooks: nothing here may ever break a game, and for
         everyone else the words stay exactly what they were. */
      var doneEl = null;
      if (typeof window.TurnsOut.allDoneHook === "function") {
        try { doneEl = window.TurnsOut.allDoneHook(); } catch (e) { /* the sentence stands */ }
      }
      box.appendChild(doneEl || el("p", "onward-done", T("end.all_done")));
      try { box.appendChild(endOfDay(true)); } catch (e) { /* the end of the day must never break a game */ }
    }
    var all = el("a", "onward-all");
    all.href = here(LG ? LG.href("") : "../");
    all.insertAdjacentHTML("beforeend", '<svg class="onward-dots" viewBox="0 0 34 10" aria-hidden="true" focusable="false">' +
      '<circle cx="5" cy="5" r="4" fill="#2D4FC4"/><circle cx="17" cy="5" r="4" fill="#CF4327"/><circle cx="29" cy="5" r="4" fill="#0D7D73"/></svg>');
    all.appendChild(el("span", "onward-all-name", T("end.all_games")));
    all.insertAdjacentHTML("beforeend", ARROW);
    box.appendChild(all);
    if (slim) { if (who) { who.classList.add("who-last"); box.appendChild(who); } }
    else { try { box.appendChild(messageLine("onward-msg", T("msg.line"), "box")); } catch (e) { /* the message is optional */ } }
    /* the world today: the world, the continent and the country beside this result (assets/js/world.js) */
    if (typeof window.TurnsOut.worldHook === "function") {
      try { window.TurnsOut.worldHook(below, o, played); } catch (e) { /* the world's counts must never break a game */ }
    }
    if (typeof window.TurnsOut.duelHook === "function") {
      try { window.TurnsOut.duelHook(below, o, played); } catch (e) { /* a duel must never break a game */ }
    }
    if (typeof window.TurnsOut.roomHook === "function") {
      try { window.TurnsOut.roomHook(below, o, played); } catch (e) { /* a room must never break a game */ }
    }
    below.insertBefore(box, below.firstChild);
    after.appendChild(below);

    /* the three taps ("Surprised", "Knew it", "Made me think") stand on the page right under the result, where "Stay and read" lands
       (23 Dec 2026; until then on the card) */
    try {
      var oldRx = after.querySelector(":scope > .rx"), rx = null;
      if (oldRx) after.removeChild(oldRx);
      if (typeof window.TurnsOut.reactHook === "function") rx = window.TurnsOut.reactHook(o);
      if (rx) after.insertBefore(rx, after.firstChild);
    } catch (e) { /* a reaction must never break a game */ }

    /* The finish card (19 Oct 2026): a game ends with a card over the bottom of the screen, the wall of twelve and one big way on, so
       nobody has to hunt for the next game. Nothing moves on by itself. A day that is not today (practice, a friend's older link) gets
       the card with the wall as it stands, while a game of today waits (23 Dec 2026; until then no card). */
    /* o.card === false (24 Dec 2026): a live game in a room. Its host starts the next round, so nothing may stand over the page there:
       no card and no slim bar, only the block above, under the result. */
    if (o.card === false) { cardOff(); return box; }
    var fin = null, lead = chainNext(twelve, otherDay ? "" : o.game);
    if (!otherDay) { try { revealScroll(o); } catch (e) { /* the page simply stays where it is */ } }
    if (!otherDay || lead) {
      try { fin = finCard(o, twelve, lead, fall, box, otherDay); } catch (e) { fin = null; if (window.console) window.console.error(e); /* the card must never break a game */ }
    }

    if (!go1 || !("IntersectionObserver" in window)) return box;      // nothing to go to, or an old browser: the block is enough

    var bar = el("nav", "onbar");
    bar.id = "onbar";
    bar.setAttribute("aria-label", T("end.next_game"));
    bar.hidden = true;
    var go = el("a", "onbar-next");
    go.href = href;
    go.setAttribute("data-g", go1.key);
    go.insertAdjacentHTML("beforeend", PLAY);
    var words = el("span", "");
    words.appendChild(el("b", "", go1 === twelve[mine] ? T("end.todays_puzzle") : T("end.next_game")));
    go.appendChild(words);
    go.addEventListener("click", function () { count_("onward-bar/" + go1.id); });
    var stay = el("button", "onbar-stay", T("end.stay"));
    stay.type = "button";
    bar.appendChild(go);
    bar.appendChild(stay);
    document.body.appendChild(bar);

    var seen = false, away = false, ready = false;
    var share = document.getElementById("share");
    function duck() {                 // the bar steps aside whenever the Share button would lie under it
      if (bar.hidden) return;
      var under = false;
      if (share) {
        var r = share.getBoundingClientRect(), edge = window.innerHeight - bar.offsetHeight;
        under = r.height > 0 && r.bottom > edge - 6 && r.top < window.innerHeight;
      }
      bar.classList.toggle("duck", under);
    }
    function place() {
      var show = ready && !seen && !away;
      bar.hidden = !show;
      if (show) {
        document.body.classList.add("onbar-room");      // room at the end of the page, so the bar never hides the last lines
        duck();
      }
    }
    window.addEventListener("scroll", duck, { passive: true });
    window.addEventListener("resize", duck);
    var watch = new window.IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { seen = true; place(); watch.disconnect(); }
      });
    }, { threshold: 0.2 });
    watch.observe(box);
    stay.addEventListener("click", function () { away = true; place(); });
    if (fin) fin.closed(function () { ready = true; place(); });                              // the slim bar waits its turn behind the finish card
    else window.setTimeout(function () { ready = true; place(); }, num(o.wait) ? o.wait : 1400);   // let the reveal have its moment first
    return box;
  }

  /* ------------------------------------------------------------------
     The finish card (19 Oct 2026, Khayyam: the way to the next game "must be very obvious, as a first thing to
     see"). A moment after the reveal it slides up over the bottom of the screen, the same on all nine games:
     the day's pips, "N of 9 played", one big "Next game" button with a play sign — never the next game's name,
     which says nothing to a newcomer — and a quiet line down to the stats. A tap on the line, the cross or the
     dark area puts it away, and only then may the slim bar appear. When the last game of the day is done, the
     card grows instead and holds the end of the day whole (the clock, the country, the offers, Tell Khayyam);
     put away, the card gives that end-of-day block back to the page, so nothing is ever on the page twice.
     ------------------------------------------------------------------ */
  var finTimer = 0, finShut = null;
  /* the card away, waiting or standing, without a word to the page (24 Dec 2026: a new round, or another screen of a live game) */
  function cardOff() {
    window.clearTimeout(finTimer);
    var f = finShut;
    finShut = null;
    if (f) f();
  }
  /* The world's answers arrive when its server does: watch the boxes under the game until the wanted
     piece appears (up to half a minute), hand it over once, and never break anything while looking. */
  function watchBelow(box, want, give) {
    var home = box && box.parentNode;
    if (!home || !("MutationObserver" in window)) return null;
    var found = function () {
      try {
        var e = home.querySelector(want);
        if (!e || e.hidden || (e.closest && e.closest("[hidden]"))) return false;
        give(e);
        return true;
      } catch (err) { return true; }      // looking must never break the card
    };
    if (found()) return null;
    var mo = new window.MutationObserver(function () { if (found()) stop(); });
    mo.observe(home, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    var t = window.setTimeout(function () { stop(); }, 30000);
    function stop() { try { mo.disconnect(); } catch (e) { /* done */ } window.clearTimeout(t); }
    return stop;
  }
  /* has this phone finished all nine find-outs (find-out/find-out.js keeps them under "lg.findout.v1": a game is
     done when it has a result that did not fail to score)? Read only; anything unreadable counts as not done. */
  function findOutsDone() {
    try {
      var st = JSON.parse(window.localStorage.getItem("lg.findout.v1"));
      var g = st && st.games;
      if (!g || typeof g !== "object") return false;
      for (var n = 1; n <= 9; n++) {
        if (!g[n] || !g[n].result || g[n].result.scored === false) return false;
      }
      return true;
    } catch (e) { return false; }
  }
  var FIN_WAIT = 3000;                     // the reveal's moment before the finish card (24 Oct 2026: 5 s; 13 Nov 2026, Khayyam: "too long to pop up", now 3 s)
  var FIN_HOLD = 1000;                     // the most a reading finger can add to it: the card is up by about 4 s (29 Oct 2026: 2 s, so 7 s in all)
  /* the check-in's button words: the dictionary's once they are in the strings docs, else these (the five other
     languages come with the check-in's translations) */
  var CHECKIN_BTN = { en: ["Anonymous Check-in →", "20 taps · about a minute"], it: ["Check-in anonimo →", "20 tocchi · circa un minuto"],
                      es: ["Check-in anónimo →", "20 toques · un minuto más o menos"], pt: ["Check-in anônimo →", "20 toques · cerca de um minuto"],
                      fr: ["Check-in anonyme →", "20 questions · environ une minute"], tr: ["Anonim Check-in →", "20 soru · yaklaşık bir dakika"] };
  function checkinLine(key) {
    try { if (T.has && T.has(key)) return T(key); } catch (e) { /* the words below */ }
    var w = CHECKIN_BTN[(LG && LG.lang) || "en"] || CHECKIN_BTN.en;
    return key === "fin.checkin" ? w[0] : w[1];
  }
  function checkinDue() {
    try {
      var st = JSON.parse(window.localStorage.getItem("lg.checkin.v1")), h = st && st.history, last = 0;
      if (Array.isArray(h)) for (var i = 0; i < h.length; i++) if (h[i] && typeof h[i].at === "number" && h[i].at > last) last = h[i].at;
      return Date.now() - last >= 14 * 864e5;
    } catch (e) { return true; }
  }
  /* ------------------------------------------------------------------
     The way back (13 Nov 2026, Khayyam: "bring players back"; the stats showed most players never return). The two
     finish cards now carry ONE ask each, in the player's language: on the first game's card a reminder beside
     "Stay and read"; on the last card of the day a "Tomorrow" strip with tomorrow's real 100 of Us question as the
     hook and the reminder next to it. The reminder is the one that fits this phone right now (keepWant): the push
     reminder where the browser can, the calendar one where it can't (an iPhone's Safari), a quiet "on" once it is set.
     The words are the dictionary's once fin.tomorrow, fin.remind, fin.remind_tomorrow, fin.remind_set and fin.stay are in
     the strings docs, else these six (the same way as the buttons above).
     ------------------------------------------------------------------ */
  var COMEBACK = {
    en: { tomorrow: "Tomorrow", remind: "Remind me", remind_tomorrow: "Remind me tomorrow", remind_set: "Reminder on", stay: "Stay and read ↓" },
    it: { tomorrow: "Domani", remind: "Ricordamelo", remind_tomorrow: "Ricordamelo domani", remind_set: "Promemoria attivo", stay: "Resta a leggere ↓" },
    es: { tomorrow: "Mañana", remind: "Recuérdame", remind_tomorrow: "Recuérdame mañana", remind_set: "Recordatorio activado", stay: "Quédate a leer ↓" },
    pt: { tomorrow: "Amanhã", remind: "Lembre-me", remind_tomorrow: "Lembre-me amanhã", remind_set: "Lembrete ativado", stay: "Fique e leia ↓" },
    fr: { tomorrow: "Demain", remind: "Rappelle-moi", remind_tomorrow: "Rappelle-moi demain", remind_set: "Rappel activé", stay: "Lis la suite ↓" },
    tr: { tomorrow: "Yarın", remind: "Hatırlat", remind_tomorrow: "Yarın hatırlat", remind_set: "Hatırlatma açık", stay: "Kal ve oku ↓" }
  };
  function comeback(key) {
    try { if (T.has && T.has("fin." + key)) return T("fin." + key); } catch (e) { /* the words below */ }
    var w = COMEBACK[(LG && LG.lang) || "en"] || COMEBACK.en;
    return w[key] || COMEBACK.en[key] || "";
  }
  /* the words of a slim half: the arrow of the big button is dropped, and "Check-in" never breaks at its hyphen */
  function halfWords(text) {
    var sp = el("span", "");
    String(text).replace(/\s*\u2192\s*$/, "").split(/(Check-in)/).forEach(function (part) {
      if (part === "Check-in") sp.appendChild(el("span", "nb", part));
      else if (part) sp.appendChild(document.createTextNode(part));
    });
    return sp;
  }
  /* what this phone can be offered for tomorrow right now: "remind" (push), "ics" (the calendar), "set" (the reminder is
     on already) or "" (nothing: the calendar one was taken and the phone cannot push) */
  function comebackAsk() {
    try {
      var w = keepWant();
      if (w.remind) return "remind";
      if (pushSupported() && permission() === "granted" && eodStore().remind === 1) return "set";
      if (w.ics) return "ics";
    } catch (e) { /* nothing is offered */ }
    return "";
  }
  /* tomorrow's 100 of Us question in the player's language, for the hook: the game's own data and its words for the
     language are read when the page has them (the 100 of Us page itself) and fetched when it has not. Never in English
     on a page of another language: a day without words in that language gives no line at all. */
  function tomorrowQuestion(done) {
    var HUND = "100-of-us", fired = false;
    function say(s) { if (fired) return; fired = true; try { done(typeof s === "string" ? s : ""); } catch (e) { /* the hook is optional */ } }
    try {
      var day = Math.max(1, dayNumber("2026-10-03")) + 1, lang = (LG && LG.lang) || "en";
      var pick = function () {
        var D = window.TURNSOUT_DATA && window.TURNSOUT_DATA[HUND], list = D && (D.questions || D.puzzles);
        if (!list || !list.length) return "";
        var at = (day < 87 ? day - 1 : 86 + (Math.min(day, 90) - 87) * 5 + Math.max(0, day - 90) * 3) % list.length, q = list[at];             /* five questions a day from day 87, three from day 90 (100-of-us.js, FIVE and THREE) */
        var mine = window.LG_PUZZLES && window.LG_PUZZLES[HUND] && window.LG_PUZZLES[HUND][at + 1];
        if (mine && typeof mine.q === "string" && mine.q) return mine.q;
        return lang === "en" && q && typeof q.q === "string" ? q.q : "";
      };
      var load = function (src, then) {
        var s = document.createElement("script");
        s.src = siteRoot() + src; s.async = true;
        s.onload = then; s.onerror = function () { say(""); };
        document.head.appendChild(s);
      };
      var have = window.TURNSOUT_DATA && window.TURNSOUT_DATA[HUND];
      if (have && (lang === "en" || (window.LG_PUZZLES && window.LG_PUZZLES[HUND]))) { say(pick()); return; }
      var words = function () {
        if (lang === "en" || (window.LG_PUZZLES && window.LG_PUZZLES[HUND])) { say(pick()); return; }
        load("assets/lang/" + lang + "/100-of-us.js", function () { say(pick()); });
      };
      if (have) words(); else load("data/100-of-us.js", words);
      window.setTimeout(function () { say(""); }, 6000);        // a slow network: the card goes without the line
    } catch (e) { say(""); }
  }
  /* the reminder button in the player's current state; kept up to date by keepUi() after every tap or change */
  function comebackButton(host, cls, long) {
    var ask = comebackAsk();
    host.textContent = "";
    if (ask === "remind" || ask === "ics") {
      var b = el("button", cls), t = el("span", cls + "-t");
      b.type = "button";
      t.appendChild(icon(ask === "remind" ? "🔔" : "🗓️"));
      t.appendChild(document.createTextNode(ask === "remind" ? comeback(long ? "remind_tomorrow" : "remind") : T("keep.ics")));
      b.appendChild(t);
      if (!long) b.appendChild(el("small", cls + "-s", ask === "remind" ? T("keep.remind_sub") : T("keep.ics_sub")));
      b.addEventListener("click", function () {
        count_(long ? "remind/first" : "remind/card");
        if (ask === "remind") remindOn(); else takeCalendar();
      });
      host.appendChild(b);
    } else if (ask === "set") {
      var on = el("span", cls + "-set");
      on.appendChild(document.createTextNode("✓ " + comeback("remind_set")));
      host.appendChild(on);
    }
    host.setAttribute("data-ask", ask);
    return ask;
  }
  function comebackUi() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-comeback]"), function (h) {
      try { if (typeof h.__render === "function") h.__render(); } catch (e) { /* the offer is optional */ }
    });
  }

  var touchedAt = 0, ourScroll = 0;        // the player's last touch, scroll or key; scrolls we started are not theirs
  function lastTouch() { return touchedAt; }
  function noteTouch() { if (Date.now() > ourScroll) touchedAt = Date.now(); }
  try {
    ["touchstart", "touchmove", "wheel", "keydown", "pointerdown"].forEach(function (ev) { window.addEventListener(ev, noteTouch, { passive: true }); });
    window.addEventListener("scroll", noteTouch, { passive: true });
  } catch (e) { /* no listeners: the card simply keeps its time */ }
  /* the reveal scrolls the page by itself, a moment after the stamp lands, so the stamp sits near the top and the
     explanation shows under it: "there is something here" (24 Oct 2026, Khayyam). Not when motion is reduced. */
  function revealScroll(o) {
    if (reducedMotion()) return;
    var when = Math.max(900, Math.min(num(o.wait) ? o.wait - 300 : 1100, 2200)), started = Date.now();
    window.setTimeout(function () {
      if (touchedAt > started + 250) return;                     // the player moved after the reveal's tap: leave them to it
      var st = document.getElementById("vstamp") || document.getElementById("verdict") || document.getElementById("after");
      if (!st) return;
      var r = st.getBoundingClientRect();
      var to = window.pageYOffset + r.top - Math.round(window.innerHeight * 0.16);
      if (to <= window.pageYOffset + 24) return;                // already there
      ourScroll = Date.now() + 1200;                             // our own scroll events are not the player's
      try { window.scrollTo({ top: to, behavior: "smooth" }); } catch (e) { window.scrollTo(0, to); }
    }, when);
  }
  /* the result in one line, as the stamp and the home tile say it: the stamp's icon, its words, the game's words */
  function resultLine(o) {
    var G = null;
    EVER.forEach(function (x) { if (x.id === o.game) G = x; });
    if (!G || !num(o.day)) return null;
    var r = null;
    try { r = game(G.id)[o.practice ? "practice" : "results"][o.day]; } catch (e) { r = null; }
    if (!r || !G.done(r)) return null;
    var st = stampFor(G, r), says = "";
    try { says = typeof G.says === "function" ? G.says(r) : ""; } catch (e) { says = ""; }
    if (!st && !says) return null;
    var line = el("p", "fin-result" + (st ? " fin-result-" + st.kind : ""));
    if (st) {
      line.setAttribute("data-tier", String(st.tier));
      var i = el("i", "fin-result-icon");
      i.innerHTML = STAMP_ICONS[st.tier];
      line.appendChild(i);
      line.appendChild(el("b", "", st.words));
    }
    if (says && (!st || says !== st.words)) line.appendChild(el("span", "", (st ? " · " : "") + says));
    return line;
  }
  /* a result, or a word game's own headline, beside the wall: made to fit its half of the card, never cut */
  function fitTop(res) {
    try {
      var h = res.querySelector("h2");
      if (!h || !res.clientHeight) return;
      h.style.fontSize = "";
      for (var s = parseFloat(window.getComputedStyle(h).fontSize); s > 17 && (h.scrollWidth > h.clientWidth + 1 || res.scrollHeight > res.clientHeight + 1); s -= 1) h.style.fontSize = (s - 1) + "px";
    } catch (e) { /* as the style sheet has it */ }
  }
  /* the country's line has its room before it comes: a long one takes a smaller letter, nothing under it moves */
  function fitRank(p) {
    try {
      p.style.fontSize = "";
      var room = parseFloat(window.getComputedStyle(p).minHeight);
      p.style.minHeight = room + "px";
      for (var s = parseFloat(window.getComputedStyle(p).fontSize); s > 12 && p.scrollHeight > room + 1 && p.offsetHeight > room + 1; s -= .5) p.style.fontSize = (s - .5) + "px";
    } catch (e) { /* as the style sheet has it */ }
  }
  /* the Tomorrow strip (13 Nov 2026): tomorrow's real question as the hook, the reminder beside it. Its question arrives a moment later
     (the card waits a few seconds); a phone that can be offered nothing and has no question gets no strip at all. */
  function tomorrowStrip() {
    var tmw = el("div", "fin-tmw"), tmt = el("div", "fin-tmw-t"), tmq = el("div", "fin-tmw-q"), tms = el("div", "fin-tmw-side");
    tmw.setAttribute("data-comeback", "");
    tmt.appendChild(el("div", "fin-tmw-k", comeback("tomorrow")));
    tmq.hidden = true;
    tmt.appendChild(tmq);
    tmw.appendChild(tmt);
    tmw.appendChild(tms);
    tmw.__render = function () {
      var ask = comebackButton(tms, "fin-tmw-b", false);
      tmw.hidden = !ask && tmq.hidden;
      tmt.classList.toggle("has-q", !tmq.hidden);
    };
    tmw.__render();
    tomorrowQuestion(function (text) {
      if (!text) return;
      tmq.textContent = text; tmq.hidden = false;
      tmw.__render();
    });
    return tmw;
  }
  /* "Find out who you are" (22 Oct 2026), only while this phone has not finished all nine, and the Anonymous Check-in (4 Nov 2026), while it has
     not checked in for two weeks: two slim halves. Their stores are read here and never written. */
  function finHalves() {
    var halves = el("div", "fin-pair"), n = 0;
    if (!findOutsDone()) {
      var fo = el("a", "fin-more fin-half fin-findout");
      fo.href = here(LG ? LG.href("find-out/") : "../find-out/");
      fo.appendChild(halfWords(T("fin.findout")));
      fo.addEventListener("click", function () { count_("onward-sheet/find-out"); });
      halves.appendChild(fo); n++;
    }
    if (checkinDue()) {
      var ci = el("a", "fin-more fin-half fin-checkin");
      ci.href = here(LG ? LG.href("checkin/") : "../checkin/");
      ci.appendChild(halfWords(checkinLine("fin.checkin")));
      ci.addEventListener("click", function () { count_("onward-sheet/checkin"); });
      halves.appendChild(ci); n++;
    }
    if (!n) return null;
    halves.style.setProperty("--n", String(n));
    return halves;
  }
  /* The day's last card (23 Dec 2026): whichever game is the twelfth. Its first screen is the finished home: the clock, the player's number,
     Play Logicers, Share my day, and the wall, which opens. Under it, in the same scroll: the calm strip, the game's own result (own), then
     what the day's last card always held. word: the language, on a word game's page. */
  function lastCard(sheet, list, fall, own, word) {
    var scroll = el("div", "fw-scroll"), hero = el("div", "hw is-all"), inn = el("div", "hw-in"), words = el("div", "hw-words"), act = el("div", "hw-act");
    var clock = el("p", "hw-eyebrow"), h = el("h2", "hw-h");
    scroll.setAttribute("tabindex", "-1");
    clock.setAttribute("role", "timer");
    allClock(clock, function (p) {                    // midnight: the new day is open
      var a = el("a", "", T("end.next_game") + " \u2192");
      a.href = chainHref(chain()[0]);
      a.addEventListener("click", function () { count_("onward-sheet/new-day"); });
      p.removeAttribute("role"); p.textContent = ""; p.appendChild(a);
    });
    allHead(h);
    words.appendChild(clock); words.appendChild(h);
    act.appendChild(playMore()); act.appendChild(shareButton());
    inn.appendChild(words); inn.appendChild(act);
    hero.appendChild(inn);
    var wall = cardWall(hero, list, -1, fall, "last", inn, act);
    scroll.appendChild(hero);
    var rest = el("div", "fw-rest");
    try { rest.appendChild(dayStrip({ word: word })); } catch (e) { /* the strip is optional */ }
    own.forEach(function (x) { if (x) rest.appendChild(x); });
    try { rest.appendChild(tomorrowStrip()); } catch (e) { /* the way back is optional */ }
    if (typeof window.TurnsOut.saidHook === "function") {        // one line from the player, read by Khayyam before it shows (said.js, 19 Oct 2026)
      var ask = el("div", "fin-said");
      rest.appendChild(ask);
      try { window.TurnsOut.saidHook(ask); } catch (e) { /* the question is optional */ }
    }
    try { var pair = finHalves(); if (pair) rest.appendChild(pair); } catch (e) { /* optional */ }
    var me = el("div", "fw-me");
    try { var line = meKeepLine(); if (line) me.appendChild(line); meCardLine(me); } catch (e) { /* optional */ }
    rest.appendChild(me);
    scroll.appendChild(rest);
    sheet.appendChild(scroll);
    return { wall: wall, rest: rest, scroll: scroll };
  }
  function crossButton(label) {
    var x = el("button", "chip round close fin-x", "×");
    x.type = "button";
    x.setAttribute("aria-label", label || T("site.close"));
    return x;
  }

  /* The card after a daily game. list: the twelve; next: the one the button leads to, or null (the day's last card); fall: the place of the
     box that falls, or -1; other: a day that is not today (practice, a friend's older link), where the wall just stands. */
  function finCard(o, list, next, fall, box, other) {
    var old = document.getElementById("fin");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    window.clearTimeout(finTimer);

    var wrap = el("div", "fin fw" + (next ? "" : " fw-last"));
    wrap.id = "fin";
    var comebackSeen = "";                  // what the way back offered when the card was built ("remind", "ics", "set" or "")
    var scrim = el("div", "fin-scrim");
    wrap.appendChild(scrim);
    var sheet = el("section", "fin-sheet");
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-label", next ? T("fin.aria_next") : T("fin.aria_done"));
    sheet.setAttribute("tabindex", "-1");
    var x = crossButton();
    sheet.appendChild(x);
    /* the result as the stamp and the home say it: "Not far" over "Off by 106 years"; How Sure has none and says "Played!" */
    var rl = null;
    try { rl = resultLine(o); } catch (e) { rl = null; }
    var watching = [], wall, goOn = null, res = null, stats = el("button", "fin-stats", comeback("stay"));
    stats.type = "button";
    if (next) {
      var top = el("div", "fw-top"), act = el("div", "fw-act");
      res = el("div", "fw-res");
      if (rl) {
        var ic = rl.querySelector(".fin-result-icon"), b = rl.querySelector("b"), sp = rl.querySelector("span"), sub = sp ? sp.textContent.replace(/^\s*\u00B7\s*/, "") : "";
        if (ic) res.appendChild(ic);
        res.appendChild(el("h2", "", b ? b.textContent : sub));
        if (b && sub && sub !== b.textContent.replace(/\s*!\s*$/, "")) res.appendChild(el("p", "", sub));      // "Same call!" needs no "Same call" under it
      } else res.appendChild(el("h2", "", T("fin.played")));
      top.appendChild(res);
      wall = cardWall(top, list, placeOf(list, next.id), fall, "card", top, null);
      sheet.appendChild(top);
      if (!other && rl) {
        /* the country's place in this game: the line the world block works out, mirrored here the moment it arrives, so the push to the next
           game carries the team with it. Its room is there from the start: nothing jumps when it comes, late or not at all. */
        var rank = el("p", "fin-rank fw-rank");
        act.appendChild(rank);
        watching.push(watchBelow(box, "#world .wd-place", function (p) {
          var s = el("span", "");
          Array.prototype.forEach.call(p.childNodes, function (n) { s.appendChild(n.cloneNode(true)); });
          rank.textContent = ""; rank.appendChild(s);
          fitRank(rank); rank.classList.add("on");
        }));
      }
      if (!other) { try { act.appendChild(dayBar()); } catch (e) { /* the day's score is optional */ } }
      goOn = nextButton(next);
      act.appendChild(goOn);
      /* the nine daily games are played and the word games wait: many stop here, so the card has tomorrow's question and the reminder too */
      if (next.word && !other && list.every(function (g) { return g.word || g.done; })) {
        try { act.appendChild(tomorrowStrip()); comebackSeen = comebackAsk(); } catch (e) { /* the way back is optional */ }
      }
      act.appendChild(stats);
      sheet.appendChild(act);
    } else {
      var seat = el("div", "fin-world");
      var L = lastCard(sheet, list, fall, [rl, seat], "");
      wall = L.wall;
      watching.push(watchBelow(box, "#world", function (w) { seat.appendChild(w); }));
      L.rest.appendChild(stats);
      /* the Embed button is for people who run a site or a class, so it waits for the last card of the day (12 Nov 2026; never on a phone: CSS) */
      try { L.rest.appendChild(embedButton(o)); } catch (e) { /* the Embed button is optional */ }
      comebackSeen = comebackAsk();
    }
    wrap.appendChild(sheet);

    var fns = [], done = false;
    function onKey(e) { if (e.key === "Escape" && !document.querySelector("dialog[open]")) close(false); }
    function close(toStats) {
      if (done) return;
      done = true;
      document.removeEventListener("keydown", onKey);
      watching.forEach(function (f) { try { if (f) f(); } catch (e) { /* nothing to stop */ } });
      try {                                // the borrowed world box goes back under the game
        var wb = wrap.querySelector("#world");
        if (wb && box && box.parentNode) box.parentNode.appendChild(wb);
      } catch (e) { /* the card simply keeps it */ }
      function away() { wall.off(); if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }
      if (reducedMotion()) away();
      else { wrap.classList.add("fin-out"); window.setTimeout(away, 200); }
      if (toStats) {
        var after = document.getElementById("after");
        if (after) {
          try { after.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" }); }
          catch (e) { after.scrollIntoView(); }
        }
      }
      fns.forEach(function (f) { try { f(); } catch (e) { /* the bar can live without it */ } });
    }
    scrim.addEventListener("click", function () { count_("onward-sheet/away"); close(false); });
    x.addEventListener("click", function () { count_("onward-sheet/away"); close(false); });
    stats.addEventListener("click", function () { count_("onward-sheet/stats"); close(true); });

    /* 24 Oct 2026, Khayyam: "it pops up too fast, people can't really see the results". The card waits after the reveal, and while the
       player is scrolling or touching the page it waits until they have been still for two seconds: it never rises under a reading finger.
       29 Oct 2026, Khayyam: that second wait could start again and again, so a player who kept scrolling never got the card. It may now
       hold the card back by at most FIN_HOLD in all: after that the card is up, finger or not. */
    var wait = Math.max(num(o.wait) ? o.wait : 0, FIN_WAIT), born = Date.now(), latest = born + wait + FIN_HOLD;
    function rise() {
      if (done) return;
      var now = Date.now(), idle = now - lastTouch();
      if (idle < 2000 && now < latest - 50) { finTimer = window.setTimeout(rise, Math.min(2000 - idle + 50, latest - now)); return; }
      document.body.appendChild(wrap);
      if (res) fitTop(res);
      wall.on();
      if (fall >= 0) fell[o.game] = true;
      document.addEventListener("keydown", onKey);
      count_(next ? "onward-sheet/seen" : "onward-sheet/day-done");
      dayMark();
      /* how often the way back is on the card the player sees, to set against the taps ("remind/first", "remind/card") */
      if (comebackSeen === "remind" || comebackSeen === "ics") count_("remind/card-seen");
      /* 12 Nov 2026: on a card that has "Next game", the focus lands on that link, so Enter goes on to the next game. The last card keeps it
         on the card, which has no single way on. */
      try { (goOn || sheet).focus({ preventScroll: true }); } catch (e) { /* no focus */ }
    }
    finTimer = window.setTimeout(rise, wait);
    finShut = function () { fns = []; close(false); };
    return { closed: function (fn) { if (done) fn(); else fns.push(fn); } };
  }

  /* ------------------------------------------------------------------
     The word games' cards (Altitude, Lookalike, Passport build them themselves, in the language they are played in). wordWall() gives such a
     card the wall as its top, with the card's own headline beside it; its own words scroll under it, and Next game stays at the foot, always in
     view. When it was the day's twelfth game, the card is the day's last one. The game says when its answer is out (wordReady): only then are
     the wall and the words of the site in that language asked for, and wordHold() lets the card wait for them for a moment.
     ------------------------------------------------------------------ */
  var spoken = null, spokenIn = "";
  function wordReady(lang) {
    if (EMBED) return Promise.resolve();
    if (spoken && spokenIn === lang) return spoken;
    var again = !!spoken && spokenIn !== lang;
    spokenIn = lang;
    var speak = LG && LG.speak ? LG.speak(lang) : Promise.resolve(true), wall = askAll(["assets/js/wall.js", "assets/js/twelve.js"]).catch(function () { /* the page's own boxes */ });
    spoken = Promise.all([wall, speak.then(function () {
      if (chainNext(chain())) return null;
      /* the day's last card needs the reactions and the question too; they take their words as they load, so they come after the language */
      if (again) { asked["assets/js/world.js"] = null; asked["assets/js/said.js"] = null; }
      return askAll(["assets/js/points.js", "assets/js/world.js", "assets/js/said.js"]).catch(function () { /* the card without them */ });
    })]);
    return spoken;
  }
  var held = "";
  function wordHold(lang, open) {                     // true: the card comes in a moment, by itself (once for each language)
    if (EMBED || held === lang) return false;
    held = lang;
    var gone = false, go = function () { if (gone) return; gone = true; if (!document.getElementById("fin")) open(); };
    wordReady(lang).then(go, go);
    window.setTimeout(go, chainNext(chain()) ? 900 : 2200);
    return true;
  }
  /* c: { wrap, sheet, top, game, lang, label }; the card is on the page already. Gives what is to be done when it closes. */
  function wordWall(c) {
    var list = chain(), next = chainNext(list, c.game), fall = falls(c.game, list) ? placeOf(list, c.game) : -1;
    var h = c.top.querySelector("h2"), x = c.top.querySelector(".fin-x"), kids = [], wall;
    Array.prototype.forEach.call(c.sheet.children, function (k) { if (k !== c.top) kids.push(k); });
    c.sheet.textContent = "";
    c.sheet.classList.remove("fin-full");
    c.sheet.appendChild(x);
    c.wrap.classList.add("fw");
    if (next) {
      var top = el("div", "fw-top"), res = el("div", "fw-res"), scroll = el("div", "fw-scroll"), body = el("div", "fw-body"), foot = el("div", "fw-foot");
      body.setAttribute("data-g", c.game);
      res.appendChild(h);
      top.appendChild(res);
      kids.forEach(function (k) { body.appendChild(k); });
      scroll.setAttribute("tabindex", "-1");
      scroll.appendChild(top); scroll.appendChild(body);
      foot.appendChild(nextButton(next, c.label));
      c.sheet.appendChild(scroll); c.sheet.appendChild(foot);
      wall = cardWall(top, list, placeOf(list, next.id), fall, "card", top, null);
      fitTop(res);
    } else {
      var own = el("section", "fw-own");
      c.wrap.classList.add("fw-last");
      own.setAttribute("data-g", c.game);
      own.appendChild(c.top);
      kids.forEach(function (k) { own.appendChild(k); });
      var L = lastCard(c.sheet, list, fall, [own], c.lang);
      wall = L.wall;
      try { L.rest.appendChild(embedButton({ game: c.game })); } catch (e) { /* the Embed button is optional */ }
      if (fall >= 0) count_("onward-sheet/day-done");
    }
    wall.on();
    if (fall >= 0) fell[c.game] = true;
    dayMark();
    return function () { wall.off(); };
  }

  /* ------------------------------------------------------------------
     The end of the day (17 Oct 2026). When the last of today's daily games is finished, the block at the end of
     the page (the way onward) has nothing left to point to, so it ends the day instead, in one slim card:
       - the time until the new games (the day changes at the player's own midnight);
       - their country's place today, with an invitation to bring friends (assets/js/world.js fills this in);
       - three cells side by side: today's thread on Reddit (r/Logicers), "Tell Khayyam", and "Share my day";
       - on a phone that can keep the site on its home screen, a small offer to (at most once in three days);
       - and, a moment later, a small round photo of Khayyam at the bottom corner with a short hello, like the
         assistant of a website. A tap opens three short questions, all optional. Once a day at most, away for
         3 days after a tap on its cross and for 30 days after a message was sent.
     "Share my day" is one picture and one text of all nine results with no answers in them: a grid of squares (the
     result of each game as one of four colours, in the order of the shelf), so friends see a pattern and wonder.
     Nothing here is shown during a game, and nothing here can break one: every part is wrapped.
     ------------------------------------------------------------------ */
  var DAY_MS = 86400000;
  function eodStore() { return obj(readAll().eod) || {}; }
  function eodUpdate(change) {
    var all = readAll();
    all.eod = obj(all.eod) || {};
    change(all.eod);
    writeAll(all);
    return all.eod;
  }
  function siteRoot() { return /assets\/js\/turnsout\.js/.test(SELF) ? SELF.replace(/assets\/js\/turnsout\.js.*$/, "") : "../"; }
  function onTestServer() { return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname); }
  /* the key of the form service: on the live site only the one above; the checks may give their own */
  function feedbackKey() {
    if (onTestServer()) return typeof window.LOGICERS_FEEDBACK_KEY === "string" ? window.LOGICERS_FEEDBACK_KEY : "";
    return FEEDBACK_KEY;
  }

  /* time until the player's next midnight, in words */
  function untilMidnight(now) {
    var n = now || new Date(), m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 0, 0);
    var mins = Math.max(1, Math.ceil((m.getTime() - n.getTime()) / 60000)), h = Math.floor(mins / 60), r = mins % 60;
    return h ? T("eod.h", { h: h }) + (r ? " " + T("eod.min", { m: r }) : "") : T("eod.min", { m: r });
  }

  /* the countdown of the finished wall (7 Nov 2026, Khayyam: "telling people how much time left until the next round"): every second, to the
     player's own midnight, the moment their games change (allClock, above) */
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function clockLeft(now) {                // "05:12:43" to the player's next midnight
    var n = now || new Date(), m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 0, 0);
    var s = Math.max(0, Math.ceil((m.getTime() - n.getTime()) / 1000));
    return two(Math.floor(s / 3600)) + ":" + two(Math.floor(s % 3600 / 60)) + ":" + two(s % 60);
  }
  /* ---- the result grid: one square per game, in the order of the shelf ---- */
  var SQUARES = [String.fromCodePoint(0x2B1C), String.fromCodePoint(0x1F7E6), String.fromCodePoint(0x1F7EA), String.fromCodePoint(0x1F7E7)];
  var NOT_PLAYED = String.fromCodePoint(0x2B1B);
  function dayRows() {
    return GAMES.map(function (G) {
      var r = null;
      try { r = game(G.id).results[todayOf(G)]; } catch (e) { r = null; }
      r = (r && G.done(r)) ? r : null;
      var t = r && typeof G.tier === "function" ? G.tier(r) : -1;
      return { G: G, r: r, tier: (t >= 0 && t <= 3) ? t : -1 };
    });
  }
  function dayLabel(now) {
    var d = now || new Date();
    try { return LG ? LG.date(d, { day: "numeric", month: "short" }) : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }); } catch (e) { return ""; }
  }
  function scoreWords(s) { return T("day.n_of", { n: s.n, of: s.of }).replace(/<[^>]*>/g, ""); }
  function dayText(rows, now) {
    rows = rows || dayRows();
    var done = rows.filter(function (x) { return !!x.r; }).length, lines = [];
    for (var i = 0; i < rows.length; i += 3) {
      lines.push(rows.slice(i, i + 3).map(function (x) { return x.tier >= 0 ? SQUARES[x.tier] : NOT_PLAYED; }).join(""));
    }
    var s = dayScore();
    return T("eod.day_text", { date: dayLabel(now), n: done, of: rows.length }) + "\n" + lines.join("\n") + (s && s.played ? "\n" + scoreWords(s) : "") +
           "\n" + T("eod.beat_me") + " https://" + (address() || "logicers.com") + (LG && LG.base ? "/" + LG.base.replace(/\/$/, "") : "");
  }
  /* each game's colour on the picture, the same as the light colours in logicers.css */
  var PIC = { hundred: "#2D4FC4", call: "#6A45CC", cousin: "#CF4327", club: "#BE3A82", apart: "#7A5034",
              "else": "#005E16", paint: "#0A5666", owls: "#A55200", local: "#C40045", every: "#C40045", o24: "#0A5666", energy: "#A55200" };
  function rrect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  function wrapWords(c, text, max) {
    var words = String(text).split(" "), lines = [], cur = "";
    words.forEach(function (w) {
      var t = cur ? cur + " " + w : w;
      if (cur && c.measureText(t).width > max) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  /* "My Logicers day": 1080 x 1350. No answers on it: the game's name and how close, as dots (three filled: spot on). */
  function dayPicture(rows, now) {
    var W = 1080, H = 1350, cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    var c = cv.getContext("2d");
    if (!c) return Promise.resolve(null);
    var D = '"Bricolage Grotesque", "Figtree", system-ui, -apple-system, "Segoe UI", sans-serif';
    var T1 = '"Figtree", system-ui, -apple-system, "Segoe UI", sans-serif';
    var ready = (document.fonts && document.fonts.load)
      ? Promise.all([document.fonts.load('800 48px "Bricolage Grotesque"'), document.fonts.load('700 34px "Figtree"')]).then(function () {}, function () {})
      : Promise.resolve();
    return ready.then(function () {
      c.fillStyle = "#F3F4F9"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#15172B"; c.textBaseline = "alphabetic"; c.textAlign = "left";
      var ts = 84; do { c.font = "800 " + ts + "px " + D; ts -= 2; } while (c.measureText(T("eod.my_day")).width > W - 132 && ts > 48);
      c.fillText(T("eod.my_day"), 66, 138);
      c.fillStyle = "#5D6279"; c.font = "700 40px " + T1;
      var done = rows.filter(function (x) { return !!x.r; }).length;
      c.fillText(dayLabel(now) + "  ·  " + T("eod.n_of_played", { n: done, of: rows.length }), 66, 198);
      var tw = 300, th = 280, gap = 24, x0 = 66, y0 = 290, s = dayScore();
      if (s && s.played) {                            // the day's score and its bar of eight, one part for each game with points (26 Dec 2026)
        th = 254; gap = 22; y0 = 360;
        var num1 = String(s.n), rest = scoreWords(s), at = rest.indexOf(num1), tail = at === 0 ? rest.slice(num1.length) : "", bx, bw;
        c.fillStyle = "#15172B"; c.font = "800 88px " + D; if (at !== 0) num1 = rest;
        c.fillText(num1, 62, 306); bx = 62 + c.measureText(num1).width + 12;
        c.fillStyle = "#5D6279"; c.font = "700 40px " + T1; c.fillText(tail.replace(/^\s+/, ""), bx, 306); bx = Math.max(470, bx + c.measureText(tail).width + 30);
        bw = (W - 66 - bx - 7 * 9) / 8;
        s.parts.forEach(function (p, i) {
          var X = bx + i * (bw + 9), f = (p.p || 0) / 100;
          c.save(); rrect(c, X, 270, bw, 30, 12); c.clip(); c.fillStyle = "#D5D8E6"; c.fillRect(X, 270, bw, 30); c.fillStyle = PIC[p.key] || "#2D4FC4"; c.fillRect(X, 270, bw * f, 30); c.restore();
        });
      }
      rows.forEach(function (x, i) {
        var col = i % 3, row = Math.floor(i / 3), px = x0 + col * (tw + gap), py = y0 + row * (th + gap);
        c.fillStyle = x.r ? (PIC[x.G.key] || "#2D4FC4") : "#C9CCDC";
        rrect(c, px, py, tw, th, 38); c.fill();
        c.fillStyle = "#ffffff"; c.textAlign = "left"; c.font = "800 46px " + D;
        wrapWords(c, x.G.name, tw - 56).slice(0, 3).forEach(function (ln, k) { c.fillText(ln, px + 28, py + 70 + k * 50); });
        for (var d = 0; d < 3; d++) {
          c.beginPath(); c.arc(px + 44 + d * 46, py + th - 40, 15, 0, Math.PI * 2);
          if (x.tier > d) { c.fillStyle = "#ffffff"; c.fill(); }
          else { c.lineWidth = 5; c.strokeStyle = "rgba(255,255,255,.7)"; c.stroke(); }
        }
      });
      c.fillStyle = "#15172B"; c.font = "800 52px " + D; c.textAlign = "left";
      c.fillText(T("eod.beat_me"), 66, 1262);
      c.fillStyle = "#5D6279"; c.font = "700 38px " + T1;
      c.fillText((address() || "logicers.com") + (LG && LG.base ? "/" + LG.base.replace(/\/$/, "") : ""), 66, 1314);
      var dots = [["#2D4FC4", 936], ["#CF4327", 978], ["#0D7D73", 1020]];
      dots.forEach(function (d) { c.beginPath(); c.arc(d[1], 1290, 15, 0, Math.PI * 2); c.fillStyle = d[0]; c.fill(); });
      return new Promise(function (resolve) {
        try {                                         // made at once, not with toBlob: that waits for an idle moment, which a busy phone may not have for seconds, and a share window may open only right after the press
          var t = window.atob(cv.toDataURL("image/png").split(",")[1]), a = new Uint8Array(t.length), i;
          for (i = 0; i < t.length; i++) a[i] = t.charCodeAt(i);
          resolve(new Blob([a], { type: "image/png" }));
        } catch (e) { resolve(null); }
      });
    });
  }
  function shareDay(btn) {
    count_("eod/share-day");
    var rows = dayRows(), text = dayText(rows), busy = btn && btn.getAttribute("aria-busy") === "true";
    if (busy) return;
    if (btn) btn.setAttribute("aria-busy", "true");
    function free() { if (btn) btn.removeAttribute("aria-busy"); }
    dayPicture(rows).then(function (blob) {
      if (!blob) { copyText(text); free(); return; }
      var o = { blob: blob, filename: "my-logicers-day.png", text: text };
      return share(o).then(function (how) {
        if (how === "fallback") saveSheet(o, null);
        free();
      });
    }).then(null, function () { free(); });
  }

  /* ------------------------------------------------------------------
     Keep Logicers close (18 Oct 2026, Khayyam: "we have to hook them as soon as they are in and keep them", and the
     offers "should not be hidden, once installed it won't show, same for notifications").
     A slim strip of two halves, side by side, that stands under the way onward after the first finished game, and
     in the card that closes the day. Every half is there until it is done, and then it is gone:
       Add to home screen   until the site is installed (a phone only)
       Play on your phone   on a computer: a QR code of the site; gone once it has been shown
       Daily reminder       until the reminder is on, or the browser has been told no (then the calendar half)
       Calendar reminder    where a reminder cannot be pushed (an iPhone in Safari, or a no): a daily event for the
                            calendar, gone once it has been taken
     The reminder is a push the browser's own service delivers: the phone gives the server (server/live, push.js) its
     push address, the hour it usually plays at, its clock's offset, its streak and the day it last played, and the
     server sends at most ONE push a day (never when the phone has played that day). The key below is the public half of
     the server's signing key (the same text as VAPID_PUBLIC in server/live/wrangler.jsonc); empty means no reminder.
     ------------------------------------------------------------------ */
  var PUSH_KEY = "BHTIP9q1jseMP0W-aAJkMUO6dPLmnkAG0Mdmodw6BKARfNYSrhYxg3pBkeeLEM7TJ_kVbRzYlj6nPTOAei1DRC0";
  /* Two addresses for the same server (27 Oct 2026): live.logicers.com first, because some campus Wi-Fi blocks workers.dev;
     the workers.dev one only when the first gives no answer at all (not even an error) before anything has been heard
     from it, and then for the rest of the page. */
  var PUSH_API = "https://live.logicers.com";
  var PUSH_API_OLD = "https://logicers-live.rza-khay.workers.dev";
  var pushHeard = false, pushOld = false;
  function pushKey() {
    if (onTestServer()) return typeof window.LOGICERS_PUSH_KEY === "string" ? window.LOGICERS_PUSH_KEY : "";
    return PUSH_KEY;
  }
  function swWanted() {
    var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
    return window.location.protocol === "https:" ? !local : (local && window.LOGICERS_SW === true);
  }
  function pushSupported() {
    return !!pushKey() && swWanted() && "serviceWorker" in window.navigator && "PushManager" in window && "Notification" in window;
  }
  function permission() {
    try { return window.Notification.permission; } catch (e) { return "denied"; }
  }
  function swReady() {
    return new Promise(function (resolve, reject) {
      var t = window.setTimeout(function () { reject(new Error("no service worker")); }, 8000);
      window.navigator.serviceWorker.ready.then(function (r) { window.clearTimeout(t); resolve(r); }, function (x) { window.clearTimeout(t); reject(x); });
    });
  }
  function keyBytes(s) {
    var b = atob(String(s).replace(/-/g, "+").replace(/_/g, "/")), out = new Uint8Array(b.length);
    for (var i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
    return out;
  }
  function dayKeyOf(d) { return new Date(d * 86400000).toISOString().slice(0, 10).replace(/-/g, ""); }

  /* the calendar days (the phone's own) on which this browser finished at least one game: practice does not count */
  function siteDays() {
    var all = readAll(), on = {};
    EVER.forEach(function (G) {
      var res = obj(obj(obj(all.games) && all.games[G.id]) && all.games[G.id].results);
      if (!res) return;
      var p = String(G.start).split("-"), first = Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000), today = calendarDay(new Date());
      Object.keys(res).forEach(function (k) {
        var n = Number(k), d = first + n - 1;
        if (n >= 1 && Math.floor(n) === n && d <= today && G.done(res[k])) on[d] = true;
      });
    });
    return on;
  }
  /* the hours of the day at which the last two weeks' first games were finished -> the hour most often (this hour when none yet) */
  function noteHour() {
    var key = dayKeyOf(calendarDay(new Date()));
    var e = eodStore();
    if (e.hrDay === key) return;
    eodUpdate(function (x) {
      var a = Array.isArray(x.hrs) ? x.hrs.filter(function (h) { return typeof h === "number" && h >= 0 && h <= 23; }) : [];
      a.push(new Date().getHours());
      x.hrs = a.slice(-14);
      x.hrDay = key;
    });
  }
  function usualHour() {
    var a = eodStore().hrs, n = {}, best = new Date().getHours(), top = 0;
    if (!Array.isArray(a) || !a.length) return best;
    a.forEach(function (h) { n[h] = (n[h] || 0) + 1; });
    Object.keys(n).forEach(function (h) { if (n[h] > top || (n[h] === top && +h > best)) { top = n[h]; best = +h; } });
    return best;
  }
  function pushState() {
    var on = siteDays(), today = calendarDay(new Date()), res = {}, last = 0;
    Object.keys(on).forEach(function (d) { res[Number(d) - 19000] = 1; last = Math.max(last, Number(d)); });
    var e = eodStore();
    return {
      v: 1, h: usualHour(), z: -new Date().getTimezoneOffset(),
      st: Math.min(9999, streak(res, today - 19000).current), pl: last ? dayKeyOf(last) : "",
      tip: typeof e.tip === "string" ? e.tip : ""
    };
  }
  function pushPost(path, body) {
    var base = pushBase(), init = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
    return window.fetch(base + path, init).then(function (r) {
      if (base === PUSH_API) pushHeard = true;
      return r;
    }, function (err) {
      if (base !== PUSH_API || pushHeard) throw err;      // only the first address, and only while it has never answered
      pushOld = true;
      return window.fetch(PUSH_API_OLD + path, init);
    });
  }
  function pushSend(sub) {
    var s = pushState();
    s.ep = sub.endpoint;
    return pushPost("/push/join", s).then(function (r) {
      if (r && r.ok && s.tip) eodUpdate(function (x) { if (x.tip === s.tip) x.tip = ""; });
      return r;
    });
  }
  /* the phone still says yes: tell the server how it stands (it has played, its streak, its hour). Quiet when it can't. */
  function pushSync(force) {
    try {
      if (!pushSupported() || permission() !== "granted" || eodStore().remind !== 1) return;
      var last = 0;
      try { last = +window.sessionStorage.getItem("logicers-push") || 0; } catch (e) { last = 0; }
      if (!force && Date.now() - last < 30 * 60000) return;
      try { window.sessionStorage.setItem("logicers-push", String(Date.now())); } catch (e) { /* no matter */ }
      swReady().then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) {
        if (sub) return pushSend(sub);
        eodUpdate(function (x) { x.remind = 0; });          // the browser lost it: the half comes back
        keepUi(); remindSettings();
      }).then(null, function () { /* the server or the network is away: the next visit tries again */ });
    } catch (e) { /* a reminder must never break a game */ }
  }
  function remindOn() {
    count_("remind/tap");
    var ask;
    try { ask = permission() === "granted" ? Promise.resolve("granted") : Promise.resolve(window.Notification.requestPermission()); }
    catch (e) { ask = Promise.resolve("denied"); }
    ask.then(function (p) {
      if (p !== "granted") { count_("remind/no"); keepUi(); return; }
      return swReady().then(function (reg) {
        return reg.pushManager.getSubscription().then(function (s) {
          return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(pushKey()) });
        });
      }).then(pushSend).then(function (r) {
        if (!r || !r.ok) throw new Error("server");
        count_("remind/on");
        eodUpdate(function (x) { x.remind = 1; });
        keepUi(); remindSettings();
      });
    }).then(null, function () { count_("remind/failed"); keepUi(); });
  }
  function remindOff() {
    count_("remind/off");
    eodUpdate(function (x) { x.remind = 0; });
    keepUi(); remindSettings();
    try {
      swReady().then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) {
        if (!sub) return;
        var ep = sub.endpoint;
        return pushPost("/push/leave", { v: 1, ep: ep }).then(null, function () {}).then(function () { return sub.unsubscribe(); });
      }).then(null, function () { /* the browser's own switch is still there */ });
    } catch (e) { /* nothing more to do */ }
  }

  /* The calendar half: ONE tap, no choice to make (Khayyam, 18 Oct 2026). A daily event at the hour this phone usually
     plays at, starting tomorrow, with an alarm. Where the calendar is Apple's (an iPhone, an iPad, Safari on a Mac) the tap
     opens the event as the server serves it, and the phone offers "Add to Calendar"; everywhere else it opens Google
     Calendar with the event filled in, for one tap on Save. Nothing is signed in to and nothing is stored. */
  function appleCalendar() {
    var ua = window.navigator.userAgent || "";
    return iOS() || (/Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome\/|Chromium\/|Edg\/|OPR\/|Firefox\//.test(ua));
  }
  function pushBase() {
    return onTestServer() && typeof window.LOGICERS_PUSH_API === "string" && window.LOGICERS_PUSH_API ? window.LOGICERS_PUSH_API : (pushOld ? PUSH_API_OLD : PUSH_API);
  }
  function calendarUrl() {
    var h = usualHour();
    if (appleCalendar()) return pushBase() + "/ics?h=" + h;
    var n = new Date(), t = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, h, 0, 0), end = new Date(t.getTime() + 15 * 60000);
    function p2(v) { return (v < 10 ? "0" : "") + v; }
    function f(d) { return d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + "T" + p2(d.getHours()) + p2(d.getMinutes()) + "00"; }
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(T("keep.cal_title")) +
      "&details=" + encodeURIComponent(T("keep.cal_details") + " https://logicers.com/" + (LG ? LG.base : "")) + "&dates=" + f(t) + "/" + f(end) +
      "&recur=" + encodeURIComponent("RRULE:FREQ=DAILY");
  }
  function takeCalendar() {
    count_("remind/ics");
    var url = calendarUrl();
    eodUpdate(function (x) { x.ics = 1; });
    keepUi();
    try {
      if (appleCalendar()) { window.location.href = url; return; }
      var a = document.createElement("a");                    // a link of its own, in a new tab: this page stays where it is
      a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) { window.location.href = url; }
  }

  /* the QR half, for a computer: the site's own address as a code, drawn with the library the live games use */
  function openQr() {
    count_("qr/tap");
    var dlg = document.getElementById("keep-qr");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "keep-qr";
      dlg.setAttribute("aria-labelledby", "keep-qr-h");
      dlg.innerHTML = '<div class="sheet"><button class="chip round close" type="button" data-close aria-label="' + esc(T("site.close")) + '">×</button>' +
        '<h2 id="keep-qr-h">' + esc(T("keep.qr")) + '</h2><div class="keep-qr-code" id="keep-qr-code" role="img" aria-label="' + esc(T("keep.qr_aria")) + '"></div>' +
        '<p class="quiet">' + esc(T("keep.qr_lead")) + '</p></div>';
      document.body.appendChild(dlg);
    }
    openDialog(dlg);
    function draw() {
      var host = document.getElementById("keep-qr-code");
      if (!host || host.firstChild || !window.qrcodegen) return;
      var Q = window.qrcodegen.QrCode, qr = Q.encodeText("https://logicers.com/" + (LG ? LG.base : "") + "?ref=qr", Q.Ecc.MEDIUM), n = qr.size, pad = 3, d = "";
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (qr.getModule(x, y)) d += "M" + (x + pad) + "," + (y + pad) + "h1v1h-1z";
      host.innerHTML = '<svg viewBox="0 0 ' + (n + pad * 2) + " " + (n + pad * 2) + '" width="220" height="220" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
        '<rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
    }
    if (window.qrcodegen) draw();
    else {
      var s = document.createElement("script");
      s.src = siteRoot() + "live/qrcodegen.js";
      s.onload = draw;
      document.head.appendChild(s);
    }
    eodUpdate(function (x) { x.qr = 1; });
    keepUi();
  }

  /* ---- the strip ---- */
  function keepWant() {
    var e = eodStore(), perm = permission(), sup = pushSupported(), on = sup && perm === "granted" && e.remind === 1;
    var canAsk = sup && perm !== "denied";
    return {
      install: !standalone() && !computer() && (!!installEvent || iOS()),
      qr: computer() && !standalone() && e.qr !== 1,
      remind: canAsk && !on,
      ics: !on && !canAsk && e.ics !== 1
    };
  }
  var keepSeen = {};
  function keepUi() {
    try { comebackUi(); } catch (e) { /* the way back is optional */ }
    var want = keepWant();
    Array.prototype.forEach.call(document.querySelectorAll(".keep"), function (strip) {
      var n = 0;
      Array.prototype.forEach.call(strip.children, function (c) {
        var k = c.getAttribute("data-keep"), show = !!want[k];
        c.hidden = !show;
        if (show) {
          n++;
          if (!keepSeen[k]) { keepSeen[k] = 1; count_(k === "install" ? "eod/app-seen" : k === "qr" ? "qr/seen" : k === "ics" ? "remind/ics-seen" : "remind/seen"); }
        }
      });
      strip.hidden = n === 0;
      strip.style.setProperty("--n", String(Math.max(1, n)));
    });
  }
  function keepCell(kind, ico, label, sub, fn) {
    var b = el("button", "keep-cell");
    b.type = "button"; b.setAttribute("data-keep", kind); b.hidden = true;
    var t = el("span", "keep-t");
    t.appendChild(icon(ico)); t.appendChild(document.createTextNode(label));
    b.appendChild(t); b.appendChild(el("small", "keep-s", sub));
    b.addEventListener("click", fn);
    return b;
  }
  function keepStrip() {
    var strip = el("div", "keep");
    strip.hidden = true;
    strip.setAttribute("aria-label", T("keep.aria"));
    strip.appendChild(keepCell("install", "📲", T("keep.install"), T("keep.install_sub"), askInstall));
    strip.appendChild(keepCell("qr", "📱", T("keep.qr"), T("keep.qr_sub"), openQr));
    strip.appendChild(keepCell("remind", "🔔", T("keep.remind"), T("keep.remind_sub"), remindOn));
    strip.appendChild(keepCell("ics", "🗓️", T("keep.ics"), T("keep.ics_sub"), takeCalendar));
    window.setTimeout(keepUi, 0);
    return strip;
  }
  /* the number on the app's icon: the daily games not yet played today (only an installed app can show it) */
  function badgeUi() {
    try {
      if (!standalone() || !window.navigator.setAppBadge) return;
      var left = GAMES.filter(function (G) { return !playedToday(G); }).length;
      if (left > 0) window.navigator.setAppBadge(left).then(null, function () {});
      else if (window.navigator.clearAppBadge) window.navigator.clearAppBadge().then(null, function () {});
    } catch (e) { /* a badge is only a nicety */ }
  }
  /* the line about the country that the end-of-day card works out (world.js): sent once when it changes */
  function keepTip(text, sig) {
    try {
      if (typeof text !== "string" || !text || eodStore().remind !== 1 || eodStore().tipSig === sig) return;
      eodUpdate(function (x) { x.tip = text.slice(0, 110); x.tipSig = sig; });
      pushSync(true);
    } catch (e) { /* the reminder simply has no country line */ }
  }
  /* the "Daily reminder is on" line with its switch, under the privacy line of every About sheet */
  function remindSettings() {
    var on = pushSupported() && permission() === "granted" && eodStore().remind === 1;
    Array.prototype.forEach.call(document.querySelectorAll("[data-privacy]"), function (host) {
      var next = host.nextElementSibling, has = next && next.hasAttribute("data-keep-set");
      if (!on) { if (has) next.parentNode.removeChild(next); return; }
      if (has) return;
      var p = el("p", "quiet keep-set");
      p.setAttribute("data-keep-set", "");
      p.appendChild(document.createTextNode(T("keep.remind_on") + " "));
      var b = el("button", "", T("keep.turn_off"));
      b.type = "button";
      b.addEventListener("click", remindOff);
      p.appendChild(b);
      host.parentNode.insertBefore(p, host.nextSibling);
    });
  }
  function afterPlay() {
    noteHour();
    badgeUi();
    pushSync(true);
  }

  /* ---- the offer to keep the site on the home screen ---- */
  function askInstall() {
    count_("eod/app-tap");
    if (installEvent) {
      var ev = installEvent;
      try {
        ev.prompt();
        if (ev.userChoice && ev.userChoice.then) ev.userChoice.then(function (c) {
          if (c && c.outcome === "accepted") { installEvent = null; keepUi(); }
        }, function () {});
      } catch (e) { /* the browser's menu still offers it */ }
      return;
    }
    var dlg = document.getElementById("eod-ios");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "eod-ios";
      dlg.setAttribute("aria-labelledby", "eod-ios-h");
      var SHARE = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><path d="M12 15V3m0 0L8 7m4-4 4 4M7 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      var PLUS = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      var pad = /iPad/.test(window.navigator.userAgent || "") || (/Macintosh/.test(window.navigator.userAgent || "") && window.navigator.maxTouchPoints > 1);
      dlg.innerHTML = '<div class="sheet"><button class="chip round close" type="button" data-close aria-label="' + esc(T("site.close")) + '">×</button>' +
        '<h2 id="eod-ios-h">' + esc(T("app.add_title")) + '</h2>' +
        '<ol class="ios-steps"><li><span class="ios-ico">' + SHARE + '</span><span>' + T(pad ? "app.step1_top" : "app.step1_bottom") + '</span></li>' +
        '<li><span class="ios-ico">' + PLUS + '</span><span>' + T("app.step2") + '</span></li></ol>' +
        '<p class="quiet">' + T("app.then") + '</p>' +
        (pad ? '' : '<p class="ios-point" aria-hidden="true">\u2193</p>') + '</div>';
      document.body.appendChild(dlg);
    }
    openDialog(dlg);
  }

  /* ---- Tell Khayyam ---- */
  /* The words of Tell Khayyam and of his message: the site's language (T), or, from a word game (30 Oct 2026), the
     game's own language (tellIn below). The word games' pages carry the English dictionary only; assets/lang/tell.js
     (build_tell.py) holds these lines in all six languages, taken from the six dictionaries. */
  var TX = T, TX_LANG = "";
  var FORM_URL = "https://api.web3forms.com/submit";
  var khayOpen = null;
  function khayReady() { return !!feedbackKey(); }
  function khayFace(size) {
    var i = document.createElement("img");
    i.src = siteRoot() + "assets/img/khayyam.jpg";
    i.alt = "";
    i.width = size; i.height = size;
    i.decoding = "async";
    return i;
  }
  function khayPayload(f) {
    var rows = dayRows();
    return {
      access_key: feedbackKey(),
      subject: "Logicers: a message from a player",
      from_name: "Logicers player",
      botcheck: f.botcheck ? "yes" : "",
      mood: f.mood || "",
      liked_and_disliked: f.liked || "",
      fix_or_build_next: f.next || "",
      day: "Day " + Math.max(1, dayNumber("2026-10-03")) + " (" + dayLabel() + ")",
      games_today: rows.map(function (x) { return x.G.name + ": " + (x.r ? x.G.says(x.r) : "not played"); }).join("; "),
      grid: dayText(rows).split("\n").slice(1, 1 + Math.ceil(rows.length / 3)).join(" / "),
      page: window.location.pathname,
      language: window.navigator.language || "",
      site_language: TX_LANG || (LG ? LG.lang : "en"),          // from a word game: the language it was played in
      screen: ((window.screen && window.screen.width) || 0) + "x" + ((window.screen && window.screen.height) || 0)
    };
  }
  function khaySend(body) {
    var ctl = null, timer = null;
    try { ctl = new window.AbortController(); } catch (e) { ctl = null; }
    if (ctl) timer = window.setTimeout(function () { ctl.abort(); }, 12000);
    return window.fetch(FORM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(body),
      signal: ctl ? ctl.signal : undefined
    }).then(function (res) {
      if (timer) window.clearTimeout(timer);
      return res.json().then(function (j) { return !!(j && j.success); }, function () { return false; });
    }, function () { if (timer) window.clearTimeout(timer); return false; });
  }
  function khayPanel() {
    var dlg = document.getElementById("khay");
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.id = "khay";
    dlg.className = "khay";
    dlg.setAttribute("data-stay", "");                // the frame's tap-outside-to-close must not close this one
    dlg.setAttribute("aria-labelledby", "khay-h");
    var head = el("div", "khay-head");
    var who = el("div", "khay-who");
    who.appendChild(el("b", "", TX("tell.name")));
    who.appendChild(el("span", "", TX("tell.sub")));
    var face = el("span", "khay-photo"); face.appendChild(khayFace(44));
    var x = el("button", "chip round close", "×"); x.type = "button"; x.setAttribute("aria-label", TX("site.close"));
    x.id = "khay-x";
    head.appendChild(face); head.appendChild(who); head.appendChild(x);
    dlg.appendChild(head);
    var form = el("form", "khay-form"); form.id = "khay-form"; form.noValidate = true;
    var intro = el("p", "khay-intro", TX("tell.intro") + " ");
    var more = el("a", "khay-more", TX("site.more_about_me"));     // 19 Oct 2026: a way to reach him directly
    more.href = "https://thekhayyam.com"; more.target = "_blank"; more.rel = "noopener noreferrer";
    more.addEventListener("click", function () { count_("eod/about-me"); });
    intro.appendChild(more);
    form.appendChild(intro);
    var h = el("h2", "sr-only", TX("tell.title")); h.id = "khay-h"; form.appendChild(h);
    form.appendChild(el("p", "khay-q", TX("tell.q_mood")));
    var moods = el("div", "khay-moods"); moods.setAttribute("role", "group"); moods.setAttribute("aria-label", TX("tell.q_mood"));
    [["😍", TX("tell.mood_love")], ["🙂", TX("tell.mood_good")], ["😐", TX("tell.mood_okay")], ["🙁", TX("tell.mood_bad")]].forEach(function (m) {
      var b = el("button", "khay-mood", m[0]); b.type = "button"; b.setAttribute("aria-pressed", "false"); b.setAttribute("aria-label", m[1]); b.setAttribute("data-m", m[0]);
      b.addEventListener("click", function () {
        var on = b.getAttribute("aria-pressed") !== "true";
        Array.prototype.forEach.call(moods.children, function (o) { o.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", on ? "true" : "false");
        sendable();
      });
      moods.appendChild(b);
    });
    form.appendChild(moods);
    function area(id, q, ph) {
      var l = el("label", "khay-q", q); l.setAttribute("for", id); form.appendChild(l);
      var t = el("textarea", "khay-text"); t.id = id; t.rows = 2; t.maxLength = 600; t.placeholder = ph;
      t.addEventListener("input", sendable);
      form.appendChild(t);
      return t;
    }
    var liked = area("khay-liked", TX("tell.q_like"), TX("tell.ph_like"));
    var next = area("khay-next", TX("tell.q_next"), TX("tell.ph_next"));
    var trap = el("input"); trap.type = "checkbox"; trap.name = "botcheck"; trap.tabIndex = -1; trap.setAttribute("aria-hidden", "true"); trap.className = "khay-trap"; trap.id = "khay-trap";
    form.appendChild(trap);
    /* 19 Oct 2026, Khayyam: his message comes last, "right before submitting the feedback", so nobody reads it and forgets to send */
    try { form.appendChild(messageLine("khay-msg-line", TX("msg.read"), "tell")); } catch (e) { /* the message is optional */ }
    var send = el("button", "btn solid khay-send", TX("tell.send")); send.type = "submit"; send.disabled = true; send.id = "khay-send";
    form.appendChild(send);
    var note = el("p", "khay-note"); note.id = "khay-note"; note.setAttribute("role", "status"); form.appendChild(note);
    var thanks = el("div", "khay-thanks"); thanks.id = "khay-thanks"; thanks.hidden = true;
    thanks.appendChild(el("p", "khay-big", TX("tell.thanks")));
    thanks.appendChild(el("p", "", TX("tell.thanks_sub")));
    var done = el("button", "btn ghost", TX("site.close")); done.type = "button"; done.id = "khay-done"; thanks.appendChild(done);
    function sendable() {
      var any = !!(liked.value.trim() || next.value.trim() || moods.querySelector('[aria-pressed="true"]'));
      send.disabled = !any;
    }
    function close() {
      closeDialog(dlg);
      khayOpen = null;
    }
    x.addEventListener("click", close);
    done.addEventListener("click", close);
    dlg.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (send.disabled || send.getAttribute("aria-busy") === "true") return;
      var m = moods.querySelector('[aria-pressed="true"]');
      send.setAttribute("aria-busy", "true"); send.textContent = TX("tell.sending"); note.textContent = "";
      khaySend(khayPayload({ mood: m ? m.getAttribute("data-m") : "", liked: liked.value.trim(), next: next.value.trim(), botcheck: trap.checked })).then(function (ok) {
        send.removeAttribute("aria-busy"); send.textContent = TX("tell.send");
        if (ok) {
          count_("eod/sent");
          eodUpdate(function (s) { s.sent = Date.now(); });
          form.hidden = true; thanks.hidden = false;
          var l = document.getElementById("khay-launch"); if (l && l.parentNode) l.parentNode.removeChild(l);
          try { done.focus(); } catch (er) { /* no focus */ }
        } else {
          note.textContent = TX("tell.failed");
        }
      });
    });
    dlg.appendChild(form);
    dlg.appendChild(thanks);
    document.body.appendChild(dlg);
    return dlg;
  }
  function khayOpenPanel(from) {
    if (!khayReady()) return;
    count_("eod/open-" + from);
    var dlg = khayPanel();
    var l = document.getElementById("khay-launch");
    if (l) l.hidden = true;
    if (typeof dlg.show === "function") { if (!dlg.open) dlg.show(); } else dlg.setAttribute("open", "");
    khayOpen = dlg;
    try { var t = dlg.querySelector(".khay-mood"); if (t) t.focus({ preventScroll: true }); } catch (e) { /* no focus */ }   // not a text box: a phone's keyboard must not open by itself
  }
  /* Tell Khayyam from a word game (30 Oct 2026): the same window, in the language the game is played in */
  function tellWords(code) {
    var D = window.LG_TELL;
    if (!D || !D.en) return null;
    var d = D[code] || D.en, e = D.en;
    return function (k) { return d[k] != null ? d[k] : (e[k] != null ? e[k] : k); };
  }
  function tellIn(code, from) {
    var f = tellWords(code);
    if (!f || !khayReady()) return false;
    var key = window.LG_TELL[code] ? code : "en";
    if (TX_LANG !== key) {                         // the window was built in another language (or not yet): build it again
      ["khay", "khay-msg"].forEach(function (id) {
        var d = document.getElementById(id);
        if (!d) return;
        try { if (d.open) d.close(); } catch (e) { /* no close */ }
        if (d.parentNode) d.parentNode.removeChild(d);
      });
      TX = f; TX_LANG = key;
    }
    khayOpenPanel(from || "word");
    return true;
  }
  /* The two cells every word game's end card carries (30 Oct 2026, Khayyam: "Tell Khayyam" on the word games, and the
     way to the World table's word side). Same cells and look as the daily games' end-of-day strip. */
  function wordStrip(code, siteCode, tableOnly) {
    var f = tellWords(code);
    if (!f) return null;
    var strip = el("div", "eod-strip word-strip"), n = 0;
    if (khayReady() && !tableOnly) {
      var tell = el("button", "eod-cell"); tell.type = "button";
      tell.appendChild(icon("\u2709\ufe0f")); tell.appendChild(el("span", "", f("tell.title")));
      tell.addEventListener("click", function () { tellIn(code, "word"); });
      strip.appendChild(tell); n++;
    }
    var w = el("a", "eod-cell");
    w.href = here(siteRoot() + (siteCode && siteCode !== "en" ? siteCode + "/" : "") + "world/?t=words");
    w.appendChild(icon("\ud83c\udf0d")); w.appendChild(el("span", "", f("world.table")));
    w.addEventListener("click", function () { count_("eod/word-world"); });
    strip.appendChild(w); n++;
    strip.style.setProperty("--n", String(n));
    return strip;
  }
  /* the little round photo and its hello, at the bottom corner, a moment after the day has ended */
  var launchTimer = 0;
  var HELLO_DELAY = 5000;            // long enough for the reveal and the first read of the story to have their moment
  function khayLaunch() {
    if (!khayReady() || document.getElementById("khay-launch")) return;
    var e = eodStore(), today = calendarDay(new Date());
    var away = (num(e.sent) && Date.now() - e.sent < 30 * DAY_MS) || (num(e.hid) && Date.now() - e.hid < 3 * DAY_MS) || e.shown === today;
    if (away) return;
    window.clearTimeout(launchTimer);
    launchTimer = window.setTimeout(function () {
      if (document.getElementById("khay-launch") || (khayOpen && khayOpen.open)) return;
      var box = el("div", "khay-launch"); box.id = "khay-launch";
      var wrap = el("div", "khay-bubble-wrap");
      var bubble = el("button", "khay-bubble"); bubble.type = "button";
      bubble.appendChild(document.createTextNode(T("tell.hi")));
      bubble.appendChild(el("span", "", T("tell.hi_sub")));
      var x = el("button", "khay-x", "×"); x.type = "button"; x.setAttribute("aria-label", T("tell.hide"));
      wrap.appendChild(bubble); wrap.appendChild(x);
      var face = el("button", "khay-face"); face.type = "button"; face.setAttribute("aria-label", T("tell.face_aria"));
      face.appendChild(khayFace(68));
      box.appendChild(wrap); box.appendChild(face);
      document.body.appendChild(box);
      eodUpdate(function (s) { s.shown = today; });
      count_("eod/bubble-seen");
      bubble.addEventListener("click", function () { khayOpenPanel("bubble"); });
      face.addEventListener("click", function () { khayOpenPanel("bubble"); });
      x.addEventListener("click", function () {
        eodUpdate(function (s) { s.hid = Date.now(); });
        count_("eod/bubble-hidden");
        if (box.parentNode) box.parentNode.removeChild(box);
      });
      window.setTimeout(function () { box.classList.add("quiet"); }, 9000);       // the hello fades, the face stays
      /* The face steps aside whenever it would lie over a button the player may be about to press (29 Oct 2026,
         Khayyam: it used to vanish instead, which on the last card was most of the time). First the hello folds
         away and only the face stays in its corner; if the face still covers a button, it rises to just above it.
         With the finish card up, only the card's own big buttons count (the page's lie under the scrim; the small
         chips and the text boxes do not) and the card's own scroll moves them. If nowhere above is free, it stays in its corner, in plain view. It is away only
         while one of the site's windows is open. */
      var avoid = "#share, .eod-strip, .eod-pride, .onward-all, #after .actions";
      var onCard = ".fin-sheet .bx, .fin-sheet .fin-x, .fin-sheet .fw-act, .fin-sheet .hw-act, .fin-sheet .fw-rest";       // the wall's boxes too (23 Dec 2026)
      var raf = 0, beat = 0;
      function duck() {
        raf = 0;
        if (!box.parentNode) { window.clearInterval(beat); return; }
        if (document.querySelector("dialog[open]")) { box.classList.add("duck"); return; }
        box.classList.remove("duck");
        var H = window.innerHeight, sheet = document.querySelector("#fin:not(.fin-out) .fin-sheet"), clip = null, obs = [];
        if (sheet) { var s = sheet.getBoundingClientRect(); clip = { top: Math.max(0, s.top), bottom: Math.min(H, s.bottom), left: s.left, right: s.right }; }
        Array.prototype.forEach.call(document.querySelectorAll(sheet ? onCard : avoid), function (n) {
          var r = n.getBoundingClientRect(), t = r.top, b = r.bottom;
          if (clip) { t = Math.max(t, clip.top); b = Math.min(b, clip.bottom); }   // only the part the card shows
          if (r.width && b - t > 1 && b > 0 && t < H) obs.push({ top: t, bottom: b, left: r.left, right: r.right });
        });
        var cs = window.getComputedStyle(box);
        var base = H - (parseFloat(cs.bottom) || 12), right = window.innerWidth - (parseFloat(cs.right) || 12);
        function at(lift) {                // where the box is with a lift, from its layout size (not its moving picture)
          return { top: base - lift - box.offsetHeight, bottom: base - lift, left: right - box.offsetWidth, right: right };
        }
        function hit(b) {
          return obs.filter(function (r) { return r.bottom > b.top - 6 && r.top < b.bottom + 6 && r.right > b.left - 6 && r.left < b.right + 6; });
        }
        var lift = 0;
        box.classList.remove("aside");
        if (hit(at(0)).length) {
          box.classList.add("aside");      // the hello folds away, the face stays
          for (var i = 0; i < 12; i++) {
            var h = hit(at(lift));
            if (!h.length) break;
            lift = Math.max(lift + 1, base - (Math.min.apply(null, h.map(function (r) { return r.top; })) - 10));
          }
          var b = at(lift);
          /* nowhere above is free: on the page the corner, in plain view; over a card it is away, a button is never under it (23 Dec 2026;
             the day's last card has his photo in its strip) */
          if (b.top < 12 || hit(b).length) { lift = 0; if (sheet) { box.classList.add("duck"); return; } }
        }
        box.style.setProperty("--khay-lift", Math.round(lift) + "px");
      }
      function soon() { if (!raf) raf = window.requestAnimationFrame(duck); }
      document.addEventListener("scroll", soon, { passive: true, capture: true });   // the page's scroll and the card's own
      window.addEventListener("resize", soon);
      beat = window.setInterval(soon, 400);                    // the card rising, the world's box arriving
      duck();
    }, HELLO_DELAY);
  }

  /* ---- a message from Khayyam (19 Oct 2026) ----
     His own words to the players, one small window, the same wherever it is opened from: the line at the
     bottom of the box after every game, the line before Send in Tell Khayyam, and the home page's footer
     (any element marked data-msg opens it). Nothing here can break a game. */
  function messageParas() { return ["msg.p1", "msg.p2", "msg.p3", "msg.p4"].map(function (k) { return TX(k); }); }
  function messageDialog() {
    var dlg = document.getElementById("khay-msg");
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.id = "khay-msg";
    dlg.className = "khay-msg";
    dlg.setAttribute("aria-labelledby", "khay-msg-h");
    var sheet = el("div", "sheet");
    var x = el("button", "chip round close", "×"); x.type = "button"; x.setAttribute("data-close", ""); x.setAttribute("aria-label", TX("site.close"));
    sheet.appendChild(x);
    var head = el("div", "khay-msg-head");
    var face = el("span", "khay-photo"); face.appendChild(khayFace(56));
    head.appendChild(face);
    var h = el("h2", "", TX("msg.title")); h.id = "khay-msg-h";
    head.appendChild(h);
    sheet.appendChild(head);
    messageParas().forEach(function (t) { sheet.appendChild(el("p", "khay-msg-p", t)); });
    var sig = el("p", "khay-msg-sign", TX("msg.sign"));
    sheet.appendChild(sig);
    var more = el("a", "khay-more", TX("site.more_about_me"));
    more.href = "https://thekhayyam.com"; more.target = "_blank"; more.rel = "noopener noreferrer";
    more.addEventListener("click", function () { count_("msg/about-me"); });
    var mp = el("p", "khay-msg-more"); mp.appendChild(more);
    sheet.appendChild(mp);
    dlg.appendChild(sheet);
    document.body.appendChild(dlg);
    return dlg;
  }
  function openMessage(from) {
    count_("msg/open-" + (from || "page"));
    openDialog(messageDialog());
  }
  function messageLine(cls, words, from) {
    var p = el("p", cls);
    var b = el("button", "msg-link", words);
    b.type = "button";
    b.setAttribute("data-msg", from);
    p.appendChild(b);
    return p;
  }
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-msg]") : null;
    if (!t) return;
    e.preventDefault();
    try { openMessage(t.getAttribute("data-msg")); } catch (err) { /* the message is optional */ }
  });

  /* ---- the card itself ---- */
  function icon(emoji) { var i = el("span", "ico", emoji); i.setAttribute("aria-hidden", "true"); return i; }
  /* My Logicers (7 Nov 2026): from the second day played, while this phone keeps no code, one thin line under the card's buttons
     opens me/. The words are the dictionary's once "eod.me_keep" is in the strings docs, else these six. */
  var ME_KEEP = { en: "Keep your streaks on any phone or computer \u2192", it: "Porta le tue serie su ogni telefono o computer \u2192", es: "Lleva tus rachas a cualquier tel\u00E9fono o computadora \u2192",
                  pt: "Leve suas sequ\u00EAncias para qualquer celular ou computador \u2192", fr: "Garde tes s\u00E9ries sur n\u2019importe quel t\u00E9l\u00E9phone ou ordinateur \u2192", tr: "Serilerin her telefonda ve bilgisayarda yan\u0131nda \u2192" };
  function meKeepLine() {
    try { var c = JSON.parse(window.localStorage.getItem("lg.me.v1")); if (c && typeof c.code === "string" && c.code) return null; } catch (e) { /* no code kept here */ }
    if (Object.keys(siteDays()).length < 2) return null;
    var words = "";
    try { if (T.has && T.has("eod.me_keep")) words = T("eod.me_keep"); } catch (e) { /* the words below */ }
    words = words || ME_KEEP[(LG && LG.lang) || "en"] || ME_KEEP.en;
    var a = el("a", "eod-me", words);
    a.href = here(siteRoot() + "me/");
    a.style.cssText = "display:flex;align-items:center;min-height:44px;margin-top:6px;font-weight:800;font-size:.9rem;line-height:1.3;color:var(--c,#2D4FC4);text-decoration:none;-webkit-tap-highlight-color:transparent";
    a.addEventListener("click", function () { count_("eod/me"); });
    if (!meKeepLine.seen) { meKeepLine.seen = 1; count_("eod/me-seen"); }
    return a;
  }
  /* The cards (joint check, 7 Nov 2026): while a card is open (the year card from 1 December through January; a month card
     in the first week of the month, from January 2027), one thin line opens it, until this phone has opened that card once.
     The rules of when a card is open live in me/year/open.js, loaded only then; the line is offered to every phone, with or
     without a code (the card itself says "nothing here yet" when there is nothing). */
  function meCardLine(into) {
    var now = new Date(), m = now.getMonth(), d = now.getDate();
    if (!(m === 11 || m === 0 || (now.getFullYear() >= 2027 && d <= 7))) return;
    var seen = {};
    try { seen = JSON.parse(window.localStorage.getItem("lg.me.cards")) || {}; } catch (e) { seen = {}; }
    function place() {
      try {
        var Y = window.LogicersYear; if (!Y || !into.isConnected) return;
        var cards = Y.cardsOpen(now, null).filter(function (c) { return !seen[c.id] && (c.kind === "year" || d <= 7); });
        if (!cards.length) return;
        var c = cards[0];
        var a = el("a", "eod-me eod-card", Y.label(c, (LG && LG.lang) || "en"));
        a.href = here(siteRoot() + "me/year/" + c.query);
        a.style.cssText = "display:flex;align-items:center;min-height:44px;margin-top:2px;font-weight:800;font-size:.9rem;line-height:1.3;color:var(--c,#2D4FC4);text-decoration:none;-webkit-tap-highlight-color:transparent";
        a.addEventListener("click", function () {
          seen[c.id] = 1;
          try { window.localStorage.setItem("lg.me.cards", JSON.stringify(seen)); } catch (e) { /* then the line shows again */ }
          count_("eod/card");
        });
        into.appendChild(a);
      } catch (e) { /* the card is optional */ }
    }
    if (window.LogicersYear) { place(); return; }
    var sc = document.createElement("script");
    sc.src = siteRoot() + "me/year/open.js"; sc.async = true; sc.onload = place;
    document.head.appendChild(sc);
  }
  function endOfDay(full) {
    var wrap = el("div", "eod");
    if (full) wrap.id = "eod";
    var row = el("div", "eod-row");
    if (full) {
    var clock = el("p", "eod-clock");
    function tick() {
      if (!wrap.parentNode && clock.__tick) { window.clearInterval(clock.__tick); return; }
      clock.innerHTML = T("eod.new_games_in", { t: esc(untilMidnight()) });
    }
    tick();
    clock.__tick = window.setInterval(tick, 30000);
    row.appendChild(clock);
    wrap.appendChild(row);
    }

    var pride = el("div", "eod-pride-wrap");
    pride.id = "eod-pride";
    pride.hidden = true;
    if (full) wrap.appendChild(pride);

    try { wrap.appendChild(keepStrip()); } catch (e) { /* the offers are optional */ }
    var strip = el("div", "eod-strip");
    var cells = 2;
    var thread = el("a", "eod-cell");
    thread.href = REDDIT; thread.target = "_blank"; thread.rel = "noopener noreferrer";
    thread.appendChild(icon("💬")); thread.appendChild(el("span", "", T("eod.thread")));
    thread.addEventListener("click", function () { count_("eod/reddit"); });
    strip.appendChild(thread);
    if (khayReady()) {
      cells++;
      var tell = el("button", "eod-cell"); tell.type = "button"; tell.id = "eod-tell";
      tell.appendChild(icon("✉️")); tell.appendChild(el("span", "", T("tell.title")));
      tell.addEventListener("click", function () { khayOpenPanel("strip"); });
      strip.appendChild(tell);
    }
    var mine = el("button", "eod-cell"); mine.type = "button"; mine.id = "eod-share";
    mine.appendChild(icon("📤")); mine.appendChild(el("span", "", T("eod.share_day")));
    mine.addEventListener("click", function () { shareDay(mine); });
    strip.appendChild(mine);
    strip.style.setProperty("--n", String(cells));
    wrap.appendChild(strip);
    try { var meLine = meKeepLine(); if (meLine) wrap.appendChild(meLine); } catch (e) { /* the offer is optional */ }
    try { meCardLine(wrap); } catch (e) { /* the card is optional too */ }

    if (full && typeof window.TurnsOut.prideHook === "function") {
      try { window.TurnsOut.prideHook(pride); } catch (e) { /* the country's place must never break the end of the day */ }
    }
    if (full) { try { khayLaunch(); } catch (e) { /* the hello is optional */ } }
    return wrap;
  }

  function count_(name) { count(name); }

  /* ------------------------------------------------------------------
     The installable app (11 Oct 2026). A web app manifest and a service worker (sw.js at the root)
     let a phone keep Logicers on its home screen and open it full screen, at once, even offline.
     The service worker runs on the live site only; on the checks' own server it runs only when a
     check asks for it (window.LOGICERS_SW), so every other check sees the site as it always was.
     The browser's own install offer is kept quiet (nothing pops up by itself); the About sheet
     offers it instead, and on an iPhone, which has no such offer, it says how.
     ------------------------------------------------------------------ */
  var installEvent = null;
  function standalone() {
    try { return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true; }
    catch (e) { return false; }
  }
  function iOS() {
    var ua = window.navigator.userAgent || "";
    return /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && window.navigator.maxTouchPoints > 1);
  }
  function appStart() {
    if (swWanted() && "serviceWorker" in window.navigator) {
      var root = /assets\/js\/turnsout\.js/.test(SELF) ? SELF.replace(/assets\/js\/turnsout\.js.*$/, "") : "/";
      try { window.navigator.serviceWorker.register(root + "sw.js").catch(function () { /* the site works without it */ }); }
      catch (e) { /* the site works without it */ }
    }
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();                       // no banner of the browser's own: the About sheet offers it
      installEvent = e;
      appUi();
    });
    window.addEventListener("appinstalled", function () {
      installEvent = null; count_("app/installed");
      appUi();
    });
    if (standalone()) {
      try {
        if (!window.sessionStorage.getItem("logicers-app")) { window.sessionStorage.setItem("logicers-app", "1"); count_("app/open"); }
      } catch (e) { /* counting is never needed */ }
    }
    appUi();
    try { remindSettings(); badgeUi(); pushSync(false); } catch (e) { /* the reminder is optional */ }
  }
  function appUi() {                           // the About sheet's section, wherever it is on the page
    try { keepUi(); } catch (e) { /* the offers are optional */ }
    var on = document.getElementById("app-on");
    if (!on) return;
    var add = document.getElementById("app-add"), ios = document.getElementById("app-ios"), other = document.getElementById("app-other");
    var inApp = standalone();
    on.hidden = !inApp;
    add.hidden = inApp || !installEvent;
    ios.hidden = inApp || !iOS();
    other.hidden = inApp || !!installEvent || iOS();
    var go = document.getElementById("app-add-go");
    if (go && !go.__wired) {
      go.__wired = true;
      go.addEventListener("click", function () {
        if (!installEvent) return;
        var ev = installEvent;
        try {
          ev.prompt();
          if (ev.userChoice && ev.userChoice.then) ev.userChoice.then(function (c) {
            if (c && c.outcome === "accepted") installEvent = null;
            appUi();
          }, function () {});
        } catch (e) { /* the browser's menu still offers it */ }
      });
    }
  }
  if (EMBED) { /* no home-screen app, no service worker inside someone else's page */ }
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", appStart);
  else appStart();

  /* Today's word games (30 Oct 2026): Altitude, Lookalike and Passport are not daily games of the list above (their own pages,
     their own storage, one page for all six languages), but the home's Today card counts them and each one's end card
     leads to the next one not played yet. The first day of each is the START of its script (altitude.js, lookalike.js,
     passport.js); a game keeps the day it was finished in `main` (the first language played that day). */
  var WORDS = [
    { id: "altitude", key: "altitude", store: "altitude:v1", start: "2026-10-28", name: "Altitude", href: "altitude/", mins: 2 },
    { id: "lookalike", key: "lookalike", store: "lookalike:v1", start: "2026-10-29", name: "Lookalike", href: "lookalike/", mins: 1 },
    { id: "passport", key: "passport", store: "passport:v1", start: "2026-10-29", name: "Passport", href: "passport/", mins: 1 }
  ];
  function wordDone(w) {
    try {
      var s = JSON.parse(window.localStorage.getItem(w.store) || "null"), d = Math.max(1, dayNumber(w.start));
      return !!(s && s.main && (s.main[d] || s.main[String(d)]));
    } catch (e) { return false; }
  }
  noteBefore();                                      // what was played already when this page opened

  /* ------------------------------------------------------------------
     Leaving a game that is not finished (30 Dec 2026, Khayyam: "this should show when someone tries to leave the game as 'you want to leave the game or skip this and play the
     next one?' this will keep them in the game"). A tap on Logicers, at the top of today's game, asks: Next game, Keep playing or Leave. Nothing is asked when the game is
     finished, on another day's game, inside someone else's page, or when no other game is left.
     The browser's Back button is left alone, always: Google counts a page that changes it as spam since 15 June 2026 ("back button hijacking"). Who goes back finds
     Skip beside Play on the home page (twelve.js).
     ------------------------------------------------------------------ */
  function leaving() {
    var key = document.body && document.body.getAttribute("data-g"), me = null, mark = document.querySelector(".bar a.wordmark"), q = new URLSearchParams(window.location.search), box = null;
    if (EMBED || !mark || !key) return;
    chain().forEach(function (g) { if (g.key === key) me = g; });
    if (!me) return;
    var G = GAMES.filter(function (x) { return x.id === me.id; })[0];
    if (q.has("p") || (q.has("d") && !(G && Number(q.get("d")) === todayOf(G)))) return;                 // yesterday's game, a friend's older link
    if (!me.done) opened(me.id);
    mark.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var list = chain(), next = list.some(function (g) { return g.id === me.id && g.done; }) ? null : skipTo(list, me.id);
      if (!next) return;
      e.preventDefault();
      var up = false, show = function () { if (up) return; up = true; ask_(next); };
      /* a word game is played in a language of its own: the question speaks it too */
      if (me.word && LG && LG.speak && LG.lang !== embedLang()) { LG.speak(embedLang()).then(show, show); window.setTimeout(show, 1200); } else show();
    });
    function ask_(next) {
      if (box) { closeDialog(box); box.remove(); }
      box = el("dialog", "leave"); box.id = "dlg-leave"; box.setAttribute("aria-labelledby", "leave-title");
      var sheet = el("div", "sheet"), h = el("h2", "", T("leave.h")), go = el("a", "hw-go"), row = el("div", "leave-row"), stay = el("button", "hw-share", T("leave.stay")), out = el("a", "hw-share", T("leave.go"));
      h.id = "leave-title";
      go.href = chainHref(next); go.setAttribute("data-g", next.key);
      go.insertAdjacentHTML("beforeend", PLAY);
      var words = el("span", "fin-next-words"); words.appendChild(el("b", "", T("end.next_game"))); words.appendChild(el("small", "", takes(next))); go.appendChild(words);
      go.addEventListener("click", function () { skipGame(me.id); count_("skip/" + me.id); });
      stay.type = "button"; stay.addEventListener("click", function () { count_("leave/stay"); closeDialog(box); });
      out.href = mark.href; out.addEventListener("click", function () { count_("leave/" + me.id); });
      row.appendChild(stay); row.appendChild(out);
      sheet.appendChild(h); sheet.appendChild(go); sheet.appendChild(row); box.appendChild(sheet);
      box.addEventListener("click", function (e) { if (e.target === box) closeDialog(box); });
      document.body.appendChild(box);
      openDialog(box);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", leaving); else leaving();

  window.TurnsOut = {
    relabel: relabel,
    game: game,
    update: update,
    dayNumber: dayNumber,
    streak: streak,
    share: share,
    copyText: copyText,
    openDialog: openDialog,
    closeDialog: closeDialog,
    wireDialogs: wireDialogs,
    here: here,
    fixLocalLinks: fixLocalLinks,
    count: count,
    counting: counterOn,               // whether this page counts visits (its privacy line says so only then)
    address: address,
    figure: figure,
    colour: colour,
    message: openMessage,              // the message to the players (19 Oct 2026)
    MISS: "#f0b429",
    reducedMotion: reducedMotion,
    stamp: stamp,
    app: { standalone: standalone, installable: function () { return !!installEvent; }, ui: appUi },
    keepTip: keepTip,
    stampFor: stampFor,
    GAMES: GAMES,
    RETIRED: RETIRED,                  // off the list, their days still count in the streak (26 Dec 2026)
    dayScore: dayScore, dayBar: dayBar, // one score for the whole day (26 Dec 2026)
    pipFill: pipFill,
    WORDS: WORDS,
    wordDone: wordDone,
    chain: chain,                      // the twelve games of the day in their order, with what is played (23 Dec 2026)
    chainNext: chainNext,
    chainHref: chainHref,
    skip: skipGame,                    // skipping a game for today (30 Dec 2026)
    canSkip: canSkip,
    dayMark: dayMark,
    strip: dayStrip,                   // the calm strip of a day whose nine daily games are played
    allDay: { head: allHead, clock: allClock, play: playMore, share: shareButton, number: myNumber },
    wordReady: wordReady, wordHold: wordHold, wordWall: wordWall,        // a word game's card with the wall as its top
    wordStrip: wordStrip,              // Tell Khayyam + the World table's word side, for a word game's end card (30 Oct 2026)
    embedButton: embedButton,          // the Embed button and its sheet, for a word game's end card (11 Nov 2026)
    tellIn: tellIn,
    GROUP: GROUP,
    group: group,
    groupUpdate: groupUpdate,
    duels: duels,
    duelsUpdate: duelsUpdate,
    roomsStore: roomsStore,
    roomsUpdate: roomsUpdate,
    worldStore: worldStore,
    worldUpdate: worldUpdate,
    siteRoot: siteRoot,
    todayOf: todayOf,
    playedToday: playedToday,
    onward: onward,
    cardOff: cardOff,
    eod: { text: dayText, until: untilMidnight, rows: dayRows, picture: dayPicture }
  };

  privacyNotes();
  startCounter();
  if (EMBED) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", embedStart); else embedStart(); }

  /* My Logicers in the header (7 Nov 2026, Khayyam: "a window Me or My Logicers on top next to Streak, but not too big"): one
     round chip, the size of the "?", right after the streak chip, on every page that has one. A person's outline; filled in
     the page's purple once this phone keeps a code. Its name is said by the label (the page's own name in six languages). */
  var ME_NAME = { en: "My Logicers", it: "Il mio Logicers", es: "Mi Logicers", pt: "Meu Logicers", fr: "Mon Logicers", tr: "Logicers\u2019\u0131m" };
  function meChip() {
    try {
      if (document.getElementById("me-chip")) return;
      var streak = document.querySelector(".tools .chip.streak, .bar-tools #streak-chip, .bar-tools .chip.streak");
      if (!streak || !streak.parentNode) return;
      var kept = false;
      try { var c = JSON.parse(window.localStorage.getItem("lg.me.v1")); kept = !!(c && typeof c.code === "string" && c.code); } catch (e) { /* no code kept here */ }
      if (!document.getElementById("me-chip-style")) {
        var st = document.createElement("style"); st.id = "me-chip-style";
        st.textContent = ".chip.me-chip{--mc:#5B3FC4;color:var(--mc);text-decoration:none}" +
          ".chip.me-chip svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}" +
          ".chip.me-chip.on{background:var(--mc);color:#fff;box-shadow:none}.chip.me-chip.on svg{fill:currentColor;stroke:none}" +
          ".chip.me-chip{--mc:#B7A4FF}.chip.me-chip.on{color:#15102E}" +
          "@media (max-width:460px){.chip.me-chip svg{width:18px;height:18px}}" +
          ".site-bar.me-tight .logo .word{display:none}.bar.me-tight a.wordmark{gap:0;font-size:0}";
        document.head.appendChild(st);
      }
      var a = document.createElement("a");
      a.id = "me-chip"; a.className = "chip round me-chip" + (kept ? " on" : "");
      a.href = here(siteRoot() + "me/");
      var name = ME_NAME[(LG && LG.lang) || "en"] || ME_NAME.en;
      a.setAttribute("aria-label", name); a.title = name;
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 20.2c.6-3.9 3.6-6.2 7.2-6.2s6.6 2.3 7.2 6.2"/></svg>';
      a.addEventListener("click", function () { count_("me/chip" + (kept ? "-on" : "")); });
      streak.parentNode.insertBefore(a, streak.nextSibling);
      /* the wordmark gives way first, as on the narrowest phones: the word shows whole or not at all (only the three dots),
         never cut in half. Measured again when the bar changes width (a longer streak, a turned phone, a new language). */
      var bar = streak.closest(".site-bar, .bar");
      if (bar) {
        var fit = function () {
          var logo = bar.querySelector(".logo") || bar.querySelector("a.wordmark");
          if (!logo) return;
          bar.classList.remove("me-tight");
          if (logo.scrollWidth > logo.clientWidth + 1) bar.classList.add("me-tight");
        };
        fit();
        if (window.ResizeObserver) new ResizeObserver(function () { window.requestAnimationFrame(fit); }).observe(bar);
        else window.addEventListener("resize", fit);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
      }
    } catch (e) { /* the chip is optional */ }
  }
  if (EMBED) { /* the header is not shown in a frame */ }
  else if (document.readyState === "loading" && !document.querySelector(".tools .chip.streak")) document.addEventListener("DOMContentLoaded", meChip); else meChip();       // at once where the bar is there: nothing in it moves later

  /* My Logicers (joint check, 7 Nov 2026): a phone that keeps a code loads the two scripts that send its record to the
     server after every finish (assets/js/me.js wraps TurnsOut.count, so no game changes). Any other phone loads nothing. */
  try {
    if (window.localStorage.getItem("lg.me.v1")) ["me-stats", "me"].forEach(function (f) {
      var s = document.createElement("script"); s.src = siteRoot() + "assets/js/" + f + ".js"; s.async = false; document.head.appendChild(s);
    });
  } catch (e) { /* My Logicers is optional */ }
})();
