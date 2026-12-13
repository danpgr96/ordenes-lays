const academias = [
  {
    id: "veynhall",
    name: "Veynhall",
    city: "Dartmoor, Devon, Inglaterra",
    category: "Reino Unido e Irlanda",
    lat: 50.5719,
    lng: -3.9206,
    description: "Situada entre los páramos de Dartmoor, Veynhall es conocida por su arquitectura gótica, su tradición académica y su importancia en la historia de la sociedad resonante europea. Destaca por admitir cada año a numerosos estudiantes procedentes de familias no resonantes.",
    url: "https://ejemplo.com/veynhall"
  },
  {
    id: "montreval",
    name: "Montreval",
    city: "Alpes franceses, Francia",
    category: "Francia, Bélgica, Luxemburgo, Suiza francófona y Mónaco",
    lat: 45.8326,
    lng: 6.8652,
    description: "Construida sobre una antigua fortaleza alpina, Montreval goza de un gran prestigio entre las familias resonantes europeas. Es especialmente reconocida por sus estudios de legislación, diplomacia y relaciones resonantes.",
    url: "https://ejemplo.com/montreval"
  },
  {
    id: "eichenwald",
    name: "Eichenwald",
    city: "Selva Negra, Alemania",
    category: "Alemania, Austria, Países Bajos, Suiza germanófona, Liechtenstein, Polonia, Chequia, Eslovaquia y Hungría",
    lat: 48.2785,
    lng: 8.1518,
    description: "Oculta entre los densos bosques de la Selva Negra, Eichenwald destaca por el rigor de su enseñanza y sus investigaciones sobre los fundamentos de la resonancia divina. Alberga una importante colección de artefactos y documentos académicos.",
    url: "https://ejemplo.com/eichenwald"
  },
  {
    id: "valdombra",
    name: "Valdombra",
    city: "Norte de Italia",
    category: "Italia, Malta, San Marino, Ciudad del Vaticano y Suiza italiana",
    lat: 45.4642,
    lng: 9.19,
    description: "Levantada sobre un antiguo complejo monástico, Valdombra conserva numerosas obras artísticas vinculadas a las divinidades. Es reconocida por sus estudios de historia divina, conservación de artefactos y manifestaciones artísticas de la resonancia.",
    url: "https://ejemplo.com/valdombra"
  },
{
    id: "alcazar-de-arvena",
    name: "Alcázar de Arvena",
    city: "Norte de España",
    category: "España, Portugal y Andorra",
    lat: 43.185,
    lng: -4.845,
    description: "Ubicada en una antigua fortaleza rodeada de montañas, el Alcázar de Arvena conserva una estrecha relación con la historia resonante de la península ibérica. Destaca por su formación en defensa, contención y protección territorial.",
    url: "https://ejemplo.com/alcazar-de-arvena"
  },
  {
    id: "veleska",
    name: "Veleska",
    city: "Montes Cárpatos, Rumanía",
    category: "Rumanía, Moldavia, Ucrania, Bielorrusia, Rusia europea, países bálticos, Balcanes, Grecia, Turquía y Cáucaso",
    lat: 45.9432,
    lng: 24.9668,
    description: "Aislada entre las montañas y los bosques de los Cárpatos, Veleska es conocida por sus extensos archivos sobre fenómenos resonantes poco comunes. Sus investigadores han dedicado generaciones al estudio de criaturas residuales y antiguas manifestaciones divinas.",
    url: "https://ejemplo.com/veleska"
  },
  {
    id: "skeldheim",
    name: "Skeldheim",
    city: "Montañas de Noruega",
    category: "Noruega, Suecia, Finlandia, Dinamarca, Islandia y territorios nórdicos",
    lat: 61.4667,
    lng: 8.5667,
    description: "Construida en una región montañosa de difícil acceso, Skeldheim integra las condiciones extremas de su entorno en la formación de sus estudiantes. Destaca por sus estudios de supervivencia, protección y aplicación de la resonancia en entornos naturales.",
    url: "https://ejemplo.com/skeldheim"
  },
  {
    id: "ravenscourt",
    name: "Ravenscourt",
    city: "Massachusetts, Estados Unidos",
    category: "Estados Unidos y Canadá",
    lat: 42.3736,
    lng: -71.1097,
    description: "Ravenscourt combina la arquitectura universitaria tradicional con instalaciones de investigación contemporáneas. Es conocida por su innovación académica y por estudiar la convivencia entre la resonancia divina y los avances tecnológicos de la sociedad humana.",
    url: "https://ejemplo.com/ravenscourt"
  },
  {
    id: "xolantla",
    name: "Xolantla",
    city: "Centro de México",
    category: "México, Centroamérica y Caribe",
    lat: 19.4326,
    lng: -99.1332,
    description: "Rodeada de montañas y asentada sobre terrenos de gran valor histórico, Xolantla conserva un importante patrimonio resonante. Sus estudios se centran especialmente en los rituales, los artefactos y las antiguas manifestaciones de la resonancia divina en América.",
    url: "https://ejemplo.com/xolantla"
  },
  {
    id: "auriverde",
    name: "Auriverde",
    city: "Sudeste de Brasil",
    category: "Brasil, Argentina, Uruguay, Paraguay, Guyana, Surinam y Guayana Francesa",
    lat: -22.9068,
    lng: -43.1729,
    description: "Integrada en un entorno de abundante vegetación, Auriverde cuenta con amplios terrenos destinados a la investigación y la formación práctica. Es reconocida por sus estudios de medicina resonante y de la interacción entre la resonancia y los organismos vivos.",
    url: "https://ejemplo.com/auriverde"
  },
  {
    id: "intiwara",
    name: "Intiwara",
    city: "Cordillera de los Andes, Perú",
    category: "Perú, Bolivia, Chile, Ecuador, Colombia y Venezuela",
    lat: -13.1631,
    lng: -72.545,
    description: "Situada a gran altitud entre las montañas andinas, Intiwara destaca por sus investigaciones sobre la canalización resonante en condiciones ambientales extremas. Conserva numerosos registros históricos sobre las comunidades resonantes de Sudamérica.",
    url: "https://ejemplo.com/intiwara"
  },
  {
    id: "abeni",
    name: "Abeni",
    city: "Ghana",
    category: "África occidental y central",
    lat: 5.6037,
    lng: -0.187,
    description: "Abeni es conocida por la conservación de testimonios históricos transmitidos durante generaciones, tanto de forma escrita como oral. Destaca por sus estudios de historia resonante, memoria colectiva y preservación del patrimonio cultural.",
    url: "https://ejemplo.com/abeni"
  },
  {
    id: "kisiwa",
    name: "Kisiwa",
    city: "Tanzania",
    category: "África oriental y austral, Madagascar e islas africanas del Índico",
    lat: -3.3869,
    lng: 36.683,
    description: "Con amplios espacios destinados a la investigación de campo, Kisiwa mantiene una estrecha relación con los ecosistemas que la rodean. Es reconocida por sus estudios de criaturas residuales, fenómenos naturales y protección de entornos resonantes.",
    url: "https://ejemplo.com/kisiwa"
  },
  {
    id: "qadira",
    name: "Qadíra",
    city: "Montes del Atlas, Marruecos",
    category: "África septentrional y Oriente Medio, excepto Turquía y el Cáucaso",
    lat: 31.0667,
    lng: -7.9667,
    description: "Resguardada entre las montañas del Atlas, Qadíra alberga una extensa colección de manuscritos procedentes de distintas civilizaciones resonantes. Destaca por sus investigaciones sobre lenguas antiguas, legislación histórica y artefactos divinos.",
    url: "https://ejemplo.com/qadira"
  },
  {
    id: "suryavana",
    name: "Suryavana",
    city: "Norte de India",
    category: "India, Pakistán, Bangladesh, Nepal, Bután, Sri Lanka, Afganistán y Maldivas",
    lat: 30.0869,
    lng: 78.2676,
    description: "Suryavana es especialmente reconocida por sus estudios sobre los procesos de canalización y el dominio consciente de la resonancia. Su formación concede una gran importancia a la comprensión de los límites físicos y mentales del resonante.",
    url: "https://ejemplo.com/suryavana"
  },
  {
    id: "altan",
    name: "Altan",
    city: "Montes Altái, Kazajistán",
    category: "Kazajistán, Uzbekistán, Turkmenistán, Kirguistán, Tayikistán, Mongolia y Rusia asiática",
    lat: 49.948,
    lng: 82.6285,
    description: "Situada en una región montañosa alejada de los grandes núcleos urbanos, Altan destaca por sus programas de formación práctica. Sus estudiantes realizan numerosas actividades de orientación, exploración y aplicación de la resonancia en terrenos de difícil acceso.",
    url: "https://ejemplo.com/altan"
  },
  {
    id: "tianlu",
    name: "Tianlu",
    city: "Montañas de China",
    category: "China, Taiwán, Hong Kong y Macao",
    lat: 30.2741,
    lng: 120.1551,
    description: "Distribuida entre distintos pabellones conectados por caminos y patios interiores, Tianlu posee una extensa tradición investigadora. Es reconocida por sus estudios de teoría resonante, contrarresonancia y perfeccionamiento de las modalidades de canalización.",
    url: "https://ejemplo.com/tianlu"
  },
  {
    id: "seiryo",
    name: "Seiryō",
    city: "Japón",
    category: "Japón, Corea del Sur y Corea del Norte",
    lat: 35.0116,
    lng: 135.7681,
    description: "Seiryō combina construcciones tradicionales con instalaciones académicas contemporáneas. Destaca por sus investigaciones sobre la precisión de la canalización, la contención resonante y el desarrollo de técnicas que reduzcan el desgaste físico de sus estudiantes.",
    url: "https://ejemplo.com/seiryo"
  },
  {
    id: "suwannara",
    name: "Suwannara",
    city: "Norte de Tailandia",
    category: "Tailandia, Vietnam, Laos, Camboya, Myanmar, Malasia, Singapur, Indonesia, Filipinas, Brunéi y Timor Oriental",
    lat: 18.7883,
    lng: 98.9853,
    description: "Rodeada de bosques tropicales, Suwannara es conocida por sus programas de investigación sobre medicina resonante, artefactos y fenómenos divinos. Su comunidad académica reúne numerosas tradiciones resonantes del Sudeste Asiático.",
    url: "https://ejemplo.com/suwannara"
  },
  {
    id: "warrin",
    name: "Warrin",
    city: "Sudeste de Australia",
    category: "Australia, Nueva Zelanda y demás territorios e islas de Oceanía",
    lat: -35.2809,
    lng: 149.13,
    description: "Situada en una extensa reserva natural, Warrin dispone de grandes terrenos destinados a la experimentación resonante. Destaca por sus investigaciones sobre criaturas residuales, protección territorial y fenómenos resonantes en regiones aisladas.",
    url: "https://ejemplo.com/warrin"
  }
];

