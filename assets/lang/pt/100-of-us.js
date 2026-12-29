/* Logicers: the pt words of 100-of-us, one entry per puzzle (by its id), laid under every day number that plays it up to day 1000
   (build_lang.py, from assets/lang/src/puzzles-100-of-us-pt.md). Day d plays puzzles[(d - 1) % stock], as in the game's own script, so a
   puzzle that comes round again keeps its words. Do not edit by hand: change the doc, rebuild. */
window.LG_PUZZLES = window.LG_PUZZLES || {};
(function () {
  var byId = {
 "live-india": {
  "q": "De cada 100 pessoas no mundo, quantas vivem na Índia?",
  "sentence": "Nenhum país tem mais habitantes.",
  "stamp": "vivem na Índia"
 },
 "live-high-income": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país de renda alta?",
  "sentence": "Renda alta é o grupo dos países mais ricos do Banco Mundial.",
  "stamp": "vivem em país de renda alta"
 },
 "live-africa": {
  "q": "De cada 100 pessoas no mundo, quantas vivem na África?",
  "sentence": "É o continente inteiro, do Marrocos à África do Sul.",
  "stamp": "vivem na África"
 },
 "live-eu": {
  "q": "De cada 100 pessoas no mundo, quantas vivem na União Europeia?",
  "sentence": "É a soma de todos os 27 países-membros.",
  "stamp": "vivem na União Europeia"
 },
 "live-asia": {
  "q": "De cada 100 pessoas no mundo, quantas vivem na Ásia?",
  "sentence": "Vive mais gente na Ásia do que em todos os outros continentes juntos.",
  "stamp": "vivem na Ásia"
 },
 "live-india-china": {
  "q": "De cada 100 pessoas no mundo, quantas vivem na Índia ou na China?",
  "sentence": "Mais de uma em cada três pessoas vive só nesses dois países.",
  "stamp": "vivem na Índia ou na China"
 },
 "live-americas": {
  "q": "De cada 100 pessoas no mundo, quantas vivem nas Américas?",
  "sentence": "Isso inclui a América do Norte, a Central e a do Sul, além do Caribe.",
  "stamp": "vivem nas Américas"
 },
 "live-low-income": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país de renda baixa?",
  "sentence": "Renda baixa é o grupo dos países mais pobres do Banco Mundial.",
  "stamp": "vivem em país de renda baixa"
 },
 "live-europe": {
  "q": "De cada 100 pessoas no mundo, quantas vivem na Europa?",
  "sentence": "Aqui, a Rússia conta como parte da Europa.",
  "stamp": "vivem na Europa"
 },
 "live-china": {
  "q": "De cada 100 pessoas no mundo, quantas vivem na China?",
  "sentence": "Só a Índia tem mais habitantes.",
  "stamp": "vivem na China"
 },
 "live-middle-income": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país de renda média?",
  "sentence": "A maioria das pessoas vive em países que não são nem ricos nem pobres.",
  "stamp": "vivem em país de renda média"
 },
 "live-ten-biggest": {
  "q": "De cada 100 pessoas no mundo, quantas vivem nos dez países mais populosos?",
  "sentence": "As outras 43 se espalham por mais de 200 países e territórios.",
  "stamp": "vivem nos dez países mais populosos"
 },
 "home-electricity": {
  "q": "De cada 100 pessoas no mundo, quantas têm eletricidade em casa?",
  "sentence": "Então cerca de 8 em cada 100 ainda vivem sem eletricidade.",
  "stamp": "têm eletricidade em casa"
 },
 "people-children": {
  "q": "De cada 100 pessoas no mundo, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "têm menos de 15 anos"
 },
 "home-internet": {
  "q": "De cada 100 pessoas no mundo, quantas usam a internet?",
  "sentence": "As outras 26 não acessaram a internet nos últimos três meses.",
  "stamp": "usam a internet"
 },
 "work-farming": {
  "q": "De cada 100 trabalhadores no mundo, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura"
 },
 "school-read": {
  "q": "De cada 100 adultos no mundo, quantos sabem ler e escrever?",
  "sentence": "Aqui, adultos são todas as pessoas de 15 anos ou mais.",
  "stamp": "adultos sabem ler e escrever"
 },
 "people-parliament": {
  "q": "De cada 100 parlamentares no mundo, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 73 de cada 100 cadeiras.",
  "stamp": "parlamentares são mulheres"
 },
 "home-city": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 42 vivem no campo.",
  "stamp": "vivem em cidades"
 },
 "health-measles": {
  "q": "De cada 100 crianças de 1 ano no mundo, quantas estão vacinadas contra o sarampo?",
  "sentence": "Então cerca de 16 em cada 100 começam a vida sem essa proteção.",
  "stamp": "crianças de 1 ano vacinadas contra o sarampo"
 },
 "home-water": {
  "q": "De cada 100 pessoas no mundo, quantas têm água potável segura em casa?",
  "sentence": "Segura quer dizer: dentro de casa, disponível quando se precisa e livre de contaminação.",
  "stamp": "têm água potável segura em casa"
 },
 "money-poverty": {
  "q": "De cada 100 pessoas no mundo, quantas vivem com menos de 3 dólares por dia?",
  "sentence": "Os 3 dólares são ajustados ao que o dinheiro compra em cada país.",
  "stamp": "vivem com menos de 3 dólares por dia"
 },
 "people-65": {
  "q": "De cada 100 pessoas no mundo, quantas têm 65 anos ou mais?",
  "sentence": "As outras 90 têm menos de 65 anos.",
  "stamp": "têm 65 anos ou mais"
 },
 "work-women": {
  "q": "De cada 100 pessoas na força de trabalho mundial, quantas são mulheres?",
  "sentence": "A força de trabalho reúne todas as pessoas que têm emprego ou estão procurando um.",
  "stamp": "trabalhadores são mulheres"
 },
 "home-toilet": {
  "q": "De cada 100 pessoas no mundo, quantas têm banheiro seguro em casa?",
  "sentence": "Seguro quer dizer um banheiro que não é dividido com outras casas e em que os dejetos são descartados com segurança ou tratados.",
  "stamp": "têm banheiro seguro em casa"
 },
 "money-account": {
  "q": "De cada 100 adultos no mundo, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos têm conta bancária ou carteira digital"
 },
 "health-hunger": {
  "q": "De cada 100 pessoas no mundo, quantas não têm comida suficiente?",
  "sentence": "Não ter comida suficiente quer dizer comer, com regularidade, menos calorias do que o corpo precisa para uma vida normal e ativa.",
  "stamp": "não têm comida suficiente"
 },
 "work-services": {
  "q": "De cada 100 trabalhadores no mundo, quantos trabalham em serviços, como lojas, escolas e escritórios?",
  "sentence": "Serviços incluem comércio, transporte, hotéis, educação, saúde e trabalho de escritório.",
  "stamp": "trabalhadores em serviços"
 },
 "home-cooking": {
  "q": "De cada 100 pessoas no mundo, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 26 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "cozinham com combustível limpo"
 },
 "people-women": {
  "q": "De cada 100 pessoas no mundo, quantas são mulheres ou meninas?",
  "sentence": "Então cerca de 50 são homens ou meninos.",
  "stamp": "são mulheres ou meninas"
 },
 "health-births": {
  "q": "De cada 100 bebês que nascem no mundo, quantos nascem com a ajuda de um profissional de saúde qualificado?",
  "sentence": "Qualificado quer dizer que estudou para isso, como médico, enfermeiro ou parteira.",
  "stamp": "nascimentos com profissional qualificado"
 },
 "work-industry": {
  "q": "De cada 100 trabalhadores no mundo, quantos trabalham na indústria, como fábricas e construção?",
  "sentence": "Indústria quer dizer mineração, fábricas, construção e fornecimento de energia e de água.",
  "stamp": "trabalhadores na indústria"
 },
 "home-slum": {
  "q": "De cada 100 pessoas que moram nas cidades do mundo, quantas vivem em moradias precárias?",
  "sentence": "Uma moradia precária não tem pelo menos uma coisa básica, como água limpa, banheiro, espaço suficiente ou paredes firmes.",
  "stamp": "moradores de cidades em moradias precárias"
 },
 "health-tobacco": {
  "q": "De cada 100 adultos no mundo, quantos usam tabaco?",
  "sentence": "Aqui, adultos são todas as pessoas de 15 anos ou mais. Tabaco é mais do que cigarro.",
  "stamp": "adultos usam tabaco"
 },
 "work-self": {
  "q": "De cada 100 trabalhadores no mundo, quantos trabalham por conta própria?",
  "sentence": "Isso inclui quem ajuda no negócio ou na lavoura da família sem receber salário.",
  "stamp": "trabalhadores por conta própria"
 },
 "people-parliament-fra": {
  "q": "De cada 100 parlamentares na França, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 64 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares na França são mulheres"
 },
 "home-internet-bra": {
  "q": "De cada 100 pessoas no Brasil, quantas usam a internet?",
  "sentence": "As outras 16 não acessaram a internet nos últimos três meses.",
  "stamp": "no Brasil usam a internet"
 },
 "people-65-rus": {
  "q": "De cada 100 pessoas na Rússia, quantas têm 65 anos ou mais?",
  "sentence": "As outras 82 têm menos de 65 anos.",
  "stamp": "na Rússia têm 65 anos ou mais"
 },
 "home-city-jpn": {
  "q": "De cada 100 pessoas no Japão, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 8 vivem no campo.",
  "stamp": "no Japão vivem em cidades"
 },
 "money-account-tur": {
  "q": "De cada 100 adultos na Turquia, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos na Turquia têm conta bancária ou carteira digital"
 },
 "people-children-ken": {
  "q": "De cada 100 pessoas no Quênia, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "no Quênia têm menos de 15 anos"
 },
 "work-farming-chn": {
  "q": "De cada 100 trabalhadores na China, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura da China"
 },
 "home-cooking-ind": {
  "q": "De cada 100 pessoas na Índia, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 23 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "na Índia cozinham com combustível limpo"
 },
 "health-measles-phl": {
  "q": "De cada 100 crianças de 1 ano nas Filipinas, quantas estão vacinadas contra o sarampo?",
  "sentence": "Então cerca de 20 em cada 100 começam a vida sem essa proteção.",
  "stamp": "crianças de 1 ano nas Filipinas vacinadas contra o sarampo"
 },
 "home-electricity-uga": {
  "q": "De cada 100 pessoas em Uganda, quantas têm eletricidade em casa?",
  "sentence": "Então cerca de 45 em cada 100 ainda vivem sem eletricidade.",
  "stamp": "em Uganda têm eletricidade em casa"
 },
 "school-read-bgd": {
  "q": "De cada 100 adultos em Bangladesh, quantos sabem ler e escrever?",
  "sentence": "Aqui, adultos são todas as pessoas de 15 anos ou mais.",
  "stamp": "adultos em Bangladesh sabem ler e escrever"
 },
 "work-women-jpn": {
  "q": "De cada 100 pessoas na força de trabalho do Japão, quantas são mulheres?",
  "sentence": "A força de trabalho reúne todas as pessoas que têm emprego ou estão procurando um.",
  "stamp": "trabalhadores no Japão são mulheres"
 },
 "home-water-eth": {
  "q": "De cada 100 pessoas na Etiópia, quantas têm água potável segura em casa?",
  "sentence": "Segura quer dizer: dentro de casa, disponível quando se precisa e livre de contaminação.",
  "stamp": "na Etiópia têm água potável segura em casa"
 },
 "people-parliament-bra": {
  "q": "De cada 100 parlamentares no Brasil, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 82 de cada 100 cadeiras na Câmara dos Deputados.",
  "stamp": "parlamentares no Brasil são mulheres"
 },
 "home-toilet-chn": {
  "q": "De cada 100 pessoas na China, quantas têm banheiro seguro em casa?",
  "sentence": "Seguro quer dizer um banheiro que não é dividido com outras casas e em que os dejetos são descartados com segurança ou tratados.",
  "stamp": "na China têm banheiro seguro em casa"
 },
 "money-account-ken": {
  "q": "De cada 100 adultos no Quênia, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos no Quênia têm conta bancária ou carteira digital"
 },
 "home-internet-egy": {
  "q": "De cada 100 pessoas no Egito, quantas usam a internet?",
  "sentence": "As outras 25 não acessaram a internet nos últimos três meses.",
  "stamp": "no Egito usam a internet"
 },
 "people-65-can": {
  "q": "De cada 100 pessoas no Canadá, quantas têm 65 anos ou mais?",
  "sentence": "As outras 80 têm menos de 65 anos.",
  "stamp": "no Canadá têm 65 anos ou mais"
 },
 "home-city-vnm": {
  "q": "De cada 100 pessoas no Vietnã, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 61 vivem no campo.",
  "stamp": "no Vietnã vivem em cidades"
 },
 "work-farming-idn": {
  "q": "De cada 100 trabalhadores na Indonésia, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura da Indonésia"
 },
 "people-children-bra": {
  "q": "De cada 100 pessoas no Brasil, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "no Brasil têm menos de 15 anos"
 },
 "home-cooking-ken": {
  "q": "De cada 100 pessoas no Quênia, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 68 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "no Quênia cozinham com combustível limpo"
 },
 "people-parliament-jpn": {
  "q": "De cada 100 parlamentares no Japão, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 84 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares no Japão são mulheres"
 },
 "home-electricity-nga": {
  "q": "De cada 100 pessoas na Nigéria, quantas têm eletricidade em casa?",
  "sentence": "Então cerca de 37 em cada 100 ainda vivem sem eletricidade.",
  "stamp": "na Nigéria têm eletricidade em casa"
 },
 "health-measles-afg": {
  "q": "De cada 100 crianças de 1 ano no Afeganistão, quantas estão vacinadas contra o sarampo?",
  "sentence": "Então cerca de 45 em cada 100 começam a vida sem essa proteção.",
  "stamp": "crianças de 1 ano no Afeganistão vacinadas contra o sarampo"
 },
 "home-internet-mex": {
  "q": "De cada 100 pessoas no México, quantas usam a internet?",
  "sentence": "As outras 17 não acessaram a internet nos últimos três meses.",
  "stamp": "no México usam a internet"
 },
 "people-65-usa": {
  "q": "De cada 100 pessoas nos Estados Unidos, quantas têm 65 anos ou mais?",
  "sentence": "As outras 82 têm menos de 65 anos.",
  "stamp": "nos Estados Unidos têm 65 anos ou mais"
 },
 "money-account-ind": {
  "q": "De cada 100 adultos na Índia, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos na Índia têm conta bancária ou carteira digital"
 },
 "home-city-bgd": {
  "q": "De cada 100 pessoas em Bangladesh, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 67 vivem no campo.",
  "stamp": "em Bangladesh vivem em cidades"
 },
 "work-farming-bra": {
  "q": "De cada 100 trabalhadores no Brasil, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura do Brasil"
 },
 "home-water-pak": {
  "q": "De cada 100 pessoas no Paquistão, quantas têm água potável segura em casa?",
  "sentence": "Segura quer dizer: dentro de casa, disponível quando se precisa e livre de contaminação.",
  "stamp": "no Paquistão têm água potável segura em casa"
 },
 "people-parliament-gbr": {
  "q": "De cada 100 parlamentares no Reino Unido, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 60 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares no Reino Unido são mulheres"
 },
 "home-cooking-nga": {
  "q": "De cada 100 pessoas na Nigéria, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 74 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "na Nigéria cozinham com combustível limpo"
 },
 "people-children-deu": {
  "q": "De cada 100 pessoas na Alemanha, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "na Alemanha têm menos de 15 anos"
 },
 "home-electricity-eth": {
  "q": "De cada 100 pessoas na Etiópia, quantas têm eletricidade em casa?",
  "sentence": "Então cerca de 43 em cada 100 ainda vivem sem eletricidade.",
  "stamp": "na Etiópia têm eletricidade em casa"
 },
 "people-65-chn": {
  "q": "De cada 100 pessoas na China, quantas têm 65 anos ou mais?",
  "sentence": "As outras 85 têm menos de 65 anos.",
  "stamp": "na China têm 65 anos ou mais"
 },
 "home-internet-zaf": {
  "q": "De cada 100 pessoas na África do Sul, quantas usam a internet?",
  "sentence": "As outras 22 não acessaram a internet nos últimos três meses.",
  "stamp": "na África do Sul usam a internet"
 },
 "school-read-ind": {
  "q": "De cada 100 adultos na Índia, quantos sabem ler e escrever?",
  "sentence": "Aqui, adultos são todas as pessoas de 15 anos ou mais.",
  "stamp": "adultos na Índia sabem ler e escrever"
 },
 "money-account-bra": {
  "q": "De cada 100 adultos no Brasil, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos no Brasil têm conta bancária ou carteira digital"
 },
 "home-city-ken": {
  "q": "De cada 100 pessoas no Quênia, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 68 vivem no campo.",
  "stamp": "no Quênia vivem em cidades"
 },
 "work-farming-vnm": {
  "q": "De cada 100 trabalhadores no Vietnã, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura do Vietnã"
 },
 "people-parliament-ind": {
  "q": "De cada 100 parlamentares na Índia, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 86 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares na Índia são mulheres"
 },
 "health-measles-mdg": {
  "q": "De cada 100 crianças de 1 ano em Madagascar, quantas estão vacinadas contra o sarampo?",
  "sentence": "Então cerca de 54 em cada 100 começam a vida sem essa proteção.",
  "stamp": "crianças de 1 ano em Madagascar vacinadas contra o sarampo"
 },
 "home-toilet-bra": {
  "q": "De cada 100 pessoas no Brasil, quantas têm banheiro seguro em casa?",
  "sentence": "Seguro quer dizer um banheiro que não é dividido com outras casas e em que os dejetos são descartados com segurança ou tratados.",
  "stamp": "no Brasil têm banheiro seguro em casa"
 },
 "people-65-jpn": {
  "q": "De cada 100 pessoas no Japão, quantas têm 65 anos ou mais?",
  "sentence": "As outras 70 têm menos de 65 anos.",
  "stamp": "no Japão têm 65 anos ou mais"
 },
 "home-cooking-phl": {
  "q": "De cada 100 pessoas nas Filipinas, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 40 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "nas Filipinas cozinham com combustível limpo"
 },
 "people-children-ind": {
  "q": "De cada 100 pessoas na Índia, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "na Índia têm menos de 15 anos"
 },
 "home-internet-idn": {
  "q": "De cada 100 pessoas na Indonésia, quantas usam a internet?",
  "sentence": "As outras 27 não acessaram a internet nos últimos três meses.",
  "stamp": "na Indonésia usam a internet"
 },
 "work-women-egy": {
  "q": "De cada 100 pessoas na força de trabalho do Egito, quantas são mulheres?",
  "sentence": "A força de trabalho reúne todas as pessoas que têm emprego ou estão procurando um.",
  "stamp": "trabalhadores no Egito são mulheres"
 },
 "home-electricity-mdg": {
  "q": "De cada 100 pessoas em Madagascar, quantas têm eletricidade em casa?",
  "sentence": "Então cerca de 57 em cada 100 ainda vivem sem eletricidade.",
  "stamp": "em Madagascar têm eletricidade em casa"
 },
 "people-parliament-can": {
  "q": "De cada 100 parlamentares no Canadá, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 70 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares no Canadá são mulheres"
 },
 "home-city-nga": {
  "q": "De cada 100 pessoas na Nigéria, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 36 vivem no campo.",
  "stamp": "na Nigéria vivem em cidades"
 },
 "work-farming-eth": {
  "q": "De cada 100 trabalhadores na Etiópia, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura da Etiópia"
 },
 "home-water-bgd": {
  "q": "De cada 100 pessoas em Bangladesh, quantas têm água potável segura em casa?",
  "sentence": "Segura quer dizer: dentro de casa, disponível quando se precisa e livre de contaminação.",
  "stamp": "em Bangladesh têm água potável segura em casa"
 },
 "people-65-bra": {
  "q": "De cada 100 pessoas no Brasil, quantas têm 65 anos ou mais?",
  "sentence": "As outras 89 têm menos de 65 anos.",
  "stamp": "no Brasil têm 65 anos ou mais"
 },
 "money-account-pak": {
  "q": "De cada 100 adultos no Paquistão, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos no Paquistão têm conta bancária ou carteira digital"
 },
 "home-internet-ind": {
  "q": "De cada 100 pessoas na Índia, quantas usam a internet?",
  "sentence": "As outras 30 não acessaram a internet nos últimos três meses.",
  "stamp": "na Índia usam a internet"
 },
 "people-children-eth": {
  "q": "De cada 100 pessoas na Etiópia, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "na Etiópia têm menos de 15 anos"
 },
 "home-cooking-bgd": {
  "q": "De cada 100 pessoas em Bangladesh, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 72 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "em Bangladesh cozinham com combustível limpo"
 },
 "health-measles-pak": {
  "q": "De cada 100 crianças de 1 ano no Paquistão, quantas estão vacinadas contra o sarampo?",
  "sentence": "Então cerca de 14 em cada 100 começam a vida sem essa proteção.",
  "stamp": "crianças de 1 ano no Paquistão vacinadas contra o sarampo"
 },
 "home-electricity-mmr": {
  "q": "De cada 100 pessoas em Mianmar, quantas têm eletricidade em casa?",
  "sentence": "Então cerca de 20 em cada 100 ainda vivem sem eletricidade.",
  "stamp": "em Mianmar têm eletricidade em casa"
 },
 "people-parliament-nzl": {
  "q": "De cada 100 parlamentares na Nova Zelândia, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 54 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares na Nova Zelândia são mulheres"
 },
 "home-city-egy": {
  "q": "De cada 100 pessoas no Egito, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 57 vivem no campo.",
  "stamp": "no Egito vivem em cidades"
 },
 "people-65-ind": {
  "q": "De cada 100 pessoas na Índia, quantas têm 65 anos ou mais?",
  "sentence": "As outras 93 têm menos de 65 anos.",
  "stamp": "na Índia têm 65 anos ou mais"
 },
 "work-farming-ken": {
  "q": "De cada 100 trabalhadores no Quênia, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura do Quênia"
 },
 "school-read-pak": {
  "q": "De cada 100 adultos no Paquistão, quantos sabem ler e escrever?",
  "sentence": "Aqui, adultos são todas as pessoas de 15 anos ou mais.",
  "stamp": "adultos no Paquistão sabem ler e escrever"
 },
 "home-internet-vnm": {
  "q": "De cada 100 pessoas no Vietnã, quantas usam a internet?",
  "sentence": "As outras 16 não acessaram a internet nos últimos três meses.",
  "stamp": "no Vietnã usam a internet"
 },
 "money-account-nga": {
  "q": "De cada 100 adultos na Nigéria, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos na Nigéria têm conta bancária ou carteira digital"
 },
 "home-water-mex": {
  "q": "De cada 100 pessoas no México, quantas têm água potável segura em casa?",
  "sentence": "Segura quer dizer: dentro de casa, disponível quando se precisa e livre de contaminação.",
  "stamp": "no México têm água potável segura em casa"
 },
 "people-children-chn": {
  "q": "De cada 100 pessoas na China, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "na China têm menos de 15 anos"
 },
 "home-cooking-mmr": {
  "q": "De cada 100 pessoas em Mianmar, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 46 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "em Mianmar cozinham com combustível limpo"
 },
 "people-parliament-esp": {
  "q": "De cada 100 parlamentares na Espanha, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 56 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares na Espanha são mulheres"
 },
 "home-toilet-nga": {
  "q": "De cada 100 pessoas na Nigéria, quantas têm banheiro seguro em casa?",
  "sentence": "Seguro quer dizer um banheiro que não é dividido com outras casas e em que os dejetos são descartados com segurança ou tratados.",
  "stamp": "na Nigéria têm banheiro seguro em casa"
 },
 "work-farming-pak": {
  "q": "De cada 100 trabalhadores no Paquistão, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura do Paquistão"
 },
 "home-city-chn": {
  "q": "De cada 100 pessoas na China, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 34 vivem no campo.",
  "stamp": "na China vivem em cidades"
 },
 "people-65-deu": {
  "q": "De cada 100 pessoas na Alemanha, quantas têm 65 anos ou mais?",
  "sentence": "As outras 76 têm menos de 65 anos.",
  "stamp": "na Alemanha têm 65 anos ou mais"
 },
 "home-electricity-hti": {
  "q": "De cada 100 pessoas no Haiti, quantas têm eletricidade em casa?",
  "sentence": "Então cerca de 46 em cada 100 ainda vivem sem eletricidade.",
  "stamp": "no Haiti têm eletricidade em casa"
 },
 "money-account-mex": {
  "q": "De cada 100 adultos no México, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos no México têm conta bancária ou carteira digital"
 },
 "home-internet-nga": {
  "q": "De cada 100 pessoas na Nigéria, quantas usam a internet?",
  "sentence": "As outras 59 não acessaram a internet nos últimos três meses.",
  "stamp": "na Nigéria usam a internet"
 },
 "health-measles-eth": {
  "q": "De cada 100 crianças de 1 ano na Etiópia, quantas estão vacinadas contra o sarampo?",
  "sentence": "Então cerca de 28 em cada 100 começam a vida sem essa proteção.",
  "stamp": "crianças de 1 ano na Etiópia vacinadas contra o sarampo"
 },
 "people-parliament-zaf": {
  "q": "De cada 100 parlamentares na África do Sul, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 55 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares na África do Sul são mulheres"
 },
 "home-cooking-idn": {
  "q": "De cada 100 pessoas na Indonésia, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 9 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "na Indonésia cozinham com combustível limpo"
 },
 "people-children-pak": {
  "q": "De cada 100 pessoas no Paquistão, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "no Paquistão têm menos de 15 anos"
 },
 "home-city-deu": {
  "q": "De cada 100 pessoas na Alemanha, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 18 vivem no campo.",
  "stamp": "na Alemanha vivem em cidades"
 },
 "people-65-kor": {
  "q": "De cada 100 pessoas na Coreia do Sul, quantas têm 65 anos ou mais?",
  "sentence": "As outras 80 têm menos de 65 anos.",
  "stamp": "na Coreia do Sul têm 65 anos ou mais"
 },
 "home-water-nga": {
  "q": "De cada 100 pessoas na Nigéria, quantas têm água potável segura em casa?",
  "sentence": "Segura quer dizer: dentro de casa, disponível quando se precisa e livre de contaminação.",
  "stamp": "na Nigéria têm água potável segura em casa"
 },
 "work-farming-ind": {
  "q": "De cada 100 trabalhadores na Índia, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura da Índia"
 },
 "home-electricity-moz": {
  "q": "De cada 100 pessoas em Moçambique, quantas têm eletricidade em casa?",
  "sentence": "Então cerca de 63 em cada 100 ainda vivem sem eletricidade.",
  "stamp": "em Moçambique têm eletricidade em casa"
 },
 "money-account-vnm": {
  "q": "De cada 100 adultos no Vietnã, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos no Vietnã têm conta bancária ou carteira digital"
 },
 "home-internet-pak": {
  "q": "De cada 100 pessoas no Paquistão, quantas usam a internet?",
  "sentence": "As outras 43 não acessaram a internet nos últimos três meses.",
  "stamp": "no Paquistão usam a internet"
 },
 "work-women-ind": {
  "q": "De cada 100 pessoas na força de trabalho da Índia, quantas são mulheres?",
  "sentence": "A força de trabalho reúne todas as pessoas que têm emprego ou estão procurando um.",
  "stamp": "trabalhadores na Índia são mulheres"
 },
 "people-parliament-swe": {
  "q": "De cada 100 parlamentares na Suécia, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 55 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares na Suécia são mulheres"
 },
 "school-read-egy": {
  "q": "De cada 100 adultos no Egito, quantos sabem ler e escrever?",
  "sentence": "Aqui, adultos são todas as pessoas de 15 anos ou mais.",
  "stamp": "adultos no Egito sabem ler e escrever"
 },
 "home-city-eth": {
  "q": "De cada 100 pessoas na Etiópia, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 76 vivem no campo.",
  "stamp": "na Etiópia vivem em cidades"
 },
 "people-65-gbr": {
  "q": "De cada 100 pessoas no Reino Unido, quantas têm 65 anos ou mais?",
  "sentence": "As outras 80 têm menos de 65 anos.",
  "stamp": "no Reino Unido têm 65 anos ou mais"
 },
 "home-cooking-pak": {
  "q": "De cada 100 pessoas no Paquistão, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 45 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "no Paquistão cozinham com combustível limpo"
 },
 "people-children-nga": {
  "q": "De cada 100 pessoas na Nigéria, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "na Nigéria têm menos de 15 anos"
 },
 "home-toilet-ind": {
  "q": "De cada 100 pessoas na Índia, quantas têm banheiro seguro em casa?",
  "sentence": "Seguro quer dizer um banheiro que não é dividido com outras casas e em que os dejetos são descartados com segurança ou tratados.",
  "stamp": "na Índia têm banheiro seguro em casa"
 },
 "money-account-bgd": {
  "q": "De cada 100 adultos em Bangladesh, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos em Bangladesh têm conta bancária ou carteira digital"
 },
 "home-electricity-tza": {
  "q": "De cada 100 pessoas na Tanzânia, quantas têm eletricidade em casa?",
  "sentence": "Então cerca de 48 em cada 100 ainda vivem sem eletricidade.",
  "stamp": "na Tanzânia têm eletricidade em casa"
 },
 "work-farming-egy": {
  "q": "De cada 100 trabalhadores no Egito, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura do Egito"
 },
 "home-internet-eth": {
  "q": "De cada 100 pessoas na Etiópia, quantas usam a internet?",
  "sentence": "As outras 78 não acessaram a internet nos últimos três meses.",
  "stamp": "na Etiópia usam a internet"
 },
 "people-parliament-mex": {
  "q": "De cada 100 parlamentares no México, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 50 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares no México são mulheres"
 },
 "health-measles-nga": {
  "q": "De cada 100 crianças de 1 ano na Nigéria, quantas estão vacinadas contra o sarampo?",
  "sentence": "Então cerca de 43 em cada 100 começam a vida sem essa proteção.",
  "stamp": "crianças de 1 ano na Nigéria vacinadas contra o sarampo"
 },
 "home-city-ind": {
  "q": "De cada 100 pessoas na Índia, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 64 vivem no campo.",
  "stamp": "na Índia vivem em cidades"
 },
 "people-65-fra": {
  "q": "De cada 100 pessoas na França, quantas têm 65 anos ou mais?",
  "sentence": "As outras 77 têm menos de 65 anos.",
  "stamp": "na França têm 65 anos ou mais"
 },
 "home-water-bra": {
  "q": "De cada 100 pessoas no Brasil, quantas têm água potável segura em casa?",
  "sentence": "Segura quer dizer: dentro de casa, disponível quando se precisa e livre de contaminação.",
  "stamp": "no Brasil têm água potável segura em casa"
 },
 "money-account-idn": {
  "q": "De cada 100 adultos na Indonésia, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos na Indonésia têm conta bancária ou carteira digital"
 },
 "home-cooking-eth": {
  "q": "De cada 100 pessoas na Etiópia, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 93 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "na Etiópia cozinham com combustível limpo"
 },
 "people-children-jpn": {
  "q": "De cada 100 pessoas no Japão, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "no Japão têm menos de 15 anos"
 },
 "work-farming-bgd": {
  "q": "De cada 100 trabalhadores em Bangladesh, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura de Bangladesh"
 },
 "home-electricity-ken": {
  "q": "De cada 100 pessoas no Quênia, quantas têm eletricidade em casa?",
  "sentence": "Então cerca de 23 em cada 100 ainda vivem sem eletricidade.",
  "stamp": "no Quênia têm eletricidade em casa"
 },
 "people-parliament-rwa": {
  "q": "De cada 100 parlamentares em Ruanda, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 36 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares em Ruanda são mulheres"
 },
 "home-city-pak": {
  "q": "De cada 100 pessoas no Paquistão, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 60 vivem no campo.",
  "stamp": "no Paquistão vivem em cidades"
 },
 "people-65-ita": {
  "q": "De cada 100 pessoas na Itália, quantas têm 65 anos ou mais?",
  "sentence": "As outras 75 têm menos de 65 anos.",
  "stamp": "na Itália têm 65 anos ou mais"
 },
 "home-internet-ken": {
  "q": "De cada 100 pessoas no Quênia, quantas usam a internet?",
  "sentence": "As outras 65 não acessaram a internet nos últimos três meses.",
  "stamp": "no Quênia usam a internet"
 },
 "health-diabetes-pak": {
  "q": "De cada 100 adultos no Paquistão, quantos têm diabetes?",
  "sentence": "No mundo todo, são cerca de 11 em cada 100.",
  "stamp": "adultos no Paquistão têm diabetes"
 },
 "school-degree-tur": {
  "q": "De cada 100 pessoas na Turquia com 25 anos ou mais, quantas têm diploma de faculdade?",
  "sentence": "Então cerca de 76 em cada 100 não têm.",
  "stamp": "na Turquia com 25 anos ou mais têm diploma de faculdade"
 },
 "live-over-100-million": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país com mais de 100 milhões de habitantes?",
  "sentence": "Só existem 16 países assim.",
  "stamp": "vivem em país com mais de 100 milhões de habitantes"
 },
 "work-women-active-ita": {
  "q": "De cada 100 mulheres na Itália, quantas têm emprego ou estão procurando um?",
  "sentence": "Mulheres de 15 anos ou mais. No mundo todo, são cerca de 49 em cada 100.",
  "stamp": "mulheres na Itália têm emprego ou estão procurando um"
 },
 "home-big-city-usa": {
  "q": "De cada 100 pessoas nos Estados Unidos, quantas vivem em uma cidade com mais de um milhão de habitantes?",
  "sentence": "As cidades ao redor entram na conta junto.",
  "stamp": "nos Estados Unidos vivem em uma cidade com mais de um milhão"
 },
 "teach-primary-ind": {
  "q": "De cada 100 professores do fundamental 1 na Índia, quantos são mulheres?",
  "sentence": "Então cerca de 41 são homens.",
  "stamp": "professores do fundamental 1 na Índia são mulheres"
 },
 "people-65-tha": {
  "q": "De cada 100 pessoas na Tailândia, quantas têm 65 anos ou mais?",
  "sentence": "As outras 84 têm menos de 65 anos.",
  "stamp": "na Tailândia têm 65 anos ou mais"
 },
 "youth-neither-deu": {
  "q": "De cada 100 jovens na Alemanha, quantos não estudam, não trabalham nem fazem um curso profissional?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos.",
  "stamp": "jovens na Alemanha não estudam, não trabalham nem fazem curso"
 },
 "work-industry-vnm": {
  "q": "De cada 100 trabalhadores no Vietnã, quantos trabalham na indústria, como fábricas e construção?",
  "sentence": "Indústria quer dizer mineração, fábricas, construção e fornecimento de energia e de água.",
  "stamp": "trabalhadores na indústria do Vietnã"
 },
 "home-soap": {
  "q": "De cada 100 pessoas no mundo, quantas têm água e sabão em casa para lavar as mãos?",
  "sentence": "Então cerca de 22 em cada 100 não têm.",
  "stamp": "no mundo têm água e sabão em casa"
 },
 "health-tobacco-men-ind": {
  "q": "De cada 100 homens na Índia, quantos usam tabaco?",
  "sentence": "No mundo todo, são cerca de 33 em cada 100.",
  "stamp": "homens na Índia usam tabaco"
 },
 "people-ministers-zaf": {
  "q": "De cada 100 ministros de governo na África do Sul, quantos são mulheres?",
  "sentence": "Dado de 2025. No mundo todo, são cerca de 22 em cada 100.",
  "stamp": "ministros na África do Sul são mulheres"
 },
 "work-boss-ita": {
  "q": "De cada 100 empresas na Itália, quantas têm uma mulher no comando?",
  "sentence": "São empresas com pelo menos cinco funcionários. No mundo todo, são cerca de 20 em cada 100.",
  "stamp": "empresas na Itália têm uma mulher no comando"
 },
 "work-short-week-nld": {
  "q": "De cada 100 trabalhadores nos Países Baixos, quantos trabalham menos de 35 horas por semana?",
  "sentence": "Os outros 38 trabalham 35 horas ou mais.",
  "stamp": "trabalhadores nos Países Baixos trabalham menos de 35 horas por semana"
 },
 "work-women-active-irn": {
  "q": "De cada 100 mulheres no Irã, quantas têm emprego ou estão procurando um?",
  "sentence": "Mulheres de 15 anos ou mais. No mundo todo, são cerca de 49 em cada 100.",
  "stamp": "mulheres no Irã têm emprego ou estão procurando um"
 },
 "people-children-cod": {
  "q": "De cada 100 pessoas na República Democrática do Congo, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "na República Democrática do Congo têm menos de 15 anos"
 },
 "teach-university-gha": {
  "q": "De cada 100 professores universitários em Gana, quantos são mulheres?",
  "sentence": "Então cerca de 75 são homens.",
  "stamp": "professores universitários em Gana são mulheres"
 },
 "people-65-mex": {
  "q": "De cada 100 pessoas no México, quantas têm 65 anos ou mais?",
  "sentence": "As outras 91 têm menos de 65 anos.",
  "stamp": "no México têm 65 anos ou mais"
 },
 "home-city-pol": {
  "q": "De cada 100 pessoas na Polônia, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 40 vivem no campo.",
  "stamp": "na Polônia vivem em cidades"
 },
 "people-parliament-tur": {
  "q": "De cada 100 parlamentares na Turquia, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 80 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares na Turquia são mulheres"
 },
 "teach-secondary-mex": {
  "q": "De cada 100 professores do fundamental 2 e do ensino médio no México, quantos são mulheres?",
  "sentence": "Então cerca de 46 são homens.",
  "stamp": "professores do fundamental 2 e do médio no México são mulheres"
 },
 "work-women-usa": {
  "q": "De cada 100 pessoas na força de trabalho dos Estados Unidos, quantas são mulheres?",
  "sentence": "A força de trabalho reúne todas as pessoas que têm emprego ou estão procurando um.",
  "stamp": "trabalhadores nos Estados Unidos são mulheres"
 },
 "people-born-abroad-sau": {
  "q": "De cada 100 pessoas na Arábia Saudita, quantas nasceram em outro país?",
  "sentence": "No mundo todo, são só cerca de 4 em cada 100.",
  "stamp": "na Arábia Saudita nasceram em outro país"
 },
 "home-largest-city-bra": {
  "q": "De cada 100 pessoas que moram nas cidades do Brasil, quantas vivem em São Paulo?",
  "sentence": "As cidades ao redor de São Paulo entram na conta junto.",
  "stamp": "moradores de cidades do Brasil vivem em São Paulo"
 },
 "teach-primary": {
  "q": "De cada 100 professores do fundamental 1 no mundo, quantos são mulheres?",
  "sentence": "Então cerca de 30 são homens.",
  "stamp": "professores do fundamental 1 no mundo são mulheres"
 },
 "money-account-ita": {
  "q": "De cada 100 adultos na Itália, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos na Itália têm conta bancária ou carteira digital"
 },
 "work-self-usa": {
  "q": "De cada 100 trabalhadores nos Estados Unidos, quantos trabalham por conta própria?",
  "sentence": "Isso inclui quem ajuda no negócio ou na lavoura da família sem receber salário.",
  "stamp": "trabalhadores por conta própria nos Estados Unidos"
 },
 "health-tobacco-men-chn": {
  "q": "De cada 100 homens na China, quantos usam tabaco?",
  "sentence": "No mundo todo, são cerca de 33 em cada 100.",
  "stamp": "homens na China usam tabaco"
 },
 "people-ministers-mex": {
  "q": "De cada 100 ministros de governo no México, quantos são mulheres?",
  "sentence": "Dado de 2025. No mundo todo, são cerca de 22 em cada 100.",
  "stamp": "ministros no México são mulheres"
 },
 "live-south-of-sahara": {
  "q": "De cada 100 pessoas no mundo, quantas vivem na África ao sul do Saara?",
  "sentence": "A Nigéria é o país com mais gente por lá.",
  "stamp": "vivem na África ao sul do Saara"
 },
 "people-children-kor": {
  "q": "De cada 100 pessoas na Coreia do Sul, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "na Coreia do Sul têm menos de 15 anos"
 },
 "work-women-tur": {
  "q": "De cada 100 pessoas na força de trabalho da Turquia, quantas são mulheres?",
  "sentence": "A força de trabalho reúne todas as pessoas que têm emprego ou estão procurando um.",
  "stamp": "trabalhadores na Turquia são mulheres"
 },
 "work-boss-deu": {
  "q": "De cada 100 empresas na Alemanha, quantas têm uma mulher no comando?",
  "sentence": "São empresas com pelo menos cinco funcionários. No mundo todo, são cerca de 20 em cada 100.",
  "stamp": "empresas na Alemanha têm uma mulher no comando"
 },
 "teach-primary-ita": {
  "q": "De cada 100 professores do fundamental 1 na Itália, quantos são mulheres?",
  "sentence": "Então cerca de 6 são homens.",
  "stamp": "professores do fundamental 1 na Itália são mulheres"
 },
 "home-cooking-lka": {
  "q": "De cada 100 pessoas no Sri Lanka, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 69 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "no Sri Lanka cozinham com combustível limpo"
 },
 "home-largest-city-fra": {
  "q": "De cada 100 pessoas que moram nas cidades da França, quantas vivem em Paris?",
  "sentence": "As cidades ao redor de Paris entram na conta junto.",
  "stamp": "moradores de cidades da França vivem em Paris"
 },
 "babies-china": {
  "q": "De cada 100 bebês que nascem no mundo, quantos nascem na China?",
  "sentence": "Cerca de 17 em cada 100 pessoas vivem lá.",
  "stamp": "bebês nascem na China"
 },
 "work-services-chn": {
  "q": "De cada 100 trabalhadores na China, quantos trabalham em serviços, como lojas, escolas e escritórios?",
  "sentence": "Serviços incluem comércio, transporte, hotéis, educação, saúde e trabalho de escritório.",
  "stamp": "trabalhadores em serviços na China"
 },
 "money-830-ind": {
  "q": "De cada 100 pessoas na Índia, quantas vivem com menos de 8,30 dólares por dia?",
  "sentence": "Os dólares são ajustados ao que o dinheiro compra lá.",
  "stamp": "na Índia vivem com menos de 8,30 dólares por dia"
 },
 "home-soap-nga": {
  "q": "De cada 100 pessoas na Nigéria, quantas têm água e sabão em casa para lavar as mãos?",
  "sentence": "Então cerca de 69 em cada 100 não têm.",
  "stamp": "na Nigéria têm água e sabão em casa"
 },
 "long-girls-jpn": {
  "q": "De cada 100 meninas que nascem hoje no Japão, quantas vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje. No mundo todo, são cerca de 83 em cada 100.",
  "stamp": "meninas nascidas no Japão vão chegar aos 65 anos"
 },
 "long-boys-rus": {
  "q": "De cada 100 meninos que nascem hoje na Rússia, quantos vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje. No mundo todo, são cerca de 74 em cada 100.",
  "stamp": "meninos nascidos na Rússia vão chegar aos 65 anos"
 },
 "work-self-ind": {
  "q": "De cada 100 trabalhadores na Índia, quantos trabalham por conta própria?",
  "sentence": "Isso inclui quem ajuda no negócio ou na lavoura da família sem receber salário.",
  "stamp": "trabalhadores por conta própria na Índia"
 },
 "live-monarchy": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país com um rei, uma rainha ou outro monarca?",
  "sentence": "O Japão tem um imperador, e o Canadá tem o mesmo rei que o Reino Unido.",
  "stamp": "vivem em um país com monarca"
 },
 "work-short-week-gbr": {
  "q": "De cada 100 trabalhadores no Reino Unido, quantos trabalham menos de 35 horas por semana?",
  "sentence": "Os outros 58 trabalham 35 horas ou mais.",
  "stamp": "trabalhadores no Reino Unido trabalham menos de 35 horas por semana"
 },
 "health-tobacco-women": {
  "q": "De cada 100 mulheres no mundo, quantas usam tabaco?",
  "sentence": "Contam cigarro, narguilé e tabaco de mascar.",
  "stamp": "mulheres no mundo usam tabaco"
 },
 "home-largest-city-jpn": {
  "q": "De cada 100 pessoas que moram nas cidades do Japão, quantas vivem em Tóquio?",
  "sentence": "As cidades ao redor de Tóquio entram na conta junto.",
  "stamp": "moradores de cidades do Japão vivem em Tóquio"
 },
 "teach-primary-tur": {
  "q": "De cada 100 professores do fundamental 1 na Turquia, quantos são mulheres?",
  "sentence": "Então cerca de 34 são homens.",
  "stamp": "professores do fundamental 1 na Turquia são mulheres"
 },
 "home-city-lka": {
  "q": "De cada 100 pessoas no Sri Lanka, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 80 vivem no campo.",
  "stamp": "no Sri Lanka vivem em cidades"
 },
 "school-degree-irl": {
  "q": "De cada 100 pessoas na Irlanda com 25 anos ou mais, quantas têm diploma de faculdade?",
  "sentence": "Então cerca de 58 em cada 100 não têm.",
  "stamp": "na Irlanda com 25 anos ou mais têm diploma de faculdade"
 },
 "people-born-abroad-sgp": {
  "q": "De cada 100 pessoas em Singapura, quantas nasceram em outro país?",
  "sentence": "No mundo todo, são só cerca de 4 em cada 100.",
  "stamp": "em Singapura nasceram em outro país"
 },
 "long-boys": {
  "q": "De cada 100 meninos que nascem hoje no mundo, quantos vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje em cada idade.",
  "stamp": "meninos nascidos no mundo vão chegar aos 65 anos"
 },
 "work-women-active-isl": {
  "q": "De cada 100 mulheres na Islândia, quantas têm emprego ou estão procurando um?",
  "sentence": "Mulheres de 15 anos ou mais. No mundo todo, são cerca de 49 em cada 100.",
  "stamp": "mulheres na Islândia têm emprego ou estão procurando um"
 },
 "work-industry-tur": {
  "q": "De cada 100 trabalhadores na Turquia, quantos trabalham na indústria, como fábricas e construção?",
  "sentence": "Indústria quer dizer mineração, fábricas, construção e fornecimento de energia e de água.",
  "stamp": "trabalhadores na indústria da Turquia"
 },
 "people-65-egy": {
  "q": "De cada 100 pessoas no Egito, quantas têm 65 anos ou mais?",
  "sentence": "As outras 95 têm menos de 65 anos.",
  "stamp": "no Egito têm 65 anos ou mais"
 },
 "health-food-per": {
  "q": "De cada 100 pessoas no Peru, quantas nem sempre têm garantida comida boa e suficiente?",
  "sentence": "Em algum momento do ano, faltou dinheiro para isso.",
  "stamp": "no Peru nem sempre têm garantida comida boa e suficiente"
 },
 "work-managers-phl": {
  "q": "De cada 100 gerentes nas Filipinas, quantos são mulheres?",
  "sentence": "São chefes de nível médio e alto.",
  "stamp": "gerentes nas Filipinas são mulheres"
 },
 "work-short-week-usa": {
  "q": "De cada 100 trabalhadores nos Estados Unidos, quantos trabalham menos de 35 horas por semana?",
  "sentence": "Os outros 73 trabalham 35 horas ou mais.",
  "stamp": "trabalhadores nos Estados Unidos trabalham menos de 35 horas por semana"
 },
 "teach-primary-chn": {
  "q": "De cada 100 professores do fundamental 1 na China, quantos são mulheres?",
  "sentence": "Então cerca de 25 são homens.",
  "stamp": "professores do fundamental 1 na China são mulheres"
 },
 "people-children-tur": {
  "q": "De cada 100 pessoas na Turquia, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "na Turquia têm menos de 15 anos"
 },
 "live-three-biggest": {
  "q": "De cada 100 pessoas no mundo, quantas vivem na Índia, na China ou nos Estados Unidos?",
  "sentence": "São os três países com mais gente.",
  "stamp": "vivem na Índia, na China ou nos Estados Unidos"
 },
 "work-industry-gbr": {
  "q": "De cada 100 trabalhadores no Reino Unido, quantos trabalham na indústria, como fábricas e construção?",
  "sentence": "Indústria quer dizer mineração, fábricas, construção e fornecimento de energia e de água.",
  "stamp": "trabalhadores na indústria do Reino Unido"
 },
 "home-largest-city-tur": {
  "q": "De cada 100 pessoas que moram nas cidades da Turquia, quantas vivem em Istambul?",
  "sentence": "As cidades ao redor de Istambul entram na conta junto.",
  "stamp": "moradores de cidades da Turquia vivem em Istambul"
 },
 "people-born-abroad-qat": {
  "q": "De cada 100 pessoas no Catar, quantas nasceram em outro país?",
  "sentence": "No mundo todo, são só cerca de 4 em cada 100.",
  "stamp": "no Catar nasceram em outro país"
 },
 "work-youth-jobless-swe": {
  "q": "De cada 100 jovens na Suécia que querem trabalhar, quantos estão sem emprego?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos. No mundo todo, são cerca de 13 em cada 100.",
  "stamp": "jovens na Suécia que querem trabalhar estão sem emprego"
 },
 "children-africa": {
  "q": "De cada 100 crianças com menos de 15 anos no mundo, quantas vivem na África?",
  "sentence": "E só cerca de 19 em cada 100 pessoas vivem lá.",
  "stamp": "crianças com menos de 15 anos vivem na África"
 },
 "health-tobacco-men-bra": {
  "q": "De cada 100 homens no Brasil, quantos usam tabaco?",
  "sentence": "No mundo todo, são cerca de 33 em cada 100.",
  "stamp": "homens no Brasil usam tabaco"
 },
 "long-boys-tur": {
  "q": "De cada 100 meninos que nascem hoje na Turquia, quantos vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje. No mundo todo, são cerca de 74 em cada 100.",
  "stamp": "meninos nascidos na Turquia vão chegar aos 65 anos"
 },
 "work-self-ita": {
  "q": "De cada 100 trabalhadores na Itália, quantos trabalham por conta própria?",
  "sentence": "Isso inclui quem ajuda no negócio ou na lavoura da família sem receber salário.",
  "stamp": "trabalhadores por conta própria na Itália"
 },
 "home-big-city": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em uma cidade com mais de um milhão de habitantes?",
  "sentence": "As cidades ao redor entram na conta junto.",
  "stamp": "no mundo vivem em uma cidade com mais de um milhão"
 },
 "school-finished-ita": {
  "q": "De cada 100 pessoas na Itália com 25 anos ou mais, quantas terminaram o ensino médio?",
  "sentence": "É a escola até mais ou menos os 18 anos.",
  "stamp": "na Itália com 25 anos ou mais terminaram o ensino médio"
 },
 "school-degree-fra": {
  "q": "De cada 100 pessoas na França com 25 anos ou mais, quantas têm diploma de faculdade?",
  "sentence": "Então cerca de 75 em cada 100 não têm.",
  "stamp": "na França com 25 anos ou mais têm diploma de faculdade"
 },
 "death-illness-nga": {
  "q": "De cada 100 mortes na Nigéria, quantas são por doenças que não são contagiosas, como as do coração?",
  "sentence": "No mundo todo, são cerca de 74 em cada 100.",
  "stamp": "mortes na Nigéria são por doenças não contagiosas"
 },
 "live-latin-america": {
  "q": "De cada 100 pessoas no mundo, quantas vivem na América Latina ou no Caribe?",
  "sentence": "O Brasil é o país com mais gente por lá, depois vem o México.",
  "stamp": "vivem na América Latina ou no Caribe"
 },
 "money-830-col": {
  "q": "De cada 100 pessoas na Colômbia, quantas vivem com menos de 8,30 dólares por dia?",
  "sentence": "Os dólares são ajustados ao que o dinheiro compra lá.",
  "stamp": "na Colômbia vivem com menos de 8,30 dólares por dia"
 },
 "health-tobacco-men-tur": {
  "q": "De cada 100 homens na Turquia, quantos usam tabaco?",
  "sentence": "No mundo todo, são cerca de 33 em cada 100.",
  "stamp": "homens na Turquia usam tabaco"
 },
 "people-born-abroad-usa": {
  "q": "De cada 100 pessoas nos Estados Unidos, quantas nasceram em outro país?",
  "sentence": "No mundo todo, são só cerca de 4 em cada 100.",
  "stamp": "nos Estados Unidos nasceram em outro país"
 },
 "old-china": {
  "q": "De cada 100 pessoas com 65 anos ou mais no mundo, quantas vivem na China?",
  "sentence": "Contando todas as idades, cerca de 17 em cada 100 pessoas vivem lá.",
  "stamp": "pessoas com 65 anos ou mais vivem na China"
 },
 "teach-primary-sen": {
  "q": "De cada 100 professores do fundamental 1 no Senegal, quantos são mulheres?",
  "sentence": "Então cerca de 64 são homens.",
  "stamp": "professores do fundamental 1 no Senegal são mulheres"
 },
 "people-ministers-fin": {
  "q": "De cada 100 ministros de governo na Finlândia, quantos são mulheres?",
  "sentence": "Dado de 2025. No mundo todo, são cerca de 22 em cada 100.",
  "stamp": "ministros na Finlândia são mulheres"
 },
 "live-spanish": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país onde o espanhol é língua oficial?",
  "sentence": "Entre esses países, o México é o que tem mais gente.",
  "stamp": "vivem onde o espanhol é língua oficial"
 },
 "work-women-active-tur": {
  "q": "De cada 100 mulheres na Turquia, quantas têm emprego ou estão procurando um?",
  "sentence": "Mulheres de 15 anos ou mais. No mundo todo, são cerca de 49 em cada 100.",
  "stamp": "mulheres na Turquia têm emprego ou estão procurando um"
 },
 "money-account-phl": {
  "q": "De cada 100 adultos nas Filipinas, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos nas Filipinas têm conta bancária ou carteira digital"
 },
 "work-youth-jobless": {
  "q": "De cada 100 jovens no mundo que querem trabalhar, quantos estão sem emprego?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos.",
  "stamp": "jovens no mundo que querem trabalhar estão sem emprego"
 },
 "school-degree-bra": {
  "q": "De cada 100 pessoas no Brasil com 25 anos ou mais, quantas têm diploma de faculdade?",
  "sentence": "Então cerca de 83 em cada 100 não têm.",
  "stamp": "no Brasil com 25 anos ou mais têm diploma de faculdade"
 },
 "internet-china": {
  "q": "De cada 100 pessoas no mundo que usam a internet, quantas vivem na China?",
  "sentence": "Nenhum país tem mais gente usando a internet.",
  "stamp": "usuários da internet vivem na China"
 },
 "school-finished-usa": {
  "q": "De cada 100 pessoas nos Estados Unidos com 25 anos ou mais, quantas terminaram o ensino médio?",
  "sentence": "É a escola até mais ou menos os 18 anos.",
  "stamp": "nos Estados Unidos com 25 anos ou mais terminaram o ensino médio"
 },
 "long-girls-nga": {
  "q": "De cada 100 meninas que nascem hoje na Nigéria, quantas vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje. No mundo todo, são cerca de 83 em cada 100.",
  "stamp": "meninas nascidas na Nigéria vão chegar aos 65 anos"
 },
 "dark-south-of-sahara": {
  "q": "De cada 100 pessoas no mundo sem eletricidade em casa, quantas vivem na África ao sul do Saara?",
  "sentence": "E só cerca de 16 em cada 100 pessoas vivem lá.",
  "stamp": "pessoas sem eletricidade vivem na África ao sul do Saara"
 },
 "home-largest-city-per": {
  "q": "De cada 100 pessoas que moram nas cidades do Peru, quantas vivem em Lima?",
  "sentence": "As cidades ao redor de Lima entram na conta junto.",
  "stamp": "moradores de cidades do Peru vivem em Lima"
 },
 "school-read-eth": {
  "q": "De cada 100 adultos na Etiópia, quantos sabem ler e escrever?",
  "sentence": "Aqui, adultos são todas as pessoas de 15 anos ou mais.",
  "stamp": "adultos na Etiópia sabem ler e escrever"
 },
 "people-born-abroad-aus": {
  "q": "De cada 100 pessoas na Austrália, quantas nasceram em outro país?",
  "sentence": "No mundo todo, são só cerca de 4 em cada 100.",
  "stamp": "na Austrália nasceram em outro país"
 },
 "work-managers-jpn": {
  "q": "De cada 100 gerentes no Japão, quantos são mulheres?",
  "sentence": "São chefes de nível médio e alto.",
  "stamp": "gerentes no Japão são mulheres"
 },
 "people-ministers-tur": {
  "q": "De cada 100 ministros de governo na Turquia, quantos são mulheres?",
  "sentence": "Dado de 2025. No mundo todo, são cerca de 22 em cada 100.",
  "stamp": "ministros na Turquia são mulheres"
 },
 "youth-neither-bra": {
  "q": "De cada 100 jovens no Brasil, quantos não estudam, não trabalham nem fazem um curso profissional?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos.",
  "stamp": "jovens no Brasil não estudam, não trabalham nem fazem curso"
 },
 "home-internet-tur": {
  "q": "De cada 100 pessoas na Turquia, quantas usam a internet?",
  "sentence": "As outras 10 não acessaram a internet nos últimos três meses.",
  "stamp": "na Turquia usam a internet"
 },
 "money-830-bra": {
  "q": "De cada 100 pessoas no Brasil, quantas vivem com menos de 8,30 dólares por dia?",
  "sentence": "Os dólares são ajustados ao que o dinheiro compra lá.",
  "stamp": "no Brasil vivem com menos de 8,30 dólares por dia"
 },
 "long-boys-usa": {
  "q": "De cada 100 meninos que nascem hoje nos Estados Unidos, quantos vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje. No mundo todo, são cerca de 74 em cada 100.",
  "stamp": "meninos nascidos nos Estados Unidos vão chegar aos 65 anos"
 },
 "work-services-ind": {
  "q": "De cada 100 trabalhadores na Índia, quantos trabalham em serviços, como lojas, escolas e escritórios?",
  "sentence": "Serviços incluem comércio, transporte, hotéis, educação, saúde e trabalho de escritório.",
  "stamp": "trabalhadores em serviços na Índia"
 },
 "work-farming-tha": {
  "q": "De cada 100 trabalhadores na Tailândia, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura da Tailândia"
 },
 "work-managers-ita": {
  "q": "De cada 100 gerentes na Itália, quantos são mulheres?",
  "sentence": "São chefes de nível médio e alto.",
  "stamp": "gerentes na Itália são mulheres"
 },
 "work-short-week-deu": {
  "q": "De cada 100 trabalhadores na Alemanha, quantos trabalham menos de 35 horas por semana?",
  "sentence": "Os outros 56 trabalham 35 horas ou mais.",
  "stamp": "trabalhadores na Alemanha trabalham menos de 35 horas por semana"
 },
 "home-city-usa": {
  "q": "De cada 100 pessoas nos Estados Unidos, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 20 vivem no campo.",
  "stamp": "nos Estados Unidos vivem em cidades"
 },
 "people-children-fra": {
  "q": "De cada 100 pessoas na França, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "na França têm menos de 15 anos"
 },
 "work-youth-jobless-zaf": {
  "q": "De cada 100 jovens na África do Sul que querem trabalhar, quantos estão sem emprego?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos. No mundo todo, são cerca de 13 em cada 100.",
  "stamp": "jovens na África do Sul que querem trabalhar estão sem emprego"
 },
 "poor-south-of-sahara": {
  "q": "De cada 100 pessoas no mundo que vivem com menos de 3 dólares por dia, quantas estão na África ao sul do Saara?",
  "sentence": "Os dólares são ajustados ao que o dinheiro compra em cada país.",
  "stamp": "pessoas com menos de 3 dólares por dia vivem na África ao sul do Saara"
 },
 "teach-university-gbr": {
  "q": "De cada 100 professores universitários no Reino Unido, quantos são mulheres?",
  "sentence": "Então cerca de 52 são homens.",
  "stamp": "professores universitários no Reino Unido são mulheres"
 },
 "school-finished-tur": {
  "q": "De cada 100 pessoas na Turquia com 25 anos ou mais, quantas terminaram o ensino médio?",
  "sentence": "É a escola até mais ou menos os 18 anos.",
  "stamp": "na Turquia com 25 anos ou mais terminaram o ensino médio"
 },
 "home-big-city-ind": {
  "q": "De cada 100 pessoas na Índia, quantas vivem em uma cidade com mais de um milhão de habitantes?",
  "sentence": "As cidades ao redor entram na conta junto.",
  "stamp": "na Índia vivem em uma cidade com mais de um milhão"
 },
 "teach-secondary": {
  "q": "De cada 100 professores do fundamental 2 e do ensino médio no mundo, quantos são mulheres?",
  "sentence": "Então cerca de 44 são homens.",
  "stamp": "professores do fundamental 2 e do médio no mundo são mulheres"
 },
 "countryside-india": {
  "q": "De cada 100 pessoas no mundo que vivem no campo, quantas vivem na Índia?",
  "sentence": "Na própria Índia, cerca de 64 em cada 100 pessoas vivem no campo.",
  "stamp": "pessoas do campo vivem na Índia"
 },
 "home-soap-eth": {
  "q": "De cada 100 pessoas na Etiópia, quantas têm água e sabão em casa para lavar as mãos?",
  "sentence": "Então cerca de 94 em cada 100 não têm.",
  "stamp": "na Etiópia têm água e sabão em casa"
 },
 "health-food-ken": {
  "q": "De cada 100 pessoas no Quênia, quantas nem sempre têm garantida comida boa e suficiente?",
  "sentence": "Em algum momento do ano, faltou dinheiro para isso.",
  "stamp": "no Quênia nem sempre têm garantida comida boa e suficiente"
 },
 "work-farming-tur": {
  "q": "De cada 100 trabalhadores na Turquia, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura da Turquia"
 },
 "health-tobacco-women-fra": {
  "q": "De cada 100 mulheres na França, quantas usam tabaco?",
  "sentence": "No mundo todo, são cerca de 7 em cada 100.",
  "stamp": "mulheres na França usam tabaco"
 },
 "live-no-coast": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país sem litoral?",
  "sentence": "Entre esses países, a Etiópia é o que tem mais gente.",
  "stamp": "vivem em país sem litoral"
 },
 "work-short-week-tur": {
  "q": "De cada 100 trabalhadores na Turquia, quantos trabalham menos de 35 horas por semana?",
  "sentence": "Os outros 76 trabalham 35 horas ou mais.",
  "stamp": "trabalhadores na Turquia trabalham menos de 35 horas por semana"
 },
 "home-largest-city-gbr": {
  "q": "De cada 100 pessoas que moram nas cidades do Reino Unido, quantas vivem em Londres?",
  "sentence": "As cidades ao redor de Londres entram na conta junto.",
  "stamp": "moradores de cidades do Reino Unido vivem em Londres"
 },
 "home-internet-bgd": {
  "q": "De cada 100 pessoas em Bangladesh, quantas usam a internet?",
  "sentence": "As outras 47 não acessaram a internet nos últimos três meses.",
  "stamp": "em Bangladesh usam a internet"
 },
 "work-managers-ind": {
  "q": "De cada 100 gerentes na Índia, quantos são mulheres?",
  "sentence": "São chefes de nível médio e alto.",
  "stamp": "gerentes na Índia são mulheres"
 },
 "health-food-usa": {
  "q": "De cada 100 pessoas nos Estados Unidos, quantas nem sempre têm garantida comida boa e suficiente?",
  "sentence": "Em algum momento do ano, faltou dinheiro para isso.",
  "stamp": "nos Estados Unidos nem sempre têm garantida comida boa e suficiente"
 },
 "home-city-ita": {
  "q": "De cada 100 pessoas na Itália, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 30 vivem no campo.",
  "stamp": "na Itália vivem em cidades"
 },
 "health-diabetes-egy": {
  "q": "De cada 100 adultos no Egito, quantos têm diabetes?",
  "sentence": "No mundo todo, são cerca de 11 em cada 100.",
  "stamp": "adultos no Egito têm diabetes"
 },
 "school-finished-gbr": {
  "q": "De cada 100 pessoas no Reino Unido com 25 anos ou mais, quantas terminaram o ensino médio?",
  "sentence": "É a escola até mais ou menos os 18 anos.",
  "stamp": "no Reino Unido com 25 anos ou mais terminaram o ensino médio"
 },
 "youth-neither-ind": {
  "q": "De cada 100 jovens na Índia, quantos não estudam, não trabalham nem fazem um curso profissional?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos.",
  "stamp": "jovens na Índia não estudam, não trabalham nem fazem curso"
 },
 "work-managers-usa": {
  "q": "De cada 100 gerentes nos Estados Unidos, quantos são mulheres?",
  "sentence": "São chefes de nível médio e alto.",
  "stamp": "gerentes nos Estados Unidos são mulheres"
 },
 "home-big-city-tur": {
  "q": "De cada 100 pessoas na Turquia, quantas vivem em uma cidade com mais de um milhão de habitantes?",
  "sentence": "As cidades ao redor entram na conta junto.",
  "stamp": "na Turquia vivem em uma cidade com mais de um milhão"
 },
 "health-tobacco-men": {
  "q": "De cada 100 homens no mundo, quantos usam tabaco?",
  "sentence": "Contam cigarro, narguilé e tabaco de mascar.",
  "stamp": "homens no mundo usam tabaco"
 },
 "people-children-ita": {
  "q": "De cada 100 pessoas na Itália, quantas são crianças com menos de 15 anos?",
  "sentence": "Entram na conta todos, de bebês recém-nascidos a crianças de 14 anos.",
  "stamp": "na Itália têm menos de 15 anos"
 },
 "work-women-active-mdg": {
  "q": "De cada 100 mulheres em Madagascar, quantas têm emprego ou estão procurando um?",
  "sentence": "Mulheres de 15 anos ou mais. No mundo todo, são cerca de 49 em cada 100.",
  "stamp": "mulheres em Madagascar têm emprego ou estão procurando um"
 },
 "home-internet-ita": {
  "q": "De cada 100 pessoas na Itália, quantas usam a internet?",
  "sentence": "As outras 10 não acessaram a internet nos últimos três meses.",
  "stamp": "na Itália usam a internet"
 },
 "teach-university-phl": {
  "q": "De cada 100 professores universitários nas Filipinas, quantos são mulheres?",
  "sentence": "Então cerca de 49 são homens.",
  "stamp": "professores universitários nas Filipinas são mulheres"
 },
 "internet-india": {
  "q": "De cada 100 pessoas no mundo que usam a internet, quantas vivem na Índia?",
  "sentence": "Só a China tem mais gente usando a internet.",
  "stamp": "usuários da internet vivem na Índia"
 },
 "home-largest-city-tha": {
  "q": "De cada 100 pessoas que moram nas cidades da Tailândia, quantas vivem em Bangcoc?",
  "sentence": "As cidades ao redor de Bangcoc entram na conta junto.",
  "stamp": "moradores de cidades da Tailândia vivem em Bangcoc"
 },
 "long-girls": {
  "q": "De cada 100 meninas que nascem hoje no mundo, quantas vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje em cada idade.",
  "stamp": "meninas nascidas no mundo vão chegar aos 65 anos"
 },
 "babies-africa": {
  "q": "De cada 100 bebês que nascem no mundo, quantos nascem na África?",
  "sentence": "E só cerca de 19 em cada 100 pessoas vivem lá.",
  "stamp": "bebês nascem na África"
 },
 "money-830": {
  "q": "De cada 100 pessoas no mundo, quantas vivem com menos de 8,30 dólares por dia?",
  "sentence": "Os dólares são ajustados ao que o dinheiro compra em cada país.",
  "stamp": "no mundo vivem com menos de 8,30 dólares por dia"
 },
 "school-degree-ita": {
  "q": "De cada 100 pessoas na Itália com 25 anos ou mais, quantas têm diploma de faculdade?",
  "sentence": "Então cerca de 82 em cada 100 não têm.",
  "stamp": "na Itália com 25 anos ou mais têm diploma de faculdade"
 },
 "home-big-city-aus": {
  "q": "De cada 100 pessoas na Austrália, quantas vivem em uma cidade com mais de um milhão de habitantes?",
  "sentence": "As cidades ao redor entram na conta junto.",
  "stamp": "na Austrália vivem em uma cidade com mais de um milhão"
 },
 "work-boss-bra": {
  "q": "De cada 100 empresas no Brasil, quantas têm uma mulher no comando?",
  "sentence": "São empresas com pelo menos cinco funcionários. No mundo todo, são cerca de 20 em cada 100.",
  "stamp": "empresas no Brasil têm uma mulher no comando"
 },
 "live-g7": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um dos países do G7?",
  "sentence": "Estados Unidos, Canadá, Reino Unido, França, Alemanha, Itália e Japão.",
  "stamp": "vivem em um país do G7"
 },
 "people-parliament-usa": {
  "q": "De cada 100 parlamentares nos Estados Unidos, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 71 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares nos Estados Unidos são mulheres"
 },
 "home-internet-phl": {
  "q": "De cada 100 pessoas nas Filipinas, quantas usam a internet?",
  "sentence": "As outras 33 não acessaram a internet nos últimos três meses.",
  "stamp": "nas Filipinas usam a internet"
 },
 "work-youth-jobless-esp": {
  "q": "De cada 100 jovens na Espanha que querem trabalhar, quantos estão sem emprego?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos. No mundo todo, são cerca de 13 em cada 100.",
  "stamp": "jovens na Espanha que querem trabalhar estão sem emprego"
 },
 "work-farming-pol": {
  "q": "De cada 100 trabalhadores na Polônia, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura da Polônia"
 },
 "old-europe": {
  "q": "De cada 100 pessoas com 65 anos ou mais no mundo, quantas vivem na Europa?",
  "sentence": "Contando todas as idades, só cerca de 9 em cada 100 pessoas vivem lá.",
  "stamp": "pessoas com 65 anos ou mais vivem na Europa"
 },
 "people-born-abroad-swe": {
  "q": "De cada 100 pessoas na Suécia, quantas nasceram em outro país?",
  "sentence": "No mundo todo, são só cerca de 4 em cada 100.",
  "stamp": "na Suécia nasceram em outro país"
 },
 "death-injury-tur": {
  "q": "De cada 100 mortes na Turquia, quantas são por um ferimento, como num acidente de trânsito ou numa queda?",
  "sentence": "No mundo todo, são cerca de 8 em cada 100.",
  "stamp": "mortes na Turquia são por um ferimento"
 },
 "school-read-tza": {
  "q": "De cada 100 adultos na Tanzânia, quantos sabem ler e escrever?",
  "sentence": "Aqui, adultos são todas as pessoas de 15 anos ou mais.",
  "stamp": "adultos na Tanzânia sabem ler e escrever"
 },
 "work-women-active": {
  "q": "De cada 100 mulheres no mundo, quantas têm emprego ou estão procurando um?",
  "sentence": "Mulheres de 15 anos ou mais. Entre os homens são cerca de 73 em cada 100.",
  "stamp": "mulheres no mundo têm emprego ou estão procurando um"
 },
 "work-youth-jobless-deu": {
  "q": "De cada 100 jovens na Alemanha que querem trabalhar, quantos estão sem emprego?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos. No mundo todo, são cerca de 13 em cada 100.",
  "stamp": "jovens na Alemanha que querem trabalhar estão sem emprego"
 },
 "work-services-usa": {
  "q": "De cada 100 trabalhadores nos Estados Unidos, quantos trabalham em serviços, como lojas, escolas e escritórios?",
  "sentence": "Serviços incluem comércio, transporte, hotéis, educação, saúde e trabalho de escritório.",
  "stamp": "trabalhadores em serviços nos Estados Unidos"
 },
 "city-china": {
  "q": "De cada 100 pessoas no mundo que moram em cidades, quantas vivem na China?",
  "sentence": "Nenhum país tem mais gente morando em cidades.",
  "stamp": "moradores de cidades vivem na China"
 },
 "school-degree-ind": {
  "q": "De cada 100 pessoas na Índia com 25 anos ou mais, quantas têm diploma de faculdade?",
  "sentence": "Então cerca de 85 em cada 100 não têm.",
  "stamp": "na Índia com 25 anos ou mais têm diploma de faculdade"
 },
 "teach-secondary-rus": {
  "q": "De cada 100 professores do fundamental 2 e do ensino médio na Rússia, quantos são mulheres?",
  "sentence": "Então cerca de 15 são homens.",
  "stamp": "professores do fundamental 2 e do médio na Rússia são mulheres"
 },
 "live-commonwealth": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país da Commonwealth?",
  "sentence": "São 56 países, a maioria já governada pelo Reino Unido. A Índia é o maior.",
  "stamp": "vivem na Commonwealth"
 },
 "work-self-grc": {
  "q": "De cada 100 trabalhadores na Grécia, quantos trabalham por conta própria?",
  "sentence": "Isso inclui quem ajuda no negócio ou na lavoura da família sem receber salário.",
  "stamp": "trabalhadores por conta própria na Grécia"
 },
 "teach-university-ita": {
  "q": "De cada 100 professores universitários na Itália, quantos são mulheres?",
  "sentence": "Então cerca de 60 são homens.",
  "stamp": "professores universitários na Itália são mulheres"
 },
 "long-girls-rus": {
  "q": "De cada 100 meninas que nascem hoje na Rússia, quantas vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje. No mundo todo, são cerca de 83 em cada 100.",
  "stamp": "meninas nascidas na Rússia vão chegar aos 65 anos"
 },
 "work-boss-kor": {
  "q": "De cada 100 empresas na Coreia do Sul, quantas têm uma mulher no comando?",
  "sentence": "São empresas com pelo menos cinco funcionários. No mundo todo, são cerca de 20 em cada 100.",
  "stamp": "empresas na Coreia do Sul têm uma mulher no comando"
 },
 "work-women-active-ind": {
  "q": "De cada 100 mulheres na Índia, quantas têm emprego ou estão procurando um?",
  "sentence": "Mulheres de 15 anos ou mais. No mundo todo, são cerca de 49 em cada 100.",
  "stamp": "mulheres na Índia têm emprego ou estão procurando um"
 },
 "school-read-sen": {
  "q": "De cada 100 adultos no Senegal, quantos sabem ler e escrever?",
  "sentence": "Aqui, adultos são todas as pessoas de 15 anos ou mais.",
  "stamp": "adultos no Senegal sabem ler e escrever"
 },
 "death-illness-egy": {
  "q": "De cada 100 mortes no Egito, quantas são por doenças que não são contagiosas, como as do coração?",
  "sentence": "No mundo todo, são cerca de 74 em cada 100.",
  "stamp": "mortes no Egito são por doenças não contagiosas"
 },
 "home-internet-cod": {
  "q": "De cada 100 pessoas na República Democrática do Congo, quantas usam a internet?",
  "sentence": "As outras 80 não acessaram a internet nos últimos três meses.",
  "stamp": "na República Democrática do Congo usam a internet"
 },
 "school-degree-usa": {
  "q": "De cada 100 pessoas nos Estados Unidos com 25 anos ou mais, quantas têm diploma de faculdade?",
  "sentence": "Então cerca de 61 em cada 100 não têm.",
  "stamp": "nos Estados Unidos com 25 anos ou mais têm diploma de faculdade"
 },
 "health-tobacco-men-idn": {
  "q": "De cada 100 homens na Indonésia, quantos usam tabaco?",
  "sentence": "No mundo todo, são cerca de 33 em cada 100.",
  "stamp": "homens na Indonésia usam tabaco"
 },
 "home-largest-city-egy": {
  "q": "De cada 100 pessoas que moram nas cidades do Egito, quantas vivem no Cairo?",
  "sentence": "As cidades ao redor do Cairo entram na conta junto.",
  "stamp": "moradores de cidades do Egito vivem no Cairo"
 },
 "live-mediterranean": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país banhado pelo mar Mediterrâneo?",
  "sentence": "Entre esses países, Egito, Turquia e França são os que têm mais gente.",
  "stamp": "vivem em um país do Mediterrâneo"
 },
 "people-parliament-ita": {
  "q": "De cada 100 parlamentares na Itália, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 67 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares na Itália são mulheres"
 },
 "work-boss-tha": {
  "q": "De cada 100 empresas na Tailândia, quantas têm uma mulher no comando?",
  "sentence": "São empresas com pelo menos cinco funcionários. No mundo todo, são cerca de 20 em cada 100.",
  "stamp": "empresas na Tailândia têm uma mulher no comando"
 },
 "home-cooking-mex": {
  "q": "De cada 100 pessoas no México, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 12 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "no México cozinham com combustível limpo"
 },
 "people-65-grc": {
  "q": "De cada 100 pessoas na Grécia, quantas têm 65 anos ou mais?",
  "sentence": "As outras 76 têm menos de 65 anos.",
  "stamp": "na Grécia têm 65 anos ou mais"
 },
 "health-diabetes": {
  "q": "De cada 100 adultos no mundo, quantos têm diabetes?",
  "sentence": "Quem tem diabetes tem açúcar demais no sangue.",
  "stamp": "adultos no mundo têm diabetes"
 },
 "children-india": {
  "q": "De cada 100 crianças com menos de 15 anos no mundo, quantas vivem na Índia?",
  "sentence": "Nenhum país tem mais crianças.",
  "stamp": "crianças com menos de 15 anos vivem na Índia"
 },
 "school-finished-vnm": {
  "q": "De cada 100 pessoas no Vietnã com 25 anos ou mais, quantas terminaram o ensino médio?",
  "sentence": "É a escola até mais ou menos os 18 anos.",
  "stamp": "no Vietnã com 25 anos ou mais terminaram o ensino médio"
 },
 "long-boys-zaf": {
  "q": "De cada 100 meninos que nascem hoje na África do Sul, quantos vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje. No mundo todo, são cerca de 74 em cada 100.",
  "stamp": "meninos nascidos na África do Sul vão chegar aos 65 anos"
 },
 "work-boss": {
  "q": "De cada 100 empresas no mundo, quantas têm uma mulher no comando?",
  "sentence": "São empresas com pelo menos cinco funcionários.",
  "stamp": "empresas no mundo têm uma mulher no comando"
 },
 "people-ministers-jpn": {
  "q": "De cada 100 ministros de governo no Japão, quantos são mulheres?",
  "sentence": "Dado de 2025. No mundo todo, são cerca de 22 em cada 100.",
  "stamp": "ministros no Japão são mulheres"
 },
 "home-soap-ind": {
  "q": "De cada 100 pessoas na Índia, quantas têm água e sabão em casa para lavar as mãos?",
  "sentence": "Então cerca de 10 em cada 100 não têm.",
  "stamp": "na Índia têm água e sabão em casa"
 },
 "death-injury-mex": {
  "q": "De cada 100 mortes no México, quantas são por um ferimento, como num acidente de trânsito ou numa queda?",
  "sentence": "No mundo todo, são cerca de 8 em cada 100.",
  "stamp": "mortes no México são por um ferimento"
 },
 "money-account-egy": {
  "q": "De cada 100 adultos no Egito, quantos têm conta bancária ou carteira digital?",
  "sentence": "Uma carteira digital fica no celular, sem precisar de agência bancária.",
  "stamp": "adultos no Egito têm conta bancária ou carteira digital"
 },
 "home-largest-city-arg": {
  "q": "De cada 100 pessoas que moram nas cidades da Argentina, quantas vivem em Buenos Aires?",
  "sentence": "As cidades ao redor de Buenos Aires entram na conta junto.",
  "stamp": "moradores de cidades da Argentina vivem em Buenos Aires"
 },
 "teach-university-rus": {
  "q": "De cada 100 professores universitários na Rússia, quantos são mulheres?",
  "sentence": "Então cerca de 34 são homens.",
  "stamp": "professores universitários na Rússia são mulheres"
 },
 "youth-neither-ita": {
  "q": "De cada 100 jovens na Itália, quantos não estudam, não trabalham nem fazem um curso profissional?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos.",
  "stamp": "jovens na Itália não estudam, não trabalham nem fazem curso"
 },
 "money-830-chn": {
  "q": "De cada 100 pessoas na China, quantas vivem com menos de 8,30 dólares por dia?",
  "sentence": "Os dólares são ajustados ao que o dinheiro compra lá.",
  "stamp": "na China vivem com menos de 8,30 dólares por dia"
 },
 "people-65-tur": {
  "q": "De cada 100 pessoas na Turquia, quantas têm 65 anos ou mais?",
  "sentence": "As outras 89 têm menos de 65 anos.",
  "stamp": "na Turquia têm 65 anos ou mais"
 },
 "home-big-city-jpn": {
  "q": "De cada 100 pessoas no Japão, quantas vivem em uma cidade com mais de um milhão de habitantes?",
  "sentence": "As cidades ao redor entram na conta junto.",
  "stamp": "no Japão vivem em uma cidade com mais de um milhão"
 },
 "death-illness": {
  "q": "De cada 100 mortes no mundo, quantas são por doenças que não são contagiosas, como as do coração?",
  "sentence": "As doenças do coração vêm em primeiro lugar, depois o câncer.",
  "stamp": "mortes no mundo são por doenças não contagiosas"
 },
 "live-drive-left": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país onde os carros andam pela esquerda?",
  "sentence": "Índia, Indonésia, Paquistão e Japão estão entre eles.",
  "stamp": "vivem onde se dirige pela esquerda"
 },
 "teach-primary-bra": {
  "q": "De cada 100 professores do fundamental 1 no Brasil, quantos são mulheres?",
  "sentence": "Então cerca de 11 são homens.",
  "stamp": "professores do fundamental 1 no Brasil são mulheres"
 },
 "work-women-active-vnm": {
  "q": "De cada 100 mulheres no Vietnã, quantas têm emprego ou estão procurando um?",
  "sentence": "Mulheres de 15 anos ou mais. No mundo todo, são cerca de 49 em cada 100.",
  "stamp": "mulheres no Vietnã têm emprego ou estão procurando um"
 },
 "people-ministers-ita": {
  "q": "De cada 100 ministros de governo na Itália, quantos são mulheres?",
  "sentence": "Dado de 2025. No mundo todo, são cerca de 22 em cada 100.",
  "stamp": "ministros na Itália são mulheres"
 },
 "health-diabetes-usa": {
  "q": "De cada 100 adultos nos Estados Unidos, quantos têm diabetes?",
  "sentence": "No mundo todo, são cerca de 11 em cada 100.",
  "stamp": "adultos nos Estados Unidos têm diabetes"
 },
 "home-largest-city-mex": {
  "q": "De cada 100 pessoas que moram nas cidades do México, quantas vivem na Cidade do México?",
  "sentence": "As cidades ao redor da Cidade do México entram na conta junto.",
  "stamp": "moradores de cidades do México vivem na Cidade do México"
 },
 "people-parliament-sen": {
  "q": "De cada 100 parlamentares no Senegal, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 59 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares no Senegal são mulheres"
 },
 "work-youth-jobless-ind": {
  "q": "De cada 100 jovens na Índia que querem trabalhar, quantos estão sem emprego?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos. No mundo todo, são cerca de 13 em cada 100.",
  "stamp": "jovens na Índia que querem trabalhar estão sem emprego"
 },
 "health-food": {
  "q": "De cada 100 pessoas no mundo, quantas nem sempre têm garantida comida boa e suficiente?",
  "sentence": "Em algum momento do ano, faltou dinheiro para isso.",
  "stamp": "no mundo nem sempre têm garantida comida boa e suficiente"
 },
 "long-boys-ita": {
  "q": "De cada 100 meninos que nascem hoje na Itália, quantos vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje. No mundo todo, são cerca de 74 em cada 100.",
  "stamp": "meninos nascidos na Itália vão chegar aos 65 anos"
 },
 "school-degree-chn": {
  "q": "De cada 100 pessoas na China com 25 anos ou mais, quantas têm diploma de faculdade?",
  "sentence": "Então cerca de 92 em cada 100 não têm.",
  "stamp": "na China com 25 anos ou mais têm diploma de faculdade"
 },
 "school-finished-prt": {
  "q": "De cada 100 pessoas em Portugal com 25 anos ou mais, quantas terminaram o ensino médio?",
  "sentence": "É a escola até mais ou menos os 18 anos.",
  "stamp": "em Portugal com 25 anos ou mais terminaram o ensino médio"
 },
 "work-women-sau": {
  "q": "De cada 100 pessoas na força de trabalho da Arábia Saudita, quantas são mulheres?",
  "sentence": "A força de trabalho reúne todas as pessoas que têm emprego ou estão procurando um.",
  "stamp": "trabalhadores na Arábia Saudita são mulheres"
 },
 "work-self-bra": {
  "q": "De cada 100 trabalhadores no Brasil, quantos trabalham por conta própria?",
  "sentence": "Isso inclui quem ajuda no negócio ou na lavoura da família sem receber salário.",
  "stamp": "trabalhadores por conta própria no Brasil"
 },
 "home-city-tur": {
  "q": "De cada 100 pessoas na Turquia, quantas vivem em uma cidade, grande ou pequena?",
  "sentence": "As outras 11 vivem no campo.",
  "stamp": "na Turquia vivem em cidades"
 },
 "youth-neither-zaf": {
  "q": "De cada 100 jovens na África do Sul, quantos não estudam, não trabalham nem fazem um curso profissional?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos.",
  "stamp": "jovens na África do Sul não estudam, não trabalham nem fazem curso"
 },
 "home-largest-city-kor": {
  "q": "De cada 100 pessoas que moram nas cidades da Coreia do Sul, quantas vivem em Seul?",
  "sentence": "As cidades ao redor de Seul entram na conta junto.",
  "stamp": "moradores de cidades da Coreia do Sul vivem em Seul"
 },
 "long-boys-mex": {
  "q": "De cada 100 meninos que nascem hoje no México, quantos vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje. No mundo todo, são cerca de 74 em cada 100.",
  "stamp": "meninos nascidos no México vão chegar aos 65 anos"
 },
 "home-cooking-gha": {
  "q": "De cada 100 pessoas em Gana, quantas cozinham com combustível limpo, como gás ou eletricidade?",
  "sentence": "As outras 65 cozinham com combustíveis como lenha, carvão vegetal ou carvão mineral.",
  "stamp": "em Gana cozinham com combustível limpo"
 },
 "people-parliament-chn": {
  "q": "De cada 100 parlamentares na China, quantos são mulheres?",
  "sentence": "Então os homens ocupam cerca de 73 de cada 100 cadeiras na câmara baixa ou única do país.",
  "stamp": "parlamentares na China são mulheres"
 },
 "work-managers-swe": {
  "q": "De cada 100 gerentes na Suécia, quantos são mulheres?",
  "sentence": "São chefes de nível médio e alto.",
  "stamp": "gerentes na Suécia são mulheres"
 },
 "teach-secondary-mar": {
  "q": "De cada 100 professores do fundamental 2 e do ensino médio no Marrocos, quantos são mulheres?",
  "sentence": "Então cerca de 60 são homens.",
  "stamp": "professores do fundamental 2 e do médio no Marrocos são mulheres"
 },
 "work-farming-mdg": {
  "q": "De cada 100 trabalhadores em Madagascar, quantos trabalham na agricultura?",
  "sentence": "Aqui, a agricultura inclui também a produção florestal e a pesca.",
  "stamp": "trabalhadores na agricultura de Madagascar"
 },
 "long-girls-ind": {
  "q": "De cada 100 meninas que nascem hoje na Índia, quantas vão chegar aos 65 anos?",
  "sentence": "A conta usa os riscos de hoje. No mundo todo, são cerca de 83 em cada 100.",
  "stamp": "meninas nascidas na Índia vão chegar aos 65 anos"
 },
 "people-born-abroad-che": {
  "q": "De cada 100 pessoas na Suíça, quantas nasceram em outro país?",
  "sentence": "No mundo todo, são só cerca de 4 em cada 100.",
  "stamp": "na Suíça nasceram em outro país"
 },
 "home-largest-city-grc": {
  "q": "De cada 100 pessoas que moram nas cidades da Grécia, quantas vivem em Atenas?",
  "sentence": "As cidades ao redor de Atenas entram na conta junto.",
  "stamp": "moradores de cidades da Grécia vivem em Atenas"
 },
 "live-under-50-million": {
  "q": "De cada 100 pessoas no mundo, quantas vivem em um país com menos de 50 milhões de habitantes?",
  "sentence": "A maioria dos países é pequena assim.",
  "stamp": "vivem em país com menos de 50 milhões de habitantes"
 },
 "work-boss-jpn": {
  "q": "De cada 100 empresas no Japão, quantas têm uma mulher no comando?",
  "sentence": "São empresas com pelo menos cinco funcionários. No mundo todo, são cerca de 20 em cada 100.",
  "stamp": "empresas no Japão têm uma mulher no comando"
 },
 "people-ministers": {
  "q": "De cada 100 ministros de governo no mundo, quantos são mulheres?",
  "sentence": "Dado de 2025.",
  "stamp": "ministros no mundo são mulheres"
 },
 "money-420": {
  "q": "De cada 100 pessoas no mundo, quantas vivem com menos de 4,20 dólares por dia?",
  "sentence": "Os dólares são ajustados ao que o dinheiro compra em cada país.",
  "stamp": "no mundo vivem com menos de 4,20 dólares por dia"
 },
 "home-big-city-gbr": {
  "q": "De cada 100 pessoas no Reino Unido, quantas vivem em uma cidade com mais de um milhão de habitantes?",
  "sentence": "As cidades ao redor entram na conta junto.",
  "stamp": "no Reino Unido vivem em uma cidade com mais de um milhão"
 },
 "money-830-phl": {
  "q": "De cada 100 pessoas nas Filipinas, quantas vivem com menos de 8,30 dólares por dia?",
  "sentence": "Os dólares são ajustados ao que o dinheiro compra lá.",
  "stamp": "nas Filipinas vivem com menos de 8,30 dólares por dia"
 },
 "work-self-nga": {
  "q": "De cada 100 trabalhadores na Nigéria, quantos trabalham por conta própria?",
  "sentence": "Isso inclui quem ajuda no negócio ou na lavoura da família sem receber salário.",
  "stamp": "trabalhadores por conta própria na Nigéria"
 },
 "youth-neither-tur": {
  "q": "De cada 100 jovens na Turquia, quantos não estudam, não trabalham nem fazem um curso profissional?",
  "sentence": "Jovem aqui é quem tem de 15 a 24 anos.",
  "stamp": "jovens na Turquia não estudam, não trabalham nem fazem curso"
 },
 "death-injury": {
  "q": "De cada 100 mortes no mundo, quantas são por um ferimento, como num acidente de trânsito ou numa queda?",
  "sentence": "A violência também entra na conta.",
  "stamp": "mortes no mundo são por um ferimento"
 },
 "people-born-abroad-ita": {
  "q": "De cada 100 pessoas na Itália, quantas nasceram em outro país?",
  "sentence": "No mundo todo, são só cerca de 4 em cada 100.",
  "stamp": "na Itália nasceram em outro país"
 }
};
  var D = window.TURNSOUT_DATA && window.TURNSOUT_DATA["100-of-us"], list = D && (D.puzzles || D.questions), days = {};
  if (list && list.length) for (var d = 1; d <= 1000; d++) { var t = byId[list[(d - 1) % list.length].id]; if (t) days[d] = t; }
  window.LG_PUZZLES["100-of-us"] = days;
  window.LG_PUZZLES["100-of-us.byId"] = byId;
})();
