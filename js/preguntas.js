const DIVINIDADES_INFO = {
  // ELYN
  Kairos: {
    orden: "Elyn",
    resonancia: "Manipulación térmica, forja y reacción de la materia o el calor ante el estado emocional y la voluntad."
  },
  Caelis: {
    orden: "Elyn",
    resonancia: "Manifestación, concentración y dirección de la luz y los contrastes lumínicos."
  },
  Solkar: {
    orden: "Elyn",
    resonancia: "Acumulación, canalización y aprovechamiento de la energía solar."
  },
  Lysara: {
    orden: "Elyn",
    resonancia: "Regeneración biológica, cicatrización y aceleración de la recuperación física."
  },
  Vorath: {
    orden: "Elyn",
    resonancia: "Percepción y regulación del pulso, la circulación y los ritmos vitales orgánicos."
  },

  // THYREN
  Nareth: {
    orden: "Thyren",
    resonancia: "Control, desplazamiento y canalización de corrientes y masas de agua."
  },
  Rhyon: {
    orden: "Thyren",
    resonancia: "Rastreo instintivo, lectura de huellas y orientación sensorial en entornos naturales."
  },
  Sylene: {
    orden: "Thyren",
    resonancia: "Afinidad con los ciclos nocturnos y lunares, agudeza en penumbra y percepción de patrones cíclicos."
  },
  Althea: {
    orden: "Thyren",
    resonancia: "Delimitación, contención y protección de espacios, refugios y perímetros."
  },
  Aeryn: {
    orden: "Thyren",
    resonancia: "Influencia sobre el aire, las corrientes atmosféricas y las condiciones climáticas."
  },

  // KAER
  Edras: {
    orden: "Kaer",
    resonancia: "Análisis lógico, interpretación de textos y detección de conexiones y reglas ocultas."
  },
  Velar: {
    orden: "Kaer",
    resonancia: "Orientación espacial, cálculo de rutas y lectura de distancias y accesos."
  },
  Elara: {
    orden: "Kaer",
    resonancia: "Creación artística y proyección sensorial de imágenes, sonidos o formas."
  },
  Erevia: {
    orden: "Kaer",
    resonancia: "Exploración, recuperación y reconstrucción de memorias y sucesos pasados."
  },
  Zarek: {
    orden: "Kaer",
    resonancia: "Alteración perceptual, ilusión y modificación de apariencias frente a los sentidos."
  },

  // SERATH
  Tharek: {
    orden: "Serath",
    resonancia: "Reflejos rápidos, coordinación combativa y lectura de impulsos o amenazas inmediatas."
  },
  Maeris: {
    orden: "Serath",
    resonancia: "Detección de engaños, contradicciones, intenciones ocultas y rupturas de juramentos."
  },
  Vesra: {
    orden: "Serath",
    resonancia: "Lectura de vínculos afectivos, cercanía emocional y dinámicas interpersonales."
  },
  Orvan: {
    orden: "Serath",
    resonancia: "Lectura de probabilidades, encrucijadas causales e influencia sutil sobre el azar."
  },
  Sethris: {
    orden: "Serath",
    resonancia: "Percepción y contención de tensiones, rivalidades y puntos de conflicto."
  },

  // ORETH
  Thessara: {
    orden: "Oreth",
    resonancia: "Lectura de ecos residuales, rastros de quienes partieron y memoria tras la muerte."
  },
  Nyra: {
    orden: "Oreth",
    resonancia: "Manipulación y extensión de sombras y zonas de penumbra."
  },
  Noxara: {
    orden: "Oreth",
    resonancia: "Custodia, ocultamiento y sellado de secretos e información reservada."
  },
  Draeven: {
    orden: "Oreth",
    resonancia: "Percepción, contención, transferencia y alivio del dolor físico ajeno."
  },
  Malach: {
    orden: "Oreth",
    resonancia: "Influencia sobre la voluntad, la obediencia y la coordinación o interrupción de acciones."
  }
};

