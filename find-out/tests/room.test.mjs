/* The Find outs room, seen by a host at 1366 x 768 and by phones at 375 px, with the real room server (server/findout-room) in Node.
   What it holds (24 Dec 2026): the code, the QR and the link are there for whoever comes late; a phone that joins is not told that it runs
   a room; the code box shows its words whole; "Keep going" is on its button. Six languages.
   Run in the repo's folder: node find-out/tests/room.test.mjs   (Playwright from the computer; FO_SHOTS=<folder> keeps pictures) */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url), { chromium } = require('playwright');
const ROOT = process.env.FO_SITE || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), SHOTS = process.env.FO_SHOTS || '';
const load = (f) => import(pathToFileURL(path.join(ROOT, 'server/findout-room', f)).href);
const { default: worker, Room, _test } = await load('src/worker.js'), { Namespace } = await load('test/dostub.mjs');
let ahead = 0; _test.setClock(() => Date.now() + ahead);
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('  FAIL', m); } };
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

const env = { ALLOW_ORIGINS: 'https://logicers.com localhost' }; env.ROOM = new Namespace(Room, env);
const api = http.createServer(async (q, s) => {
  let b = ''; for await (const c of q) b += c;
  const h = {}; for (const [k, v] of Object.entries(q.headers)) h[k] = String(v); h['CF-Connecting-IP'] = '10.0.0.' + (1 + Math.floor(Math.random() * 250));
  const r = await worker.fetch(new Request('http://room.test' + q.url, { method: q.method, headers: h, body: q.method === 'POST' ? b : undefined }), env, {});
  const o = {}; r.headers.forEach((v, k) => { o[k] = v; }); s.writeHead(r.status, o); s.end(Buffer.from(await r.arrayBuffer()));
}).listen(4191);
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', json: 'application/json', woff2: 'font/woff2', png: 'image/png', jpg: 'image/jpeg', ico: 'image/x-icon', webmanifest: 'application/json' };
const site = http.createServer((q, s) => {
  let p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html';
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYPES[p.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s);
}).listen(4190);
const browser = await chromium.launch(), BASE = 'http://localhost:4190/find-out/';
async function open(w, h, lang) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 600, hasTouch: w < 600, permissions: ['clipboard-read', 'clipboard-write'], reducedMotion: 'reduce' });
  await ctx.addInitScript((l) => { window.FINDOUT_ROOM_API = 'http://localhost:4191'; window.FINDOUT_API = 'http://localhost:4199'; try { localStorage.setItem('lg.findout.lang', l); } catch (e) { /* none */ } }, lang);
  const page = await ctx.newPage(), errors = []; page.on('pageerror', (e) => errors.push(e.message));
  return { ctx, page, errors };
}
const wide = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const shot = (page, name) => (SHOTS ? page.screenshot({ path: path.join(SHOTS, name + '.png'), fullPage: true }) : null);

