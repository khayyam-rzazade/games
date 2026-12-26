/* Check-in: the solo page and the section's front (chat C, 4 Nov 2026).
   Front -> 20 taps -> result (+ the one-tap room, the research consent card, the end card). Everything personal stays on the phone. */
import { el, h, T, fmt, load, save, cleanCode, CODE_LEN, initStrings, langChip, howSheet, smallPrint, wireDialogs, stats, dayMonth } from './core.js';
import { runFlow } from './flow.js';
import { moodWall, moodKeys, countTo } from './charts.js';
import { makeEntry, addEntry, fetchComparison, startUpload, resultNode, pageUrl } from './result.js';
import { screenIn, show, ms } from './motion.js';
let counted = false;                                        /* the front's counter counts up the first time it shows on this page */

const root = document.getElementById('ck');

function lastEntry() { const hs = load().history; for (let i = hs.length - 1; i >= 0; i--) if (typeof hs[i].who === 'number') return hs[i]; return null; }

/* the front: the question, the twenty keys (assets/js/keys.js), one button; under it the way in for a class and for a code */
function front() {
  const st = load();
  const w = el('section', 'ck-screen ck-front nt-front');
  const top = el('div', 'nt-top'), say = el('div', 'nt-say'), low = el('div', 'nt-act');
  say.appendChild(el('h1', 'nt-h', T('front.title')));
  say.appendChild(el('p', 'ck-lede', T('front.lede')));
  const wall = moodWall();
  const last = lastEntry();
  const draft = st.draft && Object.keys(st.draft.a || {}).length ? st.draft : null;
  const start = el('button', 'btn solid ck-start nt-go', draft ? T('front.carry_on') : T('front.start')); start.type = 'button';
  start.addEventListener('click', () => startFlow(false)); wall.addEventListener('click', () => startFlow(false));
  low.appendChild(start);
  if (draft) { const again = el('button', 'btn ghost ck-again', T('front.start_over')); again.type = 'button'; again.addEventListener('click', () => startFlow(true)); low.appendChild(again); show(start, 'enter', ms('step')); show(again, 'enter', ms('step')); }   /* "Carry on" enters just after the card */
  low.appendChild(el('p', 'ck-small nt-once', T('front.small')));
  top.appendChild(say); top.appendChild(wall); top.appendChild(low); w.appendChild(top);

  const boxes = el('div', 'nt-boxes');
  if (last) {
    const l = el('button', 'ck-last nt-box last'); l.type = 'button';
    const t = el('span', 'nt-box-t'); t.appendChild(el('b', '', T('front.last', { score: Math.round(last.who), date: dayMonth(last.at) }))); l.appendChild(t); l.appendChild(h(GO));
    l.addEventListener('click', () => showResult(last, false));
    boxes.appendChild(l);
  }
  const team = el('a', 'nt-box teal ck-team'); team.href = pageUrl('host/'); const tt = el('span', 'nt-box-t'); tt.appendChild(el('b', '', T('front.team').replace(/\s*→$/, ''))); team.appendChild(tt); team.appendChild(h(GO)); boxes.appendChild(team);
  const join = el('form', 'nt-box ck-codecard');
  join.appendChild(el('b', '', T('front.code_h')));
  const row = el('div', 'ck-codeform');
  const inp = el('input', 'ck-input'); inp.placeholder = T('front.code_ph'); inp.maxLength = CODE_LEN; inp.autocapitalize = 'characters'; inp.autocomplete = 'off'; inp.setAttribute('aria-label', T('front.code_ph'));
  const go = el('button', 'btn solid', T('front.join')); go.type = 'submit';
  row.appendChild(inp); row.appendChild(go); join.appendChild(row);
  join.addEventListener('submit', (e) => { e.preventDefault(); const c = cleanCode(inp.value); if (c) location.href = pageUrl('room/') + '#' + c; });
  boxes.appendChild(join); w.appendChild(boxes);

  const counter = el('p', 'ck-count nt-found', ''); w.appendChild(counter);
  const world = el('p', 'ck-small ck-worldline', ''); w.appendChild(world);
  /* both lines keep their place while the numbers are on their way, then fade in: the counter counts from 0 (once) */
  stats().then((s) => {
    if (s && typeof s.checked_in === 'number' && s.checked_in >= 1) {
      const said = (v) => T('front.counter', { n: fmt(Math.round(v)) });
      if (counted) counter.textContent = said(s.checked_in);
      else { counted = true; show(counter, 'fade'); countTo(counter, s.checked_in, { say: said }); }
    }
    if (s && typeof s.today === 'number' && s.today >= 1 && typeof s.countries === 'number') { world.textContent = T('front.world', { n: fmt(s.today), c: fmt(s.countries) }); show(world, 'fade'); }
  });
  root.textContent = ''; root.classList.add('nt-main'); root.appendChild(w); wireDialogs(w); screenIn(w);
  const done = draft ? Object.keys(draft.a).length : 0;
  wallUnder(top, wall, (i) => (!draft || i < done ? { fill: .92, amp: .8 } : { fill: 0, amp: .34 }), [say, low]);
  if (location.hash === '#result') history.replaceState(null, '', location.pathname + location.search);
}
const GO = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* the piece of the wall behind the front, from the page's top down to the end of `top`; the questions and the result go without it */
let WALL = null;                       /* the wall that stands: its place on the graphics chip is given back when it goes */
function noWall() { if (WALL) { WALL.wall.release(); WALL = null; } document.querySelectorAll('.nt-wall').forEach((e) => e.remove()); root.classList.remove('nt-main'); }
function wallUnder(top, wall, mode, calm) {
  if (WALL) { WALL.wall.release(); WALL = null; } document.querySelectorAll('.nt-wall').forEach((e) => e.remove()); if (!window.LogicersKeys) return;
  const box = el('div', 'nt-wall'); box.setAttribute('aria-hidden', 'true'); box.appendChild(el('div', 'pwall')); document.body.prepend(box);
  const fit = () => { if (top.isConnected) box.style.height = Math.ceil(top.getBoundingClientRect().bottom + window.scrollY + 26) + 'px'; }; fit();
  const s = window.LogicersKeys.links(document.body, wall, [...wall.children], { signs: moodKeys.map((k) => k.sign), hues: moodKeys.map((k) => k.hue), mode, calm });
  if (!s) { box.remove(); return; } WALL = s;
  if (window.ResizeObserver) new ResizeObserver(fit).observe(top);
}

