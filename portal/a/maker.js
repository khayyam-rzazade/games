/* Play Logicers — the claim pages and the maker's form (chat J, 20 Nov 2026, plan 2.20). Never indexed, never kept by the
   edge. Since chat N (22 Nov 2026) in the game's language (the form: ?l=, else the browser's): every word comes from the
   page's data (#pl-data words: claim.*, maker.*, f.kind and the kinds), none from this file. portal.js runs on them too (the
   add sheet, the device's id); this file does the rest:
     /claim/?g=<id>    Get your line (POST /api/claim/code: a code and a secret only this device gets, kept for this tab in
                       sessionStorage "portal.claim"), then Check (POST /api/claim/check: the Worker opens the game's page and
                       looks for the line)
     /claim/<token>/   Claim it (POST /api/claim/token): the single-use link of the weekly email; nothing is used before the tap
     /maker/           the maker's form: the key on this device (localStorage "portal.maker"; or pasted), the maker's name, and
                       for each game its line, its kind (POST /api/maker, /api/maker/edit) and its logo (POST /api/maker/pic:
                       PNG, JPEG or WebP, at most 150 KB, 256 px at least; it shows once the queue said yes); under a
                       listed game, the switch "play it here" (chat Inside, 27 Nov 2026) and the optional badge: its two pictures and the HTML to copy (chat X, 23 Nov 2026)
   It also keeps which maker the key opens and its games ("portal.makerof"), so portal.js shows Edit on their pages.
   Under a game's stars (chat Hooks), how its players did: the day in 7 bars, only a % (chat Score, 16 Dec 2026).
   A claim that gives a key shows it once and keeps it on the device. Everything is built with the DOM (createElement,
   textContent): nothing a maker types becomes markup, and the CSP forbids inline script and style. */
