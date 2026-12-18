# Words W5d: the page set of smj sma nus bal aii pau (chat W5d, 17 Dec 2026)

From `claude/play-langs-16dec.md` (W5d). Rules: W4 of `claude/play-big-29nov.md`, places and lengths from `notes/words-tail.md`
(70 keys). Only `words/<code>.json` of five of these six changed (nus stays as it was), whole files in PAGE_SET order, flat JSON,
two-space indent, every mark kept. `en.json` and `src/` untouched.

**The short version:** these six languages have almost no native sites to take words from. I wrote a word only where a native source
has it. Every other key stays English, as the rule says ("do not invent"). So these are thin files: bal 14 own words, sma 10,
pau 6, smj 3, aii 1, nus 0.

## What each file holds

| code | language | own words (keys) | plural forms after streak_n | digits | endonym (table) |
|---|---|---|---|---|---|
| bal | Balochi | 14: search f.lang close more new star td.today cat.words cat.other f.name f.email f.send c.comment about | none written (streak_n is English) | 0123 | بلوچی |
| sma | Southern Sami | 10: search f.lang more new star cat.words cat.other f.name f.send about | none written | 0123 | Åarjelsaemien gïele |
| pau | Palauan | 6: search f.lang td.today tomorrow cat.words f.name; the 6 keys the old file lacked are in (passport tomorrow learn res.better res.today res.not) | none (CLDR has none) | 0123 | Tekoi er a Belau |
| smj | Lule Sami | 3: f.lang more new | none written | 0123 | Julevsámegiella |
| aii | Assyrian Neo-Aramaic | 1: f.send | none (CLDR has none) | 0123 (not confirmed) | ܣܘܪܝܬ |
| nus | Nuer | 0: the file is unchanged (the English copy) | none (CLDR has none) | 0123 | Thok Nath |