function startFlow(fresh) {
  noWall();
  const st = load();
  if (fresh || !st.draft) st.draft = { a: {}, i: 0 };
  save();
  runFlow(root, {
    a: st.draft.a, i: st.draft.i,
    onChange(a, i) { st.draft = { a, i }; save(); },
    onDone(a) { finish(a); }
  });
}

function finish(a) {
  const st = load();
  const entry = addEntry(makeEntry(a));
  st.draft = null; save();
  const cmp = fetchComparison(entry);
  const upload = startUpload(entry);
  showResult(entry, true, { cmp, upload });
}

function showResult(entry, fresh, p) {
  noWall();
  const w = el('section', 'ck-screen ck-resultpage');
  w.appendChild(resultNode(entry, { cmp: p && p.cmp, upload: p && p.upload, cta: true }));
  root.textContent = ''; root.appendChild(w); wireDialogs(w); screenIn(w);
  window.scrollTo({ top: 0, behavior: 'instant' });
  try { history.replaceState(null, '', location.pathname + location.search + '#result'); } catch (e) { /* no history API */ }
  const back = el('button', 'ck-link ck-toplink', '‹ ' + T('app.chip')); back.type = 'button'; back.addEventListener('click', front);
  w.insertBefore(back, w.firstChild);
}

(async function main() {
  await initStrings();
  document.title = T('app.name') + ' | Logicers';
  document.getElementById('ck-namechip').textContent = T('app.chip');
  langChip(); howSheet(); smallPrint(); wireDialogs(document);
  const last = lastEntry();
  if (location.hash === '#result' && last) showResult(last, false); else front();
})().catch((e) => { root.textContent = ''; root.appendChild(el('p', 'ck-lede', 'Could not start. ' + (e && e.message ? e.message : ''))); });
