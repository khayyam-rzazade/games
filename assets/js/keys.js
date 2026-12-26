/* Logicers: the wall behind the first screen of Find out, the Check-in and My Logicers (26 Dec 2026). A piece of the home page's wall (assets/js/wall.js, Wall.field) with
   the page's own links or letters on it. Loaded after wall.js and pages.js (LogicersPages.stage). Without WebGL 2, or without a script, the page's own boxes stand there.
     LogicersKeys.links(box, nav, links, o)     each link is a key: its sign is on the key, its name (the <b> in it) stays the page's own
        box: the element that holds .pwall; nav: the grid of the links; o.signs: a list of svg insides (viewBox 0 0 100 100); o.hues: a colour each;
        o.mode(i): { fill, amp } what the key shows (glass 0..1, ring 0..1); o.calm: elements the empty keys keep away from ; o.rest: how bright the empty keys are
     LogicersKeys.letters(box, place, text, o)  a row of keys with a letter or a digit on each (a Logicer's number)
        o.hues; o.on: lit or not ; o.calm, o.rest as above
   Both give back { wall, again() } or null. */
(() => {
  "use strict";
  const Wall = window.LogicersWall, P = window.LogicersPages, still = !!(P && P.still);
  const pic = (sign) => { const m = new Image(); m.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 100 100" color="#fff">' + sign + "</svg>"); return m; };
  const letter = (ch) => { const c = document.createElement("canvas"); c.width = c.height = 168; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.font = '800 172px "Bricolage Grotesque", sans-serif'; x.fillText(ch, 84, 144); return c; };
  const cols = (nav) => getComputedStyle(nav).gridTemplateColumns.split(" ").length;
  const own = (hues) => (w) => w.boxes.forEach((b) => { if (b.mine) b.own = w.light(hues[b.g % hues.length]); });
  const quiet = (at, list) => (list || []).filter((e) => e && e.offsetWidth).map((e) => { const q = at(e); return [q.x, q.y, q.x + q.w, q.y + q.h]; });

  /* the page's own keys keep their light, wherever the words stand */
  const field = (w, h, q) => { const f = Wall.field(w, h, q), dim = f.fade; f.fade = (a, r, x, m) => (x.g >= 0 ? 1 : dim(a, r, x, m)); return f; };

  function links(box, nav, list, o) {
    if (!Wall || !P) return null;
    const N = list.length; let under = "";
    const s = P.stage(box, {
      opt: { games: o.signs.map((g) => ({ c: 12, pic: pic(g) })), own: N, made: own(o.hues), onmove: (w) => {        // each name stays under its key, on the curved wall too
        if (!s || under === w.w + "x" + w.h) return; under = w.w + "x" + w.h;
        list.forEach((a, i) => { const k = w.keyOf(i); if (!k) return; const q = w.rect(k), p = s.at(a), n = a.querySelector("b"); if (n) n.parentNode.style.setProperty("--dx", (q.x + q.w / 2 - p.x - p.w / 2).toFixed(1) + "px"); });
      } },
      shape: (w, h, at) => {
        const n = cols(nav), m = Math.ceil(N / n), a = at(list[0]), b = m > 1 ? at(list[n]) : null, z = at(nav), row = b ? b.y - a.y : a.w * 1.4, key = a.w / 1.2;
        return field(w, h, { n, m, u: a.w, py: row / a.w, at: [z.x + z.w / 2, a.y + key / 2 + (m - 1) * row / 2], game: (c, r) => (r * n + c < N ? r * n + c : -1), rest: o.rest == null ? .34 : o.rest, D: 10, R: 24, grow: .06, calm: quiet(at, o.calm) });
      },
      lost: () => { nav.classList.add("flat"); list.forEach((a) => a.style.removeProperty("--dx")); }, back: () => { nav.classList.remove("flat"); under = ""; w.set(modes()); }
    });
    if (!s) return null;
    const w = s.wall, modes = () => list.map((_, i) => o.mode(i)); nav.classList.remove("flat");
    if (still) w.set(modes()); else { const full = modes(); w.set(full.map(() => ({ fill: 0, amp: 0 }))); full.forEach((m, i) => setTimeout(() => { w.mine[i] = m; w.wake(); }, 120 + i * 60)); }
    list.forEach((a, i) => {
      const on = () => w.choose(i), off = () => w.choose(-1);
      a.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") on(); }); a.addEventListener("pointerleave", off); a.addEventListener("focus", () => { if (a.matches(":focus-visible")) on(); }); a.addEventListener("blur", off);
      a.addEventListener("keydown", (e) => { const n = cols(nav), d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key]; if (!d || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault(); if (list[i + d]) list[i + d].focus(); });
    });
    return { wall: w, again: () => { under = ""; w.set(modes(), true); } };
  }

  function letters(box, place, text, o) {
    if (!Wall || !P) return null;
    const n = text.length, on = o.on !== false;
    const s = P.stage(box, {
      opt: { games: Array.from({ length: n }, () => ({ c: 12, pic: null })), own: n, made: own(o.hues) },
      shape: (w, h, at) => { const z = at(place), u = z.w / n; return field(w, h, { n, m: 1, u, at: [z.x + z.w / 2, z.y + z.h / 2], game: (c) => c, rest: o.rest == null ? .42 : o.rest, D: 9, R: 17, grow: .05, calm: quiet(at, o.calm) }); },
      lost: () => place.classList.add("flat"), back: () => { place.classList.remove("flat"); show(0); }
    });
    if (!s) return null;
    const w = s.wall; place.classList.remove("flat");
    const show = (wait) => { for (let i = 0; i < n; i++) { w.put(i, letter(text[i])); w.has[i] = 1; w.mine[i] = { fill: 0, amp: on ? 0 : .3 }; } w.gl.generateMipmap(w.gl.TEXTURE_2D_ARRAY);
      const light = (i) => { w.mine[i] = on ? { fill: 1, amp: 1 } : { fill: 0, amp: .42 }; w.wake(); }; for (let i = 0; i < n; i++) if (still || !wait) light(i); else setTimeout(() => light(i), 160 + i * wait); w.wake(); };
    show(0); if (document.fonts && document.fonts.load) document.fonts.load('800 40px "Bricolage Grotesque"').then(() => show(110)); else show(110);
    return { wall: w, again: () => show(0) };
  }
  window.LogicersKeys = { links, letters, still };
})();
