/* My Logicers, 7 Dec 2026: Lists, the whole way with nothing stood in for (claude/play-lists-6dec.md, chat Mine).
   node me/tests/lists-live.test.mjs      (ME_REAL=<folder with the real me-stats.js, me.js, me-passkey.js>, default assets/js of this site)
   Play's real language page (portal.js, space.js as it stands) from the real Worker, run in this process over Node's SQLite, in Chrome
   on 127.0.0.1; logicers.com on this computer (the real bridge, the real my-logicers scripts, the fake My Logicers Worker); two phones
   with one code.
     - A makes a list and joins another, as space.js does (the API, then P.saveLists): the keys go to logicers.com by themselves, with
       the list's name, and are in the locked box only;
     - B has the code: opening Play there writes the key and the membership into B's own lists, the row draws them, and the key
       works (the list is edited from B); My Logicers on B shows the row, each list to its page;
     - a list deleted on B, and one left on A, are gone on the other phone at its next language page, not brought back by a page
       that missed it;
     - a change made on a list's own page (no bridge frame there) is sent at the next language page. */
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
process.env.ME_REAL = process.env.ME_REAL || path.resolve(ROOT, 'assets/js');
const nodeFetch = globalThis.fetch;                       // the Worker's test helpers put a stub in its place
const { start } = await import('./server.mjs');
const lib = await import(path.join(ROOT, 'server/portal/test/lib.mjs'));
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const SHOTS = process.env.ME_SHOTS || '/tmp/me-shots';
fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0; const fails = [];
function check(name, ok, detail) { if (ok) { pass++; console.log('  ok  ', name); } else { fails.push(name + (detail !== undefined ? ' — ' + JSON.stringify(detail) : '')); console.log('  FAIL', name, detail !== undefined ? JSON.stringify(detail).slice(0, 500) : ''); } }

/* ---------------------------------------------------------------- logicers.com, and Play's Worker in this process */
const SITE_PORT = 4187, PLAY_PORT = 4186;
const srv = await start(SITE_PORT, { real: true });
const SITE = srv.url, BRIDGE = SITE + '/portal/bridge.html', PLAY = 'http://127.0.0.1:' + PLAY_PORT;
class Files {                                           // /a/* from portal/a, as a local run serves them
  async fetch(req) {
    const p = new URL(req.url).pathname, f = path.join(ROOT, 'portal', p);
    if (!p.startsWith('/a/') || p.includes('..') || !fs.existsSync(f) || !fs.statSync(f).isFile()) return new Response('not found', { status: 404 });
    const type = { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }[path.extname(f)] || 'application/octet-stream';
    return new Response(fs.readFileSync(f), { headers: { 'Content-Type': type + '; charset=utf-8' } });
  }
}
lib.setNow(Date.now());
const E = lib.env({ ALLOW_ORIGINS: 'localhost', BRIDGE, ASSETS: new Files(), SITE: PLAY });
await lib.importGames(E, lib.seedGames('es', 8));
await E.DB.prepare("UPDATE games SET frame = 1 WHERE source = 'seed'").run();   // they play inside Play: only such a game goes into a list (chat Playlist, 8 Dec 2026)
const web = http.createServer(async (req, res) => {
  try {
    const chunks = []; for await (const c of req) chunks.push(c);
    const headers = {}; for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string' && !/^(host|connection|content-length)$/i.test(k)) headers[k] = v;
    headers['CF-Connecting-IP'] = '10.9.' + (Math.floor(Math.random() * 250) + 1) + '.' + (Math.floor(Math.random() * 250) + 1);
    const init = { method: req.method, headers, redirect: 'manual' };
    if (chunks.length && req.method !== 'GET' && req.method !== 'HEAD') init.body = Buffer.concat(chunks);
    const r = new Request(PLAY + req.url, init);
    Object.defineProperty(r, 'cf', { value: { country: 'IT' } });
    const c = lib.ctx();
    const out = await lib.worker.fetch(r, E, c);
    const body = Buffer.from(await out.arrayBuffer());
    await c.done();
    const h = {}; out.headers.forEach((v, k) => { h[k] = v; });
    res.writeHead(out.status, h); res.end(body);
  } catch (e) { res.writeHead(500, { 'Content-Type': 'text/plain' }); res.end(String(e && e.stack || e)); }
});
await new Promise((r) => web.listen(PLAY_PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.ME_CHROME || '/usr/bin/google-chrome' });

