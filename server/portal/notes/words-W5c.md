# Words W5c: the page set of ia ie ltg mhr tok jbo grc crh gom ks pdc sje (chat W5c, 17 Dec 2026)

From `claude/play-langs-16dec.md` (W5c). Rules: W4 of `claude/play-big-29nov.md`, places and lengths from `notes/words-tail.md`
(70 keys), the three of `notes/words-beyond.md`. Only `words/<code>.json` of these twelve changed, whole files in PAGE_SET order,
flat JSON, two-space indent, every mark kept. `en.json` and `src/` untouched. **Do not import yet**: the files need the native read below.

## What each file holds

| code | language | plural forms after streak_n | digits | endonym (table) | words not from a native source |
|---|---|---|---|---|---|
| ia | Interlingua | one | 0123 | Interlingua | none left English (it is a language of shared Latin words) |
| ie | Interlingue | one | 0123 | Interlingue | passport |
| ltg | Latgalian | none ("-") | 0123 | Latgaļu | passport |
| mhr | Meadow Mari | none ("-") | 0123 | Олык марий | none |
| tok | toki pona | none ("-") | 0123 | toki pona | f.email ("Email") |
| jbo | Lojban | none (CLDR "other" only, plain key) | 0123 | la .lojban. | none |
| grc | Ancient Greek | none ("-") | 0123 | Ἀρχαία ἑλληνική | passport |
| crh | Crimean Tatar (Latin script) | none ("-") | 0123 | Qırımtatarca | none |
| gom | Goan Konkani (Roman script) | one | 0123 | Konknni | f.email ("Email") |
| ks | Kashmiri (Arabic script, RTL) | one | arabext (table) | کٲشُر | none |
| pdc | Pennsylvania Dutch | none ("-") | 0123 | Deitsch | passport, f.optional |
| sje | Pite Sami | none ("-") | 0123 | Bidumsámegiella | 46 keys: see below |

All 70 keys are written in every file (`td.today` and `back` too). Files with a "one" form have 71 keys: `streak_n.one` right after `streak_n`.
For ia, ie, gom and ks the "one" text says the same as the plain key with the singular noun ("{n} die consecutive" / "{n} dies consecutive"); gom and
ks do not change the noun after a number, so their two lines are the same words. The six without forms have a `streak_n` that reads right for any number.
The jbo, tok and ltg files have no forms because the table says "-" or "other" only.

## The "Play" check

