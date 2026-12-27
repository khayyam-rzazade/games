/* My Logicers: the page (Chat B, 7 Nov 2026). claude/me-plan.md section 4 is the list of screens; the words are me/lang/<lang>.json (claude/me-copy.md);
   the motion is claude/motion-spec.md (tokens and vocabulary in me.css); the other chats' modules are reached only through api.js.
   One screen at a time in #me, a hash for each: "" (My Logicers), #get, #have (or #have=<code> from a QR), #number, #pw, #rq.
   A screen change slides (a still copy of the old screen leaves while the new one arrives; taps always reach the new one). Nothing
   here writes to a game's keys: restoring is A's apply(); the page only asks. The page never shows a score of the check-in anywhere
   but here, on the phone that holds it. */
import { T, TD, initWords, setLang, LANGS, LANG, LOCALE, fmtN, fmtDay, fmtDate, monthName, whenDate, whenIso, fmtWhen } from './words.js';
import * as api from './api.js';

/* F, 8 Nov 2026: My Logicers is never shown inside another site's frame (its Delete for good and rename could be clicked
   through a trick page): a framed copy sends the whole tab to the real page, or stays blank if it cannot */
if (window.top !== window.self) { try { window.top.location.href = window.location.href; } catch (e) { document.documentElement.style.display = 'none'; } }
const $ = (s, r) => (r || document).querySelector(s);
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = String(text); return e; }
const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function announce(text) { const l = $('#me-live'); if (l) { l.textContent = ''; setTimeout(() => { l.textContent = text; }, 30); } }

/* what the page knows about the games it links to: the stats give the record's id, which is also the colour key of the site;
   the folder of each game is the only thing added here */
const PAGE = { energy: 'same-energy', hundred: '100-of-us', call: 'your-call', cousin: 'long-lost-cousin', club: 'the-club', apart: 'years-apart',
  else: 'who-else', paint: 'paint-the-map', owls: 'night-owls', local: 'like-a-local', gets: 'who-gets-what', every: 'every-beat', o24: 'out-of-24', altitude: 'altitude', lookalike: 'lookalike', passport: 'passport' };
const WORDS = ['altitude', 'lookalike', 'passport'];
const QIDS = [1, 2, 3, 4, 5, 6, 7, 8];
const CODE_RE = /^[a-z]+-[a-z]+-[a-z]+-\d{2}$/;

const S = { stats: null, play: null, lists: null, code: null, kind: null, openKind: null, flash: '', counted: false, doorsNow: null, quiet: false };
/* what the page draws from, as text: a pull or another tab that changed only Play Logicers' part draws the page again too (chat M) */
const drawn = () => JSON.stringify([S.stats, S.play, S.lists]);

/* ---------- small tools ---------- */
function safeHref(h) {
  const s = String(h || '');
  return /^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)(:|\/)|\/|\.\.?\/|\?|#)/i.test(s) ? s : '';
}
function countTo(node, to, render) {
  if (reduced() || !(to > 0)) { render(to); return; }
  const t0 = performance.now(), dur = 600;     // --m-slow
  (function frame(now) {
    const x = Math.min(1, (now - t0) / dur);
    render(Math.round(to * (1 - Math.pow(1 - x, 3))));
    if (x < 1) requestAnimationFrame(frame);
  })(t0);
}
function bandOf(score) { return score <= 28 ? 0 : score <= 50 ? 1 : score <= 72 ? 2 : 3; }   // the same cut points as checkin/assets/core.js whoBand()
function button(cls, text, onClick) { const b = el('button', 'btn ' + cls, text); b.type = 'button'; if (onClick) b.addEventListener('click', onClick); return b; }
const LEAVE_ICON = {
  exit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h3.5A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5H14"/><path d="M10 8l-4 4 4 4"/><path d="M6 12h10"/></svg>',
  swap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 4l4 4-4 4"/><path d="M20 8H8"/><path d="M8 20l-4-4 4-4"/><path d="M4 16h12"/></svg>',
  trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7h15"/><path d="M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7"/><path d="M6.5 7l.9 11.3c.1 1 .9 1.7 1.9 1.7h5.4c1 0 1.8-.7 1.9-1.7L17.5 7"/></svg>',
};
const WARN_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.6v5.2"/><path d="M12 16.4h.01"/></svg>';
function leaveTile(icon, text, onClick) {
  const b = el('button', 'me-leave-tile'); b.type = 'button';
  const i = el('span', 'ic'); i.innerHTML = icon; b.appendChild(i); b.appendChild(el('span', 'tx', text));
  b.addEventListener('click', onClick); return b;
}
function link(text, onClick, cls) { const b = el('button', 'me-link' + (cls ? ' ' + cls : ''), text); b.type = 'button'; b.addEventListener('click', onClick); return b; }
function msgLine() { const m = el('p', 'me-msg'); m.setAttribute('role', 'status'); return m; }
function setMsg(m, text, kind) { m.textContent = text || ''; m.className = 'me-msg' + (kind ? ' ' + kind : ''); }
const REASON = { net: 'err.net', brake: 'err.brake' };
function failText(r) { return T(REASON[r && r.reason] || 'err.generic'); }
/* the two doors' new state, as the server answered after a set, a change or a remove: kept across screens and language changes
   (the stats' own doors come from the last record this phone synced, which does not know yet) */
function doorsAre(r) { S.doorsNow = { pw: !!r.pw, rq: !!r.rq }; S.stats.doors = Object.assign({}, S.stats.doors, S.doorsNow); }

/* ---------- the strip of tiles, the cards ---------- */
function tile(p) {
  const word = WORDS.includes(p.id);
  const a = el('a', 'me-tile' + (p.played ? '' : ' idle')); a.href = '../' + (PAGE[p.id] || p.id) + '/'; a.dataset.g = p.id;
  const art = el('span', 'art me-art nt-key' + (p.played ? ' lit' : '')); art.setAttribute('aria-hidden', 'true'); a.appendChild(art);      // the game's key on the wall, lit once it was played (26 Dec 2026)
  a.appendChild(el('span', 'nm', p.name));
  const big = el('span', 'big');
  if (!p.played) {
    /* not played yet: its key, its name and "▶ 1 min" (7 Nov 2026: no empty skeleton) */
    a.classList.add('fresh');
    const go = el('span', 'me-tgo'); go.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 4.2v11.6L16 10z"/></svg>';
    go.appendChild(document.createTextNode(T('tile.min'))); a.appendChild(go);
    return a;
  }
  if (p.current > 0) big.appendChild(el('i', 'me-flame'));
  big.appendChild(document.createTextNode(fmtN(p.current || 0)));
  a.appendChild(big); a.appendChild(el('span', 'lab', T('tile.streak')));
  const sub = el('span', 'sub');
  if (word && p.id === 'altitude') sub.append(T('tile.height') + ' ', el('b', null, fmtN(p.best || 0)));
  else sub.append(T(word ? 'tile.right' : 'tile.spot') + ' ', el('b', null, fmtN(p.spotOn || 0)));
  a.appendChild(sub);
  return a;
}
/* the strip: a swipe sideways on a phone; arrows on its sides show there is more and move it a screen at a time (7 Nov 2026,
   Khayyam: "no arrow showing that it can be swiped"). On a wide screen every tile shows and the arrows are not needed. */
function strip(list, make) {
  const box = el('div', 'me-stripbox'); const s = el('div', 'me-strip'); s.setAttribute('role', 'list');
  list.forEach((p) => { const t = (make || tile)(p); t.setAttribute('role', 'listitem'); s.appendChild(t); });
  const arrow = (dir) => {
    const b = el('button', 'me-arrow ' + dir); b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); b.hidden = true;
    b.innerHTML = dir === 'prev' ? '<svg viewBox="0 0 20 20"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg>' : '<svg viewBox="0 0 20 20"><path d="M7.5 4.5 13 10l-5.5 5.5"/></svg>';
    b.addEventListener('click', () => s.scrollBy({ left: (dir === 'prev' ? -1 : 1) * Math.max(120, s.clientWidth * 0.8), behavior: reduced() ? 'auto' : 'smooth' }));
    return b;
  };
  const prev = arrow('prev'), next = arrow('next');
  const look = () => {
    const max = s.scrollWidth - s.clientWidth;
    prev.hidden = !(max > 4 && s.scrollLeft > 4); next.hidden = !(max > 4 && s.scrollLeft < max - 4);
    box.classList.toggle('more-r', !next.hidden); box.classList.toggle('more-l', !prev.hidden);
  };
  s.addEventListener('scroll', look, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(look).observe(s); else window.addEventListener('resize', look);
  requestAnimationFrame(look); setTimeout(look, 400);
  box.append(s, prev, next);
  return box;
}
function section(title) { const s = el('section', 'me-sec'); if (title) s.appendChild(el('h2', 'me-h', title)); return s; }

function storyCard(st) {
  const s = section(T('home.story')), c = el('div', 'me-card'), n = el('div', 'me-nums');
  [[st.chapters, 'story.chapters'], [st.votes, 'story.votes'], [st.withWorld, 'story.with']].forEach(([v, k]) => { const d = el('div', 'me-num'); d.appendChild(el('b', null, fmtN(v || 0))); d.appendChild(el('span', null, T(k))); n.appendChild(d); });
  c.appendChild(n); s.appendChild(c); return s;
}
function findoutCard(fo) {
  const s = section(T('home.findout')), a = el('a', 'me-card me-cardlink'); a.href = fo.portrait ? '../find-out/portrait/' : '../find-out/home/';
  const done = Math.max(0, Math.min(9, fo.done || 0));
  a.appendChild(el('span', 'me-band', T('fo.of', { n: fmtN(done) })));
  const dots = el('div', 'me-dots'); dots.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 9; i++) { const d = el('i', i < done ? 'on' : ''); d.style.setProperty('--k', i); dots.appendChild(d); }
  a.appendChild(dots);
  if (fo.portrait) a.appendChild(el('span', 'me-go', T('fo.portrait')));
  s.appendChild(a); return s;
}
function checkinCard(ci) {
  const s = section(T('home.checkin')), a = el('a', 'me-card me-cardlink'); a.href = '../checkin/';
  const last = ci.last && typeof ci.last === 'object' && typeof ci.last.score === 'number' ? ci.last : null;
  const prev = ci.prev && typeof ci.prev === 'object' && typeof ci.prev.score === 'number' ? ci.prev : null;
  if (last) {
    const top = el('div', 'me-top'); top.appendChild(el('b', null, fmtN(last.score)));
    top.appendChild(el('span', 'me-band b' + bandOf(last.score), T('ci.band.' + bandOf(last.score)))); a.appendChild(top);
    const keys = el('span', 'me-scale'); keys.setAttribute('aria-hidden', 'true'); keys.style.setProperty('--w', Math.round(last.score / 5) * 5 + '%'); keys.appendChild(el('i')); a.appendChild(keys);      // the twenty keys of the check-in's own result
    a.appendChild(prev ? delta(T('ci.since', { from: '<b>' + fmtN(prev.score) + '</b>', to: '<b>' + fmtN(last.score) + '</b>', date: fmtDay(prev.date) }))
                       : delta(T('ci.last', { date: fmtDay(last.date) })));
  } else {
    /* the scores live in the locked box: a phone that has not opened it yet knows only how many times */
    const top = el('div', 'me-top'); top.appendChild(el('b', null, fmtN(ci.times || 0))); top.appendChild(el('span', null, T('ci.times'))); a.appendChild(top);
  }
  s.appendChild(a); return s;
}
/* the sentence has two numbers made bold: only those two bits of markup are ever let through */
function delta(sentence) {
  const d = el('p', 'me-delta'); const parts = String(sentence).split(/(<b>[^<]*<\/b>)/);
  parts.forEach((p) => { const m = /^<b>([^<]*)<\/b>$/.exec(p); if (m) d.appendChild(el('b', null, m[1])); else if (p) d.appendChild(document.createTextNode(p)); });
  return d;
}
/* ---------- Your games (7 Nov 2026: Khayyam's "edit/delete kind of control over the rooms", and for teachers and teams how many
   played): each made game and room is a small card with its numbers, asked of its own server, and what can be done with it:
   Edit / Results / Share for a made game, Open / Share for a check-in group, Open while a How Sure game or a find-outs room is
   on. "…" holds Remove (off My Logicers, on every phone) and, where its server allows, Delete for good. The friends' rooms
   are listed after them; their own page is where a room is left or deleted. ---------- */
