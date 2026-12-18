/* Play Logicers: the languages beyond the first 51, one row each (chat Tail, 30 Nov 2026; claude/play-big-29nov.md, phase 1).
   langs.js reads this table into its rows (group "wave4"); scripts/langs.mjs makes each row's words file (an English copy of the
   page set, words.js PAGE_SET) and its import line in src/words.js; scripts/glyphs.py draws the names Geologica holds. So adding a
   language is one row here, then:   node scripts/langs.mjs && python3 scripts/glyphs.py
   A row opens nothing: a language opens at its first listed game (db.js OPEN_AT; 30 Nov 2026: one game is enough).

   The columns, separated by | :
     code      BCP 47 as CLDR and Wikipedia use it (only in addresses, never shown); Wikipedia's own code where it differs is in
               a note at the end of the row's group (zh-min-nan is nan, zh-yue is yue, als is gsw, fiu-vro is vro, bh is bho)
     endonym   the language's own name as its speakers write it: the name Wikipedia gives its own edition (MediaWiki's language
               names), capitalised as a name where the script has capitals (Íslenska); where there is no edition, CLDR's.
               One script: Uzbek and Kurmanji in Latin, Tatar and Mongolian in Cyrillic, Uyghur in Arabic, Inuktitut in
               syllabics, Cantonese in traditional characters, Wu in simplified, Hokkien and Hakka as their editions (Latin)
     english   its English name, only for the English copy of its words (the copy's lines say "Daily games in Icelandic")
     script    ISO 15924. Geologica draws Latn, Cyrl and Grek (portal/a/fonts, src/glyphs.js); every other script is drawn by
               the visitor's own fonts, as Thai and Chinese are
     dir       ltr | rtl (the Arabic, Hebrew, Thaana and Syriac scripts)
     digits    the numbering system every number on its pages is written in (CLDR's default for the language; where CLDR has
               none, the main language of the country it is spoken in): latn 0123, deva ०१२३, beng ০১২৩, mymr ၀၁၂၃, arab ٠١٢٣,
               arabext ۰۱۲۳, tibt ༠༡༢༣, khmr ០១២៣ (Khmer: big Khmer sites write their own digits). Its words chat checks it
     plural    the CLDR plural categories beyond "other", in CLDR's order ("one two few many"); "other" where the grammar has
               only that; "-" where CLDR has no plural rules for the language (then every form is the plain key, and no
               Intl.PluralRules is ever asked for it: a browser would answer with its own language's rules)
     numbers   "-": numbers are formatted in the language's own locale; else the locale that writes them where CLDR has no
               numbers for the language (Kalmyk ru, Ilokano fil, Haitian Creole fr...). Chat Q4, 30 Nov 2026: also where the digits
               are not 0123 and the Worker's runtime lacks the language: workerd's ICU is smaller than Node's, and for a locale it
               lacks it writes 0123 the American way (Play नेपाली showed "#93 · जम्मा 1"). There the row names a locale workerd
               has that writes 1234567 exactly as the language's own CLDR locale does (ne sa dz hi, as bn, ps fa, ckb ar, bho my en,
               km vi; test/test_q4.mjs). A date on a claimed game's numbers then takes that locale's month names
     play      the first word of the page's name: "Play" (the words chat checks once that "Play" alone is no big local brand,
               plan 2.2) */
