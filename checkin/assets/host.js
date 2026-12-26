/* Check-in: the host screen (chat C, 4 Nov 2026).
   Make a room, show the code and QR, start a live or an open round, split the group in two (optional), watch the count, reveal,
   read the lever, tap "We'll try this", start the next round. The host sees the group only: pictures from 10 phones, a split side
   from 10 each. The page is built to be put on a projector (wide layout from 960 px) and used on a phone.
   The private host link is the key in the address after #; it is kept on this device so the room can be found again. The page may stand on a
   projector, so neither the address bar nor the page shows it: a button copies it (24 Dec 2026). The join code and its QR stay in view in
   every step, for whoever comes late.
   Motion (5 Nov 2026, claude/motion-spec.md 4): a new screen enters, a redraw of the same one stays still and keeps its place;
   the room-ready card enters and its QR pops 100 ms later; "{n} here" counts and pulses while people join; the reveal draws
   the curve, counts the mean, grows the bars, and the lever card enters last (group.js groupTimeline); "Marked." pops. */
import { el, T, raw, fmt, load, save, api, gone, wrongKey, hideHostKey, hostKeyHere, keyLink, hostKeyOf, initStrings, langChip, howSheet, smallPrint, wireDialogs, sheet, copyText, qrSvg, lang, barSigned, BAR_IDS, relTime, dayMonth, researchersUrl, closeSheet, MIN_COUNTRY, countryName } from './core.js';
import { countTo } from './charts.js';
import { groupNode, lowestOf, byIds, norm, groupTimeline } from './group.js';
import { pageUrl } from './result.js';
import { show } from './motion.js';

const root = document.getElementById('ck');
document.body.classList.add('ck-wide'); root.classList.add('live-main');
/* the night screen of a room (25 Dec 2026): the live games' own (assets/css/hall.css), one key of light for every phone (assets/js/hall.js). What is drawn stands in
   `stage`; the keys lie over it; the two bars, with where the room stands and what comes next, are outside it */
const stage = el('div', 'hl-view'); const wide = window.matchMedia('(min-width: 860px)'); const LIGHT = ['#FF5230', '#F0A800', '#8CCB3A', '#0FB89C'];
let H = null;
const at = el('p', 'hl-rt'), late = el('button', 'hl-rc'); late.type = 'button'; at.hidden = late.hidden = true;
const strip = el('div', 'live-host'), said = el('p', 'live-host-say'); strip.hidden = true; strip.appendChild(said);
const POLL = 2500;
let key = null, code = null, join = null, state = null, data = null, timer = null, shown = '', parts = {}, failures = 0, polling = false, working = false;
const triedNow = {};                                        /* round -> id, as soon as the host taps it (the server copy arrives with the next GET /host) */
const once = new Set();                                     /* what has popped or played once on this page */
let lastScreen = '';
const isNum = (v) => typeof v === 'number' && isFinite(v);
const keyFromHash = () => hostKeyOf(location.hash.slice(1));
const sidesOf = (s) => (s && Array.isArray(s.sides) && s.sides.length === 2 && s.sides.every((x) => typeof x === 'string' && x) ? s.sides : null);
const hostLink = () => pageUrl('host/') + '#' + key;
/* screen: what this screen is; the same screen drawn again keeps the scroll and stays still, a new one enters */
function mount(node, screen) {
  const same = !!screen && screen === lastScreen, y = window.scrollY;
  lastScreen = screen || '';
  if (!stage.isConnected) { root.textContent = ''; root.appendChild(stage); H = window.LogicersHall && window.ResizeObserver ? window.LogicersHall(root, { tint: '#F0A800' }) : null; const top = document.querySelector('header.bar'); top.insertBefore(at, top.querySelector('.bar-tools')); top.insertBefore(late, top.querySelector('.bar-tools')); document.body.appendChild(strip); }
  stage.textContent = ''; stage.appendChild(node); wireDialogs(node);
  const room = !!(state && code && screen !== 'front' && screen !== 'opening' && screen !== 'err');
  document.body.classList.toggle('live-big', room && wide.matches); document.body.classList.toggle('hl-screen', room); document.body.dataset.ph = !room ? '' : state.step === 'play' ? 'question' : state.step === 'lobby' ? 'lobby' : 'end';
  strip.hidden = !room; at.hidden = !room || state.step === 'lobby'; late.hidden = at.hidden || state.step === 'closed';
  if (!room && H) H.hide();
  window.scrollTo({ top: same ? y : 0, behavior: 'instant' });
}
wide.addEventListener('change', () => { if (!strip.hidden) document.body.classList.toggle('live-big', wide.matches); });
late.addEventListener('click', () => { const d = sheet('dlg-code', T('room.title'), '<div class="hl-qr big"><p></p></div>'); d.querySelector('.hl-qr p').textContent = T('host.or_scan'); const q = qrSvg(join, T('host.qr_label', { code })); if (q) d.querySelector('.hl-qr').prepend(q); d.querySelector('.sheet-body').appendChild(codeShow(code)); wireDialogs(d); d.showModal(); });
/* the bar at the bottom: what comes next is the yellow one, the other way beside it */
function foot(...buttons) { strip.querySelectorAll('button, a').forEach((x) => x.remove()); buttons.filter(Boolean).forEach(([node, main]) => { node.className = main ? 'live-host-go' : 'live-host-alt'; strip.appendChild(node); }); }
function act2(id, text, f) { const b = el('button', '', text); b.type = 'button'; b.id = id; b.addEventListener('click', f); return b; }
function popOnce(node, k) { if (once.has(k)) return; once.add(k); show(node, 'pop'); }
function stop() { clearTimeout(timer); timer = null; }