One web search per language for "Play" as a brand in the language's region, as W4 asks. No big local brand "Play" alone: Latvia (Latgale) has no such brand
(the hits were Pragmatic Play, a Japanese company PLAY Inc. that bought a Latvian start-up, small toy shops); Greece: none (Cosmote TV, Nova, ANT1, Vodafone TV);
Mari El: only VK Play (a Russian game store, not "Play" alone); Crimea, Turkey, Uzbekistan: none; Goa: none (Planet Goem is the Konkani OTT); Kashmir: none (Google Play only);
Pennsylvania Dutch: none; Sweden and Norway (Pite Sami): "SVT Play" and "Viaplay" are big, but the brand is "SVT Play", not "Play" alone, so I changed nothing; for the four
constructed languages (ia ie tok jbo) there is no region, and nothing came up. "Google Play" is global. So `play_word` stays "Play" in all twelve; nothing to tell Khayyam except the SVT Play note.
(A red-dot award page showed a "Play" entertainment brand made from a TV and telecom merger; it names no country and is not in these languages' places.)

## Sources

Per language, in the order I used them. MediaWiki core and extension i18n from GitHub (`languages/i18n/<code>.json`, Vector, MobileFrontend, MinervaNeue, Echo,
Thanks, DiscussionTools, UniversalLanguageSelector, Translate, CX) for all twelve; the language's own Wikipedia through the MediaWiki search API in the built-in browser
(snippets, main page, titles) for ia ie ltg mhr tok crh gom ks pdc and the Incubator wiki for sje (Wp/sje: 13 pages); en.wiktionary (translation tables and entries) for
grc, ks, jbo (the Lojban appendix) and sje (nothing useful there); my own knowledge only where those had no word, and each such word is in the doubts.
- **ia**: standard Interlingua (the IALA dictionary words as used in the corpus and MediaWiki). **ie**: MediaWiki + the ie Wikipedia (Interlingue spelling, "-ie" not "-ia").
- **ltg**: ltg Wikipedia, its glossary page, MediaWiki. **pdc**: pdc MediaWiki and pdc Wikipedia (spelling of the Wikipedia, "Schpiel", "Daag").
- **tok**: tok MediaWiki and tok Wikipedia (lowercase style, no capitals on purpose). **jbo**: en.wiktionary's Lojban appendix + jbo MediaWiki (jbovlaste's export is behind a CAPTCHA and I did not go round it).
- **mhr**: mhr Wikipedia (модыш, таче, эрла, кече, шомак, шотпал, кычалаш and others) + MediaWiki (Ешараш, Йылме, Тау!, Рашемдымаш, Возен ончыктымаш).
- **grc**: **grc.wikipedia.org would not open in the built-in browser (refused three times)**, so I did not read it. Words were checked in en.wiktionary (Ancient Greek) and the grc MediaWiki messages, then my own knowledge.
- **crh**: crh MediaWiki (Qıdır, Til, Saqla, Qapat, Yolla, İzaat, Aqqında, Tesadüfiy, soñraki, Başqa, Bağlantı) and my own knowledge of the Latin script.
- **gom**: the gom Wikipedia is in Devanagari (खेळ, आयज, फाल्यां, उतर, नकासो, गिन्यान, संगीत, क्रिडा, फुकट, शिकप, पासपोर्ट ...); gom-latn MediaWiki has Roman words (Sod, Bhas, Bond, Anik, Samball, Zodd, Dhadd, Aiz, Kal, Tujem, Novem, Fuddlem, Sogllem, Her, Khoincheim, soktechem nhoi). **The Roman spellings of words I took from Wikipedia are my own transliteration.**
- **ks**: ks MediaWiki, ks Wikipedia, en.wiktionary (پَگاہ tomorrow, ہیٚچھُن to learn, اَز, دۄہ, زان).
- **sje**: only the sje MediaWiki messages (core, popups, Translate, CX) and the tiny Incubator wiki. Words taken: Åtså (search), Giella (language), Ienap (more), Åđđå (new), Vurrki (save), Säddi (send),
  Namma (name) with duv (your), E-påsstå (email), Målgedibme (comment), Birra (about), Ietjá (other), Ållånam (close: MediaWiki's feedback-close), Dárbahuvvum (wanted: "wantedtemplates").
  Everything else stays English, key by key (the page falls back by itself): 46 keys, namely all the others except `play_word` and the ten `seo.*` lines that carry the name "Pite Sami".

## Doubts: what a native should read first, in this order

1. **sje** (Pite Sami): the weakest file by far; 13 native words and the rest English. Needs a Pite Sami writer to give the words for game, play, today, tomorrow, number, word, map,
   knowledge, screen, sport, learn, passport, link, free, and the sentences. The page will mix the two languages until then; because of "falls back per key" it is not wrong, only English.
   Also: "Ållånam" is MediaWiki's word for Close in a feedback box (it also means "done" in other places).
2. **ks** (Kashmiri): polite plural imperatives as ks MediaWiki does (the informal singular is not attested). `by` "Logicers ہُنٛد", `from_logicers` "Logicers پؠٹھ", `mine` "پَنُن کھیل",
   `learn` "یہِ ہیٚچھُن", `f.first`, `f.link` "کھیلُک لِنک", `res.better` ("کھلٲڑین" in the oblique), `res.not`, `yours_q`, `f.thanks`, `f.e_busy`, `f.e_link`, `run_done`.
   `nf` has no final stop so it fits the 30 limit (30/30). Check the right-to-left page too: `{p}` and `{n}` sit at the start of some lines.
3. **mhr** (Meadow Mari): `by` "Logicers-ын" (a hyphen suffix), `streak_n` "{n} кече радамын", `run` "Вес модыш", `free` "Тӱлыдымӧ, регистрацийде" (both derived, not seen), `f.first`, `f.e_here`,
   `passport` "Паспорт" (a Russian loan, seen only inside Russian names on mhr Wikipedia), `res.today` "Таче Play-ште". `about` is exactly 16/16.
4. **crh** (Crimean Tatar, Latin): `streak_n` "{n} kün ardı-ardına", `learn` "Bunı ögrenem", `wanted` "Qıdırılğan", `f.optional` "kerek ekende", `f.first`, `res.better`, `report` "Bildir", "Qalğanları aşağıda".
   The file is in the Latin script (the one the crh MediaWiki and Wikipedia use); Cyrillic is also used for it in Crimea. Khayyam may want a Cyrillic file later.
5. **gom** (Konkani, Roman): `f.first`, `tomorrow` "Faleam", `learn` "Hem xikop", `by` "Logicers-achem" and `from_logicers` "Logicers kodden", `top` "Uttom", `new` "Novem", `dice` "Khoincho khell",
   `f.thanks` ("atthvddo"), `res.better`, `report` "Kollov", `c.comment` "Xero", `cat.knowledge` "Ginean", `cat.sport` "Krida", free "Fukot, nondnni korpachi goroz na." `f.optional` is exactly 14/14.
   Goa writes Konkani in Devanagari too, and many Goans use the Roman script; this file is the Roman one (the table says Latn).
6. **ltg** (Latgalian): `{lang}` is "Latgaļu", so the sentences say "{lang} volūdā" (it reads "Latgaļu volūdā"); `streak_n` "Dīnys vīna piec ūtras: {n}", `top` "Populorys",
   `run_done`, `f.first`, `claim` "Muna spēle", `report` "Sūdzēt", `about` "Aproksts", `passport` English.
7. **pdc** (Pennsylvania Dutch): the spelling follows the pdc Wikipedia (Schpiel, Daag, Wadde = words, Zaahle = numbers, Guckbax = TV, Schparret = sport, Aamaericking = comment, Frooge = quiz); `f.optional` and `passport`
   left English; `back` "kumme zerick", `f.e_busy`, `anytime` "Schpiele zu yedre Zeit".
8. **grc** (Ancient Greek): not a living language; I used the classical words nearest each meaning: παιδιά (game), παίζω, ὀθόνη (screen, weak: it is cloth or sail in the old texts), ἄθλημα (sport), σύνδεσμος (link),
   `passport` English (no ancient word), `top` "Ἄρισται", `run` "Ἡ ἑπομένη παιδιά", `learn` "Ταύτην μανθάνω", `res.better` "Κρείττων ἢ {p} τῶν ἀγωνιστῶν σήμερον". Informal σύ and imperatives. A classicist should read the
   polytonic accents (breathings and accents typed as combined letters).
9. **ie** (Interlingue): `top` "Max populari", `f.daily` "Un nov rébus chascun die", `res.better` "Melior quam {p} del lusores hodie", `about` "Pri nos", `claim` "Es mi lude", `passport` English.
10. **ia** (Interlingua): `top` "Plus jocate", `star` "Salveguardar", `learn` "Io apprende iste lingua", `claim` "Es mi joco". Interlingua has no spelling disputes here.
11. **jbo** (Lojban): style: short sentences without full stops, "i" between sentences, names as `la .logicers.` and `la .plei.`; the `seo.kind.*` lines end the first part with a colon only because `test_trail` needs
    an ASCII ":" in every `seo.kind.*` of a language that is not ja, th, hy or am. `f.first` is a long Lojban sentence; the Lojban community may prefer other cmavo.
12. **tok** (toki pona): lowercase on purpose; `passport` "lipu tawa ma", `top` "nanpa wan", `f.optional` "namako", `cat.sport` "musi sijelo", `f.email` English, `res.better` "sina pona tawa {p} pi jan musi lon suno ni".
    toki pona has no plural and no real "game" word beyond "musi"; `td.today` "suno ni" is also used for `res.today` ("suno ni lon Play").

## Checks

The words test is not runnable here (the Mac has no shell; `test/lib.mjs` needs the whole repo). My own check replicates `pageSetProblems` of `test/test_tail.mjs`: exactly PAGE_SET in order (70 keys),
the forms of streak_n as `langtable.js` says and right after it (ia ie gom ks: `one`; the others none), every mark of `en.json` (`{n}`, `{p}`, `{lang}`), nothing empty, every key within its limit of `notes/words-tail.md` (in characters),
plus: `{lang}` once in `seo.desc`, `{p}` once in `back` and `res.better`, "Wordle" only in `seo.words_t` and `seo.words_d`, `yours_q` with its question mark before "write to", no full stop in `f.daily`, no mark in `seo.lede`, `seo.more` and `seo.kind.*`,
eight different `seo.kind.*` each with an ASCII ":" (so the colon-less pages stay the 28 of ja, th, hy, am for `test_trail`), `seo.lede` and the eight `seo.kind.*` different from English (`test_seo`), no written digit. All twelve pass.
I also searched `test/*.mjs` for these twelve codes: nothing pins any of them as an English copy or as any words; `test_langs16` only checks the length of the names of grc, mhr, jbo and tok in the language table, and `test_langs17` lists ks as right-to-left.
Each file was read through once more as a maker with no English before delivery, then read back from the Mac after delivery (byte for byte). Run `npm test` before the import (Q6).
