/* Play Logicers — Logicers' own games, the first row of every language page ("From Logicers", plan 2.10). Chat A, 19 Nov 2026.
   Read from the six homes in ~/games (index.html, it/ tr/ es/ pt/ fr/index.html) on 19 Nov 2026: the 9 daily games of
   "Today's daily games" and the 3 of "Today's word games", in the homes' order and with the names the homes show.
   Not here: This week's story (weekly), Same Street (on no home), the pass-the-phone games, rooms, live.
   Where Logicers has the language (en it tr es pt fr) the row shows these in that language; elsewhere the English ones
   with the EN chip. They are synced into the games table (source "logicers", id "lg-<key>-<lang>") on the first request
   after a deploy, so they are counted like any game; they never get a New ribbon, a paid place or a kind row, and the
   queue never edits them (change them here).
   The word games live at one address for every language and take the language from the site's chip; "?lang=<code>" is
   read today only inside an embed (altitude.js pickLang): chat B makes the three word games read it outside an embed too.
   test/test_logicers.mjs checks that every address is a page in the repository; LIVE=1 also fetches each (200). */

export const LG_LANGS = ["en", "it", "tr", "es", "pt", "fr"];
export const SITE = "https://logicers.com";

/* key, path under the language tree (daily) or at the top (word), kind (plan 2.7) */
export const LG_GAMES = [
  { key: "energy", path: "same-energy/", kind: "knowledge", type: "daily" },
  { key: "hundred", path: "100-of-us/", kind: "knowledge", type: "daily" },
  { key: "call", path: "your-call/", kind: "knowledge", type: "daily" },
  { key: "cousin", path: "long-lost-cousin/", kind: "knowledge", type: "daily" },
  { key: "club", path: "the-club/", kind: "numbers", type: "daily" },
  { key: "apart", path: "years-apart/", kind: "knowledge", type: "daily" },
  { key: "else", path: "who-else/", kind: "knowledge", type: "daily" },       // in the place of Who Gets What since 26 Dec 2026
  { key: "every", path: "every-beat/", kind: "knowledge", type: "daily" },
  { key: "o24", path: "out-of-24/", kind: "knowledge", type: "daily" },
  { key: "altitude", path: "altitude/", kind: "words", type: "word" },
  { key: "lookalike", path: "lookalike/", kind: "words", type: "word" },
  { key: "passport", path: "passport/", kind: "words", type: "word" },
];

/* the names each home shows (its h3) */
export const LG_NAMES = {
  en: { energy: "Same Energy", hundred: "100 of Us", call: "Your Call", cousin: "Long Lost Cousin", club: "The Club", apart: "Years Apart", else: "Who Else?", every: "Every Beat", o24: "Out of 24" },
  it: { energy: "Stessa energia", hundred: "100 di noi", call: "A te la scelta", cousin: "Cugino lontano", club: "Il Club", apart: "Anni di distanza", else: "Chi altro?", every: "Ogni battito", o24: "Su 24 ore" },
  tr: { energy: "Aynı Enerji", hundred: "100 Kişi", call: "Karar Senin", cousin: "Kayıp Kuzen", club: "Kulüp", apart: "Kaç Yıl Arayla", else: "Başka Kim?", every: "Kalp Atışı", o24: "24 Saatte" },
  es: { energy: "La misma energía", hundred: "El mundo en 100", call: "Tú decides", cousin: "El primo perdido", club: "El club", apart: "Entre dos fechas", else: "¿Quién más?", every: "Cada latido", o24: "Las 24 horas" },
  pt: { energy: "Mesma energia", hundred: "O mundo em 100", call: "Sua decisão", cousin: "O primo distante", club: "O clube", apart: "Anos de distância", else: "Quem mais?", every: "Cada batida", o24: "Em 24 horas" },
  fr: { energy: "Même énergie", hundred: "Le monde en 100", call: "À toi de choisir", cousin: "Le cousin perdu de vue", club: "Le Club", apart: "Entre deux dates", else: "Qui d’autre ?", every: "Chaque battement", o24: "Heures sur 24" },
};
const WORD_NAMES = { altitude: "Altitude", lookalike: "Lookalike", passport: "Passport" };

/* each game's one line on its card (chat Fix, 14 Dec 2026, F7), in the row's language: the short line of its card on that language's
   home, in Logicers' own words (its page's description runs to 110-200 characters, and a word game's is in English only). test_fix.mjs
   reads them from the homes. */
