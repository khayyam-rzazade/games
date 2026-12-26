/* One field for every code (out of the home page's own script since 25 Dec 2026: the home page's window and together/ share it). */
(function () {
  "use strict";
  /* Join with a code (23 Oct 2026; one field for every kind since 24 Dec 2026: a screen says "logicers.com, with the code", and nobody knows which
   kind of code theirs is). The code's shape says where it goes: 7 letters, a saved game; 10 letters and digits, a room of the daily games;
   5 letters, a live game or a find-out room; 6 letters, a check-in or a Studio game. Two kinds share 5 and two share 6: a code with an L is a live
   game (the others have no L), and otherwise one server is asked whether the code is its own (find-out rooms, the Studio; neither counts wrong
   codes). No answer in time: the more likely one, whose own page says when there is no such code. The code goes to that page after the "#".
   Taps count home/join/<kind>; a row of "Build your own" counts home/build/<row>. */
  var LG = window.LG, T = LG ? LG.t : function (k) { return k; };
  var LOCAL = /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
  function to(path, tail) { return (LG ? LG.href(path) : path) + "#" + tail; }
  /* does this server know the code? The second address only when nothing comes back from the first (some campus Wi-Fi blocks one of them) */
  function knows(urls) {
    return new Promise(function (done) {
      if (!window.fetch) { done(false); return; }
      window.setTimeout(function () { done(false); }, 3000);
      (function next(i) {
        if (i >= urls.length) { done(false); return; }
        window.fetch(urls[i], { cache: "no-store", credentials: "omit" }).then(function (r) { done(r.status === 200); }, function () { next(i + 1); });
      })(0);
    });
  }
  /* { kind, href } for what was typed or pasted (a join link too), or null when it cannot be a code */
  function find(text) {
    var v = String(text || "").trim();
    if (/#/.test(v)) v = v.replace(/^.*#(r=)?/, "").replace(/\..*$/, "");
    v = v.replace(/[\s.\-]/g, "");
    var U = v.toUpperCase(), low = v.toLowerCase();
    if (/^[BCDFGHJKLMNPQRSTVWXZ]{7}$/.test(U)) return Promise.resolve({ kind: "live", href: to("live/", U) });
    if (/^[23456789abcdefghjkmnpqrstvwxyz]{10}$/.test(low)) return Promise.resolve({ kind: "daily", href: to("room/", "r=" + low) });
    if (/^[BCDFGHJKLMNPQRSTVWXZ]{5}$/.test(U)) {
      var live = { kind: "live", href: to("live/", U) };
      if (/L/.test(U)) return Promise.resolve(live);
      return knows(["https://findout-room.logicers.com/room/" + U, "https://logicers-findout-room.rza-khay.workers.dev/room/" + U])
        .then(function (yes) { return yes ? { kind: "findout", href: to("find-out/room/", U) } : live; });
    }
    if (/^[BCDFGHJKMNPQRSTVWXZ]{6}$/.test(U)) return knows(["https://by.logicers.com/code/" + U, "https://logicers-studio.rza-khay.workers.dev/code/" + U])
      .then(function (yes) { return yes ? { kind: "studio", href: "https://by.logicers.com/c/" + U } : { kind: "checkin", href: to("checkin/room/", U) }; });
    return null;
  }
  window.LogicersCode = find;                                // together/ asks it too, and the checks
  Array.prototype.forEach.call(document.querySelectorAll("form.xp-code"), function (form) {
    var inp = form.querySelector(".xp-code-in"), say = form.querySelector(".xp-say"), busy = false;
    inp.addEventListener("input", function () { form.classList.remove("bad"); say.textContent = ""; });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return;
      var f = find(inp.value);
      if (!f) { form.classList.remove("bad"); void form.offsetWidth; form.classList.add("bad"); say.textContent = T("home.code_wrong"); inp.focus(); return; }
      busy = true; form.setAttribute("aria-busy", "true");
      f.then(function (x) {
        busy = false; form.removeAttribute("aria-busy");
        if (window.TurnsOut) window.TurnsOut.count("home/join/" + x.kind);
        window.location.href = x.href;
      });
    });
  });
})();