const INFO = new Map();           // kind:code -> { at, v } : the numbers, asked at most once a minute
let INFO_RUN = 0;
const plural = (n, one, other) => T(n === 1 ? one : other, { n: fmtN(n) });
function infoLine(it, v) {
  if (!v) return '';
  if (v.gone) return T('mine.gone');
  if (v.stopped) return T('mine.stopped');
  if (!v.ok) return '';
  const bits = [];
  const until = fmtDate(v.until), kept = () => { if (until) bits.push(T('mine.until', { date: until })); };       // milliseconds from the live Worker, ISO text from the check-in's
  if (it.kind === 'made') { bits.push(plural(v.plays, 'mine.plays1', 'mine.plays')); kept(); }
  if (it.kind === 'checkin') {
    if (v.live) bits.push(T('mine.live'));
    bits.push(plural(v.rounds, 'mine.rounds1', 'mine.rounds'));
    if (v.total) bits.push(plural(v.total, 'mine.people1', 'mine.people'));
    kept();
  }
  if (it.kind === 'howsure' || it.kind === 'findout') bits.push(v.live ? T('mine.live') + ' · ' + plural(v.players, 'mine.players1', 'mine.players') : T('mine.ended'));
  return bits.join(' · ');
}
function mineKey(it) { return it.kind + ':' + it.code; }
function mineItem(it) {
  const k = mineKey(it), card = el('li', 'me-card me-item'); card.dataset.k = k;
  const top = el('div', 'me-itop');
  top.appendChild(el('span', 'kind', T('mine.kind.' + it.kind)));
  const more = el('button', 'chip round me-more'); more.type = 'button'; more.setAttribute('aria-label', T('mine.more'));
  more.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="4.5" cy="10" r="1.7"/><circle cx="10" cy="10" r="1.7"/><circle cx="15.5" cy="10" r="1.7"/></svg>';
  more.addEventListener('click', () => openMore(it));
  top.appendChild(more); card.appendChild(top);
  const cached = INFO.get(k);
  const ti = el('div', 'ti', it.title || (cached && cached.v && cached.v.title) || (it.kind === 'made' ? '' : T('mine.kind.' + it.kind) + ' ' + it.code));
  ti.dir = 'auto'; card.appendChild(ti);
  const meta = el('div', 'meta'); meta.appendChild(el('span', 'cd', it.code)); if (it.made) meta.appendChild(document.createTextNode(' · ' + fmtDay(it.made)));
  card.appendChild(meta);
  const nums = el('p', 'me-inum'); nums.setAttribute('aria-live', 'polite'); nums.textContent = cached ? infoLine(it, cached.v) : ''; nums.hidden = !nums.textContent; card.appendChild(nums);
  const acts = el('div', 'me-iacts'); card.appendChild(acts);
  drawActs(it, acts, cached && cached.v);
  return card;
}
function drawActs(it, acts, v) {
  acts.replaceChildren();
  const href = safeHref(it.link);
  const go = (label, h) => { const a = el('a', 'btn tint small', label); a.href = h; acts.appendChild(a); };
  const tap = (label, f) => acts.appendChild(button('tint small', label, f));
  if (v && v.gone) { tap(T('mine.remove_s'), () => removeItem(it)); return; }
  if (!href && !it.key) { acts.appendChild(el('span', 'me-inote', T('mine.note'))); return; }
  if (it.kind === 'made') {
    if (href) go(T('mine.edit'), href);
    if (it.key) tap(T('mine.results'), () => openResults(it));
    if (it.key && (!v || v.alone)) tap(T('mine.share'), () => openShare(it, liveLink(it.code)));
  } else if (it.kind === 'checkin') {
    if (href) go(T('mine.open'), href);
    tap(T('mine.share'), () => openShare(it, (v && safeHref(v.join)) || new URL('../checkin/room/#' + it.code, location.href).href));
  } else if (href && (!v || v.live)) go(T('mine.open'), href);
}
function liveLink(code) { return new URL('../live/#' + code, location.href).href; }
async function loadInfo(list) {
  const run = ++INFO_RUN, todo = list.filter((it) => { const c = INFO.get(mineKey(it)); return !c || Date.now() - c.at > 60000; });
  const worker = async () => {
    while (todo.length && run === INFO_RUN) {
      const it = todo.shift();
      const v = await api.mineInfo(it);
      INFO.set(mineKey(it), { at: Date.now(), v });
      paintInfo(it, v);
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  if (run === INFO_RUN) paintTotals(list);
}
function paintInfo(it, v) {
  const card = document.querySelector('.me-item[data-k="' + CSS.escape(mineKey(it)) + '"]'); if (!card) return;
  const n = card.querySelector('.me-inum'); if (n) { n.textContent = infoLine(it, v); n.hidden = !n.textContent; }
  if (v && v.ok && it.kind === 'made' && v.title && !it.title) { const ti = card.querySelector('.ti'); if (ti) ti.textContent = v.title; }
  card.classList.toggle('off', !!(v && (v.gone || v.stopped)));
  const acts = card.querySelector('.me-iacts'); if (acts) drawActs(it, acts, v);
}
/* a number with its word under it: one play is "Play" */
const wordOf = (k, n) => T(n === 1 && (k === 'mine.n_games' || k === 'mine.n_plays' || k === 'mine.n_people') ? k + '1' : k);
/* the three numbers on top: how many made games and groups, how many plays they had, how many check-ins they took */
function totals(list) {
  let plays = 0, people = 0, known = false;
  list.forEach((it) => { const c = INFO.get(mineKey(it)); const v = c && c.v; if (!v || !v.ok) return; known = true; if (it.kind === 'made') plays += v.plays || 0; if (it.kind === 'checkin') people += v.total || 0; });
  return { plays, people, known };
}
function paintTotals(list) {
  const box = document.querySelector('.me-mine .me-nums'); if (!box) return;
  const t = totals(list); if (!t.known) return;
  box.hidden = false;
  const set = (i, v, k) => { const b = box.children[i] && box.children[i].querySelector('b'); if (b) { b.textContent = fmtN(v); b.nextSibling.textContent = wordOf(k, v); } };
  set(1, t.plays, 'mine.n_plays'); set(2, t.people, 'mine.n_people');
}
function mineCard(list, rooms) {
  const s = section(T('mine.h')); s.classList.add('me-mine', 'full');
  const made = list.filter((x) => x.kind === 'made').length, groups = list.filter((x) => x.kind === 'checkin').length;
  if (made || groups) {
    const t = totals(list), n = el('div', 'me-nums me-card me-tot'); n.hidden = !t.known;
    [[made + groups, 'mine.n_games'], [t.plays, 'mine.n_plays'], [t.people, 'mine.n_people']].forEach(([v, k]) => { const d = el('div', 'me-num'); d.appendChild(el('b', null, fmtN(v || 0))); d.appendChild(el('span', null, wordOf(k, v))); n.appendChild(d); });
    s.appendChild(n);
  }
  if (list.length) { const ul = el('ul', 'me-items'); list.forEach((it) => ul.appendChild(mineItem(it))); s.appendChild(ul); }
  if (rooms.length) {
    const h = el('h3', 'me-h3', T('mine.rooms')); s.appendChild(h);
    const c = el('div', 'me-card me-frooms'), ul = el('ul', 'me-rows');
    rooms.forEach((r) => {
      const li = el('li', 'me-row'), w = el('div', 'what');
      const ti = el('div', 'ti', r.label || T('mine.kind.room')); ti.dir = 'auto'; w.appendChild(ti);
      const m = el('div', 'meta'); m.appendChild(el('span', 'kind', T('mine.kind.room'))); w.appendChild(m); li.appendChild(w);
      const a = el('a', 'btn tint small', T('mine.open')); a.href = '../room/#r=' + r.code; li.appendChild(a);
      li.dataset.r = r.code; ul.appendChild(li);
    });
    c.appendChild(ul); s.appendChild(c);
    setTimeout(() => checkRooms(rooms), 0);
  }
  if (list.length) setTimeout(() => loadInfo(list), 0);
  return s;
}
/* a room its maker deleted, or that nobody played in for 60 days, leaves the list by itself (24 Dec 2026: it stood there with "Open") */
async function checkRooms(rooms) {
  const gone = await api.goneRooms(rooms); if (!gone.length) return;
  const box = document.querySelector('.me-frooms'); if (!box) return;
  gone.forEach((c) => { const li = box.querySelector('[data-r="' + CSS.escape(c) + '"]'); if (li) li.remove(); });
  if (!box.querySelector('.me-row')) { const h = box.previousElementSibling; if (h && h.classList.contains('me-h3')) h.remove(); box.remove(); }
}
function removeItem(it, close) {
  api.forget(it.kind, it.code); INFO.delete(mineKey(it));
  if (close) close();
  S.flash = T('mine.removed'); refresh().then(() => { S.quiet = true; try { render(false, true); } finally { S.quiet = false; } });
}
function openMore(it) {
  sheet(it.title || T('mine.kind.' + it.kind) + ' ' + it.code, (box, close) => {
    const msg = msgLine(); const col = el('div', 'me-col');
    col.appendChild(button('tint block', T('mine.remove'), () => removeItem(it, close)));
    if ((it.kind === 'made' || it.kind === 'checkin') && it.key) {
      const del = button('ghost block me-dangertext', T('mine.delete'), () => {
        col.replaceChildren();
        box.querySelector('h2').textContent = T('mine.delete');
        const p = el('p', null, T(it.kind === 'made' ? 'mine.del_game' : 'mine.del_group')); col.appendChild(p);
        const row = el('div', 'me-btns');
        const yes = button('danger', T('del.yes'), async () => {
          yes.disabled = true; setMsg(msg, '');
          const r = await api.destroy(it);
          if (!r.ok) { yes.disabled = false; setMsg(msg, failText(r), 'bad'); return; }
          INFO.delete(mineKey(it)); close(); S.flash = T('mine.deleted');
          await refresh(); S.quiet = true; try { render(false, true); } finally { S.quiet = false; }
        });
        row.append(button('ghost', T('del.no'), close), yes); col.appendChild(row);
      });
      col.appendChild(del);
    }
    col.appendChild(el('p', 'me-note', T('mine.remove_note')));
    box.append(col, msg);
  });
}
function openShare(it, url, withOpen) {
  sheet(T('mine.share'), (box) => {
    const l = el('p', 'me-linkline', url.replace(/^https?:\/\//, '')); box.appendChild(l);
    const row = el('div', 'me-btns');
    if (withOpen) { const o = el('a', 'btn tint', T('mine.open')); o.href = url; row.appendChild(o); }
    const copy = button('solid', T('act.copy'), async () => { if (await copyText(url)) { copy.textContent = T('act.copied'); announce(T('act.copied')); setTimeout(() => { copy.textContent = T('act.copy'); }, 1600); } });
    row.appendChild(copy);
    if (navigator.share) row.appendChild(button('tint', T('mine.send'), () => { navigator.share({ url }).catch(() => {}); }));
    box.appendChild(row);
    const svg = qrNode(url, T('mine.qr_aria')); if (svg) { const d = el('div', 'me-qr'); d.appendChild(svg); box.appendChild(d); }
  });
}
/* the "When" cell of the Results sheet: a short date and time in the page's language, in this phone's time zone; the full moment on hover and for
   screen readers' <time>; nothing at all (an empty cell) when the Worker sent no usable time */
function whenCell(t) {
  const td = el('td', 'wh'), d = whenDate(t), f = d && fmtWhen(d); if (!f) return td;
  const tm = el('time'); tm.dateTime = whenIso(t); tm.title = f.full;
  tm.append(el('span', 'd', f.d), ' ', el('span', 't', f.t)); td.appendChild(tm); return td;
}
function csvOf(plays) {
  const q = (v) => { const t = String(v === undefined || v === null ? '' : v); return /[",\n;]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  const head = [T('mine.c_name'), T('mine.c_pts'), T('mine.c_right'), T('mine.c_of'), T('mine.c_when')];
  const rows = plays.map((p) => [p[0], Number(p[1]) || 0, Number(p[3]) || 0, Number(p[4]) || 0, whenIso(p[2])]);     // the time as ISO 8601 UTC, 11 Nov 2026
  return '﻿' + [head].concat(rows).map((r) => r.map(q).join(',')).join('\r\n') + '\r\n';
}
function openResults(it) {
  sheet(it.title || T('mine.results'), (box) => {
    box.classList.add('me-res-sheet');
    const body = el('div', 'me-res'); body.appendChild(el('p', 'me-note', T('load'))); box.appendChild(body);
    api.madeResults(it).then((r) => {
      body.replaceChildren();
      if (!r.ok) { body.appendChild(el('p', 'me-msg bad', r.gone ? T('mine.gone') : T('err.generic'))); return; }
      const plays = r.plays.slice().sort((a, b) => (Number(b[1]) || 0) - (Number(a[1]) || 0));
      body.appendChild(el('p', 'me-res-n', plural(plays.length, 'mine.plays1', 'mine.plays')));
      if (!plays.length) { body.appendChild(el('p', 'me-note', T('mine.no_plays'))); }
      else {
        const wrap = el('div', 'me-tablewrap'), t = el('table', 'me-table'), hd = el('tr');
        [['#', ''], [T('mine.c_name'), ''], [T('mine.c_pts'), 'r'], [T('mine.c_right'), 'r'], [T('mine.c_when'), 'wh']].forEach(([h, c]) => { const th = el('th', c, h); th.scope = 'col'; hd.appendChild(th); });
        const thead = el('thead'); thead.appendChild(hd); t.appendChild(thead);
        const tb = el('tbody'); let place = 0;
        plays.slice(0, 30).forEach((p, i) => {
          if (i === 0 || (Number(p[1]) || 0) < (Number(plays[i - 1][1]) || 0)) place = i + 1;
          const tr = el('tr'); tr.appendChild(el('td', 'pl', place)); const nm = el('td', 'nm', p[0]); nm.dir = 'auto'; tr.appendChild(nm);
          tr.appendChild(el('td', 'r', fmtN(Number(p[1]) || 0))); tr.appendChild(el('td', 'r', (Number(p[3]) || 0) + '/' + (Number(p[4]) || 0)));
          tr.appendChild(whenCell(p[2]));
          tb.appendChild(tr);
        });
        t.appendChild(tb); wrap.appendChild(t); body.appendChild(wrap);
        if (plays.length > 30) body.appendChild(el('p', 'me-note', T('mine.more_in_edit', { n: fmtN(plays.length - 30) })));
      }
      body.appendChild(el('p', 'me-note', T('mine.live_note')));      // a live round is saved on its own last screen (live/live.js)
      const row = el('div', 'me-btns');
      if (plays.length) row.appendChild(button('solid', T('mine.csv'), () => {
        const blob = new Blob([csvOf(plays)], { type: 'text/csv;charset=utf-8' }); const a = el('a'); a.href = URL.createObjectURL(blob);
        a.download = 'logicers-' + it.code + '.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      }));
      const href = safeHref(it.link); if (href) { const a = el('a', 'btn tint', T('mine.edit')); a.href = href; row.appendChild(a); }
      body.appendChild(row);
    });
  });
}

/* ---------- Logicer Studio (8 Nov 2026, claude/studio-plan.md): "Games you made" and "Games by others" ----------
   The games this player made on by.logicers.com ride in the record as kind "studio" (id "<maker>/<game>", the edit key in the box); the maker's
   name and key come with the stats as `maker`. Each game is a card like the kits': its numbers from the Studio's Worker, Edit, Results (when the
   maker keeps the answers), Share, and "…" for Remove and Delete for good. The status is "Listed", "Not listed yet" (its maker asked for the list) or "Link only" (its maker did not), and "Hidden by Logicers"
   when the site hid it: the words approved and checked are never used. The games of others are small tiles with the player's streak in each. ---------- */
const SINFO = new Map();          // kind:code -> { at, v }, asked at most once a minute
let SRUN = 0;
const studioOf = (s) => (Array.isArray(s.mine) ? s.mine : []).filter((x) => x.kind === 'studio');
function studioBadge(v) { return v && v.gone ? 'mine.gone_s' : !v || !v.ok ? 'mine.kind.made' : v.hidden ? 'studio.hidden' : v.listed ? 'studio.listed' : v.asked ? 'studio.unlisted' : 'studio.private'; }
const studioMark = (v) => (v && v.ok ? (v.hidden ? 'hidden' : v.listed ? 'listed' : 'unlisted') : '');
function studioLine(v) {
  if (!v) return '';
  if (v.gone) return T('mine.gone');
  if (!v.ok) return '';
  const bits = [plural(v.plays, 'mine.plays1', 'mine.plays')];
  if (v.items) bits.push(plural(v.items, 'studio.items1', 'studio.items'));
  return bits.join(' · ');
}
function studioTotals(list) {
  let plays = 0, known = false;
  list.forEach((it) => { const c = SINFO.get(mineKey(it)); const v = c && c.v; if (v && v.ok) { known = true; plays += v.plays || 0; } });
  return { plays, known };
}
function paintStudioTotals(list) {
  const pl = document.querySelector('.me-studio .me-maker .pl'); if (!pl) return;
  const t = studioTotals(list); if (!t.known) return;
  pl.hidden = false; playsInto(pl, t.plays);
}
/* "12 plays", the number bold, as the language says it */
function playsInto(node, n) {
  const say = plural(n, 'mine.plays1', 'mine.plays'), num = fmtN(n), i = say.indexOf(num); node.replaceChildren();
  if (i < 0) { node.textContent = say; return; }
  node.append(say.slice(0, i), el('b', null, num), say.slice(i + num.length));
}
function makerRow(m, list) {
  /* F, 8 Nov 2026: one header row across the grid: the maker, the totals as quiet text, Edit (no stack of cards first) */
  const row = el('div', 'me-maker');
  const w = el('div', 'mkw');
  const a = el('a', 'mk', m ? (m.name || m.slug) : ''); if (m) { a.href = api.studioMakerLink(m.slug); a.dir = 'auto'; w.appendChild(a); }
  if (list && list.length) {
    const t = studioTotals(list), line = el('p', 'tot');
    line.appendChild(el('span', null, plural(list.length, 'studio.games1', 'studio.games')));
    const pl = el('span', 'pl'); pl.hidden = !t.known; playsInto(pl, t.plays);
    line.appendChild(pl); w.appendChild(line);
  }
  row.appendChild(w);
  if (m) row.appendChild(button('tint small', T('mine.edit'), () => openRename(m, list)));
  return row;
}
function studioItem(it) {
  const k = mineKey(it), card = el('li', 'me-card me-item'); card.dataset.k = k;
  const cached = SINFO.get(k), v = cached && cached.v;
  const top = el('div', 'me-itop');
  const badge = el('span', 'kind st'); badge.dataset.st = studioMark(v); badge.textContent = T(studioBadge(v)); top.appendChild(badge);
  const more = el('button', 'chip round me-more'); more.type = 'button'; more.setAttribute('aria-label', T('mine.more'));
  more.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="4.5" cy="10" r="1.7"/><circle cx="10" cy="10" r="1.7"/><circle cx="15.5" cy="10" r="1.7"/></svg>';
  more.addEventListener('click', () => openStudioMore(it));
  top.appendChild(more); card.appendChild(top);
  const p = api.studioParts(it.code) || { maker: '', slug: '' };
  const ti = el('div', 'ti', it.title || (v && v.title) || p.slug); ti.dir = 'auto'; card.appendChild(ti);
  if (it.made) { const meta = el('div', 'meta', fmtDay(it.made)); card.appendChild(meta); }   // F: the date only (the address was developer text)
  const nums = el('p', 'me-inum'); nums.setAttribute('aria-live', 'polite'); nums.textContent = studioLine(v); nums.hidden = !nums.textContent; card.appendChild(nums);
  const acts = el('div', 'me-iacts'); card.appendChild(acts);
  drawStudioActs(it, acts, v);
  card.classList.toggle('off', !!(v && v.gone));
  return card;
}
function drawStudioActs(it, acts, v) {
  acts.replaceChildren();
  const href = safeHref(it.link);
  const tap = (label, f) => acts.appendChild(button('tint small', label, f));
  if (v && v.gone) { tap(T('mine.remove_s'), () => removeItem(it)); return; }
  if (href) { const a = el('a', 'btn tint small', T('mine.edit')); a.href = href; acts.appendChild(a); }
  if (it.key && v && v.ok && v.keep) tap(T('mine.results'), () => openStudioResults(it));
  if (!(v && v.hidden)) tap(T('mine.share'), () => openShare(it, api.studioLink(it.code), true));
}
function paintStudio(it, v) {
  const card = document.querySelector('.me-item[data-k="' + CSS.escape(mineKey(it)) + '"]'); if (!card) return;
  const b = card.querySelector('.kind'); if (b) { b.textContent = T(studioBadge(v)); b.dataset.st = studioMark(v); }
  const n = card.querySelector('.me-inum'); if (n) { n.textContent = studioLine(v); n.hidden = !n.textContent; }
  if (v && v.ok && v.title && !it.title) { const ti = card.querySelector('.ti'); if (ti) ti.textContent = v.title; }
  card.classList.toggle('off', !!(v && v.gone));
  const acts = card.querySelector('.me-iacts'); if (acts) drawStudioActs(it, acts, v);
}
async function loadStudio(list, maker) {
  const run = ++SRUN, todo = list.filter((it) => { const c = SINFO.get(mineKey(it)); return !c || Date.now() - c.at > 60000; });
  if (todo.length) {
    const got = await api.studioInfo(todo, maker);
    todo.forEach((it) => { const v = got.get(it.code) || { ok: false }; SINFO.set(mineKey(it), { at: Date.now(), v }); if (run === SRUN) paintStudio(it, v); });
  }
  if (run === SRUN) paintStudioTotals(list);
}
function studioMadeCard(maker, list) {
  const s = section(T('studio.made_h')); s.classList.add('me-studio', 'full');
  if (maker || list.length) s.appendChild(makerRow(maker, list));
  if (list.length) {
    const t = studioTotals(list), n = el('div', 'me-nums two me-card me-tot'); n.hidden = true;   // F: the totals live in the header row now
    [[list.length, 'studio.n_games'], [t.plays, 'studio.n_plays']].forEach(([v, k]) => { const d = el('div', 'me-num'); d.appendChild(el('b', null, fmtN(v || 0))); d.appendChild(el('span', null, T(k))); n.appendChild(d); });
    s.appendChild(n);
    const ul = el('ul', 'me-items'); list.forEach((it) => ul.appendChild(studioItem(it))); s.appendChild(ul);
    setTimeout(() => loadStudio(list, maker), 0);
  }
  return s;
}
function playTile(p) {
  const a = el('a', 'me-tile'); a.href = api.studioLink(p.id); a.dataset.g = 'me';
  const parts = api.studioParts(p.id) || { slug: '' };
  const nm = el('span', 'nm', p.title || parts.slug); nm.dir = 'auto'; a.appendChild(nm);
  const big = el('span', 'big'); if (p.current > 0) big.appendChild(el('i', 'me-flame')); big.appendChild(document.createTextNode(fmtN(p.current || 0))); a.appendChild(big);
  a.appendChild(el('span', 'lab', T('tile.streak')));
  if (p.by) { const sub = el('span', 'sub', T('studio.by', { name: p.by })); sub.dir = 'auto'; a.appendChild(sub); }
  return a;
}
function studioOthersCard(list) {
  const sec = section(T('studio.others_h')); sec.classList.add('full'); sec.appendChild(strip(list.slice(0, 24), playTile)); return sec;
}
/* ---------- Play Logicers (26 Nov 2026, chat M of claude/play-next-24nov.md): the games saved on play.logicers.com and the streak there,
   as Play's bridge keeps them on this phone with a code (they come to other phones in the locked box). "Play Logicers" is a name;
   the one new line is play.note, under the games. Each game opens its page on Play (one of Logicers' own games: the game itself);
   its colour is the ring Play gives it (server/portal/src/util.js ring), its second line the language it is in. ---------- */
const PLAY_SITE = 'https://play.logicers.com/';
const PLAY_RING = ['#FF5A36', '#2E6BFF', '#10B981', '#E0A800', '#9B5CFF', '#FF3D9A', '#11B8D4', '#FF8A1F', '#8A94A6', '#E5243B', '#7FB800', '#2C8FB0'];
function playRing(id) { let h = 2166136261; for (const c of String(id)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return PLAY_RING[h % 12]; }
const playDay = (s) => Math.round(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5);
/* Play's own rule (plan 2.9): the streak is alive while its last day is today or yesterday on this phone; never a 0 */
function playStreak(st) {
  if (!st || !(st.n >= 1) || !/^\d{4}-\d{2}-\d{2}$/.test(String(st.last || ''))) return 0;
  const d = new Date(), t = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), l = playDay(st.last);
  return l === t || l === t - 1 ? st.n : 0;
}
function playLangName(code) {
  const tag = String(code || '').replace(/-([a-z])([a-z]{3})$/, (m, a, b) => '-' + a.toUpperCase() + b);
  try { const n = new Intl.DisplayNames([LOCALE], { type: 'language' }).of(tag); return n && n !== tag ? n.charAt(0).toLocaleUpperCase(LOCALE) + n.slice(1) : code; } catch (e) { return code; }
}
function playList(pl) {
  return (pl && Array.isArray(pl.star) ? pl.star : []).map((id) => ({ id, g: pl.g && pl.g[id] })).filter((x) => Array.isArray(x.g) && (x.g[1] || x.g[3]));
}
function playTileOf(x) {
  const [lang, slug, name, url] = x.g;
  const a = el('a', 'me-tile me-ptile'); a.href = slug ? PLAY_SITE + lang + '/g/' + encodeURIComponent(slug) + '/' : url;
  a.style.setProperty('--c', playRing(x.id));
  const nm = el('span', 'nm', name); nm.dir = 'auto'; a.appendChild(nm);
  a.appendChild(el('span', 'sub', slug ? playLangName(lang) : 'Logicers'));
  return a;
}
/* Play's Lists (7 Dec 2026, chat Mine): the lists this phone made (each opens with its edit link, so the list can be edited here too)
   and joined, newest first, as { code, name, key }; the keys never leave the page except in that link, which opens on Play */
const LIST_CODE = /^[23456789abcdefghjkmnpqrstvwxyz]{10}$/, LIST_KEY = /^[A-Za-z0-9_-]{32}$/;
function listsOf(ls) {
  if (!ls || typeof ls !== 'object') return [];
  const out = [];
  [['made', (c, v) => ({ code: c, name: v.n, key: LIST_KEY.test(String(v.k)) ? v.k : '', t: v.t })], ['joined', (c, v) => ({ code: c, name: v.n, key: '', t: v.t })]].forEach(([kind, mk]) => {
    const o = ls[kind] && typeof ls[kind] === 'object' ? ls[kind] : {};
    Object.keys(o).forEach((c) => { if (LIST_CODE.test(c) && o[c] && typeof o[c] === 'object' && !out.some((x) => x.code === c)) out.push(Object.assign(mk(c, o[c]), { made: kind === 'made' })); });
  });
  out.sort((a, b) => (b.made - a.made) || ((b.t || 0) - (a.t || 0)) || (a.code < b.code ? -1 : 1));
  return out.slice(0, 20);
}
function listTileOf(x) {
  const a = el('a', 'me-tile me-ptile me-ltile'); a.href = PLAY_SITE + 's/' + x.code + '/' + (x.key ? '#k=' + x.key : '');
  a.style.setProperty('--c', playRing(x.code));
  const nm = el('span', 'nm', x.name || x.code); nm.dir = x.name ? 'auto' : 'ltr'; a.appendChild(nm);
  return a;
}
function playCard(pl, lists) {
  const sec = section(); sec.classList.add('full', 'me-play');
  const head = el('div', 'me-phead'); head.appendChild(el('h2', 'me-h', 'Play Logicers'));
  const n = playStreak(pl.streak);
  if (n) {
    const f = el('a', 'me-pstreak'); f.href = PLAY_SITE + (pl.lang ? pl.lang + '/' : '');
    f.setAttribute('aria-label', T('tile.streak') + ' ' + fmtN(n)); f.title = T('tile.streak');
    f.appendChild(el('i', 'me-flame')); f.appendChild(el('b', null, fmtN(n))); head.appendChild(f);
  }
  sec.appendChild(head);
  const list = playList(pl);
  if (list.length) sec.appendChild(strip(list.slice(0, 60), playTileOf));
  if (lists && lists.length) { sec.appendChild(el('h3', 'me-h3 me-plists', T('play.lists'))); sec.appendChild(strip(lists, listTileOf)); }
  sec.appendChild(el('p', 'me-note me-pnote', T('play.note')));
  return sec;
}
function openStudioMore(it) {
  sheet(it.title || (api.studioParts(it.code) || {}).slug || T('mine.kind.made'), (box, close) => {
    const msg = msgLine(); const col = el('div', 'me-col');
    col.appendChild(button('tint block', T('mine.remove'), () => removeItem(it, close)));
    if (it.key) {
      const del = button('ghost block me-dangertext', T('mine.delete'), () => {
        col.replaceChildren();
        box.querySelector('h2').textContent = T('mine.delete');
        col.appendChild(el('p', null, T('studio.del')));
        const row = el('div', 'me-btns');
        const yes = button('danger', T('del.yes'), async () => {
          yes.disabled = true; setMsg(msg, '');
          const r = await api.studioDestroy(it);
          if (!r.ok) { yes.disabled = false; setMsg(msg, failText(r), 'bad'); return; }
          SINFO.delete(mineKey(it)); close(); S.flash = T('mine.deleted');
          await refresh(); S.quiet = true; try { render(false, true); } finally { S.quiet = false; }
        });
        row.append(button('ghost', T('del.no'), close), yes); col.appendChild(row);
      });
      col.appendChild(del);
    }
    col.appendChild(el('p', 'me-note', T('mine.remove_note')));
    box.append(col, msg);
  });
}
function openStudioResults(it) {
  sheet(it.title || T('mine.results'), (box) => {
    box.classList.add('me-res-sheet');
    const body = el('div', 'me-res'); body.appendChild(el('p', 'me-note', T('load'))); box.appendChild(body);
    api.studioResults(it).then((r) => {
      body.replaceChildren();
      if (!r.ok) { body.appendChild(el('p', 'me-msg bad', r.gone ? T('mine.gone') : T('err.generic'))); return; }
      const at = (x) => { const d = whenDate(x.time); return d ? d.getTime() : 0; };
      const rows = r.rows.slice().sort((a, b) => at(b) - at(a));                       // newest first, whatever shape the time came in
      body.appendChild(el('p', 'me-res-n', plural(rows.length, 'studio.answers1', 'studio.answers')));
      if (!rows.length) body.appendChild(el('p', 'me-note', T('studio.no_answers')));
      else {
        const wrap = el('div', 'me-tablewrap'), t = el('table', 'me-table'), hd = el('tr');
        [[T('studio.c_item'), null], [T('mine.c_name'), null], [T('studio.c_answer'), null], [T('mine.c_when'), 'wh']].forEach(([h, c]) => { const th = el('th', c, h); th.scope = 'col'; hd.appendChild(th); });
        const thead = el('thead'); thead.appendChild(hd); t.appendChild(thead);
        const tb = el('tbody');
        rows.slice(0, 30).forEach((x) => {
          const tr = el('tr'); tr.appendChild(el('td', 'pl', x.item === undefined || x.item === null ? '' : x.item));
          const nm = el('td', 'nm', x.name || ''); nm.dir = 'auto'; tr.appendChild(nm);
          const an = el('td', null, x.answer === undefined || x.answer === null ? '' : x.answer); an.dir = 'auto'; tr.appendChild(an);
          tr.appendChild(whenCell(x.time));
          tb.appendChild(tr);
        });
        t.appendChild(tb); wrap.appendChild(t); body.appendChild(wrap);
        if (rows.length > 30) body.appendChild(el('p', 'me-note', T('mine.more_in_edit', { n: fmtN(rows.length - 30) })));
      }
      const row = el('div', 'me-btns');
      if (rows.length) row.appendChild(button('solid', T('mine.csv'), () => {
        /* a cell a spreadsheet would run as a formula (=, +, -, @, tab, CR at the start; a plain number aside) gets a ' first (F, 8 Nov 2026) */
        const q = (v) => { let x = String(v === undefined || v === null ? '' : v); if (/^[=+\-@\t\r]/.test(x) && !/^-?\d+(\.\d+)?$/.test(x)) x = "'" + x; return /[",\n;]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
        const head = [T('studio.c_item'), T('mine.c_name'), T('studio.c_answer'), T('mine.c_when')];
        const text = '﻿' + [head].concat(rows.map((x) => [x.item, x.name, x.answer, whenIso(x.time)])).map((c) => c.map(q).join(',')).join('\r\n') + '\r\n';
        const blob = new Blob([text], { type: 'text/csv;charset=utf-8' }); const a = el('a'); a.href = URL.createObjectURL(blob);
        a.download = 'logicers-' + String(it.code).replace(/[^A-Za-z0-9_-]+/g, '-') + '.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      }));
      const href = safeHref(it.link); if (href) { const a = el('a', 'btn tint', T('mine.edit')); a.href = href; row.appendChild(a); }
      body.appendChild(row);
    });
  });
}
/* the maker's name, shown on every game and every share card: changed here, on the Worker first, then on this phone (and so on the others) */
function openRename(m, list) {
  sheet(T('studio.name_h'), (box, close) => {
    box.appendChild(el('p', null, T('studio.name_line')));
    const f = el('div', 'me-field'); const inp = el('input', 'me-input'); inp.type = 'text'; inp.id = 'me-mk-in'; inp.maxLength = 40; inp.value = m.name || '';
    inp.autocomplete = 'off'; inp.enterKeyHint = 'go'; inp.setAttribute('aria-label', T('studio.name_h')); inp.placeholder = T('studio.name_ph'); f.appendChild(inp); box.appendChild(f);
    const msg = msgLine(); const row = el('div', 'me-btns');
    const yes = button('solid', T('act.keep'), async () => {
      const name = inp.value.trim().replace(/\s+/g, ' ');
      if (name.length < 2) { setMsg(msg, T('studio.name_short'), 'bad'); return; }
      if (name === m.name) { close(); return; }
      yes.disabled = true; setMsg(msg, '');
      const r = await api.studioRename(m, name);
      if (!r.ok) { yes.disabled = false; setMsg(msg, failText(r), 'bad'); return; }
      close(); S.flash = T('act.kept'); await refresh(); S.quiet = true; try { render(false, true); } finally { S.quiet = false; }
    });
    row.append(button('ghost', T('nav.close'), close), yes); box.appendChild(row); box.appendChild(msg);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); yes.click(); } });
    /* 11 Nov 2026 (Khayyam): the name and every game made under it, for good */
    const all = button('ghost block me-dangertext', T('studio.del_all_b'), () => {
      box.replaceChildren();
      box.appendChild(el('h2', null, T('studio.del_all_b')));
      box.appendChild(el('p', null, T('studio.del_all')));
      const r2 = el('div', 'me-btns');
      const sure = button('danger', T('del.yes'), async () => {
        sure.disabled = true; setMsg(msg, '');
        const mine = (list || []).filter((it) => it && (api.studioParts(it.code) || {}).maker === m.slug);
        const r = await api.studioDeleteMaker(m, mine);
        if (!r.ok) { sure.disabled = false; setMsg(msg, failText(r), 'bad'); return; }
        mine.forEach((it) => SINFO.delete(mineKey(it)));
        close(); S.flash = T('mine.deleted'); await refresh(); S.quiet = true; try { render(false, true); } finally { S.quiet = false; }
      });
      r2.append(button('ghost', T('del.no'), close), sure); box.append(r2, msg);
    });
    box.appendChild(all);
    setTimeout(() => inp.focus(), 60);
  });
}

/* ---------- the code: show it, copy it, QR ---------- */
function qrNode(text, label) {
  const Q = window.qrcodegen; if (!Q) return null;
  try {
    const q = Q.QrCode.encodeText(text, Q.QrCode.Ecc.MEDIUM); let d = ''; const n = q.size;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.getModule(x, y)) d += 'M' + (x + 2) + ' ' + (y + 2) + 'h1v1h-1z';
    const NS = 'http://www.w3.org/2000/svg'; const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + (n + 4) + ' ' + (n + 4)); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label || T('code.qr_aria'));
    const r = document.createElementNS(NS, 'rect'); r.setAttribute('width', '100%'); r.setAttribute('height', '100%'); r.setAttribute('fill', '#fff'); svg.appendChild(r);
    const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', '#15172B'); svg.appendChild(p);
    return svg;
  } catch (e) { return null; }
}
function codeText(code, big) {
  const c = el('p', 'me-code' + (big ? ' big' : '')); c.setAttribute('data-code', code);
  code.split('-').forEach((w, i, a) => { c.appendChild(document.createTextNode(w + (i < a.length - 1 ? '-' : ''))); if (i < a.length - 1) c.appendChild(document.createElement('wbr')); });
  return c;
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* fall back below */ }
  try { const t = el('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok; } catch (e) { return false; }
}
function codeTools(code) {
  const w = el('div'); const row = el('div', 'me-btns'); const qrBox = el('div'); qrBox.setAttribute('aria-live', 'polite');
  const copy = button('solid', T('act.copy'), async () => {
    if (await copyText(code)) { copy.textContent = T('act.copied'); announce(T('act.copied')); setTimeout(() => { copy.textContent = T('act.copy'); }, 1600); }
  });
  copy.style.minWidth = '7.5rem'; row.appendChild(copy);
  const url = location.origin + location.pathname + '#have=' + code;
  const probe = !!window.qrcodegen;
  if (probe) {
    const qr = button('tint', T('code.qr'), () => {
      if (qrBox.firstChild) { qrBox.replaceChildren(); qr.setAttribute('aria-expanded', 'false'); return; }
      const svg = qrNode(url); if (!svg) return;
      const d = el('div', 'me-qr'); d.appendChild(svg); d.appendChild(el('p', null, T('code.qr_note'))); qrBox.appendChild(d); qr.setAttribute('aria-expanded', 'true');
    });
    qr.setAttribute('aria-expanded', 'false'); row.appendChild(qr);
  }
  w.appendChild(row); w.appendChild(qrBox); w.appendChild(el('p', 'me-note', T('code.notes') + ' ' + T('code.keep')));
  return w;
}
function codeCard(code) {
  const s = section(T('code.h')), c = el('div', 'me-card me-codecard'); c.appendChild(codeText(code)); c.appendChild(codeTools(code)); s.appendChild(c); return s;
}
function getCard() {
  const s = section(T('code.h')), c = el('div', 'me-card'); c.appendChild(el('p', null, T('code.line')));
  const row = el('div', 'me-btns'); row.appendChild(button('solid', T('code.get'), () => nav('get'))); c.appendChild(row); s.appendChild(c); return s;
}

/* ---------- If you lose the code ---------- */
function loseCard() {
  const s = section(T('lose.h')), c = el('div', 'me-card'); const d = (S.stats && S.stats.doors) || {};
  const msg = msgLine(); msg.style.minHeight = '0';
  const redo = () => { const n = loseCard(); s.replaceWith(n); };
  if (S.kind) {
    const row = el('div', 'me-door' + (d.passkey ? ' kept' : ''));
    if (d.passkey) row.appendChild(el('span', 'st', T('lose.kept')));
    else {
      const b = button('tint small block', T(S.kind === 'face' ? 'lose.face' : 'lose.finger'), async () => {
        b.disabled = true; setMsg(msg, '');
        const r = await api.passkeyRegister(S.code);
        if (r.ok) { S.stats.doors = Object.assign({}, S.stats.doors, { passkey: true }); announce(T('lose.kept')); const n = loseCard(); s.replaceWith(n); return; }
        b.disabled = false; if (r.reason !== 'cancel') setMsg(msg, failText(r), 'bad');
      });
      row.appendChild(b); api.passkeyPrepare(S.code);
    }
    c.appendChild(row);
  }
  /* a password and the questions open the page with the Logicer number: without a number they would open nothing */
  const byNumber = [['pw', 'lose.pw_on', 'pw.h', 'pw'], ['rq', 'lose.rq_on', 'rq.h', 'rq']];
  (S.stats && S.stats.logicer ? byNumber : byNumber.filter(([k]) => d[k])).forEach(([k, on, set, route]) => {
    const row = el('div', 'me-door');
    if (d[k]) {
      row.appendChild(el('span', 'st', T(on)));
      const acts = el('div', 'acts');
      acts.appendChild(button('tint me-pill', T('act.change'), () => nav(route)));       // pills, not underlined text (8 Nov 2026)
      acts.appendChild(button('quiet me-pill', T('act.remove'), async () => {
        const r = await api.removeDoor(S.code, k);
        if (!r.ok) { setMsg(msg, failText(r), 'bad'); return; }
        doorsAre(r); redo();
      }));
      row.appendChild(acts);
    } else row.appendChild(button('tint small block', T(set), () => nav(route)));
    c.appendChild(row);
  });
  /* "Lose all of these and it's gone." (11 Nov 2026): not small grey text under the card any more but the card's own footer, set like the Exit tiles
     (a soft box with an icon, the words at full weight), calm, no red */
  const warn = el('p', 'me-warn'); warn.setAttribute('role', 'note');
  const ic = el('span', 'ic'); ic.innerHTML = WARN_ICON; warn.append(ic, el('span', 'tx', T('lose.warn')));
  c.append(msg, warn); s.appendChild(c);
  return s;
}

/* ---------- sheets (rise) ---------- */
function sheet(title, build) {
  const d = el('dialog', 'me-sheet'), box = el('div', 'sheet'); const id = 'sh' + Math.random().toString(36).slice(2, 7);
  const x = el('button', 'chip round close', '×'); x.type = 'button'; x.setAttribute('aria-label', T('nav.close'));
  const h = el('h2', null, title); h.id = id; d.setAttribute('aria-labelledby', id);
  box.append(x, h); build(box, close); d.appendChild(box); document.body.appendChild(d);
  function close() {
    if (!d.isConnected) return;
    /* the dialog closes at once; a still copy of it sinks and a copy of the backdrop fades, both letting taps through (motion spec, rise) */
    const r = box.getBoundingClientRect();
    const g = el('div', 'me-sheetghost'); g.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
    const copy = box.cloneNode(true); copy.querySelectorAll('*').forEach((n) => { n.removeAttribute('id'); n.style.animation = 'none'; }); copy.setAttribute('aria-hidden', 'true'); g.appendChild(copy);
    const dim = el('div', 'me-sheetdim'); document.body.append(dim, g);
    setTimeout(() => { g.remove(); dim.remove(); }, 450);
    d.close(); d.remove();
  }
  x.addEventListener('click', close);
  d.addEventListener('click', (e) => { if (e.target === d) close(); });
  d.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  d.showModal();
  return d;
}
const LANG_TITLE = { en: 'Choose your language', it: 'Scegli la tua lingua', tr: 'Dilini seç', es: 'Elige tu idioma', pt: 'Escolha seu idioma', fr: 'Choisis ta langue' };      // the site's own words (lang.title in assets/lang)
/* a flag as a small picture (logicers.css draws the six; Windows has no flags of its own) */
function flagPic(code) { const f = el('span', 'lg-flag'); f.lang = code; f.setAttribute('aria-hidden', 'true'); return f; }
/* the site's one language window (logicers.css, .lg-sheet) */
function openLang() {
  const d = sheet(LANG_TITLE[LANG] || LANG_TITLE.en, (box, close) => {
    const list = el('div', 'lg-list');
    LANGS.forEach(([c, name]) => {
      const b = el('button', 'lg-pick' + (c === LANG ? ' on' : '')); b.type = 'button'; b.lang = c; if (c === LANG) b.setAttribute('aria-current', 'true');
      b.append(flagPic(c), el('b', null, name));
      b.addEventListener('click', async () => { close(); if (c !== LANG) await switchLang(c); });
      list.appendChild(b);
    });
    box.classList.add('lg-box'); box.querySelector('h2').classList.add('lg-h'); box.appendChild(list);
  });
  d.classList.add('lg-sheet');
}
async function switchLang(c) {
  await setLang(c); chrome(); await refresh(); render(false, true);
}
function openDelete() {
  sheet(T('del.link'), (box, close) => {
    box.appendChild(el('p', null, TD('del.sure')));
    const msg = msgLine(); const row = el('div', 'me-btns');
    const yes = button('danger', T('del.yes'), async () => {
      yes.disabled = true; const r = await api.remove();
      if (!r.ok) { yes.disabled = false; setMsg(msg, failText(r), 'bad'); return; }
      close(); S.doorsNow = null; S.flash = T('del.done'); S.counted = true; await refresh(); nav('');
    });
    row.append(button('ghost', T('del.no'), close), yes); box.appendChild(row); box.appendChild(msg);
  });
}

/* Exit (7 Nov 2026): what this phone holds goes up first, then the code and the games leave this phone; "Use another code"
   is the same, and then the box to type one */
function openExit(another) {
  sheet(T(another ? 'out.other' : 'out.link'), (box, close) => {
    box.appendChild(el('p', null, TD('out.sure')));
    const msg = msgLine(); const row = el('div', 'me-btns');
    const yes = button('solid', T('out.yes'), async () => {
      yes.disabled = true; setMsg(msg, '');
      const r = await api.leave();
      if (!r.ok) { yes.disabled = false; setMsg(msg, failText(r), 'bad'); return; }
      close(); S.doorsNow = null; INFO.clear(); S.counted = true; await refresh();
      if (another) nav('have'); else { S.flash = T('out.done'); nav(''); }
    });
    row.append(button('ghost', T('out.no'), close), yes); box.appendChild(row); box.appendChild(msg);
  });
}

/* ---------- the screens ---------- */
function screen(sub) { return el('section', 'me-screen' + (sub ? ' me-sub' : '')); }
function act(...kids) { const d = el('div', 'me-act'); kids.forEach((k) => k && d.appendChild(k)); return d; }
function failScreen() {
  const r = screen(); r.appendChild(el('h1', 'me-title', T('app.name'))); const m = el('p', 'me-msg bad', T('err.generic')); m.style.marginTop = '12px'; r.appendChild(m);
  const row = el('div', 'me-btns'); const a = el('a', 'btn solid', T('nav.back')); a.href = '../'; row.appendChild(a); r.appendChild(row); return r;
}
/* ---------- a page that is still empty, and the steps that fill it (7 Nov 2026, Khayyam: "it is not ok to have the skeleton
   empty ... very tempting for the new comers, informative and full of hooks, animated and visually beautiful") ---------- */
function paintArt() {
  if (!document.querySelector('.me-art:empty')) return;
  api.art().then((map) => {
    document.querySelectorAll('.me-art:empty').forEach((n) => {
      const t = n.closest('[data-g]'); const svg = t && map.get(t.dataset.g);
      if (svg) { n.appendChild(document.importNode(svg, true)); n.classList.add('in'); }
    });
  });
}
function firstGame(s) {
  const per = Array.isArray(s.per) ? s.per : [];
  const p = per.find((x) => !x.played && !WORDS.includes(x.id)) || per.find((x) => !WORDS.includes(x.id));
  return '../' + (p ? (PAGE[p.id] || p.id) + '/' : '');
}
/* ---------- the number on the wall (26 Dec 2026): a piece of the home page's wall behind the top of the page, a key for each digit (assets/js/keys.js): lit
   when the number is yours, dark with its digit while it waits. The text stays in the page ("Logicer №2,418"); without WebGL 2 its digits are plain keys. ---------- */
const NUM_HUES = ['#8B5CFF', '#3D6BFF', '#C158F2', '#0FAABF', '#F23D9C', '#5B3FC4', '#19B6E2', '#7A5CFF', '#E5438F'];
let WALL = null;           // { node, box, eye }: the head on the wall now
function numberInto(node, n) {
  const [a, b] = T('home.number', { n: '\u0001' }).split('\u0001'); node.replaceChildren(el('span', 'lw', a.trimEnd()));
  const row = el('span', 'ln'), text = String(n); let k = 0; if (a !== a.trimEnd()) row.appendChild(el('s', null, ' '));      // "Logicer n.º 2.418": the space, the point: said and copied, not drawn
  for (const ch of text) { const d = /[0-9?]/.test(ch); row.appendChild(el(d ? 'i' : 's', d ? 'dg' : null, ch)); if (d) k++; }
  row.style.setProperty('--n', String(k)); row.classList.add('flat'); node.appendChild(row); if (b) node.appendChild(document.createTextNode(b));
  return row;
}
function noWall() { if (WALL) { WALL.eye.disconnect(); WALL.wall.release(); WALL.box.remove(); WALL = null; } }
/* node: the head; row: its digits; on: lit; calm: the words the empty keys keep away from */
function wallFor(node, row, on, calm) {
  noWall(); if (!window.LogicersKeys || !window.ResizeObserver || !row.isConnected) return;
  const box = el('div', 'nt-wall'); box.setAttribute('aria-hidden', 'true'); box.appendChild(el('div', 'pwall')); document.body.prepend(box);
  const fit = () => { if (node.isConnected && box.isConnected) box.style.height = Math.ceil(node.getBoundingClientRect().bottom + window.scrollY + 30) + 'px'; }; fit();
  const digits = [...row.querySelectorAll('.dg')].map((d) => d.textContent).join('');
  const s = window.LogicersKeys.letters(document.body, row, digits, { hues: NUM_HUES, on, calm }); if (!s) { box.remove(); return; }
  const eye = new ResizeObserver(fit); eye.observe(node); WALL = { node, box, eye, wall: s.wall };
}
/* after a screen is shown: the wall stands only on My Logicers itself; the head is one node for as long as its words are the same, so its wall stays too */
let HEAD = null;           // { k, node }
function wallNow(home) {
  if (!home || !HEAD) { if (WALL) WALL.box.hidden = true; if (!home) return; noWall(); return; }
  if (WALL && WALL.node === HEAD.node) { WALL.box.hidden = false; return; }
  HEAD.wall();
}
/* the number this phone would get; a "?" while the server is away */
function heroCard(s) {
  const a = el('a', 'me-hero full'); a.href = firstGame(s);
  const l = el('span', 'me-hero-l nt-h', T('nc.wait')); a.appendChild(l);
  const big = el('span', 'me-hero-n'); let row = numberInto(big, '?'); a.appendChild(big);
  const say = el('span', 'me-hero-s', T('nc.get')); a.appendChild(say);
  const go = el('span', 'me-hero-go btn solid nt-go'); go.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 4.2v11.6L16 10z"/></svg>';
  go.appendChild(document.createTextNode(T('nc.first'))); a.appendChild(go);
  const draw = () => wallFor(a, row, false, [l, say, go]);
  HEAD = { k: 'new', node: a, wall: () => { if (HEAD.told) draw(); } };
  api.counts().then((c) => {
    if (HEAD.node !== a) return; HEAD.told = true;
    if (c && c.next) { a.setAttribute('aria-label', T('nc.wait') + ': ' + T('home.number', { n: fmtN(c.next) }) + '. ' + T('nc.get') + ' ' + T('nc.first')); row = numberInto(big, fmtN(c.next)); }
    if (a.isConnected) draw();
  });
  return a;
}
/* someone's own number */
function numberHead(s) {
  const k = [LANG, s.logicer, s.since].join('~'); if (HEAD && HEAD.k === k) return HEAD.node;
  const head = el('div', 'me-head me-own');
  const h1 = el('h1', 'me-number'); h1.tabIndex = -1; h1.setAttribute('aria-label', T('home.number', { n: fmtN(s.logicer) })); const row = numberInto(h1, fmtN(s.logicer)); head.appendChild(h1);
  const since = s.since ? el('p', 'meta', T('home.since', { date: fmtDay(s.since) })) : null; if (since) head.appendChild(since);
  HEAD = { k, node: head, wall: () => wallFor(head, row, true, [h1.firstChild, since]) };
  return head;
}
function stepsOf(s) {
  const per = Array.isArray(s.per) ? s.per : [], fo = s.findouts || {}, ci = s.checkin || {};
  const cur = per.reduce((m, p) => Math.max(m, p.current || 0), 0), longest = per.reduce((m, p) => Math.max(m, p.longest || 0), 0);
  return [
    { k: 'daily', done: per.some((p) => p.played > 0), href: firstGame(s), sub: T('step.daily_sub') },
    { k: 'findout', done: (fo.done || 0) >= 9, href: '../find-out/', sub: fo.done > 0 ? T('step.findout_prog', { n: fo.done }) : T('step.findout_sub'), count: fo.done > 0 ? null : 'findouts' },
    { k: 'checkin', done: (ci.times || 0) > 0, href: '../checkin/', sub: T('step.checkin_sub'), count: 'checkins' },
    { k: 'streak', done: longest >= 3, href: '../', sub: cur > 0 ? T('step.streak_prog', { n: Math.min(cur, 3) }) : T('step.streak_sub') },
    { k: 'code', done: !!S.code, tap: canCode(s) ? () => nav('get') : null, sub: canCode(s) ? T('step.code_sub') : T('step.code_after') }
  ];
}
function stepsCard(s) {
  const steps = stepsOf(s), n = steps.filter((x) => x.done).length;
  if (n === steps.length) return null;
  const sec = el('section', 'me-sec me-steps'); const card = el('div', 'me-card');
  const top = el('div', 'me-steps-top');
  const h = el('h2', 'me-h', T('steps.h')); top.appendChild(h);
  const ring = el('span', 'me-ring'); ring.setAttribute('role', 'img'); ring.setAttribute('aria-label', T('steps.n', { n, of: steps.length }));
  steps.forEach((x) => ring.appendChild(el('i', x.done ? 'on' : ''))); ring.appendChild(el('b', null, n + '/' + steps.length));
  top.appendChild(ring); card.appendChild(top);
  const ul = el('ol', 'me-steplist');
  steps.forEach((x, i) => {
    const li = el('li');
    const it = x.done ? el('div', 'me-step done') : x.href ? el('a', 'me-step') : x.tap ? el('button', 'me-step') : el('div', 'me-step off');
    if (it.tagName === 'A') it.href = x.href;
    if (it.tagName === 'BUTTON') { it.type = 'button'; it.addEventListener('click', x.tap); }
    it.dataset.k = x.k;
    const dot = el('span', 'me-stepdot', x.done ? '' : String(i + 1)); dot.setAttribute('aria-hidden', 'true'); it.appendChild(dot);
    const w = el('span', 'me-stepw'); w.appendChild(el('span', 'ti', T('step.' + x.k))); const sub = el('span', 'sub', x.sub); w.appendChild(sub); it.appendChild(w);
    if (!x.done && (x.href || x.tap)) { const ch = el('span', 'me-chev'); ch.setAttribute('aria-hidden', 'true'); ch.innerHTML = '<svg viewBox="0 0 20 20"><path d="M7.5 4.5 13 10l-5.5 5.5"/></svg>'; it.appendChild(ch); }
    if (x.done) it.setAttribute('aria-label', T('step.' + x.k) + ' ✓');
    if (x.count && !x.done) api.counts().then((c) => { const v = c && c[x.count]; if (v > 0 && sub.isConnected) sub.textContent = T('count.did', { n: fmtN(v) }); });
    li.appendChild(it); ul.appendChild(li);
  });
  card.appendChild(ul); sec.appendChild(card);
  return sec;
}
/* what a full page looks like: a small example that comes alive once it is on the screen (and stays still for reduced motion) */
function previewCard() {
  const sec = el('section', 'me-sec me-prevsec'); const c = el('div', 'me-card me-preview');
  c.setAttribute('role', 'img'); c.setAttribute('aria-label', T('nc.preview') + ' (' + T('nc.example') + ')');
  const top = el('div', 'pv-top'); top.appendChild(el('span', 'pv-h', T('nc.preview'))); top.appendChild(el('span', 'pv-tag', T('nc.example'))); c.appendChild(top);
  const num = el('div', 'pv-num', T('home.number', { n: fmtN(2418) })); c.appendChild(num);
  const row = el('div', 'pv-tiles'); const targets = [];
  [['else', 12], ['hundred', 5], ['altitude', 8]].forEach(([g, v]) => {
    const t = el('div', 'pv-tile'); t.dataset.g = g; const b = el('b'); b.appendChild(el('i', 'me-flame')); const n = el('span', null, fmtN(v)); b.appendChild(n); t.appendChild(b);
    t.appendChild(el('span', null, T('tile.streak'))); row.appendChild(t); targets.push([n, v]);
  });
  c.appendChild(row);
  const fo = el('div', 'pv-row'); fo.appendChild(el('span', 'pv-l', T('home.findout'))); const dots = el('span', 'pv-dots');
  for (let i = 0; i < 9; i++) { const d = el('i'); d.style.setProperty('--k', i); dots.appendChild(d); }
  fo.appendChild(dots); c.appendChild(fo);
  const ci = el('div', 'pv-row'); ci.appendChild(el('span', 'pv-l', T('home.checkin'))); const sc = el('span', 'pv-ci'); sc.append('64 → ', el('b', null, '71')); ci.appendChild(sc); c.appendChild(ci);
  sec.appendChild(c);
  const go = () => { c.classList.add('live'); countTo(num, 2418, (v) => { num.textContent = T('home.number', { n: fmtN(v) }); }); targets.forEach(([n, v]) => countTo(n, v, (x) => { n.textContent = fmtN(x); })); };
  if (window.IntersectionObserver && !reduced()) { const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); go(); } }, { threshold: 0.3 }); io.observe(c); }
  else c.classList.add('live');
  return sec;
}
/* someone who has done something here: a game, a find-out, a check-in, or something made (24 Dec 2026: a teacher who only makes games). It is what
   the number and the code need; assets/js/logicer.js played() has the same list. */
function did(s) {
  const per = Array.isArray(s.per) ? s.per : [];
  return per.some((p) => p.played > 0) || (s.findouts || {}).done > 0 || (s.checkin || {}).times > 0 || (Array.isArray(s.mine) && s.mine.length > 0) || api.madeInStudio();
}
function canCode(s) { return !!(s && (s.logicer || did(s))); }
function isFresh(s) { return !s.logicer && !S.code && !did(s); }

function homeScreen() {
  const s = S.stats; if (!s) return failScreen();
  const root = screen(); root.classList.add('me-home'); let n = 0;
  const add = (node) => { if (!S.quiet && !(HEAD && HEAD.node === node)) node.classList.add('me-rise'); node.style.setProperty('--i', Math.min(n++, 7)); root.appendChild(node); return node; };
  let head = el('div', 'me-head');
  if (s.logicer) head = numberHead(s);
  else {
    HEAD = null;
    if (isFresh(s)) {
      const h1 = el('h1', 'me-title sr-only', T('app.name')); h1.tabIndex = -1; head.appendChild(h1);      // the big words are the number that waits, right under it
    } else {
      /* no number (the counts were left out, or the server did not answer): the name alone. "Finish a game to be a Logicer." is for a code with
         nothing done yet */
      const h1 = el('h1', 'me-title nt-h', T('app.name')); h1.tabIndex = -1; head.appendChild(h1);
      if (!did(s)) {
        head.appendChild(el('p', 'me-lede', T('home.none')));
        const row = el('div', 'me-btns'); const a = el('a', 'btn solid', T('act.play')); a.href = '../'; row.appendChild(a); head.appendChild(row);
      }
    }
  }
  head.classList.add('full'); add(head);
  if (S.flash) { const w = el('div', 'full me-flashbox'), f = el('p', 'me-flash', S.flash); f.setAttribute('role', 'status'); w.appendChild(f); add(w); announce(S.flash); S.flash = ''; }
  const fresh = isFresh(s);
  if (fresh) add(heroCard(s));

  const card = api.cardOpen(s);
  if (card) {
    /* C's card: { kind: 'year'|'month', y, ym: '2026-12'|null, query: '?y=2026'|'?m=2026-12' } (me/year/open.js); older shapes ({ y } / { month }) still read */
    const month = card.kind === 'year' ? '' : (card.ym || card.month || card.m || ''), y = card.y || card.year || 2026;
    const query = typeof card.query === 'string' && /^\?(y=\d{4}|m=\d{4}-\d{2})$/.test(card.query) ? card.query : (month ? '?m=' + month : '?y=' + y);
    const label = typeof card.label === 'string' && card.label ? card.label : month ? T('year.m', { month: monthName(month) }) : T('year.y', { y });
    const href = safeHref(card.href) || ('year/' + query);
    const a = el('a', 'btn solid block', label); a.href = href; a.id = 'me-year'; const w = el('div', 'me-sec full me-yearbox'); w.appendChild(a); add(w);
  }

  const steps = stepsCard(s);
  if (steps) add(steps);
  if (fresh) add(previewCard());
  const per = Array.isArray(s.per) ? s.per : [];
  const daily = per.filter((p) => !WORDS.includes(p.id)), words = per.filter((p) => WORDS.includes(p.id));
  if (daily.length) { const sec = section(T('home.daily')); sec.classList.add('full'); sec.appendChild(strip(daily)); add(sec); }
  if (words.length) { const sec = section(T('home.words')); sec.classList.add('full'); sec.appendChild(strip(words)); add(sec); }
  if (s.story && (s.story.chapters > 0 || s.story.votes > 0)) add(storyCard(s.story));
  if (s.findouts && s.findouts.done > 0) add(findoutCard(s.findouts));
  if (s.checkin && (s.checkin.times > 0 || s.checkin.last)) add(checkinCard(s.checkin));
  const rooms = api.friendRooms();
  const plain = (Array.isArray(s.mine) ? s.mine : []).filter((x) => x.kind !== 'studio'), studio = studioOf(s);
  if (plain.length || rooms.length) add(mineCard(plain, rooms));
  if (s.maker || studio.length) add(studioMadeCard(s.maker, studio));
  if (Array.isArray(s.others) && s.others.length) add(studioOthersCard(s.others));
  const pl = S.play;
  if ((pl && (playList(pl).length || playStreak(pl.streak))) || listsOf(S.lists).length) add(playCard(pl || {}, listsOf(S.lists)));

  if (S.code) { add(codeCard(S.code)); add(loseCard()); }
  else if (canCode(s)) add(getCard());
  if (!S.code) {
    const low = el('div', 'me-sec me-nocode');
    const row = el('div', 'me-btns'); row.style.marginTop = '0'; row.appendChild(button('tint block', T('have.h'), () => nav('have')));
    low.appendChild(row);
    const u = el('div'); u.appendChild(link(T('have.number'), () => nav('number'))); low.appendChild(u);
    add(low);
  }
  setTimeout(paintArt, 0);
  if (S.code) {
    /* 8 Nov 2026 (Khayyam: "these are important buttons ... they look cheap and unimportant"): Exit and Use another code are two
       tiles with an icon, as weighty as the cards above them; Delete everything is a quiet outlined pill of its own, set apart */
    const low = el('div', 'me-leave full');
    const pair = el('div', 'me-leave-pair');
    pair.appendChild(leaveTile(LEAVE_ICON.exit, T('out.link'), () => openExit(false)));
    pair.appendChild(leaveTile(LEAVE_ICON.swap, T('out.other'), () => openExit(true)));
    low.appendChild(pair);
    const del = el('button', 'me-leave-del'); del.type = 'button';
    del.innerHTML = LEAVE_ICON.trash; del.appendChild(el('span', null, T('del.link'))); del.addEventListener('click', openDelete);
    low.appendChild(del);
    add(low);
  }
  return root;
}

/* Get your code */
function getScreen() {
  const root = screen(true); const h1 = el('h1', 'me-title', T('code.get')); h1.tabIndex = -1; root.appendChild(h1);
  root.appendChild(el('p', 'me-lede', T('get.lede')));
  const box = el('div', 'me-sec me-grow'); root.appendChild(box);
  const msg = msgLine(); let code = null; let busy = false;
  const codeEl = el('p', 'me-code big'); codeEl.setAttribute('aria-live', 'polite'); codeEl.style.minHeight = '2.4em'; box.appendChild(codeEl);
  const row = el('div', 'me-btns'); const bar = act(msg, row); box.appendChild(bar);
  async function drawOne() {
    try { code = await api.draw(LANG); } catch (e) { code = null; setMsg(msg, T('err.generic'), 'bad'); return false; }
    const t = codeText(code, true); codeEl.replaceChildren(...t.childNodes); codeEl.dataset.code = code;
    codeEl.classList.remove('fresh'); void codeEl.offsetWidth; if (!reduced()) codeEl.classList.add('fresh');
    return true;
  }
  const another = button('ghost', T('get.another'), async () => { if (busy) return; setMsg(msg, ''); await drawOne(); });
  const keep = button('solid', T('act.keep'), async () => {
    if (busy || !code) return; busy = true; keep.disabled = another.disabled = true; setMsg(msg, '');
    const r = await api.keep(code, LANG);
    busy = false;
    if (r.ok) {
      if (r.code && r.code !== code) { code = r.code; const t = codeText(code, true); codeEl.replaceChildren(...t.childNodes); codeEl.dataset.code = code; }   // a taken one was drawn again: the page shows the one kept
      kept(); return;
    }
    keep.disabled = another.disabled = false;
    if (r.reason === 'exists') { existing(); return; }
    setMsg(msg, failText(r), 'bad');
  });
  row.append(another, keep);
  function kept() {
    S.code = code; S.counted = true; announce(T('act.kept'));
    h1.textContent = T('code.h'); root.querySelector('.me-lede').textContent = T('code.line');
    bar.remove(); codeEl.classList.remove('fresh');
    const flash = el('p', 'me-flash', T('act.kept')); flash.setAttribute('role', 'status'); box.insertBefore(flash, codeEl); flash.style.marginBottom = '12px';
    box.appendChild(codeTools(code));
    const back = el('div', 'me-act'); back.appendChild(button('solid block', T('nav.back'), () => { refresh().then(() => nav('')); })); box.appendChild(back);
  }
  function existing() {
    setMsg(msg, T('get.exists'), 'bad'); row.replaceChildren(button('solid', T('have.h'), () => nav('have')), button('ghost', T('num.h'), () => nav('number')));
  }
  drawOne();
  return root;
}

/* after any door opened the page: the games' keys are filled by A's apply(), the code is kept here too */
async function welcome() { S.doorsNow = null; S.flash = T('have.ok'); S.counted = false; await refresh(); nav(''); return true; }
async function enter(record, code, msg) {
  const r = await api.adopt(code, record);
  if (!r.ok) { if (msg) setMsg(msg, failText(r), 'bad'); return false; }
  return welcome();
}

/* Have a code? */
function haveScreen(arg) {
  const root = screen(true); const h1 = el('h1', 'me-title', T('have.h')); h1.tabIndex = -1; root.appendChild(h1);
  const form = el('form', 'me-form me-grow'); form.noValidate = true; root.appendChild(form);
  const f = el('div', 'me-field'); const inp = el('input', 'me-input mono'); inp.type = 'text'; inp.id = 'me-code-in'; inp.placeholder = T('have.ph'); inp.setAttribute('aria-label', T('have.h'));
  inp.autocapitalize = 'none'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('autocorrect', 'off'); inp.inputMode = 'text'; inp.enterKeyHint = 'go';
  const pre = String(arg || '').toLowerCase(); if (CODE_RE.test(pre)) inp.value = pre;        // from a QR: filled in, never entered for them
  if (pre) { try { history.replaceState(null, '', location.pathname + location.search + '#have'); } catch (e) { /* the code stays in the address */ } }   // and out of the browser's history
  f.appendChild(inp); form.appendChild(f);
  const msg = msgLine();
  const go = button('solid block', T('act.enter')); go.type = 'submit';
  async function submit(e) {
    e.preventDefault(); if (go.disabled) return;
    const code = inp.value.trim().toLowerCase().replace(/[\s_]+/g, '-');
    if (!CODE_RE.test(code)) { setMsg(msg, T('have.nf'), 'bad'); return; }
    go.disabled = true; setMsg(msg, '');
    const r = await api.restore(code);          // A's restore already writes the record into the games' keys and keeps the code
    if (!r.ok) { go.disabled = false; setMsg(msg, r.reason === 'none' ? T('have.nf') : failText(r), 'bad'); return; }
    await welcome();
  }
  form.addEventListener('submit', submit);
  const more = el('div', 'me-low'); more.style.marginTop = '6px';
  more.appendChild(link(T('have.number'), () => nav('number'), 'strong'));
  if (S.openKind) {
    const b = button('tint', T(S.openKind === 'face' ? 'have.face' : 'have.finger'), async () => {
      b.disabled = true; setMsg(msg, '');
      const r = await api.passkeyLogin();
      if (!r.ok) { b.disabled = false; if (r.reason !== 'cancel') setMsg(msg, r.reason === 'none' ? T('have.nf') : failText(r), 'bad'); return; }
      if (!(await enter(r.record, r.code, msg))) b.disabled = false;
    });
    b.style.marginTop = '6px'; more.appendChild(b);
    api.passkeyPrepareLogin();
    /* the phone's keyboard offers the kept one over the box; picking it comes back here */
    inp.autocomplete = 'username webauthn';
    api.passkeyAutofill(inp).then((r) => { if (r && root.isConnected) enter(r.record, r.code, msg); });
  }
  form.appendChild(more); form.appendChild(act(msg, go));
  root.focusAfter = inp;
  return root;
}

/* Use your Logicer number */
function numberScreen() {
  const root = screen(true); const h1 = el('h1', 'me-title', T('num.h')); h1.tabIndex = -1; root.appendChild(h1);
  const form = el('form', 'me-form me-grow'); form.noValidate = true; root.appendChild(form);
  const f = el('div', 'me-field'); const lb = el('label', null, T('num.field')); lb.htmlFor = 'me-num-in';
  const inp = el('input', 'me-input'); inp.id = 'me-num-in'; inp.type = 'text'; inp.inputMode = 'numeric'; inp.autocomplete = 'off'; inp.enterKeyHint = 'go'; inp.pattern = '[0-9]*';
  f.append(lb, inp); form.appendChild(f);
  const fields = el('div', 'me-form'); fields.style.marginTop = '0'; form.appendChild(fields);
  const msg = msgLine();
  const go = button('solid block', T('act.enter')); go.type = 'submit'; form.appendChild(act(msg, go));
  const st = { which: null, mode: 'pw', n: 0, answers: {} };
  const digits = () => String(inp.value || '').replace(/\D/g, '').slice(0, 9);
  inp.addEventListener('input', () => { if (st.which) { st.which = null; fields.replaceChildren(); setMsg(msg, ''); } });
  function build() {
    fields.replaceChildren(); const w = st.which;
    if (w.pw && w.rq) {
      const seg = el('div', 'me-seg'); const a = el('button', null, T('num.pw')), b = el('button', null, T('num.rq')); a.type = b.type = 'button';
      const paint = () => { a.setAttribute('aria-pressed', String(st.mode === 'pw')); b.setAttribute('aria-pressed', String(st.mode === 'rq')); };
      a.addEventListener('click', () => { st.mode = 'pw'; paint(); body(); }); b.addEventListener('click', () => { st.mode = 'rq'; paint(); body(); });
      paint(); seg.append(a, b); fields.appendChild(seg);
    } else st.mode = w.pw ? 'pw' : 'rq';
    const bodyBox = el('div', 'me-form'); bodyBox.style.marginTop = '0'; fields.appendChild(bodyBox);
    function body() {
      bodyBox.replaceChildren();
      if (st.mode === 'pw') {
        const d = el('div', 'me-field'); const l = el('label', null, T('num.pw')); l.htmlFor = 'me-pw-in';
        const i = el('input', 'me-input'); i.id = 'me-pw-in'; i.type = 'password'; i.autocomplete = 'current-password'; i.enterKeyHint = 'go';
        d.append(l, i); bodyBox.appendChild(d); st.pwInput = i;
      } else {
        st.qInputs = [];
        (st.which.rq || []).forEach((id) => {
          const d = el('div', 'me-field'); const l = el('label', null, T('rq.q.' + id)); const i = el('input', 'me-input'); i.type = 'text'; i.id = 'me-q-' + id;
          l.htmlFor = i.id; i.autocomplete = 'off'; i.autocapitalize = 'none'; i.setAttribute('autocorrect', 'off'); i.spellcheck = false; i.enterKeyHint = 'go'; d.append(l, i); bodyBox.appendChild(d); st.qInputs.push([id, i]);
        });
      }
    }
    body();
    const first = fields.querySelector('input'); if (first) first.focus();
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (go.disabled) return;
    const n = digits(); if (!n) { setMsg(msg, T('num.fail'), 'bad'); return; }
    go.disabled = true; setMsg(msg, '');
    if (!st.which) {
      const r = await api.which(+n); go.disabled = false;
      if (!r.ok) { setMsg(msg, r.reason === 'none' ? T('num.none') : failText(r), 'bad'); return; }
      if (!r.pw && !r.rq) { setMsg(msg, T('num.none'), 'bad'); return; }
      st.which = r; st.n = +n; build(); return;
    }
    let r;
    if (st.mode === 'pw') { const v = st.pwInput ? st.pwInput.value : ''; if (!v) { go.disabled = false; setMsg(msg, T('num.fail'), 'bad'); return; } r = await api.openWithPassword(st.n, v); }
    else {
      const list = (st.qInputs || []).map(([id, i]) => ({ id, answer: i.value }));
      if (list.some((x) => !api.normalizeAnswer(x.answer))) { go.disabled = false; setMsg(msg, T('num.fail'), 'bad'); return; }
      r = await api.openWithQuestions(st.n, list);
    }
    if (!r.ok) {
      go.disabled = false;
      if (r.reason === 'net' || r.reason === 'brake') setMsg(msg, failText(r), 'bad');
      else setMsg(msg, T('num.fail') + (typeof r.left === 'number' ? ' ' + T('num.left', { n: fmtN(r.left) }) : ''), 'bad');
      return;
    }
    if (!(await enter(r.record, r.code, msg))) go.disabled = false;
  });
  root.focusAfter = inp;
  return root;
}

/* Set a password */
function pwScreen() {
  const root = screen(true); const h1 = el('h1', 'me-title', T('pw.h')); h1.tabIndex = -1; root.appendChild(h1);
  const form = el('form', 'me-form me-grow'); form.noValidate = true; root.appendChild(form);
  const wrap = el('div', 'me-pw'); const inp = el('input', 'me-input'); inp.type = 'password'; inp.id = 'me-pw-new'; inp.autocomplete = 'new-password'; inp.enterKeyHint = 'go'; inp.setAttribute('aria-label', T('pw.h'));
  const show = link(T('pw.show'), () => { const s = inp.type === 'password'; inp.type = s ? 'text' : 'password'; show.textContent = T(s ? 'pw.hide' : 'pw.show'); show.setAttribute('aria-pressed', String(s)); }, 'strong');
  wrap.append(inp, show); form.appendChild(wrap);
  const msg = msgLine(); msg.textContent = T('pw.rule');
  const go = button('solid block', T('act.keep')); go.type = 'submit'; form.appendChild(act(msg, go));
  inp.addEventListener('input', () => setMsg(msg, T('pw.rule')));
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (go.disabled) return;
    const v = inp.value; if (v.length < 8) { setMsg(msg, T('pw.short'), 'bad'); return; }
    go.disabled = true;
    const r = await api.setPassword(S.code, v);
    if (!r.ok) { go.disabled = false; setMsg(msg, r.reason === 'common' ? T('pw.common') : r.reason === 'short' ? T('pw.short') : failText(r), 'bad'); return; }
    doorsAre(r); S.flash = T('act.kept'); nav('');
  });
  root.focusAfter = inp;
  return root;
}

/* Set 3 questions */
function rqScreen() {
  const root = screen(true); const h1 = el('h1', 'me-title', T('rq.h')); h1.tabIndex = -1; root.appendChild(h1);
  root.appendChild(el('p', 'me-lede', T('rq.pick')));
  const form = el('form', 'me-form me-grow'); form.noValidate = true; root.appendChild(form);
  const list = el('div', 'me-qs'); form.appendChild(list);
  const picked = []; const inputs = {};
  const msg = msgLine(); const go = button('solid block', T('act.keep')); go.type = 'submit'; go.disabled = true;
  function ready() { go.disabled = !(picked.length === 3 && picked.every((id) => api.normalizeAnswer(inputs[id].value))); }
  QIDS.forEach((id) => {
    const item = el('div', 'me-qi'); const b = el('button', 'me-q'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.appendChild(el('span', null, T('rq.q.' + id)));
    let ans = null;
    b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') === 'true';
      if (on) { picked.splice(picked.indexOf(id), 1); b.setAttribute('aria-pressed', 'false'); if (ans) { ans.remove(); ans = null; } delete inputs[id]; setMsg(msg, ''); ready(); return; }
      if (picked.length >= 3) { setMsg(msg, T('rq.max'), 'bad'); return; }
      picked.push(id); b.setAttribute('aria-pressed', 'true'); setMsg(msg, '');
      ans = el('input', 'me-input me-answer'); ans.type = 'text'; ans.id = 'me-ans-' + id; ans.setAttribute('aria-label', T('rq.q.' + id) + ' — ' + T('rq.answer')); ans.placeholder = T('rq.answer');
      ans.autocomplete = 'off'; ans.autocapitalize = 'none'; ans.setAttribute('autocorrect', 'off'); ans.spellcheck = false; ans.enterKeyHint = 'go';
      ans.addEventListener('input', ready); inputs[id] = ans; item.appendChild(ans); ans.focus({ preventScroll: false }); ready();
    });
    item.appendChild(b); list.appendChild(item);
  });
  form.appendChild(el('p', 'me-note', T('rq.line'))); form.appendChild(act(msg, go));
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (go.disabled) return; go.disabled = true;
    const answers = picked.slice().sort((a, b) => a - b).map((id) => ({ id, answer: inputs[id].value }));
    const r = await api.setQuestions(S.code, answers);
    if (!r.ok) { go.disabled = false; setMsg(msg, failText(r), 'bad'); return; }
    doorsAre(r); S.flash = T('act.kept'); nav('');
  });
  return root;
}

