# Daily and beyond: three new words (chat Beyond, 3 Dec 2026)

For the words chats **Wa and Wb** (Sonnet 5.5, high; `claude/play-big-29nov.md`, Beyond 6). Play now lists daily games first and,
with them, free games of the same pattern to play any time (one short round, in the browser, no sign-up). Three keys came in for
it. They are in **every** words file now, in English, right after the key named below, so a page works before its words chat:

- **Wa:** es pt fr de it tr ru pl nl ja ko uk cs ro hu sv no da fi el ca az id vi he
- **Wb:** ar fa th zh-hans zh-hant hr sr bg sk sl lt lv et eu gl cy ms fil hi bn ur ta sw kk ka

(`en` is the English itself.) The languages of wave 4 (the 155 rows of `src/langtable.js`) keep the English until a words chat
writes their page set; nothing English is ever tacked onto a line of theirs (below).

Change **only these three values** in each of your files, nothing else: same keys, same order, two-space indent, a newline at the
end, every other value byte for byte as it is. Then `npm test` (`test/test_beyond.mjs` 9, `test_tail` 2, `test_misc`).

## The keys

"Place" says where the word shows. "At most" is in characters (letters as a reader counts them).

| key | place | at most | what it must tell |
|---|---|---|---|
| f.daily | the add sheet ("Add a game"): the label of one switch, under the eight kinds, on by default. Off, the game is sent as one to play any time | 30 | "New puzzle every day": the game gives a new puzzle (round, word, question) each day. A label, not a sentence: no full stop. Short; a maker reads it once |
| anytime | a game's page, under its one line, in small grey type, **only** for a game that is not daily | 24 | "Play any time": this game has no puzzle of the day, you can play it whenever you like. An invitation, never a complaint: **not** the report's "Not daily" (`r.notdaily`). Informal you where the verb needs a person |
| seo.more | added after the line under the name (`seo.lede`), the page's description for Google (`seo.desc`), a kind page's line (`seo.kind.<kind>`) and the Words page's description (`seo.words_d`), **only** where that page has a game that is not daily | 60 | "Plus games to play any time.": one short sentence that reads right after any of those four lines. Ends with the language's own full stop; no mark (`{lang}`, `{n}`), no "Wordle", no language name |

## How the server uses them

- `f.daily` and `anytime`: a word still in English on a page in another language is marked `lang="en"` (screen readers read it as
  English) and shows as it is: the fallback key by key of chat Tail.
- `seo.more` is added to a line only where both are in the same language: while a file's `seo.more` is the English copy and its
  `seo.lede` its own, the line stays alone (no English sentence after a Spanish one). A wave-4 file whose lines are still the
  English copy ("Daily games in Kyrgyz") gets the English `seo.more` after them. So nothing changes for a language until both are
  its own, and nothing at all for a language whose pages have no game that is not daily.
- The titles keep `seo.daily` ("Daily games"): that is what people search.

## Sources and register

As every words chat: the words from how big native sites say them (the language's Wikipedia interface and MediaWiki's messages first,
then Android strings, then the language's big sites), never translated word for word; the shortest common word; informal you (the
middle level where a language has three); very simple. For `f.daily` look at how the language's own daily-game sites say "a new
puzzle every day" (the game lists the G chats found: `claude/play-big-29nov.md`, and the seeds' own pages); for `anytime` at how
its app stores or games say "play anytime" / "play whenever you want". Read each file again twice as a maker with no English.

Report: the languages, any word you were unsure of and why, and what a native reader should look at first.
