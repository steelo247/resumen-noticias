// Carga docs/data/indice.json y pinta el día elegido (por defecto el más reciente).
const $ = (id) => document.getElementById(id);
let dias = [];
let pos = 0;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const enlace = (it) => it.url
  ? `<a class="fuente" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.fuente || "fuente")} ↗</a>`
  : (it.fuente ? `<span class="fuente">${esc(it.fuente)}</span>` : "");

const lista = (items) => `<ul>${(items || []).map((it) =>
  `<li>${esc(it.texto)} ${enlace(it)}</li>`).join("")}</ul>`;

const bloque = (titulo, interior, clase = "", abierto = true) =>
  `<details class="${clase}" ${abierto ? "open" : ""}><summary>${titulo}</summary><div class="cuerpo">${interior}</div></details>`;

// Fotos fijas elegidas para algunas regiones (las demás usan la foto del resumen).
const FOTOS_FIJAS = {
  "España": { url: "fotos/madrid.jpg", lugar: "Parque El Capricho, Madrid", credito: "Foto: Antonello Dellanotte" },
  "Polonia": { url: "fotos/poznan.jpg", lugar: "Stary Rynek, Poznań", credito: "Foto: wielkapolskaciekawie.pl" },
  "Suecia": { url: "fotos/estocolmo.jpg", lugar: "Estocolmo en invierno", credito: "" },
  "EE. UU.": { url: "fotos/manhattan.jpg", lugar: "Manhattan desde el Rockefeller Center", credito: "" },
  "Unión Europea": { url: "fotos/belgica.jpg", lugar: "Dinant, Bélgica", credito: "" },
};

const norm = (t) => (t || "").normalize("NFD").replace(/[\u0300-\u036f.\s]/g, "").toLowerCase();
const ALIAS = { ue: "Unión Europea", eeuu: "EE. UU.", usa: "EE. UU.", estadosunidos: "EE. UU." };
const fotoFija = (n) => FOTOS_FIJAS[n] || FOTOS_FIJAS[ALIAS[norm(n)]] ||
  Object.entries(FOTOS_FIJAS).find(([k]) => norm(k) === norm(n))?.[1];

// Foto de cabecera de cada región
const foto = (img) => img?.url ? `
  <figure class="banner">
    <img src="${esc(img.url)}" alt="${esc(img.lugar)}" loading="lazy" onerror="this.parentNode.remove()">
    <figcaption>${esc(img.lugar)}${img.pagina ? ` · <a href="${esc(img.pagina)}" target="_blank" rel="noopener">Wikimedia Commons</a>` : ""}${img.credito ? ` · ${esc(img.credito)}` : ""}</figcaption>
  </figure>` : "";


// ====== Tiempo (Open-Meteo, gratis y sin clave; se carga en directo) ======
const CIUDADES = [
  { nombre: "Madrid", bandera: "🇪🇸", lat: 40.4168, lon: -3.7038 },
  { nombre: "Eskilstuna", bandera: "🇸🇪", lat: 59.3666, lon: 16.5077 },
];

// Hora de actualización: la del cron de GitHub (03:30 UTC) pasada a tu hora local
const CRON_UTC = { h: 3, m: 30 };
const ORDEN = ["España", "Suecia", "Polonia", "Unión Europea", "EE. UU."];

const WMO = {
  0: ["☀️", "Despejado"], 1: ["🌤️", "Casi despejado"], 2: ["⛅", "Parcialmente nuboso"],
  3: ["☁️", "Nublado"], 45: ["🌫️", "Niebla"], 48: ["🌫️", "Niebla helada"],
  51: ["🌦️", "Llovizna débil"], 53: ["🌦️", "Llovizna"], 55: ["🌧️", "Llovizna intensa"],
  56: ["🌧️", "Llovizna helada"], 57: ["🌧️", "Llovizna helada"],
  61: ["🌧️", "Lluvia débil"], 63: ["🌧️", "Lluvia"], 65: ["🌧️", "Lluvia fuerte"],
  66: ["🌧️", "Lluvia helada"], 67: ["🌧️", "Lluvia helada"],
  71: ["🌨️", "Nieve débil"], 73: ["🌨️", "Nieve"], 75: ["❄️", "Nieve intensa"], 77: ["🌨️", "Granos de nieve"],
  80: ["🌦️", "Chubascos"], 81: ["🌧️", "Chubascos"], 82: ["⛈️", "Chubascos fuertes"],
  85: ["🌨️", "Chubascos de nieve"], 86: ["❄️", "Chubascos de nieve"],
  95: ["⛈️", "Tormenta"], 96: ["⛈️", "Tormenta con granizo"], 99: ["⛈️", "Tormenta con granizo"],
};

const hora = (iso) => iso ? iso.slice(11, 16) : "–";

