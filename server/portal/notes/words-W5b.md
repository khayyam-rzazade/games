# Words W5b: the page set of yo rw mi ht gn br fur an gv (chat W5b, 16 Dec 2026)

From `claude/play-langs-16dec.md` (W5b). Rules: W4 of `claude/play-big-29nov.md`, places and lengths from `notes/words-tail.md`
(64 keys), the three of `notes/words-beyond.md`. Only `words/<code>.json` of these nine changed, whole files in PAGE_SET order,
flat JSON, two-space indent, every mark kept. `en.json` and `src/` untouched.

## What each file holds

| code | language | plural forms after streak_n | digits | endonym (table) |
|---|---|---|---|---|
| yo | Yoruba | none ("other" only) | 0123 | Yorùbá |
| rw | Kinyarwanda | none (CLDR has none): "Iminsi ikurikirana: {n}" | 0123 | Ikinyarwanda |
| mi | Māori | none (CLDR has none): "Rā i te rarangi: {n}" | 0123 | Māori |
| ht | Haitian Creole | none (CLDR has none): "{n} jou youn dèyè lòt" (Haitian nouns never change with a number) | 0123 | Kreyòl ayisyen |
| gn | Guarani | none (CLDR has none): "{n} ára ojoapy" | 0123 | Avañe'ẽ |
| br | Breton | one two few many | 0123 | Brezhoneg |
| fur | Friulian | one | 0123 | Furlan |
| an | Aragonese | one | 0123 | Aragonés |
| gv | Manx | one two few many (all four say the same: Manx keeps the noun singular after a number) | 0123 | Gaelg |

All 64 keys are written, `td.today` and `back` too. Checked in Node here: `Intl.RelativeTimeFormat` knows "today" for yo rw mi br fur but
not for ht gn an gv (it answers English "today"). Cloudflare's runtime may have less data than Node, so I cannot tell which of the nine
need `td.today`: it is written for all, and it never shows where Intl has the word. Digits: the sources I read write 0123 in all nine; the
table's `digits` stays latn. Endonyms: as the table has them.

## The "Play" check

Web searches for "Play" as a local brand in each of the nine countries or regions: none is a big local brand "Play" alone. Found only
small ones: PlayTV (a pay-TV in Nigeria, Digital Play), POWER FM's "PLAY" youth platform in Rwanda (launched 1 Jan 2026), HB Play (a
Haitian TV/radio app by Haiti Broadcasting), Vodafone TV Play (New Zealand). Nothing for Paraguay, Brittany, Friuli, Aragon, the Isle of Man.
"Google Play" is global. So "Play" stays in all nine; nothing to tell Khayyam.

## Sources

MediaWiki core `languages/i18n/<code>.json` and the extensions' i18n (MobileFrontend, Vector, MinervaNeue, Echo, Thanks,
DiscussionTools, TimedMediaHandler, UniversalLanguageSelector) for all nine; Wikipedia Android strings for br and gn (the other seven have
none), Wikipedia iOS for br; Firefox l10n for rw gn br fur an (none for yo mi ht gv); the nine `seed/*.json` lines (the wordle sites they
come from); for Manx the Focklan game of Yn Skimmee Gaelgagh (manxlanguage.sch.im) and learnmanx.com ("gamman" = game); for Aragonese
Wiktionary "chugar" and lenguasdearagon.org texts (chuego, chugar, binclo, muito, ta). The en.wiktionary translation tables and the
language Wikipedias' main pages could not be read from here (the host is refused), so for words that MediaWiki/Firefox/Android did not
have I used my own knowledge of each language: those are the doubts below.

Manx words taken from MediaWiki: Ronsee, Tooilley, Noa, Çhengey, Cur, Post-L, Cohaggloo, Mychione, Sauail, Doon, Elley, Kiangley,
Ry-laccal, "Croo coontys" (so "gyn coontys" for no sign-up), hannah, dagh, enmys, "Jean eh reesht". Māori from MediaWiki: Rapua, Tiaki, Kōrero,
Reo; Intl gives "i tēnei rā". Guarani: Eheka, Emboty, Eñongatu, Ehechave, Eipe'a (Android = open), Mbojuaju (Firefox = add), Ambuéva.

## Doubts: what a native should read first, in this order

