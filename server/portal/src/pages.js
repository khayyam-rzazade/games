/* Play Logicers — the pages' HTML (Chat A, 19 Nov 2026; markup for direction B, Gallery, by chat B, 19 Nov 2026). Every
   template is here, in one file. Clean semantic HTML with class names only: no inline style, no inline script (the CSP
   forbids both: plan 2.16). Two blocks of data ride in each page and are never run: <script type="application/ld+json">
   (search engines) and <script type="application/json" id="pl-data"> (portal.js reads the page's language, its words and
   ids). Words come from words/<lang>.json (words.js); the language names from langs.js; nothing here reads the database.
   The look is portal/a/portal.css (the canvas's bottom row, Theme light and dark); portal.js and admin.js do the rest.

   THE CLASSES (portal.css styles these; change the markup freely, keep this list true)
     page         <body class="pl pl-wall | pl-lang | pl-kind | pl-game | pl-about | pl-nf | pl-admin">
     header       .top  .top-wall (the wall)  .top-lang (a language page)  .top-sub (kind, game, About, 404: back + small name)
                  .brand-box  .brand-sm  .brand (h1 on the wall and a language page, else p)  .brand-a  .brand-play
                  ("Play", "Graj")  .brand-lang (the endonym, or "Logicers")  .brand-by ("by Logicers")  .brand-sub (the
                  wall's English line)  .back (the round back button)  .chip-lang (a button: opens the languages) .chip-lang-t
                  .chip-g .chip-d  .q-b (the "?": data-intro) .q-i  .q-at (its place on a phone, after the place; .is-in, .is-up)
     today        .today (hidden while it would say 0)  .today-w (the words around the number)  .today-n (the number;
                  data-count="page" | "all")
     main         .main .main-wall .main-lang .main-kind .main-game .main-about .main-nf
     wall         .langs (ul)  .lang (li; data-lang, lang, dir; .lang-best: the device's language, set by portal.js)
                  .lang-a  .lang-name  .lang-n (its number of games)  .lang-g (the word "games")
     rows         .row  .row-mine (Yours: filled by portal.js; hidden until then)  .row-lg (From Logicers; .row-lg-en: the English
                  games where Logicers lacks the language, one line at every width)  .row-kind
                  .row-wanted  .row-same (a game page's "same kind")  .row-top  .row-h  .row-t  .row-hl .row-ta (a kind row's name: a
                  link to its kind page, chat X)  .row-more  .row-more-sep
                  .row-more-n  .tiles (ul)
     tiles        .tile (li; data-game, data-kind)  .t0 … .t11 (the ring colour, from the game's id)  .tile-new (New for 7 days)
                  .tile-one (place 1: the filled ring)  .tile-sold (a paid place 1, phase 3)  .tile-lg (a Logicers game: a
                  coin filled with ink)  .is-0 (li: nobody today; the coin shows its kind's icon large, never a 0)
                  .tile-a (the coin: a link to the game's page, in this tab, counting nothing (chat N, 22 Nov 2026); on a
                  Logicers tile the game itself, new tab, counted)  .tile-badge (the
                  word New)  .tile-chip (EN)  .tile-kind (the kind's icon, small)  .tile-zero (the kind's icon, large, at 0)
                  .tile-n (today; .n5 .n6 .n7: a long number, smaller)  .tile-name (under the coin: the same link as the
                  coin, out of the tab order)  .tile-vn .tile-vp .tile-vt (the coin's name for a screen reader: "Play"
                  only on a Logicers coin, then the game's name)  .tile-star (button, aria-pressed)
                  .tile-tick (li: played today, set by portal.js, with .tile-tick-i)  .is-star (li: saved on this device)
                  .tile-mine (a Yours tile)  .tile-crown (li: last week's game of the week, plan 2.20) .tile-crown-i (its crown,
                  top start of the coin, after New; a mark only, never a place)
     wanted       .wanted (ul)  .wanted-k (button; data-kind)  .wanted-t
     kind page    .kind-h  .kind-ico  .kind-n  .tiles-all (the ul: Logicers' games of the kind first, then the kind's games,
                  KIND_MAX of them)  .btn-more (the rest, by portal.js: data-more, data-from)
     lists        (chat Lists, 7 Dec 2026; drawn by chat Look) the list's page, the embed and a language's .row-spaces: src/space_pages.js
                  says theirs. On Play's own pages: .game-sp (a game page's add to a list, beside Save: data-sp-add, shown by portal.js
                  where this device holds a list's key) and .tile-sp (the same on a tile, made by portal.js on a computer); only on a
                  game that plays inside Play (chat Playlist, 8 Dec 2026: only those go into a list). The inside page has its own,
                  .in-sp in its bar, for everyone (no list yet: the sheet offers New list with the game)
     topics       (chat Topics, 6 Dec 2026) nav.topics (one row of chips, names only: on the English page after From Logicers;
                  .topics-kind on a kind page, under its line: the topics that have games of the kind) .topics-l (ul) .topic-a (a chip:
                  a link to /<lang>/<topic>/)   a topic's page: the kind page's markup, body .pl-kind.pl-topic, main .main-topic,
                  its More carries data-topic   a game page: .game-topic-a (each of its topics, beside .game-kind-a)
     game page    .game (article; data-game; .is-crown: the game of the week)  .game-tile (the big coin: plays, as Play does)  .game-crown
                  (its crown)  .game-gotw (the words "Game of the week", above the name)  .btn-vote (data-vote: the vote, shown by
                  portal.js once this device played the game this UTC week; aria-pressed once voted) .vote-i .vote-ok .vote-t
                  .game-ico  .game-body  .game-head
                  .game-name  .game-meta  .game-kind-a  .game-dot  .game-maker  .game-line  .game-nums  .num .num-today
                  .num-all (each hidden while 0)  .num-w  .num-n (data-count="today" | "all")  .game-any (a game that is not daily:
                  "Play any time" under its line; chat Beyond, 3 Dec 2026)  .game-acts  .btn-play
                  .game-star  .row-lg-game (two Logicers tiles)  .game-foot  .btn-report  .yours-q  .mail (the address, plain
                  text)
     not found    .nf
     about        .about  .about-local (the one line in the page's language)  .about-h  .about-p  .mail
     claim        (chat J, 20 Nov 2026, plan 2.20; in the game's language since chat N) .pl-claim .main-claim .claim (article; data-game, data-token)
                  .claim-h .claim-name .claim-p .claim-steps .claim-step .claim-step-h .claim-url .claim-code (the line, copyable)
                  .claim-line .btn-copy (data-copy: the id of what it copies) .claim-err (data-e) .claim-ok .claim-keybox .claim-key
                  .claim-other   the game page's foot: .yours-q-t (its "Your game?") .btn-claim (to /claim/?g=)
     maker form   (?l= or the browser's language) .pl-maker .main-maker .maker .maker-nokey .maker-keyform .maker-main .maker-namef .maker-games
                  .maker-card .maker-card-h .maker-msg .maker-forget (the cards: maker.js) .maker-pagelink
                  .maker-logo .maker-logo-h .maker-logo-row .maker-logo-view .maker-logo-img .maker-logo-side .maker-logo-state
                  .maker-logo-pick .maker-logo-file .maker-logo-send (stage 3: the logo)
                  .maker-badge .maker-badge-p .maker-badge-picks .maker-badge-pick (aria-pressed; .is-light .is-dark)
                  .maker-badge-copy .maker-badge-code (the optional badge under a listed game: chat X, 23 Nov 2026)
     maker page   (chat J) .pl-mk .main-mk .mk-head .mk-name .btn-edit (data-maker-slug | data-maker-game; shown by portal.js)
     inside page  (chat Inside; its frame, chat Frame) .pl-inside .in .in-bar .in-brand .in-brand-rest .in-sep .in-name .in-name-t .in-coin
                  .in-ico .in-logo .in-open .in-run .in-main .in-card (.is-on: the game has loaded) .in-wait .in-wait-c .in-wait-ico
                  .in-wait-logo .in-frame .in-more .in-more-h .in-tiles
                  the playlist (chat Playlist): .in.has-q (in a run) .run-w (Next game's word) .in-fin (All played today) .in-q #in-q .in-q-h
                  .in-q-to .in-q-name .in-q-n .in-q-l .in-q-i (.is-now .is-done .is-out) .in-q-a .in-q-c .in-q-t .in-q-s .in-q-go #run-q
                  .is-ready (Next game, a list's Play: asks to be tapped)
     numbers      (a claimed game's page) .nums .nums-days .nums-total .nums-svg .nums-bar .nums-axis .nums-where .nums-c
                  .nums-ci .nums-cn .nums-cv .nums-cb   the coins' logo: .tile-logo (img) .tile-logo-lg (svg) .game-logo
     footer       .foot  .btn-add  .foot-links  .foot-about  .foot-lg
     top bar      .top-acts (the buttons at the end of a language page's head)  .add-top (Add a game, filled, in every head; the words
                  show from 700 px)  .dice (a link to a random game, #dice; JS gives it its address; .dice-off: it gives way where
                  the head has search and four buttons would push the name onto another line, chat S)  .find-b (#find-b: the
                  magnifier, on a language page and its kind pages once the language has SEARCH_MIN games; .has-find on the head)
     Yours        .streak (#streak: a flame and the days in a row, from 1)  .run (#run: the next game of the run)  .run-done (#run-done)
                  .me-mark (#me-mark: Logicers' mark beside the flame, a link to My Logicers; chat M, 26 Nov 2026) .me-mark-i (the three
                  dots) .me-mark-n (the Logicer number, set by portal.js when the device has one) .me-mark-tight (the number left out
                  where it would take a line more) .me-mark-off (the mark gives way where even its dots would push Yours onto another line)   iframe.me-frame (the hidden bridge to My Logicers, made by portal.js)
     buttons      .btn  .btn-add  .btn-play  .btn-report  .btn-send  .btn-done  .btn-more  .ico (any icon)  .ico-flip (turns
                  round in a right-to-left page)
     sheets       dialog.sheet  .sheet-add  .sheet-report  .sheet-langs (the open languages: .sheet-box .lang-opts .lang-opt
                  .lang-opt-t; the page's own has aria-current="page")  .sheet-form (.is-sent once sent)  .sheet-grab  .sheet-h  .sheet-x
                  (close)  .fld  .fld-l  .fld-opt  .fld-link .fld-lang .fld-kind .fld-name .fld-email  .fld-daily (the add sheet's switch
                  "New puzzle every day", on by default, with .sw its drawing; chat Beyond)  .fld-two  .kinds (the
                  eight kind buttons)  .kind-opt  .kind-opt-t  .reasons  .reason-opt  .hp (the robots' field: out of sight and
                  out of reach)  .sheet-err (data-e="link" | "here" | "busy"; hidden until needed)  .sheet-here (the "here" one:
                  .sheet-here-t its words, .sheet-claim Claim for a listed game no maker has claimed; chat N)  .sheet-ok (thanks; hidden)
                  .sheet-find (search, chat S: .find-form .find-top .find-fld .find-i .find-q (the field) .find-tiles (the results,
                  built by portal.js from #tpl-tile) .find-nf .find-nf-t (nothing found, with Add a game))
     hooks        (chat Hooks, 12 Dec 2026) .gc-rate .gc-rate-v (a card's average)  .rate-c (a game page's stars and comments: .rate-top
                  .rate-s .rate-b (a star, role radio) .rate-avg .rate-v  form#rate-f.rate-f .fld-cm .rate-t .fld-cmn .rate-n .rate-row
                  .rate-send .rate-err  ol#cms.cms > li.cm (.cm-h .cm-n .cm-d .cm-t .cm-acts .cm-b .cm-flag .cm-del .cm-thanks)
                  .cms-more)  dialog#sheet-rate.sheet-rate (.rs-g .rs-c .rs-logo .rs-l .rs-h .rs-s .rs-b .rs-thanks .rs-next)
     score        (chat Score, 16 Dec 2026) in that sheet (.is-read: a result is in): .rs-p (.rs-ok .rs-say .rs-v .rs-better; .rs-paste,
                  data-rs-paste; .rs-f .rs-f-l .rs-t, the field; .rs-err, data-e) .rs-rb (the chart) .rs-tm (.rs-tm-c .rs-tm-w .rs-tm-t)
                  .rs-end (.rs-share .rs-dice)   the chart: .rb .rb-h .rb-l (ol) .rb-i (li; data-a, data-b; .is-me, .is-0) .rb-n .rb-p .rb-v
                  on a game's page #res-c.rb-game   the Today card at five: .is-five .td-share (data-day-share) .td-share-t .td-five
                  .td-tm (tomorrow's coin, blurred; data-tm, data-kind, data-n) .td-next .td-next-t
                  .gr (the ring of today's five: .gr-svg .gr-s .gr-t; .run-gr, .in-gr) .td-done .td-done-t .td-dice  .row-auto
                  (New and Top)  .mine-sp (a device's list in Yours' line)
     templates    template#tpl-tile (one tile, for the Yours row and the kind page's More)
     helpers      .vh (visually hidden, read by screen readers)
     admin        .admin .admin-top .admin-h .admin-rule (the rule, one sentence; chat Beyond) .admin-key .admin-bar .admin-role .admin-remember .admin-lock .admin-filters
                  .admin-filter (data-filter) .admin-filter-n .admin-cards .admin-more .admin-msg  (the cards: admin.js)
   Icons: <svg><use href="/a/icons.svg?v=…#ID"> with the ids k-words k-numbers k-maps k-knowledge (a light bulb) k-music
   k-screen k-sport (a trophy) k-other (the kinds) and i-star (Save: a bookmark) i-plus i-globe i-close i-play i-flag i-more
   i-check i-down i-back i-dice (the random game) i-flame (the streak) i-crown (the game of the week) i-search (search).
   data- attributes portal.js reads: data-game, data-kind, data-topic (a topic page's More, chat Topics), data-count, data-count-label, data-hit (a link whose click sends
   /api/hit), data-open="sheet-add" | "sheet-report" | "sheet-langs" | "sheet-find" (opens that dialog; with data-kind it sets the kind), data-close,
   data-star, data-lang, data-e, data-more, data-from, data-filter, data-vote; chat Hooks: data-rate, data-rs, data-rs-go, data-cm-flag,
   data-cm-del, data-cms-more, data-of. Icon i-rate (a star) since chat Hooks. */
import { LANGS, LANG, htmlLang, numTag, nameParts, pageName, byEndonym } from "./langs.js";
import { WORDS, wordsOf, word, num, aroundN, withN, fill, OWN_WORDS, isEnglish, pluralTag } from "./words.js";
import { KINDS, gamesTotal, picUrl, lgLogo, NUM_DAYS, indexable, SEARCH_MIN, insideOf, RACE_MIN, isDaily, isStudio, frameSrc, studioMaker, rateOf, RATE_SHOW, rowApart } from "./db.js";
import { ring, dayAdd, utcDay, LOOKS, LOOK_DEFAULT, setLook, getLook } from "./util.js";
import { lgEn, lgInside } from "./logicers.js";
import { HUBS, PDL_CHECKED, PDL_CHECKED_TEXT } from "./playdle.js";
import { TOPICS, TOPIC_ICON, topicsOn, topicName, topicLine, topicsLabel } from "./topics.js";
import { rowSpaces } from "./space_pages.js";
import { badgeSvg } from "./badge.js";
import { SHOT, shotUrl } from "./shots.js";
import { descOf } from "./how.js";
import { onGoogle, NO_GOOGLE } from "./google.js";
import { guideOf } from "./guides.js";
import { ME, personOf, personFull } from "./khayyam.js";

/* the static files under /a/, with the start of their SHA-256 as a stamp (npm run stamp writes this line; a test checks it) */
export const ASSET = { css: "/a/portal.css?v=2bc48d293a", js: "/a/portal.js?v=087d4e705a", admin: "/a/admin.js?v=45a9d4ecc1", icons: "/a/icons.svg?v=a78e021479", icon: "/a/icon.svg?v=adb3f8129b", maker: "/a/maker.js?v=4461855858", space: "/a/space.js?v=f712eb6dc1", spaceCss: "/a/space.css?v=303febdbe5", day: "/a/day.js?v=9ef5412101", intro: "/a/intro.js?v=b0f92122fa", introCss: "/a/intro.css?v=7c14d999f1", share: "/a/share.jpg?v=4b46e4f478", wall: "/a/wall.js?v=c05eb99692" };
/* how many tiles a row shows before More (the rest is on the kind page) */
export const ROW_MAX = 12;
/* how many tiles a kind page shows before its More button (portal.js asks /api/<lang>/games for the rest): full lines at
   every width (2, 3, 4, 5 and 6 to a line) */
export const KIND_MAX = 60;
export const CONTACT = "khayyam@logicers.com";
/* the pages' security headers (2.16); the admin page adds Trusted Types (its policy is named "portal-admin") */
export const CSP = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'";
export const CSP_ADMIN = CSP + "; require-trusted-types-for 'script'; trusted-types portal-admin";
/* the public pages (the wall, a language, a kind, a game, a maker's page, About, the 404s) also let Cloudflare Web Analytics in
   (chat K, 20 Nov 2026): it is on for the zone, Cloudflare writes its beacon's <script> into every page on the way out, and
   the plain CSP blocked it. Its script comes from static.cloudflareinsights.com and reports to cloudflareinsights.com; no
   cookie. The queue, the claim pages and the maker's form keep the plain CSP above, so the beacon stays blocked there. */
export const CSP_PUBLIC = CSP.replace("script-src 'self'", "script-src 'self' https://static.cloudflareinsights.com").replace("connect-src 'self'", "connect-src 'self' https://cloudflareinsights.com");
/* My Logicers (chat M, 26 Nov 2026): a language's page, a kind page and a game page open the bridge to My Logicers on logicers.com
   in a hidden frame (portal.js; the bridge is portal/bridge.html, which GitHub Pages publishes there). Their CSP lets in that one
   frame and nothing else; every other page keeps CSP_PUBLIC, where no frame may load. A local run points BRIDGE elsewhere
   (wrangler dev --var BRIDGE:http://127.0.0.1:4197/portal/bridge.html; index.js bridgeOf). */
export const BRIDGE = "https://logicers.com/portal/bridge.html";
export const cspPlay = (bridge) => CSP_PUBLIC + "; frame-src " + (bridge || BRIDGE);
/* "Play" as the key word of every name (chat Inside, 27 Nov 2026; claude/play-here-27nov.md): three looks, one class each on <body>
   (play-warm, play-tri, play-rings), drawn in portal.css and in the badge (badge.js); util.js LOOKS says which is shown, by the word
   PLAY_LOOK in wrangler.jsonc.
     warm   "Play" heavier, in one warm ring colour (the coral of ring 0)
     tri    "Play" with a small filled play-triangle before it, in the same colour
     rings  "Play" in the ring colours, one letter each (a name in a script that joins or stacks its letters, Arabic, Hebrew,
            Thai, Devanagari, Bengali, Tamil, Georgian, Korean, Chinese and Japanese, takes the one warm colour whole: a letter's
            colour never splits a word's joins) */
export { LOOKS, LOOK_DEFAULT, setLook, getLook };
/* the letters of a word that may be coloured one by one: Latin, Cyrillic and Greek, whole characters (no mark of its own) */
const SIMPLE_WORD = /^[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}]{1,12}$/u;
export const ringLetters = (word) => {
  const w = String(word || "").normalize("NFC");
  return SIMPLE_WORD.test(w) ? [...w].map((c, i) => `<span class="pc pc${i % 6}">${esc(c)}</span>`).join("") : esc(w);
};

/* a coin with no logo (chat Polish, 9 Dec 2026, P4): its first letter or two in its ring colour, its kind's icon small in the
   corner, wherever a coin is drawn (portal.js letters is the same rule). The first letter of its first two words (Movie to Movie: MT;
   one word, one letter: Contexto: C) in a script with capitals, upper case; one letter in any other script (Arabic, Devanagari,
   Chinese...: two initials there read as a word); a name that starts with a number keeps up to two digits (100 of Us: 10); a letter
   is one whole character as the eye sees it (a Devanagari letter with its vowel sign, an emoji). */
const SEG = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("en", { granularity: "grapheme" }) : null;
const firstOf = (w) => { if (SEG) for (const x of SEG.segment(w)) return x.segment; return [...w][0] || ""; };
export function coinLetters(name) {
  const words = String(name || "").normalize("NFC").split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
  if (!words.length) return "";
  if (/^\p{N}/u.test(words[0])) return (words[0].match(/^\p{N}{1,2}/u) || [""])[0];
  const a = firstOf(words[0]), b = words[1] && /^[\p{Lu}\p{Ll}\p{Lt}]/u.test(a) ? firstOf(words[1]) : "";   // two only in a script with capitals
  return (a + b).toUpperCase();
}
/* the face: the letters (.cl) and the kind's small icon (.ck); cls marks where it is drawn */
export const coinCl = (name, cls) => `<span class="cl${cls ? " " + cls : ""}" aria-hidden="true" dir="auto">${esc(coinLetters(name))}</span>`;
export const coinFace = (name, kind, cls) => `${coinCl(name, cls)}${icon("k-" + (KINDS.includes(kind) ? kind : "other"), "ck")}`;

/* The inside page (chat Inside, 27 Nov 2026; /<lang>/g/<slug>/play/) shows one game in a frame: its CSP lets in that game's origin
   and nothing else (a game that moved on its own site: the origin the look ended on too, db.js games.frame_at). The page loads
   no bridge frame. */
export const cspInside = (origins) => CSP_PUBLIC + "; frame-src " + origins.join(" ");
/* the sandbox of the frame: scripts and the game's own origin (its saved progress), forms, popups (they leave the sandbox, as a game's
   share or help page would), modals (alert, confirm). Never allow-top-navigation: a game cannot take the player off the page. */
export const SANDBOX = "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals";
export const FRAME_ALLOW = "fullscreen; autoplay; clipboard-write";
/* My Logicers' name and how Logicers writes a Logicer number, in the six languages Logicers has (me/lang/*.json: app.name and
   home.number without its "Logicer "); elsewhere My Logicers opens in English. Names of Logicers' own, not words of Play. */
const ME_NAME = { en: "My Logicers", it: "Il mio Logicers", tr: "Logicers’ım", es: "Mi Logicers", pt: "Meu Logicers", fr: "Mon Logicers" };
const ME_NUM = { en: "№{n}", it: "№{n}", tr: "№{n}", es: "n.º {n}", pt: "nº {n}", fr: "n° {n}" };
export function meOf(d) {
  const l = ME_NAME[d.lang] ? d.lang : "en";
  return { bridge: d.bridge || BRIDGE, href: "https://logicers.com/me/?lang=" + l, name: ME_NAME[l], nf: ME_NUM[l], lang: l };
}
/* Logicers' mark: its three dots, as assets/img/favicon.svg draws them (fill is an attribute, not a style: the CSP allows it) */
const MARK = '<svg class="me-mark-i" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="16.5" r="11.5" fill="#3558DC"/><circle cx="14.5" cy="47" r="11.5" fill="#E0512F"/><circle cx="49.5" cy="47" r="11.5" fill="#11998B"/></svg>';

/* ---- text into HTML ---- */
export const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
/* data in a <script> block: nothing in it can close the block */
export const jsonIn = (o) => JSON.stringify(o).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
const icon = (id, cls) => `<svg class="ico${cls ? " " + cls : ""}" aria-hidden="true" focusable="false"><use href="${ASSET.icons}#${id}"></use></svg>`;
const T = (lang, key) => esc(word(lang, key));
/* a word with marks filled by markup (each value given here is markup already; the word itself is escaped first) */
const TM = (lang, key, marks) => esc(word(lang, key)).replace(/\{([a-z]+)\}/g, (m, k) => (marks && Object.prototype.hasOwnProperty.call(marks, k) ? marks[k] : m));
/* a word that is English on this page (missing from the language's file, or still its English copy) says so for a screen reader */
const enOf = (lang, key) => (isEnglish(lang, key) ? ' lang="en"' : "");