// Mapeo de código ISO-2 a academia del listado de 20 academias
const PAIS_A_ACADEMIA = {
  // Reino Unido e Irlanda -> Veynhall
  GB: "Veynhall", IE: "Veynhall",
  // Francia, Bélgica, Luxemburgo, Suiza francófona y Mónaco -> Montreval
  FR: "Montreval", BE: "Montreval", LU: "Montreval", MC: "Montreval",
  // Alemania, Austria, Países Bajos, Suiza germanófona, Liechtenstein, Polonia, Chequia, Eslovaquia y Hungría -> Eichenwald
  DE: "Eichenwald", AT: "Eichenwald", NL: "Eichenwald", CH: "Eichenwald", LI: "Eichenwald",
  PL: "Eichenwald", CZ: "Eichenwald", SK: "Eichenwald", HU: "Eichenwald",
  // Italia, Malta, San Marino, Ciudad del Vaticano y Suiza italiana -> Valdombra
  IT: "Valdombra", MT: "Valdombra", SM: "Valdombra", VA: "Valdombra",
  // España, Portugal y Andorra -> Alcázar de Arvena
  ES: "Alcázar de Arvena", PT: "Alcázar de Arvena", AD: "Alcázar de Arvena",
  // Rumanía, Moldavia, Ucrania, Bielorrusia, Rusia europea, bálticos, Balcanes, Grecia, Turquía y Cáucaso -> Veleska
  RO: "Veleska", MD: "Veleska", UA: "Veleska", BY: "Veleska", RU: "Veleska",
  EE: "Veleska", LV: "Veleska", LT: "Veleska", AL: "Veleska", BA: "Veleska",
  BG: "Veleska", HR: "Veleska", GR: "Veleska", ME: "Veleska", MK: "Veleska",
  RS: "Veleska", SI: "Veleska", TR: "Veleska", AM: "Veleska", AZ: "Veleska", GE: "Veleska",
  // Nórdicos -> Skeldheim
  NO: "Skeldheim", SE: "Skeldheim", FI: "Skeldheim", DK: "Skeldheim", IS: "Skeldheim",
  FO: "Skeldheim", AX: "Skeldheim", SJ: "Skeldheim", GL: "Skeldheim",
  // EE. UU. y Canadá -> Ravenscourt
  US: "Ravenscourt", CA: "Ravenscourt", BM: "Ravenscourt", PM: "Ravenscourt",
  // México, Centroamérica y Caribe -> Xolantla
  MX: "Xolantla", GT: "Xolantla", BZ: "Xolantla", HN: "Xolantla", SV: "Xolantla",
  NI: "Xolantla", CR: "Xolantla", PA: "Xolantla", CU: "Xolantla", JM: "Xolantla",
  HT: "Xolantla", DO: "Xolantla", PR: "Xolantla", BS: "Xolantla", BB: "Xolantla",
  TT: "Xolantla", AG: "Xolantla", DM: "Xolantla", GD: "Xolantla", KN: "Xolantla",
  LC: "Xolantla", VC: "Xolantla", AW: "Xolantla", CW: "Xolantla", SX: "Xolantla",
  BQ: "Xolantla", KY: "Xolantla", TC: "Xolantla", VG: "Xolantla", VI: "Xolantla",
  AI: "Xolantla", MS: "Xolantla", GP: "Xolantla", MQ: "Xolantla", BL: "Xolantla", MF: "Xolantla",
  // Brasil, Argentina, Uruguay, Paraguay, Guyana, Surinam y Guayana Francesa -> Auriverde
  BR: "Auriverde", AR: "Auriverde", UY: "Auriverde", PY: "Auriverde",
  GY: "Auriverde", SR: "Auriverde", GF: "Auriverde", FK: "Auriverde", GS: "Auriverde",
  // Perú, Bolivia, Chile, Ecuador, Colombia y Venezuela -> Intiwara
  PE: "Intiwara", BO: "Intiwara", CL: "Intiwara", EC: "Intiwara", CO: "Intiwara", VE: "Intiwara",
  // África occidental y central -> Abeni
  GH: "Abeni", NG: "Abeni", SN: "Abeni", CI: "Abeni", CM: "Abeni", ML: "Abeni",
  BF: "Abeni", NE: "Abeni", GN: "Abeni", BJ: "Abeni", TG: "Abeni", SL: "Abeni",
  LR: "Abeni", MR: "Abeni", GM: "Abeni", GW: "Abeni", CV: "Abeni", CG: "Abeni",
  CD: "Abeni", GA: "Abeni", GQ: "Abeni", CF: "Abeni", TD: "Abeni", ST: "Abeni", AO: "Abeni",
  // África oriental y austral, Madagascar e islas del Índico -> Kisiwa
  TZ: "Kisiwa", KE: "Kisiwa", UG: "Kisiwa", RW: "Kisiwa", BI: "Kisiwa", ET: "Kisiwa",
  ER: "Kisiwa", DJ: "Kisiwa", SO: "Kisiwa", SS: "Kisiwa", MG: "Kisiwa", MU: "Kisiwa",
  SC: "Kisiwa", KM: "Kisiwa", YT: "Kisiwa", RE: "Kisiwa", ZA: "Kisiwa", NA: "Kisiwa",
  BW: "Kisiwa", ZW: "Kisiwa", ZM: "Kisiwa", MZ: "Kisiwa", MW: "Kisiwa", LS: "Kisiwa", SZ: "Kisiwa",
  // África septentrional y Oriente Medio (excepto Turquía y Cáucaso) -> Qadíra
  MA: "Qadíra", DZ: "Qadíra", TN: "Qadíra", LY: "Qadíra", EG: "Qadíra", EH: "Qadíra",
  SD: "Qadíra", SA: "Qadíra", AE: "Qadíra", QA: "Qadíra", KW: "Qadíra", BH: "Qadíra",
  OM: "Qadíra", YE: "Qadíra", JO: "Qadíra", LB: "Qadíra", SY: "Qadíra", IQ: "Qadíra",
  IR: "Qadíra", IL: "Qadíra", PS: "Qadíra", CY: "Qadíra",
  // India, Pakistán, Bangladesh, Nepal, Bután, Sri Lanka, Afganistán y Maldivas -> Suryavana
  IN: "Suryavana", PK: "Suryavana", BD: "Suryavana", NP: "Suryavana",
  BT: "Suryavana", LK: "Suryavana", AF: "Suryavana", MV: "Suryavana", IO: "Suryavana",
  // Asia Central, Mongolia y Rusia asiática -> Altan
  KZ: "Altan", UZ: "Altan", TM: "Altan", KG: "Altan", TJ: "Altan", MN: "Altan",
  // China, Taiwán, Hong Kong y Macao -> Tianlu
  CN: "Tianlu", TW: "Tianlu", HK: "Tianlu", MO: "Tianlu",
  // Japón y Coreas -> Seiryō
  JP: "Seiryō", KR: "Seiryō", KP: "Seiryō",
  // Sudeste Asiático -> Suwannara
  TH: "Suwannara", VN: "Suwannara", LA: "Suwannara", KH: "Suwannara", MM: "Suwannara",
  MY: "Suwannara", SG: "Suwannara", ID: "Suwannara", PH: "Suwannara", BN: "Suwannara", TL: "Suwannara",
  // Oceanía -> Warrin
  AU: "Warrin", NZ: "Warrin", PG: "Warrin", FJ: "Warrin", SB: "Warrin", VU: "Warrin",
  NC: "Warrin", PF: "Warrin", WS: "Warrin", TO: "Warrin", TV: "Warrin", KI: "Warrin",
  MH: "Warrin", FM: "Warrin", NR: "Warrin", PW: "Warrin", CK: "Warrin", NU: "Warrin",
  TK: "Warrin", WF: "Warrin", GU: "Warrin", MP: "Warrin", AS: "Warrin", NF: "Warrin",
  CX: "Warrin", CC: "Warrin", HM: "Warrin", UM: "Warrin"
};

function obtenerAcademiaPorPais(codigoIso2) {
  const nombreAcademia = PAIS_A_ACADEMIA[(codigoIso2 || "").toUpperCase()] || "Alcázar de Arvena";
  if (typeof academias !== "undefined" && Array.isArray(academias)) {
    return academias.find((a) => a.name === nombreAcademia) || academias[0];
  }
  return { name: nombreAcademia, city: "", category: "", description: "" };
}

const ORDENES_REVERBERACION = ["ELYN", "THYREN", "KAER", "SERATH", "ORETH"];

