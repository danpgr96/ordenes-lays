/* REFERENCIAS */
const navLinks = document.querySelectorAll(".nav-link");
const tabScreens = document.querySelectorAll(".tab-screen");
const quickTabButtons = document.querySelectorAll("[data-go-tab]");
const brandWordmark = document.querySelector(".brand-wordmark[data-tab]");

const globeContainer = document.getElementById("globeViz");
const detailPanel = document.getElementById("academyDetail");
const closeBtn = document.getElementById("closeAcademyBtn");
const hudCoords = document.getElementById("hudCoords");
const badgeEl = document.getElementById("academyBadge");
const nameEl = document.getElementById("academyName");
const cityEl = document.getElementById("academyCity");
const descEl = document.getElementById("academyDesc");
const discordInviteLink = document.getElementById("discordInviteLink");

const amazonBookLink = document.getElementById("amazonBookLink");
const flagWrapper = document.getElementById("userCountryFlag");
const flagImg = document.getElementById("userFlagImg");

const quizIntroStep = document.getElementById("quizIntroStep");
const quizQuestionsStep = document.getElementById("quizQuestionsStep");
const quizIdentityForm = document.getElementById("quizIdentityForm");
const quizNameInput = document.getElementById("quizNameInput");
const quizCountrySelect = document.getElementById("quizCountrySelect");
const quizSelectedFlagImg = document.getElementById("quizSelectedFlagImg");
const quizIdentityError = document.getElementById("quizIdentityError");
const quizStartBtn = document.getElementById("quizStartBtn");

const quizPlayerNameEl = document.getElementById("quizPlayerName");
const quizPlayerFlagImgEl = document.getElementById("quizPlayerFlagImg");
const quizPlayerCountryEl = document.getElementById("quizPlayerCountry");

const quizCounterEl = document.getElementById("quizCounter");
const quizAnsweredCountEl = document.getElementById("quizAnsweredCount");
const quizProgressFillEl = document.getElementById("quizProgressFill");
const quizQuestionEl = document.getElementById("quizQuestion");
const quizOptionsEl = document.getElementById("quizOptions");
const quizPrevBtn = document.getElementById("quizPrevBtn");
const quizNextBtn = document.getElementById("quizNextBtn");

const quizCountryPicker = document.getElementById("quizCountryPicker");
const quizCountryBtn = document.getElementById("quizCountryBtn");
const quizCountryBtnText = document.getElementById("quizCountryBtnText");
const quizCountryMenu = document.getElementById("quizCountryMenu");

let world = null;
let activeMarkerEl = null;
let tooltipTimeout = null;

const letrasOpcion = ["A", "B", "C", "D", "E"];
let indicePreguntaActual = 0;
const respuestasUsuario = Array(preguntasQuiz.length).fill(null);
let ordenOpcionesPorPregunta = [];

function barajarIndices(longitud) {
  const indices = Array.from({ length: longitud }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

function prepararOrdenQuiz() {
  ordenOpcionesPorPregunta = preguntasQuiz.map((pregunta) => {
    if (pregunta.reverberacion && pregunta.porOrden) {
      const mapa = {};
      for (const [orden, lista] of Object.entries(pregunta.porOrden)) {
        mapa[orden] = barajarIndices(lista.length);
      }
      return mapa;
    }
    return barajarIndices((pregunta.opciones || []).length);
  });
}

const CODIGOS_PAISES_ISO2 = [
  "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ",
  "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ",
  "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ",
  "DE", "DJ", "DK", "DM", "DO", "DZ",
  "EC", "EE", "EG", "EH", "ER", "ES", "ET",
  "FI", "FJ", "FK", "FM", "FO", "FR",
  "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY",
  "HK", "HM", "HN", "HR", "HT", "HU",
  "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT",
  "JE", "JM", "JO", "JP",
  "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ",
  "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY",
  "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ",
  "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ",
  "OM",
  "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY",
  "QA",
  "RE", "RO", "RS", "RU", "RW",
  "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ",
  "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ",
  "UA", "UG", "UM", "US", "UY", "UZ",
  "VA", "VC", "VE", "VG", "VI", "VN", "VU",
  "WF", "WS",
  "YE", "YT",
  "ZA", "ZM", "ZW"
];

let paisActualCodigo = "";
let paisActualNombre = "";

const enlacesConfig = {
  amazonLibro: {
    bloqueado: true
  },
  discord: {
    bloqueado: false
  }
};

/* NAVEGACIÓN Y REINICIO DE VISTAS */
function mostrarPasoIdentidadQuiz() {
  if (quizIntroStep) {
    quizIntroStep.classList.remove("hidden");
  }
  if (quizQuestionsStep) {
    quizQuestionsStep.classList.add("hidden");
  }
  if (quizIdentityError) {
    quizIdentityError.textContent = "";
    quizIdentityError.classList.add("hidden");
  }
  cerrarMenuPaises();
}

function reiniciarEstadoVistas() {
  indicePreguntaActual = 0;
  for (let i = 0; i < respuestasUsuario.length; i++) {
    respuestasUsuario[i] = null;
  }
  prepararOrdenQuiz();
  if (quizProgressFillEl) {
    quizProgressFillEl.style.width = "0%";
  }
  if (quizNameInput) {
    quizNameInput.value = "";
  }
  mostrarPasoIdentidadQuiz();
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

  if (discordInviteLink) {
    discordInviteLink.classList.remove("show-tooltip");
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

  if (tabId === "quiz") {
    prepararOrdenQuiz();
    renderizarPreguntaQuiz();
    detectarBanderaUsuario();
  }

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

if (brandWordmark) {
  brandWordmark.addEventListener("click", (e) => {
    e.preventDefault();
    activarPestana(brandWordmark.dataset.tab);
  });
}

quickTabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activarPestana(btn.dataset.goTab);
  });
});