/* ---- daily and beyond (chat Beyond, 3 Dec 2026; claude/play-big-29nov.md, phase 2) ----
   Play lists daily games first and, with them, free games of the same pattern to play any time (one short round, in the browser, no
   sign-up). The rule, one sentence, on the queue page and in About: */
export const RULE = "A game here is free, plays in the browser, is in the page's language, is one short round, needs no sign-up, and has nothing adult, gambling, hateful or scammy in it; daily games come first.";
/* does a row of games hold one that is not daily? (games.daily 0; an older row, NULL, is daily) */
export const anyNotDaily = (games) => (games || []).some((g) => !isDaily(g));
/* "and more": seo.more after a line (seo.lede, seo.desc, seo.kind.<kind>, seo.words_d) where the page holds a game that is not daily,
   so nothing changes for a language with none. Only where both are in the same language: while a language's seo.more is still the
   English copy and its line is its own, the line stays alone (no English is tacked onto a line in another language). seo.daily leads
   every language page's title ("Daily games · Play English", chat Trail): that is what people search. */
export function withMore(lang, base, text, any) {
  return any && isEnglish(lang, "seo.more") === englishLine(lang, base) ? text + " " + word(lang, "seo.more") : text;
}
/* is this line English on the page? isEnglish, or a language of wave 4 whose line is still the English copy scripts/langs.mjs made,
   which names the language in English ("Daily games in Kyrgyz") */
function englishLine(lang, key) {
  if (isEnglish(lang, key)) return true;
  const l = LANG.get(lang), own = WORDS[lang] && WORDS[lang][key];
  return !!(l && l.english && typeof own === "string" && typeof WORDS.en[key] === "string" && own === WORDS.en[key].replace(/\bin English\b/g, "in " + l.english));
}

/* a number's size class on a tile: the longer it is written, the smaller (portal.css; portal.js sets the same when it counts).
   Chat R: every character counts, its separators too ("1,234" and "١٬٢٣٤" are five), since a separator takes room and \D took
   Arabic and Persian digits for no digit at all; a 4-digit number was cut on a phone by 2 px. */
export const numCls = (s) => { const n = [...String(s)].length; return n >= 7 ? " n7" : n === 6 ? " n6" : n === 5 ? " n5" : ""; };

/* Play's one share picture (portal/a/share.jpg, 22 Dec 2026): the name before the wall of coins; its only words are "Play" and
   "Logicers", so it serves every language. A new picture: the same size, under 150 KB, then npm run stamp */
export const SHARE = { w: 1200, h: 630 };
const ogPic = (url, size, alt) => `<meta property="og:image" content="${esc(url)}">\n<meta property="og:image:type" content="image/jpeg">\n<meta property="og:image:width" content="${size.w}">\n<meta property="og:image:height" content="${size.h}">\n<meta property="og:image:alt" content="${esc(alt)}">\n<meta name="twitter:image" content="${esc(url)}">`;

/* ---- the document ---- */
function doc(o) {
  const lang = o.lang || "en", l = LANG.get(lang), room = /<section class="(?:stage|td-c)[^"]*" id="([a-z-]+)"/.exec(o.body || "");
  const head = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
    `<title>${esc(o.title)}</title>`,
    o.desc ? `<meta name="description" content="${esc(o.desc)}">` : "",
    o.canonical ? `<link rel="canonical" href="${esc(o.canonical)}">` : "",
    o.noindex ? `<meta name="robots" content="${o.noindex === true ? "noindex" : esc(o.noindex)}">` : o.noGoogle ? `<meta name="googlebot" content="${NO_GOOGLE}">` : "",
    '<meta name="color-scheme" content="light dark">',
    /* a page that opens on the dark stage (o.night: the home and a game's page) has the browser's bar in its colour, in both themes */
    ...(o.night ? ['<meta name="theme-color" content="#07080A">'] : ['<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">',
      '<meta name="theme-color" content="#0E1014" media="(prefers-color-scheme: dark)">']),
    '<meta property="og:site_name" content="Play Logicers">',
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${esc(o.title)}">`,
    o.desc ? `<meta property="og:description" content="${esc(o.desc)}">` : "",
    o.canonical ? `<meta property="og:url" content="${esc(o.canonical)}">` : "",
    o.image ? `<meta property="og:image" content="${esc(o.image)}">` : "",
    /* a link shared in a chat shows a large picture: a game's own (chat Passport, 17 Dec 2026, P4; o.shot, its address), or Play's one
       picture (o.share, 22 Dec 2026) on the home, the language, the kind and the topic pages */
    o.shot ? ogPic(o.shot, SHOT, o.title) : o.share ? ogPic(o.share, SHARE, "Play Logicers") : "",
    `<meta name="twitter:card" content="${o.shot || o.share ? "summary_large_image" : "summary"}">`,
    `<link rel="icon" href="${ASSET.icon}" type="image/svg+xml">`,
    `<link rel="preload" href="/a/fonts/geologica-latin.v1.woff2" as="font" type="font/woff2" crossorigin>`,
    /* a page is first shown with its dark room whole, so that the box one comes from can grow into it (chat Wall, 22 Dec 2026, W6) */
    room ? `<link rel="expect" href="#${room[1]}" blocking="render">` : "",
    /* the dark room is the largest thing painted there: asked for at once, not first when the style sheet is read */
    room ? '<link rel="preload" href="/a/wall-dark.v1.webp" as="image" type="image/webp">' : "",
    `<link rel="stylesheet" href="${ASSET.css}">`,
    o.css2 ? `<link rel="stylesheet" href="${o.css2}">` : "",
    `<script src="${o.script || ASSET.js}" defer></script>`,
    o.script2 ? `<script src="${o.script2}" defer></script>` : "",
    o.jsonld ? `<script type="application/ld+json">${jsonIn(o.jsonld)}</script>` : "",
  ].filter(Boolean).join("\n");
  return `<!doctype html>
<html lang="${esc(htmlLang(lang))}" dir="${l ? l.dir : "ltr"}">
<head>
${head}
</head>
<body class="pl ${esc(o.cls)}${" play-" + getLook()}">
${o.body}
<script type="application/json" id="pl-data">${jsonIn(o.data || {})}</script>
</body>
</html>
`;
}
/* the words a page carries: the language's own over English, key by key, but a plural form ("players_today.one") only from the
   language's own file, never from English (words.js pluralKey does the same on the server). A word that is English on this
   page (chat Tail, 30 Nov 2026: missing from the file, or its English copy) carries English's forms instead, and its name goes
   in enk, so portal.js picks them by English's rules ("1 day in a row"), as the server does. */
const PLURAL = /\.(zero|one|two|few|many)$/;
/* the words of the claim pages, the form and the email (claim., maker., mail.; chat N) only where a page asks for them (own) */
function pageWords(lang, own) {
  const mine = WORDS[lang] || {}, w = wordsOf(lang), out = {};
  for (const k of Object.keys(w)) {
    if (OWN_WORDS.test(k) && !(own && own.test(k))) continue;
    const m = PLURAL.exec(k), base = m ? k.slice(0, m.index) : null;
    if (m ? (isEnglish(lang, base) ? WORDS.en[k] !== undefined : mine[k] !== undefined) : true) out[k] = m && isEnglish(lang, base) ? WORDS.en[k] : w[k];
  }
  return out;
}
/* the keys with plural forms whose words are English on this page (pageWords) */
const enKeys = (lang) => (lang === "en" ? [] : [...new Set(Object.keys(WORDS.en).filter((k) => PLURAL.test(k)).map((k) => k.replace(PLURAL, "")))].filter((b) => isEnglish(lang, b)));
/* what portal.js gets on every page (and maker.js on the claim pages and the form: own names their words). pr: the locale whose
   plural rules pick the language's forms ("" where CLDR has none); enk: the plural keys that are English here (chat Tail) */
function pageData(d, more, own) {
  return Object.assign({ lang: d.lang, site: d.site, page: d.page, words: pageWords(d.lang, own), contact: CONTACT, tag: htmlLang(d.lang), nt: numTag(d.lang), ot: ownTag(d.lang), dp: dayPattern(d.lang),
    pr: pluralTag(d.lang) || "", enk: enKeys(d.lang), nums: d.nums === false ? 0 : 1 }, more || {});
}
/* Lists (chat Look, 7 Dec 2026): what portal.js needs to load space.js and space.css when a list's sheet is asked for on a page
   with Play's tiles (New list, add to a list), and the one sentence of Play's own words those sheets may show there
   ("Some of these words can't be used here."; the claim and maker words stay off the public pages' words, test_n) */
const spLoad = (L) => ({ js: ASSET.space, css: ASSET.spaceCss, e: word(L, "maker.e_blocked") });
/* the day as a picture (chat Score, S5): what portal.js needs to load day.js when a device has played five, the page's name in its two
   parts, and how Logicers writes a Logicer number in the page's language */
const dayLoad = (d) => ({ js: ASSET.day, name: nameParts(d.lang), nf: meOf(d).nf });
/* the intro (22 Dec 2026; claude/play-intro-22dec.md): six short scenes about Play, opened by the "?" of the wall and of a language's page and
   of no other (never by itself, never at a game: most people arrive there to play). A real button named About, for a computer in the head's
   buttons and for a phone after "by Logicers" (portal.css .q-b, .q-at), one of the two drawn. portal.js loads intro.js and intro.css on the
   tap (introLoad: their addresses; how many languages and games all of Play has, as the wall says them; "today" in the page's language; which
   of the scenes' words are still English here, so that the scene says so) */
export const INTRO_KEYS = ["run", "res.better", "passport", "streak_n"];
const Q_I = '<svg class="ico q-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.6 8.6a4.4 4.4 0 1 1 6.6 3.8c-1.4.8-2.2 1.6-2.2 3.1M12 20.2v.01"></path></svg>';
const qBtn = (L) => `<button class="q-b" type="button" data-intro aria-haspopup="dialog" aria-label="${T(L, "about")}" title="${T(L, "about")}"${enOf(L, "about")}>${Q_I}</button>`;
function introLoad(L, day, n) {
  const w = todayWords(L, day || utcDay());
  return { js: ASSET.intro, css: ASSET.introCss, langs: n.langs, games: n.games, rel: w.rel, en: (w.en ? ["td.today"] : []).concat(INTRO_KEYS.filter((k) => isEnglish(L, k))) };
}
/* The numbers are counted and, for now, not shown (Khayyam, 21 Nov 2026; util.js showNums; plan 2.8). A page whose data says
   nums: false is drawn as on a day with nobody: every "today", "in all" and "players today" it was given is 0, so each coin
   shows its picture, no line of players is written, and nothing on the page or in its source says how few came. A claimed
   game's own days and countries (d.numbers) stay, hidden, for the maker's device only (numbersBlock). The page's data tells
   portal.js (nums: 0), which then asks for no counts and turns no coin into a number after a tap. */
const QUIET = new Set(["today", "all", "page_today", "week"]);
/* top: only the page's own d.numbers (a claimed game's days and countries) is kept as it is. Chat X, 23 Nov 2026: a key named
   "numbers" was kept at every depth, and byKind.numbers (the kind Numbers) is one, so the Numbers row's coins kept their
   players while the numbers were hidden. */
function hush(x, top) {
  if (Array.isArray(x)) return x.map((y) => hush(y));
  if (!x || typeof x !== "object" || (Object.getPrototypeOf(x) !== Object.prototype && Object.getPrototypeOf(x) !== null)) return x;
  const o = {};
  for (const k of Object.keys(x)) o[k] = top && k === "numbers" ? x[k] : QUIET.has(k) && typeof x[k] === "number" ? 0 : hush(x[k]);
  return o;
}
const quiet = (d) => (d && d.nums === false ? hush(d, true) : d);

/* ---- pieces ---- */
/* the name is a link to Play's home page, "/", from every page (Khayyam, 20 Nov 2026, evening: "the Play Logicers title must always
   lead to Play's home page, never to logicers.com"); on the home page itself it stays there. Up one level is the round back
   button's work; "by Logicers" under the name goes to Logicers' home in that language. */
function brand(d, tag) {
  const [play, rest] = d.wall ? ["Play", "Logicers"] : nameParts(d.lang);
  return `<${tag} class="brand"><a class="brand-a" href="/"${d.page === "wall" ? ' aria-current="page"' : ""}><span class="brand-play">${getLook() === "rings" ? ringLetters(play) : esc(play)}</span> <span class="brand-lang">${esc(rest)}</span></a></${tag}>`;
}
/* "{n} players today": shown from 1, never as 0 (plan 2.8); portal.js shows it when the first player comes */
function todayLine(lang, n, which) {
  const [a, b] = aroundN(lang, "players_today", n);
  return `<p class="today"${n ? "" : " hidden"}><span class="today-w">${esc(a.trim())}</span><b class="today-n" data-count="${which}">${n ? esc(num(lang, n)) : ""}</b><span class="today-w">${esc(b.trim())}</span></p>`;
}
/* Add a game at the top of every page (20 Nov 2026): a filled round "+" on a phone, the words from 700 px; the one in the foot stays */
function addTop(L) {
  return `<button class="add-top" type="button" data-open="sheet-add" aria-label="${T(L, "add")}" title="${T(L, "add")}">${icon("i-plus")}<span class="add-top-t">${T(L, "add")}</span></button>`;
}
/* search (chat S, 24 Nov 2026; plan 2.17 item 5): a round magnifier, its icon only, named by the word "search"; drawn only where
   the language has SEARCH_MIN games or more, counted as the dice counts them (db.js DICE_WHERE: d.dice); below that nothing is
   drawn and no room is kept. It opens the sheet sheetFind; on a computer "/" opens it too (portal.js). */
const hasFind = (d) => (d.dice || 0) >= SEARCH_MIN;
function findTop(L) {
  return `<button class="find-b" id="find-b" type="button" data-open="sheet-find" aria-haspopup="dialog" aria-label="${T(L, "search")}" title="${T(L, "search")}">${icon("i-search")}</button>`;
}
/* the wall's head (chat Look, 12 Dec 2026; L5): the name small and Add a game; the page's h1 is the claim (CLAIM), under it */
function headerWall(d) {
  return `<header class="top top-wall">
<div class="brand-box">
${brand(d, "p")}
</div>
${qBtn("en")}
${addTop("en")}
</header>`;
}
/* the number of games on the wall (chat Inside, 27 Nov 2026), and since chat Tail (30 Nov 2026; claude/play-big-29nov.md, Decided 6)
   with the number of languages: "1,016 games in 51 languages", the sum of the wall's tiles and how many there are (the open
   languages), in English, from 1 (a 0 is never written); not the number of players. On the wall, and as the race's heading. Since
   30 Dec 2026 Logicers' own games are in the sum (own: db.js wallData, gamesTotal), as in the panel's Numbers. */
export function wallLine(langs, tag, href, own) {
  const L = (langs || []).filter((l) => (l.games || 0) > 0), total = gamesTotal(L, own);
  if (!total) return "";
  const t = tag || "p";
  const inner = `<b class="brand-n-n" data-games>${esc(num("en", total))}</b> <span class="brand-n-w" lang="en">${total === 1 ? "game" : "games"} in</span> <b class="brand-n-n" data-langs>${esc(num("en", L.length))}</b> <span class="brand-n-w" lang="en">${L.length === 1 ? "language" : "languages"}</span>`;
  return `<${t} class="brand-n" id="brand-n">${href ? `<a class="brand-n-a" href="${href}">${inner}</a>` : inner}</${t}>\n`;
}
/* the claim (Khayyam, 11 Dec 2026: if it is the biggest, the home page must say so; claude/play-shape-11dec.md, Decided 3). Checked on
   11 Dec 2026: Play 4,482 games, Alldle 3,618, Today's Dailies 2,559, DLES.gg 1,302. By the same rule it is "One of ..." while a list is
   ahead: on 23 Dec 2026 Wordleverse showed 4,975, Play 4,800 (Khayyam's yes). It may say "The world's biggest list of daily games"
   again when Play leads by the weekly check. English, on the wall, in its description and in its og description. */
export const CLAIM = "One of the world's biggest lists of daily games";
/* "in the most languages" (Khayyam, 16 Dec 2026; claude/play-langs-16dec.md, R2): only from this many open languages, the number under
   the claim. Wordles of the World, the list with the most, had 158 on 16 Dec 2026 (its page: rwmpelstilzchen.gitlab.io/wordles); the
   weekly check reads its number too, and if it grows this becomes its number + 1. */
export const MOST_LANGS_FROM = 159;
export const claimOf = (langs) => CLAIM + (langs >= MOST_LANGS_FROM ? ", in the most languages" : "");      // in the h1 "in the" stays together: a phone's line starts with it
/* "Most played today" on the wall (chat Look, L5; the ranking: db.js raceRank): the first RACE_TOP as ring tiles, then RACE_ROWS slim
   rows in two columns, a Search field over every language (the language sheet's matcher, portal.js langsFind), and More (/langs/) */
export const RACE_TOP = 3, RACE_ROWS = 10;
/* a place won or lost since yesterday: ▲ or ▼ and the places, nothing where it did not move, yesterday is not known or it moved more
   than MOVE_MAX places */
const MOVE_MAX = 10;                  // a longer way is a thin day, not news: no arrow (chat Fix, 14 Dec 2026, F6)
const raceMove = (r) => (r.move && Math.abs(r.move) <= MOVE_MAX ? `<span class="race-mv ${r.move > 0 ? "is-up" : "is-down"}">${icon(r.move > 0 ? "i-gain" : "i-loss")}<span class="vh">${r.move > 0 ? "up" : "down"} </span>${esc(num("en", Math.abs(r.move)))}</span>` : "");
const gamesN = (n) => `${esc(num("en", n))} ${n === 1 ? "game" : "games"}`;
/* one of the first three (chat Fix, F6): a box with everything in it: its place and arrow, its game of the day's coin, its name, its games */
function raceTop(r, g) {
  const l = LANG.get(r.code);
  return `<li class="race-e ${ring(r.code)}${r.place === 1 ? " race-one" : ""}" data-lang="${r.code}"><a class="race-a" href="/${r.code}/">`
    + `<span class="race-t"><span class="race-p"><span class="vh">#</span>${esc(num("en", r.place))}</span>${raceMove(r)}</span>`
    + (g ? `<span class="tile td-coin race-c-g ${ring(g.id)}" aria-hidden="true"><span class="tile-a">${cardIcon(g, { now: true })}</span></span>` : "")
    + `<span class="race-name" lang="${esc(htmlLang(r.code))}" dir="${l.dir}">${esc(l.endonym)}</span><span class="race-g">${gamesN(r.n)}</span></a></li>`;
}
function raceSlim(r) {
  const l = LANG.get(r.code);
  return `<li class="race-row ${ring(r.code)}" data-lang="${r.code}"><a class="race-row-a" href="/${r.code}/"><span class="race-row-p">${esc(num("en", r.place))}</span><span class="race-row-t" lang="${esc(htmlLang(r.code))}" dir="${l.dir}">${esc(l.endonym)}</span>${raceMove(r)}<span class="race-row-n" aria-label="${gamesN(r.n)}">${esc(num("en", r.n))}</span></a></li>`;
}
function rowRace(d) {
  const race = d.race || [], open = new Set((d.langs || []).map((l) => l.code).concat(race.map((r) => r.code)));
  if (!open.size) return "";
  const all = byEndonym().filter((l) => open.has(l.code));                // Search: every open language, one with Logicers' own games alone too
  return `<section class="row race-c" aria-labelledby="h-race">
<div class="row-top row-top-c"><h2 class="row-h" id="h-race">Most played today</h2><a class="row-pill" href="/langs/" aria-label="More languages">More${icon("i-more", "ico-flip")}</a></div>
<label class="find-fld lang-find wall-find">${icon("i-search", "find-i")}<span class="vh">Search</span><input class="wall-q" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="40" placeholder="Search" dir="auto"></label>
${race.length ? `<ol class="race race-top" role="list">
${race.slice(0, RACE_TOP).map((r) => raceTop(r, (d.tops || {})[r.code])).join("\n")}
</ol>` : ""}
${race.length > RACE_TOP ? `<ol class="race-rows" role="list" start="${RACE_TOP + 1}">
${race.slice(RACE_TOP, RACE_TOP + RACE_ROWS).map(raceSlim).join("\n")}
</ol>` : ""}
<ul class="lang-opts wall-opts" role="list">
${all.map((l) => `<li data-lang="${l.code}" data-q="${esc(langQ("en", l))}"><a class="lang-opt" href="/${l.code}/" lang="${esc(htmlLang(l.code))}" dir="${l.dir}"><span class="lang-opt-t">${esc(l.endonym)}</span></a></li>`).join("\n")}
</ul>
<p class="lang-nf" role="status" hidden>${T("en", "nf")}</p>
</section>`;
}
/* the language's place in the race (db.js raceRank: by its plays of today): "#3" beside "by Logicers", a link to the race (/langs/).
   Only the place, never a number of plays (chat Look, L6). From the first game of the makers' (RACE_MIN). */
function placeLine(d) {
  const p = d.place;
  if (!p || p.n < RACE_MIN) return "";
  return `<p class="place"><a class="place-a" href="/langs/"><span class="place-n" dir="ltr">#${esc(num(d.lang, p.place))}</span></a></p>`;
}
/* "by Logicers" under the name: a link to Logicers' home in the language */
const brandBy = (d) => `<p class="brand-by"><a class="brand-by-a" href="${esc(d.lgHome || "https://logicers.com/")}">${T(d.lang, "by")}</a></p>`;
/* a language page: the name large, "by Logicers" small, today's players, and the language button, which opens the list of the
   open languages (sheetLangs; chat K, 20 Nov 2026: it no longer goes to the wall). Its name for a screen reader is the word
   "Language" and the language's own name; on a phone it shows as a globe. */
function headerLang(d) {
  const l = LANG.get(d.lang);
  return `<header class="top top-lang${d.nums === false ? " top-quiet" : ""}${hasFind(d) ? " has-find" : ""}">
<div class="brand-box">
${brand(d, "h1")}
${brandBy(d)}
${placeLine(d)}<span class="q-at">${qBtn(d.lang)}</span></div>
${todayLine(d.lang, d.page_today, "page")}
<div class="top-acts">
${qBtn(d.lang)}
${addTop(d.lang)}
${hasFind(d) ? findTop(d.lang) : ""}<a class="dice" id="dice" target="_blank" rel="noopener" data-hit data-game="" aria-label="${T(d.lang, "dice")}" title="${T(d.lang, "dice")}" hidden>${icon("i-dice")}<span class="dice-t" aria-hidden="true">${T(d.lang, "dice")}</span></a>
<button class="chip-lang" type="button" data-open="sheet-langs" aria-haspopup="dialog" aria-label="${T(d.lang, "f.lang")}: ${esc(l.endonym)}" title="${T(d.lang, "f.lang")}">${icon("i-globe", "chip-g")}<span class="chip-lang-t">${esc(l.endonym)}</span>${icon("i-down", "chip-d")}</button>
</div>
</header>`;
}
/* a page below: the round back button, the name small at the end */
function headerSub(d) {
  const home = d.back || (d.wall ? "/" : "/" + d.lang + "/"), name = d.backName || (d.wall ? "Play Logicers" : pageName(d.lang));
  const find = d.page === "kind" && hasFind(d);             // search: a kind page too (not a game page)
  return `<header class="top top-sub${find ? " has-find" : ""}">
<a class="back" href="${home}" aria-label="${esc(name)}">${icon("i-back", "ico-flip")}</a>
<div class="brand-box brand-sm">
${brand(d, "p")}
${d.wall ? "" : brandBy(d)}
</div>
${find ? findTop(d.lang) + "\n" : ""}${addTop(d.wall ? "en" : d.lang)}
</header>`;
}
function about(d) { return d.wall || d.lang === "en" ? "/about/" : "/about/?l=" + d.lang; }
/* the foot: Add a game, then About and logicers.com (chat Polish, 9 Dec 2026, P6: Playdle is linked from About, not from here) */
function footer(d) {
  const L = d.wall ? "en" : d.lang;
  const lg = `<a class="foot-lg" href="${esc(d.wall ? "https://logicers.com/" : d.lgHome || "https://logicers.com/")}">logicers.com</a>`;
  return `<footer class="foot">
<button class="btn btn-add" type="button" data-open="sheet-add">${T(L, "add")}</button>
<nav class="foot-links"><a class="foot-about" href="${about(d)}">${T(L, "about")}</a>${lg}</nav>
</footer>`;
}