1. **gv** (Manx): the weakest file; few native sources. `f.first` ("Ta ny gammanyn oddys oo cloie ayns shoh er toshiaght ...") is built
   from patterns, not copied. `top` "Smoo cloiet", `report` "Insh" (tell; no MediaWiki word), `f.optional` "reihagh", `streak_n` "cooidjagh"
   (together), `f.e_link` has no "web" (only "Cha nee enmys shen."), `cat.knowledge` "Fys", `cat.screen` "Fillymyn as TV",
   `claim` "Lhiam eh", `wanted` "Ry-laccal" (MediaWiki's wanted pages). I use "gamman" for a game (as Focklan's site does) and "Cloie" for the button.
2. **gn** (Guarani): `cat.screen` "Ta'angambyry" and `cat.knowledge` "Tembikuaa" are from memory, not found on a site. `streak_n`
   "{n} ára ojoapy", `top` "Jehayhuvéva" (most loved; Firefox "Tenda jehayhuvéva"), `c.comment` "Mbohovái" (Android's word for Reply; MediaWiki's
   "Jehaimombyky" is the edit-summary sense), `f.optional` "oñekotevẽ'ỹ", `anytime` "oimeraẽ ára", `by` "Logicers rembiapo" (work of Logicers),
   `f.e_link` "web renda". Another game word exists ("jehuga"); I kept "ñembosarái" (Wikipedia gn).
3. **fur** (Friulian): `f.e_busy` "Masse a colp." (too much at once; may read as "too suddenly"), `streak_n` "in file", `f.link` "Leam"
   (as Wikipedia's "Leams esternis"), `play` "Zuie", `f.email` the long MediaWiki word.
4. **br** (Breton): informal "da" is used (Firefox and Wikipedia use "ho"): `f.name` "Da anv", `mine` "Da c'hoarioù", `yours_q` "Da c'hoari?"
   (may also read "to play"). `streak_n` "{n} deiz an eil goude egile"; the "two" form mutates ("zeiz"). `top` "Brudet" (Firefox's "Trending"),
   `anytime` "pa fell dit", `claim` "Ma hini eo".
5. **an** (Aragonese): `-au` participles (chugaus, as the Academy's spelling; "-ato" is the other norm), `binclo` for a link, `streak_n`
   "en ringlera", `Esporte`, `claim` "Ye meyo".
6. **rw** `dice` "Fomboza umukino" (MinervaNeue's word for random page), `new` "Ibishya", `top` "Ibikunzwe", `total_n` "muri rusange",
   `wanted` "Bikenewe".
7. **mi** `streak_n` "Rā i te rarangi: {n}", `f.optional` "kōwhiringa" (choice), `open_site` "Huakina tōna paetukutuku", `more` and `other`
   ("Ētahi atu", "Ētahi kē"), `wanted` "E hiahiatia ana", `by` "nā Logicers".
8. **ht** `by` "pa Logicers" (reads as "Logicers'"?), `wanted` "Nou bezwen" (we need), `claim` "Se pa m" (not "Reklame": that is an advert in French).
9. **yo** `close` "Tì", `more` "Ọ̀pọ̀ sí i", `open_site` "Ṣí ojúewé tirẹ̀", `add` "Fi eré kún", `report` "Ròyìn". Tone marks are written as combined letters;
   a native should look at the dots and tones first.

## Checks

My own check (the words test is not runnable here: the Mac has no shell, `test/lib.mjs` needs the whole repo) replicates `pageSetProblems` of
`test/test_tail.mjs`: exactly PAGE_SET in order (64 keys), the forms of streak_n as `langtable.js` says and right after it, every mark of
`en.json`, nothing empty, every key within its limit of `notes/words-tail.md` (in characters), plus: `{lang}` once in `seo.desc`, "Wordle" only in
`seo.words_t` and `seo.words_d`, `yours_q` with its question mark before "write to", `{p}` once in `back`, no full stop in `f.daily`, no mark in `seo.more`, eight
different `seo.kind.*`, no written digit. All pass. `Intl.PluralRules` gives the same categories as `langtable.js` for the nine (br and gv:
one two few many; an fur: one; yo: other only; rw mi ht gn: Intl has one/other but langtable says none, so no forms are written, as
the table says). `cat.sport` of fur is "Sport", the same as English: it is the Friulian word too. Each file was read twice as a maker
with no English, then read back from the Mac after delivery.