/* ---------- routing ---------- */
const DEPTH = { '': 0, get: 1, have: 1, number: 2, pw: 1, rq: 1 };
let current = null;
function parse() {
  const m = /^#?([a-z]*)(?:=(.*))?$/i.exec(location.hash || '');
  let arg = '';
  try { arg = m && m[2] ? decodeURIComponent(m[2]) : ''; } catch (e) { arg = ''; }   // a broken %-escape is no argument, not an error screen
  return { name: m ? m[1].toLowerCase() : '', arg };
}
function nav(name) { if (parse().name === name && (name !== 'have' || !parse().arg)) render(false, true); else location.hash = name ? '#' + name : '#'; }
function guard(name) {
  if (!(name in DEPTH)) return '';
  if (name === 'get' && (S.code || !canCode(S.stats))) return '';
  if ((name === 'have' || name === 'number') && S.code) return '';     // another code only after Exit: two people's games never mix
  if ((name === 'pw' || name === 'rq') && !S.code) return '';
  return name;
}
function show(node, name, same) {
  const main = $('#me'); const old = main.firstElementChild;
  const dir = current === null || same ? '' : (DEPTH[name] >= DEPTH[current] ? 'fwd' : 'back');
  let ghost = null;
  if (old && dir && !reduced()) {
    ghost = old.cloneNode(true); ghost.className = 'me-ghost' + (dir === 'back' ? ' back' : ''); ghost.setAttribute('aria-hidden', 'true'); ghost.inert = true;
    ghost.querySelectorAll('*').forEach((n) => { n.style.animation = 'none'; n.removeAttribute('id'); });
  }
  if (dir) node.classList.add(dir);
  main.replaceChildren(node); if (ghost) { main.appendChild(ghost); setTimeout(() => ghost.remove(), 450); }
  current = name;
  document.body.classList.toggle('me-wide', name === '');
  wallNow(name === '');
  if (!S.quiet) {        // a quiet draw (new numbers arrived while the page is open) leaves the focus and the scroll where they are
    const target = node.focusAfter || node.querySelector('h1');
    if (target) { if (target.tagName === 'H1') target.tabIndex = -1; try { target.focus({ preventScroll: true }); } catch (e) { /* no focus */ } }
    window.scrollTo(0, 0);
  }
  document.title = name === 'pw' ? T('pw.h') + ' | ' + T('app.name') : name === 'rq' ? T('rq.h') + ' | ' + T('app.name') : name === 'have' ? T('have.h') + ' | ' + T('app.name')
    : name === 'number' ? T('num.h') + ' | ' + T('app.name') : name === 'get' ? T('code.get') + ' | ' + T('app.name') : T('app.title');
}
function render(first, same) {
  const { name, arg } = parse(); const n = guard(name);
  if (current === 'have') api.passkeyStopAutofill();
  const node = n === 'get' ? getScreen() : n === 'have' ? haveScreen(arg) : n === 'number' ? numberScreen() : n === 'pw' ? pwScreen() : n === 'rq' ? rqScreen() : homeScreen();
  show(node, n, !!same && current === n);
}

