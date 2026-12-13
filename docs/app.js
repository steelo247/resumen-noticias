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

// Foto de cabecera de cada región (Wikimedia Commons)
const foto = (img) => img?.url ? `
  <figure class="banner">
    <img src="${esc(img.url)}" alt="${esc(img.lugar)}" loading="lazy" onerror="this.parentNode.remove()">
    <figcaption>${esc(img.lugar)}${img.pagina ? ` · <a href="${esc(img.pagina)}" target="_blank" rel="noopener">Wikimedia Commons</a>` : ""}</figcaption>
  </figure>` : "";

function pintar(d) {
  $("fecha").textContent = d.titulo || d.fecha;
  let html = "";

  if (d.tema_del_dia) {
    const t = d.tema_del_dia;
    html += `<section class="tema"><div class="etiqueta">${d.semanal ? "La semana" : "Tema del día"}</div>
      <h2>${esc(t.titulo)}</h2><p>${esc(t.texto)} ${enlace(t)}</p></section>`;
  }

  for (const r of d.regiones || []) {
    const secs = (r.secciones || []).filter((s) => s.items?.length)
      .map((s) => `<h3>${esc(s.tema)}</h3>${lista(s.items)}`).join("");
    if (secs) html += bloque(`${r.bandera || ""} ${esc(r.nombre)}`, foto(r.imagen) + secs, "region");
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
  $("pie").textContent = d.generado ? `Generado: ${d.generado.replace("T", " ")}` : "";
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
  if (document.visibilityState === "visible") iniciar();
});

iniciar();