async function phone(o = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, isMobile: true, hasTouch: true, locale: 'en-GB', timezoneId: 'Europe/Rome' });
  await ctx.addInitScript((c) => {
    window.LOGICERS_ME_API = '/__me';
    if (location.port !== '4187' || localStorage.getItem('lg.test.seeded')) return;
    localStorage.setItem('lg.test.seeded', '1');
    if (c.logicer) localStorage.setItem('turnsout:v1', JSON.stringify({ games: {}, world: { logicer: { n: c.logicer, d: '20261003' } } }));
  }, { logicer: o.logicer });
  const page = await ctx.newPage(); const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console ' + m.text()); });
  return { ctx, page, errors };
}
async function openMe(p, hash = '') { await p.page.goto(SITE + '/me/' + (hash ? '#' + hash : '')); await p.page.waitForFunction(() => document.documentElement.dataset.ready); await p.page.waitForTimeout(1200); }
/* a language page of Play: it opens the bridge by itself a moment after it has settled; wait for the answer (the frame, then a quiet second) */
async function openPlay(p, p2 = '/es/') {
  await p.page.goto(PLAY + p2);
  await p.page.waitForFunction(() => window.PL && window.PL.readLists);
  await p.page.waitForFunction((b) => [...document.querySelectorAll('iframe')].some((f) => f.src === b), BRIDGE, { timeout: 15000 }).catch(() => {});
  await p.page.waitForTimeout(3800);
}
const siteLists = async (p) => {
  const me = await p.ctx.newPage(); await me.goto(SITE + '/portal/bridge.html');
  const v = await me.evaluate(() => JSON.parse(localStorage.getItem('logicers-play:lists') || 'null')); await me.close(); return v;
};
/* the bridge brings its copy up to date from the My Logicers server first only when the copy is older than a minute: a visit later */
const later = async (p) => {
  const me = await p.ctx.newPage(); await me.goto(SITE + '/portal/bridge.html');
  await me.evaluate(() => { const s = JSON.parse(localStorage.getItem('lg.me.v1') || 'null'); if (s) { s.last = 0; localStorage.setItem('lg.me.v1', JSON.stringify(s)); } });
  await me.close();
};
const ownLists = (p) => p.page.evaluate(() => JSON.parse(localStorage.getItem('portal.lists') || 'null'));
const post = (p, url, body) => p.page.evaluate(async ([u, b]) => { const r = await fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }); return { status: r.status, json: await r.json().catch(() => null) }; }, [url, body]);
const rec = (c) => srv.worker.db.get(c) && srv.worker.db.get(c).record;
const keep = async (p) => {
  await openMe(p);
  await p.page.getByRole('button', { name: 'Get your code' }).click(); await p.page.waitForTimeout(600);
  await p.page.getByRole('button', { name: 'Keep', exact: true }).click(); await p.page.waitForTimeout(1800);
  return p.page.evaluate(() => JSON.parse(localStorage.getItem('lg.me.v1') || '{}').code || null);
};
const secret = () => Array.from({ length: 32 }, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-'[Math.floor(Math.random() * 64)]).join('');

/* ---------------------------------------------------------------- A: a code, a list made, a list joined */
console.log('A makes a list and joins another, on Play');
const A = await phone({ logicer: 2187 });
const codeA = await keep(A);
check('A keeps a My Logicers code', /^[a-z]+-[a-z]+-[a-z]+-[1-9]\d$/.test(codeA || ''), codeA);
await openPlay(A);
const games = (await (await nodeFetch(PLAY + '/api/es/games?n=4')).json()).games.map((g) => g.id);
check('Play\'s real page and its games', games.length >= 3, games);
const keyX = secret();
let r = await post(A, '/api/sp/make', { key: keyX, lang: 'es', name: 'Palabras de la semana', games: games.slice(0, 2), join: 1 });
check('the list is made on the server', r.status === 200 && r.json && r.json.ok && /^[2-9a-z]{10}$/.test(r.json.code), r);
const X = r.json.code;
/* a list another person made (nobody here holds its key), and A joins it */
const keyY = secret();
const made = await (await nodeFetch(PLAY + '/api/sp/make', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: PLAY }, body: JSON.stringify({ key: keyY, lang: 'es', name: 'Clase del lunes', games: games.slice(1, 3), join: 1 }) })).json();
const Y = made.code, tokA = secret();
r = await post(A, '/api/sp/join', { code: Y, tok: tokA, name: 'Ana' });
check('A joins the other list as Ana', r.status === 200 && r.json && r.json.ok && /^[2-9a-z]{8}$/.test(r.json.member), r);
const memberA = r.json.member;
/* what space.js does on the device: P.readLists, change, P.saveLists; the row's cache holds the list's name */
await A.page.evaluate(([x, kx, y, t, id]) => {
  const L = PL.readLists(); L.made[x] = kx; L.joined[y] = { tok: t, id, name: 'Ana' }; PL.saveLists(L);
  PL.keepCache(x, { name: 'Palabras de la semana', n: 2, c: [] }); PL.keepCache(y, { name: 'Clase del lunes', n: 2, c: [] });
}, [X, keyX, Y, tokA, memberA]);
await A.page.waitForTimeout(2500);                       // the change goes to My Logicers 300 ms later; the storage watcher syncs about a second after
let sl = await siteLists(A);
check('logicers.com on A holds the key and the membership', sl && sl.made[X] && sl.made[X].k === keyX && sl.joined[Y] && sl.joined[Y].tok === tokA && sl.joined[Y].id === memberA, sl);
check('the stamps are when they were made, not 1', sl && sl.made[X].t > Date.now() - 60000 && sl.joined[Y].t > Date.now() - 60000, sl && [sl.made[X].t, sl.joined[Y].t]);
const bodyA = JSON.stringify(rec(codeA)).replace(/"box":\{[^}]*\}/, '');
check('not the key, the token, a code or a name in the open record on the server', ![keyX, tokA, X, Y, 'Palabras de la semana', 'Clase del lunes'].some((s) => bodyA.includes(s)) && !/"lists"|logicers-play/.test(bodyA), bodyA.slice(0, 200));
check('A: no script errors on Play or on My Logicers', A.errors.length === 0, A.errors);