/* --- 1. NAVEGACIÓN POR PESTAÑAS A PANTALLA COMPLETA --- */
const navLinks = document.querySelectorAll(".nav-link");
const tabScreens = document.querySelectorAll(".tab-screen");
const quickTabButtons = document.querySelectorAll("[data-go-tab]");

let world = null;

function activarPestana(tabId) {
  tabScreens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === tabId);
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.tab === tabId);
  });

  if (tabId === "academias") {
    if (!world) {
      iniciarGloboArcano();
    } else {
      world.width(window.innerWidth);
      world.height(window.innerHeight);
    }
  }
}

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    activarPestana(link.dataset.tab);
  });
});

quickTabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activarPestana(btn.dataset.goTab);
  });
});

/* --- 2. GLOBO ARCANO NO REALISTA --- */
const globeContainer = document.getElementById("globeViz");
const detailPanel = document.getElementById("academyDetail");
const closeBtn = document.getElementById("closeAcademyBtn");
const hudCoords = document.getElementById("hudCoords");

const badgeEl = document.getElementById("academyBadge");
const nameEl = document.getElementById("academyName");
const cityEl = document.getElementById("academyCity");
const descEl = document.getElementById("academyDesc");
const linkEl = document.getElementById("academyLink");

let activeMarkerEl = null;

