# Words B, 22 December 2026 (claude/play-best-14dec.md)

## What changed
- 268 keys added to 61 of my 96 files. No other key or value changed.
- 36 translated files got sentences; 25 files still in English got only "tomorrow" and/or "passport".

## Sources
- today, tomorrow: Unicode CLDR 49 where it has the language (lg, rn, wo "today" follow the file's own
  wording; mai "tomorrow" is shortened); kw tomorrow from English Wiktionary (a-vorow).
- passport: Wikipedia article titles; CLDR's passport-control emoji label; rn from the Burundi passport cover
  (Igitabu c'inzira, EU PRADO register); pap from an IND form in Papiamentu; ku from Rudaw (Kurmanji).
- From my own knowledge, no source checked: passport in mr mt nan nds pam sah; today or tomorrow where
  CLDR lacks the language (nap nds oc oj pam pap sco and others).
- The sentences (learn, back, res.better, res.not) are mine, built on each file's own wording and vocabulary.
  No source shows these exact lines, so treat them as unreviewed by a native.

## Left out on purpose (English shows)
- oj: all but td.today, tomorrow. pam: learn, back, res.better. rn, wo: res.better. sco: back, passport.
- passport also: kw, lg, nap, sa (no source seen).
- kn ml mr te: td.today (not on F3's list).

## Still English for all seven keys, no source seen
ilo iu jam kbd kg kv mdf mh min myv na nah nv ny pms sm srn st szl tpi ty udm vro wa war xal yua
bcj com git ik kld mzs pqm str (their English "td.today" and "back" are unchanged)

## Unsure
- kab passport "Imsineg" (article title only; may be a little-known new word).
- la passport "Syngraphus". kl passport "Pas". mai tomorrow "काल्हि" (cut from CLDR's phrase).
- pa and sd "learn" use the masculine form.
- kn and te "learn" drop "I" to fit 26 characters (the verb shows who).

## A native should read first
lg, wo, rn, pam, kw, nan, nap, sah: all the sentences, and res.not most of all.

## Check
npm test on a copy of the folder: 484 tests, 480 pass, 2 skipped, 2 fail (test_q6 5 and 6). Those two read
website pages that were not copied, and failed the same way before the change. Run npm test on the Mac.
