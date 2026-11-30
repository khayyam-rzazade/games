# Words chat W4f — ast gsw nap sc nds kw pam sco (30 Nov 2026)

**Read this first.** W4e was given the same eight languages and delivered first: its 8 files are in `words/` (written 30 Nov, a minute before mine were ready) with `notes/words-W4e.md`. I did **not** overwrite them. My 8 files are in `notes/words-w4f/<code>.json`, nothing else of mine is in `words/`. Khayyam decides per language which set stands (copy a file over `words/<code>.json`, or leave it). Both sets are the 56 page-set keys in the order of `src/pageset.js`, with the plural keys right after `streak_n`; both pass the page-set checks; the same 3 tests fail with either set (see Tests).

## What differs (22 to 40 of the 56–61 keys per language)
Keys that differ per language: ast 22, gsw 31, nap 21, sc 28, nds 34, kw 24, pam 40, sco 23. The most visible ones (W4f | W4e):
- **ast:** by "de Logicers" | "por Logicers"; search Guetar | Buscar; claim Reclamar | Ye míu; report Avisar | Informar.
- **gsw:** add "Spiil dezuefüege" | "Es Spiil zuefiege"; claim "Das isch miis" | "S isch mys"; about Info | Iber. Mine writes "Schwiizerdütsch" in the free lines; W4e's lede says "Alemannisch" (the table's endonym).
- **nap:** by "'e Logicers" | "da Logicers"; claim Reclama | "È 'o mio"; today "ojje" | "oje".
- **sc:** by de | dae; add Agiunghe | Annanghe; streak "dies a fìla" | "dies de sighida"; run "Giogu in fatu" | "Giogu imbeniente"; "cada die" | "dònnia".
- **nds:** play Speel | Spelen; add "Föög en Speel to" | "Spill tofögen"; streak "Dag achter Dag: {n}" | "Daag in en Reeg: {n}". W4e says it follows the German-side Wikipedia's Platt (Spill, Spelen); mine follows the Sass spelling that nds.wikipedia describes (Speel).
- **kw:** claim Klamya | "My a'n pew"; total "{n} oll" | "{n} yn oll"; lede "Kernowek" | "Kernewek" (the table says Kernowek, the SWF spelling is Kernewek). `streak_n.one` is "jydh" in mine and "dydh" in W4e's; I found no source for either, a native should say.
- **pam:** the biggest gap. Mine keeps English loans (game, Play, Report, Streak, total) where I could not verify a Kapampangan word; W4e uses laro, Maglaro, I-report, Sunud-sunud, kabilugan. I tried to verify "laro" on pam.wikipedia and kaikki.org and could not open the pages, so I left it out. W4e's pam looks stronger to me; a native should say.
- **sco:** add "Add ae gemm" | "Eik a gemm"; claim Claim | "It's mine".

## Sources, in the order used
1. The language's MediaWiki core messages and OOUI, then Wikipedia Android app and Android strings, where the language has them.
2. Wikipedia pages by web search (the API refused the shell): sco.wikipedia's dictionary page lists "Gemm (Game)" and its spelling page says gemm is more common than gem; nds.wikipedia's Kategorie:Speel and its Sass-spelling remark (Speel, spelen); kw.wikipedia's gwari / gwariow.
3. The seed games' lines for the register of each language.
Pam is the thinnest (no Kapampangan game word could be checked), then kw and nap.

## Checks
- **"Play" alone:** no big local brand for any of the eight, so `play_word` stays "Play". Switzerland (gsw): "Play SRF" and "Play Suisse" exist, "Play+" is announced, "Play" alone is not a brand. Philippines (pam): "Cignal Play" only. Italy (nap, sc): "Mediaset Play", "TIMVISION Play". UK (kw, sco): "Freeview Play". Nothing for ast and nds. A search, not a list of every brand.
- **Digits:** all eight are latn in the table; I did not find own digits on big native sites. No change.
- **Endonyms:** as the table (Asturianu, Alemannisch, Napulitano, Sardu, Plattdüütsch, Kernowek, Kapampangan, Scots). The free lines say "n'asturianu", "uf Schwiizerdütsch", "'n napulitano", "in sardu", "op Plattdüütsch", "yn Kernowek", "king Kapampangan", "in Scots". gsw: the table says Alemannisch, people say Schwiizerdütsch: Khayyam to decide.
- **Plural forms (`Intl.PluralRules`):** ast, gsw, sc `.one` · kw `.zero .one .two .few .many` (the five texts say the same, Cornish keeps the noun singular; zero is never shown) · nap, nds, sco, pam none (Node falls back to English; the table says "-"): plain `streak_n`, worded for any number ("Juorne 'e fila: {n}", "Dag achter Dag: {n}", "Days in a raw: {n}", "Streak: {n} aldo").
- **"Wordle"** only in `seo.words_t` and `seo.words_d`. No source showed how people type that search; the lines use plain words for word games.
- **My own check** (order, marks, limits from `words-tail.md`, `{lang}:` first and once in `seo.desc`, no digit, no "in English", no double space, `yours_q` ends where the email follows): 0 problems in my eight, and 0 in W4e's eight.
- Each of my files was read twice as a maker with no English; one spelling slip (gsw "vyl" → "vill") was fixed on the second read.

## Tests
`test_tail`, `test_misc`, `test_seo` (26) in a scratch copy of `server/portal` (with `wrangler.jsonc` and the fonts file): **23 pass, 3 fail**, the same 3 with my files, with W4e's files and with English copies of all eight: test_tail 1 (the plural test), 2 and 6 pin `is` as an English copy, and W4a has since written `is.json`. **Test 1 also pins `kw` as an English copy** (`["is","ga","yo","oc","kw"]`): it stops at `is` today, but it will fail on `kw` too once `is` is repointed, with either set, because kw now has a real file. Q4 must repoint both. I changed no test.

## What a native reader should look at first
pam (loans against W4e's laro forms), kw (jydh or dydh; "Kernowek" or "Kernewek"; "dydh yn rew" for days in a row has no source), nap (juoco / juoche spelling; "'E tuoje", "Nfromma"), gsw (spelling, Schwiizerdütsch or Alemannisch), sc (Logudorese forms: "cada die", "a fìla", "Giogu a sa tzurpa"), nds ("hüüt", "Speel" or "Spill"), sco ("gemm", "ae gemm").

## Lengths near the limit
gsw `claim` "Das isch miis" is 13 of 14. Nothing else is within a character.