/* one tile. g: { id, name, kind, slug?, lang?, url, today, isNew, place, sold, inside? }, o: { lg, en, play }.
   The coin opens the game's page (Khayyam, 22 Nov 2026: "it should open the game page as it does with clicking the game's
   name"; it played from 20 Nov): the coin and the name under it are one link to /<lang>/g/<slug>/, in the same tab, one
   tab stop (the name is the same link, out of the tab order); it counts nothing. A play is counted from Play and the big
   coin on the game's page, the dice and My run. A Logicers game has no page here: its coin opens the game in a new tab and
   counts (data-hit), and its name is the same link. With nobody today the coin shows its kind's icon large in its ring
   colour (.is-0), never a 0. o.play (the inside page's rail, chat Frame, 27 Nov 2026): a game that plays inside Play opens its inside
   page in this tab and counts, as Play does; any other opens its page, as everywhere.
   Chat Look, 12 Dec 2026 (claude/play-shape-11dec.md L1): rows and lists of games are cards now (tile below); the coin stays
   where it is small: the inside page's rail and a list's page (/s/). */
/* one game, one card (chat Look, 12 Dec 2026; claude/play-shape-11dec.md L1; Khayyam, 11 Dec: the letter boxes "tell nothing"):
   the icon (52 px: the maker's logo, else the game's own icon taken from its site (icons.js), else today's letters in the ring
   colour; Logicers' own: their drawing on ink), the name (one line) with New and the week's crown small beside it, the game's line
   (two lines at most; none: the card is shorter), and one round button at the end: ▶ on ink where the game plays inside Play (its
   inside page, this tab), ↗ in a ring where it does not (its own site, a new tab). The button counts a play (data-hit), as Play
   does. The icon and the name open the game's page (Khayyam, 22 Nov 2026), one tab stop: the name (the icon is the same link,
   out of the tab order). Logicers' own games have no page here: the icon and the name play, as the button does. No number, no
   Save (Save is on the game's page, in the inside bar and in the picker). portal.js puts the played tick on the icon's corner.
   The li keeps the tile's class and data (data-game, data-kind, data-inside, data-url), which portal.js reads for the run. */
export function tile(d, g, o) {
  o = o || {};
  const L = d.lang, cls = ["tile", ring(g.id)];
  if (o.lg) cls.push("tile-lg");
  else {
    if (g.isNew) cls.push("tile-new");
    if (g.sold) cls.push("tile-sold");
    if (g.crown) cls.push("tile-crown");
  }
  const en = o.en ? ' lang="en"' : "";
  const lgIn = o.lg ? lgInside(L, g) : null;
  const ins = o.lg ? lgIn : g.inside || insideOf(g);
  const open = o.lg ? (lgIn ? `href="${esc(lgIn)}" data-hit` : `href="${esc(g.url)}" target="_blank" rel="noopener" data-hit`)
    : `href="/${esc(g.lang || L)}/g/${esc(g.slug)}/"`;
  const now = !o.lg && !!d.load && d.load.n-- > 0;                       // one of the page's first cards: its icon loads at once (F1)
  return `<li class="${cls.join(" ")} gc" data-game="${esc(g.id)}" data-kind="${esc(g.kind)}"${ins ? ` data-inside="${esc(ins)}"` : ""}${o.lg ? ` data-url="${esc(g.url)}"` : ""}${isDaily(g) ? "" : " data-any"}>`
    + `<a class="tile-a gc-i" ${open} tabindex="-1" aria-hidden="true">${cardIcon(g, now ? { now } : o)}</a>`
    + `<div class="gc-b"><p class="gc-h"><a class="tile-name" ${open} dir="auto"${en}>${esc(g.name)}</a>`
    + (o.en ? `<span class="gc-pill gc-en" lang="en">${T(L, "en_chip")}</span>` : "")
    + (!o.lg && g.isNew ? `<span class="gc-pill">${T(L, "new")}</span>` : "")
    + (!o.lg && g.crown ? `<span class="gc-crown" role="img" aria-label="${T(L, "gotw")}" title="${T(L, "gotw")}">${icon("i-crown")}</span>` : "")
    + numTags(L, o.lg ? null : rateOf(g), g)
    + `</p>${g.line ? `<p class="gc-l" dir="auto"${en}>${esc(g.line)}</p>` : ""}</div>`
    + cardGo(L, g, ins, o.lg ? lgIn : null)
    + `</li>`;
}
/* ---- stars (chat Hooks, 12 Dec 2026; claude/play-shape-11dec.md H1): a game's average once RATE_SHOW players rated it, one decimal in
   the language's own form, with a star; on its card beside the name, on its page, in search. The number of ratings never shows. ---- */