const preguntasQuiz = [
  // 1. PERCEPCIÓN (1 - 8)
  {
    seccion: "PERCEPCIÓN",
    pregunta: "1. Cuando llegas a un lugar completamente desconocido, ¿qué aspecto de tu entorno identificas con mayor facilidad?",
    opciones: [
      { texto: "A. La distribución del espacio, los accesos y las posibles salidas.", pesos: { Velar: 3, Rhyon: 2, Althea: 1 } },
      { texto: "B. La iluminación, los contrastes y las zonas de penumbra.", pesos: { Caelis: 3, Nyra: 2, Sylene: 1 } },
      { texto: "C. Las variaciones de temperatura, humedad y corrientes de aire.", pesos: { Aeryn: 3, Kairos: 2, Nareth: 1 } },
      { texto: "D. Los sonidos, los movimientos y su procedencia.", pesos: { Rhyon: 3, Elara: 2, Velar: 1 } },
      { texto: "E. Los límites del espacio y los puntos por los que se podría acceder a él.", pesos: { Althea: 3, Velar: 2, Rhyon: 1 } }
    ]
  },
  {
    seccion: "PERCEPCIÓN",
    pregunta: "2. Si pudieras observar un acontecimiento del pasado del que apenas se conserva información, ¿qué aspecto te interesaría descubrir?",
    opciones: [
      { texto: "A. Los recuerdos de quienes lo presenciaron.", pesos: { Erevia: 3, Elara: 2, Thessara: 1 } },
      { texto: "B. Los rastros que dejaron las personas que ya no están vivas.", pesos: { Thessara: 3, Erevia: 2, Noxara: 1 } },
      { texto: "C. La información que fue deliberadamente omitida de los registros.", pesos: { Noxara: 3, Maeris: 2, Zarek: 1 } },
      { texto: "D. Las circunstancias que hicieron posible que sucediera de aquella manera y no de otra.", pesos: { Orvan: 3, Edras: 2, Maeris: 1 } },
      { texto: "E. Los sonidos, las imágenes y las sensaciones que permitirían recrear aquel momento.", pesos: { Elara: 3, Zarek: 2, Erevia: 1 } }
    ]
  },
  {
    seccion: "PERCEPCIÓN",
    pregunta: "3. Cuando realizas una actividad física exigente, ¿qué señales de tu cuerpo reconoces con mayor facilidad?",
    opciones: [
      { texto: "A. Los cambios en mis pulsaciones y mi circulación.", pesos: { Vorath: 3, Solkar: 2, Tharek: 1 } },
      { texto: "B. La aparición, localización e intensidad de las molestias físicas.", pesos: { Draeven: 3, Lysara: 2, Vorath: 1 } },
      { texto: "C. El calor que genera mi cuerpo y sus variaciones.", pesos: { Kairos: 3, Vorath: 2, Solkar: 1 } },
      { texto: "D. Mis reservas de energía y mi capacidad para mantener el esfuerzo.", pesos: { Solkar: 3, Tharek: 2, Lysara: 1 } },
      { texto: "E. La evolución de mi recuperación después del esfuerzo o de una lesión.", pesos: { Lysara: 3, Draeven: 2, Vorath: 1 } }
    ]
  },
  {
    seccion: "PERCEPCIÓN",
    pregunta: "4. Cuando observas a varias personas interactuando, ¿qué aspecto de la situación te resulta más fácil interpretar?",
    opciones: [
      { texto: "A. La cercanía afectiva que existe entre ellas.", pesos: { Vesra: 3, Elara: 2, Sethris: 1 } },
      { texto: "B. Las contradicciones entre sus palabras y sus verdaderas intenciones.", pesos: { Maeris: 3, Noxara: 2, Zarek: 1 } },
      { texto: "C. Las tensiones que podrían desembocar en un enfrentamiento.", pesos: { Sethris: 3, Tharek: 2, Vesra: 1 } },
      { texto: "D. La influencia que ejercen unas sobre las decisiones y acciones de otras.", pesos: { Malach: 3, Vesra: 2, Sethris: 1 } },
      { texto: "E. Los cambios en su comportamiento cuando perciben una amenaza.", pesos: { Tharek: 3, Rhyon: 2, Maeris: 1 } }
    ]
  },
  {
    seccion: "PERCEPCIÓN",
    pregunta: "5. Si tuvieras que observar un fenómeno natural durante un periodo prolongado, ¿cuál crees que comprenderías con mayor facilidad?",
    opciones: [
      { texto: "A. El comportamiento de las corrientes de agua al encontrarse con diferentes obstáculos.", pesos: { Nareth: 3, Aeryn: 2, Velar: 1 } },
      { texto: "B. Los cambios atmosféricos que preceden a una tormenta.", pesos: { Aeryn: 3, Nareth: 2, Kairos: 1 } },
      { texto: "C. La transformación de los materiales al exponerse a distintas temperaturas.", pesos: { Kairos: 3, Solkar: 2, Edras: 1 } },
      { texto: "D. La repetición de ciclos naturales y las variaciones que se producen entre ellos.", pesos: { Sylene: 3, Edras: 2, Nareth: 1 } },
      { texto: "E. La relación entre la exposición solar, el calor y la acumulación de energía.", pesos: { Solkar: 3, Kairos: 2, Caelis: 1 } }
    ]
  },
  {
    seccion: "PERCEPCIÓN",
    pregunta: "6. Si tuvieras que interpretar una escena con muy poca iluminación, ¿qué aspecto crees que distinguirías mejor?",
    opciones: [
      { texto: "A. Las siluetas y la extensión de las sombras.", pesos: { Nyra: 3, Caelis: 2, Velar: 1 } },
      { texto: "B. Los pequeños focos de luz y los contrastes que generan.", pesos: { Caelis: 3, Nyra: 2, Elara: 1 } },
      { texto: "C. Los detalles del entorno una vez que mis ojos se hayan adaptado a la oscuridad.", pesos: { Sylene: 3, Rhyon: 2, Nyra: 1 } },
      { texto: "D. Los sonidos y movimientos que no puedo identificar visualmente.", pesos: { Rhyon: 3, Sylene: 2, Elara: 1 } },
      { texto: "E. Las formas que parecen representar algo distinto de lo que realmente son.", pesos: { Zarek: 3, Caelis: 2, Edras: 1 } }
    ]
  },
  {
    seccion: "PERCEPCIÓN",
    pregunta: "7. Cuando observas a alguien realizar una actividad que requiere mucha precisión, ¿qué aspecto de su ejecución reconoces con mayor facilidad?",
    opciones: [
      { texto: "A. La coordinación y la rapidez de sus movimientos.", pesos: { Tharek: 3, Rhyon: 2, Solkar: 1 } },
      { texto: "B. La relación entre sus decisiones y las acciones que realiza.", pesos: { Malach: 3, Edras: 2, Tharek: 1 } },
      { texto: "C. La trayectoria de sus movimientos y las distancias que calcula.", pesos: { Velar: 3, Nareth: 2, Tharek: 1 } },
      { texto: "D. Las señales físicas que indican que está experimentando alguna molestia.", pesos: { Draeven: 3, Vorath: 2, Lysara: 1 } },
      { texto: "E. Los errores que podrían producirse y las circunstancias que aumentarían su probabilidad.", pesos: { Orvan: 3, Edras: 2, Maeris: 1 } }
    ]
  },
  {
    seccion: "PERCEPCIÓN",
    pregunta: "8. Cuando observas un fenómeno que no comprendes, ¿qué te resulta más intuitivo?",
    opciones: [
      { texto: "A. Identificar los patrones y las reglas que podrían explicar su funcionamiento.", pesos: { Edras: 3, Orvan: 2, Sylene: 1 } },
      { texto: "B. Reconocer qué información falta para comprenderlo por completo.", pesos: { Noxara: 3, Edras: 2, Maeris: 1 } },
      { texto: "C. Distinguir entre lo que estoy percibiendo y lo que realmente está sucediendo.", pesos: { Zarek: 3, Maeris: 2, Caelis: 1 } },
      { texto: "D. Reconstruir mentalmente lo que he observado para identificar posibles cambios.", pesos: { Erevia: 3, Edras: 2, Zarek: 1 } },
      { texto: "E. Representar mediante imágenes, sonidos o formas aquello que no consigo explicar con palabras.", pesos: { Elara: 3, Zarek: 2, Erevia: 1 } }
    ]
  },

  // 2. APTITUDES (9 - 18)
  {
    seccion: "APTITUDES",
    pregunta: "9. ¿Cuál de estas actividades consideras que se te da mejor?",
    opciones: [
      { texto: "A. Dibujar, cantar, escribir o crear.", pesos: { Elara: 3, Zarek: 2, Caelis: 1 } },
      { texto: "B. Resolver acertijos y problemas de lógica.", pesos: { Edras: 3, Orvan: 2, Noxara: 1 } },
      { texto: "C. Encontrar objetos perdidos.", pesos: { Rhyon: 3, Noxara: 2, Velar: 1 } },
      { texto: "D. Recordar conversaciones y experiencias.", pesos: { Erevia: 3, Elara: 2, Vesra: 1 } },
      { texto: "E. Orientarme en lugares desconocidos.", pesos: { Velar: 3, Rhyon: 2, Althea: 1 } }
    ]
  },
  {
    seccion: "APTITUDES",
    pregunta: "10. ¿Qué actividad física crees que se te daría mejor?",
    opciones: [
      { texto: "A. Nadar o bucear.", pesos: { Nareth: 3, Solkar: 2, Vorath: 1 } },
      { texto: "B. Practicar un deporte de reacción rápida.", pesos: { Tharek: 3, Rhyon: 2, Solkar: 1 } },
      { texto: "C. Realizar ejercicios de resistencia.", pesos: { Solkar: 3, Vorath: 2, Lysara: 1 } },
      { texto: "D. Practicar ejercicios de precisión y coordinación.", pesos: { Tharek: 3, Velar: 2, Rhyon: 1 } },
      { texto: "E. Mantener el equilibrio sobre superficies inestables.", pesos: { Velar: 3, Tharek: 2, Nareth: 1 } }
    ]
  },
  {
    seccion: "APTITUDES",
    pregunta: "11. Si tuvieras que aprender una de estas disciplinas, ¿cuál crees que te resultaría más sencilla?",
    opciones: [
      { texto: "A. Primeros auxilios.", pesos: { Lysara: 3, Vorath: 2, Draeven: 1 } },
      { texto: "B. Fotografía.", pesos: { Caelis: 3, Nyra: 2, Elara: 1 } },
      { texto: "C. Meteorología.", pesos: { Aeryn: 3, Nareth: 2, Kairos: 1 } },
      { texto: "D. Astronomía.", pesos: { Sylene: 3, Solkar: 2, Edras: 1 } },
      { texto: "E. Ilusionismo.", pesos: { Zarek: 3, Elara: 2, Noxara: 1 } }
    ]
  },
  {
    seccion: "APTITUDES",
    pregunta: "12. Cuando trabajas en grupo, ¿qué tarea se te da mejor?",
    opciones: [
      { texto: "A. Coordinar las acciones de los demás.", pesos: { Malach: 3, Tharek: 2, Sethris: 1 } },
      { texto: "B. Detectar desacuerdos antes de que se manifiesten.", pesos: { Sethris: 3, Maeris: 2, Vesra: 1 } },
      { texto: "C. Identificar quién se siente desplazado.", pesos: { Vesra: 3, Sethris: 2, Elara: 1 } },
      { texto: "D. Comprobar que todos cumplen lo acordado.", pesos: { Maeris: 3, Malach: 2, Erevia: 1 } },
      { texto: "E. Preparar y organizar el espacio de trabajo.", pesos: { Althea: 3, Velar: 2, Edras: 1 } }
    ]
  },
  {
    seccion: "APTITUDES",
    pregunta: "13. ¿Cuál de estas tareas manuales crees que aprenderías con mayor facilidad?",
    opciones: [
      { texto: "A. Trabajar con vidrio o metal mediante calor.", pesos: { Kairos: 3, Solkar: 2, Edras: 1 } },
      { texto: "B. Construir un refugio resistente.", pesos: { Althea: 3, Velar: 2, Aeryn: 1 } },
      { texto: "C. Crear juegos de luces y sombras.", pesos: { Nyra: 3, Caelis: 2, Zarek: 1 } },
      { texto: "D. Diseñar mecanismos que funcionen mediante agua.", pesos: { Nareth: 3, Edras: 2, Aeryn: 1 } },
      { texto: "E. Reproducir una imagen con gran precisión.", pesos: { Elara: 3, Erevia: 2, Zarek: 1 } }
    ]
  },
  {
    seccion: "APTITUDES",
    pregunta: "14. Si tuvieras que participar en una investigación histórica, ¿qué tarea elegirías por considerarla más cercana a tus capacidades?",
    opciones: [
      { texto: "A. Reconstruir una historia a partir de testimonios.", pesos: { Erevia: 3, Edras: 2, Elara: 1 } },
      { texto: "B. Localizar documentos que han sido escondidos.", pesos: { Noxara: 3, Rhyon: 2, Edras: 1 } },
      { texto: "C. Identificar los rastros dejados por personas fallecidas.", pesos: { Thessara: 3, Rhyon: 2, Erevia: 1 } },
      { texto: "D. Detectar testimonios falsos o contradictorios.", pesos: { Maeris: 3, Zarek: 2, Noxara: 1 } },
      { texto: "E. Reconstruir el recorrido que siguió una persona.", pesos: { Rhyon: 3, Velar: 2, Thessara: 1 } }
    ]
  },
  {
    seccion: "APTITUDES",
    pregunta: "15. ¿Qué aspecto del funcionamiento del cuerpo humano crees que comprenderías mejor?",
    opciones: [
      { texto: "A. La circulación sanguínea.", pesos: { Vorath: 3, Lysara: 2, Solkar: 1 } },
      { texto: "B. La cicatrización y recuperación de tejidos.", pesos: { Lysara: 3, Vorath: 2, Draeven: 1 } },
      { texto: "C. El origen y la transmisión del dolor.", pesos: { Draeven: 3, Lysara: 2, Vorath: 1 } },
      { texto: "D. La regulación de la temperatura corporal.", pesos: { Kairos: 3, Vorath: 2, Solkar: 1 } },
      { texto: "E. La relación entre las órdenes del cerebro y el movimiento.", pesos: { Malach: 3, Tharek: 2, Edras: 1 } }
    ]
  },
  {
    seccion: "APTITUDES",
    pregunta: "16. Si tuvieras que desenvolverte en plena naturaleza, ¿qué tarea crees que realizarías mejor?",
    opciones: [
      { texto: "A. Encontrar un lugar seguro donde refugiarme.", pesos: { Althea: 3, Velar: 2, Nyra: 1 } },
      { texto: "B. Reconocer huellas y seguir rastros.", pesos: { Rhyon: 3, Velar: 2, Noxara: 1 } },
      { texto: "C. Orientarme durante la noche.", pesos: { Sylene: 3, Nyra: 2, Velar: 1 } },
      { texto: "D. Prever cambios meteorológicos.", pesos: { Aeryn: 3, Sylene: 2, Edras: 1 } },
      { texto: "E. Encontrar y aprovechar fuentes de agua.", pesos: { Nareth: 3, Rhyon: 2, Althea: 1 } }
    ]
  },
  {
    seccion: "APTITUDES",
    pregunta: "17. ¿En cuál de estas pruebas crees que obtendrías mejores resultados?",
    opciones: [
      { texto: "A. Predecir el resultado más probable de una situación.", pesos: { Orvan: 3, Edras: 2, Maeris: 1 } },
      { texto: "B. Descubrir cómo funciona un truco de magia.", pesos: { Zarek: 3, Noxara: 2, Elara: 1 } },
      { texto: "C. Reconocer patrones que se repiten con el tiempo.", pesos: { Sylene: 3, Edras: 2, Orvan: 1 } },
      { texto: "D. Identificar objetos o formas en condiciones de poca luz.", pesos: { Nyra: 3, Sylene: 2, Caelis: 1 } },
      { texto: "E. Calcular cuánta energía puede aprovecharse de una fuente de luz solar.", pesos: { Solkar: 3, Caelis: 2, Kairos: 1 } }
    ]
  },
  {
    seccion: "APTITUDES",
    pregunta: "18. Si participaras en una representación teatral, ¿qué función crees que desempeñarías mejor?",
    opciones: [
      { texto: "A. Transmitir emociones al público mediante la interpretación.", pesos: { Elara: 3, Vesra: 2, Zarek: 1 } },
      { texto: "B. Crear efectos visuales que parezcan reales.", pesos: { Zarek: 3, Caelis: 2, Nyra: 1 } },
      { texto: "C. Coordinar las acciones de los intérpretes.", pesos: { Malach: 3, Tharek: 2, Elara: 1 } },
      { texto: "D. Representar la relación afectiva entre dos personajes.", pesos: { Vesra: 3, Elara: 2, Sethris: 1 } },
      { texto: "E. Reconstruir la presencia de un personaje histórico fallecido a partir de los rastros que dejó.", pesos: { Thessara: 3, Erevia: 2, Elara: 1 } }
    ]
  },

  // 3. AFINIDAD (19 - 26)
  {
    seccion: "AFINIDAD",
    pregunta: "19. Si pudieras comprender algo que normalmente escapa a tus sentidos, ¿qué elegirías?",
    opciones: [
      { texto: "A. Las huellas que dejan quienes ya no están.", pesos: { Thessara: 3, Erevia: 2, Noxara: 1 } },
      { texto: "B. Las tensiones que existen entre las personas.", pesos: { Sethris: 3, Maeris: 2, Vesra: 1 } },
      { texto: "C. El dolor que alguien experimenta sin manifestarlo.", pesos: { Draeven: 3, Lysara: 2, Vorath: 1 } },
      { texto: "D. Los límites invisibles que protegen un lugar.", pesos: { Althea: 3, Nyra: 2, Velar: 1 } },
      { texto: "E. Las posibilidades que encierra un acontecimiento antes de producirse.", pesos: { Orvan: 3, Sylene: 2, Edras: 1 } }
    ]
  },
  {
    seccion: "AFINIDAD",
    pregunta: "20. ¿Cuál de estos fenómenos despierta más tu curiosidad?",
    opciones: [
      { texto: "A. El latido que mantiene vivo un organismo.", pesos: { Vorath: 3, Draeven: 2, Lysara: 1 } },
      { texto: "B. La capacidad del cuerpo para recuperarse de una herida.", pesos: { Lysara: 3, Vorath: 2, Draeven: 1 } },
      { texto: "C. La posibilidad de que algo de nosotros permanezca después de morir.", pesos: { Thessara: 3, Erevia: 2, Noxara: 1 } },
      { texto: "D. El instante en que una decisión se convierte en una acción.", pesos: { Malach: 3, Tharek: 2, Sethris: 1 } },
      { texto: "E. La forma en que un vínculo entre dos personas cambia con el tiempo.", pesos: { Vesra: 3, Sethris: 2, Maeris: 1 } }
    ]
  },
  {
    seccion: "AFINIDAD",
    pregunta: "21. ¿En cuál de estas situaciones te resultaría más interesante detenerte a observar?",
    opciones: [
      { texto: "A. Un material que cambia de forma al calentarse.", pesos: { Kairos: 3, Aeryn: 2, Solkar: 1 } },
      { texto: "B. El agua abriéndose paso entre las rocas.", pesos: { Nareth: 3, Aeryn: 2, Althea: 1 } },
      { texto: "C. Las sombras transformándose a medida que anochece.", pesos: { Nyra: 3, Caelis: 2, Sylene: 1 } },
      { texto: "D. Un refugio que permanece intacto frente a la naturaleza.", pesos: { Althea: 3, Rhyon: 2, Velar: 1 } },
      { texto: "E. Una pequeña decisión que cambia por completo el desarrollo de los acontecimientos.", pesos: { Orvan: 3, Malach: 2, Sethris: 1 } }
    ]
  },
  {
    seccion: "AFINIDAD",
    pregunta: "22. Cuando lees una novela o ves una película, ¿qué aspecto de las relaciones entre los personajes despierta más tu interés?",
    opciones: [
      { texto: "A. El origen de sus rivalidades.", pesos: { Sethris: 3, Vesra: 2, Maeris: 1 } },
      { texto: "B. La influencia que ejercen sobre las decisiones de los demás.", pesos: { Malach: 3, Sethris: 2, Tharek: 1 } },
      { texto: "C. La diferencia entre lo que dicen y sus verdaderas intenciones.", pesos: { Maeris: 3, Noxara: 2, Vesra: 1 } },
      { texto: "D. La evolución de sus vínculos afectivos.", pesos: { Vesra: 3, Malach: 2, Sethris: 1 } },
      { texto: "E. La manera en que reaccionan ante el peligro.", pesos: { Tharek: 3, Draeven: 2, Althea: 1 } }
    ]
  },
  {
    seccion: "AFINIDAD",
    pregunta: "23. Si pudieras obtener una respuesta sobre uno de estos misterios, ¿cuál escogerías?",
    opciones: [
      { texto: "A. Qué permanece de una persona después de su muerte.", pesos: { Thessara: 3, Noxara: 2, Erevia: 1 } },
      { texto: "B. Por qué podemos sentir dolor incluso cuando una herida ha desaparecido.", pesos: { Draeven: 3, Vorath: 2, Lysara: 1 } },
      { texto: "C. Cómo consigue un organismo regenerarse.", pesos: { Lysara: 3, Draeven: 2, Vorath: 1 } },
      { texto: "D. Por qué una pequeña variación puede cambiar un acontecimiento por completo.", pesos: { Orvan: 3, Sylene: 2, Aeryn: 1 } },
      { texto: "E. Qué verdades permanecen ocultas tras una historia aparentemente conocida.", pesos: { Noxara: 3, Thessara: 2, Maeris: 1 } }
    ]
  },
  {
    seccion: "AFINIDAD",
    pregunta: "24. ¿Cuál de estas escenas de la naturaleza te resulta más fascinante?",
    opciones: [
      { texto: "A. Un refugio que resiste en mitad de una tormenta.", pesos: { Althea: 3, Nyra: 2, Rhyon: 1 } },
      { texto: "B. El instante en que un relámpago atraviesa el cielo.", pesos: { Aeryn: 3, Nareth: 2, Kairos: 1 } },
      { texto: "C. El calor del sol transformando lentamente un paisaje.", pesos: { Kairos: 3, Solkar: 2, Caelis: 1 } },
      { texto: "D. Una corriente de agua que modifica el terreno a su paso.", pesos: { Nareth: 3, Althea: 2, Aeryn: 1 } },
      { texto: "E. Un paisaje nocturno iluminado únicamente por la luna.", pesos: { Sylene: 3, Nyra: 2, Thessara: 1 } }
    ]
  },
  {
    seccion: "AFINIDAD",
    pregunta: "25. ¿Cuál de estas experiencias te gustaría comprender desde una perspectiva diferente?",
    opciones: [
      { texto: "A. Sentir cómo cambia el pulso de un organismo.", pesos: { Vorath: 3, Lysara: 2, Draeven: 1 } },
      { texto: "B. Comprender cómo una sensación física puede aumentar o desaparecer.", pesos: { Draeven: 3, Vorath: 2, Lysara: 1 } },
      { texto: "C. Descubrir qué huellas deja una vida cuando llega a su fin.", pesos: { Thessara: 3, Noxara: 2, Erevia: 1 } },
      { texto: "D. Percibir cómo una tensión imperceptible acaba convirtiéndose en un conflicto.", pesos: { Sethris: 3, Vesra: 2, Malach: 1 } },
      { texto: "E. Descubrir cómo el azar puede alterar el curso de una situación.", pesos: { Orvan: 3, Maeris: 2, Edras: 1 } }
    ]
  },
  {
    seccion: "AFINIDAD",
    pregunta: "26. Si pudieras presenciar un fenómeno extraordinario, ¿cuál elegirías?",
    opciones: [
      { texto: "A. Un espacio que cambia por completo al variar su iluminación.", pesos: { Caelis: 3, Nyra: 2, Sylene: 1 } },
      { texto: "B. Una verdad que sale a la luz después de permanecer oculta durante años.", pesos: { Maeris: 3, Vesra: 2, Noxara: 1 } },
      { texto: "C. El instante en que una voluntad consigue imponerse sobre otra.", pesos: { Malach: 3, Sethris: 2, Tharek: 1 } },
      { texto: "D. Una barrera invisible que permanece intacta frente a una fuerza natural.", pesos: { Althea: 3, Aeryn: 2, Nareth: 1 } },
      { texto: "E. Un acontecimiento aparentemente imposible que termina sucediendo.", pesos: { Orvan: 3, Thessara: 2, Kairos: 1 } }
    ]
  },

  // 4. PRIMERA REVERBERACIÓN (27 - 30)
  {
    seccion: "PRIMERA REVERBERACIÓN — RECUERDO",
    pregunta: "27. RECUERDO - Mientras esperas tu turno, recuerdas la primera ocasión en la que se manifestó tu Resonancia. ¿Qué recuerdo destaca?",
    reverberacion: true,
    porOrden: {
      ELYN: [
        { texto: "Kairos - Una llama que reaccionó a mis emociones.", divinidad: "Kairos" },
        { texto: "Caelis - Una luz que apareció inesperadamente.", divinidad: "Caelis" },
        { texto: "Solkar - Una energía inexplicable al permanecer bajo el sol.", divinidad: "Solkar" },
        { texto: "Lysara - Una herida que sanó antes de lo esperado.", divinidad: "Lysara" },
        { texto: "Vorath - La primera vez que percibí pulsaciones ajenas.", divinidad: "Vorath" }
      ],
      THYREN: [
        { texto: "Nareth - El agua moviéndose sin que nadie la tocara.", divinidad: "Nareth" },
        { texto: "Rhyon - Haber seguido un rastro de manera instintiva.", divinidad: "Rhyon" },
        { texto: "Sylene - Una noche en la que pude ver con absoluta claridad.", divinidad: "Sylene" },
        { texto: "Althea - La sensación de que alguien había entrado en mi espacio.", divinidad: "Althea" },
        { texto: "Aeryn - Una corriente de aire que surgió a mi alrededor.", divinidad: "Aeryn" }
      ],
      KAER: [
        { texto: "Edras - Haber comprendido algo que nunca me habían explicado.", divinidad: "Edras" },
        { texto: "Velar - Haber encontrado el camino en un lugar desconocido.", divinidad: "Velar" },
        { texto: "Elara - Un sonido que surgió de mi imaginación.", divinidad: "Elara" },
        { texto: "Erevia - Un recuerdo que no me pertenecía.", divinidad: "Erevia" },
        { texto: "Zarek - Algo que cambió de apariencia sin explicación.", divinidad: "Zarek" }
      ],
      SERATH: [
        { texto: "Tharek - Una reacción extraordinariamente rápida ante el peligro.", divinidad: "Tharek" },
        { texto: "Maeris - Haber reconocido una mentira sin necesidad de pruebas.", divinidad: "Maeris" },
        { texto: "Vesra - Haber percibido un sentimiento ajeno con absoluta claridad.", divinidad: "Vesra" },
        { texto: "Orvan - Un acontecimiento improbable que se produjo inesperadamente.", divinidad: "Orvan" },
        { texto: "Sethris - Haber percibido un conflicto antes de que comenzara.", divinidad: "Sethris" }
      ],
      ORETH: [
        { texto: "Thessara - Haber percibido la presencia de alguien fallecido.", divinidad: "Thessara" },
        { texto: "Nyra - Una sombra que se movió por sí sola.", divinidad: "Nyra" },
        { texto: "Noxara - Haber percibido que alguien ocultaba información.", divinidad: "Noxara" },
        { texto: "Draeven - Haber sentido el dolor de otra persona.", divinidad: "Draeven" },
        { texto: "Malach - Una orden que alguien obedeció de forma involuntaria.", divinidad: "Malach" }
      ]
    }
  },
  {
    seccion: "PRIMERA REVERBERACIÓN — CONCENTRACIÓN",
    pregunta: "28. CONCENTRACIÓN - Una vez dentro del círculo, te preparas para canalizar tu Resonancia. ¿En qué concentras tu atención?",
    reverberacion: true,
    porOrden: {
      ELYN: [
        { texto: "Kairos - En el calor de mis manos.", divinidad: "Kairos" },
        { texto: "Caelis - En la luz de mi entorno.", divinidad: "Caelis" },
        { texto: "Solkar - En la energía solar acumulada en mi cuerpo.", divinidad: "Solkar" },
        { texto: "Lysara - En la recuperación del cuerpo.", divinidad: "Lysara" },
        { texto: "Vorath - En el ritmo de la sangre.", divinidad: "Vorath" }
      ],
      THYREN: [
        { texto: "Nareth - En el movimiento del agua.", divinidad: "Nareth" },
        { texto: "Rhyon - En los estímulos que perciben mis sentidos.", divinidad: "Rhyon" },
        { texto: "Sylene - En la influencia de la luna sobre mis sentidos.", divinidad: "Sylene" },
        { texto: "Althea - En los límites del espacio que me rodea.", divinidad: "Althea" },
        { texto: "Aeryn - En el movimiento del aire.", divinidad: "Aeryn" }
      ],
      KAER: [
        { texto: "Edras - En las conexiones entre distintas informaciones.", divinidad: "Edras" },
        { texto: "Velar - En las distancias y los caminos que hay a mi alrededor.", divinidad: "Velar" },
        { texto: "Elara - En los sonidos y las imágenes que deseo proyectar.", divinidad: "Elara" },
        { texto: "Erevia - En las imágenes almacenadas en la memoria.", divinidad: "Erevia" },
        { texto: "Zarek - En la imagen que tengo frente a mí.", divinidad: "Zarek" }
      ],
      SERATH: [
        { texto: "Tharek - En los reflejos y la coordinación corporal de las personas que hay delante de mí.", divinidad: "Tharek" },
        { texto: "Maeris - En la sinceridad de las palabras de quién me habla.", divinidad: "Maeris" },
        { texto: "Vesra - En los vínculos afectivos que percibo.", divinidad: "Vesra" },
        { texto: "Orvan - En los posibles resultados de una acción.", divinidad: "Orvan" },
        { texto: "Sethris - En las tensiones entre las personas que me rodean.", divinidad: "Sethris" }
      ],
      ORETH: [
        { texto: "Thessara - En los rastros que pueden dejar los muertos.", divinidad: "Thessara" },
        { texto: "Nyra - En las sombras que me rodean.", divinidad: "Nyra" },
        { texto: "Noxara - En aquello que permanece escondido a simple vista.", divinidad: "Noxara" },
        { texto: "Draeven - En el dolor de todos aquellos que se encuentran a mi alrededor.", divinidad: "Draeven" },
        { texto: "Malach - En la voluntad de la persona que tengo delante.", divinidad: "Malach" }
      ]
    }
  },
  {
    seccion: "PRIMERA REVERBERACIÓN — MANIFESTACIÓN",
    pregunta: "29. MANIFESTACIÓN - No necesitas impresionar a nadie. Basta con una pequeña manifestación de tu Vínculo. ¿Cuál te resultaría más natural?",
    reverberacion: true,
    porOrden: {
      ELYN: [
        { texto: "Kairos - Generar una pequeña llama.", divinidad: "Kairos" },
        { texto: "Caelis - Crear una pequeña esfera de luz.", divinidad: "Caelis" },
        { texto: "Solkar - Liberar una pequeña cantidad de energia solar acumulada.", divinidad: "Solkar" },
        { texto: "Lysara - Acelerar la recuperación de una pequeña lesión.", divinidad: "Lysara" },
        { texto: "Vorath - Percibir las pulsaciones de otra persona.", divinidad: "Vorath" }
      ],
      THYREN: [
        { texto: "Nareth - Elevar unas gotas de agua.", divinidad: "Nareth" },
        { texto: "Rhyon - Identificar un rastro reciente.", divinidad: "Rhyon" },
        { texto: "Sylene - Agudizar mi visión nocturna.", divinidad: "Sylene" },
        { texto: "Althea - Crear una pequeña barrera.", divinidad: "Althea" },
        { texto: "Aeryn - Desviar una corriente de aire.", divinidad: "Aeryn" }
      ],
      KAER: [
        { texto: "Edras - Interpretar un texto que me entreguen.", divinidad: "Edras" },
        { texto: "Velar - Identificar una ruta de la academia sin recorrerla.", divinidad: "Velar" },
        { texto: "Elara - Proyectar una breve melodía.", divinidad: "Elara" },
        { texto: "Erevia - Compartir un breve recuerdo propio.", divinidad: "Erevia" },
        { texto: "Zarek - Alterar ligeramente la apariencia de un objeto.", divinidad: "Zarek" }
      ],
      SERATH: [
        { texto: "Tharek - Agudizar momentáneamente mis reflejos.", divinidad: "Tharek" },
        { texto: "Maeris - Distinguir una afirmación verdadera de una mentira consciente que alguien me relate.", divinidad: "Maeris" },
        { texto: "Vesra - Percibir el afecto existente entre dos personas.", divinidad: "Vesra" },
        { texto: "Orvan - Inclinar el resultado de una tirada de dados.", divinidad: "Orvan" },
        { texto: "Sethris - Identificar una tensión que no se ha expresado.", divinidad: "Sethris" }
      ],
      ORETH: [
        { texto: "Thessara - Percibir un eco residual, si está presente.", divinidad: "Thessara" },
        { texto: "Nyra - Extender una sombra sobre la piedra.", divinidad: "Nyra" },
        { texto: "Noxara - Sellar un secreto propio en un sobre o caja.", divinidad: "Noxara" },
        { texto: "Draeven - Reducir una molestia fisica con consentimiento.", divinidad: "Draeven" },
        { texto: "Malach - Interrumpir brevemente un movimiento acordado con otra persona.", divinidad: "Malach" }
      ]
    }
  },
  {
    seccion: "PRIMERA REVERBERACIÓN — APRENDIZAJE",
    pregunta: "30. APRENDIZAJE - Antes de recibir la corbata que determinará a qué Orden perteneces, piensas en todo lo que aprenderás en la academia. ¿Qué aspecto de tu Resonancia te gustaría perfeccionar?",
    reverberacion: true,
    porOrden: {
      ELYN: [
        { texto: "Kairos - Controlar la temperatura con precisión.", divinidad: "Kairos" },
        { texto: "Caelis - Concentrar y dirigir la luz.", divinidad: "Caelis" },
        { texto: "Solkar - Aprovechar mejor la energía del sol.", divinidad: "Solkar" },
        { texto: "Lysara - Regenerar tejidos con mayor precisión.", divinidad: "Lysara" },
        { texto: "Vorath - Controlar la circulación sanguínea.", divinidad: "Vorath" }
      ],
      THYREN: [
        { texto: "Nareth - Dirigir corrientes de mayor tamaño.", divinidad: "Nareth" },
        { texto: "Rhyon - Perfeccionar mis capacidades de rastreo.", divinidad: "Rhyon" },
        { texto: "Sylene - Comprender y aprovechar los ciclos lunares.", divinidad: "Sylene" },
        { texto: "Althea - Proteger espacios de mayor extensión.", divinidad: "Althea" },
        { texto: "Aeryn - Dirigir las fuerzas atmosféricas.", divinidad: "Aeryn" }
      ],
      KAER: [
        { texto: "Edras - Comprender información cada vez más compleja.", divinidad: "Edras" },
        { texto: "Velar - Orientarme en espacios cada vez más complejos.", divinidad: "Velar" },
        { texto: "Elara - Dar forma sensorial a mis creaciones.", divinidad: "Elara" },
        { texto: "Erevia - Recuperar y explorar recuerdos con precisión.", divinidad: "Erevia" },
        { texto: "Zarek - Modificar aquello que otros perciben.", divinidad: "Zarek" }
      ],
      SERATH: [
        { texto: "Tharek - Controlar la influencia combativa.", divinidad: "Tharek" },
        { texto: "Maeris - Percibir intenciones y rupturas de juramentos.", divinidad: "Maeris" },
        { texto: "Vesra - Comprender las variaciones de los vínculos emocionales.", divinidad: "Vesra" },
        { texto: "Orvan - Influir con precisión sobre la probabilidad.", divinidad: "Orvan" },
        { texto: "Sethris - Comprender y controlar la intensidad de los conflictos.", divinidad: "Sethris" }
      ],
      ORETH: [
        { texto: "Thessara - Interpretar los rastros de quienes han fallecido.", divinidad: "Thessara" },
        { texto: "Nyra - Manipular las sombras de mi entorno.", divinidad: "Nyra" },
        { texto: "Noxara - Contener y proteger información mediante la Resonancia.", divinidad: "Noxara" },
        { texto: "Draeven - Controlar la intensidad y transferencia del dolor.", divinidad: "Draeven" },
        { texto: "Malach - Ejercer la dominación de manera precisa y limitada.", divinidad: "Malach" }
      ]
    }
  }
];