/* Logicers: "You are Logicer №2,354" (20 Oct 2026, Khayyam: "it has to be written in an explicitly visible way with maybe
   some colours"). A browser that has finished its first game is given the next number, once, by the site's own server
   (server/live/src/totals.js keeps only the running total: not who got which number, no address). The number is kept
   in this browser beside the world's marks (TurnsOut.worldStore), so it is never asked for again. A browser that has
   not finished a game yet sees the number it would get, "Finish a game to be Logicer №2,355": an invitation, and the
   total in view for anyone curious how many play. A player who left their results out of the world's counts is never
   given a number and sees the total alone. Home page only. Nothing here can break a game: every step is wrapped, and
   the whole file does nothing when the world's server is off. */
(function () {
  "use strict";
  var TO = window.TurnsOut, W = window.LogicersWorld, LG = window.LG, T = LG ? LG.t : function (k) { return k; };
  if (!TO || !W || !W.on()) return;
  var box = document.getElementById("logicer");
  if (!box) return;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = String(text);
    return e;
  }
  function soFar(n) { return T.n(n, "logicer.so_far", { n: fmt(n) }); }
  function fmt(n) { try { return Number(n).toLocaleString(LG ? LG.locale : "en-US"); } catch (e) { return String(n); } }
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function since(d) {
    var s = String(d || "");
    if (!/^\d{8}$/.test(s)) return "";
    var m = +s.slice(4, 6) - 1, day = +s.slice(6, 8);
    var when = m >= 0 && m < 12 && day > 0 ? (LG ? LG.date(new Date(+s.slice(0, 4), m, day), { day: "numeric", month: "short" }) : day + " " + MONTHS[m]) : "";
    return when ? " · " + T("logicer.since", { date: when }) : "";
  }
  function mine() {
    try {
      var L = TO.worldStore().logicer;
      return L && typeof L === "object" && Number.isInteger(L.n) && L.n > 0 ? L : null;
    } catch (e) { return null; }
  }
  /* has this browser finished at least one daily game, ever (practice does not count: the games' own rule),
     or at least one find-out (B3, 22 Oct 2026, Khayyam: "anyone doing anything on the website is a Logicer") */
  function played() {
    return playedDaily() || playedFindOut() || playedCheckin() || made();
  }
  /* or made something here (24 Dec 2026): a game of their own, a live game or a room hosted, a game in the Studio (studio/bridge.js leaves
     the mark). A teacher who only makes games is a Logicer too. Read only, never written. me/me.js did() has the same list. */
  function made() {
    try {
      var g = JSON.parse(window.localStorage.getItem("logicers-make:games"));
      if (Array.isArray(g) && g.length) return true;
      if (window.localStorage.getItem("logicers-studio:made") || window.localStorage.getItem("lg.findout.room.host")) return true;
      var ck = JSON.parse(window.localStorage.getItem("lg.checkin.v1"));
      if (ck && Array.isArray(ck.hosts) && ck.hosts.length) return true;
      for (var i = 0; i < window.localStorage.length; i++) if (/^logicers-live:host:/.test(window.localStorage.key(i) || "")) return true;
    } catch (e) { /* nothing readable */ }
    return false;
  }
  /* the Anonymous Check-in (4 Nov 2026, Khayyam: every check-in counts for the Logicer number): checkin/ keeps its
     check-ins under "lg.checkin.v1", one entry per finished check-in in "history". Read only, never written. */
  function playedCheckin() {
    try {
      var st = JSON.parse(window.localStorage.getItem("lg.checkin.v1"));
      var h = st && st.history;
      if (!Array.isArray(h)) return false;
      for (var i = 0; i < h.length; i++) if (h[i] && typeof h[i].who === "number") return true;
      return false;
    } catch (e) { return false; }
  }
  function playedDaily() {
    try {
      return TO.GAMES.concat(TO.RETIRED || []).some(function (G) {
        var res = TO.game(G.id).results;
        return Object.keys(res).some(function (k) { try { return !!G.done(res[k]); } catch (e) { return false; } });
      });
    } catch (e) { return false; }
  }
  /* find-out/find-out.js keeps its games under "lg.findout.v1": one with a result that did not fail to score is
     finished. Read only, never written. */
  function playedFindOut() {
    try {
      var st = JSON.parse(window.localStorage.getItem("lg.findout.v1"));
      var g = st && st.games;
      if (!g || typeof g !== "object") return false;
      for (var n = 1; n <= 9; n++) if (g[n] && g[n].result && g[n].result.scored !== false) return true;
      return false;
    } catch (e) { return false; }
  }
  function left() { try { return TO.worldStore().off === true; } catch (e) { return false; } }

  function draw(label, big, small, fresh) {
    box.textContent = "";
    box.classList.toggle("fresh", !!fresh);
    box.appendChild(el("span", "logicer-label", label));
    box.appendChild(el("span", "logicer-big", big));
    box.appendChild(el("span", "logicer-small", small));
    box.hidden = false;
  }
  function show(total, L, fresh) {
    if (L) draw(T("logicer.you_are"), T("logicer.number", { n: fmt(L.n) }), T("logicer.of_total", { n: fmt(Math.max(total, L.n)) }), fresh);
    else if (left()) draw(T("logicer.so_far_label"), "№" + fmt(total), T("logicer.all_finished"), false);
    else draw(T("logicer.finish_to_be"), T("logicer.number", { n: fmt(total + 1) }), "", false);
  }

  function start() {
    var L = mine();
    W.post("/count/view", {}).then(function (r) {
      if (r.status !== 200 || !r.data || !Number.isInteger(r.data.n)) return;
      var total = r.data.n;
      if (L || left() || !played()) { show(total, L, false); return; }
      /* a first finished game and no number yet: ask once */
      W.post("/count/join", {}).then(function (j) {
        if (j.status !== 200 || !j.data || !Number.isInteger(j.data.n) || j.data.n < 1) { show(total, null, false); return; }
        var have = mine();                                    // another tab may have been quicker
        if (!have) {
          try { TO.worldUpdate(function (w) { w.logicer = { n: j.data.n, d: W.todayKey() }; }); } catch (e) { /* kept for this visit only */ }
          have = { n: j.data.n, d: W.todayKey() };
          TO.count("logicer/joined");
        }
        show(Math.max(total, j.data.n), have, true);
      }, function () { show(total, null, false); });
    }, function () { /* the line stays hidden */ });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
