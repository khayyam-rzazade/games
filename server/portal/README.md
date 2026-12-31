# Play Logicers — the server (server/portal)

A Cloudflare Worker (`logicers-portal`) with its own D1 database (`logicers-portal`). It serves every page of
`play.logicers.com` from the server (the wall, a page per language, a page per kind, a page per game, About, the queue), the
JSON the pages and the future app read, the counters, the "add a game" flow with its automatic look at the page, the queue
with its two keys, and a nightly job (link checks and tidying). The look (CSS, JS, icons, fonts) is the folder `portal/` at
the top of the repository (chat B), uploaded with the Worker.

Never kept: an IP address, a user agent, the device's id. Workers Logs stay off.

The plan and the contract: the project doc `claude/play-logicers-plan.md`, sections 2 and 3. Chat A, 19 Nov 2026.

## Set it up (first time), from Terminal — about fifteen minutes

Do this once F has checked everything and `portal/` (chat B) is in the games folder: the deploy uploads it.

**1. Install and sign in**

```
cd ~/games/server/portal
npm install
npx wrangler login
```

The last line opens the browser: sign in to Cloudflare with the account that holds `logicers.com`.

**2. The database**

```
npx wrangler d1 create logicers-portal
```

It prints a few lines with `database_id = "…"`. Open `wrangler.jsonc` in this folder and put that id in place of
`PASTE THE ID FROM npx wrangler d1 create logicers-portal HERE` (keep the quotes). Save. The tables make themselves on the
first visit.

**3. The three secrets**

Each is a long random password made on the spot: run the `openssl` line, copy what it prints, run the `secret put` line and
paste it when asked.

```
openssl rand -base64 32
npx wrangler secret put PORTAL_KEY
openssl rand -base64 32
npx wrangler secret put ADMIN_KEY
openssl rand -base64 32
npx wrangler secret put REVIEW_KEY
```

- `PORTAL_KEY` scrambles the day's device ids before they are kept for the night. Set it before the first visitor and do
  not change it after (a change only resets the day's "counted once" memory, nothing is lost). Without it nothing is
  counted.
- `ADMIN_KEY` is your key for `play.logicers.com/admin/`: everything, including Hide, Delete and the import. Keep it in
  your password manager. The queue page never remembers it.
- `REVIEW_KEY` is the weekly review's key: it can put games on the list, reject, leave them for you, edit a card and show a
  game again, never hide, delete or import, never change the address of a game that has been on the list, and it never
  sees the senders' emails. In the Claude desktop app's built-in browser (Cmd+Shift+B; not Chrome), open the queue once
  with it and tick "Remember on this computer", so the Monday task can open it there.

**4. Deploy**

```
npx wrangler deploy
```

This also sets the address `play.logicers.com` (the `routes` line), the game of the day at 00:00 and the nightly job at 02:10 UTC (the `triggers`
line). Check it: open `https://play.logicers.com/health`. It should say
`"db":true,"key":"secret","admin":true,"review":true,"assets":true`.
Then open `https://play.logicers.com/`: the six languages of Logicers are open at once (their games come from
`src/logicers.js`).

**5. The starting lists**

The files `seed/<lang>.json` (chats S1–S4) go in with one command; it asks for the admin key (nothing shows while you type):

```
npm run import
```

It says how many were added, updated and skipped (with why), and which languages opened (a language opens with its first
listed game: 1 since 25 Nov 2026, it was 5; `OPEN_AT` in `src/db.js`).
The first nights read every listed game's title and description: a starting game whose page carries a blocklist word (an
innocent "bet" in a title, say) is hidden with a "Blocklist" card under Dead links; Show again, and that word stays quiet.
The blocklist reads a page in the game's own language: an everyday word there is no hit (Swedish "sex" is six); the exceptions are `EVERYDAY` in `src/check.js`.
Running it again changes nothing that is already there except a starting game's name, kind, line and maker. One file:
`npm run import -- seed/es.json`.
A new batch is one short command (chat Q6, 18 Dec 2026: a list of 62 files broke when it was copied): `npm run langs` sends only the games
checked since the day written in `package.json` (`import.mjs --since 2026-12-23`). The chat that closes the next batch changes that day.
If it stops half-way, the same command again goes on: what is already there is not added twice.

**6. Once, in the Cloudflare dashboard**

1. **Workers Logs stay off.** Workers & Pages, `logicers-portal`, Settings, Observability: logs and traces off (the
   settings file says so; this is only a look).
2. **A push deploys it by itself (recommended).** Workers & Pages, `logicers-portal`, Settings, Builds, Connect the GitHub
   repository: root directory `server/portal`, watch paths `server/portal/*` and `portal/*`, as `logicers-studio` is
   connected. Without this, a change to `portal/` or here needs `npx wrangler deploy` from this folder: a push alone changes
   GitHub Pages, not `play.logicers.com`.

## Reach in search (29 Nov 2026)

- **The line under the name:** every language page shows one quiet line in the head, under the page's name: what the page is,
  in the words people type (`seo.lede` in each `words/<code>.json`; Azerbaijani "Azərbaycanca gündəlik oyunlar: hər gün yeni oyun.
  ..."). No "Wordle" in it: that word stays in `seo.words_t` and `seo.words_d`, the Words page's title and description only.
- **The kind pages' lines** (the same day): each kind page shows its own quiet line under its name (`seo.kind.<kind>`, 8 per
  language, e.g. "Azərbaycanca gündəlik söz oyunları: hər gün yeni oyun. ..."), and the line is the page's description, except
  on the Words page, which keeps `seo.words_d`.
- **Titles and trail (chat Trail, 6 Dec 2026):** a language page's title is `{seo.daily} · {page name}`, a kind page's the first part of `seo.kind.<kind>` (up to its colon) and ` · {page name}` while it fits in 60 characters (`kindTitle` in `pages.js`; no colon, or the Words page: as before); JSON-LD: WebSite on the wall only, a BreadcrumbList on kind and game pages (`test/test_trail.mjs`).
- **Links (chat Links, 6 Dec 2026):** a kind has real pages `/<lang>/<kind>/2/`, `/3/` … of `KIND_MAX` (60) games each in the API's order (More is a link that `portal.js` still takes over; page 1 alone keeps Logicers' own tiles; `/1/` goes to the kind, a page past the end is a 404; each page is in the language's sitemap); a game page shows the four games that follow it in the kind; the games that play inside Play (`insideOf`) come first in `rowOrder`, the inside page's rail and the dice (`DICE_INSIDE_MIN`); claim links are `nofollow` (`test/test_links.mjs`).
- **The share picture (22 Dec 2026):** a link to the home, a language, a kind (its pages 2, 3 … too) or a topic shows one large picture in a
  chat and on X: `portal/a/share.jpg`, 1200 x 630, under 150 KB. Its only words are "Play" and "Logicers", so it serves every language
  (`pages.js SHARE`, `ogPic`; a game's page keeps its own). `scripts/share.py` draws it. A new one: put it in place, then `npm run stamp`
  (`test/test_small.mjs`).
- **Game pages on Google (30 Dec 2026):** a game's page goes to Google when it has a text of its own (`games.how`) or stands in `KEEP`
  (`src/google.js`: pages people found there in Nov and Dec). The others stay on Play and tell Google alone `noindex, follow` (a `googlebot`
  meta and header); other search engines may show them. Write a page's text and it is in again by itself. Until `OUT_UNTIL` the pages that
  went out stay in the sitemap with `OUT_DAY`, so Google reads them again. Hidden, dead and rejected games answer 410 with `noindex`; the
  inside page and the maker's page stay `noindex`. Why: `claude/search-console-4dec.md`, "29 Dec: why". Tests: `test/test_google.mjs`.
- **Guides (30 Dec 2026):** `/en/guide/<id>/` compares games of one kind in a few short lines (`src/guides.js`, `pages.js pageGuide`); only
  games listed today show; each of them links to it from its page; it is in the English sitemap. To add one: an entry in `GUIDES`. Open each
  game first, and write short, plain lines. Tests: `test/test_guides.mjs`.
- **Khayyam's page (30 Dec 2026):** `/khayyam/` (`src/khayyam.js`, `pages.js pageKhayyam`): photo, who he is, his work. A game page with
  a text and each guide carry his name and small photo with a link to it (`byline()`). No page of Play names an AI helper; his name
  stands there with his yes. No text says that he played each game himself. Tests: `test/test_khayyam.mjs`.
- **IndexNow:** `vars.INDEXNOW_KEY` in `wrangler.jsonc` (public by design; the Worker answers it at `/<key>.txt`). Every night
  (`cron.js`, after the link check) one message tells Bing, Yandex, Seznam, Naver and the other IndexNow engines what is new,
  changed or gone since the last message they took: the first night every page, then the games listed, claimed or gone, with
  their language and kind pages. The time is kept in the table `marks` (row `indexnow`). A refused message (not 200 or 202) is
  sent again the next night. To stop it: `"INDEXNOW_KEY": ""` and push. Google is not in IndexNow: it reads the sitemaps
  (Search Console has `https://play.logicers.com/sitemap.xml`).
- **Playdle** (the same day), `/playdle/`: one English page listing every site that collects daily games like Wordle, for
  players (how many games, what each offers) and for makers (how to list a game there, what it costs, how long it takes), with
  Play Logicers among them, marked "Ours". The list is `src/playdle.js` (`HUBS`, opened by hand on `PDL_CHECKED`): to change a
  number or a line, edit it there, set `PDL_CHECKED` and `PDL_CHECKED_TEXT` to the day, and push. Every page's foot links it,
  About names it, it is in `/sitemap-root.xml` and in IndexNow's first message. Tests: `test/test_playdle.mjs`.

## Topics (chat Topics, 6 Dec 2026; claude/play-findability-6dec.md)

People type a topic with "like Wordle" ("dle games anime"), so each topic has a page in those words: `/en/anime/`.
- **The vocabulary** is `src/topics.js`: 26 topics (`anime movies tv video-games pokemon football basketball american-football
  baseball hockey motorsport flags countries cities history science animals food cars books art math sudoku crossword chess
  kids`; `football` is soccer), each with its English name and one line in the pattern of the kind lines; none has a kind's name.
  English only for now (`TOPIC_LANGS`): another language opens when its names and lines are written there.
- **A game's topics** (0 to 3) are in the table `tags (game, tag)`. They come from `seed/tags-<lang>-<n>.json`
  (`[{ "url": "<the seed's address>", "tags": ["anime"] }]`, written by the chats Tag1 and Tag2; the import and the seed tests
  leave these files out). After the deploy that has the table: `node scripts/tags.mjs` (checks and counts, sends nothing), then
  `node scripts/tags.mjs --send` (asks for the admin key; `POST /admin/tags`, 200 a call). Sending again changes nothing; a
  corrected file corrects (each game's topics become the file's). A deleted game takes its topics with it.
- **A topic's page** opens once 12 listed games carry it (`TOPIC_MIN`): its name, its line, the games in row order (those that
  play inside first), 60 a page as the kinds (`/en/anime/2/` …, More a link `portal.js` takes over), its title from the line
  ("Daily anime games in English · Play English"), the line as description, the list and the trail in JSON-LD, every page in the
  language's sitemap; under 12 games, or in another language: 404.
- **Where they show:** one row of chips (names only) on `/en/` after From Logicers; on a kind page, under its line, the topics
  that have games of that kind; on a game page, its topics beside its kind. Only topics with a page. Tests: `test/test_topics.mjs`.

## How a game plays (22 Dec 2026; claude/play-pages-22dec.md)