/* MAPA MUNDI */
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

if (discordInviteLink) {
  discordInviteLink.addEventListener("click", (e) => {
    if (enlacesConfig.discord.bloqueado) {
      e.preventDefault();
      mostrarTooltipEnlace(discordInviteLink);
    }
  });

  document.addEventListener("click", (e) => {
    if (!discordInviteLink.contains(e.target)) {
      discordInviteLink.classList.remove("show-tooltip");
    }
  });
}

/* BANDERA, SELECTOR DE PAÍSES Y GEOLOCALIZACIÓN */
function obtenerNombrePaisEs(codigoIso2) {
  const upper = codigoIso2.toUpperCase();
  try {
    const displayNames = new Intl.DisplayNames(["es"], { type: "region" });
    return displayNames.of(upper) || upper;
  } catch (_) {
    return upper;
  }
}

function cerrarMenuPaises() {
  if (!quizCountryMenu || !quizCountryBtn) return;
  quizCountryMenu.classList.add("hidden");
  quizCountryBtn.setAttribute("aria-expanded", "false");
}

function alternarMenuPaises() {
  if (!quizCountryMenu || !quizCountryBtn) return;
  const seVaAAbrir = quizCountryMenu.classList.contains("hidden");
  quizCountryMenu.classList.toggle("hidden", !seVaAAbrir);
  quizCountryBtn.setAttribute("aria-expanded", String(seVaAAbrir));
}

function seleccionarPaisEnSelector(codigo) {
  paisActualCodigo = codigo || "";
  paisActualNombre = codigo ? obtenerNombrePaisEs(codigo) : "";

  if (quizCountrySelect && quizCountrySelect.value !== paisActualCodigo) {
    quizCountrySelect.value = paisActualCodigo;
  }

  if (quizCountryMenu) {
    quizCountryMenu.querySelectorAll(".quiz-country-option").forEach((opt) => {
      const activa = opt.dataset.code === paisActualCodigo;
      opt.classList.toggle("is-selected", activa);
      opt.setAttribute("aria-selected", String(activa));
    });
  }

  sincronizarBanderaSelector();
  if (quizIdentityError && !quizIdentityError.classList.contains("hidden")) {
    quizIdentityError.textContent = "";
    quizIdentityError.classList.add("hidden");
  }
}

