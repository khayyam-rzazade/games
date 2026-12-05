# Words chat Wc — as sa lg (5 Dec 2026)

Page set only (the 59 keys of notes/words-tail.md, in the order of src/pageset.js): words/as.json, words/sa.json, words/lg.json. All games of the three languages are "play any time" (daily 0), so `seo.more` shows on their pages. Nothing pushed.

## Sources, in the order used
1. The language's MediaWiki core messages (languages/i18n/<code>.json): as, sa, lg.
2. The Wikipedia Android app strings: as, sa. None for lg (404).
3. Android (AOSP frameworks/base values-<code>): as only. None for sa and lg (404).
4. Firefox strings: lg (about dialog, browser, menubar, preferences, search and others); as only the small global file. None for sa.
5. Big native sites, read as web pages: xobdo.org (Assamese dictionary: puzzle = সাঁথৰ), jw.org/lg, learnluganda, Bukedde (lg news snippets, for "empaka" and "emizannyo"). ekyoto.org/games.php could not be read (robots), so Ekyoto's own game words are NOT checked.
6. The seed games' lines (seed/<code>.json) for the register of each language.
Not available from here: Common Voice, translatewiki / WordPress translations, GitHub API. Words that none of these held come from my own knowledge of the language and are marked "own" below.

## Checks
- "Play" alone: not a big local brand in any of the three (hits are Google Play, Tata Play, Play It Loud, none of them "Play" alone). `play_word` stays "Play" in all three, as the table has it. This is a search, not a list of every brand.
- Endonyms as the table: অসমীয়া (as), संस्कृतम् (sa), Luganda (lg). In running text: অসমীয়াত, संस्कृते, mu Luganda. `{lang}` gives the table's name once in `seo.desc`.
- Digits: the table has as Bengali, sa Devanagari, lg Latin; my lines hold no digits, only `{n}`. Android's own as strings use the Bengali-style digits too, so nothing clashes.
- Plural forms (Intl.PluralRules): as `one` (0 and 1 both fall in it; both forms read the same), sa none (plain `streak_n` only), lg `one` (only 1). lg: `streak_n` "Ennaku {n} ezigoberagana" (days), `streak_n.one` "Olunaku {n}" (day).
- Assamese letters: only ৰ (U+09F0) and ৱ (U+09F1), never the Bengali র (U+09B0); checked by a code-point dump.
- "Wordle" only in `seo.words_t` and `seo.words_d`, in Latin letters. No "in English" in the seo lines. Eight different kind lines in each. `seo.more` ends with its own full stop, no mark, no language name. How people really search could not be measured here.
- Wording on "no sign-up": "account needed" with the language's own interface word: একাউণ্ট (as), सदस्यतां विना (sa, "without membership"), akawunti (lg).
- Register: as and lg informal "you" (তোমাৰ, -o / gwo); sa informal 2sg (तव, इच्छसि, imperatives -य/-ेहि).
- Tests: `node --test` on test_tail, test_misc, test_seo and test_beyond (the four files `npm test` runs), in a copy of the repo with all 206 words files plus the portal's static files, with these three files in place: 35 of 35 pass. Not run on the Mac itself (no shell for me), so Khayyam runs `npm test` once there. My own checker also agrees (limits, `{…}` marks vs en.json, the seo rules, plural categories).

## What a native reader should look at first
- **as**: "কুইজ" for quiz (the common loan; not in Android or MediaWiki). "অভিযোগ" for Report (Android's word; it may read as "complaint"). "দৈনিক" is also a daily newspaper. "বিচৰা হৈছে" for Wanted. "সাঁচি থোৱা" for Save (MediaWiki has "সাঁচি থওক"). "ছাইট" vs "চাইট" for site. "দাবী কৰা" for Claim. "চলচ্চিত্ৰ" (Google's word) vs "চিনেমা". Puzzle is "সাঁথৰ", not the Bengali/Hindi ধাঁধা. Own: যিকোনো গেম, প্ৰতিদিনে, বিনামূলীয়া.
- **sa** (thinnest of the three: MediaWiki and the Wikipedia app only). The verbs पिधेहि, प्रेषय, निवेदय, उद्घाटय, लिख, यतस्व are built from MediaWiki's roots in the informal form; MediaWiki's own forms are polite (-तु). "क्रीडा" is both game and sport (`cat.sport` is the same word as "game"). "ममेयम्" for Claim. "सततदिनानि: {n}" for the streak. "शब्दाः" for words (the seed games say पद). "ज्ञानम्" for the quiz kind. "जालसङ्केतः" for web address. "समग्रम्" for total. `f.e_busy` uses "युगपत्" (at once), because "एकदा" can read as "once upon a time".
- **lg**: "Empaka" for Sport, because "emizannyo" is both games and sports. "Guli wano dda" (MediaWiki has "dda" only as "return"). "Zannya ekiseera kyonna" for Play any time. "Omuzannyo omupya buli lunaku" for "new puzzle" (game vs puzzle; I found no Luganda puzzle word in the sources). "Tegeeza" for Report. "ezigoberagana" for in a row. "Bya Logicers" for "by". "Firimu" spelling. "bw'oyagala" for Optional. "Omazze … leero" is the perfect form. "Gezaako" for try. Own: "Teekawo", "Tereka", "Byetaagibwa", "Gwange".

## Lengths near the limit
play_word 4 of 6; lg `run` 18 of 20, `f.daily` 28 of 30, `anytime` 22 of 24.
