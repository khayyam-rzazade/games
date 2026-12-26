/* Check-in: every picture on the three pages, as small functions that return a DOM node (chat C, 4 Nov 2026).
   No library. Colours come from checkin.css (--b0…--b3 bands, --lift, --weigh, --sideA, --sideB). Every picture has a text twin
   for screen readers (aria-label or visible numbers). Each picture is drawn at its final value; the result's and the group's
   timelines (result.js, group.js, with assets/motion.js) bring it in: the dial counts, bars grow, the curve draws, pins pop. */
import { el, h, esc, T, fmt, clamp, reducedMotion, BY_ID, ST, BAR_IDS, signed, barSigned, verdict, MIN_GROUP } from './core.js';
import { count, ms } from './motion.js';

/* ------------------------------------------------------------------ a number that counts ------
   count: from `from` (0 by default) to the value over --m-slow with --e-out; `say(v)` writes the words around the number */
export function countTo(node, to, o) {
  const opt = o || {};
  const say = opt.say || ((v) => fmt(Math.round(v)));
  const id = (node.ckCount = (node.ckCount || 0) + 1);            /* a newer count on the same number takes over */
  return count({ from: opt.from || 0, to, node, paint: (v) => { if (node.ckCount === id) node.textContent = say(v); } });
}

/* ------------------------------------------------------------------ twenty keys (26 Dec 2026) ------
   Twenty taps, twenty keys of the site's wall, from coral over gold to green. They stand on the front page with a face each (moodWall, assets/js/keys.js draws
   them) and they are the scale of the result (gauge): a lit key is five points. Over the questions (flow.js) the twenty are all gold: no colour there that could
   colour an answer. */
export const TAPS = 20;
const STOPS = ['#F2452E', '#F0A800', '#12B886'];
export function mood(t) {                                  /* 0 a hard time … 1 doing great, as a colour */
  const k = clamp(t, 0, 1) * 2, i = k < 1 ? 0 : 1, v = (h) => [1, 3, 5].map((q) => parseInt(h.slice(q, q + 2), 16)), a = v(STOPS[i]), b = v(STOPS[i + 1]);
  return '#' + a.map((x, j) => Math.round(x + (b[j] - x) * (k - i)).toString(16).padStart(2, '0')).join('');
}
const faceSign = (t) => { const c = -21 + 46 * t, y = 66 - c * .32; return `<circle cx="35" cy="39" r="6.5" fill="currentColor"/><circle cx="65" cy="39" r="6.5" fill="currentColor"/><path d="M29 ${y.toFixed(1)}Q50 ${(y + c).toFixed(1)} 71 ${y.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>`; };
export const moodKeys = Array.from({ length: TAPS }, (_, i) => ({ hue: mood(i / (TAPS - 1)), sign: faceSign(i / (TAPS - 1)) }));
/* the twenty on the front page: plain boxes here, keys of the wall once assets/js/keys.js has drawn them */
export function moodWall() {
  const w = el('div', 'ck-wall flat'); w.setAttribute('aria-hidden', 'true');
  for (const k of moodKeys) { const c = h(`<i><span class="nt-key lit"><svg viewBox="0 0 100 100" focusable="false">${k.sign}</svg></span></i>`); c.firstElementChild.style.setProperty('--k', k.hue); w.appendChild(c); }
  return w;
}

/* ------------------------------------------------------------------ the scale of the result (wellbeing 0-100): the twenty keys in a bow, lit up to the number ------ */
export function gauge(score, band) {
  const cx = 160, cy = 158, r = 134, z = 17.5, lit = Math.round(clamp(score, 0, 100) / 5);
  const keys = moodKeys.map((k, i) => { const a = Math.PI * (1 + (i + .5) / TAPS), x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), turn = (a * 180 / Math.PI + 90).toFixed(1); return `<g class="ck-gk${i < lit ? ' on' : ''}" style="--k:${k.hue}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn})"><rect x="${-z / 2}" y="${-z * .72}" width="${z}" height="${z * 1.44}" rx="5"/></g>`; }).join('');
  const w = h(`<div class="ck-gauge b${band}" role="img" aria-label="${esc(T('res.score_aria', { n: score }))}"><svg viewBox="0 0 320 172" aria-hidden="true">${keys}</svg><div class="ck-gnum"><b>${Math.round(score)}</b></div></div>`);
  /* the timeline's first step: the number counts 0 -> score while the keys light up with it (one clock, one curve) */
  const num = w.querySelector('.ck-gnum b'), list = [...w.querySelectorAll('.ck-gk')], paint = (m) => list.forEach((e, i) => e.classList.toggle('on', i < m));
  w.ready = () => { if (reducedMotion()) return; num.textContent = '0'; paint(0); };
  w.play = () => count({ to: score, node: w, paint: (v) => { num.textContent = String(Math.round(v)); paint(Math.round(v / 5)); } }).then(() => { num.textContent = String(Math.round(score)); paint(lit); });
  return w;
}

