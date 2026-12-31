/* Play Logicers — the Worker (logicers-portal: a Cloudflare Worker with a D1 database), which serves every page of
   play.logicers.com from the server, the API, the queue and the nightly job. Chat A, 19 Nov 2026. The plan and the
   contract: the project doc claude/play-logicers-plan.md, sections 2 and 3. README.md lists every route and error key.

   Pages (HTML, rendered here, cached at the edge 5 minutes under a key that carries the deploy's version, never kept by a
   browser without asking again; the numbers come live from /api/counts):
     /                      the wall, Play Logicers
     /<lang>/               a language's page (Play Español); a language that is not open: 302 to /
     /<lang>/<kind>/        one kind in that language (a kind with no game: 404); /<lang>/<kind>/2/ ... its next pages (chat Links)
     /<lang>/<topic>/       one topic in that language (chat Topics, 6 Dec 2026; topics.js: English only; fewer than TOPIC_MIN
                            listed games: 404), paged as the kinds
     /<lang>/g/<slug>/      one game (a hidden, dead or rejected one: 410)
     /khayyam/              Khayyam's own page (khayyam.js)
     /about/                About (English; ?l=<code> adds one line in that language)
     /admin/                the queue (English, never indexed, never cached)
     /claim/?g=<id>         claim a game with a line on its page (the game's language, never indexed, never cached; chat J,
                            20 Nov 2026; in the game's language since chat N, 22 Nov 2026)
     /claim/<token>/        claim a game with the single-use link of the weekly email (the same)
     /maker/                the maker's form: name, a game's line, kind and logo (?l=, else the browser's language; the key
                            stays on the device)
     /m/<slug>/             a maker's page: the name and the games as coins (?l=<code>: its words; noindex for now; chat J)
     /p/<id>/<h>.<ext>      a game's logo, once a key said yes (pics.js)
     /s/<id>/<h>.jpg        a listed game's picture, its page as it opens (shots.js; chat Passport, 17 Dec 2026)
     /b/<id>.svg            a listed game's optional badge (?d=1: for dark pages), kept a day, nothing counted (badge.js;
                            chat X, 23 Nov 2026)
     /s/<code>/             a list (chat Lists, 7 Dec 2026; src/spaces.js, space_pages.js): /s/<code>/embed/ its frame for other
                            sites, /s/<code>/qr.svg its link as a QR code; hidden: 410; none: 404
     /sitemap.xml  /sitemap-root.xml  /<lang>/sitemap.xml  /robots.txt  /health
     anything else: 404 in the page's language
   Static files under /a/ (chat B) never reach this Worker (wrangler.jsonc run_worker_first: "!/a/*"). Every other path
   does; a path with a file extension that is not ours is passed to the static files (a favicon, say).
   POST (JSON):  /api/hit /api/view /api/add /api/report /api/vote (api.js)  /api/miss (search.js)  /api/claim/code /api/claim/check /api/claim/token
                 /api/rate /api/comment /api/comment/report /api/comment/delete (stars.js, chat Hooks)  /admin/comment (admin.js)
                 /api/time (back.js, chat Fix)    /api/result (results.js, chat Score)
                 /api/maker /api/maker/edit /api/maker/pic (claim.js, pics.js)    /admin/queue /admin/game /admin/act /admin/import
                 /admin/frames /admin/tags /admin/pic /admin/space /admin/icons /admin/shots /admin/how (admin.js; icons.js; shots.js; how.js)
                 /api/sp/make edit add delete join leave kick table member result report (spaces.js, chat Lists)
   GET (JSON):   /api/comments?g= (stars.js)  /api/sp/<code>  /api/sp/few?c= (spaces.js)  /api/langs  /api/<lang>/games  /api/<lang>/dice  /api/<lang>/today (the wall's card, chat Look)  /api/<lang>/names (search.js, chat S)  /api/counts
   Kept: see api.js and db.js. Never kept: an IP address, a user agent, the device id itself. Workers Logs stay off. */
import { json, bad, readJson, brake, isLocal, showNums, showVote, clock } from "./util.js";
import { onGoogle, NO_GOOGLE, OUT_DAY, OUT_UNTIL } from "./google.js";
import { GUIDES, GUIDE, guideSlugs } from "./guides.js";
import { indexNowKey } from "./indexnow.js";
import { PDL_CHECKED } from "./playdle.js";
import { rate, comment, commentReport, commentDelete, commentsApi } from "./stars.js";
import { time } from "./back.js";
import { result, chartOf } from "./results.js";
import { ensure, one, all, openSet, langData, wallData, gamesTotal, wallMore, raceData, gameBySlug, gameById, gameData, gameNumbers, makerData, indexable, insideOf, railData, KINDS } from "./db.js";
import { originOf } from "./check.js";
import { LANG, isLang, CODES } from "./langs.js";
import { FULL, bestLang } from "./words.js";
import { lgRowLang, lgShown, lgOfKind, lgForGame, lgEn, EN_LINE, LG_HOME, LG_GAMES } from "./logicers.js";
import { todayOf, todayJson, wallFill, WALL_MIN, RACE_TOP } from "./pages.js";
import { pageWall, pageRace, pageLang, pageKind, pageTopic, pageGame, pageInside, cspInside, setLook, pageAbout, pageKhayyam, pageGuide, pagePlaydle, pageNotFound, pageAdmin, pageClaim, pageClaimLink, pageMaker, pageMakerPublic, CSP, CSP_PUBLIC, CSP_ADMIN, ASSET, BRIDGE, cspPlay, KIND_MAX } from "./pages.js";
import { claimCode, claimCheck, claimToken, makerGet, makerEdit, makerPicApi, tokenGame } from "./claim.js";
import { servePic, PIC_BODY } from "./pics.js";
import { serveShot, SHOT_FILE } from "./shots.js";
import { badgeRoute } from "./badge.js";
import { hit, view, add, report, vote, langsApi, gamesApi, diceApi, countsApi } from "./api.js";
import { adminQueue, adminGame, adminAct, adminImport, adminFrames, adminTags, adminPic, adminSpace, adminStudio, adminIcons, adminShots, adminHow, adminComment } from "./admin.js";
import { namesApi, miss } from "./search.js";
import { nightly } from "./cron.js";
import { gotdKeep, gotdNight, MIDNIGHT } from "./gotd.js";
import { isTopic, topicsOn, TOPIC_MIN } from "./topics.js";
import { SP_POSTS, spGet, spFew, spaceRoute, featuredOf, sitemapSpaces } from "./spaces.js";

