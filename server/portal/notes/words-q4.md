# Chat Q4's words (3 Dec 2026): tt sah wo rn pap haw yue nan hak oj, and W4e or W4f

The page set (56 keys of `src/pageset.js`, in the order of `words-tail.md`) for the ten open languages that still showed the English
copy, written as whole files: `words/tt.json sah.json wo.json rn.json pap.json haw.json yue.json nan.json hak.json oj.json`.
No native speaker has read any of it. Then the choice between W4e and W4f for ast gsw nap sc nds kw pam sco.

## Plural forms (`Intl.PluralRules` agrees with the table)

- pap haw: `one`, so `streak_n.one` right after `streak_n`; both write the noun the same for any number ("{n} dia seguí", "{n} lā
  ma ka lālani").
- sah wo yue: `other` only, one text ("{n} күн тохтоло суох", "{n} bés yu toppante", "連續 {n} 日").
- tt rn oj nan hak: "-" (no CLDR rules), worded for any number ("Рәттән көннәр: {n}", "Imisi ikurikirana: {n}", "Giizhigadoon: {n}",
  "Liân-sòa {n} ji̍t", "Lièn-siu̍k {n} ngit").

## Where the words come from

- **MediaWiki's own messages** in each language (read through meta.wikimedia.org's API, `allmessages` with `amlang`, 3 Dec): search,
  close (OOUI), more (`moredotdotdot`, `ooui-toolbar-more`), new (`newarticle`), random (`randompage`), send (`emailsend`), e-mail,
  language (`yourlanguage`), save, next, all (`namespacesall`), about (`aboutsite`). Every language but oj has them; sah's close is
  Russian there ("Закрыть"), so "Сап" is the common Sakha word; wo's and rn's are partial.
- **Wikidata's labels** in each language for the nouns: game (tt уен, sah оонньуу, wo po, pap wega, yue 遊戲, nan iû-hì), word, number,
  map (tt харита, sah хаарта: not карта), knowledge, music (wo way, haw mele, hak yîm-ngo̍k), film (sah киинэ, haw kiʻiʻoniʻoni, hak
  thien-yáng), sport (yue 運動, haw haʻuki, hak yun-thûng), TV, free (tt түләүсез, nan bián-chîⁿ, yue 免費), week (sah нэдиэлэ, wo
  ayubés, haw pule, nan lé-pài, hak lî-pai).
- **hak and nan spellings** were counted on their own Wikipedias (hak.wikipedia in Pha̍k-fa-sṳ, zh-min-nan in POJ, as the table's
  endonyms are written): every hak word with hits there was kept, the rest are flagged below.
- **The seed games' own lines** for the register (tt Татарча, wo "Gis baatu bés bi", rn "Tora ijambo ry'uno munsi").
- **oj** has no MediaWiki and almost no Wikidata labels: Ojibwe People's Dictionary words only where I was sure (endaso-giizhik,
  oshki, awashime, gakina, noongom, inwewin, ikidowinan, nagamowinan, gikendamowin, odaminowin, odaminon, nandawaabandan, ganawendan,
  gibaakwan, izhinizha'an, miigwech, gaawiin gegoo omaa; odaminon would be Play, see below). **Sixteen keys stay English on purpose** (add, dice, from_logicers,
  wanted, f.link, f.kind, f.optional, f.e_link, f.e_here, f.e_busy, open_site, report, claim, about, cat.screen, cat.sport, and the
  two seo.kind lines of screen and sport): no word I could stand behind. Ojibwe readers read English; an Ojibwe speaker should replace them.

## Checks

- **"Play" alone:** no big local brand found for any of the ten (searched for Hong Kong, Taiwan, Senegal; Tatarstan, Yakutia,
  Burundi, Curaçao/Aruba, Hawaiʻi, Ontario/Minnesota from knowledge). `play_word` stays "Play".
- **Digits:** all ten 0123, as the table. **Endonyms** as the table; pap's table name is Papiamentu (Curaçao) and its one game says
  Papiamento (Aruba): the words use Papiamentu.
- **Script:** nan in POJ and hak in Pha̍k-fa-sṳ, as their Wikipedias and the table's endonyms (the nan game's own line is Tâi-lô; the
  hak 客家Wordle is in characters). yue in traditional characters, colloquial (嘅 唔 冇 啲).
- **Fonts:** Geologica lacks U+030D, U+0358 and U+0302 (nan ta̍k ô͘, hak u̍ ṳ̂): the mark came from another font, beside its letter.
  Hokkien and Hakka pages' text now takes the visitor's own font (`html:lang(nan) body.pl` in `portal.css`; `test_q4.mjs` 7);
  on a Mac's system font the marks sit on their letters.
- The page-set checks (order, marks, lengths, `{lang}` once, Wordle only in `seo.words_t`/`seo.words_d`, no digit) pass for all ten.

## What a native reader should look at first

1. **hak** (thinnest): Chṳ̂n-khiù (wanted), mióng-chṳ́ (web address, 0 hits), Liau (play), Sṳ̀n-mùng (thanks), Po-ko (report), Heu-poi
   yit-chak (next), "Liá-têu má-kai tô mò" (nothing here), Fat-sung (send).
2. **oj**: every line, and the sixteen English keys. `mine` is "Giin" (you): "Gidodaminowinan" (your games) is one word that
   cannot wrap, and half as long again it overran the Yours row's head at 320 px (check.py 7).
   `play` is "Play": "Odaminon" (play!) made the game page's Play, arrow and Save 18 px wider than a 320 px screen (check.py 20).
   The page set allows 12 characters for `play`, but at 320 px only about 7 fit beside the arrow and Save.
3. **wo**: po (game) / fo (play), "Logicers moo ko def", Espoor (sport), "Am na fi ba noppi", "Sama bos la".
4. **rn**: "Vyakozwe na Logicers", Mushasha (new), Ugara (close), "Usanzwe uri hano".
5. **nan**: "Logicers chò--ê", Koaiⁿ (close), "m̄-bián thiⁿ" (optional), Jī (words).
6. **sah**: "Оонньуу эп", Харай (save), "{n} күн тохтоло суох", көҥүлүнэн (optional).
7. **haw**: "Pāʻani hou aʻe" (next), "Ua pau nā pāʻani o kēia lā", "Naʻu kēia" (claim).
8. **pap, tt, yue**: pa Logicers, Kalke wega, "Bo a hunga tur awe"; Logicers ясаган, Эзлибез, теләсәң; 出品, 嚟自, 是但一個遊戲.

## W4e or W4f (ast gsw nap sc nds kw pam sco), picked per language

- **W4f's file** (copied from `notes/words-w4f/` over `words/`): **ast** ("de Logicers", Guetar as Asturian MediaWiki, "ensin cuenta"),
  **gsw** (Schwiizerdütsch, what people call it and what ECHLI speaks; one change: `play` "Spiil" is the noun, now **"Spiile"**, the verb,
  as W4e's "Spile" and German "Spielen"), **nap** (ozzionale, Addemannate, "Link d''o juoco"; W4e's "Jonta" means an addition).
- **W4e's file stays**: **sc** (dae, dònnia die, de badas: Logudorese as the table), **nds** (the German-side Platt of nds.wikipedia;
  W4f's "nee" for new reads as "no"), **kw** (Eghen, dewisek, "My a'n pew", "Nyns eus travyth omma"; Kernewek in the lines, the SWF
  spelling), **pam** (laro forms, both chats agreed), **sco** (Frae, Eik, "It's mine"; W4f has "Claim" in English).
- W4e's old ast gsw nap files are not kept anywhere in the repo; W4f's eight stay in `notes/words-w4f/` as they were.