async function tiempoCiudad(c) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,` +
    `precipitation_sum,snowfall_sum,sunrise,sunset&current=temperature_2m` +
    `&timezone=auto&forecast_days=1`;
  const d = await (await fetch(url)).json();
  const v = (k) => d.daily[k][0];
  const [icono, texto] = WMO[v("weather_code")] || ["🌡️", "—"];
  const nieve = v("snowfall_sum") > 0 ? ` · ❄️ ${v("snowfall_sum")} cm` : "";
  const lluvia = v("precipitation_probability_max") != null ? `💧 ${v("precipitation_probability_max")}%` : "";
  return `
    <div class="ciudad">
      <span class="c-bandera" aria-hidden="true">${c.bandera}</span>
      <div class="c-top"><span class="c-nombre">${c.nombre}</span><span class="c-icono">${icono}</span></div>
      <div class="c-temp">${Math.round(d.current.temperature_2m)}°
        <span class="c-mm">${Math.round(v("temperature_2m_min"))}° / ${Math.round(v("temperature_2m_max"))}°</span></div>
      <div class="c-txt">${texto}</div>
      <div class="c-det">${lluvia}${nieve}</div>
      <div class="c-det">🌅 ${hora(v("sunrise"))} · 🌇 ${hora(v("sunset"))}</div>
    </div>`;
}

async function cargarTiempo() {
  const caja = document.getElementById("tiempo");
  if (!caja) return;
  try {
    const partes = await Promise.all(CIUDADES.map(tiempoCiudad));
    caja.innerHTML = partes.join("");
  } catch (e) {
    caja.innerHTML = "";
  }
}

function pintar(d) {
  $("fecha").textContent = d.titulo || d.fecha;
  $("frase").innerHTML = d.frase?.texto
    ? `<p>“${esc(d.frase.texto)}”</p><span>${esc(d.frase.referencia || "")}</span>` : "";
  const orden = (r) => { const i = ORDEN.indexOf(r.nombre); return i < 0 ? 99 : i; };
  d.regiones = [...(d.regiones || [])].sort((a, b) => orden(a) - orden(b));
  let html = "";

  if (d.tema_del_dia) {
    const t = d.tema_del_dia;
    html += `<section class="tema"><div class="etiqueta">${d.semanal ? "La semana" : "Tema del día"}</div>
      <h2>${esc(t.titulo)}</h2><p>${esc(t.texto)} ${enlace(t)}</p></section>`;
  }

  for (const r of d.regiones || []) {
    const secs = (r.secciones || []).filter((s) => s.items?.length)
      .map((s) => `<h3>${esc(s.tema)}</h3>${lista(s.items)}`).join("");
    if (secs) html += bloque(`${r.bandera || ""} ${esc(r.nombre)}`, foto(fotoFija(r.nombre) || r.imagen) + secs, "region");
  }

  if (d.me_afecta?.length) html += bloque("💶 Lo que me afecta", lista(d.me_afecta));
  if (d.positivas?.length) {
    html += bloque("🌱 Noticias positivas", d.positivas.map((it) => `
      <article class="positiva">
        ${it.imagen ? `<img src="${esc(it.imagen)}" alt="" loading="lazy" onerror="this.remove()">` : ""}
        <p>${esc(it.texto)} ${enlace(it)}</p>
      </article>`).join(""), "positivas");
  }
  if (d.agenda?.length) {
    html += bloque(d.semanal ? "📅 Próxima semana" : "📅 Próximos días", `<ul class="agenda">${d.agenda.map((a) =>
      `<li><span class="dia">${esc(a.fecha)}</span>${esc(a.texto)}</li>`).join("")}</ul>`, "agenda");
  }

  $("contenido").innerHTML = html;
  const ref = new Date(); ref.setUTCHours(CRON_UTC.h, CRON_UTC.m, 0, 0);
  const horaLocal = ref.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
  $("pie").textContent = `Actualizado cada día a las ${horaLocal} h`;
  $("anterior").disabled = pos >= dias.length - 1;
  $("siguiente").disabled = pos <= 0;
  window.scrollTo(0, 0);
}

async function cargar(i) {
  pos = i;
  try {
    const r = await fetch(`data/${dias[i]}.json?t=${Date.now()}`);
    pintar(await r.json());
  } catch (e) {
    $("contenido").innerHTML = `<p class="error">No se pudo cargar ${esc(dias[i])}.</p>`;
  }
}

async function iniciar() {
  try {
    const r = await fetch(`data/indice.json?t=${Date.now()}`);
    dias = await r.json();
    if (!dias.length) throw new Error("vacío");
    await cargar(0);
  } catch (e) {
    $("fecha").textContent = "Sin resúmenes todavía";
    $("contenido").innerHTML = `<p class="error">Aún no hay ningún resumen generado.</p>`;
  }
}

$("anterior").onclick = () => pos < dias.length - 1 && cargar(pos + 1);
$("siguiente").onclick = () => pos > 0 && cargar(pos - 1);

// Al volver a la app (desde segundo plano), recarga por si hay resumen nuevo.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") { iniciar(); cargarTiempo(); }
});

iniciar();
cargarTiempo();
