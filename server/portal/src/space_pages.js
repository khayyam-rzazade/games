/* Play Logicers — the pages of Lists (chat Lists, 7 Dec 2026, plain; redrawn by chat Look, 7 Dec 2026, in Play's Gallery look;
   claude/play-lists-6dec.md). portal/a/space.css and space.js are their own files, loaded only where they are needed: on a list's
   page from the start, on a language's page, a kind page and a game page only once a list's sheet is asked for (portal.js loads
   them). Nothing here reads the database: src/spaces.js gathers what each page shows. Words come from words/<lang>.json (the list's
   language: the page it was made on); the 12 of Lists are sp.*, every other word is one Play has.
     /s/<code>/         the list: its coin (up to four of its games' coins in one), its name, maker and line; today on this device as a
                        ring ("3/5"), Play (the run: the first game not played today; portal.js and space.js on the device) and Save
                        (every game into Yours); Join, Share, Edit and Embed as buttons, drawn hidden for space.js; the games as Play's
                        tiles in the run's order (those that play inside Play first, then the others: chat Playlist); the members' table (space.js); Report, Leave and Delete at the foot. Title
                        "{name} · {page name}"; noindex unless featured (spaces.js sends X-Robots-Tag too)
     /s/<code>/embed/   the name, Play and the coins in a small frame any site may show; one link, to the list on Play in a new tab; no
                        script, nothing counted (the list's day of being opened aside); noindex
   THE CLASSES (portal.css styles the row of lists on a language's page; space.css everything else)
     list page   body .pl-space   main .main-kind.main-space   .space (article; data-space; tN: the list's ring colour, from its code)
                 .sp-coin (the big coin: plays, as a game's does) .sp-body .sp-head .space-h .space-name .space-by .space-line
                 .space-acts (.game-acts: .sp-ring #sp-today, today on this device, an SVG ring with .sp-ring-b .sp-ring-f and
                 .sp-ring-t "3/5"; #sp-play .btn-play, the run's link; #sp-done, all played today; .sp-save, Save every game)
                 .sp-acts (.sp-btn: Join, Share, Edit, Embed)   [data-sp] every action, drawn hidden: save share join leave report edit
                 embed delete   .sp-games (the games: .row-top with their count, ul.tiles.tiles-all)   .space-table #sp-table (the
                 members, for space.js: .sp-members)   .space-qr (the QR code, hidden; the Share sheet shows it)   .sp-foot (Report,
                 Leave, Delete)
     a coin      .sp-mo (.mo1 … .mo4: how many places it fills) .sp-mc (one game's small coin, tN) .sp-ml (its logo) .sp-mi (its kind's
                 icon) .sp-mn (the fourth place: "+n", the games beyond) .sp-mz (an empty list)
     row         .row-spaces (a language's page, under Yours, for everyone: its head "Lists"; ul.tiles.spaces, one line: first New list,
                 li.tile.sp-plus > button.sp-plus-b[data-sp-new] (.sp-plus-c the "+" coin, .sp-plus-t its word), then the language's
                 featured lists; this device's own and joined lists are 44 px coins at the start of Yours' line (li.space-own, drawn by
                 portal.js: chat Hooks, 12 Dec 2026); each list a Play tile
                 (li.tile.tN.is-0.space-tile, its ring from the list's code): a.tile-a.space-a (its coin) and a.tile-name.space-t (its name)
     embed       body .pl-embed (and tN, the list's ring colour)  a.main.emb (the one link, around everything) .emb-top (.brand: Play Logicers; .emb-go: Play) .emb-name
                 (.kind-h) .emb-coins (.tiles): each coin a Play tile with nobody today (li.tile.tN.is-0 > span.tile-a > img.tile-logo |
                 svg.tile-zero) */
import { doc, pageData, headerSub, footer, sheetAdd, icon, T, esc, coinTile as tile, ASSET, getLook, ringLetters, coinFace, coinCl, coinLetters } from "./pages.js";
import { KINDS, lgLogo, picUrl, insideFirst } from "./db.js";
import { LANG, htmlLang, pageName } from "./langs.js";
import { num, withN, isEnglish } from "./words.js";
import { LG_HOME } from "./logicers.js";
import { ring } from "./util.js";

