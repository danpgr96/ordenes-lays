const academias = [
  {
    id: "veynhall",
    name: "Veynhall",
    city: "Dartmoor, Devon, Inglaterra",
    category: "Reino Unido e Irlanda",
    lat: 50.5719,
    lng: -3.9206,
    description: "Situada entre los páramos de Dartmoor, Veynhall es conocida por su arquitectura gótica, su tradición académica y su importancia en la historia de la sociedad resonante europea. Destaca por admitir cada año a numerosos estudiantes procedentes de familias no resonantes."
  },
  {
    id: "montreval",
    name: "Montreval",
    city: "Alpes franceses, Francia",
    category: "Francia, Bélgica, Luxemburgo, Suiza francófona y Mónaco",
    lat: 45.8326,
    lng: 6.8652,
    description: "Construida sobre una antigua fortaleza alpina, Montreval goza de un gran prestigio entre las familias resonantes europeas. Es especialmente reconocida por sus estudios de legislación, diplomacia y relaciones resonantes."
  },
  {
    id: "eichenwald",
    name: "Eichenwald",
    city: "Selva Negra, Alemania",
    category: "Alemania, Austria, Países Bajos, Suiza germanófona, Liechtenstein, Polonia, Chequia, Eslovaquia y Hungría",
    lat: 48.2785,
    lng: 8.1518,
    description: "Oculta entre los densos bosques de la Selva Negra, Eichenwald destaca por el rigor de su enseñanza y sus investigaciones sobre los fundamentos de la resonancia divina. Alberga una importante colección de artefactos y documentos académicos."
  },
  {
    id: "valdombra",
    name: "Valdombra",
    city: "Norte de Italia",
    category: "Italia, Malta, San Marino, Ciudad del Vaticano y Suiza italiana",
    lat: 45.4642,
    lng: 9.19,
    description: "Levantada sobre un antiguo complejo monástico, Valdombra conserva numerosas obras artísticas vinculadas a las divinidades. Es reconocida por sus estudios de historia divina, conservación de artefactos y manifestaciones artísticas de la resonancia."
  },
  {
    id: "alcazar-de-arvena",
    name: "Alcázar de Arvena",
    city: "Norte de España",
    category: "España, Portugal y Andorra",
    lat: 43.185,
    lng: -4.845,
    description: "Ubicada en una antigua fortaleza rodeada de montañas, el Alcázar de Arvena conserva una estrecha relación con la historia resonante de la península ibérica. Destaca por su formación en defensa, contención y protección territorial."
  },
  {
    id: "veleska",
    name: "Veleska",
    city: "Montes Cárpatos, Rumanía",
    category: "Rumanía, Moldavia, Ucrania, Bielorrusia, Rusia europea, países bálticos, Balcanes, Grecia, Turquía y Cáucaso",
    lat: 45.9432,
    lng: 24.9668,
    description: "Aislada entre las montañas y los bosques de los Cárpatos, Veleska es conocida por sus extensos archivos sobre fenómenos resonantes poco comunes. Sus investigadores han dedicado generaciones al estudio de criaturas residuales y antiguas manifestaciones divinas."
  },
  {
    id: "skeldheim",
    name: "Skeldheim",
    city: "Montañas de Noruega",
    category: "Noruega, Suecia, Finlandia, Dinamarca, Islandia y territorios nórdicos",
    lat: 61.4667,
    lng: 8.5667,
    description: "Construida en una región montañosa de difícil acceso, Skeldheim integra las condiciones extremas de su entorno en la formación de sus estudiantes. Destaca por sus estudios de supervivencia, protección y aplicación de la resonancia en entornos naturales."
  },
  {
    id: "ravenscourt",
    name: "Ravenscourt",
    city: "Massachusetts, Estados Unidos",
    category: "Estados Unidos y Canadá",
    lat: 42.3736,
    lng: -71.1097,
    description: "Ravenscourt combina la arquitectura universitaria tradicional con instalaciones de investigación contemporáneas. Es conocida por su innovación académica y por estudiar la convivencia entre la resonancia divina y los avances tecnológicos de la sociedad humana."
  },
  {
    id: "xolantla",
    name: "Xolantla",
    city: "Centro de México",
    category: "México, Centroamérica y Caribe",
    lat: 19.4326,
    lng: -99.1332,
    description: "Rodeada de montañas y asentada sobre terrenos de gran valor histórico, Xolantla conserva un importante patrimonio resonante. Sus estudios se centran especialmente en los rituales, los artefactos y las antiguas manifestaciones de la resonancia divina en América."
  },
  {
    id: "auriverde",
    name: "Auriverde",
    city: "Sudeste de Brasil",
    category: "Brasil, Argentina, Uruguay, Paraguay, Guyana, Surinam y Guayana Francesa",
    lat: -22.9068,
    lng: -43.1729,
    description: "Integrada en un entorno de abundante vegetación, Auriverde cuenta con amplios terrenos destinados a la investigación y la formación práctica. Es reconocida por sus estudios de medicina resonante y de la interacción entre la resonancia y los organismos vivos."
  },
  {
    id: "intiwara",
    name: "Intiwara",
    city: "Cordillera de los Andes, Perú",
    category: "Perú, Bolivia, Chile, Ecuador, Colombia y Venezuela",
    lat: -13.1631,
    lng: -72.545,
    description: "Situada a gran altitud entre las montañas andinas, Intiwara destaca por sus investigaciones sobre la canalización resonante en condiciones ambientales extremas. Conserva numerosos registros históricos sobre las comunidades resonantes de Sudamérica."
  },
  {
    id: "abeni",
    name: "Abeni",
    city: "Ghana",
    category: "África occidental y central",
    lat: 5.6037,
    lng: -0.187,
    description: "Abeni es conocida por la conservación de testimonios históricos transmitidos durante generaciones, tanto de forma escrita como oral. Destaca por sus estudios de historia resonante, memoria colectiva y preservación del patrimonio cultural."
  },
  {
    id: "kisiwa",
    name: "Kisiwa",
    city: "Tanzania",
    category: "África oriental y austral, Madagascar e islas africanas del Índico",
    lat: -3.3869,
    lng: 36.683,
    description: "Con amplios espacios destinados a la investigación de campo, Kisiwa mantiene una estrecha relación con los ecosistemas que la rodean. Es reconocida por sus estudios de criaturas residuales, fenómenos naturales y protección de entornos resonantes."
  },
  {
    id: "qadira",
    name: "Qadíra",
    city: "Montes del Atlas, Marruecos",
    category: "África septentrional y Oriente Medio, excepto Turquía y el Cáucaso",
    lat: 31.0667,
    lng: -7.9667,
    description: "Resguardada entre las montañas del Atlas, Qadíra alberga una extensa colección de manuscritos procedentes de distintas civilizaciones resonantes. Destaca por sus investigaciones sobre lenguas antiguas, legislación histórica y artefactos divinos."
  },
  {
    id: "suryavana",
    name: "Suryavana",
    city: "Norte de India",
    category: "India, Pakistán, Bangladesh, Nepal, Bután, Sri Lanka, Afganistán y Maldivas",
    lat: 30.0869,
    lng: 78.2676,
    description: "Suryavana es especialmente reconocida por sus estudios sobre los procesos de canalización y el dominio consciente de la resonancia. Su formación concede una gran importancia a la comprensión de los límites físicos y mentales del resonante."
  },
  {
    id: "altan",
    name: "Altan",
    city: "Montes Altái, Kazajistán",
    category: "Kazajistán, Uzbekistán, Turkmenistán, Kirguistán, Tayikistán, Mongolia y Rusia asiática",
    lat: 49.948,
    lng: 82.6285,
    description: "Situada en una región montañosa alejada de los grandes núcleos urbanos, Altan destaca por sus programas de formación práctica. Sus estudiantes realizan numerosas actividades de orientación, exploración y aplicación de la resonancia en terrenos de difícil acceso."
  },
  {
    id: "tianlu",
    name: "Tianlu",
    city: "Montañas de China",
    category: "China, Taiwán, Hong Kong y Macao",
    lat: 30.2741,
    lng: 120.1551,
    description: "Distribuida entre distintos pabellones conectados por caminos y patios interiores, Tianlu posee una extensa tradición investigadora. Es reconocida por sus estudios de teoría resonante, contrarresonancia y perfeccionamiento de las modalidades de canalización."
  },
  {
    id: "seiryo",
    name: "Seiryō",
    city: "Japón",
    category: "Japón, Corea del Sur y Corea del Norte",
    lat: 35.0116,
    lng: 135.7681,
    description: "Seiryō combina construcciones tradicionales con instalaciones académicas contemporáneas. Destaca por sus investigaciones sobre la precisión de la canalización, la contención resonante y el desarrollo de técnicas que reduzcan el desgaste físico de sus estudiantes."
  },
  {
    id: "suwannara",
    name: "Suwannara",
    city: "Norte de Tailandia",
    category: "Tailandia, Vietnam, Laos, Camboya, Myanmar, Malasia, Singapur, Indonesia, Filipinas, Brunéi y Timor Oriental",
    lat: 18.7883,
    lng: 98.9853,
    description: "Rodeada de bosques tropicales, Suwannara es conocida por sus programas de investigación sobre medicina resonante, artefactos y fenómenos divinos. Su comunidad académica reúne numerosas tradiciones resonantes del Sudeste Asiático."
  },
  {
    id: "warrin",
    name: "Warrin",
    city: "Sudeste de Australia",
    category: "Australia, Nueva Zelanda y demás territorios e islas de Oceanía",
    lat: -35.2809,
    lng: 149.13,
    description: "Situada en una extensa reserva natural, Warrin dispone de grandes terrenos destinados a la experimentación resonante. Destaca por sus investigaciones sobre criaturas residuales, protección territorial y fenómenos resonantes en regiones aisladas."
  }
];