/* ------------------------------------------------------------------ the front: make a room ------ */
function front(msg) {
  stop(); shown = 'front'; key = null; code = null;
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* the address stays */ }
  const page = el('section', 'hl-front'), w = el('div', 'hl-fhow'); page.appendChild(w);
  w.appendChild(el('h1', 'ck-title', T('host.title')));
  w.appendChild(el('p', 'ck-lede', T('host.lede')));
  w.appendChild(el('p', 'ck-from10', T('host.from10')));     // said before the room is made (24 Dec 2026): a small class learns it in time
  if (msg) { const p = el('p', 'ck-status', msg); p.setAttribute('role', 'alert'); w.appendChild(p); }
  const low = el('div', 'ck-bottom');
  const mk = el('button', 'btn solid ck-start', T('host.make')); mk.type = 'button'; mk.id = 'ck-make';
  mk.addEventListener('click', async () => {
    mk.disabled = true; mk.textContent = T('host.making');
    const r = await api('/room/new', { lang: lang() });
    if (!r.ok || !r.code || !r.host_key) { mk.disabled = false; mk.textContent = T('host.make'); return front(T('site.error')); }
    remember(r.host_key, r.code);
    openRoom(r.host_key, r);
  });
  low.appendChild(mk);
  low.appendChild(el('p', 'ck-small', T('host.make_sub')));
  const mine = (load().hosts || []).slice().reverse().slice(0, 6);
  if (mine.length) {
    const c = el('section', 'ck-card');
    const list = el('div', 'ck-modes');
    for (const hh of mine) {
      const b = el('button', 'ck-mode'); b.type = 'button';
      b.appendChild(el('b', '', hh.code)); b.appendChild(el('span', '', relTime(hh.at)));
      b.addEventListener('click', () => openRoom(hh.key));
      list.appendChild(b);
    }
    c.appendChild(list); low.appendChild(c);
  }
  w.appendChild(low);
  const pic = figure(EXAMPLE, []); pic.box.classList.add('hl-demo'); pic.box.setAttribute('aria-hidden', 'true'); page.appendChild(pic.box);
  mount(page, 'front');
  if (H) H.answers(EXAMPLE, -1, pic.hues); else pic.box.hidden = true;
}
const EXAMPLE = [0, 1, 2, 3, 3, 5, 6, 8, 9, 7, 5, 3, 1];     /* a made-up group for the front's picture */
function remember(k, c) {
  const st = load(); st.hosts = st.hosts || [];
  const i = st.hosts.findIndex((x) => x.key === k);
  if (i >= 0) { st.hosts[i].at = Date.now(); st.hosts[i].code = c || st.hosts[i].code; } else st.hosts.push({ key: k, code: c, at: Date.now() });
  if (st.hosts.length > 12) st.hosts.splice(0, st.hosts.length - 12);
  save();
}