const SMALL = 8 * 1024, IMPORT = 1024 * 1024, ICONS_BODY = 4 * 1024 * 1024;   // /admin/icons: 40 pictures of 60 KB as base64; /admin/shots: 40 of 70 KB
const API_POSTS = { "/api/hit": hit, "/api/view": view, "/api/add": add, "/api/report": report, "/api/vote": vote, "/api/miss": miss,
  "/api/rate": rate, "/api/comment": comment, "/api/comment/report": commentReport, "/api/comment/delete": commentDelete,   // chat Hooks (stars.js)
  "/api/time": time,                                                    // chat Fix (back.js)
  "/api/result": result,                                                // chat Score (results.js)
  "/api/claim/code": claimCode, "/api/claim/check": claimCheck, "/api/claim/token": claimToken, "/api/maker": makerGet, "/api/maker/edit": makerEdit, "/api/maker/pic": makerPicApi, ...SP_POSTS };
const ADMIN_POSTS = { "/admin/queue": adminQueue, "/admin/game": adminGame, "/admin/act": adminAct, "/admin/import": adminImport, "/admin/frames": adminFrames, "/admin/tags": adminTags, "/admin/how": adminHow, "/admin/pic": adminPic, "/admin/space": adminSpace, "/admin/studio": adminStudio, "/admin/icons": adminIcons, "/admin/shots": adminShots, "/admin/comment": adminComment };
const siteOf = (env) => String(env.SITE || "https://play.logicers.com").replace(/\/+$/, "");

/* which browser pages may call: the portal itself; ALLOW_ORIGINS adds more ("localhost" lets http://localhost:* in, for
   tests and wrangler dev, and http://play.logicers.com, the Origin wrangler dev passes on). logicers.com may send /api/hit in phase 2 (plan section 3): add it then. */
export function originOk(env, origin) {
  if (!origin) return false;
  if (origin === siteOf(env)) return true;
  const extra = String(env.ALLOW_ORIGINS || "").split(/[,\s]+/).filter(Boolean);
  if (extra.includes(origin)) return true;
  /* wrangler dev rewrites a browser's Origin http://localhost:8787 to the route's host over http (seen on 19 Nov 2026) */
  return extra.includes("localhost") && (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) || origin === siteOf(env).replace(/^https:/, "http:"));
}
function cors(r, origin, env) {
  if (!origin || !originOk(env, origin)) return r;
  const o = new Response(r.body, r);
  o.headers.set("Access-Control-Allow-Origin", origin);
  o.headers.set("Vary", "Origin");
  return o;
}

/* ---- HTML answers ----
   How long a page lives (chat K, 20 Nov 2026): 5 minutes at the edge (s-maxage), and in a browser not at all without asking
   again (max-age=0, must-revalidate): the answer comes from the edge, so asking costs little, and a browser never shows the
   page from before an update (Khayyam's Safari kept Play Español for hours: Cloudflare's "Browser Cache TTL" had turned
   max-age=60 into four hours). The numbers on a page come live from /api/counts either way.
   Not exported: workerd takes every export of this file for a handler and refuses to start on a plain value. */
const HTML_CACHE = "public, max-age=0, must-revalidate, s-maxage=300";
function html(body, status, o) {
  o = o || {};
  const h = {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": o.cache || HTML_CACHE,
    "Content-Security-Policy": o.csp || CSP,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  };
  if (o.noindex) h["X-Robots-Tag"] = o.noindex === true ? "noindex" : o.noindex;
  else if (o.noGoogle) h["X-Robots-Tag"] = "googlebot: " + NO_GOOGLE;     // a game's page with nothing of its own yet: Google alone (google.js)
  return new Response(body, { status: status || 200, headers: h });
}
function text(body, type, cache) {
  return new Response(body, { headers: { "Content-Type": type, "Cache-Control": cache || "public, max-age=300, s-maxage=3600", "X-Content-Type-Options": "nosniff" } });
}
/* a public page: the same, with Cloudflare Web Analytics let in (pages.js CSP_PUBLIC); html() alone keeps the plain CSP */
const pub = (body, status, o) => html(body, status, Object.assign({ csp: CSP_PUBLIC }, o || {}));
/* the bridge to My Logicers (chat M, 26 Nov 2026): logicers.com/portal/bridge.html; a local run may point it at a page on this
   computer (wrangler dev --var BRIDGE:http://127.0.0.1:4197/portal/bridge.html), nothing else. A language's page, a kind page and
   a game page open it, and their CSP lets in that one frame (pages.js cspPlay). */
