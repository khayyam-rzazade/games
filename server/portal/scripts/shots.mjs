#!/usr/bin/env node
/* A picture of each game (chat Passport, 17 Dec 2026; claude/play-best-14dec.md P3; src/shots.js).

   It reads the live list (play.logicers.com/api/langs, then /api/<lang>/games in pages of 100: every listed game, Logicers' own too) and
   opens each game's address once, in a browser of its own, at 1200 x 750 and in the game's language: it waits for the page's load and
   3 seconds, clicks nothing, puts cookie boxes (unanswered: nothing is agreed to) and ads out of sight for the picture, and takes one, at
   half size (600 x 375), a JPEG of 70 KB at most. The browser says what it is; a site that turns it away stays without a picture. Not kept: a page that did not open, one that ended on
   another site, and a near-blank one (one colour over 98.5% of it). Four games at a time, one site at a time, 1 s between two of a site.
   It keeps what was refused, and why, in notes/shots-<day>.json (no pictures in it). Without internet it waits, and goes on by itself.

   Scam pop-ups (23 Dec 2026; claude/maker-outreach-23dec.md): every address a page asks for is noted, its frames' and its pop-ups' too, so a
   pop-up that another script brings is seen here, which the Worker's own look cannot (src/check.js SCAM_HOSTS, the one list of hosts). No
   picture is kept of such a page, and the run's end names it.
   --look  only looks, for all listed games: takes no picture, asks for no key, sends nothing. Pictures, films and fonts are not loaded, six
           games at a time, 5 seconds each after the page's load: about two hours for 4,800 games. At the end it prints three lists: a scam
           host asked for; a page or pop-up that says a scam's words, its host not in the list yet; gone to another site by itself. The
           lists and every host asked for are in notes/look-<day>.json. Ctrl+C stops it; it goes on when it is started again (within two days).

   Once, on the Mac:  cd ~/games/server/portal && npm i
   The browser: Playwright's own Chromium where it is there (npx playwright install chromium), else the Google Chrome of this computer:
   Playwright has none for an older macOS (13: "does not support chromium on mac13", Khayyam's Mac, 17 Dec 2026). Chrome runs hidden, in a new
   empty profile, so nobody's tabs, sign-ins or history are touched. SHOTS_CHROME=<path> names another one.
   The first fill, about an hour and a half (caffeinate keeps the Mac awake; it asks for the admin key first, unless ADMIN_KEY is set):
                      caffeinate -i node scripts/shots.mjs --send
   Each week:         npm run shots   (caffeinate -i node scripts/shots.mjs --new --send)
   The look:          npm run look    (caffeinate -i node scripts/shots.mjs --look)
   --send  the pictures go to the site as they are taken (POST /admin/shots, 40 a call), so a run that stops loses nothing: start it again
           with --new. Without --send nothing is sent: it only says how many it would keep and how much they weigh
   --new   only the games without a picture, and not those refused in the last 28 days (notes/shots-*.json); one that only did not
           answer in time is tried once more
   --site <a.com,b.com>  the games of these sites, the ones with a picture too: it is taken again (with --new: these and the new ones)
   --max <n>  the first n games only, for a try        --to <address>  another address (a local run)
   --out <folder>  the pictures are written there too, to look at */
import fs from "node:fs";
import readline from "node:readline";
import { fileURLToPath, pathToFileURL } from "node:url";
import { SHOT, SHOTS_MAX } from "../src/shots.js";
import { LOGICERS, LG_LANGS, lgEmbed } from "../src/logicers.js";
import { htmlLang } from "../src/langs.js";
import { site, scamsIn, SCAM_CARD } from "../src/check.js";

export const VIEW = { width: SHOT.w * 2, height: SHOT.h * 2 };
export const AGAIN_DAYS = 28, BLANK = 0.985;
const PARALLEL = 4, LOOKS = 6, GAP_MS = 1000, SETTLE_MS = 3000, LOOK_MS = 5000, SAVE_AT = 50, OPEN_MS = 20000, LOAD_MS = 15000, FONTS_MS = 5000, GAME_MS = 60000, SHUT_MS = 5000, FRESH_AT = 300;
export const STUCK = "the browser stood still";
const NET = /^(timeout|no answer|ERR_)/;                                   // it may be the line, not the game: tried once more, another day
const NOTES = fileURLToPath(new URL("../notes/", import.meta.url));