for (const lang of ['en', 'it', 'es', 'fr', 'pt', 'tr']) {
  const L = lang === 'en' ? '' : lang + '/', R = (await import(pathToFileURL(path.join(ROOT, 'find-out/data' + (lang === 'en' ? '' : '.' + lang) + '.js')).href)), C = Object.values(R).find((x) => x && x.room && x.portrait), W = C.room;
  /* the front on a phone: the words of the code box fit */
  const p = await open(375, 740, lang); await p.page.goto(BASE + L + 'room/'); await p.page.waitForSelector('.fo-roomjoin input');
  const room = await p.page.$eval('.fo-roomjoin input', (i) => { const s = getComputedStyle(i, '::placeholder'), c = document.createElement('canvas').getContext('2d'); c.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; const cs = getComputedStyle(i); return { need: c.measureText(i.placeholder).width, have: i.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), tr: s.textTransform }; });
  ok(room.need <= room.have && room.tr === 'none', `${lang} the code box shows its words whole: ${JSON.stringify(room)}`); ok(await wide(p.page), `${lang} front not wider than the phone`);
  await shot(p.page, `${lang}-front-m`);
  /* the host */
  const h = await open(1366, 768, lang); await h.page.goto(BASE + L + 'room/'); await h.page.click('.fo-actions .btn.solid'); await h.page.waitForSelector('.fo-host .hl-lob .fo-qr');
  const code = await h.page.$$eval('.hl-how .hl-keys .hl-k', (x) => x.map((i) => i.textContent).join(''));
  const link = `https://logicers.com/find-out/${L}room/#${code}`;
  ok((await h.page.textContent('.hl-site')) === 'logicers.com' && (await h.page.textContent('.hl-sub')) === W.from10, `${lang} where to go, and that ten people are needed`);
  await h.page.click('.hl-acts .btn'); await h.page.waitForTimeout(100); ok((await h.page.evaluate(() => navigator.clipboard.readText())) === link && (await h.page.textContent('.hl-acts .btn')) === C.portrait.link_copied, `${lang} the link is copied`);
  ok(await wide(h.page), `${lang} lobby not wider than the screen`); await shot(h.page, `${lang}-lobby-d`);
  ok((await h.page.title()) === W.your_room + ' | Logicers' && (await h.page.textContent('.hl-how h1')) === W.your_room, `${lang} the host's screen says whose room it is`);
  /* a phone joins by the code */
  await p.page.fill('.fo-roomjoin input', code.toLowerCase()); await p.page.click('.fo-roomjoin .btn'); await p.page.waitForSelector('.fo-roomnotice');
  ok((await p.page.title()) === W.join_title + ' | Logicers' && (await p.page.textContent('h1')) === W.join_title, `${lang} who joins reads "${W.join_title}": ${await p.page.title()}`); ok(await wide(p.page), `${lang} joined, not wider than the phone`);
  await shot(p.page, `${lang}-joined-m`);
  await h.page.waitForFunction(() => { const b = document.querySelector('.live-host-go'); return b && !b.disabled; }); ok(await h.page.$('.hl-crowd'), `${lang} the keys`); await h.page.click('.live-host-go');
  /* the games run: the code, the QR and the line are still there, and a second phone gets in */
  await h.page.waitForSelector('.hl-late .fo-qr');
  ok((await h.page.textContent('.hl-rc b')) === code && await h.page.isVisible('.hl-rc') && await h.page.isVisible('.hl-late .fo-qr'), `${lang} the code and the QR stay after Start`);
  await h.page.click('.hl-rc'); await h.page.waitForSelector('#dlg-code[open] .fo-qr'); ok((await h.page.$$eval('#dlg-code .hl-k', (x) => x.map((i) => i.textContent).join(''))) === code, `${lang} pressed, the code shows large`); await h.page.click('#dlg-code .close');
  ok(await wide(h.page), `${lang} play not wider than the screen`); await shot(h.page, `${lang}-play-d`);
  const q = await open(375, 740, lang); await q.page.goto(BASE + L + 'room/#' + code); await q.page.waitForSelector('.fo-roomnotice');
  await h.page.waitForFunction((t) => document.querySelector('.live-host-say').textContent.trim() === t, W.done_of.replace('{done}', '0').replace('{joined}', '2'), { timeout: 8000 }).then(() => ok(true), () => ok(false, `${lang} the late phone is counted`));
  ahead += 61000; await h.page.evaluate((x) => { const d = Date.now.bind(Date); Date.now = () => d() + x; }, ahead); await h.page.waitForFunction(() => !document.querySelector('.live-host-go').disabled); await h.page.click('.live-host-go');
  await h.page.waitForFunction(() => document.body.dataset.ph === 'reveal'); ok(await h.page.isVisible('.hl-rc'), `${lang} the code at the reveal too`); await shot(h.page, `${lang}-reveal-d`);
  await h.page.click('.live-host-alt'); await h.page.waitForSelector('#dlg-end[open]');
  ok((await h.page.textContent('#dlg-end .actions [data-close]')) === W.end_no && (await h.page.textContent('#dlg-end .close')) === '×', `${lang} the sure-sheet's buttons`); await h.page.click('#end-yes');
  await h.page.waitForFunction((t) => (document.querySelector('.fo-host .hl-sub') || {}).textContent === t, W.ended); ok(!(await h.page.$('.hl-rows')), `${lang} no list of "opens at 10" when no game reached ten`); await h.page.waitForTimeout(500); await shot(h.page, `${lang}-ended-d`); ok(!(await h.page.isVisible('.hl-rc')), `${lang} an ended room asks nobody in`);
  /* the phone goes on with one button (26 Dec 2026), and a host who comes back days later finds the page for a new room */
  const on = '.fo-roombox .fo-actions a.btn.solid'; await q.page.waitForSelector('.fo-roombox .fo-help-btn', { state: 'hidden', timeout: 9000 }).then(() => q.page.waitForSelector(on, { timeout: 2000 })).then(() => ok(true), () => ok(false, `${lang} a button after the room has ended`));
  ok(/^\.\.\/[a-z]+\/$/.test(await q.page.$eval(on, (a) => a.getAttribute('href'))) && !(await q.page.isVisible('.fo-roombox .fo-help-btn')) && !(await q.page.isVisible('.fo-roombox > b')), `${lang} one way on, nothing to leave`); await shot(q.page, `${lang}-ended-m`);
  ahead += 26 * 3600e3; await h.page.reload(); await h.page.waitForSelector('.fo-roomjoin input', { timeout: 9000 }).then(() => ok(true), () => ok(false, `${lang} a room that is gone opens the page for a new one`));
  for (const x of [p, h, q]) { ok(!x.errors.length, `${lang} ${x.errors}`); await x.ctx.close(); }
}
await browser.close(); api.close(); site.close();
console.log(`Find outs room: ${n - bad} of ${n} pass`); process.exit(bad ? 1 : 0);