(function () {
  "use strict";
  var doc = document;
  var D = {};
  try { D = JSON.parse(doc.getElementById("pl-data").textContent) || {}; } catch (e) { D = {}; }
  var W = D.words || {};
  /* a word with its marks filled; each value is set apart (U+2068 … U+2069), so a name in another direction keeps its place
     in a right-to-left sentence and the sentence keeps its own (chat R) */
  function w(k, marks) { var s = W[k] == null ? "" : String(W[k]); return marks ? s.replace(/\{([a-z]+)\}/g, function (m, x) { return marks[x] != null ? "\u2068" + marks[x] + "\u2069" : m; }) : s; }
  var NF = null;
  try { NF = new Intl.NumberFormat(D.nt || D.tag || "en"); } catch (e) { NF = null; }
  function fmt(n) { return NF ? NF.format(n) : String(n); }
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = String(text); return e; }
  function get(k, s) { try { return (s || window.localStorage).getItem(k); } catch (e) { return null; } }
  function put(k, v, s) { try { (s || window.localStorage).setItem(k, v); } catch (e) { /* not kept */ } }
  function drop(k, s) { try { (s || window.localStorage).removeItem(k); } catch (e) { /* none */ } }
  var KEY = "portal.maker", KEY_OK = /^[a-z2-7]{24}$/;
  function keyOf() { var k = (get(KEY) || "").trim().toLowerCase(); return KEY_OK.test(k) ? k : ""; }
  function keepMakerOf(slug, games, add) {
    var o = null;
    try { o = JSON.parse(get("portal.makerof") || "null"); } catch (e) { o = null; }
    var list = add && o && o.slug === slug && Array.isArray(o.games) ? o.games.slice(0, 200) : [];
    games.forEach(function (g) { if (list.indexOf(g) < 0) list.push(g); });
    put("portal.makerof", JSON.stringify({ slug: slug, games: list }));
  }
  function post(path, body) {
    return window.fetch(path, { method: "POST", credentials: "omit", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, e: r.status === 429 ? "busy" : "server" }; }); })
      .catch(function () { return { ok: false, e: "server" }; });
  }
  function busy(b, on) { if (!b) return; if (on) { b.setAttribute("aria-busy", "true"); b.disabled = true; } else { b.removeAttribute("aria-busy"); b.disabled = false; } }
  function errs(box, key) {
    $$(".claim-err", box).forEach(function (p) { p.hidden = p.getAttribute("data-e") !== key; });
    if (key && !$('.claim-err[data-e="' + key + '"]', box)) { var s = $('.claim-err[data-e="server"]', box); if (s) s.hidden = false; }
  }
  function focus(e) { if (!e) return; if (!e.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(e.tagName)) e.setAttribute("tabindex", "-1"); try { e.focus({ preventScroll: false }); } catch (x) { e.focus(); } }

  /* Copy: the text of the element named by data-copy; the button says Copied for a moment */
  doc.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-copy]") : null;
    if (!b) return;
    var t = doc.getElementById(b.getAttribute("data-copy"));
    if (!t) return;
    var text = t.textContent || "", done = function () { var was = b.textContent; b.textContent = W["claim.copied"] || was; window.setTimeout(function () { b.textContent = was; }, 1400); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { pick(t); });
    else pick(t);
  });
  function pick(t) { var r = doc.createRange(); r.selectNodeContents(t); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }

  /* ---- a claim that worked: the key once (kept on this device), or "with your other games" ---- */
  function claimed(box, j) {
    var ok = $("#claim-ok", box);
    $$(".claim-steps, .claim-token, .claim-err, .claim-other", box).forEach(function (x) { x.hidden = true; });
    if (j.key && KEY_OK.test(j.key)) {
      put(KEY, j.key);
      $(".claim-keybox", ok).hidden = false;
      $("#claim-key", ok).textContent = j.key;
    }
    $(".claim-joined", ok).hidden = j.how !== "joined";
    if (j.maker && j.maker.slug) keepMakerOf(j.maker.slug, [j.game], !j.key || j.how === "rotated");
    drop("portal.claim", window.sessionStorage);
    ok.hidden = false;
    focus($("#claim-ok-h", ok));
  }

  /* ---- /claim/?g=<id> ---- */
  function claimPage() {
    var box = $(".claim"), game = box && box.getAttribute("data-game");
    if (!box || !game) return;
    var get1 = $("#claim-get"), check = $("#claim-check"), codeBox = $(".claim-code", box), line = $("#claim-line");
    var mine = null;
    try { mine = JSON.parse(get("portal.claim", window.sessionStorage) || "null"); } catch (e) { mine = null; }
    function show(m) {
      mine = m;
      line.textContent = m.line;
      codeBox.hidden = false;
      check.disabled = false;
      get1.textContent = w("claim.again");
      get1.classList.remove("btn-send");
    }
    if (mine && mine.g === game && /^[a-z2-7]{24}$/.test(mine.s || "") && mine.line) show(mine);
    get1.addEventListener("click", function () {
      errs(box, null); busy(get1, true);
      post("/api/claim/code", { game: game }).then(function (j) {
        busy(get1, false);
        if (!j || !j.ok) { errs(box, j && j.e); return; }
        var m = { g: game, s: j.s, line: j.line };
        put("portal.claim", JSON.stringify(m), window.sessionStorage);
        show(m);
        focus(line);
      });
    });
    check.addEventListener("click", function () {
      if (!mine) return;
      errs(box, null); busy(check, true);
      post("/api/claim/check", { game: game, s: mine.s, key: keyOf() || undefined }).then(function (j) {
        busy(check, false);
        if (j && j.ok) return claimed(box, j);
        errs(box, j && j.e);
        if (j && j.e === "nocode") { mine = null; codeBox.hidden = true; check.disabled = true; drop("portal.claim", window.sessionStorage); }
        var shown = $(".claim-err:not([hidden])", box);
        if (shown) focus(shown);
      });
    });
  }

  /* ---- /claim/<token>/ ---- */
  function linkPage() {
    var box = $(".claim"), b = $("#claim-token");
    if (!box || !b) return;
    b.addEventListener("click", function () {
      errs(box, null); busy(b, true);
      post("/api/claim/token", { token: box.getAttribute("data-token"), key: keyOf() || undefined }).then(function (j) {
        busy(b, false);
        if (j && j.ok) return claimed(box, j);
        errs(box, j && j.e);
        if (j && j.e === "token") b.hidden = true;
      });
    });
  }

  /* ---- /maker/ ---- */
  var SPRITE = (function () { var u = $("svg use"); var h = u ? u.getAttribute("href") || "" : ""; return h.split("#")[0] || "/a/icons.svg"; })();
  var SVG = "http://www.w3.org/2000/svg";              // the SVG namespace, not an address
  function icon(id) {
    var s = doc.createElementNS(SVG, "svg"), u = doc.createElementNS(SVG, "use");
    s.setAttribute("class", "ico"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    u.setAttribute("href", SPRITE + "#" + id); s.appendChild(u);
    return s;
  }
  function say(e) { return w(e === "server" || !W["maker.e_" + e] ? "claim.e_server" : "maker.e_" + e); }   // field blocked busy nogame, else server
  function note(p, text, ok) { p.textContent = text; p.classList.toggle("is-ok", !!ok); p.hidden = !text; }
  function makerPage() {
    var root = $("#maker"), nokey = $("#maker-nokey"), main = $("#maker-main"), keyform = $("#maker-keyform"), namef = $("#maker-namef"), list = $("#maker-games");
    if (!root) return;
    var key = keyOf();
    function noKey(e) { main.hidden = true; nokey.hidden = false; errs(keyform, e || null); if (e) focus($('.claim-err[data-e="' + e + '"]', keyform)); }
    function open(k, typed) {
      return post("/api/maker", { key: k }).then(function (j) {
        if (!j || !j.ok) {
          if (!typed && j && j.e === "key") drop(KEY);           // a key that no longer opens anything (a newer claim replaced it)
          noKey(typed || (j && j.e !== "key") ? (j && j.e) || "server" : "key");
          return;
        }
        key = k; put(KEY, k);
        keepMakerOf(j.maker.slug, (j.games || []).map(function (g) { return g.id; }), false);
        nokey.hidden = true; main.hidden = false;
        namef.elements.namedItem("name").value = j.maker.name;
        var pg = $("#maker-page");
        if (pg) { pg.setAttribute("href", "/m/" + j.maker.slug + "/?l=" + encodeURIComponent(D.lang || "en")); pg.hidden = !(j.games || []).some(function (g) { return g.status === "listed"; }); }
        while (list.firstChild) list.removeChild(list.firstChild);
        (j.games || []).forEach(function (g) { list.appendChild(card(g)); });
      });
    }
    keyform.addEventListener("submit", function (e) {
      e.preventDefault();
      var k = (keyform.elements.namedItem("key").value || "").trim().toLowerCase().replace(/\s+/g, "");
      if (!KEY_OK.test(k)) { errs(keyform, "key"); return; }
      open(k, true);
    });
    namef.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = $(".maker-msg", namef), b = $("button", namef);
      busy(b, true);
      post("/api/maker/edit", { key: key, name: (namef.elements.namedItem("name").value || "").trim() }).then(function (j) {
        busy(b, false);
        if (j && j.ok) { namef.elements.namedItem("name").value = j.maker.name; note(msg, w("maker.saved"), true); return; }
        if (j && j.e === "key") return noKey("key");
        note(msg, say(j && j.e), false);
      });
    });
    $("#maker-forget").addEventListener("click", function () { drop(KEY); drop("portal.makerof"); key = ""; keyform.reset(); noKey(null); });
    if (key) open(key, false); else noKey(null);
  }
  var NAMES = D.kindNames || {}, LANGN = D.langNames || {};
  function card(g) {
    var a = el("article", "maker-card");
    a.setAttribute("data-game", g.id);
    var h = el("h2", "maker-card-h");
    var nm = g.page ? el("a", "maker-card-a", g.name) : el("span", null, g.name), ln = el("span", "maker-card-lang", LANGN[g.lang] || g.lang);
    if (g.page) nm.setAttribute("href", g.page);
    nm.dir = "auto"; ln.dir = "auto"; ln.setAttribute("lang", g.lang);
    h.appendChild(nm); h.appendChild(ln);
    a.appendChild(h);
    if (g.status !== "listed") a.appendChild(el("p", "claim-p", w("maker.off")));
    var f = el("form", "maker-gamef");
    f.setAttribute("novalidate", "");
    var lab = el("label", "fld"), inp = el("input");
    lab.appendChild(el("span", "fld-l", w("maker.line", { lang: LANGN[g.lang] || g.lang })));
    inp.name = "line"; inp.maxLength = 60; inp.value = g.line || ""; inp.setAttribute("lang", g.lang); inp.dir = "auto"; inp.autocomplete = "off";
    lab.appendChild(inp);
    var count = el("span", "card-count");
    var paint = function () { var n = Array.from(inp.value).length; count.textContent = fmt(n) + "/" + fmt(60); count.classList.toggle("is-over", n > 60); };
    inp.addEventListener("input", paint); paint();
    lab.appendChild(count);
    f.appendChild(lab);
    var fs = el("fieldset", "fld fld-kind"), lg = el("legend", "fld-l", w("f.kind")), ks = el("div", "kinds");
    fs.appendChild(lg);
    (D.kinds || []).forEach(function (k) {
      var o = el("label", "kind-opt"), r = el("input");
      r.type = "radio"; r.name = "kind"; r.value = k; if (k === g.kind) r.checked = true;
      o.appendChild(r); o.appendChild(icon("k-" + k)); o.appendChild(el("span", "kind-opt-t", NAMES[k] || k));
      ks.appendChild(o);
    });
    fs.appendChild(ks); f.appendChild(fs);
    var b = el("button", "btn btn-send", w("maker.save")); b.type = "submit"; f.appendChild(b);
    var msg = el("p", "maker-msg"); msg.setAttribute("role", "status"); msg.hidden = true; f.appendChild(msg);
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var k = $('input[name="kind"]:checked', f), body = { key: keyOf(), game: g.id, line: (inp.value || "").trim() };
      if (k) body.kind = k.value;
      busy(b, true);
      post("/api/maker/edit", body).then(function (j) {
        busy(b, false);
        if (j && j.ok) { inp.value = j.game.line; paint(); note(msg, w("maker.saved"), true); return; }
        if (j && j.e === "field" && j.field === "line") inp.setAttribute("aria-invalid", "true");
        note(msg, say(j && j.e), false);
      });
    });
    inp.addEventListener("input", function () { inp.removeAttribute("aria-invalid"); });
    a.appendChild(f);
    if (g.status === "listed") a.appendChild(framePart(g));
    if (g.stars && (g.stars.n || (g.stars.comments || []).length)) a.appendChild(starsPart(g));
    if (g.chart && window.PL && window.PL.drawBars) a.appendChild(resPart(g.chart));
    a.appendChild(logoForm(g));
    if (g.badge) a.appendChild(badgePart(g));
    return a;
  }

  /* the game's stars, to its maker only (chat Hooks, 12 Dec 2026; H7): the average (one decimal), how many rated it, and its newest
     comments as text. The pages never show the number of ratings; this form does. Numbers only, and c.comment over the comments. */
  function starsPart(g) {
    var s = g.stars, box = el("section", "maker-stars"), top = el("p", "maker-stars-n");
    var rf = null; try { rf = new Intl.NumberFormat(D.nt || D.tag || "en", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); } catch (e) { rf = null; }
    top.setAttribute("dir", "ltr");
    if (s.n) {
      top.appendChild(icon("i-rate"));
      top.appendChild(el("b", "maker-stars-v", typeof s.avg === "number" ? (rf ? rf.format(s.avg) : s.avg.toFixed(1)) : ""));
      top.appendChild(el("span", "maker-stars-c", "· " + fmt(s.n)));
      box.appendChild(top);
    }
    if ((s.comments || []).length) {
      box.appendChild(el("h3", "maker-stars-h", w("c.comment")));
      var ol = el("ol", "cms maker-cms");
      s.comments.forEach(function (c) {
        var li = el("li", "cm"), h = el("p", "cm-h"), t = el("p", "cm-t", c.text), d = new Date(c.made), tm = el("time", "cm-d");
        if (c.name) { var nm = el("b", "cm-n", c.name); nm.setAttribute("dir", "auto"); h.appendChild(nm); }
        tm.setAttribute("datetime", d.toISOString().slice(0, 10));
        try { tm.textContent = new Intl.DateTimeFormat(D.nt || D.tag || "en", { day: "numeric", month: "short", timeZone: "UTC" }).format(d); } catch (e) { tm.textContent = d.toISOString().slice(0, 10); }
        h.appendChild(tm); t.setAttribute("dir", "auto");
        li.appendChild(h); li.appendChild(t); ol.appendChild(li);
      });
      box.appendChild(ol);
    }
    return box;
  }
  /* how the game's players did (chat Score, 16 Dec 2026; claude/play-best-14dec.md S4): the same 7 bars as on its page, today's, or
     yesterday's under the date; only a %, never how many. portal.js draws them (window.PL.drawBars), as in the sheet after a game */
  function resPart(c) {
    var box = el("section", "rb maker-res"), h = el("h3", "rb-h", c.today ? w("res.today") : window.PL.dayText(new Date(c.day + "T12:00:00Z"), D.ot || D.tag || "en")), ol = el("ol", "rb-l");
    ol.setAttribute("role", "list"); ol.setAttribute("dir", "ltr");
    window.PL.drawBars(ol, c.bars);
    box.appendChild(h); box.appendChild(ol);
    return box;
  }
  /* the switch under a listed game (chat Inside, 27 Nov 2026): on by default; on, players play the game inside Play Logicers where its
     site allows it, off, on its own site. It saves at once (POST /api/maker/edit { frame }); the line under it says what on means. */
  function framePart(g) {
    var box = el("section", "maker-frame"), id = "frame-" + g.id, pid = "frame-p-" + g.id;
    var lab = el("label", "maker-frame-l"), cb = el("input", "maker-frame-cb"), t = el("span", "maker-frame-t", w("maker.frame"));
    cb.type = "checkbox"; cb.id = id; cb.setAttribute("role", "switch"); cb.setAttribute("aria-describedby", pid); cb.checked = g.frame !== false;
    lab.appendChild(cb); lab.appendChild(t);
    box.appendChild(lab);
    var p = el("p", "maker-frame-p", w("maker.frame_p")); p.id = pid;
    box.appendChild(p);
    var msg = el("p", "maker-msg"); msg.setAttribute("role", "status"); msg.hidden = true;
    box.appendChild(msg);
    cb.addEventListener("change", function () {
      var want = cb.checked;
      cb.disabled = true;
      post("/api/maker/edit", { key: keyOf(), game: g.id, frame: want }).then(function (j) {
        cb.disabled = false;
        if (j && j.ok) { cb.checked = j.game.frame !== false; note(msg, w("maker.saved"), true); return; }
        cb.checked = !want;
        if (j && j.e === "key") return;
        note(msg, say(j && j.e), false);
      });
    });
    return box;
  }

  /* the optional badge (chat X, 23 Nov 2026): a listed game only; two small pictures (for a light page and a dark one), the
     chosen one's HTML and Copy. Offered, never asked: nothing about it anywhere else. */
  function badgePart(g) {
    var b = g.badge, box = el("section", "maker-badge"), id = "badge-" + g.id, hid = "badge-h-" + g.id;
    box.setAttribute("aria-labelledby", hid);
    var h = el("h3", "maker-logo-h", w("maker.badge")); h.id = hid;
    box.appendChild(h);
    box.appendChild(el("p", "maker-badge-p", w("maker.badge_p")));
    var picks = el("div", "maker-badge-picks"), code = el("code", "maker-badge-code");
    code.id = id; code.dir = "ltr";
    [[b.pic, b.html, "light"], [b.pic_d, b.html_d, "dark"]].forEach(function (v, i) {
      var btn = el("button", "maker-badge-pick is-" + v[2]), img = el("img");
      btn.type = "button"; btn.setAttribute("aria-pressed", i ? "false" : "true"); btn.setAttribute("aria-controls", id); btn.setAttribute("aria-label", b.alt);
      img.src = v[0]; img.width = b.w; img.height = b.h; img.alt = ""; img.decoding = "async";
      btn.appendChild(img);
      btn.addEventListener("click", function () {
        $$(".maker-badge-pick", picks).forEach(function (x) { x.setAttribute("aria-pressed", x === btn ? "true" : "false"); });
        code.textContent = v[1];
      });
      picks.appendChild(btn);
    });
    code.textContent = b.html;
    box.appendChild(picks);
    var row = el("div", "claim-code maker-badge-copy"), cp = el("button", "btn btn-copy", w("claim.copy"));
    cp.type = "button"; cp.setAttribute("data-copy", id);
    row.appendChild(code); row.appendChild(cp);
    box.appendChild(row);
    return box;
  }

  /* the logo: a picture of the maker's own, square is best; it waits for a look in the queue, then shows on the coins */
  var PIC_MAX = 150 * 1024, PIC_TYPES = ["image/png", "image/jpeg", "image/webp"];
  function logoForm(g) {
    var f = el("form", "maker-logo"), id = "logo-" + g.id;
    f.setAttribute("novalidate", "");
    f.appendChild(el("h3", "maker-logo-h", w("maker.logo")));
    var row = el("div", "maker-logo-row"), view = el("div", "maker-logo-view"), now = el("img", "maker-logo-img");
    now.alt = ""; now.width = 96; now.height = 96;
    if (g.pic) now.src = g.pic; else now.hidden = true;
    view.appendChild(now);
    if (!g.pic) view.appendChild(icon("k-" + g.kind));
    row.appendChild(view);
    var side = el("div", "maker-logo-side");
    var state = el("p", "maker-logo-state", w(g.pic_wait ? "maker.logo_wait" : g.pic ? "maker.logo_on" : "maker.logo_how"));
    side.appendChild(state);
    var lab = el("label", "btn maker-logo-pick"), inp = el("input", "maker-logo-file");
    inp.type = "file"; inp.accept = PIC_TYPES.join(","); inp.id = id;
    lab.appendChild(inp); lab.appendChild(el("span", null, w(g.pic || g.pic_wait ? "maker.pick2" : "maker.pick")));
    side.appendChild(lab);
    var send = el("button", "btn btn-send maker-logo-send", w("maker.send")); send.type = "submit"; send.hidden = true;
    side.appendChild(send);
    var msg = el("p", "maker-msg"); msg.setAttribute("role", "status"); msg.hidden = true;
    side.appendChild(msg);
    row.appendChild(side);
    f.appendChild(row);
    var data = null;
    inp.addEventListener("change", function () {
      var file = inp.files && inp.files[0];
      data = null; send.hidden = true; note(msg, "", false);
      if (!file) return;
      if (PIC_TYPES.indexOf(file.type) < 0) { note(msg, say("type"), false); return; }
      if (file.size > PIC_MAX) { note(msg, say("big"), false); return; }
      var r = new FileReader();
      r.onload = function () {
        data = String(r.result || "");
        if (!/^data:image\/(png|jpeg|webp);base64,/.test(data)) { data = null; note(msg, say("type"), false); return; }
        now.src = data; now.hidden = false;
        var ic = $("svg", view); if (ic) view.removeChild(ic);
        send.hidden = false;
        focus(send);
      };
      r.onerror = function () { note(msg, say("bad"), false); };
      r.readAsDataURL(file);
    });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!data) return;
      busy(send, true);
      post("/api/maker/pic", { key: keyOf(), game: g.id, data: data }).then(function (j) {
        busy(send, false);
        if (j && j.ok) { send.hidden = true; data = null; state.textContent = w(j.state === "ok" ? "maker.logo_on" : "maker.logo_sent"); note(msg, "", false); focus(state); return; }
        note(msg, say(j && (j.why || j.e)), false);
      });
    });
    return f;
  }

  if (D.page === "claim") claimPage();
  else if (D.page === "claimlink") linkPage();
  else if (D.page === "maker") makerPage();
})();