const host = (u) => { try { return new URL(u).hostname.toLowerCase(); } catch { return ""; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const shut = (x) => Promise.race([Promise.resolve(x.close()).catch(() => {}), sleep(SHUT_MS)]);
const alive = (b) => Promise.race([b.newContext().then((c) => { shut(c); return true; }, () => false), sleep(SHUT_MS * 2).then(() => false)]);

/* every listed game, once, the makers' and Logicers' own -> [{ id, lang, name, url, shot }]; Logicers' own at the address Play frames (the
   embed mode): their full pages ask a first visitor for the language, over the game */
export async function listedGames(get) {
  const langs = (await get("/api/langs")).langs.map((l) => l.code), out = [], seen = new Set();
  const take = (lang, games, at) => { for (const g of games || []) if (g.url && /^https?:\/\//.test(g.url) && !seen.has(g.id)) { seen.add(g.id); out.push({ id: g.id, lang, name: g.name, url: at ? at(g.url) : g.url, shot: g.shot || null, page: g.page || null }); } };
  for (const lang of langs) {
    if (LG_LANGS.includes(lang)) take(lang, (await get(`/api/${lang}/games?ids=${LOGICERS.filter((g) => g.lang === lang).map((g) => g.id).join(",")}`)).games, lgEmbed);
    for (let from = 0, page = 0; from !== null && page < 300; page++) {
      const d = await get(`/api/${lang}/games?from=${from}&n=100`);
      if (!d || d.ok === false) throw new Error("the list of " + lang + " did not come");
      take(lang, d.games);
      from = d.next === undefined ? null : d.next;
    }
  }
  return { langs, games: out };
}
/* the ids refused in the last AGAIN_DAYS days: files [{ name, text }] of notes/. One that did not answer (NET) counts from its second time;
   a blank one only if the same rule found it blank */
export function refusedLately(files, now) {
  const out = new Set(), late = new Map(), since = new Date(now - AGAIN_DAYS * 864e5).toISOString().slice(0, 10);
  for (const f of files) {
    const m = /^shots-(\d{4}-\d{2}-\d{2})\.json$/.exec(f.name);
    if (!m || m[1] <= since) continue;
    try {
      const d = JSON.parse(f.text);
      for (const r of d.refused || []) if (NET.test(r.e)) late.set(r.id, (late.get(r.id) || 0) + (r.n || 1)); else if (r.e !== "blank" || d.blank === BLANK) out.add(r.id);
    } catch { /* not ours */ }
  }
  for (const [id, n] of late) if (n > 1) out.add(id);
  return out;
}
export const pick = (games, o) => games.filter((g) => o.sites && o.sites.includes(site(host(g.url))) || (o.onlyNew ? !g.shot && !o.refused.has(g.id) : !o.sites)).slice(0, o.max || Infinity);

/* in the game's page, before the picture: Google's ads (they float over the game, and are the ones of the Mac's town) and a cookie or
   consent box are put out of sight, never answered -> how many. Three ways to know a cookie box:
   the known tools' own boxes; an id or class that says consent, on something that floats; and a small floating box with a button whose
   words speak of cookies. Never one that holds the page itself (a main, a canvas, a box to type in, a keyboard's buttons, most of the page's words) */
export function hideOver() {
  const ADS = "ins.adsbygoogle,.google-auto-placed,[id^=google_ads_iframe],[id^=div-gpt-ad]";
  const KNOWN = "#onetrust-consent-sdk,.fc-consent-root,.qc-cmp2-container,#CybotCookiebotDialog,#CybotCookiebotDialogBodyUnderlay,#usercentrics-root,#usercentrics-cmp-ui,#didomi-host,[id^=sp_message_container],#cmpbox,#cmpbox2,#cmpwrapper,.cky-consent-container,.cky-overlay,#cmplz-cookiebanner-container,#cookie-notice,#cookie-law-info-bar,.cc-window,#cc-main,#cc--main,.klaro,#iubenda-cs-banner,#axeptio_overlay,#tarteaucitronRoot,#BorlabsCookieBox,#truste-consent-track,#ez-cookie-dialog-wrapper,#moove_gdpr_cookie_info_bar,.termly-styles-root,#silktide-wrapper,#stcm-wrapper,#stcm-banner,#stcm-backdrop,#stcm-icon";
  const NAMED = ["cookie", "consent", "gdpr", "rgpd"].map((w) => `[id*=${w} i],[class*=${w} i]`).join(",");
  const WORDS = /cookie|gdpr|rgpd|dsgvo|кук[иі]|бисквитк|çerez|μπισκότ|עוגיות|كوكيز|ملفات تعريف|クッキー|쿠키|คุกกี้|कुकी/i, HOLDS = "main,canvas,h1,input:not([type=checkbox]):not([type=hidden]),textarea";
  const all = String(document.body && document.body.textContent || "").length, gone = new Set();
  const floats = (e) => { const p = getComputedStyle(e).position; return p === "fixed" || p === "sticky" || e.tagName === "DIALOG" && e.open; };
  const page = (e) => e === document.body || e === document.documentElement || !!e.querySelector(HOLDS) || e.querySelectorAll("button").length > 12;
  const hide = (e) => { if (!gone.has(e)) { gone.add(e); e.style.setProperty("display", "none", "important"); } };
  for (const e of document.querySelectorAll(ADS)) if (!e.querySelector("main,canvas")) hide(e);
  for (const e of document.querySelectorAll(KNOWN)) if (e !== document.body && e !== document.documentElement && !e.querySelector("main,canvas")) hide(e);
  for (const e of document.querySelectorAll(NAMED)) {
    let up = e;
    while (up && up !== document.body && !floats(up)) up = up.parentElement;
    if (up && up !== document.body && !page(up) && (up === e || up.textContent.length < all / 2)) hide(up);
  }
  for (const e of document.querySelectorAll("div,section,aside,dialog,footer,form,p")) {
    if (!floats(e) || page(e) || !e.querySelector("button,[role=button],a,input[type=button]")) continue;
    const t = e.textContent.trim();
    if (t.length < 1500 && (t.length < all / 2 || t.length < 400) && WORDS.test(t)) hide(e);
  }
  return gone.size;
}

/* in a page of the browser: the picture at half size as a JPEG, or { blank: true }. One colour: the pixels within 10 of the most common one */
export async function shrink({ b64, w, h, max, blank }) {
  const bin = atob(b64), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const img = await createImageBitmap(new Blob([bytes], { type: "image/png" }));
  const draw = (W, H) => { const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; x.drawImage(img, 0, 0, W, H); return { c, x }; };
  const px = draw(img.width, img.height).x.getImageData(0, 0, img.width, img.height).data, n = px.length / 4;
  const bins = new Uint32Array(32768), sum = [0, 0, 0];
  for (let i = 0; i < px.length; i += 4) bins[(px[i] >> 3) << 10 | (px[i + 1] >> 3) << 5 | px[i + 2] >> 3]++;
  let top = 0;
  for (let i = 1; i < bins.length; i++) if (bins[i] > bins[top]) top = i;
  for (let i = 0; i < px.length; i += 4) if (((px[i] >> 3) << 10 | (px[i + 1] >> 3) << 5 | px[i + 2] >> 3) === top) { sum[0] += px[i]; sum[1] += px[i + 1]; sum[2] += px[i + 2]; }
  const [r, g, b] = sum.map((s) => s / bins[top]);
  let same = 0;
  for (let i = 0; i < px.length; i += 4) if (Math.abs(px[i] - r) <= 10 && Math.abs(px[i + 1] - g) <= 10 && Math.abs(px[i + 2] - b) <= 10) same++;
  if (same / n > blank) return { blank: true };
  const { c } = draw(w, h);
  for (const q of [0.82, 0.74, 0.66, 0.58, 0.5, 0.42, 0.34, 0.26]) {
    const out = new Uint8Array(await (await new Promise((ok) => c.toBlob(ok, "image/jpeg", q))).arrayBuffer());
    if (out.length > max) continue;
    let s = "";
    for (let i = 0; i < out.length; i += 0x8000) s += String.fromCharCode.apply(null, out.subarray(i, i + 0x8000));
    return { data: btoa(s), bytes: out.length };
  }
  return { big: true };
}

/* every host a page asks for: its own requests, its frames' and those of the windows it opens (each closed at once) -> a set, filled as they come */
export function hostsOf(ctx, page) {
  const out = new Set(), note = (u) => { const h = host(u); if (h) out.add(h); };
  ctx.on("request", (r) => note(r.url()));
  ctx.on("page", (p) => { if (p !== page) { note(p.url()); p.close().catch(() => {}); } });
  return out;
}
/* what the fake boxes say, for a host the list does not have yet. In the page: its title and the words one can read in it */
export const SAYS = /confirm (?:that )?you(?:'|’)?(?:re| are) (?:not a robot|human)|your bonus (?:has been|is|was) approved|\(\d\) new message|(?:click|press|tap) .{0,3}allow.{0,3} (?:to|if you)/i;
export const wordsIn = () => document.title + "\n" + (document.body ? document.body.innerText.slice(0, 100000) : "");

/* the look alone at one game (--look) -> { id, ok: true, hosts, scams: [sites of the list], says: the words | "", moved: a site | "" }
   | { id, ok: false, url, e, hosts, scams } */
export async function lookAt(browser, g, most = GAME_MS) {
  let ctx = null, page = null, over = false, hosts = new Set();
  const no = (e) => ({ id: g.id, ok: false, url: g.url, e, hosts: [...hosts], scams: scamsIn([...hosts].join(" ")) });
  try {
    const work = (async () => {                                            // the window too: a browser that stands still never opens one (24 Dec 2026)
      const c = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 1, colorScheme: "light", locale: htmlLang(g.lang), acceptDownloads: false, serviceWorkers: "block" });
      if (over) { shut(c); return null; }
      ctx = c;
      await ctx.route("**/*", (r) => (/^(image|media|font)$/.test(r.request().resourceType()) ? r.abort() : r.continue()).catch(() => {}));
      page = await ctx.newPage();
      hosts = hostsOf(ctx, page);
      page.on("dialog", (d) => d.dismiss().catch(() => {}));
      const res = await page.goto(g.url, { waitUntil: "domcontentloaded", timeout: OPEN_MS });
      if (!res || res.status() >= 400) return no("page " + (res ? res.status() : "none"));
      await page.waitForLoadState("load", { timeout: LOAD_MS }).catch(() => {});
      await page.waitForTimeout(LOOK_MS);
      const texts = await Promise.all(page.frames().map((f) => Promise.race([f.evaluate(wordsIn).catch(() => ""), sleep(FONTS_MS).then(() => "")])));
      const to = site(host(page.url())), own = site(host(g.url));
      return { id: g.id, ok: true, hosts: [...hosts], scams: scamsIn([...hosts].join(" ")), says: ((SAYS.exec(texts.join("\n")) || [])[0] || "").replace(/\s+/g, " "), moved: to && to !== own ? to : "" };
    })();
    work.catch(() => {});
    return await Promise.race([work, sleep(most).then(() => { over = true; return no(page ? "timeout" : STUCK); })]);
  } catch (e) {
    const m = String(e && e.message || e);
    return no(/Timeout/i.test(m) ? "timeout opening" : (/net::(ERR_[A-Z_]+)/.exec(m) || [])[1] || "no answer");
  } finally { if (ctx) await shut(ctx); }
}
/* the three lists, as lines to read: rows [{ g, r }], one game in the first list it belongs to */
export function lookLines(rows) {
  const out = [], line = (what, g) => `  ${what} · ${g.name} (${g.lang}) · ${g.url}${g.page ? " · " + g.page : ""}`;
  const part = (title, list, what) => { out.push(`${title}: ${list.length || "none"}`); for (const { g, r } of list) out.push(line(what(r), g)); };
  const scam = rows.filter(({ r }) => r.scams.length), says = rows.filter(({ r }) => !r.scams.length && r.says), moved = rows.filter(({ r }) => !r.scams.length && !r.says && r.moved);
  part("Scam pop-ups", scam, (r) => r.scams.join(", "));
  part("A scam's words, its host not in the list yet", says, (r) => `"${r.says}"`);
  part("Gone to another site by itself", moved, (r) => r.moved);
  return out;
}

/* one game -> { id, ok: true, data, bytes } | { id, ok: false, url, e } */
export async function takeShot(browser, helper, g, most = GAME_MS) {
  const no = (e) => ({ id: g.id, ok: false, url: g.url, e });
  let ctx = null, page = null, over = false;
  try {
    const work = (async () => {
      const c = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 1, colorScheme: "light", locale: htmlLang(g.lang), acceptDownloads: false, serviceWorkers: "block" });
      if (over) { shut(c); return null; }
      ctx = c;
      page = await ctx.newPage();
      const hosts = hostsOf(ctx, page);                                          // a window it opens by itself is closed
      page.on("dialog", (d) => d.dismiss().catch(() => {}));
      const res = await page.goto(g.url, { waitUntil: "domcontentloaded", timeout: OPEN_MS });
      if (!res || res.status() >= 400) return no("page " + (res ? res.status() : "none"));
      await page.waitForLoadState("load", { timeout: LOAD_MS }).catch(() => {});     // a page that never ends loading is taken as it stands
      await page.waitForTimeout(SETTLE_MS);
      const scams = scamsIn([...hosts].join(" "));
      if (scams.length) return no(SCAM_CARD + scams.join(", "));
      if (site(host(page.url())) !== site(host(g.url))) return no("moved");
      await Promise.race([page.evaluate(() => document.fonts.ready.then(() => 1)).catch(() => 0), sleep(FONTS_MS)]);   // a font that never comes
      if (await page.evaluate(hideOver).catch(() => 0)) await page.waitForTimeout(200);
      const png = await page.screenshot({ type: "png", timeout: 15000 });
      const r = await helper.evaluate(shrink, { b64: png.toString("base64"), w: SHOT.w, h: SHOT.h, max: SHOT.max, blank: BLANK });
      return r.data ? { id: g.id, ok: true, data: r.data, bytes: r.bytes } : no(r.blank ? "blank" : "big");
    })();
    work.catch(() => {});
    return await Promise.race([work, sleep(most).then(() => { over = true; return no(page ? "timeout" : STUCK); })]);
  } catch (e) {
    const m = String(e && e.message || e);
    return no(/Timeout/i.test(m) ? (/goto/.test(m) ? "timeout opening" : "timeout picture") : (/net::(ERR_[A-Z_]+)/.exec(m) || [])[1] || "no answer");
  } finally { if (ctx) await shut(ctx); }
}

/* some pictures -> the site: { set, skipped: [{ id, e }] }; a call that gets no answer is tried three times */
export async function send(rows, to, key, f, pause) {
  f = f || fetch;
  const body = JSON.stringify({ key, shots: rows.map((r) => ({ id: r.id, data: r.data })) });
  for (let n = 1; ; n++) {
    let r = null;
    try {
      const res = await f(to.replace(/\/+$/, "") + "/admin/shots", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      r = await res.json().catch(() => ({ ok: false, e: "answer " + res.status }));
    } catch (e) { r = { ok: false, e: "no answer" }; }
    if (r.ok) return { set: r.set, skipped: (r.skipped || []).map((s) => ({ id: rows[s.i].id, e: s.e })) };
    if (n >= 3 || !/^(answer|no answer|server)/.test(String(r.e))) throw new Error("the site said: " + r.e);
    await sleep(pause === undefined ? 5000 : pause);
  }
}

/* the browser: the one SHOTS_CHROME names, else Playwright's own, else this computer's Google Chrome */
export async function launch(chromium, named) {
  const o = { args: ["--mute-audio"] };
  if (named) return chromium.launch(Object.assign({ executablePath: named }, o));
  try { return await chromium.launch(o); } catch (e) { if (!/Executable doesn't exist|playwright install/i.test(String(e && e.message || e))) throw e; }
  try { return await chromium.launch(Object.assign({ channel: "chrome" }, o)); } catch (e) { throw new Error("No browser to take the pictures with: install Google Chrome, or npx playwright install chromium. " + String(e && e.message || e).split("\n")[0]); }
}

/* one browser for all the workers. A new one when it fell, when it stood still (bad) and after every FRESH_AT games: one that opened 2,900 on
   24 Dec 2026 stopped answering, and the look stood still with it. take() before a game, give(b) after it; the old one is closed when its last
   game is done. good(b, e): is what it said of a game worth keeping, or is the game looked at again in a new one */
export function browsers(start, o) {
  o = Object.assign({ fresh: FRESH_AT, say: console.log }, o);
  const use = new Map(), bad = new Set(), old = (b) => bad.has(b) || use.has(b) && use.get(b).all >= o.fresh;
  let up = start();
  up.catch(() => {});
  const close = (b) => { use.delete(b); return shut(b); };
  return {
    first: () => up,
    async good(b, e) {
      if (e === STUCK || e === "timeout" && !(await alive(b))) this.bad(b);   // the page has shorter limits of its own: over the whole minute, ask the browser
      return b.isConnected() && !bad.has(b);
    },
    async take() {
      const was = up, b = await was.catch(() => null);
      if (up === was && (!b || !b.isConnected() || old(b))) { up = start(); up.catch(() => {}); if (b && !(use.get(b) || {}).now) close(b); }
      const now = await up, u = use.get(now) || { now: 0, all: 0 };
      use.set(now, u); u.now++; u.all++;
      return now;
    },
    give(b) { const u = use.get(b); if (u && !--u.now && old(b)) up.then((n) => { if (n !== b) close(b); }, () => {}); },
    bad(b) { if (!bad.has(b)) { bad.add(b); o.say("  The browser stood still. A new one; it goes on by itself."); shut(b); } },
    async end() { const b = await up.catch(() => null); await Promise.all([...new Set([...use.keys(), b])].filter(Boolean).map(shut)); }
  };
}

const args = process.argv.slice(2);
const argOf = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
function ask(q) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(q)) rl.output.write(s); };
    rl.question(q, (a) => { rl.close(); process.stdout.write("\n"); resolve(a.trim()); });
  });
}

