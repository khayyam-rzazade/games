/* Logicers: the fr words of 100-of-us, one entry per puzzle (by its id), laid under every day number that plays it up to day 1000
   (build_lang.py, from assets/lang/src/puzzles-100-of-us-fr.md). Day d plays puzzles[(d - 1) % stock], as in the game's own script, so a
   puzzle that comes round again keeps its words. Do not edit by hand: change the doc, rebuild. */
window.LG_PUZZLES = window.LG_PUZZLES || {};
(function () {
  var byId = {
 "live-india": {
  "q": "Sur 100 personnes dans le monde, combien vivent en Inde ?",
  "sentence": "Aucun pays n’a plus d’habitants.",
  "stamp": "vivent en Inde"
 },
 "live-high-income": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays à revenu élevé ?",
  "sentence": "« Revenu élevé » est le groupe des pays les plus riches selon la Banque mondiale.",
  "stamp": "vivent dans un pays à revenu élevé"
 },
 "live-africa": {
  "q": "Sur 100 personnes dans le monde, combien vivent en Afrique ?",
  "sentence": "C’est tout le continent, du Maroc à l’Afrique du Sud.",
  "stamp": "vivent en Afrique"
 },
 "live-eu": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans l’Union européenne ?",
  "sentence": "Ce sont les 27 pays membres réunis.",
  "stamp": "vivent dans l’Union européenne"
 },
 "live-asia": {
  "q": "Sur 100 personnes dans le monde, combien vivent en Asie ?",
  "sentence": "Plus de gens vivent en Asie que sur tous les autres continents réunis.",
  "stamp": "vivent en Asie"
 },
 "live-india-china": {
  "q": "Sur 100 personnes dans le monde, combien vivent en Inde ou en Chine ?",
  "sentence": "Plus d’une personne sur trois vit dans ces deux pays seulement.",
  "stamp": "vivent en Inde ou en Chine"
 },
 "live-americas": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans les Amériques ?",
  "sentence": "C’est l’Amérique du Nord, centrale et du Sud, avec les Caraïbes.",
  "stamp": "vivent dans les Amériques"
 },
 "live-low-income": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays à faible revenu ?",
  "sentence": "« Faible revenu » est le groupe des pays les moins riches selon la Banque mondiale.",
  "stamp": "vivent dans un pays à faible revenu"
 },
 "live-europe": {
  "q": "Sur 100 personnes dans le monde, combien vivent en Europe ?",
  "sentence": "La Russie est comptée ici comme faisant partie de l’Europe.",
  "stamp": "vivent en Europe"
 },
 "live-china": {
  "q": "Sur 100 personnes dans le monde, combien vivent en Chine ?",
  "sentence": "Seule l’Inde compte plus d’habitants.",
  "stamp": "vivent en Chine"
 },
 "live-middle-income": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays à revenu intermédiaire ?",
  "sentence": "La plupart des gens vivent dans des pays qui ne sont ni riches ni pauvres.",
  "stamp": "vivent dans un pays à revenu intermédiaire"
 },
 "live-ten-biggest": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans les dix pays les plus peuplés ?",
  "sentence": "Les 43 autres sont répartis dans plus de 200 pays et territoires.",
  "stamp": "vivent dans les dix pays les plus peuplés"
 },
 "home-electricity": {
  "q": "Sur 100 personnes dans le monde, combien ont l’électricité à la maison ?",
  "sentence": "Donc environ 8 sur 100 vivent encore sans électricité.",
  "stamp": "ont l’électricité à la maison"
 },
 "people-children": {
  "q": "Sur 100 personnes dans le monde, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "sont des enfants de moins de 15 ans"
 },
 "home-internet": {
  "q": "Sur 100 personnes dans le monde, combien utilisent Internet ?",
  "sentence": "Les 26 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "utilisent Internet"
 },
 "work-farming": {
  "q": "Sur 100 personnes qui travaillent dans le monde, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture"
 },
 "school-read": {
  "q": "Sur 100 adultes dans le monde, combien savent lire et écrire ?",
  "sentence": "Ici, « adultes » veut dire toutes les personnes de 15 ans ou plus.",
  "stamp": "adultes savent lire et écrire"
 },
 "people-parliament": {
  "q": "Sur 100 parlementaires dans le monde, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 73 sièges sur 100.",
  "stamp": "parlementaires sont des femmes"
 },
 "home-city": {
  "q": "Sur 100 personnes dans le monde, combien vivent en ville ?",
  "sentence": "Les 42 autres vivent à la campagne.",
  "stamp": "vivent en ville"
 },
 "health-measles": {
  "q": "Sur 100 enfants d’un an dans le monde, combien sont vaccinés contre la rougeole ?",
  "sentence": "Donc environ 16 sur 100 commencent la vie sans cette protection.",
  "stamp": "enfants d’un an sont vaccinés contre la rougeole"
 },
 "home-water": {
  "q": "Sur 100 personnes dans le monde, combien ont de l’eau potable sûre à la maison ?",
  "sentence": "« Sûre » veut dire : à la maison, disponible quand on en a besoin, et sans contamination.",
  "stamp": "ont de l’eau potable sûre à la maison"
 },
 "money-poverty": {
  "q": "Sur 100 personnes dans le monde, combien vivent avec moins de 3 dollars par jour ?",
  "sentence": "Les 3 dollars sont ajustés selon ce que l’argent permet d’acheter dans chaque pays.",
  "stamp": "vivent avec moins de 3 dollars par jour"
 },
 "people-65": {
  "q": "Sur 100 personnes dans le monde, combien ont 65 ans ou plus ?",
  "sentence": "Les 90 autres ont moins de 65 ans.",
  "stamp": "ont 65 ans ou plus"
 },
 "work-women": {
  "q": "Sur 100 personnes actives dans le monde, combien sont des femmes ?",
  "sentence": "La population active compte toutes les personnes qui ont un emploi ou en cherchent un.",
  "stamp": "personnes actives sont des femmes"
 },
 "home-toilet": {
  "q": "Sur 100 personnes dans le monde, combien ont des toilettes sûres à la maison ?",
  "sentence": "« Sûres » veut dire des toilettes qui ne sont pas partagées avec d’autres logements, et dont les déchets sont évacués ou traités sans danger.",
  "stamp": "ont des toilettes sûres à la maison"
 },
 "money-account": {
  "q": "Sur 100 adultes dans le monde, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes ont un compte en banque ou d’argent mobile"
 },
 "health-hunger": {
  "q": "Sur 100 personnes dans le monde, combien n’ont pas assez à manger ?",
  "sentence": "« Pas assez » veut dire trop peu de calories pour mener une vie normale et active.",
  "stamp": "n’ont pas assez à manger"
 },
 "work-services": {
  "q": "Sur 100 personnes qui travaillent dans le monde, combien sont dans les services, comme les magasins, les écoles et les bureaux ?",
  "sentence": "Les services couvrent le commerce, les transports, les hôtels, l’enseignement, la santé et le travail de bureau.",
  "stamp": "sont dans les services"
 },
 "home-cooking": {
  "q": "Sur 100 personnes dans le monde, combien cuisinent avec une énergie propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 26 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "cuisinent avec une énergie propre"
 },
 "people-women": {
  "q": "Sur 100 personnes dans le monde, combien sont des femmes ou des filles ?",
  "sentence": "Donc environ 50 sont des hommes ou des garçons.",
  "stamp": "sont des femmes ou des filles"
 },
 "health-births": {
  "q": "Sur 100 naissances dans le monde, combien sont assistées par du personnel de santé qualifié ?",
  "sentence": "« Qualifié » veut dire un médecin, une sage-femme ou du personnel infirmier.",
  "stamp": "naissances assistées par du personnel qualifié"
 },
 "work-industry": {
  "q": "Sur 100 personnes qui travaillent dans le monde, combien sont dans l’industrie, comme les usines et la construction ?",
  "sentence": "L’industrie, c’est les mines, les usines, la construction, ainsi que la production d’énergie et d’eau.",
  "stamp": "sont dans l’industrie"
 },
 "home-slum": {
  "q": "Sur 100 personnes qui vivent dans les villes du monde, combien vivent dans un bidonville ?",
  "sentence": "Un logement de bidonville manque d’au moins une chose de base, comme l’eau propre, des toilettes, assez de place ou des murs solides.",
  "stamp": "citadins vivent en bidonville"
 },
 "health-tobacco": {
  "q": "Sur 100 adultes dans le monde, combien consomment du tabac ?",
  "sentence": "Ici, « adultes » veut dire toutes les personnes de 15 ans ou plus. Le tabac, ce n’est pas seulement les cigarettes.",
  "stamp": "adultes consomment du tabac"
 },
 "work-self": {
  "q": "Sur 100 personnes qui travaillent dans le monde, combien travaillent à leur compte ?",
  "sentence": "Cela comprend les personnes qui aident dans un commerce ou une ferme de famille sans être payées.",
  "stamp": "travaillent à leur compte"
 },
 "people-parliament-fra": {
  "q": "Sur 100 parlementaires en France, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 64 sièges sur 100 à l’Assemblée nationale.",
  "stamp": "parlementaires en France sont des femmes"
 },
 "home-internet-bra": {
  "q": "Sur 100 personnes au Brésil, combien utilisent Internet ?",
  "sentence": "Les 16 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "au Brésil utilisent Internet"
 },
 "people-65-rus": {
  "q": "Sur 100 personnes en Russie, combien ont 65 ans ou plus ?",
  "sentence": "Les 82 autres ont moins de 65 ans.",
  "stamp": "en Russie ont 65 ans ou plus"
 },
 "home-city-jpn": {
  "q": "Sur 100 personnes au Japon, combien vivent en ville ?",
  "sentence": "Les 8 autres vivent à la campagne.",
  "stamp": "au Japon vivent en ville"
 },
 "money-account-tur": {
  "q": "Sur 100 adultes en Turquie, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes en Turquie ont un compte en banque ou d’argent mobile"
 },
 "people-children-ken": {
  "q": "Sur 100 personnes au Kenya, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "au Kenya sont des enfants de moins de 15 ans"
 },
 "work-farming-chn": {
  "q": "Sur 100 personnes qui travaillent en Chine, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture en Chine"
 },
 "home-cooking-ind": {
  "q": "Sur 100 personnes en Inde, combien cuisinent avec une énergie propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 23 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "en Inde cuisinent avec une énergie propre"
 },
 "health-measles-phl": {
  "q": "Sur 100 enfants d’un an aux Philippines, combien sont vaccinés contre la rougeole ?",
  "sentence": "Donc environ 20 sur 100 commencent la vie sans cette protection.",
  "stamp": "enfants d’un an aux Philippines sont vaccinés contre la rougeole"
 },
 "home-electricity-uga": {
  "q": "Sur 100 personnes en Ouganda, combien ont l’électricité à la maison ?",
  "sentence": "Donc environ 45 sur 100 vivent encore sans électricité.",
  "stamp": "en Ouganda ont l’électricité à la maison"
 },
 "school-read-bgd": {
  "q": "Sur 100 adultes au Bangladesh, combien savent lire et écrire ?",
  "sentence": "Ici, « adultes » veut dire toutes les personnes de 15 ans ou plus.",
  "stamp": "adultes au Bangladesh savent lire et écrire"
 },
 "work-women-jpn": {
  "q": "Sur 100 personnes actives au Japon, combien sont des femmes ?",
  "sentence": "La population active compte toutes les personnes qui ont un emploi ou en cherchent un.",
  "stamp": "personnes actives au Japon sont des femmes"
 },
 "home-water-eth": {
  "q": "Sur 100 personnes en Éthiopie, combien ont de l’eau potable sûre à la maison ?",
  "sentence": "« Sûre » veut dire : à la maison, disponible quand on en a besoin, et sans contamination.",
  "stamp": "en Éthiopie ont de l’eau potable sûre à la maison"
 },
 "people-parliament-bra": {
  "q": "Sur 100 parlementaires au Brésil, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 82 sièges sur 100 à la Chambre des députés.",
  "stamp": "parlementaires au Brésil sont des femmes"
 },
 "home-toilet-chn": {
  "q": "Sur 100 personnes en Chine, combien ont des toilettes sûres à la maison ?",
  "sentence": "« Sûres » veut dire des toilettes qui ne sont pas partagées avec d’autres logements, et dont les déchets sont évacués ou traités sans danger.",
  "stamp": "en Chine ont des toilettes sûres à la maison"
 },
 "money-account-ken": {
  "q": "Sur 100 adultes au Kenya, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes au Kenya ont un compte en banque ou d’argent mobile"
 },
 "home-internet-egy": {
  "q": "Sur 100 personnes en Égypte, combien utilisent Internet ?",
  "sentence": "Les 25 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "en Égypte utilisent Internet"
 },
 "people-65-can": {
  "q": "Sur 100 personnes au Canada, combien ont 65 ans ou plus ?",
  "sentence": "Les 80 autres ont moins de 65 ans.",
  "stamp": "au Canada ont 65 ans ou plus"
 },
 "home-city-vnm": {
  "q": "Sur 100 personnes au Vietnam, combien vivent en ville ?",
  "sentence": "Les 61 autres vivent à la campagne.",
  "stamp": "au Vietnam vivent en ville"
 },
 "work-farming-idn": {
  "q": "Sur 100 personnes qui travaillent en Indonésie, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture en Indonésie"
 },
 "people-children-bra": {
  "q": "Sur 100 personnes au Brésil, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "au Brésil sont des enfants de moins de 15 ans"
 },
 "home-cooking-ken": {
  "q": "Sur 100 personnes au Kenya, combien cuisinent avec une énergie propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 68 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "au Kenya cuisinent avec une énergie propre"
 },
 "people-parliament-jpn": {
  "q": "Sur 100 parlementaires au Japon, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 84 sièges sur 100 à la Chambre des représentants.",
  "stamp": "parlementaires au Japon sont des femmes"
 },
 "home-electricity-nga": {
  "q": "Sur 100 personnes au Nigeria, combien ont l’électricité à la maison ?",
  "sentence": "Donc environ 37 sur 100 vivent encore sans électricité.",
  "stamp": "au Nigeria ont l’électricité à la maison"
 },
 "health-measles-afg": {
  "q": "Sur 100 enfants d’un an en Afghanistan, combien sont vaccinés contre la rougeole ?",
  "sentence": "Donc environ 45 sur 100 commencent la vie sans cette protection.",
  "stamp": "enfants d’un an en Afghanistan sont vaccinés contre la rougeole"
 },
 "home-internet-mex": {
  "q": "Sur 100 personnes au Mexique, combien utilisent Internet ?",
  "sentence": "Les 17 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "au Mexique utilisent Internet"
 },
 "people-65-usa": {
  "q": "Sur 100 personnes aux États-Unis, combien ont 65 ans ou plus ?",
  "sentence": "Les 82 autres ont moins de 65 ans.",
  "stamp": "aux États-Unis ont 65 ans ou plus"
 },
 "money-account-ind": {
  "q": "Sur 100 adultes en Inde, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes en Inde ont un compte en banque ou d’argent mobile"
 },
 "home-city-bgd": {
  "q": "Sur 100 personnes au Bangladesh, combien vivent en ville ?",
  "sentence": "Les 67 autres vivent à la campagne.",
  "stamp": "au Bangladesh vivent en ville"
 },
 "work-farming-bra": {
  "q": "Sur 100 personnes qui travaillent au Brésil, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture au Brésil"
 },
 "home-water-pak": {
  "q": "Sur 100 personnes au Pakistan, combien ont de l’eau potable sûre à la maison ?",
  "sentence": "« Sûre » veut dire : à la maison, disponible quand on en a besoin, et sans contamination.",
  "stamp": "au Pakistan ont de l’eau potable sûre à la maison"
 },
 "people-parliament-gbr": {
  "q": "Sur 100 parlementaires au Royaume-Uni, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 60 sièges sur 100 à la Chambre des communes.",
  "stamp": "parlementaires au Royaume-Uni sont des femmes"
 },
 "home-cooking-nga": {
  "q": "Sur 100 personnes au Nigeria, combien cuisinent avec une énergie propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 74 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "au Nigeria cuisinent avec une énergie propre"
 },
 "people-children-deu": {
  "q": "Sur 100 personnes en Allemagne, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "en Allemagne sont des enfants de moins de 15 ans"
 },
 "home-electricity-eth": {
  "q": "Sur 100 personnes en Éthiopie, combien ont l’électricité à la maison ?",
  "sentence": "Donc environ 43 sur 100 vivent encore sans électricité.",
  "stamp": "en Éthiopie ont l’électricité à la maison"
 },
 "people-65-chn": {
  "q": "Sur 100 personnes en Chine, combien ont 65 ans ou plus ?",
  "sentence": "Les 85 autres ont moins de 65 ans.",
  "stamp": "en Chine ont 65 ans ou plus"
 },
 "home-internet-zaf": {
  "q": "Sur 100 personnes en Afrique du Sud, combien utilisent Internet ?",
  "sentence": "Les 22 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "en Afrique du Sud utilisent Internet"
 },
 "school-read-ind": {
  "q": "Sur 100 adultes en Inde, combien savent lire et écrire ?",
  "sentence": "Ici, « adultes » veut dire toutes les personnes de 15 ans ou plus.",
  "stamp": "adultes en Inde savent lire et écrire"
 },
 "money-account-bra": {
  "q": "Sur 100 adultes au Brésil, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes au Brésil ont un compte en banque ou d’argent mobile"
 },
 "home-city-ken": {
  "q": "Sur 100 personnes au Kenya, combien vivent en ville ?",
  "sentence": "Les 68 autres vivent à la campagne.",
  "stamp": "au Kenya vivent en ville"
 },
 "work-farming-vnm": {
  "q": "Sur 100 personnes qui travaillent au Vietnam, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture au Vietnam"
 },
 "people-parliament-ind": {
  "q": "Sur 100 parlementaires en Inde, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 86 sièges sur 100 à la Lok Sabha, la chambre basse.",
  "stamp": "parlementaires en Inde sont des femmes"
 },
 "health-measles-mdg": {
  "q": "Sur 100 enfants d’un an à Madagascar, combien sont vaccinés contre la rougeole ?",
  "sentence": "Donc environ 54 sur 100 commencent la vie sans cette protection.",
  "stamp": "enfants d’un an à Madagascar sont vaccinés contre la rougeole"
 },
 "home-toilet-bra": {
  "q": "Sur 100 personnes au Brésil, combien ont des toilettes sûres à la maison ?",
  "sentence": "« Sûres » veut dire des toilettes qui ne sont pas partagées avec d’autres logements, et dont les déchets sont évacués ou traités sans danger.",
  "stamp": "au Brésil ont des toilettes sûres à la maison"
 },
 "people-65-jpn": {
  "q": "Sur 100 personnes au Japon, combien ont 65 ans ou plus ?",
  "sentence": "Les 70 autres ont moins de 65 ans.",
  "stamp": "au Japon ont 65 ans ou plus"
 },
 "home-cooking-phl": {
  "q": "Sur 100 personnes aux Philippines, combien cuisinent avec une énergie propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 40 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "aux Philippines cuisinent avec une énergie propre"
 },
 "people-children-ind": {
  "q": "Sur 100 personnes en Inde, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "en Inde sont des enfants de moins de 15 ans"
 },
 "home-internet-idn": {
  "q": "Sur 100 personnes en Indonésie, combien utilisent Internet ?",
  "sentence": "Les 27 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "en Indonésie utilisent Internet"
 },
 "work-women-egy": {
  "q": "Sur 100 personnes actives en Égypte, combien sont des femmes ?",
  "sentence": "La population active compte toutes les personnes qui ont un emploi ou en cherchent un.",
  "stamp": "personnes actives en Égypte sont des femmes"
 },
 "home-electricity-mdg": {
  "q": "Sur 100 personnes à Madagascar, combien ont l’électricité à la maison ?",
  "sentence": "Donc environ 57 sur 100 vivent encore sans électricité.",
  "stamp": "à Madagascar ont l’électricité à la maison"
 },
 "people-parliament-can": {
  "q": "Sur 100 parlementaires au Canada, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 70 sièges sur 100 à la Chambre des communes.",
  "stamp": "parlementaires au Canada sont des femmes"
 },
 "home-city-nga": {
  "q": "Sur 100 personnes au Nigeria, combien vivent en ville ?",
  "sentence": "Les 36 autres vivent à la campagne.",
  "stamp": "au Nigeria vivent en ville"
 },
 "work-farming-eth": {
  "q": "Sur 100 personnes qui travaillent en Éthiopie, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture en Éthiopie"
 },
 "home-water-bgd": {
  "q": "Sur 100 personnes au Bangladesh, combien ont de l’eau potable sûre à la maison ?",
  "sentence": "« Sûre » veut dire : à la maison, disponible quand on en a besoin, et sans contamination.",
  "stamp": "au Bangladesh ont de l’eau potable sûre à la maison"
 },
 "people-65-bra": {
  "q": "Sur 100 personnes au Brésil, combien ont 65 ans ou plus ?",
  "sentence": "Les 89 autres ont moins de 65 ans.",
  "stamp": "au Brésil ont 65 ans ou plus"
 },
 "money-account-pak": {
  "q": "Sur 100 adultes au Pakistan, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes au Pakistan ont un compte en banque ou d’argent mobile"
 },
 "home-internet-ind": {
  "q": "Sur 100 personnes en Inde, combien utilisent Internet ?",
  "sentence": "Les 30 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "en Inde utilisent Internet"
 },
 "people-children-eth": {
  "q": "Sur 100 personnes en Éthiopie, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "en Éthiopie sont des enfants de moins de 15 ans"
 },
 "home-cooking-bgd": {
  "q": "Sur 100 personnes au Bangladesh, combien cuisinent avec une énergie propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 72 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "au Bangladesh cuisinent avec une énergie propre"
 },
 "health-measles-pak": {
  "q": "Sur 100 enfants d’un an au Pakistan, combien sont vaccinés contre la rougeole ?",
  "sentence": "Donc environ 14 sur 100 commencent la vie sans cette protection.",
  "stamp": "enfants d’un an au Pakistan sont vaccinés contre la rougeole"
 },
 "home-electricity-mmr": {
  "q": "Sur 100 personnes en Birmanie, combien ont l’électricité à la maison ?",
  "sentence": "Donc environ 20 sur 100 vivent encore sans électricité.",
  "stamp": "en Birmanie ont l’électricité à la maison"
 },
 "people-parliament-nzl": {
  "q": "Sur 100 parlementaires en Nouvelle-Zélande, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 54 sièges sur 100 au Parlement.",
  "stamp": "parlementaires en Nouvelle-Zélande sont des femmes"
 },
 "home-city-egy": {
  "q": "Sur 100 personnes en Égypte, combien vivent en ville ?",
  "sentence": "Les 57 autres vivent à la campagne.",
  "stamp": "en Égypte vivent en ville"
 },
 "people-65-ind": {
  "q": "Sur 100 personnes en Inde, combien ont 65 ans ou plus ?",
  "sentence": "Les 93 autres ont moins de 65 ans.",
  "stamp": "en Inde ont 65 ans ou plus"
 },
 "work-farming-ken": {
  "q": "Sur 100 personnes qui travaillent au Kenya, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture au Kenya"
 },
 "school-read-pak": {
  "q": "Sur 100 adultes au Pakistan, combien savent lire et écrire ?",
  "sentence": "Ici, « adultes » veut dire toutes les personnes de 15 ans ou plus.",
  "stamp": "adultes au Pakistan savent lire et écrire"
 },
 "home-internet-vnm": {
  "q": "Sur 100 personnes au Vietnam, combien utilisent Internet ?",
  "sentence": "Les 16 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "au Vietnam utilisent Internet"
 },
 "money-account-nga": {
  "q": "Sur 100 adultes au Nigeria, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes au Nigeria ont un compte en banque ou d’argent mobile"
 },
 "home-water-mex": {
  "q": "Sur 100 personnes au Mexique, combien ont de l’eau potable sûre à la maison ?",
  "sentence": "« Sûre » veut dire : à la maison, disponible quand on en a besoin, et sans contamination.",
  "stamp": "au Mexique ont de l’eau potable sûre à la maison"
 },
 "people-children-chn": {
  "q": "Sur 100 personnes en Chine, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "en Chine sont des enfants de moins de 15 ans"
 },
 "home-cooking-mmr": {
  "q": "Sur 100 personnes en Birmanie, combien cuisinent avec une énergie propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 46 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "en Birmanie cuisinent avec une énergie propre"
 },
 "people-parliament-esp": {
  "q": "Sur 100 parlementaires en Espagne, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 56 sièges sur 100 au Congrès des députés.",
  "stamp": "parlementaires en Espagne sont des femmes"
 },
 "home-toilet-nga": {
  "q": "Sur 100 personnes au Nigeria, combien ont des toilettes sûres à la maison ?",
  "sentence": "« Sûres » veut dire des toilettes qui ne sont pas partagées avec d’autres logements, et dont les déchets sont évacués ou traités sans danger.",
  "stamp": "au Nigeria ont des toilettes sûres à la maison"
 },
 "work-farming-pak": {
  "q": "Sur 100 personnes qui travaillent au Pakistan, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture au Pakistan"
 },
 "home-city-chn": {
  "q": "Sur 100 personnes en Chine, combien vivent en ville ?",
  "sentence": "Les 34 autres vivent à la campagne.",
  "stamp": "en Chine vivent en ville"
 },
 "people-65-deu": {
  "q": "Sur 100 personnes en Allemagne, combien ont 65 ans ou plus ?",
  "sentence": "Les 76 autres ont moins de 65 ans.",
  "stamp": "en Allemagne ont 65 ans ou plus"
 },
 "home-electricity-hti": {
  "q": "Sur 100 personnes en Haïti, combien ont l’électricité à la maison ?",
  "sentence": "Donc environ 46 sur 100 vivent encore sans électricité.",
  "stamp": "en Haïti ont l’électricité à la maison"
 },
 "money-account-mex": {
  "q": "Sur 100 adultes au Mexique, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes au Mexique ont un compte en banque ou d’argent mobile"
 },
 "home-internet-nga": {
  "q": "Sur 100 personnes au Nigeria, combien utilisent Internet ?",
  "sentence": "Les 59 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "au Nigeria utilisent Internet"
 },
 "health-measles-eth": {
  "q": "Sur 100 enfants d’un an en Éthiopie, combien sont vaccinés contre la rougeole ?",
  "sentence": "Donc environ 28 sur 100 commencent la vie sans cette protection.",
  "stamp": "enfants d’un an en Éthiopie sont vaccinés contre la rougeole"
 },
 "people-parliament-zaf": {
  "q": "Sur 100 parlementaires en Afrique du Sud, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 55 sièges sur 100 à l’Assemblée nationale.",
  "stamp": "parlementaires en Afrique du Sud sont des femmes"
 },
 "home-cooking-idn": {
  "q": "Sur 100 personnes en Indonésie, combien cuisinent avec une énergie propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 9 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "en Indonésie cuisinent avec une énergie propre"
 },
 "people-children-pak": {
  "q": "Sur 100 personnes au Pakistan, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "au Pakistan sont des enfants de moins de 15 ans"
 },
 "home-city-deu": {
  "q": "Sur 100 personnes en Allemagne, combien vivent en ville ?",
  "sentence": "Les 18 autres vivent à la campagne.",
  "stamp": "en Allemagne vivent en ville"
 },
 "people-65-kor": {
  "q": "Sur 100 personnes en Corée du Sud, combien ont 65 ans ou plus ?",
  "sentence": "Les 80 autres ont moins de 65 ans.",
  "stamp": "en Corée du Sud ont 65 ans ou plus"
 },
 "home-water-nga": {
  "q": "Sur 100 personnes au Nigeria, combien ont de l’eau potable sûre à la maison ?",
  "sentence": "« Sûre » veut dire : à la maison, disponible quand on en a besoin, et sans contamination.",
  "stamp": "au Nigeria ont de l’eau potable sûre à la maison"
 },
 "work-farming-ind": {
  "q": "Sur 100 personnes qui travaillent en Inde, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture en Inde"
 },
 "home-electricity-moz": {
  "q": "Sur 100 personnes au Mozambique, combien ont l’électricité à la maison ?",
  "sentence": "Donc environ 63 sur 100 vivent encore sans électricité.",
  "stamp": "au Mozambique ont l’électricité à la maison"
 },
 "money-account-vnm": {
  "q": "Sur 100 adultes au Vietnam, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes au Vietnam ont un compte en banque ou d’argent mobile"
 },
 "home-internet-pak": {
  "q": "Sur 100 personnes au Pakistan, combien utilisent Internet ?",
  "sentence": "Les 43 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "au Pakistan utilisent Internet"
 },
 "work-women-ind": {
  "q": "Sur 100 personnes actives en Inde, combien sont des femmes ?",
  "sentence": "La population active compte toutes les personnes qui ont un emploi ou en cherchent un.",
  "stamp": "personnes actives en Inde sont des femmes"
 },
 "people-parliament-swe": {
  "q": "Sur 100 parlementaires en Suède, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 55 sièges sur 100 au Parlement.",
  "stamp": "parlementaires en Suède sont des femmes"
 },
 "school-read-egy": {
  "q": "Sur 100 adultes en Égypte, combien savent lire et écrire ?",
  "sentence": "Ici, « adultes » veut dire toutes les personnes de 15 ans ou plus.",
  "stamp": "adultes en Égypte savent lire et écrire"
 },
 "home-city-eth": {
  "q": "Sur 100 personnes en Éthiopie, combien vivent en ville ?",
  "sentence": "Les 76 autres vivent à la campagne.",
  "stamp": "en Éthiopie vivent en ville"
 },
 "people-65-gbr": {
  "q": "Sur 100 personnes au Royaume-Uni, combien ont 65 ans ou plus ?",
  "sentence": "Les 80 autres ont moins de 65 ans.",
  "stamp": "au Royaume-Uni ont 65 ans ou plus"
 },
 "home-cooking-pak": {
  "q": "Sur 100 personnes au Pakistan, combien cuisinent avec une énergie propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 45 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "au Pakistan cuisinent avec une énergie propre"
 },
 "people-children-nga": {
  "q": "Sur 100 personnes au Nigeria, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "au Nigeria sont des enfants de moins de 15 ans"
 },
 "home-toilet-ind": {
  "q": "Sur 100 personnes en Inde, combien ont des toilettes sûres à la maison ?",
  "sentence": "« Sûres » veut dire des toilettes qui ne sont pas partagées avec d’autres logements, et dont les déchets sont évacués ou traités sans danger.",
  "stamp": "en Inde ont des toilettes sûres à la maison"
 },
 "money-account-bgd": {
  "q": "Sur 100 adultes au Bangladesh, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes au Bangladesh ont un compte en banque ou d’argent mobile"
 },
 "home-electricity-tza": {
  "q": "Sur 100 personnes en Tanzanie, combien ont l’électricité à la maison ?",
  "sentence": "Donc environ 48 sur 100 vivent encore sans électricité.",
  "stamp": "en Tanzanie ont l’électricité à la maison"
 },
 "work-farming-egy": {
  "q": "Sur 100 personnes qui travaillent en Égypte, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture en Égypte"
 },
 "home-internet-eth": {
  "q": "Sur 100 personnes en Éthiopie, combien utilisent Internet ?",
  "sentence": "Les 78 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "en Éthiopie utilisent Internet"
 },
 "people-parliament-mex": {
  "q": "Sur 100 parlementaires au Mexique, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 50 sièges sur 100 à la Chambre des députés.",
  "stamp": "parlementaires au Mexique sont des femmes"
 },
 "health-measles-nga": {
  "q": "Sur 100 enfants d’un an au Nigeria, combien sont vaccinés contre la rougeole ?",
  "sentence": "Donc environ 43 sur 100 commencent la vie sans cette protection.",
  "stamp": "enfants d’un an au Nigeria sont vaccinés contre la rougeole"
 },
 "home-city-ind": {
  "q": "Sur 100 personnes en Inde, combien vivent en ville ?",
  "sentence": "Les 64 autres vivent à la campagne.",
  "stamp": "en Inde vivent en ville"
 },
 "people-65-fra": {
  "q": "Sur 100 personnes en France, combien ont 65 ans ou plus ?",
  "sentence": "Les 77 autres ont moins de 65 ans.",
  "stamp": "en France ont 65 ans ou plus"
 },
 "home-water-bra": {
  "q": "Sur 100 personnes au Brésil, combien ont de l’eau potable sûre à la maison ?",
  "sentence": "« Sûre » veut dire : à la maison, disponible quand on en a besoin, et sans contamination.",
  "stamp": "au Brésil ont de l’eau potable sûre à la maison"
 },
 "money-account-idn": {
  "q": "Sur 100 adultes en Indonésie, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, sans besoin d’agence bancaire.",
  "stamp": "adultes en Indonésie ont un compte en banque ou d’argent mobile"
 },
 "home-cooking-eth": {
  "q": "Sur 100 personnes en Éthiopie, combien cuisinent avec une énergie propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 93 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "en Éthiopie cuisinent avec une énergie propre"
 },
 "people-children-jpn": {
  "q": "Sur 100 personnes au Japon, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "au Japon sont des enfants de moins de 15 ans"
 },
 "work-farming-bgd": {
  "q": "Sur 100 personnes qui travaillent au Bangladesh, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi la sylviculture et la pêche.",
  "stamp": "travaillent dans l’agriculture au Bangladesh"
 },
 "home-electricity-ken": {
  "q": "Sur 100 personnes au Kenya, combien ont l’électricité à la maison ?",
  "sentence": "Donc environ 23 sur 100 vivent encore sans électricité.",
  "stamp": "au Kenya ont l’électricité à la maison"
 },
 "people-parliament-rwa": {
  "q": "Sur 100 parlementaires au Rwanda, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 36 sièges sur 100 à la Chambre des députés.",
  "stamp": "parlementaires au Rwanda sont des femmes"
 },
 "home-city-pak": {
  "q": "Sur 100 personnes au Pakistan, combien vivent en ville ?",
  "sentence": "Les 60 autres vivent à la campagne.",
  "stamp": "au Pakistan vivent en ville"
 },
 "people-65-ita": {
  "q": "Sur 100 personnes en Italie, combien ont 65 ans ou plus ?",
  "sentence": "Les 75 autres ont moins de 65 ans.",
  "stamp": "en Italie ont 65 ans ou plus"
 },
 "home-internet-ken": {
  "q": "Sur 100 personnes au Kenya, combien utilisent Internet ?",
  "sentence": "Les 65 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "au Kenya utilisent Internet"
 },
 "health-diabetes-pak": {
  "q": "Sur 100 adultes au Pakistan, combien ont du diabète ?",
  "sentence": "Dans le monde entier, c’est environ 11.",
  "stamp": "adultes au Pakistan ont du diabète"
 },
 "school-degree-tur": {
  "q": "Sur 100 personnes de 25 ans ou plus en Turquie, combien ont un diplôme universitaire ?",
  "sentence": "Donc environ 76 n’en ont pas.",
  "stamp": "personnes de 25 ans ou plus en Turquie ont un diplôme universitaire"
 },
 "live-over-100-million": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays de plus de 100 millions d’habitants ?",
  "sentence": "Il n’y a que 16 pays de cette taille.",
  "stamp": "vivent dans un pays de plus de 100 millions d’habitants"
 },
 "work-women-active-ita": {
  "q": "Sur 100 femmes en Italie, combien ont un emploi ou en cherchent un ?",
  "sentence": "Les femmes de 15 ans ou plus. Dans le monde entier, c’est environ 49.",
  "stamp": "femmes en Italie ont un emploi ou en cherchent un"
 },
 "home-big-city-usa": {
  "q": "Sur 100 personnes aux États-Unis, combien vivent dans une ville de plus d’un million d’habitants ?",
  "sentence": "La banlieue est comptée avec la ville.",
  "stamp": "aux États-Unis vivent dans une ville de plus d’un million d’habitants"
 },
 "teach-primary-ind": {
  "q": "Sur 100 enseignants à l’école primaire en Inde, combien sont des femmes ?",
  "sentence": "Donc environ 41 sont des hommes.",
  "stamp": "enseignants à l’école primaire en Inde sont des femmes"
 },
 "people-65-tha": {
  "q": "Sur 100 personnes en Thaïlande, combien ont 65 ans ou plus ?",
  "sentence": "Les 84 autres ont moins de 65 ans.",
  "stamp": "en Thaïlande ont 65 ans ou plus"
 },
 "youth-neither-deu": {
  "q": "Sur 100 jeunes en Allemagne, combien ne sont ni à l’école, ni au travail, ni en formation ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans.",
  "stamp": "jeunes en Allemagne ne sont ni à l’école, ni au travail, ni en formation"
 },
 "work-industry-vnm": {
  "q": "Sur 100 personnes qui travaillent au Vietnam, combien sont dans l’industrie, comme les usines et la construction ?",
  "sentence": "L’industrie, c’est les mines, les usines, la construction, ainsi que la production d’énergie et d’eau.",
  "stamp": "personnes qui travaillent au Vietnam sont dans l’industrie"
 },
 "home-soap": {
  "q": "Sur 100 personnes dans le monde, combien ont du savon et de l’eau à la maison pour se laver les mains ?",
  "sentence": "Donc environ 22 n’en ont pas.",
  "stamp": "dans le monde ont du savon et de l’eau à la maison"
 },
 "health-tobacco-men-ind": {
  "q": "Sur 100 hommes en Inde, combien consomment du tabac ?",
  "sentence": "Dans le monde entier, c’est environ 33.",
  "stamp": "hommes en Inde consomment du tabac"
 },
 "people-ministers-zaf": {
  "q": "Sur 100 ministres en Afrique du Sud, combien sont des femmes ?",
  "sentence": "Compté en 2025. Dans le monde entier, c’est environ 22.",
  "stamp": "ministres en Afrique du Sud sont des femmes"
 },
 "work-boss-ita": {
  "q": "Sur 100 entreprises en Italie, combien ont une femme à leur tête ?",
  "sentence": "Les entreprises d’au moins cinq salariés. Dans le monde entier, c’est environ 20.",
  "stamp": "entreprises en Italie ont une femme à leur tête"
 },
 "work-short-week-nld": {
  "q": "Sur 100 personnes qui travaillent aux Pays-Bas, combien travaillent moins de 35 heures par semaine ?",
  "sentence": "Les 38 autres travaillent 35 heures ou plus.",
  "stamp": "personnes qui travaillent aux Pays-Bas font moins de 35 heures par semaine"
 },
 "work-women-active-irn": {
  "q": "Sur 100 femmes en Iran, combien ont un emploi ou en cherchent un ?",
  "sentence": "Les femmes de 15 ans ou plus. Dans le monde entier, c’est environ 49.",
  "stamp": "femmes en Iran ont un emploi ou en cherchent un"
 },
 "people-children-cod": {
  "q": "Sur 100 personnes en République démocratique du Congo, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "en République démocratique du Congo sont des enfants de moins de 15 ans"
 },
 "teach-university-gha": {
  "q": "Sur 100 profs d’université au Ghana, combien sont des femmes ?",
  "sentence": "Donc environ 75 sont des hommes.",
  "stamp": "profs d’université au Ghana sont des femmes"
 },
 "people-65-mex": {
  "q": "Sur 100 personnes au Mexique, combien ont 65 ans ou plus ?",
  "sentence": "Les 91 autres ont moins de 65 ans.",
  "stamp": "au Mexique ont 65 ans ou plus"
 },
 "home-city-pol": {
  "q": "Sur 100 personnes en Pologne, combien vivent en ville ?",
  "sentence": "Les 40 autres vivent à la campagne.",
  "stamp": "en Pologne vivent en ville"
 },
 "people-parliament-tur": {
  "q": "Sur 100 parlementaires en Turquie, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 80 sièges sur 100 au Parlement.",
  "stamp": "parlementaires en Turquie sont des femmes"
 },
 "teach-secondary-mex": {
  "q": "Sur 100 profs de collège et de lycée au Mexique, combien sont des femmes ?",
  "sentence": "Donc environ 46 sont des hommes.",
  "stamp": "profs de collège et de lycée au Mexique sont des femmes"
 },
 "work-women-usa": {
  "q": "Sur 100 personnes actives aux États-Unis, combien sont des femmes ?",
  "sentence": "La population active compte toutes les personnes qui ont un emploi ou en cherchent un.",
  "stamp": "personnes actives aux États-Unis sont des femmes"
 },
 "people-born-abroad-sau": {
  "q": "Sur 100 personnes en Arabie saoudite, combien sont nées dans un autre pays ?",
  "sentence": "Dans le monde entier, c’est seulement environ 4.",
  "stamp": "en Arabie saoudite sont nées dans un autre pays"
 },
 "home-largest-city-bra": {
  "q": "Sur 100 personnes qui vivent en ville au Brésil, combien vivent à São Paulo ?",
  "sentence": "La banlieue de São Paulo est comptée avec la ville.",
  "stamp": "citadins au Brésil vivent à São Paulo"
 },
 "teach-primary": {
  "q": "Sur 100 enseignants à l’école primaire dans le monde, combien sont des femmes ?",
  "sentence": "Donc environ 30 sont des hommes.",
  "stamp": "enseignants à l’école primaire dans le monde sont des femmes"
 },
 "money-account-ita": {
  "q": "Sur 100 adultes en Italie, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, pas besoin d’agence bancaire.",
  "stamp": "adultes en Italie ont un compte en banque ou d’argent mobile"
 },
 "work-self-usa": {
  "q": "Sur 100 personnes qui travaillent aux États-Unis, combien travaillent à leur compte ?",
  "sentence": "Cela comprend les personnes qui aident dans un commerce ou une ferme de famille sans être payées.",
  "stamp": "personnes qui travaillent aux États-Unis sont à leur compte"
 },
 "health-tobacco-men-chn": {
  "q": "Sur 100 hommes en Chine, combien consomment du tabac ?",
  "sentence": "Dans le monde entier, c’est environ 33.",
  "stamp": "hommes en Chine consomment du tabac"
 },
 "people-ministers-mex": {
  "q": "Sur 100 ministres au Mexique, combien sont des femmes ?",
  "sentence": "Compté en 2025. Dans le monde entier, c’est environ 22.",
  "stamp": "ministres au Mexique sont des femmes"
 },
 "live-south-of-sahara": {
  "q": "Sur 100 personnes dans le monde, combien vivent en Afrique au sud du Sahara ?",
  "sentence": "Le Nigeria y est le pays le plus peuplé.",
  "stamp": "vivent en Afrique au sud du Sahara"
 },
 "people-children-kor": {
  "q": "Sur 100 personnes en Corée du Sud, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "en Corée du Sud sont des enfants de moins de 15 ans"
 },
 "work-women-tur": {
  "q": "Sur 100 personnes actives en Turquie, combien sont des femmes ?",
  "sentence": "La population active compte toutes les personnes qui ont un emploi ou en cherchent un.",
  "stamp": "personnes actives en Turquie sont des femmes"
 },
 "work-boss-deu": {
  "q": "Sur 100 entreprises en Allemagne, combien ont une femme à leur tête ?",
  "sentence": "Les entreprises d’au moins cinq salariés. Dans le monde entier, c’est environ 20.",
  "stamp": "entreprises en Allemagne ont une femme à leur tête"
 },
 "teach-primary-ita": {
  "q": "Sur 100 enseignants à l’école primaire en Italie, combien sont des femmes ?",
  "sentence": "Donc environ 6 sont des hommes.",
  "stamp": "enseignants à l’école primaire en Italie sont des femmes"
 },
 "home-cooking-lka": {
  "q": "Sur 100 personnes au Sri Lanka, combien cuisinent avec un combustible propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 69 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "au Sri Lanka cuisinent avec un combustible propre"
 },
 "home-largest-city-fra": {
  "q": "Sur 100 personnes qui vivent en ville en France, combien vivent à Paris ?",
  "sentence": "La banlieue de Paris est comptée avec la ville.",
  "stamp": "citadins en France vivent à Paris"
 },
 "babies-china": {
  "q": "Sur 100 bébés qui naissent dans le monde, combien naissent en Chine ?",
  "sentence": "Environ 17 personnes sur 100 y vivent.",
  "stamp": "bébés naissent en Chine"
 },
 "work-services-chn": {
  "q": "Sur 100 personnes qui travaillent en Chine, combien sont dans les services, comme les magasins, les écoles et les bureaux ?",
  "sentence": "Les services couvrent le commerce, les transports, les hôtels, l’enseignement, la santé et le travail de bureau.",
  "stamp": "personnes qui travaillent en Chine sont dans les services"
 },
 "money-830-ind": {
  "q": "Sur 100 personnes en Inde, combien vivent avec moins de 8,30 dollars par jour ?",
  "sentence": "Les dollars sont ajustés selon ce que l’argent permet d’acheter sur place.",
  "stamp": "en Inde vivent avec moins de 8,30 dollars par jour"
 },
 "home-soap-nga": {
  "q": "Sur 100 personnes au Nigeria, combien ont du savon et de l’eau à la maison pour se laver les mains ?",
  "sentence": "Donc environ 69 n’en ont pas.",
  "stamp": "au Nigeria ont du savon et de l’eau à la maison"
 },
 "long-girls-jpn": {
  "q": "Sur 100 filles nées aujourd’hui au Japon, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui. Dans le monde entier, c’est environ 83.",
  "stamp": "filles nées au Japon vivront jusqu’à 65 ans"
 },
 "long-boys-rus": {
  "q": "Sur 100 garçons nés aujourd’hui en Russie, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui. Dans le monde entier, c’est environ 74.",
  "stamp": "garçons nés en Russie vivront jusqu’à 65 ans"
 },
 "work-self-ind": {
  "q": "Sur 100 personnes qui travaillent en Inde, combien travaillent à leur compte ?",
  "sentence": "Cela comprend les personnes qui aident dans un commerce ou une ferme de famille sans être payées.",
  "stamp": "personnes qui travaillent en Inde sont à leur compte"
 },
 "live-monarchy": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays avec un roi, une reine ou un autre monarque ?",
  "sentence": "Le Japon a un empereur, et le Canada a le même roi que les Britanniques.",
  "stamp": "vivent dans un pays avec un monarque"
 },
 "work-short-week-gbr": {
  "q": "Sur 100 personnes qui travaillent au Royaume-Uni, combien travaillent moins de 35 heures par semaine ?",
  "sentence": "Les 58 autres travaillent 35 heures ou plus.",
  "stamp": "personnes qui travaillent au Royaume-Uni font moins de 35 heures par semaine"
 },
 "health-tobacco-women": {
  "q": "Sur 100 femmes dans le monde, combien consomment du tabac ?",
  "sentence": "Cigarettes, chicha et tabac à chiquer comptent tous.",
  "stamp": "femmes dans le monde consomment du tabac"
 },
 "home-largest-city-jpn": {
  "q": "Sur 100 personnes qui vivent en ville au Japon, combien vivent à Tokyo ?",
  "sentence": "La banlieue de Tokyo est comptée avec la ville.",
  "stamp": "citadins au Japon vivent à Tokyo"
 },
 "teach-primary-tur": {
  "q": "Sur 100 enseignants à l’école primaire en Turquie, combien sont des femmes ?",
  "sentence": "Donc environ 34 sont des hommes.",
  "stamp": "enseignants à l’école primaire en Turquie sont des femmes"
 },
 "home-city-lka": {
  "q": "Sur 100 personnes au Sri Lanka, combien vivent en ville ?",
  "sentence": "Les 80 autres vivent à la campagne.",
  "stamp": "au Sri Lanka vivent en ville"
 },
 "school-degree-irl": {
  "q": "Sur 100 personnes de 25 ans ou plus en Irlande, combien ont un diplôme universitaire ?",
  "sentence": "Donc environ 58 n’en ont pas.",
  "stamp": "personnes de 25 ans ou plus en Irlande ont un diplôme universitaire"
 },
 "people-born-abroad-sgp": {
  "q": "Sur 100 personnes à Singapour, combien sont nées dans un autre pays ?",
  "sentence": "Dans le monde entier, c’est seulement environ 4.",
  "stamp": "à Singapour sont nées dans un autre pays"
 },
 "long-boys": {
  "q": "Sur 100 garçons nés aujourd’hui dans le monde, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui à chaque âge.",
  "stamp": "garçons nés dans le monde vivront jusqu’à 65 ans"
 },
 "work-women-active-isl": {
  "q": "Sur 100 femmes en Islande, combien ont un emploi ou en cherchent un ?",
  "sentence": "Les femmes de 15 ans ou plus. Dans le monde entier, c’est environ 49.",
  "stamp": "femmes en Islande ont un emploi ou en cherchent un"
 },
 "work-industry-tur": {
  "q": "Sur 100 personnes qui travaillent en Turquie, combien sont dans l’industrie, comme les usines et la construction ?",
  "sentence": "L’industrie, c’est les mines, les usines, la construction, ainsi que la production d’énergie et d’eau.",
  "stamp": "personnes qui travaillent en Turquie sont dans l’industrie"
 },
 "people-65-egy": {
  "q": "Sur 100 personnes en Égypte, combien ont 65 ans ou plus ?",
  "sentence": "Les 95 autres ont moins de 65 ans.",
  "stamp": "en Égypte ont 65 ans ou plus"
 },
 "health-food-per": {
  "q": "Sur 100 personnes au Pérou, combien ne sont pas sûres d’avoir toujours assez de bonne nourriture ?",
  "sentence": "À un moment de l’année, l’argent a manqué pour ça.",
  "stamp": "au Pérou ne sont pas sûres d’avoir toujours assez de bonne nourriture"
 },
 "work-managers-phl": {
  "q": "Sur 100 managers aux Philippines, combien sont des femmes ?",
  "sentence": "On compte les chefs intermédiaires et les grands patrons.",
  "stamp": "managers aux Philippines sont des femmes"
 },
 "work-short-week-usa": {
  "q": "Sur 100 personnes qui travaillent aux États-Unis, combien travaillent moins de 35 heures par semaine ?",
  "sentence": "Les 73 autres travaillent 35 heures ou plus.",
  "stamp": "personnes qui travaillent aux États-Unis font moins de 35 heures par semaine"
 },
 "teach-primary-chn": {
  "q": "Sur 100 enseignants à l’école primaire en Chine, combien sont des femmes ?",
  "sentence": "Donc environ 25 sont des hommes.",
  "stamp": "enseignants à l’école primaire en Chine sont des femmes"
 },
 "people-children-tur": {
  "q": "Sur 100 personnes en Turquie, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "en Turquie sont des enfants de moins de 15 ans"
 },
 "live-three-biggest": {
  "q": "Sur 100 personnes dans le monde, combien vivent en Inde, en Chine ou aux États-Unis ?",
  "sentence": "Les trois pays les plus peuplés.",
  "stamp": "vivent en Inde, en Chine ou aux États-Unis"
 },
 "work-industry-gbr": {
  "q": "Sur 100 personnes qui travaillent au Royaume-Uni, combien sont dans l’industrie, comme les usines et la construction ?",
  "sentence": "L’industrie, c’est les mines, les usines, la construction, ainsi que la production d’énergie et d’eau.",
  "stamp": "personnes qui travaillent au Royaume-Uni sont dans l’industrie"
 },
 "home-largest-city-tur": {
  "q": "Sur 100 personnes qui vivent en ville en Turquie, combien vivent à Istanbul ?",
  "sentence": "La banlieue d’Istanbul est comptée avec la ville.",
  "stamp": "citadins en Turquie vivent à Istanbul"
 },
 "people-born-abroad-qat": {
  "q": "Sur 100 personnes au Qatar, combien sont nées dans un autre pays ?",
  "sentence": "Dans le monde entier, c’est seulement environ 4.",
  "stamp": "au Qatar sont nées dans un autre pays"
 },
 "work-youth-jobless-swe": {
  "q": "Sur 100 jeunes en Suède qui veulent travailler, combien n’ont pas d’emploi ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans. Dans le monde entier, c’est environ 13.",
  "stamp": "jeunes en Suède qui veulent travailler n’ont pas d’emploi"
 },
 "children-africa": {
  "q": "Sur 100 enfants de moins de 15 ans dans le monde, combien vivent en Afrique ?",
  "sentence": "Seules environ 19 personnes sur 100 y vivent.",
  "stamp": "enfants de moins de 15 ans vivent en Afrique"
 },
 "health-tobacco-men-bra": {
  "q": "Sur 100 hommes au Brésil, combien consomment du tabac ?",
  "sentence": "Dans le monde entier, c’est environ 33.",
  "stamp": "hommes au Brésil consomment du tabac"
 },
 "long-boys-tur": {
  "q": "Sur 100 garçons nés aujourd’hui en Turquie, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui. Dans le monde entier, c’est environ 74.",
  "stamp": "garçons nés en Turquie vivront jusqu’à 65 ans"
 },
 "work-self-ita": {
  "q": "Sur 100 personnes qui travaillent en Italie, combien travaillent à leur compte ?",
  "sentence": "Cela comprend les personnes qui aident dans un commerce ou une ferme de famille sans être payées.",
  "stamp": "personnes qui travaillent en Italie sont à leur compte"
 },
 "home-big-city": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans une ville de plus d’un million d’habitants ?",
  "sentence": "La banlieue est comptée avec la ville.",
  "stamp": "dans le monde vivent dans une ville de plus d’un million d’habitants"
 },
 "school-finished-ita": {
  "q": "Sur 100 personnes de 25 ans ou plus en Italie, combien ont terminé le lycée ?",
  "sentence": "Le lycée, c’est l’école jusqu’à environ 18 ans.",
  "stamp": "personnes de 25 ans ou plus en Italie ont terminé le lycée"
 },
 "school-degree-fra": {
  "q": "Sur 100 personnes de 25 ans ou plus en France, combien ont un diplôme universitaire ?",
  "sentence": "Donc environ 75 n’en ont pas.",
  "stamp": "personnes de 25 ans ou plus en France ont un diplôme universitaire"
 },
 "death-illness-nga": {
  "q": "Sur 100 décès au Nigeria, combien sont dus à des maladies qui ne s’attrapent pas, comme les maladies du cœur ?",
  "sentence": "Dans le monde entier, c’est environ 74.",
  "stamp": "décès au Nigeria sont dus à des maladies qui ne s’attrapent pas"
 },
 "live-latin-america": {
  "q": "Sur 100 personnes dans le monde, combien vivent en Amérique latine ou dans les Caraïbes ?",
  "sentence": "Le Brésil y est le pays le plus peuplé, puis le Mexique.",
  "stamp": "vivent en Amérique latine ou dans les Caraïbes"
 },
 "money-830-col": {
  "q": "Sur 100 personnes en Colombie, combien vivent avec moins de 8,30 dollars par jour ?",
  "sentence": "Les dollars sont ajustés selon ce que l’argent permet d’acheter sur place.",
  "stamp": "en Colombie vivent avec moins de 8,30 dollars par jour"
 },
 "health-tobacco-men-tur": {
  "q": "Sur 100 hommes en Turquie, combien consomment du tabac ?",
  "sentence": "Dans le monde entier, c’est environ 33.",
  "stamp": "hommes en Turquie consomment du tabac"
 },
 "people-born-abroad-usa": {
  "q": "Sur 100 personnes aux États-Unis, combien sont nées dans un autre pays ?",
  "sentence": "Dans le monde entier, c’est seulement environ 4.",
  "stamp": "aux États-Unis sont nées dans un autre pays"
 },
 "old-china": {
  "q": "Sur 100 personnes de 65 ans ou plus dans le monde, combien vivent en Chine ?",
  "sentence": "Environ 17 personnes sur 100, tous âges confondus, y vivent.",
  "stamp": "personnes de 65 ans ou plus vivent en Chine"
 },
 "teach-primary-sen": {
  "q": "Sur 100 enseignants à l’école primaire au Sénégal, combien sont des femmes ?",
  "sentence": "Donc environ 64 sont des hommes.",
  "stamp": "enseignants à l’école primaire au Sénégal sont des femmes"
 },
 "people-ministers-fin": {
  "q": "Sur 100 ministres en Finlande, combien sont des femmes ?",
  "sentence": "Compté en 2025. Dans le monde entier, c’est environ 22.",
  "stamp": "ministres en Finlande sont des femmes"
 },
 "live-spanish": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays où l’espagnol est une langue officielle ?",
  "sentence": "Le Mexique est le plus peuplé de ces pays.",
  "stamp": "vivent là où l’espagnol est une langue officielle"
 },
 "work-women-active-tur": {
  "q": "Sur 100 femmes en Turquie, combien ont un emploi ou en cherchent un ?",
  "sentence": "Les femmes de 15 ans ou plus. Dans le monde entier, c’est environ 49.",
  "stamp": "femmes en Turquie ont un emploi ou en cherchent un"
 },
 "money-account-phl": {
  "q": "Sur 100 adultes aux Philippines, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, pas besoin d’agence bancaire.",
  "stamp": "adultes aux Philippines ont un compte en banque ou d’argent mobile"
 },
 "work-youth-jobless": {
  "q": "Sur 100 jeunes dans le monde qui veulent travailler, combien n’ont pas d’emploi ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans.",
  "stamp": "jeunes dans le monde qui veulent travailler n’ont pas d’emploi"
 },
 "school-degree-bra": {
  "q": "Sur 100 personnes de 25 ans ou plus au Brésil, combien ont un diplôme universitaire ?",
  "sentence": "Donc environ 83 n’en ont pas.",
  "stamp": "personnes de 25 ans ou plus au Brésil ont un diplôme universitaire"
 },
 "internet-china": {
  "q": "Sur 100 personnes qui utilisent Internet dans le monde, combien vivent en Chine ?",
  "sentence": "Aucun pays n’a plus d’internautes.",
  "stamp": "internautes vivent en Chine"
 },
 "school-finished-usa": {
  "q": "Sur 100 personnes de 25 ans ou plus aux États-Unis, combien ont terminé le lycée ?",
  "sentence": "Le lycée, c’est l’école jusqu’à environ 18 ans.",
  "stamp": "personnes de 25 ans ou plus aux États-Unis ont terminé le lycée"
 },
 "long-girls-nga": {
  "q": "Sur 100 filles nées aujourd’hui au Nigeria, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui. Dans le monde entier, c’est environ 83.",
  "stamp": "filles nées au Nigeria vivront jusqu’à 65 ans"
 },
 "dark-south-of-sahara": {
  "q": "Sur 100 personnes sans électricité à la maison dans le monde, combien vivent en Afrique au sud du Sahara ?",
  "sentence": "Seules environ 16 personnes sur 100 y vivent.",
  "stamp": "personnes sans électricité vivent en Afrique au sud du Sahara"
 },
 "home-largest-city-per": {
  "q": "Sur 100 personnes qui vivent en ville au Pérou, combien vivent à Lima ?",
  "sentence": "La banlieue de Lima est comptée avec la ville.",
  "stamp": "citadins au Pérou vivent à Lima"
 },
 "school-read-eth": {
  "q": "Sur 100 adultes en Éthiopie, combien savent lire et écrire ?",
  "sentence": "Ici, « adultes » veut dire toutes les personnes de 15 ans ou plus.",
  "stamp": "adultes en Éthiopie savent lire et écrire"
 },
 "people-born-abroad-aus": {
  "q": "Sur 100 personnes en Australie, combien sont nées dans un autre pays ?",
  "sentence": "Dans le monde entier, c’est seulement environ 4.",
  "stamp": "en Australie sont nées dans un autre pays"
 },
 "work-managers-jpn": {
  "q": "Sur 100 managers au Japon, combien sont des femmes ?",
  "sentence": "On compte les chefs intermédiaires et les grands patrons.",
  "stamp": "managers au Japon sont des femmes"
 },
 "people-ministers-tur": {
  "q": "Sur 100 ministres en Turquie, combien sont des femmes ?",
  "sentence": "Compté en 2025. Dans le monde entier, c’est environ 22.",
  "stamp": "ministres en Turquie sont des femmes"
 },
 "youth-neither-bra": {
  "q": "Sur 100 jeunes au Brésil, combien ne sont ni à l’école, ni au travail, ni en formation ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans.",
  "stamp": "jeunes au Brésil ne sont ni à l’école, ni au travail, ni en formation"
 },
 "home-internet-tur": {
  "q": "Sur 100 personnes en Turquie, combien utilisent Internet ?",
  "sentence": "Les 10 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "en Turquie utilisent Internet"
 },
 "money-830-bra": {
  "q": "Sur 100 personnes au Brésil, combien vivent avec moins de 8,30 dollars par jour ?",
  "sentence": "Les dollars sont ajustés selon ce que l’argent permet d’acheter sur place.",
  "stamp": "au Brésil vivent avec moins de 8,30 dollars par jour"
 },
 "long-boys-usa": {
  "q": "Sur 100 garçons nés aujourd’hui aux États-Unis, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui. Dans le monde entier, c’est environ 74.",
  "stamp": "garçons nés aux États-Unis vivront jusqu’à 65 ans"
 },
 "work-services-ind": {
  "q": "Sur 100 personnes qui travaillent en Inde, combien sont dans les services, comme les magasins, les écoles et les bureaux ?",
  "sentence": "Les services couvrent le commerce, les transports, les hôtels, l’enseignement, la santé et le travail de bureau.",
  "stamp": "personnes qui travaillent en Inde sont dans les services"
 },
 "work-farming-tha": {
  "q": "Sur 100 personnes qui travaillent en Thaïlande, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi le travail en forêt et la pêche.",
  "stamp": "personnes qui travaillent en Thaïlande sont dans l’agriculture"
 },
 "work-managers-ita": {
  "q": "Sur 100 managers en Italie, combien sont des femmes ?",
  "sentence": "On compte les chefs intermédiaires et les grands patrons.",
  "stamp": "managers en Italie sont des femmes"
 },
 "work-short-week-deu": {
  "q": "Sur 100 personnes qui travaillent en Allemagne, combien travaillent moins de 35 heures par semaine ?",
  "sentence": "Les 56 autres travaillent 35 heures ou plus.",
  "stamp": "personnes qui travaillent en Allemagne font moins de 35 heures par semaine"
 },
 "home-city-usa": {
  "q": "Sur 100 personnes aux États-Unis, combien vivent en ville ?",
  "sentence": "Les 20 autres vivent à la campagne.",
  "stamp": "aux États-Unis vivent en ville"
 },
 "people-children-fra": {
  "q": "Sur 100 personnes en France, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "en France sont des enfants de moins de 15 ans"
 },
 "work-youth-jobless-zaf": {
  "q": "Sur 100 jeunes en Afrique du Sud qui veulent travailler, combien n’ont pas d’emploi ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans. Dans le monde entier, c’est environ 13.",
  "stamp": "jeunes en Afrique du Sud qui veulent travailler n’ont pas d’emploi"
 },
 "poor-south-of-sahara": {
  "q": "Sur 100 personnes qui vivent avec moins de 3 dollars par jour dans le monde, combien vivent en Afrique au sud du Sahara ?",
  "sentence": "Les dollars sont ajustés selon ce que l’argent permet d’acheter dans chaque pays.",
  "stamp": "personnes avec moins de 3 dollars par jour vivent en Afrique au sud du Sahara"
 },
 "teach-university-gbr": {
  "q": "Sur 100 profs d’université au Royaume-Uni, combien sont des femmes ?",
  "sentence": "Donc environ 52 sont des hommes.",
  "stamp": "profs d’université au Royaume-Uni sont des femmes"
 },
 "school-finished-tur": {
  "q": "Sur 100 personnes de 25 ans ou plus en Turquie, combien ont terminé le lycée ?",
  "sentence": "Le lycée, c’est l’école jusqu’à environ 18 ans.",
  "stamp": "personnes de 25 ans ou plus en Turquie ont terminé le lycée"
 },
 "home-big-city-ind": {
  "q": "Sur 100 personnes en Inde, combien vivent dans une ville de plus d’un million d’habitants ?",
  "sentence": "La banlieue est comptée avec la ville.",
  "stamp": "en Inde vivent dans une ville de plus d’un million d’habitants"
 },
 "teach-secondary": {
  "q": "Sur 100 profs de collège et de lycée dans le monde, combien sont des femmes ?",
  "sentence": "Donc environ 44 sont des hommes.",
  "stamp": "profs de collège et de lycée dans le monde sont des femmes"
 },
 "countryside-india": {
  "q": "Sur 100 personnes qui vivent à la campagne dans le monde, combien vivent en Inde ?",
  "sentence": "En Inde même, environ 64 personnes sur 100 vivent à la campagne.",
  "stamp": "personnes à la campagne vivent en Inde"
 },
 "home-soap-eth": {
  "q": "Sur 100 personnes en Éthiopie, combien ont du savon et de l’eau à la maison pour se laver les mains ?",
  "sentence": "Donc environ 94 n’en ont pas.",
  "stamp": "en Éthiopie ont du savon et de l’eau à la maison"
 },
 "health-food-ken": {
  "q": "Sur 100 personnes au Kenya, combien ne sont pas sûres d’avoir toujours assez de bonne nourriture ?",
  "sentence": "À un moment de l’année, l’argent a manqué pour ça.",
  "stamp": "au Kenya ne sont pas sûres d’avoir toujours assez de bonne nourriture"
 },
 "work-farming-tur": {
  "q": "Sur 100 personnes qui travaillent en Turquie, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi le travail en forêt et la pêche.",
  "stamp": "personnes qui travaillent en Turquie sont dans l’agriculture"
 },
 "health-tobacco-women-fra": {
  "q": "Sur 100 femmes en France, combien consomment du tabac ?",
  "sentence": "Dans le monde entier, c’est environ 7.",
  "stamp": "femmes en France consomment du tabac"
 },
 "live-no-coast": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays sans accès à la mer ?",
  "sentence": "L’Éthiopie est le plus peuplé de ces pays.",
  "stamp": "vivent dans un pays sans accès à la mer"
 },
 "work-short-week-tur": {
  "q": "Sur 100 personnes qui travaillent en Turquie, combien travaillent moins de 35 heures par semaine ?",
  "sentence": "Les 76 autres travaillent 35 heures ou plus.",
  "stamp": "personnes qui travaillent en Turquie font moins de 35 heures par semaine"
 },
 "home-largest-city-gbr": {
  "q": "Sur 100 personnes qui vivent en ville au Royaume-Uni, combien vivent à Londres ?",
  "sentence": "La banlieue de Londres est comptée avec la ville.",
  "stamp": "citadins au Royaume-Uni vivent à Londres"
 },
 "home-internet-bgd": {
  "q": "Sur 100 personnes au Bangladesh, combien utilisent Internet ?",
  "sentence": "Les 47 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "au Bangladesh utilisent Internet"
 },
 "work-managers-ind": {
  "q": "Sur 100 managers en Inde, combien sont des femmes ?",
  "sentence": "On compte les chefs intermédiaires et les grands patrons.",
  "stamp": "managers en Inde sont des femmes"
 },
 "health-food-usa": {
  "q": "Sur 100 personnes aux États-Unis, combien ne sont pas sûres d’avoir toujours assez de bonne nourriture ?",
  "sentence": "À un moment de l’année, l’argent a manqué pour ça.",
  "stamp": "aux États-Unis ne sont pas sûres d’avoir toujours assez de bonne nourriture"
 },
 "home-city-ita": {
  "q": "Sur 100 personnes en Italie, combien vivent en ville ?",
  "sentence": "Les 30 autres vivent à la campagne.",
  "stamp": "en Italie vivent en ville"
 },
 "health-diabetes-egy": {
  "q": "Sur 100 adultes en Égypte, combien ont du diabète ?",
  "sentence": "Dans le monde entier, c’est environ 11.",
  "stamp": "adultes en Égypte ont du diabète"
 },
 "school-finished-gbr": {
  "q": "Sur 100 personnes de 25 ans ou plus au Royaume-Uni, combien ont terminé le lycée ?",
  "sentence": "Le lycée, c’est l’école jusqu’à environ 18 ans.",
  "stamp": "personnes de 25 ans ou plus au Royaume-Uni ont terminé le lycée"
 },
 "youth-neither-ind": {
  "q": "Sur 100 jeunes en Inde, combien ne sont ni à l’école, ni au travail, ni en formation ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans.",
  "stamp": "jeunes en Inde ne sont ni à l’école, ni au travail, ni en formation"
 },
 "work-managers-usa": {
  "q": "Sur 100 managers aux États-Unis, combien sont des femmes ?",
  "sentence": "On compte les chefs intermédiaires et les grands patrons.",
  "stamp": "managers aux États-Unis sont des femmes"
 },
 "home-big-city-tur": {
  "q": "Sur 100 personnes en Turquie, combien vivent dans une ville de plus d’un million d’habitants ?",
  "sentence": "La banlieue est comptée avec la ville.",
  "stamp": "en Turquie vivent dans une ville de plus d’un million d’habitants"
 },
 "health-tobacco-men": {
  "q": "Sur 100 hommes dans le monde, combien consomment du tabac ?",
  "sentence": "Cigarettes, chicha et tabac à chiquer comptent tous.",
  "stamp": "hommes dans le monde consomment du tabac"
 },
 "people-children-ita": {
  "q": "Sur 100 personnes en Italie, combien sont des enfants de moins de 15 ans ?",
  "sentence": "On compte tout le monde, des nouveau-nés aux jeunes de 14 ans.",
  "stamp": "en Italie sont des enfants de moins de 15 ans"
 },
 "work-women-active-mdg": {
  "q": "Sur 100 femmes à Madagascar, combien ont un emploi ou en cherchent un ?",
  "sentence": "Les femmes de 15 ans ou plus. Dans le monde entier, c’est environ 49.",
  "stamp": "femmes à Madagascar ont un emploi ou en cherchent un"
 },
 "home-internet-ita": {
  "q": "Sur 100 personnes en Italie, combien utilisent Internet ?",
  "sentence": "Les 10 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "en Italie utilisent Internet"
 },
 "teach-university-phl": {
  "q": "Sur 100 profs d’université aux Philippines, combien sont des femmes ?",
  "sentence": "Donc environ 49 sont des hommes.",
  "stamp": "profs d’université aux Philippines sont des femmes"
 },
 "internet-india": {
  "q": "Sur 100 personnes qui utilisent Internet dans le monde, combien vivent en Inde ?",
  "sentence": "Seule la Chine compte plus d’internautes.",
  "stamp": "internautes vivent en Inde"
 },
 "home-largest-city-tha": {
  "q": "Sur 100 personnes qui vivent en ville en Thaïlande, combien vivent à Bangkok ?",
  "sentence": "La banlieue de Bangkok est comptée avec la ville.",
  "stamp": "citadins en Thaïlande vivent à Bangkok"
 },
 "long-girls": {
  "q": "Sur 100 filles nées aujourd’hui dans le monde, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui à chaque âge.",
  "stamp": "filles nées dans le monde vivront jusqu’à 65 ans"
 },
 "babies-africa": {
  "q": "Sur 100 bébés qui naissent dans le monde, combien naissent en Afrique ?",
  "sentence": "Seules environ 19 personnes sur 100 y vivent.",
  "stamp": "bébés naissent en Afrique"
 },
 "money-830": {
  "q": "Sur 100 personnes dans le monde, combien vivent avec moins de 8,30 dollars par jour ?",
  "sentence": "Les dollars sont ajustés selon ce que l’argent permet d’acheter dans chaque pays.",
  "stamp": "dans le monde vivent avec moins de 8,30 dollars par jour"
 },
 "school-degree-ita": {
  "q": "Sur 100 personnes de 25 ans ou plus en Italie, combien ont un diplôme universitaire ?",
  "sentence": "Donc environ 82 n’en ont pas.",
  "stamp": "personnes de 25 ans ou plus en Italie ont un diplôme universitaire"
 },
 "home-big-city-aus": {
  "q": "Sur 100 personnes en Australie, combien vivent dans une ville de plus d’un million d’habitants ?",
  "sentence": "La banlieue est comptée avec la ville.",
  "stamp": "en Australie vivent dans une ville de plus d’un million d’habitants"
 },
 "work-boss-bra": {
  "q": "Sur 100 entreprises au Brésil, combien ont une femme à leur tête ?",
  "sentence": "Les entreprises d’au moins cinq salariés. Dans le monde entier, c’est environ 20.",
  "stamp": "entreprises au Brésil ont une femme à leur tête"
 },
 "live-g7": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un des pays du G7 ?",
  "sentence": "Les États-Unis, le Canada, le Royaume-Uni, la France, l’Allemagne, l’Italie et le Japon.",
  "stamp": "vivent dans un pays du G7"
 },
 "people-parliament-usa": {
  "q": "Sur 100 parlementaires aux États-Unis, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 71 sièges sur 100 à la Chambre des représentants.",
  "stamp": "parlementaires aux États-Unis sont des femmes"
 },
 "home-internet-phl": {
  "q": "Sur 100 personnes aux Philippines, combien utilisent Internet ?",
  "sentence": "Les 33 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "aux Philippines utilisent Internet"
 },
 "work-youth-jobless-esp": {
  "q": "Sur 100 jeunes en Espagne qui veulent travailler, combien n’ont pas d’emploi ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans. Dans le monde entier, c’est environ 13.",
  "stamp": "jeunes en Espagne qui veulent travailler n’ont pas d’emploi"
 },
 "work-farming-pol": {
  "q": "Sur 100 personnes qui travaillent en Pologne, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi le travail en forêt et la pêche.",
  "stamp": "personnes qui travaillent en Pologne sont dans l’agriculture"
 },
 "old-europe": {
  "q": "Sur 100 personnes de 65 ans ou plus dans le monde, combien vivent en Europe ?",
  "sentence": "Seules environ 9 personnes sur 100, tous âges confondus, y vivent.",
  "stamp": "personnes de 65 ans ou plus vivent en Europe"
 },
 "people-born-abroad-swe": {
  "q": "Sur 100 personnes en Suède, combien sont nées dans un autre pays ?",
  "sentence": "Dans le monde entier, c’est seulement environ 4.",
  "stamp": "en Suède sont nées dans un autre pays"
 },
 "death-injury-tur": {
  "q": "Sur 100 décès en Turquie, combien sont dus à une blessure, comme un accident de la route ou une chute ?",
  "sentence": "Dans le monde entier, c’est environ 8.",
  "stamp": "décès en Turquie sont dus à une blessure"
 },
 "school-read-tza": {
  "q": "Sur 100 adultes en Tanzanie, combien savent lire et écrire ?",
  "sentence": "Ici, « adultes » veut dire toutes les personnes de 15 ans ou plus.",
  "stamp": "adultes en Tanzanie savent lire et écrire"
 },
 "work-women-active": {
  "q": "Sur 100 femmes dans le monde, combien ont un emploi ou en cherchent un ?",
  "sentence": "Les femmes de 15 ans ou plus. Pour les hommes, c’est environ 73.",
  "stamp": "femmes dans le monde ont un emploi ou en cherchent un"
 },
 "work-youth-jobless-deu": {
  "q": "Sur 100 jeunes en Allemagne qui veulent travailler, combien n’ont pas d’emploi ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans. Dans le monde entier, c’est environ 13.",
  "stamp": "jeunes en Allemagne qui veulent travailler n’ont pas d’emploi"
 },
 "work-services-usa": {
  "q": "Sur 100 personnes qui travaillent aux États-Unis, combien sont dans les services, comme les magasins, les écoles et les bureaux ?",
  "sentence": "Les services couvrent le commerce, les transports, les hôtels, l’enseignement, la santé et le travail de bureau.",
  "stamp": "personnes qui travaillent aux États-Unis sont dans les services"
 },
 "city-china": {
  "q": "Sur 100 personnes qui vivent en ville dans le monde, combien vivent en Chine ?",
  "sentence": "Aucun pays n’a plus de citadins.",
  "stamp": "citadins vivent en Chine"
 },
 "school-degree-ind": {
  "q": "Sur 100 personnes de 25 ans ou plus en Inde, combien ont un diplôme universitaire ?",
  "sentence": "Donc environ 85 n’en ont pas.",
  "stamp": "personnes de 25 ans ou plus en Inde ont un diplôme universitaire"
 },
 "teach-secondary-rus": {
  "q": "Sur 100 profs de collège et de lycée en Russie, combien sont des femmes ?",
  "sentence": "Donc environ 15 sont des hommes.",
  "stamp": "profs de collège et de lycée en Russie sont des femmes"
 },
 "live-commonwealth": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays du Commonwealth ?",
  "sentence": "Il compte 56 pays, la plupart autrefois dirigés par les Britanniques. L’Inde est le plus grand.",
  "stamp": "vivent dans le Commonwealth"
 },
 "work-self-grc": {
  "q": "Sur 100 personnes qui travaillent en Grèce, combien travaillent à leur compte ?",
  "sentence": "Cela comprend les personnes qui aident dans un commerce ou une ferme de famille sans être payées.",
  "stamp": "personnes qui travaillent en Grèce sont à leur compte"
 },
 "teach-university-ita": {
  "q": "Sur 100 profs d’université en Italie, combien sont des femmes ?",
  "sentence": "Donc environ 60 sont des hommes.",
  "stamp": "profs d’université en Italie sont des femmes"
 },
 "long-girls-rus": {
  "q": "Sur 100 filles nées aujourd’hui en Russie, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui. Dans le monde entier, c’est environ 83.",
  "stamp": "filles nées en Russie vivront jusqu’à 65 ans"
 },
 "work-boss-kor": {
  "q": "Sur 100 entreprises en Corée du Sud, combien ont une femme à leur tête ?",
  "sentence": "Les entreprises d’au moins cinq salariés. Dans le monde entier, c’est environ 20.",
  "stamp": "entreprises en Corée du Sud ont une femme à leur tête"
 },
 "work-women-active-ind": {
  "q": "Sur 100 femmes en Inde, combien ont un emploi ou en cherchent un ?",
  "sentence": "Les femmes de 15 ans ou plus. Dans le monde entier, c’est environ 49.",
  "stamp": "femmes en Inde ont un emploi ou en cherchent un"
 },
 "school-read-sen": {
  "q": "Sur 100 adultes au Sénégal, combien savent lire et écrire ?",
  "sentence": "Ici, « adultes » veut dire toutes les personnes de 15 ans ou plus.",
  "stamp": "adultes au Sénégal savent lire et écrire"
 },
 "death-illness-egy": {
  "q": "Sur 100 décès en Égypte, combien sont dus à des maladies qui ne s’attrapent pas, comme les maladies du cœur ?",
  "sentence": "Dans le monde entier, c’est environ 74.",
  "stamp": "décès en Égypte sont dus à des maladies qui ne s’attrapent pas"
 },
 "home-internet-cod": {
  "q": "Sur 100 personnes en République démocratique du Congo, combien utilisent Internet ?",
  "sentence": "Les 80 autres n’ont pas utilisé Internet au cours des trois derniers mois.",
  "stamp": "en République démocratique du Congo utilisent Internet"
 },
 "school-degree-usa": {
  "q": "Sur 100 personnes de 25 ans ou plus aux États-Unis, combien ont un diplôme universitaire ?",
  "sentence": "Donc environ 61 n’en ont pas.",
  "stamp": "personnes de 25 ans ou plus aux États-Unis ont un diplôme universitaire"
 },
 "health-tobacco-men-idn": {
  "q": "Sur 100 hommes en Indonésie, combien consomment du tabac ?",
  "sentence": "Dans le monde entier, c’est environ 33.",
  "stamp": "hommes en Indonésie consomment du tabac"
 },
 "home-largest-city-egy": {
  "q": "Sur 100 personnes qui vivent en ville en Égypte, combien vivent au Caire ?",
  "sentence": "La banlieue du Caire est comptée avec la ville.",
  "stamp": "citadins en Égypte vivent au Caire"
 },
 "live-mediterranean": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays au bord de la mer Méditerranée ?",
  "sentence": "L’Égypte, la Turquie et la France sont les plus peuplés de ces pays.",
  "stamp": "vivent dans un pays au bord de la Méditerranée"
 },
 "people-parliament-ita": {
  "q": "Sur 100 parlementaires en Italie, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 67 sièges sur 100 à la Chambre des députés.",
  "stamp": "parlementaires en Italie sont des femmes"
 },
 "work-boss-tha": {
  "q": "Sur 100 entreprises en Thaïlande, combien ont une femme à leur tête ?",
  "sentence": "Les entreprises d’au moins cinq salariés. Dans le monde entier, c’est environ 20.",
  "stamp": "entreprises en Thaïlande ont une femme à leur tête"
 },
 "home-cooking-mex": {
  "q": "Sur 100 personnes au Mexique, combien cuisinent avec un combustible propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 12 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "au Mexique cuisinent avec un combustible propre"
 },
 "people-65-grc": {
  "q": "Sur 100 personnes en Grèce, combien ont 65 ans ou plus ?",
  "sentence": "Les 76 autres ont moins de 65 ans.",
  "stamp": "en Grèce ont 65 ans ou plus"
 },
 "health-diabetes": {
  "q": "Sur 100 adultes dans le monde, combien ont du diabète ?",
  "sentence": "Avec le diabète, il y a trop de sucre dans le sang.",
  "stamp": "adultes dans le monde ont du diabète"
 },
 "children-india": {
  "q": "Sur 100 enfants de moins de 15 ans dans le monde, combien vivent en Inde ?",
  "sentence": "Aucun pays n’a plus d’enfants.",
  "stamp": "enfants de moins de 15 ans vivent en Inde"
 },
 "school-finished-vnm": {
  "q": "Sur 100 personnes de 25 ans ou plus au Vietnam, combien ont terminé le lycée ?",
  "sentence": "Le lycée, c’est l’école jusqu’à environ 18 ans.",
  "stamp": "personnes de 25 ans ou plus au Vietnam ont terminé le lycée"
 },
 "long-boys-zaf": {
  "q": "Sur 100 garçons nés aujourd’hui en Afrique du Sud, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui. Dans le monde entier, c’est environ 74.",
  "stamp": "garçons nés en Afrique du Sud vivront jusqu’à 65 ans"
 },
 "work-boss": {
  "q": "Sur 100 entreprises dans le monde, combien ont une femme à leur tête ?",
  "sentence": "Les entreprises d’au moins cinq salariés.",
  "stamp": "entreprises dans le monde ont une femme à leur tête"
 },
 "people-ministers-jpn": {
  "q": "Sur 100 ministres au Japon, combien sont des femmes ?",
  "sentence": "Compté en 2025. Dans le monde entier, c’est environ 22.",
  "stamp": "ministres au Japon sont des femmes"
 },
 "home-soap-ind": {
  "q": "Sur 100 personnes en Inde, combien ont du savon et de l’eau à la maison pour se laver les mains ?",
  "sentence": "Donc environ 10 n’en ont pas.",
  "stamp": "en Inde ont du savon et de l’eau à la maison"
 },
 "death-injury-mex": {
  "q": "Sur 100 décès au Mexique, combien sont dus à une blessure, comme un accident de la route ou une chute ?",
  "sentence": "Dans le monde entier, c’est environ 8.",
  "stamp": "décès au Mexique sont dus à une blessure"
 },
 "money-account-egy": {
  "q": "Sur 100 adultes en Égypte, combien ont un compte en banque ou un compte d’argent mobile ?",
  "sentence": "Un compte d’argent mobile se trouve sur un téléphone, pas besoin d’agence bancaire.",
  "stamp": "adultes en Égypte ont un compte en banque ou d’argent mobile"
 },
 "home-largest-city-arg": {
  "q": "Sur 100 personnes qui vivent en ville en Argentine, combien vivent à Buenos Aires ?",
  "sentence": "La banlieue de Buenos Aires est comptée avec la ville.",
  "stamp": "citadins en Argentine vivent à Buenos Aires"
 },
 "teach-university-rus": {
  "q": "Sur 100 profs d’université en Russie, combien sont des femmes ?",
  "sentence": "Donc environ 34 sont des hommes.",
  "stamp": "profs d’université en Russie sont des femmes"
 },
 "youth-neither-ita": {
  "q": "Sur 100 jeunes en Italie, combien ne sont ni à l’école, ni au travail, ni en formation ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans.",
  "stamp": "jeunes en Italie ne sont ni à l’école, ni au travail, ni en formation"
 },
 "money-830-chn": {
  "q": "Sur 100 personnes en Chine, combien vivent avec moins de 8,30 dollars par jour ?",
  "sentence": "Les dollars sont ajustés selon ce que l’argent permet d’acheter sur place.",
  "stamp": "en Chine vivent avec moins de 8,30 dollars par jour"
 },
 "people-65-tur": {
  "q": "Sur 100 personnes en Turquie, combien ont 65 ans ou plus ?",
  "sentence": "Les 89 autres ont moins de 65 ans.",
  "stamp": "en Turquie ont 65 ans ou plus"
 },
 "home-big-city-jpn": {
  "q": "Sur 100 personnes au Japon, combien vivent dans une ville de plus d’un million d’habitants ?",
  "sentence": "La banlieue est comptée avec la ville.",
  "stamp": "au Japon vivent dans une ville de plus d’un million d’habitants"
 },
 "death-illness": {
  "q": "Sur 100 décès dans le monde, combien sont dus à des maladies qui ne s’attrapent pas, comme les maladies du cœur ?",
  "sentence": "Les maladies du cœur arrivent en tête, puis le cancer.",
  "stamp": "décès dans le monde sont dus à des maladies qui ne s’attrapent pas"
 },
 "live-drive-left": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays où l’on roule à gauche ?",
  "sentence": "L’Inde, l’Indonésie, le Pakistan et le Japon en font partie.",
  "stamp": "vivent là où l’on roule à gauche"
 },
 "teach-primary-bra": {
  "q": "Sur 100 enseignants à l’école primaire au Brésil, combien sont des femmes ?",
  "sentence": "Donc environ 11 sont des hommes.",
  "stamp": "enseignants à l’école primaire au Brésil sont des femmes"
 },
 "work-women-active-vnm": {
  "q": "Sur 100 femmes au Vietnam, combien ont un emploi ou en cherchent un ?",
  "sentence": "Les femmes de 15 ans ou plus. Dans le monde entier, c’est environ 49.",
  "stamp": "femmes au Vietnam ont un emploi ou en cherchent un"
 },
 "people-ministers-ita": {
  "q": "Sur 100 ministres en Italie, combien sont des femmes ?",
  "sentence": "Compté en 2025. Dans le monde entier, c’est environ 22.",
  "stamp": "ministres en Italie sont des femmes"
 },
 "health-diabetes-usa": {
  "q": "Sur 100 adultes aux États-Unis, combien ont du diabète ?",
  "sentence": "Dans le monde entier, c’est environ 11.",
  "stamp": "adultes aux États-Unis ont du diabète"
 },
 "home-largest-city-mex": {
  "q": "Sur 100 personnes qui vivent en ville au Mexique, combien vivent à Mexico ?",
  "sentence": "La banlieue de Mexico est comptée avec la ville.",
  "stamp": "citadins au Mexique vivent à Mexico"
 },
 "people-parliament-sen": {
  "q": "Sur 100 parlementaires au Sénégal, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 59 sièges sur 100 à l’Assemblée nationale.",
  "stamp": "parlementaires au Sénégal sont des femmes"
 },
 "work-youth-jobless-ind": {
  "q": "Sur 100 jeunes en Inde qui veulent travailler, combien n’ont pas d’emploi ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans. Dans le monde entier, c’est environ 13.",
  "stamp": "jeunes en Inde qui veulent travailler n’ont pas d’emploi"
 },
 "health-food": {
  "q": "Sur 100 personnes dans le monde, combien ne sont pas sûres d’avoir toujours assez de bonne nourriture ?",
  "sentence": "À un moment de l’année, l’argent a manqué pour ça.",
  "stamp": "dans le monde ne sont pas sûres d’avoir toujours assez de bonne nourriture"
 },
 "long-boys-ita": {
  "q": "Sur 100 garçons nés aujourd’hui en Italie, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui. Dans le monde entier, c’est environ 74.",
  "stamp": "garçons nés en Italie vivront jusqu’à 65 ans"
 },
 "school-degree-chn": {
  "q": "Sur 100 personnes de 25 ans ou plus en Chine, combien ont un diplôme universitaire ?",
  "sentence": "Donc environ 92 n’en ont pas.",
  "stamp": "personnes de 25 ans ou plus en Chine ont un diplôme universitaire"
 },
 "school-finished-prt": {
  "q": "Sur 100 personnes de 25 ans ou plus au Portugal, combien ont terminé le lycée ?",
  "sentence": "Le lycée, c’est l’école jusqu’à environ 18 ans.",
  "stamp": "personnes de 25 ans ou plus au Portugal ont terminé le lycée"
 },
 "work-women-sau": {
  "q": "Sur 100 personnes actives en Arabie saoudite, combien sont des femmes ?",
  "sentence": "La population active compte toutes les personnes qui ont un emploi ou en cherchent un.",
  "stamp": "personnes actives en Arabie saoudite sont des femmes"
 },
 "work-self-bra": {
  "q": "Sur 100 personnes qui travaillent au Brésil, combien travaillent à leur compte ?",
  "sentence": "Cela comprend les personnes qui aident dans un commerce ou une ferme de famille sans être payées.",
  "stamp": "personnes qui travaillent au Brésil sont à leur compte"
 },
 "home-city-tur": {
  "q": "Sur 100 personnes en Turquie, combien vivent en ville ?",
  "sentence": "Les 11 autres vivent à la campagne.",
  "stamp": "en Turquie vivent en ville"
 },
 "youth-neither-zaf": {
  "q": "Sur 100 jeunes en Afrique du Sud, combien ne sont ni à l’école, ni au travail, ni en formation ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans.",
  "stamp": "jeunes en Afrique du Sud ne sont ni à l’école, ni au travail, ni en formation"
 },
 "home-largest-city-kor": {
  "q": "Sur 100 personnes qui vivent en ville en Corée du Sud, combien vivent à Séoul ?",
  "sentence": "La banlieue de Séoul est comptée avec la ville.",
  "stamp": "citadins en Corée du Sud vivent à Séoul"
 },
 "long-boys-mex": {
  "q": "Sur 100 garçons nés aujourd’hui au Mexique, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui. Dans le monde entier, c’est environ 74.",
  "stamp": "garçons nés au Mexique vivront jusqu’à 65 ans"
 },
 "home-cooking-gha": {
  "q": "Sur 100 personnes au Ghana, combien cuisinent avec un combustible propre, comme le gaz ou l’électricité ?",
  "sentence": "Les 65 autres cuisinent avec des combustibles comme le bois, le charbon de bois ou le charbon.",
  "stamp": "au Ghana cuisinent avec un combustible propre"
 },
 "people-parliament-chn": {
  "q": "Sur 100 parlementaires en Chine, combien sont des femmes ?",
  "sentence": "Donc les hommes occupent environ 73 sièges sur 100 à l’Assemblée nationale populaire.",
  "stamp": "parlementaires en Chine sont des femmes"
 },
 "work-managers-swe": {
  "q": "Sur 100 managers en Suède, combien sont des femmes ?",
  "sentence": "On compte les chefs intermédiaires et les grands patrons.",
  "stamp": "managers en Suède sont des femmes"
 },
 "teach-secondary-mar": {
  "q": "Sur 100 profs de collège et de lycée au Maroc, combien sont des femmes ?",
  "sentence": "Donc environ 60 sont des hommes.",
  "stamp": "profs de collège et de lycée au Maroc sont des femmes"
 },
 "work-farming-mdg": {
  "q": "Sur 100 personnes qui travaillent à Madagascar, combien travaillent dans l’agriculture ?",
  "sentence": "Ici, l’agriculture comprend aussi le travail en forêt et la pêche.",
  "stamp": "personnes qui travaillent à Madagascar sont dans l’agriculture"
 },
 "long-girls-ind": {
  "q": "Sur 100 filles nées aujourd’hui en Inde, combien vivront jusqu’à 65 ans ?",
  "sentence": "Calculé avec les risques d’aujourd’hui. Dans le monde entier, c’est environ 83.",
  "stamp": "filles nées en Inde vivront jusqu’à 65 ans"
 },
 "people-born-abroad-che": {
  "q": "Sur 100 personnes en Suisse, combien sont nées dans un autre pays ?",
  "sentence": "Dans le monde entier, c’est seulement environ 4.",
  "stamp": "en Suisse sont nées dans un autre pays"
 },
 "home-largest-city-grc": {
  "q": "Sur 100 personnes qui vivent en ville en Grèce, combien vivent à Athènes ?",
  "sentence": "La banlieue d’Athènes est comptée avec la ville.",
  "stamp": "citadins en Grèce vivent à Athènes"
 },
 "live-under-50-million": {
  "q": "Sur 100 personnes dans le monde, combien vivent dans un pays de moins de 50 millions d’habitants ?",
  "sentence": "La plupart des pays sont aussi petits que ça.",
  "stamp": "vivent dans un pays de moins de 50 millions d’habitants"
 },
 "work-boss-jpn": {
  "q": "Sur 100 entreprises au Japon, combien ont une femme à leur tête ?",
  "sentence": "Les entreprises d’au moins cinq salariés. Dans le monde entier, c’est environ 20.",
  "stamp": "entreprises au Japon ont une femme à leur tête"
 },
 "people-ministers": {
  "q": "Sur 100 ministres dans le monde, combien sont des femmes ?",
  "sentence": "Compté en 2025.",
  "stamp": "ministres dans le monde sont des femmes"
 },
 "money-420": {
  "q": "Sur 100 personnes dans le monde, combien vivent avec moins de 4,20 dollars par jour ?",
  "sentence": "Les dollars sont ajustés selon ce que l’argent permet d’acheter dans chaque pays.",
  "stamp": "dans le monde vivent avec moins de 4,20 dollars par jour"
 },
 "home-big-city-gbr": {
  "q": "Sur 100 personnes au Royaume-Uni, combien vivent dans une ville de plus d’un million d’habitants ?",
  "sentence": "La banlieue est comptée avec la ville.",
  "stamp": "au Royaume-Uni vivent dans une ville de plus d’un million d’habitants"
 },
 "money-830-phl": {
  "q": "Sur 100 personnes aux Philippines, combien vivent avec moins de 8,30 dollars par jour ?",
  "sentence": "Les dollars sont ajustés selon ce que l’argent permet d’acheter sur place.",
  "stamp": "aux Philippines vivent avec moins de 8,30 dollars par jour"
 },
 "work-self-nga": {
  "q": "Sur 100 personnes qui travaillent au Nigeria, combien travaillent à leur compte ?",
  "sentence": "Cela comprend les personnes qui aident dans un commerce ou une ferme de famille sans être payées.",
  "stamp": "personnes qui travaillent au Nigeria sont à leur compte"
 },
 "youth-neither-tur": {
  "q": "Sur 100 jeunes en Turquie, combien ne sont ni à l’école, ni au travail, ni en formation ?",
  "sentence": "« Jeunes » veut dire de 15 à 24 ans.",
  "stamp": "jeunes en Turquie ne sont ni à l’école, ni au travail, ni en formation"
 },
 "death-injury": {
  "q": "Sur 100 décès dans le monde, combien sont dus à une blessure, comme un accident de la route ou une chute ?",
  "sentence": "La violence est aussi comptée ici.",
  "stamp": "décès dans le monde sont dus à une blessure"
 },
 "people-born-abroad-ita": {
  "q": "Sur 100 personnes en Italie, combien sont nées dans un autre pays ?",
  "sentence": "Dans le monde entier, c’est seulement environ 4.",
  "stamp": "en Italie sont nées dans un autre pays"
 }
};
  var D = window.TURNSOUT_DATA && window.TURNSOUT_DATA["100-of-us"], list = D && (D.puzzles || D.questions), days = {};
  if (list && list.length) for (var d = 1; d <= 1000; d++) { var t = byId[list[(d - 1) % list.length].id]; if (t) days[d] = t; }
  window.LG_PUZZLES["100-of-us"] = days;
  window.LG_PUZZLES["100-of-us.byId"] = byId;
})();