/* ------------------------------------------------------------------ opening a room, polling ------ */
async function openRoom(k, made) {
  key = k; state = null; data = null; shown = ''; failures = 0; stop(); hideHostKey(k);
  const w = el('section', 'ck-screen ck-wait'); w.appendChild(el('p', 'ck-lede', T('host.making'))); mount(w, 'opening');
  const r = await api('/host/' + key);
  if (!r.ok) {
    if (gone(r) || wrongKey(r)) return front(T('host.not_found'));
    const w2 = el('section', 'ck-screen ck-wait'); const p = el('p', 'ck-lede', T('host.error')); p.setAttribute('role', 'status'); w2.appendChild(p); mount(w2, 'err');
    return void setTimeout(() => openRoom(k, made), 3000);
  }
  data = r; code = r.code; join = r.join || (made && made.join) || pageUrl('room/') + '#' + code;     /* the server hands out the join link; this is only the fallback */
  remember(key, code);
  const s = await api('/room/' + code);
  state = s.ok ? s.state : { code, round: r.round || 0, step: r.step || 'lobby', mode: r.mode || null, joined: 0, done: 0 };
  render(); schedule();
}
function schedule() { stop(); timer = setTimeout(poll, document.hidden ? 10000 : failures ? Math.min(12000, POLL * (1 + failures)) : POLL); }
async function poll() {
  if (polling || working) { schedule(); return; }
  polling = true;
  const r = await api('/room/' + code);
  polling = false;
  if (r.ok && r.state) {
    failures = 0; banner(false);
    const before = state;
    state = r.state;
    if (!before || before.round !== state.round || before.step !== state.step) await refreshData();
    render();
  } else if (gone(r)) return front(T('host.not_found'));
  else { failures++; if (failures >= 2) banner(true); }
  if (state && state.step === 'closed') return;
  schedule();
}
async function refreshData() { const r = await api('/host/' + key); if (r.ok) data = r; }
document.addEventListener('visibilitychange', () => { if (!document.hidden && key && timer) { stop(); poll(); } });
window.addEventListener('hashchange', () => { const k = keyFromHash(); if (k && k !== key) openRoom(k); else if (k) hideHostKey(k); else if (location.hash.length > 1) front(T('host.not_found')); });
function banner(on) {
  let b = document.getElementById('ck-net');
  if (!on) { if (b) b.remove(); return; }
  if (b) return;
  b = el('p', 'ck-status', T('host.error')); b.id = 'ck-net'; b.setAttribute('role', 'status'); b.style.textAlign = 'center'; root.insertBefore(b, root.firstChild);
}

/* an action on the room; the reply carries the new state */
async function act(action, extra) {
  working = true;
  const r = await api(`/room/${code}/host`, Object.assign({ host_key: key, action }, extra || {}), 12000);
  working = false;
  if (r.ok && r.state) { state = r.state; if (action !== 'split') await refreshData(); render(); return true; }
  if (r.error === 'step' || r.error === 'closed') { const g = await api('/room/' + code); if (g.ok && g.state) { state = g.state; await refreshData(); shown = ''; render(); } return false; }     /* the room is somewhere else (another device, a late tap): show where it is */
  banner(!r.ok && r.error === 'network');
  return false;
}