export function rateText(L, v) {
  if (v === null || v === undefined) return "";
  try { return new Intl.NumberFormat(numTag(L), { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(v); } catch (e) { return Number(v).toFixed(1); }
}
const rateTag = (L, v, cls) => (v === null || v === undefined ? "" : `<span class="gc-rate${cls ? " " + cls : ""}" dir="ltr">${icon("i-rate")}<span class="gc-rate-v">${esc(rateText(L, v))}</span></span>`);
/* ---- who comes back and how long it takes (chat Fix, 14 Dec 2026; claude/play-best-14dec.md F8, F9; back.js), beside the stars: ↺ and
   the % of a game's players who played it on a second day (named by the word back), then "~3 min", said by Intl (portal.js says it again
   on the device, whose Intl may know the language better). Nothing while too few have played; never how many. ---- */
export function pctText(L, n) { try { return new Intl.NumberFormat(numTag(L), { style: "percent", maximumFractionDigits: 0 }).format(n / 100); } catch (e) { return n + "%"; } }
export function minsText(L, n) {
  if (L === "en" || intlTag(L) !== "en") { try { return "~" + new Intl.NumberFormat(ownTag(L), { style: "unit", unit: "minute", unitDisplay: "short" }).format(n); } catch (e) { /* min */ } }
  return "~" + num(L, n) + " min";
}
const backOf = (g) => (typeof g.back === "number" ? g.back : null);
/* what a page shows: a game where nobody came back shows no number (31 Dec 2026: "0% come back" stood on games of the first guide and of Top;
   the order of Top still goes by backOf). 1 Jan 2027: nor does a small share ("3% come back" reads as a warning, and with few visitors
   most games stand there): a card and a page say it from BACK_SHOW in 100 on; portal.js has the same floor for the rows it fills. */
export const BACK_SHOW = 20;
const backShown = (g) => (backOf(g) >= BACK_SHOW ? g.back : null);
export const backText = (L, n) => word(L, "back").replace("{p}", pctText(L, n));
const backTag = (L, n) => `<span class="gc-back" role="img"${enOf(L, "back")} aria-label="${esc(backText(L, n))}" title="${esc(backText(L, n))}" dir="ltr">${icon("i-again")}<span class="gc-back-v">${esc(pctText(L, n))}</span></span>`;
const minsTag = (L, n) => `<span class="gc-mins" data-mins="${n}" dir="auto">${esc(minsText(L, n))}</span>`;
const numTags = (L, avg, g) => (avg === null && backShown(g) === null && !g.mins ? ""
  : `<span class="gc-nums">${rateTag(L, avg)}${backShown(g) === null ? "" : backTag(L, g.back)}${g.mins ? minsTag(L, g.mins) : ""}</span>`);
/* the card's button: ▶ where it plays inside Play, ↗ where it opens on its own site; both count a play */
function cardGo(L, g, ins, lgIn) {
  if (ins) return `<a class="gc-go" href="${esc(ins)}" data-hit aria-label="${T(L, "play")} ${esc(g.name)}" title="${T(L, "play")}">${icon("i-play")}</a>`;
  if (!g.url) return "";
  return `<a class="gc-go gc-out" href="${esc(g.url)}" target="_blank" rel="noopener" data-hit aria-label="${T(L, "open_site")}: ${esc(g.name)}" title="${T(L, "open_site")}">${icon("i-out")}</a>`;
}
/* the card's icon: the maker's logo or the game's own icon (both a picture on our own address, /p/), Logicers' drawing, or the letters.
   Chat Fix, 14 Dec 2026 (F1): a picture always has its letters under it (class ov: portal.js adds ov-in once the picture is in, and the
   letters go), so a slow or broken one shows letters, never an empty square. o.now: it loads at once (a page's first CARDS_NOW cards,
   the Today card); o.high: the one that loads first (the game of the day's). */
export const CARDS_NOW = 8;
const firstCards = (d) => { d.load = { n: CARDS_NOW }; return d; };
export function cardIcon(g, o) {
  const k = o && o.lg ? lgLogo(g) : null, u = o && o.lg ? null : picUrl(g);
  if (k) return `<svg class="tile-logo tile-logo-lg" aria-hidden="true" focusable="false"><use href="${ASSET.icons}#lg-${k}"></use></svg>`;
  const l = `<span class="tile-l" aria-hidden="true" dir="auto">${esc(coinLetters(g.name))}</span>`;
  return u ? `${l}<img class="tile-logo ov" src="${esc(u)}" alt="" width="52" height="52" loading="${o && o.now ? "eager" : "lazy"}"${o && o.high ? ' fetchpriority="high"' : ""} decoding="async">` : l;
}
export function coinTile(d, g, o) {
  o = o || {};
  const cls = ["tile", ring(g.id)];
  if (o.lg) cls.push("tile-lg");
  else {
    if (g.isNew) cls.push("tile-new");
    if (g.place === 1) cls.push("tile-one");
    if (g.sold) cls.push("tile-sold");
    if (g.crown) cls.push("tile-crown");
  }
  const today = g.today || 0, n = num(d.lang, today);
  if (!today) cls.push("is-0");
  const logo = tileLogo(g, o), zero = `<span class="tile-zero tile-l" aria-hidden="true" dir="auto">${esc(coinLetters(g.name))}</span>`;
  const en = o.en ? ' lang="en"' : "";
  /* Logicers' own play inside Play, in this tab (chat Stay, 9 Dec 2026, D1); their own address stays on the tile (data-url) for My run */
  const lgIn = o.lg ? lgInside(d.lang, g) : null;
  const link = o.lg ? (lgIn ? `href="${esc(lgIn)}" data-hit` : `href="${esc(g.url)}" target="_blank" rel="noopener" data-hit`)
    : o.play && g.inside ? `href="${esc(g.inside)}" data-hit` : `href="/${esc(g.lang || d.lang)}/g/${esc(g.slug)}/"`;
  /* where the game plays inside Play, its inside page (chat Playlist, 8 Dec 2026): portal.js offers add to a list on such a tile only */
  const ins = o.lg ? lgIn : g.inside || insideOf(g);
  return `<li class="${cls.join(" ")}" data-game="${esc(g.id)}" data-kind="${esc(g.kind)}"${ins ? ` data-inside="${esc(ins)}"` : ""}${o.lg ? ` data-url="${esc(g.url)}"` : ""}><a class="tile-a" ${link}>`
    + (!o.lg && g.isNew ? `<span class="tile-badge">${T(d.lang, "new")}</span>` : "")
    + (o.en ? `<span class="tile-chip" lang="en">${T(d.lang, "en_chip")}</span>` : "")
    + (!o.lg && g.crown ? icon("i-crown", "tile-crown-i") : "")
    + (logo ? (o.lg ? "" : zero) + logo : icon("k-" + g.kind, "tile-kind") + zero)
    + `<span class="tile-n${today ? numCls(n) : ""}" data-count="today" aria-hidden="true">${today ? esc(n) : ""}</span>`
    + `<span class="vh"><span class="tile-vn">${o.lg ? T(d.lang, "play") + " " : ""}<span${en}>${esc(g.name)}</span></span>${!o.lg && g.crown ? `<span class="tile-gotw">, ${T(d.lang, "gotw")}</span>` : ""}<span data-count-label="today">${today ? ", " + esc(withN(d.lang, "today_n", today)) : ""}</span></span>`
    + `</a>`
    + `<a class="tile-name" ${link} tabindex="-1" aria-hidden="true" dir="auto"${en}>${esc(g.name)}</a>`
    + `<button class="tile-star" type="button" aria-pressed="false" aria-label="${T(d.lang, "star")}" data-star="${esc(g.id)}">${icon("i-star")}</button></li>`;
}
/* a coin's logo (chat J, plan 2.20): a maker's picture once a key said yes, or the drawing of one of Logicers' own games. With
   nobody today it is large and round where the kind's icon would be; from the first player the number is the hero and the
   logo is small, in the corner (portal.css .tile-pic). */
function tileLogo(g, o) {
  const k = o.lg ? lgLogo(g) : null, u = o.lg ? null : picUrl(g);
  if (k) return `<svg class="tile-logo tile-logo-lg" aria-hidden="true" focusable="false"><use href="${ASSET.icons}#lg-${k}"></use></svg>`;
  if (u) return `<img class="tile-logo ov" src="${esc(u)}" alt="" width="64" height="64" loading="lazy" decoding="async">`;   // its letters under it (coinTile)
  return "";
}
/* the template portal.js fills (Yours, More): the coin goes to the game's page; for a Logicers game portal.js makes it play */
/* the thumb's Play on a kind's, a topic's and a game's page (chat Stay, 9 Dec 2026, S7): today's run as the language's page kept it
   (portal.run), its next game; fixed at the bottom of a phone's screen, gone while a sheet is open; nothing without a run of today */
function runFix(L) {
  return `<a class="run run-f" id="run-f" data-hit data-game="" hidden>${icon("i-play")}<span class="run-w">${T(L, "play")}</span><span class="run-t"></span></a>`;
}
/* the card portal.js fills (Yours, More, search, the picker): the parts tile() draws, every one there for portal.js to keep or drop.
   In Yours' line the card shows as its icon alone, a 44 px coin (portal.css .row-mine); portal.js makes the icon its link there. */
function tplTile(d) {
  const L = d.lang;
  return `<template id="tpl-tile"><li class="tile" data-game="" data-kind=""><a class="tile-a gc-i" href="" tabindex="-1" aria-hidden="true"><span class="tile-l" aria-hidden="true" dir="auto"></span><img class="tile-logo ov" alt="" width="52" height="52" decoding="async" hidden><svg class="tile-logo tile-logo-lg" aria-hidden="true" focusable="false" hidden><use href=""></use></svg></a><div class="gc-b"><p class="gc-h"><a class="tile-name" href="" dir="auto"></a><span class="gc-pill gc-en" lang="en" hidden>${T(L, "en_chip")}</span><span class="gc-pill gc-new" hidden>${T(L, "new")}</span><span class="gc-crown" role="img" aria-label="${T(L, "gotw")}" title="${T(L, "gotw")}" hidden>${icon("i-crown")}</span><span class="gc-nums"><span class="gc-rate" dir="ltr" hidden>${icon("i-rate")}<span class="gc-rate-v"></span></span><span class="gc-back" role="img"${enOf(L, "back")} dir="ltr" hidden>${icon("i-again")}<span class="gc-back-v"></span></span><span class="gc-mins" dir="auto" hidden></span></span></p><p class="gc-l" dir="auto" hidden></p></div><a class="gc-go" href="" data-hit data-play="${T(L, "play")}" data-out="${T(L, "open_site")}">${icon("i-play", "gc-go-p")}${icon("i-out", "gc-go-o")}</a></li></template>`;
}
/* a row's head: its name, and More at the end. href: the name is a link to that page (a kind's row: its kind page, chat X,
   23 Nov 2026), so every kind page is reached from its language's page even when the row is short and has no More, and a
   search engine finds it without the sitemap; it looks as before and adds no height (portal.css .row-ta) */
function rowTop(id, title, more, href) {
  const t = href ? `<a class="row-t row-ta" href="${esc(href)}">${title}</a>` : `<span class="row-t">${title}</span>`;
  return `<div class="row-top"><h2 class="row-h${href ? " row-hl" : ""}" id="${id}">${t}</h2>${more || ""}</div>`;
}
function moreLink(d, href, n) {
  return `<a class="row-more" href="${esc(href)}">${T(d.lang, "more")}${n ? `<span class="row-more-sep" aria-hidden="true">·</span><span class="row-more-n">${esc(num(d.lang, n))}</span>` : ""}${icon("i-more", "ico-flip")}</a>`;
}
/* the Yours line's parts: the streak (a flame and the days in a row; JS shows it from 1), Logicers' mark with the Logicer number, and
   Share. The run's Play left this line (chat Look, 12 Dec 2026): it is the Today card's, and the fixed pill's (runPill). */
function mineTop(d) {
  const L = d.lang;
  const share = `<button class="mine-share" type="button" data-sp-share aria-label="${T(L, "sp.share")}" title="${T(L, "sp.share")}" hidden>${icon("i-share")}</button>`;
  const me = meOf(d), other = me.lang !== d.lang ? ` lang="${me.lang}"` : "";   // its name is My Logicers' own (English where Logicers lacks the language)
  /* Logicers' mark (chat M): a quiet way to My Logicers beside the flame; portal.js adds the Logicer number when the device has one */
  const mark = `<a class="me-mark" id="me-mark" href="${esc(me.href)}"${other} aria-label="${esc(me.name)}" title="${esc(me.name)}">${MARK}<span class="me-mark-n" hidden></span></a>`;
  return { lead: `<span class="streak" id="streak" role="img" hidden>${icon("i-flame")}<b class="streak-n"></b></span>${mark}`, share };
}
/* the run's fixed Play (chat Stay, S5 and S7; chat Look: only while the Today card is out of view, portal.js today-off): the word Play
   and today's count ("Play 2/5"), its tick when all are played, then a Random game beside it */
function runPill(L) {
  return `<a class="run run-x" id="run" target="_blank" rel="noopener" data-hit data-game="" hidden>${icon("i-play")}<span class="run-w">${T(L, "play")}</span><span class="run-t vh"></span>${goalRing(L, "run-gr")}</a><span class="run-done run-x" id="run-done" role="img" hidden>${goalRing(L, "run-gr")}<span class="run-t vh"></span></span>`
    + `<a class="run run-dice dice-fin run-x" data-dice data-hit data-game="" aria-label="${T(L, "dice")}" title="${T(L, "dice")}" hidden>${icon("i-dice")}<span class="run-w">${T(L, "dice")}</span></a>`;
}
/* Yours, one line of 44 px (chat Look, 12 Dec 2026; L3): the word, the Logicer number and the streak, the device's games as coins
   that slide sideways (portal.js: a card from the template, shown as its icon alone), then one dashed "+" (three with none yet: chat
   Stay, S4). A "+" opens Search as a picker (portal.js); where the page has no Search, it goes to the first kind's row. Named by Search. */
/* the passport and the cap (chat Passport, 17 Dec 2026): drawn here, not in the sprite, as PASTE_I is */
const PASS_I = '<svg class="ico pass-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect class="pass-cv" x="4.2" y="2.2" width="15.6" height="19.6" rx="3"></rect><g class="pass-g1"><circle cx="12" cy="10.2" r="4.6"></circle><ellipse cx="12" cy="10.2" rx="1.9" ry="4.6"></ellipse><path d="M7.4 10.2h9.2M9.2 18.2h5.6"></path></g></svg>';
const LEARN_I = '<svg class="ico td-learn-off" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5.2 2.3 9.7 12 14.2l9.7-4.5z"></path><path d="M6.3 11.8v4.3c0 1.4 2.5 2.7 5.7 2.7s5.7-1.3 5.7-2.7v-4.3M21.7 9.7v5.2"></path></svg>';
/* the passport in Yours' line (chat Passport, 17 Dec 2026; claude/play-best-14dec.md P1), on a language's page: the line's first coin, the
   passport with its number of stamps in the corner (portal.js paintPass, from portal.pass on the device; a 0 is never written). It opens
   the sheet Passport. It comes with the line's other coins, so nothing moves */
const passCoin = (L) => `<li class="mine-pass"><button class="pass-b" id="pass-b" type="button" data-pass aria-haspopup="dialog" aria-label="${T(L, "passport")}" title="${T(L, "passport")}"${enOf(L, "passport")}>${PASS_I}<span class="pass-n" aria-hidden="true" hidden></span></button></li>`;
/* its sheet: a stamp for every open language, each a link to its page. portal.js passOpen draws them when it opens, from the languages'
   sheet this page has already (their own names, in the device's order), so 140 names are not written twice */
function sheetPass(d) {
  const L = d.lang;
  return `<dialog class="sheet sheet-pass" id="sheet-pass" aria-labelledby="sheet-pass-h">
<div class="sheet-form sheet-box">
<span class="sheet-grab" aria-hidden="true"></span>
<h2 class="sheet-h" id="sheet-pass-h"><span${enOf(L, "passport")}>${T(L, "passport")}</span> <span class="pass-k" dir="ltr"></span></h2>
<button class="sheet-x" type="button" data-close aria-label="${T(L, "close")}">${icon("i-close")}</button>
<ul class="pass-l" role="list"></ul>
</div>
</dialog>`;
}
const PLUS_N = 3;
function rowMine(d) {
  const L = d.lang, t = mineTop(d), plus = `<li class="tile sp-plus mine-plus"><button class="mine-plus-b" type="button" data-pick aria-label="${T(L, "search")}" title="${T(L, "search")}">${icon("i-plus")}</button></li>`;
  return `<section class="row row-mine" id="row-mine" aria-labelledby="h-mine">
<h2 class="mine-h" id="h-mine"><span class="row-t">${T(L, "mine")}</span></h2>${t.lead}
<ul class="mine-l" role="list">
${d.page === "lang" ? passCoin(L) + "\n" : ""}${Array(PLUS_N).fill(plus).join("\n")}
</ul>${t.share}
</section>`;
}
/* a row's head on a language's page (chat Look, L3): the name (20 px) and a pill with the count and an arrow, a link to its page */
function rowHead(d, id, title, href, n, link) {
  const L = d.lang, label = T(L, "more") + " " + title + (n ? ", " + esc(num(L, n)) : "");
  /* a kind's name stays a link to its page too (chat X, 23 Nov 2026: every kind page is reached from its language's page) */
  const name = link ? `<h2 class="row-h row-hl" id="${id}"><a class="row-t row-ta" href="${esc(href)}">${title}</a></h2>` : `<h2 class="row-h" id="${id}"><span class="row-t">${title}</span></h2>`;
  return `<div class="row-top">${name}<a class="row-pill" href="${esc(href)}" aria-label="${label}" title="${T(L, "more")}">${n ? `<span class="row-pill-n">${esc(num(L, n))}</span>` : ""}${icon("i-more", "ico-flip")}</a></div>`;
}
function rowLg(d, games, id, cls) {
  const en = lgEn(d.lang);
  games = games || d.lgRow;
  if (!games.length) return "";
  id = id || "h-lg";
  const cards = d.page === "lang";
  return `<section class="row row-lg${en ? " row-lg-en" : ""}${cls ? " " + cls : ""}" aria-labelledby="${id}">
${cards ? rowHead(d, id, T(d.lang, "from_logicers"), d.lgHome || "https://logicers.com/") : rowTop(id, T(d.lang, "from_logicers"), moreLink(d, d.lgHome || "https://logicers.com/"))}
<ul class="tiles" role="list">
${games.map((g) => tile(d, g, { lg: true, en })).join("\n")}
</ul>
</section>`;
}
/* the rows that change by themselves (chat Hooks, 12 Dec 2026; H4), after From Logicers, in the card look: New (new) and Top (top).
   db.js newRow and topRow choose and hide them; they have no page of their own, so the head is the name alone. Not .row-kind: the run,
   the picker and the checks read the kinds' rows only (portal.css draws .row-auto as a kind's row). */
function rowAuto(d, id, title, games) {
  if (!games || !games.length) return "";
  return `<section class="row row-auto" id="r-${id}" aria-labelledby="h-${id}">
<div class="row-top"><h2 class="row-h" id="h-${id}"><span class="row-t">${title}</span></h2></div>
<ul class="tiles" role="list">
${games.map((g) => tile(d, g)).join("\n")}
</ul>
</section>`;
}
/* a kind's row on a language's page (chat Look, L3): its head (name, a pill with the count and an arrow to the kind's page), then its
   games as cards: on a phone, columns of three that slide sideways (the next column peeks), ROW_MAX games; from 700 px a grid of two
   rows (portal.css). The order is rowOrder's, as before. */
function rowKind(d, kind, games, max) {
  const shown = max ? games.slice(0, max) : games;
  return `<section class="row row-kind" id="k-${kind}" data-kind="${kind}" aria-labelledby="h-${kind}">
${rowHead(d, "h-" + kind, T(d.lang, "cat." + kind), `/${d.lang}/${kind}/`, games.length, true)}
<ul class="tiles" role="list">
${shown.map((g) => tile(d, g)).join("\n")}
</ul>
</section>`;
}
/* ---- the Today card (chat Look, 12 Dec 2026; claude/play-shape-11dec.md L3) ----
   The game of the day: one per language and UTC day, the same for everyone, drawn by the day's number from the first GOTD_POOL games
   in the page's order (the kinds' rows, ROW_MAX each) that play inside Play and are daily; where GOTD_PICS of those or more have a logo
   or an icon, those alone (chat Fix, 14 Dec 2026, F2: the day's game has its picture). None plays here: the first listed game (its
   button is ↗). Chat Score, 16 Dec 2026 (Khayyam: "once a day, at midnight UTC, from the same 30 games"): the page's order moves with
   every play, and the draw moved with it (9 games in one day), so each day's draw is made once and kept (gotd.js), and d.gotds has
   them, { day: the game's id }. A game drawn on one of the days before waits until the others of the pool have had theirs.
     gotdPool(d)            the games a draw is made from
     gotdDraw(d, day, kept) one day's draw (kept: the draws of the days before), or null for a language with no game of the makers'
     gotdOf(d, day)         the day's game: the kept one while it is on the list, else a draw
     nextOf(d, gotd)        tomorrow's game, where it is drawn and is not today's (S6) */
export const GOTD_POOL = 30, GOTD_PICS = 5, RUN_N = 5, SMALL_LANG = 6;
export const dayNumber = (day) => Math.floor(Date.parse(day + "T00:00:00Z") / 864e5);
export const pageOrder = (byKind) => kindOrder(byKind).flatMap((k) => byKind[k].slice(0, ROW_MAX));
export function gotdPool(d) {
  const here = pageOrder(d.byKind).filter((g) => insideOf(g) && isDaily(g)), pics = here.filter((g) => picUrl(g));
  return (pics.length >= GOTD_PICS ? pics : here).slice(0, GOTD_POOL);
}
export function gotdDraw(d, day, kept) {
  const pool = gotdPool(d), had = new Set();
  if (!pool.length) return pageOrder(d.byKind)[0] || null;
  for (let i = 1; i < pool.length; i++) had.add((kept || {})[dayAdd(day, -i)]);      // at most all but one: there is always one left
  const left = pool.filter((g) => !had.has(g.id));
  return left[dayNumber(day) % left.length];
}
export const listedOf = (d, id) => (id ? KINDS.reduce((f, k) => f || d.byKind[k].find((g) => g.id === id), null) || null : null);
export function gotdOf(d, day) {
  day = day || utcDay();
  return listedOf(d, d.gotds && d.gotds[day]) || gotdDraw(d, day, d.gotds);
}
export function nextOf(d, gotd) {
  const g = listedOf(d, d.gotds && d.gotds[dayAdd(d.day || utcDay(), 1)]);
  return g && (!gotd || g.id !== gotd.id) ? g : null;
}
/* today's run as the page draws it before portal.js knows Yours: the game of the day, Logicers' own first game (where Logicers has the
   language), then the first game that plays here of each kind's row in order, RUN_N in all (portal.js runList keeps this order and puts
   Yours in place of the kinds' games when Yours has any) */
export function runOf(d, gotd) {
  const out = gotd ? [gotd] : [], ids = new Set(out.map((g) => g.id));
  if (!lgEn(d.lang) && d.lgRow && d.lgRow[0]) { out.push(Object.assign({ lg: true }, d.lgRow[0])); ids.add(d.lgRow[0].id); }
  for (const k of kindOrder(d.byKind)) {
    if (out.length >= RUN_N) break;
    const g = d.byKind[k].find((x) => !ids.has(x.id) && insideOf(x) && isDaily(x));
    if (g) { out.push(g); ids.add(g.id); }
  }
  return out.slice(0, RUN_N);
}
/* "today" and a day ("14 dic") in the page's language, from Intl where it knows the language. Chat Fix, 14 Dec 2026 (F3): the Worker's
   Intl lists languages it holds no words for (az, kk, uz: "today" and a raw "M12 14") and does not know many others, and both came out
   English. So each is asked once: where its "today" is the English one the page says td.today (a word of ours), and where its days are
   the English ones, or hold a pattern's letter, a day is written in digits, in the language's own order (dayPattern). */
const intlTag = (L) => { try { return Intl.DateTimeFormat.supportedLocalesOf([htmlLang(L)]).length ? htmlLang(L) : "en"; } catch (e) { return "en"; } };
/* the language itself with its own digits, for words that are its own (a month, "min"): numTag may name a neighbour whose numbers it
   writes (Neapolitan's are Italian's), and the neighbour's words are not its words */
const ownTag = (L) => htmlLang(L) + (LANG.get(L) && LANG.get(L).nu ? "-u-nu-" + LANG.get(L).nu : "");
/* the order of a day and its month in digits: the month first where the language writes it so (CLDR's short and long dates; the small
   languages of China and the Philippines as their neighbours), a dot between them where its countries write one, else a slash */
const MONTH_FIRST = new Set("en fil ceb ilo hil war bcl pam zu xh ee or chr nv ja ko zh-hans zh-hant yue nan hak wuu hu eu lt mn ne sah cv ps si bo dz".split(" "));
const DOTTED = new Set(("de no fi lv ru pl uk da ro he az bg et kk ka cs hr sr sk sl ko hu lt is fo lb gsw bar nds csb szl hsb rm se kl vro sq mk bs be hy ku la "
  + "mn uz ky tg tk tt ba cv ce os ab sah av kbd xal bua mdf myv udm kv").split(" "));
export const dayPattern = (L) => (MONTH_FIRST.has(L) ? ["m", "d"] : ["d", "m"]).join(DOTTED.has(L) ? "." : "/");
const DAY_O = { day: "numeric", month: "short", timeZone: "UTC" };
const knows = new Map();                                                  // L -> { rel, day }: does this Intl say them in the language?
export function intlKnows(L) {
  if (knows.has(L)) return knows.get(L);
  const tag = intlTag(L), k = { rel: L === "en", day: L === "en" };
  if (tag !== "en") {
    try { k.rel = new Intl.RelativeTimeFormat(tag, { numeric: "auto" }).format(0, "day") !== "today"; } catch (e) { /* not known */ }
    try {
      const f = new Intl.DateTimeFormat(tag, DAY_O), en = new Intl.DateTimeFormat("en", DAY_O);
      const year = Array.from({ length: 12 }, (_, i) => Date.UTC(2026, i, 14)), said = year.map((t) => f.format(t));
      k.day = !said.some((s) => /M\d/.test(s)) && said.some((s, i) => s !== en.format(year[i]));
    } catch (e) { /* not known */ }
  }
  knows.set(L, k);
  return k;
}
/* a day of the year, as the page writes it, with the language's own digits */
export function dayText(L, t) {
  const at = new Date(t);
  if (intlKnows(L).day) { try { return new Intl.DateTimeFormat(ownTag(L), DAY_O).format(at); } catch (e) { /* digits */ } }
  return dayPattern(L).replace(/[dm]/g, (c) => num(L, c === "d" ? at.getUTCDate() : at.getUTCMonth() + 1));
}
/* the days from a to b, "16–22 Dec", over a chart of the last days (22 Dec 2026): dates need no words. a, b: UTC days */
export function daysText(L, a, b) {
  const x = new Date(a + "T12:00:00Z"), y = new Date(b + "T12:00:00Z");
  /* over the turn of the year Intl writes both years ("Dec 26, 2026 – Jan 1, 2027", too long for a phone): the two days, as below (31 Dec 2026) */
  if (intlKnows(L).day && String(a).slice(0, 4) === String(b).slice(0, 4)) { try { return new Intl.DateTimeFormat(ownTag(L), DAY_O).formatRange(x, y); } catch (e) { /* the two days */ } }
  return dayText(L, x) + " – " + dayText(L, y);
}
export function todayWords(L, day) {
  let rel = word(L, "td.today"), own = false;
  if (intlKnows(L).rel) { try { rel = new Intl.RelativeTimeFormat(intlTag(L), { numeric: "auto" }).format(0, "day"); own = true; } catch (e) { /* our word */ } }
  return { rel, date: dayText(L, day + "T12:00:00Z"), en: !own && isEnglish(L, "td.today") };
}
/* ---- the ring of today's five (chat Hooks, 12 Dec 2026; claude/play-shape-11dec.md H5; Claude's call: the daily goal is today's five,
   RUN_N, the Today card's number) ----
   Five steps for the games played today on this device, any game: on the fixed pill and in the inside bar beside Next game (the Today card
   shows the five themselves, lit: chat Wall). portal.js paintGoal fills a step for each game (and draws the last one in, still where motion is off);
   at five: full, a tick. Drawn empty here, so nothing moves when the device fills it. Named by its numbers ("2 / 5"); no new word. */
export function goalRing(L, cls) {
  const seg = (i) => `<circle class="gr-s" cx="18" cy="18" r="15" pathLength="100" stroke-dasharray="13 87" stroke-dashoffset="${-(i * 20 + 3.5)}"></circle>`;
  return `<span class="gr${cls ? " " + cls : ""}" role="img" aria-label="${esc(num(L, 0))} / ${esc(num(L, RUN_N))}" data-of="${RUN_N}">`
    + `<svg class="gr-svg" viewBox="0 0 36 36" aria-hidden="true" focusable="false"><g transform="rotate(-90 18 18)">${[0, 1, 2, 3, 4].map(seg).join("")}</g>`
    + `<path class="gr-t" d="M12.5 18.5l3.8 3.8 7.2-7.6"></path></svg></span>`;
}
/* one of the day's five (chat Wall, 22 Dec 2026): the game's small box, a link that plays it as the run's own link does. Dark until it was
   played today, the next one a little higher (portal.js paintToday). first: the game of the day (.td-g) */
function runCoin(d, g, first) {
  const L = d.lang, lgIn = g.lg ? lgInside(L, g) : null, ins = g.lg ? lgIn : insideOf(g);
  const href = ins ? ins + "#run" : g.url, out = ins ? "" : ' target="_blank" rel="noopener"';
  return `<li class="tile td-coin ${ring(g.id)}${g.lg ? " tile-lg" : ""}${first ? " td-g" : ""}" data-game="${esc(g.id)}" data-kind="${esc(g.kind)}"${ins ? ` data-inside="${esc(ins)}"` : ""} data-url="${esc(g.url)}"${g.lg ? "" : ` data-page="/${esc(L)}/g/${esc(g.slug)}/"`} data-line="${esc(g.line || "")}"><a class="td-coin-a coin is-off${first ? " is-now" : ""}" href="${esc(href)}"${out} data-hit aria-label="${T(L, "play")} ${esc(g.name)}" title="${esc(g.name)}">${cardIcon(g, { lg: g.lg, now: true })}</a><span class="tile-name" hidden>${esc(g.name)}</span></li>`;
}
/* The Today card since chat Wall (22 Dec 2026; claude/play-wall-22dec.md W5): a dark room lit in the game's colour, dark in both themes. The
   head: today, its date, the time left. The big box with the game's name, line, Play and Save: the game of the day as the page is drawn, then,
   on the device, the first of the five not played yet (portal.js paintToday). Under it the day's five as small boxes, each lit once it was
   played today; the line's name says "2 / 5".
   At five (chat Score, 16 Dec 2026; claude/play-best-14dec.md S5, S6) the card is the day's end, in the same room, so nothing moves: All played
   today, the streak, Share (the day as a picture: portal.js shareDay, day.js) with a Random game beside it (or, where the day's game still
   waits, its ▶), and Tomorrow with the time left, beside tomorrow's game of the day, its picture blurred (next: nextOf). The room behind the
   words is then alive (.td-w, wall.js). Drawn hidden here; portal.js paintFive shows it on a device that played five. */
/* Chat Passport, 17 Dec 2026 (claude/play-best-14dec.md P2): "I'm learning this", in the card's head: drawn hidden, portal.js paintLearn shows
   it on any page but the device's home language's (on a phone in the clock's place). The game's 16:10 picture is on the game's page alone */
function todayCard(d, gotd, run, next) {
  if (!gotd) return "";
  const L = d.lang, day = d.day || utcDay(), w = todayWords(L, day), ins = insideOf(gotd), page = `/${esc(L)}/g/${esc(gotd.slug)}/`;
  const roll = (d.dice || 0) - KINDS.reduce((n, k) => n + d.byKind[k].filter((g) => !isDaily(g)).length, 0) > 1;      // a Random game: from two daily games (db.js DICE_DAILY, portal.js diceInit)
  const href = ins ? ins + "#run" : gotd.url, out = ins ? "" : ' target="_blank" rel="noopener"';
  return `<section class="td-c lit on-night ${ring(gotd.id)}" id="td-c" aria-labelledby="td-h" data-day="${esc(day)}" data-tag="${esc(ownTag(L))}">
<canvas class="td-w" aria-hidden="true"></canvas>
<div class="td-top"><p class="td-d"><span class="td-rel"${w.en ? ' lang="en"' : ""}>${esc(w.rel)}</span><span class="td-sep" aria-hidden="true">·</span><time class="td-date" datetime="${esc(day)}">${esc(w.date)}</time></p><button class="td-learn" id="td-learn" type="button" data-learn aria-pressed="false" hidden>${LEARN_I}${icon("i-check", "td-learn-on")}<span class="td-learn-t"${enOf(L, "learn")}>${T(L, "learn")}</span></button><p class="td-left" id="td-left">${icon("i-clock")}<span class="td-left-t" dir="auto"></span></p></div>
<div class="td-one">
<div class="big-b"><a class="td-i coin big" href="${page}" tabindex="-1" aria-hidden="true">${cardIcon(gotd, { now: true, high: true })}<span class="big-gl"></span></a><span class="big-m" aria-hidden="true"><span class="coin">${cardIcon(gotd, { now: true })}</span></span></div>
<div class="td-b">
<div class="td-t"><h2 class="td-n${gotd.name.length > 18 ? " is-long" : ""}" id="td-h"><a class="td-n-a" href="${page}" dir="auto">${esc(gotd.name)}</a></h2><p class="td-l" dir="auto"${gotd.line ? "" : " hidden"}>${esc(gotd.line || "")}</p></div>
<div class="td-acts"><a class="td-play go" id="td-play" href="${esc(href)}"${out} data-hit data-game="${esc(gotd.id)}">${icon(ins ? "i-play" : "i-out")}<span>${T(L, "play")}</span></a><button class="td-save rnd" type="button" aria-pressed="false" aria-label="${T(L, "star")}" title="${T(L, "star")}" data-star="${esc(gotd.id)}">${icon("i-star")}</button></div>
</div>
</div>
<div class="td-five" id="td-five" hidden>
<h2 class="td-done" id="td-done"><span class="td-done-t">${T(L, "run_done")}</span></h2>
<p class="td-streak" hidden>${icon("i-flame")}<span class="td-streak-t"></span></p>
<div class="td-acts"><button class="td-share go" type="button" data-day-share aria-label="${T(L, "sp.share")}"${enOf(L, "sp.share")}>${icon("i-share")}<span class="td-share-t">${T(L, "sp.share")}</span></button>${roll ? `<a class="td-dice rnd dice-fin" data-dice data-hit data-game="" aria-label="${T(L, "dice")}" title="${T(L, "dice")}" hidden>${icon("i-dice")}</a>` : ""}<a class="td-first rnd" href="${esc(href)}"${out} data-hit data-game="${esc(gotd.id)}" aria-label="${T(L, "play")} ${esc(gotd.name)}" title="${esc(gotd.name)}" hidden>${icon(ins ? "i-play" : "i-out")}</a></div>
<p class="td-next">${next ? `<span class="td-tm ${ring(next.id)}" aria-hidden="true" data-tm="${esc(next.id)}" data-kind="${esc(next.kind)}" data-n="${esc(next.name)}">${cardIcon(next)}</span>` : ""}<span><span${enOf(L, "tomorrow")}>${T(L, "tomorrow")}</span> <b class="td-next-t" dir="auto"></b></span></p>
</div>
<div class="td-run"${run.length > 1 ? "" : " hidden"}><ol class="td-coins" id="td-coins" role="list" aria-label="${esc(num(L, 0))} / ${esc(num(L, RUN_N))}" data-ids="${esc(run.slice(1).map((g) => g.id).join(","))}">
${run.map((g, n) => runCoin(d, g, !n)).join("\n")}
</ol></div>
</section>`;
}
function rowWanted(d, kinds) {
  if (!kinds.length) return "";
  return `<section class="row row-wanted" aria-labelledby="h-wanted">
${rowTop("h-wanted", T(d.lang, "wanted"))}
<ul class="wanted" role="list">
${kinds.map((k) => `<li><button class="wanted-k" type="button" data-open="sheet-add" data-kind="${k}">${icon("k-" + k)}<span class="wanted-t">${T(d.lang, "cat." + k)}</span></button></li>`).join("\n")}
</ul>
</section>`;
}
/* the kinds that have games, by how many they hold (ties in the fixed order of 2.7); Other last, however many it holds (22 Dec 2026:
   on /en/ it stood first of all). The page's rows, the search, today's run and the game of the day's 30 all read this order. */
export function kindOrder(byKind) {
  const end = (k) => (k === "other" ? 1 : 0);
  return KINDS.filter((k) => byKind[k].length).sort((a, b) => end(a) - end(b) || byKind[b].length - byKind[a].length || KINDS.indexOf(a) - KINDS.indexOf(b));
}

/* ---- the sheets ---- */
function sheetTop(L, id, title) {
  return `<span class="sheet-grab" aria-hidden="true"></span>
<h2 class="sheet-h" id="${id}">${title}</h2>
<button class="sheet-x" type="button" data-close aria-label="${T(L, "close")}">${icon("i-close")}</button>`;
}
/* the add sheet. Chat Beyond, 3 Dec 2026: under the kinds, one switch, "New puzzle every day" (f.daily), on by default: off, the game
   is sent as one to play any time (games.daily 0), and the queue sees it so.
   Chat Polish, 9 Dec 2026 (P1): under the link, f.first ("Games you can play here come first. The others go lower."); after Send,
   when the look at the page has answered in time (api.js add: frame), one line says which this game is: ▶ "Play it here"
   (maker.frame) or ↗ "Open its own site" (open_site) with About, whose #frame says how a site allows it */
function sheetAdd(d) {
  const L = d.wall ? "en" : d.lang;
  const langField = d.wall
    ? `<label class="fld fld-lang"><span class="fld-l">${T(L, "f.lang")}</span><select name="lang" required><option value=""></option>${byEndonym().map((l) => `<option value="${l.code}" lang="${esc(htmlLang(l.code))}">${esc(l.endonym)}</option>`).join("")}</select></label>`
    : `<input type="hidden" name="lang" value="${esc(L)}">`;
  return `<dialog class="sheet sheet-add" id="sheet-add" aria-labelledby="sheet-add-h">
<form class="sheet-form" method="post" action="/api/add" data-api="add" novalidate>
${sheetTop(L, "sheet-add-h", T(L, "add"))}
<label class="fld fld-link"><span class="fld-l">${T(L, "f.link")}</span><input name="url" type="url" inputmode="url" required maxlength="500" autocomplete="url" spellcheck="false" placeholder="https://" aria-describedby="add-first" dir="ltr"></label>
<p class="fld-first" id="add-first"${enOf(L, "f.first")}>${T(L, "f.first")}</p>
${langField}
<fieldset class="fld fld-kind"><legend class="fld-l">${T(L, "f.kind")}</legend><div class="kinds">
${KINDS.map((k) => `<label class="kind-opt"><input type="radio" name="kind" value="${k}" required>${icon("k-" + k)}<span class="kind-opt-t">${T(L, "cat." + k)}</span></label>`).join("\n")}
</div></fieldset>
<label class="fld-daily"><input type="checkbox" name="daily" value="1" role="switch" checked><span class="sw" aria-hidden="true"></span><span class="fld-l"${enOf(L, "f.daily")}>${T(L, "f.daily")}</span></label>
<div class="fld-two">
<label class="fld fld-name"><span class="fld-l">${T(L, "f.name")} <span class="fld-opt">· ${T(L, "f.optional")}</span></span><input name="name" maxlength="60" autocomplete="name"></label>
<label class="fld fld-email"><span class="fld-l">${T(L, "f.email")} <span class="fld-opt">· ${T(L, "f.optional")}</span></span><input name="email" type="email" maxlength="120" autocomplete="email" spellcheck="false" dir="ltr"></label>
</div>
<label class="hp" aria-hidden="true">Leave empty <input name="pl_x9" tabindex="-1" autocomplete="off" data-lpignore="true" data-1p-ignore data-bwignore></label>
<p class="sheet-err" data-e="link" role="alert" hidden>${T(L, "f.e_link")}</p>
<p class="sheet-err sheet-here" data-e="here" role="alert" hidden><span class="sheet-here-t">${T(L, "f.e_here")}</span><a class="btn btn-claim sheet-claim" href="/claim/" rel="nofollow" hidden>${T(L, "claim")}</a></p>
<p class="sheet-err" data-e="busy" role="alert" hidden>${T(L, "f.e_busy")}</p>
<button class="btn btn-send" type="submit">${T(L, "f.send")}</button>
<p class="sheet-ok" role="status" hidden>${icon("i-check")}<span>${T(L, "f.thanks")}</span></p>
<p class="sheet-frame" data-f="1" hidden>${icon("i-play")}<span${enOf(L, "maker.frame")}>${T(L, "maker.frame")}</span></p>
<p class="sheet-frame" data-f="0" hidden>${icon("i-out")}<span${enOf(L, "open_site")}>${T(L, "open_site")}</span><a class="sheet-frame-a" href="/about/#frame"${enOf(L, "about")}>${T(L, "about")}</a></p>
<button class="btn btn-done" type="button" data-close hidden>${T(L, "close")}</button>
</form>
</dialog>`;
}
/* the languages (chat K, 20 Nov 2026): the open languages by their own names, in the add sheet's order, the page's own marked;
   each a real link to that language's page. No new word: its title is "Language" (f.lang), its × is "Close".
   Chat Polish, 9 Dec 2026 (P5): a search field on top (the word search; nothing found: nf), which finds a language by its own name,
   its English name, its name in the page's language or its code (data-q); the eight biggest first (BIG8, by speakers), then all as
   before; portal.js puts the device's language and the browser's ones before them. */
export const BIG8 = ["en", "zh-hans", "hi", "es", "fr", "ar", "bn", "pt"];
const namesIn = (() => {
  const cache = new Map();
  return (lang) => {
    if (!cache.has(lang)) { let n = null; try { n = new Intl.DisplayNames([htmlLang(lang)], { type: "language" }); } catch (e) { n = null; } cache.set(lang, n); }
    return cache.get(lang);
  };
})();
const nameIn = (lang, code) => { const n = namesIn(lang); try { return n ? n.of(htmlLang(code)) || "" : ""; } catch (e) { return ""; } };
export const langQ = (L, l) => [l.endonym, l.english || nameIn("en", l.code), nameIn(L, l.code), l.code].join(" ").normalize("NFD").replace(/\p{M}+/gu, "").toLowerCase();
function sheetLangs(d) {
  const L = d.lang, open = new Set(d.open || []);
  open.add(L);
  const all = byEndonym().filter((l) => open.has(l.code));
  const big = BIG8.map((c) => all.find((l) => l.code === c)).filter(Boolean);
  const list = big.concat(all.filter((l) => !BIG8.includes(l.code)));
  return `<dialog class="sheet sheet-langs" id="sheet-langs" aria-labelledby="sheet-langs-h">
<div class="sheet-form sheet-box">
${sheetTop(L, "sheet-langs-h", T(L, "f.lang"))}
<label class="find-fld lang-find">${icon("i-search", "find-i")}<span class="vh">${T(L, "search")}</span><input class="lang-q" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="40" placeholder="${T(L, "search")}" dir="auto"></label>
<ul class="lang-opts" role="list">
${list.map((l) => `<li data-lang="${l.code}" data-q="${esc(langQ(L, l))}"${BIG8.includes(l.code) ? " data-big" : ""}><a class="lang-opt" href="/${l.code}/" lang="${esc(htmlLang(l.code))}" dir="${l.dir}"${l.code === L ? ' aria-current="page"' : ""}><span class="lang-opt-t">${esc(l.endonym)}</span>${l.code === L ? icon("i-check") : ""}</a></li>`).join("\n")}
</ul>
<p class="lang-nf" role="status" hidden>${T(L, "nf")}</p>
</div>
</dialog>`;
}
/* search's sheet (chat S): like the languages' one. A field (its label and its placeholder the word "search"), and the rows'
   own tiles under it, built by portal.js; nothing found: "Nothing here." (nf) and Add a game, which opens the add sheet with
   the language set. Escape, the ×, the shade close it, and the focus goes back to the magnifier. */
function sheetFind(d) {
  if (!hasFind(d)) return "";
  const L = d.lang;
  return `<dialog class="sheet sheet-find" id="sheet-find" aria-labelledby="find-l">
<form class="sheet-form find-form" role="search" novalidate>
<span class="sheet-grab" aria-hidden="true"></span>
<div class="find-top">
<label class="find-fld">${icon("i-search", "find-i")}<span class="vh" id="find-l">${T(L, "search")}</span><input class="find-q" name="q" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="100" placeholder="${T(L, "search")}" dir="auto"></label>
<button class="sheet-x" type="button" data-close aria-label="${T(L, "close")}">${icon("i-close")}</button>
</div>
<ul class="tiles find-tiles" role="list"></ul>
<div class="find-nf" hidden><p class="find-nf-t" role="status">${T(L, "nf")}</p><button class="btn btn-add" type="button" data-open="sheet-add">${T(L, "add")}</button></div>
</form>
</dialog>`;
}
export const REASONS = ["broken", "notdaily", "lang", "unsafe", "other"];
function sheetReport(d, g) {
  const L = d.lang;
  return `<dialog class="sheet sheet-report" id="sheet-report" aria-labelledby="sheet-report-h">
<form class="sheet-form" method="post" action="/api/report" data-api="report" data-game="${esc(g.id)}" novalidate>
${sheetTop(L, "sheet-report-h", T(L, "report"))}
<fieldset class="fld reasons"><legend class="vh">${T(L, "report")}</legend>
${REASONS.map((r) => `<label class="reason-opt"><input type="radio" name="reason" value="${r}" required><span>${T(L, "r." + r)}</span></label>`).join("\n")}
</fieldset>
<p class="sheet-err" data-e="busy" role="alert" hidden>${T(L, "f.e_busy")}</p>
<button class="btn btn-send" type="submit">${T(L, "f.send")}</button>
<p class="sheet-ok" role="status" hidden>${icon("i-check")}<span>${T(L, "r.thanks")}</span></p>
<button class="btn btn-done" type="button" data-close hidden>${T(L, "close")}</button>
</form>
</dialog>`;
}

/* ---- JSON-LD ---- */
const gameUrl = (d, g) => `${d.site}/${d.lang}/g/${g.slug}/`;
function itemList(name, items, start) {
  return { "@type": "ItemList", name, numberOfItems: items.length,
    itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: (start || 0) + i + 1, url: x.url, name: x.name })) };
}
const graph = (lists) => ({ "@context": "https://schema.org", "@graph": lists });
/* The site's name for Google (chat Trail, 6 Dec 2026; developers.google.com "site names"): WebSite with name and url, on the home
   page only. One name: Google supports one name per site and alternateName is optional (an acronym or a shorter name), so none. */