function crearTexturaPergaminoYMar() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  // Color inicial mientras cargan las imágenes (Azul Prusia apagado)
  ctx.fillStyle = "#1b354b";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const waterImg = new Image();
  const topoImg = new Image();
  waterImg.crossOrigin = "anonymous";
  topoImg.crossOrigin = "anonymous";

  waterImg.src = "https://unpkg.com/three-globe/example/img/earth-water.png";
  topoImg.src = "https://unpkg.com/three-globe/example/img/earth-topology.png";

  let loaded = 0;
  function onAssetLoad() {
    loaded++;
    if (loaded < 2) return;

    const w = canvas.width;
    const h = canvas.height;

    const waterCanvas = document.createElement("canvas");
    waterCanvas.width = w;
    waterCanvas.height = h;
    const waterCtx = waterCanvas.getContext("2d");
    waterCtx.drawImage(waterImg, 0, 0, w, h);
    const waterData = waterCtx.getImageData(0, 0, w, h).data;

    const topoCanvas = document.createElement("canvas");
    topoCanvas.width = w;
    topoCanvas.height = h;
    const topoCtx = topoCanvas.getContext("2d");
    topoCtx.drawImage(topoImg, 0, 0, w, h);
    const topoData = topoCtx.getImageData(0, 0, w, h).data;

    const finalImg = ctx.createImageData(w, h);
    const out = finalImg.data;

    // COLORES BASE (Ocre tostado + Azul Prusia)
    const tierraBase = { r: 168, g: 138, b: 96 };
    const marBase    = { r: 27,  g: 53,  b: 75 };

    for (let i = 0; i < waterData.length; i += 4) {
      const esTierra = waterData[i] < 128;
      const relieve = topoData[i] / 255; // 0 (valle) a 1 (montaña)
      const grano = (Math.random() - 0.5) * 14; // Textura sutil de papel viejo

      if (esTierra) {
        // Las cordilleras se oscurecen ligeramente como en un grabado antiguo
        const sombraRelieve = 1 - relieve * 0.28;
        out[i]     = Math.min(255, Math.max(0, tierraBase.r * sombraRelieve + grano));
        out[i + 1] = Math.min(255, Math.max(0, tierraBase.g * sombraRelieve + grano));
        out[i + 2] = Math.min(255, Math.max(0, tierraBase.b * sombraRelieve + grano));
        out[i + 3] = 255;
      } else {
        // Ligera variación de profundidad en el océano
        const profundidad = 0.9 + relieve * 0.15;
        out[i]     = Math.min(255, Math.max(0, marBase.r * profundidad + grano * 0.5));
        out[i + 1] = Math.min(255, Math.max(0, marBase.g * profundidad + grano * 0.5));
        out[i + 2] = Math.min(255, Math.max(0, marBase.b * profundidad + grano * 0.5));
        out[i + 3] = 255;
      }
    }

    ctx.putImageData(finalImg, 0, 0);
    if (world) {
      world.globeImageUrl(canvas.toDataURL());
    }
  }

  waterImg.onload = onAssetLoad;
  topoImg.onload = onAssetLoad;

  return canvas.toDataURL();
}