/* ------------------------------------------------------------------ what to show ------ */
const rounds = () => (data && data.rounds) || [];
const roundRec = (n) => rounds().find((r) => r.n === n) || null;
const triedOf = (n) => triedNow[n] || (roundRec(n) && roundRec(n).tried) || null;
function keyOf() {
  const sd = sidesOf(state);
  return [state.step, state.round, state.mode || '', sd ? sd.join('|') : '', state.charts ? 'c' + (state.charts.n || 0) : '', triedOf(state.round) || '', rounds().length].join('~');
}
function render() {
  if (!state) return;
  const k = keyOf();
  if (k === shown) { patch(); return; }
  shown = k; draw();
}
function patch() {
  const d = state.done || 0, j = state.joined || 0;
  /* the number in the bar counts to each new one */
  if (parts.said) { const v = parts.said === 'host.here' ? j : d, [x, y] = T(parts.said, { n: '\u0001', done: '\u0001', joined: fmt(j) }).split('\u0001'), b = el('b', '', fmt(v)); said.textContent = ''; said.append(x || '', b, y || ''); if (parts.was !== undefined && parts.was !== v) countTo(b, v, { from: parts.was }); parts.was = v; }
  if (parts.reveal) { const all = j > 0 && d >= j; parts.lock.textContent = d < 10 ? T('host.reveal_few', { n: fmt(d) }) : all ? T('host.all_done') : ''; }
  if (!H) return;
  if (state.step === 'lobby') H.lobby(j, []);
  else if (state.step === 'play') H.wait(j, Math.min(d, j));
}

/* the scores of the group as piles over the four bands of wellbeing: 13 places of 8 points (0 and 4 in the first, 96 and 100 in the last). marks: { v, label, cls } */
const place = (v) => (v + 2) / 104 * 100;
function figure(bins, marks) {
  const k = bins.length, hues = bins.map((_, i) => { const v = 8 * i + 2; return LIGHT[v <= 28 ? 0 : v <= 50 ? 1 : v <= 72 ? 2 : 3]; });
  const box = el('div', 'hl-nl hl-hist' + (marks.length ? ' m' + marks.length : '')), lanes = el('div', 'hl-bins'); lanes.style.gridTemplateColumns = `repeat(${k}, minmax(0, 1fr))`;
  bins.forEach(() => lanes.appendChild(el('div', 'hl-lane'))); box.appendChild(lanes);
  marks.forEach((m, i) => { const e = el('i', 'hl-mark ' + m.cls + ' r' + i); e.style.left = place(m.v) + '%'; e.appendChild(el('b', '', m.label)); box.appendChild(e); });
  const axis = el('p', 'hl-axis bands'); [28.5, 50.5, 72.5, 102].forEach((e, i, a) => { const sp = el('span', '', T('res.band.' + i)); sp.style.cssText = `flex:${(place(e) - (i ? place(a[i - 1]) : 0)).toFixed(1)};--b:${LIGHT[i]}`; axis.appendChild(sp); });
  box.appendChild(axis);
  return { box, hues };
}

function codeShow(c) { const d = el('div'); d.innerHTML = window.LogicersHall ? window.LogicersHall.keys(c) : ''; if (d.firstElementChild) return d.firstElementChild; const e = el('div', 'ck-codeshow'); for (const ch of c) e.appendChild(el('i', '', ch)); return e; }
/* a button that copies a link. The host's own is copied, never shown (it opens the group's results); only where copying is refused it appears, to be copied by hand */
function copyButton(url, label, id) {
  const b = el('button', 'btn ghost', T(label)); b.type = 'button'; if (id) b.id = id;
  b.addEventListener('click', async () => {
    const ok = await copyText(url());
    if (ok) { b.textContent = T('host.copied'); setTimeout(() => { b.textContent = T(label); }, 1600); }
    else if (!b.nextElementSibling || b.nextElementSibling.tagName !== 'CODE') b.insertAdjacentElement('afterend', el('code', 'hl-code', url()));
  });
  return b;
}
const hostButton = () => copyButton(hostLink, 'host.copy_host', 'ck-copy-host');

