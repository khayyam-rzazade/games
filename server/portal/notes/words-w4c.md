# Chat W4c's words (30 Nov 2026): yi uz mn sd mr gu ne ku

The page set (56 keys of `src/pageset.js`, in the order of `words-tail.md`) of eight languages (Sonnet 5.5, high), written as
whole files: `words/yi.json uz.json mn.json sd.json mr.json gu.json ne.json ku.json`. Each file is flat JSON, two-space indent,
a newline at the end, the 56 keys and `streak_n.one` right after `streak_n`, nothing else; every `{n}` and `{lang}` mark kept
(`seo.desc` has `{lang}` once). All eight languages have the one plural form `one` (CLDR; `Intl.PluralRules` agrees), so
`streak_n.one` is the only form. No native speaker has read any of it; the doubts and the sources are here. Nothing from this chat
is in the project except the short report at the end of `claude/play-big-29nov.md`.

## What was written (the words of the page; length in characters in brackets)

| file | add | search | dice | close | more | new | mine | star | run | play | report | claim | nf |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| yi | לייג צו אַ שפּיל (16) | זוכן (4) | צופֿעליקער שפּיל (16) | צומאַכן (7) | נאָך (4) | נײַ (3) | דײַנע שפּילן (12) | אויפֿהיטן (9) | קומענדיקער שפּיל (16) | שפּיל (5) | מעלדן (5) | מײַנער (6) | דאָ איז גאָרנישט. (17) |
| uz | Oʻyin qoʻshish (14) | Qidirish (8) | Tasodifiy oʻyin (15) | Yopish (6) | Yana (4) | Yangi (5) | Oʻyinlaring (11) | Saqlash (7) | Keyingi oʻyin (13) | Oʻyna (5) | Xabar berish (12) | Meniki (6) | Bu yerda hech narsa yoʻq. (25) |
| mn | Тоглоом нэмэх (13) | Хайх (4) | Санамсаргүй тоглоом (19) | Хаах (4) | Илүү (4) | Шинэ (4) | Чиний тоглоомууд (16) | Хадгалах (8) | Дараагийн тоглоом (17) | Тоглох (6) | Мэдэгдэх (8) | Минийх (6) | Энд юу ч алга. (14) |
| sd | راند شامل ڪر (12) | ڳولا (4) | بلاترتيب راند (13) | بند ڪر (6) | وڌيڪ (4) | نئين (4) | تنهنجون راندون (14) | سانڍ (4) | ايندڙ راند (10) | کيڏ (3) | رپورٽ (5) | منهنجي (6) | هتي ڪجهه به ناهي. (17) |
| mr | गेम जोडा (8) | शोधा (4) | कोणताही गेम (11) | बंद करा (7) | अधिक (4) | नवीन (4) | तुमचे गेम (9) | जतन करा (7) | पुढील गेम (9) | खेळा (4) | अहवाल द्या (10) | माझा (4) | इथे काहीच नाही. (15) |
| gu | રમત ઉમેરો (9) | શોધો (4) | કોઈ પણ રમત (10) | બંધ કરો (7) | વધુ (3) | નવી (3) | તમારી રમતો (10) | સાચવો (5) | આગલી રમત (8) | રમો (3) | જાણ કરો (7) | મારી (4) | અહીં કંઈ નથી. (13) |
| ne | गेम थप (6) | खोज (3) | कुनै पनि गेम (12) | बन्द गर (7) | थप (2) | नयाँ (4) | तिम्रा गेम (10) | सेभ गर (6) | अर्को गेम (9) | खेल (3) | रिपोर्ट (7) | मेरो (4) | यहाँ केही छैन। (14) |
| ku | Lîstikek zêde bike (18) | Lêgerîn (7) | Lîstikeke ketober (17) | Bigire (6) | Bêhtir (6) | Nû (2) | Lîstikên te (11) | Tomar bike (10) | Lîstika din (11) | Bilîze (6) | Rapor bike (10) | Ya min (6) | Li vir tiştek tune. (19) |

`play_word` is "Play" in all eight (the check is below), `by` is "from/by Logicers" with Logicers left as a name. The long lines are
inside their limits: `seo.lede` 88–137 of 160, `seo.desc` 60–82 of 155, `seo.words_t` 21–29 of 60, `seo.words_d` 68–102 of 160, the
longest `seo.kind.*` 77–106 of 160, `f.thanks` 42–57 of 64, `yours_q` 20–39 of 40 (mn is the tightest: 39).