/* the words of Play's own a list's page carries beside the page's (claim.*, maker.* ride only where asked): Copy, Copied (the
   edit link and the embed's code) and "Some of these words can't be used here." */
const OWN = /^(claim\.copy|claim\.copied|maker\.e_blocked)$/;

/* ---- a list's coin: up to four of its games' coins in one; with more than four, the fourth place says how many more ---- */
function miniInner(g) {
  const lg = g.source === "logicers" || g.logicers, kind = KINDS.includes(g.kind) ? g.kind : "other";
  const k = lg ? (g.logo || lgLogo(g)) : null, pic = lg ? null : (g.pic !== undefined ? g.pic : picUrl(g));
  if (k) return `<svg class="sp-ml sp-ml-lg" aria-hidden="true" focusable="false"><use href="${ASSET.icons}#lg-${esc(k)}"></use></svg>`;
  if (pic) return `${g.name ? coinCl(g.name) : ""}<img class="sp-ml ov" src="${esc(pic)}" alt="" width="64" height="64" loading="lazy" decoding="async">`;
  return g.name ? coinFace(g.name, kind) : icon("k-" + kind, "sp-mi");          // its letters (chat Polish, P4)
}
export function mosaic(lang, games, n) {
  const total = typeof n === "number" ? n : games.length;
  if (!games.length) return `<span class="sp-mo mo1" aria-hidden="true"><span class="sp-mc sp-mz">${icon("k-other", "sp-mi")}</span></span>`;
  const more = total > 4, shown = games.slice(0, more ? 3 : 4);
  const cells = shown.map((g) => `<span class="sp-mc ${ring(g.id)}${g.source === "logicers" || g.logicers ? " sp-mc-lg" : ""}">${miniInner(g)}</span>`);
  if (more) cells.push(`<span class="sp-mc sp-mn"><span class="sp-mn-t" dir="ltr">+${esc(num(lang, total - 3))}</span></span>`);
  return `<span class="sp-mo mo${cells.length}" aria-hidden="true">${cells.join("")}</span>`;
}