/* ------------------------------------------------------------------ stress, ST.min … ST.max: a row of keys, calm to hot, lit up to the value ------ */
const HEAT = ['#0FB89C', '#8CCB3A', '#F0A800', '#F2702E', '#E8364F'];
export function thermo(opts) {
  const o = opts || {}, k = ST.max - ST.min + 1, v = typeof o.value === 'number' ? o.value : null;
  const w = el('div', 'ck-thermo'); w.setAttribute('role', 'img'); w.setAttribute('aria-label', v === null ? '–' : T('res.stress_of', { n: fmt(Math.round(v * 10) / 10), max: ST.max }));
  const cells = Array.from({ length: k }, (_, i) => { const c = el('i'); c.style.setProperty('--k', HEAT[Math.round((i / (k - 1)) * (HEAT.length - 1))]); c.appendChild(el('b')); w.appendChild(c); return c; });
  /* a group's mean falls between two keys: the last one is lit in part */
  const paint = (x) => cells.forEach((c, i) => c.style.setProperty('--f', String(x === null ? 0 : clamp(x - ST.min + 1 - i, 0, 1))));
  paint(v);
  w.ready = () => { if (!reducedMotion()) paint(null); };
  w.play = () => { if (v !== null) cells.forEach((c, i) => setTimeout(() => c.style.setProperty('--f', String(clamp(v - ST.min + 1 - i, 0, 1))), reducedMotion() ? 0 : i * ms('step'))); };
  return w;
}

/* ------------------------------------------------------------------ the ladder (MacArthur, 10 steps) ------ */
export function ladderPicker(value, onPick) {
  const w = el('div', 'ck-ladder'); w.setAttribute('role', 'group');
  const side = el('div', 'ck-ladder-side'); side.appendChild(el('span', '', '▲ ' + T('ladder.top'))); side.appendChild(el('span', '', '▼ ' + T('ladder.bottom'))); w.appendChild(side);
  const rails = el('div', 'ck-ladder-rails'); w.appendChild(rails);
  /* one dot on the drawn ladder: it moves to the chosen step with --m-base and a small spring (the step's fill sweeps in) */
  const dot = el('i', 'ck-ldot'); dot.setAttribute('aria-hidden', 'true'); dot.hidden = true;
  const place = (b, moving) => {
    const y = b.offsetTop + b.offsetHeight / 2;
    if (!moving || dot.hidden) { dot.style.transition = 'none'; dot.style.setProperty('--y', y + 'px'); dot.hidden = false; void dot.offsetWidth; dot.style.transition = ''; }
    else dot.style.setProperty('--y', y + 'px');
  };
  for (let v = 10; v >= 1; v--) {
    const b = el('button', 'ck-rung' + (value === v ? ' on' : '')); b.type = 'button'; b.dataset.value = String(v);
    b.setAttribute('aria-label', T('ladder.step', { n: v }));
    b.appendChild(el('span', 'n', v));
    b.addEventListener('click', () => { w.querySelectorAll('.ck-rung').forEach((x) => x.classList.remove('on')); b.classList.add('on'); place(b, true); onPick(v); });
    rails.appendChild(b);
  }
  rails.appendChild(dot);
  /* where the dot sits is read from the drawn rungs: once the ladder is on the page, and again when the screen changes size */
  const on = () => rails.querySelector('.ck-rung.on');
  const settle = () => { const b = on(); if (b && b.offsetHeight) place(b, false); };
  requestAnimationFrame(() => requestAnimationFrame(settle));
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (on()) settle(); }).observe(rails);
  return w;
}
/* the group's ladder: ten bars, best off at the top */
export function ladderBars(counts, mine) {
  const total = counts.reduce((a, b) => a + b, 0) || 1, max = Math.max(1, ...counts);
  const w = el('div', 'ck-lbars'); w.setAttribute('role', 'img'); w.setAttribute('aria-label', T('host.ladder_h'));
  for (let step = 10; step >= 1; step--) {
    const c = counts[step - 1] || 0;
    const row = el('div', 'ck-lrow' + (mine === step ? ' mine' : ''));
    row.appendChild(el('span', 'n', step));
    const rail = el('span', 'rail'); const fill = el('i'); fill.style.setProperty('--w', (100 * c / max) + '%'); fill.style.setProperty('--i', String(10 - step)); rail.appendChild(fill); row.appendChild(rail);
    row.appendChild(el('span', 'c', fmt(c)));
    w.appendChild(row);
  }
  const ends = el('div', 'ck-lends'); ends.appendChild(el('span', '', T('ladder.top'))); ends.appendChild(el('span', '', T('ladder.bottom'))); w.insertBefore(ends, w.firstChild);
  return w;
}