const webSite = (d) => ({ "@type": "WebSite", name: "Play Logicers", url: d.site + "/" });
/* The trail instead of the address (chat Trail; developers.google.com "breadcrumb"): items are { name, url }; the last has no url,
   and so no `item`, as in Google's own example (Google takes the page's own address for it). */
const breadcrumb = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map((x, i) => {
  const o = { "@type": "ListItem", position: i + 1, name: x.name };
  if (x.url) o.item = x.url;
  return o;
}) });
/* A kind page's title in the searched words (chat Trail, 6 Dec 2026): the first part of the kind's line (seo.kind.<kind>, up to
   its first colon, : or ：), then " · {page name}" while the whole stays within 60 characters (what Google shows), else the first
   part alone. A line with no colon (Armenian, Amharic, Japanese, Thai) keeps the old title: kind · seo.daily · page name. */
export const TITLE_MAX = 60;
/* Chat Links, 6 Dec 2026: from the kind's page 2 on, the title ends with its number (" · 2"), counted in the 60 characters. */
export const pageNo = (n) => (n > 1 ? " · " + n : "");
export function kindTitle(lang, kind, name, n) {
  const no = pageNo(n), room = TITLE_MAX - [...no].length;
  const m = /^([^:：]*)[:：]/.exec(word(lang, "seo.kind." + kind));
  if (!m || !m[1].trim()) return word(lang, "cat." + kind) + " · " + word(lang, "seo.daily") + " · " + name + no;
  const first = m[1].trim(), whole = first + " · " + name;
  return ([...whole].length <= room ? whole : first) + no;
}
/* A topic page's title (chat Topics, 6 Dec 2026): as a kind page's, from its line (topics.js): the words up to the colon, then
   " · {page name}" while the whole stays within 60 characters, then the page's number from page 2 */
export function topicTitle(lang, t, name, n) {
  const no = pageNo(n), room = TITLE_MAX - [...no].length;
  const m = /^([^:：]*)[:：]/.exec(topicLine(lang, t));
  const first = m && m[1].trim() ? m[1].trim() : topicName(lang, t) + " · " + word(lang, "seo.daily"), whole = first + " · " + name;
  return ([...whole].length <= room ? whole : first) + no;
}
/* a topic's line, with "and more" (seo.more) where its games hold one that is not daily, as the kinds' lines (withMore): only where
   the language's seo.more is its own, as its topic lines are */
export const topicLineMore = (lang, t, any) => (any && !isEnglish(lang, "seo.more") ? topicLine(lang, t) + " " + word(lang, "seo.more") : topicLine(lang, t));
/* the topics' chips (chat Topics): one row, names only, each a link to its topic's page; list: [{ tag }], shown in its order. Named
   for a screen reader by topics.js label; nothing where the language has no topics or none has a page. */
function topicChips(d, list, cls) {
  if (!topicsOn(d.lang) || !list || !list.length) return "";
  return `<nav class="topics${cls ? " " + cls : ""}" aria-label="${esc(topicsLabel(d.lang))}"><ul class="topics-l" role="list">
${list.map((t) => `<li><a class="topic-a" href="/${d.lang}/${t.tag}/">${esc(topicName(d.lang, t.tag))}</a></li>`).join("\n")}
</ul></nav>`;
}
/* a kind page's topics: those with a page that hold games of the kind, most of the kind's games first (ties in the vocabulary's order) */
export const kindTopics = (topics, kind) => (topics || []).filter((t) => (t.kinds[kind] || 0) > 0)
  .sort((a, b) => b.kinds[kind] - a.kinds[kind] || TOPICS.indexOf(a.tag) - TOPICS.indexOf(b.tag));
/* a wall tile; a long number a step smaller (numCls: "2,162" beside "games" in a 320 px phone's tile; chat Tail) */
const langTile = (l) => `<li class="lang" data-lang="${l.code}" lang="${esc(htmlLang(l.code))}"><a class="lang-a" href="/${l.code}/"><span class="lang-name" dir="${l.dir}">${esc(l.endonym)}</span><span class="lang-n${numCls(num("en", l.games))}">${esc(num("en", l.games))}</span><span class="lang-g" lang="en">${l.games === 1 ? "game" : "games"}</span></a></li>`;

/* a language with one game (chat Polish, 9 Dec 2026, P5): a small chip with its name after the tiles, a link to its page */
const langChip = (l) => `<li class="lang-chip" data-lang="${l.code}" lang="${esc(htmlLang(l.code))}"><a class="lang-chip-a" href="/${l.code}/" dir="${l.dir}">${esc(l.endonym)}</a></li>`;

/* ==== the pages. d: { site, lang, page, ... } as index.js gathers it ==== */

/* the visitor's language on the home page (chat Look, L5; since chat Wall, 22 Dec 2026, one white button with its page's own name, and its
   games on the wall). The page comes with English; portal.js wallCard puts the device's language in its place (else the browser's), from
   /api/<lang>/today. t: todayOf(d) */
export function todayOf(d) {
  const gotd = gotdOf(d, d.day);
  return { code: d.lang, gotd, wall: wallOf(d, gotd), place: d.place ? d.place.place : 0 };
}
const cardGame = (g) => ({ id: g.id, name: g.name, kind: g.kind, ring: ring(g.id), pic: picUrl(g), inside: insideOf(g), url: g.url, slug: g.slug, line: g.line || "" });
/* day: the UTC day of its game of the day: a learner's home page keeps that game for the day (chat Passport, portal.js learnAsk) */
export const todayJson = (t) => ({ code: t.code, day: t.day || utcDay(), name: pageName(t.code), play: nameParts(t.code)[0], rest: nameParts(t.code)[1], dir: LANG.get(t.code).dir, place: t.place,
  rel: todayWords("en", t.day || utcDay()).rel, gotd: t.gotd ? cardGame(t.gotd) : null, wall: t.wall });
/* ---- whose games stand on the wall (chat Wall, 22 Dec 2026; claude/play-wall-22dec.md W2) ----
   Up to WALL_N games of the language that have a picture, the game of the day first (it is the one that stands out at the start), then one of
   each kind in turn, each kind in its row's order, without Other: so the light falls on every kind. Where Logicers has the language, its own
   games stand among them, one after every five (their white drawing, the symbol lg-<key> of icons.svg). A language with fewer than WALL_MIN
   is filled up with the first games of the other languages, in the race's order (db.js wallMore, index.js todayFor).
   One entry: [id, slug, language, name, kind (its place in WALL_KINDS, from 1), ring, picture (the file of /p/<id>/, or lg-<key>), 1 where it
   plays inside Play]; portal.js wallGames unfolds it. */
export const WALL_N = 72, WALL_MIN = 48, WALL_OWN = 5;
export const WALL_KINDS = ["words", "knowledge", "maps", "numbers", "screen", "sport", "music", "other"];
export const WALL_SIGNS = "/a/wall-signs.v1.webp";               // the kinds' white signs in one strip, in this order
const wallKind = (g) => WALL_KINDS.indexOf(KINDS.includes(g.kind) ? g.kind : "other") + 1;
const wallRow = (g) => [g.id, g.slug, g.lang, g.name, wallKind(g), +ring(g.id).slice(1), g.pic, insideOf(g) ? 1 : 0];
const wallOwn = (g) => [g.id, "lg-" + lgLogo(g), g.lang, g.name, wallKind(g), +ring(g.id).slice(1), "lg-" + lgLogo(g), 1];
export function wallOf(d, gotd) {
  const rows = kindOrder(d.byKind).filter((k) => k !== "other").map((k) => d.byKind[k].filter((g) => picUrl(g) && g.slug));
  const mine = gotd && picUrl(gotd) && gotd.slug && gotd.kind !== "other" ? [gotd] : [], ids = new Set(mine.map((g) => g.id)), most = Math.max(0, ...rows.map((r) => r.length));
  for (let i = 0; i < most && mine.length < WALL_N; i++) for (const r of rows) if (r[i] && !ids.has(r[i].id) && mine.length < WALL_N) mine.push(r[i]);
  const own = lgEn(d.lang) ? [] : (d.lgRow || []).filter((g) => lgLogo(g)), out = [];
  mine.forEach((g, i) => { out.push(wallRow(g)); if (i % WALL_OWN === WALL_OWN - 1 && own.length) out.push(wallOwn(own.shift())); });
  return out.concat(own.map(wallOwn));
}
export const wallFill = (wall, more) => wall.concat(more.map(wallRow)).slice(0, Math.max(WALL_N, wall.length));
/* the home "/" (chat Look, 12 Dec 2026; L5, English words). Since chat Wall (22 Dec 2026) its first screen is the stage: the wall of games
   (a canvas; wall.js), on a phone a drum above the words, on a computer the room around them; on it the head, the claim, the two numbers
   (games, languages), the button to the visitor's language and a Random game. The box that stands out is a real link (.pick), its name beside
   it (.pick-n). Under the stage "Most played today". Without the script or WebGL 2 the dark room is a picture (.lit) and all else is there. */
export function pageWall(d) {
  d = quiet(d);
  d = Object.assign({}, d, { lang: "en", wall: true, page: "wall" });
  const langs = d.langs.map((x) => Object.assign({}, x, LANG.get(x.code))), L = langs.filter((l) => (l.games || 0) > 0), total = gamesTotal(L, d.own);
  const claim = claimOf(L.length), t = d.card, l = t && LANG.get(t.code);
  const body = `<section class="stage stage-home lit on-night" id="stage">
<canvas class="stage-c" aria-hidden="true"></canvas>
${headerWall(d)}
<div class="stage-room" aria-hidden="true"></div>
<div class="say">
<h1 class="claim">${esc(claim).replace(", in the ", ", in&nbsp;the ")}</h1>
${total ? `<div class="wall-nums" id="brand-n"><p class="wall-num"><b class="wall-num-n" data-games>${esc(num("en", total))}</b><span class="wall-num-w">${total === 1 ? "game" : "games"}</span></p><span class="wall-sep" aria-hidden="true"></span><p class="wall-num"><b class="wall-num-n" data-langs>${esc(num("en", L.length))}</b><span class="wall-num-w">${L.length === 1 ? "language" : "languages"}</span></p></div>` : ""}
${todayLine("en", d.today, "all")}
${t ? `<div class="say-a"><a class="go" id="wall-go" href="/${esc(t.code)}/" data-lang="${esc(t.code)}" lang="${esc(htmlLang(t.code))}" dir="${l.dir}"><span class="go-t">${esc(pageName(t.code))}</span>${icon("i-more", "ico-flip")}</a><button class="rnd" id="wall-dice" type="button" aria-label="${T("en", "dice")}" title="${T("en", "dice")}">${icon("i-dice")}</button></div>` : ""}
</div>
<a class="pick" href="/" hidden></a><span class="pick-n" aria-hidden="true" hidden></span>
</section>
<div class="under">
<main class="main main-wall">
${rowRace(d)}
</main>
${footer(d)}
</div>
${sheetAdd(d)}`;
  return doc({ lang: "en", cls: "pl-wall", night: true, script2: ASSET.wall, title: "Play Logicers", canonical: d.site + "/", share: d.site + ASSET.share, desc: claim + ": words, numbers, maps and more, one page for each language.",
    jsonld: graph([itemList("Play Logicers", langs.map((l) => ({ url: d.site + "/" + l.code + "/", name: pageName(l.code) }))), webSite(d)]),
    body, data: pageData(d, { langs: langs.map((l) => l.code), card: t ? t.code : "", wall: t ? t.wall : [], signs: { src: WALL_SIGNS, n: WALL_KINDS.length }, intro: introLoad("en", d.card && d.card.day, { langs: L.length, games: total }) }) });
}

/* a language's page "/<lang>/" (chat Look, 12 Dec 2026; claude/play-shape-11dec.md L3). From the top: the header, the Today card, the
   Yours line (the device's lists first in it: chat Hooks), the Lists line (only with a featured list), the topics' chips, From Logicers,
   New and Top (chat Hooks, H4: only where they have enough games), the kinds, Wanted, the line for Google
   (seo.lede, moved from the header to the foot; its text does not change), the foot. A language with fewer than SMALL_LANG games of the
   makers': the Today card and one plain list of cards in place of the kinds' rows. */
export function pageLang(d) {
  d = quiet(d);
  d = Object.assign({}, d, { page: "lang", anyNotDaily: KINDS.some((k) => anyNotDaily(d.byKind[k])) });
  const kinds = kindOrder(d.byKind), n = kinds.reduce((s, k) => s + d.byKind[k].length, 0), small = n < SMALL_LANG;
  const wanted = KINDS.filter((k) => !d.byKind[k].length);
  const name = pageName(d.lang), endonym = LANG.get(d.lang).endonym;
  firstCards(d);
  /* no game twice on one screen (chat Fix, F5): the kinds' rows keep their first cards free of what New and Top show above them */
  const auto = small ? "" : rowAuto(d, "new", T(d.lang, "new"), d.newRow) + rowAuto(d, "top", T(d.lang, "top"), d.topRow);
  const above = new Set(small ? [] : (d.newRow || []).concat(d.topRow || []).map((g) => g.id)), byRow = Object.fromEntries(KINDS.map((k) => [k, rowApart(d.byKind[k], above)]));
  const gotd = gotdOf(d, d.day), run = runOf(Object.assign({}, d, { byKind: byRow }), gotd);
  const rows = small ? (n ? `<section class="row row-all" aria-labelledby="h-all">
<h2 class="vh" id="h-all">${esc(name)}</h2>
<ul class="tiles gcs-all" role="list">
${pageOrder(d.byKind).map((g) => tile(d, g)).join("\n")}
</ul>
</section>` : "") : kinds.map((k) => rowKind(d, k, byRow[k], ROW_MAX)).join("\n");
  const body = `${headerLang(d)}
<main class="main main-lang${small ? " main-small" : ""}">
${todayCard(d, gotd, run, nextOf(d, gotd))}
${rowMine(d)}
${rowSpaces(d)}
${topicChips(d, d.topics)}
${rowLg(d)}
${auto}
${rows}
${rowWanted(d, wanted)}
${googleLine(withMore(d.lang, "seo.lede", word(d.lang, "seo.lede"), d.anyNotDaily))}
</main>
${runPill(d.lang)}
${footer(d)}
${sheetAdd(d)}
${sheetLangs(d)}
${sheetPass(d)}
${sheetFind(d)}
${tplTile(d)}`;
  const lists = [itemList(word(d.lang, "from_logicers"), d.lgRow.map((g) => ({ url: g.url, name: g.name })))]
    .concat(kinds.map((k) => itemList(word(d.lang, "cat." + k), byRow[k].slice(0, ROW_MAX).map((g) => ({ url: gameUrl(d, g), name: g.name })))));
  return doc({ lang: d.lang, cls: "pl-lang", title: word(d.lang, "seo.daily") + " · " + name, canonical: d.site + "/" + d.lang + "/", share: d.site + ASSET.share,
    desc: withMore(d.lang, "seo.desc", word(d.lang, "seo.desc").replace("{lang}", endonym), d.anyNotDaily), jsonld: graph(lists), body,
    data: pageData(d, { lgLang: d.lgLang, me: meOf(d), sp: spLoad(d.lang), gotd: gotd ? gotd.id : "", runN: RUN_N, day: dayLoad(d), room: { js: ASSET.wall, src: WALL_SIGNS, n: WALL_KINDS.length }, intro: introLoad(d.lang, d.day, d.play || { langs: (d.open || []).length, games: 0 }) }) });
}
/* the line for Google (chat Look, L3): at the foot of a language's and a kind's page, quiet; the words are the page's line as before */
const googleLine = (text, cls) => `<p class="lede lede-foot${cls ? " " + cls : ""}">${esc(text)}</p>`;

/* Logicers' own on a kind's page (chat Look, L4): on top, under their small label, as cards */
function lgCards(d, games) {
  if (!games.length) return "";
  return `<p class="gcs-label">${T(d.lang, "from_logicers")}</p>
<ul class="tiles gcs-lg" role="list">
${games.map((g) => tile(d, g, { lg: true, en: lgEn(d.lang) })).join("\n")}
</ul>
`;
}
/* a kind page's count in its head (chat Tail, 30 Nov 2026): "133 in all" (total_n), quiet as the language page's place line, the
   number in Geologica; the words around it as the language puts them. It counts the makers' games, as the row's More on the
   language's page, the language's place and the wall do (8 Dec 2026: Words said 648 on the page of English and 651 on its own) */
function kindCount(L, n) {
  const [a, b] = aroundN(L, "total_n", n);
  const w = (t) => (t.trim() ? `<span class="kind-n-w">${esc(t.trim())}</span>` : "");
  return `<span class="kind-n">${w(a)}<b class="kind-n-n">${esc(num(L, n))}</b>${w(b)}</span>`;
}
/* one kind in a language "/<lang>/<kind>/": KIND_MAX tiles, then More (portal.js asks for the rest).
   Chat Links, 6 Dec 2026 (every game reachable by links): the kind has real pages, "/<lang>/<kind>/2/", "/3/" ... of KIND_MAX
   games each, in the order of the API (d.pg: the page, 1 by default). More is a link to the next page; portal.js still takes it
   over and puts the tiles in place, as before. From page 2 a link goes back (the number of the page before, no word), and
   Logicers' own tiles stay on page 1. */
export function pageKind(d) {
  d = quiet(d);
  const pg = d.pg > 1 ? d.pg : 1;
  d = firstCards(Object.assign({}, d, { page: "kind", pg }));
  const games = d.byKind[d.kind], from = (pg - 1) * KIND_MAX, shown = games.slice(from, from + KIND_MAX), any = anyNotDaily(games);   // a kind with a game that is not daily: "and more" (chat Beyond)
  const kpath = (n) => `/${d.lang}/${d.kind}/${n > 1 ? n + "/" : ""}`;
  const next = from + KIND_MAX < games.length
    ? `<a class="btn btn-more" href="${kpath(pg + 1)}" rel="next" data-more="${esc(d.kind)}" data-from="${from + KIND_MAX}">${T(d.lang, "more")}</a>` : "";
  const back = pg > 1 ? `<a class="btn btn-more btn-prev" href="${kpath(pg - 1)}" rel="prev">${icon("i-back", "ico-flip")}<span>${pg - 1}</span></a>` : "";
  const body = `${headerSub(d)}
<main class="main main-kind">
<h1 class="kind-h">${icon("k-" + d.kind, "kind-ico")}<span>${T(d.lang, "cat." + d.kind)}</span>${kindCount(d.lang, games.length)}</h1>
${topicChips(d, kindTopics(d.topics, d.kind), "topics-kind")}
${rowMine(d)}
${pg === 1 ? lgCards(d, d.lgKind || []) : ""}<ul class="tiles tiles-all" role="list" data-kind="${esc(d.kind)}">
${shown.map((g) => tile(d, g)).join("\n")}
</ul>
${next}${back}
${googleLine(withMore(d.lang, "seo.kind." + d.kind, word(d.lang, "seo.kind." + d.kind), any), "lede-kind")}
</main>
${footer(d)}
${runFix(d.lang)}
${sheetAdd(d)}
${sheetFind(d)}
${tplTile(d)}`;
  const cat = word(d.lang, "cat." + d.kind), name = pageName(d.lang);
  /* the Words page is titled for what people search (Khayyam, 23 Nov 2026: "games like Wordle in Spanish"): its title, its
     description and its list's name come from seo.words_t and seo.words_d, each naming its own language in its own words
     (no {lang} mark); "Wordle" only describes, it is never our name. What the page shows does not change.
     Every kind page shows its own line under its name (Khayyam, 29 Nov 2026: so search finds Play by the words people type;
     words seo.kind.<kind>, never "Wordle"), and the line is its description, except on the Words page (seo.words_d). */
  const sw = d.kind === "words", head = sw ? word(d.lang, "seo.words_t") : cat;
  /* the title says the searched words first (chat Trail, 6 Dec 2026): the kind's line up to its colon, see kindTitle; the trail
     (BreadcrumbList) follows the list in the @graph, its names as the page shows them (the heading's kind name, the head's page name) */
  return doc({ lang: d.lang, cls: "pl-kind", title: sw ? head + " · " + name + pageNo(pg) : kindTitle(d.lang, d.kind, name, pg),
    canonical: d.site + kpath(pg), share: d.site + ASSET.share, desc: sw ? withMore(d.lang, "seo.words_d", word(d.lang, "seo.words_d"), any) : withMore(d.lang, "seo.kind." + d.kind, word(d.lang, "seo.kind." + d.kind), any),
    jsonld: graph([itemList(head, shown.map((g) => ({ url: gameUrl(d, g), name: g.name })), from),
      breadcrumb([{ name: "Play Logicers", url: d.site + "/" }, { name, url: `${d.site}/${d.lang}/` }].concat(pg > 1 ? [{ name: cat, url: d.site + kpath(1) }, { name: String(pg) }] : [{ name: cat }]))]), body,
    data: pageData(d, { kind: d.kind, lgLang: d.lgLang, me: meOf(d), sp: spLoad(d.lang) }) });
}

