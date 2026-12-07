/* My Logicers, 7 Dec 2026: Play Logicers' Lists in My Logicers (claude/play-lists-6dec.md, chat Mine).
   node me/tests/lists.test.mjs      (ME_REAL=<folder with the real me-stats.js, me.js, me-passkey.js>, default assets/js of this site)
   What it proves, with the real me.js and the real bridge (portal/bridge.html) in a frame of a stand-in of Play's page on another
   address of this computer (127.0.0.1 on another port: another origin, the same site, as play.logicers.com is to logicers.com):
     - the bridge says nothing of lists without a code and writes nothing; with a code it merges what Play sends into
       "logicers-play:lists" and My Logicers syncs it; Yours goes on working beside it;
     - the keys, the codes, the members' tokens and the names of the lists travel in the locked box only: not one of them in the
       open record; the record stays under its cap with 60 lists of each kind and 200 saved games, and the lists survive it;
     - a second phone gets them with the code (so a list made on one is edited on the other); a list deleted or left there is gone on
       the first, and an old copy of Play cannot bring it back; Exit takes the key off the phone;
     - My Logicers shows the row "Lists" in the part "Play Logicers" (a list made here opens with its edit link, a joined one plain),
       in six languages, at 320 px, light and dark, with no sideways scroll; a phone with lists and no saved game shows it too. */
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
process.env.ME_REAL = process.env.ME_REAL || path.resolve(HERE, '../../assets/js');
const { start } = await import('./server.mjs');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const M = require(path.join(process.env.ME_REAL, 'me-stats.js'));
const SHOTS = process.env.ME_SHOTS || '/tmp/me-shots';
fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0; const fails = [];
function check(name, ok, detail) { if (ok) { pass++; console.log('  ok  ', name); } else { fails.push(name + (detail !== undefined ? ' — ' + JSON.stringify(detail) : '')); console.log('  FAIL', name, detail !== undefined ? JSON.stringify(detail).slice(0, 400) : ''); } }

/* ---------------------------------------------------------------- the words */
console.log('the words');
const LANGS = ['en', 'es', 'fr', 'it', 'pt', 'tr'], WORDS = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(fs.readFileSync(path.resolve(HERE, '../lang/' + l + '.json'), 'utf8'))]));
const LISTS_WORD = { en: 'Lists', es: 'Listas', fr: 'Listes', it: 'Liste', pt: 'Listas', tr: 'Listeler' };
check('play.lists is in all six languages: the word Play has for Lists', LANGS.every((l) => WORDS[l]['play.lists'] === LISTS_WORD[l]), LANGS.map((l) => WORDS[l]['play.lists']));
check('the six files have the same keys, in the same order', LANGS.every((l) => Object.keys(WORDS[l]).join() === Object.keys(WORDS.en).join()));

/* ---------------------------------------------------------------- fixtures */
let seed = 4242;
const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >>> 8) % n; };
const ALPHA = '23456789abcdefghjkmnpqrstvwxyz', KEYCH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
const pick = (set, n) => Array.from({ length: n }, () => set[rnd(set.length)]).join('');
const code = () => pick(ALPHA, 10), key = () => pick(KEYCH, 32), mid = () => pick(ALPHA, 8);
const T = Date.now();
const mad = (name, back) => ({ code: code(), k: key(), n: name, t: T - back });
const joi = (name, who, back) => ({ code: code(), tok: key(), id: mid(), name: who, n: name, t: T - back });
const REC = (made, joined, off) => ({ v: 1, made: Object.fromEntries((made || []).map((x) => [x.code, { k: x.k, n: x.n, t: x.t }])),
  joined: Object.fromEntries((joined || []).map((x) => [x.code, { tok: x.tok, id: x.id, name: x.name, n: x.n, t: x.t }])), off: Object.assign({ made: {}, joined: {} }, off || {}) });
const M1 = mad('Week 3 words', 3000), M2 = mad('Quiz club', 2000), J1 = joi('Monday class', 'Ann', 1000);
const RECORD = REC([M1, M2], [J1]);
const SECRETS = [M1.code, M1.k, M2.code, M2.k, J1.code, J1.tok, J1.id, 'Week 3 words', 'Quiz club', 'Monday class'];