/* ------------------------------------------------------------------ bars that lift and weigh ------ */
/* rows: [{ id, label, s }] with s = -1…+1 (null = skipped). The bar grows from the middle: to the right it lifts, to the left it weighs. */
export function divBars(rows, opts) {
  const o = opts || {};
  const w = el('div', 'ck-dbars' + (o.big ? ' big' : ''));
  if (o.legend !== false) { const leg = el('div', 'ck-dleg'); leg.appendChild(el('span', 'weigh', '← ' + T('res.weighs'))); leg.appendChild(el('span', 'lift', T('res.lifts') + ' →')); w.appendChild(leg); }
  rows.forEach((r, i) => {
    const v = verdict(r.s);
    const row = el('div', 'ck-drow ' + v); row.dataset.id = r.id; if (o.mark && o.mark === r.id) row.classList.add('mark');
    row.style.setProperty('--i', String(i));
    const top = el('div', 'ck-dtop'); top.appendChild(el('b', '', r.label));
    top.appendChild(el('small', '', v === 'lift' ? T('res.lifts') : v === 'weigh' ? T('res.weighs') : v === 'mid' ? T('res.middle') : T('flow.skipped')));
    row.appendChild(top);
    const track = el('div', 'ck-dtrack'); track.appendChild(el('i', 'ck-dmid'));
    if (r.s !== null && r.s !== undefined) {
      const fill = el('i', 'ck-dfill ' + (r.s >= 0 ? 'r' : 'l'));
      fill.style.setProperty('--w', (Math.max(v === 'mid' ? 0 : 1, Math.round(Math.abs(r.s) * 8)) * 6.25) + '%');                    /* whole keys, eight to each side; at least one when the words say it lifts or weighs */
      track.appendChild(fill);
    }
    row.appendChild(track);
    row.setAttribute('role', 'img'); row.setAttribute('aria-label', `${r.label}: ${v === 'lift' ? T('res.lifts') : v === 'weigh' ? T('res.weighs') : v === 'mid' ? T('res.middle') : T('flow.skipped')}`);
    w.appendChild(row);
  });
  return w;
}
/* the bars of a group as the server sends them: 0-100 with the direction already applied (100 lifts, 0 weighs) */
export function groupBarRows(bars) {
  return BAR_IDS.filter((id) => bars && typeof bars[id] === 'number').map((id) => ({ id, label: T('bar.' + id), s: barSigned(bars[id]) }));
}

