/* Logicers: the pages in the home page's look (25 Dec 2026): All games (games/) and Explore together (together/). The World table (world/world.js) uses the same
   stage. The wall is drawn by assets/js/wall.js (Wall.field); this file says what stands where and what a hand does to it. Everything a page needs is in its own
   HTML: without WebGL 2 the wall stays away and the plain boxes stand there (.flat). Nothing loops. */
(() => {
  "use strict";
  const TO = window.TurnsOut, LG = window.LG, T = LG ? LG.t : (k) => k, Wall = window.LogicersWall;
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, wide = matchMedia("(min-width: 900px)");

  /* a piece of the wall in a page's dark part. o.opt: what LogicersWall takes; o.shape(w, h, at): what Wall.field gives back; at(el) = an element's place on
     the stage; o.over(x, y, e), o.out(): a mouse; o.lost(), o.back(): the device dropped the drawing, and gave it back. null when it cannot be drawn */
  function stage(root, o) {
    const box = $(".pwall", root), c = document.createElement("canvas"); let wall = null; box.append(c);
    const at = (e) => { const a = box.getBoundingClientRect(), r = e.getBoundingClientRect(); return { x: r.left - a.left, y: r.top - a.top, w: r.width, h: r.height }; };
    const s = { box, at, wall: null };
    try {
      if (!Wall || !("ResizeObserver" in window)) throw new Error("no wall");
      wall = new Wall(c, Object.assign({ still, shape: (w, h) => o.shape(w, h, at) }, o.opt)); if (!wall.live) throw new Error("no wall");
    } catch (e) { box.textContent = ""; return null; }
    s.wall = wall; let live = true;
    wall.guard(() => { live = false; if (o.lost) o.lost(); }, () => { live = true; wall.size(); if (o.back) o.back(); });
    new ResizeObserver(() => { if (live) wall.size(); }).observe(box);
    wall.load(o.slice || 12);
    root.addEventListener("pointermove", (e) => { if (e.pointerType === "touch" || !live) return; const r = box.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; wall.look((x / r.width - .5) * 2, (.5 - y / r.height) * 1.2); wall.torch(x, y); if (o.over) o.over(x, y, e); });
    root.addEventListener("pointerleave", () => { if (!live) return; wall.look(null, null); wall.torch(null); if (o.out) o.out(); });
    return s;
  }

  /* ------------------------------------------------------------------ All games ---- */
  function games() {
    const nav = $("#twelve"), root = $(".pst-games"), links = $$("a", nav), signs = (window.LogicersTwelve || {}).SIGNS;
    const says = () => { TO.chain().forEach((g, i) => { links[i].classList.toggle("isdone", !!g.done); if (g.done) links[i].setAttribute("aria-label", g.name + ". " + T("fin.played") + " " + T("site.see_again")); }); };
    if (links.length !== 12 || !TO.chain) return; says(); addEventListener("pageshow", (e) => { if (e.persisted) says(); });
    links.forEach((a) => a.addEventListener("click", () => TO.count("games/" + a.dataset.g)));
    if (!signs) return;
    const picOf = (g) => { const m = new Image(); m.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="' + g.view + '" color="#fff">' + g.sign + "</svg>"); return m; };
    const full = links.map(() => ({ fill: .92, amp: .8 })); let under = "";
    const s = stage(root, {
      opt: { games: signs.map((g, i) => ({ c: 12 + i, pic: picOf(g) })), own: 12, onmove: (w) => {     // each name stays under its key, on the curved wall too
        if (!s || under === w.w + "x" + w.h) return; under = w.w + "x" + w.h;
        links.forEach((a, i) => { const q = w.rect(w.keyOf(i)), p = s.at(a); $("b", a).style.transform = "translateX(" + (q.x + q.w / 2 - p.x - p.w / 2).toFixed(1) + "px)"; });
      } },
      shape: (w, h, at) => {
        const n = getComputedStyle(nav).gridTemplateColumns.split(" ").length, a = at(links[0]), b = at(links[n]), z = at(nav), row = b.y - a.y, key = a.w / 1.2, m = 12 / n;
        return Wall.field(w, h, { n, m, u: a.w, py: row / a.w, at: [z.x + z.w / 2, a.y + key / 2 + (m - 1) * row / 2], game: (c, r) => r * n + c, rest: .34, D: 10, R: 24, grow: .06 });
      },
      lost: () => { nav.classList.add("flat"); links.forEach((a) => { $("b", a).style.transform = ""; }); }, back: () => { nav.classList.remove("flat"); under = ""; w.set(full); }
    });
    if (!s) return; const w = s.wall; nav.classList.remove("flat");
    if (still) w.set(full); else { w.set(full.map(() => ({ fill: 0, amp: 0 }))); full.forEach((m, i) => setTimeout(() => { w.mine[i] = m; w.wake(); }, 120 + i * 55)); }
    links.forEach((a, i) => {
      const on = () => w.choose(i), off = () => w.choose(-1);
      a.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") on(); }); a.addEventListener("pointerleave", off); a.addEventListener("focus", () => { if (a.matches(":focus-visible")) on(); }); a.addEventListener("blur", off);
      a.addEventListener("keydown", (e) => { const n = getComputedStyle(nav).gridTemplateColumns.split(" ").length, d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key]; if (!d || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault(); if (links[i + d]) links[i + d].focus(); });
    });
  }

  /* ------------------------------------------------------------- Explore together ---- */
  function together() {
    const Crowd = window.LogicersCrowd, root = $(".pst-code"), form = $("#pcode"), inp = $("#code"), slots = $("#slots"), join = $(".pjoin", form), say = $("#code-say"), plain = $("span", slots), find = window.LogicersCode;
    const HUES = (Crowd ? Crowd.HUES : ["#2E6BFF"]), hue = (i) => HUES[i % HUES.length]; let n = 7, was = "", busy = false;
    /* seven keys; a room of the daily games has a code of ten, and then there are ten */
    const letter = (ch) => { const c = document.createElement("canvas"); c.width = c.height = 168; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.font = '800 176px "Bricolage Grotesque", sans-serif'; x.fillText(ch, 84, 146); return c; };
    const own = (w) => w.boxes.forEach((b) => { if (b.mine) b.own = w.light(hue(b.g)); });
    const s = Crowd && stage(root, {
      opt: { games: Array.from({ length: 10 }, () => ({ c: 12, pic: null })), own: 10, made: own },
      shape: (w, h, at) => { const z = at(slots), u = z.w / n, q = at($("h1", root)); return Wall.field(w, h, { n, m: 1, u, at: [z.x + z.w / 2, z.y + z.h / 2], game: (c) => c, rest: .42, D: 9, R: 17, grow: .05, calm: [[q.x, q.y, q.x + q.w, q.y + q.h]] }); },
      lost: () => slots.classList.add("flat"), back: () => { slots.classList.remove("flat"); was = ""; show(); }
    }), w = s ? s.wall : null;
    if (w) slots.classList.remove("flat");
    function clean(v) { v = String(v).trim(); if (/#/.test(v)) v = v.replace(/^.*#(r=)?/, "").replace(/\..*$/, ""); return v.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10); }
    function show() {
      const v = inp.value = clean(inp.value), m = v.length > 7 ? 10 : 7; join.disabled = v.length < 5; say.textContent = "";
      if (m !== n) { n = m; slots.style.setProperty("--n", n); was = ""; if (w) { w.w = 0; w.size(); own(w); } }
      plain.textContent = ""; for (let i = 0; i < n; i++) { const k = document.createElement("i"); k.textContent = v[i] || ""; k.style.setProperty("--k", hue(i)); if (v[i]) k.className = "in"; else if (i === v.length) k.className = "now"; plain.append(k); }
      if (w) {
        for (let i = 0; i < n; i++) {
          if (v[i] && v[i] !== was[i]) { w.put(i, letter(v[i])); w.gl.generateMipmap(w.gl.TEXTURE_2D_ARRAY); w.has[i] = 1; if (!still && was) w.fall(i, 340); else w.mine[i] = { fill: 1, amp: 1 }; }
          const lit = !!v[i], next = i === v.length; if (!lit || v[i] === was[i]) w.mine[i] = { fill: lit ? 1 : 0, amp: lit ? 1 : next ? .9 : .13 };
        }
        w.wake();
      }
      was = v || " ";
    }
    inp.addEventListener("input", show); show(); if (document.fonts && document.fonts.load) document.fonts.load('800 40px "Bricolage Grotesque"').then(() => { was = ""; show(); });
    form.addEventListener("submit", (e) => {
      e.preventDefault(); if (busy || !find) return; const f = find(inp.value);
      if (!f) { say.textContent = T("home.code_wrong"); inp.focus(); return; }
      busy = true; form.setAttribute("aria-busy", "true"); f.then((x) => { busy = false; form.removeAttribute("aria-busy"); TO.count("home/join/" + x.kind); location.href = x.href; });
    });
    /* the boxes: on a phone one is open at a time, on a computer all are (the buttons are only their headings there) */
    const boxes = $$(".pan, .pass");
    const heads = () => boxes.forEach((b) => { const h = $("button", b); if (wide.matches) { h.removeAttribute("aria-expanded"); h.tabIndex = -1; } else { h.setAttribute("aria-expanded", b.classList.contains("isopen")); h.tabIndex = 0; } });
    const toggle = (b, on) => { boxes.forEach((x) => x.classList.toggle("isopen", x === b && on)); heads(); };
    boxes.forEach((b) => $("button", b).addEventListener("click", () => { if (wide.matches) return; const on = !b.classList.contains("isopen"); toggle(b, on); if (on) { TO.count("together/open-" + b.id); const r = b.getBoundingClientRect(); if (r.bottom > innerHeight) scrollBy({ top: Math.min(r.bottom - innerHeight + 16, r.top - 12), behavior: still ? "auto" : "smooth" }); } }));
    wide.addEventListener("change", heads); const named = boxes.find((b) => "#" + b.id === location.hash); if (named) { toggle(named, true); if (!wide.matches) setTimeout(() => named.scrollIntoView({ block: "center" }), 0); } heads();
    if (Crowd) $$(".pan").forEach((b, i) => { const c = Crowd.scene($("canvas", b), i, still); $$("a", b).forEach((a) => { a.addEventListener("pointerenter", () => c.to(a.dataset.k)); a.addEventListener("focus", () => c.to(a.dataset.k)); }); b.addEventListener("pointerleave", () => c.home()); });
    $$("#own a").forEach((a) => a.addEventListener("click", () => TO.count("home/build/" + a.dataset.row)));
    /* the player's own room, once rooms.js has found friends in it */
    const h = $("#gameroom-h"); if (h && window.MutationObserver) { const seen = () => { if (h.textContent) h.closest("li").hidden = false; }; new MutationObserver(seen).observe(h, { childList: true, characterData: true, subtree: true }); seen(); }
  }

  window.LogicersPages = { stage, still, wide };
  if (!TO) return; TO.wireDialogs(); TO.fixLocalLinks();
  try { if (LG && LG.chip) LG.chip(); } catch (e) { /* lang.js draws it by itself */ }
  const p = document.body.dataset.g; if (p === "games") games(); else if (p === "together") together();
})();
