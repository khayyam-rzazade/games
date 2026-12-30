/* Play Logicers: guides (30 Dec 2026; Khayyam: "write them in my style, simple and plain"). A guide compares games of one kind that
   someone opened, in a few short lines: /en/guide/<id>/. English only. A row shows only while its game is listed, under the name and the
   address it has on Play. To add a guide: one more entry here; to change a fact: open the game first and set `day` to that day.
     id, name (the page's heading), title and desc (Google), link (the words on a game's own page that lead here), lede, day,
     groups: [{ h, rows: [{ slug, line, tags }] }]. */
export const GUIDES = [{
  id: "krillion",
  name: "Which Krillion game should you play?",
  title: "Games like Krillion: which one to play?",
  desc: "We opened the games like Krillion that people look for most and wrote what is different in each: the subject, the time and how many questions.",
  link: "Games like Krillion, compared",
  lede: "In these games a question has many right answers. The fewer people say your answer, the more points you get. We opened each one and wrote what is different.",
  day: "2026-12-29", dayText: "29 December 2026",
  groups: [
    { h: "Start here", rows: [
      { slug: "krillion-2", line: "The first Krillion. The daily game is free.", tags: ["7 questions", "25 seconds"] },
      { slug: "deepcut-duel", line: "Shorter. You can send a friend the same questions.", tags: ["5 questions", "25 seconds"] },
      { slug: "think-rarer", line: "You can switch the clock off, and play the days you missed.", tags: ["7 questions", "clock can be off"] }] },
    { h: "If you know one thing really well", rows: [
      { slug: "footbillion", line: "Football. You name players, and the less famous ones are worth more millions.", tags: ["7 questions"] },
      { slug: "ball-recall", line: "American football. A rare name can take you 100 yards.", tags: ["5 questions", "30 seconds"] },
      { slug: "minecraft-krillion", line: "Minecraft. You dig, from stone to diamond and lower.", tags: ["7 questions", "20 seconds"] },
      { slug: "pokemon-krillion", line: "Pokémon. If you don't like typing, you can pick from six cards.", tags: ["7 questions", "20 seconds"] },
      { slug: "genshillion", line: "Genshin Impact, with a Star Rail version too.", tags: ["7 questions", "25 seconds"] },
      { slug: "hungerillion", line: "The Hunger Games, the books and the films.", tags: ["7 questions", "25 seconds"] },
      { slug: "overflow-bible", line: "The Bible.", tags: ["7 questions", "30 seconds"] },
      { slug: "fascinoma", line: "Medicine. Good for students and doctors.", tags: ["6 questions", "25 seconds"] },
      { slug: "rarebull", line: "Finance and markets.", tags: ["8 questions", "clock can be off"] },
      { slug: "enginillion", line: "Engineering.", tags: ["7 questions", "25 seconds"] }] },
    { h: "If you like maps", rows: [
      { slug: "wormillion", line: "You type a place. A wrong answer costs nothing.", tags: ["10 questions", "30 seconds"] },
      { slug: "farhike", line: "You don't type, you put a pin on a country.", tags: ["5 questions"] },
      { slug: "geography-krillion", line: "Capitals, rivers, countries. You can also play for the most common answer.", tags: ["daily or no limit"] }] },
    { h: "The other way around", rows: [
      { slug: "noillirk", line: "Say what most people would say. It's Krillion written backwards.", tags: ["7 questions", "25 seconds"] },
      { slug: "echomost", line: "Also for the most common answer. At the end you see how many people said each one.", tags: ["30 seconds"] },
      { slug: "unkrillion", line: "You get the answer and write the question.", tags: ["7 answers", "60 seconds"] }] },
    { h: "If one a day is not enough", rows: [
      { slug: "krillion-unlimited", line: "Play as long as you want, alone or in a room with friends.", tags: ["no daily limit", "25 seconds"] },
      { slug: "krillocity", line: "A race against other people. You type as many answers as you can.", tags: ["up to 16 players", "30 seconds"] }] },
  ],
}];
export const GUIDE = new Map(GUIDES.map((g) => [g.id, g]));
export const guideSlugs = (g) => g.groups.flatMap((x) => x.rows.map((r) => r.slug));
/* the guide a game's own page links to, or null */
export const guideOf = (lang, slug) => (lang === "en" && GUIDES.find((g) => guideSlugs(g).includes(slug))) || null;
