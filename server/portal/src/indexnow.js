/* Play Logicers: IndexNow (29 Nov 2026; Khayyam: "do other things whatever is possible to expand the reach").
   One message tells Bing, Yandex, Seznam, Naver and the other IndexNow search engines which addresses are new, changed or gone,
   instead of waiting for their robots to come back. Bing's index also feeds DuckDuckGo, Ecosia and Yahoo; Yandex is much used for
   Russian, Kazakh, Turkish and Azerbaijani. Google does not take part: it reads the sitemaps.
   The key is public by design (the engines check that the site serves it): wrangler.jsonc vars.INDEXNOW_KEY, answered at
   /<key>.txt (index.js). The nightly job (cron.js) sends what changed since its last message that was taken (200 or 202): the
   first time every page (the wall, About, each open language, its kind pages, each listed game's page), then the games listed,
   claimed or gone since, with their language page and kind page, and any language opened since. The time of the last message
   taken is the row "indexnow" of the table marks; a message refused or not answered is sent again, from the same time, the next
   night. No key: nothing is sent. At most INDEXNOW.max addresses a message (the protocol's limit is 10,000); the rest are in the
   sitemaps. */
import { all, one, run, openSet, KINDS } from "./db.js";
import { LANG } from "./langs.js";

export const INDEXNOW = { endpoint: "https://api.indexnow.org/indexnow", max: 10000, wait: 10000 };
export const indexNowKey = (env) => { const k = String((env && env.INDEXNOW_KEY) || "").trim(); return /^[A-Za-z0-9-]{8,128}$/.test(k) ? k : ""; };
export const siteOf = (env) => String((env && env.SITE) || "https://play.logicers.com").replace(/\/+$/, "");

/* the addresses to send: everything when `since` is 0, else what changed after it (ms) */
export async function indexNowUrls(env, site, since) {
  const open = new Set([...(await openSet(env))].filter((c) => LANG.has(c)));
  const urls = [], seen = new Set();
  const add = (u) => { if (!seen.has(u)) { seen.add(u); urls.push(u); } };
  if (!since) {
    add(site + "/");
    add(site + "/about/");
    add(site + "/khayyam/");
    add(site + "/playdle/");
    const kinds = await all(env, "SELECT DISTINCT lang, kind FROM games WHERE status = 'listed' AND source <> 'logicers' AND kind IS NOT NULL ORDER BY lang, kind");
    for (const l of [...open].sort()) {
      add(`${site}/${l}/`);
      for (const r of kinds) if (r.lang === l && KINDS.includes(r.kind)) add(`${site}/${l}/${r.kind}/`);
    }
    const games = await all(env, "SELECT lang, slug FROM games WHERE status = 'listed' AND source <> 'logicers' AND slug IS NOT NULL ORDER BY lang, slug");
    for (const g of games) if (open.has(g.lang)) add(`${site}/${g.lang}/g/${g.slug}/`);
    return urls;
  }
  const opened = (await all(env, "SELECT code FROM langs WHERE open = 1 AND opened_at > ? ORDER BY code", since)).filter((r) => open.has(r.code));
  if (opened.length) add(site + "/");
  for (const r of opened) add(`${site}/${r.code}/`);
  const games = await all(env, `SELECT lang, slug, kind, status FROM games WHERE source <> 'logicers' AND slug IS NOT NULL
     AND (listed_at > ? OR claimed_at > ? OR off_at > ? OR how_at > ?) ORDER BY lang, slug`, since, since, since, since);
  for (const g of games) {
    if (!open.has(g.lang)) continue;
    add(`${site}/${g.lang}/`);
    if (g.status === "listed" && KINDS.includes(g.kind)) add(`${site}/${g.lang}/${g.kind}/`);
    add(`${site}/${g.lang}/g/${g.slug}/`);                                   // a game gone since answers 410: the engines drop it
  }
  return urls;
}

/* one message for the night. now: the night's start, so a game listed while the night runs goes the next night */
export async function pingIndexNow(env, site, now) {
  const key = indexNowKey(env);
  if (!key) return { off: true };
  const row = await one(env, "SELECT at FROM marks WHERE k = 'indexnow'");
  const since = row ? row.at : 0;
  const urls = await indexNowUrls(env, site, since);
  const mark = () => run(env, "INSERT INTO marks (k, at) VALUES ('indexnow', ?) ON CONFLICT(k) DO UPDATE SET at = excluded.at", now);
  if (!urls.length) { await mark(); return { sent: 0, since }; }
  const list = urls.slice(0, INDEXNOW.max);
  const init = { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList: list }) };
  if (typeof AbortSignal !== "undefined" && AbortSignal.timeout) init.signal = AbortSignal.timeout(INDEXNOW.wait);
  const res = await fetch(INDEXNOW.endpoint, init);
  if (res.status !== 200 && res.status !== 202) return { sent: 0, status: res.status, since };
  await mark();
  return { sent: list.length, status: res.status, since, cut: urls.length - list.length };
}
