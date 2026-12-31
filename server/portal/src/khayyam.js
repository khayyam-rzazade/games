/* Khayyam's own page, /khayyam/ (30 Dec 2026, Khayyam: "you can also create my page in Play with my name and photo", "take info about me
   from my website", "sell my academic side more"). English. Every fact is from thekhayyam.com (its pages /polsci, /ideopopatunige and the
   first page, read on 30 Dec 2026); a new article or course is one line here. The texts and guides
   carry his name (pages.js byline), by his wish of the same day. */
export const ME = {
  name: "Khayyam Rzazade", id: "https://thekhayyam.com/#me", site: "https://thekhayyam.com", photo: "/a/khayyam-l.v1.jpg", small: "/a/khayyam.v2.jpg",
  role: "Political scientist",
  lede: "I study populism: what populists change in the foreign and defence policy of European countries. I'm a Marie Skłodowska-Curie PhD research fellow at the University of Genoa and Sciences Po Paris.",
  desc: "Khayyam Rzazade is a political scientist at the University of Genoa and Sciences Po Paris. He studies populism, and he makes Logicers and Play Logicers.",
  links: [["thekhayyam.com", "https://thekhayyam.com"], ["PopuliVerse", "https://populiverse.com/"], ["LinkedIn", "https://it.linkedin.com/in/khayyam-rza"]],
  rows: [
    { h: "Research", items: [
      { b: "The Role of Populist Actors in Foreign and Defence Policy Change in Europe", t: "My PhD, 2025 to 2028. I compare Italy, Spain and France. Supervisors: Fabrizio Coticchia (Genoa) and Christian Lequesne (Paris)." },
      { b: "IDEoPOP", url: "https://ideopop.populism-internationalrelations.com/", t: "A doctoral network on populism in world politics, funded by the European Union (Horizon Europe, Marie Skłodowska-Curie Actions). I'm one of its researchers." }] },
    { h: "Published", items: [
      { b: "From Fragmentation to Routinization: The European Union's Collective Securitization of Russia, 2014–2022", url: "https://doi.org/10.51870/ZLQQ5641", t: "Central European Journal of International and Security Studies, 2026." }] },
    { h: "PopuliVerse", items: [
      { b: "A free library on populism", url: "https://populiverse.com/", t: "More than 8,000 works in one place, open to everyone. I founded it and I edit it." }] },
    { h: "Teaching", items: [
      { b: "International Security", t: "Master's course, ADA University, Baku, 2025." },
      { b: "Political Theory, Political Analysis", t: "Baku State University, 2022." }] },
    { h: "Studies", items: [
      { b: "College of Europe, Bruges", t: "EU International Relations and Diplomacy, with a full scholarship." },
      { b: "Ca' Foscari University of Venice", t: "Comparative International Relations." },
      { b: "Baku State University", t: "International Relations and Economics." },
      { b: "Methods", t: "Oxford Spring School 2025, and the MethodsNET summer schools in Vienna, 2025 and 2026." }] },
    { h: "Talks and stays", items: [
      { b: "Conferences", t: "Naples and Freiburg in 2025, Lisbon and Paris in 2026." },
      { b: "Research stays", t: "European University Institute in Florence, College of Europe in Bruges, Sciences Po in Paris." }] },
    { h: "Why games", items: [
      { t: "My goal in life is to teach people, one way or another, and to help science reach more of them. Logicers and Play Logicers are part of that, and they are free." }] },
  ],
  made: [["Logicers", "https://logicers.com/", "Daily games about the world"], ["How the world guesses", "https://logicers.com/guesses/", "69 questions, and what people think"], ["Which Krillion game should you play?", "/en/guide/krillion/", "21 games compared"]],
};
/* for Google: the same person on every page that names him (the @id is the one of logicers.com's home) */
export const personOf = (site) => ({ "@type": "Person", "@id": ME.id, name: ME.name, jobTitle: ME.role, url: site + "/khayyam/", image: site + ME.photo,
  sameAs: [ME.site, "https://it.linkedin.com/in/khayyam-rza", "https://populiverse.com/"] });
export const personFull = (site) => Object.assign(personOf(site), { description: ME.desc, knowsAbout: ["Populism", "Foreign policy", "International relations", "European Union"],
  affiliation: [{ "@type": "CollegeOrUniversity", name: "University of Genoa" }, { "@type": "CollegeOrUniversity", name: "Sciences Po" }],
  alumniOf: ["College of Europe", "Ca' Foscari University of Venice", "Baku State University"].map((name) => ({ "@type": "CollegeOrUniversity", name })) });
