/* Play Logicers: which game pages Google may show (30 Dec 2026; Khayyam's yes of 29 Dec; claude/search-console-4dec.md, "29 Dec: why").
   A page goes to Google when it has something of its own: a text on how the game plays (games.how, src/how.js). The pages in KEEP are in
   too: people found them on Google (three clicks or more from 20 Nov to 22 Dec 2026, or one since the fall of 23 Dec); each gets a text.
   Every other game page stays on Play as it is and tells Google alone "noindex, follow" (the other search engines may show it). Write a
   page's text and it is in again by itself. Google must read a page to see this, so until OUT_UNTIL the pages that went out stay in the
   sitemap with the day of the change; never close them in robots.txt. */
export const OUT_DAY = "2026-12-30", OUT_UNTIL = Date.UTC(2027, 1, 15);
const KEEP = {
  en: "100-guesses 9daily alchemdle all-ten amountle anatomle anatomy-ace-rare-find anything-grid arkdle atlasgenie aura-clue balatrodle ball-recall bell-dash "
    + "betweenle betwixtle binding-of-isaacdle birdzillion blackcloverdle bleachdle blipsong bloonsdle boomdle borderlandsdle boreen brawlstarsdle "
    + "breakingbaddle build-a-hooper canoedle capybaropolis cardle-f1-quiz chainle chartered choicer-voicer-game clue-glue clueffy collapse "
    + "college-football-ball-knowledge-dive colorle cosmillion costcodle crowdict curryillion cyberpunkdle daily-9 daily-delta daily-gogen daily-grapple "
    + "daily-holes daily-orbs daily-question-magnitudle daily-red-pokemon daily-salami daily360 dailymetro dartle dashllion deadlockdle deadlockle deep-cut "
    + "deep-dish-game deepcut-duel dejahue deltarune-wordle-ohmydle derby-draft dokle dragonballdle draped dsmdle echomost eldendle enginillion eradle "
    + "eraguessr eruptle even-distance everyclue f1dle factmap farflung-unlimited farhike fascinoma fgodle filmlink fish-rngdle flagcognito flagments "
    + "flagtective floored fnaf-wordle-ohmydle football-bingo football-bingo-renderfoot football-krillion footbillion footbillion-2 formudle fortillion "
    + "fortnitedle fusele futbolle-football-wordle futbolle-who-s-that gbf-artle genshillion geocrumble geodecide geodrop geography-krillion geomoment "
    + "georankle georiddle georoute geosize geoslice good-rngdle guess-the-size harry-potter-guess-who headcount headle herdict hertzle hexalexagons hopdown "
    + "hundo hungerillion item-of-the-day-minepuzzle jinxed jinxed-game jjkdle jjsdle jojodle kabloom kamiquiz kegillion krawlion krillion krillion-2 "
    + "krillion-lab-deep-dive krillion-practice krillion-ufc krillion-unlimited krillocity lapdle leconnections letter-loaf letterpeak lexisnack linklit "
    + "longshot-game loopdle mapdle medical-krillion meowdoku meshle metal-gear-dle metro-maneuver middle-word-game minecraft-krillion minecraftle "
    + "minellion mini-mahj minigolfle minute-cryptic moondle morsemallow movidle munillion murdle name-a-hundred nba-connections-unlimited nba-krillion "
    + "neograms nfl-connections-unlimited nfl-krillion nichenaut noillirk oboe-games odd-answer one-piece-episode-guesser overflow-bible paddockdle "
    + "paint-swirl-game peakle per-diem perceptle petguessr picklellionaire pinfact planthia playkrillion poconnections pokemon-krillion pokesurvivor poople "
    + "poople-2 pour-mayhex pourly predictle progression pubg-wordle-ohmydle puffer-party pushdle pyralinks r6dle rally52 range-squeeze rapodile "
    + "rare-answer-flight rarebull rareguess-daily rarest-answer rentguessr residentevildle reverse-word-game rngdle roam-knight robloxdle routes rwgdle "
    + "salarydle scrandle seedle-minecraft-seed shapdle showdle silksongdle simpsonsdle six-clues-gameosaic size-it-up-magnitudle "
    + "size-it-up-pop-culture-magnitudle sizele slopdle smashdle sobosuba soccer-wordle-ohmydle songdle songspot soulsborndle spacedle spaceillion spamle-game "
    + "sparkle spongedle sports-krillion squillion star-wars-guessr statle streetfighterdle streetseekr survival-mode-magnitudle swervle taranche tarkovdle "
    + "tenaball the-battle-cats-catdle think-rarer tierdle timeline-quiz totally-normal-chess trendle trivia-gauntlet-mind-loft trivmount truth-sweeper tubele "
    + "twixtle two-minute-drill ultrakidle umadle uncommon-trivia unkrillion valodle variant vct-krillion vocaloidle vocalstim weigh-it-up-magnitudle "
    + "where-s-that-logo wiki-race wikirng wonderhop wordle-bts wormillion ygodle zebra zelda-heardle zeldadle zeldle zonday",
  af: "obsessie",
  az: "wordle-az wordle-azerbaycan-dilinde",
  ca: "amagamots",
  da: "nordle",
  de: "giga-wortquiz krillion-auf-deutsch t-online-wortquiz wonderhop wordle-deutsch wortwabe",
  es: "dailygeo-capitales kontra-geosplit la-colmena ln-palabra-oculta ln-panal-de-letras songtrivia",
  fo: "d-fo",
  fr: "wordle-en-francais",
  is: "ordill ordla ordla-us",
  it: "futbolle-griglia-calcio wonderhop",
  ja: "motemen-github",
  mk: "zborle",
  nl: "max-woordwiel strands-nederlands",
  pl: "citygrid fraziak przestawiak temaciak",
  pt: "quick-break-from-to",
  ru: "grid gridsport songless",
  so: "somali-wordle",
  tr: "football-bingo futbol-wordle futbolle-kariyer-yolu futbolle-nadir-cevap",
};
export const KEEP_SET = new Set(Object.entries(KEEP).flatMap(([l, s]) => s.split(" ").map((x) => l + "/" + x)));
export const KEEP_N = KEEP_SET.size;
/* g: a listed game's row (lang, slug, how) */
export const onGoogle = (g) => !!(g && (g.how || KEEP_SET.has(g.lang + "/" + g.slug)));
export const NO_GOOGLE = "noindex, follow";