/* ------------------------------------------------------------------ you against the others ------ */
/* one scale with pins: you (filled), country (ring), world (dashed ring). rows: { label, lo, hi, unit, you, country, world, zones } */
export function pinScale(r) {
  const w = el('div', 'ck-pins');
  const head = el('div', 'ck-pins-h'); head.appendChild(el('b', '', r.label));
  const vals = el('span', 'vals');
  const parts = [['you', T('res.you'), r.you], ['country', r.countryName || T('res.country'), r.country], ['world', T('res.world'), r.world]].filter((p) => typeof p[2] === 'number');
  const dec = r.hi - r.lo > 20 ? 1 : 10;                    /* whole numbers on 0-100, one decimal on the 1-5 stress scale */
  parts.forEach(([k, name, v], i) => { const s = el('span', 'v p-' + k); s.appendChild(el('i')); s.appendChild(document.createTextNode(`${name} ${fmt(Math.round(v * dec) / dec)}`)); vals.appendChild(s); });
  head.appendChild(vals); w.appendChild(head);
  const track = el('div', 'ck-pins-track' + (r.zones ? ' zones' : ''));
  const pos = (v) => (100 * clamp((v - r.lo) / (r.hi - r.lo), 0, 1)) + '%';
  /* the pins pop in order, you, country, world, one --m-step apart (motion spec 4, the result, step 6) */
  for (const [k, , v] of parts.slice().reverse()) { const p = el('i', 'ck-pin p-' + k); p.style.left = pos(v); p.style.setProperty('--d', (ms('step') * ['you', 'country', 'world'].indexOf(k)) + 'ms'); track.appendChild(p); }
  w.appendChild(track);
  const ax = el('div', 'ck-pins-ax'); ax.appendChild(el('span', '', r.lo)); ax.appendChild(el('span', '', r.hi)); w.appendChild(ax);
  return w;
}

/* ------------------------------------------------------------------ the group's scores: piles of keys, as on the big screen ------ */
/* series: [{ bins, cls }] (cls 'a' | 'b' | 'g'); markers: [{ v, label, cls }]; axis lo…hi; zones: each pile in the colour of its band */
const BAND = [28.5, 50.5, 72.5], BANDS = ['#FF5230', '#F0A800', '#8CCB3A', '#0FB89C'];
function piles(series, o) {
  const W = 330, H = o.big ? 150 : 108, K = series[0].bins.length, col = W / K, two = series.length > 1, lane = two ? col * .47 : col * .94;
  const N = 130, m = series.map((r) => { const t = r.bins.reduce((x, y) => x + y, 0) || 1, n = Math.min(t, N); return r.bins.map((c) => (c ? Math.max(1, Math.round((c / t) * n)) : 0)); });
  let s = Math.min(two ? 14 : 22, lane), per = 1; for (; s > 4; s -= .5) { per = Math.max(1, Math.floor(lane / s)); if (Math.max(...m.flat().map((c) => Math.ceil(c / per))) * s <= H - 2) break; }      /* as large as the tallest pile allows */
  const k = s * .82;
  const layers = m.map((r, g) => `<g class="ck-cv ${series[g].cls || 'g'}">${r.map((c, i) => Array.from({ length: c }, (_, j) => {
    const row = Math.floor(j / per), left = Math.min(per, c - row * per), x = two ? col * (i + .5) + (g ? j % per : -1 - (j % per)) * s + (s - k) / 2 : col * (i + .5) + ((j % per) - (left - 1) / 2) * s - k / 2;
    const v = o.lo + ((i + .5) / K) * (o.hi - o.lo), hue = o.zones && !two ? ` fill="${BANDS[BAND.filter((e) => v > e).length]}"` : '';
    return `<rect style="--i:${i}"${hue} x="${x.toFixed(1)}" y="${(H - (row + 1) * s).toFixed(1)}" width="${k.toFixed(1)}" height="${k.toFixed(1)}" rx="${(k * .27).toFixed(1)}"/>`; }).join('')).join('')}</g>`).join('');
  return `<svg viewBox="0 0 ${W} ${H + 3}" aria-hidden="true">${layers}<path d="M0 ${H + 1.5}H${W}" stroke="rgba(255,255,255,.2)" stroke-width="1.5"/></svg>`;
}
export function curve(series, o) {
  const w = el('div', 'ck-curve' + (o.big ? ' big' : ''));
  const stage = el('div', 'ck-stage'); stage.style.setProperty('--rows', String((o.markers || []).filter((m) => typeof m.v === 'number').length)); w.appendChild(stage);
  stage.appendChild(h(piles(series, o)));
  let row = 0;
  (o.markers || []).forEach((m) => {
    if (typeof m.v !== 'number') return;
    const frac = clamp((m.v - o.lo) / (o.hi - o.lo), 0, 1);
    const p = el('div', 'ck-mk ' + (m.cls ? 'm-' + m.cls : '') + (frac < 0.16 ? ' lft' : frac > 0.84 ? ' rgt' : ''));
    p.style.left = (100 * frac) + '%'; p.style.setProperty('--i', String(row)); p.style.setProperty('--row', String(row++));
    p.appendChild(el('span', 'ck-mk-l', m.label));
    stage.appendChild(p);
  });
  const ax = el('div', 'ck-curve-ax');
  [o.lo, (o.lo + o.hi) / 2, o.hi].forEach((v) => ax.appendChild(el('span', '', v)));
  w.appendChild(ax);
  if (o.aria) { w.setAttribute('role', 'img'); w.setAttribute('aria-label', o.aria); }
  return w;
}