/* ---------------------------------------------------------------- the servers: the site with the fake My Logicers Worker, and Play's stand-in */
const srv = await start(4185, { real: true });
const SITE = srv.url;                                   // http://127.0.0.1:4185: "logicers.com"
const BRIDGE = SITE + '/portal/bridge.html';
const PLAY_PAGE = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Play stand-in</title></head><body><p>Play</p>
<script>
  window.ask = (op, data) => new Promise((resolve) => {
    const id = 'q' + Math.random().toString(36).slice(2, 10);
    const on = (e) => { if (e.data && e.data.lg === 'play' && e.data.id === id) { window.removeEventListener('message', on); resolve(e.data); } };
    window.addEventListener('message', on);
    setTimeout(() => resolve(null), 9000);
    document.getElementById('br').contentWindow.postMessage({ lg: 'play', op, id, data: data || null }, '*');
  });
  window.ready = new Promise((r) => window.addEventListener('message', (e) => { if (e.data && e.data.lg === 'play' && e.data.op === 'ready') r(e.origin); }));
</script><iframe id="br" src="${BRIDGE}" hidden></iframe></body></html>`;
const play = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(PLAY_PAGE); });
await new Promise((r) => play.listen(4184, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.ME_CHROME || '/usr/bin/google-chrome' });

const two = (n) => (n < 10 ? '0' : '') + n;
const ymd = (back) => { const d = new Date(Date.now() - back * 864e5); return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };
async function phone(o = {}) {
  const viewport = o.viewport || { width: 390, height: 780 };
  const ctx = await browser.newContext({ viewport, isMobile: viewport.width < 600, hasTouch: viewport.width < 600, locale: 'en-GB', timezoneId: 'Europe/Rome', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript((c) => {
    window.LOGICERS_ME_API = '/__me';
    if (location.port !== '4185' || localStorage.getItem('lg.test.seeded')) return;
    localStorage.setItem('lg.test.seeded', '1');
    if (c.lang && c.lang !== 'en') localStorage.setItem('lg.findout.lang', c.lang);
    if (c.logicer) localStorage.setItem('turnsout:v1', JSON.stringify({ games: {}, world: { logicer: { n: c.logicer, d: '20261003' } } }));
    if (c.play) localStorage.setItem('logicers-play:mine', JSON.stringify(c.play));
    if (c.lists) localStorage.setItem('logicers-play:lists', JSON.stringify(c.lists));
    if (c.code) localStorage.setItem('lg.me.v1', JSON.stringify({ v: 1, code: c.code, lang: 'en', at: Date.now(), last: 0 }));
  }, { lang: o.lang, logicer: o.logicer, play: o.play, lists: o.lists, code: o.code });
  const page = await ctx.newPage(); const errors = [], warns = [];
  page.on('pageerror', (e) => errors.push('pageerror ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console ' + m.text()); if (m.type() === 'warning' && /no words for/.test(m.text())) warns.push(m.text()); });
  return { ctx, page, errors, warns };
}
async function openMe(p, hash = '') { await p.page.goto(SITE + '/me/' + (hash ? '#' + hash : '')); await p.page.waitForFunction(() => document.documentElement.dataset.ready); await p.page.waitForTimeout(1200); }
async function openPlay(p) { await p.page.goto('http://127.0.0.1:4184/'); return p.page.evaluate(() => Promise.race([window.ready, new Promise((r) => setTimeout(() => r(null), 6000))])); }
const ask = (p, op, data) => p.page.evaluate(([o, d]) => window.ask(o, d), [op, data]);
const siteKey = async (p, k) => { const f = p.page.frames().find((x) => x.url().startsWith(BRIDGE)); return f ? f.evaluate((key) => JSON.parse(localStorage.getItem(key) || 'null'), k) : 'no frame'; };
const recOf = (c) => srv.worker.db.get(c) && srv.worker.db.get(c).record;
const shot = (p, n) => p.page.screenshot({ path: path.join(SHOTS, 'lists-' + n + '.png'), fullPage: true });
const keep = async (p) => {                                // the phone keeps a code, as the person does on My Logicers
  await openMe(p);
  await p.page.getByRole('button', { name: 'Get your code' }).click(); await p.page.waitForTimeout(600);
  await p.page.getByRole('button', { name: 'Keep', exact: true }).click(); await p.page.waitForTimeout(1800);
  return p.page.evaluate(() => JSON.parse(localStorage.getItem('lg.me.v1') || '{}').code || null);
};
const row = (p) => p.page.locator('.me-play .me-ltile');

/* ---------------------------------------------------------------- the bridge without a code */
console.log('the bridge: a phone with no code');
const A = await phone({ logicer: 2185 });
check('the bridge is ready', (await openPlay(A)) === SITE);
let r = await ask(A, 'hello');
check('hello: no code, no lists said', r && r.ok && r.code === false && r.lists === undefined, r);
r = await ask(A, 'put', { lists: RECORD });
check('put of lists without a code: nothing is written', r && r.ok && r.kept === false && (await siteKey(A, 'logicers-play:lists')) === null, r);

/* ---------------------------------------------------------------- A keeps a code; Play sends its lists */
console.log('A keeps a code; Play\'s lists go to My Logicers');
const codeA = await keep(A);
check('A keeps a code', /^[a-z]+-[a-z]+-[a-z]+-[1-9]\d$/.test(codeA || ''), codeA);
check('My Logicers shows no Play part yet', (await A.page.locator('.me-play').count()) === 0);
await openPlay(A);
r = await ask(A, 'hello');
check('hello: a code, no lists kept yet (null), Yours as before', r && r.code === true && r.lists === null && r.play === null, r);
r = await ask(A, 'put', { lists: RECORD });
check('put with a code: kept, merged, both kinds and the names', r && r.kept === true && Object.keys(r.lists.made).length === 2 && Object.keys(r.lists.joined).length === 1 && r.lists.made[M1.code].n === 'Week 3 words' && r.play === undefined, r);
check('the key on this phone is the merged copy', JSON.stringify(await siteKey(A, 'logicers-play:lists')) === JSON.stringify(r.lists));
r = await ask(A, 'put', { play: { star: ['x1'], t: { x1: T }, g: { x1: ['es', 'game-x1', 'Game x1', ''] } }, lists: RECORD });
check('Yours and lists in one put: both kept, each its own key', r && r.kept && r.play.star.join() === 'x1' && Object.keys(r.lists.made).length === 2 && (await siteKey(A, 'logicers-play:mine')).star.join() === 'x1');
r = await ask(A, 'put', { lists: { not: 'a record' } });
check('a put of rubbish changes nothing kept', r && r.kept === true && Object.keys(r.lists.made).length === 2 && Object.keys(r.lists.joined).length === 1, r);
await A.page.waitForTimeout(2500);                      // the storage watcher syncs about a second later
const rec = recOf(codeA), open = JSON.stringify(rec).replace(/"box":\{[^}]*\}/, ''), boxText = JSON.stringify(rec.box);
check('the server has a box', !!(rec && rec.box && rec.box.data));
check('not one code, key, member token, member id or list name in the open record', SECRETS.every((s) => !open.includes(s)) && !/logicers-play|"lists"|"made"|"joined"/.test(open), open.slice(0, 300));
check('nor in the box as plain text', SECRETS.every((s) => !boxText.includes(s)));

/* ---------------------------------------------------------------- B: the code brings them */
console.log('phone B: the code brings the lists, and the keys');
const B = await phone({});
await openMe(B, 'have');
await B.page.fill('input', codeA); await B.page.keyboard.press('Enter'); await B.page.waitForTimeout(2500);
await openMe(B); await B.page.waitForTimeout(1500);
const kb = await B.page.evaluate(() => JSON.parse(localStorage.getItem('logicers-play:lists') || 'null'));
check('B: the keys of both lists made on A, the membership, the names', kb && kb.made[M1.code] && kb.made[M1.code].k === M1.k && kb.made[M2.code].k === M2.k && kb.joined[J1.code].tok === J1.tok && kb.joined[J1.code].id === J1.id && kb.joined[J1.code].name === 'Ann' && kb.made[M2.code].n === 'Quiz club', kb);
const sec = B.page.locator('.me-play');
check('My Logicers on B: the part "Play Logicers" (a saved game came too), the row "Lists"', (await sec.count()) === 1 && (await sec.locator('h2').innerText()) === 'Play Logicers' && (await sec.locator('h3.me-plists').innerText()) === 'Lists');
const tiles = row(B);
check('three lists: the ones made here first, the newest first; then the joined one', (await tiles.count()) === 3 && (await tiles.nth(0).locator('.nm').innerText()) === 'Quiz club' && (await tiles.nth(1).locator('.nm').innerText()) === 'Week 3 words' && (await tiles.nth(2).locator('.nm').innerText()) === 'Monday class', await tiles.allInnerTexts());
check('a list made on another phone opens with its edit link: that phone can edit it', (await tiles.nth(0).getAttribute('href')) === `https://play.logicers.com/s/${M2.code}/#k=${M2.k}` && (await tiles.nth(1).getAttribute('href')) === `https://play.logicers.com/s/${M1.code}/#k=${M1.k}`);
check('a joined list opens plain: no key, none to share', (await tiles.nth(2).getAttribute('href')) === `https://play.logicers.com/s/${J1.code}/`);
check('the note stays under the row', (await sec.locator('.me-pnote').innerText()) === WORDS.en['play.note'] && (await sec.locator('.me-pnote').evaluate((n) => n === n.parentElement.lastElementChild)));
check('B: no script errors, no missing words', B.errors.length === 0 && B.warns.length === 0, [B.errors, B.warns]);
await shot(B, 'b-390');
await openPlay(B);
r = await ask(B, 'hello');
check('Play on B: hello gives the lists (and Yours: the game of A)', r && r.code === true && Object.keys(r.lists.made).length === 2 && r.lists.joined[J1.code].tok === J1.tok && r.play.star.join() === 'x1', r);

