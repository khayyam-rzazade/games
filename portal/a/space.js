/* Play Logicers — Lists on the device (chat Look, 7 Dec 2026; claude/play-lists-6dec.md; the calls: server/portal/README.md,
   "Lists"). Loaded where it is needed: a list's own page has it from the start; a language's page, a kind page and a game page load
   it (with space.css) only when New list or add to a list is tapped (portal.js loadSpace). It shares Play's own pieces through
   window.PL (portal.js): the words, the storage, the search's one matching function, the run, Yours.
     - New list and Edit: one sheet. The name, a line under it, the maker's name; the games, found by search in any language (the
       search sheet's matching) or all of Yours in one tap, put in order by dragging or with the arrows; joining on or off; Delete.
       A new list's key is drawn here and never leaves the device but in its edit link (/s/<code>/#k=<key>: the part after # never
       reaches the server); the list's page then shows that link once
     - add to a list: the lists this device made, each a button that puts the game in or takes it out, and New list with the game
     - a list's page: today on this device as a ring ("3/5"), Play (the run: the first game not played today; one that plays inside
       Play opens its inside page, whose Next game goes on through the list in any language; any other opens on its own site while the
       run waits here), Save (every game into Yours), Share (the QR code, the link, the phone's own share sheet), Join, the members'
       table (me first; a name opens its games of the day and, where results are on, what each pasted), Leave, Report; with the key
       Edit, Embed, Delete and taking a member out
   Every word is the page's own (#pl-data). No inline style, no HTML strings: the CSP forbids them, so everything is built with the
   DOM, as in portal.js. A person's words (a list's name, a member's name, a result) are only ever text. */