/* ------------------------------------------------------------------ on their minds (ranked bars) ------ */
export function mindBars(counts, ids) {
  const get = (id, i) => (counts[id] ?? counts[String(i + 1)] ?? 0);
  const rows = ids.map((id, i) => ({ id, n: get(id, i) })).sort((a, b) => b.n - a.n);
  const total = rows.reduce((a, r) => a + r.n, 0) || 1, max = Math.max(1, rows[0] ? rows[0].n : 1);
  const w = el('div', 'ck-mbars');
  rows.forEach((r, i) => {
    const row = el('div', 'ck-mrow' + (i === 0 ? ' top' : ''));
    row.appendChild(el('b', '', T('mind.' + r.id)));
    const rail = el('span', 'rail'); const f = el('i'); f.style.setProperty('--w', (100 * r.n / max) + '%'); f.style.setProperty('--i', String(i)); rail.appendChild(f); row.appendChild(rail);
    row.appendChild(el('span', 'c', fmt(r.n)));
    w.appendChild(row);
  });
  return w;
}

/* ------------------------------------------------------------------ "23 of 31 done": a circle of keys that light up ------ */
export function countRing(done, joined) {
  const K = 24, R = 54, z = 9.6;
  const w = el('div', 'ck-ring');
  w.innerHTML = `<svg viewBox="0 0 128 128" aria-hidden="true">${Array.from({ length: K }, (_, i) => `<rect x="${64 - z / 2}" y="${64 - R - z / 2}" width="${z}" height="${z}" rx="2.6" transform="rotate(${(i * 360 / K).toFixed(1)} 64 64)"/>`).join('')}</svg><div class="ck-ring-n"><b></b><span></span></div>`;
  const keys = [...w.querySelectorAll('rect')], b = w.querySelector('b'), s = w.querySelector('span');
  let shown = null;
  w.update = (d, j) => {
    /* the number counts from the last one to the new one while the keys light up to it */
    if (shown === null || shown === d) b.textContent = fmt(d); else countTo(b, d, { from: shown });
    shown = d;
    s.textContent = j ? '/ ' + fmt(j) : '';
    const k = j > 0 ? clamp(d / j, 0, 1) : 0, on = d > 0 ? Math.max(1, Math.floor(k * K + 1e-9)) : 0; keys.forEach((e, i) => { e.classList.toggle('on', i < on); });
    w.setAttribute('role', 'img'); w.setAttribute('aria-label', T('host.done_of', { done: fmt(d), joined: fmt(j) }));
  };
  w.update(done, joined);
  return w;
}

/* ------------------------------------------------------------------ rounds side by side ------ */
export function trend(rounds) {
  const w = el('div', 'ck-trend'); w.setAttribute('role', 'img'); w.setAttribute('aria-label', T('history.trend_h'));
  rounds.forEach((r, i) => {
    const has = typeof r.who_mean === 'number';
    const col = el('div', 'ck-tcol' + (has ? '' : ' none'));
    col.appendChild(el('b', '', has ? Math.round(r.who_mean) : '·'));
    const slot = el('div', 'slot'); const bar = el('i');
    if (has) { bar.style.setProperty('--hgt', clamp(r.who_mean, 4, 100) + '%'); bar.style.setProperty('--i', String(i)); }
    slot.appendChild(bar); col.appendChild(slot); col.appendChild(el('span', '', 'R' + r.n));
    w.appendChild(col);
  });
  return w;
}