function poblarSelectorPaises() {
  if (!quizCountrySelect || !quizCountryMenu) return;

  const paises = CODIGOS_PAISES_ISO2.map((code) => ({
    code,
    name: obtenerNombrePaisEs(code)
  })).sort((a, b) => a.name.localeCompare(b.name, "es"));

  const selectFragment = document.createDocumentFragment();
  const menuFragment = document.createDocumentFragment();

  for (let i = 0; i < paises.length; i++) {
    const { code, name } = paises[i];
    const iso = code.toLowerCase();

    const option = document.createElement("option");
    option.value = code;
    option.textContent = name;
    selectFragment.appendChild(option);

    const item = document.createElement("button");
    item.type = "button";
    item.className = "quiz-country-option";
    item.dataset.code = code;
    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", "false");

    const img = document.createElement("img");
    img.src = `https://flagcdn.com/w40/${iso}.png`;
    img.alt = "";
    img.width = 20;
    img.height = 15;
    img.loading = "lazy";
    img.className = "quiz-country-flag";

    const label = document.createElement("span");
    label.textContent = `- ${name}`;

    item.appendChild(img);
    item.appendChild(label);

    item.addEventListener("click", () => {
      seleccionarPaisEnSelector(code);
      cerrarMenuPaises();
    });

    menuFragment.appendChild(item);
  }

  quizCountrySelect.appendChild(selectFragment);
  quizCountryMenu.appendChild(menuFragment);
}

function sincronizarBanderaSelector() {
  const iso = paisActualCodigo ? paisActualCodigo.toLowerCase() : "";

  if (quizCountryBtnText) {
    quizCountryBtnText.textContent = paisActualNombre
      ? `- ${paisActualNombre}`
      : "Selecciona un país...";
  }

  if (quizSelectedFlagImg) {
    if (iso) {
      quizSelectedFlagImg.src = `https://flagcdn.com/w40/${iso}.png`;
      quizSelectedFlagImg.alt = `Bandera de ${paisActualNombre}`;
      quizSelectedFlagImg.classList.remove("hidden");
    } else {
      quizSelectedFlagImg.removeAttribute("src");
      quizSelectedFlagImg.alt = "";
      quizSelectedFlagImg.classList.add("hidden");
    }
  }
}

function actualizarCabeceraJugadorQuiz() {
  const nombreIntroducido = quizNameInput ? quizNameInput.value.trim() : "";

  if (quizPlayerNameEl) {
    quizPlayerNameEl.textContent = nombreIntroducido;
  }

  if (quizPlayerCountryEl) {
    quizPlayerCountryEl.textContent = paisActualNombre;
  }

  const iso = paisActualCodigo ? paisActualCodigo.toLowerCase() : "";
  if (quizPlayerFlagImgEl) {
    if (iso) {
      quizPlayerFlagImgEl.src = `https://flagcdn.com/w40/${iso}.png`;
      quizPlayerFlagImgEl.alt = `Bandera de ${paisActualNombre}`;
      quizPlayerFlagImgEl.classList.remove("hidden");
    } else {
      quizPlayerFlagImgEl.removeAttribute("src");
      quizPlayerFlagImgEl.alt = "";
      quizPlayerFlagImgEl.classList.add("hidden");
    }
  }
}

function iniciarCuestionarioTrasIdentidad() {
  const nombreIntroducido = quizNameInput ? quizNameInput.value.trim() : "";
  const codigoPais = quizCountrySelect ? quizCountrySelect.value : "";

  if (!nombreIntroducido && !codigoPais) {
    if (quizIdentityError) {
      quizIdentityError.textContent = "Introduce tu nombre y selecciona un país para continuar.";
      quizIdentityError.classList.remove("hidden");
    }
    return;
  }

  if (!nombreIntroducido) {
    if (quizIdentityError) {
      quizIdentityError.textContent = "Introduce tu nombre para continuar.";
      quizIdentityError.classList.remove("hidden");
    }
    if (quizNameInput) quizNameInput.focus();
    return;
  }

  if (!codigoPais) {
    if (quizIdentityError) {
      quizIdentityError.textContent = "Selecciona un país para continuar.";
      quizIdentityError.classList.remove("hidden");
    }
    if (quizCountryBtn) quizCountryBtn.focus();
    return;
  }

  paisActualCodigo = codigoPais;
  paisActualNombre = obtenerNombrePaisEs(codigoPais);

  if (quizIdentityError) {
    quizIdentityError.textContent = "";
    quizIdentityError.classList.add("hidden");
  }

  actualizarCabeceraJugadorQuiz();
  for (let i = 0; i < respuestasUsuario.length; i++) {
    respuestasUsuario[i] = null;
  }
  prepararOrdenQuiz();
  indicePreguntaActual = 0;
  renderizarPreguntaQuiz();

  if (quizIntroStep) {
    quizIntroStep.classList.add("hidden");
  }
  if (quizQuestionsStep) {
    quizQuestionsStep.classList.remove("hidden");
  }
}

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
  if (!codigoPais) return;
  const upper = codigoPais.toUpperCase();
  const iso = upper.toLowerCase();
  const nombrePais = obtenerNombrePaisEs(upper);

  if (flagWrapper && flagImg) {
    flagImg.src = `https://flagcdn.com/w40/${iso}.png`;
    flagImg.alt = `Bandera de ${nombrePais}`;
    flagWrapper.title = nombrePais;
    flagWrapper.setAttribute("aria-label", `Visitante desde ${nombrePais}`);
    flagWrapper.classList.remove("hidden");
  }

  seleccionarPaisEnSelector(upper);
  actualizarCabeceraJugadorQuiz();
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

