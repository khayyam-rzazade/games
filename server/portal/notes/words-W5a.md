# Words W5a: ky tg tk ug ps ckb si or my km dv bo

Chat W5a (Sonnet 5.5, high effort), 16 Dec 2026. Page-set words (the 64 keys of `PAGE_SET`, with Beyond's `f.daily`, `anytime`, `seo.more`) for 12 languages. Whole files in `PAGE_SET` order, flat JSON, two-space indent, trailing newline, NFC. Only `words/<code>.json` for these 12 and this note were touched. `en.json`, `src/` and the tests are untouched.

Contact for questions: logicers.world@gmail.com

## Plural forms (right after `streak_n`)

| code | forms | note |
|---|---|---|
| ky tk ug ps ckb si or dv | `streak_n.one` | langtable says `one` |
| tg | none | langtable says "-": plain `streak_n`, worded to read right for any number ("{n} рӯз пай дар пай"). Node's Intl says tg has `one other`, but the table wins |
| my km bo | none | other-only |

## What a native reader should look at first

Weakest first. These are the files where the words rest on the least native evidence.

1. **dv**: everything is doubtful. Little native game text exists. The MediaWiki messages are in the honorific register; I used the plain "ތިބާ" and "ގޭމް" (loan), "ކުޅިވަރު" (sport). Check `play`, `run`, `f.thanks`, `f.e_busy`, `streak_n`, `seo.*`.
2. **bo**: `close` "སྒོ་རྒྱག" (door-shut, unverified), `f.thanks`, `f.e_busy`, `yours_q`, `claim`, `dice` "གང་འདོད་རྩེད་མོ།" (MediaWiki's "random page" is "སྐམས་དོན་ཤོག་ངོས།", a word I could not confirm; I kept "any game"), `cat.knowledge` "ཤེས་བྱ།", `seo.kind.numbers` "རྒྱུ་མཚན་" for logic (reason). "རྩེད་མོ" is the game word, "རྩེ་བ།" is `play`. `yours_q` ends in an ASCII `?` (the words test wants `?` or `؟`).
3. **ug**: the Uyghur forms of `dice` ("ئىختىيارىي", from MediaWiki's random page) and `f.optional` are the same word, so "optional" and "random" look alike. No case suffix is put on the Latin names ("Wordle تىپىدىكى", "Logicers ئويۇنلىرى"). `f.e_busy`, `report` "ئەرز قىل" (file a complaint).
4. **ps**: `top` "غوره" (best, not "popular"), `run_done` "ټولې لوبې دې نن وکړې" (verb "do/play" is a guess), `wanted` "اړتیا ده", `f.thanks`. `dice` "ناڅاپي" is from Wikipedia Android (MediaWiki says "ناټاکلی"); a native may prefer that.
5. **si**: "ක්‍රීඩා" is used for both "game" and the Sport category (`cat.sport`), so the two look the same; `seo.kind.sport` says "ක්‍රීඩා ලෝකය පිළිබඳ ක්‍රීඩා" to tell them apart. `f.thanks` uses the spoken "බලනවා" and `mine`/`f.name` use "ඔයා" (informal "you"). `play` "ක්‍රීඩා කරමු" is exactly 12/12 and `anytime` 24/24.
6. **or**: `dice` "ଯେକୌଣସି ଖେଳ" (any game; MediaWiki's "random page" is "ଯାହିତାହି", which means more like "any old"), `star` "ସାଇତ", `f.e_busy`, `run_done`. `play` "ଖେଳ" is also the noun.
7. **my**: spoken-polite register (ပါတယ်, ဒီနေ့, ကိုယ့်…) with no "မင်း" pronoun. `report` "သတင်းပို့ပါ" is from AOSP (it means "send news"; a native may prefer "တိုင်ကြားပါ"). `wanted` "လိုအပ်တယ်". `yours_q`/`claim` use "ကိုယ့်".
8. **km**: `f.daily` "ល្បែងផ្គុំថ្មី…" is copied from wordle.global/km; "ល្បែង" can also mean gambling, so a native may prefer "ហ្គេម" there. "ហ្គេម" (loan) is used for game everywhere else.
9. **ckb**: `ه` is written throughout, not `ھ` (MediaWiki writes `ھەڕەمەکی`). `f.optional` "ئیختیاری", `report` "ڕاپۆرت", `yours_q` ends "بنووسە بۆ" (the address follows).
10. **ky tg tk**: safer, more native evidence. Small flags: tk `td.today`/`today_n`/`run_done` use "Şu gün" (wordle.global/tk), a native may say "Bu gün"; tk `cat.sport` "Sport" is the same as the English word (a real Turkmen word, flagged only because the words test sees "still English"); tk `wanted` "Gerek"; ky `play` "Ойноо" (infinitive) next to `anytime` "ойно" (imperative); tg `report` "Шикоят" (complaint); tg `by` "аз Logicers".

## "Play" brand check (one per language)

Searched ky tg tk ug ps ckb si or my km dv bo. Nothing found where "Play" alone is a big local brand, so **no language was changed** (only play.pl, Poland, is a known case). Near-misses, none of them "Play" alone:
- **si**: Dialog Play (Sri Lanka; Feb 2026 unified Dialog Television + ViU brand). The closest case. Worth a second look by a Sinhala reader, but "Play" + "Logicers" is not "Dialog Play".
- my: Pyone Play, WowPlay, MPT Play4U. ky: MePlay (Megacom). or: Tata Play (India, Odia content).

## Digits, endonym, right-to-left

- **Digits**: the langtable says ps ۱۲۳, ckb ٠١٢٣, my ၁၂၃, km ១២៣, the rest 0123 (bo too). I counted digits in each Wikipedia's main page: ky tg tk ug si dv bo are Latin only (bo has 9 Tibetan against 677 Latin); ps is mostly ۱۲۳ (85 against 18 Latin); ckb is mostly ٠١٢٣ (166 against 71); **or is mixed** (335 Odia against 548 Latin); **my is mostly Latin** (80 Myanmar against 857 Latin); **km is mixed** (46 Khmer against 48 Latin). wordle.global writes Khmer, Myanmar and Arabic-Indic digits for km, my and ckb. So the table stands; my, km and or are the ones where natives write both.
- **Endonym** (from the langtable, matches what the big native sites show): ky Кыргызча, tg Тоҷикӣ, tk Türkmençe, ug ئۇيغۇرچە, ps پښتو, ckb کوردی, si සිංහල, or ଓଡ଼ିଆ, my မြန်မာဘာသာ, km ភាសាខ្មែរ, dv ދިވެހިބަސް, bo བོད་ཡིག. Nothing found that natives write differently.
- **Right-to-left** (ug ps ckb dv): **not read at 320 px**, I had no way to open the live page at that width. The strings carry no direction marks; `{n}` and `{p}` sit inside RTL text as in ar/fa/ur. A reader should look at `streak_n`, `back` and `total_n` first, where a mark meets a number.

## Format choices worth knowing

- **Kind lines and the colon**: `kindTitle` (src/pages.js) cuts a kind page's title at the first `:` or `：`, and `test_trail` test 4 counts the lines without one (it must be exactly 28: Armenian, Amharic, Japanese, Thai...). my, km and bo first had "။", "៖" and "།" and made that count 49. I changed `seo.lede` and `seo.kind.*` of my, km and bo to use an ASCII `:` after the opening words, so the count is 28 again. bo `seo.desc` keeps "{lang}།" (native punctuation; it is not cut).
- `seo.lede` and `seo.kind.*` have no mark, no "Wordle", no "in English". `Wordle` only in `seo.words_t` and `seo.words_d`.
- ky and tg have Cyrillic text with "Wordle" and "Logicers" in Latin.
- Sinhala yansaya and rakaransaya carry ZWJ; the build script checked it (0 added, all already there).
- Keys at their limit: ky `f.optional` 14/14; si `play` 12/12 and `anytime` 24/24; dv `anytime` 24/24; tg `star` 13/14; bo `from_logicers` 21/22 and `mine` 17/18.

## Sources used

- MediaWiki core i18n (search, more, about, random page) and each Wikipedia's own interface for all 12.
- Wikipedia Android strings (ky si or my km ps ckb; 404 for tg tk ug dv bo), AOSP strings (ky si or my km: Play, Games, Report, Close, Send, Other, Music, Maps), Firefox l10n (tg ckb si or my km bo), wikipedia-ios (ps ckb or my km).
- Wikidata labels for sport, music, film, map, number, word, knowledge, game and flag.
- Native game sites: ug zenjirsoz.idirak.com ("ھازىر ئويناش", "ئويۇن", "سۆز"), km wordle.global/km ("ល្បែងផ្គុំពាក្យថ្មីរៀងរាល់ថ្ងៃ", "ឥតគិតថ្លៃ", "លេង"), ckb wordle.global/ckb ("یاری بکە", "بەخۆڕایی"), si wordle.global/si ("ක්‍රීඩා", "නොමිලේ"), my wordle.global/my ("အခမဲ့၊ အကောင့်မလို", "ပဟေဠိအသစ်"), tk wordle.global/tk ("Şu günki söz", "Her gün täze tapmaça", "Mugt", "Oýna"), or padamz.com ("ଖୋଜନ୍ତୁ"), ps pukhtoodle. dv.wikipedia words (ކުޅުން, ކުޅިވަރު, ގޭމް, ފިލްމް). tg and bo: no game site with its own interface text was found (tajik-wordle, BasGuess and a Tibetan anagram site had none or English only).

## Tests

Full suite in a scratch copy (398 tests): the baseline with the English copies of these 12 files has 25 failures, all outside my work (a missing Geologica font file in scratch, bridge, seeds, `sp.*` words, `move.mjs`, README/About, br yo gv written by other chats, and the like). With my 12 files in: the same 25, plus **4 new failures, all pins on ky (and tg) still being English copies**. With ky and tg put back to English and the other ten in, no new failure. The words tests (`test_tail`, `test_misc`, `test_seo` page-set checks) pass for all 12.

**For Q6/R: pins to repoint to a language that is still English (cv is):**
1. `test/test_tail.mjs` ~79: the loop `["ky","br","yo","tg","cv","gv"]` expects English copies (br yo gv already fail from other chats).
2. `test_tail.mjs` ~99–103: `pluralTag("ky")` and "1 day in a row" for ky (now "1 күн катары менен"); `ky.enk`.
3. `test_tail.mjs` ~168–184: `WORDS.ky["seo.lede"]` expected "Daily games in Kyrgyz: a new game every day..." and the English base `ok = {...WORDS.ky}`.
4. `test_tail.mjs` ~337–352: the `/ky/words/` kind page expects total_n "in all".
5. `test_beyond.mjs` ~204–252: ky `seo.more` expected "Plus games to play any time." (line 252 expects `word("ky","seo.lede") + " " + more`).
6. `test_polish.mjs` P1 (~28–60): `seedGames("ky",1)` expects the English `f.first` with `lang="en"`; ky now has its own.

tg is a plain `streak_n` (no `.one`), so a test that pins tg as English (the loop in 1) now fails for tg too.