## Where the words come from

- **MediaWiki's own messages and OOUI's** (the language's Wikipedia interface; read as JSON on GitHub, translatewiki itself is not
  reachable from here) for all eight: search (`search`, `searchbutton`), the random page (`randompage`), more (`ooui-toolbar-more`),
  next (`next`), the wanted pages (`wantedpages`), e-mail (`email`), save (`savearticle`), new (`newarticle`, `newpages`), about
  (`about`), the account word, close (`ooui-popup-widget-close-button-aria-label`, where the language has it: uz sd ne). yi sd ku
  have nothing else to lean on: no Android file for them was reachable.
- **Android's own strings** (AOSP `core/res` `strings.xml`) for uz mn mr gu ne: more (`more_item_label`: uz Yana, mn Илүү, mr अधिक,
  gu વધુ, ne थप), search, close, send, next, report (uz Xabar berish, mn Мэдэгдэх, mr अहवाल द्या, gu જાણ કરો). This is why mr and gu
  report are not "रिपोर्ट"/"રિપોર્ટ".
- **Google Play's category names** (play.google.com with `hl=`, read one page at a time) as a check for the kinds Music, Sport,
  Film/Screen, Quiz in uz mn mr gu ne, where the store has a word for them. yi sd ku: the common word of the language (no store page
  to read).
- **No source, the language's common word:** Numbers and Maps in all eight (Sonlar Xaritalar, Тоонууд Газрын зураг, …), Wanted
  where MediaWiki's "wanted pages" word is the closest, "optional" for uz mn sd mr gu ku, the three lines of the form's errors
  and thanks, "Your game? Write to".
- **How people search a Wordle-like game:** searches in each language turned up no native page I could use (English Wordle pages,
  Steam, wiki mirrors). `seo.words_t`/`seo.words_d` are the language's own "like X" pattern with the word Wordle (uz kabi, mn шиг,
  mr सारखे, gu જેવી, ne जस्ता, sd جهڙيون, ku mîna, yi ווי); `seo.lede` and `seo.kind.*` are "daily games in <language>: a new game
  every day, free, no sign-up" in plain words. This is the part to check first (below).
- Not used: Wikipedia's own pages (the sd ku yi uz mn pages did not open), Wikidata (refused), the sites that blocked the fetch
  (Loksatta, Maharashtra Times, Divya Bhaskar, Kawish).

## How each was shaped

- **Informal you**, the middle level where the language has three: uz sen (Oʻyinlaring, yoz, urinib koʻr); mn чи (Чиний) with the
  friendly "-аарай/-оорой" in the two sentences that give an order (оролдоорой, бичээрэй), the bare button infinitive elsewhere as
  Android writes it; sd تنهنجو with the bare imperative; mr तुम्ही and gu તમે (the middle of तू/तुम्ही/आपण and તું/તમે/આપ: तुमचे,
  તમારી, करा, કરો); ne तिमी (the middle of तँ/तिमी/तपाईं: तिम्रो, गर, खोल, लेख; MediaWiki and Android write the tapai form, I took
  the timi form of the same verbs); ku te with the second-person imperative; yi דו (דײַן, פּרוביר, שרײַב).
- **Buttons:** the infinitive where the language's apps write a button that way (uz Qidirish Yopish Yuborish Saqlash, mn Хайх Хаах
  Илгээх Хадгалах Тоглох), the imperative where they do (mr, gu, ne, sd, ku, yi). `play` is the player's order in each: uz Oʻyna,
  mr खेळा, gu રમો, ne खेल, sd کيڏ, ku Bilîze, yi שפּיל; mn Тоглох is the infinitive Android and Google Play use.
- **`total_n`** reads in both places ("#3 · Jami 12", "Jami 133", "#3 · 12 אין גאַנצן"); `today_n` is the number and "today"
  (yi "{n} הײַנט"). `streak_n` and `streak_n.one` are the same sentence except in yi (טעג / טאָג): after a number these languages
  keep one form of "day" (mr दिवस, gu દિવસ, ne दिन, uz kun, mn өдөр, sd ڏينهن, ku roj).