export const TABLE = `
# group 1: likely to have games
is  | Íslenska          | Icelandic          | Latn | ltr | latn    | one              | -     | Play
fo  | Føroyskt          | Faroese            | Latn | ltr | latn    | one              | -     | Play
ga  | Gaeilge           | Irish              | Latn | ltr | latn    | one two few many | -     | Play
gd  | Gàidhlig          | Scottish Gaelic    | Latn | ltr | latn    | one two few      | -     | Play
br  | Brezhoneg         | Breton             | Latn | ltr | latn    | one two few many | -     | Play
oc  | Occitan           | Occitan            | Latn | ltr | latn    | -                | -     | Play
lb  | Lëtzebuergesch    | Luxembourgish      | Latn | ltr | latn    | one              | -     | Play
fy  | Frysk             | Frisian            | Latn | ltr | latn    | one              | -     | Play
af  | Afrikaans         | Afrikaans          | Latn | ltr | latn    | one              | -     | Play
sq  | Shqip             | Albanian           | Latn | ltr | latn    | one              | -     | Play
mk  | Македонски        | Macedonian         | Cyrl | ltr | latn    | one              | -     | Play
bs  | Bosanski          | Bosnian            | Latn | ltr | latn    | one few          | -     | Play
mt  | Malti             | Maltese            | Latn | ltr | latn    | one two few many | -     | Play
be  | Беларуская        | Belarusian         | Cyrl | ltr | latn    | one few many     | -     | Play
hy  | Հայերեն           | Armenian           | Armn | ltr | latn    | one              | -     | Play
la  | Latina            | Latin              | Latn | ltr | latn    | -                | it    | Play
eo  | Esperanto         | Esperanto          | Latn | ltr | latn    | one              | -     | Play
yi  | ייִדיש             | Yiddish            | Hebr | rtl | latn    | one              | -     | Play
mn  | Монгол            | Mongolian          | Cyrl | ltr | latn    | one              | -     | Play
uz  | Oʻzbekcha         | Uzbek              | Latn | ltr | latn    | one              | -     | Play
ky  | Кыргызча          | Kyrgyz             | Cyrl | ltr | latn    | one              | -     | Play
tg  | Тоҷикӣ            | Tajik              | Cyrl | ltr | latn    | -                | -     | Play
tk  | Türkmençe         | Turkmen            | Latn | ltr | latn    | one              | -     | Play
ug  | ئۇيغۇرچە          | Uyghur             | Arab | rtl | latn    | one              | -     | Play
ps  | پښتو              | Pashto             | Arab | rtl | arabext | one              | fa    | Play
ku  | Kurdî             | Kurdish            | Latn | ltr | latn    | one              | -     | Play
ckb | کوردی             | Sorani Kurdish     | Arab | rtl | arab    | one              | ar    | Play
sd  | سنڌي              | Sindhi             | Arab | rtl | latn    | one              | -     | Play
ne  | नेपाली             | Nepali             | Deva | ltr | deva    | one              | hi    | Play
si  | සිංහල             | Sinhala            | Sinh | ltr | latn    | one              | -     | Play
mr  | मराठी              | Marathi            | Deva | ltr | deva    | one              | -     | Play
gu  | ગુજરાતી            | Gujarati           | Gujr | ltr | latn    | one              | -     | Play
pa  | ਪੰਜਾਬੀ             | Punjabi            | Guru | ltr | latn    | one              | -     | Play
te  | తెలుగు             | Telugu             | Telu | ltr | latn    | one              | -     | Play
kn  | ಕನ್ನಡ              | Kannada            | Knda | ltr | latn    | one              | -     | Play
ml  | മലയാളം            | Malayalam          | Mlym | ltr | latn    | one              | -     | Play
or  | ଓଡ଼ିଆ              | Odia               | Orya | ltr | latn    | one              | -     | Play
as  | অসমীয়া            | Assamese           | Beng | ltr | beng    | one              | bn    | Play
my  | မြန်မာဘာသာ         | Burmese            | Mymr | ltr | mymr    | other            | en    | Play
km  | ភាសាខ្មែរ           | Khmer              | Khmr | ltr | khmr    | other            | vi    | Play
lo  | ລາວ               | Lao                | Laoo | ltr | latn    | other            | -     | Play
bo  | བོད་ཡིག            | Tibetan            | Tibt | ltr | latn    | other            | -     | Play
jv  | Jawa              | Javanese           | Latn | ltr | latn    | other            | -     | Play
su  | Sunda             | Sundanese          | Latn | ltr | latn    | other            | -     | Play
ceb | Cebuano           | Cebuano            | Latn | ltr | latn    | one              | -     | Play
am  | አማርኛ              | Amharic            | Ethi | ltr | latn    | one              | -     | Play
ti  | ትግርኛ              | Tigrinya           | Ethi | ltr | latn    | one              | -     | Play
so  | Soomaaliga        | Somali             | Latn | ltr | latn    | one              | -     | Play
ha  | Hausa             | Hausa              | Latn | ltr | latn    | one              | -     | Play
yo  | Yorùbá            | Yoruba             | Latn | ltr | latn    | other            | -     | Play
ig  | Igbo              | Igbo               | Latn | ltr | latn    | other            | -     | Play
zu  | isiZulu           | Zulu               | Latn | ltr | latn    | one              | -     | Play
xh  | isiXhosa          | Xhosa              | Latn | ltr | latn    | one              | -     | Play
# group 2: regional and smaller (Wikipedia's codes: als for gsw, fiu-vro for vro, bh for bho)
ast | Asturianu         | Asturian           | Latn | ltr | latn    | one              | -     | Play
an  | Aragonés          | Aragonese          | Latn | ltr | latn    | one              | es    | Play
scn | Sicilianu         | Sicilian           | Latn | ltr | latn    | one many         | -     | Play
nap | Napulitano        | Neapolitan         | Latn | ltr | latn    | -                | it    | Play
vec | Vèneto            | Venetian           | Latn | ltr | latn    | one many         | -     | Play
pms | Piemontèis        | Piedmontese        | Latn | ltr | latn    | -                | -     | Play
lmo | Lombard           | Lombard            | Latn | ltr | latn    | -                | -     | Play
fur | Furlan            | Friulian           | Latn | ltr | latn    | one              | -     | Play
sc  | Sardu             | Sardinian          | Latn | ltr | latn    | one              | -     | Play
co  | Corsu             | Corsican           | Latn | ltr | latn    | -                | fr    | Play
gsw | Alemannisch       | Alemannic          | Latn | ltr | latn    | one              | -     | Play
nds | Plattdüütsch      | Low German         | Latn | ltr | latn    | -                | -     | Play
bar | Boarisch          | Bavarian           | Latn | ltr | latn    | -                | de    | Play
szl | Ślůnski           | Silesian           | Latn | ltr | latn    | -                | -     | Play
csb | Kaszëbsczi        | Kashubian          | Latn | ltr | latn    | -                | pl    | Play
hsb | Hornjoserbsce     | Upper Sorbian      | Latn | ltr | latn    | one two few      | -     | Play
wa  | Walon             | Walloon            | Latn | ltr | latn    | one              | fr    | Play
gv  | Gaelg             | Manx               | Latn | ltr | latn    | one two few many | -     | Play
kw  | Kernowek          | Cornish            | Latn | ltr | latn    | zero one two few many | - | Play
sco | Scots             | Scots              | Latn | ltr | latn    | -                | en    | Play
rm  | Rumantsch         | Romansh            | Latn | ltr | latn    | one              | -     | Play
se  | Davvisámegiella   | Northern Sami      | Latn | ltr | latn    | one two          | -     | Play
kl  | Kalaallisut       | Greenlandic        | Latn | ltr | latn    | one              | -     | Play
tt  | Татарча           | Tatar              | Cyrl | ltr | latn    | -                | -     | Play
ba  | Башҡортса         | Bashkir            | Cyrl | ltr | latn    | -                | -     | Play
cv  | Чӑвашла           | Chuvash            | Cyrl | ltr | latn    | zero one         | -     | Play
ce  | Нохчийн           | Chechen            | Cyrl | ltr | latn    | one              | -     | Play
os  | Ирон              | Ossetian           | Cyrl | ltr | latn    | one              | -     | Play
ab  | Аԥсшәа            | Abkhaz             | Cyrl | ltr | latn    | -                | ru    | Play
sah | Саха тыла         | Yakut              | Cyrl | ltr | latn    | other            | -     | Play
av  | Авар              | Avar               | Cyrl | ltr | latn    | -                | ru    | Play
kbd | Адыгэбзэ          | Kabardian          | Cyrl | ltr | latn    | -                | ru    | Play
xal | Хальмг            | Kalmyk             | Cyrl | ltr | latn    | -                | ru    | Play
bua | Буряад            | Buryat             | Cyrl | ltr | latn    | -                | -     | Play
mdf | Мокшень           | Moksha             | Cyrl | ltr | latn    | -                | ru    | Play
myv | Эрзянь            | Erzya              | Cyrl | ltr | latn    | -                | ru    | Play
udm | Удмурт            | Udmurt             | Cyrl | ltr | latn    | -                | ru    | Play
kv  | Коми              | Komi               | Cyrl | ltr | latn    | -                | ru    | Play
vro | Võro              | Võro               | Latn | ltr | latn    | -                | et    | Play
mai | मैथिली             | Maithili           | Deva | ltr | latn    | -                | -     | Play
bho | भोजपुरी            | Bhojpuri           | Deva | ltr | deva    | one              | en    | Play
sa  | संस्कृतम्            | Sanskrit           | Deva | ltr | deva    | -                | hi    | Play
dv  | ދިވެހިބަސް          | Dhivehi            | Thaa | rtl | latn    | one              | en    | Play
dz  | ཇོང་ཁ             | Dzongkha           | Tibt | ltr | tibt    | other            | hi    | Play
ilo | Ilokano           | Ilocano            | Latn | ltr | latn    | -                | fil   | Play
hil | Ilonggo           | Hiligaynon         | Latn | ltr | latn    | -                | fil   | Play
war | Winaray           | Waray              | Latn | ltr | latn    | -                | fil   | Play
bcl | Bikol Central     | Central Bikol      | Latn | ltr | latn    | -                | fil   | Play
pam | Kapampangan       | Kapampangan        | Latn | ltr | latn    | -                | fil   | Play
min | Minangkabau       | Minangkabau        | Latn | ltr | latn    | -                | id    | Play
ace | Acèh              | Acehnese           | Latn | ltr | latn    | -                | id    | Play
ban | Basa Bali         | Balinese           | Latn | ltr | latn    | -                | id    | Play
bug | Basa Ugi          | Buginese           | Latn | ltr | latn    | -                | id    | Play
# group 3: Africa, the Americas, the Pacific (Wikipedia's codes: zh-yue for yue, zh-min-nan for nan)
om  | Oromoo            | Oromo              | Latn | ltr | latn    | one              | -     | Play
st  | Sesotho           | Sesotho            | Latn | ltr | latn    | one              | -     | Play
tn  | Setswana          | Setswana           | Latn | ltr | latn    | one              | -     | Play
sn  | chiShona          | Shona              | Latn | ltr | latn    | one              | -     | Play
ny  | Chi-Chewa         | Chichewa           | Latn | ltr | latn    | one              | en    | Play
rw  | Ikinyarwanda      | Kinyarwanda        | Latn | ltr | latn    | -                | -     | Play
rn  | Ikirundi          | Kirundi            | Latn | ltr | latn    | -                | -     | Play
lg  | Luganda           | Luganda            | Latn | ltr | latn    | one              | -     | Play
mg  | Malagasy          | Malagasy           | Latn | ltr | latn    | one              | -     | Play
wo  | Wolof             | Wolof              | Latn | ltr | latn    | other            | -     | Play
ff  | Fulfulde          | Fula               | Latn | ltr | latn    | one              | -     | Play
bm  | Bamanankan        | Bambara            | Latn | ltr | latn    | other            | -     | Play
ee  | Eʋegbe            | Ewe                | Latn | ltr | latn    | one              | -     | Play
ak  | Akan              | Akan               | Latn | ltr | latn    | one              | -     | Play
kg  | Kongo             | Kongo              | Latn | ltr | latn    | -                | fr    | Play
ln  | Lingála           | Lingala            | Latn | ltr | latn    | one              | -     | Play
arz | مصرى              | Egyptian Arabic    | Arab | rtl | arab    | -                | ar    | Play
kab | Taqbaylit         | Kabyle             | Latn | ltr | latn    | one              | -     | Play
tzm | Tamaziɣt n laṭlaṣ | Tamazight          | Latn | ltr | latn    | one              | -     | Play
ht  | Kreyòl ayisyen    | Haitian Creole     | Latn | ltr | latn    | -                | fr    | Play
qu  | Runa Simi         | Quechua            | Latn | ltr | latn    | -                | -     | Play
ay  | Aymar aru         | Aymara             | Latn | ltr | latn    | -                | es    | Play
gn  | Avañe'ẽ           | Guarani            | Latn | ltr | latn    | -                | es    | Play
nah | Nāhuatl           | Nahuatl            | Latn | ltr | latn    | one              | es-MX | Play
yua | Maaya t’aan       | Yucatec Maya       | Latn | ltr | latn    | -                | es-MX | Play
nv  | Diné bizaad       | Navajo             | Latn | ltr | latn    | -                | en    | Play
iu  | ᐃᓄᒃᑎᑐᑦ            | Inuktitut          | Cans | ltr | latn    | one two          | en-CA | Play
cr  | Nēhiyawēwin       | Cree               | Latn | ltr | latn    | -                | en-CA | Play
oj  | Ojibwemowin       | Ojibwe             | Latn | ltr | latn    | -                | en-CA | Play
chr | ᏣᎳᎩ               | Cherokee           | Cher | ltr | latn    | one              | -     | Play
pap | Papiamentu        | Papiamento         | Latn | ltr | latn    | one              | nl    | Play
jam | Patois            | Jamaican Patois    | Latn | ltr | latn    | -                | en    | Play
srn | Sranantongo       | Sranan Tongo       | Latn | ltr | latn    | -                | nl    | Play
mi  | Māori             | Māori              | Latn | ltr | latn    | -                | -     | Play
haw | Hawaiʻi           | Hawaiian           | Latn | ltr | latn    | one              | -     | Play
sm  | Gagana Samoa      | Samoan             | Latn | ltr | latn    | -                | en    | Play
to  | Lea faka-Tonga    | Tongan             | Latn | ltr | latn    | other            | -     | Play
fj  | Na Vosa Vakaviti  | Fijian             | Latn | ltr | latn    | -                | en    | Play
ty  | Reo Tahiti        | Tahitian           | Latn | ltr | latn    | -                | fr    | Play
ch  | Chamoru           | Chamorro           | Latn | ltr | latn    | -                | en    | Play
tpi | Tok Pisin         | Tok Pisin          | Latn | ltr | latn    | other            | en    | Play
bi  | Bislama           | Bislama            | Latn | ltr | latn    | -                | en    | Play
mh  | Kajin Majōl       | Marshallese        | Latn | ltr | latn    | -                | en    | Play
na  | Dorerin Naoero    | Nauruan            | Latn | ltr | latn    | -                | en    | Play
yue | 粵語               | Cantonese          | Hant | ltr | latn    | other            | -     | Play
nan | Bân-lâm-gú        | Hokkien            | Latn | ltr | latn    | -                | zh-Hant | Play
hak | Hak-kâ-ngî        | Hakka              | Latn | ltr | latn    | -                | zh-Hant | Play
wuu | 吴语               | Wu Chinese         | Hans | ltr | latn    | -                | zh-Hans | Play
# added for the games chats: Punjabi in Shahmukhi (Pakistan), beside pa in Gurmukhi
pnb | پنجابی            | Shahmukhi Punjabi  | Arab | rtl | latn    | -                | ur    | Play
# added by chat R, 16 Dec 2026 (claude/play-langs-16dec.md): languages beyond the 206 that the hunt H1-H4 found a game in
# with a Wikipedia edition, its own name as there (Latgalian latgaļu; toki pona and la .lojban. are never written with capitals)
ik  | Iñupiatun         | Iñupiaq            | Latn | ltr | latn    | -                | en    | Play
ia  | Interlingua       | Interlingua        | Latn | ltr | latn    | one              | -     | Play
ie  | Interlingue       | Interlingue        | Latn | ltr | latn    | one              | -     | Play
ltg | Latgaļu           | Latgalian          | Latn | ltr | latn    | -                | lv    | Play
mhr | Олык марий        | Meadow Mari        | Cyrl | ltr | latn    | -                | ru    | Play
tok | toki pona         | Toki Pona          | Latn | ltr | latn    | -                | en    | Play
jbo | la .lojban.       | Lojban             | Latn | ltr | latn    | other            | en    | Play
# with an ISO 639-3 code and speakers or writers, no Wikipedia edition: its name as its own people write it (the note under the table)
pau | Tekoi er a Belau  | Palauan            | Latn | ltr | latn    | -                | en    | Play
com | Nʉmʉ Tekwapʉ̱      | Comanche           | Latn | ltr | latn    | -                | en    | Play
git | Gitsenimx̱         | Gitxsan            | Latn | ltr | latn    | -                | en-CA | Play
str | SENĆOŦEN          | SENĆOŦEN (Saanich) | Latn | ltr | latn    | -                | en-CA | Play
pqm | Wolastoqey        | Wolastoqey (Maliseet) | Latn | ltr | latn | -                | en-CA | Play
kld | Gamilaraay        | Gamilaraay         | Latn | ltr | latn    | -                | en-AU | Play
bcj | Bardi             | Bardi              | Latn | ltr | latn    | -                | en-AU | Play
mzs | Patuá             | Macanese Patois    | Latn | ltr | latn    | -                | pt    | Play
grc | Ἀρχαία ἑλληνική   | Ancient Greek      | Grek | ltr | latn    | -                | el    | Play
# added by chat R2, 17 Dec 2026 (the same doc): 23 more that the hunt H5 found a game in. With a Wikipedia edition, its own name as there
crh | Qırımtatarca      | Crimean Tatar      | Latn | ltr | latn    | -                | uk    | Play
gom | Konknni           | Konkani            | Latn | ltr | latn    | one              | -     | Play
ks  | کٲشُر             | Kashmiri           | Arab | rtl | arabext | one              | ur    | Play
pdc | Deitsch           | Pennsylvania Dutch | Latn | ltr | latn    | -                | en    | Play
# with an ISO 639-3 code and speakers or writers, no Wikipedia edition: CLDR's name, or as its own people write it (the note under the table)
bal | بلوچی             | Balochi            | Arab | rtl | latn    | one              | ur    | Play
aii | ܣܘܪܝܬ             | Assyrian Neo-Aramaic | Syrc | rtl | latn    | -                | ar    | Play
smj | Julevsámegiella   | Lule Sami          | Latn | ltr | latn    | one two          | sv    | Play
sma | Åarjelsaemien gïele | Southern Sami      | Latn | ltr | latn    | one two          | no    | Play
sje | Bidumsámegiella   | Pite Sami          | Latn | ltr | latn    | -                | sv    | Play
izh | Ižoran keeli      | Ingrian            | Latn | ltr | latn    | -                | ru    | Play
aqc | Аршаттен чӀат     | Archi              | Cyrl | ltr | latn    | -                | ru    | Play
nus | Thok Nath         | Nuer               | Latn | ltr | latn    | -                | -     | Play
pyu | Pinuyumayan       | Puyuma             | Latn | ltr | latn    | -                | zh-Hant | Play
nkr | Nukuoro           | Nukuoro            | Latn | ltr | latn    | -                | en    | Play
ess | Akuzipik          | Siberian Yupik     | Latn | ltr | latn    | -                | en    | Play
mic | Mi’gmaq           | Mi'kmaq            | Latn | ltr | latn    | -                | en-CA | Play
crg | Michif            | Michif             | Latn | ltr | latn    | -                | en-CA | Play
kut | Ktunaxa           | Ktunaxa (Kutenai)  | Latn | ltr | latn    | -                | en-CA | Play
dih | Iipay Aa          | Kumeyaay           | Latn | ltr | latn    | -                | en    | Play
akz | Albaamo innaaɬiilka | Alabama (Albaamo)  | Latn | ltr | latn    | -                | en    | Play
mxp | Ayuujk            | Mixe               | Latn | ltr | latn    | -                | es-MX | Play
zku | Kaurna Warra      | Kaurna             | Latn | ltr | latn    | -                | en-AU | Play
mpj | Martu Wangka      | Martu Wangka       | Latn | ltr | latn    | -                | en-AU | Play
`;
/* Chat R's nine names with no Wikipedia edition, where each comes from (16 Dec 2026): pau the game's own page and Wikipedia's "a tekoi
   er a Belau", without the article a name stands without; com the Comanche Language and Cultural Preservation Committee's dictionary
   (an underline is a voiceless vowel: U+0331); git the First Peoples' Cultural Council's list of B.C. languages (2025) and FirstVoices;
   str the W̱SÁNEĆ spelling, always in capitals (ISO's str is Straits Salish); pqm the game's and its makers' word (ISO's pqm is
   Maliseet-Passamaquoddy); kld, bcj and mzs the games' own pages; grc MediaWiki's name for it, as a name on its own writes its accent.
   Four of the sixteen are auxiliary languages (ia ie tok jbo), as Esperanto is, and one is classical (grc), as Latin and Sanskrit are;
   a fictional one (Klingon, Quenya...) has no row. Plural: ie has rules in CLDR since 48 (a Node with ICU 78); tok's numbers are written as
   English ones, for CLDR's own pattern groups by two digits (12 34), which nobody here expects. */
