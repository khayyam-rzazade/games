# Words B (13 Dec 2026, Sonnet 5.5, high)

Task: `claude/play-shape-11dec.md`, Words B. Only the named keys changed; every other key and the key order stay as they were (checked by script: same keys, same order, marks equal to English's, JSON byte-identical in layout).

## What was written (202 values; 8 left on purpose)
- **Full files** (ar fa th zh-hans zh-hant hr sr bg sk sl lt lv et eu gl cy ms fil hi bn ur ta sw kk ka): `top`, `c.comment`, `mail.inside`, `mail.badge`, `mail.reply`, `seo.desc`; ka also `f.first`.
- **Page-set files, `top` + `c.comment` + `f.first`:** nan nap nds pam pap rn sa sah sc sd so wo yi.
- **Page-set files, `top` + `c.comment`:** ne oc pa sco sq te tt uz yue. (`oj` is untouched, see below.)
- **Left as they were:** `top` "Top" in sk and et (that is the native word: Firefox sk "Top stránky", et "Top saidid"), pam, rn, wo (no source found for a word I would stand behind); `c.comment` "Comment" in sco (it is the Scots word too); `oj` `top` and `c.comment` (no Ojibwe source; same call as Q4).
- `seo.desc`: one `{lang}`, "like Wordle" said exactly as that language's own `seo.words_t` and `seo.words_d` say it (checked by script that the same phrase stands in both). Longest is 116 characters before the language name goes in, limit 155.
- No plural key was touched, so no `Intl.PluralRules` question came up.

## Where the words come from
- `c.comment`: MediaWiki's own messages first (`filehist-comment`, `import-comment`, `missingcommenttext`) from MediaWiki core on GitHub. Where those disagree with what the language's big sites say, the big sites' word won and is listed below.
- `top`: Firefox's new-tab strings (`newtab-label-recommended` = "Popular", `newtab-section-header-topsites`) and the Wikipedia Android app, from their GitHub l10n files. Where none had a word, the pattern of the language's own "most read/played" (gl "Máis xogados", eu "Jokatuenak", ar "الأكثر لعبًا") or the file's own vocabulary ("cchiù" + "juocate").
- `mail.*` and `f.first`: no native source holds these sentences. They are built from each file's own words: the file's `f.first`, `maker.badge`, `maker.badge_p`, `mail.on`, `mail.claim`, its "you" and its word for badge, so the mail reads like the rest of that file.

## Words I am unsure of (a native should read these first)
1. **nan** (all three, my own words from the file's POJ vocabulary): `top` "Jia̍t-bûn" (熱門; the other reading is jia̍t-mn̂g), `c.comment` "Phêng-lūn" (評論; "liû-giân" 留言 is the other choice), `f.first`.
2. **nap**: `top` "Cchiù juocate" (built from the file's "cchiù" and "juoca"; plain "Top" is the safe fallback), `f.first` (apostrophes and "'a sotto").
3. **sah**: `top` "Топ" (Russian loan, no Sakha source), `f.first` ("оонньуохха сөп" for "can be played"); `c.comment` "Хос быһаарыы" is MediaWiki's own word.
4. **pam**: `f.first` ("malyaring laruan", "king lalam"; lálam = below is attested); `c.comment` "Komentu" is MediaWiki's.
5. **rn**: `c.comment` "Igitekerezo" (MediaWiki's "Insiguro" is not a word I could confirm); `f.first`. Also, outside my keys: this file reads partly like Kinyarwanda (ku buntu, mishasha); a Kirundi reader should look.
6. **wo**: `c.comment` "Saraa" is MediaWiki's word and I could not confirm it elsewhere ("Xalaat" = opinion is the safe fallback); `f.first`.
7. **sc** (Logudorese): `f.first` "in antis", "prus in bàsciu". **sd**: `c.comment` "راءِ" is MediaWiki's; "تبصرو" is what news sites use. **so**: `top` "Ugu caansan". **pap**: `c.comment` "Remarka" is MediaWiki's; "Komentario" is what sites use. **tt**: `top` "Популяр" (my own). **nds**: `top` "Beleevt".
8. **fa** `top` "پرطرفدار" (own; Firefox says پربازدید = most visited). **bg** `top` "Популярни" (own; Firefox bg says Тенденции = trends). **sw** `c.comment` "Maoni" (MediaWiki says Maelezo = explanation; Maoni is the word sites use). **zh-hant** `c.comment` "留言" (MediaWiki says 備註/評論; 留言 is what Taiwan and Hong Kong sites say). **zh-hans** "评论" (MediaWiki's 备注 is a note). **lt** `c.comment` "Komentaras" (MediaWiki's "Paaiškinimas" is an explanation). **bn** `top` "জনপ্রিয়" (Wikipedia uses শীর্ষ for top). **sl** `top` "Priljubljeno" (Firefox's "Najbolj priljubljeno" is over 14).
9. **The mail sentences** (`mail.inside`, `mail.badge`, `mail.reply`) in all 25 full files are my own, from each file's vocabulary. Those in scripts I cannot check myself deserve a native's eye first: ar fa th ka kk ta bn hi ur.
10. **ka** `f.first` was English; it is now Georgian, my own.

## Out of scope, to know
- English `seo.desc` does not say "like Wordle" (only English `seo.words_t` and `seo.words_d` do). The other languages now do; English is the one that does not. A head-chat decision.
- The page-set files still hold English `f.daily`, `anytime` and `seo.more` in many small languages (not in this task).

## Tests
- One old test changed, because a rule changed: `test/test_x.mjs` line 64 now lets `seo.desc` say "Wordle" beside `seo.words_t` and `seo.words_d` (regex `/^seo\.(words_[td]|desc)$/`). Words A made the same code change first (13 Dec); I found it on the Mac when my own commit was refused, kept theirs, and did not overwrite it. My copy only differed in the comment.
- The Mac has no shell, so everything ran on a copy of `~/games` (server/portal, portal/a, portal/tests, seed, words, src, test, scripts, notes): the whole `node --test 'test/test_*.mjs'`: 389 tests, 381 pass, 6 fail, 2 skipped, **the same 6 before and after**. Those 6 need files outside what I could copy (`games/me/lang/en.json`, `games/assets/js/me.js`, `games/index.html`; test_mine_lists and the stamp test follow from them). `test_s` passes with `notes/words-s.md` in place. `test_tail`, `test_seo`, `test_misc`, `test_beyond`, `test_x`, `test_k`, `test_hooks` all pass.
- Khayyam: please run `cd ~/games/server/portal && npm test` on the Mac. Nothing was pushed.