function iniciarGloboArcano() {
  world = Globe()(globeContainer)
    .width(window.innerWidth)
    .height(window.innerHeight)
    .backgroundColor("rgba(0, 0, 0, 0)")
    .globeImageUrl(crearTexturaPergaminoYMar())
    .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
    .showGraticules(true)
    .showAtmosphere(true)
    .atmosphereColor("#d4af5f")
    .atmosphereAltitude(0.15)
    // Ondas doradas pulsantes en cada academia
    .ringsData(academias)
    .ringColor(() => (t) => `rgba(212, 175, 95, ${1 - t})`)
    .ringMaxRadius(4)
    .ringPropagationSpeed(1.3)
    .ringRepeatPeriod(1700)
    // Marcadores tipo sello / pergamino
    .htmlElementsData(academias)
    .htmlElement((academia) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "academy-marker";
      el.textContent = academia.name;

      el.addEventListener("click", (event) => {
        event.stopPropagation();
        seleccionarAcademia(academia, el);
      });

      return el;
    });

  // Dejar el color del material en blanco para no alterar la textura de papel viejo y azul
  const globeMaterial = world.globeMaterial();
  globeMaterial.bumpScale = 4;
  globeMaterial.color.set("#ffffff");
  globeMaterial.emissive.set("#1c150c");
  globeMaterial.emissiveIntensity = 0.25;
  globeMaterial.shininess = 12;

  world.controls().autoRotate = true;
  world.controls().autoRotateSpeed = 0.45;
  world.pointOfView({ lat: 42, lng: 0, altitude: 2.0 });
}