function bridgeOf(env) {
  const b = env && typeof env.BRIDGE === "string" ? env.BRIDGE.trim() : "";
  return /^https:\/\/logicers\.com\/[a-z0-9\/._-]+\.html$/.test(b) || (isLocal(env) && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/[a-z0-9\/._-]+\.html$/.test(b)) ? b : BRIDGE;
}
const play = (env, body, status, o) => pub(body, status, Object.assign({ csp: cspPlay(bridgeOf(env)) }, o || {}));
const redirect = (to, status) => new Response(null, { status: status || 302, headers: { Location: to, "Cache-Control": status === 301 ? "public, max-age=3600" : "no-store" } });

/* the edge cache (Cloudflare's Cache API; absent in the tests): GET pages 5 minutes, /api/counts 60 s.
   The key is the path and the parameters a page reads, and nothing else (chat H, 20 Nov 2026, plan 2.15), so "?x=1" on any
   page cannot skip the cache and make the database work: /about/ keeps "l" (a language code), /api/counts keeps "lang" (a
   code; any other value answers "bad" and is never kept). */
const KEEP = { "/about/": "l", "/api/counts": "lang", "/api/counts/": "lang" };
export function cacheKey(u, ver) {
  const k = KEEP[u.pathname] || (u.pathname.startsWith("/m/") ? "l" : u.pathname.startsWith("/b/") ? "d" : null), v = k ? u.searchParams.get(k) : null;
  /* a badge keeps d=1 (dark) and nothing else (chat X) */
  const q = v === null ? "" : k === "d" ? (v === "1" ? "?d=1" : "") : "?" + k + "=" + (isLang(v) ? v : "_");
  return u.origin + u.pathname + q + (ver ? (q ? "&" : "?") + "v=" + ver : "");
}
/* The deploy's version, in every edge key (chat K, 20 Nov 2026), so a deploy shows its new pages at once and never a page
   of the version before with the new files: the stamps of the static files (ASSET: any change to the CSS, a script or the
   icons) and, where Cloudflare gives it, the id of the Worker's version (wrangler.jsonc version_metadata: any deploy at
   all, a change of markup or words included). What an older version kept is simply never asked for again and expires. */
const STAMPS = Object.values(ASSET).map((a) => String(a).split("?v=")[1] || "").join(".");
export function versionOf(env) {
  const id = env && env.CF_VERSION_METADATA && env.CF_VERSION_METADATA.id ? String(env.CF_VERSION_METADATA.id) : "";
  let h = 0x811c9dc5;                                                           // FNV-1a, 32 bits: short, and the same everywhere
  for (const c of STAMPS + "|" + id) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0");
}
/* The copy the edge keeps says only how long the edge keeps it (max-age = the answer's s-maxage, else its max-age) and
   carries the answer's own Cache-Control beside it (KEPT); an answer from the edge is given that one back. So the edge's
   life never depends on how Cloudflare reads "max-age=0, must-revalidate, s-maxage=300", and the zone setting "Browser
   Cache TTL", which rewrites max-age on what the cache serves (to four hours, on 20 Nov 2026), cannot make a page or a
   count live longer in a browser than the Worker said. */
const KEPT = "PL-Cache-Control";
function fromEdge(hit) {
  const r = new Response(hit.body, hit), cc = r.headers.get(KEPT);
  if (cc) r.headers.set("Cache-Control", cc);
  r.headers.delete(KEPT);
  return r;
}
async function cached(req, env, ctx, make) {
  const cache = typeof caches !== "undefined" && caches.default ? caches.default : null;
  if (!cache || req.method !== "GET" || isLocal(env)) return make();            // a local run (wrangler dev, check.py): never kept
  const key = new Request(cacheKey(new URL(req.url), versionOf(env)), { method: "GET" });
  const hitR = await cache.match(key);
  if (hitR) return fromEdge(hitR);
  const res = await make();
  const cc = res.headers.get("Cache-Control") || "";
  const life = /(?:^|[\s,])s-maxage=(\d+)/.exec(cc) || /(?:^|[\s,])max-age=(\d+)/.exec(cc), ttl = life ? +life[1] : 0;
  if (res.status === 200 && ttl > 0 && !/no-store|private/.test(cc)) {
    const keep = new Response(res.clone().body, res);
    keep.headers.set(KEPT, cc);
    keep.headers.set("Cache-Control", "public, max-age=" + ttl);
    const p = cache.put(key, keep);
    if (ctx && ctx.waitUntil) ctx.waitUntil(p); else await p;
  }
  return res;
}