export const LG_LINES = {
  en: {
    energy: "A real food or drink. How many of another hold the same energy?", hundred: "Of 100 people in the world, how many…?", call: "A real moment from history. What did they do?",
    cousin: "Which one is the closest relative?", club: "Work out the secret rule. Who gets in?", apart: "Two real events, one in between. Where does it fall?",
    else: "Give a right answer that few people would say.", every: "One real animal. How fast does its heart beat?", o24: "A real animal or country. How many hours a day?",
    altitude: "A word a letter longer each time. How high can you get?", lookalike: "Same look, different meaning. Spot the trap.", passport: "Where did today's word come from?" },
  it: {
    energy: "Un cibo o una bevanda veri. Quanti di un altro hanno la stessa energia?", hundred: "Su 100 persone nel mondo, quante…?",
    call: "Un momento vero della storia. Cosa hanno fatto?", cousin: "Chi è il parente più stretto?", club: "Scopri la regola segreta. Chi entra?",
    apart: "Due fatti veri e uno nel mezzo. Dove cade?", else: "Dai una risposta giusta che pochi direbbero.", every: "Un animale vero. Quanto veloce batte il suo cuore?",
    o24: "Un animale vero o un Paese vero. Quante ore al giorno?", altitude: "Una parola con una lettera in più ogni volta. Fin dove arrivi?",
    lookalike: "Si somigliano, ma vogliono dire altro. Evita la trappola.", passport: "Da dove viene la parola di oggi?" },
  tr: {
    energy: "Gerçek bir yiyecek ya da içecek. Başka birinden kaç tanesi aynı enerjiyi taşır?", hundred: "Dünyadaki 100 kişiden kaçı…?",
    call: "Tarihten gerçek bir an. Gerçekte ne yaptılar?", cousin: "Hangisi en yakın akraba?", club: "Gizli kuralı bul. Kim içeri girer?",
    apart: "İki gerçek olay, arada bir üçüncüsü. Nereye düşer?", else: "Az kişinin söyleyeceği doğru bir cevap ver.", every: "Gerçek bir hayvan. Kalbi ne kadar hızlı atar?",
    o24: "Gerçek bir hayvan ya da ülke. Günde kaç saat?", altitude: "Her seferinde bir harf daha uzun bir kelime. Ne kadar yükselebilirsin?",
    lookalike: "Birbirine benziyor ama anlamı başka. Tuzağa düşme.", passport: "Bugünün kelimesi nereden gelmiş?" },
  es: {
    energy: "Un alimento o una bebida reales. ¿Cuánto de otro tiene la misma energía?", hundred: "De 100 personas en el mundo, ¿cuántas…?",
    call: "Un momento real de la historia. ¿Qué decidió hacer?", cousin: "¿Cuál es el pariente más cercano?", club: "Descubre la regla secreta. ¿Quién entra?",
    apart: "Dos hechos reales y uno en medio. ¿En qué punto cae?", else: "Da una respuesta correcta que poca gente diría.", every: "Un animal real. ¿Con qué rapidez late su corazón?",
    o24: "Un animal o un país. ¿Cuántas horas al día?", altitude: "Una palabra con una letra más cada vez. ¿Hasta dónde llegas?",
    lookalike: "Se parecen, pero significan otra cosa. Evita la trampa.", passport: "¿De dónde viene la palabra de hoy?" },
  pt: {
    energy: "Uma comida ou bebida do dia a dia. Que quantidade de outra coisa tem a mesma energia?", hundred: "De cada 100 pessoas no mundo, quantas…?",
    call: "Um momento real da história. O que a pessoa decidiu fazer?", cousin: "Qual deles é o parente mais próximo?", club: "Descubra a regra secreta. Quem entra?",
    apart: "Dois acontecimentos reais e um no meio. Em que ponto ele cai?", else: "Dê uma resposta certa que pouca gente daria.",
    every: "Um animal de verdade. Com que rapidez o coração dele bate?", o24: "Um animal ou um país. Quantas horas por dia?",
    altitude: "Uma palavra com uma letra a mais a cada vez. Até onde você chega?", lookalike: "Parecidas, mas com outro sentido. Fuja da pegadinha.",
    passport: "De onde vem a palavra de hoje?" },
  fr: {
    energy: "Un vrai aliment ou une vraie boisson. Combien d’un autre donnent la même énergie ?", hundred: "Sur 100 personnes dans le monde, combien… ?",
    call: "Un vrai moment de l’histoire. Qu’a-t-on décidé alors ?", cousin: "Lequel est le parent le plus proche ?", club: "Trouve la règle secrète. Qui entre ?",
    apart: "Deux vrais événements, et un entre les deux. Où tombe-t-il ?", else: "Donne une bonne réponse que peu de gens diraient.", every: "Un vrai animal. À quelle vitesse bat son cœur ?",
    o24: "Un vrai animal ou un vrai pays. Combien d’heures par jour ?", altitude: "Un mot d’une lettre de plus à chaque fois. Jusqu’où peux-tu monter ?",
    lookalike: "Même allure, autre sens. Évite le piège.", passport: "D’où vient le mot du jour ?" },
};

