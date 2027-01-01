/* Logicers: the es words of 100-of-us, one entry per puzzle (by its id), laid under every day number that plays it up to day 1000
   (build_lang.py, from assets/lang/src/puzzles-100-of-us-es.md). Day d plays puzzles[(d - 1) % stock], as in the game's own script, so a
   puzzle that comes round again keeps its words. Do not edit by hand: change the doc, rebuild. */
window.LG_PUZZLES = window.LG_PUZZLES || {};
(function () {
  var byId = {
 "live-india": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en India?",
  "sentence": "Ningún país tiene más habitantes.",
  "stamp": "viven en India"
 },
 "live-high-income": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país de ingresos altos?",
  "sentence": "Para el Banco Mundial, los países de ingresos altos son el grupo más rico.",
  "stamp": "viven en un país de ingresos altos"
 },
 "live-africa": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en África?",
  "sentence": "Eso es todo el continente, desde Marruecos hasta Sudáfrica.",
  "stamp": "viven en África"
 },
 "live-eu": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en la Unión Europea?",
  "sentence": "Son los 27 países miembros juntos.",
  "stamp": "viven en la Unión Europea"
 },
 "live-asia": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en Asia?",
  "sentence": "En Asia viven más personas que en todos los demás continentes juntos.",
  "stamp": "viven en Asia"
 },
 "live-india-china": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en India o en China?",
  "sentence": "En solo estos dos países vive más de una de cada tres personas.",
  "stamp": "viven en India o China"
 },
 "live-americas": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en el continente americano?",
  "sentence": "Eso incluye América del Norte, Central y del Sur, y también el Caribe.",
  "stamp": "viven en el continente americano"
 },
 "live-low-income": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país de ingresos bajos?",
  "sentence": "Para el Banco Mundial, los países de ingresos bajos son el grupo más pobre.",
  "stamp": "viven en un país de ingresos bajos"
 },
 "live-europe": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en Europa?",
  "sentence": "Aquí se cuenta a Rusia como parte de Europa.",
  "stamp": "viven en Europa"
 },
 "live-china": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en China?",
  "sentence": "Solo India tiene más habitantes.",
  "stamp": "viven en China"
 },
 "live-middle-income": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país de ingresos medios?",
  "sentence": "La mayoría de las personas vive en países que no son ni ricos ni pobres.",
  "stamp": "viven en un país de ingresos medios"
 },
 "live-ten-biggest": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en los diez países con más habitantes?",
  "sentence": "Las otras 43 están repartidas en más de 200 países y territorios.",
  "stamp": "viven en los diez países más poblados"
 },
 "home-electricity": {
  "q": "De 100 personas en el mundo, ¿cuántas tienen electricidad en casa?",
  "sentence": "Así que unas 8 de cada 100 todavía viven sin ella.",
  "stamp": "tienen electricidad en casa"
 },
 "people-children": {
  "q": "De 100 personas en el mundo, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "son niños menores de 15 años"
 },
 "home-internet": {
  "q": "De 100 personas en el mundo, ¿cuántas usan internet?",
  "sentence": "Las otras 26 no se han conectado a internet en los últimos tres meses.",
  "stamp": "usan internet"
 },
 "work-farming": {
  "q": "De 100 personas que trabajan en el mundo, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores se dedican a la agricultura"
 },
 "school-read": {
  "q": "De 100 adultos en el mundo, ¿cuántos saben leer y escribir?",
  "sentence": "Aquí, adultos son todas las personas de 15 años o más.",
  "stamp": "adultos saben leer y escribir"
 },
 "people-parliament": {
  "q": "De 100 parlamentarios en el mundo, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 73 de cada 100 escaños.",
  "stamp": "parlamentarios son mujeres"
 },
 "home-city": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 42 viven en el campo.",
  "stamp": "viven en una ciudad, grande o pequeña"
 },
 "health-measles": {
  "q": "De 100 niños de un año en el mundo, ¿cuántos están vacunados contra el sarampión?",
  "sentence": "Así que unos 16 de cada 100 empiezan la vida sin esa protección.",
  "stamp": "niños de un año están vacunados contra el sarampión"
 },
 "home-water": {
  "q": "De 100 personas en el mundo, ¿cuántas tienen agua potable segura en casa?",
  "sentence": "Segura quiere decir que llega a casa, que está cuando se necesita y que no está contaminada.",
  "stamp": "tienen agua potable segura en casa"
 },
 "money-poverty": {
  "q": "De 100 personas en el mundo, ¿cuántas viven con menos de 3 dólares al día?",
  "sentence": "Los 3 dólares están ajustados a lo que se puede comprar con el dinero en cada país.",
  "stamp": "viven con menos de 3 dólares al día"
 },
 "people-65": {
  "q": "De 100 personas en el mundo, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 90 tienen menos de 65 años.",
  "stamp": "tienen 65 años o más"
 },
 "work-women": {
  "q": "De 100 personas de la fuerza laboral del mundo, ¿cuántas son mujeres?",
  "sentence": "La fuerza laboral incluye a todas las personas que tienen un empleo o lo buscan.",
  "stamp": "personas de la fuerza laboral son mujeres"
 },
 "home-toilet": {
  "q": "De 100 personas en el mundo, ¿cuántas tienen un baño seguro en casa?",
  "sentence": "Un baño seguro no se comparte con otros hogares, y sus desechos se eliminan o se tratan de forma segura.",
  "stamp": "tienen un baño seguro en casa"
 },
 "money-account": {
  "q": "De 100 adultos en el mundo, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos tienen una cuenta en un banco o de dinero móvil"
 },
 "health-hunger": {
  "q": "De 100 personas en el mundo, ¿cuántas no tienen suficiente comida?",
  "sentence": "Eso quiere decir muy pocas calorías para llevar una vida normal y activa.",
  "stamp": "no tienen suficiente comida"
 },
 "work-services": {
  "q": "De 100 personas que trabajan en el mundo, ¿cuántas trabajan en servicios, como tiendas, escuelas y oficinas?",
  "sentence": "Los servicios incluyen el comercio, el transporte, los hoteles, la enseñanza, la atención de la salud y el trabajo de oficina.",
  "stamp": "trabajadores se dedican a los servicios"
 },
 "home-cooking": {
  "q": "De 100 personas en el mundo, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 26 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "cocinan con combustibles limpios"
 },
 "people-women": {
  "q": "De 100 personas en el mundo, ¿cuántas son mujeres o niñas?",
  "sentence": "Así que unas 50 son hombres o niños.",
  "stamp": "son mujeres o niñas"
 },
 "health-births": {
  "q": "De 100 nacimientos en el mundo, ¿cuántos son atendidos por personal de salud capacitado?",
  "sentence": "Personal capacitado es un médico, una enfermera o una partera.",
  "stamp": "nacimientos son atendidos por personal de salud capacitado"
 },
 "work-industry": {
  "q": "De 100 personas que trabajan en el mundo, ¿cuántas trabajan en la industria, como fábricas y construcción?",
  "sentence": "La industria incluye la minería, las fábricas, la construcción y el suministro de energía y agua.",
  "stamp": "trabajadores se dedican a la industria"
 },
 "home-slum": {
  "q": "De 100 personas que viven en las ciudades del mundo, ¿cuántas viven en un asentamiento precario?",
  "sentence": "Una vivienda de un asentamiento precario carece de al menos una cosa básica, como agua limpia, un baño, espacio suficiente o paredes firmes.",
  "stamp": "habitantes de ciudades viven en un asentamiento precario"
 },
 "health-tobacco": {
  "q": "De 100 adultos en el mundo, ¿cuántos consumen tabaco?",
  "sentence": "Aquí, adultos son todas las personas de 15 años o más. El tabaco es más que cigarrillos.",
  "stamp": "adultos consumen tabaco"
 },
 "work-self": {
  "q": "De 100 personas que trabajan en el mundo, ¿cuántas trabajan por cuenta propia?",
  "sentence": "Eso incluye a quienes ayudan en un negocio o una granja de la familia sin cobrar un sueldo.",
  "stamp": "trabajadores trabajan por cuenta propia"
 },
 "people-parliament-fra": {
  "q": "De 100 parlamentarios en Francia, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 64 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de Francia son mujeres"
 },
 "home-internet-bra": {
  "q": "De 100 personas en Brasil, ¿cuántas usan internet?",
  "sentence": "Las otras 16 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Brasil usan internet"
 },
 "people-65-rus": {
  "q": "De 100 personas en Rusia, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 82 tienen menos de 65 años.",
  "stamp": "personas en Rusia tienen 65 años o más"
 },
 "home-city-jpn": {
  "q": "De 100 personas en Japón, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 8 viven en el campo.",
  "stamp": "personas en Japón viven en una ciudad, grande o pequeña"
 },
 "money-account-tur": {
  "q": "De 100 adultos en Turquía, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Turquía tienen una cuenta en un banco o de dinero móvil"
 },
 "people-children-ken": {
  "q": "De 100 personas en Kenia, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Kenia son niños menores de 15 años"
 },
 "work-farming-chn": {
  "q": "De 100 personas que trabajan en China, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores de China se dedican a la agricultura"
 },
 "home-cooking-ind": {
  "q": "De 100 personas en India, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 23 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en India cocinan con combustibles limpios"
 },
 "health-measles-phl": {
  "q": "De 100 niños de un año en Filipinas, ¿cuántos están vacunados contra el sarampión?",
  "sentence": "Así que unos 20 de cada 100 empiezan la vida sin esa protección.",
  "stamp": "niños de un año en Filipinas están vacunados contra el sarampión"
 },
 "home-electricity-uga": {
  "q": "De 100 personas en Uganda, ¿cuántas tienen electricidad en casa?",
  "sentence": "Así que unas 45 de cada 100 todavía viven sin ella.",
  "stamp": "personas en Uganda tienen electricidad en casa"
 },
 "school-read-bgd": {
  "q": "De 100 adultos en Bangladés, ¿cuántos saben leer y escribir?",
  "sentence": "Aquí, adultos son todas las personas de 15 años o más.",
  "stamp": "adultos en Bangladés saben leer y escribir"
 },
 "work-women-jpn": {
  "q": "De 100 personas de la fuerza laboral de Japón, ¿cuántas son mujeres?",
  "sentence": "La fuerza laboral incluye a todas las personas que tienen un empleo o lo buscan.",
  "stamp": "personas de la fuerza laboral de Japón son mujeres"
 },
 "home-water-eth": {
  "q": "De 100 personas en Etiopía, ¿cuántas tienen agua potable segura en casa?",
  "sentence": "Segura quiere decir que llega a casa, que está cuando se necesita y que no está contaminada.",
  "stamp": "personas en Etiopía tienen agua potable segura en casa"
 },
 "people-parliament-bra": {
  "q": "De 100 parlamentarios en Brasil, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 82 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de Brasil son mujeres"
 },
 "home-toilet-chn": {
  "q": "De 100 personas en China, ¿cuántas tienen un baño seguro en casa?",
  "sentence": "Un baño seguro no se comparte con otros hogares, y sus desechos se eliminan o se tratan de forma segura.",
  "stamp": "personas en China tienen un baño seguro en casa"
 },
 "money-account-ken": {
  "q": "De 100 adultos en Kenia, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Kenia tienen una cuenta en un banco o de dinero móvil"
 },
 "home-internet-egy": {
  "q": "De 100 personas en Egipto, ¿cuántas usan internet?",
  "sentence": "Las otras 25 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Egipto usan internet"
 },
 "people-65-can": {
  "q": "De 100 personas en Canadá, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 80 tienen menos de 65 años.",
  "stamp": "personas en Canadá tienen 65 años o más"
 },
 "home-city-vnm": {
  "q": "De 100 personas en Vietnam, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 61 viven en el campo.",
  "stamp": "personas en Vietnam viven en una ciudad, grande o pequeña"
 },
 "work-farming-idn": {
  "q": "De 100 personas que trabajan en Indonesia, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores de Indonesia se dedican a la agricultura"
 },
 "people-children-bra": {
  "q": "De 100 personas en Brasil, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Brasil son niños menores de 15 años"
 },
 "home-cooking-ken": {
  "q": "De 100 personas en Kenia, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 68 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en Kenia cocinan con combustibles limpios"
 },
 "people-parliament-jpn": {
  "q": "De 100 parlamentarios en Japón, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 84 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de Japón son mujeres"
 },
 "home-electricity-nga": {
  "q": "De 100 personas en Nigeria, ¿cuántas tienen electricidad en casa?",
  "sentence": "Así que unas 37 de cada 100 todavía viven sin ella.",
  "stamp": "personas en Nigeria tienen electricidad en casa"
 },
 "health-measles-afg": {
  "q": "De 100 niños de un año en Afganistán, ¿cuántos están vacunados contra el sarampión?",
  "sentence": "Así que unos 45 de cada 100 empiezan la vida sin esa protección.",
  "stamp": "niños de un año en Afganistán están vacunados contra el sarampión"
 },
 "home-internet-mex": {
  "q": "De 100 personas en México, ¿cuántas usan internet?",
  "sentence": "Las otras 17 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en México usan internet"
 },
 "people-65-usa": {
  "q": "De 100 personas en Estados Unidos, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 82 tienen menos de 65 años.",
  "stamp": "personas en Estados Unidos tienen 65 años o más"
 },
 "money-account-ind": {
  "q": "De 100 adultos en India, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en India tienen una cuenta en un banco o de dinero móvil"
 },
 "home-city-bgd": {
  "q": "De 100 personas en Bangladés, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 67 viven en el campo.",
  "stamp": "personas en Bangladés viven en una ciudad, grande o pequeña"
 },
 "work-farming-bra": {
  "q": "De 100 personas que trabajan en Brasil, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores de Brasil se dedican a la agricultura"
 },
 "home-water-pak": {
  "q": "De 100 personas en Pakistán, ¿cuántas tienen agua potable segura en casa?",
  "sentence": "Segura quiere decir que llega a casa, que está cuando se necesita y que no está contaminada.",
  "stamp": "personas en Pakistán tienen agua potable segura en casa"
 },
 "people-parliament-gbr": {
  "q": "De 100 parlamentarios en el Reino Unido, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 60 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios del Reino Unido son mujeres"
 },
 "home-cooking-nga": {
  "q": "De 100 personas en Nigeria, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 74 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en Nigeria cocinan con combustibles limpios"
 },
 "people-children-deu": {
  "q": "De 100 personas en Alemania, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Alemania son niños menores de 15 años"
 },
 "home-electricity-eth": {
  "q": "De 100 personas en Etiopía, ¿cuántas tienen electricidad en casa?",
  "sentence": "Así que unas 43 de cada 100 todavía viven sin ella.",
  "stamp": "personas en Etiopía tienen electricidad en casa"
 },
 "people-65-chn": {
  "q": "De 100 personas en China, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 85 tienen menos de 65 años.",
  "stamp": "personas en China tienen 65 años o más"
 },
 "home-internet-zaf": {
  "q": "De 100 personas en Sudáfrica, ¿cuántas usan internet?",
  "sentence": "Las otras 22 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Sudáfrica usan internet"
 },
 "school-read-ind": {
  "q": "De 100 adultos en India, ¿cuántos saben leer y escribir?",
  "sentence": "Aquí, adultos son todas las personas de 15 años o más.",
  "stamp": "adultos en India saben leer y escribir"
 },
 "money-account-bra": {
  "q": "De 100 adultos en Brasil, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Brasil tienen una cuenta en un banco o de dinero móvil"
 },
 "home-city-ken": {
  "q": "De 100 personas en Kenia, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 68 viven en el campo.",
  "stamp": "personas en Kenia viven en una ciudad, grande o pequeña"
 },
 "work-farming-vnm": {
  "q": "De 100 personas que trabajan en Vietnam, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores de Vietnam se dedican a la agricultura"
 },
 "people-parliament-ind": {
  "q": "De 100 parlamentarios en India, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 86 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de India son mujeres"
 },
 "health-measles-mdg": {
  "q": "De 100 niños de un año en Madagascar, ¿cuántos están vacunados contra el sarampión?",
  "sentence": "Así que unos 54 de cada 100 empiezan la vida sin esa protección.",
  "stamp": "niños de un año en Madagascar están vacunados contra el sarampión"
 },
 "home-toilet-bra": {
  "q": "De 100 personas en Brasil, ¿cuántas tienen un baño seguro en casa?",
  "sentence": "Un baño seguro no se comparte con otros hogares, y sus desechos se eliminan o se tratan de forma segura.",
  "stamp": "personas en Brasil tienen un baño seguro en casa"
 },
 "people-65-jpn": {
  "q": "De 100 personas en Japón, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 70 tienen menos de 65 años.",
  "stamp": "personas en Japón tienen 65 años o más"
 },
 "home-cooking-phl": {
  "q": "De 100 personas en Filipinas, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 40 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en Filipinas cocinan con combustibles limpios"
 },
 "people-children-ind": {
  "q": "De 100 personas en India, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en India son niños menores de 15 años"
 },
 "home-internet-idn": {
  "q": "De 100 personas en Indonesia, ¿cuántas usan internet?",
  "sentence": "Las otras 27 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Indonesia usan internet"
 },
 "work-women-egy": {
  "q": "De 100 personas de la fuerza laboral de Egipto, ¿cuántas son mujeres?",
  "sentence": "La fuerza laboral incluye a todas las personas que tienen un empleo o lo buscan.",
  "stamp": "personas de la fuerza laboral de Egipto son mujeres"
 },
 "home-electricity-mdg": {
  "q": "De 100 personas en Madagascar, ¿cuántas tienen electricidad en casa?",
  "sentence": "Así que unas 57 de cada 100 todavía viven sin ella.",
  "stamp": "personas en Madagascar tienen electricidad en casa"
 },
 "people-parliament-can": {
  "q": "De 100 parlamentarios en Canadá, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 70 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de Canadá son mujeres"
 },
 "home-city-nga": {
  "q": "De 100 personas en Nigeria, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 36 viven en el campo.",
  "stamp": "personas en Nigeria viven en una ciudad, grande o pequeña"
 },
 "work-farming-eth": {
  "q": "De 100 personas que trabajan en Etiopía, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores de Etiopía se dedican a la agricultura"
 },
 "home-water-bgd": {
  "q": "De 100 personas en Bangladés, ¿cuántas tienen agua potable segura en casa?",
  "sentence": "Segura quiere decir que llega a casa, que está cuando se necesita y que no está contaminada.",
  "stamp": "personas en Bangladés tienen agua potable segura en casa"
 },
 "people-65-bra": {
  "q": "De 100 personas en Brasil, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 89 tienen menos de 65 años.",
  "stamp": "personas en Brasil tienen 65 años o más"
 },
 "money-account-pak": {
  "q": "De 100 adultos en Pakistán, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Pakistán tienen una cuenta en un banco o de dinero móvil"
 },
 "home-internet-ind": {
  "q": "De 100 personas en India, ¿cuántas usan internet?",
  "sentence": "Las otras 30 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en India usan internet"
 },
 "people-children-eth": {
  "q": "De 100 personas en Etiopía, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Etiopía son niños menores de 15 años"
 },
 "home-cooking-bgd": {
  "q": "De 100 personas en Bangladés, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 72 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en Bangladés cocinan con combustibles limpios"
 },
 "health-measles-pak": {
  "q": "De 100 niños de un año en Pakistán, ¿cuántos están vacunados contra el sarampión?",
  "sentence": "Así que unos 14 de cada 100 empiezan la vida sin esa protección.",
  "stamp": "niños de un año en Pakistán están vacunados contra el sarampión"
 },
 "home-electricity-mmr": {
  "q": "De 100 personas en Myanmar, ¿cuántas tienen electricidad en casa?",
  "sentence": "Así que unas 20 de cada 100 todavía viven sin ella.",
  "stamp": "personas en Myanmar tienen electricidad en casa"
 },
 "people-parliament-nzl": {
  "q": "De 100 parlamentarios en Nueva Zelanda, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 54 de cada 100 escaños en su parlamento.",
  "stamp": "parlamentarios de Nueva Zelanda son mujeres"
 },
 "home-city-egy": {
  "q": "De 100 personas en Egipto, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 57 viven en el campo.",
  "stamp": "personas en Egipto viven en una ciudad, grande o pequeña"
 },
 "people-65-ind": {
  "q": "De 100 personas en India, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 93 tienen menos de 65 años.",
  "stamp": "personas en India tienen 65 años o más"
 },
 "work-farming-ken": {
  "q": "De 100 personas que trabajan en Kenia, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores de Kenia se dedican a la agricultura"
 },
 "school-read-pak": {
  "q": "De 100 adultos en Pakistán, ¿cuántos saben leer y escribir?",
  "sentence": "Aquí, adultos son todas las personas de 15 años o más.",
  "stamp": "adultos en Pakistán saben leer y escribir"
 },
 "home-internet-vnm": {
  "q": "De 100 personas en Vietnam, ¿cuántas usan internet?",
  "sentence": "Las otras 16 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Vietnam usan internet"
 },
 "money-account-nga": {
  "q": "De 100 adultos en Nigeria, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Nigeria tienen una cuenta en un banco o de dinero móvil"
 },
 "home-water-mex": {
  "q": "De 100 personas en México, ¿cuántas tienen agua potable segura en casa?",
  "sentence": "Segura quiere decir que llega a casa, que está cuando se necesita y que no está contaminada.",
  "stamp": "personas en México tienen agua potable segura en casa"
 },
 "people-children-chn": {
  "q": "De 100 personas en China, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en China son niños menores de 15 años"
 },
 "home-cooking-mmr": {
  "q": "De 100 personas en Myanmar, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 46 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en Myanmar cocinan con combustibles limpios"
 },
 "people-parliament-esp": {
  "q": "De 100 parlamentarios en España, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 56 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de España son mujeres"
 },
 "home-toilet-nga": {
  "q": "De 100 personas en Nigeria, ¿cuántas tienen un baño seguro en casa?",
  "sentence": "Un baño seguro no se comparte con otros hogares, y sus desechos se eliminan o se tratan de forma segura.",
  "stamp": "personas en Nigeria tienen un baño seguro en casa"
 },
 "work-farming-pak": {
  "q": "De 100 personas que trabajan en Pakistán, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores de Pakistán se dedican a la agricultura"
 },
 "home-city-chn": {
  "q": "De 100 personas en China, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 34 viven en el campo.",
  "stamp": "personas en China viven en una ciudad, grande o pequeña"
 },
 "people-65-deu": {
  "q": "De 100 personas en Alemania, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 76 tienen menos de 65 años.",
  "stamp": "personas en Alemania tienen 65 años o más"
 },
 "home-electricity-hti": {
  "q": "De 100 personas en Haití, ¿cuántas tienen electricidad en casa?",
  "sentence": "Así que unas 46 de cada 100 todavía viven sin ella.",
  "stamp": "personas en Haití tienen electricidad en casa"
 },
 "money-account-mex": {
  "q": "De 100 adultos en México, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en México tienen una cuenta en un banco o de dinero móvil"
 },
 "home-internet-nga": {
  "q": "De 100 personas en Nigeria, ¿cuántas usan internet?",
  "sentence": "Las otras 59 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Nigeria usan internet"
 },
 "health-measles-eth": {
  "q": "De 100 niños de un año en Etiopía, ¿cuántos están vacunados contra el sarampión?",
  "sentence": "Así que unos 28 de cada 100 empiezan la vida sin esa protección.",
  "stamp": "niños de un año en Etiopía están vacunados contra el sarampión"
 },
 "people-parliament-zaf": {
  "q": "De 100 parlamentarios en Sudáfrica, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 55 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de Sudáfrica son mujeres"
 },
 "home-cooking-idn": {
  "q": "De 100 personas en Indonesia, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 9 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en Indonesia cocinan con combustibles limpios"
 },
 "people-children-pak": {
  "q": "De 100 personas en Pakistán, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Pakistán son niños menores de 15 años"
 },
 "home-city-deu": {
  "q": "De 100 personas en Alemania, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 18 viven en el campo.",
  "stamp": "personas en Alemania viven en una ciudad, grande o pequeña"
 },
 "people-65-kor": {
  "q": "De 100 personas en Corea del Sur, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 80 tienen menos de 65 años.",
  "stamp": "personas en Corea del Sur tienen 65 años o más"
 },
 "home-water-nga": {
  "q": "De 100 personas en Nigeria, ¿cuántas tienen agua potable segura en casa?",
  "sentence": "Segura quiere decir que llega a casa, que está cuando se necesita y que no está contaminada.",
  "stamp": "personas en Nigeria tienen agua potable segura en casa"
 },
 "work-farming-ind": {
  "q": "De 100 personas que trabajan en India, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores de India se dedican a la agricultura"
 },
 "home-electricity-moz": {
  "q": "De 100 personas en Mozambique, ¿cuántas tienen electricidad en casa?",
  "sentence": "Así que unas 63 de cada 100 todavía viven sin ella.",
  "stamp": "personas en Mozambique tienen electricidad en casa"
 },
 "money-account-vnm": {
  "q": "De 100 adultos en Vietnam, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Vietnam tienen una cuenta en un banco o de dinero móvil"
 },
 "home-internet-pak": {
  "q": "De 100 personas en Pakistán, ¿cuántas usan internet?",
  "sentence": "Las otras 43 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Pakistán usan internet"
 },
 "work-women-ind": {
  "q": "De 100 personas de la fuerza laboral de India, ¿cuántas son mujeres?",
  "sentence": "La fuerza laboral incluye a todas las personas que tienen un empleo o lo buscan.",
  "stamp": "personas de la fuerza laboral de India son mujeres"
 },
 "people-parliament-swe": {
  "q": "De 100 parlamentarios en Suecia, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 55 de cada 100 escaños en su parlamento.",
  "stamp": "parlamentarios de Suecia son mujeres"
 },
 "school-read-egy": {
  "q": "De 100 adultos en Egipto, ¿cuántos saben leer y escribir?",
  "sentence": "Aquí, adultos son todas las personas de 15 años o más.",
  "stamp": "adultos en Egipto saben leer y escribir"
 },
 "home-city-eth": {
  "q": "De 100 personas en Etiopía, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 76 viven en el campo.",
  "stamp": "personas en Etiopía viven en una ciudad, grande o pequeña"
 },
 "people-65-gbr": {
  "q": "De 100 personas en el Reino Unido, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 80 tienen menos de 65 años.",
  "stamp": "personas en el Reino Unido tienen 65 años o más"
 },
 "home-cooking-pak": {
  "q": "De 100 personas en Pakistán, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 45 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en Pakistán cocinan con combustibles limpios"
 },
 "people-children-nga": {
  "q": "De 100 personas en Nigeria, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Nigeria son niños menores de 15 años"
 },
 "home-toilet-ind": {
  "q": "De 100 personas en India, ¿cuántas tienen un baño seguro en casa?",
  "sentence": "Un baño seguro no se comparte con otros hogares, y sus desechos se eliminan o se tratan de forma segura.",
  "stamp": "personas en India tienen un baño seguro en casa"
 },
 "money-account-bgd": {
  "q": "De 100 adultos en Bangladés, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Bangladés tienen una cuenta en un banco o de dinero móvil"
 },
 "home-electricity-tza": {
  "q": "De 100 personas en Tanzania, ¿cuántas tienen electricidad en casa?",
  "sentence": "Así que unas 48 de cada 100 todavía viven sin ella.",
  "stamp": "personas en Tanzania tienen electricidad en casa"
 },
 "work-farming-egy": {
  "q": "De 100 personas que trabajan en Egipto, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores de Egipto se dedican a la agricultura"
 },
 "home-internet-eth": {
  "q": "De 100 personas en Etiopía, ¿cuántas usan internet?",
  "sentence": "Las otras 78 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Etiopía usan internet"
 },
 "people-parliament-mex": {
  "q": "De 100 parlamentarios en México, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 50 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de México son mujeres"
 },
 "health-measles-nga": {
  "q": "De 100 niños de un año en Nigeria, ¿cuántos están vacunados contra el sarampión?",
  "sentence": "Así que unos 43 de cada 100 empiezan la vida sin esa protección.",
  "stamp": "niños de un año en Nigeria están vacunados contra el sarampión"
 },
 "home-city-ind": {
  "q": "De 100 personas en India, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 64 viven en el campo.",
  "stamp": "personas en India viven en una ciudad, grande o pequeña"
 },
 "people-65-fra": {
  "q": "De 100 personas en Francia, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 77 tienen menos de 65 años.",
  "stamp": "personas en Francia tienen 65 años o más"
 },
 "home-water-bra": {
  "q": "De 100 personas en Brasil, ¿cuántas tienen agua potable segura en casa?",
  "sentence": "Segura quiere decir que llega a casa, que está cuando se necesita y que no está contaminada.",
  "stamp": "personas en Brasil tienen agua potable segura en casa"
 },
 "money-account-idn": {
  "q": "De 100 adultos en Indonesia, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Indonesia tienen una cuenta en un banco o de dinero móvil"
 },
 "home-cooking-eth": {
  "q": "De 100 personas en Etiopía, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 93 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en Etiopía cocinan con combustibles limpios"
 },
 "people-children-jpn": {
  "q": "De 100 personas en Japón, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Japón son niños menores de 15 años"
 },
 "work-farming-bgd": {
  "q": "De 100 personas que trabajan en Bangladés, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores de Bangladés se dedican a la agricultura"
 },
 "home-electricity-ken": {
  "q": "De 100 personas en Kenia, ¿cuántas tienen electricidad en casa?",
  "sentence": "Así que unas 23 de cada 100 todavía viven sin ella.",
  "stamp": "personas en Kenia tienen electricidad en casa"
 },
 "people-parliament-rwa": {
  "q": "De 100 parlamentarios en Ruanda, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 36 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de Ruanda son mujeres"
 },
 "home-city-pak": {
  "q": "De 100 personas en Pakistán, ¿cuántas viven en una ciudad, grande o pequeña?",
  "sentence": "Las otras 60 viven en el campo.",
  "stamp": "personas en Pakistán viven en una ciudad, grande o pequeña"
 },
 "people-65-ita": {
  "q": "De 100 personas en Italia, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 75 tienen menos de 65 años.",
  "stamp": "personas en Italia tienen 65 años o más"
 },
 "home-internet-ken": {
  "q": "De 100 personas en Kenia, ¿cuántas usan internet?",
  "sentence": "Las otras 65 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Kenia usan internet"
 },
 "health-diabetes-pak": {
  "q": "De 100 adultos en Pakistán, ¿cuántos tienen diabetes?",
  "sentence": "En todo el mundo son unos 11 de cada 100.",
  "stamp": "adultos en Pakistán tienen diabetes"
 },
 "school-degree-tur": {
  "q": "De 100 personas en Turquía de 25 años o más, ¿cuántas tienen un título universitario?",
  "sentence": "Así que unas 76 de cada 100 no lo tienen.",
  "stamp": "personas en Turquía de 25 años o más tienen un título universitario"
 },
 "live-over-100-million": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país con más de 100 millones de habitantes?",
  "sentence": "Solo hay 16 países así.",
  "stamp": "viven en un país con más de 100 millones de habitantes"
 },
 "work-women-active-ita": {
  "q": "De 100 mujeres en Italia, ¿cuántas tienen un empleo o lo buscan?",
  "sentence": "Mujeres de 15 años o más. En todo el mundo son unas 49 de cada 100.",
  "stamp": "mujeres en Italia tienen un empleo o lo buscan"
 },
 "home-big-city-usa": {
  "q": "De 100 personas en Estados Unidos, ¿cuántas viven en una ciudad de más de un millón de habitantes?",
  "sentence": "Se cuentan también los pueblos de alrededor de la ciudad.",
  "stamp": "personas en Estados Unidos viven en una ciudad de más de un millón"
 },
 "teach-primary-ind": {
  "q": "De 100 maestros de primaria en India, ¿cuántos son mujeres?",
  "sentence": "Así que unos 41 son hombres.",
  "stamp": "maestros de primaria en India son mujeres"
 },
 "people-65-tha": {
  "q": "De 100 personas en Tailandia, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 84 tienen menos de 65 años.",
  "stamp": "personas en Tailandia tienen 65 años o más"
 },
 "youth-neither-deu": {
  "q": "De 100 jóvenes en Alemania, ¿cuántos no estudian, no trabajan ni toman un curso de capacitación?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años.",
  "stamp": "jóvenes en Alemania no estudian, no trabajan ni se capacitan"
 },
 "work-industry-vnm": {
  "q": "De 100 personas que trabajan en Vietnam, ¿cuántas trabajan en la industria, como fábricas y construcción?",
  "sentence": "La industria incluye la minería, las fábricas, la construcción y el suministro de energía y agua.",
  "stamp": "trabajadores en Vietnam trabajan en la industria"
 },
 "home-soap": {
  "q": "De 100 personas en el mundo, ¿cuántas tienen en casa agua y jabón para lavarse las manos?",
  "sentence": "Así que unas 22 de cada 100 no los tienen.",
  "stamp": "personas en el mundo tienen agua y jabón en casa"
 },
 "health-tobacco-men-ind": {
  "q": "De 100 hombres en India, ¿cuántos consumen tabaco?",
  "sentence": "En todo el mundo son unos 33 de cada 100.",
  "stamp": "hombres en India consumen tabaco"
 },
 "people-ministers-zaf": {
  "q": "De 100 ministros de gobierno en Sudáfrica, ¿cuántos son mujeres?",
  "sentence": "Dato de 2025. En todo el mundo son unos 22 de cada 100.",
  "stamp": "ministros de Sudáfrica son mujeres"
 },
 "work-boss-ita": {
  "q": "De 100 empresas en Italia, ¿cuántas tienen a una mujer como jefa principal?",
  "sentence": "Son empresas con al menos cinco trabajadores. En todo el mundo son unas 20 de cada 100.",
  "stamp": "empresas en Italia tienen a una mujer como jefa principal"
 },
 "work-short-week-nld": {
  "q": "De 100 personas que trabajan en los Países Bajos, ¿cuántas trabajan menos de 35 horas a la semana?",
  "sentence": "Las otras 38 trabajan 35 horas o más.",
  "stamp": "trabajadores en los Países Bajos trabajan menos de 35 horas a la semana"
 },
 "work-women-active-irn": {
  "q": "De 100 mujeres en Irán, ¿cuántas tienen un empleo o lo buscan?",
  "sentence": "Mujeres de 15 años o más. En todo el mundo son unas 49 de cada 100.",
  "stamp": "mujeres en Irán tienen un empleo o lo buscan"
 },
 "people-children-cod": {
  "q": "De 100 personas en la República Democrática del Congo, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en la República Democrática del Congo son niños menores de 15 años"
 },
 "teach-university-gha": {
  "q": "De 100 profesores universitarios en Ghana, ¿cuántos son mujeres?",
  "sentence": "Así que unos 75 son hombres.",
  "stamp": "profesores universitarios en Ghana son mujeres"
 },
 "people-65-mex": {
  "q": "De 100 personas en México, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 91 tienen menos de 65 años.",
  "stamp": "personas en México tienen 65 años o más"
 },
 "home-city-pol": {
  "q": "De 100 personas en Polonia, ¿cuántas viven en un pueblo o una ciudad?",
  "sentence": "Las otras 40 viven en el campo.",
  "stamp": "personas en Polonia viven en un pueblo o una ciudad"
 },
 "people-parliament-tur": {
  "q": "De 100 parlamentarios en Turquía, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 80 de cada 100 escaños en su parlamento.",
  "stamp": "parlamentarios de Turquía son mujeres"
 },
 "teach-secondary-mex": {
  "q": "De 100 profesores de secundaria en México, ¿cuántos son mujeres?",
  "sentence": "Así que unos 46 son hombres.",
  "stamp": "profesores de secundaria en México son mujeres"
 },
 "work-women-usa": {
  "q": "De 100 personas de la fuerza laboral de Estados Unidos, ¿cuántas son mujeres?",
  "sentence": "La fuerza laboral incluye a todas las personas que tienen un empleo o lo buscan.",
  "stamp": "personas de la fuerza laboral de Estados Unidos son mujeres"
 },
 "people-born-abroad-sau": {
  "q": "De 100 personas en Arabia Saudita, ¿cuántas nacieron en otro país?",
  "sentence": "En todo el mundo son solo unas 4 de cada 100.",
  "stamp": "personas en Arabia Saudita nacieron en otro país"
 },
 "home-largest-city-bra": {
  "q": "De 100 personas que viven en pueblos y ciudades de Brasil, ¿cuántas viven en São Paulo?",
  "sentence": "Se cuentan también los pueblos de alrededor de São Paulo.",
  "stamp": "habitantes de ciudades de Brasil viven en São Paulo"
 },
 "teach-primary": {
  "q": "De 100 maestros de primaria en el mundo, ¿cuántos son mujeres?",
  "sentence": "Así que unos 30 son hombres.",
  "stamp": "maestros de primaria en el mundo son mujeres"
 },
 "money-account-ita": {
  "q": "De 100 adultos en Italia, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Italia tienen una cuenta en un banco o de dinero móvil"
 },
 "work-self-usa": {
  "q": "De 100 personas que trabajan en Estados Unidos, ¿cuántas trabajan por cuenta propia?",
  "sentence": "Eso incluye a quienes ayudan en un negocio o una granja de la familia sin cobrar un sueldo.",
  "stamp": "trabajadores en Estados Unidos trabajan por cuenta propia"
 },
 "health-tobacco-men-chn": {
  "q": "De 100 hombres en China, ¿cuántos consumen tabaco?",
  "sentence": "En todo el mundo son unos 33 de cada 100.",
  "stamp": "hombres en China consumen tabaco"
 },
 "people-ministers-mex": {
  "q": "De 100 ministros de gobierno en México, ¿cuántos son mujeres?",
  "sentence": "Dato de 2025. En todo el mundo son unos 22 de cada 100.",
  "stamp": "ministros de gobierno en México son mujeres"
 },
 "live-south-of-sahara": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en África al sur del Sahara?",
  "sentence": "Allí, Nigeria es el país con más habitantes.",
  "stamp": "viven en África al sur del Sahara"
 },
 "people-children-kor": {
  "q": "De 100 personas en Corea del Sur, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Corea del Sur son niños menores de 15 años"
 },
 "work-women-tur": {
  "q": "De 100 personas de la fuerza laboral de Turquía, ¿cuántas son mujeres?",
  "sentence": "La fuerza laboral incluye a todas las personas que tienen un empleo o lo buscan.",
  "stamp": "personas de la fuerza laboral de Turquía son mujeres"
 },
 "work-boss-deu": {
  "q": "De 100 empresas en Alemania, ¿cuántas tienen a una mujer como jefa principal?",
  "sentence": "Son empresas con al menos cinco trabajadores. En todo el mundo son unas 20 de cada 100.",
  "stamp": "empresas en Alemania tienen a una mujer como jefa principal"
 },
 "teach-primary-ita": {
  "q": "De 100 maestros de primaria en Italia, ¿cuántos son mujeres?",
  "sentence": "Así que unos 6 son hombres.",
  "stamp": "maestros de primaria en Italia son mujeres"
 },
 "home-cooking-lka": {
  "q": "De 100 personas en Sri Lanka, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 69 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en Sri Lanka cocinan con combustibles limpios"
 },
 "home-largest-city-fra": {
  "q": "De 100 personas que viven en pueblos y ciudades de Francia, ¿cuántas viven en París?",
  "sentence": "Se cuentan también los pueblos de alrededor de París.",
  "stamp": "habitantes de ciudades de Francia viven en París"
 },
 "babies-china": {
  "q": "De 100 bebés que nacen en el mundo, ¿cuántos nacen en China?",
  "sentence": "Allí viven unas 17 de cada 100 personas.",
  "stamp": "bebés nacen en China"
 },
 "work-services-chn": {
  "q": "De 100 personas que trabajan en China, ¿cuántas trabajan en servicios, como tiendas, escuelas y oficinas?",
  "sentence": "Los servicios incluyen el comercio, el transporte, los hoteles, la enseñanza, la atención de la salud y el trabajo de oficina.",
  "stamp": "trabajadores en China trabajan en servicios"
 },
 "money-830-ind": {
  "q": "De 100 personas en India, ¿cuántas viven con menos de 8.30 dólares al día?",
  "sentence": "Los dólares están ajustados a lo que se puede comprar con el dinero allí.",
  "stamp": "personas en India viven con menos de 8.30 dólares al día"
 },
 "home-soap-nga": {
  "q": "De 100 personas en Nigeria, ¿cuántas tienen en casa agua y jabón para lavarse las manos?",
  "sentence": "Así que unas 69 de cada 100 no los tienen.",
  "stamp": "personas en Nigeria tienen agua y jabón en casa"
 },
 "long-girls-jpn": {
  "q": "De 100 niñas que nacen hoy en Japón, ¿cuántas llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy. En todo el mundo son unas 83 de cada 100.",
  "stamp": "niñas nacidas en Japón llegarán a los 65 años"
 },
 "long-boys-rus": {
  "q": "De 100 bebés varones que nacen hoy en Rusia, ¿cuántos llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy. En todo el mundo son unos 74 de cada 100.",
  "stamp": "bebés varones nacidos en Rusia llegarán a los 65 años"
 },
 "work-self-ind": {
  "q": "De 100 personas que trabajan en India, ¿cuántas trabajan por cuenta propia?",
  "sentence": "Eso incluye a quienes ayudan en un negocio o una granja de la familia sin cobrar un sueldo.",
  "stamp": "trabajadores en India trabajan por cuenta propia"
 },
 "live-monarchy": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país con un rey, una reina u otro monarca?",
  "sentence": "Japón tiene un emperador, y Canadá tiene el mismo rey que el Reino Unido.",
  "stamp": "viven en un país con un monarca"
 },
 "work-short-week-gbr": {
  "q": "De 100 personas que trabajan en el Reino Unido, ¿cuántas trabajan menos de 35 horas a la semana?",
  "sentence": "Las otras 58 trabajan 35 horas o más.",
  "stamp": "trabajadores en el Reino Unido trabajan menos de 35 horas a la semana"
 },
 "health-tobacco-women": {
  "q": "De 100 mujeres en el mundo, ¿cuántas consumen tabaco?",
  "sentence": "Cuentan los cigarrillos, las pipas de agua y el tabaco para mascar.",
  "stamp": "mujeres en el mundo consumen tabaco"
 },
 "home-largest-city-jpn": {
  "q": "De 100 personas que viven en pueblos y ciudades de Japón, ¿cuántas viven en Tokio?",
  "sentence": "Se cuentan también los pueblos de alrededor de Tokio.",
  "stamp": "habitantes de ciudades de Japón viven en Tokio"
 },
 "teach-primary-tur": {
  "q": "De 100 maestros de primaria en Turquía, ¿cuántos son mujeres?",
  "sentence": "Así que unos 34 son hombres.",
  "stamp": "maestros de primaria en Turquía son mujeres"
 },
 "home-city-lka": {
  "q": "De 100 personas en Sri Lanka, ¿cuántas viven en un pueblo o una ciudad?",
  "sentence": "Las otras 80 viven en el campo.",
  "stamp": "personas en Sri Lanka viven en un pueblo o una ciudad"
 },
 "school-degree-irl": {
  "q": "De 100 personas en Irlanda de 25 años o más, ¿cuántas tienen un título universitario?",
  "sentence": "Así que unas 58 de cada 100 no lo tienen.",
  "stamp": "personas en Irlanda de 25 años o más tienen un título universitario"
 },
 "people-born-abroad-sgp": {
  "q": "De 100 personas en Singapur, ¿cuántas nacieron en otro país?",
  "sentence": "En todo el mundo son solo unas 4 de cada 100.",
  "stamp": "personas en Singapur nacieron en otro país"
 },
 "long-boys": {
  "q": "De 100 bebés varones que nacen hoy en el mundo, ¿cuántos llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy a cada edad.",
  "stamp": "bebés varones nacidos en el mundo llegarán a los 65 años"
 },
 "work-women-active-isl": {
  "q": "De 100 mujeres en Islandia, ¿cuántas tienen un empleo o lo buscan?",
  "sentence": "Mujeres de 15 años o más. En todo el mundo son unas 49 de cada 100.",
  "stamp": "mujeres en Islandia tienen un empleo o lo buscan"
 },
 "work-industry-tur": {
  "q": "De 100 personas que trabajan en Turquía, ¿cuántas trabajan en la industria, como fábricas y construcción?",
  "sentence": "La industria incluye la minería, las fábricas, la construcción y el suministro de energía y agua.",
  "stamp": "trabajadores en Turquía trabajan en la industria"
 },
 "people-65-egy": {
  "q": "De 100 personas en Egipto, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 95 tienen menos de 65 años.",
  "stamp": "personas en Egipto tienen 65 años o más"
 },
 "health-food-per": {
  "q": "De 100 personas en Perú, ¿cuántas no siempre tienen asegurada suficiente comida buena?",
  "sentence": "En algún momento del año no les alcanzó el dinero para eso.",
  "stamp": "personas en Perú no siempre tienen asegurada suficiente comida buena"
 },
 "work-managers-phl": {
  "q": "De 100 gerentes en Filipinas, ¿cuántos son mujeres?",
  "sentence": "Son jefes de nivel medio y alto.",
  "stamp": "gerentes en Filipinas son mujeres"
 },
 "work-short-week-usa": {
  "q": "De 100 personas que trabajan en Estados Unidos, ¿cuántas trabajan menos de 35 horas a la semana?",
  "sentence": "Las otras 73 trabajan 35 horas o más.",
  "stamp": "trabajadores en Estados Unidos trabajan menos de 35 horas a la semana"
 },
 "teach-primary-chn": {
  "q": "De 100 maestros de primaria en China, ¿cuántos son mujeres?",
  "sentence": "Así que unos 25 son hombres.",
  "stamp": "maestros de primaria en China son mujeres"
 },
 "people-children-tur": {
  "q": "De 100 personas en Turquía, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Turquía son niños menores de 15 años"
 },
 "live-three-biggest": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en India, China o Estados Unidos?",
  "sentence": "Son los tres países con más habitantes.",
  "stamp": "viven en India, China o Estados Unidos"
 },
 "work-industry-gbr": {
  "q": "De 100 personas que trabajan en el Reino Unido, ¿cuántas trabajan en la industria, como fábricas y construcción?",
  "sentence": "La industria incluye la minería, las fábricas, la construcción y el suministro de energía y agua.",
  "stamp": "trabajadores en el Reino Unido trabajan en la industria"
 },
 "home-largest-city-tur": {
  "q": "De 100 personas que viven en pueblos y ciudades de Turquía, ¿cuántas viven en Estambul?",
  "sentence": "Se cuentan también los pueblos de alrededor de Estambul.",
  "stamp": "habitantes de ciudades de Turquía viven en Estambul"
 },
 "people-born-abroad-qat": {
  "q": "De 100 personas en Catar, ¿cuántas nacieron en otro país?",
  "sentence": "En todo el mundo son solo unas 4 de cada 100.",
  "stamp": "personas en Catar nacieron en otro país"
 },
 "work-youth-jobless-swe": {
  "q": "De 100 jóvenes en Suecia que quieren trabajar, ¿cuántos no tienen empleo?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años. En todo el mundo son unos 13 de cada 100.",
  "stamp": "jóvenes en Suecia que quieren trabajar no tienen empleo"
 },
 "children-africa": {
  "q": "De 100 niños menores de 15 años en el mundo, ¿cuántos viven en África?",
  "sentence": "Y eso que allí viven solo unas 19 de cada 100 personas.",
  "stamp": "niños menores de 15 años viven en África"
 },
 "health-tobacco-men-bra": {
  "q": "De 100 hombres en Brasil, ¿cuántos consumen tabaco?",
  "sentence": "En todo el mundo son unos 33 de cada 100.",
  "stamp": "hombres en Brasil consumen tabaco"
 },
 "long-boys-tur": {
  "q": "De 100 bebés varones que nacen hoy en Turquía, ¿cuántos llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy. En todo el mundo son unos 74 de cada 100.",
  "stamp": "bebés varones nacidos en Turquía llegarán a los 65 años"
 },
 "work-self-ita": {
  "q": "De 100 personas que trabajan en Italia, ¿cuántas trabajan por cuenta propia?",
  "sentence": "Eso incluye a quienes ayudan en un negocio o una granja de la familia sin cobrar un sueldo.",
  "stamp": "trabajadores en Italia trabajan por cuenta propia"
 },
 "home-big-city": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en una ciudad de más de un millón de habitantes?",
  "sentence": "Se cuentan también los pueblos de alrededor de la ciudad.",
  "stamp": "personas en el mundo viven en una ciudad de más de un millón"
 },
 "school-finished-ita": {
  "q": "De 100 personas en Italia de 25 años o más, ¿cuántas terminaron el bachillerato?",
  "sentence": "Es la escuela hasta más o menos los 18 años.",
  "stamp": "personas en Italia de 25 años o más terminaron el bachillerato"
 },
 "school-degree-fra": {
  "q": "De 100 personas en Francia de 25 años o más, ¿cuántas tienen un título universitario?",
  "sentence": "Así que unas 75 de cada 100 no lo tienen.",
  "stamp": "personas en Francia de 25 años o más tienen un título universitario"
 },
 "death-illness-nga": {
  "q": "De 100 muertes en Nigeria, ¿cuántas son por enfermedades que no se contagian, como las del corazón?",
  "sentence": "En todo el mundo son unas 74 de cada 100.",
  "stamp": "muertes en Nigeria son por enfermedades que no se contagian"
 },
 "live-latin-america": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en América Latina o el Caribe?",
  "sentence": "Allí el país con más habitantes es Brasil, y después México.",
  "stamp": "viven en América Latina o el Caribe"
 },
 "money-830-col": {
  "q": "De 100 personas en Colombia, ¿cuántas viven con menos de 8.30 dólares al día?",
  "sentence": "Los dólares están ajustados a lo que se puede comprar con el dinero allí.",
  "stamp": "personas en Colombia viven con menos de 8.30 dólares al día"
 },
 "health-tobacco-men-tur": {
  "q": "De 100 hombres en Turquía, ¿cuántos consumen tabaco?",
  "sentence": "En todo el mundo son unos 33 de cada 100.",
  "stamp": "hombres en Turquía consumen tabaco"
 },
 "people-born-abroad-usa": {
  "q": "De 100 personas en Estados Unidos, ¿cuántas nacieron en otro país?",
  "sentence": "En todo el mundo son solo unas 4 de cada 100.",
  "stamp": "personas en Estados Unidos nacieron en otro país"
 },
 "old-china": {
  "q": "De 100 personas de 65 años o más en el mundo, ¿cuántas viven en China?",
  "sentence": "Contando todas las edades, allí viven unas 17 de cada 100 personas.",
  "stamp": "personas de 65 años o más viven en China"
 },
 "teach-primary-sen": {
  "q": "De 100 maestros de primaria en Senegal, ¿cuántos son mujeres?",
  "sentence": "Así que unos 64 son hombres.",
  "stamp": "maestros de primaria en Senegal son mujeres"
 },
 "people-ministers-fin": {
  "q": "De 100 ministros de gobierno en Finlandia, ¿cuántos son mujeres?",
  "sentence": "Dato de 2025. En todo el mundo son unos 22 de cada 100.",
  "stamp": "ministros de Finlandia son mujeres"
 },
 "live-spanish": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país donde el español es idioma oficial?",
  "sentence": "De esos países, México es el que más habitantes tiene.",
  "stamp": "viven donde el español es idioma oficial"
 },
 "work-women-active-tur": {
  "q": "De 100 mujeres en Turquía, ¿cuántas tienen un empleo o lo buscan?",
  "sentence": "Mujeres de 15 años o más. En todo el mundo son unas 49 de cada 100.",
  "stamp": "mujeres en Turquía tienen un empleo o lo buscan"
 },
 "money-account-phl": {
  "q": "De 100 adultos en Filipinas, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Filipinas tienen una cuenta en un banco o de dinero móvil"
 },
 "work-youth-jobless": {
  "q": "De 100 jóvenes en el mundo que quieren trabajar, ¿cuántos no tienen empleo?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años.",
  "stamp": "jóvenes en el mundo que quieren trabajar no tienen empleo"
 },
 "school-degree-bra": {
  "q": "De 100 personas en Brasil de 25 años o más, ¿cuántas tienen un título universitario?",
  "sentence": "Así que unas 83 de cada 100 no lo tienen.",
  "stamp": "personas en Brasil de 25 años o más tienen un título universitario"
 },
 "internet-china": {
  "q": "De 100 personas en el mundo que usan internet, ¿cuántas viven en China?",
  "sentence": "Ningún país tiene más usuarios de internet.",
  "stamp": "usuarios de internet viven en China"
 },
 "school-finished-usa": {
  "q": "De 100 personas en Estados Unidos de 25 años o más, ¿cuántas terminaron el bachillerato?",
  "sentence": "Es la escuela hasta más o menos los 18 años.",
  "stamp": "personas en Estados Unidos de 25 años o más terminaron el bachillerato"
 },
 "long-girls-nga": {
  "q": "De 100 niñas que nacen hoy en Nigeria, ¿cuántas llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy. En todo el mundo son unas 83 de cada 100.",
  "stamp": "niñas nacidas en Nigeria llegarán a los 65 años"
 },
 "dark-south-of-sahara": {
  "q": "De 100 personas en el mundo sin electricidad en casa, ¿cuántas viven en África al sur del Sahara?",
  "sentence": "Y eso que allí viven solo unas 16 de cada 100 personas.",
  "stamp": "personas sin electricidad viven en África al sur del Sahara"
 },
 "home-largest-city-per": {
  "q": "De 100 personas que viven en pueblos y ciudades de Perú, ¿cuántas viven en Lima?",
  "sentence": "Se cuentan también los pueblos de alrededor de Lima.",
  "stamp": "habitantes de ciudades de Perú viven en Lima"
 },
 "school-read-eth": {
  "q": "De 100 adultos en Etiopía, ¿cuántos saben leer y escribir?",
  "sentence": "Aquí, adultos son todas las personas de 15 años o más.",
  "stamp": "adultos en Etiopía saben leer y escribir"
 },
 "people-born-abroad-aus": {
  "q": "De 100 personas en Australia, ¿cuántas nacieron en otro país?",
  "sentence": "En todo el mundo son solo unas 4 de cada 100.",
  "stamp": "personas en Australia nacieron en otro país"
 },
 "work-managers-jpn": {
  "q": "De 100 gerentes en Japón, ¿cuántos son mujeres?",
  "sentence": "Son jefes de nivel medio y alto.",
  "stamp": "gerentes en Japón son mujeres"
 },
 "people-ministers-tur": {
  "q": "De 100 ministros de gobierno en Turquía, ¿cuántos son mujeres?",
  "sentence": "Dato de 2025. En todo el mundo son unos 22 de cada 100.",
  "stamp": "ministros de Turquía son mujeres"
 },
 "youth-neither-bra": {
  "q": "De 100 jóvenes en Brasil, ¿cuántos no estudian, no trabajan ni toman un curso de capacitación?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años.",
  "stamp": "jóvenes en Brasil no estudian, no trabajan ni se capacitan"
 },
 "home-internet-tur": {
  "q": "De 100 personas en Turquía, ¿cuántas usan internet?",
  "sentence": "Las otras 10 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Turquía usan internet"
 },
 "money-830-bra": {
  "q": "De 100 personas en Brasil, ¿cuántas viven con menos de 8.30 dólares al día?",
  "sentence": "Los dólares están ajustados a lo que se puede comprar con el dinero allí.",
  "stamp": "personas en Brasil viven con menos de 8.30 dólares al día"
 },
 "long-boys-usa": {
  "q": "De 100 bebés varones que nacen hoy en Estados Unidos, ¿cuántos llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy. En todo el mundo son unos 74 de cada 100.",
  "stamp": "bebés varones nacidos en Estados Unidos llegarán a los 65 años"
 },
 "work-services-ind": {
  "q": "De 100 personas que trabajan en India, ¿cuántas trabajan en servicios, como tiendas, escuelas y oficinas?",
  "sentence": "Los servicios incluyen el comercio, el transporte, los hoteles, la enseñanza, la atención de la salud y el trabajo de oficina.",
  "stamp": "trabajadores en India trabajan en servicios"
 },
 "work-farming-tha": {
  "q": "De 100 personas que trabajan en Tailandia, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores en Tailandia trabajan en la agricultura"
 },
 "work-managers-ita": {
  "q": "De 100 gerentes en Italia, ¿cuántos son mujeres?",
  "sentence": "Son jefes de nivel medio y alto.",
  "stamp": "gerentes en Italia son mujeres"
 },
 "work-short-week-deu": {
  "q": "De 100 personas que trabajan en Alemania, ¿cuántas trabajan menos de 35 horas a la semana?",
  "sentence": "Las otras 56 trabajan 35 horas o más.",
  "stamp": "trabajadores en Alemania trabajan menos de 35 horas a la semana"
 },
 "home-city-usa": {
  "q": "De 100 personas en Estados Unidos, ¿cuántas viven en un pueblo o una ciudad?",
  "sentence": "Las otras 20 viven en el campo.",
  "stamp": "personas en Estados Unidos viven en un pueblo o una ciudad"
 },
 "people-children-fra": {
  "q": "De 100 personas en Francia, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Francia son niños menores de 15 años"
 },
 "work-youth-jobless-zaf": {
  "q": "De 100 jóvenes en Sudáfrica que quieren trabajar, ¿cuántos no tienen empleo?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años. En todo el mundo son unos 13 de cada 100.",
  "stamp": "jóvenes en Sudáfrica que quieren trabajar no tienen empleo"
 },
 "poor-south-of-sahara": {
  "q": "De 100 personas en el mundo que viven con menos de 3 dólares al día, ¿cuántas viven en África al sur del Sahara?",
  "sentence": "Los dólares están ajustados a lo que se puede comprar con el dinero en cada país.",
  "stamp": "personas con menos de 3 dólares al día viven en África al sur del Sahara"
 },
 "teach-university-gbr": {
  "q": "De 100 profesores universitarios en el Reino Unido, ¿cuántos son mujeres?",
  "sentence": "Así que unos 52 son hombres.",
  "stamp": "profesores universitarios en el Reino Unido son mujeres"
 },
 "school-finished-tur": {
  "q": "De 100 personas en Turquía de 25 años o más, ¿cuántas terminaron el bachillerato?",
  "sentence": "Es la escuela hasta más o menos los 18 años.",
  "stamp": "personas en Turquía de 25 años o más terminaron el bachillerato"
 },
 "home-big-city-ind": {
  "q": "De 100 personas en India, ¿cuántas viven en una ciudad de más de un millón de habitantes?",
  "sentence": "Se cuentan también los pueblos de alrededor de la ciudad.",
  "stamp": "personas en India viven en una ciudad de más de un millón"
 },
 "teach-secondary": {
  "q": "De 100 profesores de secundaria en el mundo, ¿cuántos son mujeres?",
  "sentence": "Así que unos 44 son hombres.",
  "stamp": "profesores de secundaria en el mundo son mujeres"
 },
 "countryside-india": {
  "q": "De 100 personas en el mundo que viven en el campo, ¿cuántas viven en India?",
  "sentence": "En la propia India, unas 64 de cada 100 personas viven en el campo.",
  "stamp": "personas del campo viven en India"
 },
 "home-soap-eth": {
  "q": "De 100 personas en Etiopía, ¿cuántas tienen en casa agua y jabón para lavarse las manos?",
  "sentence": "Así que unas 94 de cada 100 no los tienen.",
  "stamp": "personas en Etiopía tienen agua y jabón en casa"
 },
 "health-food-ken": {
  "q": "De 100 personas en Kenia, ¿cuántas no siempre tienen asegurada suficiente comida buena?",
  "sentence": "En algún momento del año no les alcanzó el dinero para eso.",
  "stamp": "personas en Kenia no siempre tienen asegurada suficiente comida buena"
 },
 "work-farming-tur": {
  "q": "De 100 personas que trabajan en Turquía, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores en Turquía trabajan en la agricultura"
 },
 "health-tobacco-women-fra": {
  "q": "De 100 mujeres en Francia, ¿cuántas consumen tabaco?",
  "sentence": "En todo el mundo son unas 7 de cada 100.",
  "stamp": "mujeres en Francia consumen tabaco"
 },
 "live-no-coast": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país sin salida al mar?",
  "sentence": "De esos países, Etiopía es el que más habitantes tiene.",
  "stamp": "viven en un país sin salida al mar"
 },
 "work-short-week-tur": {
  "q": "De 100 personas que trabajan en Turquía, ¿cuántas trabajan menos de 35 horas a la semana?",
  "sentence": "Las otras 76 trabajan 35 horas o más.",
  "stamp": "trabajadores en Turquía trabajan menos de 35 horas a la semana"
 },
 "home-largest-city-gbr": {
  "q": "De 100 personas que viven en pueblos y ciudades del Reino Unido, ¿cuántas viven en Londres?",
  "sentence": "Se cuentan también los pueblos de alrededor de Londres.",
  "stamp": "habitantes de ciudades del Reino Unido viven en Londres"
 },
 "home-internet-bgd": {
  "q": "De 100 personas en Bangladés, ¿cuántas usan internet?",
  "sentence": "Las otras 47 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Bangladés usan internet"
 },
 "work-managers-ind": {
  "q": "De 100 gerentes en India, ¿cuántos son mujeres?",
  "sentence": "Son jefes de nivel medio y alto.",
  "stamp": "gerentes en India son mujeres"
 },
 "health-food-usa": {
  "q": "De 100 personas en Estados Unidos, ¿cuántas no siempre tienen asegurada suficiente comida buena?",
  "sentence": "En algún momento del año no les alcanzó el dinero para eso.",
  "stamp": "personas en Estados Unidos no siempre tienen asegurada suficiente comida buena"
 },
 "home-city-ita": {
  "q": "De 100 personas en Italia, ¿cuántas viven en un pueblo o una ciudad?",
  "sentence": "Las otras 30 viven en el campo.",
  "stamp": "personas en Italia viven en un pueblo o una ciudad"
 },
 "health-diabetes-egy": {
  "q": "De 100 adultos en Egipto, ¿cuántos tienen diabetes?",
  "sentence": "En todo el mundo son unos 11 de cada 100.",
  "stamp": "adultos en Egipto tienen diabetes"
 },
 "school-finished-gbr": {
  "q": "De 100 personas en el Reino Unido de 25 años o más, ¿cuántas terminaron el bachillerato?",
  "sentence": "Es la escuela hasta más o menos los 18 años.",
  "stamp": "personas en el Reino Unido de 25 años o más terminaron el bachillerato"
 },
 "youth-neither-ind": {
  "q": "De 100 jóvenes en India, ¿cuántos no estudian, no trabajan ni toman un curso de capacitación?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años.",
  "stamp": "jóvenes en India no estudian, no trabajan ni se capacitan"
 },
 "work-managers-usa": {
  "q": "De 100 gerentes en Estados Unidos, ¿cuántos son mujeres?",
  "sentence": "Son jefes de nivel medio y alto.",
  "stamp": "gerentes en Estados Unidos son mujeres"
 },
 "home-big-city-tur": {
  "q": "De 100 personas en Turquía, ¿cuántas viven en una ciudad de más de un millón de habitantes?",
  "sentence": "Se cuentan también los pueblos de alrededor de la ciudad.",
  "stamp": "personas en Turquía viven en una ciudad de más de un millón"
 },
 "health-tobacco-men": {
  "q": "De 100 hombres en el mundo, ¿cuántos consumen tabaco?",
  "sentence": "Cuentan los cigarrillos, las pipas de agua y el tabaco para mascar.",
  "stamp": "hombres en el mundo consumen tabaco"
 },
 "people-children-ita": {
  "q": "De 100 personas en Italia, ¿cuántas son niños menores de 15 años?",
  "sentence": "Eso incluye a todos, desde los bebés recién nacidos hasta quienes tienen 14 años.",
  "stamp": "personas en Italia son niños menores de 15 años"
 },
 "work-women-active-mdg": {
  "q": "De 100 mujeres en Madagascar, ¿cuántas tienen un empleo o lo buscan?",
  "sentence": "Mujeres de 15 años o más. En todo el mundo son unas 49 de cada 100.",
  "stamp": "mujeres en Madagascar tienen un empleo o lo buscan"
 },
 "home-internet-ita": {
  "q": "De 100 personas en Italia, ¿cuántas usan internet?",
  "sentence": "Las otras 10 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Italia usan internet"
 },
 "teach-university-phl": {
  "q": "De 100 profesores universitarios en Filipinas, ¿cuántos son mujeres?",
  "sentence": "Así que unos 49 son hombres.",
  "stamp": "profesores universitarios en Filipinas son mujeres"
 },
 "internet-india": {
  "q": "De 100 personas en el mundo que usan internet, ¿cuántas viven en India?",
  "sentence": "Solo China tiene más usuarios de internet.",
  "stamp": "usuarios de internet viven en India"
 },
 "home-largest-city-tha": {
  "q": "De 100 personas que viven en pueblos y ciudades de Tailandia, ¿cuántas viven en Bangkok?",
  "sentence": "Se cuentan también los pueblos de alrededor de Bangkok.",
  "stamp": "habitantes de ciudades de Tailandia viven en Bangkok"
 },
 "long-girls": {
  "q": "De 100 niñas que nacen hoy en el mundo, ¿cuántas llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy a cada edad.",
  "stamp": "niñas nacidas en el mundo llegarán a los 65 años"
 },
 "babies-africa": {
  "q": "De 100 bebés que nacen en el mundo, ¿cuántos nacen en África?",
  "sentence": "Y eso que allí viven solo unas 19 de cada 100 personas.",
  "stamp": "bebés nacen en África"
 },
 "money-830": {
  "q": "De 100 personas en el mundo, ¿cuántas viven con menos de 8.30 dólares al día?",
  "sentence": "Los dólares están ajustados a lo que se puede comprar con el dinero en cada país.",
  "stamp": "personas en el mundo viven con menos de 8.30 dólares al día"
 },
 "school-degree-ita": {
  "q": "De 100 personas en Italia de 25 años o más, ¿cuántas tienen un título universitario?",
  "sentence": "Así que unas 82 de cada 100 no lo tienen.",
  "stamp": "personas en Italia de 25 años o más tienen un título universitario"
 },
 "home-big-city-aus": {
  "q": "De 100 personas en Australia, ¿cuántas viven en una ciudad de más de un millón de habitantes?",
  "sentence": "Se cuentan también los pueblos de alrededor de la ciudad.",
  "stamp": "personas en Australia viven en una ciudad de más de un millón"
 },
 "work-boss-bra": {
  "q": "De 100 empresas en Brasil, ¿cuántas tienen a una mujer como jefa principal?",
  "sentence": "Son empresas con al menos cinco trabajadores. En todo el mundo son unas 20 de cada 100.",
  "stamp": "empresas en Brasil tienen a una mujer como jefa principal"
 },
 "live-g7": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en uno de los países del G7?",
  "sentence": "Estados Unidos, Canadá, Reino Unido, Francia, Alemania, Italia y Japón.",
  "stamp": "viven en un país del G7"
 },
 "people-parliament-usa": {
  "q": "De 100 parlamentarios en Estados Unidos, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 71 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de Estados Unidos son mujeres"
 },
 "home-internet-phl": {
  "q": "De 100 personas en Filipinas, ¿cuántas usan internet?",
  "sentence": "Las otras 33 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en Filipinas usan internet"
 },
 "work-youth-jobless-esp": {
  "q": "De 100 jóvenes en España que quieren trabajar, ¿cuántos no tienen empleo?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años. En todo el mundo son unos 13 de cada 100.",
  "stamp": "jóvenes en España que quieren trabajar no tienen empleo"
 },
 "work-farming-pol": {
  "q": "De 100 personas que trabajan en Polonia, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores en Polonia trabajan en la agricultura"
 },
 "old-europe": {
  "q": "De 100 personas de 65 años o más en el mundo, ¿cuántas viven en Europa?",
  "sentence": "Contando todas las edades, allí viven solo unas 9 de cada 100 personas.",
  "stamp": "personas de 65 años o más viven en Europa"
 },
 "people-born-abroad-swe": {
  "q": "De 100 personas en Suecia, ¿cuántas nacieron en otro país?",
  "sentence": "En todo el mundo son solo unas 4 de cada 100.",
  "stamp": "personas en Suecia nacieron en otro país"
 },
 "death-injury-tur": {
  "q": "De 100 muertes en Turquía, ¿cuántas son por una lesión, como en un choque o una caída?",
  "sentence": "En todo el mundo son unas 8 de cada 100.",
  "stamp": "muertes en Turquía son por una lesión"
 },
 "school-read-tza": {
  "q": "De 100 adultos en Tanzania, ¿cuántos saben leer y escribir?",
  "sentence": "Aquí, adultos son todas las personas de 15 años o más.",
  "stamp": "adultos en Tanzania saben leer y escribir"
 },
 "work-women-active": {
  "q": "De 100 mujeres en el mundo, ¿cuántas tienen un empleo o lo buscan?",
  "sentence": "Mujeres de 15 años o más. Entre los hombres son unos 73 de cada 100.",
  "stamp": "mujeres en el mundo tienen un empleo o lo buscan"
 },
 "work-youth-jobless-deu": {
  "q": "De 100 jóvenes en Alemania que quieren trabajar, ¿cuántos no tienen empleo?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años. En todo el mundo son unos 13 de cada 100.",
  "stamp": "jóvenes en Alemania que quieren trabajar no tienen empleo"
 },
 "work-services-usa": {
  "q": "De 100 personas que trabajan en Estados Unidos, ¿cuántas trabajan en servicios, como tiendas, escuelas y oficinas?",
  "sentence": "Los servicios incluyen el comercio, el transporte, los hoteles, la enseñanza, la atención de la salud y el trabajo de oficina.",
  "stamp": "trabajadores en Estados Unidos trabajan en servicios"
 },
 "city-china": {
  "q": "De 100 personas en el mundo que viven en pueblos y ciudades, ¿cuántas viven en China?",
  "sentence": "Ningún país tiene más gente en sus ciudades.",
  "stamp": "habitantes de ciudades viven en China"
 },
 "school-degree-ind": {
  "q": "De 100 personas en India de 25 años o más, ¿cuántas tienen un título universitario?",
  "sentence": "Así que unas 85 de cada 100 no lo tienen.",
  "stamp": "personas en India de 25 años o más tienen un título universitario"
 },
 "teach-secondary-rus": {
  "q": "De 100 profesores de secundaria en Rusia, ¿cuántos son mujeres?",
  "sentence": "Así que unos 15 son hombres.",
  "stamp": "profesores de secundaria en Rusia son mujeres"
 },
 "live-commonwealth": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país de la Commonwealth?",
  "sentence": "Son 56 países, la mayoría antes gobernados por el Reino Unido. India es el más grande.",
  "stamp": "viven en la Commonwealth"
 },
 "work-self-grc": {
  "q": "De 100 personas que trabajan en Grecia, ¿cuántas trabajan por cuenta propia?",
  "sentence": "Eso incluye a quienes ayudan en un negocio o una granja de la familia sin cobrar un sueldo.",
  "stamp": "trabajadores en Grecia trabajan por cuenta propia"
 },
 "teach-university-ita": {
  "q": "De 100 profesores universitarios en Italia, ¿cuántos son mujeres?",
  "sentence": "Así que unos 60 son hombres.",
  "stamp": "profesores universitarios en Italia son mujeres"
 },
 "long-girls-rus": {
  "q": "De 100 niñas que nacen hoy en Rusia, ¿cuántas llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy. En todo el mundo son unas 83 de cada 100.",
  "stamp": "niñas nacidas en Rusia llegarán a los 65 años"
 },
 "work-boss-kor": {
  "q": "De 100 empresas en Corea del Sur, ¿cuántas tienen a una mujer como jefa principal?",
  "sentence": "Son empresas con al menos cinco trabajadores. En todo el mundo son unas 20 de cada 100.",
  "stamp": "empresas en Corea del Sur tienen a una mujer como jefa principal"
 },
 "work-women-active-ind": {
  "q": "De 100 mujeres en India, ¿cuántas tienen un empleo o lo buscan?",
  "sentence": "Mujeres de 15 años o más. En todo el mundo son unas 49 de cada 100.",
  "stamp": "mujeres en India tienen un empleo o lo buscan"
 },
 "school-read-sen": {
  "q": "De 100 adultos en Senegal, ¿cuántos saben leer y escribir?",
  "sentence": "Aquí, adultos son todas las personas de 15 años o más.",
  "stamp": "adultos en Senegal saben leer y escribir"
 },
 "death-illness-egy": {
  "q": "De 100 muertes en Egipto, ¿cuántas son por enfermedades que no se contagian, como las del corazón?",
  "sentence": "En todo el mundo son unas 74 de cada 100.",
  "stamp": "muertes en Egipto son por enfermedades que no se contagian"
 },
 "home-internet-cod": {
  "q": "De 100 personas en la República Democrática del Congo, ¿cuántas usan internet?",
  "sentence": "Las otras 80 no se han conectado a internet en los últimos tres meses.",
  "stamp": "personas en la República Democrática del Congo usan internet"
 },
 "school-degree-usa": {
  "q": "De 100 personas en Estados Unidos de 25 años o más, ¿cuántas tienen un título universitario?",
  "sentence": "Así que unas 61 de cada 100 no lo tienen.",
  "stamp": "personas en Estados Unidos de 25 años o más tienen un título universitario"
 },
 "health-tobacco-men-idn": {
  "q": "De 100 hombres en Indonesia, ¿cuántos consumen tabaco?",
  "sentence": "En todo el mundo son unos 33 de cada 100.",
  "stamp": "hombres en Indonesia consumen tabaco"
 },
 "home-largest-city-egy": {
  "q": "De 100 personas que viven en pueblos y ciudades de Egipto, ¿cuántas viven en El Cairo?",
  "sentence": "Se cuentan también los pueblos de alrededor de El Cairo.",
  "stamp": "habitantes de ciudades de Egipto viven en El Cairo"
 },
 "live-mediterranean": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país junto al mar Mediterráneo?",
  "sentence": "De esos países, Egipto, Turquía y Francia son los de más habitantes.",
  "stamp": "viven en un país del Mediterráneo"
 },
 "people-parliament-ita": {
  "q": "De 100 parlamentarios en Italia, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 67 de cada 100 escaños en su cámara baja.",
  "stamp": "parlamentarios de Italia son mujeres"
 },
 "work-boss-tha": {
  "q": "De 100 empresas en Tailandia, ¿cuántas tienen a una mujer como jefa principal?",
  "sentence": "Son empresas con al menos cinco trabajadores. En todo el mundo son unas 20 de cada 100.",
  "stamp": "empresas en Tailandia tienen a una mujer como jefa principal"
 },
 "home-cooking-mex": {
  "q": "De 100 personas en México, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 12 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en México cocinan con combustibles limpios"
 },
 "people-65-grc": {
  "q": "De 100 personas en Grecia, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 76 tienen menos de 65 años.",
  "stamp": "personas en Grecia tienen 65 años o más"
 },
 "health-diabetes": {
  "q": "De 100 adultos en el mundo, ¿cuántos tienen diabetes?",
  "sentence": "Con la diabetes hay demasiada azúcar en la sangre.",
  "stamp": "adultos en el mundo tienen diabetes"
 },
 "children-india": {
  "q": "De 100 niños menores de 15 años en el mundo, ¿cuántos viven en India?",
  "sentence": "Ningún país tiene más niños.",
  "stamp": "niños menores de 15 años viven en India"
 },
 "school-finished-vnm": {
  "q": "De 100 personas en Vietnam de 25 años o más, ¿cuántas terminaron el bachillerato?",
  "sentence": "Es la escuela hasta más o menos los 18 años.",
  "stamp": "personas en Vietnam de 25 años o más terminaron el bachillerato"
 },
 "long-boys-zaf": {
  "q": "De 100 bebés varones que nacen hoy en Sudáfrica, ¿cuántos llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy. En todo el mundo son unos 74 de cada 100.",
  "stamp": "bebés varones nacidos en Sudáfrica llegarán a los 65 años"
 },
 "work-boss": {
  "q": "De 100 empresas en el mundo, ¿cuántas tienen a una mujer como jefa principal?",
  "sentence": "Son empresas con al menos cinco trabajadores.",
  "stamp": "empresas en el mundo tienen a una mujer como jefa principal"
 },
 "people-ministers-jpn": {
  "q": "De 100 ministros de gobierno en Japón, ¿cuántos son mujeres?",
  "sentence": "Dato de 2025. En todo el mundo son unos 22 de cada 100.",
  "stamp": "ministros de Japón son mujeres"
 },
 "home-soap-ind": {
  "q": "De 100 personas en India, ¿cuántas tienen en casa agua y jabón para lavarse las manos?",
  "sentence": "Así que unas 10 de cada 100 no los tienen.",
  "stamp": "personas en India tienen agua y jabón en casa"
 },
 "death-injury-mex": {
  "q": "De 100 muertes en México, ¿cuántas son por una lesión, como en un choque o una caída?",
  "sentence": "En todo el mundo son unas 8 de cada 100.",
  "stamp": "muertes en México son por una lesión"
 },
 "money-account-egy": {
  "q": "De 100 adultos en Egipto, ¿cuántos tienen una cuenta en un banco o de dinero móvil?",
  "sentence": "Una cuenta de dinero móvil está en el teléfono y no hace falta ninguna sucursal de banco.",
  "stamp": "adultos en Egipto tienen una cuenta en un banco o de dinero móvil"
 },
 "home-largest-city-arg": {
  "q": "De 100 personas que viven en pueblos y ciudades de Argentina, ¿cuántas viven en Buenos Aires?",
  "sentence": "Se cuentan también los pueblos de alrededor de Buenos Aires.",
  "stamp": "habitantes de ciudades de Argentina viven en Buenos Aires"
 },
 "teach-university-rus": {
  "q": "De 100 profesores universitarios en Rusia, ¿cuántos son mujeres?",
  "sentence": "Así que unos 34 son hombres.",
  "stamp": "profesores universitarios en Rusia son mujeres"
 },
 "youth-neither-ita": {
  "q": "De 100 jóvenes en Italia, ¿cuántos no estudian, no trabajan ni toman un curso de capacitación?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años.",
  "stamp": "jóvenes en Italia no estudian, no trabajan ni se capacitan"
 },
 "money-830-chn": {
  "q": "De 100 personas en China, ¿cuántas viven con menos de 8.30 dólares al día?",
  "sentence": "Los dólares están ajustados a lo que se puede comprar con el dinero allí.",
  "stamp": "personas en China viven con menos de 8.30 dólares al día"
 },
 "people-65-tur": {
  "q": "De 100 personas en Turquía, ¿cuántas tienen 65 años o más?",
  "sentence": "Las otras 89 tienen menos de 65 años.",
  "stamp": "personas en Turquía tienen 65 años o más"
 },
 "home-big-city-jpn": {
  "q": "De 100 personas en Japón, ¿cuántas viven en una ciudad de más de un millón de habitantes?",
  "sentence": "Se cuentan también los pueblos de alrededor de la ciudad.",
  "stamp": "personas en Japón viven en una ciudad de más de un millón"
 },
 "death-illness": {
  "q": "De 100 muertes en el mundo, ¿cuántas son por enfermedades que no se contagian, como las del corazón?",
  "sentence": "Primero están las enfermedades del corazón y después el cáncer.",
  "stamp": "muertes en el mundo son por enfermedades que no se contagian"
 },
 "live-drive-left": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país donde se conduce por la izquierda?",
  "sentence": "Entre ellos están India, Indonesia, Pakistán y Japón.",
  "stamp": "viven donde se conduce por la izquierda"
 },
 "teach-primary-bra": {
  "q": "De 100 maestros de primaria en Brasil, ¿cuántos son mujeres?",
  "sentence": "Así que unos 11 son hombres.",
  "stamp": "maestros de primaria en Brasil son mujeres"
 },
 "work-women-active-vnm": {
  "q": "De 100 mujeres en Vietnam, ¿cuántas tienen un empleo o lo buscan?",
  "sentence": "Mujeres de 15 años o más. En todo el mundo son unas 49 de cada 100.",
  "stamp": "mujeres en Vietnam tienen un empleo o lo buscan"
 },
 "people-ministers-ita": {
  "q": "De 100 ministros de gobierno en Italia, ¿cuántos son mujeres?",
  "sentence": "Dato de 2025. En todo el mundo son unos 22 de cada 100.",
  "stamp": "ministros de Italia son mujeres"
 },
 "health-diabetes-usa": {
  "q": "De 100 adultos en Estados Unidos, ¿cuántos tienen diabetes?",
  "sentence": "En todo el mundo son unos 11 de cada 100.",
  "stamp": "adultos en Estados Unidos tienen diabetes"
 },
 "home-largest-city-mex": {
  "q": "De 100 personas que viven en pueblos y ciudades de México, ¿cuántas viven en Ciudad de México?",
  "sentence": "Se cuentan también los pueblos de alrededor de Ciudad de México.",
  "stamp": "habitantes de ciudades de México viven en Ciudad de México"
 },
 "people-parliament-sen": {
  "q": "De 100 parlamentarios en Senegal, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 59 de cada 100 escaños en su parlamento.",
  "stamp": "parlamentarios de Senegal son mujeres"
 },
 "work-youth-jobless-ind": {
  "q": "De 100 jóvenes en India que quieren trabajar, ¿cuántos no tienen empleo?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años. En todo el mundo son unos 13 de cada 100.",
  "stamp": "jóvenes en India que quieren trabajar no tienen empleo"
 },
 "health-food": {
  "q": "De 100 personas en el mundo, ¿cuántas no siempre tienen asegurada suficiente comida buena?",
  "sentence": "En algún momento del año no les alcanzó el dinero para eso.",
  "stamp": "personas en el mundo no siempre tienen asegurada suficiente comida buena"
 },
 "long-boys-ita": {
  "q": "De 100 bebés varones que nacen hoy en Italia, ¿cuántos llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy. En todo el mundo son unos 74 de cada 100.",
  "stamp": "bebés varones nacidos en Italia llegarán a los 65 años"
 },
 "school-degree-chn": {
  "q": "De 100 personas en China de 25 años o más, ¿cuántas tienen un título universitario?",
  "sentence": "Así que unas 92 de cada 100 no lo tienen.",
  "stamp": "personas en China de 25 años o más tienen un título universitario"
 },
 "school-finished-prt": {
  "q": "De 100 personas en Portugal de 25 años o más, ¿cuántas terminaron el bachillerato?",
  "sentence": "Es la escuela hasta más o menos los 18 años.",
  "stamp": "personas en Portugal de 25 años o más terminaron el bachillerato"
 },
 "work-women-sau": {
  "q": "De 100 personas de la fuerza laboral de Arabia Saudita, ¿cuántas son mujeres?",
  "sentence": "La fuerza laboral incluye a todas las personas que tienen un empleo o lo buscan.",
  "stamp": "personas de la fuerza laboral de Arabia Saudita son mujeres"
 },
 "work-self-bra": {
  "q": "De 100 personas que trabajan en Brasil, ¿cuántas trabajan por cuenta propia?",
  "sentence": "Eso incluye a quienes ayudan en un negocio o una granja de la familia sin cobrar un sueldo.",
  "stamp": "trabajadores en Brasil trabajan por cuenta propia"
 },
 "home-city-tur": {
  "q": "De 100 personas en Turquía, ¿cuántas viven en un pueblo o una ciudad?",
  "sentence": "Las otras 11 viven en el campo.",
  "stamp": "personas en Turquía viven en un pueblo o una ciudad"
 },
 "youth-neither-zaf": {
  "q": "De 100 jóvenes en Sudáfrica, ¿cuántos no estudian, no trabajan ni toman un curso de capacitación?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años.",
  "stamp": "jóvenes en Sudáfrica no estudian, no trabajan ni se capacitan"
 },
 "home-largest-city-kor": {
  "q": "De 100 personas que viven en pueblos y ciudades de Corea del Sur, ¿cuántas viven en Seúl?",
  "sentence": "Se cuentan también los pueblos de alrededor de Seúl.",
  "stamp": "habitantes de ciudades de Corea del Sur viven en Seúl"
 },
 "long-boys-mex": {
  "q": "De 100 bebés varones que nacen hoy en México, ¿cuántos llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy. En todo el mundo son unos 74 de cada 100.",
  "stamp": "bebés varones nacidos en México llegarán a los 65 años"
 },
 "home-cooking-gha": {
  "q": "De 100 personas en Ghana, ¿cuántas cocinan con combustibles limpios, como el gas o la electricidad?",
  "sentence": "Las otras 65 cocinan con combustibles como la leña, el carbón vegetal o el carbón mineral.",
  "stamp": "personas en Ghana cocinan con combustibles limpios"
 },
 "people-parliament-chn": {
  "q": "De 100 parlamentarios en China, ¿cuántos son mujeres?",
  "sentence": "Así que los hombres ocupan unos 73 de cada 100 escaños en su parlamento.",
  "stamp": "parlamentarios de China son mujeres"
 },
 "work-managers-swe": {
  "q": "De 100 gerentes en Suecia, ¿cuántos son mujeres?",
  "sentence": "Son jefes de nivel medio y alto.",
  "stamp": "gerentes en Suecia son mujeres"
 },
 "teach-secondary-mar": {
  "q": "De 100 profesores de secundaria en Marruecos, ¿cuántos son mujeres?",
  "sentence": "Así que unos 60 son hombres.",
  "stamp": "profesores de secundaria en Marruecos son mujeres"
 },
 "work-farming-mdg": {
  "q": "De 100 personas que trabajan en Madagascar, ¿cuántas trabajan en la agricultura?",
  "sentence": "Aquí la agricultura incluye también el trabajo en los bosques y la pesca.",
  "stamp": "trabajadores en Madagascar trabajan en la agricultura"
 },
 "long-girls-ind": {
  "q": "De 100 niñas que nacen hoy en India, ¿cuántas llegarán a los 65 años?",
  "sentence": "Se calcula con los riesgos de hoy. En todo el mundo son unas 83 de cada 100.",
  "stamp": "niñas nacidas en India llegarán a los 65 años"
 },
 "people-born-abroad-che": {
  "q": "De 100 personas en Suiza, ¿cuántas nacieron en otro país?",
  "sentence": "En todo el mundo son solo unas 4 de cada 100.",
  "stamp": "personas en Suiza nacieron en otro país"
 },
 "home-largest-city-grc": {
  "q": "De 100 personas que viven en pueblos y ciudades de Grecia, ¿cuántas viven en Atenas?",
  "sentence": "Se cuentan también los pueblos de alrededor de Atenas.",
  "stamp": "habitantes de ciudades de Grecia viven en Atenas"
 },
 "live-under-50-million": {
  "q": "De 100 personas en el mundo, ¿cuántas viven en un país con menos de 50 millones de habitantes?",
  "sentence": "La mayoría de los países son así de pequeños.",
  "stamp": "viven en un país con menos de 50 millones de habitantes"
 },
 "work-boss-jpn": {
  "q": "De 100 empresas en Japón, ¿cuántas tienen a una mujer como jefa principal?",
  "sentence": "Son empresas con al menos cinco trabajadores. En todo el mundo son unas 20 de cada 100.",
  "stamp": "empresas en Japón tienen a una mujer como jefa principal"
 },
 "people-ministers": {
  "q": "De 100 ministros de gobierno en el mundo, ¿cuántos son mujeres?",
  "sentence": "Dato de 2025.",
  "stamp": "ministros del mundo son mujeres"
 },
 "money-420": {
  "q": "De 100 personas en el mundo, ¿cuántas viven con menos de 4.20 dólares al día?",
  "sentence": "Los dólares están ajustados a lo que se puede comprar con el dinero en cada país.",
  "stamp": "personas en el mundo viven con menos de 4.20 dólares al día"
 },
 "home-big-city-gbr": {
  "q": "De 100 personas en el Reino Unido, ¿cuántas viven en una ciudad de más de un millón de habitantes?",
  "sentence": "Se cuentan también los pueblos de alrededor de la ciudad.",
  "stamp": "personas en el Reino Unido viven en una ciudad de más de un millón"
 },
 "money-830-phl": {
  "q": "De 100 personas en Filipinas, ¿cuántas viven con menos de 8.30 dólares al día?",
  "sentence": "Los dólares están ajustados a lo que se puede comprar con el dinero allí.",
  "stamp": "personas en Filipinas viven con menos de 8.30 dólares al día"
 },
 "work-self-nga": {
  "q": "De 100 personas que trabajan en Nigeria, ¿cuántas trabajan por cuenta propia?",
  "sentence": "Eso incluye a quienes ayudan en un negocio o una granja de la familia sin cobrar un sueldo.",
  "stamp": "trabajadores en Nigeria trabajan por cuenta propia"
 },
 "youth-neither-tur": {
  "q": "De 100 jóvenes en Turquía, ¿cuántos no estudian, no trabajan ni toman un curso de capacitación?",
  "sentence": "Jóvenes quiere decir de 15 a 24 años.",
  "stamp": "jóvenes en Turquía no estudian, no trabajan ni se capacitan"
 },
 "death-injury": {
  "q": "De 100 muertes en el mundo, ¿cuántas son por una lesión, como en un choque o una caída?",
  "sentence": "Aquí también se cuenta la violencia.",
  "stamp": "muertes en el mundo son por una lesión"
 },
 "people-born-abroad-ita": {
  "q": "De 100 personas en Italia, ¿cuántas nacieron en otro país?",
  "sentence": "En todo el mundo son solo unas 4 de cada 100.",
  "stamp": "personas en Italia nacieron en otro país"
 }
};
  var D = window.TURNSOUT_DATA && window.TURNSOUT_DATA["100-of-us"], list = D && (D.puzzles || D.questions), days = {};
  if (list && list.length) for (var d = 1; d <= 1000; d++) { var t = byId[list[(d - 1) % list.length].id]; if (t) days[d] = t; }
  window.LG_PUZZLES["100-of-us"] = days;
  window.LG_PUZZLES["100-of-us.byId"] = byId;
})();
