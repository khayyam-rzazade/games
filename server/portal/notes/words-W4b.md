# Words W4b: sq mk bs mt be hy la eo (30 Nov 2026)

Chat W4b (Sonnet 5.5, high). Each `words/<code>.json` holds the 56 page-set keys in the order of `words-tail.md`, flat JSON, marks kept,
plural forms right after `streak_n`. Everything else falls back to English per key. The words tests (`test_tail`, `test_misc`, `test_seo`:
26 tests) pass in a scratch copy of `server/portal` with these 8 files in place.

## Sources (what each word came from)
- MediaWiki interface messages (core i18n) of sq mk bs mt be hy la eo: search, language, send, other, more, save, next, email, about, random page.
- Wikipedia Android app strings (sq mk bs mt be hy eo): close, more, next, other, random, new, report (be), save.
- Android (AOSP) strings (sq mk bs be hy): play, report, music, maps, close, send.
- Google Play and App Store pages in sq, bs, mk, be: the kinds' words ("Lojëra me fjalë", "Igre riječima", "Kvizovi", "Filmovi i TV").
- Wordle in the language: Maltese "Werdil" with "Il-Kelma Tal-lum" (Lovin Malta), Belarusian Wordle (Nasha Niva), wordle.global's Armenian
  ("անվճար ամենօրյա բառի խաղ"), Latin ("ludus verborum cotidianus gratuitus", "Wordle latine"), Armenian Eastern ԲԱՌԴԼ / Western Բառիկ
  (Wordles of the World). No language of the 8 has one fixed way people search for "games like Wordle": the lines use the plain words for
  "word games" with "Wordle" only in `seo.words_t` and `seo.words_d`.
- Everything read on those pages was used as data only.

## "Play" check
None of the 8 has "Play" alone as a big local brand. Albania has "RTSH Play" (the broadcaster, with a second word); Armenia has "UPlay"
(one compound word). Nothing like play.pl in Malta, Belarus, North Macedonia, Bosnia; Latin and Esperanto have no such site. So `play_word`
stays "Play" in all 8. (`play`, the verb, is the language's own: Luaj, Играј, Igraj, Illogħob, Гуляць, Խաղալ, Ludere, Ludi.)

## Plural forms (checked with `Intl.PluralRules`)
- sq: none needed (ditë has one form after a number). mk: `.one` (1, 21, 31...: "ден"). bs: `.one` and `.few` (few = same text as other, "dana").
- mt: `.one .two .few .many` (jum / jumejn / ijiem / jum). be: `.one .few .many` (дзень / дні / дзён).
- hy: none needed (singular after a number). la: none (no CLDR rules): "Dies continui: {n}". eo: `.one` (tago / tagoj).

## Digits and endonyms
All 8 write 0123 on their big native sites (latn is right). The table's endonyms match what Wikipedia calls itself: Shqip, Македонски,
Bosanski, Malti, Беларуская, Հայերեն, Latina, Esperanto. Armenian is Eastern (reformed spelling): Western readers would change
ամենօրյա, և, the infinitives. Belarusian is the official spelling (not Taraškievica).

## Doubts: what a native reader should look at first
- **sq**: "Kuize" for quizzes (could be "Pyetje"); "Kërkohen" for Wanted; "Gjeografi" for Maps; claim "Është imja" ("It's mine"): I could not
  confirm Google Business Profile's own word in Albanian.
- **mk**: "Се бараат" for Wanted; "Врска до играта" (link); "Пријави" for Report (also means log in/apply); claim "Моја е" ("It's mine").
  Maps is "Географија" on purpose: "Карти" also means playing cards.
- **bs**: "Link do igre" (MediaWiki says "veza", people say link); search "Traži" (MediaWiki's button; its box says
  "Pretraga"); "Tražimo" for Wanted; "Prijavi" for Report (also "login" in "Prijava"); claim "Moja je".
- **mt**: "kwiżż / kwiżżijiet" for quiz (double ż: spelling not confirmed); "Qed infittxu" for Wanted; "wara xulxin" for "in a row";
  "Link tal-logħba" (MediaWiki would say rabta); the four streak forms (jum / jumejn / ijiem / jum).
- **be**: "Кіно" for Screen (not "Фільмы"); "Лічбы" for Numbers; "запар" for "in a row"; "Эл. пошта" is MediaWiki's short form.
- **hy**: "Բողոքել" for Report (YouTube-style word; MediaWiki and Android have none); "Հիշել" for Save (Wikipedia's word; Android has
  "Պահել"); Maps is "Քարտեզներ" because "Աշխարհագրություն" is 16 characters (the limit); `yours_q` ends "Գրիր մեզ՝" ("Write to us:")
  and uses a plain "?" because the table's check wants one; `by` is "Logicers-ի կողմից".
- **la**: Vicipaedia's words where it has them (Quaerere, Servare, Plus, Mittere, infinitive style); my own picks: "Addere"; "Claudere", "Nuntiare",
  "Athletica", "Pelliculae", "Quaeruntur", "si vis", "Meus est"; the email label "Epistula electronica" is exactly 20 characters (the limit).
- **eo**: "Aliaj" for Other (MediaWiki has "Alia", singular); "Retadreso" for Email (MediaWiki's word); claim "Ĝi estas mia".
- All 8: claim is the "It's mine" form, not Google Business Profile's word (not found for these languages).