function draw() {
  parts = {}; const open = document.getElementById('dlg-split'); if (open && open.open) closeSheet(open);
  at.innerHTML = ''; at.append(el('b', '', T('app.chip')), el('span', '', T('host.round', { n: state.round }) + (state.mode && state.step === 'play' ? ' · ' + (state.mode === 'live' ? T('host.mode_live') : T('host.mode_open')) : '')));
  late.innerHTML = ''; late.append(el('span', '', 'logicers.com'), ' ', el('b', '', code || '')); late.setAttribute('aria-label', T('host.qr_label', { code }));
  said.textContent = ''; said.className = 'live-host-say';
  if (state.step === 'lobby') drawLobby(); else if (state.step === 'play') drawPlay(); else drawAfter();
}

/* --- lobby: the code, who is here, the two ways to start --- */
function drawLobby() {
  const w = el('section', 'hl-lob ck-hostscreen'), sd = sidesOf(state);
  const how = el('div', 'hl-how'); how.appendChild(el('h1', '', T('app.chip') + ' · ' + T('host.round', { n: state.round + 1 }))); how.appendChild(el('p', 'hl-sub', T('host.from10')));       /* the round about to start */
  how.append(el('p', 'hl-on', T('host.on_phone')), el('p', 'hl-site', 'logicers.com'), el('p', 'hl-on', T('host.with_code')), codeShow(code)); w.appendChild(how);
  const side = el('div', 'hl-side'), qb = el('div', 'hl-qr'); const qr = qrSvg(join, T('host.qr_label', { code })); if (qr) qb.appendChild(qr); qb.appendChild(el('p', '', T('host.or_scan'))); side.appendChild(qb);
  const acts = el('div', 'hl-acts'), row = el('div', 'hs-send'); row.append(copyButton(() => join, 'host.copy_join', 'ck-copy-join'), act2('ck-split-open', sd ? sd[0] + ' · ' + sd[1] : T('host.split_link'), openSplit)); row.lastChild.className = 'btn ghost' + (sd ? ' ck-sideNow' : ''); acts.appendChild(row); side.appendChild(acts); w.appendChild(side);
  const ppl = el('div', 'hl-ppl'), t = triedOf(state.round);
  if (state.round >= 1 && t) ppl.appendChild(el('p', 'hl-most', T('host.tried_wait', { lever: T('lever.short.' + t) })));
  const air = el('div', 'hl-air'); air.dataset.grow = ''; ppl.appendChild(air); w.appendChild(ppl);
  const note = el('div', 'hl-made ck-hostrow'); note.append(el('p', 'ck-small', T('host.check_too')), el('p', 'ck-small', T('host.host_link') + ' ' + T('host.links_live')), hostButton()); w.appendChild(note);
  mount(w, 'lobby~' + state.round);
  const start = (a) => async () => { strip.querySelectorAll('button').forEach((x) => { x.disabled = true; }); if (!await act(a)) strip.querySelectorAll('button').forEach((x) => { x.disabled = false; }); };
  const two = (id, a, b, f) => { const x = act2(id, '', f); x.append(el('b', '', T(a)), el('span', '', T(b))); return x; };
  foot([two('ck-open', 'host.start_open', 'host.start_open_sub', start('open'))], [two('ck-live', 'host.start_live', 'host.start_live_sub', start('start')), 1]);
  parts.said = 'host.here'; patch();
}
function openSplit() { const d = sheet('dlg-split', T('host.split_h'), ''); d.querySelector('.sheet-body').appendChild(splitCard()); wireDialogs(d); if (!d.open) d.showModal(); }