function seleccionarAcademia(academia, markerEl) {
  if (activeMarkerEl) {
    activeMarkerEl.classList.remove("is-active");
  }
  activeMarkerEl = markerEl;
  if (activeMarkerEl) {
    activeMarkerEl.classList.add("is-active");
  }

  world.controls().autoRotate = false;
  world.pointOfView(
    { lat: academia.lat, lng: academia.lng, altitude: 1.3 },
    850
  );

  hudCoords.textContent = `LAT ${academia.lat.toFixed(2)}° | LNG ${academia.lng.toFixed(2)}°`;
  badgeEl.textContent = `✦ ${academia.category}`;
  nameEl.textContent = academia.name;
  cityEl.textContent = academia.city;
  descEl.textContent = academia.description;
  linkEl.href = academia.url;

  detailPanel.classList.remove("hidden");
}

closeBtn.addEventListener("click", () => {
  detailPanel.classList.add("hidden");
  if (activeMarkerEl) {
    activeMarkerEl.classList.remove("is-active");
    activeMarkerEl = null;
  }
  if (world) {
    world.controls().autoRotate = true;
  }
});

window.addEventListener("resize", () => {
  if (world) {
    world.width(window.innerWidth);
    world.height(window.innerHeight);
  }
});

/* --- CONFIGURACIÓN DE ENLACES --- */
const enlacesConfig = {
  amazonLibro: {
    bloqueado: true // cámbialo a false para que abra el enlace normal
  }
};

const amazonBookLink = document.getElementById("amazonBookLink");
let tooltipTimeout = null;

function mostrarTooltipEnlace(linkEl) {
  if (!linkEl) return;
  linkEl.classList.add("show-tooltip");
  clearTimeout(tooltipTimeout);
  tooltipTimeout = setTimeout(() => {
    linkEl.classList.remove("show-tooltip");
  }, 2200);
}

if (amazonBookLink) {
  amazonBookLink.addEventListener("click", (e) => {
    if (enlacesConfig.amazonLibro.bloqueado) {
      e.preventDefault();
      mostrarTooltipEnlace(amazonBookLink);
    }
  });

  document.addEventListener("click", (e) => {
    if (!amazonBookLink.contains(e.target)) {
      amazonBookLink.classList.remove("show-tooltip");
    }
  });
}

/* --- DETECCIÓN DE BANDERA DEL PAÍS DEL VISITANTE --- */
const flagWrapper = document.getElementById("userCountryFlag");
const flagImg = document.getElementById("userFlagImg");

function obtenerPaisNavegador() {
  const locale = navigator.languages?.[0] || navigator.language || "";
  // Extrae el código de país de formatos como "es-ES", "es-419" o "en-US"
  try {
    const region = new Intl.Locale(locale).region;
    if (region && /^[A-Z]{2}$/.test(region)) {
      return region;
    }
  } catch (_) {
    const partes = locale.split("-");
    if (partes[1] && /^[A-Za-z]{2}$/.test(partes[1])) {
      return partes[1].toUpperCase();
    }
  }
  return null;
}