/* a topic's page "/<lang>/<topic>/" (chat Topics, 6 Dec 2026; topics.js): a kind page's look and paging (KIND_MAX games a page, in
   row order: d.topicGames; More a link to the next page that portal.js takes over, with data-topic; from page 2 the way back), with
   the topic's name (beside its kind's icon, topics.js TOPIC_ICON), its count and its line. No Logicers tiles and no Yours row (those
   are a kind's). Its title from the line (topicTitle), the line its description, its own list and the trail in JSON-LD. */
export function pageTopic(d) {
  d = quiet(d);
  const pg = d.pg > 1 ? d.pg : 1, t = d.topic, L = d.lang;
  d = firstCards(Object.assign({}, d, { page: "kind", pg }));
  const games = d.topicGames, from = (pg - 1) * KIND_MAX, shown = games.slice(from, from + KIND_MAX), any = anyNotDaily(games);
  const tpath = (n) => `/${L}/${t}/${n > 1 ? n + "/" : ""}`;
  const next = from + KIND_MAX < games.length
    ? `<a class="btn btn-more" href="${tpath(pg + 1)}" rel="next" data-more="${esc(t)}" data-topic="${esc(t)}" data-from="${from + KIND_MAX}">${T(L, "more")}</a>` : "";
  const back = pg > 1 ? `<a class="btn btn-more btn-prev" href="${tpath(pg - 1)}" rel="prev">${icon("i-back", "ico-flip")}<span>${pg - 1}</span></a>` : "";
  const name = topicName(L, t), line = topicLineMore(L, t, any), pname = pageName(L);
  const body = `${headerSub(d)}
<main class="main main-kind main-topic">
<h1 class="kind-h">${icon("k-" + (TOPIC_ICON[t] || "other"), "kind-ico")}<span>${esc(name)}</span>${kindCount(L, games.length)}</h1>
<ul class="tiles tiles-all" role="list" data-topic="${esc(t)}">
${shown.map((g) => tile(d, g)).join("\n")}
</ul>
${next}${back}
${googleLine(line, "lede-kind")}
</main>
${footer(d)}
${runFix(L)}
${sheetAdd(d)}
${sheetFind(d)}
${tplTile(d)}`;
  return doc({ lang: L, cls: "pl-kind pl-topic", title: topicTitle(L, t, pname, pg), canonical: d.site + tpath(pg), share: d.site + ASSET.share, desc: line,
    jsonld: graph([itemList(name, shown.map((g) => ({ url: gameUrl(d, g), name: g.name })), from),
      breadcrumb([{ name: "Play Logicers", url: d.site + "/" }, { name: pname, url: `${d.site}/${L}/` }].concat(pg > 1 ? [{ name, url: d.site + tpath(1) }, { name: String(pg) }] : [{ name }]))]),
    body, data: pageData(d, { topic: t, lgLang: d.lgLang, me: meOf(d), sp: spLoad(d.lang) }) });
}

/* one game "/<lang>/g/<slug>/" */
function numBlock(L, key, n, which) {
  const [a, b] = aroundN(L, key, n);
  return `<span class="num num-${which}"${n ? "" : " hidden"}><span class="num-w">${esc(a.trim())}</span><b class="num-n" data-count="${which}">${n ? esc(num(L, n)) : ""}</b><span class="num-w">${esc(b.trim())}</span></span>`;
}
/* the maker's row on every game page (chat Look, 12 Dec 2026; L8): three quiet pills, each to its place: Claim (the claim page; a game
   not claimed yet), Badge (About's part on the badge) and, where the game does not play here, Play it here (About #frame). Words that
   exist (claim, maker.badge, maker.frame); never a condition. None on Logicers' own or the Studio's. */
function makerPills(d, g, inside) {
  if (g.source === "logicers" || isStudio(g)) return "";
  const L = d.lang, a = (part) => "/about/" + (L === "en" ? "" : "?l=" + L) + "#" + part;
  return `<p class="maker-pills">${g.maker_id ? "" : `<a class="btn btn-claim" href="/claim/?g=${esc(g.id)}" rel="nofollow">${T(L, "claim")}</a>`}<a class="maker-pill" href="${a("badge")}"${enOf(L, "maker.badge")}>${T(L, "maker.badge")}</a>${inside ? "" : `<a class="maker-pill" href="${a("frame")}"${enOf(L, "maker.frame")}>${T(L, "maker.frame")}</a>`}</p>`;
}
/* "Your game?": the question of yours_q, up to its question mark (every language's yours_q asks it first): ? ？, the Arabic
   and Persian ؟, and the Greek one, written ; (U+037E, which NFC turns into ;) (chat Q, 23 Nov 2026) */
export const QMARK = /^[^?？؟;\u037E]*[?？؟;\u037E]/;
export const yoursQ = (L) => { const s = word(L, "yours_q"), m = QMARK.exec(s); return (m ? m[0] : s).trim(); };
/* a game's page, under its buttons (chat Fix, 14 Dec 2026, F10): one line of what is known of it, each part only once it is: the stars'
   average, how many in 100 come back (the word back), its minutes; then its address, as people write it */
function gameFacts(L, g) {
  const avg = rateOf(g), b = backShown(g);
  const part = (cls, hidden, inner) => `<span class="game-fact ${cls}"${hidden ? " hidden" : ""}>${inner}</span>`;
  return `<p class="game-facts"${avg === null && b === null && !g.mins ? " hidden" : ""}>`
    + part("game-fact-rate", avg === null, `${icon("i-rate")}<b class="game-fact-v">${esc(rateText(L, avg))}</b>`)
    + (b === null ? "" : part("game-fact-back", false, `${icon("i-again")}<span${enOf(L, "back")}>${esc(backText(L, b))}</span>`))
    + (g.mins ? part("game-fact-mins", false, `${icon("i-clock")}${minsTag(L, g.mins)}`) : "") + `</p>`;
}
export const siteText = (u) => { try { const x = new URL(u); return x.hostname.replace(/^www\./, "") + x.pathname.replace(/\/+$/, ""); } catch (e) { return String(u || ""); } };
export function pageGame(d) {
  d = quiet(d);
  d = firstCards(Object.assign({}, d, { page: "game" }));
  const g = d.game, L = d.lang, pic = picUrl(g), shot = shotUrl(g), mk = g.maker_id && d.maker ? d.maker : null, sk = studioMaker(g), guide = guideOf(L, g.slug);
  /* where its site allows a frame and nobody turned it off, Play and the big coin open the game inside this page (same tab); the
     small arrow beside Play always opens the game's own site in a new tab (chat Inside, 27 Nov 2026) */
  const inside = insideOf(g), out = inside ? "" : ' target="_blank" rel="noopener"';
  /* the first screen (chat Wall, 22 Dec 2026; claude/play-wall-22dec.md W3): the game's box in a dark room lit in its ring's colour, large, a link
     that plays; under it the name, the kind and the topics, the line and the buttons. All else follows on the page's own ground (.under) */
  const face = (more) => `<span class="tile-l" dir="auto">${esc(coinLetters(g.name))}</span>${pic ? `<img class="game-logo ov" src="${esc(pic)}" alt="" width="120" height="120"${more} decoding="async">` : ""}`;
  const body = `<section class="stage g-stage lit on-night ${ring(g.id)}" id="g-stage">
${headerSub(d)}
<article class="game ${ring(g.id)}${d.crown ? " is-crown" : ""}" data-game="${esc(g.id)}" data-kind="${esc(g.kind)}">
<div class="big-b"><a class="game-icon coin big${pic ? " has-pic" : ""}" href="${esc(inside || g.url)}"${out} data-hit tabindex="-1" aria-hidden="true">${face(' fetchpriority="high"')}<span class="big-gl"></span>${d.crown ? icon("i-crown", "game-crown") : ""}</a><span class="big-m" aria-hidden="true"><span class="coin">${face("")}</span></span></div>
<h1 class="game-name" dir="auto">${esc(g.name)}</h1>
${d.crown ? `<p class="game-gotw">${icon("i-crown")}<span>${T(L, "gotw")}</span></p>` : ""}
<p class="game-meta"><a class="game-kind-a" href="/${L}/${esc(g.kind)}/">${T(L, "cat." + g.kind)}</a>${topicsOn(L) ? (d.topics || []).map((t) => `<span class="game-dot" aria-hidden="true">·</span><a class="game-topic-a" href="/${L}/${t}/">${esc(topicName(L, t))}</a>`).join("") : ""}${mk ? `<span class="game-dot" aria-hidden="true">·</span><a class="game-maker game-maker-a" href="/m/${esc(mk.slug)}/?l=${L}" dir="auto">${esc(mk.name)}</a>`
    : sk ? `<span class="game-dot" aria-hidden="true">·</span><a class="game-maker game-maker-a" href="${esc(sk.url)}" rel="noopener" dir="auto">${esc(sk.name)}</a>`
    : g.maker ? `<span class="game-dot" aria-hidden="true">·</span><span class="game-maker" dir="auto">${esc(g.maker)}</span>` : ""}</p>
${g.line ? `<p class="game-line">${esc(g.line)}</p>` : ""}
<div class="game-acts">
<a class="btn btn-play" href="${esc(inside || g.url)}"${out} data-hit>${icon(inside ? "i-play" : "i-out")}<span>${T(L, "play")}</span></a>
${inside ? `<a class="btn-site" href="${esc(g.url)}" target="_blank" rel="noopener" data-hit aria-label="${T(L, "open_site")}" title="${T(L, "open_site")}">${icon("i-out")}</a>` : ""}
${d.vote ? `<button class="btn btn-vote" type="button" data-vote="${esc(g.id)}" aria-pressed="false" hidden>${icon("i-crown", "vote-i")}${icon("i-check", "vote-ok")}<span class="vote-t">${T(L, "vote")}</span></button>` : ""}
<button class="tile-star game-star" type="button" aria-pressed="false" aria-label="${T(L, "star")}" data-star="${esc(g.id)}">${icon("i-star")}</button>
${inside ? `<button class="game-star game-sp" type="button" data-sp-add="${esc(g.id)}" aria-label="${T(L, "sp.lists")}" title="${T(L, "sp.lists")}" hidden>${icon("i-list")}</button>` : ""}
</div>
</article>
</section>
<div class="under">
<main class="main main-game">
<div class="game-more ${ring(g.id)}" data-game="${esc(g.id)}" data-kind="${esc(g.kind)}">
${shot ? `<a class="game-shot" href="${esc(inside || g.url)}"${out} data-hit tabindex="-1" aria-hidden="true"><img src="${esc(shot)}" alt="" width="${SHOT.w}" height="${SHOT.h}" decoding="async"><span class="game-shot-go">${icon(inside ? "i-play" : "i-out")}</span></a>\n` : "" /* the game's picture, 16:10, a tap is Play (chat Passport, P4) */}${isDaily(g) ? "" : `<p class="game-any"${enOf(L, "anytime")}>${T(L, "anytime")}</p>\n`}<p class="game-nums"${d.today || d.all ? "" : " hidden"}>${numBlock(L, "today_n", d.today, "today")} ${numBlock(L, "total_n", d.all, "all")}</p>
${gameFacts(L, g)}
${g.how ? `<p class="game-how">${esc(g.how)}</p>\n${byline()}\n` : "" /* how it plays, in a few sentences (how.js) */}${guide ? `<p class="game-guide"><a class="btn game-guide-a" href="/en/guide/${guide.id}/">${esc(guide.link)}</a></p>\n` : "" /* the guide that has this game (guides.js) */}<p class="game-at"><a class="game-site" href="${esc(g.url)}" target="_blank" rel="noopener" data-hit>${icon("i-globe")}<span class="game-site-t" dir="ltr">${esc(siteText(g.url))}</span></a></p>
</div>
${chartCard(d)}
${rateCard(d)}
<aside class="game-foot">
${g.maker_id || g.source === "logicers" || isStudio(g) ? `<p class="yours-q">${T(L, "yours_q")} <span class="mail" dir="ltr">${esc(CONTACT)}</span></p>`
    : `<p class="yours-q yours-q-claim"><span class="yours-q-t">${esc(yoursQ(L))}</span></p>`}
${makerPills(d, g, inside)}
${g.maker_id ? editLink(L, "game", g.id) : ""}<button class="btn btn-report" type="button" data-open="sheet-report">${icon("i-flag")}<span>${T(L, "report")}</span></button>
</aside>
${numbersBlock(d)}
${rowLg(d, d.lgGame || [], "h-lg-game", "row-lg-game")}
${d.same.length ? `<section class="row row-same" aria-labelledby="h-same">
${rowTop("h-same", T(L, "cat." + g.kind), d.more ? moreLink(d, `/${L}/${g.kind}/`) : "")}
<ul class="tiles" role="list">
${d.same.map((x) => tile(d, x)).join("\n")}
</ul>
</section>` : ""}
</main>
${footer(d)}
</div>
${runFix(L)}
${sheetAdd(d)}
${sheetReport(d, g)}
${tplTile(d)}`;
  const vg = { "@type": "VideoGame", name: g.name, url: g.url, inLanguage: htmlLang(L),
    genre: word(L, "cat." + g.kind), gamePlatform: "Web browser", mainEntityOfPage: gameUrl(d, g) };
  if (g.how || g.line) vg.description = g.how || g.line;
  if (g.maker) vg.author = { "@type": "Organization", name: g.maker };
  if (mk) vg.author = { "@type": "Organization", name: mk.name, url: `${d.site}/m/${mk.slug}/` };
  else if (sk) vg.author = { "@type": "Organization", name: sk.name, url: sk.url };
  if (shot || pic) vg.image = d.site + (shot || pic);                     // its picture, else its logo (chat Passport)
  /* stars on Google (chat Hooks, H6): where the average shows on the page, the VideoGame carries it (Google asks for the count with it;
     it stays in the data for search engines and never shows on the page) */
  const avg = rateOf(g);
  if (avg !== null) vg.aggregateRating = { "@type": "AggregateRating", ratingValue: avg, bestRating: 5, worstRating: 1, ratingCount: g.rate_n };
  return doc({ lang: L, cls: "pl-game", night: true, title: g.name + " · " + pageName(L), canonical: gameUrl(d, g), noindex: indexable(g) ? null : "noindex, follow", noGoogle: !onGoogle(g),
    image: pic && !shot ? d.site + pic : null, shot: shot ? d.site + shot : null,
    desc: descOf(g.line, g.how) || word(L, "seo.desc").replace("{lang}", LANG.get(L).endonym), body,
    /* the VideoGame and the trail go together in one @graph (chat Trail, 6 Dec 2026); the last item is the game, its name as the heading shows it */
    jsonld: graph([vg, breadcrumb([{ name: "Play Logicers", url: d.site + "/" }, { name: pageName(L), url: `${d.site}/${L}/` },
      { name: word(L, "cat." + g.kind), url: `${d.site}/${L}/${g.kind}/` }, { name: g.name }])]),
    data: pageData(d, { game: g.id, url: g.url, lgLang: d.lgLang, me: meOf(d), sp: spLoad(d.lang) }) });
}

/* ---- results (chat Score, 16 Dec 2026; claude/play-best-14dec.md S4; results.js barsOf): a game's day in 7 bars, each with its % on it and
   the value it stands for under it; never how many. This device's own bar is ink (portal.js paintChart). Left to right in every script, as
   the stars. The bars are SVG, as no inline style is allowed; portal.js drawBars draws the same in the sheet and on the maker's form. */
const digitsOf = (L, s) => String(s).replace(/\d/g, (c) => num(L, +c));
export const BAR_H = 76;                                  // the tallest bar, in px (portal.js has the same)
export function barsHtml(L, bars) {
  const top = Math.max(1, ...bars.map((b) => b.p));
  return `<ol class="rb-l" role="list" dir="ltr">\n` + bars.map((b) => {
    const h = b.p ? Math.max(4, Math.round(BAR_H * b.p / top)) : 2;
    return `<li class="rb-i${b.p ? "" : " is-0"}" data-a="${b.a}" data-b="${b.b}"><span class="rb-n">${esc(digitsOf(L, b.l))}</span> <b class="rb-p">${esc(pctText(L, b.p))}</b><svg class="rb-v" height="${h}" aria-hidden="true" focusable="false"><rect width="100%" height="${h + 6}" rx="${b.p ? 4 : 0}"></rect></svg></li>`;
  }).join("\n") + `\n</ol>`;
}
/* on a game's page: the last 7 days', under their dates; fewer than RES.min results: nothing */
function chartCard(d) {
  const c = d.chart, L = d.lang;
  if (!c) return "";
  return `<section class="rb rb-game" id="res-c" data-game="${esc(d.game.id)}" data-from="${esc(c.from)}" data-day="${esc(c.day)}" data-k="${esc(c.k)}" aria-labelledby="h-res">
<h2 class="rb-h" id="h-res" dir="auto">${esc(daysText(L, c.from, c.day))}</h2>
${barsHtml(L, c.bars)}
</section>`;
}

/* ---- the stars and comments on a game's page (chat Hooks, 12 Dec 2026; claude/play-shape-11dec.md H2), a soft card under the game ----
   The average (where it shows) and five stars of 52 px, one radio group (each star named "n / 5"); a tap saves this device's rating
   (portal.js; it needs a play of the game this week on this device: before one, a tap points at Play). After a tap: the comment's field
   (c.comment), the name (f.name, optional) and Send (f.send). Then the comments, newest first, COMMENT_PAGE of them and More; each its
   name, its day, its text (text only, dir="auto"), a Report flag (one tap, then r.thanks) and, on the device that wrote it, Delete
   (sp.delete). Logicers' own games have no page here, so none. Words that exist, and c.comment. */
const cmDay = (L, t) => dayText(L, t);
export function commentLi(L, c) {
  const day = new Date(c.made).toISOString().slice(0, 10);
  return `<li class="cm" data-cm="${esc(String(c.id))}"><p class="cm-h">${c.name ? `<b class="cm-n" dir="auto">${esc(c.name)}</b>` : ""}<time class="cm-d" datetime="${day}">${esc(cmDay(L, c.made))}</time></p>`
    + `<p class="cm-t" dir="auto">${esc(c.text)}</p>`
    + `<p class="cm-acts"><button class="cm-b cm-flag" type="button" data-cm-flag="${esc(String(c.id))}" aria-label="${T(L, "report")}" title="${T(L, "report")}">${icon("i-flag")}</button>`
    + `<button class="cm-b cm-del" type="button" data-cm-del="${esc(String(c.id))}" aria-label="${T(L, "sp.delete")}" title="${T(L, "sp.delete")}" hidden>${icon("i-trash")}</button>`
    + `<span class="cm-thanks" role="status" hidden>${T(L, "r.thanks")}</span></p></li>`;
}
function rateCard(d) {
  const g = d.game, L = d.lang, avg = rateOf(g), cms = d.comments || [];
  const stars = [1, 2, 3, 4, 5].map((n) => `<button class="rate-b" type="button" role="radio" aria-checked="false" data-rate="${n}" aria-label="${esc(num(L, n))} / ${esc(num(L, 5))}">${icon("i-rate")}</button>`).join("");
  return `<section class="rate-c" id="rate-c" data-game="${esc(g.id)}" aria-label="${esc(g.name)}">
<div class="rate-top"><div class="rate-s" role="radiogroup" aria-label="${esc(g.name)}">${stars}</div><p class="rate-avg"${avg === null ? " hidden" : ""}>${icon("i-rate")}<b class="rate-v">${esc(rateText(L, avg))}</b></p></div>
<form class="rate-f" id="rate-f" novalidate hidden>
<label class="fld fld-cm"><span class="fld-l">${T(L, "c.comment")}</span><textarea class="rate-t" name="text" maxlength="${COMMENT_MAX}" rows="3" dir="auto" required></textarea></label>
<div class="rate-row"><label class="fld fld-cmn"><span class="fld-l">${T(L, "f.name")} <span class="fld-opt">· ${T(L, "f.optional")}</span></span><input class="rate-n" name="name" maxlength="20" dir="auto" autocomplete="nickname"></label>
<button class="btn btn-send rate-send" type="submit"><span>${T(L, "f.send")}</span></button></div>
<p class="rate-err" role="alert" hidden></p>
</form>
<ol class="cms" id="cms" role="list"${cms.length ? "" : " hidden"}>
${cms.map((c) => commentLi(L, c)).join("\n")}
</ol>
<button class="btn btn-more cms-more" type="button" data-cms-more="${cms.length}"${d.commentsMore ? "" : " hidden"}>${T(L, "more")}</button>
</section>`;
}
export const COMMENT_MAX = 200;

/* The inside page (chat Inside, 27 Nov 2026; claude/play-here-27nov.md): one game under one slim bar. The bar holds, in this
   order: back to the game's page (round, named by the game), the small coin and the game's name, the arrow that opens the game's own
   site in a new tab (named by the word open_site) and, in a run (/play/#run), Next game (the word run; portal.js gives it the
   next game of today's run from portal.run). Not indexed; the frame is the game's address as listed; nothing is counted here
   (the tap on Play counted it), except a tap on Next game, as the run's link counts on the language's page.
   The Logicers frame (chat Frame, 27 Nov 2026; Khayyam: "it is not really noticed that it is embedded within logicers"): the page is
   Play's, its own background with no white bar; after the back button the page's own name (Play English, in the look PLAY_LOOK
   names; a phone shows its Play word alone, the whole name stays its link's name) leads to the language's page, then a thin line,
   then the coin and the game's name. The game is a card on that background (.in-card) with the Play letters' colours along its top
   edge; until the game has drawn itself, the card shows the game's coin, large (.in-wait; portal.js takes it away on the frame's
   load). On a computer (1100 px and wider) the rail (.in-more) holds RAIL_N more games of the language (db.js railData), headed by
   the word more; a coin of a game that plays inside opens it here and counts, as Play does. No new word.
   The playlist (chat Playlist, 8 Dec 2026; claude/play-lists-6dec.md, "Playlist"): in a run, portal.js fills #in-q with the run's games
   (a list's, or Yours'), the game on screen marked, a tick on each played today, an arrow on each that opens on its own site; on a
   computer a column in the place of More, headed by the list's name (Yours on a language's run), a link back to it; narrower, one line
   of coins under the game with Next game (#run-q) at its end. Next game says its word from 768 px; at the end of the run "All played
   today" (.in-fin) takes its place. Words Play has: run, run_done, mine.
   Add to a list while playing (Khayyam, 8 Dec 2026): .in-sp in the bar, before the arrow, for everyone (a device with no list yet gets
   New list with this game); portal.js loads space.js for its sheet, as on a game's page.
   Chat Polish, 9 Dec 2026: P2, the flag (.in-flag, named "Doesn't work", r.broken) before the arrow: one tap sends that report, no
   menu, and "Thanks. We'll look." (r.thanks, .in-thanks) shows for a moment; three browsers in 7 days turn playing here off (api.js
   report). P3, a game that does not draw: 10 s after the page opens with no load of the frame, the arrow pulses and the card shows a
   large arrow with "Open its own site" (.in-stuck). Words that exist. */