/* ---------------------------------------------------------------- B: the code, a language page of Play */
console.log('phone B: the code, then a page of Play');
const B = await phone({});
await openMe(B, 'have');
await B.page.fill('input', codeA); await B.page.keyboard.press('Enter'); await B.page.waitForTimeout(2500);
check('B: logicers.com has the lists from the box before Play is opened', await (async () => { const v = await siteLists(B); return !!(v && v.made[X] && v.made[X].k === keyX && v.joined[Y]); })());
await openPlay(B);
let ob = await ownLists(B);
check('B: Play\'s own lists hold the key of X and the membership in Y, as Look wrote them', ob && ob.v === 1 && ob.made[X] === keyX && ob.joined[Y] && ob.joined[Y].tok === tokA && ob.joined[Y].id === memberA && ob.joined[Y].name === 'Ana', ob);
check('B: the row under Yours draws both lists, the made one first', await B.page.waitForFunction(() => document.querySelectorAll('.row-spaces li.space-own').length === 2, null, { timeout: 8000 }).then(() => true, () => false));
const names = await B.page.waitForFunction(() => { const t = [...document.querySelectorAll('.row-spaces li.space-own')].map((li) => (li.querySelector('.space-t') || {}).textContent || ''); return t.every((x) => x.trim()) ? t : null; }, null, { timeout: 8000 }).then((h) => h.jsonValue(), () => null);
check('and their names, from the server', names && names[0] === 'Palabras de la semana' && names[1] === 'Clase del lunes', names);
r = await post(B, '/api/sp/edit', { code: X, key: ob.made[X], name: 'Palabras de la semana 2' });
check('the key that came through My Logicers edits the list from B', r.status === 200 && r.json && r.json.ok, r);
await B.page.screenshot({ path: path.join(SHOTS, 'live-b-row.png') });
check('B: no script errors on Play', B.errors.length === 0, B.errors);
await openMe(B);
const tiles = B.page.locator('.me-play .me-ltile');
check('My Logicers on B: the row, both lists, each to its page on Play (the made one with its edit link)', (await tiles.count()) === 2 && (await tiles.nth(0).getAttribute('href')) === `https://play.logicers.com/s/${X}/#k=${keyX}` && (await tiles.nth(1).getAttribute('href')) === `https://play.logicers.com/s/${Y}/` && (await tiles.nth(0).locator('.nm').innerText()) === 'Palabras de la semana', await tiles.allInnerTexts());
await B.page.screenshot({ path: path.join(SHOTS, 'live-b-me.png'), fullPage: true });