/* is the line there? If not, it waits for it, all the workers on the same wait -> did it wait */
export function lineOf(base, o) {
  o = Object.assign({ f: fetch, every: 15000, most: 480, say: console.log }, o);
  const there = async () => { try { await o.f(base.replace(/\/+$/, "") + "/api/langs", { signal: AbortSignal.timeout(10000) }); return true; } catch { return false; } };
  let waiting = null;
  return () => waiting || (waiting = (async () => {
    if (await there()) return false;
    o.say("  No internet. Waiting; it goes on by itself.");
    for (let n = 0; n < o.most; n++) { await sleep(o.every); if (await there()) { o.say("  The internet is back."); return true; } }
    throw new Error("no internet for two hours");
  })().finally(() => { waiting = null; }));
}

/* the games by site, the biggest sites first: one site is always one worker's, so never two pages of it at once */
export function bySite(games) {
  const m = new Map();
  for (const g of games) { const h = site(host(g.url)); if (!m.has(h)) m.set(h, []); m.get(h).push(g); }
  return [...m.values()].sort((a, b) => b.length - a.length);
}
/* the notes of a look, as short as they can be: { when, base, of, left: the ids still to look at (a run that stopped), rows: what was found
   or did not open, hosts: { host: [how many games asked for it, the first five] } } */