/* topic: a topic's page asks for that topic's games too (chat Topics: d.topicGames); d.topics: the language's topics that have a page */
async function langPageData(env, lang, topic) {
  const lgLang = lgRowLang(lang);
  const d = await langData(env, lang, lgLang, topic);
  const all = lgShown(lang, d.lg);
  return { lang, lgLang, lgRow: lgEn(lang) ? all.slice(0, EN_LINE) : all, lgInfo: d.lg, byKind: d.byKind, page_today: d.page, lgHome: LG_HOME(lang), dice: d.dice, place: d.place, play: d.play,
    topics: d.topics || [], topicGames: d.topicGames || [], newRow: d.newRow || [], topRow: d.topRow || [] };
}

/* a language's page and its card on the wall also show the day's game, drawn once, and tomorrow's (chat Score, 16 Dec 2026; gotd.js): d.gotds */
const dayPageData = async (env, lang) => gotdKeep(env, lang, await langPageData(env, lang));
/* a language on the home page (chat Wall, 22 Dec 2026): its day's game and the games on its wall; one with few pictures of its own is filled
   up with the first games of the others */
async function todayFor(env, lang) {
  const t = todayOf(await dayPageData(env, lang));
  if (t.wall.length < WALL_MIN) t.wall = wallFill(t.wall, await wallMore(env, lang));
  return t;
}

async function notFound(env, site, lang, open) {
  if (lang && open.has(lang)) {
    const d = await langPageData(env, lang);
    return pub(pageNotFound(Object.assign({ site, nums: showNums(env) }, d)), 404, { noindex: true, cache: "public, max-age=60" });
  }
  const w = await wallData(env);
  return pub(pageNotFound({ site, nums: showNums(env), langs: w.langs }), 404, { noindex: true, cache: "public, max-age=60" });
}

/* ---- sitemaps ---- */
const xmlEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const urlset = (urls) => '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + urls.map((u) => "<url><loc>" + xmlEsc(u.loc) + "</loc>" + (u.lastmod ? "<lastmod>" + u.lastmod + "</lastmod>" : "") + "</url>").join("\n") + "\n</urlset>\n";
async function sitemapIndex(env, site) {
  const open = [...(await openSet(env))].filter((c) => LANG.has(c)).sort();
  const maps = [site + "/sitemap-root.xml"].concat(open.map((c) => site + "/" + c + "/sitemap.xml"));
  return '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + maps.map((m) => "<sitemap><loc>" + xmlEsc(m) + "</loc></sitemap>").join("\n") + "\n</sitemapindex>\n";
}
/* a language's sitemap: its page, its kind pages and the game pages Google may show (google.js, 30 Dec 2026; every listed game's page
   from 29 Nov until then). A game's date is its text's, its claim's, else its listing's.
   Chat Links, 6 Dec 2026: a kind with more than KIND_MAX games has its pages 2, 3 ... too (/<lang>/<kind>/2/), as many as the
   page serves; a game of no known kind is counted in "other", as the pages count it. */
async function sitemapLang(env, site, lang) {
  const rows = await all(env, "SELECT kind, MAX(listed_at) AS t, COUNT(*) AS n FROM games WHERE lang = ? AND status = 'listed' AND source <> 'logicers' GROUP BY kind", lang);
  const day = (t) => (t ? new Date(t).toISOString().slice(0, 10) : null);
  const last = rows.reduce((m, r) => Math.max(m, r.t || 0), 0);
  const kinds = {};
  for (const r of rows) { const k = KINDS.includes(r.kind) ? r.kind : "other", c = kinds[k] || (kinds[k] = { t: 0, n: 0 }); c.t = Math.max(c.t, r.t || 0); c.n += r.n; }
  /* the pages Google may show (google.js); those that went out on OUT_DAY stay until OUT_UNTIL, with that day, so Google comes and reads it */
  const outT = Date.parse(OUT_DAY), still = clock() < OUT_UNTIL;
  const own = (await all(env, `SELECT slug, lang, how, listed_at, MAX(COALESCE(claimed_at, listed_at, 0), COALESCE(how_at, 0)) AS t FROM games WHERE lang = ? AND status = 'listed' AND source <> 'logicers'
     AND slug IS NOT NULL ORDER BY slug`, lang)).filter((g) => onGoogle(g) || (still && (g.listed_at || 0) < outT)).map((g) => (onGoogle(g) ? g : { slug: g.slug, t: outT }));
  const kindUrls = [];
  for (const k of KINDS) {
    const c = kinds[k];
    if (!c) continue;
    for (let n = 1; n <= Math.ceil(c.n / KIND_MAX); n++) kindUrls.push({ loc: site + "/" + lang + "/" + k + "/" + (n > 1 ? n + "/" : ""), lastmod: day(c.t) });
  }
  /* a topic's pages (chat Topics, 6 Dec 2026), where the language has topics and the topic has TOPIC_MIN listed games: as the kinds' */
  const topicUrls = [];
  if (topicsOn(lang)) {
    const ts = await all(env, `SELECT t.tag, COUNT(*) AS n, MAX(g.listed_at) AS t FROM tags t JOIN games g ON g.id = t.game
       WHERE g.lang = ? AND g.status = 'listed' AND g.source <> 'logicers' GROUP BY t.tag ORDER BY t.tag`, lang);
    for (const r of ts) {
      if (!isTopic(r.tag) || r.n < TOPIC_MIN) continue;
      for (let n = 1; n <= Math.ceil(r.n / KIND_MAX); n++) topicUrls.push({ loc: site + "/" + lang + "/" + r.tag + "/" + (n > 1 ? n + "/" : ""), lastmod: day(r.t) });
    }
  }
  const guides = lang === "en" ? GUIDES.map((g) => ({ loc: site + "/en/guide/" + g.id + "/", lastmod: g.day })) : [];
  return urlset([{ loc: site + "/" + lang + "/", lastmod: day(last) }].concat(kindUrls, topicUrls, guides)
    .concat(own.map((g) => ({ loc: site + "/" + lang + "/g/" + g.slug + "/", lastmod: day(g.t) })), await sitemapSpaces(env, site, lang)));   // featured lists (chat Lists)
}

