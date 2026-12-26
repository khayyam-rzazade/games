/* Logicers: one key per person (25 Dec 2026). The wall of the home page (wall.js) as a class: a key lights up when somebody joins and when they answer, and at the
   reveal the keys move and are the chart. Two places use it: the big screen of a room (assets/js/hall.js) and the two pictures on together/ (Crowd.scene).
   A plain canvas: the keys are small pictures, drawn once and then only moved; a frame is drawn only while something moves. */
{
  const HUES = ["#2E6BFF", "#FF5230", "#0FB89C", "#F0A800", "#C158F2", "#FF3D9A", "#19B6E2"];     // the keys of a code, and the answers A to D
  const RINGS = ["#E57A00", "#3D6BFF", "#8B5CFF", "#FF5230", "#F23D9C", "#C78650", "#14B448", "#FF2A5C", "#0FAABF", "#8DB4CE", "#19B6E2", "#C158F2"];   // the twelve games
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { const p = rgb(a), q = rgb(b); return "rgb(" + p.map((v, i) => Math.round(v + (q[i] - v) * t)).join() + ")"; };
  /* a box with round corners; Safari before 16 has no roundRect */
  const round = (x, l, t, w, h, r) => { if (x.roundRect) return x.roundRect(l, t, w, h, r); r = Math.min(r, w / 2, h / 2); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath(); };
  const made = new Map();
  function pic(hue, px) {                                      // hue null = a key without its light
    const id = (hue || "-") + px; if (made.has(id)) return made.get(id);
    const pad = Math.ceil(px * .4), c = document.createElement("canvas"); c.width = c.height = px + pad * 2; const x = c.getContext("2d"), r = px * .27;
    const box = (i) => { x.beginPath(); round(x, pad + i, pad + i, px - 2 * i, px - 2 * i, Math.max(0, r - i)); }, g = x.createLinearGradient(0, pad, 0, pad + px);
    if (hue) { x.save(); x.shadowColor = hue; x.shadowBlur = px * .34; x.globalAlpha = .75; box(0); x.fillStyle = hue; x.fill(); x.restore(); g.addColorStop(0, mix(hue, "#ffffff", .12)); g.addColorStop(1, mix(hue, "#05060F", .3)); }
    else { g.addColorStop(0, "#20263F"); g.addColorStop(1, "#141930"); }
    box(0); x.fillStyle = g; x.fill(); const w = Math.max(1, px * .055); box(w / 2 + (hue ? px * .02 : 0)); x.lineWidth = w; x.strokeStyle = hue ? mix(hue, "#ffffff", .5) : "rgba(255,255,255,.13)"; x.stroke();
    if (made.size > 700) made.clear(); made.set(id, { c, k: c.width / px }); return made.get(id);
  }
  const ease = (t) => 1 - Math.pow(1 - t, 3.2);
  class Crowd {
    constructor(canvas, still) { this.c = canvas; this.x = canvas.getContext("2d"); this.still = still; this.k = []; this.mark = null; this.raf = 0; this.size(); }
    size() { const c = this.c, d = Math.min(3, devicePixelRatio || 1); this.d = d; this.w = c.clientWidth; this.h = c.clientHeight; const w = Math.round(this.w * d), h = Math.round(this.h * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; this.wake(); } }
    add(o) { const v = Object.assign({ x: 0, y: 0, s: 20, on: 0, a: 0, n: 0 }, o); this.k.push({ v, f: v, to: v, t0: 0, ms: 0, hue: o.hue || "#3D6BFF", tag: o.tag || "", name: o.name || "" }); return this.k.length - 1; }
    now(k, t) { if (t >= k.t0 + k.ms) return k.to; if (t <= k.t0) return k.f; const e = ease((t - k.t0) / k.ms), o = {}; for (const p in k.to) o[p] = k.f[p] + (k.to[p] - k.f[p]) * e; return o; }
    move(i, to, wait = 0, ms = 720) { const k = this.k[i], t = performance.now(); if (!k) return; const { hue, ...v } = to; k.f = this.now(k, t); k.to = { ...k.to, ...v }; k.t0 = t + (this.still ? 0 : wait); k.ms = this.still ? 0 : ms; if (hue && hue !== k.hue) { k.was = k.hue; k.hue = hue; k.h0 = k.t0; k.hm = k.ms * .6; } if (!k.ms) k.was = null; this.wake(); }
    wake() { if (!this.raf) this.raf = requestAnimationFrame((t) => this.draw(performance.now())); }
    draw(t) {
      this.raf = 0; const { x, d } = this; let busy = false; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, this.w, this.h); x.textAlign = "center";
      const put = (hue, v, a) => { if (a < .01) return; const p = pic(hue, Math.max(6, Math.round(v.s * d))), w = v.s * p.k; x.globalAlpha = a; x.drawImage(p.c, v.x - w / 2, v.y - w / 2, w, w); };
      if (this.mark) { const m = this.mark; x.globalAlpha = 1; x.fillStyle = "#F5BE3D"; x.beginPath(); round(x, m.x - 1.5, m.y, 3, m.h, 2); x.fill(); }
      for (const k of this.k) {
        if (t < k.t0 + k.ms || (k.was && t < k.h0 + k.hm)) busy = true; const v = this.now(k, t); if (v.a < .01) continue;
        put(null, v, v.a * (1 - v.on * .9)); const q = k.was && t < k.h0 + k.hm ? Math.max(0, (t - k.h0) / k.hm) : 1; if (q < 1) put(k.was, v, v.a * v.on * (1 - q)); put(k.hue, v, v.a * v.on * q);
        if (k.tag && v.s >= 26) { x.globalAlpha = v.a * (.5 + .5 * v.on); x.fillStyle = "#fff"; x.font = `800 ${(v.s * .48).toFixed(1)}px "Bricolage Grotesque", sans-serif`; x.textBaseline = "alphabetic"; x.fillText(k.tag, v.x, v.y + v.s * .17); }
        if (k.name && v.n > .02) { x.globalAlpha = v.a * v.n; x.fillStyle = "#DDE1F7"; x.font = '600 14px "Figtree", sans-serif'; x.textBaseline = "alphabetic"; x.fillText(k.name, v.x, v.y + v.s / 2 + 18); }
      }
      x.globalAlpha = 1; if (busy) this.wake();
    }
    end() { cancelAnimationFrame(this.raf); this.raf = 1; }
    /* where the keys stand: rows of seats, a pile over an answer, piles along a line. Each gives [{x, y, s}] or, for piles, the biggest key that fits */
    static seats(n, r, cap = 54, names = 0) {
      let best = null; for (let c = 1; c <= n; c++) { const m = Math.ceil(n / c), s = Math.min(cap, r.w / c * .8, (r.h / m - (names ? 24 : 0)) * (names ? .94 : .8)); if (names && r.w / c < 62) break; const off = Math.abs(Math.log((c / m) / (r.w / Math.max(1, r.h)) * .8)) + 1.1 * (1 - (n - c * (m - 1)) / c); if (!best || s > best.s * 1.02 || (s > best.s * .98 && off < best.off)) best = { s, c, m, off }; }
      if (!best) return Crowd.seats(n, r, cap, 0); const { s, c, m } = best, pw = Math.min(r.w / c, Math.max(s / .74, names ? 78 : 0)), ph = Math.min(r.h / m, s / .8 + (names ? 24 : 0)), x0 = r.x + (r.w - pw * c) / 2 + pw / 2, y0 = r.y + (r.h - ph * m) / 2 + (names ? s / 2 : ph / 2);
      return Array.from({ length: n }, (_, i) => { const row = Math.floor(i / c), last = row === m - 1 ? (c - (n - (m - 1) * c)) / 2 : 0; return { x: x0 + (i % c + last) * pw, y: y0 + row * ph, s }; });
    }
    static fit(counts, w, h, cap) { let s = cap; for (; s > 4; s -= .5) { const c = Math.max(1, Math.floor(w / (s * 1.2))); if (counts.every((n) => Math.ceil(n / c) * s * 1.2 <= h)) break; } return s; }
    static pile(n, r, s, up = true) { const p = s * 1.2, c = Math.max(1, Math.floor(r.w / p)), x0 = up ? r.x + (r.w - Math.min(c, n) * p) / 2 : r.x; return Array.from({ length: n }, (_, i) => ({ x: x0 + (i % c + .5) * p, y: up ? r.y + r.h - (Math.floor(i / c) + .5) * p : r.y + (Math.floor(i / c) + .5) * p, s })); }
    static line(v, r, cap, last = []) {
      let s = cap, p, c, t; for (; s > 4; s -= .5) { p = s * 1.16; c = Math.floor(r.w / p); t = Array(c + 1).fill(0); v.forEach((q) => t[Math.round(q * (c - 1))]++); if (Math.max(...t) * p <= r.h) break; }
      t = Array(c + 1).fill(0); const out = []; v.map((q, i) => [q, i]).sort((a, b) => (last[a[1]] || 0) - (last[b[1]] || 0) || a[0] - b[0]).forEach(([q, i]) => { const b = Math.round(q * (c - 1)); out[i] = { x: r.x + (r.w * (b + .5)) / c, y: r.y + r.h - (t[b]++ + .5) * p, s }; }); return out;
    }
  }
  /* a colour between two, in eight steps (so few pictures are drawn) */
  Crowd.between = (h, t) => { const a = rgb(h[0]), b = rgb(h[1]), q = Math.round(t * 8) / 8; return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * q).toString(16).padStart(2, "0")).join(""); };
  Crowd.HUES = HUES; Crowd.RINGS = RINGS;
  /* the two pictures on Explore together: the same people, arranged as each game arranges them. which: 0 Game rooms, 1 Build your own */
  Crowd.scene = (canvas, which, still) => {
    let seed = which ? 5 : 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, C = Crowd, n = which ? 60 : 84, c = new C(canvas, still), v = Array.from({ length: n }, (_, i) => { const u = (((i * 29) % n) + .5) / n, w = Math.sqrt(-2 * Math.log(Math.min(u, 1 - u))), g = w - (2.30753 + .27061 * w) / (1 + .99229 * w + .04481 * w * w); return (u < .5 ? -g : g) * .2; }), z = Array.from({ length: n }, () => rnd()); for (let i = 0; i < n; i++) c.add({ hue: "#3D6BFF", s: 12 }); let now = -1, gone = false;
    const lay = {
      daily: (r) => { const p = Math.min(r.w / 12, r.h / 7), x0 = r.x + (r.w - p * 12) / 2, y0 = r.y + (r.h - p * 7) / 2; return v.map((_, i) => ({ x: x0 + (i % 12 + .5) * p, y: y0 + (Math.floor(i / 12) + .5) * p, s: p * .76, on: z[i] < .74 - Math.floor(i / 12) * .05 ? .45 + z[i] * .7 : 0, hue: RINGS[i % 12] })); },
      live: (r) => { const q = v.map((t) => Math.max(0, Math.min(1, .5 + t * .82))); return C.line(q, r, 22).map((t, i) => ({ ...t, on: Math.abs(q[i] - .58) < .12 ? 1 : .5, hue: Math.abs(q[i] - .58) < .12 ? "#F0A800" : "#3D6BFF" })); },
      findout: (r) => { const q = v.map((t) => Math.max(0, Math.min(1, .5 + t * .95))); return C.line(q, r, 22).map((t, i) => ({ ...t, on: 1, hue: Crowd.between(["#5B5CFF", "#FF3D9A"], q[i]) })); },
      checkin: (r) => { const q = v.map((t) => Math.max(0, Math.min(1, .6 + t * .85))); return C.line(q, r, 22).map((t, i) => ({ ...t, on: 1, hue: q[i] < .34 ? "#FF5230" : q[i] < .6 ? "#F0A800" : "#0FB89C" })); },
      quiz: (r) => { const m = [9, 14, 28, 9], w = r.w / 4, s = C.fit(m, w * .82, r.h, 24); let k = 0; return m.flatMap((x, g) => C.pile(x, { x: r.x + w * g + w * .09, y: r.y, w: w * .82, h: r.h }, s).map((t) => ({ ...t, on: g === 2 ? 1 : .5, hue: HUES[g], j: k++ }))); },
      days: (r) => { const p = Math.min(r.w / 11, r.h / 3), x0 = r.x + (r.w - p * 11) / 2, y0 = r.y + (r.h - p * 3) / 2; return v.map((_, i) => (i > 30 ? { x: x0 + 4 * p, y: y0 + 1.5 * p, s: p * .3, a: 0 } : { x: x0 + (i % 11 + .5) * p, y: y0 + (Math.floor(i / 11) + .5) * p, s: p * .8, on: i < 25 ? 1 : 0, hue: i === 24 ? "#F0A800" : "#0FB89C" })); }
    };
    const to = (k, ms = 700, wait = 260) => { now = k; const m = 14, r = { x: m, y: 10, w: c.w - 2 * m, h: c.h - 14 }; lay[k](r).forEach((t, i) => c.move(i, { a: 1, ...t }, wait * z[i], ms)); };
    const eye2 = new ResizeObserver(() => { c.size(); if (now !== -1) to(now, 0, 0); }); eye2.observe(canvas);
    const first = which ? "quiz" : "live", s0 = C.seats(n, { x: 14, y: 10, w: c.w - 28, h: c.h - 14 }, 22); s0.forEach((t, i) => c.move(i, { ...t, a: 1, on: 0 }, 0, 0)); if (still) to(first, 0, 0); else setTimeout(() => { if (now === -1 && !gone) to(first); }, 450);
    const s = { to: (k) => { if (k !== now) to(k); }, home: () => { if (now !== first && now !== -1) to(first); }, stop: () => { gone = true; eye2.disconnect(); c.end(); } }; return s;
  };
  window.LogicersCrowd = Crowd;
}