/* ---------------------------------------------------------------- an end made on B wins on A, and an old copy cannot undo it */
console.log('a list deleted on B is gone on A');
const now = Date.now();
const fromB = REC([M2], [J1], { made: { [M1.code]: now } });          // what Play's page on B sends after Delete: M1 off, with the time
r = await ask(B, 'put', { lists: fromB });
check('B: M1 is off and kept so (the later end beats the older entry)', r && r.kept && !r.lists.made[M1.code] && r.lists.off.made[M1.code] === now && r.lists.made[M2.code], r && r.lists);
await B.page.waitForTimeout(2500);
await openMe(A); await A.page.waitForTimeout(2500);
const ka = await A.page.evaluate(() => JSON.parse(localStorage.getItem('logicers-play:lists') || 'null'));
check('A: the list is gone there too, the other two stay; the key of the gone one is not kept', ka && !ka.made[M1.code] && ka.made[M2.code] && ka.joined[J1.code] && !JSON.stringify(ka).includes(M1.k) && ka.off.made[M1.code] === now, ka);
check('A\'s My Logicers: two lists', (await row(A).count()) === 2 && (await row(A).first().locator('.nm').innerText()) === 'Quiz club');
await openPlay(A);
r = await ask(A, 'put', { lists: RECORD });                         // an old copy of Play on A still holds M1
check('an old copy from Play cannot bring a deleted list back', r && r.kept && !r.lists.made[M1.code] && Object.keys(r.lists.made).length === 1, r && r.lists);
const left = REC([M2], [], { joined: { [J1.code]: Date.now() } });   // A leaves the room
r = await ask(A, 'put', { lists: left });
check('a list left is gone from the box, its time off kept', r && r.kept && !r.lists.joined[J1.code] && r.lists.off.joined[J1.code], r && r.lists);
const again = REC([M2], [Object.assign({}, J1, { tok: key(), t: Date.now() + 1000 })]);
r = await ask(A, 'put', { lists: again });
check('joined again later (a new membership): back, and the time off is forgotten', r && r.kept && r.lists.joined[J1.code] && r.lists.joined[J1.code].tok === again.joined[J1.code].tok && !r.lists.off.joined[J1.code], r && r.lists);