- **Gender** follows the word for game: gu નવી/આગલી/મારી (રમત feminine), sd نئين/منهنجي (راند feminine), ku Ya min (lîstik feminine),
  mr नवीन/पुढील/माझा, yi מײַנער/קומענדיקער/צופֿעליקער (שפּיל masculine).
- **`yours_q`** starts with the question and its own question mark and ends where the email follows ("… write to"): uz "Shu manzilga
  yoz", mn "Энэ хаяг руу бичээрэй", sd "هن پتي تي لک" (the Arabic question mark ؟ ends the question), mr "या पत्त्यावर लिहा", gu "આ
  સરનામે લખો", ne "यो ठेगानामा लेख", ku "Ji me re binivîse", yi "שרײַב צו".
- **`seo.desc`** is `{lang}: <what it holds>`; the two languages that first had a second colon (yi ku) now read "{lang}: daily games
  with words, numbers, maps and more, all in one place".
- **Scripts:** uz writes ʻ as U+02BB, the character of the table's endonym Oʻzbekcha (the font file `geologica-extra` has it).
  Marathi and Gujarati keep "." as the full stop, Nepali uses "।". Yiddish is written with the YIVO points (פֿ פּ אַ אָ ײַ ייִ) and
  the maqaf in compounds (ווערטער־שפּילן). "Logicers" and "Wordle" stay in Latin letters inside right-to-left text (yi sd).

## Checks

- **"Play":** one search per language for a big local brand named just "Play" (a phone company, a TV channel): none found for uz mn
  mr gu ne ku yi. For sd the nearest is Play Entertainment (formerly Play TV from 2006, an Urdu entertainment channel from
  Karachi), not a Sindhi brand and not a phone company; Google Play is a global brand, not a local one. So **all eight keep "Play"**.
- **Digits** (the table's `digits`, looked up in the native strings I read): mr Devanagari confirmed (the Marathi interface writes
  २४, ५००, १०); ne Devanagari confirmed (the Nepali strings I read are full of १२३); yi uz mn ku Latin only, as the table has them; **gu**: the table says
  0123, but the Gujarati interface has hand-typed ૨૪૦, ૧ કલાક (a news page that would settle it did not open); **sd**: the table says
  ٠١٢٣ (arab), but the numbered lines of Sindhi MediaWiki's messages I read write 0123 (15 lines, none in ٠١٢٣) — I changed nothing, the
  row of `src/langtable.js` would change in one word (`arab` → `latn`) if a Sindhi reader agrees.
- **Endonym** (never in the file): as the table has it, no change asked: ייִדיש, Oʻzbekcha, Монгол, سنڌي, मराठी, ગુજરાતી, नेपाली, Kurdî.
  For ku the table's Kurdî is also what the lines say ("bi Kurdî"); Kurmancî would be the narrower name of the same language.
- **Right to left (yi, sd):** not looked at at 320 px — the portal does not run here (no shell on the Mac, no workerd in the chat's
  container). The three places to see: the head with the language button open, `today_n` / `total_n` beside the Latin "#3",
  `yours_q` followed by the email (an LTR address after RTL text).
- **Test:** a copy of `pageSetProblems` (`test/test_tail.mjs`) ran on the eight files, with the limits read from the table of
  `words-tail.md` and the marks from `words/en.json`: plain keys exactly `PAGE_SET` in order, every key a non-empty string, marks as
  English's, every length within its limit, `streak_n.one` right after `streak_n` with `{n}`, `Intl.PluralRules` categories `one other`;
  also: `{lang}` once in `seo.desc`, no "in English" in `seo.lede`/`seo.words_d`/`seo.kind.*`, "Wordle" only in `seo.words_t` and
  `seo.words_d`, no 0, no email in a file. **All eight: no problem.** `npm test` itself was not run (no shell on the Mac, workerd is
  not here): please run it once.

## Doubts (a native reader would settle them in a minute)