/* ---- the list's page ---- */
/* a word of Lists the language has no word for yet shows in English, marked so (a screen reader reads it as English) */
const enOf = (L, key) => (isEnglish(L, key) ? ' lang="en"' : "");
const W = (L, key) => `<span${enOf(L, key)}>${T(L, key)}</span>`;
const spBtn = (L, k, ic, key, cls) => `<button class="btn sp-btn${cls ? " " + cls : ""}" type="button" data-sp="${k}" hidden>${icon(ic)}${W(L, key)}</button>`;
export function pageSpace(d) {
  const L = d.lang, s = d.space, v = d.view;
  d = Object.assign({}, d, { page: "space", back: "/" + L + "/", lgHome: LG_HOME(L) });
  const first = v.run[0] || null;
  const runAttr = first ? `href="${esc(first.inside || first.url)}"${first.inside ? "" : ' target="_blank" rel="noopener"'} data-hit data-game="${esc(first.id)}"` : "";
  const play = first ? `<a class="btn btn-play" id="sp-play" ${runAttr}>${icon("i-play")}<span>${T(L, "play")}</span></a>` : "";
  const tiles = insideFirst(d.games).map((g) => tile(d, Object.assign({}, g, { today: 0, isNew: false, place: 0, crown: false }), g.source === "logicers" ? { lg: true, en: g.lang === "en" && L !== "en" } : {}));
  const n = v.games.length;
  const body = `${headerSub(d)}
<main class="main main-kind main-space">
<article class="space ${ring(s.code)}" data-space="${esc(s.code)}">
${first ? `<a class="sp-coin" ${runAttr} tabindex="-1" aria-hidden="true">` : `<span class="sp-coin" aria-hidden="true">`}${mosaic(L, d.games, n)}${first ? "</a>" : "</span>"}
<div class="sp-body">
<div class="sp-head">
<h1 class="kind-h space-h"><span class="space-name" dir="auto">${esc(s.name)}</span></h1>
${s.maker ? `<p class="space-by" dir="auto">${esc(s.maker)}</p>\n` : ""}</div>
${s.line ? `<p class="lede space-line" dir="auto">${esc(s.line)}</p>\n` : ""}<div class="game-acts space-acts">
<span class="sp-ring" id="sp-today" role="img" hidden><svg class="sp-ring-s" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle class="sp-ring-b" cx="24" cy="24" r="21"/><circle class="sp-ring-f" cx="24" cy="24" r="21" pathLength="100" stroke-dasharray="0 100"/></svg><span class="sp-ring-t" aria-hidden="true"></span></span>
${play}
<span class="btn sp-done" id="sp-done" hidden>${icon("i-check")}<span>${T(L, "run_done")}</span></span>
<button class="tile-star game-star sp-save" type="button" data-sp="save" aria-pressed="false" aria-label="${T(L, "star")}" title="${T(L, "star")}" hidden>${icon("i-star")}</button>
</div>
<div class="sp-acts">
${spBtn(L, "join", "i-join", "sp.join", "sp-join")}
${spBtn(L, "share", "i-share", "sp.share")}
${spBtn(L, "edit", "i-edit", "edit")}
${spBtn(L, "embed", "i-code", "sp.embed")}
</div>
</div>
</article>
<section class="row sp-games" aria-labelledby="sp-games-h">
<div class="row-top"><h2 class="row-h" id="sp-games-h"><span class="row-t">${esc(withN(L, "total_n", n))}</span></h2></div>
<ul class="tiles tiles-all" role="list">
${tiles.join("\n")}
</ul>
</section>
<section class="space-table" id="sp-table" aria-labelledby="sp-table-h" hidden>
<div class="row-top"><h2 class="row-h" id="sp-table-h">${icon("i-people", "sp-table-i")}<span class="vh">${esc(s.name)}</span><span class="row-t sp-table-n" aria-hidden="true"></span></h2><span class="sp-table-today"></span></div>
<ol class="space-members sp-members" role="list"></ol>
</section>
<figure class="space-qr" hidden><img src="/s/${esc(s.code)}/qr.svg" alt="${esc(v.page)}" width="232" height="232" loading="lazy" decoding="async"></figure>
<aside class="game-foot sp-foot">
<button class="btn btn-report" type="button" data-sp="report" hidden>${icon("i-flag")}<span>${T(L, "report")}</span></button>
<button class="btn btn-report sp-leave" type="button" data-sp="leave" hidden>${icon("i-leave", "ico-flip")}${W(L, "sp.leave")}</button>
<button class="btn btn-report sp-del" type="button" data-sp="delete" hidden>${icon("i-trash")}${W(L, "sp.delete")}</button>
</aside>
</main>
${footer(d)}
${sheetAdd(d)}`;
  return doc({ lang: L, cls: "pl-kind pl-space", title: s.name + " · " + pageName(L), canonical: v.page, noindex: s.featured ? null : "noindex",
    desc: s.line || d.games.slice(0, 8).map((g) => g.name).join(", ").slice(0, 150), css2: ASSET.spaceCss, script2: ASSET.space,
    jsonld: { "@context": "https://schema.org", "@type": "ItemList", name: s.name, numberOfItems: v.games.length,
      itemListElement: v.games.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: g.page || g.url, name: g.name })) },
    body, data: pageData(d, { space: { code: s.code, lang: L, join: v.join, results: v.results, featured: v.featured, games: v.games.map((g) => g.id) },
      run: v.run, share: v.page, qr: "/s/" + s.code + "/qr.svg", embed: d.embed }, OWN) });
}

/* ---- a language's page: the row of lists under Yours, for everyone. Its first tile is New list (a "+" coin: it opens the make
   sheet; portal.js loads space.js), so the row has its full height from the first paint and a device's own lists, drawn beside it by
   portal.js, move nothing; then the language's featured lists (Khayyam marks them in the queue). A list is a Play tile: the list's
   coin in its own ring colour, its name under it, both a link to the list. On every width the row is one line that slides sideways. */