function pintarBandera(codigoPais) {
  if (!flagWrapper || !flagImg || !codigoPais) return;
  const iso = codigoPais.toLowerCase();

  let nombrePais = codigoPais.toUpperCase();
  try {
    const displayNames = new Intl.DisplayNames(["es"], { type: "region" });
    nombrePais = displayNames.of(codigoPais.toUpperCase()) || nombrePais;
  } catch (_) {}

  flagImg.src = `https://flagcdn.com/w40/${iso}.png`;
  flagImg.alt = `Bandera de ${nombrePais}`;
  flagWrapper.title = nombrePais;
  flagWrapper.setAttribute("aria-label", `Visitante desde ${nombrePais}`);
  flagWrapper.classList.remove("hidden");
}

async function detectarBanderaUsuario() {
  // Pintado instantáneo con el idioma/región del navegador
  const paisLocal = obtenerPaisNavegador();
  if (paisLocal) {
    pintarBandera(paisLocal);
  }

  // 2. Refinado opcional con IP (por si el navegador está en en-US pero accede desde España, etc.)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);

    const res = await fetch("https://ipwho.is/?fields=success,country_code", {
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = await res.json();
      if (data.success && data.country_code) {
        pintarBandera(data.country_code);
      }
    }
  } catch (_) {
    // Si falla o está bloqueado, se mantiene el país detectado por navegador
  }
}