export function lgUrl(g, lang) {
  if (g.type === "word") return SITE + "/" + g.path + (lang === "en" ? "" : "?lang=" + lang);
  return SITE + "/" + (lang === "en" ? "" : lang + "/") + g.path;
}

/* every row: { id, family, key, lang, name, line, url, kind, order } — 12 games × 6 languages */
export const LOGICERS = LG_LANGS.flatMap((lang) => LG_GAMES.map((g, i) => ({
  id: "lg-" + g.key + "-" + lang, family: "lg-" + g.key, key: g.key, lang, order: i,
  name: g.type === "word" ? WORD_NAMES[g.key] : LG_NAMES[lang][g.key],
  line: LG_LINES[lang][g.key], url: lgUrl(g, lang), kind: g.kind,
})));

/* the row a language page shows: its own language where Logicers has it, else English (with the EN chip) */
export function lgRowLang(lang) { return LG_LANGS.includes(lang) ? lang : "en"; }
export function lgRow(lang) { const l = lgRowLang(lang); return LOGICERS.filter((g) => g.lang === l); }

/* the From Logicers row as a page shows it (chat H, 20 Nov 2026, plan 2.10). info: { id: { today, week, status } } from
   the database (a game hidden there is left out). Where Logicers has the language: every game, in the homes' order.
   Elsewhere (English tiles with the EN chip): one line at every width, so a local page is never buried under English
   tiles: The Club first, then by players sent in the last 7 days (ties: the homes' order), EN_LINE at most (the CSS shows
   as many as the line holds: 4, 5 or 6; the rest is behind More, logicers.com). */
export const EN_LINE = 6, EN_KIND = 2, GAME_LG = 2;
export const lgEn = (lang) => lgRowLang(lang) !== lang;
export function lgShown(lang, info) {
  info = info || {};
  const rows = lgRow(lang).filter((g) => !info[g.id] || info[g.id].status === "listed")
    .map((g) => Object.assign({}, g, { today: info[g.id] ? info[g.id].today : 0, week: info[g.id] ? info[g.id].week : 0,
      back: info[g.id] ? info[g.id].back : null, mins: info[g.id] ? info[g.id].mins : null }));       // its comeback and minutes (chat Fix)
  if (!lgEn(lang)) return rows;
  return rows.sort((a, b) => (b.key === "club") - (a.key === "club") || b.week - a.week || a.order - b.order);
}
/* Logicers' games of one kind, for a kind page (all of them in a Logicers language; EN_KIND where they are English) */
export function lgOfKind(lang, info, kind) {
  const r = lgShown(lang, info).filter((g) => g.kind === kind);
  return lgEn(lang) ? r.slice(0, EN_KIND) : r;
}
/* two Logicers tiles for a game page, its kind first */
export function lgForGame(lang, info, kind) {
  const r = lgShown(lang, info);
  return r.filter((g) => g.kind === kind).concat(r.filter((g) => g.kind !== kind)).slice(0, GAME_LG);
}
/* Logicers' own games inside Play (chat Stay, 9 Dec 2026; Khayyam's D1 "yes", claude/play-stay-9dec.md): they have no page here, so
   only an inside page, /<page's language>/g/lg-<key>/play/, playing the game of the page's row (its own language where Logicers has
   it, else English) in its embed mode (?embed=1, the slim layout of 8 Nov). A maker's game whose slug is the same keeps its address
   (index.js reads the slug first). The key from a row of LOGICERS or the games table (id "lg-<key>-<lang>"). */
export const lgKey = (g) => { const k = g && (g.key || (/^lg-([a-z0-9]+)-[a-z]{2,3}(?:-[a-z]{4})?$/.exec(g.id || "") || [])[1]); return k && LG_GAMES.some((x) => x.key === k) ? k : null; };
export const lgInside = (lang, g) => { const k = lgKey(g); return k ? "/" + lang + "/g/lg-" + k + "/play/" : null; };
export const lgEmbed = (u) => u + (u.includes("?") ? "&" : "?") + "embed=1";
export const LG_HOME = (lang) => SITE + "/" + (LG_LANGS.includes(lang) && lang !== "en" ? lang + "/" : "");
