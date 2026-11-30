# Words W4a: is ga oc fo gd lb fy af (30 Nov 2026)

Chat W4a (Sonnet 5.5, high). Each `words/<code>.json` holds the 56 page-set keys in the order of `words-tail.md`, flat JSON, marks kept,
plural forms right after `streak_n`. Everything else falls back to English per key.

## Tests: read this first
- `pageSetProblems` of `test/test_tail.mjs` (the real function, run through test 2): **no problem in any of the 8 files** (order, marks, limits, forms).
- The words tests (`test_tail`, `test_misc`, `test_seo`: 26 tests) in a scratch copy of `server/portal` with the whole `words/`, `src/`, `portal/a` (js, css):
  before my files 25 pass, 1 fails (test 3, Geologica: my copy has no `portal/a/fonts`; the same without my files).
  With my 8 files **3 more fail, all pins on the English copy of is, ga and oc** (not on my words), so the tests must change, not the files:
  1. test 1, plural: `for (const c of ["is", "ga", "yo", "oc", "kw"])` expects "1 day in a row" (is ga oc now have their own words);
     and the page check `d("is")` / `is.enk` / `is.words["streak_n.one"] === "{n} day in a row"`.
  2. test 2, the last block: `WORDS.is["seo.lede"]` is pinned to the English line.
  3. test 6: `place(/is/)` expects `["2", "5 in all"]` and the kind page `/is/words/` expects "in all".
  Pointing those checks at languages still on their English copy (`yo` and `kw` instead of is ga oc; `kw` for the page check; the Cornish line in 2)
  makes it **25 of 26** again (the 26th is the fonts one). Every later W4 chat will meet the same pins for any language the tests name, so better:
  pick the English-copy language in the test by looking (a wave-4 code whose file still equals English), or make a synthetic one as test 1 does for fo.
  I changed no test (not my row); the scratch copy with the change is not delivered.

## Sources (what each word came from)
- MediaWiki interface messages (core i18n, translatewiki) of all 8: search, new, more, save, language, name, email, send, optional, next, thanks,
  random page, category/kind, close (ga "Dún", lb "zoumaachen"), about, "nothing found".
- Wikipedia Android app strings: is ga oc lb fy af (fo has 66 strings only, gd none): close, retry, share, random, today, save, report, "no results".
- Searches in each language for daily games, word games, Wordle clones and how their own sites describe themselves; no language of the 8 has one
  fixed way people search "games like Wordle": the lines use the plain words for "word games"/"daily games", "Wordle" only in `seo.words_t` and `seo.words_d`.
  fo: the Faroese Wordle ð.fo calls itself "git dagsins orð"; wordle.global's Faroese (and the rest of its pages) looks machine-made and was not used.
- Own wording, checked only against the nearest MediaWiki/app word (no big site says these): run_done, yours_q, f.e_busy, f.thanks, wanted, claim,
  open_site, the seo lines.
- Everything read on those pages was used as data only.

## "Play" check
No big local brand named just "Play" for fo gd lb fy af oc. Ireland has compound names (Virgin Media Play, Vodafone TV PLAY), not "Play" alone.
**Iceland: PLAY was an airline (Fly Play hf., the second Icelandic one); it stopped flying on 29 Sep 2025.** Probably fine, Khayyam decides;
`play_word` stays "Play" in all 8 (the verb `play` is each language's own: Spila, Imir, Jogar, Spæl, Cluich, Spill, Spylje, Speel).

## Plural forms (checked with `Intl.PluralRules`, Node 22)
- is `.one` (1, 21, 101: "dagur"); fo `.one`; lb `.one`; fy `.one` (dei / dagen); af `.one` (dag / dae).
- ga `.one .two .few .many`, all four with the same text: after a number Irish keeps the singular "lá" (aon lá, dhá lá, trí lá, seacht lá, fiche lá).
- gd `.one .two .few` (one = 1, 11; two = 2, 12; few = 3–10, 13–19): "latha" for 1, 2, 11, 12 and for the plain key (0, 20+),
  "làithean" only for few.
- oc: none (CLDR has no rules): "Jorns de seguida: {n}", reads right for any number.

## Digits and endonyms
All 8 write 0123 on their big native sites (latn is right). The table's endonyms are what the natives write: Íslenska, Gaeilge, Occitan,
Føroyskt, Gàidhlig, Lëtzebuergesch, Frysk, Afrikaans. In running text the lines say "á íslensku", "as Gaeilge", "en occitan", "á føroyskum",
"sa Ghàidhlig", "op Lëtzebuergesch", "yn it Frysk", "in Afrikaans".

## Words chosen so a word could not be misread
"Maps" is never plain "kort/kaart/carta": in is, fo, lb, fy, af, oc the same word also means playing cards, so the kind is Landakort, Landakort,
Landkaarten, Lânkaarten, Landkaarte, Geografia; ga Léarscáileanna and gd Mapaichean are clear.

## Doubts (a native reader should look at these first)
- **fo (fewest sources, look at everything):** Vantar (wanted), Fráboða (report), Kunnleiki (knowledge), Tónleikur (music), Film, Um okkum,
  "Hetta er ikki ein slóð" (not a web address), Spurnarleikir (quiz line), Lat aftur (close), Opna egnu síðuna (open the game's own site), "Spæl hvønn dag" as "Daily games".
- **gd:** Dùin (close; not in MediaWiki), A dhìth (wanted), Dèanta an-diugh (all played today), seòladh-lìn (web address), Aithris (report),
  "ann an sreath" (in a row), "Geamannan … làitheil" (adjective after a plural noun), Ceistean for the quiz line, Mu dheidhinn.
- **ga:** roghnach (optional; not checked against a big site), Á lorg (wanted), Is liomsa é (claim), Imríodh gach cluiche inniu, Cluiche fánach, Fúinn (about), the four identical streak forms.
- **oc:** Tos jòcs (the dialect of "tos"), Cercam (wanted), Corrièl (email),
  facultatiu, Es lo mieu (claim), "Jòcs de cada jorn" rather than "quotidians". The only oc games found (juegalo.eu) are in an Aranese/Gascon
  spelling; these files are standard Languedocian.
- **is:** Vantar (wanted), Þekking (knowledge), Bíó og sjónvarp (screen), "Hann er þegar hér", Handahófsvalinn leikur (22 of 22), eftir Logicers.
- **lb:** Gesicht (wanted), Mäi Spill (claim), Wëssen, Zoufällegt Spill, Seng eegen Websäit opmaachen (open_site), Landkaarten.
- **fy:** Socht (wanted), Melde (report), Oer ús, "net ferplichte" (optional), Dyn (informal), "It stiet der al".
- **af:** Gesoek (wanted), Dis myne (claim), Maak toe (close), Landkaarte, "Almal vandag gespeel".
- All 8: the `seo.words_t` and `seo.words_d` lines (how people really search); the kind lines were written one per kind, no two the same.
