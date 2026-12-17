/* Play Logicers: the page set (chat Tail, 30 Nov 2026; claude/play-big-29nov.md). Every word a language page, its kind pages, a
   game page (Play, the arrow to its own site, Report's button but not its reasons, "Your game?" with Claim), the add sheet and
   the search sheet show, the 404's "Nothing here.", the foot's About, and the lines search engines read (seo.*, the line under
   the name). A language of wave 4 (src/langtable.js) opens with these in its own words, and every other key falls back to
   English, key by key (words.js). The words chats write only these, in this order: notes/words-tail.md gives each key's place
   and its length. A plural key (streak_n) takes the forms of the language's grammar right after it.
   Its own file, with no import, so scripts/langs.mjs can read it before the words files exist.
   Chat Beyond, 3 Dec 2026 (daily and beyond): f.daily (the add sheet's switch), anytime (a game page that is not daily) and seo.more
   (the line and description's second half where the page has a game that is not daily) join it: 59 keys, English in every file
   until the words chats write them (notes/words-beyond.md).
   Chat Polish, 9 Dec 2026 (claude/play-stay-9dec.md, D2): f.first, the add sheet's line under the link ("Games you can play here
   come first. The others go lower."), joins it after f.link: 60 keys, English in a file until its words are written.
   Chat Hooks, 12 Dec 2026 (claude/play-shape-11dec.md): top (the head of the Top row, after new) and c.comment (the comment field of a
   game's page, after report) join it: 62 keys, English in a file until its words are written.
   Chat Fix, 14 Dec 2026 (claude/play-best-14dec.md): td.today (the Today card's "Today" where Intl has none, after run_done) and back
   (a game's comeback, "{p} come back", after anytime) join it: 64 keys. They are in en.json alone until chats Words A and Words B of that
   doc write them, so a file without them shows English.
   Chat Passport, 17 Dec 2026 (the same doc): passport (the coin in Yours' line and its sheet's title, after streak_n) and learn (the
   Today card's button "I'm learning this", after tomorrow) join it, the same way: 70 keys. */
export const PAGE_SET = ["play_word", "by", "seo.lede", "add", "search", "dice", "f.lang", "close",
  "from_logicers", "more", "new", "top", "mine", "star", "streak_n", "passport", "run", "run_done", "td.today", "tomorrow", "learn", "today_n", "total_n",
  "cat.words", "cat.numbers", "cat.maps", "cat.knowledge", "cat.music", "cat.screen", "cat.sport", "cat.other", "wanted",
  "f.link", "f.first", "f.kind", "f.daily", "f.name", "f.email", "f.optional", "f.send", "f.thanks", "f.e_link", "f.e_here", "f.e_busy",
  "play", "open_site", "anytime", "back", "report", "c.comment", "res.better", "res.today", "res.not", "yours_q", "claim", "nf", "about",
  "seo.daily", "seo.desc", "seo.more", "seo.words_t", "seo.words_d",
  "seo.kind.words", "seo.kind.numbers", "seo.kind.maps", "seo.kind.knowledge", "seo.kind.music", "seo.kind.screen", "seo.kind.sport", "seo.kind.other"];
