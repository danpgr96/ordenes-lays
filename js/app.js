const academias = [
  {
    id: "roble-gris",
    name: "Colegio del Roble Gris",
    city: "Edimburgo · Tierras Altas",
    category: "RAMA DE BOTÁNICA Y POCIONES",
    lat: 55.9533,
    lng: -3.1883,
    description: "Claustro entre nieblas dedicado a los herbarios antiguos, infusiones y alquimia natural.",
    url: "https://ejemplo.com/roble-gris"
  },
  {
    id: "torre-ceniza",
    name: "Academia de la Torre de Ceniza",
    city: "Praga · Ribera del Moldava",
    category: "RAMA DE ASTRONOMÍA Y RUNAS",
    lat: 50.0755,
    lng: 14.4378,
    description: "Observatorio de piedra donde se estudian las conjunciones celestes y la escritura rúnica.",
    url: "https://ejemplo.com/torre-ceniza"
  },
  {
    id: "archivo-bruma",
    name: "Escuela de la Bruma Dorada",
    city: "Lisboa · Costa Occidental",
    category: "RAMA DE ENCANTAMIENTOS",
    lat: 38.7223,
    lng: -9.1393,
    description: "Biblioteca y patio de prácticas centrado en la luz, el viento y la memoria.",
    url: "https://ejemplo.com/bruma-dorada"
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