(function () {
  "use strict";
  var P = window.PL;
  if (!P || window.PLS) return;
  var doc = document, D = P.D, W = P.W, LANG = P.LANG, $ = P.$, $$ = P.$$;
  var SP_CODE = /^[23456789abcdefghjkmnpqrstvwxyz]{10}$/, SECRET = /^[A-Za-z0-9_-]{32}$/, MID = /^[23456789abcdefghjkmnpqrstvwxyz]{8}$/;
  var LANG_OK = /^[a-z]{2,3}(-[a-z]{4})?$/, PIC = /^\/p\/[a-z0-9-]{1,40}\/[0-9a-f]{16}\.(png|jpg|webp)$/, LOGO = /^[a-z0-9]{2,12}$/;
  var MAX = 40, FIND_MAX = 24;

  /* ---- small pieces ---- */
  function w(k) { return W[k] == null ? "" : String(W[k]); }
  var BLOCKED = w("maker.e_blocked") || (D.sp && typeof D.sp.e === "string" ? D.sp.e : "");
  /* h("tag.class.class", { attribute: value, text, on: { event: fn } }, [children]) */
  function h(sel, at, kids) {
    var p = sel.split("."), el = doc.createElement(p[0]);
    if (p.length > 1) el.className = p.slice(1).join(" ");
    if (at) Object.keys(at).forEach(function (k) {
      var v = at[k];
      if (v == null || v === false) return;
      if (k === "text") el.textContent = v;
      else if (k === "on") Object.keys(v).forEach(function (e) { el.addEventListener(e, v[e]); });
      else if (k === "hidden") el.hidden = true;
      else el.setAttribute(k, v === true ? "" : String(v));
    });
    (kids || []).forEach(function (c) { if (c != null && c !== false) el.appendChild(typeof c === "string" ? doc.createTextNode(c) : c); });
    return el;
  }
  function ico(id, cls) { return P.icon(id, cls); }
  function focus(el) { if (el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } } }
  function secret() {
    var b = new Uint8Array(24), s = "";
    window.crypto.getRandomValues(b);
    for (var i = 0; i < 24; i++) s += String.fromCharCode(b[i]);
    return window.btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function getJson(u) { return window.fetch(u, { credentials: "omit" }).then(function (r) { return r.json().catch(function () { return { ok: false, e: r.status === 429 ? "busy" : "server" }; }); }); }
  function busy(b, on) { if (!b) return; if (on) b.setAttribute("aria-busy", "true"); else b.removeAttribute("aria-busy"); }

  /* ---- a game as the sheets show it, from any of the shapes the API gives ---- */
  function shape(g, lang) {
    if (!g || !P.GAME_ID.test(g.id || "") || typeof g.name !== "string") return null;
    var lg = !!g.logicers, l = LANG_OK.test(g.lang || "") ? g.lang : lang || LANG;
    return { id: g.id, name: g.name, kind: P.KIND_OK.test(g.kind || "") ? g.kind : "other", ring: /^t\d{1,2}$/.test(g.ring || "") ? g.ring : P.ringOf(g.id),
      pic: !lg && PIC.test(g.pic || "") ? g.pic : "", logo: lg && LOGO.test(g.logo || "") ? g.logo : "", logicers: lg, lang: l,
      slug: !lg && /^[a-z0-9-]{1,64}$/.test(g.slug || "") ? g.slug : "", url: P.SAFE.test(g.url || "") ? g.url : "",
      inside: !lg && !!g.inside };                         // it plays inside Play: only such a game goes into a list (chat Playlist)
  }
  function coin(g) { return P.spCoin({ id: g.id, kind: g.kind, ring: g.ring, pic: g.pic, logo: g.logo, name: g.name }); }   // its letters (chat Polish, P4)
  /* a code box, as the claim's: the text, left to right, and Copy (Copied for a moment) */
  function copy(text, btn) {
    var t = btn && $("span", btn);
    var done = function () { if (!t) return; t.textContent = w("claim.copied"); window.setTimeout(function () { t.textContent = w("claim.copy"); }, 2000); };
    var old = function () {
      var ta = h("textarea.vh", { readonly: true, "aria-hidden": "true", tabindex: "-1" });
      ta.value = text; doc.body.appendChild(ta); ta.select();
      try { if (doc.execCommand("copy")) done(); } catch (e) { /* the text is there to select by hand */ }
      doc.body.removeChild(ta);
      focus(btn);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, old); else old();
  }
  function codeBox(text, cls) {
    var b = h("button.btn.btn-copy", { type: "button" }, [ico("i-copy"), h("span", { text: w("claim.copy") })]);
    b.addEventListener("click", function () { copy(text, b); });
    return h("div.claim-code.sp-code" + (cls ? "." + cls : ""), {}, [h("code", { dir: "ltr", text: text }), b]);
  }

  /* ---- the sheets: Play's own (dialog.sheet; portal.js closes any on ×, on the shade and on Escape) ---- */
  var ERR = { words: BLOCKED, taken: w("sp.taken"), full: w("sp.full"), busy: w("f.e_busy"), gone: w("nf") };
  function errKey(e) {
    return e === "link" || e === "words" ? "words" : e === "taken" || e === "full" ? e
      : /^(gone|hidden|key|nomember|nojoin|nogame|noresults)$/.test(e || "") ? "gone" : "busy";
  }
  function sheet(id, title, cls) {
    var old = doc.getElementById(id);
    if (old) { if (old.open && old.close) old.close(); old.parentNode.removeChild(old); }
    var form = h("form.sheet-form", { novalidate: true });
    var dlg = h("dialog.sheet.sheet-sp" + (cls ? "." + cls : ""), { id: id, "aria-labelledby": id + "-h" }, [form]);
    form.appendChild(h("span.sheet-grab", { "aria-hidden": "true" }));
    form.appendChild(h("h2.sheet-h", { id: id + "-h", dir: "auto", text: title }));
    form.appendChild(h("button.sheet-x", { type: "button", "data-close": true, "aria-label": w("close") }, [ico("i-close")]));
    doc.body.appendChild(dlg);
    dlg.addEventListener("close", function () { var o = dlg.plOpener; if (o && doc.contains(o)) focus(o); dlg.plOpener = null; });
    return { dlg: dlg, form: form };
  }
  function errs(form, keys) { keys.forEach(function (k) { form.appendChild(h("p.sheet-err", { "data-e": k, role: "alert", hidden: true, text: ERR[k] })); }); }
  function showErr(form, key) { $$(".sheet-err", form).forEach(function (p) { p.hidden = p.getAttribute("data-e") !== key; }); }
  function clearErr(form) { showErr(form, ""); $$("[aria-invalid]", form).forEach(function (x) { x.removeAttribute("aria-invalid"); }); $$("[data-invalid]", form).forEach(function (x) { x.removeAttribute("data-invalid"); }); }
  function open(S, opener, first) {
    S.dlg.plOpener = opener || doc.activeElement;
    if (typeof S.dlg.showModal === "function") { if (!S.dlg.open) S.dlg.showModal(); } else S.dlg.setAttribute("open", "");
    focus(first || $("input:not([type=checkbox]), textarea", S.form) || $(".btn", S.form) || $(".sheet-x", S.form));
  }
  function shut(S) { if (S.dlg.open && S.dlg.close) S.dlg.close(); else S.dlg.removeAttribute("open"); }
  function sendBtn(word, icon) { return h("button.btn.btn-send", { type: "submit" }, [icon ? ico(icon) : null, h("span", { text: word })]); }

  /* ---- what the device keeps: portal.lists (the contract) and portal.spc (this device's picture of its lists, for the row) ---- */
  function cacheOf(code, v) {
    if (!v || typeof v.name !== "string") return;
    P.keepCache(code, { name: v.name.slice(0, 40), n: (v.games || []).length, c: (v.games || []).slice(0, 4).map(function (g) { return { id: g.id, kind: g.kind, ring: g.ring, pic: g.pic || "", logo: g.logo || "" }; }) });
  }

  /* ---- the languages and their games, for the search in the make sheet (as the search sheet: /api/<lang>/names) ---- */
  var langsAsk = null, namesAsk = {};
  function langs() {
    if (!langsAsk) langsAsk = getJson("/api/langs").then(function (j) { return j && j.ok && Array.isArray(j.langs) ? j.langs.filter(function (l) { return LANG_OK.test(l.code || "") && typeof l.endonym === "string"; }) : []; })
      .catch(function () { langsAsk = null; return []; });
    return langsAsk;
  }
  function namesOf(l) {
    if (!namesAsk[l]) namesAsk[l] = getJson("/api/" + encodeURIComponent(l) + "/names").then(function (j) {
      var out = [];
      if (!j || !j.ok || !Array.isArray(j.games)) { delete namesAsk[l]; return out; }
      j.games.forEach(function (x, i) {
        if (!Array.isArray(x) || !P.GAME_ID.test(x[0] || "") || typeof x[2] !== "string") return;
        var lg = P.SAFE.test(x[1] || ""), kind = P.KIND_OK.test(x[4] || "") ? x[4] : "other";
        if (!lg && !/^[a-z0-9-]{1,64}$/.test(x[1] || "")) return;
        var g = shape({ id: x[0], slug: lg ? "" : x[1], url: lg ? x[1] : "", name: x[2], kind: kind, logicers: lg, pic: lg ? "" : x[5], logo: lg ? x[5] : "", lang: l, inside: x[6] === 1 }, l);
        if (g) out.push({ i: i, f: P.foldGame(x[2], x[3], w("cat." + kind), l), g: g });
      });
      return out;
    }).catch(function () { delete namesAsk[l]; return []; });
    return namesAsk[l];
  }
  /* Yours (saved, then played this week, as the Yours row), as games: each language's own from /api/<lang>/games */
  function yoursGames() {
    var m = P.readMine(), ids = P.yoursIds(m), by = {};
    ids.forEach(function (id) { var g = m.g && m.g[id], l = g && LANG_OK.test(g[0] || "") ? g[0] : LANG; (by[l] = by[l] || []).push(id); });
    var asks = Object.keys(by).map(function (l) {
      return getJson("/api/" + encodeURIComponent(l) + "/games?ids=" + by[l].slice(0, 60).join(",")).then(function (j) {
        return j && j.ok && Array.isArray(j.games) ? j.games.map(function (g) { return shape(g, l); }).filter(Boolean) : [];
      }).catch(function () { return []; });
    });
    return Promise.all(asks).then(function (parts) {
      var all = {};
      parts.forEach(function (p) { p.forEach(function (g) { all[g.id] = g; }); });
      return ids.map(function (id) { return all[id]; }).filter(Boolean);
    });
  }

  /* ==== New list and Edit ==== o: { code, key, name, line, maker, join, games, lang, opener } (code and key: Edit) */
  function make(o) {
    o = o || {};
    var edit = !!(o.code && o.key), listLang = LANG_OK.test(o.lang || "") ? o.lang : LANG;
    var S = sheet("sheet-spm", edit ? w("edit") : w("sp.new"), "sheet-spm"), f = S.form;
    var st = { games: (o.games || []).filter(Boolean).slice(0, MAX), lang: listLang };
    /* the name, and its line under it (the line has no word of its own: "optional" says what it is, where it is) */
    var name = h("input.sp-name-i", { id: "spm-name", name: "name", maxlength: 40, required: true, dir: "auto", autocomplete: "off", spellcheck: "false" });
    var line = h("input.sp-line-i", { name: "line", maxlength: 60, dir: "auto", autocomplete: "off", placeholder: w("f.optional"), "aria-label": w("f.optional") });
    name.value = o.name || ""; line.value = o.line || "";
    f.appendChild(h("div.fld.sp-namef", {}, [h("label.fld-l", { "for": "spm-name", text: w("sp.name") }), h("div.sp-namebox", {}, [name])]));
    var maker = h("input", { id: "spm-maker", name: "maker", maxlength: 30, autocomplete: "name", dir: "auto" });
    maker.value = o.maker || "";
    /* chat Stay, 9 Dec 2026 (S6): the line, the maker's name and Join wait under More, closed (open when an edit has any of them) */
    var moreBox = h("details.sp-more", { open: o.line || o.maker || o.join === 0 ? true : null }, [
      h("summary.sp-more-s", {}, [h("span", { text: w("more") }), ico("i-down", "sp-more-i")]),
      h("div.fld.sp-linef", {}, [h("div.sp-namebox", {}, [line])]),
      h("div.fld.sp-makerf", {}, [h("label.fld-l", { "for": "spm-maker" }, [w("f.name") + " ", h("span.fld-opt", { text: "· " + w("f.optional") })]), maker])]);
    /* the games, in order: drag by the grip, or the arrows; each can go */
    var cnt = h("span.sp-pick-n", { dir: "ltr" }), ol = h("ol.sp-picked", { role: "list" });
    var pick = h("div.sp-pick", {}, [h("div.sp-pick-top", { "aria-hidden": "true" }, [ico("i-list", "sp-pick-i"), cnt]), ol]);
    f.appendChild(pick);
    /* adding games: search (any language), or all of Yours at once */
    var q = h("input.find-q.sp-q", { type: "search", enterkeyhint: "search", autocomplete: "off", autocorrect: "off", autocapitalize: "off", spellcheck: "false", maxlength: 100, placeholder: w("search"), "aria-label": w("search"), dir: "auto" });
    var sel = h("select.sp-lang", { "aria-label": w("f.lang") });
    var yours = h("button.btn.sp-yours", { type: "button" }, [ico("i-star"), h("span", { text: w("mine") })]);
    var res = h("ul.sp-res", { role: "list" }), nf = h("p.sp-res-nf", { role: "status", hidden: true, text: w("nf") });
    f.appendChild(h("div.sp-find", {}, [h("label.find-fld.sp-fld", {}, [ico("i-search", "find-i"), q]),
      h("div.sp-find-row", {}, [h("label.fld.sp-langf", {}, [sel]), yours]), res, nf]));
    var jn = h("input", { type: "checkbox", name: "join", role: "switch", checked: o.join === 0 ? null : true });
    moreBox.appendChild(h("label.fld-daily.sp-joinf", {}, [jn, h("span.sw", { "aria-hidden": "true" }), h("span.fld-l", { text: w("sp.join") })]));
    f.appendChild(moreBox);
    errs(f, ["words", "full", "busy", "gone"]);
    var send = sendBtn(w("star"));
    f.appendChild(send);

    function has(id) { return st.games.some(function (g) { return g.id === id; }); }
    function paintPicked(focusId, focusCls) {
      P.clear(ol);
      st.games.forEach(function (g, i) {
        var other = g.lang && g.lang !== st.lang;
        ol.appendChild(h("li.sp-pi", { "data-id": g.id }, [
          h("span.sp-grip", { "aria-hidden": "true" }, [ico("i-grip")]),
          coin(g),
          h("span.sp-pi-n", { dir: "auto" }, [g.name, other ? h("span.sp-pi-l", { dir: "ltr", text: g.lang.toUpperCase() }) : null]),
          h("button.sp-ib.sp-up", { type: "button", "aria-label": "↑ " + g.name, disabled: i === 0 ? true : null }, [ico("i-up")]),
          h("button.sp-ib.sp-dn", { type: "button", "aria-label": "↓ " + g.name, disabled: i === st.games.length - 1 ? true : null }, [ico("i-down")]),
          h("button.sp-ib.sp-rm", { type: "button", "aria-label": w("sp.delete") + ": " + g.name }, [ico("i-close")]),
        ]));
      });
      cnt.textContent = P.fmt(st.games.length) + "/" + P.fmt(MAX);
      pick.classList.toggle("is-empty", !st.games.length);
      ol.hidden = !st.games.length;
      $$(".sp-r", res).forEach(function (b) { var on = has(b.getAttribute("data-id")); b.setAttribute("aria-pressed", on ? "true" : "false"); paintMark(b, on); });
      if (focusId) {
        var li = $('li[data-id="' + focusId + '"]', ol), t = li && $(focusCls, li);
        focus(t && !t.disabled ? t : li && $(".sp-rm", li));
      }
    }
    function move(id, by) {
      var i = st.games.findIndex(function (g) { return g.id === id; }), j = i + by;
      if (i < 0 || j < 0 || j >= st.games.length) return;
      var g = st.games.splice(i, 1)[0];
      st.games.splice(j, 0, g);
    }
    ol.addEventListener("click", function (e) {
      var b = P.closest(e.target, "button.sp-ib"), li = b && P.closest(b, "li.sp-pi");
      if (!b || !li) return;
      var id = li.getAttribute("data-id");
      if (b.classList.contains("sp-rm")) {
        var at = st.games.findIndex(function (g) { return g.id === id; });
        st.games = st.games.filter(function (g) { return g.id !== id; });
        paintPicked();
        var next = $$("li.sp-pi", ol)[Math.min(at, st.games.length - 1)];
        focus(next ? $(".sp-rm", next) : q);
        return;
      }
      move(id, b.classList.contains("sp-up") ? -1 : 1);
      paintPicked(id, b.classList.contains("sp-up") ? ".sp-up" : ".sp-dn");
    });
    /* dragging by the grip (a finger or a pointer): the game moves among the others as it goes; the order is kept on release */
    ol.addEventListener("pointerdown", function (e) {
      var g = P.closest(e.target, ".sp-grip"), li = g && P.closest(g, "li.sp-pi");
      if (!li || (e.button && e.button > 0)) return;
      e.preventDefault();
      li.classList.add("is-drag"); ol.classList.add("is-dragging");
      try { g.setPointerCapture(e.pointerId); } catch (x) { /* moves still reach the list */ }
      var mv = function (ev) {
        var y = ev.clientY, items = $$("li.sp-pi", ol).filter(function (x) { return x !== li; }), before = null;
        for (var k = 0; k < items.length; k++) { var r = items[k].getBoundingClientRect(); if (y < r.top + r.height / 2) { before = items[k]; break; } }
        if (before ? li.nextSibling !== before : ol.lastChild !== li) ol.insertBefore(li, before);
      };
      var up = function () {
        g.removeEventListener("pointermove", mv); g.removeEventListener("pointerup", up); g.removeEventListener("pointercancel", up);
        li.classList.remove("is-drag"); ol.classList.remove("is-dragging");
        var order = $$("li.sp-pi", ol).map(function (x) { return x.getAttribute("data-id"); });
        st.games.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
        paintPicked();
      };
      g.addEventListener("pointermove", mv); g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
    });
    function paintMark(b, on) { var i = $(".sp-r-i", b); if (i) { P.clear(i); i.appendChild(ico(on ? "i-check" : "i-plus")); } }
    function add(g) {
      if (has(g.id)) return true;
      if (st.games.length >= MAX) { showErr(f, "full"); return false; }
      st.games.push(g);
      pick.removeAttribute("data-invalid");
      return true;
    }
    var findLang = listLang, asked = 0;
    function runFind() {
      var raw = q.value, qq = P.fold(raw, findLang), ask = ++asked;
      if (!qq) { P.clear(res); nf.hidden = true; return; }
      namesOf(findLang).then(function (list) {
        if (ask !== asked) return;
        var hits = [];
        list.forEach(function (x) { if (!x.g.inside) return; var r = P.rankOf(x.f, qq); if (r >= 0) hits.push({ r: r, i: x.i, g: x.g }); });   // only games that play inside Play (chat Playlist)
        hits.sort(function (a, b) { return a.r - b.r || a.i - b.i; });
        P.clear(res);
        hits.slice(0, FIND_MAX).forEach(function (x) {
          var on = has(x.g.id), b = h("button.sp-r", { type: "button", "data-id": x.g.id, "aria-pressed": on ? "true" : "false" },
            [coin(x.g), h("span.sp-r-n", { dir: "auto", text: x.g.name }), h("span.sp-r-i", { "aria-hidden": "true" })]);
          paintMark(b, on);
          b.plGame = x.g;
          res.appendChild(h("li", {}, [b]));
        });
        nf.hidden = !!res.children.length;
      });
    }
    res.addEventListener("click", function (e) {
      var b = P.closest(e.target, "button.sp-r");
      if (!b || !b.plGame) return;
      clearErr(f);
      if (has(b.plGame.id)) st.games = st.games.filter(function (g) { return g.id !== b.plGame.id; }); else add(b.plGame);
      paintPicked();
    });
    q.addEventListener("input", runFind);
    q.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); var b = $(".sp-r", res); if (b) b.click(); } });
    sel.addEventListener("change", function () { if (LANG_OK.test(sel.value)) { findLang = sel.value; runFind(); } });
    langs().then(function (ls) {
      var have = ls.some(function (l) { return l.code === findLang; });
      if (!have) ls = [{ code: findLang, endonym: findLang }].concat(ls);
      ls.slice().sort(function (a, b) { return a.code === findLang ? -1 : b.code === findLang ? 1 : a.endonym.localeCompare(b.endonym); }).forEach(function (l) {
        sel.appendChild(h("option", { value: l.code, lang: l.code, text: l.endonym }));
      });
      sel.value = findLang;
    });
    yours.addEventListener("click", function () {
      busy(yours, true);
      yoursGames().then(function (list) {
        busy(yours, false);
        clearErr(f);
        list.forEach(function (g) { if (g.inside) add(g); });   // Yours' games that play inside Play (chat Playlist)
        paintPicked();
      });
    });
    var retried = false;
    function submit() {
      clearErr(f);
      var nm = name.value.trim();
      if (!nm) { name.setAttribute("aria-invalid", "true"); focus(name); return; }
      if (!st.games.length) { pick.setAttribute("data-invalid", ""); focus(q); return; }
      busy(send, true);
      var key = edit ? o.key : secret();
      var body = { key: key, name: nm, line: line.value.trim(), maker: maker.value.trim(), games: st.games.map(function (g) { return g.id; }), join: jn.checked ? 1 : 0 };
      if (edit) body.code = o.code; else body.lang = LANG;
      P.post(edit ? "/api/sp/edit" : "/api/sp/make", body).then(function (j) {
        busy(send, false);
        if (j && j.ok) {
          var code = edit ? o.code : j.code;
          if (!SP_CODE.test(code || "")) return showErr(f, "busy");
          if (!edit) { var L = P.readLists(); L.made[code] = key; P.saveLists(L); }
          cacheOf(code, { name: nm, games: st.games });
          if (edit) window.location.reload(); else window.location.href = "/s/" + code + "/#new";
          return;
        }
        var e = j && j.e;
        if (e === "nogame" && j.game && !retried) { retried = true; st.games = st.games.filter(function (g) { return g.id !== j.game; }); paintPicked(); if (st.games.length) return submit(); }
        var k = errKey(e);
        if (e === "field" || k === "words") {
          var fld = { name: name, line: line, maker: maker }[j.field];
          if (fld) { fld.setAttribute("aria-invalid", "true"); focus(fld); }
          if (j.field === "games") pick.setAttribute("data-invalid", "");
          if (e === "field") return;
        }
        showErr(f, k);
      }).catch(function () { busy(send, false); showErr(f, "busy"); });
    }
    f.addEventListener("submit", function (e) { e.preventDefault(); submit(); });
    if (edit) {
      /* Delete, in two taps: the second one is red and says so */
      var del = h("button.btn.sp-del-o", { type: "button" }, [ico("i-trash"), h("span", { text: w("sp.delete") })]);
      var yes = h("button.btn.sp-danger", { type: "button", hidden: true }, [ico("i-trash"), h("span", { text: w("sp.delete") })]);
      del.addEventListener("click", function () { del.hidden = true; yes.hidden = false; focus(yes); });
      yes.addEventListener("click", function () { removeList(o.code, o.key, yes, f); });
      f.appendChild(h("div.sp-del-row", {}, [del, yes]));
    }
    paintPicked();
    open(S, o.opener, edit ? name : name);
    return S;
  }
  function removeList(code, key, btn, form) {
    busy(btn, true);
    P.post("/api/sp/delete", { code: code, key: key }).then(function (j) {
      busy(btn, false);
      if (j && (j.ok || j.e === "gone")) {
        var L = P.readLists(); delete L.made[code]; delete L.joined[code]; P.saveLists(L);
        P.keepCache(code, null);
        window.location.href = "/" + LANG + "/";
        return;
      }
      showErr(form, errKey(j && j.e));
    }).catch(function () { busy(btn, false); showErr(form, "busy"); });
  }

  /* ==== add a game to a list: the lists this device made, each a button that puts the game in (or takes it out) ==== */
  function addTo(g, opener) {
    g = shape(g) || g;
    var L = P.readLists(), codes = Object.keys(L.made), cache = P.readCache();
    var S = sheet("sheet-spa", w("sp.lists"), "sheet-spa"), f = S.form, have = {};
    f.appendChild(h("p.sp-for", {}, [coin(g), h("span.sp-for-n", { dir: "auto", text: g.name })]));
    var ul = h("ul.sp-lists", { role: "list" });
    codes.forEach(function (c) {
      var v = cache[c] && !cache[c].gone ? cache[c] : { name: "", n: 0, c: [] };
      var nm = h("span.sp-li-n", { dir: "auto", text: v.name || " " }), n = h("span.sp-li-c", { dir: "ltr", text: v.n ? P.fmt(v.n) : "" });
      var b = h("button.sp-li", { type: "button", "data-code": c, "aria-pressed": "false", "aria-busy": "true" },
        [h("span.sp-li-coin." + P.ringOf(c), {}, [P.spMosaic(v.c, v.n)]), h("span.sp-li-t", {}, [nm, n]), h("span.sp-r-i", { "aria-hidden": "true" }, [ico("i-plus")])]);
      if (cache[c] && cache[c].gone) b.hidden = true;
      ul.appendChild(h("li", {}, [b]));
      getJson("/api/sp/" + c).then(function (j) {
        busy(b, false);
        if (!j || !j.ok || !j.space) { if (j && (j.e === "gone" || j.e === "hidden")) b.hidden = true; return; }
        var v2 = j.space, games = (v2.games || []).map(function (x) { return shape(x); }).filter(Boolean);
        have[c] = games.map(function (x) { return x.id; });
        cacheOf(c, { name: v2.name, games: games });
        nm.textContent = v2.name; n.textContent = P.fmt(games.length);
        var box = $(".sp-li-coin", b); P.clear(box); box.appendChild(P.spMosaic(games.slice(0, 4), games.length));
        paint(b, have[c].indexOf(g.id) >= 0);
      }).catch(function () { busy(b, false); });
    });
    f.appendChild(ul);
    errs(f, ["full", "busy", "gone"]);
    var nw = h("button.sp-new.sp-new-b", { type: "button" }, [ico("i-plus"), h("span.sp-new-t", { text: w("sp.new") })]);
    nw.addEventListener("click", function () { shut(S); make({ games: [g], opener: opener }); });
    f.appendChild(nw);
    function paint(b, on) { b.setAttribute("aria-pressed", on ? "true" : "false"); var i = $(".sp-r-i", b); P.clear(i); i.appendChild(ico(on ? "i-check" : "i-plus")); }
    ul.addEventListener("click", function (e) {
      var b = P.closest(e.target, "button.sp-li"), c = b && b.getAttribute("data-code");
      if (!b || !L.made[c] || b.getAttribute("aria-busy")) return;
      clearErr(f);
      var on = b.getAttribute("aria-pressed") === "true", ids = have[c] || [];
      if (on && ids.length <= 1) return;                     // a list keeps at least one game: Delete takes the list away
      busy(b, true);
      var call = on ? P.post("/api/sp/edit", { code: c, key: L.made[c], games: ids.filter(function (x) { return x !== g.id; }) })
        : P.post("/api/sp/add", { code: c, key: L.made[c], game: g.id });
      call.then(function (j) {
        busy(b, false);
        if (!j || !j.ok) return showErr(f, errKey(j && j.e));
        have[c] = on ? ids.filter(function (x) { return x !== g.id; }) : ids.concat([g.id]);
        $(".sp-li-c", b).textContent = P.fmt(have[c].length);
        var cc = P.readCache()[c];
        if (cc) { cc.n = have[c].length; if (!on && cc.c && cc.c.length < 4) cc.c.push({ id: g.id, kind: g.kind, ring: g.ring, pic: g.pic, logo: g.logo }); if (on && cc.c) cc.c = cc.c.filter(function (x) { return x.id !== g.id; }); P.keepCache(c, cc); }
        paint(b, !on);
      }).catch(function () { busy(b, false); showErr(f, "busy"); });
    });
    open(S, opener, $(".sp-li", ul) || nw);
    return S;
  }

  /* ==== a list's own page ==== */
  function listPage() {
    var sp = D.space || {}, code = sp.code;
    if (!SP_CODE.test(code || "")) return;
    var nameEl = $(".space-name");
    sp.name = nameEl ? String(nameEl.textContent || "").trim() : "";     // the list's name, as the page shows it
    var art = $("article.space"), play = $("#sp-play"), done = $("#sp-done"), ring = $("#sp-today"), big = $("a.sp-coin");
    var table = $("#sp-table"), ol = table && $(".sp-members", table), full = null, fullAsk = null;
    var key = "", me = null;
    function who() { var L = P.readLists(); key = L.made[code] || ""; me = L.joined[code] || null; }
    who();
    function act(k) { return $('[data-sp="' + k + '"]'); }
    function view() {
      if (!fullAsk) fullAsk = getJson("/api/sp/" + code).then(function (j) {
        if (!j || !j.ok || !j.space) { fullAsk = null; return null; }
        full = j.space;
        full.games = (full.games || []).map(function (g) { return shape(g); }).filter(Boolean);
        if (key || me) cacheOf(code, full);
        return full;
      }).catch(function () { fullAsk = null; return null; });
      return fullAsk;
    }
    /* the run: the list's listed games in the Worker's order (those that play inside Play first: chat Playlist), each where it opens,
       with its name and coin for the playlist beside the game on the inside page */
    function runList() {
      var str = function (x, n) { return typeof x === "string" ? x.slice(0, n) : ""; };
      return (Array.isArray(D.run) ? D.run : []).filter(function (p) { return p && P.GAME_ID.test(p.id || "") && P.SAFE.test(p.url || ""); })
        .map(function (p) { return { id: p.id, url: p.url, inside: P.INSIDE.test(p.inside || "") ? p.inside : "", lang: LANG_OK.test(p.lang || "") ? p.lang : LANG,
          name: str(p.name, 80), kind: str(p.kind, 12), ring: str(p.ring, 3), pic: str(p.pic, 80), logo: str(p.logo, 12) }; });
    }
    var holdAt = 0;
    function paintRun() {
      if (Date.now() < holdAt) return;
      var list = runList(), m = P.readMine(), today = P.localDay(), r = P.runNext(list, m.played, today), n = list.length, k = r.k;
      if (ring) {
        ring.hidden = !n;
        var t = P.fmt(k) + "/" + P.fmt(n);
        $(".sp-ring-t", ring).textContent = t;
        $(".sp-ring-f", ring).setAttribute("stroke-dasharray", (n ? Math.round(k / n * 1000) / 10 : 0) + " 100");
        ring.classList.toggle("is-0", !k);
        ring.classList.toggle("is-all", !!n && k === n);
        ring.setAttribute("aria-label", n && k === n ? w("run_done") + ", " + t : t);
        ring.setAttribute("title", t);
      }
      if (play) {
        play.hidden = !r.next;
        if (done) done.hidden = !!r.next || !n;
        [play, big].forEach(function (a) {
          if (!a || !r.next) return;
          var o = P.openOf(r.next, true);
          a.setAttribute("href", o.href);
          if (o.blank) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); } else { a.removeAttribute("target"); a.removeAttribute("rel"); }
          a.setAttribute("data-game", r.next.id);
        });
      }
      paintSave();
    }
    /* a tap on Play: the run is handed to the inside page (its Next game reads it: any language, back to this list), and the link
       keeps its address while the tab it opens takes it; then it moves on to the next game */
    function handOver() {
      var list = runList();
      if (list.length) P.put("portal.run", JSON.stringify({ lang: LANG, day: P.localDay(), list: list, sp: code, name: String(sp.name || "").slice(0, 40) }));
    }
    var outAt = 0;                                           // when a game of the run last opened on its own site, in a new tab
    doc.addEventListener("click", function (e) {
      var a = P.closest(e.target, "#sp-play, a.sp-coin");
      if (!a) return;
      handOver();
      if (a.getAttribute("target") === "_blank") outAt = Date.now();
      if (play) play.classList.remove("is-ready");
      holdAt = Date.now() + 120;
      window.setTimeout(paintRun, 150);
    }, true);
    doc.addEventListener("pl:played", function () { window.setTimeout(paintRun, 150); loadTableSoon(1500); });
    /* Save: every game of the list into Yours (on this device; My Logicers takes it from the next page of Play that opens it) */
    var save = act("save");
    function paintSave() {
      var ids = Array.isArray(sp.games) ? sp.games : [];
      if (!save) return;
      save.hidden = !ids.length;
      var m = P.readMine(), all = ids.length && ids.every(function (id) { return m.star.indexOf(id) >= 0; });
      save.setAttribute("aria-pressed", all ? "true" : "false");
    }
    if (save) save.addEventListener("click", function () {
      if (save.getAttribute("aria-pressed") === "true") return;
      busy(save, true);
      view().then(function (v) {
        busy(save, false);
        var games = v ? v.games : [], m = P.readMine(), now = Date.now();
        games.slice().reverse().forEach(function (g) {
          if (m.star.indexOf(g.id) >= 0) return;
          m.star.unshift(g.id);
          m.t[g.id] = now;
          var meta = g.logicers ? [g.lang, "", g.name, g.url] : [g.lang, g.slug, g.name, ""];
          if ((meta[1] || meta[3]) && LANG_OK.test(meta[0])) m.g[g.id] = meta;
        });
        P.saveMine(m);
        P.paintStars(m);
        paintSave();
      });
    });
    function paintActs() {
      who();
      var show = { join: !!sp.join && !me, share: true, edit: !!key, embed: !!key, leave: !!me, report: !key, delete: !!key };
      Object.keys(show).forEach(function (k) { var b = act(k); if (b) b.hidden = !show[k]; });
      paintSave();
    }

    /* ---- the members' table: for a member (its token) or the key ---- */
    var tableAt = 0, tableT = 0;
    function loadTableSoon(ms) { window.clearTimeout(tableT); tableT = window.setTimeout(loadTable, ms || 0); }
    function loadTable() {
      who();
      if (!table || (!me && !key)) { if (table) table.hidden = true; return; }
      tableAt = Date.now();
      var body = me ? { code: code, tok: me.tok, day: P.localDay() } : { code: code, key: key, day: P.localDay() };
      Promise.all([P.post("/api/sp/table", body), view()]).then(function (x) {
        var j = x[0];
        if (j && j.ok) return drawTable(j);
        if (j && j.e === "nomember" && me) {                // taken out of the list (or the list was made again): the membership goes
          var L = P.readLists(); delete L.joined[code]; P.saveLists(L); paintActs(); table.hidden = true;
        }
      }).catch(function () { /* the table stays as it was */ });
    }
    function gameById(id) { var g = full && full.games.filter(function (x) { return x.id === id; })[0]; return g || null; }
    function bar(k, n) {
      var svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg"), b = doc.createElementNS(svg.namespaceURI, "rect"), f = doc.createElementNS(svg.namespaceURI, "rect");
      svg.setAttribute("class", "sp-bar"); svg.setAttribute("viewBox", "0 0 100 8"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("focusable", "false");
      b.setAttribute("class", "sp-bar-b"); b.setAttribute("width", "100"); b.setAttribute("height", "8"); b.setAttribute("rx", "4");
      f.setAttribute("class", "sp-bar-f"); f.setAttribute("width", String(n ? Math.round(k / n * 100) : 0)); f.setAttribute("height", "8"); f.setAttribute("rx", "4");
      svg.appendChild(b); if (k) svg.appendChild(f);
      return svg;
    }
    function initial(s) { var c = Array.from(String(s || "").trim())[0] || "?"; try { return c.toLocaleUpperCase(D.tag || LANG); } catch (e) { return c.toUpperCase(); } }
    var openRow = "";
    function drawTable(t) {
      var games = Array.isArray(t.games) ? t.games : [], n = games.length, played = 0;
      P.clear(ol);
      (t.members || []).forEach(function (mb) {
        if (!MID.test(mb.id || "")) return;
        if (mb.n > 0) played++;
        var label = mb.name + ", " + P.fmt(mb.n) + "/" + P.fmt(n) + (mb.streak > 0 ? ", " + P.withN("streak_n", mb.streak) : "");
        var b = h("button.sp-m-b", { type: "button", "aria-expanded": "false", "aria-controls": "sp-d-" + mb.id, "aria-label": label }, [
          h("span.sp-av." + P.ringOf(mb.id), { "aria-hidden": "true", text: initial(mb.name) }),
          h("span.sp-m-nm", { dir: "auto", "aria-hidden": "true", text: mb.name }),
          h("span.sp-m-pr", { "aria-hidden": "true" }, [bar(mb.n, n), h("span.sp-m-k", { dir: "ltr", text: P.fmt(mb.n) + "/" + P.fmt(n) })]),
          h("span.sp-m-st" + (mb.streak > 0 ? "" : ".is-off"), { "aria-hidden": "true" }, [ico("i-flame"), h("b", { text: mb.streak > 0 ? P.fmt(mb.streak) : "" })]),
          h("span.sp-m-ch", { "aria-hidden": "true" }, [ico("i-down")]),
        ]);
        var det = h("div.sp-m-d", { id: "sp-d-" + mb.id, hidden: true });
        var row = h("div.sp-m-row", {}, [b]);
        if (key && !mb.you) {
          var k = h("button.sp-kick", { type: "button", "aria-label": w("sp.delete") + ": " + mb.name, title: w("sp.delete") }, [ico("i-close"), h("span.sp-kick-t", { text: w("sp.delete") })]);
          k.addEventListener("click", function () {
            if (!k.classList.contains("is-arm")) { k.classList.add("is-arm"); window.setTimeout(function () { k.classList.remove("is-arm"); }, 4000); return; }
            busy(k, true);
            P.post("/api/sp/kick", { code: code, key: key, member: mb.id }).then(function (j) { busy(k, false); if (j && j.ok) loadTable(); });
          });
          row.appendChild(k);
        }
        var li = h("li.sp-m" + (mb.you ? ".is-me" : ""), { "data-member": mb.id }, [row, det]);
        b.addEventListener("click", function () { toggle(li, b, det, mb, games); });
        ol.appendChild(li);
        if (openRow === mb.id) toggle(li, b, det, mb, games, true);
      });
      $(".sp-table-n", table).textContent = P.fmt((t.members || []).length);
      var td = $(".sp-table-today", table);
      td.textContent = played ? P.withN("today_n", played) : "";
      table.hidden = !(t.members || []).length;
    }
    /* a member's games of the day: ticked where played; with results on, what each pasted (only once the asker played that game) */
    function toggle(li, b, det, mb, games, keep) {
      var on = keep || b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", on ? "true" : "false");
      li.classList.toggle("is-open", on);
      det.hidden = !on;
      openRow = on ? mb.id : openRow === mb.id ? "" : openRow;
      if (!on) return;
      var draw = function (ticks, results) {
        P.clear(det);
        var ul = h("ul.sp-m-g", { role: "list" });
        games.forEach(function (id) {
          var g = gameById(id); if (!g) return;
          var hit = ticks.indexOf(id) >= 0, txt = results && typeof results[id] === "string" ? results[id] : "";
          var item = h("li.sp-mg" + (hit ? ".is-on" : ""), {}, [coin(g), h("span.sp-mg-n", { dir: "auto", text: g.name }), h("span.sp-mg-t", { "aria-hidden": "true" }, [hit ? ico("i-check") : null])]);
          if (hit) item.appendChild(h("span.vh", { text: P.withN("today_n", 1) }));
          if (txt) item.appendChild(h("p.sp-mg-r", { dir: "auto", text: txt }));
          if (mb.you && sp.results && hit && me) {
            var pb = h("button.btn.sp-paste", { type: "button" }, [h("span", { text: w("sp.paste") })]);
            pb.addEventListener("click", function () { result(g, txt, pb); });
            item.appendChild(pb);
          }
          ul.appendChild(item);
        });
        det.appendChild(ul);
        if (mb.you && me) {
          var rn = h("button.btn.sp-btn.sp-rename", { type: "button" }, [ico("i-edit"), h("span", { text: w("edit") })]);
          rn.addEventListener("click", function () { join(rn, true); });
          det.appendChild(h("div.sp-m-acts", {}, [rn]));
        }
      };
      draw(mb.ticks || [], null);
      if (sp.results && (me || key)) {
        var body = me ? { code: code, tok: me.tok, member: mb.id, day: P.localDay() } : { code: code, key: key, member: mb.id, day: P.localDay() };
        P.post("/api/sp/member", body).then(function (j) { if (j && j.ok && b.getAttribute("aria-expanded") === "true") draw(j.ticks || [], j.results || {}); });
      }
    }

    /* ---- the sheets of the page ---- */
    function join(opener, again) {
      who();
      var S = sheet("sheet-spj", again ? w("edit") : w("sp.join"), "sheet-spj"), f = S.form;
      var inp = h("input", { id: "spj-name", name: "name", maxlength: 20, required: true, autocomplete: "nickname", dir: "auto", spellcheck: "false" });
      inp.value = me ? me.name : "";
      f.appendChild(h("div.fld", {}, [h("label.fld-l", { "for": "spj-name", text: w("f.name") }), inp]));
      errs(f, ["taken", "full", "words", "busy", "gone"]);
      var send = sendBtn(again ? w("star") : w("sp.join"), again ? null : "i-join");
      f.appendChild(send);
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        clearErr(f);
        var nm = inp.value.trim();
        if (!nm) { inp.setAttribute("aria-invalid", "true"); focus(inp); return; }
        var tok = me ? me.tok : secret();
        busy(send, true);
        P.post("/api/sp/join", { code: code, tok: tok, name: nm }).then(function (j) {
          busy(send, false);
          if (j && j.ok) {
            var L = P.readLists(); L.joined[code] = { tok: tok, id: MID.test(j.member || "") ? j.member : "", name: String(j.name || nm).slice(0, 20) }; P.saveLists(L);
            shut(S); paintActs(); loadTable();
            if (table) window.setTimeout(function () { table.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 300);
            return;
          }
          var k = errKey(j && j.e);
          if (k === "taken" || k === "words" || (j && j.e === "field")) { inp.setAttribute("aria-invalid", "true"); focus(inp); if (j && j.e === "field") return; }
          if (j && j.e === "nojoin") { sp.join = 0; paintActs(); }
          showErr(f, k);
        }).catch(function () { busy(send, false); showErr(f, "busy"); });
      });
      open(S, opener, inp);
    }
    function share(opener) {
      var S = sheet("sheet-sps", w("sp.share"), "sheet-sps"), f = S.form;
      f.appendChild(h("figure.sp-qr", {}, [h("img", { src: D.qr, alt: D.share, width: 232, height: 232, decoding: "async" })]));
      f.appendChild(codeBox(D.share));
      if (navigator.share) {
        var nat = h("button.btn.btn-send.sp-native", { type: "button" }, [ico("i-share"), h("span", { text: w("sp.share") })]);
        nat.addEventListener("click", function () { navigator.share({ title: String(sp.name || ""), url: D.share }).catch(function () { /* closed */ }); });
        f.appendChild(nat);
      }
      open(S, opener, $(".btn-send, .btn-copy", f));
    }
    function embed(opener) {
      var S = sheet("sheet-spe", w("sp.embed"), "sheet-spe"), f = S.form;
      f.appendChild(h("div.sp-emb", {}, [h("iframe.sp-emb-f", { src: "/s/" + code + "/embed/", title: String(sp.name || ""), width: 360, height: 280, loading: "lazy" })]));
      f.appendChild(codeBox(String(D.embed || ""), "sp-code-pre"));
      open(S, opener, $(".btn-copy", f));
    }
    function report(opener) {
      var S = sheet("sheet-spr", w("report"), "sheet-spr"), f = S.form;
      f.appendChild(h("p.sp-cf-n", { dir: "auto", text: String(sp.name || "") }));
      errs(f, ["busy"]);
      var send = sendBtn(w("f.send"));
      var ok = h("p.sheet-ok", { role: "status", hidden: true }, [ico("i-check"), h("span", { text: w("r.thanks") })]);
      var dn = h("button.btn.btn-done", { type: "button", "data-close": true, hidden: true, text: w("close") });
      f.appendChild(send); f.appendChild(ok); f.appendChild(dn);
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        busy(send, true);
        P.post("/api/sp/report", { code: code }).then(function (j) {
          busy(send, false);
          if (j && j.ok) { f.classList.add("is-sent"); ok.hidden = false; dn.hidden = false; focus(dn); } else showErr(f, "busy");
        }).catch(function () { busy(send, false); showErr(f, "busy"); });
      });
      open(S, opener, send);
    }
    /* Leave and Delete: a sheet that names the list, and the one red button that does it */
    function confirm(id, word, icon, opener, run) {
      var S = sheet(id, word, "sheet-spc"), f = S.form;
      f.appendChild(h("p.sp-cf-n", { dir: "auto", text: String(sp.name || "") }));
      errs(f, ["busy", "gone"]);
      var yes = h("button.btn.sp-danger", { type: "button" }, [ico(icon, icon === "i-leave" ? "ico-flip" : ""), h("span", { text: word })]);
      var no = h("button.btn.sp-no", { type: "button", "data-close": true, text: w("close") });
      yes.addEventListener("click", function () { run(yes, f, S); });
      f.appendChild(h("div.sp-cf-row", {}, [yes, no]));
      open(S, opener, no);
    }
    function leave(opener) {
      confirm("sheet-spl", w("sp.leave"), "i-leave", opener, function (yes, f, S) {
        who();
        if (!me) return shut(S);
        busy(yes, true);
        P.post("/api/sp/leave", { code: code, tok: me.tok }).then(function (j) {
          busy(yes, false);
          if (j && (j.ok || j.e === "nomember")) { var L = P.readLists(); delete L.joined[code]; P.saveLists(L); openRow = ""; shut(S); paintActs(); loadTable(); return; }
          showErr(f, errKey(j && j.e));
        }).catch(function () { busy(yes, false); showErr(f, "busy"); });
      });
    }
    function result(g, txt, opener) {
      who();
      var S = sheet("sheet-spt", g.name, "sheet-spt"), f = S.form;
      var ta = h("textarea.sp-ta", { id: "spt-t", name: "text", maxlength: 300, rows: 5, dir: "auto", spellcheck: "false" });
      ta.value = txt || "";
      f.appendChild(h("div.fld", {}, [h("label.fld-l", { "for": "spt-t", text: w("sp.paste") }), ta]));
      errs(f, ["words", "busy", "gone"]);
      var send = sendBtn(w("f.send"));
      f.appendChild(send);
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        clearErr(f);
        if (!me) return showErr(f, "gone");
        busy(send, true);
        P.post("/api/sp/result", { code: code, tok: me.tok, game: g.id, text: ta.value.trim(), day: P.localDay() }).then(function (j) {
          busy(send, false);
          if (j && j.ok) { shut(S); loadTable(); return; }
          if (j && (j.e === "words" || j.e === "link" || j.e === "field")) ta.setAttribute("aria-invalid", "true");
          showErr(f, errKey(j && j.e));
        }).catch(function () { busy(send, false); showErr(f, "busy"); });
      });
      open(S, opener, ta);
    }
    /* the edit link, shown once: right after the list is made (#new), on the device that holds its key */
    function keepLink() {
      who();
      if (!key) return;
      var S = sheet("sheet-spk", String(sp.name || ""), "sheet-spk"), f = S.form;
      f.appendChild(h("p.sp-keep-p", { text: w("sp.keep") }));
      f.appendChild(codeBox(String(D.share || "") + "#k=" + key));
      f.appendChild(h("button.btn.btn-done", { type: "button", "data-close": true, text: w("close") }));
      open(S, null, $(".btn-copy", f));
    }
    doc.addEventListener("click", function (e) {
      var b = P.closest(e.target, "[data-sp]");
      if (!b || !P.closest(b, "main")) return;
      var k = b.getAttribute("data-sp");
      if (k === "save") return;                              // its own listener
      e.preventDefault();
      if (k === "join") join(b);
      else if (k === "share") share(b);
      else if (k === "embed") embed(b);
      else if (k === "report") report(b);
      else if (k === "leave") leave(b);
      else if (k === "delete") confirm("sheet-spd", w("sp.delete"), "i-trash", b, function (yes, f) { removeList(code, key, yes, f); });
      else if (k === "edit") {
        busy(b, true);
        view().then(function (v) {
          busy(b, false);
          if (!v) return;
          make({ code: code, key: key, name: v.name, line: v.line, maker: v.maker, join: v.join, lang: v.lang, games: v.games, opener: b });
        });
      }
    });

    /* ---- start: a key in the address (the edit link) is kept once the server says it opens this list, then taken out ---- */
    var hk = /^#k=([A-Za-z0-9_-]{32})$/.exec(window.location.hash), isNew = window.location.hash === "#new", goPlay = window.location.hash === "#play";
    if (hk || isNew || goPlay) { try { window.history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) { /* stays */ } }
    if (hk) {
      P.post("/api/sp/table", { code: code, key: hk[1], day: P.localDay() }).then(function (j) {
        if (!j || !j.ok) return;
        var L = P.readLists(); L.made[code] = hk[1]; P.saveLists(L);
        paintActs(); loadTable();
      });
    }
    paintActs();
    paintRun();
    /* the playlist (chat Playlist, 8 Dec 2026): /s/<code>/#play (this device's own or joined list beside Yours) goes straight into the
       first game of today not played yet where it plays inside Play, as a tap on Play would (it counts; the inside page has the list
       beside the game and Next game). A game that opens on its own site needs a tap (a browser stops a tab opened without one), so
       the page stays with Play ready; all played, the page stays. */
    if (goPlay && play && !play.hidden && P.played) {
      var first = P.runNext(runList(), P.readMine().played, P.localDay()).next;
      if (first && first.inside && play.getAttribute("href") === first.inside + "#run") {
        handOver();
        P.played(play);
        window.location.replace(first.inside + "#run");
        return;
      }
      play.classList.add("is-ready");
    }
    loadTable();
    if (isNew) keepLink();
    doc.addEventListener("visibilitychange", function () {
      if (doc.visibilityState !== "visible") return;
      paintActs(); paintRun();
      if (play && outAt && Date.now() - outAt > 15000 && !play.hidden) { outAt = 0; play.classList.remove("is-ready"); void play.offsetWidth; play.classList.add("is-ready"); }   // back from a game on its own site: the next one is ready
      if (Date.now() - tableAt > 20000) loadTable();
    });
  }

  window.PLS = { make: make, addTo: addTo };
  if (D.page === "space") listPage();
})();