export const lookNotes = (o) => ({ when: new Date().toISOString(), base: o.base, of: o.of, seen: o.seen, left: o.left, rows: o.rows, hosts: Object.fromEntries([...o.hosts.entries()].sort((a, b) => b[1][0] - a[1][0])) });

/* --look: every listed game but Logicers' own, looked at once */
async function look(BASE) {
  let chromium;
  try { ({ chromium } = await import("playwright")); } catch { throw new Error("Playwright is not here yet. Once: npm i"); }
  const pool = browsers(() => launch(chromium, process.env.SHOTS_CHROME));
  console.log("Browser: " + (await pool.first()).version());
  const line = lineOf(BASE);
  await line();
  const all = await listedGames(async (path) => (await fetch(BASE.replace(/\/+$/, "") + path)).json());
  const sites = argOf("--site") ? argOf("--site").split(",").map((s) => site(s.trim().toLowerCase())) : null;
  const games = pick(all.games.filter((g) => !g.id.startsWith("lg-")), { refused: new Set(), max: +argOf("--max") || 0, sites });
  const day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10), known = new Map(games.map((g) => [g.id, g]));
  let file = NOTES + "look-" + day(0) + ".json", was = null;
  if (!sites && !argOf("--max")) for (const n of [0, 1, 2]) {              // a run that stopped goes on
    try { const d = JSON.parse(fs.readFileSync(NOTES + "look-" + day(n) + ".json", "utf8")); if (d.base === BASE && d.left && d.left.length) { was = d; file = NOTES + "look-" + day(n) + ".json"; } } catch { /* none that day */ }
    if (was) break;
  }
  const rows = was ? was.rows.filter((r) => known.has(r.id)) : [], hosts = new Map(was ? Object.entries(was.hosts) : []), left = new Set(was ? games.map((g) => g.id).filter((id) => was.left.includes(id)) : known.keys());
  const queue = bySite(games.filter((g) => left.has(g.id))), of = left.size, before = was ? was.seen : 0, t0 = Date.now();
  console.log(`${games.length} listed games in ${all.langs.length} languages; ${was ? "going on with the look of " + was.when.slice(0, 10) + ": " : ""}to look at: ${of}.`);
  let done = 0, failed = null;
  const save = () => fs.writeFileSync(file, JSON.stringify(lookNotes({ base: BASE, of: games.length, seen: before + done, left: [...left], rows, hosts }), null, 1));
  process.once("SIGINT", () => { save(); console.log(`\nStopped at ${before + done} of ${games.length}. Everything is saved. Go on with: npm run look`); process.exit(130); });
  const worker = async () => {
    while (queue.length && !failed) for (const g of queue.shift()) {
      if (failed) return;
      let r;
      for (let n = 0; n < 4; n++) {                                        // the line was away, or the browser fell or stood still: the same game again
        const b = await pool.take().catch((e) => { failed = failed || e; });
        if (failed) { if (b) pool.give(b); return; }
        r = await lookAt(b, g);
        const good = await pool.good(b, r.e);
        pool.give(b);
        if (r.ok || good && (!NET.test(r.e) || !(await line().catch((e) => { failed = failed || e; return false; })))) break;
      }
      if (failed) return;
      left.delete(g.id); done++;
      for (const h of r.hosts) { const x = hosts.get(h) || [0]; x[0]++; if (x.length < 6) x.push(g.id); hosts.set(h, x); }
      if (!r.ok || r.scams.length || r.says || r.moved) rows.push({ id: g.id, e: r.e, scams: r.scams.length ? r.scams : undefined, says: r.says || undefined, moved: r.moved || undefined });
      if (done % SAVE_AT === 0) save();
      if (done % 100 === 0) console.log(`  ${done} of ${of}, ${Math.round((Date.now() - t0) / 60000)} min`);
      await sleep(GAP_MS);
    }
  };
  try { await Promise.all(Array.from({ length: LOOKS }, worker)); } finally { save(); await pool.end(); }
  if (failed) throw new Error(`stopped: ${failed.message}. Go on with: npm run look`);
  const found = rows.map((r) => ({ g: known.get(r.id), r: { scams: r.scams || [], says: r.says || "", moved: r.moved || "" } }));
  console.log(`\nLooked at ${before + done} games in ${Math.round((Date.now() - t0) / 60000)} min; ${rows.filter((r) => r.e).length} did not open.\n`);
  for (const l of lookLines(found)) console.log(l);
  console.log(`\nEverything: ${file}`);
}