/* --- the split: two names, from a list or typed --- */
function splitCard() {
  const c = el('section', 'ck-split');
  const cur = sidesOf(state);
  c.appendChild(el('p', 'ck-quiet', T('host.split_sub')));
  if (!cur) c.appendChild(el('p', 'ck-quiet', T('host.split_pick')));
  if (cur) {
    c.appendChild(el('p', 'hl-most', T('host.split_now', { a: cur[0], b: cur[1] })));
    c.appendChild(el('p', 'ck-small', T('host.side_from')));
    const off = el('button', 'ck-link', T('host.split_off')); off.type = 'button'; off.id = 'ck-split-off'; off.addEventListener('click', () => act('split', { sides: null })); c.appendChild(off);
    return c;
  }
  const pre = el('div', 'ck-presets');
  const list = raw('host.presets');
  for (const pair of Array.isArray(list) ? list : []) {
    const b = el('button', 'chip', pair[0] + ' · ' + pair[1]); b.type = 'button'; b.addEventListener('click', () => act('split', { sides: [pair[0], pair[1]] })); pre.appendChild(b);
  }
  c.appendChild(pre);
  const ins = el('div', 'ck-sidein');
  const a = el('input', 'ck-input'); a.maxLength = 32; a.placeholder = T('host.side_a'); a.setAttribute('aria-label', T('host.side_a'));
  const b = el('input', 'ck-input'); b.maxLength = 32; b.placeholder = T('host.side_b'); b.setAttribute('aria-label', T('host.side_b'));
  ins.appendChild(a); ins.appendChild(b); c.appendChild(ins);
  const set = el('button', 'btn ghost', T('host.split_set')); set.type = 'button'; set.style.cssText = 'margin-top:10px;width:100%'; set.disabled = true;
  const check = () => { set.disabled = !(a.value.trim() && b.value.trim() && a.value.trim().toLowerCase() !== b.value.trim().toLowerCase()); };
  a.addEventListener('input', check); b.addEventListener('input', check);
  set.addEventListener('click', () => act('split', { sides: [a.value.trim(), b.value.trim()] }));
  c.appendChild(set);
  c.appendChild(el('p', 'ck-small', T('host.side_from')));
  return c;
}

/* --- while people answer: a key lights up for each, the code and the QR still in view, Reveal --- */
function drawPlay() {
  const w = el('section', 'hl-qq ck-hostscreen'), head = el('div', 'hl-qh'), txt = el('div'), sd = sidesOf(state);
  txt.appendChild(el('h1', 'hl-qt', state.mode === 'live' ? T('host.live_now', { n: state.round }) : T('host.open_now', { n: state.round })));
  if (state.mode === 'open' && isNum(state.reveal_at)) txt.appendChild(el('p', 'hl-sub', T('host.open_till', { date: dayMonth(state.reveal_at, true) })));
  if (sd) txt.appendChild(el('p', 'hl-sub ck-sideNow', T('host.split_now', { a: sd[0], b: sd[1] })));
  const qb = el('div', 'hl-late'); const qr = qrSvg(join, T('host.qr_label', { code })); if (qr) qb.appendChild(qr); head.append(txt, qb); w.appendChild(head);
  w.appendChild(el('div', 'hl-air')); parts.lock = el('p', 'hl-lock ck-status'); parts.lock.setAttribute('role', 'status'); w.appendChild(parts.lock);
  if (state.mode === 'live') w.appendChild(el('p', 'ck-small hl-tiny', T('host.auto_reveal')));
  mount(w, 'play~' + state.round);
  const rev = act2('ck-reveal', state.mode === 'open' ? T('host.see_results') : T('host.reveal'), async () => { rev.disabled = true; const ok = await act('reveal'); if (!ok) rev.disabled = false; }); parts.reveal = rev; parts.said = 'host.done_of';
  foot(state.mode === 'open' ? [closeButton(T('host.close_now'))] : null, [rev, 1]); patch();
}

