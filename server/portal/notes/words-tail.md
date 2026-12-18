# The page set: what the words chats of wave 4 write (chat Tail, 30 Nov 2026)

For the words chats W4a–W4t (`claude/play-big-29nov.md`) and W5 (`claude/play-langs-16dec.md`). A language of wave 4 (`src/langtable.js`, 171 rows) opens with **only these
keys** in its own words. Every other key (the claim pages, the maker's form, the report's reasons, the email, the vote) falls back
to English **key by key** (`src/words.js`); its words chat for the whole file comes later, when a maker of that language claims a game.

Each language starts with `words/<code>.json` as an **English copy** of the page set (made by `node scripts/langs.mjs`; its lines name
the language in English: "Daily games in Icelandic"). Replace it whole: **the keys below, in this order**, flat JSON, two-space
indent, every mark kept (`{n}`, `{lang}`), nothing else in the file. A plural key (`streak_n`) takes the forms of the language's
grammar right after it (below). Then `npm test` (the words tests: `test/test_tail.mjs` 2, `test_misc`, `test_seo`).

## The keys

"Place" says where the word shows. "At most" is in characters (letters as a reader counts them); a word longer than that is cut or
pushes a line on a phone. Words from how big native sites say them (the language's Wikipedia interface and MediaWiki's messages
first, then Android strings, then its big sites), never translated word for word; the shortest common word; informal you (the
middle level where a language has three); very simple.