async function page(req, env, ctx, url) {
  const site = siteOf(env);
  let path = url.pathname;
  if (/[A-Z]/.test(path) && !/\.[a-z0-9]{1,8}$/i.test(path)) return redirect(site + path.toLowerCase() + url.search, 301);
  if (!path.endsWith("/") && !/\.[a-z0-9]{1,8}$/i.test(path)) return redirect(site + path + "/" + url.search, 301);
  const segs = path.split("/").filter(Boolean);

  if (path === "/robots.txt") return text(`User-agent: *\nDisallow: /admin/\nDisallow: /api/\nDisallow: /claim/\nDisallow: /maker/\nSitemap: ${site}/sitemap.xml\n`, "text/plain; charset=utf-8");
  const ink = indexNowKey(env);                                              // IndexNow's key, public by design (indexnow.js)
  if (ink && path === "/" + ink + ".txt") return text(ink, "text/plain; charset=utf-8", "public, max-age=86400");
  if (path === "/sitemap.xml") return text(await sitemapIndex(env, site), "application/xml; charset=utf-8", "public, max-age=3600");
  if (path === "/sitemap-root.xml") return text(urlset([{ loc: site + "/" }, { loc: site + "/langs/" }, { loc: site + "/about/" }, { loc: site + "/khayyam/" }, { loc: site + "/playdle/", lastmod: PDL_CHECKED }]), "application/xml; charset=utf-8", "public, max-age=3600");
  if (segs[0] === "admin" && segs.length === 1) return html(pageAdmin({ site }), 200, { noindex: true, cache: "no-store", csp: CSP_ADMIN });
  /* the claim and the maker's form (chat J): personal, so never kept by the edge and never indexed. In the game's language
     (chat N, 22 Nov 2026); the form, and a claim link that works no more, in ?l= (one of the languages with words) or the
     browser's languages, else English */
  const ownLang = () => { const l = url.searchParams.get("l"); return FULL.has(l) ? l : bestLang(req.headers.get("Accept-Language")); };   // a language whose file holds the form's words (chat Tail: not a wave-4 page set)
  const claimData = (lang, more) => Object.assign({ site, nums: showNums(env), lgHome: LG_HOME(lang) }, more);
  if (segs[0] === "claim" && segs.length <= 2) {
    const own = { noindex: true, cache: "no-store" };
    if (segs.length === 2) {
      const token = segs[1], g = /^[a-z2-7]{24}$/.test(token) ? await tokenGame(env, token) : null, lang = g ? g.lang : ownLang();
      return html(pageClaimLink(claimData(lang, { token, game: g, lang })), 200, own);
    }
    const id = url.searchParams.get("g");
    const g = id && /^[a-z0-9-]{1,40}$/.test(id) ? await one(env, "SELECT * FROM games WHERE id = ?", id) : null;
    if (g && g.status === "listed" && g.source !== "logicers" && g.source !== "studio" && g.slug) return html(pageClaim(claimData(g.lang, { game: g })), 200, own);
    return notFound(env, site, null, await openSet(env));
  }
  if (segs[0] === "maker" && segs.length === 1) {
    const lang = ownLang();
    return html(pageMaker(claimData(lang, { lang })), 200, { noindex: true, cache: "no-store" });
  }
  if (segs[0] === "p" && segs.length === 3) {                               // a game's logo (chat J)
    const r = await cached(req, env, ctx, async () => (await servePic(env, segs[1], segs[2])) || new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=60" } }));
    return r;
  }
  if (segs[0] === "s" && segs.length === 3 && SHOT_FILE.test(segs[2])) {    // a game's picture (chat Passport); a list's addresses never end so
    return cached(req, env, ctx, async () => (await serveShot(env, segs[1], segs[2])) || new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=60" } }));
  }
  if (segs[0] === "b" && segs.length === 2 && segs[1].endsWith(".svg")) {   // a listed game's badge (chat X)
    return cached(req, env, ctx, () => badgeRoute(env, segs[1].slice(0, -4), url.searchParams.get("d") === "1"));
  }
  /* a list (chat Lists, 7 Dec 2026): never kept by the edge (an edit is live at once, a hidden list answers 410 at once) */
  if (segs[0] === "s" && segs.length >= 2) return spaceRoute(req, env, segs, { site, nf: async (status, lang) => {
    const r = await notFound(env, site, lang, await openSet(env));
    return status === 404 ? r : new Response(r.body, { status, headers: r.headers });
  } });
  if (/\.[a-z0-9]{1,8}$/i.test(path) && !(segs.length === 2 && segs[1] === "sitemap.xml")) {
    if (env.ASSETS) { try { const r = await env.ASSETS.fetch(req); if (r.status !== 404) return r; } catch (x) { /* none */ } }
    return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });
  }

  return cached(req, env, ctx, async () => {
    const open = await openSet(env), nums = showNums(env);                  // nums false: counted, not shown (util.js showNums)
    if (segs.length === 0) {
      const [w, race] = await Promise.all([wallData(env), raceData(env)]);       // the race's first coins on the wall (chat Tail)
      const at = new Map(race.map((r) => [r.code, r.place]));                // the race's order, ties too (8 Dec 2026: one order on the wall)
      w.langs.sort((a, b) => (at.get(a.code) || 1e9) - (at.get(b.code) || 1e9) || b.games - a.games || CODES.indexOf(a.code) - CODES.indexOf(b.code));
      /* the button to the visitor's language, and the wall, start as English (chat Look, L5; chat Wall); the race's first three show their game of the day's coin (chat
         Fix, F6), as their own pages and /api/<lang>/today say it */
      const top = race.slice(0, RACE_TOP).map((r) => r.code), codes = [...new Set((open.has("en") ? ["en"] : []).concat(top))];
      const first = codes[0], at3 = Object.fromEntries(await Promise.all(codes.map(async (c) => [c, c === first ? await todayFor(env, c) : todayOf(await dayPageData(env, c))])));
      const tops = Object.fromEntries(top.map((c) => [c, at3[c].gotd]));
      return pub(pageWall({ site, nums, race, tops, langs: w.langs.filter((l) => LANG.has(l.code)), own: w.own, today: w.today, lgHome: "https://logicers.com/", card: at3[first] || null }));
    }
    if (segs[0] === "m" && segs.length === 2) {                             // a maker's page (chat J, plan 2.20)
      const d = await makerData(env, segs[1], url.searchParams.get("l"), open);
      if (!d) return notFound(env, site, null, open);
      return pub(pageMakerPublic(Object.assign({ site, nums }, d)), 200, { noindex: "noindex, follow" });
    }
    if (segs[0] === "langs" && segs.length === 1) {                         // the language race (chat Tail, 30 Nov 2026)
      const [w, race] = await Promise.all([wallData(env), raceData(env)]);
      return pub(pageRace({ site, nums, race, langs: w.langs.filter((l) => LANG.has(l.code)), own: w.own, lgHome: "https://logicers.com/" }));
    }
    if (segs[0] === "playdle" && segs.length === 1) {                       // Playdle, the directory of directories (29 Nov 2026)
      const w = await wallData(env);                                         // our own row's numbers, as the wall counts them (8 Dec 2026)
      const L = w.langs.filter((l) => LANG.has(l.code) && (l.games || 0) > 0);
      return pub(pagePlaydle({ site, nums, lgHome: "https://logicers.com/", own: { games: gamesTotal(L, w.own), langs: L.length } }));
    }
    if (segs[0] === "khayyam" && segs.length === 1) return pub(pageKhayyam({ site, nums, lgHome: "https://logicers.com/" }));   // his own page (30 Dec 2026)
    if (segs[0] === "about" && segs.length === 1) {
      const l = url.searchParams.get("l");
      return pub(pageAbout({ site, nums, local: isLang(l) && open.has(l) ? l : null, lgHome: "https://logicers.com/" }));
    }
    const lang = segs[0];
    if (!isLang(lang)) return notFound(env, site, null, open);
    if (!open.has(lang)) return redirect(site + "/", 302);
    if (segs.length === 2 && segs[1] === "sitemap.xml") return text(await sitemapLang(env, site, lang), "application/xml; charset=utf-8", "public, max-age=3600");
    const bridge = bridgeOf(env);
    if (segs.length === 1) return play(env, pageLang(Object.assign({ site, nums, bridge, open: [...open], spaces: await featuredOf(env, lang) }, await dayPageData(env, lang))));   // open: for the language button's list; spaces: its featured lists (chat Lists)
    /* a guide (30 Dec 2026; guides.js): /en/guide/<id>/, its games as they are listed today */
    if (segs.length === 3 && lang === "en" && segs[1] === "guide" && GUIDE.has(segs[2])) {
      const guide = GUIDE.get(segs[2]), slugs = guideSlugs(guide);
      const games = await all(env, `SELECT id, slug, lang, name, kind, line, maker, url, listed_at, new_until, slot, hits, pic, maker_id, daily, status, source, frame, frame_off, rate_n, rate_sum, back, mins FROM games WHERE lang = 'en' AND status = 'listed' AND source <> 'logicers' AND slug IN (${slugs.map(() => "?").join(", ")})`, ...slugs);
      if (!games.length) return notFound(env, site, lang, open);
      return pub(pageGuide({ site, nums, guide, games, lgHome: "https://logicers.com/" }));
    }
    /* a kind's page, and from the second its numbered pages (chat Links, 6 Dec 2026): /<lang>/<kind>/2/ ... as many as the kind has
       KIND_MAX games for; "/1/" goes to the kind's own address, anything past the last page (or not a number) is a 404 */
    if ((segs.length === 2 || segs.length === 3) && KINDS.includes(segs[1])) {
      let pg = 1;
      if (segs.length === 3) {
        if (!/^[1-9]\d{0,3}$/.test(segs[2])) return notFound(env, site, lang, open);
        pg = +segs[2];
        if (pg === 1) return redirect(site + "/" + lang + "/" + segs[1] + "/", 301);
      }
      const d = await langPageData(env, lang);
      if (!d.byKind[segs[1]].length || (pg - 1) * KIND_MAX >= d.byKind[segs[1]].length) return notFound(env, site, lang, open);
      return play(env, pageKind(Object.assign({ site, nums, bridge, kind: segs[1], pg, lgKind: lgOfKind(lang, d.lgInfo, segs[1]) }, d)));
    }
    /* a topic's page (chat Topics, 6 Dec 2026): /<lang>/<topic>/ and its numbered pages, as a kind's, where the language has topics
       (topics.js) and the topic has TOPIC_MIN listed games; else a 404. The kinds are matched first, and no topic has a kind's name. */
    if ((segs.length === 2 || segs.length === 3) && topicsOn(lang) && isTopic(segs[1])) {
      let pg = 1;
      if (segs.length === 3) {
        if (!/^[1-9]\d{0,3}$/.test(segs[2])) return notFound(env, site, lang, open);
        pg = +segs[2];
        if (pg === 1) return redirect(site + "/" + lang + "/" + segs[1] + "/", 301);
      }
      const d = await langPageData(env, lang, segs[1]), n = d.topicGames.length;
      if (n < TOPIC_MIN || (pg - 1) * KIND_MAX >= n) return notFound(env, site, lang, open);
      return play(env, pageTopic(Object.assign({ site, nums, bridge, topic: segs[1], pg }, d)));
    }
    if (segs.length === 3 && segs[1] === "g") {
      const g = await gameBySlug(env, lang, segs[2]);
      if (g && g.status === "listed" && g.source !== "logicers") {
        const lgLang = lgRowLang(lang);
        const gd = await gameData(env, g, lgLang);
        if (g.maker_id) Object.assign(gd, await gameNumbers(env, g));         // a claimed game: its players by day and country
        gd.chart = await chartOf(env, g.id);                                  // today's results in 7 bars, or yesterday's (chat Score, S4)
        return play(env, pageGame(Object.assign({ site, nums, vote: showVote(env), bridge, lang, lgLang, game: g, lgHome: LG_HOME(lang), lgGame: lgForGame(lang, gd.lg, g.kind) }, gd)),
          200, { noindex: indexable(g) ? null : "noindex, follow", noGoogle: !onGoogle(g) });
      }
      if (g && g.source !== "logicers") {                                   // hidden, dead, rejected, left: gone, not indexed
        const d = await langPageData(env, lang);
        return pub(pageNotFound(Object.assign({ site, nums }, d)), 410, { noindex: true, cache: "public, max-age=60" });
      }
    }
    /* the game inside Play Logicers (chat Inside, 27 Nov 2026): /<lang>/g/<slug>/play/. Only where the site allows a frame and nobody
       turned it off (db.js insideOf); else the game's page, where Play opens the game on its own site. Its CSP lets in the game's
       origin (and the one the look ended on) and nothing else; never indexed. */
    if (segs.length === 4 && segs[1] === "g" && segs[3] === "play") {
      const g = await gameBySlug(env, lang, segs[2]);
      if (g && insideOf(g)) {
        const origins = [...new Set([originOf(g.url), originOf(g.frame_at)].filter((o) => /^https:\/\//.test(o)))];
        return html(pageInside({ site, lang, game: g, rail: await railData(env, g) }), 200, { csp: cspInside(origins), noindex: true });   // the rail: chat Frame
      }
      if (g && g.status === "listed" && g.source !== "logicers" && g.slug) return redirect(site + "/" + lang + "/g/" + g.slug + "/", 302);
      /* Logicers' own game inside Play (chat Stay, 9 Dec 2026): /<lang>/g/lg-<key>/play/, where no maker's game has that slug here; the
         page's row's game (lgRowLang), as the games table has it (a hidden one: none); back goes to the language's page */
      const k = !g && /^lg-([a-z0-9]+)$/.exec(segs[2]), lgd = k && LG_GAMES.some((x) => x.key === k[1]) ? await gameById(env, "lg-" + k[1] + "-" + lgRowLang(lang)) : null;
      if (lgd && lgd.status === "listed" && lgd.source === "logicers") {
        const lg = Object.assign({}, lgd, { slug: segs[2], lang });
        return html(pageInside({ site, lang, game: lg, rail: await railData(env, lg) }), 200, { csp: cspInside([originOf(lgd.url)]), noindex: true });
      }
    }
    return notFound(env, site, lang, open);
  });
}

async function handle(req, env, ctx) {
  setLook(env && env.PLAY_LOOK);                                              // "Play" as the key word: which of the three looks (pages.js LOOKS)
  const url = new URL(req.url);
  const path = url.pathname;
  const origin = req.headers.get("Origin");
  if (req.method === "OPTIONS") {
    const ok = originOk(env, origin);
    return new Response(null, { status: 204, headers: ok ? { "Access-Control-Allow-Origin": origin, "Vary": "Origin",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" } : {} });
  }
  if (req.method === "POST") {
    const route = path.replace(/\/+$/, "");
    const fn = API_POSTS[route] || ADMIN_POSTS[route];
    if (!fn) return bad("not_found", 404);
    /* the API counts only from the portal's own pages; the queue also takes calls with no Origin (Terminal: the import) */
    if (API_POSTS[route] ? !originOk(env, origin) : origin && !originOk(env, origin)) return bad("origin", 403);
    const r = await readJson(req, route === "/admin/import" || route === "/admin/frames" || route === "/admin/tags" || route === "/admin/how" ? IMPORT : route === "/admin/icons" || route === "/admin/shots" ? ICONS_BODY : route === "/api/maker/pic" ? PIC_BODY : SMALL);
    if (r.e) return cors(bad(r.e, r.e === "big" ? 413 : 400), origin, env);
    await ensure(env);
    return cors(await fn(env, req, r.body, ctx), origin, env);
  }
  if (req.method !== "GET" && req.method !== "HEAD") return bad("not_found", 405);
  let m;
  if (path === "/health") {
    if (!brake("health", req)) return bad("busy", 429);
    let db = false;
    try { await ensure(env); await one(env, "SELECT 1 AS k"); db = true; } catch (x) { db = false; }
    return json({ ok: true, db, key: env.PORTAL_KEY ? "secret" : "missing", admin: !!env.ADMIN_KEY, review: !!env.REVIEW_KEY, assets: !!env.ASSETS });
  }
  if (path.startsWith("/api/")) {
    if (!brake("read", req)) return bad("busy", 429);
    await ensure(env);
    if (path === "/api/langs" || path === "/api/langs/") return cors(await langsApi(env), origin, env);
    if (path === "/api/sp/few" || path === "/api/sp/few/") return cors(await spFew(env, req, url), origin, env);   // Lists (chat Lists)
    if (path === "/api/comments" || path === "/api/comments/") return cors(await commentsApi(env, req, url), origin, env);   // a game's comments (chat Hooks)
    if ((m = /^\/api\/sp\/([a-z0-9]{10})\/?$/.exec(path))) return cors(await spGet(env, req, m[1]), origin, env);
    if (path === "/api/counts" || path === "/api/counts/") return cors(await cached(req, env, ctx, () => countsApi(env, req, url)), origin, env);
    if ((m = /^\/api\/([a-z]{2,3}(?:-[a-z]{4})?)\/games\/?$/.exec(path))) return cors(await gamesApi(env, req, url, m[1]), origin, env);
    if ((m = /^\/api\/([a-z]{2,3}(?:-[a-z]{4})?)\/dice\/?$/.exec(path))) return cors(await cached(req, env, ctx, () => diceApi(env, req, url, m[1])), origin, env);
    /* one language on the home page (chat Look, L5; chat Wall): its page's name, its place, its game of the day and the games on its wall */
    if ((m = /^\/api\/([a-z]{2,3}(?:-[a-z]{4})?)\/today\/?$/.exec(path))) {
      const code = m[1];
      return cors(await cached(req, env, ctx, async () => {
        if (!LANG.has(code) || !(await openSet(env)).has(code)) return bad("lang", 404);
        return json(Object.assign({ ok: true }, todayJson(await todayFor(env, code))), 200, { "Cache-Control": "public, max-age=300" });
      }), origin, env);
    }
    if ((m = /^\/api\/([a-z]{2,3}(?:-[a-z]{4})?)\/names\/?$/.exec(path))) return cors(await cached(req, env, ctx, () => namesApi(env, req, url, m[1])), origin, env);   // search (chat S): kept as the dice is
    return bad("not_found", 404);
  }
  if (/^\/admin\/(queue|game|act|import)\/?$/.test(path)) return bad("not_found", 405);
  if (path.startsWith("/a/") && env.ASSETS) return env.ASSETS.fetch(req);   // not in production (wrangler.jsonc); in local runs only
  await ensure(env);
  const res = await page(req, env, ctx, url);
  return req.method === "HEAD" ? new Response(null, res) : res;
}

export default {
  async fetch(req, env, ctx) {
    try { return await handle(req, env, ctx); }
    catch (e) {
      if (env.PORTAL_DEBUG) console.error("logicers-portal", e && e.stack || e);
      const p = new URL(req.url).pathname;
      if (req.method === "POST" || p.startsWith("/api/")) return bad("server", 500);
      return html("<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>Play Logicers</title></head><body><p>Nothing here.</p></body></html>", 500, { noindex: true, cache: "no-store" });
    }
  },
  /* The run is awaited, not only handed to waitUntil: Cloudflare promises a cron its 15 minutes for the promise this
     handler returns; work left in waitUntil alone may be cut soon after the handler ends, and the link check writes
     everything in one batch at its end, so a cut night would keep nothing (general check, 19 Nov 2026). */
  async scheduled(event, env, ctx) {
    const midnight = !!event && event.cron === MIDNIGHT;                    // 00:00 UTC: the game of the day (gotd.js); 02:10: the nightly job
    const run = (async () => { try { await ensure(env); await (midnight ? gotdNight(env) : nightly(env)); } catch (e) { /* the next night tries again; a page draws a game of the day that is missing */ } })();
    if (ctx && ctx.waitUntil) ctx.waitUntil(run);
    await run;
  },
};

/* for the tests */
import { setClock, brakes } from "./util.js";
import { SCHEMA, AFTER } from "./db.js";
export const _test = { setClock, brakes, nightly, SCHEMA: SCHEMA.concat(AFTER), originOk, cacheKey, versionOf, HTML_CACHE };