/* --- after the reveal (and when closed): the group in keys, the lever, what is behind it, what moved, the next step --- */
function drawAfter() {
  const closed = state.step === 'closed', n = state.round, rec = roundRec(n), g = state.charts ? norm(state.charts) : null;
  const w = el('section', 'ck-hostscreen ck-after'), top = el('div', 'hl-qq'), head = el('div', 'hl-qh'), txt = el('div'), say = el('div', 'hl-say'); let pic = null;
  txt.appendChild(el('h1', 'hl-qt', closed ? T('host.closed') : T('host.revealed_h', { n }))); head.append(txt, say); top.appendChild(head); w.appendChild(top);
  if (rec) say.appendChild(el('p', 'hl-most', T('host.people_rounds', { n: fmt(rec.people || state.done || 0), r: fmt(rounds().length) })));
  if (g && g.who) {
    const cmp = data || {}, marks = [], add = (v, name, cls) => { if (isNum(v)) marks.push({ v, label: name + ' ' + Math.round(v), cls }); };
    add(g.whoMean, T('host.mean'), 'grp'); if (cmp.world) add(cmp.world.who_mean, T('host.world'), 'thin'); if (cmp.country && (!isNum(cmp.country.n) || cmp.country.n >= MIN_COUNTRY)) add(cmp.country.who_mean, cmp.country.name || countryName(cmp.country.code || cmp.country.iso) || T('res.country'), 'thin');
    pic = figure(g.who, marks); top.appendChild(pic.box);
  } else {
    /* under ten there is no picture: one key for every phone, lit when it has answered, and why (26 Dec 2026: the number stood under the bar at the foot, the screen looked empty) */
    top.appendChild(el('div', 'hl-air')); const why = el('p', 'hl-lock ck-status', T('host.few', { n: fmt((rec && rec.people) || state.done || 0) })); why.setAttribute('role', 'status'); top.appendChild(why);
  }
  if (state.charts && !(g && g.few)) {
    const lowest = lowestOf(state.charts), group = groupNode(state.charts, { cmp: data && data.world ? { world: data.world, country: data.country || null } : null, big: true, mark: lowest, noCurve: true });
    const lv = leverCard(lowest, n), mv = movedCard(n);
    [mv, lv].filter(Boolean).forEach((c) => group.insertBefore(c, group.firstChild)); w.appendChild(group);
    if (!once.has('reveal' + n)) { once.add('reveal' + n); groupTimeline(group, []); }      /* once per round: the piles first, then card after card */
  }
  const low = el('div', 'hl-made ck-hostrow'); low.appendChild(el('p', 'ck-small', T('host.keep'))); const row = el('div', 'ck-hostacts'); row.appendChild(hostButton()); if (!closed) row.appendChild(closeButton(T('host.close'))); low.appendChild(row); w.appendChild(low);
  mount(w, state.step + '~' + n);
  const hist = el('a', '', T('host.history')); keyLink(hist, pageUrl('host/history/'), key);
  const next = closed ? null : act2('ck-next', T('host.new_round'), () => {
    const d = sheet('dlg-next', T('host.new_round'), `<p></p><div class="actions"><button class="btn solid" id="next-yes" type="button"></button><button class="btn ghost" type="button" data-close></button></div>`);
    d.querySelector('p').textContent = T('host.next_sure'); d.querySelector('#next-yes').textContent = T('host.next_yes', { n: state.round + 1 }); d.querySelector('.actions [data-close]').textContent = T('host.next_no');
    d.querySelector('#next-yes').addEventListener('click', async () => { closeSheet(d); next.disabled = true; const ok = await act('next'); if (!ok) next.disabled = false; }, { once: true });
    wireDialogs(d); d.showModal();
  });
  foot([hist, closed], next && [next, 1]);
  if (H) { if (pic) H.answers(g.who, -1, pic.hues); else { const d = (rec && rec.people) || state.done || 0; H.wait(Math.max(state.joined || 0, d), d); } }
}
/* "Close the room" (and "Close now" on an open round), with the sure-sheet */
function closeButton(label) {
  const cl = el('button', 'btn ghost', label); cl.type = 'button'; cl.id = 'ck-close';
  cl.addEventListener('click', () => {
    const d = sheet('dlg-close', T('host.close'), `<p></p><div class="actions"><button class="btn solid" id="close-yes" type="button"></button><button class="btn ghost" type="button" data-close></button></div>`);
    d.querySelector('p').textContent = T('host.close_sure'); d.querySelector('#close-yes').textContent = T('host.close_yes'); d.querySelector('.actions [data-close]').textContent = T('host.close_no');
    d.querySelector('#close-yes').addEventListener('click', async () => { closeSheet(d); await act('close'); }, { once: true });
    wireDialogs(d); d.showModal();
  });
  return cl;
}