| key | place | at most | what it must tell |
|---|---|---|---|
| play_word | the first word of the page's name ("Play Íslenska") | 6 | "Play". Keep it, unless "Play" alone is a big local brand (as play.pl in Poland): then change nothing and tell Khayyam |
| by | under the name, small, a link to Logicers | 22 | "by Logicers" (Logicers is a name, never translated) |
| seo.lede | the line under the name on the language page; also what Google reads | 160 | what the page is, in the words people of the language type: daily games in the language, a new game every day, word games, quizzes, maps and more, free, no sign-up. Names the language itself (no mark), no "Wordle" |
| add | the filled button at the top of every page, the foot, Wanted's tiles | 22 | "Add a game" |
| search | the magnifier's name and the search field's placeholder (once the language has 40 games) | 16 | MediaWiki's own word for its search box |
| dice | the random-game button's name (its word shows on a computer) | 22 | "Random game" |
| f.lang | the title of the languages' sheet, and the language button's name | 16 | "Language" |
| close | the × of every sheet, for screen readers | 12 | "Close" |
| from_logicers | the head of the first row (Logicers' own games) | 22 | "From Logicers" |
| more | at the end of a full row, a link to the whole kind | 14 | "More" |
| new | the ribbon on a game's coin for its first week; also the head of the New row on a language page (games listed in the last 14 days) | 10 | "New" |
| top | the head of a row on the language page: the games played most these 7 days, the best rated first among equals (chat Hooks, 12 Dec 2026; `claude/play-shape-11dec.md` H4) | 14 | "Top": a short heading, as a chart or a shop says it ("Top", "Most played"), one or two words |
| mine | the head of the device's own row (saved and played games) | 18 | "Your games" / "Yours" |
| star | the bookmark that keeps a game in that row, for screen readers | 14 | "Save" |
| streak_n | beside the flame in that row: days played in a row (from 1) | 28 | "{n} days in a row", each form below |
| passport | the first coin of that row, and the title of the sheet it opens: a stamp for each language the player has played in (chat Passport, 17 Dec 2026; `claude/play-best-14dec.md` P1) | 16 | "Passport": the document people travel with, the word on its cover. Not a password |
| run | the button that plays the next game of the row ("Next game 2/5") | 20 | "Next game" |
| run_done | when every game of the row was played today | 40 | "All played today" |
| td.today | the Today card's first word, before the date, only where the server's Intl has no word for today in the language (chat Fix, 14 Dec 2026; the list of those languages is under this table). Where Intl has one, this is never shown | 12 | "Today", as a calendar or a phone says it |
| tomorrow | the Today card once a device has played five games, and the sheet at the end of a run: before the time left, "Tomorrow 4h 22m", beside the blurred coin of tomorrow's game of the day (chat Score, 16 Dec 2026; S6) | 16 | "Tomorrow", the day after today, as a calendar says it; a word alone, not "the next day" |
| learn | a small button at the top of the Today card, on the page of a language that is not the player's own; on and off (chat Passport, 17 Dec 2026; P2) | 26 | "I'm learning this": the player says it of this language ("I am learning this language"). It may take two lines; as short as a person would say it, no full stop |
| today_n | a game's players today (when the numbers are shown) | 18 | "{n} today" |
| total_n | **the place line** beside "by Logicers" ("#3 · 12 in all": the language's games) and **a kind page's count** ("133 in all"); a game's players in all (when shown) | 16 | "{n} in all": a count of everything there is. Read it in both places |
| cat.words … cat.other | the kinds: each row's head, a kind page's name, the add sheet's eight buttons, Wanted | 16 | Words, Numbers (math and logic), Maps (geography, places, flags), Knowledge (quizzes, trivia), Music, Screen (film and TV), Sport, Other. The subject word, one word where the language has one |
| wanted | the head of the row of kinds with no game yet | 16 | "Wanted" (as on a poster: games of these kinds are wanted) |
| f.link | the add sheet: the field for the game's address | 30 | "Link to the game" |
| f.first | the add sheet: the line under the link field (chat Polish, 9 Dec 2026; `claude/play-stay-9dec.md`, D2) | 120 | "Games you can play here come first. The others go lower." Two short sentences, the informal "you" |
| f.kind | the add sheet: the label of the eight kinds | 14 | "Kind" |
| f.daily | the add sheet: the switch under the kinds, on by default (chat Beyond, 3 Dec 2026; `notes/words-beyond.md`) | 30 | "New puzzle every day": the game gives a new puzzle each day. A label for a switch, no full stop |
| f.name | the add sheet: the sender's name (optional) | 20 | "Your name" |
| f.email | the add sheet: the sender's email (optional) | 20 | "Email" |
| f.optional | after those two labels: "· optional" | 14 | "optional", lower case where the language allows |
| f.send | the add sheet's button | 12 | "Send" |
| f.thanks | after sending | 64 | "Thanks! We look at new games every week." |
| f.e_link | the address does not start with https:// | 50 | "That's not a web address." |
| f.e_here | the game is listed already (a Claim pill may follow) | 36 | "It's already here." |
| f.e_busy | too many sent from one place | 56 | "Too many at once. Try later." |
| play | the big button on a game's page | 12 | "Play" as a verb, an order to the player (the game's own button word, Android "Play") |
| open_site | the small arrow beside Play: opens the game on its own site | 30 | "Open its own site" |
| anytime | a game's page, under its line, only for a game that is not daily (chat Beyond, 3 Dec 2026; `notes/words-beyond.md`) | 24 | "Play any time": this game has no puzzle of the day; you can play it whenever you like. Not "Not daily" (that is a complaint) |
| back | a game's page, one line under the buttons, and the name of the ↺ % on a card (for a screen reader) (chat Fix, 14 Dec 2026; F8) | 22 | "{p} come back": of the people who played it, this many played it again on another day. `{p}` is a percentage ("64%"), once, where the language puts it. Present tense, no full stop; it never says how many people |
| report | a game's page: the button that opens the report sheet (its reasons stay English); also the flag on a comment | 14 | "Report" |
| c.comment | a game's page, under its stars: the label of the field where a player writes a short comment on the game (chat Hooks, 12 Dec 2026; H2) | 18 | "Comment": a noun, the label of a text field (what you write there), not an order |
| res.better | the sheet after a game, once a result is pasted: the player's place among today's players of this game (chat Score, 16 Dec 2026; S4) | 46 | "Better than {p} of players today": the player did better than this many of the people who played it today. `{p}` is a percentage ("64%"), once, where the language puts it. No full stop; about the player ("you did better"), never how many people |
| res.today | the title over a game's seven bars, how today's results spread: in that sheet, on the game's page, on the maker's form (chat Score; S4) | 26 | "Today on Play": how today went on this site. "Play" is the site's name in the language, the word of `play_word` |
| res.not | that sheet, when the pasted text is another game's or none (chat Score; S2) | 48 | "That's not this game's result." A short, calm sentence, with its full stop |
| yours_q | a game's page, under the game: "Your game?" then Claim, or "Write to" and our email | 40 | "Your game? Write to". Must start with the question and its own question mark (? ？ ؟ ;), the part after it ends where the email follows |
| claim | the pill after "Your game?" (and in the add sheet for a listed game) | 14 | "Claim" (Google Business Profile's word in the language, or "It's mine") |
| nf | the 404 page, and search with no result | 30 | "Nothing here." |
| about | the foot's link to About (About is in English) | 16 | "About" |
| seo.daily | the language page's title for Google ("Daily games · Play Íslenska") and a kind page's title | 30 | "Daily games", as people search it |
| seo.desc | the language page's description for Google | 155 | "Daily games in {lang}: words, numbers, maps and more, in one place." `{lang}` once (the language's own name goes there) |
| seo.more | after the line under the name and after the description, only where the page has a game that is not daily (chat Beyond, 3 Dec 2026; `notes/words-beyond.md`) | 60 | "Plus games to play any time." One short sentence that reads after either line; no mark |
| seo.words_t | the Words page's title for Google | 60 | how people of the language search for games like Wordle ("Word games like Wordle"). "Wordle" only here and in seo.words_d |
| seo.words_d | the Words page's description for Google | 160 | "Daily word games in Icelandic, like Wordle. Free, no sign-up, a new puzzle every day." (names the language itself) |
| seo.kind.words … seo.kind.other | each kind page's line under its name, and its description for Google | 160 | "Daily word games in Icelandic: a new game every day. Free, no sign-up." One per kind, each different, no mark, no "Wordle" |

That is 70 keys (chat Passport added `passport` and `learn` on 17 Dec 2026, and chat Score `tomorrow`, `res.better`, `res.today` and `res.not` on 16 Dec 2026 and chat Fix `td.today` and `back` on
14 Dec 2026, in `en.json` alone until chats Words A and Words B of `claude/play-best-14dec.md`; chat Hooks added `top` and `c.comment` on 12 Dec 2026; before that 60) (`src/pageset.js`, `PAGE_SET`; 56 until chat Beyond added `f.daily`, `anytime` and `seo.more` on 3 Dec 2026, 59 until chat Polish added `f.first` on 9 Dec 2026): the doc's `play_word by from_logicers play new mine more today_n total_n cat.* wanted
add f.* search nf seo.* line` (the line is `seo.lede`), plus what else these pages show: `dice close star streak_n run run_done`
(the head and the Yours row), `open_site report yours_q claim` (a game's page) and `about` (the foot). Left out on purpose:
`players_today` (not shown while the numbers are hidden), `en_chip` ("EN" in every language), `vote` and `gotw` (the vote is out),
`about_en`, `r.*` (the report's reasons), `days90 countries edit` (a claimed game's maker only), `claim.* maker.* mail.*`.

`td.today` is for the languages whose "today" the server's Intl does not know (read from Cloudflare's runtime on 16 Dec 2026, of the 103
open ones): as ast az be bs cy eo eu fo fy ga gd gl gsw hak haw hy is jv ka kk ku kw la lb lg mk mn mt nan nap nds ne oc oj pa pam pap rn
sa sah sc sco sd so sq tt uz wo yi yue. The other open languages never show it. All 37 that open after 16 Dec 2026 need it (read the same
way, chat R): an bcj bo br ckb com dv fur git gn grc gv ht ia ie ik jbo kld km ky ltg mhr mi my mzs or pau pqm ps rw si str tg tk tok ug yo.

## Plural forms

`streak_n` (and nothing else in the page set) takes the language's CLDR forms after it, each with `{n}`: `streak_n.zero`, `.one`,
`.two`, `.few`, `.many` in that order, only those the language has (the plain key is "other"). Check them with `Intl.PluralRules`.
A form is never taken from English; while the file holds the English copy, the page uses English's own forms by English's rules.

- one: is fo lb fy af sq mk hy eo yi mn uz ky tk ug ps ku ckb sd ne si mr gu pa te kn ml or as ceb am ti so ha zu xh ast an fur sc gsw wa rm kl ce os bho dv om st tn sn ny lg mg ff ee ak ln kab tzm nah chr pap haw ia ie
- one few: bs · one few many: be · one many: scn vec · one two: se iu · zero one: cv
- one two few: gd hsb · one two few many: ga br mt gv · zero one two few many: kw
- other only (no form, one text for every number): my km lo bo jv su yo ig sah dz wo bm to tpi yue jbo
- "-" (CLDR has no plural rules: the plain key only, worded so it reads right for any number, for example "Days in a row: {n}"):
  oc la tg nap pms lmo co nds bar szl csb sco tt ba ab av kbd xal bua mdf myv udm kv vro mai sa ilo hil war bcl pam min ace ban bug rw rn kg arz ht qu ay gn yua nv cr oj jam srn mi sm fj ty ch bi mh na nan hak wuu pnb
  ik ltg pau tok kld com pqm git str bcj mzs grc mhr

## Check once per language

- **"Play"**: is "Play" alone a big local brand (a phone company, a TV channel named just "Play")? If so, change nothing; tell Khayyam.
- **Digits**: the table writes every number in `digits` (`src/langtable.js`). Own digits: ps ks ۱۲۳ (arabext), ckb sd arz ٠١٢٣ (arab),
  ne mr bho sa १२३ (deva), as ০১২৩ (beng), my ၁၂၃ (mymr), km ១២៣ (khmr), dz ༡༢༣ (tibt); every other language 0123. Look at the
  language's big native sites: if they write 0123, say so in your note (the row changes in one word).
- **The endonym** (the page's name, never in the words file): as the table has it. If natives write it otherwise, say so in your note.
- **Right to left**: yi ug ps ckb sd dv arz pnb ks bal aii. Read the head once at 320 px with the language button open.

## Scripts

Geologica (the display face) draws every Latin, Cyrillic and Greek name (with `portal/a/fonts/geologica-extra.v3.woff2` for ʻ ɣ ʋ ṭ ṣ ԥ ʉ Ἀ ἑ ɬ
and the line under a letter); the pages of gn ik com git str grc (as nan and hak) take the visitor's own font, for letters it lacks;
Armenian, Hebrew, Arabic, Syriac, Devanagari, Sinhala, Gujarati, Gurmukhi, Telugu, Kannada, Malayalam, Odia, Bengali, Burmese, Khmer, Lao,
Tibetan, Ethiopic, Thaana, Canadian syllabics, Cherokee and Chinese come in the visitor's own fonts, as Thai and Japanese do.