/* ---------------------------------------------------------------- My Logicers, open in another tab, draws again when Play writes */
console.log('My Logicers, open in another tab, draws again when Play writes');
const meTab = await A.ctx.newPage(); await meTab.goto(SITE + '/me/'); await meTab.waitForFunction(() => document.documentElement.dataset.ready); await meTab.waitForTimeout(2500);
const before = await meTab.locator('.me-play .me-ltile').count();
const M3 = mad('Poems', 10);
r = await ask(A, 'put', { lists: REC([M2, M3], [again.joined[J1.code] && Object.assign({ code: J1.code }, again.joined[J1.code])]) });
await meTab.waitForTimeout(1500);
check('a list made on Play shows on the open page without a reload', r && r.kept && (await meTab.locator('.me-play .me-ltile').count()) === before + 1 && (await meTab.locator('.me-play .me-ltile', { hasText: 'Poems' }).count()) === 1, [before, await meTab.locator('.me-play .me-ltile').count()]);
await meTab.close();

/* ---------------------------------------------------------------- the size: 60 of each kind, long names, and 200 saved games with them */
console.log('the cap');
const bigM = [], bigJ = [], offs = {};
for (let i = 0; i < 70; i++) { bigM.push(mad('名'.repeat(40), 100000 + i)); bigJ.push(joi('語'.repeat(40), 'N'.repeat(20), 100000 + i)); offs[code()] = T - 5000 - i; }
const bigL = REC(bigM, bigJ, { made: offs, joined: offs });
const big = { v: 1, star: [], t: {}, g: {}, played: {}, streak: { n: 999, last: ymd(0) } };
for (let i = 0; i < 230; i++) { const id = 'g' + String(i).padStart(9, '0'); big.star.push(id); big.t[id] = T - i; big.g[id] = ['zh-hant', 'slug-' + 'x'.repeat(50) + i, '名'.repeat(80), '']; if (i < 60) big.played[id] = ymd(1); }
const Cp = await phone({ logicer: 2186 });
const codeC = await keep(Cp);
await openPlay(Cp);
r = await ask(Cp, 'put', { play: big, lists: bigL });
check('60 lists of each kind at most, 60 times off of each kind', r && Object.keys(r.lists.made).length === 60 && Object.keys(r.lists.joined).length === 60 && Object.keys(r.lists.off.made).length === 60 && Object.keys(r.lists.off.joined).length === 60 && r.play.star.length === 200, r && [Object.keys(r.lists.made).length, Object.keys(r.lists.joined).length, Object.keys(r.lists.off.made).length]);
await Cp.page.waitForTimeout(3500);
const recBig = recOf(codeC);
check('the record with all of it stays under My Logicers\' cap, with its box', M.size(recBig) <= M.LIMIT && !!recBig.box, M.size(recBig));
const D = await phone({});
await openMe(D, 'have');
await D.page.fill('input', codeC); await D.page.keyboard.press('Enter'); await D.page.waitForTimeout(3000);
const kd = await D.page.evaluate(() => JSON.parse(localStorage.getItem('logicers-play:lists') || 'null'));
check('a phone that restores gets the lists even where the box had to drop Yours: the lists go last', kd && Object.keys(kd.made).length === 60 && Object.keys(kd.joined).length === 60, kd && [Object.keys(kd.made).length, Object.keys(kd.joined).length]);
await D.ctx.close(); await Cp.ctx.close();

