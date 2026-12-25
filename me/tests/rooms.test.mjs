/* My Logicers and the rooms of friends: a room that was left or deleted does not come back (24 Dec 2026).
   node me/tests/rooms.test.mjs
   Before: the last room of a phone, deleted on the room page, came back from the record at the next sync and stood in My Logicers with "Open".
   Also: a room its maker deleted leaves everybody's list by itself; a room joined again is there again, on every phone. */
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
process.env.ME_REAL = process.env.ME_REAL || path.resolve(HERE, '../../assets/js');
const { start } = await import('./server.mjs');
const require = createRequire(import.meta.url), { chromium } = require('playwright');
let pass = 0; const fails = [];
function check(name, ok, detail) { if (ok) { pass++; console.log('  ok  ', name); } else { fails.push(name); console.log('  FAIL', name, detail !== undefined ? JSON.stringify(detail).slice(0, 300) : ''); } }

const KNOWN = new Set(['abcdefghjk', 'mnpqrstvwx']);
const rooms = http.createServer((q, s) => { let b = ''; q.on('data', (c) => { b += c; }); q.on('end', () => {
  const H = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type' };
  if (q.method === 'OPTIONS') { s.writeHead(204, H); return s.end(); }
  const code = (JSON.parse(b || '{}') || {}).code, here = q.url === '/api/peek' && KNOWN.has(code); s.writeHead(here ? 200 : 404, H); s.end(JSON.stringify(here ? { count: 2, names: ['Ana', 'Ben'], made: '20261224' } : { err: 'gone' }));
}); }).listen(4194);
const srv = await start(4193, { real: true });
const browser = await chromium.launch(process.env.ME_CHROME ? { executablePath: process.env.ME_CHROME } : {});
async function phone(list) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true, locale: 'en-GB' });
  await ctx.addInitScript((c) => {
    window.LOGICERS_ME_API = '/__me'; window.ME_API = '/__me'; window.LOGICERS_ROOMS_API = 'http://127.0.0.1:4194';
    if (localStorage.getItem('lg.test.seeded')) return; localStorage.setItem('lg.test.seeded', '1');
    const t = new Date(), today = Math.round(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5) - Math.round(Date.UTC(2026, 9, 3) / 864e5) + 1;
    const o = c.list ? { games: { '100-of-us': { results: { [today]: { g: 50, a: 50, id: 1 } } } }, world: { logicer: { n: 2195, d: '20261003' } }, rooms: { tok: 'tok-1', list: c.list, out: {} }, duels: { me: 'Ana', days: {} } } : {};
    localStorage.setItem('turnsout:v1', JSON.stringify(o));
  }, { list });
  const page = await ctx.newPage(), errors = []; page.on('pageerror', (e) => errors.push(e.message));
  return { ctx, page, errors };
}
const open = async (p, hash = '') => { await p.page.goto(srv.url + '/me/' + (hash ? '#' + hash : '')); await p.page.waitForFunction(() => document.documentElement.dataset.ready); await p.page.waitForTimeout(900); };
const shown = (p) => p.page.$$eval('.me-frooms .me-row', (x) => x.map((r) => r.dataset.r));
const store = (p) => p.page.evaluate(() => JSON.parse(localStorage.getItem('turnsout:v1')).rooms || {});
const sync = (p) => p.page.evaluate(() => window.LogicersMe.sync());
/* what the room page does (assets/js/rooms.js forget, room/room.js remember), with the site's own script */
const leave = (p, code) => p.page.evaluate((c) => { const s = JSON.parse(localStorage.getItem('turnsout:v1')); s.rooms.list = s.rooms.list.filter((x) => x.code !== c); s.rooms.gone = Object.assign({}, s.rooms.gone, { [c]: Date.now() }); localStorage.setItem('turnsout:v1', JSON.stringify(s)); }, code);
const join = (p, code, label) => p.page.evaluate(([c, l]) => { const s = JSON.parse(localStorage.getItem('turnsout:v1')); s.rooms = s.rooms || {}; s.rooms.tok = s.rooms.tok || 'tok-1'; s.rooms.list = (s.rooms.list || []).concat({ code: c, label: l, at: Date.now() }); if (s.rooms.gone) delete s.rooms.gone[c]; localStorage.setItem('turnsout:v1', JSON.stringify(s)); }, [code, label]);

const A = await phone([{ code: 'abcdefghjk', label: 'Family' }]); await open(A);
await A.page.getByRole('button', { name: 'Get your code' }).click(); await A.page.waitForTimeout(600); await A.page.getByRole('button', { name: 'Keep', exact: true }).click(); await A.page.waitForTimeout(1500);
const code = await A.page.evaluate(() => JSON.parse(localStorage.getItem('lg.me.v1') || '{}').code || null); check('A keeps a code', !!code, code);
await open(A); check('A: its room is listed, under "Rooms"', (await shown(A)).join() === 'abcdefghjk' && (await A.page.locator('.me-mine .me-h3').last().innerText()) === 'Rooms', await shown(A));
const B = await phone(null); await open(B); await B.page.evaluate(async (c) => { await window.LogicersMe.restore(c); }, code); await open(B); check('B restores: the room came with the record', (await shown(B)).join() === 'abcdefghjk', await store(B));

await leave(A, 'abcdefghjk'); await sync(A); await open(A); await sync(A); await open(A);
check('A left its only room: it does not come back', !(await shown(A)).length && !(await store(A)).list.length, await store(A));
check('A: no empty box and no heading left', !(await A.page.locator('.me-frooms').count()) && !(await A.page.locator('.me-mine').count()));
await sync(B); await open(B); check('B drops it too', !(await shown(B)).length, await store(B));
await join(B, 'abcdefghjk', 'Family'); await sync(B); await open(B); check('B joins it again: it is there', (await shown(B)).join() === 'abcdefghjk', await store(B));
await sync(A); await open(A); check('and A has it again', (await shown(A)).join() === 'abcdefghjk', await store(A));
await join(A, 'mnpqrstvwx', "Ms Hartley's room"); await sync(A); await open(A); check('A in two rooms', (await shown(A)).length === 2, await shown(A));
KNOWN.delete('mnpqrstvwx'); await open(A); await A.page.waitForTimeout(600); check('its maker deleted one: it leaves the list by itself', (await shown(A)).join() === 'abcdefghjk' && (await store(A)).list.length === 1, await store(A));
await sync(A); await open(A); check('and stays away', (await shown(A)).join() === 'abcdefghjk');
const n0 = srv.worker.log.filter((x) => x.p === '/sync').length; await sync(A); await A.page.waitForTimeout(400); const n1 = srv.worker.log.filter((x) => x.p === '/sync').length; await sync(A); await A.page.waitForTimeout(400); const n2 = srv.worker.log.filter((x) => x.p === '/sync').length;
check('nothing new: a sync does not send the box again and again', n2 - n1 <= n1 - n0 && n2 - n1 <= 1, [n0, n1, n2]);
for (const p of [A, B]) check('no script errors', !p.errors.length, p.errors);
await browser.close(); rooms.close(); if (srv.close) await srv.close();
console.log(`\n${pass} checks passed, ${fails.length} failed`); process.exit(fails.length ? 1 : 0);