In December Google stopped showing about a third of the English game pages: a page had one line of its own. A page can now carry two to
four sentences on how its game plays, under its buttons.
- **The texts** are in `seed/how-<lang>-<n>.json` (`[{ "slug": "daily-orbs", "how": "…" }]`, the slug from the page's address), 120 to 480
  characters, whole sentences, written by someone who opened the game, in our own words. The import and the seed tests leave these files out.
- **To send them:** `node scripts/how.mjs` (checks, sends nothing), then `node scripts/how.mjs --send` (asks for the admin key; `POST /admin/how`).
  Sending again changes nothing; a corrected file corrects; `""` takes a text off.
- **Where it shows** (`src/how.js`): `games.how` on the game's page; its description for Google is the line and the sentences that fit in 155
  characters; the page's data carries it; `games.how_at` moves the page's day in the sitemap and tells IndexNow. Tests: `test/test_how.mjs`.

## Lists (chat Lists, 7 Dec 2026; claude/play-lists-6dec.md)

A **list** is a named set of games at its own link, made by anyone with no sign-in: alone (my games, played in one run), shared
(a teacher's set; a QR code on a classroom screen; an embed on another site), together (people join with a name; the table says
who played today). On the page the word is List; in the code and the addresses it is `space` (`src/spaces.js` the server,
`src/space_pages.js` the pages, plain until chat Look redraws them; `src/qr.js` the QR code). This section is the contract chats
Look and Mine build on.

**What a list has.** A code: 10 letters and digits drawn by the server from `23456789abcdefghjkmnpqrstvwxyz` (the rooms' alphabet).
The link is the permission to see it. A name (1–40 characters), a line (0–60), the maker's name (0–30), the language of its words
(the page it was made on; never changed), 1–40 games of Play in the maker's order (any language, Logicers' own too; a game taken off
Play stays in the list's order and shows again if it comes back), joining on or off (on by default), live or hidden, featured or
not. **The key** is drawn on the device when the list is made: 32 characters `[A-Za-z0-9_-]` (24 random bytes, base64url). The
server keeps only HMAC-SHA256(`PORTAL_KEY`, `sp-key|<code>|<key>`) in `spaces.key_hash`, as `makers.key_hash` is kept; the same key
in two lists makes two hashes. The key edits, adds a game, removes a member, deletes the list. A wrong key changes nothing (`key`,
403); 20 wrong keys in ten minutes from one address: `busy`. The device always keeps the keys of the lists it made; the make sheet
shows the edit link once: `/s/<code>/#k=<key>` (the part after `#` never reaches the server). **A member** joins with a name and a
token drawn on the device (the key's shape), kept as HMAC of `sp-tok|<code>|<tok>`; the server gives it a public id of 8 letters.
**Played**: a member's device sends its memberships with each `/api/hit`; a list that holds the game gets (member, game, the
device's own day), taken only within one day of UTC's; the first mark of a day stands. Play cannot see a score inside another
maker's game, so the table says played or not. **A result** (behind `SPACE_RESULTS`, `"0"` in `wrangler.jsonc` at the start: none
taken, none shown): what the game gave, pasted by a member; other members see it only once they have played that game that day.

**What the device keeps** (for Look and Mine to agree on): `localStorage["portal.lists"]` = `{ v: 1, made: { <code>: <key> },
joined: { <code>: { tok, id, name } } }`. My Logicers carries it in its locked box as `logicers-play:lists` (chat Mine), merged both
ways, so a list made on one device can be edited on another with the same code. How: "Lists in My Logicers" below.

**For Look (the device).** `/api/hit` carries `sp` (the joined lists only, `[[code, tok], …]`) and `day` (portal.js `localDay()`).
A list's run crosses languages, and the inside page's Next game reads `portal.run` only for its own language (`paintInside`:
`r.lang === LANG`): the list's page must hand the run over so that check passes for each game (for example `portal.run` written
with each opened game's language, or a list's run kept apart and read there too). The list's page draws its actions hidden; space.js
shows them. Nothing on these pages may use a word beyond Play's and the 12.

**On the device (chat Look, 7 Dec 2026).** `portal/a/space.js` and `space.css` (a list's page loads them; a language's, kind, topic and game page name them in the data's `sp` and portal.js loads them when New list or add to a list is tapped); portal.js draws the device's lists after New list on a language's page at once from `portal.spc` (this device's cache of each list's name, count and first coins; never synced), then from `/api/sp/few`, shows add to a list (`.game-sp`, `.tile-sp`) where the device holds a key, sends `sp` and `day` with each play, and lets the inside page's Next game follow a list's run (`portal.run` with `sp` and `name`) in any language, its back button to the list; tests `test/test_look.mjs`, browser `portal/tests/check.py --only-look`.

**Calls.** POSTs come from Play's own pages only (the Origin rule, `origin`), as JSON of at most 8 KB; answers are `{ ok: true, … }`
or `{ ok: false, e, field?, game? }`. A day is `YYYY-MM-DD`, the device's own, taken within one day of UTC's (else `field` with
`field: "day"`); none given: UTC's.

| Call | Body or query | Answer and errors |
|---|---|---|
| `POST /api/sp/make` | `{ key, lang, name, games, line?, maker?, join? }` (`join` 1 or 0) | `{ code, page }`; one card in the queue (kind `space`, filter Lists). `field` (with `field`: `key lang name line maker games join`), `link` and `words` (with `field`), `nogame` (with `field: "games"` and the `game`: not listed, or not one that plays inside Play: chat Playlist), `full` (409, more than 40 games), `busy` (429: 10 lists a day from one address, 2,000 a day over everyone, 20 an hour in one running copy), `server` (503: `PORTAL_KEY` unset) |
| `POST /api/sp/edit` | `{ code, key, name?, line?, maker?, games?, join? }` | `{}`; the same rules as make; a change of the name, line or maker's name writes a card, a change of the games or the switch does not. `key` (403), `gone` (404), `hidden` (410), `busy` |
| `POST /api/sp/add` | `{ code, key, game }` | `{ n }` (games now); the game at the end, once (already there: nothing changes). `field`, `nogame` (not listed, or not one that plays inside Play), `full` (409), `key`, `gone`, `hidden`, `busy` |
| `POST /api/sp/delete` | `{ code, key }` | `{}`: the list, its members, marks and cards, at once (a hidden list too). `key`, `gone`, `busy` |
| `POST /api/sp/join` | `{ code, tok, name }` | `{ member, name }`; the same token again renames (if the name is free). The name: 1–20 characters, the rooms' name rule (`server/rooms/worker.js` `nameOk`: none of the characters of markup, paths or links, no control or zero-width character, one character that is not a space, `'`, `.` or `-`), no link, Play's blocklist in the list's language; no two alike once folded (NFKC, lower case, no spaces). `field` (`tok`, `name`), `link`, `words`, `taken` (409), `full` (409: 300 members), `nojoin` (403: joining is off), `gone`, `hidden`, `busy` (300 joins in ten minutes and 600 a day from one address: a school is one address), `server` |
| `POST /api/sp/leave` | `{ code, tok }` | `{}`: the member and its marks, at once (a hidden list too). `nomember` (403) |
| `POST /api/sp/kick` | `{ code, key, member }` | `{}`: the key removes a member and its marks. `field` (`member`), `key` |
| `POST /api/sp/table` | `{ code, tok? \| key?, day? }` | `{ day, me, games, members: [{ id, name, you, n, ticks, streak }] }`: for a member (`me` its id) or the key (`me` null); `games` the list's listed games; `n` how many of them the member played that day, `ticks` which; `streak` the days in a row with one played, ending that day (or the day before, while today is still to play); me first, then by `n`, then `streak`, then the name. `nomember` (403: neither a member nor a key), `key`, `field`, `gone`, `hidden`, `busy` |
| `POST /api/sp/member` | `{ code, tok? \| key?, member, day? }` | `{ day, member: { id, name }, ticks, results: { <game>: text } }`: one member's games of the day; `results` only with `SPACE_RESULTS` `"1"`, only for a member asking (not the key), and only the games the asker has played that day (its own: all). `nomember` (404: no such member), as table |
| `POST /api/sp/result` | `{ code, tok, game, text, day? }` | `{}`: a member's result for a game of the list on its day (the mark too, if the play was not counted here); again: it replaces its own; `text: ""` takes it off. The text: links taken out first (a share text often ends with its address), then at most 300 characters and 15 lines, no `@`, no 7 digits in a row, Play's blocklist. `noresults` (404: `SPACE_RESULTS` is not `"1"`), `field` (`text`, `day`), `words`, `link`, `nogame` (not in the list, or off Play), `nomember` |
| `POST /api/sp/report` | `{ code }` | `{}`: one card for Khayyam (one open at a time a list). `busy` (20 in ten minutes from one address) |
| `GET /api/sp/<code>` | | `{ space: { code, name, line, maker, lang, join, members, featured, results, page, games: [{ id, slug, lang, name, kind, url, page, ring, pic, logo, inside, daily, logicers }], run: [{ id, url, inside, lang, name, kind, ring, pic, logo }] } }` (`games` in the maker's order; `run` those that play inside Play first, then the others: chat Playlist): counts as opened. `hidden` (410), `gone` (404), `busy` (600 unknown codes an hour from one address: a school is one address) |
| `GET /api/sp/few` | `?c=<code>,<code>…` (at most 20) | `{ lists: [{ code, name, n, coins: [{ id, kind, ring, pic, logo }] }], hidden: [codes], gone: [codes] }`: the device's own and joined lists beside Yours, each with its first 4 coins, in the order asked; not counted as opened |
| `POST /api/hit` | `{ game, id, sp?: [[code, tok], …], day? }` (at most 20 pairs) | as before (`{ counted }`); each live list the device is a member of that holds the game, a listed one, gets the day's mark. A robot, a wrong token, a hidden list, a day more than one away: no mark |
| `POST /admin/queue` | `{ key, filter: "lists", before? }` | `{ cards: [{ space: true, code, name, line, maker, lang, games, members, join, state, featured, made, edited, opened, page, rows: [{ id, text, made }] }], next, open: { …, lists } }`: the lists with an open card (`made: …`, `edited: …`, `report`), oldest first, then the featured, then the hidden; 20 a page; both keys |
| `POST /admin/space` | `{ key, code, action }` | `{ role, card }`, or `{ deleted }` for `delete`. `done` (both keys: its cards closed); `hide` (its page and embed answer 410, "Nothing here."), `show`, `feature`, `unfeature`, `delete` (the admin key: `admin_only`, 403). `action`, `gone`, `key`, `busy` |

**Pages.**
- `/s/<code>/` (`/s/<code>` 301 to it): the list's name, maker, line; Play (a real link to the first game of the run: its inside
  page where it plays inside Play, else its own site in a new tab; portal.js counts it, `data-hit`); the games as Play's tiles in
  the run's order (those that play inside Play first: chat Playlist; Save on each); the actions drawn hidden for the device's script, `[data-sp="save share join leave report edit
  embed delete"]`; `#sp-today`, `.space-qr` (the QR code) and `#sp-table` empty for it. Title `{name} · {page name}`; canonical;
  `noindex` (meta and `X-Robots-Tag`) unless featured; CSP as every public page (never framed); never kept by the edge (an edit is
  live at once, a hidden list answers 410 at once). Hidden: 410 "Nothing here." in the list's language; none: 404. The page's data
  (`#pl-data`): `page: "space"`, `space: { code, lang, join, results, featured, games }`, `run`, `share` (the link), `qr`, `embed`
  (the HTML to copy: the frame and a plain link under it, the name escaped), and the words: the page's, the 12 `sp.*`, `claim.copy`,
  `claim.copied` (Copy, Copied) and `maker.e_blocked` ("Some of these words can't be used here.").
- `/s/<code>/embed/`: the name and up to 8 coins in a small frame, one link to the list on Play in a new tab; no script; CSP
  `default-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors *`
  and no `X-Frame-Options` (any site may frame it); `noindex`; kept by a browser 5 minutes; nothing counted but the list's day of
  being opened. Hidden: 410; none: 404.
- `/s/<code>/qr.svg`: the list's link as a QR code (byte mode, error correction M, the smallest version: 3 for a list's link), black
  on white, `default-src 'none'; sandbox`, kept a day; drawn from the code alone (the database is not asked).
- A language's page: its featured lists (`.row-spaces`, under Yours), for everyone; they are indexed and in the language's
  sitemap. About has a paragraph on what a list keeps and how to delete it.

**Words.** Twelve new keys at the end of `words/en.json`, outside the page set (a language without them shows English, key by key):
`sp.lists sp.new sp.name sp.join sp.leave sp.share sp.delete sp.embed sp.keep sp.taken sp.full sp.paste`. The words chats Wl1–Wl3
write them after each file's last key, all 12 in that order, within the lengths of `SP_WORD_MAX` (`test/test_sp_pages.mjs` holds
every file to it). Everything else on a list's pages is a word Play has.

**Kept.** `spaces` (the list), `spaces_members` (id, the token's keyed hash, name, its folded form, when), `spaces_marks` (list,
member, game, the device's day, when, the result): marks and results of this month and the last (UTC), deleted by the nightly tidy
(`cron.js`, part `spaces`); a member who leaves (or is removed) goes at once with its marks; the key or the admin deletes a list whole;
a list nobody opened (its page, its embed or `GET /api/sp/<code>`) for 365 days goes whole. No email, no address: the brakes
(`util.js` `BRAKE` `sp*`, in memory) and the caps per address and day (`nets`: `sp-make` 50, wide for a school of many teachers (Khayyam, 7 Dec 2026), `sp-join` 600) and over everyone
(`caps`: `spmake` 2,000, `spreport` 2,000). Tests: `test/test_sp.mjs` (the calls) and `test/test_sp_pages.mjs` (the pages, the embed,
the QR code read back by a decoder of the test's own, featuring, the queue, the words).

## The playlist (chat Playlist, 8 Dec 2026; claude/play-lists-6dec.md, "Playlist")

Khayyam: a list is the games he plays every day, from many sites, played one after another inside Play, the list's other games beside
the game, Next game when one is done; the games that do not let us show them inside go down the list; only games that play inside Play
may be added; add to a list while playing.

- **Only games that play inside Play go into a list.** `POST /api/sp/make`, `/api/sp/add` and a new game on `/api/sp/edit` take a game
  only where `insideOf` gives its inside page (listed, not Logicers' own, `frame = 1`, not switched off); anything else is `nogame`
  with the game. A game already in a list stays when its site later stops letting Play show it (Edit keeps it; the run puts it
  last). Logicers' own never plays inside Play (its progress would split from logicers.com), so it no longer goes into a list. The
  names list (`/api/<lang>/names`) gives such a game a seventh place, `1`; a tile drawn by the Worker carries `data-inside` (its
  inside page), as portal.js's tiles do. The New list sheet's search and "all of Yours" take only those; add to a list shows on a
  tile and on a game's page only for those.
- **The run's order** (`spaces.js` `runOf`, `db.js` `insideFirst`): the games that play inside Play first, then the others, each part
  in the maker's order; the list's page shows its tiles in that order (Edit keeps the maker's own). Each run entry carries the game's
  name and coin (`name kind ring pic logo`), for the playlist. My run (Yours, `portal.js` `runList`): Logicers' first game first (as
  before), then Yours' games that play inside, then the others.
- **The playlist on the inside page** (`pages.js` `pageInside`, `portal.js` `paintQueue`): in a run (the address ends in `#run`),
  `#in-q` shows the run's games, the one on screen marked (no link), a tick on each played today, an arrow on each that opens on its
  own site; a tap plays a game as Play does and counts. On a computer (1100 px and wider) a column in More's place, headed by the
  list's name (Yours on a language's run), a link back to it, with today's count; narrower, one line of coins under the game with
  Next game (`#run-q`) at its end, the bar's own hidden. Next game says its word from 768 px; at the end of a run "All played today"
  (`.in-fin`). After a minute on the page Next game pulses three times (`.is-ready`), then each minute (a still ring where motion
  is off): Play cannot see inside another site's game, so it cannot know the moment one ends.
- **One tap to play.** A list this device made or joined, in the row beside Yours, links to `/s/<code>/#play`: the list's page hands
  the run over and opens the first game of today that plays inside, counted, as a tap on Play would (`space.js`). Where the next game
  opens on its own site (a browser stops a tab opened without a tap) or all are played, the page stays, its Play ready. The inside
  page's back button leads to the list's page.
- **Add to a list while playing:** `.in-sp` in the inside page's bar, before the arrow, for everyone; a device with no list gets New
  list with the game. The page's data names space.js and space.css (`sp`), loaded on the tap.
- Words: none new (`run`, `run_done`, `mine`, `sp.lists`, `sp.new`). Tests: `test/test_playlist.mjs`; in Chrome, the whole way
  (phone, computer, light and dark, Arabic, German, 320 px): `node portal/tests/playlist.test.mjs` (from `~/games`; Playwright).

## Studio games on Play (chat Own, 7 Dec 2026; claude/play-lists-6dec.md)

Games made in the Logicers Studio (by.logicers.com) show on Play's language pages as listed games. The Studio's own directory,
`GET https://by.logicers.com/list?from=&n=` (n up to 100, `next` to page on), is the truth: **off there, off here**. The code is
`src/studio_in.js`; the nightly job runs it as the part `studio` (before New closes and the languages open).

**The switch.** `STUDIO_IN` in `wrangler.jsonc`, `"0"` until Khayyam turns it on: `"0"` reads nothing and writes nothing (the night
says `{ on: false }`). `POST /admin/studio { key, dry? }` (the admin key only) with `dry: true` shows what a night would do and
writes nothing, even while `"0"`: `{ add: [{ lang, name, maker, slug, url, kind, daily }], show, hide, update, skipped, clash, partial }`.
Without `dry`, `"0"` answers `{ ok: true, off: true }` and `"1"` runs the night now. A list that cannot be read answers 502 with
`e`: `studio_status`, `studio_fetch`, `studio_json`, `studio_shape`, `studio_next` or `studio_big`.

**What a Studio game is here.** A row of `games` like any other, no new column and no new table. `source` `studio`; `id`
`st-` and 16 hex digits of SHA-256 of `studio:<maker>/<game>` (so it is the same row every night, and within the 40 characters
every id route takes); `lang` the Studio's (en it tr es pt fr); `name` the title; `maker` the maker's Studio name; `url`
`https://by.logicers.com/<maker>/<game>/`, **always built here from the two validated slugs, never taken from the answer**;
`daily` 1 for the mode `daily`, 0 for `open`; `kind` once, from the template (number, line: numbers; pick, read, picture: knowledge;
rank and any other: other), and a kind, line or logo Khayyam sets on the card stays; `line` empty (a line would be a new word, so
`listable` asks none of a Studio game); `slug` from the title, free in the language, kept for life (a new title changes the name,
not the address); listed at once with the New ribbon.

**Always inside.** `frame` 1 and `frame_at` the Studio's origin. The Studio's game page may be framed by logicers.com alone; only
`/<maker>/<game>/embed/` may be framed by any site, so the inside page frames `<url>embed/` (`db.js` `frameSrc`) and its CSP
`frame-src` is the Studio's origin. The game's page on Play links the maker's name to the maker's Studio page,
`https://by.logicers.com/<maker>/` (`db.js` `studioMaker`; the maker's slug is the first part of the address), shows the contact
line and not the claim button (a Studio game is not claimed on Play: `/claim/?g=` and the claim API refuse it), and names the maker
in its JSON-LD. The nightly look (`cron.js`) and `POST /admin/frames` leave a Studio game alone (the list says if it lives, and
the game's page cannot be framed, so a look would read the frame wrong). `frame_off` is Khayyam's and is never touched.

**The night.** Read the whole list (30 pages of 100 at most). Skip an entry whose maker or game slug, language, title or maker's name
is not right, or hits the blocklist (`skipped`). Add what is new (a game that someone sent by the add form at the same address is
left as it is and counted as `clash`). Update the name, maker, daily and language of what is listed. Show again what the sync hid
and the Studio lists again. Hide what is listed here and not in the list. `check_state` is the marker: `studio` while listed by the
sync, `studio-off` when the sync hid it (with `off_at`); Khayyam's own hide leaves `studio`, so the night does not show it again,
and a game Khayyam shows that is off in the Studio is hidden again the next night. **A list that cannot be read changes nothing**
(a status, a page that is not JSON, `ok` not true, a wrong shape, a page number that does not move, no answer); **a list cut by the
page limit (`partial`) adds and updates what it read and hides nothing**; an empty list that was read whole is the truth: every
Studio game goes off. A night that changed something writes one closed `act` card (`studio: +2, updated 0, shown 0, hidden 1`); a
quiet night writes nothing. To take a Studio game off for good, hide it: a deleted row is added again while the Studio lists it.

Tests: `test/test_own.mjs`.

## Deploy again

```
cd ~/games/server/portal
npx wrangler deploy
```

After a change here or in `portal/` (unless Builds is connected). The secrets and the database stay as they are.

## The numbers of players: counted, not shown (21 Nov 2026)

`vars.SHOW_NUMBERS` in `wrangler.jsonc` is `"0"`: every play and every visit is counted as before, and no page, no page's
source and no public answer (`/api/counts`, `/api/langs`, `/api/<lang>/games`) says how many came. A coin shows its kind's
icon, the head has no "players today", a game's page has no numbers, the weekly email to a maker names none. A maker still
sees the days and countries of a claimed game, on the device that claimed it.

To look at what is counted: the queue page, `https://play.logicers.com/admin/`, either key, **Numbers**. By language: people
who opened its page and players sent to games (today in UTC, 7 days, in all); the last 14 days; the 40 games that sent most.

To show the numbers on the pages: set `"SHOW_NUMBERS": "1"` in `wrangler.jsonc` and push. Nothing else changes; `"0"` hides
them again. Locally: `--var SHOW_NUMBERS:1` (the browser check's sections 1 to 11 need it; section 12 needs a second
Worker with `0`, see the top of `portal/tests/check.py`).

## The vote for the game of the week: out for now (27 Nov 2026)

Khayyam: "for now just take it out". `vars.SHOW_VOTE` in `wrangler.jsonc` is `"0"`: a game's page draws no vote and `POST /api/vote`
answers 404 `not_found` (`src/util.js` `showVote`). The week's closing (cron.js) and the crown are as they were: with no votes there is
no winner. To bring it back: `"SHOW_VOTE": "1"` and push. Locally the browser check's Worker on 8787 needs `--var SHOW_VOTE:1`
(sections 10 and 20 look at the vote; section 21 looks at it gone on the second Worker).

## Search (chat S, 24 Nov 2026)

A language with 40 listed games or more, counted as the dice counts them (`db.js` `SEARCH_MIN`, `DICE_WHERE`), has a round
magnifier in the head of its page and its kind pages. It opens a sheet with a field: the page fetches `/api/<lang>/names` once
and matches on the device (`fold` and `rankOf`, the same text in `portal/a/portal.js` and `src/search.js`): the name's start,
then a word's start, then anywhere in it, then the maker or the kind's word; at most 24. A search that finds nothing goes to
`/api/miss` once, as words only. What people searched for and did not find: the queue page, the admin key, **Searches**.
On a phone, where four head buttons would push the page's name onto another line, the dice gives way to search. And on every
language page, search or not, the name is never cut inside its word (chat Q3, 27 Nov 2026): where the dice would cut it ("Play
Azərbaycanca" at 360 px), the dice gives way, and where even that is not enough the name is drawn a step smaller (two steps at
most); a language's name on the wall's tile likewise (three steps at most).

## Yours in My Logicers (chat M, 26 Nov 2026)

A language's page, a kind page and a game page open, once the page has settled, one hidden frame: the bridge to My Logicers,
`https://logicers.com/portal/bridge.html` (the files `portal/bridge.html` and `portal/bridge.js`; GitHub Pages publishes them on
logicers.com with every push, and this Worker does not upload them: `portal/.assetsignore`). Those three pages' CSP adds
`frame-src` for exactly that address (`src/pages.js` `BRIDGE`, `cspPlay`); every other page lets in no frame. The bridge says
whether the device keeps a My Logicers code and its Logicer number; with a code, Yours (saved games with when each was saved or
unsaved, the day each was played, the streak) is merged both ways (`pmMerge`, the same text in `portal/a/portal.js` and
`assets/js/me.js`) and kept on logicers.com under `logicers-play:mine`, which My Logicers carries inside its locked box to every
device with the code (the My Logicers Worker never reads it, and nothing changed there). Without a code nothing leaves the
device. Beside the flame, Logicers' mark leads to My Logicers (in the page's language where Logicers has it, else English), with
the Logicer number where it fits. When logicers.com does not answer, the page is as before. Locally: `--var BRIDGE:http://127.0.0.1:4197/portal/bridge.html`
(taken only with `ALLOW_ORIGINS` `localhost`), and `node portal/tests/me-site.mjs` serves logicers.com there (check.py section 18
starts it itself).

## Lists in My Logicers (chat Mine, 7 Dec 2026; claude/play-lists-6dec.md)

The keys of the lists a device made and its memberships in the lists it joined ride in My Logicers' locked box beside Yours, so a
list made on one device is edited on another with the same code. The same bridge, the same box, the same way; the My Logicers
Worker did not change (it never reads the box).

- **The record** (`lmClean`/`lmMerge`, the same text in `portal/a/portal.js` and `assets/js/me.js`, between `lists-merge: from here`
  and `to here`): `{ v: 1, made: { <code>: { k: key, n: the list's name, t } }, joined: { <code>: { tok, id, name: the member's name,
  n: the list's name, t } }, off: { made: { <code>: when }, joined: { <code>: when } } }`. `t` is when the entry last changed
  (ms); `off` says a list was deleted (made) or left (joined) at that time. `portal.lists` itself stays as Look wrote it (`readLists`
  keeps only `v`, `made`, `joined`).
- **The merge:** of one list's two entries the later `t` wins, a tie is the merging side's (`b`); an entry older than its list's
  `off` loses to it (so a list deleted or left on one device does not come back from a device that missed it), an entry made at that
  very moment stays (a key is never lost on a tie); an entry with no time (a device from before the times) has `t` 1 and loses to
  any end; a list's name is filled in, never blanked; times are cut to a day past now; at most 60 lists of each kind and 60 times off
  (the newest), off forgotten after 400 days. The same two lists on two devices are one membership: the later join wins, so both
  devices act as one member (the other member row stays on the list's table until a member is taken out).
- **The bridge** (`portal/bridge.js`): `hello` answers `lists` (the copy kept on logicers.com, `null` when none) beside `play`, only
  with a code; `put` takes `{ play }`, `{ lists }` or both, each merged into its own key (`logicers-play:mine`, `logicers-play:lists`),
  only with a code, and answers the merged copies. An older `me.js` (a page cached from before) leaves the lists for the next page.
- **My Logicers' script** (`assets/js/me.js`): `logicers-play:lists` goes in `open.lists`, never in the open record (the keys, codes,
  tokens and names are not on the server in plain: `test/test_mine_lists.mjs`, `me/tests/lists.test.mjs`); merged on the phone
  (`writeLists`, `mergeOpen`); when the box is too big for My Logicers' cap the lists go last (after Yours, the recent days and the
  check-ins' answers); Exit takes the key off the phone. `LogicersMe.lists()` and `listsMerge` are for the page and the bridge.
- **On the device** (`portal/a/portal.js`, after Look's `lists-store` block, which is untouched): `portal.lsync` (never synced)
  notes when each entry last changed, so a merge can tell a new entry from an old one: `window.PL.saveLists` (what `space.js`
  calls) is the same write followed by a look at what changed (new, changed, named, gone: stamped now; a device with no note yet
  stamps what it holds `t` 1). The list's name is the one `portal.spc` caches. A language page's `hello` merges what the bridge
  keeps into `portal.lists` (new lists and a changed membership written, an ended list taken off, the row drawn again) and sends
  the merged copy back when it holds something the bridge did not; `mePut` sends `lists` only when the device has some (or a time
  off). A list's own page has no frame (its CSP), so a change made there is stamped when it is made and reaches My Logicers at the
  next language, kind or game page.
- **My Logicers' page** (`me/me.js`): in the part "Play Logicers", under the saved games, the row **Lists** (the word is Play's own
  `sp.lists` in the six languages, key `play.lists`; nothing else is new, `play.note` is as it was): one tile per list (its name, or
  its code where the device has never seen the name), the lists made here first, then the joined, the newest first, 20 at most. A
  list made here opens `https://play.logicers.com/s/<code>/#k=<key>` (the edit link: the key after `#` never reaches a server, and
  the page adopts it once the server confirms it, as for any edit link; so the phone can edit the list at once, before a page of Play
  has handed over the keys); a joined list opens plain. A phone with lists and no saved game shows the part too.
- **Tests:** `test/test_mine_lists.mjs` (merge text, rules, cleaning, caps, the properties; the device's code run as the page runs
  it; two devices and the box end to end; the sources; the words) and `node me/tests/lists.test.mjs` (the real bridge and the real
  scripts in Chrome: nothing without a code, the box only, two phones, delete and leave, the cap, Exit, six languages at 320 px,
  light and dark); `node me/tests/lists-live.test.mjs` runs Play's real language page (the real Worker in that process) with the real bridge and
  My Logicers on two phones with one code: made and joined lists reach the other phone, a deletion and a leaving come back, a change
  made on a list's own page goes at the next language page. Neither is part of `npm test`; both need Chrome).

## Play it here (chat Inside, 27 Nov 2026; claude/play-here-27nov.md)

**What a game allows.** `games.frame` (1 may be shown in a frame of ours, 0 may not, NULL not known; the Worker adds the column on
its first request, `schema.sql` has it) is written by the add check and by the nightly look from the page the link ends on: its
CSP `frame-ancestors` decides if it has one (every policy must allow `*`, `https:`, logicers.com or play.logicers.com), else
`X-Frame-Options` (`DENY`, `SAMEORIGIN`, `ALLOW-FROM` all keep us out). `verdict()` lives in `src/check.js`
(`scripts/frames.mjs` uses it). A look the host held back (429, 503), a page that did not open and a move to another site change
nothing; a page whose own script only sends the top window away is fine (the sandbox stops it). A page whose own script refuses
the frame another way is a no (8 Dec 2026, "Khayyam's check as a player" below): `verdictPage()` / `framePage()`. `frame_off` (1: switched off) and `frame_at` (the origin the look ended
on) sit beside it; the nightly look never touches `frame_off`, so an off stays off even if the site later allows frames.
`node scripts/frames.mjs --send` (after a deploy: it asks for the admin key as `import.mjs` does) looks at every listed game and
sends the yes and no to `POST /admin/frames` `{ key, games: [{ id, result: "yes"|"no", final? }] }` (admin key only, <=500, a
`final` on another site than the game's is skipped as "moved").

**Playing inside.** Where `insideOf(game)` (`src/db.js`: listed, not Logicers', `frame = 1`, `frame_off = 0`) gives
`/<lang>/g/<slug>/play/`, Play and the big coin on the game page open that page in the same tab, and the small round arrow
beside Play (`open_site`) opens the game's own site in a new tab (it counts as Play does). Elsewhere nothing changed. The dice
list (`/api/<lang>/dice`: `[id, url, inside?]`), `/api/<lang>/games` (`inside`) and My run carry it, and My run's Next game is in
the inside page's bar (`#run`, the fragment `#run` keeps it there; `portal.js` `openAs`, `runNext`). The inside page is one slim bar
(back to the game's page, the small coin and name, the arrow, Next game in a run) over one iframe: `sandbox` with scripts,
same origin, forms, popups (that leave the sandbox) and modals, **never `allow-top-navigation`**; `allow="fullscreen; autoplay;
clipboard-write"`; the referrer kept; `noindex`; its CSP's `frame-src` is that game's origin only (and the one a move ended on,
`frame_at`), `frame-ancestors 'none'`, no bridge. It counts nothing the page does not. Not inside: a listed game of ours that
cannot play inside answers 302 to its page, anything else 404. On a phone, where the vote shows beside the arrow and its word
does not fit, the vote is its crown alone (`portal.js` `fitActs`, `.acts-tight`), so the row stays one line. About says that a game shown
inside keeps its own saved progress apart from the same game on its own site.

**The switch.** The maker's form (`/maker/`) has "Play it here" (`maker.frame`, `maker.frame_p`) under each listed game, on by
default, saved at once (`POST /api/maker/edit` `{ key, game, frame: true|false }`; anything else: 400 `field`; a card in the
queue as every maker edit). The admin key has the same switch on a game's card ("Playing here", `frame_off`/`frame_on`, admin key
only; the review key gets `admin_only`).

**The number of games.** On top of the wall, above Play Logicers: the sum of the wall's tiles (every open language's games,
the makers' only since 8 Dec 2026, as the race counts them), in English, live with the list and cached like the wall (`.brand-n`,
from 1, never a 0). Not players.

**"Play" as the key word.** `vars.PLAY_LOOK` in `wrangler.jsonc` picks the one shown in every page's name and in the badge:
`rings` (ring colours, one letter each where the script allows it: Latin, Cyrillic, Greek; Arabic, Indic, Thai and the Chinese,
Japanese, Korean scripts keep their word whole), `warm` (heavier, one warm colour) or `tri` (a small filled triangle hanging
in the margin before it). One class each on `<body>` (`play-rings`, `play-warm`, `play-tri`), so one word switches it. Default
`rings`. Pictures of all three: `portal/tests/check.py --only-inside --shots <dir>` writes `play-looks-<wall|es>-<390|1280>-<light|dark>.png`
(the three one above the other) and one picture of each.

Tests: `test/test_inside.mjs` (the frame rule on a table of headers, the look and the add check, `/admin/frames`,
`scripts/frames.mjs --send`, the game page, the inside page's CSP and sandbox, dice and list, the maker's and admin's switch, My
run's block run as it stands, the wall number, the three looks, the badge); check.py section 20, `--only-inside` (several
minutes; wall at 320, 390, 1280, light and dark; the name block in the 51 languages in each look, stretched too; the game page's Play and
arrow in the 51 languages with and without the vote; the inside view with a stand-in game; a run).

**The Logicers frame** (chat Frame, 27 Nov 2026; Khayyam: "it is not really noticed that it is embedded within logicers"). The
inside page is Play's own: its background (`--card`), no white bar. The bar: back, the page's own name small (`.in-brand`: "Play
Español" in the look `PLAY_LOOK` names, a link to the language's page; on a phone the Play word alone, the link keeps the whole name),
a thin line (`.in-sep`), the coin and the game's name, the arrow, Next game in a run. The game is a card (`.in-card`) 6 px from the
edges on a phone and 24 px from 768 px, with the Play letters' colours along its top edge (3 px, 4 px from 768 px; the four ring
colours in reading order with `rings`, one warm colour with `warm` and `tri`). A phone keeps the game big: 59 px above and below it,
53.5 before. Until the game has drawn itself the card shows its coin, large and breathing (`.in-wait`; `portal.js` `waitInside` takes
it away on the frame's load). From 1100 px a rail beside the card (`.in-more`, 232 px) holds six more games of the language under the
word More (`src/db.js` `railData`: the same kind first, those that play inside first, then the week's players, never this game or
Logicers' own); a coin of a game that plays inside opens it there and counts (`tile(..., { play: true })`), any other opens its page.
No new word. Tests: `test/test_frame.mjs`; check.py section 21, `--only-frame` (320 to 1440, light and dark, the 51 languages and
stretched, right to left, a run, the waiting coin, the rail's tap). Also in chat Frame: on a computer (1024 px and wider) a language
page's name keeps to one line; where the head's buttons would push it onto a second (Malay with every word half as long again, check.py
section 12) it is drawn a step smaller, 38 then 32 px (`portal.js` `fitDice`, `.brand-wide`), and fits again when a word of the head
changes.

## Khayyam's check as a player (8 Dec 2026)

Khayyam had Play checked in Chrome as a player; what was broken, fixed (tests: `test/test_player.mjs`, 6, all fail on the code before;
check.py `--only-frame` knows the phone's line):
- **A game that refuses the frame by its own script plays on its own site.** Some sites let the frame in by their headers and then
  cover the game ("ERROR! ... a website that has stolen it": Teuteuf's Worldle, Statele, WhereTaken) or stop it (Movie to Movie: an
  alert, then `window.stop()`, a blank card). `src/check.js`: `REFUSES_HOSTS` (`teuteuf.fr` and every name under it; `refusesHost`) and
  `bustsFrame(html)` (a script written in the page that compares the top window with its own and then alerts, stops, writes over
  itself or hides itself; one that only sends the top away does not count). `verdictPage(headers, url, html)` puts them before the
  headers; the add check, the nightly look (`framePage`, from the first 128 KB it already reads) and `scripts/frames.mjs` use it, and
  `db.js insideOf` reads the hosts too, so Teuteuf's games leave the inside page from the deploy on. After the deploy:
  `node scripts/frames.mjs --send` writes the others at once (else each waits for its night). A site seen doing it from a script the
  look cannot read goes into `REFUSES_HOSTS`; one game alone: the admin switch (`frame_off`).
- **One count.** The wall's tiles and its line count the makers' games (`wallData`: Logicers' own rows aside), as the race, each
  language's place ("#1 · 2,961 in all") and the rows' More do; the wall's tiles are in the race's order; a kind's page head counts the
  makers' games too (it added Logicers' own of the kind in their six languages: Words said 648 on English's page and 651 on its own).
  A tile of one says "1 game".
- **Playdle's own row** says the wall's numbers of today (its number, line and tag); `index.js` passes
  `own` to `pagePlaydle`. The other hubs keep the number their site showed on `PDL_CHECKED`.
- **The inside page on a phone** (narrower than 1100 px, where the rail is hidden) led nowhere but back: the rail's six games are now a
  line of coins under the game (`pages.js` `pageInside` strip, `.in-s`, the run's line's look), drawn by the Worker; a coin of
  a game that plays inside opens it there and counts, any other opens its page; a run's own line takes its place (`.has-q`). The game
  gives up the line's height (about 56 px at 390).
Not changed, as built: My run's first game is Logicers' own (on logicers.com, in a new tab) and a tap counts it played; My Logicers
has six languages, so its link from another language's page carries `lang=en`.

## Stay and play (chat Stay, 9 Dec 2026)

Plan: the project doc `claude/play-stay-9dec.md` (Khayyam: players come from Google, choose their own games and stay, playing one after
another; the games that play inside Play first). Three actions on every page: **Play → Next game → +**. No new word. Tests:
`test/test_stay.mjs` (6; 5 fail on the code before, the sixth guards a maker's slug).
Polish (chat Polish, 9 Dec 2026; `test/test_polish.mjs`, 11): `f.first` under the add sheet's link and `/api/add`'s `frame` (About `#frame`); the inside bar's flag (three browsers' "Doesn't work" in 7 days: `frame_off = 2`, cleared by `frame_on`); `.in-stuck` after 10 s; coins' letters (`pages.js coinLetters`, `portal.js letters`); the languages' search and `BIG8`, one-game chips on the wall; the foot: About and logicers.com.
- **Logicers' own games play inside Play** (D1 "yes"): `/<lang>/g/lg-<key>/play/` frames the page's row's game (`lgRowLang`) in its
  embed mode (`logicers.js lgInside`, `lgEmbed`; `db.js frameSrc`); its CSP lets in `https://logicers.com` only; back goes to the
  language's page; a hidden one is a 404; a maker's game with that slug keeps it (`index.js` reads the slug first). Their tiles (Worker
  and `portal.js lgPath`) open it in this tab and count, with their own address on the tile (`data-url`) for My run and My Logicers.
  They still go into no list. play.logicers.com and logicers.com are one site, so a browser keeps one storage for both: the streak is
  the same inside and outside.
- **Next game, always** (S1): with no run, the inside page goes on to the rail's next game that plays here and is not played today, no
  count and no `#run` (so the next page does the same); the button carries the next game's coin (`.run-c`); it pulses after a minute.
  On a phone it is at the end of the line of more games (`#run-s`); the bar's own goes there (`.has-strip`).
- **No dead end** (S2): a Random game (`[data-dice]`, every one on the page gets the same address) at the end of the rail, of the phone's
  line, of a run's line, and beside All played on the language's page (`.dice-fin`). The dice picks the games that play here first and
  never the game on screen.
- **+ while playing** (S3): the bar's `.in-save` is Save (`data-star`); the list button (`.in-sp[data-sp-add]`) shows only where the
  device holds a list's key.
- **Yours, always there** (S4): three dashed "+" coins with no game, one after the games (`.mine-plus`, `data-pick`); a "+" opens Search as
  a picker (`#sheet-find.is-pick`): before a word, the page's top games that play here; a tap keeps the game (a tick, `.pick-i`) and the
  sheet stays. Where the page has no Search, it goes to the first kind's row.
- **Play for everyone** (S5): the run button says Play and its count ("Play 2/5"); with nothing in Yours it runs today's picks (Logicers'
  first game, then the first game that plays here of each kind's row, five at most). A game that plays inside may join a run without
  its own address (`okP`).
- **Lists step back** (S6): the Lists row stands after the first kind's row (below the first screen: its showing moves nothing on
  screen) and shows only with a list to show (a featured one, or the device's);
  Share in Yours' head (`[data-sp-share]`, shown once Yours has a game that plays here) opens New list with them; in the sheet the
  line, the maker's name and Join are under More (`details.sp-more`, open when an edit has any of them).
- **The thumb** (S7): on a phone the language page's Play (and its Random game when all is played) is fixed at the bottom; a kind's,
  a topic's and a game's page draw `#run-f` from today's `portal.run`; all of them go while a sheet is open.
- **Play that leaves Play** (S8) shows the arrow `i-out` on a game's page.

## Hooks (chat Hooks, 12 Dec 2026; claude/play-shape-11dec.md)

Khayyam, 11 Dec: "a more proper evaluation", stars and comments; rows that change by themselves; a daily goal. Tests: `test/test_hooks.mjs`
(17). Words: `c.comment` and `top` (both in the page set; English until Words A and B). Rules and limits: `src/stars.js`.
- **Look's "Left 1"**: the device's own and joined lists are 44 px coins at the start of Yours' line (`portal.js paintLists`), so nothing
  moves when they come; the Lists row is the Worker's alone (New list and the featured lists), never shown or hidden by the script.
- **Stars** (H1): `POST /api/rate { game, id, n }`, one rating a device and game (a keyed hash; a new tap replaces it), only after a counted
  play this UTC week (`wseen`, as the vote); `games.rate_n` and `rate_sum` follow. The average shows from `RATE_SHOW` (5) ratings, one
  decimal in the language's digits (`pages.js rateText`): on a card beside the name, on the game's page, in search (an eighth place in
  `/api/<lang>/names`), in `/api/<lang>/games` (`rate`). The number of ratings never shows on a page. A game takes at most
  `RATE.perNet` (3) new ratings a UTC week from one address (`stars.net`, Q7: past it, ok with `counted: false`, nothing written).
- **Comments** (H2): the game's page has a soft card under the buttons: five stars of 52 px, then (after a star) the comment
  (`c.comment`, 1 to 200), a name (optional, 20) and Send; the comments newest first, five and More (`GET /api/comments?g=`). Each has
  Report (`/api/comment/report`: two devices hide it until the admin's Show again) and, on the device that wrote it, Delete
  (`/api/comment/delete`, the keyed hash matches). The blocklist, the lists' name rule, no link, no @, no 7 digits; one a UTC day a device
  and game. Each new one writes a queue card (filter Comments; `POST /admin/comment` done, hide, show, delete). About `#stars`.
- **Stars after a game** (H3): on the inside page's Next game, a sheet (`#sheet-rate`): the icon and name, five stars of 60 px, Close,
  Next game; asked once a game and two a day at most, never where this device rated, never on Logicers' own (`portal.js rsStars`). Since
  chat Score it is the result's sheet and comes on every Next game: see Score.
- **New and Top** (H4): after From Logicers (`db.js newRow`, `topRow`): listed in the last 14 days (hidden under 3); the week's plays x
  average / 3 where the average shows, the games that play here first (hidden under 6). `.row-auto`, not `.row-kind`.
- **The ring of today's five** (H5): `pages.js goalRing`, filled by `portal.js paintGoal` for the games played today on this device (any
  game): on the fixed pill and in the inside bar. In the Today card the five are boxes since 22 Dec 2026 (The wall, below).
- **On Google** (H6): `aggregateRating` in a game page's VideoGame where the average shows (its count stays in the data).
- **The maker's form** (H7): `/api/maker` gives each game `stars: { avg, n, comments }`; `maker.js starsPart` shows them, to the maker only.

## Fixes, who comes back, minutes (chat Fix, 14 Dec 2026; claude/play-best-14dec.md)

Tests: `test/test_fix.mjs` (14). Words: `td.today` and `back` (in the page set; in `en.json` alone until chats Words A and B of that doc,
so `test/lib.mjs SOON` lets the other files be without them). Rules and limits of the numbers: `src/back.js`.
- **Letters under every picture** (F1): a coin's picture (`.ov`) lies over its letters; `portal.js` adds `ov-in` once it is in (the
  letters go) or `ov-out` where it will not come (the picture goes). The Today card's pictures and a page's first `CARDS_NOW` (8) cards
  load at once, the day's game first.
- **The game of the day** (F2): drawn from the games with a picture where `GOTD_PICS` (5) or more of the pool have one.
- **Today in every language** (F3): Cloudflare's Intl lists languages it holds no words for and lacks many more: of 206 languages 153
  came out English, six of them with a raw "M12 14". `pages.js intlKnows` asks it once a language; where it does not know, the card says
  `td.today` and the day in digits (`dayPattern`: day.month, day/month, month/day). On the device the same test (`portal.js daysKnown`,
  `unitsKnown`); the time left is then a clock, 4:22. Comments' and a maker's days go the same way (`dayText`).
- **Stars after a real play** (F4): the sheet asks only after 60 s of the game on a visible screen (`portal.js seenSec`).
- **No game twice** (F5): Top leaves out New's games; a kind's first four cards leave out New's and Top's, which come right after
  (`db.js rowApart`; the kind's own page and the API keep `rowOrder`).
- **The home's first three** (F6): `pages.js raceTop`, a box with the place, the game of the day's coin, the name and its games. An arrow
  only for a move of ten places or fewer (`MOVE_MAX`).
- **Logicers' own** (F7): their one line (`logicers.js LG_LINES`, the short lines of the six homes; `syncLogicers` writes them into
  `games.line`) and their drawing in the inside bar.
- **Who comes back** (F8): each counted `/api/hit` writes `back` (a keyed hash of the device and the game, the first and last UTC day, how
  many days). Nightly (`cron.js`, part `back`): rows not touched for 42 days go; `games.back` = of the players whose first play was 7 to
  35 days ago, the % who played on a second day, from 20 of them, else NULL. Shown as ↺ 64% on a card, "64% come back" on the game's page,
  `back` in `/api/<lang>/games`, a ninth place in `/api/<lang>/names`; not in the JSON-LD; never how many. Top goes by it once
  `TOP_ROW.back` (6) of the language's games have it.
- **Minutes** (F9): `POST /api/time { game, id, s }` as an inside page is left (20 to 3,600 s on a visible screen; one a device, game and
  UTC day; `NET.time` a day from one address) adds one to a bucket of `times` (1, 2, 3, 5, 8, 12, 20 minutes; no device, no day).
  Nightly: `games.mins` = the middle bucket, from 10 plays. Shown as "~3 min" (Intl), `mins` in the API, a tenth place in the names.
- **The game's page** (F10): under the buttons one line of what is known (the average, who comes back, the minutes), then the game's address;
  under "From Logicers", `SAME_N` (6) more of its kind, the ones that play here first.

## Score (chat Score, 16 Dec 2026; claude/play-best-14dec.md)

Tests: `test/test_score.mjs`. Words: `tomorrow`, `res.better`, `res.not` (in the page set; in `en.json` alone until chats Words A
and B, `test/lib.mjs SOON`); the button is the Lists' `sp.paste`. How a result is read, and every limit: the head of `src/results.js`.
- **The sheet on Next game** (S1; `pages.js sheetRate`, `portal.js rsOpen`): the stars' sheet of H3 is the result's now: after 60 s of the game
  on a visible screen, on every Next game, Logicers' own too. Paste your result; the stars inside keep their rules (`rsStars`) and no longer
  go on by themselves; Next game. Close and Esc go on to the next game; a tap beside the sheet goes back to the game. At a run's end
  All played today (a button now) and the Random game beside it open it too: Tomorrow, Share at five, Random game.
- **Reading** (S2): the tap reads the clipboard; refused, missing or empty, a field opens, and what is pasted into it sends itself. The device
  asks first whether the text names the game (`namesGame`, the same lines in `portal.js` and `results.js`), so nothing else leaves it.
- **The Krillion family** (Q8, 22 Dec 2026; `results.js rareOf`): a game named …illion or Krill… copies its points out of 100 a prompt and a
  picture a prompt that says how rare the answer was. Only the points are read ("410/700"), never the pictures: until then a 415 with two
  prompts missed was read as a lost game, X. A game settled as tries before turns to points with its next result. A name with words of
  Play's own after the game's ("Krillion auf Deutsch", "Wordle på dansk") is named by its first word alone. Strands holds nothing to read.
- **The server** (S3): `POST /api/result { game, id, text }` keeps one value in `results` (game, UTC day, a keyed hash of day, device and game,
  the kind, the value), 30 days, never the text. A new paste the same day replaces. At most `RATE.perNet` (3) new devices a game and day
  from one address; past it the place is told and nothing is kept. `games.res_kind` (tries, time, points): the majority of a game's first
  five, then only that is read; the queue card, "Results pasted here", changes it (`fields.res`).
- **Shown** (S4): "Better than 64% of players" and the results of the last `RES.days` (7) days in 7 bars under their dates, "16–22 Dec"
  (`results.js barsOf`), only a %, only from `RES.min` (10) results in those days: in the sheet, on the game's page, on the maker's form. Until
  22 Dec 2026 it was one day's; no game had ten in a day. The device keeps its own last results 7 days (`portal.res`), so its bar is ink.
- **The day as a picture** (S5): with five played, Share on the Today card and in the end's sheet. `portal/a/day.js` (loaded only then) draws
  1080 x 1350 on the device: the name, the day, up to five games with their results or a tick, the streak, the Logicer number, the address.
  A phone gets its own share sheet with the picture and the text; a computer copies the text and saves the picture. `portal.day` (the
  day's games) stays on the device.
- **Tomorrow** (S6): at five the Today card says All played today, Tomorrow and the time left, beside tomorrow's coin, blurred; the end's sheet
  too. For that **the game of the day is drawn once a day, at midnight UTC** (`src/gotd.js`, the cron `0 0 * * *`), from the same 30 games
  (`pages.js gotdPool`), and kept in `gotd` (language, day, game; 40 days): the day's plays no longer move it. Each game of the 30 has its
  day before one comes back. Tomorrow's is drawn a day ahead; one that left the list is drawn again; a language's first page view draws
  what is missing, so a missed cron changes nothing.

## Passport (chat Passport, 17 Dec 2026; claude/play-best-14dec.md)

Tests: `test/test_passport.mjs`; in Chrome: `portal/tests/playlist.test.mjs`, its last part. Words: `passport`, `learn` (in the page set; in
`en.json` alone until chats Words A and B, `test/lib.mjs SOON`).
- **Stamps** (P1), on the device only: `portal.pass = { v: 1, l: { <lang>: { d: the first day, g: [games tried] } }, s }` (400 games a language
  at most; `s`: how many stamps the coin has shown). Every counted play stamps its language (`portal.js playLang`): the page's, but Logicers'
  English games shown on another language's page stamp English, and a learned language's game its own. The first coin of Yours' line on a
  language's page (`pages.js passCoin`) has the number of stamps in its corner, no 0; it opens `#sheet-pass` (`portal.js passOpen`, drawn on
  the tap from the languages' sheet): the inked ones first, as they came, then every other open language, faint; each is a link. A new
  stamp's mark falls on the coin once, when the player is back on the page (none where motion is off).
- **Learning a language** (P2): `portal.home` is the first language page the device opened (a device from before: the last one it was on;
  with no storage the browser's language, and no button). On any other language's Today card `#td-learn`, on and off, two languages at most
  (a third takes the place of the first). On the home page the run ends with each learned language's game of the day (`learnRun`): five games
  in all as ever, so it takes the place of the run's last; its coin has the language's code. `portal.learn` keeps that game for its UTC day;
  the home page asks `/api/<lang>/today` once a day for it (the same answer for everyone; `day` in it since now). The inside page of a
  learned game goes on with the home page's run (`learnedIn`): Next game, the line of games, Tomorrow, Share and the way back are its.
- **The pictures** (P3; `src/shots.js`): each listed game's page as it opens, Logicers' own too (in the mode Play frames), 600 x 375, a JPEG of 70 KB
  at most, in `shots`, served at `/s/<game>/<h>.jpg` (a browser keeps it a year; the edge 5 minutes, so one taken off is gone soon).
  `scripts/shots.mjs` takes them on the Mac; nothing here can:

```
cd ~/games/server/portal
npm i                                             (once)
caffeinate -i node scripts/shots.mjs --send       (the first time: about an hour and a half; asks for the admin key first)
npm run shots                                     (each week, the same with --new: only the games without one)
```

  It uses Playwright's own Chromium where `npx playwright install chromium` put one, else this computer's Google Chrome, hidden and in an empty
  profile (Playwright has none for macOS 13). It clicks nothing; cookie
  boxes (never answered) and Google's ads are put out of sight for the picture (`hideOver`). Not kept: a page that does not open or ends on another site, and a near-blank
  one (one colour over 98.5%); `notes/shots-<day>.json` says which, and `--new` leaves those alone for 28 days (one that only did not answer
  in time: from the second time). Without internet it waits and goes on by itself. A run that stops loses nothing: start it again with
  `npm run shots`. `npm run shots -- --site a.com,b.com` also takes the pictures of these sites again. On the queue's card: **Take the picture off** (`shot_off`, both keys: none is taken again until
  Allow a picture again, `shot_on`); **Take the logo off** takes the picture too.
- **Shown** (P4): on the game's page under its stage (a tap is Play); as `og:image` and
  `twitter:image` (a large card) and the JSON-LD `image` of the game's page and of the inside page. A game without one looks as before.

## The intro behind the "?" (22 Dec 2026; claude/play-intro-22dec.md)

Tests: `test/test_intro.mjs`; in Chrome: `node portal/tests/intro.test.mjs` (two minutes; pictures of every scene in `/tmp/intro-shots`).
- **What**: six scenes of 4.2 seconds and an end, about 25 seconds: the languages, Today, Next game, a result, the passport, the streak, then
  Play. Every line is a word of the page's (no new word; an English one is marked `lang="en"`); its coins, its game, its languages and its
  numbers of languages and games are the page's own (`langData`'s `play`: as the wall counts them, from the race's query, no query more).
  Today is the card as it stands since the wall (24 Dec 2026): the room, the big box on its floor and the small boxes are `portal.css`'s own
  (`.lit`, `.coin`, `.big-b`), so a change there shows here too; in Next game a box lights up as its game is played.
- **Where**: the "?" (`pages.js qBtn`, `data-intro`, named `about`) on the home page and on a language's page, on no other, and it never opens
  by itself. On a computer it is the first of the head's buttons. On a phone a language's head has no room for a fourth: there it is a small
  ring after "by Logicers" and the place (its tap 44 px), out of the line's flow, so nothing else in the head moves; where that line is
  full (23 languages at 320 px) `portal.js fitQ` puts it at the end of the name's first line. A computer has the small one too where the
  big one would cost a long name its one line (`fitDice`, `.q-low`), and with the numbers of players shown (`SHOW_NUMBERS`).
- **The files**: `portal/a/intro.js` and `intro.css`, named in the page's data (`introLoad`) and loaded by `portal.js introOpen` on the tap; a
  page nobody taps loads neither. Where they do not come, the tap opens About. After a change to either: `npm run stamp`.
- **Play** opens the day's game as the Today card's Play does and counts as it does; on the home page it opens the visitor's own language's
  page (the card's). Nothing else is counted, kept or sent.
- **Pace**: `--it-pace` in `intro.css`, the one constant. A moment of a scene is two classes, `it-a<n>` (500 ms each) and `it-b<n>` (50 ms
  each): the CSP allows no inline style. Controls that have no word are named by their numbers ("2 / 6"), as the ring of today's five is.

## The wall (chat Wall, 22 Dec 2026; claude/play-wall-22dec.md)

The look of the site: a dark room of lit boxes, a game in each. Tests: `test/test_wall.mjs`; in Chrome: `node portal/tests/wall.test.mjs` (four
minutes; pictures in `/tmp/wall-shots`). The dark stage is dark in both themes; everything under it follows the device.
- **The home** (`pages.js pageWall`, `.stage-home`): the page's head, the claim, the two numbers, one button with the page's own name (`#wall-go`,
  the visitor's language: `portal.js wallCard`) and the dice, over the wall. On the wall: up to `WALL_N` (72) games of that language, those with
  a picture, one of each kind in turn, the day's game first, one of Logicers' own after every five (`wallOf`); a language with fewer than
  `WALL_MIN` (48) is filled up with the other languages' first games in the race's order (`db.js wallMore`, `wallFill`). The list is in the page's
  data and in `/api/<lang>/today` (`wall`; one entry: id, slug, language, name, kind, ring, picture, plays inside). A box in the light asks for
  its picture, no other: about 20 on a phone before the first touch. Until it is there a box shows its kind's sign (`wall-signs.v1.webp`).
- **The hand**: a finger's stroke along the line turns the drum, up and down moves the page, a tap opens the game; a mouse brings the box it
  points at forward, with its name; the arrows walk, Enter opens. The dice turns it, stops and opens a game that plays inside, counted once.
- **A game's page** (`.g-stage`) and **today's card** (`.td-c`) stand in the same room as a picture (`wall-dark.v1.webp`, grey, coloured by the
  game's ring): no script draws there. The big box leans to a mouse (`portal.js lean`). A card comes forward under a mouse, a finger or the
  keyboard (`cards`).
- **Today's five**: one line of five boxes, dark until played (any language, any place on Play); the next one stands a little higher and is the big
  box over them. They are five even with little in Yours (`runList` fills them up with the kinds' first games) and stay the day's five (`dayRun`).
  Back from a game its big box drops into its small one, that lights up, the next one comes (`dayDrop`). At the fifth, once a day, waves of the five
  colours run over the room, the five hop, the words come (`dayFin`); later that day it stands lit and still. `wall.js` is asked for when four are
  played, with the pictures the page has already and the kinds' signs for the rest: nothing more is loaded.
- **A box grows into its page**: `@view-transition` in `portal.css` (part 7), only where motion is on: `stage` is a page's dark room, `coin` its big
  box; leaving by a card, the card and its icon take the two names (`pageswap`), coming back the card of the page left behind (`pagereveal`). It
  needs the style sheet at hand, so it starts with the second page of a visit; where a browser does not know it (Firefox) pages open as ever.
- **Rules**: only transform and opacity move, nothing loops, nothing takes longer than 1.2 s, a tap works at any moment; with motion off every light
  is on and nothing moves; without WebGL 2 the picture of the room stays, and when the graphics chip takes its memory back (a page long in the
  background) that picture is there until the room is lit again (`guard`). A slow device gets fewer pixels, and all of them back where that
  changed nothing: a phone that saves power draws 30 times a second whatever is drawn (`pace`). The claim is the home's largest paint, the
  grey room is a border picture so that it does not count as one. `wall.js` is on the home only (17 KB on the way), `defer`.
- **The dark room again**: `node scripts/wall-dark.mjs` draws it (every light out, one white lamp, Logicers' drawings and the kinds' signs) into
  `/tmp/wall-dark.webp`; to use a new one give it the next version in its name (the head of the script says how).

## Is every listed game alive? (chat Alive, 30 Nov 2026; claude/play-big-29nov.md)

`node scripts/alive.mjs` (from the Mac; `--hide`, `--yes`, `--langs es,fr`, `--all`, `--to <address>`) opens every listed game as
`frames.mjs` does, at the nightly look's pace (`Gate`: one request at a time to a site, 2 s apart, 8 sites at a time; 429 and 503
stop a site for the run), and prints five short lists: hidden by the nightly look (the queue's Dead links, looked at again), failed
for the first time (against `notes/alive-<day>.json` of the last run), 200 but empty or parked (a parking phrase in under 8 KB of
text, a "not found" title, under 2 KB with no title or nothing that could draw a game), moved, not looked at. It reads the list
from `/api/<lang>/games` in pages of 100 (the dice list stops at 2,000 a language). Without `--hide` it writes nothing to the site;
`--hide` asks for the admin key and a "yes", then hides the third list with `POST /admin/act` (`hide`, reason `alive <day>: ...`;
there is no "dead" action: hidden has the same effect). The nightly look still sees none of the third list: a 200 is a 200.
Its tests: `test/test_alive.mjs`.

## Daily and beyond (chat Beyond, 3 Dec 2026; claude/play-big-29nov.md, phase 2)

Play lists daily games first and, with them, free browser games of the same pattern to play any time. **The rule** (About and the
top of the queue page say it in one sentence, `src/pages.js` `RULE`): a game here is free, plays in the browser, is in the page's
language, is one short round, needs no sign-up, and has nothing adult, gambling, hateful or scammy in it; daily games come first.

- **The mark:** `games.daily`, 1 a new puzzle every day, 0 not, NULL not known (a row from before 3 Dec 2026: taken as daily). A
  database made before gets the column on the first request. Seeds carry it (`"daily": 0` in `seed/<lang>.json`; none is 1), the
  add sheet sends it (one switch under the kinds, **New puzzle every day**, on by default), the queue's cards show and flip it with
  both keys (the switch on each card goes with List, Show again and Save changes; "any time" among its tags when off). The nightly
  look never changes it.
- **The weekly review:** "Not daily" is no reason to turn a game down (Khayyam, 26 Nov 2026): a game with the same pattern goes on
  the list with **New puzzle every day** off; Reject no longer offers it. A **Not daily** report is a mark change, never a removal:
  its card has **Mark not daily** (the mark off, the report closed), or Done when the report is wrong.
- **Order and look:** from place 3 of every row (a language's rows, its kind pages, More, a game page's same kind, the inside page's
  rail after its kind) the daily games come first, then players in 7 days, then the listing date; places 1 and 2 stay the two
  newest, daily or not. A game to play any time has no mark on its coin; its page says **Play any time** (`anytime`) under its line.
  The dice and My run take daily games only (a run is a daily routine); search finds every game.
- **Search engines:** titles keep "Daily games" (`seo.daily`). Where a language's page (or a kind page) holds a game that is not
  daily, the line under its name and its description get `seo.more` after them ("Plus games to play any time.") — only where both are
  in the language's own words, so no English sentence is ever tacked onto another language's line. A game's JSON-LD is the same.
- **Words:** `f.daily`, `anytime`, `seo.more`: English in every file, in the page set, until the words chats Wa and Wb write the 51
  (`notes/words-beyond.md`); a word still English on another language's page is marked `lang="en"`.
- **A game already listed that is not daily** (Chrono on Play Italiano, listed on 26 Nov under the looser rule, and any other you
  know): open its card (All), turn **New puzzle every day** off, Save changes.

Its tests: `test/test_beyond.mjs`; its look in a browser: `portal/tests/check.py` section 24 (`--only-beyond`).

## The tests (any computer with Node 22; no internet)

```
npm test
```

255 tests (one needs `LIVE=1`, one the folder to be `~/games`; on 4 Dec 2026 with chat Q5's `test_q5.mjs`, 254 pass and none fail): every page and its `<html lang>`, title, canonical, JSON-LD and noindex; every API route and error key; one count
per device, game and UTC day; robots and other sites not counted; the duplicate rule; the add check (a redirect to another
host, a page in another language, the blocklist, a page that does not open, at most 5 redirects, never an IP or localhost);
the review key refused on hide, delete and import; a language opening at its first listed game (1 since 25 Nov 2026) and not on the English Logicers games; Graj
po polsku; the row order of 2.6; the nightly job (the day's hashes emptied; a 403 that must not hide; three nights of 404 before
dead; a "check by hand" card closed by the night the game answers again; a move to another site hidden; 300 a night, 6 at a time, one at a time to one site); the settings (only `/a/*` skips the Worker).
`test/test_h.mjs` (chat H, 20 Nov 2026) holds the fixes of plan section 10, each with a test that failed before them: the caps
per address, the numbers jump card, 10 adds a day per address, the hidden field kept with `hp`, To do with no flags first,
the nightly look's order and its blocklist hide, the Not-safe look, the review key refused on a listed game's address, the
senders' emails deleted after 90 days, game pages noindex and out of the sitemaps, the cache key, no 0 written, one tap to
play, and Logicers' rows and tiles. `test/test_k.mjs` (chat K, 20 Nov 2026) holds the fixes of prompt K, each with a test that
failed before them: the name goes to Play's home page from every page, the language button opens the list of the open
languages, a page's life in a browser and at the edge (and the deploy's version in the edge key), and Cloudflare Web
Analytics on the public pages only. `test/test_n.mjs` (chat N, 22 Nov 2026) holds prompt N, each test failing before it: the coin
opens the game's page (Logicers' coins still play), "Add a game" with a listed game's link names it for Claim, and the claim
pages, the form and the To tell email take every word from the words files (the keys `claim.*`, `maker.*`, `mail.*`, the same
in all 12 files with the same marks; a language whose words are all marks shows no English of its own). `test/test_x.mjs`
(chat X, 23 Nov 2026) holds prompt X, each test failing before it: the Words page's title, description and list name from
`seo.words_t` and `seo.words_d`; every kind row's name a link to its kind page; the badge (`/b/<id>.svg`, light and dark,
nothing counted, no number while the numbers are hidden, 404 off the list, its look in every language, on the maker's form
only); the 19 languages' words files (since chat Q: written by the words chats, the keys of `en.json` in its order and only
the plural forms each language has), their rows in `src/langs.js`, plural forms for all six CLDR categories. `test/test_q.mjs`
(chat Q, 23 Nov 2026, the check of wave 1) holds its fixes, each test failing before it: "Your game?" cut at the language's own
question mark (Greek `;`, Arabic and Persian `؟`); a maker made through the emailed link named as its sender named themselves;
a logo kept five minutes at the edge (a year in a browser), so after Delete or "Take the logo off" its address stops answering
soon; a maker deleted with its last game. `test/test_r.mjs` (chat R, 24 Nov 2026, wave 2) holds its fixes, each test failing
before it: Arabic's and Persian's own digits (`src/langs.js` `nu` and `numTag`; the page tells its script `nt`, so the server
and every device write ١٬٢٣٤ and ۱٬۲۳۴ alike); right to left, the 90 days and the countries' bars from the right, Play's
triangle never turned, a game's or a maker's name in its own direction, addresses, the email, the link field and code left
to right; Arabic and Persian ask with `؟` and Arabic's words write its own digits; a coin's number sized by every character
(separators too); the page's name never broken inside (简体中文); the Words icon's lines from the right in right to left.
`test/test_s.mjs` (chat S, 24 Nov 2026) holds search and wave 3, each test failing before it: the magnifier at 40 games counted as
the dice counts them (39: nothing drawn), on a language page and its kind pages, not on a game page; the sheet; the names list
(the page's order, no numbers, kept as the dice, 404 for a closed language); the one matching function, the same text in
`portal/a/portal.js` and `src/search.js`, against a table with a case in every script of the 51 languages; the searches that
found nothing (their matched form, never an address or a number, 30 a day from one address, deleted after 90 days); the queue's
Searches for the admin key only; About's sentence; the 20 words files of wave 3 with only their grammar's plural forms (Welsh
all six), their rows (Serbian and Kazakh in Cyrillic, Urdu right to left, Bengali's own digits); the word `search` in every
file; and the drawing on Logicers' coins built on the device (an svg has no `.hidden`). `test/test_m.mjs` (chat M, 26 Nov 2026)
holds Yours in My Logicers, each test failing before it: the bridge's one frame in the CSP of a language's page, a kind page and a
game page and of no other page (a local address only in a local run); the bridge's own page (noindex, its own CSP, its script
stamped, not uploaded); Logicers' mark beside the flame and My Logicers' address in the page's language or English; the merge,
one text in Play's page script and My Logicers' script (a saved game never lost, a streak never lowered, an unsave made later
wins, what goes is cleaned). The two browsers with one code: `node me/tests/play.test.mjs` and check.py section 18. `test/test_mine_lists.mjs` (chat Mine, 7 Dec 2026) holds Lists in My Logicers, each test failing before it (see that section); its browser twin is `node me/tests/lists.test.mjs`. D1 is Node's
own SQLite (`test/d1shim.mjs`, as in the Studio); the web the checks open is a stand-in (`test/lib.mjs`). `test/test_q3.mjs`
(chat Q3, 27 Nov 2026, the check of wave 3) holds its fixes, each test failing before it: the page's name and the wall's names
never cut inside a word; Hindi typed without the nukta (ज़ is ज) in search; Welsh's "Last 90 days" within its 20 characters.
Its look in a browser is check.py section 19 (`--only-q3`), with the 51 languages in sections 1 to 18. `test/test_f2.mjs` (chat F2,
27 Nov 2026) holds the nightly look's one-site-at-a-time rule, each test failing before it, on a fake clock (`test/vclock.mjs`;
`test/lib.mjs` installs it, so no test waits in real time): never two requests at once to one host and 2 s between two (a redirect
to the same site's other page too); six at a time are six different hosts; a host that answers 429 after 3 requests in 10 s (or a
503) leaves no card, no fail and no hide, and its games go first the next night, though others were looked at longer ago; three
nights in a row give ONE card for the host, a good night or a night with no look starts the count again, and the card closes
when the host answers; a 403, a 500 and a time-out are still the game's own card; the 300 count looks, not games passed over; what
60 games of one host take; the 12 minutes; the Gate and the walk on their own. `test/test_beyond.mjs` (chat Beyond, 3 Dec 2026) holds
daily and beyond, each test failing before it: the daily mark (made in an older database, NULL taken as daily), daily games first from
place 3 in every row, the dice and My run daily only, the add sheet's switch into the queue, the cards' mark for both keys and the Not
daily report as a mark change, the seeds' mark, "and more" in the lines and descriptions only where a page has a game that is not
daily and only in one language, Play any time on such a game's page, the nightly look leaving the mark alone, the three words in
every file, and the rule in About and on the queue page. `test/test_q5.mjs` (chat Q5, 4 Dec 2026): the dice holds every daily game
of the English seeds (phase 2 took English past the old cap of 2000).

Logicers' own 72 addresses: `npm test` checks each is a page in this repository and that the six homes still name them so.
To fetch each from logicers.com (200): `LIVE=1 node --test test/test_logicers.mjs`.

## A local run (wrangler dev)

```
cd ~/games/server/portal
printf 'PORTAL_KEY="local-portal-key-0123456789abcdefghij"\nADMIN_KEY="local-admin-key-0123456789abcdef"\nREVIEW_KEY="local-review-key-0123456789abcdef"\n' > .dev.vars
npx wrangler dev --local --port 8787 --test-scheduled --var ALLOW_ORIGINS:localhost
npm run import -- --to http://localhost:8787 seed/es.json        (in another window; ADMIN_KEY=… npm run … skips the question)
curl "http://localhost:8787/__scheduled?cron=10+2+*+*+*"          (the nightly job, now)
curl "http://localhost:8787/__scheduled?cron=0+0+*+*+*"           (midnight: the game of the day; chat Score)
```

`.dev.vars` is never pushed (`.gitignore`). Two things seen on 19 Nov 2026: wrangler dev passes a browser's Origin on as
`http://play.logicers.com`, which the Worker takes only when `ALLOW_ORIGINS` has `localhost`; and on a computer that
reaches the web only through a proxy, workerd answers every outside fetch with "internal error", so the add check says
"noopen" and the link check "check by hand" there.

## What it answers

Pages (HTML, rendered by the Worker, cached at the edge 5 minutes; the numbers come live from `/api/counts`):

| Path | Page |
|---|---|
| `/` | the wall: "{games} games in {languages} languages" (the sum and the count of its tiles, a link to the race), Play Logicers, today's players in every language, the race's first eight coins (More: `/langs/`), one tile per open language |
| `/<lang>/` | Play Español: today's players (from 1), Yours (filled on the device), From Logicers (where Logicers lacks the language: the English games, one line, The Club first), one row per kind (the most games first, Other last: `pages.js kindOrder`, which the search, today's run and the game of the day read too; 12 tiles, then More), Wanted |
| `/<lang>/<topic>/` | a topic's games (chat Topics: English only, from 12 listed games; see Topics), paged as the kinds |
| `/<lang>/<kind>/` | Logicers' games of that kind first (two where they are English), then every game of one kind (`words numbers maps knowledge music screen sport other`); none: 404 |
| `/<lang>/g/<slug>/` | one game (indexed and in its language's sitemap since 29 Nov 2026; before, only a claimed game with the maker's own line and a logo; a claimed game shows its players by day for 90 days and by country); taken off (hidden, dead, rejected): 410 |
| `/<lang>/g/<slug>/play/` | the game inside Play Logicers (chat Inside): one slim bar over the game's own page in a sandboxed frame; `noindex`; a game that cannot play inside: 302 to its page, else 404 |
| `/about/` (`?l=<code>`) | About, in English (one line on top in that language) |
| `/playdle/` | Playdle: every directory of daily games, in English (`src/playdle.js`) |
| `/langs/` | the language race (chat Tail, 30 Nov 2026): every open language with a game of the makers' (from the first: one game opens a language) as a coin, ranked by them (Logicers' own aside; ties to the newer gain), its place, its games, a ▲ with the games of the last 30 days; place 1 filled. English ("games") and the languages' own names. Each language page shows its place beside "by Logicers" ("#3 · 12 in all", `total_n`, a link here; from its first game); the wall's line ("1,078 games in 51 languages") and the race's first eight coins on the wall lead here |
| `/admin/` | the queue page (never indexed, never cached, Trusted Types) |
| `/claim/?g=<id>` | claim a listed game (not Logicers') with a line on its own page; in the game's language (chat N; English before), with that language's head and foot; never indexed, never cached (chat J, plan 2.20) |
| `/claim/<token>/` | the same with the single-use link of the weekly email; opening it uses nothing, the button does. A link that works no more: the browser's language |
| `/maker/` (`?l=<code>`) | the maker's form: the maker's name, each game's line, kind and logo (the key stays on the device); in `?l=` (a language with a words file), else the first of the browser's languages (`Accept-Language`) that has one, else English; never indexed, never cached |
| `/m/<slug>/` (`?l=<code>`) | a maker's page: its name and its listed games as coins (`noindex, follow` for now; chat J, stage 3) |
| `/p/<id>/<h>.<ext>` | a game's logo once a key said yes: its fixed type (PNG, JPEG, WebP), `nosniff`, `default-src 'none'; sandbox`, kept a year |
| `/s/<id>/<h>.jpg` | a listed game's picture, its page as it opens (chat Passport): a JPEG of 600 x 375, kept a year |
| `/b/<id>.svg` (`?d=1`) | a listed game's optional badge (chat X): our own SVG, "Play <Language>" and "by Logicers" small with the game's coin, for a light page or a dark one (`d=1`); no script, no cookie, nothing counted, no number while `SHOW_NUMBERS` is `"0"`; kept a day; 404 for a game that is not listed and for Logicers' own |
| `/sitemap.xml`, `/sitemap-root.xml`, `/<lang>/sitemap.xml`, `/robots.txt`, `/health` | |
| `/<INDEXNOW_KEY>.txt` | IndexNow's key, public by design (`src/indexnow.js`) |

A language that is not open: its every address answers 302 to `/`. Anything unknown: 404 in the page's language (with
that language's rows under it), or in English with the wall's languages.

API (JSON; answers are `{ ok: true, … }` or `{ ok: false, e: <key> }`). POSTs to `/api/` must come from the portal's own
pages (the Origin `https://play.logicers.com`); the queue's POSTs may also come from Terminal (no Origin).

| Call | Body or query | Answer |
|---|---|---|
| `GET /api/langs` | | `{ day, today, langs: [{ code, name, play_word, endonym, dir, games, today }] }` |
| `GET /api/<lang>/games` | `kind` or `topic` (a topic's page, chat Topics), `from`, `n` (≤100), or `ids=a,b,c` (Yours) | `{ games: [{ id, slug, name, kind, line, maker, url, page, ring, new, slot, sold, logicers, en, today, all, daily }], next }`, in row order (`daily` 1 or 0: chat Beyond) |
| `GET /api/<lang>/dice` | none | `{ games: [[id, address], ...] }`: every listed daily game of the language (Logicers' own only where Logicers has the language; since chat Beyond, never one marked daily 0), at most 4000 in id order (2000 until chat Q5, 4 Dec 2026); the page picks one at random on the device for the dice. Kept by the edge 5 minutes |
| `GET /api/<lang>/names` | none | `{ games: [[id, where, name, maker, kind, pic, inside?], ...] }` (chat S, search; `inside`, a seventh place `1`, only where the game plays inside Play: chat Playlist): every game the language's page can show, in its order (From Logicers, then the kind rows), no numbers; `where` is the slug of a maker's game (its page here) or the address of one of Logicers' own; `pic` a maker's logo (`/p/...`), a Logicers drawing's key, or null. The page fetches it once, when search opens, and matches on the device. Kept as the dice; a closed language: 404 `nolang` |
| `POST /api/miss` | `{ lang, q }` | `{ kept }` (chat S): a search that found nothing, sent once per term and page view by the page. Kept in its matched form (`src/search.js` `fold`), at most 40 characters, counted per language and UTC day in `misses`; dropped when it holds `@`, `://` or 6 digits in a row; no device id, no address; at most 30 a day from one address (`nets`); deleted after 90 days (the nightly job); e `nolang`, `bad`, `busy` |
| `GET /api/counts` | `lang` | `{ day, games: { id: { t, a } }, page }` (t today, a in all; without `lang`: `page` is every language's players today) |
| `POST /api/hit` | `{ game, id }` | `{ counted }` |
| `POST /api/view` | `{ lang, id }` | `{ counted }` |
| `POST /api/add` | `{ url, lang, kind, daily?, name?, email?, hp }` | `{}` (`daily`: the sheet's switch, 1 or 0; none: not known, taken as daily; anything else: `bad`); the look at the page runs after the answer; `hp` filled: kept, flagged. `here` for a listed game that is not Logicers' and not claimed also carries `game: { id, name }`, and the sheet shows Claim beside "It's already here" (chat N) |
| `POST /api/report` | `{ game, reason, browser }` (`broken notdaily lang unsafe other`) | `{}`; `unsafe` starts the nightly look at that game at once (once a day) |
| `POST /api/result` | `{ game, id, text }` (text: 4,000 characters at most) | `{ say, k, v, day, better, bars, me }` (chat Score): what was read ("3/6", "X/6", "2:46", "85%"), its kind and value, how many in 100 of the day's players it beats, the day in 7 bars `[{ l, p, a, b }]` and the index of this one's; the last three null under 10 results that day. `{ say: null }` alone: the text names the game and holds nothing to read. e `not` (it does not name the game), `nogame`, `busy` (600 in ten minutes, or 600 new ones a day from one address) |
| `POST /api/vote` | `{ game, id }` | `{ week }`; the game of the week (plan 2.20): one vote a device, language and UTC week (Monday 00:00), final, only for a listed game (not Logicers') this device was counted playing this week; e `notplayed`, `voted` (with `same`), `nogame`, `busy` (20 a language and week from one address) |
| `POST /api/claim/code` | `{ game }` | `{ code, s, line }`: the line for the page's `<head>` (`<meta name="logicers-portal" content="lp-…">`) and the secret `s` only this device gets; a newer line replaces the older; e `nogame`, `busy` (20 an hour) |
| `POST /api/claim/check` | `{ game, s, key? }` | the Worker opens the game's own address (the fetch rules of the add check) and looks for the line → `{ game, lang, maker: { name, slug }, how, key? }`; `how`: `new` (a new maker, with its key), `joined` (to the maker of the key on the device), `same`, `rotated` (the game had a maker: the proof gives that maker a new key, the recovery); e `nocode`, `nometa`, `noopen`, `moved`, `nogame`, `busy` (10 looks an hour from one address) |
| `POST /api/claim/token` | `{ token, key? }` | the same; the link works once and for 90 days; e `token`, `busy` (10 wrong links an hour) |
| `POST /api/maker` | `{ key }` | `{ maker: { name, slug }, games: [{ id, name, lang, kind, line, url, status, line_by, page }] }`; e `key` (20 wrong keys in ten minutes) |
| `POST /api/maker/edit` | `{ key, name }` or `{ key, game, line?, kind? }` | the maker's name (1–60, on all its games) or a game's line (1–60, the game's language) and kind: live at once when the blocklist and the length allow, with an `edit` card (filter Edits); e `field` (with `field`; also for `url lang status name slug maker`), `blocked`, `nogame`, `key`, `busy` |
| `POST /api/maker/pic` | `{ key, game, data }` (base64 or a `data:` address) | `{ state }` (`wait`, or `ok` when it is the logo shown already); PNG, JPEG or WebP read from the bytes, ≤150 KB, sides 256–4096 px, not animated; one waiting a game; e `pic` (with `why`: `type big small huge animated bad`), `nogame`, `key`, `busy` (20 an hour) |
| `POST /admin/queue` | `{ key, filter?, before? }` (`todo left reports dead edits tell all numbers searches`; To tell and Searches: the admin key only, see below; Searches (chat S) gives no cards but `searches: { from, to, langs: [{ code, endonym, n, terms: [[term, n], ...] }] }`: per language, the last 30 days' searches that found nothing, most first; Edits: the makers' changes and logos, live already except a logo; To do: no flags first, then the oldest; Left also holds the "numbers jump" cards; Dead links also the "blocked" ones) | `{ role, filter, cards, next, open: { todo, left, reports, dead, edits, tell (admin key only) } }`, 20 cards a page |
| `POST /admin/game` | `{ key, game }` | `{ role, card }` |
| `POST /admin/pic` | `{ key, game }` | `{ data }`: the waiting logo as a `data:` address, for its card (both keys) |
| `POST /admin/act` | `{ key, game, action, fields?, reason? }` | `{ role, card, opened }` |
| `POST /admin/import` | `{ key, games: [{ name, url, lang, kind, line, maker?, checked?, daily? }] }` (≤500) | `{ added, updated, skipped: [{ i, e }], opened }` (`daily` 1 or 0, none: 1; a seed already there gets it only when the seed says it) |
| `POST /admin/frames` | `{ key, games: [{ id, result: "yes"\|"no", final? }] }` (<=500; the admin key only) | `{ ok, set, skipped: [{ i, e }] }` |
| `POST /admin/shots` | `{ key, shots: [{ id, data }] }` (<=40, base64; the admin key only; chat Passport) | `{ ok, set, skipped: [{ i, e }] }` (e `id data big type size nogame off`); none at all: e `shots` |
| `POST /admin/tags` | `{ key, games: [{ url, tags: [topic, ...], lang? }] }` (<=500; the admin key only; `lang` none: `en`) | `{ ok, set, tags, skipped: [{ i, e }] }` (e `url lang tags tag twice nogame`); each game's topics become the list |

Actions (chat J adds `nocrown`, admin key: the game of the week's crown taken off, its card closed; `pic_ok`, `pic_no`, `pic_off`, both keys: the waiting logo shown or refused, the shown one taken off; chat Passport adds `shot_off`, `shot_on`, both keys: the game's picture taken off, or one allowed again; `pic_off` takes the picture too — Done leaves a waiting logo open; `told`, admin key: the To tell email is sent): `list` and `show` (need kind, name, line ≤ 60 characters and lang), `reject` (with `reason`: `notdaily notgame
broken unsafe copy other`), `leave`, `edit`, `done` — both keys; `hide`, `delete`, the `url` of a game that has been on the
list, and closing a "numbers jump" card — the admin key only. `fields`: `kind
name maker line lang url daily res` (`daily` 1 or 0, both keys, with any action: a "Not daily" report is closed with `done` and
`{ daily: 0 }`; chat Beyond; `res` `tries`, `time`, `points` or `""`, both keys: how the results pasted for it are read, chat Score). The queue page offers `reject` without `notdaily` (still taken). Logicers' own games take only `done` (they change in `src/logicers.js`).

A card: `flags` first (`blocklist_host blocklist_words other_site hp lang_differs noopen`), then the game, `sent` (who sent
it: name, and email for the admin key only), `check` (what the look saw: `final`, `status`, `same_site`, `title`, `lang`,
`desc`, `daily_hint`, `error`), `link` (the last nightly check: `state`, `last`, `fails`), `reports` (`n`, `browsers`,
`reasons`), `rows` (its open queue rows), `left`, `page`, `crown`, `maker_of` (a claimed game: `{ id, name, slug }`),
`claimed_at`, `line_by` (`maker` when the line is the maker's). A fix of a claimed game's `maker` renames the maker on all
its games.

**To tell** (chat J, stage 4; admin key only, as the senders' emails are): the games listed in the last 7 days whose sender gave
an email, not claimed and not yet told, oldest first. Each card carries `tell`: `email`, `name`, `link` (a single-use claim
link; its keyed hash goes into `tokens` when the list is shown, so it works for 90 days, and the same link comes back until
one of the game's links is used), `page`, `subject`, `text` (the ready English email: the game is on Play <Language> with
its page, the players sent so far from 1, the claim link, "nothing else is needed; reply to take it off", signed Logicers),
`gmail` (an address that opens Gmail writing it from logicers.world@gmail.com) and `from`. Since chat N (22 Nov 2026) the
subject and the text are in the game's language (the words `mail.*` of `words/<lang>.json`); the queue page stays English. The queue page shows Copy the
text, Copy the subject, Write it in Gmail and Sent (`told`). Nothing is sent by the Worker: Claude writes the emails by hand
once a week (the plan's prompt M).

The error keys: `link` (not an https address with a real host), `here` (already listed or waiting, the address compared
without `www.`, tracking parameters, trailing slash or `#…`; or a rejected one), `busy` (a brake or the day's cap), `bad`
(a field), `origin`, `body`, `big`, `not_found`, `nolang` (a language not open), `nogame`, `key` (a wrong key),
`admin_only`, `logicers`, `action`, `reason`, `field` (with `field`), `filter`, `games`, `server`. Import skips: `game url
lang kind name line maker here twice claimed` (a claimed seed keeps its maker's words).

## The numbers it relies on (Workers Paid)

- **The nightly job** (02:10 UTC) looks at listed games: first the 50 with most players in the last 7 days, then those that
  failed last time, then the oldest look; it reads each page's title and description, and a blocklist word it did not see
  last time hides the game at once (a "blocked" card). A host that answers 429 or 503 is left alone for the rest of the
  night and looked at first the next night (see the limits). It also writes a "numbers jump" card, left for Khayyam, for a game
  whose day passed 100 players and ten times its average of the 7 days before, and deletes the senders' names and emails of
  games off the list (rejected, hidden, dead) for 90 days.
- **The nightly job's limits**: a cron at most once an hour may run 15 minutes of wall time and up to 15 minutes of CPU;
  `limits.cpu_ms` is set to 300,000 (5 minutes, the most a setting allows) and the night needs a few seconds of it: waiting
  on the network is not CPU. **Link checks: at most 300 a night, 6 at a time**
  (a Worker may have six connections waiting for headers at once), **but never more than one request at a time to one host,
  and at least 2 s from the end of one answer to the start of the next request to the same host** (`NIGHT.gap`; a redirect to
  another page of the same site is a request too, and `www.` is the same host). The night's list is taken by host in turn: a game
  whose host is busy or in its pause is passed over for the next game, in the list's order, of another host, so 6 at a time are 6
  different hosts. **8 s each** for the whole walk (the time a look waits for its host's turn is not part of the 8 s), at most 5
  redirects. **A host that answers 429 or 503 is stopped for the rest of the night** (chat F2): nothing more is asked of it, its
  games passed over do not use up the 300 (`NIGHT.spare`: 300 more rows are read for this), no fail and no card is written on
  them, and the next night its games go first (the table `throttled`: the host, the nights in a row, the last day, the status;
  made by the Worker on the first request and in `schema.sql`; a row is deleted when the host answers a page again, and after 30
  days). **Only when a host has answered 429 or 503 on 3 nights in a row** (`NIGHT.hostNights`) does a card go under Dead links:
  ONE card for the host, "check by hand: the host … answered 503 on 3 nights in a row (n games)", on the host's first game looked
  at; it is not one per game, nothing is ever hidden on a 429 or 503, and the card closes by itself when the host answers a page.
  A night the host answers something else, or is not looked at, starts the count again. A 403, a 500, a time-out and the rest
  are still the game's own card, as before. **What a person has cleared stays quiet** (23 Dec 2026: of 12 dead links, 10 were working
  games): a card closed on the queue page does not come back for the same answer for 30 days (`cron.js` `QUIET_DAYS`, `quietOf`): the same
  403, a page that works in a browser but says 404, the same other site, a host's 429. A new answer still does, and the card's own text
  is the memory: nothing more is kept. **The night starts no look after 12 minutes** (`NIGHT.budget`), so the one batch of
  writes at the end is never cut by the 15 minutes. **What a night takes**: 60 games of one host with 0.3 s answers take
  60 × 0.3 s + 59 × 2 s = 136 s (2 min 16 s); with 1 s answers 3 min; if every page runs to the 8 s time-out, just under 10 min.
  300 games of one host with 1 s answers do not fit: 240 looks fit the 12 minutes and the rest wait for the next night. Games of
  different hosts go side by side, 6 at a time. 300 looks × 6 hops = 1,800 fetches of the 10,000 subrequests a run may make; the
  look reads the first 128 KB of a page.
  With 2,000 games each is seen about once a week; with more, the cadence stretches by itself. The writes go in one batch
  (D1 allows 1,000 queries a run).
- **Scam pop-ups** (23 Dec 2026; the story: claude/maker-outreach-23dec.md): `SCAM_HOSTS` in `src/check.js` is the one list of their
  hosts. A sent game whose page names one has "Scam pop-up: <host>" first on its card; for a listed one the nightly look puts a card
  "scam pop-up: <host>" under Dead links. Neither hides a game. They read the page's own text only; what another script brings is seen in a
  browser: `npm run look` on the Mac opens every listed game once, hidden, takes nothing and sends nothing (about two hours), and prints
  the games that ask for such a host, those with a fake "Confirm you are not a robot" from a host not in the list yet (add it there), and
  those that go to another site by themselves; `npm run shots` notes the hosts too and keeps no picture of such a page.
  Ctrl+C stops the look and saves; the same command goes on. A browser that stands still is closed and a new one goes on with the same game
  (24 Dec 2026: the look stood still at 2,900 of 4,800); every 300 games it gets a new one anyway.
- **The add check** runs after the answer (`ctx.waitUntil`, which may run 30 s past the answer): one GET, 8 s, 5 redirects,
  the first 512 KB read.
- **Brakes per address** (in memory, never stored; `BRAKE` in `src/util.js`): 600 hits and 600 views in ten minutes, 30
  adds an hour, 20 reports in ten minutes, 10 wrong keys in ten minutes, 3,000 API reads in ten minutes. **Caps per address
  and UTC day** (the `nets` table: a keyed hash of day, address and what, never the address; `NET` in `src/db.js`): 50
  counts a game, 300 counts in all, 50 views a language, 10 adds. An IPv4 address counts whole, an IPv6 address by its /64.
  **Caps a day over everyone** (the `caps` table): 500 adds, 2,000 reports.
- **The game of the week** (chat J, 20 Nov 2026, plan 2.20): on Monday the nightly job closes the week before (UTC). In each
  language the game with most votes wins, among games with at least 3 votes from 3 addresses (`VOTE_MIN` in `src/cron.js`);
  a tie goes to the game that sent fewer players that week. A win where the two busiest addresses hold more than 80% of the
  votes gets a "Game of the week" card left for Khayyam (only the admin key closes it; the crown shows until he takes it
  off). The winner wears a crown on its coins and its game page for the whole next week; the pages never write a tally.
  Then the week's votes and play hashes are deleted.
- **The claim** (chat J, 20 Nov 2026, plan 2.20): optional, never needed for a listing, no sign-in. A maker key is 24
  random base32 characters, shown once, kept on the device (`portal.maker`) and in the database only as a keyed hash
  (`makers.key_hash`); a line's secret only as the keyed hash of game and secret (`games.claim_hash`, cleared once used);
  a claim link only as a keyed hash (`tokens`, made when the To tell list shows it, gone once used). Brakes: 20 lines an
  hour, 10 looks or wrong links an hour, 20 wrong maker keys and 60 changes in ten minutes, 20 logos an hour.
- **Logos and numbers** (chat J, stage 3): a logo waits for a look (queue kind `pic`, under Edits) and is then served by the
  Worker from D1; on a coin it is large and round with nobody today, small in the corner after (the number stays the hero).
  Logicers' own coins carry their games' drawings (`lg-<key>` in `portal/a/icons.svg`). A claimed game's page draws its
  players by UTC day for 90 days (no script) and its countries, named by `Intl.DisplayNames`; nothing shows before the
  first player.
- **Today** is the UTC day for every number; the hashes of (UTC day, device id, game or `view:<lang>`), keyed with
  `PORTAL_KEY`, are deleted the next night.
- Pages are cached at the edge 5 minutes, `/api/counts` 60 s, keyed on the path and the parameters a page reads (`l` on
  About, `lang` on `/api/counts`) and nothing else, so `?x=1` cannot skip the cache. A local run (`ALLOW_ORIGINS` with
  `localhost`) keeps nothing.
- **Chat K, 20 Nov 2026.** A page's `Cache-Control` is `public, max-age=0, must-revalidate, s-maxage=300`: five minutes at
  the edge, and a browser asks again each time (the answer comes from the edge), so nobody sees the page from before an
  update. Every edge key also carries the deploy's version (`versionOf`: the stamps of `ASSET` and, from
  `wrangler.jsonc` `version_metadata`, the id of the Worker's version), so a deploy shows its new pages at once. What
  the edge serves is given the Worker's own `Cache-Control` back (the kept copy carries it as `PL-Cache-Control`), because
  the zone's "Browser Cache TTL" rewrites `max-age` on cached answers: on the Cloudflare dashboard, logicers.com →
  Caching → Configuration → Browser Cache TTL should say **Respect Existing Headers**. `src/index.js` must export only
  functions and objects: workerd takes every export for a handler and will not start on a plain value.
- The public pages' CSP also allows `https://static.cloudflareinsights.com` (scripts) and `https://cloudflareinsights.com`
  (its reports): Cloudflare Web Analytics, which is on for the zone and writes its beacon into every page. The queue, the
  claim pages and the maker's form keep the plain CSP (`CSP` in `src/pages.js`; the public one is `CSP_PUBLIC`).
- The name in the head goes to `/` from every page; the language button of a language's page opens a sheet with the open
  languages (`sheetLangs`), each a link.

## What it keeps

Games (address, its compared form, the host, language, kind, name, maker, one line, status, dates, the last link check,
players in all); for a sent game, the sender's name and email if given and what the look saw; counts by game, UTC day and
country (from Cloudflare's request data); players today by language page; the day's keyed hashes until night (devices in
`seen`, addresses in `nets`); reports (the reason, the day, a keyed hash of the browser's id); the queue; the day's caps; for
each game the blocklist words its last look saw (`block`) and when it left the list (`off_at`); for the game of the week,
this week's votes (keyed hashes of the week with the device and language, and with the address; deleted when the week
closes), the keyed hashes of this week's counted plays (`wseen`, same), and each week's winner per language with its votes
and addresses as two numbers (`gotw`); for a claimed game its maker (`makers`: a name, its slug, the keyed hash of the key,
two dates; `games.maker_id`, `claimed_at`, `line_by`), the pending line's keyed hash, and the claim links' keyed hashes
(`tokens`; `games.tell_n` counts the used ones); a claimed game's logo (`pics`: its bytes, type and size; one waiting and
the one shown, `games.pic`), and when the To tell email went (`games.told_at`); the searches on a language's page that found
nothing, as words only (`misses`: the day, the language, the term as it was compared, how many times; chat S), 90 days; and the hosts
that answered 429 or 503 to the nightly look (`throttled`: the host, the nights in a row, the last day, the status; chat F2), 30
days after the last. A sender's name and email
stay while the game may be listed and go 90 days after it is rejected, hidden or dead (at once with a delete). Lists (chat Lists): see
Lists above (a list's words and games, its members' names and the keyed hashes of their tokens and its key, the days they played, this
month and the last). Stars and comments (chat Hooks): each rating with the keyed hash of (device, game); each comment's words, name, UTC
day and that keyed hash, its reports' keyed hashes; kept while the comment and the game are (`src/stars.js`). Who comes back (chat Fix):
`back`, a keyed hash of (device, game), its first and last UTC day and how many days, 42 days after the last; `times`, how many plays of a
game fell in each bucket of minutes, with no device and no day, while the game is here; `games.back` and `games.mins`, the two numbers
the pages show (`src/back.js`). Results (chat Score): `results`, the value read from a pasted result with the game, the UTC day and a keyed hash
of (day, device, game), 30 days, never the text (`src/results.js`); `games.res_kind`, how a game's results are read; `gotd`, each language's
game of the day, 40 days. Pictures (chat Passport): `shots`, the newest picture of each game's page, with `games.shot` and `games.shot_off`, until
the game is deleted or the picture taken off. On the device only, never sent: `portal.pass` (the languages played in, the first day and the games
tried), `portal.home` and `portal.learn` (the languages being learned and their game of today); of the wall (22 Dec 2026) `portal.now` (which
of today's five was the next one) and `portal.fin` (the day the five were celebrated). The wall keeps nothing about anyone and sends nothing.

## A new language

Its words file `words/<code>.json` and one import line in `src/words.js` (a test fails until the line is there), its row
in `src/langs.js` (all 51 rows are there already; check once that "Play" is not a big brand in that country, as for
Polish), and its starting games (`npm run import -- seed/<code>.json`). It opens by itself at its first listed game
(Khayyam, 25 Nov 2026: one is enough, it was 5; a waiting game does not count, nor Logicers' English ones shown elsewhere).

**Chat X, 23 Nov 2026:** the 19 languages of waves 1 and 2 (uk cs ro hu sv no da fi el ca az id vi; he ar fa th zh-hans
zh-hant) have their words files, as copies of `en.json` until the words chats write them (what the new keys must tell:
`notes/words-x.md`), and their import lines; their rows in `src/langs.js` are checked (Norwegian is Bokmål: its pages say
`lang="nb"`). A plural form is used for every CLDR category a language has (Arabic: `.zero .one .two .few .many`, the
plain key being `other`), only from the language's own file. Nothing opens before its first listed game. **Chat R, 24 Nov 2026:** a
row's `nu` is the language's own digits (Arabic `arab` ٠١٢٣, Persian `arabext` ۰۱۲۳; Urdu would need its own look):
every number on the server and the device is written with `numTag(code)`, because browsers' own data differ (newer ones
write Arabic with 0123). Right to left needs nothing per language: `dir` in the row, and the CSS is logical. **Chat S, 24 Nov
2026:** wave 3's 20 (hr sr bg sk sl lt lv et eu gl cy ms fil hi bn ur ta sw kk ka) have their words files, copies of `en.json`
with only the plural forms each grammar has (Welsh all six, Malay none; what to write: `notes/words-s.md`), and their import
lines; their rows are checked: Serbian and Kazakh in Cyrillic, Urdu right to left with 0123 (`nu` `latn`, as Jang writes),
Bengali in its own digits (`nu` `beng`, as Prothom Alo writes). If a language's name
changes in `src/langs.js`, run `python3 scripts/glyphs.py` (below): a test says so.

**Chat Tail, 30 Nov 2026 (wave 4, `claude/play-big-29nov.md`): a language is one row.** The languages beyond the 51 live in
one table, `src/langtable.js` (code, its own name, English name, script, direction, digits, CLDR plural categories, the locale
of its numbers where CLDR has none, `Play`); `src/langs.js` reads it into rows of group `wave4`. To add one:

```
# a row in src/langtable.js, then:
node scripts/langs.mjs        # its words file (the page set in English) and its import line in src/words.js
python3 scripts/glyphs.py     # the badge's drawing of its name (Latin, Cyrillic, Greek)
npm test
```

**The fallback is per key.** A language of wave 4 opens with only the **page set** in its own words (`src/pageset.js`,
`PAGE_SET`, 56 keys: what a language page, its kind pages, a game page, the add sheet and the search sheet show, and the
lines Google reads; each key's place and length for the words chats: `notes/words-tail.md`); every other key (the claim
pages, the maker's form, the report's reasons, the email) is English, key by key, until its words chat writes the whole file
on demand. A word that is English on a page (missing, or the English copy a language starts with) takes English's own
plural forms by English's rules (the page tells `portal.js` which: `enk`); a language's own words take its own forms by its
own rules (`pr`, or none where CLDR has no plural rules: `plural` `-` in the table). The maker's form and a claim link that
works no more take a language with a whole file (`FULL`). The 51 keep whole files (the words tests). The games chats deliver
a language with its first game (`seed/<lang>.json`; 30 Nov 2026: one game opens a language, the 3-game rule and `seed/wait/` are gone).

**Digits (chat Q4, 30 Nov 2026).** workerd, the Worker's runtime, has a smaller ICU than Node: for a language it lacks it writes
numbers in 0123 the American way, whatever `-u-nu-` says (Play नेपाली showed "#93 · जम्मा 1" while the device wrote १). So a row
whose digits are not 0123 and whose language workerd lacks names, in the table's `numbers` column, a locale workerd has that writes
them exactly as the language's own CLDR locale does (ne sa dz `hi`, as `bn`, ps `fa`, ckb `ar`, bho my `en`, km `vi`).
`test/test_q4.mjs` holds the list of workerd's locales (checked with wrangler 4.145.0's workerd) and fails for a row that would
write 0123. Numbers of 0123 languages workerd lacks are written with American separators on the server; nothing on a page of
wave 4 reaches 1,000 yet.

**A game in the wrong language (chat Q4).** `node scripts/move.mjs zh-hant yue <address> ...` moves listed games to another
language as the queue's Edit does with its language field (they keep their id, date and counts; the page moves to
`/<new>/g/<slug>/`). Run it before importing a seed that lists the same games under the new language, so the import updates
them there instead of adding them twice.

**Fonts.** Geologica draws every Latin, Cyrillic and Greek name; the letters its six files lack (ʻ ɣ ʋ ṭ ṣ ԥ ʉ Ἀ ἑ ɬ and the line under a
letter, U+0331: Oʻzbekcha, Hawaiʻi, Eʋegbe, Tamaziɣt n laṭlaṣ, Аԥсшәа, Nʉmʉ Tekwapʉ̱, Ἀρχαία ἑλληνική, Albaamo innaaɬiilka) are in
`portal/a/fonts/geologica-extra.v3.woff2`, built from Geologica's own outlines by `python3 scripts/fontextra.py` (its seventh
`@font-face`, last; a changed file takes a new number, also in `portal.css` and `scripts/glyphs.py`). A letter and its mark are drawn
from one file or not at all, so Gitsenimx̱ has an x of its own there (the family "Geologica line", for that name only). Every other
script is drawn by the visitor's own fonts. Hokkien and Hakka write tones with marks Geologica does not have (a̍ ô͘ ṳ̂), and Guarani,
Iñupiaq, Comanche, Gitxsan, SENĆOŦEN and Ancient Greek letters it lacks (g̃ ḷ a̱ g̱ Ȼ ῆ): their pages' text takes the visitor's own
font, letter and mark together (`html:lang(nan) body.pl` in `portal.css`); `test/test_q4.mjs` 7 fails when another page's words need
such a mark.
Chinese and Cantonese ledes keep their words whole and break at 、，。 only (`word-break: keep-all`; `test_q4.mjs` 8).

**Chat R, 16 Dec 2026 (`claude/play-langs-16dec.md`): 16 languages beyond the 206** (ik ia ie ltg pau tok kld com pqm git str bcj jbo mzs
grc mhr), each a row as above, found with their first game by the hunt H1-H4. A new language counts if it has its own Wikipedia edition,
or an ISO 639-3 code and real speakers or writers; auxiliary languages count (Interlingua, toki pona), fictional ones do not. From
`MOST_LANGS_FROM` (159) open languages the home's claim ends ", in the most languages" (`pages.js claimOf`): one more than Wordles of the
World, whose page is checked each week. Tests: `test/test_langs16.mjs`.

**Chat R2, 17 Dec 2026 (the same doc): 23 more** (crh gom ks pdc bal aii smj sma sje izh aqc nus pyu nkr ess mic crg kut dih akz mxp zku
mpj), found by the hunt H5: 245 rows in all. Where each name comes from: the notes under the table. Plains Cree has no row of its own: its
game is on `cr`, whose name is the Plains Cree one (a variant goes on the main page, as Nynorsk on `no`). With chat R's import and this one
Play is open in 164 languages, so the home's claim ends ", in the most languages". ks, bal and aii run right to left; ks writes ۰۱۲۳ in
Urdu's locale (Persian's has the Iranian calendar). If a words chat writes Nuer or Ktunaxa, their marks (ɛ̱̈ ɔ̱ k̓) need the visitor's own
font: add the language to the `html:lang(...)` rule in `portal.css` (`test/test_q4.mjs` 7 says so). Tests: `test/test_langs17.mjs`.

**Chat Q6, 18 Dec 2026 (the same doc), the check of the 61 languages opened by both imports** (and one more game in Scots): with their real
games and words on a local Worker, `portal/tests/check.py --only-langs` (section 27; `LANGS_SINCE`, `LANGS_ONLY`) looks at each one's page, a
kind page, a game's page, the languages' sheet, both sheets, the badge and the streak's words at 320, 390 and 1280, light and dark. Run it
after every batch of new languages. Two faults fixed: the Burmese and Tibetan names (and Dzongkha's, not open yet) are drawn a little smaller
on a higher line, since their strokes ran into "Play" and "by Logicers"; a Wanted kind has 8 px more room, where Guarani's "Ta'angambyry"
broke in two. Tests: `test/test_langs18.mjs`.

## For the front end (chat B)

Every template and the list of classes are in `src/pages.js` (change the markup there freely; keep its class list true).
`ASSET` at its top names the static files: put the stamped names there. Each page carries
`<script type="application/json" id="pl-data">` with `lang`, `page`, `words` (the language's words), `contact`, and
`game`, `kind` or `langs` where they apply. The device's storage: `portal.id` (the device id, 16 random bytes as 22
base64url characters, made once), `portal.mine`, `portal.lang`. A click on an element with `data-hit` sends
`navigator.sendBeacon("/api/hit", JSON.stringify({ game, id }))` (the game is the nearest `data-game`); a page under
`/<lang>/` sends `/api/view` once.

**Built (chat B, 19 Nov 2026):** `portal/a/portal.css` (direction B, Gallery: light and dark from the device, logical
properties only, ring colours `.t0`–`.t11`), `portal.js` (counts, Save and Yours, the sheets, More on a kind's page, which
asks `/api/<lang>/games` 60 at a time after the first 60 the page shows), `admin.js` (the queue; Trusted Types policy
`portal-admin`; "Remember on this computer" only for the review key), `icons.svg`, `icon.svg`, Geologica in `a/fonts/`
(OFL, `OFL.txt`). After changing any of the five files, run `npm run stamp`: it writes their stamps
(`/a/portal.css?v=…`) into `ASSET`, and `test/test_assets.mjs` fails until you do. `portal/_headers` lets browsers keep
`/a/*` for a year (safe: a changed file has a new stamp; a new font gets a new name, `geologica-latin.v1.woff2`).
The browser check: `python3 ../../portal/tests/check.py` against `wrangler dev` with the seeds imported (its first lines
say how); it needs Python's Playwright (`pip install playwright`, `playwright install chromium`). Its section 11
(chat K) runs alone with `--only-k`.

**Chat H, 20 Nov 2026 (plan section 10):** a tile is the coin and the name under it: the coin opens the game's own site in a
new tab and counts (one tap to play), the name (44 px) opens its page (**chat N, 22 Nov 2026: taken back by Khayyam, the coin
opens the game's page in the same tab, as the name does, and counts nothing; Play and the big coin on that page, the dice and
My run count; Logicers' own coins, which have no page here, still open the game and count**); a coin with nobody today shows its kind's icon large
(`.is-0`), and no 0 is ever written; Logicers' coins are filled with ink; Sport is a trophy and Knowledge a light bulb
(`icons.svg`). The hidden robot field is named `pl_x9` in the form (the API still reads `hp`).

**Chat N, 22 Nov 2026 (the plan's section 0, 22 Nov):**
- **The coin opens the game's page.** In `tile()` (`src/pages.js`) and `build()` (`portal.js`, for Yours and More) the coin
  and the name are one link to `/<lang>/g/<slug>/`, in the same tab, one tab stop (the name is out of the tab order), with no
  `data-hit`. A Yours tile keeps the game's own address in `data-url`, which My run plays. Logicers' coins are as before.
- **Claim from "Add a game".** `POST /api/add` answers `here` with `game: { id, name }` for a listed game that is not
  Logicers' and not claimed; the sheet's "It's already here" (`.sheet-here`) then shows Claim (`.sheet-claim`, the word
  `claim`) to `/claim/?g=<id>`.
- **The claim pages, the form and the email in the game's language.** Their words are the keys `claim.*` (the claim pages),
  `maker.*` (the form; it also uses `f.kind`, the kinds and `claim.e_server`) and `mail.*` (the To tell email) in
  `words/<lang>.json`, with marks (`{game}`, `{url}`, `{head}`, `{mail}`, `{claim}`, `{lang}`, `{play}`, `{page}`, `{link}`,
  `{name}`, `{n}`) that the code fills. Only those pages carry them in their data (`OWN_WORDS` in `src/words.js`). `maker.js`
  reads every word from the page's data and has none of its own. The English is in all 12 files until chat P translates it.
  `bestLang()` in `src/words.js` picks the form's language from `Accept-Language`. The browser check's section 13
  (`--only-n`) looks at the three pages and the sheet in the 12 languages.

**Chat X, 23 Nov 2026 (claude/play-next-23nov.md, prompt X):**
- **The Words pages for search.** `/<lang>/words/` takes its `<title>` (then ` · Play <Language>`), its description and its
  list's JSON-LD name from `seo.words_t` and `seo.words_d` (English "Word games like Wordle"); each words file names its own
  language there, in its own words, with no mark. What the page shows does not change. Every kind row's name on a language
  page (and on its 404) is a link to its kind page (`.row-hl`, `.row-ta`), so a short row with no More still leads there and
  search engines reach every kind page without the sitemap; the link reaches up over the head's padding and hairline, so it
  is 44 px and adds no height.
- **The optional badge.** `src/badge.js`: `GET /b/<id>.svg` (and `?d=1`), the HTML for the maker's form (`badge` on each
  listed game in `POST /api/maker`), and nothing else: not in the email, not on the claim pages. "Play", the language's name
  and the coin's digits are outlines of Geologica (`src/glyphs.js`), so the badge looks the same on every site; a name
  Geologica does not cover (日本語, 한국어, עברית, العربية, فارسی, ไทย, Chinese) and the small "by Logicers" are text in the
  visitor's own fonts, with a width estimated a little wide. `src/glyphs.js` is made by `scripts/glyphs.py` from
  `portal/a/fonts` and the names in `src/langs.js` (`pip install fonttools brotli uharfbuzz`, then
  `python3 scripts/glyphs.py`); run it again only when a name in `src/langs.js` or the fonts change. On the form
  (`portal/a/maker.js` `badgePart`): the two pictures (light, dark; the one chosen is ringed), the chosen one's HTML and
  Copy; words `maker.badge`, `maker.badge_p` and `claim.copy`. About says it in one sentence.
- **Found on the way, fixed:** with the numbers hidden, the coins of the kind Numbers still showed today's players (on a
  language page, the Numbers kind page and the 404): `hush` in `src/pages.js` kept every key named `numbers` (meant for a
  claimed game's own days and countries), and `byKind.numbers` is one. Only the page's own `numbers` is kept now.
  The browser check's section 10 and 13 also follow the words files where they still expected English (the To tell email
  and the logo's message are in the game's or the form's language since chats N and P; Swedish has a words file now).
- **The browser check's section 14** (`--only-x`): the Words titles in the 12 languages; the kind rows' links (44 px, no
  height added, measured against the same head without the link) at 320, 390 and 1280, light and dark; the badge on the
  form in the 12 languages at three widths, both looks, stretched words, Copy; the badge as a picture on another page
  (52 px high, nothing else loaded), against both local Workers.