/* ---------------------------------------------------------------- Exit */
console.log('Exit takes them off the phone');
await openMe(B);
await B.page.getByRole('button', { name: 'Exit', exact: true }).click(); await B.page.waitForTimeout(400);
await B.page.locator('dialog.me-sheet').last().getByRole('button', { name: 'Exit' }).click(); await B.page.waitForTimeout(2500);
check('no Lists key left on B', await B.page.evaluate(() => !localStorage.getItem('logicers-play:lists')));
await openPlay(B);
r = await ask(B, 'hello');
check('Play on B after Exit: no code, nothing of lists', r && r.code === false && r.lists === undefined, r);

/* ---------------------------------------------------------------- the look: six languages, 320 px, light and dark; a wide screen */
console.log('the look');
const L1 = mad('Una lista con un nombre muy, muy largo de verdad', 5000), L2 = mad('قائمة الكلمات اليومية الطويلة جداً', 4000), L3 = mad('每日猜詞', 3000), L4 = mad('', 2000), L5 = joi('Pneumonoultramicroscopicsilicovolcanoconiosis-pneumonoultra', 'Bea', 1000);
const LOOK = REC([L1, L2, L3, L4], [L5]);
const seeded = { v: 1, star: ['a1', 'a2'], t: { a1: T, a2: T - 1 }, g: { a1: ['es', 'game-es-1', 'Un juego', ''], a2: ['ja', 'game-ja-2', '日本語のゲーム', ''] }, streak: { n: 12, last: ymd(1) }, lang: 'es' };
for (const l of LANGS) {
  for (const dark of [false, true]) {
    for (const withGames of [false, true]) {
      if (l !== 'en' && l !== 'tr' && withGames && !dark) continue;      // enough combinations: every language alone and in the dark, with games in two
      const P = await phone({ lang: l, dark, viewport: { width: 320, height: 760 }, lists: LOOK, play: withGames ? seeded : undefined });
      await openMe(P);
      const m = await P.page.evaluate(() => {
        const s = document.querySelector('.me-play'); if (!s) return null;
        const R = (e) => e.getBoundingClientRect(), t = [...s.querySelectorAll('.me-ltile')];
        return { fits: document.documentElement.scrollWidth <= innerWidth + 0.5, h3: s.querySelector('h3.me-plists') && s.querySelector('h3.me-plists').textContent, lists: t.length, games: s.querySelectorAll('.me-ptile:not(.me-ltile)').length,
          note: s.querySelector('.me-pnote').textContent, tap: t.every((e) => R(e).height >= 44 && R(e).width >= 44), out: t.some((e) => [...e.querySelectorAll('.nm')].some((n) => R(n).right > R(e).right + 1 || R(n).left < R(e).left - 1)),
          noname: t.some((e) => e.querySelector('.nm').textContent.length === 10 && e.querySelector('.nm').dir === 'ltr'), head: s.querySelector('h2').textContent };
      });
      check(`[${l}${dark ? ', dark' : ''}${withGames ? ', with games' : ''}] 320: the row "${LISTS_WORD[l]}", five lists (an unnamed one shows its code), tiles of 44 px, nothing outside its box, no sideways scroll`,
        m && m.fits && m.h3 === LISTS_WORD[l] && m.lists === 5 && m.games === (withGames ? 2 : 0) && m.note === WORDS[l]['play.note'] && m.tap && !m.out && m.noname && m.head === 'Play Logicers', m);
      check(`[${l}${dark ? ', dark' : ''}${withGames ? ', with games' : ''}] no script errors, no missing words`, P.errors.length === 0 && P.warns.length === 0, [P.errors, P.warns]);
      if ((l === 'en' && !dark) || (l === 'tr' && dark && withGames) || (l === 'es' && dark)) await shot(P, 'me-' + l + (dark ? '-dark' : '') + (withGames ? '-games' : '') + '-320');
      await P.ctx.close();
    }
  }
}
const W = await phone({ viewport: { width: 1280, height: 900 }, lists: LOOK, play: seeded });
await openMe(W);
check('a computer: the row fits, every tile in view', await W.page.evaluate(() => { const s = document.querySelectorAll('.me-play .me-strip'); return s.length === 2 && [...s].every((x) => x.scrollWidth <= x.clientWidth + 1) && document.documentElement.scrollWidth <= innerWidth; }));
await shot(W, 'me-1280');
await W.ctx.close();
const N = await phone({ lists: REC([], [], { made: { [code()]: T } }) });
await openMe(N);
check('a record with only a time off, no list, no game, no streak: no part', (await N.page.locator('.me-play').count()) === 0);
await N.ctx.close();
const G = await phone({ lists: { v: 1, made: { SHORT: { k: key() }, [code()]: { k: 'x' } }, joined: 'rubbish' } });
await openMe(G);
check('a record of rubbish: no part, no error', (await G.page.locator('.me-play').count()) === 0 && G.errors.length === 0, G.errors);
await G.ctx.close();

await A.ctx.close(); await B.ctx.close();
await browser.close(); await srv.close(); play.close();
console.log(`\n${pass} passed, ${fails.length} failed`);
if (fails.length) { console.log(fails.join('\n')); process.exit(1); }