async function main() {
  const BASE = argOf("--to") || process.env.PLAY_BASE || "https://play.logicers.com", sending = args.includes("--send"), out = argOf("--out");
  if (args.includes("--look")) return look(BASE);
  let chromium;
  try { ({ chromium } = await import("playwright")); } catch { throw new Error("Playwright is not here yet. Once: npm i"); }
  const pool = browsers(() => launch(chromium, process.env.SHOTS_CHROME));  // first of all: without a browser there is nothing to ask a key for
  console.log("Browser: " + (await pool.first()).version());
  const line = lineOf(BASE);
  await line();
  const key = sending ? process.env.ADMIN_KEY || (await ask("Admin key: ")) : "";
  if (sending) {                                                          // the key is right before an hour and a half of work: an empty list answers "shots"
    const r = await (await fetch(BASE.replace(/\/+$/, "") + "/admin/shots", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, shots: [] }) })).json().catch(() => ({ e: "no answer" }));
    if (r.e !== "shots") throw new Error("the site said: " + r.e);
  }
  const getJson = async (path) => (await fetch(BASE.replace(/\/+$/, "") + path)).json();
  const files = fs.readdirSync(NOTES).filter((n) => /^shots-.*\.json$/.test(n)).map((name) => ({ name, text: fs.readFileSync(NOTES + name, "utf8") }));
  const all = await listedGames(getJson);
  const games = pick(all.games, { onlyNew: args.includes("--new"), refused: refusedLately(files, Date.now()), max: +argOf("--max") || 0, sites: argOf("--site") ? argOf("--site").split(",").map((s) => site(s.trim().toLowerCase())) : null });
  console.log(`${all.games.length} listed games in ${all.langs.length} languages; pictures to take: ${games.length}.`);
  if (!games.length) { await pool.end(); return; }
  if (out) fs.mkdirSync(out, { recursive: true });

  const queue = bySite(games);
  const refused = [], ready = [];
  let done = 0, kept = 0, bytes = 0, set = 0, sends = Promise.resolve(), failed = null;
  const t0 = Date.now();
  const sure = async (part) => {                                          // a call the line lost is sent again when the line is back
    for (let n = 0; ; n++) try { return await send(part, BASE, key); } catch (e) { if (n > 9 || !/no answer/.test(e.message)) throw e; await line(); }
  };
  const flush = (last) => {
    while (sending && ready.length >= (last ? 1 : SHOTS_MAX)) {
      const part = ready.splice(0, SHOTS_MAX);
      sends = sends.then(() => (failed ? null : sure(part))).then((r) => { if (r) { set += r.set; for (const s of r.skipped) refused.push({ id: s.id, e: s.e }); } }).catch((e) => { failed = failed || e; });
    }
  };
  const worker = async () => {
    let b = null, helper = null;
    while (queue.length && !failed) {
      const list = queue.shift();
      for (const g of list) {
        if (failed) break;
        let r;
        for (let n = 0; n < 4; n++) {
          const now = await pool.take().catch((e) => { failed = failed || e; });
          if (failed) { if (now) pool.give(now); break; }
          if (now !== b || !helper || helper.isClosed()) { b = now; helper = await Promise.race([b.newContext().then((c) => c.newPage()).catch(() => null), sleep(GAME_MS).then(() => null)]); }
          r = helper ? await takeShot(b, helper, g) : { id: g.id, ok: false, url: g.url, e: STUCK };
          const good = await pool.good(b, r.e);
          pool.give(b);
          if (!good && !r.ok) continue;
          if (r.ok || !NET.test(r.e)) break;
          const waited = await line().catch((e) => { failed = failed || e; return false; });
          if (failed || !(waited || (!n && /^ERR_(INTERNET|NETWORK|SOCKET)/.test(r.e)))) break;        // the line was away: the same game again
        }
        if (failed && !(r && r.ok)) break;
        if (r.ok) {
          kept++; bytes += r.bytes;
          if (out) fs.writeFileSync(out + "/" + r.id + ".jpg", Buffer.from(r.data, "base64"));
          if (sending) { ready.push(r); flush(false); }
        } else refused.push({ id: r.id, url: r.url, e: r.e });
        if (++done % 100 === 0) console.log(`  ${done} of ${games.length}, kept ${kept}, ${Math.round((Date.now() - t0) / 60000)} min`);
        if (list.length > 1) await sleep(GAP_MS);                         // one site, one page at a time
      }
    }
  };
  try { await Promise.all(Array.from({ length: PARALLEL }, worker)); } finally { flush(true); await sends; await pool.end(); }

  const day = new Date().toISOString().slice(0, 10), file = NOTES + "shots-" + day + ".json";
  let before = [];
  try { before = JSON.parse(fs.readFileSync(file, "utf8")).refused || []; } catch { /* the day's first run */ }
  const now = new Set(games.map((g) => g.id)), tries = new Map(before.map((r) => [r.id, r.n || 1]));
  for (const r of refused) if (NET.test(r.e)) r.n = (tries.get(r.id) || 0) + 1;
  fs.writeFileSync(file, JSON.stringify({ when: new Date().toISOString(), base: BASE, blank: BLANK, of: done, kept, bytes, refused: before.filter((r) => !now.has(r.id)).concat(refused) }, null, 1));
  console.log(`Kept ${kept} of ${done}: ${(bytes / 1048576).toFixed(1)} MB, ${Math.round(bytes / Math.max(1, kept) / 1024)} KB each on average, in ${Math.round((Date.now() - t0) / 60000)} min.`);
  const why = new Map();
  for (const r of refused) { const k = String(r.e); why.set(k, (why.get(k) || 0) + 1); }
  console.log("Not kept: " + ([...why.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(", ") || "none") + `. Details: ${file}`);
  const scam = refused.filter((r) => String(r.e).startsWith(SCAM_CARD));
  if (scam.length) console.log("Scam pop-ups, look at these: " + scam.map((r) => `${r.url} (${r.e.slice(SCAM_CARD.length)})`).join(", "));
  if (sending) console.log(`Written on the site: ${set}.`);
  if (failed) throw new Error(`stopped: ${failed.message}. What was sent is kept; go on with: npm run shots`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().then(() => process.exit(0), (e) => { console.error(e.message || e); process.exit(1); });
