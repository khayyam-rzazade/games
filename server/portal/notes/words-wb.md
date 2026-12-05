# Chat Wb's words (27 Nov 2026): doubts for a native reader

`open_site`, `maker.frame`, `maker.frame_p` in the 25 languages of Wb: ar fa th zh-hans zh-hant hr sr bg sk sl lt lv et eu gl cy ms fil hi bn ur ta sw kk ka. Only these three keys of each file changed (checked: every other line equal, same key order). Brief: `claude/play-here-27nov.md`; what each must tell: `notes/words-inside.md`.

**Where the words come from**
- **On / Off** (`maker.frame_p`): the status words Android uses for a switch (AOSP `zen_mode_implicit_activated` and `_deactivated` in each language): hr Uključeno/Isključeno, sr Укључено/Искључено, bg Включено/Изключено, sk Zapnuté/Vypnuté, sl Vklopljeno/Izklopljeno, lt Įjungta/Išjungta, lv Ieslēgts/Izslēgts, et Sees/Väljas, eu Aktibatuta/Desaktibatuta, gl Activado/Desactivado, ms Hidup/Mati, fil Naka-on/Naka-off, hi चालू/बंद, bn চালু/বন্ধ, ur آن/آف, ta ஆன்/ஆஃப், sw Imewashwa/Imezimwa, kk Қосулы/Өшірулі, ka ჩართული/გამორთული, fa روشن/خاموش, th เปิด/ปิด, zh 开启/关闭 and 開啟/關閉. ar says "عند التشغيل / عند الإيقاف" (Android's switch words, as a clause). cy: Firefox's Welsh strings (YMLAEN / I FFWRDD).
- **"Play it here"** (`maker.frame`): each file's own `play` word plus its own "here" (hr ovdje, sr овде, bg тук, sk tu, sl tukaj, lt čia, lv šeit, et siin, eu hemen, gl aquí, cy yma, ms di sini, fil dito, ka აქ, kk осы жерде…), the words the files already use in `claim.used_p` and `maker.nokey`.
- **"Its own site"** (`open_site`): each file's own word for a website (the one in `claim.e_moved` or `f.e_link`), so a maker meets one word everywhere. Where the file calls a game's page and a site by the same word (hr, ms), the site gets the longer one (hr web-mjesto, ms laman web) so "open the game's site" cannot read as "open its page here".

**Doubts**
- **"own" is kept only where it is cheap** (zh, fa, hi, bn, ur say "its own site"); elsewhere it is "the game's site". The ↗ and "opens in a new tab" carry the rest.
- **zh-hans, zh-hant `open_site` is 9 characters**, under the 12 of the brief: the brief's 12 to 30 is for scripts with letters; 9 characters is a full phrase in Chinese.
- **Impersonal "is played"** in `maker.frame_p` where the language does it shortest and most natively, so the second clause stays short: hr sr sk sl (igra se), bg (играе се), lt (žaidžiama), et (mängitakse), eu (jokatzen da), gl (xógase), sw (huchezwa), ms (dimainkan), fil (nilalaro), kk (ойналады). The others say "players" (ar fa th zh hi bn ur lv), "they play" (ka), "one can play" (ta) or the verbal noun (cy).
- **ms** starts the line with Hidup / Mati (Android's switch words); out of context they can read "alive / dead". Next to a switch they are what Android shows; "Dihidupkan / Dimatikan" is the longer form if a reader stumbles.
- **ta** uses ஆன் / ஆஃப் (Android Tamil) rather than இயக்கு / முடக்கு; `maker.frame_p` leaves out "players" (விளையாடலாம் = can be played).
- **fa** is colloquial like the file (توی, همین‌جا); the verbs of the third person stay in the written form (می‌کنند).
- **kk** uses the verbal noun for the arrow's name (Ойынның сайтын ашу), like the file's buttons (Жабу, Сақтау); sentences in the file use "сен", so the line says "сенің сайтыңда".
- **sk, lt, lv, gl, cy** use the infinitive or verbal noun for `open_site` and `maker.frame` (as the file's `play`, `close`); hr, sr, bg, sl, et, eu, ka, ms, fil, sw, hi, bn, ur, ta, ar, fa use the imperative like their `play`.
- **Not opened:** no page that says "open its own site" in these languages exists to copy; the phrase rests on the files' own words and on Android for On / Off. Native readers worth asking first: ta, kk, ka, cy, eu (smaller sites, fewer sources).

**Checks:** the words tests (`test_misc.mjs`, `test_x.mjs`, `test_k.mjs`) in a copy with the repo's other files: same results before and after. `check.py --only-inside` (section 20, all 51 languages): 3304 passed, 0 failed. A form check of my own on the real `/maker/` page (API stood in), 25 languages, 320 / 390 / 1280 px, light and dark, normal and stretched 1.5x: 3300 passed, 0 failed; at 320 px every label is one line and every grey line is two.

---

# Chat Wb, second round (4 Dec 2026): `f.daily`, `anytime`, `seo.more` in the 25 languages of Wb

Brief: `notes/words-beyond.md` (what each must tell, where it shows, the limits 30 / 24 / 60 characters). Only these three values changed in each of the 25 files: ar fa th zh-hans zh-hant hr sr bg sk sl lt lv et eu gl cy ms fil hi bn ur ta sw kk ka. (The plan says 26 for Wb; its list, and the 51 launch languages minus en and Wa's 25, are 25.) Checked: per file exactly 3 lines differ from the Mac's copy, the key order and every other value are identical, the other 181 files are untouched.

| lang | f.daily | anytime | seo.more |
|---|---|---|---|
| ar | لغز جديد كل يوم | العب في أي وقت | كما توجد ألعاب يمكن لعبها في أي وقت. |
| fa | هر روز یک معمای تازه | هر وقت خواستی بازی کن | بازی‌هایی هم هست که هر زمان می‌شود بازی کرد. |
| th | มีโจทย์ใหม่ทุกวัน | เล่นเมื่อไหร่ก็ได้ | และยังมีเกมที่เล่นเมื่อไหร่ก็ได้ |
| zh-hans | 每天都有新谜题 | 随时都能玩 | 还有随时都能玩的游戏。 |
| zh-hant | 每天都有新謎題 | 隨時都能玩 | 還有隨時都能玩的遊戲。 |
| hr | Nova zagonetka svaki dan | Igraj kad god želiš | Uz to i igre koje se mogu igrati bilo kada. |
| sr | Нова загонетка сваког дана | Играј кад год желиш | Уз то и игре које се могу играти било када. |
| bg | Нова загадка всеки ден | Играй когато поискаш | Има и игри, които се играят по всяко време. |
| sk | Nová hádanka každý deň | Hraj, kedy chceš | Navyše aj hry, ktoré sa dajú hrať kedykoľvek. |
| sl | Nova uganka vsak dan | Igraj, kadar želiš | Poleg tega še igre, ki jih je mogoče igrati kadar koli. |
| lt | Naujas galvosūkis kasdien | Žaisk, kada nori | Taip pat žaidimai, kuriuos galima žaisti bet kada. |
| lv | Katru dienu jauna mīkla | Spēlē, kad vēlies | Ir arī spēles, ko var spēlēt jebkurā laikā. |
| et | Iga päev uus mõistatus | Mängi, millal tahad | Lisaks mängud, mida saab mängida millal tahes. |
| eu | Puzzle berria egunero | Jokatu noiznahi | Eta noiznahi jokatzeko jokoak ere bai. |
| gl | Un reto novo cada día | Xoga cando queiras | Ademais, xogos para xogar en calquera momento. |
| cy | Pos newydd bob dydd | Chwarae unrhyw bryd | Hefyd gemau i'w chwarae unrhyw bryd. |
| ms | Teka-teki baru setiap hari | Main bila-bila masa | Ada juga permainan yang boleh dimainkan bila-bila masa. |
| fil | Bagong puzzle araw-araw | Laruin kahit kailan | May mga laro ring puwedeng laruin kahit kailan. |
| hi | हर दिन नई पहेली | जब चाहो तब खेलो | साथ में ऐसे गेम भी, जो कभी भी खेले जा सकते हैं। |
| bn | প্রতিদিন নতুন ধাঁধা | যখন খুশি খেলো | সঙ্গে আছে যখন খুশি খেলার মতো গেমও। |
| ur | ہر دن نئی پہیلی | جب چاہو کھیلو | ساتھ میں ایسے گیمز بھی جو کبھی بھی کھیلے جا سکتے ہیں۔ |
| ta | தினமும் புதிய புதிர் | எந்நேரமும் விளையாடலாம் | மேலும் எந்நேரமும் விளையாடக்கூடிய கேம்களும் உள்ளன. |
| sw | Fumbo jipya kila siku | Cheza wakati wowote | Pia kuna michezo ya kucheza wakati wowote. |
| kk | Күн сайын жаңа жұмбақ | Кез келген уақытта ойна | Сондай-ақ кез келген уақытта ойнауға болатын ойындар. |
| ka | ყოველდღე ახალი თავსატეხი | ითამაშე როცა გინდა | ასევე თამაშები, რომლებიც ნებისმიერ დროს შეგიძლია ითამაშო. |

**Where the words come from, said plainly**
- **Puzzle, day, daily, "no sign-up":** each file's own words, which earlier chats took from native sites and which already stand in its `seo.words_d`, `seo.lede` and `seo.kind.*` ("svaki dan nova zagonetka", "iga päev uus mõistatus", "egunero puzzle berri bat", "ყოველდღე ახალი თავსატეხი"…), so `f.daily` is the same phrase the reader meets in the page's own description. Where a file says "game" for the thing (hi bn ur ta: गेम, গেম, گیم, கேம்), `seo.more` says it too.
- **"Any time":** the common idiom of each language for "whenever you want / at any time" (hr kad god, bg когато поискаш, sk kedy chceš, sl kadar, lt kada nori, lv kad vēlies, et millal tahad, eu noiznahi, gl cando queiras, cy unrhyw bryd, ms bila-bila masa, fil kahit kailan, hi जब चाहो तब, bn যখন খুশি, ur جب چاہو, sw wakati wowote, kk кез келген уақытта, ka როცა გინდა, th เมื่อไหร่ก็ได้, ar في أي وقت, fa هر وقت, zh 随时 / 隨時). **I did not open a native game site or app-store page per language** (the brief asks for it): a first round of searches in ka kk ta eu cy sw found almost only English-led store pages. What I could attest: Welsh "unrhyw bryd" next to "chwarae'r gêm" in a WJEC (cbac.co.uk) document; Basque "egunean behin" as the name of the big Basque daily game. The rest rests on the idiom and on the files' own style.
- **`seo.more`** is impersonal where the language does it simply ("se mogu igrati", "var spēlēt", "saab mängida", "galima žaisti", "sa dajú hrať", "je mogoče igrati", "يمكن لعبها", "खेले जा सकते हैं", "کھیلے جا سکتے ہیں", fa "هر زمان می‌شود بازی کرد") so it reads right after a line that has no "you"; it says "you" only in ka (შეგიძლია), the same as the file. It starts with a small connector ("Uz to i", "Navyše aj", "Ir arī", "Lisaks", "Eta", "Hefyd", "Pia", "Ada juga", "كما توجد", "ساتھ میں", "还有") so it is a second sentence, not a fragment of the first.
- **`anytime`** is an invitation in the file's own register: imperative with informal you (hr sr bg sk sl lt lv et gl fil hi bn ur kk ka fa), the verbal noun or bare verb where the file's `play` is that (eu Jokatu, cy Chwarae, ms Main, sw Cheza, th, zh), and "can play" (ta விளையாடலாம்) where the imperative would not fit 24 characters.

**Doubts, for a native reader**
- **Lengths in code points:** the test counts code points, not letters as a reader sees them; Tamil and Thai are the tight ones (ta `anytime` 22 of 24, `seo.more` 49 of 60 after I cut one that was 61; th 18 of 24). Nothing is over in any file.
- **zh-hans, zh-hant:** the server joins the two sentences with a plain space, so the snippet reads "…无需注册。 还有随时都能玩的游戏。" (a space after the 。). Harmless to search engines; a one-line change in `withMore` would drop it for zh and th, not mine to make. **th** has no full stop in its lines, so `seo.more` follows after the space like the other Thai sentences.
- **fa:** the buttons are colloquial (بازی کن, اسمت), the lines under the name written; `anytime` is colloquial (هر وقت خواستی بازی کن) and `seo.more` neutral (هر زمان می‌شود بازی کرد) on purpose. The ZWNJ is U+200C as in the rest of the file.
- **ta:** I chose எந்நேரமும் ("at any time") over the more usual எப்போது வேண்டுமானாலும் because that does not fit in 24 code points with a verb; `விளையாடக்கூடிய` in `seo.more` is a little written. A Tamil reader may prefer another order.
- **fil:** "kahit kailan" alone means "any time"; with a negative it means "never", and that does not occur here. `puwedeng` (not `pwedeng`) as the files spell it.
- **sr:** the file is Cyrillic, so these are too (кад год, игре које се могу играти).
- **eu:** `anytime` and `seo.more` use noiznahi (zu-form Jokatu like the file's `play`); a Basque reader may want "nahi duzunean".
- **ka, kk, cy, eu, ta** are the languages with the fewest sources; look at those, then th and fil, then the rest.

**Checks:** `test_beyond` (9), `test_tail` (10), `test_misc` (8), `test_seo` (8): 35 pass, 0 fail, in a copy of `server/portal` with the Mac's files (and `portal/a/` for the tests that read the assets). A scratch page check over the 25 languages (a daily and a not-daily game each): every language page's line and description, every Words kind page's line and description, ends with its own `seo.more`; the add sheet shows its own `f.daily` with no `lang="en"` mark; a not-daily game's page shows its own `anytime`, a daily one shows none. `npm test` itself was not run (no shell on the Mac).