if (quizIdentityForm) {
  quizIdentityForm.addEventListener("submit", (e) => {
    e.preventDefault();
    iniciarCuestionarioTrasIdentidad();
  });
}

if (quizStartBtn) {
  quizStartBtn.addEventListener("click", iniciarCuestionarioTrasIdentidad);
}

if (quizNameInput) {
  quizNameInput.addEventListener("input", () => {
    if (quizIdentityError && !quizIdentityError.classList.contains("hidden")) {
      quizIdentityError.textContent = "";
      quizIdentityError.classList.add("hidden");
    }
  });
}

if (quizCountryBtn) {
  quizCountryBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    alternarMenuPaises();
  });
}

document.addEventListener("click", (e) => {
  if (quizCountryPicker && !quizCountryPicker.contains(e.target)) {
    cerrarMenuPaises();
  }
});

/* QUIZ */
function obtenerLetraOpcion(idx) {
  if (letrasOpcion[idx]) return letrasOpcion[idx];
  return String.fromCharCode(65 + idx);
}

function obtenerOpcionesDePregunta(preguntaObj, preguntaIdx) {
  if (preguntaObj.reverberacion && preguntaObj.porOrden) {
    const ordenActual = obtenerOrdenPredominanteHasta(preguntaIdx - 1);
    const base = preguntaObj.porOrden[ordenActual] || preguntaObj.porOrden.ELYN;
    const indices = ordenOpcionesPorPregunta[preguntaIdx]?.[ordenActual];
    const listaIndices =
      indices && indices.length === base.length
        ? indices
        : base.map((_, i) => i);
    return listaIndices.map((origIdx) => ({
      ...base[origIdx],
      originalIndex: origIdx
    }));
  }

  const base = preguntaObj.opciones || [];
  const indices = ordenOpcionesPorPregunta[preguntaIdx];
  const listaIndices =
    indices && indices.length === base.length
      ? indices
      : base.map((_, i) => i);

  return listaIndices.map((origIdx) => {
    const op = base[origIdx];
    return typeof op === "string"
      ? { texto: op, originalIndex: origIdx }
      : { ...op, originalIndex: origIdx };
  });
}

function obtenerOrdenPredominanteHasta(limiteIdx) {
  const acumulados = {};
  for (const div of Object.keys(DIVINIDADES_INFO)) {
    acumulados[div] = 0;
  }

  for (let i = 0; i <= limiteIdx && i < preguntasQuiz.length; i++) {
    const resp = respuestasUsuario[i];
    if (resp === null || resp === undefined) continue;
    const item = preguntasQuiz[i];

    if (!item.reverberacion) {
      const pesos = item.opciones?.[resp]?.pesos;
      if (pesos) {
        for (const [div, pts] of Object.entries(pesos)) {
          acumulados[div] = (acumulados[div] || 0) + pts;
        }
      }
    }
  }

  let mejorDiv = Object.keys(DIVINIDADES_INFO)[0];
  let maxPts = -1;
  for (const [div, pts] of Object.entries(acumulados)) {
    if (pts > maxPts) {
      maxPts = pts;
      mejorDiv = div;
    }
  }

  return (DIVINIDADES_INFO[mejorDiv]?.orden || "Elyn").toUpperCase();
}