export const spaceTile = (lang, s) => `<li class="tile ${ring(s.code)} is-0 space-tile"><a class="tile-a space-a" href="/s/${esc(s.code)}/">${mosaic(lang, s.games || [], (s.n != null ? s.n : (s.games || []).length))}<span class="vh" dir="auto">${esc(s.name)}</span></a><a class="tile-name space-t" href="/s/${esc(s.code)}/" tabindex="-1" aria-hidden="true" dir="auto">${esc(s.name)}</a></li>`;
export function rowSpaces(d) {
  const list = d.spaces || [], L = d.lang;
  /* chat Stay, 9 Dec 2026 (S6): the row shows only where there is a list to show; a new list starts from Share in Yours' head.
     Chat Hooks, 12 Dec 2026 (Look's "Left 1"): only the featured lists decide it, here; the device's own and joined lists are drawn in
     Yours' line (portal.js paintLists), so nothing on the page moves when they come. */
  return `<section class="row row-spaces" aria-labelledby="h-spaces"${list.length ? "" : " hidden"}>
<div class="row-top"><h2 class="row-h" id="h-spaces"><span class="row-t"${enOf(L, "sp.lists")}>${T(L, "sp.lists")}</span></h2></div>
<ul class="tiles spaces" role="list">
<li class="tile sp-plus"><button class="sp-plus-b" type="button" data-sp-new><span class="tile-a sp-plus-c">${icon("i-plus", "sp-plus-i")}</span><span class="tile-name sp-plus-t"${enOf(L, "sp.new")}>${T(L, "sp.new")}</span></button></li>
${list.map((s) => spaceTile(L, s)).join("\n")}${list.length ? "\n" : ""}</ul>
</section>`;
}

/* ---- the embed's own small document: no script (doc() always loads portal.js), our CSS only ---- */
function embedDoc(lang, title, body, cls) {
  const l = LANG.get(lang);
  return `<!doctype html>
<html lang="${esc(htmlLang(lang))}" dir="${l ? l.dir : "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="robots" content="noindex">
<meta name="color-scheme" content="light dark">
<link rel="stylesheet" href="${ASSET.css}">
<link rel="stylesheet" href="${ASSET.spaceCss}">
</head>
<body class="pl pl-embed${cls ? " " + cls : ""} play-${esc(getLook())}">
${body}
</body>
</html>
`;
}
/* what a coin with nobody today shows: the game's logo, Logicers' drawing, or its kind's icon, in its ring colour */
function coinInner(g) {
  const pic = g.source === "logicers" ? null : picUrl(g), k = g.source === "logicers" ? lgLogo(g) : null, kind = KINDS.includes(g.kind) ? g.kind : "other";
  return k ? `<svg class="tile-logo tile-logo-lg" aria-hidden="true" focusable="false"><use href="${ASSET.icons}#lg-${k}"></use></svg>`
    : pic ? `<img class="tile-logo" src="${esc(pic)}" alt="" width="64" height="64" decoding="async">` : icon("k-" + kind, "tile-kind") + `<span class="tile-zero tile-l" aria-hidden="true" dir="auto">${esc(coinLetters(g.name))}</span>`;
}
/* an embed's coin: Play's tile with nobody today; not a link of its own (the whole frame is one) */
const embCoin = (g) => `<li class="tile ${ring(g.id)} is-0 emb-coin${g.source === "logicers" ? " tile-lg" : ""}"><span class="tile-a">${coinInner(g)}</span></li>`;
export function pageSpaceEmbed(d) {
  const s = d.space, u = d.site + "/s/" + s.code + "/", L = d.lang;
  return embedDoc(L, s.name + " · Play Logicers", `<a class="main emb" href="${esc(u)}" target="_blank" rel="noopener">
<span class="emb-top"><span class="brand brand-sm emb-brand" lang="en"><span class="brand-play">${getLook() === "rings" ? ringLetters("Play") : "Play"}</span> <span class="brand-lang">Logicers</span></span><span class="emb-go">${icon("i-play")}<span>${T(L, "play")}</span></span></span>
<h1 class="kind-h emb-name"><span dir="auto">${esc(s.name)}</span></h1>
<ul class="tiles emb-coins" role="list">${d.games.slice(0, 8).map(embCoin).join("")}</ul>
</a>`, ring(s.code));
}
export function pageEmbedGone(d) {
  return embedDoc(d.lang, "Play Logicers", `<p class="nf emb-nf">${T(d.lang, "nf")}</p>`, "pl-embed-gone");
}
