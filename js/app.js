/* --- REFERENCIAS AL DOM --- */
const navLinks = document.querySelectorAll(".nav-link");
const tabScreens = document.querySelectorAll(".tab-screen");
const quickTabButtons = document.querySelectorAll("[data-go-tab]");

const globeContainer = document.getElementById("globeViz");
const detailPanel = document.getElementById("academyDetail");
const closeBtn = document.getElementById("closeAcademyBtn");
const hudCoords = document.getElementById("hudCoords");
const badgeEl = document.getElementById("academyBadge");
const nameEl = document.getElementById("academyName");
const cityEl = document.getElementById("academyCity");
const descEl = document.getElementById("academyDesc");

const amazonBookLink = document.getElementById("amazonBookLink");
const flagWrapper = document.getElementById("userCountryFlag");
const flagImg = document.getElementById("userFlagImg");

const quizCounterEl = document.getElementById("quizCounter");
const quizAnsweredCountEl = document.getElementById("quizAnsweredCount");
const quizProgressFillEl = document.getElementById("quizProgressFill");
const quizQuestionEl = document.getElementById("quizQuestion");
const quizOptionsEl = document.getElementById("quizOptions");
const quizPrevBtn = document.getElementById("quizPrevBtn");
const quizNextBtn = document.getElementById("quizNextBtn");

/* --- ESTADO GLOBAL --- */
let world = null;
let activeMarkerEl = null;
let tooltipTimeout = null;

const letrasOpcion = ["A", "B", "C", "D", "E"];
let indicePreguntaActual = 0;
const respuestasUsuario = Array(preguntasQuiz.length).fill(null);

const enlacesConfig = {
  amazonLibro: {
    bloqueado: true
  }
};

/* --- NAVEGACIÓN Y REINICIO DE VISTAS --- */
function reiniciarEstadoVistas() {
  indicePreguntaActual = 0;
  for (let i = 0; i < respuestasUsuario.length; i++) {
    respuestasUsuario[i] = null;
  }
  if (quizProgressFillEl) {
    quizProgressFillEl.style.width = "0%";
  }
  renderizarPreguntaQuiz();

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

  if (amazonBookLink) {
    amazonBookLink.classList.remove("show-tooltip");
  }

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
    centrarGloboDesdeBandera();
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

/* --- GLOBO ARCANO --- */
function crearTexturaPergaminoYMar() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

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

    const tierraBase = { r: 168, g: 138, b: 96 };
    const marBase = { r: 27, g: 53, b: 75 };

    for (let i = 0; i < waterData.length; i += 4) {
      const esTierra = waterData[i] < 128;
      const relieve = topoData[i] / 255;
      const grano = (Math.random() - 0.5) * 14;

      if (esTierra) {
        const sombraRelieve = 1 - relieve * 0.28;
        out[i] = Math.min(255, Math.max(0, tierraBase.r * sombraRelieve + grano));
        out[i + 1] = Math.min(255, Math.max(0, tierraBase.g * sombraRelieve + grano));
        out[i + 2] = Math.min(255, Math.max(0, tierraBase.b * sombraRelieve + grano));
        out[i + 3] = 255;
      } else {
        const profundidad = 0.9 + relieve * 0.15;
        out[i] = Math.min(255, Math.max(0, marBase.r * profundidad + grano * 0.5));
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
    .ringsData(academias)
    .ringColor(() => (t) => `rgba(212, 175, 95, ${1 - t})`)
    .ringMaxRadius(4)
    .ringPropagationSpeed(1.3)
    .ringRepeatPeriod(1700)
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

  detailPanel.classList.remove("hidden");
}

if (closeBtn) {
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
}

window.addEventListener("resize", () => {
  if (world) {
    world.width(window.innerWidth);
    world.height(window.innerHeight);
  }
});

/* --- ENLACES Y TOOLTIP --- */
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

/* --- BANDERA Y GEOLOCALIZACIÓN --- */
function obtenerPaisNavegador() {
  const locale = navigator.languages?.[0] || navigator.language || "";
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
  } catch (_) {}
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

  centrarGloboDesdeBandera();
}

async function detectarBanderaUsuario() {
  const paisLocal = obtenerPaisNavegador();
  if (paisLocal) {
    pintarBandera(paisLocal);
  }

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
  } catch (_) {}
}

/* --- QUIZ ARCANO --- */
function obtenerLetraOpcion(idx) {
  if (letrasOpcion[idx]) return letrasOpcion[idx];
  return String.fromCharCode(65 + idx);
}

function actualizarProgresoQuiz() {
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
  const maxOpciones = actual.opciones.length;

  if (
    respuestasUsuario[indicePreguntaActual] !== null &&
    respuestasUsuario[indicePreguntaActual] >= maxOpciones
  ) {
    respuestasUsuario[indicePreguntaActual] = null;
  }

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
    letraSpan.textContent = obtenerLetraOpcion(idx);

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

  actualizarProgresoQuiz();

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

/* --- INICIALIZACIÓN --- */
detectarBanderaUsuario();
renderizarPreguntaQuiz();