/* ---------- the page's frame ---------- */
function chrome() {
  const nc = $('#me-namechip'); if (nc) { nc.textContent = T('app.name'); nc.setAttribute('aria-current', 'page'); }
  const lc = $('#me-langchip'); if (lc) { lc.classList.add('lg-chip'); lc.textContent = ''; lc.append(flagPic(LANG), el('span', 'lg-code', ' ' + LANG.toUpperCase())); lc.setAttribute('aria-label', T('lang.switch')); lc.hidden = false; if (!lc.dataset.on) { lc.dataset.on = '1'; lc.addEventListener('click', openLang); } }
  const f = $('#me-foot'); if (f) f.textContent = T('foot.line');
  document.documentElement.lang = LANG;
}
async function refresh() {
  try { S.stats = api.stats({}); } catch (e) { S.stats = null; }
  S.play = api.play();
  S.lists = api.lists();
  S.code = api.getCode();
  if (!S.code) S.doorsNow = null;
  if (S.stats && S.doorsNow) S.stats.doors = Object.assign({}, S.stats.doors, S.doorsNow);
}

/* The page shows this browser's own copy of the record. Games played on another phone arrive only with a pull, so the page pulls
   when it opens and when the person comes back to the tab, and draws the home screen again (quietly) only if the numbers changed. */
