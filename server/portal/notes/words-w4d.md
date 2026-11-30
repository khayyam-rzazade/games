# Words chat W4d — jv so am pa te kn ml (30 Nov 2026)

Page set only (the 56 keys of notes/words-tail.md, in the order of src/pageset.js), one file per language in words/. Seven languages came to this chat, not eight. Nothing pushed.

## Sources, in the order used
1. The language's MediaWiki core messages (wikimedia/mediawiki, languages/i18n/<code>.json) and OOUI, for all seven.
2. The Wikipedia Android app strings (wikimedia/apps-android-wikipedia): jv pa te kn ml. None for so and am.
3. Android (AOSP frameworks/base, values-<code>/strings.xml): am pa te kn ml. None for jv and so.
4. Wikipedia titles in the language, from the interlanguage links of the English article: te pa kn only. The Wikipedia API refused the rest (rate limit), so ml am so jv titles are NOT checked.
5. The seed games' lines (seed/<code>.json) for the register of each language.
Words that none of these held come from my own knowledge of the language and are marked "own" below. Those are the first things for a native reader.

## Checks
- "Play" alone: no big local brand found in any of the seven (the hits are Google Play and "X Play" names such as MNC Play in Indonesia). `play_word` stays "Play" in all seven, as the table has it. This is a search, not a list of every brand.
- Digits: all seven are latn in the table. MediaWiki, Android and the Wikipedia app use Western digits in all seven; own digits (Gurmukhi, Telugu, Kannada, Malayalam) and Ge'ez numerals (am; MediaWiki am still has "፩" in an old message) exist but are rare in an interface. No change.
- Endonyms as the table: Jawa, Soomaaliga, አማርኛ, ਪੰਜਾਬੀ, తెలుగు, ಕನ್ನಡ, മലയാളം. In running text I wrote "basa Jawa" (jv) and "Af-Soomaali" (so), the way natives name the language; `{lang}` gives the table's "Jawa" and "Soomaaliga".
- Plural forms (Intl.PluralRules): jv other only (no extra key); so am pa te kn ml: `streak_n.one` right after `streak_n`. Punjabi and Malayalam write both forms the same (the noun does not change after a number).
- Wording on "no sign-up": in all seven I wrote "no account needed" (akun, akoon, መለያ, ਖਾਤਾ, ఖాతా, ಖಾತೆ, അക്കൗണ്ട്), the word the language's own interface has for an account.
- "Wordle" only in `seo.words_t` and `seo.words_d`, in Latin letters. Telugu Wikipedia has an article spelled "వర్డిల్"; I found no Wordle title for the others. How people really search could not be measured here (no search-volume tool); the lines use the interface words and the seed games' words.
- Tests: `node --test` on test_tail, test_misc and test_seo, run in a copy of the repo with these seven files (the Mac has no shell for me). 23 of 26 pass. The 3 that fail also fail without my files; all three expect Icelandic (is.json) to still be an English copy, and another chat has already written it. Full `npm test` was not run.

## What a native reader should look at first
- **so** (thinnest: MediaWiki only). Own: ciyaar / ciyaaro for game, maalinle for daily, bilaash, khariidado, muusig, filimo, isboorti, juqraafi, caqli (logic), "Ku nasiibso ciyaar" (random game), "Ka yimid Logicers", "Soo sheeg" (report), "Sheego" (claim), "Kuwaaga" (yours), "isku xigta" (in a row). In MediaWiki: Raadi, Dir, Cusub, Wax kale, Magacaaga, Mahadsanid, ikhtiyaari, Ku saabsan, Luqad, akoon, isku day, la ciyaaray, la codsaday.
- **jv** (ngoko, MediaWiki's é/è spelling). Own: "game" (Latin; Javanese Wikipedia may spell it gim), "dolanan" for play, "tanpa mandheg" (in a row), "Dijaluk" (in MediaWiki as "dijaluk"), "Klaim", "Lapor". "Duwému" (yours) is MediaWiki's own "duwému". "Email" is the English word; MediaWiki says Layang-èl (Indonesian's file does the same with Email). MediaWiki's thanks is the polite "Matur nuwun", kept.
- **am**. Masculine singular imperatives, as Android's own am strings (አክል, ዝጋ, ቆይተህ እንደገና ሞክር); women read the masculine form in run_done, yours_q and f.e_busy. Own: ስፖርት, ፊልም, እውቀት, የእኔ (mine), ተጫወት (Android has አጫውት, for media), ባለቤትነት ጠይቅ (claim), ዕለታዊ, እንቆቅልሽ. Punctuation ። ፣ ፡ as Android/MediaWiki.
- **pa**. Middle level (-ੋ), as MediaWiki. The Punjabi Wikipedia app calls games ਖੇਡ (ਵਿਕੀਖੇਡਾਂ ਖੇਡੋ); I used ਗੇਮ (Android; Punjabi Wikipedia's Game article) because ਖੇਡਾਂ is also the sport category. Send is ਭੇਜੋ (Android and MediaWiki; MediaWiki's other send word ਘੱਲੋ not used). Own: ਮੁਫ਼ਤ, ਦਾਅਵਾ ਕਰੋ, ਲਗਾਤਾਰ, ਕਵਿਜ਼, ਚਾਹੀਦੀਆਂ (wanted).
- **te** (informal నువ్వు forms; జోడించు is Android's polite form made informal). గేమ్‌లు is spelled with the zero-width non-joiner as Android has it. మ్యాప్‌లు is the common loan; Telugu Wikipedia has భౌగోళిక పటం. క్రీడలు for sport because ఆటలు (Wikipedia's Sport title) also means games. Own: ఉచితం, క్లెయిమ్ చేయి (claim), కావలసినవి (wanted).
- **kn** (informal ನೀನು forms). ಆಟ is Kannada Wikipedia's and Android's word for a game. Informal ಪ್ರಯತ್ನಿಸು and ತೆರೆ are made from Android's polite forms. Own: ಹಕ್ಕು ಸಾಧಿಸು (claim), ಒಗಟು, ರಸಪ್ರಶ್ನೆ, ಸತತ, ಬೇಕಾಗಿವೆ (wanted).
- **ml** (friendly -ൂ, as the seed games). MediaWiki: തിരയൂ, അയക്കൂ, സേവ് ചെയ്യുക (made -ൂ). Own: ഗെയിം (Android; കളി is the native word), ചേർക്കൂ, അടയ്ക്കൂ, കളിക്കൂ, ഐച്ഛികം (MediaWiki has ഐച്ഛികങ്ങൾ), ആവശ്യമുള്ളവ (wanted; വേണ്ട alone means "not needed", used in "അക്കൗണ്ട് വേണ്ട"), അവകാശപ്പെടൂ (claim). `about` is exactly 16 characters, the limit. "Logicers-ൽ നിന്ന്" takes the hyphen before the case ending.

## Lengths near the limit
so `by` 22 of 22, ml `by` 21 of 22, ml `open_site` 30 of 30, ml `about` 16 of 16, te `report` and `claim` 13 of 14, so `streak_n` 26 of 28.
