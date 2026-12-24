/* My Logicers for someone who only makes games (24 Dec 2026: a teacher made a game, never played, and was offered no code).
   node me/tests/maker.test.mjs         (needs playwright; the real scripts, a small stand-in for the live server's /count/join) */
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
process.env.ME_REAL = process.env.ME_REAL || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../assets/js');
const { start } = await import('./server.mjs');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

let joins = 0, next = 5432, down = false;
const live = http.createServer((req, res) => {
  const head = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type', 'Content-Type': 'application/json' };
  if (req.method === 'OPTIONS') { res.writeHead(204, head); res.end(); return; }
  if (down) { req.socket.destroy(); return; }
  if (req.url === '/count/join') { joins++; res.writeHead(200, head); res.end(JSON.stringify({ n: next++ })); return; }
  if (req.url === '/count/view') { res.writeHead(200, head); res.end(JSON.stringify({ n: next - 1 })); return; }
  res.writeHead(404, head); res.end('{}');
});
await new Promise((r) => live.listen(4193, r));
const srv = await start(4192, { real: true });
const browser = await chromium.launch({ executablePath: process.env.ME_CHROME || '/usr/bin/google-chrome' });
let pass = 0; const fails = [];
const ok = (n, c, d) => { if (c) { pass++; console.log('  ok  ', n); } else { fails.push(n); console.log('  FAIL', n, d === undefined ? '' : JSON.stringify(d)); } };

const KIT = JSON.stringify([{ code: 'BCDFGHJ', edit: 'EDITKEYEDITKEYEDITKEY', title: 'Week 3', n: 3, lang: 'en', colour: 'teal', t: Date.now() }]);
async function phone(kv) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true, locale: 'en-GB' });
  await ctx.addInitScript((c) => {
    window.LOGICERS_ME_API = '/__me'; window.ME_API = '/__me';
    window.LIVE_SERVER = window.STUDIO_API = window.CHECKIN_API = window.FINDOUT_ROOM_API = window.FINDOUT_API = window.LOGICERS_WORLD_API = 'http://127.0.0.1:4193';
    if (localStorage.getItem('lg.test.seeded')) return; localStorage.setItem('lg.test.seeded', '1');
    for (const k in c) localStorage.setItem(k, c[k]);
  }, kv);
  const page = await ctx.newPage(); const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  return { ctx, page, errors };
}
const go = async (p, path = '/me/') => { await p.page.goto(srv.url + path); await p.page.waitForTimeout(1800); };
const world = (p) => p.page.evaluate(() => (JSON.parse(localStorage.getItem('turnsout:v1') || '{}').world) || null);
const has = (p, s) => p.page.locator(s).count();
const GET = 'button:has-text("Get your code")';

console.log('a made game and nothing played');
{
  const p = await phone({ 'logicers-make:games': KIT }); joins = 0; await go(p);
  ok('the number was asked for once', joins === 1, joins);
  ok('and kept beside the world\'s marks', ((await world(p)) || {}).logicer.n === 5432, await world(p));
  await p.page.waitForTimeout(1200);
  ok('the page shows it', /5,432/.test(await p.page.locator('h1').first().innerText()), await p.page.locator('h1').first().innerText());
  ok('and offers the code', (await has(p, GET)) >= 1);
  await p.page.reload(); await p.page.waitForTimeout(1500);
  ok('never asked for again', joins === 1, joins);
  await p.page.locator(GET).first().click(); await p.page.waitForTimeout(700);
  await p.page.locator('.me-act button.solid').click(); await p.page.waitForTimeout(1200);
  const code = await p.page.evaluate(() => (JSON.parse(localStorage.getItem('lg.me.v1') || '{}')).code);
  ok('the code is kept, with the number and the game', !!code && srv.worker.db.get(code).record.logicer === 5432 && JSON.stringify(srv.worker.db.get(code).record.mine).includes('BCDFGHJ'));
  ok('no script errors', !p.errors.length, p.errors); await p.ctx.close();
}
console.log('the number cannot be had');
{
  down = true; const p = await phone({ 'logicers-make:games': KIT }); await go(p);
  ok('no number', !((await world(p)) || {}).logicer);
  ok('the code is offered all the same', (await has(p, GET)) >= 1);
  ok('and nobody is told to finish a game first', !(await p.page.locator('#me').innerText()).includes('Finish a game to be a Logicer'));
  await p.page.evaluate(() => { location.hash = 'get'; }); await p.page.waitForTimeout(700);
  await p.page.locator('.me-act button.solid').click(); await p.page.waitForTimeout(1200);
  await p.page.evaluate(() => { location.hash = ''; }); await p.page.waitForTimeout(700);
  ok('with a code and no number: no password, no questions (both open with the number)', !(await has(p, '.me-door button:has-text("password")')) && !(await has(p, '.me-door button:has-text("question")')));
  down = false; joins = 0; await p.page.reload(); await p.page.waitForTimeout(2500);
  ok('the number comes with a later visit', joins === 1 && !!((await world(p)) || {}).logicer);
  ok('no script errors', !p.errors.length, p.errors); await p.ctx.close();
}
console.log('only the Studio\'s mark');
{ const p = await phone({ 'logicers-studio:made': '{"t":1}' }); await go(p); ok('the code is offered', (await has(p, GET)) >= 1); await p.ctx.close(); }
console.log('left out of the world\'s counts');
{
  joins = 0; const p = await phone({ 'logicers-make:games': KIT, 'turnsout:v1': JSON.stringify({ games: {}, world: { off: true, sent: {} } }) }); await go(p);
  ok('no number is asked for', joins === 0, joins); ok('the code is offered', (await has(p, GET)) >= 1); await p.ctx.close();
}
console.log('nothing done');
{
  joins = 0; const p = await phone({}); await go(p);
  ok('no number is asked for', joins === 0, joins); ok('no code yet', !(await has(p, GET)));
  ok('the step says after the first game', (await p.page.locator('#me').innerText()).includes('After your first game')); await p.ctx.close();
}
console.log('the home page');
{
  joins = 0; const p = await phone({ 'logicers-make:games': KIT, 'lg.intro.v1': '1' }); await go(p, '/');
  ok('a maker gets the number there too', joins === 1 && !!((await world(p)) || {}).logicer, joins); await p.ctx.close();
}
await browser.close(); live.close(); if (srv.close) srv.close();
console.log(`\n${pass} checks passed, ${fails.length} failed`); process.exit(fails.length ? 1 : 0);