export function pageInside(d) {
  d = Object.assign({}, d, { page: "inside", nums: false });
  const g = d.game, L = d.lang, lgk = g.source === "logicers" ? lgLogo(g) : null, pic = lgk ? null : picUrl(g), back = g.source === "logicers" ? `/${L}/` : `/${L}/g/${g.slug}/`, kind = KINDS.includes(g.kind) ? g.kind : "other";   // Logicers' own has no page here (chat Stay)
  /* a Random game (chat Stay, S2): the last coin of the rail and of the phone's line, and at the end of a run's line: never a dead end */
  /* the end of a run: All played today, a button (chat Score, S1, S6): the last game has no Next game to bring the sheet, so this does */
  const fin = (cls) => `<button class="run-done ${cls} in-fin" type="button" data-rs-end hidden>${icon("i-check")}<span class="run-w">${T(L, "run_done")}</span></button>`;
  const dice = (cls) => `<a class="run ${cls} in-dice" data-dice data-hit data-game="" aria-label="${T(L, "dice")}" title="${T(L, "dice")}" hidden>${icon("i-dice")}<span class="run-w">${T(L, "dice")}</span></a>`;
  /* Logicers' own: their drawing on ink, as their cards (chat Fix, F7); a picture has its letters under it (F1) */
  const lgArt = (cls) => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="${ASSET.icons}#lg-${lgk}"></use></svg>`;
  const coin = lgk ? `<span class="in-coin is-lg">${lgArt("in-lg")}</span>`
    : pic ? `<span class="in-coin has-pic ${ring(g.id)}">${coinCl(g.name, "in-l")}<img class="in-logo ov" src="${esc(pic)}" alt="" width="28" height="28" decoding="async"></span>`
    : `<span class="in-coin ${ring(g.id)}">${coinFace(g.name, kind, "in-l")}</span>`;
  const wait = `<span class="in-wait" aria-hidden="true"><span class="in-wait-c ${ring(g.id)}${lgk ? " is-lg" : pic ? " has-pic" : ""}">${lgk ? lgArt("in-wait-lg") : pic
    ? `${coinCl(g.name, "in-wait-l")}<img class="in-wait-logo ov" src="${esc(pic)}" alt="" width="96" height="96" decoding="async">` : coinFace(g.name, kind, "in-wait-l")}</span></span>`;
  const [play, rest] = nameParts(L);
  const name = `<a class="in-brand" href="/${L}/" aria-label="${esc(pageName(L))}"><span class="brand-play">${getLook() === "rings" ? ringLetters(play) : esc(play)}</span>`
    + (rest ? `<span class="in-brand-rest"> ${esc(rest)}</span>` : "") + `</a>`;
  const rail = (d.rail || []).length ? `
<aside class="in-more" aria-labelledby="h-in-more">
<h2 class="in-more-h" id="h-in-more">${T(L, "more")}</h2>
<ul class="in-tiles" role="list">
${d.rail.map((x) => coinTile(d, x, { play: true })).join("\n")}
</ul>
${dice("in-more-dice")}
</aside>` : "";
  /* on a phone and a tablet (narrower than 1100 px, where the rail is not shown) the same games as one line of coins under the game
     (8 Dec 2026, Khayyam's check as a player: there nothing led on from a game but the back button). Drawn here, so it is there
     before any script; a run's own line (#in-q, .has-q) takes its place. A coin of a game that plays inside opens it here and counts,
     as the rail does; the others open their page on Play. No new word: named by "more". */
  const strip = (d.rail || []).length ? `
<nav class="in-s" aria-labelledby="h-in-s">
<h2 class="in-s-h" id="h-in-s">${T(L, "more")}</h2>
<ol class="in-s-l" role="list">
${d.rail.map((x) => stripItem(d, x)).join("\n")}
</ol>
<a class="run in-q-go" id="run-s" data-hit data-game="" hidden>${icon("i-play")}<span class="run-w">${T(L, "run")}</span><span class="run-t"></span></a>
${fin("in-q-go")}
${dice("in-q-go")}
</nav>` : "";
  const body = `<div class="in${strip ? " has-strip" : ""}">
<header class="in-bar">
<a class="back" href="${esc(back)}" aria-label="${esc(g.name)}">${icon("i-back", "ico-flip")}</a>
${name}<span class="in-sep" aria-hidden="true"></span>
<h1 class="in-name" dir="auto">${coin}<span class="in-name-t">${esc(g.name)}</span></h1>
<button class="in-sp in-save" type="button" data-star="${esc(g.id)}" aria-pressed="false" aria-label="${T(L, "star")}" title="${T(L, "star")}">${icon("i-plus", "in-save-off")}${icon("i-check", "in-save-on")}</button>
${g.source === "logicers" ? "" : `<button class="in-sp" type="button" data-sp-add="${esc(g.id)}" data-kind="${esc(kind)}" aria-label="${T(L, "sp.lists")}" title="${T(L, "sp.lists")}" hidden>${icon("i-list")}</button>`}
${g.source === "logicers" ? "" : `<button class="in-sp in-flag" type="button" data-broken="${esc(g.id)}" aria-label="${T(L, "r.broken")}" title="${T(L, "r.broken")}">${icon("i-flag")}</button>`}
<a class="in-open" href="${esc(g.url)}" target="_blank" rel="noopener" aria-label="${T(L, "open_site")}" title="${T(L, "open_site")}">${icon("i-out")}</a>
${goalRing(L, "in-gr")}
<a class="run in-run" id="run" data-hit data-game="" hidden>${icon("i-play")}<span class="run-w">${T(L, "run")}</span><span class="run-t"></span></a>
${fin("in-run")}
</header>
<div class="in-main">
<div class="in-card">
${wait}
<a class="in-stuck" href="${esc(g.url)}" target="_blank" rel="noopener" hidden><span class="in-stuck-c">${icon("i-out")}</span><span class="in-stuck-t"${enOf(L, "open_site")}>${T(L, "open_site")}</span></a>
<iframe class="in-frame" src="${esc(frameSrc(g))}" title="${esc(g.name)}" sandbox="${SANDBOX}" allow="${FRAME_ALLOW}" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
</div>
<nav class="in-q" id="in-q" aria-labelledby="in-q-h" hidden>
<h2 class="in-q-h" id="in-q-h"><a class="in-q-to" href="/${L}/"><span class="in-q-name" dir="auto">${T(L, "mine")}</span></a><span class="in-q-n"></span></h2>
<ol class="in-q-l" role="list"></ol>
<a class="run in-q-go" id="run-q" data-hit data-game="" hidden>${icon("i-play")}<span class="run-w">${T(L, "run")}</span><span class="run-t"></span></a>
${fin("in-q-go")}
${dice("in-q-go")}
</nav>${strip}${rail}
</div>
${g.source === "logicers" ? "" : `<p class="in-thanks" role="status" hidden${enOf(L, "r.thanks")}>${T(L, "r.thanks")}</p>`}
</div>
${sheetRate(d, g, kind, pic, lgk)}`;
  /* its link in a chat shows the game (chat Passport, P4): its picture, else its logo */
  const shot = shotUrl(g), shown = shot || pic;
  return doc({ lang: L, cls: "pl-inside", title: g.name + " · " + pageName(L), noindex: true, body,
    image: pic && !shot ? d.site + pic : null, shot: shot ? d.site + shot : null,
    jsonld: shown ? graph([{ "@type": "VideoGame", name: g.name, url: g.url, inLanguage: htmlLang(g.source === "logicers" && lgEn(L) ? "en" : L), gamePlatform: "Web browser", image: d.site + shown }]) : null,
    data: pageData(d, { game: g.id, url: g.url, sp: spLoad(L), day: Object.assign(dayLoad(d), { g: { name: g.name, kind, ring: ring(g.id), pic: pic || "", logo: lgk || "" } }) }) });
}

/* the sheet after a game (the stars' of chat Hooks, 12 Dec 2026, H3; since chat Score, 16 Dec 2026, S1, the result's): on Next game, after
   60 s of the game on a visible screen, every time and for every game, Logicers' own too, it rises over the page (a dialog: nothing under
   it moves). It holds the game's icon and name; Paste your result (S2; a field to paste into where the clipboard is refused), then what was
   read, the place and the day in 7 bars (S4); five stars of 60 px, only where this device has not rated the game, was not asked for it
   before and has seen fewer than two today (portal.js rsStars), never on Logicers' own (not drawn there); Next game and Close. Close and Esc
   go on to the next game; a tap beside the sheet goes back to the game, to copy its result first. At the end of a run (All played today)
   there is no next game: Tomorrow (S6), Share once five are played (S5) and a Random game in its place. */
const PASTE_I = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5.5H7A1.5 1.5 0 0 0 5.5 7v12A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V7A1.5 1.5 0 0 0 17 5.5h-2"></path><rect x="9" y="3.5" width="6" height="4" rx="1.2"></rect><path d="M12 10.8v5.4M9.6 14l2.4 2.4 2.4-2.4"></path></svg>';
function sheetRate(d, g, kind, pic, lgk) {
  const L = d.lang;
  const face = lgk ? `<svg class="rs-lg" aria-hidden="true" focusable="false"><use href="${ASSET.icons}#lg-${lgk}"></use></svg>`
    : pic ? `${coinCl(g.name, "rs-l")}<img class="rs-logo ov" src="${esc(pic)}" alt="" width="56" height="56" decoding="async">` : coinFace(g.name, kind, "rs-l");
  const stars = [1, 2, 3, 4, 5].map((n) => `<button class="rate-b rs-b" type="button" role="radio" aria-checked="false" data-rs="${n}" aria-label="${esc(num(L, n))} / ${esc(num(L, 5))}">${icon("i-rate")}</button>`).join("");
  return `<dialog class="sheet sheet-rate" id="sheet-rate" aria-labelledby="rs-h">
<span class="sheet-grab" aria-hidden="true"></span>
<button class="sheet-x" type="button" data-rs-go aria-label="${T(L, "close")}">${icon("i-close")}</button>
<div class="rs-g"><span class="rs-c ${ring(g.id)}${lgk ? " is-lg" : pic ? " has-pic" : ""}" aria-hidden="true">${face}</span><h2 class="rs-h" id="rs-h" dir="auto">${esc(g.name)}</h2></div>
<div class="rs-p">
<div class="rs-ok" role="status"><p class="rs-say" hidden>${icon("i-check")}<b class="rs-v" dir="ltr"></b></p><p class="rs-better" dir="auto"${enOf(L, "res.better")} hidden></p></div>
<button class="btn rs-paste" type="button" data-rs-paste>${PASTE_I}<span${enOf(L, "sp.paste")}>${T(L, "sp.paste")}</span></button>
<label class="rs-f" hidden><span class="rs-f-l"${enOf(L, "sp.paste")}>${T(L, "sp.paste")}</span><textarea class="rs-t" rows="3" dir="auto" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send"></textarea></label>
<p class="rs-err" data-e="not" role="alert" dir="auto"${enOf(L, "res.not")} hidden>${T(L, "res.not")}</p>
<p class="rs-err" data-e="busy" role="alert" dir="auto"${enOf(L, "f.e_busy")} hidden>${T(L, "f.e_busy")}</p>
</div>
<section class="rb rs-rb" aria-labelledby="rs-rb-h" hidden><h3 class="rb-h" id="rs-rb-h" dir="auto"></h3><ol class="rb-l" role="list" dir="ltr"></ol></section>
${lgk || g.source === "logicers" ? "" : `<div class="rs-s" role="radiogroup" aria-labelledby="rs-h" hidden>${stars}</div>
<p class="rs-thanks" role="status" hidden${enOf(L, "r.thanks")}>${T(L, "r.thanks")}</p>
`}<p class="rs-tm" hidden><span class="rs-tm-c" aria-hidden="true"></span><span class="rs-tm-w"${enOf(L, "tomorrow")}>${T(L, "tomorrow")}</span> <b class="rs-tm-t" dir="auto"></b></p>
<a class="btn btn-send rs-next" href="" data-rs-go>${icon("i-play")}<span>${T(L, "run")}</span></a>
<div class="rs-end" hidden><button class="btn btn-send rs-share" type="button" data-day-share${enOf(L, "sp.share")} hidden>${icon("i-share")}<span>${T(L, "sp.share")}</span></button><a class="btn btn-send rs-dice" data-dice data-hit data-game="" hidden>${icon("i-dice")}<span>${T(L, "dice")}</span></a></div>
</dialog>`;
}
/* one coin of the inside page's line on a phone (pageInside's strip): the run's line's look (portal.js paintQueue), drawn here */
function stripItem(d, x) {
  const pic = picUrl(x), kind = KINDS.includes(x.kind) ? x.kind : "other";
  const coin = `<span class="sp-mc in-s-c ${ring(x.id)}" aria-hidden="true" data-id="${esc(x.id)}">${pic
    ? `${coinCl(x.name)}<img class="sp-ml ov" src="${esc(pic)}" alt="" width="64" height="64" loading="lazy" decoding="async">` : coinFace(x.name, kind)}</span>`;
  const link = x.inside ? `href="${esc(x.inside)}" data-hit data-game="${esc(x.id)}"` : `href="/${esc(x.lang || d.lang)}/g/${esc(x.slug)}/"`;
  return `<li class="in-s-i"><a class="in-s-a" ${link} title="${esc(x.name)}">${coin}<span class="in-s-t" dir="auto">${esc(x.name)}</span></a></li>`;
}
/* Edit, for the maker only: hidden, shown by portal.js on the device that holds this maker's key (portal.makerof) */
function editLink(L, what, id) {
  return `<a class="btn btn-edit" href="/maker/?l=${L}" data-maker-${what}="${esc(id)}" hidden>${icon("i-edit")}<span>${T(L, "edit")}</span></a>`;
}
/* a claimed game's numbers (chat J, plan 2.20): players sent by UTC day for the last 90 days, as bars drawn here (no
   script), and the countries they came from, named in the page's language. Nothing is written for a day or a country with
   nobody, and the whole block waits for the first player. */
export function numbersBlock(d) {
  const N = d.numbers, L = d.lang;
  if (!N) return "";
  const days = Array.from({ length: NUM_DAYS }, (_, i) => { const day = dayAdd(N.from, i); return [day, N.days[day] || 0]; });
  const total = days.reduce((a, [, n]) => a + n, 0);
  if (!total) return "";
  const max = Math.max(...days.map(([, n]) => n)), tag = htmlLang(L), rtl = !!(LANG.get(L) && LANG.get(L).dir === "rtl");
  const date = (day) => dayText(L, day + "T00:00:00Z");
  const bars = days.map(([day, n], i) => {
    if (!n) return "";
    const h = Math.max(2, Math.round(n / max * 100 * 10) / 10);
    return `<rect class="nums-bar" x="${rtl ? 890.75 - i * 10 : i * 10 + 0.75}" y="${(100 - h).toFixed(1)}" width="8.5" height="${h}"><title>${esc(date(day))}: ${esc(num(L, n))}</title></rect>`;
  }).join("");
  let names = null;
  try { names = new Intl.DisplayNames([tag], { type: "region" }); } catch (e) { names = null; }
  const cs = (N.countries || []).filter((c) => c.n > 0 && /^[A-Z]{2}$/.test(c.country || "") && !["XX", "T1", "ZZ", "EU", "AP"].includes(c.country))
    .map((c) => { let nm = null; try { nm = names && names.of(c.country); } catch (e) { nm = null; } return nm && nm !== c.country ? { nm, n: c.n } : null; })
    .filter(Boolean).slice(0, 5);
  const top = cs.length ? cs[0].n : 1;
  return `<section class="nums ${ring(d.game.id)}" aria-labelledby="h-nums"${d.nums === false ? ` hidden data-own-nums="${esc(d.game.id)}"` : ""}>
<div class="nums-days">
<div class="row-top"><h2 class="row-h" id="h-nums"><span class="row-t">${T(L, "days90")}</span></h2><span class="nums-total">${esc(num(L, total))}</span></div>
<svg class="nums-svg" viewBox="0 0 900 100" preserveAspectRatio="none" role="img" aria-label="${T(L, "days90")}: ${esc(withN(L, "total_n", total))}">${bars}</svg>
<p class="nums-axis" aria-hidden="true"><span>${esc(date(N.from))}</span><span>${esc(date(N.to))}</span></p>
</div>
${cs.length ? `<div class="nums-where">
<div class="row-top"><h2 class="row-h" id="h-where"><span class="row-t">${T(L, "countries")}</span></h2></div>
<ol class="nums-c" aria-labelledby="h-where">
${cs.map((c) => `<li class="nums-ci"><span class="nums-cn">${esc(c.nm)}</span><span class="nums-cv">${esc(num(L, c.n))}</span><svg class="nums-cb" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true" focusable="false">${((w) => `<rect${rtl ? ` x="${100 - w}"` : ""} width="${w}" height="4" rx="2"></rect>`)(Math.max(2, Math.round(c.n / top * 100)))}</svg></li>`).join("\n")}
</ol>
</div>` : ""}
</section>`;
}

/* a maker's page "/m/<slug>/" (chat J, plan 2.20): the maker's name and its listed games as coins, in every language they
   have; its words in one language (?l=, else the language most of its games are in); noindex for now */
export function pageMakerPublic(d) {
  d = quiet(d);
  d = firstCards(Object.assign({}, d, { page: "mk", wall: false }));
  const L = d.lang, m = d.maker;
  const body = `${headerSub(Object.assign({}, d, { back: "/" + L + "/" }))}
<main class="main main-mk">
<header class="mk-head">
<h1 class="mk-name" dir="auto">${esc(m.name)}</h1>
${editLink(L, "slug", m.slug)}
</header>
<section class="row row-mk" aria-labelledby="h-mk">
<h2 class="vh" id="h-mk">${esc(m.name)}</h2>
<ul class="tiles tiles-all" role="list">
${d.games.map((g) => tile(d, g)).join("\n")}
</ul>
</section>
</main>
${footer(d)}
${sheetAdd(d)}
${tplTile(d)}`;
  return doc({ lang: L, cls: "pl-mk", title: m.name + " · Play Logicers", canonical: `${d.site}/m/${m.slug}/`, noindex: "noindex, follow",
    desc: d.games.map((g) => g.name).join(", ").slice(0, 150), body,
    data: pageData(d, { maker: m.slug }) });
}

/* About "/about/" (English; with ?l=<code> one line on top in that language) */
export function pageAbout(d) {
  d = quiet(d);
  d = Object.assign({}, d, { page: "about", wall: true, lang: "en" });
  const local = d.local && d.local !== "en" ? `<p class="about-local" lang="${esc(htmlLang(d.local))}" dir="${LANG.get(d.local).dir}">${T(d.local, "about_en")}</p>\n` : "";
  const p = (s, id) => `<p class="about-p"${id ? ` id="${id}"` : ""}>${s}</p>`, h = (s) => `<h2 class="about-h">${s}</h2>`;
  const body = `${headerSub(d)}
<main class="main main-about">
<article class="about">
${local}<h1 class="about-h">About Play Logicers</h1>
${p("Play Logicers is a shelf of the world's daily games, one page for each language. Each page shows the daily games that exist in that language, sorted by kind: words, numbers, maps, knowledge, music, screen, sport and other, and with them games of the same kind to play any time. Logicers' own games are in the first row. Games that can be played here come first, and a maker's site allows it by letting play.logicers.com show it in a frame. Play Logicers is part of Logicers.")}
${h("Who makes this")}
<figure class="about-me"><img src="${ME.small}" alt="${ME.name}" width="96" height="96" loading="lazy" decoding="async"><figcaption class="about-p">Hi, I'm Khayyam Rzazade. I'm a scientist, the kind who studies politics. I make Logicers and Play Logicers on my own. <a class="about-a" href="/khayyam/">More about me</a></figcaption></figure>
${h("How games get here")}
${p("Anyone can add a game with its link. A machine looks at the page first. Then we open the new games, play a little and decide: on the list or not. " + RULE + " A game without a new puzzle each day says \u201cPlay any time\u201d on its page. The words under a game are ours, never copied from its site: we open the game first, then we write. Part of the starting list comes from Wordles of the World, which is in the public domain (CC0).")}
${h("What the numbers count")}
${p((d.nums === false ? "We count how many people go to play each game from Play Logicers and how many people open each page. The numbers are not shown yet; the maker of a game can see its own." : "Each game shows how many people went to play it from Play Logicers today and in all, and each page shows how many people opened it today.") + " A day is the world's day, from midnight to midnight UTC. Each device counts once a day for each game and each page.")}
${h("What we keep")}
${p("Nothing about you. No cookies, no accounts. Your device makes one random number and keeps it; it is sent with a count, so the same device is counted once a day. To count, we keep a scrambled form of it for that day only, and delete it every night. We never keep your IP address: for one day we keep a scrambled form of it, only to stop fake counts, and delete it every night. We keep the counts by game, day and country. When a search here finds nothing, we keep only its words, for 90 days, to see which games are missing. Cloudflare, which serves these pages, also counts visits for us, without cookies.")}
${p("Your passport (the languages you have played in, the first day and the games you tried in each) and the languages you are learning stay on your device; we keep nothing of them.", "passport")}
${p("The games you save and your streak stay on your device. If you keep a My Logicers code on logicers.com, they also go with it to your other devices, locked so that only your code opens them. Which of today's five games comes next stays on your device too.")}
${p("A game shown inside Play Logicers keeps its own saved progress apart from the same game on its own site.")}
${p("To see which games people come back to, we keep a scrambled form of that number with each game it played, the first and last day, and on how many days; it is deleted 42 days after the last play. A page says only a share, \u201c64% come back\u201d, and only once 20 people have played. When a game was played here, your device also sends how long it was on the screen, once a day; we keep only how many plays were short or long, nothing about the device.", "back")}
${p("When you rate a game, we keep your stars with a scrambled form of your device's number and the game, never the number itself, so a new tap replaces the old one; a game shows its average once five people have rated it. A comment keeps its words, the name you give (if any) and the day; your device can delete it, and we look at every comment. Neither keeps your IP address or any email.", "stars")}
${p("When you paste a game's result, your device first checks that the text names the game; any other text never leaves it. We read one value from it, like 3/6 or 2:46, and keep only that value with the game, the day and a scrambled form of your device's number that is different every day. It is deleted after 30 days. We never keep the text. How you did shows only as a share, \u201cBetter than 64% of players\u201d, and only once 10 results were pasted for the game in the last 7 days. Your own results and the picture of your day stay on your device.", "results")}
${p("Anyone can make a list of games at its own link, with no sign-up. We keep its name, its line, the maker's name if given and its games; the device that made it keeps its key, and we keep only a scrambled form of it. If you join a list, we keep the name you choose and which of its games you played on which day (and a result you paste), for this month and the last. Leave deletes you and your days at once; the key deletes the whole list; a list nobody opens for a year is deleted.")}
${p("When you add a game, we keep its link, and your name and email if you give them; only Khayyam sees your email. We keep them while the game is on the list, so we can tell its maker the numbers, and delete them 90 days after a game is turned down or taken off. A report keeps its reason and the day.")}
${p(`Other sites collect daily games too. <a class="about-a" href="/playdle/">Playdle</a> lists them all, with how makers can list a game on each.`)}
${h("Your game")}
${p(`To have a game changed or taken off, write to <span class="mail" dir="ltr">${esc(CONTACT)}</span>. It goes within days. Makers never need to do anything to be listed, and nothing is asked of them.`)}
${p("If you like, you can claim your game: open its page here and choose Claim, then put one line in your page's code for a moment, or use the link in our email. You get a maker key: it stays on your device, and we keep only a scrambled form of it. With it you can write your game's line, choose its kind and send its logo, and you see its players by day and by country. Your words show at once and we look at every change; a logo shows once we have looked at it. There is no account and no password. Your games get a page of their own here.")}
${p("A game's icon comes from its own site. To change it or take it off, its maker claims the game. The picture of a game is its own page as it opens, taken by us; we keep only the newest one and show it while the game is on the list. To have it taken off, write to us: it goes within days and none is taken again.", "picture")}
${p("A game plays here when its site allows it. Games that play here come first; the others go lower.", "frame")}
${p(`To allow it, the game's page sends this header: <code class="about-code" dir="ltr">Content-Security-Policy: frame-ancestors https://play.logicers.com</code>`)}
${p(`And it sends no <code class="about-code" dir="ltr">X-Frame-Options</code> header. Our next look at the game sees it.`)}
${p("If you like, you can also put a small Play Logicers badge on your page: a picture with a link to your game here, with no script and no cookie; it counts nothing, and we never ask for it.", "badge")}
<figure class="about-badge">${badgeSvg({ id: "badge", lang: d.local && LANG.has(d.local) ? d.local : "en", kind: "words" }, {})}<figcaption class="about-p" lang="${esc(htmlLang(d.local && LANG.has(d.local) && !isEnglish(d.local, "maker.badge_p") ? d.local : "en"))}">${T(d.local && LANG.has(d.local) ? d.local : "en", "maker.badge_p")}</figcaption></figure>
</article>
</main>
${footer(d)}
${sheetAdd(d)}`;
  return doc({ lang: "en", cls: "pl-about", title: "About · Play Logicers", canonical: d.site + "/about/",
    desc: "Who makes Play Logicers, how games get on it, what the numbers count and what it keeps.", body, data: pageData(d),
    jsonld: graph([personOf(d.site)]) });
}

/* his name and small photo under a text or a guide (30 Dec 2026); a name needs no translation, so it is the same on every language's page */
const byline = () => `<p class="by"><a class="by-a" href="/khayyam/" dir="ltr"><img src="${ME.small}" alt="" width="28" height="28" loading="lazy" decoding="async"><span>${esc(ME.name)}</span></a></p>`;

/* Khayyam's own page "/khayyam/" (30 Dec 2026; khayyam.js has every word) */
export function pageKhayyam(d) {
  d = quiet(d);
  d = Object.assign({}, d, { page: "khayyam", wall: true, lang: "en" });
  const to = (url) => ` href="${esc(url)}"${/^https:\/\/(?!logicers\.com)/.test(url) ? ' target="_blank" rel="noopener"' : ""}`;
  const item = (x) => `<li>${x.b ? `<h3 class="kh-b">${x.url ? `<a class="kh-a"${to(x.url)}>${esc(x.b)}</a>` : esc(x.b)}</h3>` : ""}<p class="kh-t">${esc(x.t)}</p></li>`;
  const body = `${headerSub(d)}
<main class="main main-kh">
<article class="kh">
<header class="kh-top">
<img class="kh-pic" src="${ME.photo}" alt="${ME.name}" width="720" height="900" decoding="async" fetchpriority="high">
<div class="kh-who">
<p class="kh-role">${esc(ME.role)}</p>
<h1 class="kh-h">${esc(ME.name)}</h1>
<p class="kh-lede">${esc(ME.lede)}</p>
<ul class="kh-links" role="list">
${ME.links.map(([t, u]) => `<li><a class="btn"${to(u)}>${esc(t)}</a></li>`).join("\n")}
</ul>
</div>
</header>
${ME.rows.map((r) => `<section class="kh-row"><h2 class="kh-l">${esc(r.h)}</h2><ul class="kh-ul" role="list">
${r.items.map(item).join("\n")}
</ul></section>`).join("\n")}
<section class="kh-row"><h2 class="kh-l">Made by me</h2><ul class="kh-ul" role="list">
${ME.made.map(([b, url, t]) => item({ b, url, t })).join("\n")}
</ul></section>
</article>
</main>
${footer(d)}
${sheetAdd(d)}`;
  return doc({ lang: "en", cls: "pl-kh", title: ME.name + ", " + ME.role.toLowerCase() + " · Play Logicers", canonical: d.site + "/khayyam/", desc: ME.desc, body, data: pageData(d),
    jsonld: graph([{ "@type": "ProfilePage", url: d.site + "/khayyam/", mainEntity: { "@id": ME.id } }, personFull(d.site),
      breadcrumb([{ name: "Play Logicers", url: d.site + "/" }, { name: ME.name }])]) });
}
/* ---- a guide (30 Dec 2026; src/guides.js): the games of one kind compared, a short line each, on Play's own cards ---- */
export function pageGuide(d) {
  d = quiet(d);
  d = Object.assign({}, d, { page: "guide", lang: "en" });
  const G = d.guide, on = new Map(d.games.map((g) => [g.slug, g])), rows = [];
  /* a game's card as everywhere on Play, with the guide's line in place of the game's own and what the game asks of you under it */
  const item = (r) => {
    const g = on.get(r.slug); rows.push(g);
    return tile(d, Object.assign({}, g, { line: r.line })).replace("</p></div>", `</p><p class="gd-t">${r.tags.map(esc).join(" · ")}</p></div>`);
  };
  const groups = G.groups.map((x) => ({ h: x.h, rows: x.rows.filter((r) => on.has(r.slug)) })).filter((x) => x.rows.length);
  const list = groups.map((x) => `<h2 class="gd-h">${esc(x.h)}</h2>
<ul class="tiles tiles-all gd-items" role="list">
${x.rows.map(item).join("\n")}
</ul>`).join("\n");
  const body = `${headerSub(d)}
<main class="main main-pdl main-gd">
<header class="pdl-head">
<h1 class="pdl-h">${esc(G.name)}</h1>
<p class="pdl-lede">${esc(G.lede)}</p>
<p class="pdl-meta">Looked at on <time datetime="${G.day}">${esc(G.dayText)}</time></p>
</header>
${list}
${byline()}
<p class="pdl-foot">Something wrong? Write to <span class="mail" dir="ltr">${esc(CONTACT)}</span>.</p>
</main>
${footer(d)}
${sheetAdd(d)}`;
  const url = `${d.site}/en/guide/${G.id}/`;
  return doc({ lang: "en", cls: "pl-pdl pl-gd", title: G.title + " · Play English", canonical: url, desc: G.desc, body, data: pageData(d),
    jsonld: graph([itemList(G.name, rows.map((g) => ({ url: `${d.site}/en/g/${g.slug}/`, name: g.name }))),
      { "@type": "Article", headline: G.title, datePublished: G.day, dateModified: G.day, mainEntityOfPage: url, author: personOf(d.site), publisher: { "@type": "Organization", name: "Logicers", url: "https://logicers.com/" } },
      breadcrumb([{ name: "Play Logicers", url: d.site + "/" }, { name: pageName("en"), url: d.site + "/en/" }, { name: G.name }])]) });
}

/* ---- Playdle (29 Nov 2026; Khayyam: "a directory for the game directories like Listdle"): one English page, /playdle/,
   for players (where to find more daily games) and makers (where to list a game, what it costs, how long it takes). The data
   and the rules are in src/playdle.js. The hubs in alphabetical order; Play Logicers among them, marked "Ours". ---- */
export function pagePlaydle(d) {
  d = quiet(d);
  d = Object.assign({}, d, { page: "playdle", wall: true, lang: "en" });
  /* our own row says what the wall says today (8 Dec 2026: it still said 1,028 games in 51 languages when the wall said 4,459 in
     103); the other hubs keep the number their site showed on PDL_CHECKED */
  const o = d.own && d.own.games > 0 && d.own.langs > 0 ? d.own : null, nl = o ? num("en", o.langs) + (o.langs === 1 ? " language" : " languages") : "";
  const live = (h) => (h.ours && o ? Object.assign({}, h, { n: o.games, unit: (o.games === 1 ? "game" : "games") + " in " + nl,
    line: h.line.replace(/\b\d[\d,]* languages\b/, nl), tags: h.tags.map((t) => t.replace(/^\d[\d,]* languages$/, nl)) }) : h);
  const hubs = HUBS.map(live).sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
  const others = hubs.filter((h) => !h.ours).length;
  const item = (h) => `<li class="pdl-item${h.ours ? " pdl-ours" : ""}" id="${esc(h.id)}">
<div class="pdl-top">
<h2 class="pdl-name"><a href="${esc(h.url)}" rel="noopener">${esc(h.name)}</a>${h.ours ? ' <span class="pdl-tag-ours">Ours</span>' : ""}</h2>
<p class="pdl-n"><b>${esc(num("en", h.n))}</b> <span>${esc(h.unit)}</span></p>
</div>
<p class="pdl-line">${esc(h.line)}</p>
<ul class="pdl-tags" role="list">${h.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
<p class="pdl-list"><span class="pdl-k">To list a game</span> ${esc(h.list.how)} ${h.ours
    ? `<button class="pdl-go" type="button" data-open="sheet-add">${esc(h.list.label)}</button>`
    : `<a class="pdl-go" href="${esc(h.list.link)}" rel="noopener">${esc(h.list.label)} <span aria-hidden="true">→</span></a>`}</p>
</li>`;
  const body = `${headerSub(d)}
<main class="main main-pdl">
<header class="pdl-head">
<h1 class="pdl-h">Playdle</h1>
<p class="pdl-lede">Every directory of daily games like Wordle, in one list: where to find your next daily game, and where to list your own.</p>
<p class="pdl-meta">${esc(String(others))} directories and ours · each opened by hand on <time datetime="${PDL_CHECKED}">${PDL_CHECKED_TEXT}</time></p>
</header>
<ol class="pdl-items" role="list">
${hubs.map(item).join("\n")}
</ol>
<p class="pdl-foot">A directory missing, or something changed? Write to <span class="mail" dir="ltr">${esc(CONTACT)}</span>.</p>
</main>
${footer(d)}
${sheetAdd(d)}`;
  return doc({ lang: "en", cls: "pl-pdl", title: "Playdle · Every directory of daily games like Wordle", canonical: d.site + "/playdle/",
    desc: `${others} directories of daily games like Wordle in one list, opened by hand: how many games each has, what it offers players, and how makers list a game.`,
    jsonld: graph([itemList("Directories of daily games", hubs.map((h) => ({ url: h.url, name: h.name })))]), body, data: pageData(d) });
}

/* ---- the language race (chat Tail, 30 Nov 2026; claude/play-big-29nov.md, Decided 2: "a race between languages, to wake national
   pride"): /langs/, every open language with a listed game of the makers' (RACE_MIN) as a coin in the gallery look, ranked by its games
   (Logicers' own rows aside: the race is the makers'), the number huge in the ring, its place small at the top, a thin ▲ with the
   games it gained in the last 30 days (from 1), its own name under the coin, a link to its page. Place 1 is the filled coin, as
   in a row. No flag: a language is not a country, and its own name is its flag. Words: the wall's English line ("1,016 games in
   51 languages") as the heading, and the endonyms; nothing else. d: { site, race: [{ code, n, gain, place }], langs (the wall's) } */
export const raceCoin = (r) => {
  const l = LANG.get(r.code);
  return `<li class="race-e ${ring(r.code)}${r.place === 1 ? " race-one" : ""}" data-lang="${r.code}"><a class="race-a" href="/${r.code}/">`
    + `<span class="race-p"><span class="vh">#</span>${esc(num("en", r.place))}</span>${raceMove(r)}`
    + `<span class="vh" lang="${esc(htmlLang(r.code))}" dir="${l.dir}">${esc(l.endonym)}, ${gamesN(r.n)}</span></a>`
    + `<a class="race-name" href="/${r.code}/" tabindex="-1" aria-hidden="true" lang="${esc(htmlLang(r.code))}" dir="${l.dir}">${esc(l.endonym)}</a>`
    + `<span class="race-g" aria-hidden="true">${gamesN(r.n)}</span></li>`;
};
export function pageRace(d) {
  d = quiet(d);
  d = Object.assign({}, d, { page: "race", wall: true, lang: "en" });
  const coin = raceCoin;
  const body = `${headerSub(d)}
<main class="main main-race">
${wallLine(d.langs, "h1", null, d.own).replace('class="brand-n"', 'class="brand-n race-h"')}<ol class="race" role="list">
${d.race.map(coin).join("\n")}
</ol>
</main>
${footer(d)}
${sheetAdd(d)}`;
  return doc({ lang: "en", cls: "pl-race", title: "Languages · Play Logicers", canonical: d.site + "/langs/",
    desc: "Every language of Play Logicers, ranked by how much it is played today.",
    jsonld: graph([itemList("Play Logicers", d.race.map((r) => ({ url: d.site + "/" + r.code + "/", name: pageName(r.code) })))]), body, data: pageData(d) });
}

/* ---- the claim (chat J, 20 Nov 2026, plan 2.20). Since chat N (22 Nov 2026) in the game's language, every word from the
   words files (claim.*): a maker who reads no English can claim (Khayyam: "a maker who doesn't speak English, how do they
   proceed?"). The page is the game's language page's own: its name, its head and foot. ---- */
const claimErrs = (L, keys) => keys.map((k) => `<p class="claim-err" data-e="${k}" role="alert" hidden>${T(L, "claim.e_" + k)}</p>`).join("\n");
const claimOk = (L) => `<section class="claim-ok" id="claim-ok" aria-labelledby="claim-ok-h" hidden>
<h2 class="claim-step-h" id="claim-ok-h">${T(L, "claim.ok")}</h2>
<p class="claim-p claim-joined" hidden>${T(L, "claim.joined")}</p>
<div class="claim-keybox" hidden>
<p class="claim-p">${T(L, "claim.key")}</p>
<div class="claim-code"><code class="claim-key" id="claim-key" dir="ltr"></code><button class="btn btn-copy" type="button" data-copy="claim-key">${T(L, "claim.copy")}</button></div>
</div>
<a class="btn btn-send claim-edit" href="/maker/?l=${esc(L)}">${T(L, "claim.edit")}</a>
</section>`;
const claimOther = (L) => `<p class="claim-other">${TM(L, "claim.other", { mail: `<span class="mail" dir="ltr">${esc(CONTACT)}</span>` })}</p>`;
function claimHead(L, g) {
  return `<h1 class="claim-h">${TM(L, "claim.h", { game: `<span class="claim-name" dir="auto">${esc(g.name)}</span>` })}</h1>
<p class="claim-p">${T(L, "claim.intro")}</p>`;
}
/* the claim pages' and the form's page: the language page's head (its name, "by Logicers", Add a game) and foot */
const OWN_CLAIM = /^claim\./, OWN_MAKER = /^(claim|maker)\./;
function claimDoc(d, title, body, page, more, own) {
  return doc({ lang: d.lang, cls: page === "maker" ? "pl-maker" : "pl-claim", title: title + " · Play Logicers", noindex: true, script2: ASSET.maker, body,
    data: pageData(d, Object.assign({ page }, more), own) });
}
/* /claim/?g=<id>: the line for the page's head, then the check */
export function pageClaim(d) {
  const g = d.game, L = g.lang;
  d = Object.assign({}, d, { lang: L, wall: false, page: "claim", back: `/${L}/g/${g.slug}/`, backName: g.name });
  const body = `${headerSub(d)}
<main class="main main-claim">
<article class="claim" data-game="${esc(g.id)}">
${claimHead(L, g)}
<ol class="claim-steps">
<li class="claim-step">
<h2 class="claim-step-h">${T(L, "claim.s1")}</h2>
<p class="claim-p">${TM(L, "claim.s1_p", { head: '<code dir="ltr">&lt;head&gt;</code>', url: `<span class="claim-url" dir="ltr">${esc(g.url)}</span>` })}</p>
<div class="claim-code" hidden><code class="claim-line" id="claim-line" dir="ltr"></code><button class="btn btn-copy" type="button" data-copy="claim-line">${T(L, "claim.copy")}</button></div>
<button class="btn btn-send claim-get" id="claim-get" type="button">${T(L, "claim.get")}</button>
</li>
<li class="claim-step">
<h2 class="claim-step-h">${T(L, "claim.s2")}</h2>
<p class="claim-p">${T(L, "claim.s2_p")}</p>
<button class="btn btn-send claim-check" id="claim-check" type="button" disabled>${T(L, "claim.check")}</button>
</li>
</ol>
${claimErrs(L, ["nocode", "nometa", "noopen", "moved", "busy", "nogame", "server"])}
${claimOk(L)}
${claimOther(L)}
</article>
</main>
${footer(d)}
${sheetAdd(d)}`;
  return claimDoc(d, fill(L, "claim.h", { game: g.name }), body, "claim", { game: g.id }, OWN_CLAIM);
}
/* /claim/<token>/: the single-use link of the weekly email; nothing is used until the button is pressed (a mail program
   that opens links to look at them claims nothing). A link that works no more: in the browser's language (d.lang). */
export function pageClaimLink(d) {
  const g = d.game, L = g ? g.lang : d.lang || "en";
  d = Object.assign({}, d, { lang: L, wall: false, page: "claim", back: g ? `/${L}/g/${g.slug}/` : null, backName: g ? g.name : null });
  const body = `${headerSub(d)}
<main class="main main-claim">
<article class="claim"${g ? ` data-game="${esc(g.id)}" data-token="${esc(d.token)}"` : ""}>
${g ? `${claimHead(L, g)}
<button class="btn btn-send claim-token" id="claim-token" type="button">${T(L, "claim.it")}</button>
${claimErrs(L, ["token", "busy", "server"])}
${claimOk(L)}` : `<h1 class="claim-h">${T(L, "claim.used_h")}</h1>
<p class="claim-p">${TM(L, "claim.used_p", { claim: T(L, "claim") })}</p>
<a class="btn btn-send" href="/">Play Logicers</a>`}
</article>
</main>
${footer(d)}
${sheetAdd(d)}`;
  return claimDoc(d, g ? fill(L, "claim.h", { game: g.name }) : word(L, "claim"), body, "claimlink", { game: g ? g.id : null }, OWN_CLAIM);
}
/* /maker/: the maker's form (maker.js builds it from the key on the device), in d.lang: ?l=, else the browser's language */
export function pageMaker(d) {
  const L = d.lang || "en";
  d = Object.assign({}, d, { lang: L, wall: false, page: "maker" });
  const body = `${headerSub(d)}
<main class="main main-maker">
<div class="maker" id="maker">
<h1 class="claim-h">${T(L, "maker.h")}</h1>
<section class="maker-nokey" id="maker-nokey" hidden>
<p class="claim-p">${TM(L, "maker.nokey", { claim: T(L, "claim") })}</p>
<form class="maker-keyform" id="maker-keyform" autocomplete="off">
<label class="fld"><span class="fld-l">${T(L, "maker.key")}</span><input name="key" autocomplete="off" spellcheck="false" maxlength="40" required dir="ltr"></label>
<button class="btn btn-send" type="submit">${T(L, "maker.open")}</button>
<p class="claim-err" data-e="key" role="alert" hidden>${T(L, "maker.e_key")}</p>
<p class="claim-err" data-e="busy" role="alert" hidden>${T(L, "maker.e_busy")}</p>
<p class="claim-err" data-e="server" role="alert" hidden>${T(L, "claim.e_server")}</p>
</form>
</section>
<section class="maker-main" id="maker-main" hidden>
<form class="maker-namef" id="maker-namef">
<label class="fld"><span class="fld-l">${T(L, "maker.name")}</span><input name="name" maxlength="60" required></label>
<button class="btn btn-send" type="submit">${T(L, "maker.save")}</button>
<p class="maker-msg" role="status" hidden></p>
</form>
<a class="btn maker-pagelink" id="maker-page" href="/" hidden>${T(L, "maker.page")}</a>
<div class="maker-games" id="maker-games"></div>
<p class="claim-other">${TM(L, "maker.note", { mail: `<span class="mail" dir="ltr">${esc(CONTACT)}</span>` })}</p>
<button class="btn maker-forget" id="maker-forget" type="button">${T(L, "maker.forget")}</button>
</section>
</div>
</main>
${footer(d)}
${sheetAdd(d)}`;
  return claimDoc(d, word(L, "maker.h"), body, "maker", { kinds: KINDS, kindNames: Object.fromEntries(KINDS.map((k) => [k, word(L, "cat." + k)])),
    langNames: Object.fromEntries(LANGS.map((l) => [l.code, l.endonym])) }, OWN_MAKER);
}

/* nothing here (404): in a language, with its rows under the line; else the wall's languages */
export function pageNotFound(d) {
  d = quiet(d);
  d = Object.assign({}, d, { page: "nf" });
  if (!d.lang || !d.byKind) {
    const w = Object.assign({}, d, { lang: "en", wall: true });
    const body = `${headerSub(w)}
<main class="main main-nf">
<p class="nf">${T("en", "nf")}</p>
<ul class="langs" role="list">
${(d.langs || []).slice().sort((a, b) => b.games - a.games).map((x) => langTile(Object.assign({}, LANG.get(x.code), { games: x.games }))).join("\n")}
</ul>
</main>
${footer(w)}
${sheetAdd(w)}`;
    return doc({ lang: "en", cls: "pl-nf", title: word("en", "nf") + " · Play Logicers", noindex: true, body, data: pageData(w) });
  }
  const kinds = kindOrder(d.byKind);
  const body = `${headerSub(d)}
<main class="main main-nf">
<p class="nf">${T(d.lang, "nf")}</p>
${rowLg(d)}
${kinds.map((k) => rowKind(d, k, d.byKind[k], ROW_MAX)).join("\n")}
</main>
${footer(d)}
${sheetAdd(d)}`;
  return doc({ lang: d.lang, cls: "pl-nf", title: word(d.lang, "nf") + " · " + pageName(d.lang), noindex: true, body, data: pageData(d, { lgLang: d.lgLang }) });
}

/* the queue "/admin/" (English; admin.js does the rest) */
export function pageAdmin(d) {
  d = Object.assign({}, d, { lang: "en", page: "admin" });
  const body = `<main class="admin" id="admin">
<header class="admin-top">
<p class="brand"><span class="brand-play">Play</span> <span class="brand-lang">Logicers</span></p>
<h1 class="admin-h">Queue</h1>
</header>
<p class="admin-rule"><b>The rule.</b> ${esc(RULE)} Not daily is no reason to turn a game down: list it with \u201cNew puzzle every day\u201d off. A \u201cNot daily\u201d report: mark it so, or Done.</p>
<form class="admin-key" id="admin-key" autocomplete="off">
<label class="fld"><span class="fld-l">Key</span><input name="key" type="password" autocomplete="off" spellcheck="false" required></label>
<button class="btn btn-send" type="submit">Open</button>
<p class="admin-msg" role="alert" hidden></p>
</form>
<div class="admin-bar" hidden>
<span class="admin-role"></span>
<label class="admin-remember" hidden><input name="remember" type="checkbox"> Remember on this computer</label>
<button class="btn admin-lock" type="button">Lock</button>
</div>
<nav class="admin-filters" aria-label="Filters" hidden>
${[["todo", "To do"], ["left", "Left for Khayyam"], ["reports", "Reports"], ["dead", "Dead links"], ["edits", "Edits"], ["lists", "Lists"], ["comments", "Comments"], ["tell", "To tell"], ["all", "All"], ["numbers", "Numbers"], ["searches", "Searches"]].map(([f, t]) => `<button class="admin-filter" type="button" data-filter="${f}" aria-pressed="false"${f === "tell" || f === "searches" ? " hidden" : ""}>${t}<span class="admin-filter-n"></span></button>`).join("\n")}
</nav>
<section class="admin-cards" id="admin-cards" aria-live="polite"></section>
<button class="btn admin-more" type="button" hidden>More</button>
</main>`;
  return doc({ lang: "en", cls: "pl-admin", title: "Queue · Play Logicers", noindex: true, script: ASSET.admin, body,
    data: { lang: "en", site: d.site, page: "admin", kinds: KINDS, langs: LANGS.map((l) => ({ code: l.code, endonym: l.endonym })),
      reasons: ["notgame", "broken", "unsafe", "copy", "other"] } });      // "Not daily" is no reason since 26 Nov 2026 (chat Beyond: a mark, admin.js REJECT)
}
/* what src/space_pages.js (chat Lists, 7 Dec 2026) draws with */
export { doc, pageData, headerSub, footer, sheetAdd, icon, T };