function calcularResultadoQuiz() {
  const puntajes = {};
  for (const div of Object.keys(DIVINIDADES_INFO)) {
    puntajes[div] = 0;
  }

  for (let i = 0; i < preguntasQuiz.length; i++) {
    const resp = respuestasUsuario[i];
    if (resp === null || resp === undefined) continue;
    const item = preguntasQuiz[i];

    if (!item.reverberacion) {
      const pesos = item.opciones?.[resp]?.pesos;
      if (pesos) {
        for (const [div, pts] of Object.entries(pesos)) {
          puntajes[div] = (puntajes[div] || 0) + pts;
        }
      }
    } else {
      const orden = obtenerOrdenPredominanteHasta(i - 1);
      const divinidad = item.porOrden?.[orden]?.[resp]?.divinidad;
      if (divinidad) {
        puntajes[divinidad] = (puntajes[divinidad] || 0) + 1;
      }
    }
  }

  let vinculoGanador = Object.keys(DIVINIDADES_INFO)[0];
  let maxPuntos = -1;

  for (const [div, pts] of Object.entries(puntajes)) {
    if (pts > maxPuntos) {
      maxPuntos = pts;
      vinculoGanador = div;
    }
  }

  const infoDiv = DIVINIDADES_INFO[vinculoGanador];
  const academiaAsignada = obtenerAcademiaPorPais(paisActualCodigo);

  return {
    nombre: quizNameInput ? quizNameInput.value.trim() : "",
    pais: paisActualNombre || "",
    academia: academiaAsignada,
    vinculoDivino: vinculoGanador,
    resonancia: infoDiv.resonancia,
    orden: infoDiv.orden
  };
}

