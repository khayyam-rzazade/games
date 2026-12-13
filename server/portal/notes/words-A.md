# Words A: top, c.comment, f.first, the maker mail and seo.desc (chat Words A, 13 Dec 2026)

From `claude/play-shape-11dec.md` ("Words A and Words B"). Rules: the W rules of `claude/play-big-29nov.md`, places and lengths from
`notes/words-tail.md`. Only the keys named changed; every other key and the order stayed (checked: each file read back and compared
key by key). Words B has the rest (full files ar fa th zh-hans zh-hant hr sr bg sk sl lt lv et eu gl cy ms fil hi bn ur ta sw kk ka, and n to z).

## What changed (54 files)

| group | files | keys |
|---|---|---|
| 25 full files | es pt fr de it tr ru pl nl ja ko uk cs ro hu sv no da fi el ca az id vi he | top, c.comment, mail.inside, mail.badge, mail.reply, seo.desc |
| 13 page-set files with an English f.first | am as fo fy ga gd hak haw hy jv kw lb lg | f.first, c.comment, top (hak kw lg keep "Top") |
| 16 other open a to m | af ast be bs eo gsw gu is kn ku la mk ml mn mr mt | top, c.comment |

"Open" was read from `seed/*.json` (a language with a seed file). A language that opened by a maker's add with no seed file is not in
the 16. Closed languages with an English copy (ky, br and the like) were not touched. `sa` has an English f.first too, but it is Words B's.

## How the words were chosen

- **Full files:** the page's own words first: each file's `maker.badge` word is the one `mail.badge` uses (Insignia, Emblema, Badge, Rozet, Значок, Odznaka, バッジ, 배지, ...); the preposition before {play} is the one that language's `mail.on` line uses (en, no, sur, auf, su, в, na stronie, op, ...). Informal you (ты, tu, du, jij, sinä, ...; Portuguese keeps the file's você forms). `mail.reply` says only that nothing else is needed. No line asks for a reply or sets a condition (his rule of 8 Dec).
- **seo.desc:** says "like Wordle" in the form that language's own `seo.words_t` and `seo.words_d` use (Wordle; 워들 in ko; וורדל in he; Wordlen in fi; Wordle-hoz in hu; "como Wordle", "wie Wordle", "gibi" ...). The old line's start (`{lang}:` once, `{lang} :` with a no-break space in fr, `：` in ja) and its list (numbers, maps, more, in one place) are kept. The longest is 114 characters (fr); the limit is 155.
- **top:** a short heading for the week's most played: Más jugados, Mais jogados, Populaires, Beliebt, Più giocati, Popüler, Популярное, Popularne, Populair, 人気, 인기, Популярне, Nejhranější (not "Oblíbené", which is "saved"), Populare, Népszerű, Populärt, Populært, Suosituimmat, Δημοφιλή, Populars, Populyar, Terpopuler, Phổ biến, פופולריים.
- **c.comment:** the field's label as a noun, as each language's big sites say it (Comentario, Commentaire, Kommentar, Commento, Yorum, Комментарий, Komentarz, Reactie, コメント, 댓글, Коментар, Komentář, Comentariu, Hozzászólás, Kommentar, Kommentti, Σχόλιο, Comentari, Şərh, Komentar, Bình luận, תגובה).
- **Small languages:** MediaWiki's core messages (`languages/i18n/<code>.json`) as the native source where its word fits a comment: as মন্তব্য, gd Beachd, hy Մեկնաբանություն, fo Viðmerking, haw Kaumanaʻo. Where MediaWiki's "comment" is the edit-summary or file-note sense (fy, ga, lb, jv), the sites' word was used instead: fy Reaksje, ga Trácht, lb Kommentar, jv Komentar. The rest (ka mk ml mn mr mt la ...) from the language's own sites. f.first words come from the same file's own words (game, play, here, other, below).

## Doubts: what a native should read first, in this order

1. **hak** (Hakka; the file is written in Pha̍k-fa-sṳ style romanization). `f.first` "Ngì khó-yî chhai liá-têu liau ke yù-hi phâi chhai chhièn-têu. Khì-thâ ke phâi chhai ha-têu." and `c.comment` "Liù-ngièn" were built from the file's own words and common Hakka; no native source found (MediaWiki has no hak file). `top` stays "Top".
2. **kw** (Cornish). `f.first` "Gwariow a yllydh gwari omma a dheu kynsa. An re erel a dheu wosa." (the verb forms a yllydh / a dheu). `c.comment` "Kampol" is MediaWiki's word for "Comment" (it is the file note there). `top` stays "Top".
3. **lg** (Luganda). `f.first` "Emizannyo gy'oyinza okuzannya wano giri waggulu. Emirala giri wansi." says above and below, not "first". `c.comment` "Okulw'ogerako" is MediaWiki's word; "Endowooza" (opinion) is the other candidate. `top` stays "Top".
4. **haw** `f.first` "Hele mua nā pāʻani āu e hiki ai ke pāʻani ma ʻaneʻi. ..." ("Hele mua" is go first; a native may prefer another phrase). ʻOkina is U+02BB as in the file.
5. **fo** `f.first` ends "Hini eru niðanfyri."; `top` "Topp" is a loan (no native heading found).
6. **ga** `top` "Barr" (top of a list; not "popular"). **am** `top` "ተወዳጅ" (liked, popular). **as** `top` "জনপ্ৰিয়". **jv** `f.first` "Game sing bisa didolanake ing kéné ana ing ndhuwur. Sing liyané ana ing ngisor."
7. **Full files:** every line was read once in the assembled mail (a test game, `tellText`). Two things to know: in **pl** the page's name is "Graj po polsku", so the mail says "na stronie Graj po polsku" and "pokaż Graj po polsku"; in **fi** "{play} -merkin" is the right spelling for a name of two words. **ja** `mail.badge` says the badge puts Play on the maker's page ("ページに載せられます").
8. Read first among the full files: **el, he, az, hu, fi, cs** (word order and cases around the name), then ja ko vi id.

## Tests

- New `test/test_words_a.mjs` (3 tests): the 25 files' five words and marks and lengths; seo.desc says Wordle as that file's own words do; the 13 and 16 page-set files. It fails on the old words (es top still English) and passes now.
- Old tests changed where a rule changed: `test_hooks.mjs` two pins (the Spanish game page's label is now Comentario, the Spanish Top row's heading Más jugados; both said "English until Words A and B"); `test_x.mjs` one line (Wordle may stand in `seo.desc` as well as `seo.words_t` and `seo.words_d`; Words B's files need the same).
- Whole `npm test` on a copy of ~/games (the Mac has no shell here): 401 pass, 2 fail, 2 skipped. The two are `test_q6.mjs` tests 5 and 6, which read the whole site (every html and js file of ~/games); the copy did not hold it. They failed the same way before any change. They are for `npm test` on the Mac.