Plural forms: the table gives smj and sma "one two", bal "one". I wrote none, because `streak_n` is still English in all three and a form
is never taken from English (the page then uses English's own forms). When a native writes `streak_n`, add the forms right after it.
In Southern Sami MediaWiki puts the noun in the singular after a number ("3 biejjie", "2 våhkoe"), which may help: "{n} biejjie" is
"{n} days", but I have no source for "in a row".

All 70 keys are in every file, `td.today`, `tomorrow`, `learn`, `passport`, `back`, `res.*` too. `td.today` is written where I had a
word (bal, pau); it never shows where Intl has the word.

## The "Play" check

Web searches, three groups:
- smj, sma (Norway, Sweden): only compounds, never "Play" alone: SVT Play, TV 2 Play, Tele2 Play, Viaplay.
- bal (Pakistan, Iran): "Play Entertainment" (formerly Play TV), a Pakistani Urdu TV channel of the Business Recorder Group. A small
  channel, not a big local brand like play.pl; "Google Play" is global.
- pau, aii, nus (Palau, Iraq, South Sudan): nothing named "Play" (Palau's operators are PNCC and Palau Telecoms).

"Play" stays in all six. Nothing to tell Khayyam, except the Pakistani channel for Balochi if he wants to be careful there.

## Digits, endonym, right to left

- Digits: Palauan Wordle (wordle.global/pau) and the Nuer game write 0123; Sámi pages and the Balochi MediaWiki messages write 0123.
  The Assyrian game Mamlal shows no numbers, so aii is not confirmed.
- Endonyms: as the table has them. Checked: Julevsámegiella (sametinget.se, the Lule Sami blog), Åarjelsaemien gïele
  (giellaoahppa.se menu), Tekoi er a Belau (the dictionary and wordle.global/pau). Not checked: Thok Nath (the Nuer game calls itself
  "Nuerdle" in English). The table notes Nuer's marks (ɛ̱̈ ɔ̱) would need `html:lang(nus)` in `portal.css`: Q6.
- **Right to left (bal, aii): NOT done.** The head at 320 px with the language button open can only be read on the running site,
  and my words are not deployed. Open `/bal` and `/aii` after the deploy. Only five Balochi lines and one Syriac word are in the head's
  reach, so I expect no surprise, but I did not look.

## Sources (what I could read, what I could not)

Readable from here: raw GitHub (MediaWiki's `languages/i18n/*.json` and extensions), en.wikipedia.org, WebSearch, WebFetch (pages that
need no script), the built-in browser (pages that do). Refused: translatewiki.net, incubator.wikimedia.org, the Sámi parliaments' own
sites from the shell, satni.uit.no, gtweb.uit.no, palaugov.pw, en.wiktionary.org (shell), the Divvun Pontoon API.

- **bal**: MediaWiki `bcc` (Southern Balochi, 1,904 core messages) and its extensions: Vector, Minerva, Echo, Thanks. `bgn` (Western
  Balochi) is another variety (گشتین search, گیشتیر more, نوکین new): not used.
  Words: شۏھاز (search, core), زبان (allmessages-language), بند کنگ (search-close: "close the search"), گݔشتِر (vector-more-actions),
  نۏکݔن (newpage "new page"), سپت کن (tooltip-save), مرۏچی (Echo's "Today"), ایمیل (core), دݔم دئ (emailsend; submit), گپ
  (filehist-comment), بارہ‌ئا (about), دگہ (otherlanguages "in other languages"), لبز (Minerva's "language (word)", and the Labzle seed
  line "find a new word every day"), شمی نام ("شمی" as in "شمی دامین" your domain + نام "name").
- **sma**: MediaWiki core `sma` (97 messages): Ohtsh (search), Gïele, Jienebe (more actions), Orre (newpages "Orre sæjroe"), Man bïjre
  (about), Nomme (name), Seedth (htmlform-submit), Jeatjah ("Jeatjah gïeline", in other languages), "dov" (your: "Dov domeene"),
  spååredh (save: "...ihke pryövoe dov orre CSS åvte spååredh"). Baakoeh: the Giellatekno/Aajege dictionary site's own name
  ("baakoeh.gtdict-02.uit.no", Baakoegærja = dictionary).
- **smj**: MediaWiki has no smj. From Lule Sami texts: "ådå" (new) in "ådå internæhtta báhkog..." on the Lule Sami language conference's
  blog (julevsamegiella.blogspot.com); "ienep" (more) in "báhkolista, sáme bájkkenamá ja ienep" on sametinget.se (the Swedish Sami
  parliament's Lule page); "giella" (language) as in giellabargguj, giellakonsulännta (same page) and the Giellatekno name.
- **pau**: the Palauan dictionary tekinged.com (built on Josephs' New Palauan-English Dictionary), word by word: "tekoi" (word,
  speech, language), "elechang" ("now; just now; today; these days", example "Elechang e ng ongetela el ureor?" = "What day is today?"),
  "klukuk" (tomorrow), "osiik" (v.t. look for, seek), "ngakl" with the 2nd person possessive "ngklem" (your name).
  wordle.global/pau has a Palauan interface, but half of it is English words inside Palauan sentences and its words look machine-made:
  I took no word from it.
- **aii**: Mamlal (mamlal.com) shows only its name ܡܡܠܠ, a keyboard and two key labels: ܫܕܪ (the Enter key) and ܫܘܦ (the delete key).
  Nothing else on the page is text. Nothing else found.
- **nus**: the Nuer game (smg-wordle.co.uk, University of Surrey) has an English interface ("Language", "Letters", "Give up") and shows
  only Nuer example words (cilä, lɔ̱a̱t, luaŋ, lɛ̈ɛ̈m, beel, jiɛn). No word for any key. The file stays the English copy.

## Doubts: what a native should read first, in this order

1. **bal** (14 words): first, the **variety and the letters**. I used the `bcc` wiki's spelling, with ݔ and ۏ (نۏکݔن, شۏھاز, گݔشتِر,
   مرۏچی, دݔم دئ). The seed Labzle writes plainly (شوہاز, نوکیں): a native may want the plainer forms, and some fonts may not draw ݔ (U+0754).
   `close` "بند کنگ" is an infinitive (MediaWiki's "close search"); `star` "سپت کن" and `f.send` "دݔم دئ" are imperatives; `cat.words`
   "لبز" is one word, not a plural; `f.name` "شمی نام" is put together from two attested words; `cat.other` "دگہ".
2. **sma** (10): `star` "Spååredh" is the infinitive from a sentence, not a button seen; `f.name` "Dov nomme" is put together
   ("dov" + "nomme"); `f.send` "Seedth" is MediaWiki's "Submit"; `more` "Jienebe" is the "More actions" tab; `cat.words` "Baakoeh".
3. **pau** (6): `search` "Osiik" is the dictionary's verb ("look for, seek"), not a button I saw; `f.lang` and `cat.words` are both
   "Tekoi" (one word for word and language, as the dictionary has it; the endonym is "Tekoi er a Belau"); `td.today` "Elechang" is the
   dictionary's "now; today" (the longer "Elecha el sils" is 14 letters, the limit is 12); `f.name` "Ngklem" is the word "your name".
4. **smj** (3): "Ådå", "Ienep", "Giella" from the pages above; spelling as there (å, no hyphen).
5. **aii** (1): `f.send` "ܫܕܪ" is a key label on Mamlal that sends the guess. A native may prefer another word for a Send button.

## What stays English, and where Khayyam could get more

Everything not named above: the sentences (`f.first`, `f.thanks`, `f.e_*`, `res.*`, `back`, `streak_n`, `seo.*`, `learn`, `anytime` ...),
and most single words (Close, Top, Passport, Report, Claim ... ). The sources that exist but I could not read from here:
- Lule Sami: the Divvun translation server (divvun-pontoon-vm.norwayeast.cloudapp.azure.com/smj, 268 of 368 strings done) and
  the Giellatekno dictionaries (sátni.org, Neahttadigisánit). A person with a browser can look the 20 or so short words up.
- Southern Sami: the same dictionaries (baakoeh.gtdict-02.uit.no, sanit.oahpa.no).
- Palauan: tekinged.com has an English→Palauan search (needs a person; the page answers only to Palauan headwords by URL).
- Assyrian: a native reader or an Assyrian institution's site. None found with a Sureth interface.
- Nuer: the SMG databases (Surrey), or a native reader.

The cleanest next step is one native reader per language: send them the English page set (70 short lines) and take what they write,
rather than more searching.