let pulling = null, pulledAt = 0, storageT = null;
function pull(force) {
  if (!S.code || pulling) return pulling;
  if (!force && Date.now() - pulledAt < 20000) return null;
  pulling = api.sync().then(async (r) => {
    pulledAt = Date.now();
    if (!r || !r.ok) return;
    const before = drawn();
    await refresh();
    if (current === '' && drawn() !== before) { S.quiet = true; try { render(false, true); } finally { S.quiet = false; } }
  }).catch(() => { /* the next pull does it */ }).then(() => { pulling = null; });
  return pulling;
}

async function boot() {
  await initWords(); chrome();
  S.kind = await api.passkeyKind(); S.openKind = api.passkeyOpenKind();
  await refresh();
  window.addEventListener('hashchange', () => render(false, false));
  render(true, false);
  document.documentElement.dataset.ready = '1';
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pull(false); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) pull(true); });
  setInterval(() => { if (document.visibilityState === 'visible' && current === '') pull(false); }, 30000);   // the page stays open: the other phones keep coming in
  /* a game played in another tab of this browser: its own page syncs it; this one only draws again */
  window.addEventListener('storage', (e) => {
    if (!e.key || !/^(turnsout:v1|altitude:v1|lookalike:v1|passport:v1|story:v1|lg\.|logicers-)/.test(e.key) || current !== '') return;
    clearTimeout(storageT); storageT = setTimeout(async () => { const before = drawn(); await refresh(); if (drawn() !== before) { S.quiet = true; try { render(false, true); } finally { S.quiet = false; } } }, 400);
  });
  Promise.resolve(pull(true)).then(takeNumber);        // the other phones first: they may bring the number with them
}
/* the number, for someone who has done something and has none yet; the page then draws again, quietly, and counts up to it */
async function takeNumber() {
  if (!S.stats || S.stats.logicer || !did(S.stats) || !(await api.takeNumber())) return;
  await refresh();
  if (current === '') { S.quiet = true; try { render(false, true); } finally { S.quiet = false; } }
}
boot().catch((e) => { try { const m = $('#me'); if (m) m.replaceChildren(failScreen()); } catch (x) { /* nothing more to do */ } if (window.console) console.warn('My Logicers:', e); document.documentElement.dataset.ready = 'err'; });
