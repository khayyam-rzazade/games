/* Play Logicers — topics (chat Topics, 6 Dec 2026; claude/play-findability-6dec.md, "Topics"). People type a topic with "like Wordle"
   ("dle games anime", "juegos como wordle futbol"), so a topic gets its own page, in the words people type: /en/anime/.
   The 26 topics below are the whole vocabulary: a game gets 0 to 3 of them (table tags, POST /admin/tags, scripts/tags.mjs), only
   where it is plainly about that ("football" is soccer). A topic is never a kind's name (db.js KINDS) nor "g": its address sits
   beside the kinds' (/<lang>/<kind>/) and the games' (/<lang>/g/...); test_topics.mjs holds that.
   A topic has a page once TOPIC_MIN listed games of the language carry it: its name, its line, the games in row order, KIND_MAX a
   page (as the kinds since chat Links). The English page shows its topics as one row of chips (names only), a kind page the topics
   that have games of that kind, a game page its own topics beside its kind.
   Languages: English only for now (TOPIC_LANGS, the languages NAMES has). Another language opens by adding its names here: for
   each topic [name, line], the line in the pattern of that language's seo.kind lines (the words people type, up to the colon, are
   the page's title), and `label`, the row's name for a screen reader. */
export const TOPICS = ["anime", "movies", "tv", "video-games", "pokemon", "football", "basketball", "american-football", "baseball", "hockey",
  "motorsport", "flags", "countries", "cities", "history", "science", "animals", "food", "cars", "books", "art", "math", "sudoku", "crossword",
  "chess", "kids"];
export const TOPIC_MIN = 12;          // a topic's page needs this many listed games of the language
export const TOPIC_MAX = 3;           // a game carries at most this many topics

/* the icon beside a topic's name on its page: one of the kinds' (icons.svg k-<kind>; there are no topic icons) */
export const TOPIC_ICON = { anime: "screen", movies: "screen", tv: "screen", "video-games": "screen", pokemon: "screen", football: "sport",
  basketball: "sport", "american-football": "sport", baseball: "sport", hockey: "sport", motorsport: "sport", flags: "maps", countries: "maps",
  cities: "maps", history: "knowledge", science: "knowledge", animals: "knowledge", food: "knowledge", cars: "knowledge", books: "words",
  art: "knowledge", math: "numbers", sudoku: "numbers", crossword: "words", chess: "other", kids: "other" };

const DAY = ": a new game every day. Free, no sign-up.", PUZZLE = ": a new puzzle every day. Free, no sign-up.";
const NAMES = {
  en: {
    label: "Topics",
    anime: ["Anime", "Daily anime games in English" + DAY],
    movies: ["Movies", "Daily movie games in English" + DAY],
    tv: ["TV", "Daily TV show games in English" + DAY],
    "video-games": ["Video games", "Daily games about video games in English" + DAY],
    pokemon: ["Pokémon", "Daily Pokémon games in English" + DAY],
    football: ["Football", "Daily football (soccer) games in English" + DAY],
    basketball: ["Basketball", "Daily basketball games in English" + DAY],
    "american-football": ["American football", "Daily American football games in English" + DAY],
    baseball: ["Baseball", "Daily baseball games in English" + DAY],
    hockey: ["Hockey", "Daily hockey games in English" + DAY],
    motorsport: ["Motorsport", "Daily F1 and motorsport games in English" + DAY],
    flags: ["Flags", "Daily flag games in English" + DAY],
    countries: ["Countries", "Daily games about countries in English" + DAY],
    cities: ["Cities", "Daily games about cities in English" + DAY],
    history: ["History", "Daily history games in English" + DAY],
    science: ["Science", "Daily science games in English" + DAY],
    animals: ["Animals", "Daily animal games in English" + DAY],
    food: ["Food", "Daily food games in English" + DAY],
    cars: ["Cars", "Daily games about cars in English" + DAY],
    books: ["Books", "Daily games about books in English" + DAY],
    art: ["Art", "Daily art games in English" + DAY],
    math: ["Math", "Daily math games in English" + DAY],
    sudoku: ["Sudoku", "Daily sudoku puzzles in English" + PUZZLE],
    crossword: ["Crosswords", "Daily crosswords in English" + PUZZLE],
    chess: ["Chess", "Daily chess games in English" + DAY],
    kids: ["Kids", "Daily games for kids in English" + DAY],
  },
};
export const TOPIC_LANGS = Object.keys(NAMES);
const TOPIC = new Set(TOPICS);
export const isTopic = (t) => typeof t === "string" && TOPIC.has(t);
export const topicsOn = (lang) => Object.prototype.hasOwnProperty.call(NAMES, lang);
export const topicName = (lang, t) => NAMES[lang][t][0];
export const topicLine = (lang, t) => NAMES[lang][t][1];
export const topicsLabel = (lang) => NAMES[lang].label;
/* the topics of a list in the vocabulary's order */
export const inOrder = (list) => TOPICS.filter((t) => list.includes(t));
export { NAMES as TOPIC_NAMES };
