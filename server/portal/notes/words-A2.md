# Words A2 (22 Dec 2026): td.today, back, res.better, res.not, tomorrow, passport, learn

83 files, 427 strings (tomorrow 79, passport 69, res.better 67, learn 65, back 64, res.not 64, td.today 19). Only these keys
were added, in `src/pageset.js` order; a script checked that no other key changed, the lengths of `words-tail.md`, `{p}` once
in back and res.better, and the full stop on res.not alone.

## Tests

7 old checks expected English for es, az, kk, eu, cy. Khayyam's yes (22 Dec), so they now expect each language's own words:
`test_fix.mjs` (F3, F8, F10), `test_passport.mjs` (P1, P2), `test_score.mjs` (S1, S6). `npm test` with the files on the Mac
after the intro chat's delivery: 491 tests, 490 pass, 1 skipped.

## Left English

**All keys (13):** ab ace ay ban bar bho bi bug ch cr csb fj hil. No native source for any of the lines: no CLDR date words,
no passport word, and "come back" found only as an order.

**Only some keys (19, the rest English).** `learn`, `back` and `res.not` are whole sentences; none was found for these:

| code | written | from |
|---|---|---|
| ak bm bua ce ceb chr dz ee ff hsb | tomorrow | CLDR |
| ba | tomorrow, passport | CLDR, Wikipedia |
| ha | tomorrow, passport | CLDR, Wikipedia titles |
| arz | tomorrow, passport | everyday Egyptian (no source for tomorrow), Wikipedia title |
| bcl | passport | Wikipedia |
| av | res.better | Lichess |
| co | res.better | Lichess |
| cv | tomorrow, passport, res.better | CLDR, Wikidata, Lichess |
| hak | td.today | its own words file |
| haw | td.today, tomorrow, learn | own knowledge |

## Sources

tomorrow, td.today: CLDR date fields (fy: "Moarn", not CLDR's "morgen"). passport: Bitwarden's translations, Wikidata and
Wikipedia titles. res.better: Lichess. back: how the Wikipedia Android app and MediaWiki say "come back". Player, result and
game: each language's own words file. **`learn` and `res.not` have no native source**: they are Claude's own sentences.

## Words to doubt (a native should read these first)

1. arz: both words.
2. co, av, cv `res.better`: cut down from a Lichess line about one game type.
3. haw `learn` and `td.today`; hak `td.today`.
4. Own-knowledge sentences in the smaller languages: as gu am ga gd fo fy gsw ast eo.
5. he `learn` uses the slash form "לומד/ת"; hi and ur `learn` say "the language I'm learning", to avoid a gender.
6. it `back` and `res.better` are turned round ("Tornano a giocare: {p}", "Giocatori che superi: {p}") so no article has to
   change with the number.
7. cy `res.better`: "na {p}" may need "nag" before a number that starts with a vowel.
8. ta `passport` is the formal word (கடவுச்சீட்டு, not பாஸ்போர்ட்); ta `back` is a noun phrase.
9. am `res.better` speaks to a man, as the rest of its file does.