/* the one thing to start with: the lowest bar and a plain line, from the job demands-resources literature and the HSE standards */
function leverCard(lowest, n) {
  const c = el('section', 'ck-card ck-lever');
  c.appendChild(el('h2', '', T('host.lever_h')));
  if (!lowest) { c.appendChild(el('p', 'ck-advice-line', T('host.nothing_weighs'))); return c; }
  c.appendChild(el('p', 'ck-lowest', T('host.lever_lowest', { bar: T('bar.' + lowest) })));
  c.appendChild(el('p', 'ck-advice-line', T('host.lever.' + lowest)));
  c.appendChild(el('p', 'ck-small', T('host.ask_first')));
  const t = triedOf(n);
  if (t === lowest) { const p = el('p', 'ck-status ok', T('host.tried', { bar: T('bar.' + lowest) })); p.setAttribute('role', 'status'); c.appendChild(p); if (triedNow[n]) popOnce(p, 'tried' + n); }   /* "Marked." pops once, when it was just tapped */
  else if (state.step !== 'closed') {
    const b = el('button', 'btn solid', T('host.try')); b.type = 'button'; b.id = 'ck-try';
    b.addEventListener('click', async () => {
      b.disabled = true; const r = await api(`/host/${key}/tried`, { round: n, id: lowest });
      if (r.ok) { triedNow[n] = lowest; shown = ''; render(); } else b.disabled = false;
    });
    c.appendChild(b);
  }
  const why = el('a', 'ck-link', T('res.why')); why.href = researchersUrl('#advice-host'); c.appendChild(why);
  return c;
}
/* did the bar the host chose last time move? needs both rounds above 10 */
function movedCard(n) {
  let prev = null;
  for (const r of rounds().slice().sort((a, b) => b.n - a.n)) if (r.n < n && (r.tried || triedNow[r.n])) { prev = r; break; }
  if (!prev) return null;
  const id = triedNow[prev.n] || prev.tried;
  const before = byIds(prev.bars, BAR_IDS)[id], now = state.charts ? (norm(state.charts).bars || {})[id] : undefined;     /* none when this round is under ten */
  const c = el('section', 'ck-moved');
  if (!isNum(before) || !isNum(now)) { c.appendChild(el('span', '', T('host.moved_none'))); return c; }
  const d = barSigned(now) - barSigned(before);
  const dir = d >= 0.1 ? 'up' : d <= -0.1 ? 'down' : 'same';
  c.classList.add(dir);
  if (dir !== 'same') c.appendChild(el('span', 'arrow', dir === 'up' ? '▲' : '▼'));
  c.appendChild(el('span', '', T('host.moved', { lever: T('lever.short.' + id), bar: T('bar.' + id), from: Math.round(before), to: Math.round(now) })));
  return c;
}

/* ------------------------------------------------------------------ start ------ */
(async function main() {
  await initStrings();
  document.title = T('host.title') + ' | Logicers';
  document.getElementById('ck-namechip').textContent = T('app.chip');
  langChip(); howSheet(); smallPrint(); wireDialogs(document);
  const k = hostKeyHere();
  if (k) openRoom(k); else front(location.hash.length > 1 ? T('host.not_found') : undefined);
})().catch((e) => { root.textContent = ''; root.appendChild(el('p', 'ck-lede', 'Could not start. ' + (e && e.message ? e.message : ''))); });