/* ---------------------------------------------------------------- an end on B and an end on A */
console.log('a list deleted on B and a list left on A are gone on the other phone');
await openPlay(B);                                          // back on Play: the calls and the lists are this page's
r = await post(B, '/api/sp/delete', { code: X, key: keyX });
check('X is deleted on the server', r.status === 200 && r.json && r.json.ok, r);
await B.page.evaluate((x) => { const L = PL.readLists(); delete L.made[x]; delete L.joined[x]; PL.saveLists(L); PL.keepCache(x, null); }, X);   // as space.js does after Delete
await B.page.waitForTimeout(2500);
sl = await siteLists(B);
check('logicers.com on B: X is off, with the time; the key is gone from it', sl && !sl.made[X] && sl.off.made[X] > Date.now() - 60000 && !JSON.stringify(sl).includes(keyX) && sl.joined[Y], sl);
r = await post(A, '/api/sp/leave', { code: Y, tok: tokA });
check('A leaves Y on the server', r.status === 200 && r.json && r.json.ok, r);
await later(A); await openPlay(A);                          // A's next language page, a visit later: hello brings B's deletion
let oa = await ownLists(A);
check('A: X is gone from its lists (the page took the end), Y is still there until A leaves it here', oa && !oa.made[X] && !!oa.joined[Y], oa);
await A.page.evaluate((y) => { const L = PL.readLists(); delete L.joined[y]; PL.saveLists(L); PL.keepCache(y, null); }, Y);
await A.page.waitForTimeout(2500);
await later(B); await openPlay(B);                          // B's next page: hello brings A's leaving
const ob2 = await ownLists(B);
check('B: Y is gone from its lists too, and nothing came back from the old copy on the page', ob2 && !ob2.made[X] && !ob2.joined[Y] && Object.keys(ob2.made).length === 0, ob2);
sl = await siteLists(A);
check('logicers.com: both ends kept as times off, no entries, no keys', sl && Object.keys(sl.made).length === 0 && Object.keys(sl.joined).length === 0 && sl.off.made[X] && sl.off.joined[Y], sl);
await openMe(B);
check('My Logicers on B: no list left, so no row (and no part: B has no saved game)', (await B.page.locator('.me-play').count()) === 0);

/* ---------------------------------------------------------------- a change made where there is no bridge */
console.log('a change on a list\'s own page reaches My Logicers at the next language page');
const keyZ = secret();
r = await post(A, '/api/sp/make', { key: keyZ, lang: 'es', name: 'Hecha en su página', games: games.slice(0, 2), join: 1 });
const Z = r.json.code;
await A.page.goto(PLAY + '/s/' + Z + '/');                                       // the list's own page: no bridge frame there
await A.page.waitForFunction(() => window.PL && window.PL.readLists);
check('a list\'s own page has no bridge frame', (await A.page.locator('iframe.me-frame').count()) === 0);
await A.page.evaluate(([z, k]) => { const L = PL.readLists(); L.made[z] = k; PL.saveLists(L); }, [Z, keyZ]);        // the edit link adopted, as space.js does
await A.page.waitForTimeout(2000);
check('so logicers.com does not have it yet', !((await siteLists(A)) || { made: {} }).made[Z]);
await openPlay(A);
sl = await siteLists(A);
check('and has it after the next language page, with the time it was made', sl && sl.made[Z] && sl.made[Z].k === keyZ && sl.made[Z].t > Date.now() - 120000, sl && sl.made);
check('no script errors on A, on any page', A.errors.length === 0, A.errors);

await A.ctx.close(); await B.ctx.close();
await browser.close(); await srv.close(); web.close();
console.log(`\n${pass} passed, ${fails.length} failed`);
if (fails.length) { console.log(fails.join('\n')); process.exit(1); }
process.exit(0);