async function centrarGloboDesdeBandera() {
  if (!world || activeMarkerEl || !flagWrapper) return;

  const nombrePais = flagWrapper.title?.trim();
  if (!nombrePais) return;

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?country=${encodeURIComponent(nombrePais)}&format=json&limit=1`
    );
    if (!res.ok) return;

    const resultados = await res.json();
    if (resultados?.[0]?.lat && resultados?.[0]?.lon && !activeMarkerEl) {
      world.pointOfView(
        {
          lat: Number(resultados[0].lat),
          lng: Number(resultados[0].lon),
          altitude: 1.75
        },
        850
      );
    }
  } catch (_) {
    // Si falla la consulta, se queda en la vista por defecto
  }
}

detectarBanderaUsuario();

/* --- QUIZ ARCANO (PREGUNTAS DE PRUEBA + PROGRESO Y SELECTOR, SIN PUNTUACIÓN) --- */
const preguntasQuiz = [
  {
    pregunta: "¿En qué tipo de enclave prefieres estudiar los secretos antiguos?",
    opciones: [
      "Un invernadero envuelto en niebla junto a un bosque viejo",
      "Una torre alta abierta a las estrellas y constelaciones",
      "Una biblioteca junto al mar batida por el viento",
      "Un archivo subterráneo iluminado por lámparas de latón"
    ]
  },
  {
    pregunta: "¿Qué instrumento llevarías siempre contigo en una expedición?",
    opciones: [
      "Un herbario encuadernado en cuero y frascos de cristal",
      "Un astrolabio de bronce y tablas astronómicas",
      "Un compás grabado y tinta de oro",
      "Una linterna de cristal y un cuaderno de notas"
    ]
  },
  {
    pregunta: "Cuando surge un enigma inesperado, ¿cuál es tu primer impulso?",
    opciones: [
      "Observar el entorno y buscar pistas en lo natural",
      "Trazar conexiones y mirar el panorama completo",
      "Probar una idea con intuición y decisión",
      "Investigar los registros y antecedentes antes de actuar"
    ]
  }
];

const quizCounterEl = document.getElementById("quizCounter");
const quizAnsweredCountEl = document.getElementById("quizAnsweredCount");
const quizProgressFillEl = document.getElementById("quizProgressFill");
const quizQuestionEl = document.getElementById("quizQuestion");
const quizOptionsEl = document.getElementById("quizOptions");
const quizPrevBtn = document.getElementById("quizPrevBtn");
const quizNextBtn = document.getElementById("quizNextBtn");

const letrasOpcion = ["A", "B", "C", "D"];
let indicePreguntaActual = 0;
const respuestasUsuario = Array(preguntasQuiz.length).fill(null);

function actualizarSelectorYProgreso() {
  const total = preguntasQuiz.length;
  const respondidas = respuestasUsuario.filter((r) => r !== null).length;

  if (quizAnsweredCountEl) {
    quizAnsweredCountEl.textContent = `${respondidas}/${total} respondidas`;
  }

  if (quizProgressFillEl) {
    const porcentaje = total > 0 ? ((indicePreguntaActual + 1) / total) * 100 : 0;
    quizProgressFillEl.style.width = `${porcentaje}%`;
  }
}

function renderizarPreguntaQuiz() {
  if (!quizQuestionEl || !quizOptionsEl || !quizCounterEl) return;

  const total = preguntasQuiz.length;
  const actual = preguntasQuiz[indicePreguntaActual];

  quizCounterEl.textContent = `Pregunta ${indicePreguntaActual + 1} de ${total}`;
  quizQuestionEl.textContent = actual.pregunta;
  quizOptionsEl.innerHTML = "";

  actual.opciones.forEach((textoOpcion, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.setAttribute("role", "radio");

    const estaSeleccionada = respuestasUsuario[indicePreguntaActual] === idx;
    btn.classList.toggle("is-selected", estaSeleccionada);
    btn.setAttribute("aria-checked", String(estaSeleccionada));

    const letraSpan = document.createElement("span");
    letraSpan.className = "quiz-option__letter";
    letraSpan.textContent = letrasOpcion[idx] || String(idx + 1);

    const textoSpan = document.createElement("span");
    textoSpan.textContent = textoOpcion;

    btn.appendChild(letraSpan);
    btn.appendChild(textoSpan);

    btn.addEventListener("click", () => {
      respuestasUsuario[indicePreguntaActual] = idx;
      renderizarPreguntaQuiz();
    });

    quizOptionsEl.appendChild(btn);
  });

  actualizarSelectorYProgreso();

  if (quizPrevBtn) {
    quizPrevBtn.disabled = indicePreguntaActual === 0;
  }

  if (quizNextBtn) {
    quizNextBtn.disabled = indicePreguntaActual === total - 1;
    quizNextBtn.textContent =
      indicePreguntaActual === total - 1 ? "Última pregunta" : "Siguiente";
  }
}

if (quizPrevBtn) {
  quizPrevBtn.addEventListener("click", () => {
    if (indicePreguntaActual > 0) {
      indicePreguntaActual--;
      renderizarPreguntaQuiz();
    }
  });
}

if (quizNextBtn) {
  quizNextBtn.addEventListener("click", () => {
    if (indicePreguntaActual < preguntasQuiz.length - 1) {
      indicePreguntaActual++;
      renderizarPreguntaQuiz();
    }
  });
}

renderizarPreguntaQuiz();

function reiniciarEstadoVistas() {
  // 1. Reiniciar el Quiz (respuestas vacías, pregunta 1 y barra a cero)
  indicePreguntaActual = 0;
  for (let i = 0; i < respuestasUsuario.length; i++) {
    respuestasUsuario[i] = null;
  }
  if (quizProgressFillEl) {
    quizProgressFillEl.style.width = "0%";
  }
  renderizarPreguntaQuiz();

  // 2. Cerrar el panel de academia y restaurar marcador/rotación del globo
  if (detailPanel) {
    detailPanel.classList.add("hidden");
  }
  if (activeMarkerEl) {
    activeMarkerEl.classList.remove("is-active");
    activeMarkerEl = null;
  }
  if (hudCoords) {
    hudCoords.textContent = "LAT 00.00° | LNG 00.00°";
  }
  if (world) {
    world.controls().autoRotate = true;
    world.pointOfView({ lat: 42, lng: 0, altitude: 2.0 });
  }

  // 3. Ocultar tooltip de enlaces si estaba visible
  if (amazonBookLink) {
    amazonBookLink.classList.remove("show-tooltip");
  }

  // 4. Devolver el scroll de cualquier pestaña arriba del todo
  tabScreens.forEach((screen) => {
    screen.scrollTop = 0;
  });
}

function activarPestana(tabId) {
  reiniciarEstadoVistas();

  tabScreens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === tabId);
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.tab === tabId);
  });

  if (tabId === "academias") {
    if (!world) {
      iniciarGloboArcano();
    } else {
      world.width(window.innerWidth);
      world.height(window.innerHeight);
    }
  }
}