function normalizarOrdenResultado(orden) {
  return String(orden || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function mostrarResultadoQuiz() {
  if (!quizQuestionsStep) return;

  const playerHeader = quizQuestionsStep.querySelector(".quiz-player-banner");
  if (playerHeader) playerHeader.classList.add("hidden");

  const res = calcularResultadoQuiz();
  let resultadoEl = document.getElementById("quizResultCard");

  if (!resultadoEl) {
    resultadoEl = document.createElement("div");
    resultadoEl.id = "quizResultCard";
    resultadoEl.className = "quiz-result-card";
    if (quizQuestionEl && quizQuestionEl.parentElement) {
      quizQuestionEl.parentElement.insertBefore(resultadoEl, quizQuestionEl);
    } else {
      quizQuestionsStep.appendChild(resultadoEl);
    }
  }

  const ordenSlug = normalizarOrdenResultado(res.orden);
  resultadoEl.dataset.order = ordenSlug;

  const ciudadTxt = res.academia.city ? res.academia.city : "Enclave arcano";
  const origenTxt = res.pais ? ` · ${res.pais}` : "";

  resultadoEl.innerHTML = `
    <div class="quiz-result-header">
      <span class="arcane-tag">✦ VEREDICTO DE LA PRUEBA ✦</span>
      <span class="quiz-result-order-badge">✦ Orden de ${res.orden}</span>
    </div>
    <h3 class="quiz-result-title">${res.nombre || "Iniciado"}</h3>
    <p class="quiz-result-subtitle">Primera Reverberación consumada${origenTxt}</p>

    <div class="quiz-result-grid">
      <div class="quiz-result-tile">
        <span class="quiz-result-label">Academia asignada</span>
        <span class="quiz-result-value">${res.academia.name}</span>
        <span class="quiz-result-meta">${ciudadTxt}</span>
      </div>
      <div class="quiz-result-tile">
        <span class="quiz-result-label">Vínculo divino</span>
        <span class="quiz-result-value">${res.vinculoDivino}</span>
        <span class="quiz-result-meta">Orden de ${res.orden}</span>
      </div>
    </div>

    <div class="quiz-result-resonance">
      <span class="quiz-result-label">Resonancia</span>
      <p class="quiz-result-item">${res.resonancia}</p>
    </div>
  `;

  resultadoEl.classList.remove("hidden");

  if (quizQuestionEl) quizQuestionEl.classList.add("hidden");
  if (quizOptionsEl) quizOptionsEl.classList.add("hidden");

  const progressWrap = quizCounterEl?.closest(".quiz-progress-wrap");
  if (progressWrap) progressWrap.classList.add("hidden");

  const actionsEl = quizNextBtn?.closest(".quiz-actions");
  if (actionsEl) actionsEl.classList.add("quiz-actions--result");

  if (quizPrevBtn) quizPrevBtn.classList.add("hidden");
  if (quizNextBtn) {
    quizNextBtn.textContent = "Repetir prueba";
    quizNextBtn.disabled = false;
    quizNextBtn.dataset.mode = "restart";
  }
}

function ocultarResultadoQuiz() {
  const playerHeader = quizQuestionsStep?.querySelector(".quiz-player-banner");
  if (playerHeader) playerHeader.classList.remove("hidden");

  const resultadoEl = document.getElementById("quizResultCard");
  if (resultadoEl) resultadoEl.classList.add("hidden");

  if (quizQuestionEl) quizQuestionEl.classList.remove("hidden");
  if (quizOptionsEl) quizOptionsEl.classList.remove("hidden");

  const progressWrap = quizCounterEl?.closest(".quiz-progress-wrap");
  if (progressWrap) progressWrap.classList.remove("hidden");

  const actionsEl = quizNextBtn?.closest(".quiz-actions");
  if (actionsEl) actionsEl.classList.remove("quiz-actions--result");

  if (quizPrevBtn) quizPrevBtn.classList.remove("hidden");
  if (quizNextBtn) {
    delete quizNextBtn.dataset.mode;
  }
}

function actualizarProgresoQuiz() {
  const total = preguntasQuiz.length;
  const respondidas = respuestasUsuario.filter((r) => r !== null).length;

  if (quizAnsweredCountEl) {
    quizAnsweredCountEl.textContent = `${respondidas}/${total} respondidas`;
  }

  if (quizProgressFillEl) {
    const porcentaje = total > 0 ? (respondidas / total) * 100 : 0;
    quizProgressFillEl.style.width = `${porcentaje}%`;
  }
}

function renderizarPreguntaQuiz() {
  if (!quizQuestionEl || !quizOptionsEl || !quizCounterEl) return;
  ocultarResultadoQuiz();

  const total = preguntasQuiz.length;
  const actual = preguntasQuiz[indicePreguntaActual];
  const opcionesActuales = obtenerOpcionesDePregunta(actual, indicePreguntaActual);
  const maxOpciones = opcionesActuales.length;

  if (
    respuestasUsuario[indicePreguntaActual] !== null &&
    respuestasUsuario[indicePreguntaActual] >= maxOpciones
  ) {
    respuestasUsuario[indicePreguntaActual] = null;
  }

  quizCounterEl.textContent = `Pregunta ${indicePreguntaActual + 1} de ${total}`;
  quizQuestionEl.textContent = actual.pregunta;
  quizOptionsEl.innerHTML = "";

  const esDeLasUltimasCuatro =
    Boolean(actual.reverberacion) || indicePreguntaActual >= total - 4;

  opcionesActuales.forEach((opObj, idx) => {
    const textoBruto = typeof opObj === "string" ? opObj : opObj.texto;
    const sinLetra = textoBruto.replace(/^[A-E]\.\s*/i, "");
    const textoOpcion = esDeLasUltimasCuatro
      ? sinLetra.replace(/^[^–—-]+(?:\s*[–—-]\s*)/, "")
      : sinLetra;

    const origIdx = opObj.originalIndex ?? idx;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.setAttribute("role", "radio");

    const estaSeleccionada = respuestasUsuario[indicePreguntaActual] === origIdx;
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
      respuestasUsuario[indicePreguntaActual] = origIdx;
      renderizarPreguntaQuiz();
    });

    quizOptionsEl.appendChild(btn);
  });

  actualizarProgresoQuiz();

  if (quizPrevBtn) {
    quizPrevBtn.disabled = indicePreguntaActual === 0;
  }

  if (quizNextBtn) {
    const tieneRespuesta = respuestasUsuario[indicePreguntaActual] !== null;
    const esUltima = indicePreguntaActual === total - 1;
    const todasRespondidas = respuestasUsuario.every((r) => r !== null);

    if (esUltima) {
      quizNextBtn.disabled = !todasRespondidas;
      quizNextBtn.textContent = "Ver resultado";
    } else {
      quizNextBtn.disabled = !tieneRespuesta;
      quizNextBtn.textContent = "Siguiente";
    }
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
    if (quizNextBtn.dataset.mode === "restart") {
      reiniciarEstadoVistas();
      return;
    }

    if (indicePreguntaActual < preguntasQuiz.length - 1) {
      if (respuestasUsuario[indicePreguntaActual] !== null) {
        indicePreguntaActual++;
        renderizarPreguntaQuiz();
      }
    } else if (respuestasUsuario.every((r) => r !== null)) {
      mostrarResultadoQuiz();
    }
  });
}

/* INICIALIZACIÓN */
poblarSelectorPaises();
prepararOrdenQuiz();
detectarBanderaUsuario();
renderizarPreguntaQuiz();
