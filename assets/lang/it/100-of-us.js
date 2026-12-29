/* Logicers: the it words of 100-of-us, one entry per puzzle (by its id), laid under every day number that plays it up to day 1000
   (build_lang.py, from assets/lang/src/puzzles-100-of-us-it.md). Day d plays puzzles[(d - 1) % stock], as in the game's own script, so a
   puzzle that comes round again keeps its words. Do not edit by hand: change the doc, rebuild. */
window.LG_PUZZLES = window.LG_PUZZLES || {};
(function () {
  var byId = {
 "live-india": {
  "q": "Su 100 persone nel mondo, quante vivono in India?",
  "sentence": "Nessun Paese ha più abitanti.",
  "stamp": "vivono in India"
 },
 "live-high-income": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese ad alto reddito?",
  "sentence": "Alto reddito è il gruppo dei Paesi più ricchi della Banca mondiale.",
  "stamp": "vivono in un Paese ad alto reddito"
 },
 "live-africa": {
  "q": "Su 100 persone nel mondo, quante vivono in Africa?",
  "sentence": "Intendiamo tutto il continente, dal Marocco al Sudafrica.",
  "stamp": "vivono in Africa"
 },
 "live-eu": {
  "q": "Su 100 persone nel mondo, quante vivono nell'Unione europea?",
  "sentence": "Sono tutti e 27 i Paesi membri insieme.",
  "stamp": "vivono nell'Unione europea"
 },
 "live-asia": {
  "q": "Su 100 persone nel mondo, quante vivono in Asia?",
  "sentence": "In Asia vivono più persone che in tutti gli altri continenti messi insieme.",
  "stamp": "vivono in Asia"
 },
 "live-india-china": {
  "q": "Su 100 persone nel mondo, quante vivono in India o in Cina?",
  "sentence": "Più di una persona su tre vive in questi due soli Paesi.",
  "stamp": "vivono in India o in Cina"
 },
 "live-americas": {
  "q": "Su 100 persone nel mondo, quante vivono nelle Americhe?",
  "sentence": "Sono l'America del Nord, quella Centrale e quella del Sud, con i Caraibi.",
  "stamp": "vivono nelle Americhe"
 },
 "live-low-income": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese a basso reddito?",
  "sentence": "Basso reddito è il gruppo dei Paesi più poveri della Banca mondiale.",
  "stamp": "vivono in un Paese a basso reddito"
 },
 "live-europe": {
  "q": "Su 100 persone nel mondo, quante vivono in Europa?",
  "sentence": "Qui la Russia è contata come parte dell'Europa.",
  "stamp": "vivono in Europa"
 },
 "live-china": {
  "q": "Su 100 persone nel mondo, quante vivono in Cina?",
  "sentence": "Solo l'India ha più abitanti.",
  "stamp": "vivono in Cina"
 },
 "live-middle-income": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese a reddito medio?",
  "sentence": "La maggior parte delle persone vive in Paesi né ricchi né poveri.",
  "stamp": "vivono in un Paese a reddito medio"
 },
 "live-ten-biggest": {
  "q": "Su 100 persone nel mondo, quante vivono nei dieci Paesi con più abitanti?",
  "sentence": "Le altre 43 sono distribuite in più di 200 Paesi e territori.",
  "stamp": "vivono nei dieci Paesi più popolosi"
 },
 "home-electricity": {
  "q": "Su 100 persone nel mondo, quante hanno la corrente elettrica in casa?",
  "sentence": "Quindi circa 8 su 100 vivono ancora senza.",
  "stamp": "hanno la corrente in casa"
 },
 "people-children": {
  "q": "Su 100 persone nel mondo, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "hanno meno di 15 anni"
 },
 "home-internet": {
  "q": "Su 100 persone nel mondo, quante usano internet?",
  "sentence": "Le altre 26 non sono andate online negli ultimi tre mesi.",
  "stamp": "usano internet"
 },
 "work-farming": {
  "q": "Su 100 persone che lavorano nel mondo, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "lavorano nell'agricoltura"
 },
 "school-read": {
  "q": "Su 100 adulti nel mondo, quanti sanno leggere e scrivere?",
  "sentence": "Qui adulti vuol dire tutte le persone dai 15 anni in su.",
  "stamp": "adulti sanno leggere e scrivere"
 },
 "people-parliament": {
  "q": "Su 100 parlamentari nel mondo, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 73 seggi su 100.",
  "stamp": "parlamentari sono donne"
 },
 "home-city": {
  "q": "Su 100 persone nel mondo, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 42 vivono in campagna.",
  "stamp": "vivono in città o cittadine"
 },
 "health-measles": {
  "q": "Su 100 bambini di un anno nel mondo, quanti sono vaccinati contro il morbillo?",
  "sentence": "Quindi circa 16 su 100 iniziano la vita senza questa protezione.",
  "stamp": "bambini di un anno sono vaccinati contro il morbillo"
 },
 "home-water": {
  "q": "Su 100 persone nel mondo, quante hanno acqua potabile sicura in casa?",
  "sentence": "Sicura vuol dire: in casa, disponibile quando serve e senza contaminazioni.",
  "stamp": "hanno acqua potabile sicura in casa"
 },
 "money-poverty": {
  "q": "Su 100 persone nel mondo, quante vivono con meno di 3 dollari al giorno?",
  "sentence": "I 3 dollari sono adattati a ciò che il denaro permette di comprare in ogni Paese.",
  "stamp": "vivono con meno di 3 dollari al giorno"
 },
 "people-65": {
  "q": "Su 100 persone nel mondo, quante hanno 65 anni o più?",
  "sentence": "Le altre 90 hanno meno di 65 anni.",
  "stamp": "hanno 65 anni o più"
 },
 "work-women": {
  "q": "Su 100 persone che lavorano nel mondo, quante sono donne?",
  "sentence": "La forza lavoro conta tutte le persone che hanno un lavoro o lo cercano.",
  "stamp": "tra chi lavora sono donne"
 },
 "home-toilet": {
  "q": "Su 100 persone nel mondo, quante hanno in casa un bagno sicuro?",
  "sentence": "Sicuro vuol dire un bagno non condiviso con altre case, dove i rifiuti sono smaltiti o trattati in modo sicuro.",
  "stamp": "hanno un bagno sicuro in casa"
 },
 "money-account": {
  "q": "Su 100 adulti nel mondo, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti hanno un conto bancario o mobile"
 },
 "health-hunger": {
  "q": "Su 100 persone nel mondo, quante non hanno abbastanza cibo?",
  "sentence": "Non abbastanza vuol dire troppe poche calorie per una vita normale e attiva.",
  "stamp": "non hanno abbastanza cibo"
 },
 "work-services": {
  "q": "Su 100 persone che lavorano nel mondo, quante lavorano nei servizi, come negozi, scuole e uffici?",
  "sentence": "I servizi comprendono commercio, trasporti, alberghi, scuola, sanità e lavoro d'ufficio.",
  "stamp": "lavorano nei servizi"
 },
 "home-cooking": {
  "q": "Su 100 persone nel mondo, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 26 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "cucinano con combustibile pulito"
 },
 "people-women": {
  "q": "Su 100 persone nel mondo, quante sono donne o ragazze?",
  "sentence": "Quindi circa 50 sono uomini o ragazzi.",
  "stamp": "sono donne o ragazze"
 },
 "health-births": {
  "q": "Su 100 nascite nel mondo, quante sono assistite da personale sanitario qualificato?",
  "sentence": "Qualificato vuol dire un medico, un infermiere o un'ostetrica.",
  "stamp": "nascite assistite da personale qualificato"
 },
 "work-industry": {
  "q": "Su 100 persone che lavorano nel mondo, quante lavorano nell'industria, come fabbriche e cantieri?",
  "sentence": "Industria vuol dire miniere, fabbriche, edilizia, e fornitura di energia e acqua.",
  "stamp": "lavorano nell'industria"
 },
 "home-slum": {
  "q": "Su 100 persone che vivono nelle città del mondo, quante vivono in una baraccopoli?",
  "sentence": "Una casa in una baraccopoli manca di almeno una cosa di base, come acqua pulita, un bagno, abbastanza spazio o muri solidi.",
  "stamp": "abitanti delle città vivono in baraccopoli"
 },
 "health-tobacco": {
  "q": "Su 100 adulti nel mondo, quanti usano tabacco?",
  "sentence": "Adulti qui vuol dire tutte le persone dai 15 anni in su. Il tabacco non è solo sigarette.",
  "stamp": "adulti usano tabacco"
 },
 "work-self": {
  "q": "Su 100 persone che lavorano nel mondo, quante lavorano per conto proprio?",
  "sentence": "Ci sono anche le persone che aiutano in un'attività o in una fattoria di famiglia senza stipendio.",
  "stamp": "lavorano per conto proprio"
 },
 "people-parliament-fra": {
  "q": "Su 100 parlamentari in Francia, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 64 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Francia sono donne"
 },
 "home-internet-bra": {
  "q": "Su 100 persone in Brasile, quante usano internet?",
  "sentence": "Le altre 16 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Brasile usano internet"
 },
 "people-65-rus": {
  "q": "Su 100 persone in Russia, quante hanno 65 anni o più?",
  "sentence": "Le altre 82 hanno meno di 65 anni.",
  "stamp": "in Russia hanno 65 anni o più"
 },
 "home-city-jpn": {
  "q": "Su 100 persone in Giappone, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 8 vivono in campagna.",
  "stamp": "in Giappone vivono in città o cittadine"
 },
 "money-account-tur": {
  "q": "Su 100 adulti in Turchia, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Turchia hanno un conto bancario o mobile"
 },
 "people-children-ken": {
  "q": "Su 100 persone in Kenya, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Kenya hanno meno di 15 anni"
 },
 "work-farming-chn": {
  "q": "Su 100 persone che lavorano in Cina, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Cina lavorano nell'agricoltura"
 },
 "home-cooking-ind": {
  "q": "Su 100 persone in India, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 23 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in India cucinano con combustibile pulito"
 },
 "health-measles-phl": {
  "q": "Su 100 bambini di un anno nelle Filippine, quanti sono vaccinati contro il morbillo?",
  "sentence": "Quindi circa 20 su 100 iniziano la vita senza questa protezione.",
  "stamp": "bambini di un anno nelle Filippine sono vaccinati contro il morbillo"
 },
 "home-electricity-uga": {
  "q": "Su 100 persone in Uganda, quante hanno la corrente elettrica in casa?",
  "sentence": "Quindi circa 45 su 100 vivono ancora senza.",
  "stamp": "in Uganda hanno la corrente in casa"
 },
 "school-read-bgd": {
  "q": "Su 100 adulti in Bangladesh, quanti sanno leggere e scrivere?",
  "sentence": "Qui adulti vuol dire tutte le persone dai 15 anni in su.",
  "stamp": "adulti in Bangladesh sanno leggere e scrivere"
 },
 "work-women-jpn": {
  "q": "Su 100 persone che lavorano in Giappone, quante sono donne?",
  "sentence": "La forza lavoro conta tutte le persone che hanno un lavoro o lo cercano.",
  "stamp": "tra chi lavora in Giappone sono donne"
 },
 "home-water-eth": {
  "q": "Su 100 persone in Etiopia, quante hanno acqua potabile sicura in casa?",
  "sentence": "Sicura vuol dire: in casa, disponibile quando serve e senza contaminazioni.",
  "stamp": "in Etiopia hanno acqua potabile sicura in casa"
 },
 "people-parliament-bra": {
  "q": "Su 100 parlamentari in Brasile, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 82 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Brasile sono donne"
 },
 "home-toilet-chn": {
  "q": "Su 100 persone in Cina, quante hanno in casa un bagno sicuro?",
  "sentence": "Sicuro vuol dire un bagno non condiviso con altre case, dove i rifiuti sono smaltiti o trattati in modo sicuro.",
  "stamp": "in Cina hanno un bagno sicuro in casa"
 },
 "money-account-ken": {
  "q": "Su 100 adulti in Kenya, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Kenya hanno un conto bancario o mobile"
 },
 "home-internet-egy": {
  "q": "Su 100 persone in Egitto, quante usano internet?",
  "sentence": "Le altre 25 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Egitto usano internet"
 },
 "people-65-can": {
  "q": "Su 100 persone in Canada, quante hanno 65 anni o più?",
  "sentence": "Le altre 80 hanno meno di 65 anni.",
  "stamp": "in Canada hanno 65 anni o più"
 },
 "home-city-vnm": {
  "q": "Su 100 persone in Vietnam, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 61 vivono in campagna.",
  "stamp": "in Vietnam vivono in città o cittadine"
 },
 "work-farming-idn": {
  "q": "Su 100 persone che lavorano in Indonesia, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Indonesia lavorano nell'agricoltura"
 },
 "people-children-bra": {
  "q": "Su 100 persone in Brasile, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Brasile hanno meno di 15 anni"
 },
 "home-cooking-ken": {
  "q": "Su 100 persone in Kenya, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 68 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in Kenya cucinano con combustibile pulito"
 },
 "people-parliament-jpn": {
  "q": "Su 100 parlamentari in Giappone, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 84 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Giappone sono donne"
 },
 "home-electricity-nga": {
  "q": "Su 100 persone in Nigeria, quante hanno la corrente elettrica in casa?",
  "sentence": "Quindi circa 37 su 100 vivono ancora senza.",
  "stamp": "in Nigeria hanno la corrente in casa"
 },
 "health-measles-afg": {
  "q": "Su 100 bambini di un anno in Afghanistan, quanti sono vaccinati contro il morbillo?",
  "sentence": "Quindi circa 45 su 100 iniziano la vita senza questa protezione.",
  "stamp": "bambini di un anno in Afghanistan sono vaccinati contro il morbillo"
 },
 "home-internet-mex": {
  "q": "Su 100 persone in Messico, quante usano internet?",
  "sentence": "Le altre 17 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Messico usano internet"
 },
 "people-65-usa": {
  "q": "Su 100 persone negli Stati Uniti, quante hanno 65 anni o più?",
  "sentence": "Le altre 82 hanno meno di 65 anni.",
  "stamp": "negli Stati Uniti hanno 65 anni o più"
 },
 "money-account-ind": {
  "q": "Su 100 adulti in India, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in India hanno un conto bancario o mobile"
 },
 "home-city-bgd": {
  "q": "Su 100 persone in Bangladesh, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 67 vivono in campagna.",
  "stamp": "in Bangladesh vivono in città o cittadine"
 },
 "work-farming-bra": {
  "q": "Su 100 persone che lavorano in Brasile, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Brasile lavorano nell'agricoltura"
 },
 "home-water-pak": {
  "q": "Su 100 persone in Pakistan, quante hanno acqua potabile sicura in casa?",
  "sentence": "Sicura vuol dire: in casa, disponibile quando serve e senza contaminazioni.",
  "stamp": "in Pakistan hanno acqua potabile sicura in casa"
 },
 "people-parliament-gbr": {
  "q": "Su 100 parlamentari nel Regno Unito, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 60 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari nel Regno Unito sono donne"
 },
 "home-cooking-nga": {
  "q": "Su 100 persone in Nigeria, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 74 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in Nigeria cucinano con combustibile pulito"
 },
 "people-children-deu": {
  "q": "Su 100 persone in Germania, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Germania hanno meno di 15 anni"
 },
 "home-electricity-eth": {
  "q": "Su 100 persone in Etiopia, quante hanno la corrente elettrica in casa?",
  "sentence": "Quindi circa 43 su 100 vivono ancora senza.",
  "stamp": "in Etiopia hanno la corrente in casa"
 },
 "people-65-chn": {
  "q": "Su 100 persone in Cina, quante hanno 65 anni o più?",
  "sentence": "Le altre 85 hanno meno di 65 anni.",
  "stamp": "in Cina hanno 65 anni o più"
 },
 "home-internet-zaf": {
  "q": "Su 100 persone in Sudafrica, quante usano internet?",
  "sentence": "Le altre 22 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Sudafrica usano internet"
 },
 "school-read-ind": {
  "q": "Su 100 adulti in India, quanti sanno leggere e scrivere?",
  "sentence": "Qui adulti vuol dire tutte le persone dai 15 anni in su.",
  "stamp": "adulti in India sanno leggere e scrivere"
 },
 "money-account-bra": {
  "q": "Su 100 adulti in Brasile, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Brasile hanno un conto bancario o mobile"
 },
 "home-city-ken": {
  "q": "Su 100 persone in Kenya, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 68 vivono in campagna.",
  "stamp": "in Kenya vivono in città o cittadine"
 },
 "work-farming-vnm": {
  "q": "Su 100 persone che lavorano in Vietnam, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Vietnam lavorano nell'agricoltura"
 },
 "people-parliament-ind": {
  "q": "Su 100 parlamentari in India, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 86 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in India sono donne"
 },
 "health-measles-mdg": {
  "q": "Su 100 bambini di un anno in Madagascar, quanti sono vaccinati contro il morbillo?",
  "sentence": "Quindi circa 54 su 100 iniziano la vita senza questa protezione.",
  "stamp": "bambini di un anno in Madagascar sono vaccinati contro il morbillo"
 },
 "home-toilet-bra": {
  "q": "Su 100 persone in Brasile, quante hanno in casa un bagno sicuro?",
  "sentence": "Sicuro vuol dire un bagno non condiviso con altre case, dove i rifiuti sono smaltiti o trattati in modo sicuro.",
  "stamp": "in Brasile hanno un bagno sicuro in casa"
 },
 "people-65-jpn": {
  "q": "Su 100 persone in Giappone, quante hanno 65 anni o più?",
  "sentence": "Le altre 70 hanno meno di 65 anni.",
  "stamp": "in Giappone hanno 65 anni o più"
 },
 "home-cooking-phl": {
  "q": "Su 100 persone nelle Filippine, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 40 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "nelle Filippine cucinano con combustibile pulito"
 },
 "people-children-ind": {
  "q": "Su 100 persone in India, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in India hanno meno di 15 anni"
 },
 "home-internet-idn": {
  "q": "Su 100 persone in Indonesia, quante usano internet?",
  "sentence": "Le altre 27 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Indonesia usano internet"
 },
 "work-women-egy": {
  "q": "Su 100 persone che lavorano in Egitto, quante sono donne?",
  "sentence": "La forza lavoro conta tutte le persone che hanno un lavoro o lo cercano.",
  "stamp": "tra chi lavora in Egitto sono donne"
 },
 "home-electricity-mdg": {
  "q": "Su 100 persone in Madagascar, quante hanno la corrente elettrica in casa?",
  "sentence": "Quindi circa 57 su 100 vivono ancora senza.",
  "stamp": "in Madagascar hanno la corrente in casa"
 },
 "people-parliament-can": {
  "q": "Su 100 parlamentari in Canada, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 70 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Canada sono donne"
 },
 "home-city-nga": {
  "q": "Su 100 persone in Nigeria, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 36 vivono in campagna.",
  "stamp": "in Nigeria vivono in città o cittadine"
 },
 "work-farming-eth": {
  "q": "Su 100 persone che lavorano in Etiopia, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Etiopia lavorano nell'agricoltura"
 },
 "home-water-bgd": {
  "q": "Su 100 persone in Bangladesh, quante hanno acqua potabile sicura in casa?",
  "sentence": "Sicura vuol dire: in casa, disponibile quando serve e senza contaminazioni.",
  "stamp": "in Bangladesh hanno acqua potabile sicura in casa"
 },
 "people-65-bra": {
  "q": "Su 100 persone in Brasile, quante hanno 65 anni o più?",
  "sentence": "Le altre 89 hanno meno di 65 anni.",
  "stamp": "in Brasile hanno 65 anni o più"
 },
 "money-account-pak": {
  "q": "Su 100 adulti in Pakistan, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Pakistan hanno un conto bancario o mobile"
 },
 "home-internet-ind": {
  "q": "Su 100 persone in India, quante usano internet?",
  "sentence": "Le altre 30 non sono andate online negli ultimi tre mesi.",
  "stamp": "in India usano internet"
 },
 "people-children-eth": {
  "q": "Su 100 persone in Etiopia, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Etiopia hanno meno di 15 anni"
 },
 "home-cooking-bgd": {
  "q": "Su 100 persone in Bangladesh, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 72 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in Bangladesh cucinano con combustibile pulito"
 },
 "health-measles-pak": {
  "q": "Su 100 bambini di un anno in Pakistan, quanti sono vaccinati contro il morbillo?",
  "sentence": "Quindi circa 14 su 100 iniziano la vita senza questa protezione.",
  "stamp": "bambini di un anno in Pakistan sono vaccinati contro il morbillo"
 },
 "home-electricity-mmr": {
  "q": "Su 100 persone in Myanmar, quante hanno la corrente elettrica in casa?",
  "sentence": "Quindi circa 20 su 100 vivono ancora senza.",
  "stamp": "in Myanmar hanno la corrente in casa"
 },
 "people-parliament-nzl": {
  "q": "Su 100 parlamentari in Nuova Zelanda, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 54 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Nuova Zelanda sono donne"
 },
 "home-city-egy": {
  "q": "Su 100 persone in Egitto, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 57 vivono in campagna.",
  "stamp": "in Egitto vivono in città o cittadine"
 },
 "people-65-ind": {
  "q": "Su 100 persone in India, quante hanno 65 anni o più?",
  "sentence": "Le altre 93 hanno meno di 65 anni.",
  "stamp": "in India hanno 65 anni o più"
 },
 "work-farming-ken": {
  "q": "Su 100 persone che lavorano in Kenya, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Kenya lavorano nell'agricoltura"
 },
 "school-read-pak": {
  "q": "Su 100 adulti in Pakistan, quanti sanno leggere e scrivere?",
  "sentence": "Qui adulti vuol dire tutte le persone dai 15 anni in su.",
  "stamp": "adulti in Pakistan sanno leggere e scrivere"
 },
 "home-internet-vnm": {
  "q": "Su 100 persone in Vietnam, quante usano internet?",
  "sentence": "Le altre 16 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Vietnam usano internet"
 },
 "money-account-nga": {
  "q": "Su 100 adulti in Nigeria, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Nigeria hanno un conto bancario o mobile"
 },
 "home-water-mex": {
  "q": "Su 100 persone in Messico, quante hanno acqua potabile sicura in casa?",
  "sentence": "Sicura vuol dire: in casa, disponibile quando serve e senza contaminazioni.",
  "stamp": "in Messico hanno acqua potabile sicura in casa"
 },
 "people-children-chn": {
  "q": "Su 100 persone in Cina, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Cina hanno meno di 15 anni"
 },
 "home-cooking-mmr": {
  "q": "Su 100 persone in Myanmar, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 46 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in Myanmar cucinano con combustibile pulito"
 },
 "people-parliament-esp": {
  "q": "Su 100 parlamentari in Spagna, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 56 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Spagna sono donne"
 },
 "home-toilet-nga": {
  "q": "Su 100 persone in Nigeria, quante hanno in casa un bagno sicuro?",
  "sentence": "Sicuro vuol dire un bagno non condiviso con altre case, dove i rifiuti sono smaltiti o trattati in modo sicuro.",
  "stamp": "in Nigeria hanno un bagno sicuro in casa"
 },
 "work-farming-pak": {
  "q": "Su 100 persone che lavorano in Pakistan, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Pakistan lavorano nell'agricoltura"
 },
 "home-city-chn": {
  "q": "Su 100 persone in Cina, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 34 vivono in campagna.",
  "stamp": "in Cina vivono in città o cittadine"
 },
 "people-65-deu": {
  "q": "Su 100 persone in Germania, quante hanno 65 anni o più?",
  "sentence": "Le altre 76 hanno meno di 65 anni.",
  "stamp": "in Germania hanno 65 anni o più"
 },
 "home-electricity-hti": {
  "q": "Su 100 persone ad Haiti, quante hanno la corrente elettrica in casa?",
  "sentence": "Quindi circa 46 su 100 vivono ancora senza.",
  "stamp": "ad Haiti hanno la corrente in casa"
 },
 "money-account-mex": {
  "q": "Su 100 adulti in Messico, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Messico hanno un conto bancario o mobile"
 },
 "home-internet-nga": {
  "q": "Su 100 persone in Nigeria, quante usano internet?",
  "sentence": "Le altre 59 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Nigeria usano internet"
 },
 "health-measles-eth": {
  "q": "Su 100 bambini di un anno in Etiopia, quanti sono vaccinati contro il morbillo?",
  "sentence": "Quindi circa 28 su 100 iniziano la vita senza questa protezione.",
  "stamp": "bambini di un anno in Etiopia sono vaccinati contro il morbillo"
 },
 "people-parliament-zaf": {
  "q": "Su 100 parlamentari in Sudafrica, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 55 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Sudafrica sono donne"
 },
 "home-cooking-idn": {
  "q": "Su 100 persone in Indonesia, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 9 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in Indonesia cucinano con combustibile pulito"
 },
 "people-children-pak": {
  "q": "Su 100 persone in Pakistan, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Pakistan hanno meno di 15 anni"
 },
 "home-city-deu": {
  "q": "Su 100 persone in Germania, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 18 vivono in campagna.",
  "stamp": "in Germania vivono in città o cittadine"
 },
 "people-65-kor": {
  "q": "Su 100 persone in Corea del Sud, quante hanno 65 anni o più?",
  "sentence": "Le altre 80 hanno meno di 65 anni.",
  "stamp": "in Corea del Sud hanno 65 anni o più"
 },
 "home-water-nga": {
  "q": "Su 100 persone in Nigeria, quante hanno acqua potabile sicura in casa?",
  "sentence": "Sicura vuol dire: in casa, disponibile quando serve e senza contaminazioni.",
  "stamp": "in Nigeria hanno acqua potabile sicura in casa"
 },
 "work-farming-ind": {
  "q": "Su 100 persone che lavorano in India, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in India lavorano nell'agricoltura"
 },
 "home-electricity-moz": {
  "q": "Su 100 persone in Mozambico, quante hanno la corrente elettrica in casa?",
  "sentence": "Quindi circa 63 su 100 vivono ancora senza.",
  "stamp": "in Mozambico hanno la corrente in casa"
 },
 "money-account-vnm": {
  "q": "Su 100 adulti in Vietnam, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Vietnam hanno un conto bancario o mobile"
 },
 "home-internet-pak": {
  "q": "Su 100 persone in Pakistan, quante usano internet?",
  "sentence": "Le altre 43 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Pakistan usano internet"
 },
 "work-women-ind": {
  "q": "Su 100 persone che lavorano in India, quante sono donne?",
  "sentence": "La forza lavoro conta tutte le persone che hanno un lavoro o lo cercano.",
  "stamp": "tra chi lavora in India sono donne"
 },
 "people-parliament-swe": {
  "q": "Su 100 parlamentari in Svezia, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 55 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Svezia sono donne"
 },
 "school-read-egy": {
  "q": "Su 100 adulti in Egitto, quanti sanno leggere e scrivere?",
  "sentence": "Qui adulti vuol dire tutte le persone dai 15 anni in su.",
  "stamp": "adulti in Egitto sanno leggere e scrivere"
 },
 "home-city-eth": {
  "q": "Su 100 persone in Etiopia, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 76 vivono in campagna.",
  "stamp": "in Etiopia vivono in città o cittadine"
 },
 "people-65-gbr": {
  "q": "Su 100 persone nel Regno Unito, quante hanno 65 anni o più?",
  "sentence": "Le altre 80 hanno meno di 65 anni.",
  "stamp": "nel Regno Unito hanno 65 anni o più"
 },
 "home-cooking-pak": {
  "q": "Su 100 persone in Pakistan, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 45 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in Pakistan cucinano con combustibile pulito"
 },
 "people-children-nga": {
  "q": "Su 100 persone in Nigeria, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Nigeria hanno meno di 15 anni"
 },
 "home-toilet-ind": {
  "q": "Su 100 persone in India, quante hanno in casa un bagno sicuro?",
  "sentence": "Sicuro vuol dire un bagno non condiviso con altre case, dove i rifiuti sono smaltiti o trattati in modo sicuro.",
  "stamp": "in India hanno un bagno sicuro in casa"
 },
 "money-account-bgd": {
  "q": "Su 100 adulti in Bangladesh, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Bangladesh hanno un conto bancario o mobile"
 },
 "home-electricity-tza": {
  "q": "Su 100 persone in Tanzania, quante hanno la corrente elettrica in casa?",
  "sentence": "Quindi circa 48 su 100 vivono ancora senza.",
  "stamp": "in Tanzania hanno la corrente in casa"
 },
 "work-farming-egy": {
  "q": "Su 100 persone che lavorano in Egitto, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Egitto lavorano nell'agricoltura"
 },
 "home-internet-eth": {
  "q": "Su 100 persone in Etiopia, quante usano internet?",
  "sentence": "Le altre 78 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Etiopia usano internet"
 },
 "people-parliament-mex": {
  "q": "Su 100 parlamentari in Messico, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 50 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Messico sono donne"
 },
 "health-measles-nga": {
  "q": "Su 100 bambini di un anno in Nigeria, quanti sono vaccinati contro il morbillo?",
  "sentence": "Quindi circa 43 su 100 iniziano la vita senza questa protezione.",
  "stamp": "bambini di un anno in Nigeria sono vaccinati contro il morbillo"
 },
 "home-city-ind": {
  "q": "Su 100 persone in India, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 64 vivono in campagna.",
  "stamp": "in India vivono in città o cittadine"
 },
 "people-65-fra": {
  "q": "Su 100 persone in Francia, quante hanno 65 anni o più?",
  "sentence": "Le altre 77 hanno meno di 65 anni.",
  "stamp": "in Francia hanno 65 anni o più"
 },
 "home-water-bra": {
  "q": "Su 100 persone in Brasile, quante hanno acqua potabile sicura in casa?",
  "sentence": "Sicura vuol dire: in casa, disponibile quando serve e senza contaminazioni.",
  "stamp": "in Brasile hanno acqua potabile sicura in casa"
 },
 "money-account-idn": {
  "q": "Su 100 adulti in Indonesia, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Indonesia hanno un conto bancario o mobile"
 },
 "home-cooking-eth": {
  "q": "Su 100 persone in Etiopia, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 93 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in Etiopia cucinano con combustibile pulito"
 },
 "people-children-jpn": {
  "q": "Su 100 persone in Giappone, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Giappone hanno meno di 15 anni"
 },
 "work-farming-bgd": {
  "q": "Su 100 persone che lavorano in Bangladesh, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Bangladesh lavorano nell'agricoltura"
 },
 "home-electricity-ken": {
  "q": "Su 100 persone in Kenya, quante hanno la corrente elettrica in casa?",
  "sentence": "Quindi circa 23 su 100 vivono ancora senza.",
  "stamp": "in Kenya hanno la corrente in casa"
 },
 "people-parliament-rwa": {
  "q": "Su 100 parlamentari in Ruanda, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 36 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Ruanda sono donne"
 },
 "home-city-pak": {
  "q": "Su 100 persone in Pakistan, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 60 vivono in campagna.",
  "stamp": "in Pakistan vivono in città o cittadine"
 },
 "people-65-ita": {
  "q": "Su 100 persone in Italia, quante hanno 65 anni o più?",
  "sentence": "Le altre 75 hanno meno di 65 anni.",
  "stamp": "in Italia hanno 65 anni o più"
 },
 "home-internet-ken": {
  "q": "Su 100 persone in Kenya, quante usano internet?",
  "sentence": "Le altre 65 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Kenya usano internet"
 },
 "health-diabetes-pak": {
  "q": "Su 100 adulti in Pakistan, quanti hanno il diabete?",
  "sentence": "In tutto il mondo sono circa 11 su 100.",
  "stamp": "adulti in Pakistan hanno il diabete"
 },
 "school-degree-tur": {
  "q": "Su 100 persone in Turchia dai 25 anni in su, quante hanno una laurea?",
  "sentence": "Quindi circa 76 su 100 non ce l'hanno.",
  "stamp": "in Turchia dai 25 anni in su hanno una laurea"
 },
 "live-over-100-million": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese con più di 100 milioni di abitanti?",
  "sentence": "Di Paesi così ce ne sono solo 16.",
  "stamp": "vivono in un Paese con più di 100 milioni di abitanti"
 },
 "work-women-active-ita": {
  "q": "Su 100 donne in Italia, quante hanno un lavoro o lo cercano?",
  "sentence": "Donne dai 15 anni in su. In tutto il mondo sono circa 49 su 100.",
  "stamp": "donne in Italia hanno un lavoro o lo cercano"
 },
 "home-big-city-usa": {
  "q": "Su 100 persone negli Stati Uniti, quante vivono in una città con più di un milione di abitanti?",
  "sentence": "Si contano anche le cittadine intorno alla città.",
  "stamp": "negli Stati Uniti vivono in una città con più di un milione di abitanti"
 },
 "teach-primary-ind": {
  "q": "Su 100 maestri delle elementari in India, quanti sono donne?",
  "sentence": "Quindi circa 41 sono uomini.",
  "stamp": "maestri delle elementari in India sono donne"
 },
 "people-65-tha": {
  "q": "Su 100 persone in Thailandia, quante hanno 65 anni o più?",
  "sentence": "Le altre 84 hanno meno di 65 anni.",
  "stamp": "in Thailandia hanno 65 anni o più"
 },
 "youth-neither-deu": {
  "q": "Su 100 giovani in Germania, quanti non studiano, non lavorano e non fanno un corso di formazione?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni.",
  "stamp": "giovani in Germania non studiano, non lavorano e non fanno formazione"
 },
 "work-industry-vnm": {
  "q": "Su 100 persone che lavorano in Vietnam, quante lavorano nell'industria, come fabbriche e cantieri?",
  "sentence": "Industria vuol dire miniere, fabbriche, edilizia, e fornitura di energia e acqua.",
  "stamp": "in Vietnam lavorano nell'industria"
 },
 "home-soap": {
  "q": "Su 100 persone nel mondo, quante hanno in casa acqua e sapone per lavarsi le mani?",
  "sentence": "Quindi circa 22 su 100 non li hanno.",
  "stamp": "nel mondo hanno acqua e sapone in casa"
 },
 "health-tobacco-men-ind": {
  "q": "Su 100 uomini in India, quanti usano tabacco?",
  "sentence": "In tutto il mondo sono circa 33 su 100.",
  "stamp": "uomini in India usano tabacco"
 },
 "people-ministers-zaf": {
  "q": "Su 100 ministri del governo in Sudafrica, quanti sono donne?",
  "sentence": "Dato del 2025. In tutto il mondo sono circa 22 su 100.",
  "stamp": "ministri in Sudafrica sono donne"
 },
 "work-boss-ita": {
  "q": "Su 100 aziende in Italia, quante hanno una donna a capo?",
  "sentence": "Sono aziende con almeno cinque lavoratori. In tutto il mondo sono circa 20 su 100.",
  "stamp": "aziende in Italia hanno una donna a capo"
 },
 "work-short-week-nld": {
  "q": "Su 100 persone che lavorano nei Paesi Bassi, quante lavorano meno di 35 ore a settimana?",
  "sentence": "Le altre 38 lavorano 35 ore o più.",
  "stamp": "nei Paesi Bassi lavorano meno di 35 ore a settimana"
 },
 "work-women-active-irn": {
  "q": "Su 100 donne in Iran, quante hanno un lavoro o lo cercano?",
  "sentence": "Donne dai 15 anni in su. In tutto il mondo sono circa 49 su 100.",
  "stamp": "donne in Iran hanno un lavoro o lo cercano"
 },
 "people-children-cod": {
  "q": "Su 100 persone nella Repubblica Democratica del Congo, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "nella Repubblica Democratica del Congo hanno meno di 15 anni"
 },
 "teach-university-gha": {
  "q": "Su 100 professori universitari in Ghana, quanti sono donne?",
  "sentence": "Quindi circa 75 sono uomini.",
  "stamp": "professori universitari in Ghana sono donne"
 },
 "people-65-mex": {
  "q": "Su 100 persone in Messico, quante hanno 65 anni o più?",
  "sentence": "Le altre 91 hanno meno di 65 anni.",
  "stamp": "in Messico hanno 65 anni o più"
 },
 "home-city-pol": {
  "q": "Su 100 persone in Polonia, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 40 vivono in campagna.",
  "stamp": "in Polonia vivono in città o cittadine"
 },
 "people-parliament-tur": {
  "q": "Su 100 parlamentari in Turchia, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 80 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Turchia sono donne"
 },
 "teach-secondary-mex": {
  "q": "Su 100 professori di medie e superiori in Messico, quanti sono donne?",
  "sentence": "Quindi circa 46 sono uomini.",
  "stamp": "professori di medie e superiori in Messico sono donne"
 },
 "work-women-usa": {
  "q": "Su 100 persone che lavorano negli Stati Uniti, quante sono donne?",
  "sentence": "La forza lavoro conta tutte le persone che hanno un lavoro o lo cercano.",
  "stamp": "tra chi lavora negli Stati Uniti sono donne"
 },
 "people-born-abroad-sau": {
  "q": "Su 100 persone in Arabia Saudita, quante sono nate in un altro Paese?",
  "sentence": "In tutto il mondo sono solo circa 4 su 100.",
  "stamp": "in Arabia Saudita sono nate in un altro Paese"
 },
 "home-largest-city-bra": {
  "q": "Su 100 persone che vivono nelle città del Brasile, quante vivono a San Paolo?",
  "sentence": "Si contano anche le cittadine intorno a San Paolo.",
  "stamp": "abitanti delle città del Brasile vivono a San Paolo"
 },
 "teach-primary": {
  "q": "Su 100 maestri delle elementari nel mondo, quanti sono donne?",
  "sentence": "Quindi circa 30 sono uomini.",
  "stamp": "maestri delle elementari nel mondo sono donne"
 },
 "money-account-ita": {
  "q": "Su 100 adulti in Italia, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Italia hanno un conto bancario o mobile"
 },
 "work-self-usa": {
  "q": "Su 100 persone che lavorano negli Stati Uniti, quante lavorano per conto proprio?",
  "sentence": "Ci sono anche le persone che aiutano in un'attività o in una fattoria di famiglia senza stipendio.",
  "stamp": "negli Stati Uniti lavorano per conto proprio"
 },
 "health-tobacco-men-chn": {
  "q": "Su 100 uomini in Cina, quanti usano tabacco?",
  "sentence": "In tutto il mondo sono circa 33 su 100.",
  "stamp": "uomini in Cina usano tabacco"
 },
 "people-ministers-mex": {
  "q": "Su 100 ministri del governo in Messico, quanti sono donne?",
  "sentence": "Dato del 2025. In tutto il mondo sono circa 22 su 100.",
  "stamp": "ministri in Messico sono donne"
 },
 "live-south-of-sahara": {
  "q": "Su 100 persone nel mondo, quante vivono in Africa a sud del Sahara?",
  "sentence": "Lì il Paese con più abitanti è la Nigeria.",
  "stamp": "vivono in Africa a sud del Sahara"
 },
 "people-children-kor": {
  "q": "Su 100 persone in Corea del Sud, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Corea del Sud hanno meno di 15 anni"
 },
 "work-women-tur": {
  "q": "Su 100 persone che lavorano in Turchia, quante sono donne?",
  "sentence": "La forza lavoro conta tutte le persone che hanno un lavoro o lo cercano.",
  "stamp": "tra chi lavora in Turchia sono donne"
 },
 "work-boss-deu": {
  "q": "Su 100 aziende in Germania, quante hanno una donna a capo?",
  "sentence": "Sono aziende con almeno cinque lavoratori. In tutto il mondo sono circa 20 su 100.",
  "stamp": "aziende in Germania hanno una donna a capo"
 },
 "teach-primary-ita": {
  "q": "Su 100 maestri delle elementari in Italia, quanti sono donne?",
  "sentence": "Quindi circa 6 sono uomini.",
  "stamp": "maestri delle elementari in Italia sono donne"
 },
 "home-cooking-lka": {
  "q": "Su 100 persone in Sri Lanka, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 69 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in Sri Lanka cucinano con combustibile pulito"
 },
 "home-largest-city-fra": {
  "q": "Su 100 persone che vivono nelle città della Francia, quante vivono a Parigi?",
  "sentence": "Si contano anche le cittadine intorno a Parigi.",
  "stamp": "abitanti delle città della Francia vivono a Parigi"
 },
 "babies-china": {
  "q": "Su 100 bambini che nascono nel mondo, quanti nascono in Cina?",
  "sentence": "Ci vivono circa 17 persone su 100.",
  "stamp": "bambini nascono in Cina"
 },
 "work-services-chn": {
  "q": "Su 100 persone che lavorano in Cina, quante lavorano nei servizi, come negozi, scuole e uffici?",
  "sentence": "I servizi comprendono commercio, trasporti, alberghi, scuola, sanità e lavoro d'ufficio.",
  "stamp": "in Cina lavorano nei servizi"
 },
 "money-830-ind": {
  "q": "Su 100 persone in India, quante vivono con meno di 8,30 dollari al giorno?",
  "sentence": "I dollari sono adattati a ciò che il denaro permette di comprare lì.",
  "stamp": "in India vivono con meno di 8,30 dollari al giorno"
 },
 "home-soap-nga": {
  "q": "Su 100 persone in Nigeria, quante hanno in casa acqua e sapone per lavarsi le mani?",
  "sentence": "Quindi circa 69 su 100 non li hanno.",
  "stamp": "in Nigeria hanno acqua e sapone in casa"
 },
 "long-girls-jpn": {
  "q": "Su 100 bambine che nascono oggi in Giappone, quante arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi. In tutto il mondo sono circa 83 su 100.",
  "stamp": "bambine nate in Giappone arriveranno a 65 anni"
 },
 "long-boys-rus": {
  "q": "Su 100 bambini maschi che nascono oggi in Russia, quanti arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi. In tutto il mondo sono circa 74 su 100.",
  "stamp": "bambini maschi nati in Russia arriveranno a 65 anni"
 },
 "work-self-ind": {
  "q": "Su 100 persone che lavorano in India, quante lavorano per conto proprio?",
  "sentence": "Ci sono anche le persone che aiutano in un'attività o in una fattoria di famiglia senza stipendio.",
  "stamp": "in India lavorano per conto proprio"
 },
 "live-monarchy": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese con un re, una regina o un altro monarca?",
  "sentence": "Il Giappone ha un imperatore, e il Canada ha lo stesso re del Regno Unito.",
  "stamp": "vivono in un Paese con un monarca"
 },
 "work-short-week-gbr": {
  "q": "Su 100 persone che lavorano nel Regno Unito, quante lavorano meno di 35 ore a settimana?",
  "sentence": "Le altre 58 lavorano 35 ore o più.",
  "stamp": "nel Regno Unito lavorano meno di 35 ore a settimana"
 },
 "health-tobacco-women": {
  "q": "Su 100 donne nel mondo, quante usano tabacco?",
  "sentence": "Contano sigarette, narghilè e tabacco da masticare.",
  "stamp": "donne nel mondo usano tabacco"
 },
 "home-largest-city-jpn": {
  "q": "Su 100 persone che vivono nelle città del Giappone, quante vivono a Tokyo?",
  "sentence": "Si contano anche le cittadine intorno a Tokyo.",
  "stamp": "abitanti delle città del Giappone vivono a Tokyo"
 },
 "teach-primary-tur": {
  "q": "Su 100 maestri delle elementari in Turchia, quanti sono donne?",
  "sentence": "Quindi circa 34 sono uomini.",
  "stamp": "maestri delle elementari in Turchia sono donne"
 },
 "home-city-lka": {
  "q": "Su 100 persone in Sri Lanka, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 80 vivono in campagna.",
  "stamp": "in Sri Lanka vivono in città o cittadine"
 },
 "school-degree-irl": {
  "q": "Su 100 persone in Irlanda dai 25 anni in su, quante hanno una laurea?",
  "sentence": "Quindi circa 58 su 100 non ce l'hanno.",
  "stamp": "in Irlanda dai 25 anni in su hanno una laurea"
 },
 "people-born-abroad-sgp": {
  "q": "Su 100 persone a Singapore, quante sono nate in un altro Paese?",
  "sentence": "In tutto il mondo sono solo circa 4 su 100.",
  "stamp": "a Singapore sono nate in un altro Paese"
 },
 "long-boys": {
  "q": "Su 100 bambini maschi che nascono oggi nel mondo, quanti arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi a ogni età.",
  "stamp": "bambini maschi nati nel mondo arriveranno a 65 anni"
 },
 "work-women-active-isl": {
  "q": "Su 100 donne in Islanda, quante hanno un lavoro o lo cercano?",
  "sentence": "Donne dai 15 anni in su. In tutto il mondo sono circa 49 su 100.",
  "stamp": "donne in Islanda hanno un lavoro o lo cercano"
 },
 "work-industry-tur": {
  "q": "Su 100 persone che lavorano in Turchia, quante lavorano nell'industria, come fabbriche e cantieri?",
  "sentence": "Industria vuol dire miniere, fabbriche, edilizia, e fornitura di energia e acqua.",
  "stamp": "in Turchia lavorano nell'industria"
 },
 "people-65-egy": {
  "q": "Su 100 persone in Egitto, quante hanno 65 anni o più?",
  "sentence": "Le altre 95 hanno meno di 65 anni.",
  "stamp": "in Egitto hanno 65 anni o più"
 },
 "health-food-per": {
  "q": "Su 100 persone in Perù, quante non sono sicure di avere sempre abbastanza cibo buono?",
  "sentence": "In qualche momento dell'anno i soldi non sono bastati per averlo.",
  "stamp": "in Perù non sono sicure di avere sempre abbastanza cibo buono"
 },
 "work-managers-phl": {
  "q": "Su 100 dirigenti nelle Filippine, quanti sono donne?",
  "sentence": "Sono i capi di livello medio e alto.",
  "stamp": "dirigenti nelle Filippine sono donne"
 },
 "work-short-week-usa": {
  "q": "Su 100 persone che lavorano negli Stati Uniti, quante lavorano meno di 35 ore a settimana?",
  "sentence": "Le altre 73 lavorano 35 ore o più.",
  "stamp": "negli Stati Uniti lavorano meno di 35 ore a settimana"
 },
 "teach-primary-chn": {
  "q": "Su 100 maestri delle elementari in Cina, quanti sono donne?",
  "sentence": "Quindi circa 25 sono uomini.",
  "stamp": "maestri delle elementari in Cina sono donne"
 },
 "people-children-tur": {
  "q": "Su 100 persone in Turchia, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Turchia hanno meno di 15 anni"
 },
 "live-three-biggest": {
  "q": "Su 100 persone nel mondo, quante vivono in India, in Cina o negli Stati Uniti?",
  "sentence": "Sono i tre Paesi con più abitanti.",
  "stamp": "vivono in India, in Cina o negli Stati Uniti"
 },
 "work-industry-gbr": {
  "q": "Su 100 persone che lavorano nel Regno Unito, quante lavorano nell'industria, come fabbriche e cantieri?",
  "sentence": "Industria vuol dire miniere, fabbriche, edilizia, e fornitura di energia e acqua.",
  "stamp": "nel Regno Unito lavorano nell'industria"
 },
 "home-largest-city-tur": {
  "q": "Su 100 persone che vivono nelle città della Turchia, quante vivono a Istanbul?",
  "sentence": "Si contano anche le cittadine intorno a Istanbul.",
  "stamp": "abitanti delle città della Turchia vivono a Istanbul"
 },
 "people-born-abroad-qat": {
  "q": "Su 100 persone in Qatar, quante sono nate in un altro Paese?",
  "sentence": "In tutto il mondo sono solo circa 4 su 100.",
  "stamp": "in Qatar sono nate in un altro Paese"
 },
 "work-youth-jobless-swe": {
  "q": "Su 100 giovani in Svezia che vogliono lavorare, quanti non hanno un lavoro?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni. In tutto il mondo sono circa 13 su 100.",
  "stamp": "giovani in Svezia che vogliono lavorare non hanno un lavoro"
 },
 "children-africa": {
  "q": "Su 100 bambini sotto i 15 anni nel mondo, quanti vivono in Africa?",
  "sentence": "Eppure ci vivono solo circa 19 persone su 100.",
  "stamp": "bambini sotto i 15 anni vivono in Africa"
 },
 "health-tobacco-men-bra": {
  "q": "Su 100 uomini in Brasile, quanti usano tabacco?",
  "sentence": "In tutto il mondo sono circa 33 su 100.",
  "stamp": "uomini in Brasile usano tabacco"
 },
 "long-boys-tur": {
  "q": "Su 100 bambini maschi che nascono oggi in Turchia, quanti arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi. In tutto il mondo sono circa 74 su 100.",
  "stamp": "bambini maschi nati in Turchia arriveranno a 65 anni"
 },
 "work-self-ita": {
  "q": "Su 100 persone che lavorano in Italia, quante lavorano per conto proprio?",
  "sentence": "Ci sono anche le persone che aiutano in un'attività o in una fattoria di famiglia senza stipendio.",
  "stamp": "in Italia lavorano per conto proprio"
 },
 "home-big-city": {
  "q": "Su 100 persone nel mondo, quante vivono in una città con più di un milione di abitanti?",
  "sentence": "Si contano anche le cittadine intorno alla città.",
  "stamp": "nel mondo vivono in una città con più di un milione di abitanti"
 },
 "school-finished-ita": {
  "q": "Su 100 persone in Italia dai 25 anni in su, quante hanno finito le superiori?",
  "sentence": "È la scuola che si fa fino a circa 18 anni.",
  "stamp": "in Italia dai 25 anni in su hanno finito le superiori"
 },
 "school-degree-fra": {
  "q": "Su 100 persone in Francia dai 25 anni in su, quante hanno una laurea?",
  "sentence": "Quindi circa 75 su 100 non ce l'hanno.",
  "stamp": "in Francia dai 25 anni in su hanno una laurea"
 },
 "death-illness-nga": {
  "q": "Su 100 persone che muoiono in Nigeria, quante muoiono per una malattia non contagiosa, come quelle del cuore?",
  "sentence": "In tutto il mondo sono circa 74 su 100.",
  "stamp": "in Nigeria muoiono per una malattia non contagiosa"
 },
 "live-latin-america": {
  "q": "Su 100 persone nel mondo, quante vivono in America Latina o nei Caraibi?",
  "sentence": "Lì il Paese con più abitanti è il Brasile, poi viene il Messico.",
  "stamp": "vivono in America Latina o nei Caraibi"
 },
 "money-830-col": {
  "q": "Su 100 persone in Colombia, quante vivono con meno di 8,30 dollari al giorno?",
  "sentence": "I dollari sono adattati a ciò che il denaro permette di comprare lì.",
  "stamp": "in Colombia vivono con meno di 8,30 dollari al giorno"
 },
 "health-tobacco-men-tur": {
  "q": "Su 100 uomini in Turchia, quanti usano tabacco?",
  "sentence": "In tutto il mondo sono circa 33 su 100.",
  "stamp": "uomini in Turchia usano tabacco"
 },
 "people-born-abroad-usa": {
  "q": "Su 100 persone negli Stati Uniti, quante sono nate in un altro Paese?",
  "sentence": "In tutto il mondo sono solo circa 4 su 100.",
  "stamp": "negli Stati Uniti sono nate in un altro Paese"
 },
 "old-china": {
  "q": "Su 100 persone nel mondo che hanno 65 anni o più, quante vivono in Cina?",
  "sentence": "Contando tutte le età, ci vivono circa 17 persone su 100.",
  "stamp": "persone di 65 anni o più vivono in Cina"
 },
 "teach-primary-sen": {
  "q": "Su 100 maestri delle elementari in Senegal, quanti sono donne?",
  "sentence": "Quindi circa 64 sono uomini.",
  "stamp": "maestri delle elementari in Senegal sono donne"
 },
 "people-ministers-fin": {
  "q": "Su 100 ministri del governo in Finlandia, quanti sono donne?",
  "sentence": "Dato del 2025. In tutto il mondo sono circa 22 su 100.",
  "stamp": "ministri in Finlandia sono donne"
 },
 "live-spanish": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese dove lo spagnolo è lingua ufficiale?",
  "sentence": "Tra questi Paesi, il Messico è quello con più abitanti.",
  "stamp": "vivono dove lo spagnolo è lingua ufficiale"
 },
 "work-women-active-tur": {
  "q": "Su 100 donne in Turchia, quante hanno un lavoro o lo cercano?",
  "sentence": "Donne dai 15 anni in su. In tutto il mondo sono circa 49 su 100.",
  "stamp": "donne in Turchia hanno un lavoro o lo cercano"
 },
 "money-account-phl": {
  "q": "Su 100 adulti nelle Filippine, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti nelle Filippine hanno un conto bancario o mobile"
 },
 "work-youth-jobless": {
  "q": "Su 100 giovani nel mondo che vogliono lavorare, quanti non hanno un lavoro?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni.",
  "stamp": "giovani nel mondo che vogliono lavorare non hanno un lavoro"
 },
 "school-degree-bra": {
  "q": "Su 100 persone in Brasile dai 25 anni in su, quante hanno una laurea?",
  "sentence": "Quindi circa 83 su 100 non ce l'hanno.",
  "stamp": "in Brasile dai 25 anni in su hanno una laurea"
 },
 "internet-china": {
  "q": "Su 100 persone nel mondo che usano internet, quante vivono in Cina?",
  "sentence": "Nessun Paese ha più persone che usano internet.",
  "stamp": "persone che usano internet vivono in Cina"
 },
 "school-finished-usa": {
  "q": "Su 100 persone negli Stati Uniti dai 25 anni in su, quante hanno finito le superiori?",
  "sentence": "È la scuola che si fa fino a circa 18 anni.",
  "stamp": "negli Stati Uniti dai 25 anni in su hanno finito le superiori"
 },
 "long-girls-nga": {
  "q": "Su 100 bambine che nascono oggi in Nigeria, quante arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi. In tutto il mondo sono circa 83 su 100.",
  "stamp": "bambine nate in Nigeria arriveranno a 65 anni"
 },
 "dark-south-of-sahara": {
  "q": "Su 100 persone nel mondo senza corrente elettrica in casa, quante vivono in Africa a sud del Sahara?",
  "sentence": "Eppure ci vivono solo circa 16 persone su 100.",
  "stamp": "persone senza corrente vivono in Africa a sud del Sahara"
 },
 "home-largest-city-per": {
  "q": "Su 100 persone che vivono nelle città del Perù, quante vivono a Lima?",
  "sentence": "Si contano anche le cittadine intorno a Lima.",
  "stamp": "abitanti delle città del Perù vivono a Lima"
 },
 "school-read-eth": {
  "q": "Su 100 adulti in Etiopia, quanti sanno leggere e scrivere?",
  "sentence": "Qui adulti vuol dire tutte le persone dai 15 anni in su.",
  "stamp": "adulti in Etiopia sanno leggere e scrivere"
 },
 "people-born-abroad-aus": {
  "q": "Su 100 persone in Australia, quante sono nate in un altro Paese?",
  "sentence": "In tutto il mondo sono solo circa 4 su 100.",
  "stamp": "in Australia sono nate in un altro Paese"
 },
 "work-managers-jpn": {
  "q": "Su 100 dirigenti in Giappone, quanti sono donne?",
  "sentence": "Sono i capi di livello medio e alto.",
  "stamp": "dirigenti in Giappone sono donne"
 },
 "people-ministers-tur": {
  "q": "Su 100 ministri del governo in Turchia, quanti sono donne?",
  "sentence": "Dato del 2025. In tutto il mondo sono circa 22 su 100.",
  "stamp": "ministri in Turchia sono donne"
 },
 "youth-neither-bra": {
  "q": "Su 100 giovani in Brasile, quanti non studiano, non lavorano e non fanno un corso di formazione?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni.",
  "stamp": "giovani in Brasile non studiano, non lavorano e non fanno formazione"
 },
 "home-internet-tur": {
  "q": "Su 100 persone in Turchia, quante usano internet?",
  "sentence": "Le altre 10 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Turchia usano internet"
 },
 "money-830-bra": {
  "q": "Su 100 persone in Brasile, quante vivono con meno di 8,30 dollari al giorno?",
  "sentence": "I dollari sono adattati a ciò che il denaro permette di comprare lì.",
  "stamp": "in Brasile vivono con meno di 8,30 dollari al giorno"
 },
 "long-boys-usa": {
  "q": "Su 100 bambini maschi che nascono oggi negli Stati Uniti, quanti arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi. In tutto il mondo sono circa 74 su 100.",
  "stamp": "bambini maschi nati negli Stati Uniti arriveranno a 65 anni"
 },
 "work-services-ind": {
  "q": "Su 100 persone che lavorano in India, quante lavorano nei servizi, come negozi, scuole e uffici?",
  "sentence": "I servizi comprendono commercio, trasporti, alberghi, scuola, sanità e lavoro d'ufficio.",
  "stamp": "in India lavorano nei servizi"
 },
 "work-farming-tha": {
  "q": "Su 100 persone che lavorano in Thailandia, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Thailandia lavorano nell'agricoltura"
 },
 "work-managers-ita": {
  "q": "Su 100 dirigenti in Italia, quanti sono donne?",
  "sentence": "Sono i capi di livello medio e alto.",
  "stamp": "dirigenti in Italia sono donne"
 },
 "work-short-week-deu": {
  "q": "Su 100 persone che lavorano in Germania, quante lavorano meno di 35 ore a settimana?",
  "sentence": "Le altre 56 lavorano 35 ore o più.",
  "stamp": "in Germania lavorano meno di 35 ore a settimana"
 },
 "home-city-usa": {
  "q": "Su 100 persone negli Stati Uniti, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 20 vivono in campagna.",
  "stamp": "negli Stati Uniti vivono in città o cittadine"
 },
 "people-children-fra": {
  "q": "Su 100 persone in Francia, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Francia hanno meno di 15 anni"
 },
 "work-youth-jobless-zaf": {
  "q": "Su 100 giovani in Sudafrica che vogliono lavorare, quanti non hanno un lavoro?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni. In tutto il mondo sono circa 13 su 100.",
  "stamp": "giovani in Sudafrica che vogliono lavorare non hanno un lavoro"
 },
 "poor-south-of-sahara": {
  "q": "Su 100 persone nel mondo che vivono con meno di 3 dollari al giorno, quante vivono in Africa a sud del Sahara?",
  "sentence": "I dollari sono adattati a ciò che il denaro permette di comprare in ogni Paese.",
  "stamp": "persone con meno di 3 dollari al giorno vivono in Africa a sud del Sahara"
 },
 "teach-university-gbr": {
  "q": "Su 100 professori universitari nel Regno Unito, quanti sono donne?",
  "sentence": "Quindi circa 52 sono uomini.",
  "stamp": "professori universitari nel Regno Unito sono donne"
 },
 "school-finished-tur": {
  "q": "Su 100 persone in Turchia dai 25 anni in su, quante hanno finito le superiori?",
  "sentence": "È la scuola che si fa fino a circa 18 anni.",
  "stamp": "in Turchia dai 25 anni in su hanno finito le superiori"
 },
 "home-big-city-ind": {
  "q": "Su 100 persone in India, quante vivono in una città con più di un milione di abitanti?",
  "sentence": "Si contano anche le cittadine intorno alla città.",
  "stamp": "in India vivono in una città con più di un milione di abitanti"
 },
 "teach-secondary": {
  "q": "Su 100 professori di medie e superiori nel mondo, quanti sono donne?",
  "sentence": "Quindi circa 44 sono uomini.",
  "stamp": "professori di medie e superiori nel mondo sono donne"
 },
 "countryside-india": {
  "q": "Su 100 persone nel mondo che vivono in campagna, quante vivono in India?",
  "sentence": "In India stessa, circa 64 persone su 100 vivono in campagna.",
  "stamp": "persone che vivono in campagna sono in India"
 },
 "home-soap-eth": {
  "q": "Su 100 persone in Etiopia, quante hanno in casa acqua e sapone per lavarsi le mani?",
  "sentence": "Quindi circa 94 su 100 non li hanno.",
  "stamp": "in Etiopia hanno acqua e sapone in casa"
 },
 "health-food-ken": {
  "q": "Su 100 persone in Kenya, quante non sono sicure di avere sempre abbastanza cibo buono?",
  "sentence": "In qualche momento dell'anno i soldi non sono bastati per averlo.",
  "stamp": "in Kenya non sono sicure di avere sempre abbastanza cibo buono"
 },
 "work-farming-tur": {
  "q": "Su 100 persone che lavorano in Turchia, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Turchia lavorano nell'agricoltura"
 },
 "health-tobacco-women-fra": {
  "q": "Su 100 donne in Francia, quante usano tabacco?",
  "sentence": "In tutto il mondo sono circa 7 su 100.",
  "stamp": "donne in Francia usano tabacco"
 },
 "live-no-coast": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese che non ha il mare?",
  "sentence": "Tra questi Paesi, l'Etiopia è quello con più abitanti.",
  "stamp": "vivono in un Paese senza mare"
 },
 "work-short-week-tur": {
  "q": "Su 100 persone che lavorano in Turchia, quante lavorano meno di 35 ore a settimana?",
  "sentence": "Le altre 76 lavorano 35 ore o più.",
  "stamp": "in Turchia lavorano meno di 35 ore a settimana"
 },
 "home-largest-city-gbr": {
  "q": "Su 100 persone che vivono nelle città del Regno Unito, quante vivono a Londra?",
  "sentence": "Si contano anche le cittadine intorno a Londra.",
  "stamp": "abitanti delle città del Regno Unito vivono a Londra"
 },
 "home-internet-bgd": {
  "q": "Su 100 persone in Bangladesh, quante usano internet?",
  "sentence": "Le altre 47 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Bangladesh usano internet"
 },
 "work-managers-ind": {
  "q": "Su 100 dirigenti in India, quanti sono donne?",
  "sentence": "Sono i capi di livello medio e alto.",
  "stamp": "dirigenti in India sono donne"
 },
 "health-food-usa": {
  "q": "Su 100 persone negli Stati Uniti, quante non sono sicure di avere sempre abbastanza cibo buono?",
  "sentence": "In qualche momento dell'anno i soldi non sono bastati per averlo.",
  "stamp": "negli Stati Uniti non sono sicure di avere sempre abbastanza cibo buono"
 },
 "home-city-ita": {
  "q": "Su 100 persone in Italia, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 30 vivono in campagna.",
  "stamp": "in Italia vivono in città o cittadine"
 },
 "health-diabetes-egy": {
  "q": "Su 100 adulti in Egitto, quanti hanno il diabete?",
  "sentence": "In tutto il mondo sono circa 11 su 100.",
  "stamp": "adulti in Egitto hanno il diabete"
 },
 "school-finished-gbr": {
  "q": "Su 100 persone nel Regno Unito dai 25 anni in su, quante hanno finito le superiori?",
  "sentence": "È la scuola che si fa fino a circa 18 anni.",
  "stamp": "nel Regno Unito dai 25 anni in su hanno finito le superiori"
 },
 "youth-neither-ind": {
  "q": "Su 100 giovani in India, quanti non studiano, non lavorano e non fanno un corso di formazione?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni.",
  "stamp": "giovani in India non studiano, non lavorano e non fanno formazione"
 },
 "work-managers-usa": {
  "q": "Su 100 dirigenti negli Stati Uniti, quanti sono donne?",
  "sentence": "Sono i capi di livello medio e alto.",
  "stamp": "dirigenti negli Stati Uniti sono donne"
 },
 "home-big-city-tur": {
  "q": "Su 100 persone in Turchia, quante vivono in una città con più di un milione di abitanti?",
  "sentence": "Si contano anche le cittadine intorno alla città.",
  "stamp": "in Turchia vivono in una città con più di un milione di abitanti"
 },
 "health-tobacco-men": {
  "q": "Su 100 uomini nel mondo, quanti usano tabacco?",
  "sentence": "Contano sigarette, narghilè e tabacco da masticare.",
  "stamp": "uomini nel mondo usano tabacco"
 },
 "people-children-ita": {
  "q": "Su 100 persone in Italia, quante hanno meno di 15 anni?",
  "sentence": "Si contano tutti, dai neonati ai ragazzi di 14 anni.",
  "stamp": "in Italia hanno meno di 15 anni"
 },
 "work-women-active-mdg": {
  "q": "Su 100 donne in Madagascar, quante hanno un lavoro o lo cercano?",
  "sentence": "Donne dai 15 anni in su. In tutto il mondo sono circa 49 su 100.",
  "stamp": "donne in Madagascar hanno un lavoro o lo cercano"
 },
 "home-internet-ita": {
  "q": "Su 100 persone in Italia, quante usano internet?",
  "sentence": "Le altre 10 non sono andate online negli ultimi tre mesi.",
  "stamp": "in Italia usano internet"
 },
 "teach-university-phl": {
  "q": "Su 100 professori universitari nelle Filippine, quanti sono donne?",
  "sentence": "Quindi circa 49 sono uomini.",
  "stamp": "professori universitari nelle Filippine sono donne"
 },
 "internet-india": {
  "q": "Su 100 persone nel mondo che usano internet, quante vivono in India?",
  "sentence": "Solo la Cina ha più persone che usano internet.",
  "stamp": "persone che usano internet vivono in India"
 },
 "home-largest-city-tha": {
  "q": "Su 100 persone che vivono nelle città della Thailandia, quante vivono a Bangkok?",
  "sentence": "Si contano anche le cittadine intorno a Bangkok.",
  "stamp": "abitanti delle città della Thailandia vivono a Bangkok"
 },
 "long-girls": {
  "q": "Su 100 bambine che nascono oggi nel mondo, quante arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi a ogni età.",
  "stamp": "bambine nate nel mondo arriveranno a 65 anni"
 },
 "babies-africa": {
  "q": "Su 100 bambini che nascono nel mondo, quanti nascono in Africa?",
  "sentence": "Eppure ci vivono solo circa 19 persone su 100.",
  "stamp": "bambini nascono in Africa"
 },
 "money-830": {
  "q": "Su 100 persone nel mondo, quante vivono con meno di 8,30 dollari al giorno?",
  "sentence": "I dollari sono adattati a ciò che il denaro permette di comprare in ogni Paese.",
  "stamp": "nel mondo vivono con meno di 8,30 dollari al giorno"
 },
 "school-degree-ita": {
  "q": "Su 100 persone in Italia dai 25 anni in su, quante hanno una laurea?",
  "sentence": "Quindi circa 82 su 100 non ce l'hanno.",
  "stamp": "in Italia dai 25 anni in su hanno una laurea"
 },
 "home-big-city-aus": {
  "q": "Su 100 persone in Australia, quante vivono in una città con più di un milione di abitanti?",
  "sentence": "Si contano anche le cittadine intorno alla città.",
  "stamp": "in Australia vivono in una città con più di un milione di abitanti"
 },
 "work-boss-bra": {
  "q": "Su 100 aziende in Brasile, quante hanno una donna a capo?",
  "sentence": "Sono aziende con almeno cinque lavoratori. In tutto il mondo sono circa 20 su 100.",
  "stamp": "aziende in Brasile hanno una donna a capo"
 },
 "live-g7": {
  "q": "Su 100 persone nel mondo, quante vivono in uno dei Paesi del G7?",
  "sentence": "Stati Uniti, Canada, Regno Unito, Francia, Germania, Italia e Giappone.",
  "stamp": "vivono in un Paese del G7"
 },
 "people-parliament-usa": {
  "q": "Su 100 parlamentari negli Stati Uniti, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 71 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari negli Stati Uniti sono donne"
 },
 "home-internet-phl": {
  "q": "Su 100 persone nelle Filippine, quante usano internet?",
  "sentence": "Le altre 33 non sono andate online negli ultimi tre mesi.",
  "stamp": "nelle Filippine usano internet"
 },
 "work-youth-jobless-esp": {
  "q": "Su 100 giovani in Spagna che vogliono lavorare, quanti non hanno un lavoro?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni. In tutto il mondo sono circa 13 su 100.",
  "stamp": "giovani in Spagna che vogliono lavorare non hanno un lavoro"
 },
 "work-farming-pol": {
  "q": "Su 100 persone che lavorano in Polonia, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Polonia lavorano nell'agricoltura"
 },
 "old-europe": {
  "q": "Su 100 persone nel mondo che hanno 65 anni o più, quante vivono in Europa?",
  "sentence": "Contando tutte le età, ci vivono solo circa 9 persone su 100.",
  "stamp": "persone di 65 anni o più vivono in Europa"
 },
 "people-born-abroad-swe": {
  "q": "Su 100 persone in Svezia, quante sono nate in un altro Paese?",
  "sentence": "In tutto il mondo sono solo circa 4 su 100.",
  "stamp": "in Svezia sono nate in un altro Paese"
 },
 "death-injury-tur": {
  "q": "Su 100 persone che muoiono in Turchia, quante muoiono per un incidente, una caduta o una violenza?",
  "sentence": "In tutto il mondo sono circa 8 su 100.",
  "stamp": "in Turchia muoiono per un incidente o una violenza"
 },
 "school-read-tza": {
  "q": "Su 100 adulti in Tanzania, quanti sanno leggere e scrivere?",
  "sentence": "Qui adulti vuol dire tutte le persone dai 15 anni in su.",
  "stamp": "adulti in Tanzania sanno leggere e scrivere"
 },
 "work-women-active": {
  "q": "Su 100 donne nel mondo, quante hanno un lavoro o lo cercano?",
  "sentence": "Donne dai 15 anni in su. Tra gli uomini sono circa 73 su 100.",
  "stamp": "donne nel mondo hanno un lavoro o lo cercano"
 },
 "work-youth-jobless-deu": {
  "q": "Su 100 giovani in Germania che vogliono lavorare, quanti non hanno un lavoro?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni. In tutto il mondo sono circa 13 su 100.",
  "stamp": "giovani in Germania che vogliono lavorare non hanno un lavoro"
 },
 "work-services-usa": {
  "q": "Su 100 persone che lavorano negli Stati Uniti, quante lavorano nei servizi, come negozi, scuole e uffici?",
  "sentence": "I servizi comprendono commercio, trasporti, alberghi, scuola, sanità e lavoro d'ufficio.",
  "stamp": "negli Stati Uniti lavorano nei servizi"
 },
 "city-china": {
  "q": "Su 100 persone nel mondo che vivono in città o cittadine, quante vivono in Cina?",
  "sentence": "Nessun Paese ha più persone che vivono in città.",
  "stamp": "abitanti delle città vivono in Cina"
 },
 "school-degree-ind": {
  "q": "Su 100 persone in India dai 25 anni in su, quante hanno una laurea?",
  "sentence": "Quindi circa 85 su 100 non ce l'hanno.",
  "stamp": "in India dai 25 anni in su hanno una laurea"
 },
 "teach-secondary-rus": {
  "q": "Su 100 professori di medie e superiori in Russia, quanti sono donne?",
  "sentence": "Quindi circa 15 sono uomini.",
  "stamp": "professori di medie e superiori in Russia sono donne"
 },
 "live-commonwealth": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese del Commonwealth?",
  "sentence": "Sono 56 Paesi, in maggior parte un tempo governati dal Regno Unito. L'India è il più grande.",
  "stamp": "vivono nel Commonwealth"
 },
 "work-self-grc": {
  "q": "Su 100 persone che lavorano in Grecia, quante lavorano per conto proprio?",
  "sentence": "Ci sono anche le persone che aiutano in un'attività o in una fattoria di famiglia senza stipendio.",
  "stamp": "in Grecia lavorano per conto proprio"
 },
 "teach-university-ita": {
  "q": "Su 100 professori universitari in Italia, quanti sono donne?",
  "sentence": "Quindi circa 60 sono uomini.",
  "stamp": "professori universitari in Italia sono donne"
 },
 "long-girls-rus": {
  "q": "Su 100 bambine che nascono oggi in Russia, quante arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi. In tutto il mondo sono circa 83 su 100.",
  "stamp": "bambine nate in Russia arriveranno a 65 anni"
 },
 "work-boss-kor": {
  "q": "Su 100 aziende in Corea del Sud, quante hanno una donna a capo?",
  "sentence": "Sono aziende con almeno cinque lavoratori. In tutto il mondo sono circa 20 su 100.",
  "stamp": "aziende in Corea del Sud hanno una donna a capo"
 },
 "work-women-active-ind": {
  "q": "Su 100 donne in India, quante hanno un lavoro o lo cercano?",
  "sentence": "Donne dai 15 anni in su. In tutto il mondo sono circa 49 su 100.",
  "stamp": "donne in India hanno un lavoro o lo cercano"
 },
 "school-read-sen": {
  "q": "Su 100 adulti in Senegal, quanti sanno leggere e scrivere?",
  "sentence": "Qui adulti vuol dire tutte le persone dai 15 anni in su.",
  "stamp": "adulti in Senegal sanno leggere e scrivere"
 },
 "death-illness-egy": {
  "q": "Su 100 persone che muoiono in Egitto, quante muoiono per una malattia non contagiosa, come quelle del cuore?",
  "sentence": "In tutto il mondo sono circa 74 su 100.",
  "stamp": "in Egitto muoiono per una malattia non contagiosa"
 },
 "home-internet-cod": {
  "q": "Su 100 persone nella Repubblica Democratica del Congo, quante usano internet?",
  "sentence": "Le altre 80 non sono andate online negli ultimi tre mesi.",
  "stamp": "nella Repubblica Democratica del Congo usano internet"
 },
 "school-degree-usa": {
  "q": "Su 100 persone negli Stati Uniti dai 25 anni in su, quante hanno una laurea?",
  "sentence": "Quindi circa 61 su 100 non ce l'hanno.",
  "stamp": "negli Stati Uniti dai 25 anni in su hanno una laurea"
 },
 "health-tobacco-men-idn": {
  "q": "Su 100 uomini in Indonesia, quanti usano tabacco?",
  "sentence": "In tutto il mondo sono circa 33 su 100.",
  "stamp": "uomini in Indonesia usano tabacco"
 },
 "home-largest-city-egy": {
  "q": "Su 100 persone che vivono nelle città dell'Egitto, quante vivono al Cairo?",
  "sentence": "Si contano anche le cittadine intorno al Cairo.",
  "stamp": "abitanti delle città dell'Egitto vivono al Cairo"
 },
 "live-mediterranean": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese sul mar Mediterraneo?",
  "sentence": "Tra questi Paesi, Egitto, Turchia e Francia sono quelli con più abitanti.",
  "stamp": "vivono in un Paese sul Mediterraneo"
 },
 "people-parliament-ita": {
  "q": "Su 100 parlamentari in Italia, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 67 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Italia sono donne"
 },
 "work-boss-tha": {
  "q": "Su 100 aziende in Thailandia, quante hanno una donna a capo?",
  "sentence": "Sono aziende con almeno cinque lavoratori. In tutto il mondo sono circa 20 su 100.",
  "stamp": "aziende in Thailandia hanno una donna a capo"
 },
 "home-cooking-mex": {
  "q": "Su 100 persone in Messico, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 12 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in Messico cucinano con combustibile pulito"
 },
 "people-65-grc": {
  "q": "Su 100 persone in Grecia, quante hanno 65 anni o più?",
  "sentence": "Le altre 76 hanno meno di 65 anni.",
  "stamp": "in Grecia hanno 65 anni o più"
 },
 "health-diabetes": {
  "q": "Su 100 adulti nel mondo, quanti hanno il diabete?",
  "sentence": "Con il diabete c'è troppo zucchero nel sangue.",
  "stamp": "adulti nel mondo hanno il diabete"
 },
 "children-india": {
  "q": "Su 100 bambini sotto i 15 anni nel mondo, quanti vivono in India?",
  "sentence": "Nessun Paese ha più bambini.",
  "stamp": "bambini sotto i 15 anni vivono in India"
 },
 "school-finished-vnm": {
  "q": "Su 100 persone in Vietnam dai 25 anni in su, quante hanno finito le superiori?",
  "sentence": "È la scuola che si fa fino a circa 18 anni.",
  "stamp": "in Vietnam dai 25 anni in su hanno finito le superiori"
 },
 "long-boys-zaf": {
  "q": "Su 100 bambini maschi che nascono oggi in Sudafrica, quanti arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi. In tutto il mondo sono circa 74 su 100.",
  "stamp": "bambini maschi nati in Sudafrica arriveranno a 65 anni"
 },
 "work-boss": {
  "q": "Su 100 aziende nel mondo, quante hanno una donna a capo?",
  "sentence": "Sono aziende con almeno cinque lavoratori.",
  "stamp": "aziende nel mondo hanno una donna a capo"
 },
 "people-ministers-jpn": {
  "q": "Su 100 ministri del governo in Giappone, quanti sono donne?",
  "sentence": "Dato del 2025. In tutto il mondo sono circa 22 su 100.",
  "stamp": "ministri in Giappone sono donne"
 },
 "home-soap-ind": {
  "q": "Su 100 persone in India, quante hanno in casa acqua e sapone per lavarsi le mani?",
  "sentence": "Quindi circa 10 su 100 non li hanno.",
  "stamp": "in India hanno acqua e sapone in casa"
 },
 "death-injury-mex": {
  "q": "Su 100 persone che muoiono in Messico, quante muoiono per un incidente, una caduta o una violenza?",
  "sentence": "In tutto il mondo sono circa 8 su 100.",
  "stamp": "in Messico muoiono per un incidente o una violenza"
 },
 "money-account-egy": {
  "q": "Su 100 adulti in Egitto, quanti hanno un conto in banca o un conto di denaro mobile?",
  "sentence": "Un conto di denaro mobile sta sul telefono, e non serve una filiale di banca.",
  "stamp": "adulti in Egitto hanno un conto bancario o mobile"
 },
 "home-largest-city-arg": {
  "q": "Su 100 persone che vivono nelle città dell'Argentina, quante vivono a Buenos Aires?",
  "sentence": "Si contano anche le cittadine intorno a Buenos Aires.",
  "stamp": "abitanti delle città dell'Argentina vivono a Buenos Aires"
 },
 "teach-university-rus": {
  "q": "Su 100 professori universitari in Russia, quanti sono donne?",
  "sentence": "Quindi circa 34 sono uomini.",
  "stamp": "professori universitari in Russia sono donne"
 },
 "youth-neither-ita": {
  "q": "Su 100 giovani in Italia, quanti non studiano, non lavorano e non fanno un corso di formazione?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni.",
  "stamp": "giovani in Italia non studiano, non lavorano e non fanno formazione"
 },
 "money-830-chn": {
  "q": "Su 100 persone in Cina, quante vivono con meno di 8,30 dollari al giorno?",
  "sentence": "I dollari sono adattati a ciò che il denaro permette di comprare lì.",
  "stamp": "in Cina vivono con meno di 8,30 dollari al giorno"
 },
 "people-65-tur": {
  "q": "Su 100 persone in Turchia, quante hanno 65 anni o più?",
  "sentence": "Le altre 89 hanno meno di 65 anni.",
  "stamp": "in Turchia hanno 65 anni o più"
 },
 "home-big-city-jpn": {
  "q": "Su 100 persone in Giappone, quante vivono in una città con più di un milione di abitanti?",
  "sentence": "Si contano anche le cittadine intorno alla città.",
  "stamp": "in Giappone vivono in una città con più di un milione di abitanti"
 },
 "death-illness": {
  "q": "Su 100 persone che muoiono nel mondo, quante muoiono per una malattia non contagiosa, come quelle del cuore?",
  "sentence": "Al primo posto ci sono le malattie del cuore, poi i tumori.",
  "stamp": "nel mondo muoiono per una malattia non contagiosa"
 },
 "live-drive-left": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese dove si guida a sinistra?",
  "sentence": "Tra questi ci sono l'India, l'Indonesia, il Pakistan e il Giappone.",
  "stamp": "vivono dove si guida a sinistra"
 },
 "teach-primary-bra": {
  "q": "Su 100 maestri delle elementari in Brasile, quanti sono donne?",
  "sentence": "Quindi circa 11 sono uomini.",
  "stamp": "maestri delle elementari in Brasile sono donne"
 },
 "work-women-active-vnm": {
  "q": "Su 100 donne in Vietnam, quante hanno un lavoro o lo cercano?",
  "sentence": "Donne dai 15 anni in su. In tutto il mondo sono circa 49 su 100.",
  "stamp": "donne in Vietnam hanno un lavoro o lo cercano"
 },
 "people-ministers-ita": {
  "q": "Su 100 ministri del governo in Italia, quanti sono donne?",
  "sentence": "Dato del 2025. In tutto il mondo sono circa 22 su 100.",
  "stamp": "ministri in Italia sono donne"
 },
 "health-diabetes-usa": {
  "q": "Su 100 adulti negli Stati Uniti, quanti hanno il diabete?",
  "sentence": "In tutto il mondo sono circa 11 su 100.",
  "stamp": "adulti negli Stati Uniti hanno il diabete"
 },
 "home-largest-city-mex": {
  "q": "Su 100 persone che vivono nelle città del Messico, quante vivono a Città del Messico?",
  "sentence": "Si contano anche le cittadine intorno a Città del Messico.",
  "stamp": "abitanti delle città del Messico vivono a Città del Messico"
 },
 "people-parliament-sen": {
  "q": "Su 100 parlamentari in Senegal, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 59 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Senegal sono donne"
 },
 "work-youth-jobless-ind": {
  "q": "Su 100 giovani in India che vogliono lavorare, quanti non hanno un lavoro?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni. In tutto il mondo sono circa 13 su 100.",
  "stamp": "giovani in India che vogliono lavorare non hanno un lavoro"
 },
 "health-food": {
  "q": "Su 100 persone nel mondo, quante non sono sicure di avere sempre abbastanza cibo buono?",
  "sentence": "In qualche momento dell'anno i soldi non sono bastati per averlo.",
  "stamp": "nel mondo non sono sicure di avere sempre abbastanza cibo buono"
 },
 "long-boys-ita": {
  "q": "Su 100 bambini maschi che nascono oggi in Italia, quanti arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi. In tutto il mondo sono circa 74 su 100.",
  "stamp": "bambini maschi nati in Italia arriveranno a 65 anni"
 },
 "school-degree-chn": {
  "q": "Su 100 persone in Cina dai 25 anni in su, quante hanno una laurea?",
  "sentence": "Quindi circa 92 su 100 non ce l'hanno.",
  "stamp": "in Cina dai 25 anni in su hanno una laurea"
 },
 "school-finished-prt": {
  "q": "Su 100 persone in Portogallo dai 25 anni in su, quante hanno finito le superiori?",
  "sentence": "È la scuola che si fa fino a circa 18 anni.",
  "stamp": "in Portogallo dai 25 anni in su hanno finito le superiori"
 },
 "work-women-sau": {
  "q": "Su 100 persone che lavorano in Arabia Saudita, quante sono donne?",
  "sentence": "La forza lavoro conta tutte le persone che hanno un lavoro o lo cercano.",
  "stamp": "tra chi lavora in Arabia Saudita sono donne"
 },
 "work-self-bra": {
  "q": "Su 100 persone che lavorano in Brasile, quante lavorano per conto proprio?",
  "sentence": "Ci sono anche le persone che aiutano in un'attività o in una fattoria di famiglia senza stipendio.",
  "stamp": "in Brasile lavorano per conto proprio"
 },
 "home-city-tur": {
  "q": "Su 100 persone in Turchia, quante vivono in una città o in una cittadina?",
  "sentence": "Le altre 11 vivono in campagna.",
  "stamp": "in Turchia vivono in città o cittadine"
 },
 "youth-neither-zaf": {
  "q": "Su 100 giovani in Sudafrica, quanti non studiano, non lavorano e non fanno un corso di formazione?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni.",
  "stamp": "giovani in Sudafrica non studiano, non lavorano e non fanno formazione"
 },
 "home-largest-city-kor": {
  "q": "Su 100 persone che vivono nelle città della Corea del Sud, quante vivono a Seul?",
  "sentence": "Si contano anche le cittadine intorno a Seul.",
  "stamp": "abitanti delle città della Corea del Sud vivono a Seul"
 },
 "long-boys-mex": {
  "q": "Su 100 bambini maschi che nascono oggi in Messico, quanti arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi. In tutto il mondo sono circa 74 su 100.",
  "stamp": "bambini maschi nati in Messico arriveranno a 65 anni"
 },
 "home-cooking-gha": {
  "q": "Su 100 persone in Ghana, quante cucinano con un combustibile pulito, come gas o elettricità?",
  "sentence": "Le altre 65 cucinano con combustibili come legna, carbone di legna o carbone.",
  "stamp": "in Ghana cucinano con combustibile pulito"
 },
 "people-parliament-chn": {
  "q": "Su 100 parlamentari in Cina, quanti sono donne?",
  "sentence": "Quindi gli uomini occupano circa 73 seggi su 100 nella sua camera bassa o unica.",
  "stamp": "parlamentari in Cina sono donne"
 },
 "work-managers-swe": {
  "q": "Su 100 dirigenti in Svezia, quanti sono donne?",
  "sentence": "Sono i capi di livello medio e alto.",
  "stamp": "dirigenti in Svezia sono donne"
 },
 "teach-secondary-mar": {
  "q": "Su 100 professori di medie e superiori in Marocco, quanti sono donne?",
  "sentence": "Quindi circa 60 sono uomini.",
  "stamp": "professori di medie e superiori in Marocco sono donne"
 },
 "work-farming-mdg": {
  "q": "Su 100 persone che lavorano in Madagascar, quante lavorano nell'agricoltura?",
  "sentence": "Qui l'agricoltura comprende anche la silvicoltura e la pesca.",
  "stamp": "in Madagascar lavorano nell'agricoltura"
 },
 "long-girls-ind": {
  "q": "Su 100 bambine che nascono oggi in India, quante arriveranno a 65 anni?",
  "sentence": "Il calcolo usa i rischi di oggi. In tutto il mondo sono circa 83 su 100.",
  "stamp": "bambine nate in India arriveranno a 65 anni"
 },
 "people-born-abroad-che": {
  "q": "Su 100 persone in Svizzera, quante sono nate in un altro Paese?",
  "sentence": "In tutto il mondo sono solo circa 4 su 100.",
  "stamp": "in Svizzera sono nate in un altro Paese"
 },
 "home-largest-city-grc": {
  "q": "Su 100 persone che vivono nelle città della Grecia, quante vivono ad Atene?",
  "sentence": "Si contano anche le cittadine intorno ad Atene.",
  "stamp": "abitanti delle città della Grecia vivono ad Atene"
 },
 "live-under-50-million": {
  "q": "Su 100 persone nel mondo, quante vivono in un Paese con meno di 50 milioni di abitanti?",
  "sentence": "La maggior parte dei Paesi è così piccola.",
  "stamp": "vivono in un Paese con meno di 50 milioni di abitanti"
 },
 "work-boss-jpn": {
  "q": "Su 100 aziende in Giappone, quante hanno una donna a capo?",
  "sentence": "Sono aziende con almeno cinque lavoratori. In tutto il mondo sono circa 20 su 100.",
  "stamp": "aziende in Giappone hanno una donna a capo"
 },
 "people-ministers": {
  "q": "Su 100 ministri del governo nel mondo, quanti sono donne?",
  "sentence": "Dato del 2025.",
  "stamp": "ministri nel mondo sono donne"
 },
 "money-420": {
  "q": "Su 100 persone nel mondo, quante vivono con meno di 4,20 dollari al giorno?",
  "sentence": "I dollari sono adattati a ciò che il denaro permette di comprare in ogni Paese.",
  "stamp": "nel mondo vivono con meno di 4,20 dollari al giorno"
 },
 "home-big-city-gbr": {
  "q": "Su 100 persone nel Regno Unito, quante vivono in una città con più di un milione di abitanti?",
  "sentence": "Si contano anche le cittadine intorno alla città.",
  "stamp": "nel Regno Unito vivono in una città con più di un milione di abitanti"
 },
 "money-830-phl": {
  "q": "Su 100 persone nelle Filippine, quante vivono con meno di 8,30 dollari al giorno?",
  "sentence": "I dollari sono adattati a ciò che il denaro permette di comprare lì.",
  "stamp": "nelle Filippine vivono con meno di 8,30 dollari al giorno"
 },
 "work-self-nga": {
  "q": "Su 100 persone che lavorano in Nigeria, quante lavorano per conto proprio?",
  "sentence": "Ci sono anche le persone che aiutano in un'attività o in una fattoria di famiglia senza stipendio.",
  "stamp": "in Nigeria lavorano per conto proprio"
 },
 "youth-neither-tur": {
  "q": "Su 100 giovani in Turchia, quanti non studiano, non lavorano e non fanno un corso di formazione?",
  "sentence": "Giovani vuol dire dai 15 ai 24 anni.",
  "stamp": "giovani in Turchia non studiano, non lavorano e non fanno formazione"
 },
 "death-injury": {
  "q": "Su 100 persone che muoiono nel mondo, quante muoiono per un incidente, una caduta o una violenza?",
  "sentence": "Quindi 92 su 100 muoiono per altre cause.",
  "stamp": "nel mondo muoiono per un incidente o una violenza"
 },
 "people-born-abroad-ita": {
  "q": "Su 100 persone in Italia, quante sono nate in un altro Paese?",
  "sentence": "In tutto il mondo sono solo circa 4 su 100.",
  "stamp": "in Italia sono nate in un altro Paese"
 }
};
  var D = window.TURNSOUT_DATA && window.TURNSOUT_DATA["100-of-us"], list = D && (D.puzzles || D.questions), days = {};
  if (list && list.length) for (var d = 1; d <= 1000; d++) { var t = byId[list[(d - 1) % list.length].id]; if (t) days[d] = t; }
  window.LG_PUZZLES["100-of-us"] = days;
  window.LG_PUZZLES["100-of-us.byId"] = byId;
})();