/* Chat R2's 23 names (17 Dec 2026): crh, ks and pdc as MediaWiki names their editions; gom in Roman letters, as its game and its players
   write it ("Konknni", CLDR's kok-Latn; the edition writes both scripts); smj, sma and nus as CLDR; sje as MediaWiki. The rest as its own
   people write it: bal as its game spells it (CLDR writes بلۆچی), aii the game's language (ISO's name is Assyrian
   Neo-Aramaic), izh Wikipedia's and Omniglot's ižoran keeli, aqc Wikipedia's аршаттен чӏат with the big palochka Ӏ, as Chechen and Avar
   type it, pyu the language's and the people's own word, ess and crg and nkr and kut the games' own pages, mic the Listuguj spelling, as
   its game (Mi'kmaq elsewhere), dih as the Iipay Nation writes it (dictionaries put an apostrophe, a glottal stop, before it), akz the
   Alabama dictionary's, mxp the word-book of Tlahuitoltepec the game takes its words from, zku Kaurna Warra Pintyanthi's, mpj its game's
   "About": the hunt had filed it as Wangkatha with Wajarri's code (wbv). Plains Cree (crk) has no row: its game is on cr, whose name is the
   Plains Cree one. Numbers: ks takes Urdu's locale, not Persian's, whose dates are in the Iranian calendar. */

/* the rows of the table, as langs.js keeps them */
export function parseTable(text) {
  const rows = [];
  for (const raw of String(text).split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const f = line.split("|").map((x) => x.trim());
    if (f.length !== 9) throw new Error("langtable: 9 columns, not " + f.length + ": " + line);
    const [code, endonym, english, script, dir, digits, plural, numbers, play] = f;
    rows.push({ code, endonym: endonym.normalize("NFC"), english, script, dir, digits, plural, numbers, play });
  }
  return rows;
}
export const ROWS = parseTable(TABLE);