1. **Yiddish spelling.** Full YIVO points as Forverts and YIVO write them. Yiddish Wikipedia's interface is plainer and writes
   -יגער where I write -יקער (MediaWiki: צופֿעליגער בלאַט, קומענדיגע); I took the YIVO form, so צופֿעליקער and קומענדיקער. `claim` is
   מײַנער (agrees with the masculine שפּיל; מײַנס is the neuter one). `יעדע וואָך קוקן מיר איבער` for "we look at new games every week";
   `אָן אַ קאָנטע` for "no sign-up" (MediaWiki's account word is קאנטע); `שרײַב צו` ends where the email follows.
2. **Sindhi.** `سانڍ` (the bare imperative of "to keep", MediaWiki has سانڍيو) can read as the noun "storage"; `کيڏ`, `موڪل`,
   `لک` are the informal imperatives; `بلاترتيب راند` follows MediaWiki's بلاترتيب صفحو; `راند روند` for Sport; `گهربل` for Wanted (MediaWiki's
   wanted-pages word); the digits question above. The seo lines name the language "سنڌي ٻوليءَ ۾"/"سنڌيءَ ۾".
3. **Kurmanji (ku).** `Bigire` for Close has no source (neither MediaWiki nor OOUI has the word): ask for the usual button word.
   `Lîstika din` for "Next game" (MediaWiki's "next" is pêşve, forward). `Ename` is MediaWiki's word; sites also write E-name.
   `Ji me re binivîse` ("write to us") for "write to" because the email must come after; `Lîstikeke ketober` for a random game;
   `Yên din` for Other; the kinds' "yên/ên" after an ezafe follow the vowel rule (… yên rojane after a vowel, ên after a consonant).
4. **Marathi (mr).** तुम्ही as the middle level; `पाहिजे` for Wanted (as classified ads write it), `अहवाल द्या` for Report (Android's),
   `जतन करा` for Save (the common word; MediaWiki has साठवा), `कोणताही गेम` for a random game (MediaWiki's अविशिष्ट is stiff), `आमच्याबद्दल`
   for About (MediaWiki has only "च्या विषयी"), and `मराठीत रोजचे क्रीडा गेम` reads "sport games"; whether `क्रीडा` or `स्पोर्ट्स` is the word people use.
5. **Gujarati (gu).** તમે as the middle level; `જોઈએ છે` for Wanted (as classified ads write it; MediaWiki's ઇચ્છિત is stiffer); `જાણ કરો`
   for Report (Android's); `સંખ્યા` for Numbers (I first had આંકડા, which also means "statistics"); the thanks line uses `તપાસીએ છીએ`
   ("we check") because `જોઈએ છીએ` can also mean "we want"; `કોઈ પણ રમત` for a random game; the digits question above.
6. **Nepali (ne).** the timi form of every imperative (खोज, बन्द गर, खोल, लेख, गर) where MediaWiki and Android write the tapai form;
   `सेभ गर` (what Android Nepali writes) where MediaWiki has सङ्ग्रह; `खेल` as the verb "play" is also the noun "game": the context (the big
   button on a game's page) makes it a verb, a native may prefer `खेल्नुहोस्`-like wording or `प्ले गर`; `पठाऊ` or `पठाउ`; `सङ्ख्या`, `सङ्गीत` in
   the Academy spelling, where news sites write संख्या, संगीत.
7. **Uzbek (uz).** the informal "sen" where Uzbek apps usually write "siz"; `Kerak` for Wanted (as ads write "kerak"; MediaWiki's
   long form is "yaratilishi kerak boʻlgan sahifalar"); `Yana` for More (Android and OOUI; MediaWiki's other word is Batafsil);
   `Jami` for "in all"; `jumboq` for puzzle; the Latin script only (no Cyrillic).
8. **Mongolian (mn).** чи as the informal level; `Хэрэгцээтэй` for Wanted is MediaWiki's wanted-pages word; `Илүү` for More (Android,
   OOUI) where news sites write Дэлгэрэнгүй; `Мэйл хаяг` (MediaWiki) where Android writes Имэйл; `Мэдэгдэх` for Report (Android);
   `бичээрэй` / `оролдоорой` for the soft imperative.
9. **The Wordle lines (all eight).** No native page confirmed how people type the search: a Wordle-like word game is "Wordle kabi",
   "Wordle шиг", … in my pattern. A native should say if people write the word Wordle with the language (Wordle o'zbekcha, Wordle
   монгол, وردل سنڌي) or call it by another name; and whether "daily" is the common word (kundalik, өдөр бүрийн, روزاني, रोजचे,
   રોજની, दैनिक, rojane, טעגלעכע).
