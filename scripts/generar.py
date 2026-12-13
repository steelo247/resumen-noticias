"""Genera el resumen diario: lee RSS -> Claude (Sonnet) -> docs/data/AAAA-MM-DD.json

Uso:
  python scripts/generar.py            # resumen de hoy
  python scripts/generar.py --semanal  # fuerza el formato semanal
Necesita la variable de entorno ANTHROPIC_API_KEY.
"""
import html
import json
import os
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

import anthropic
import feedparser

sys.path.insert(0, str(Path(__file__).parent))
from fuentes import FUENTES, HORAS, MAX_POR_FEED  # noqa: E402

MODELO = "claude-sonnet-5-5"
ZONA = ZoneInfo("Europe/Madrid")
RAIZ = Path(__file__).resolve().parent.parent
DATA = RAIZ / "docs" / "data"

DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
         "agosto", "septiembre", "octubre", "noviembre", "diciembre"]


def limpiar(texto: str, maximo: int = 280) -> str:
    texto = html.unescape(re.sub(r"<[^>]+>", " ", texto or ""))
    texto = re.sub(r"\s+", " ", texto).strip()
    return texto[:maximo]


def leer_feeds() -> str:
    limite = datetime.now(timezone.utc) - timedelta(hours=HORAS)
    bloques = []
    for region, feeds in FUENTES.items():
        lineas = []
        vistos = set()
        for medio, url in feeds:
            try:
                feed = feedparser.parse(url, agent="Mozilla/5.0 resumen-noticias")
            except Exception as e:  # un feed roto no debe tumbar el resto
                print(f"[aviso] {medio}: {e}")
                continue
            n = 0
            for e in feed.entries:
                fecha = e.get("published_parsed") or e.get("updated_parsed")
                if fecha and datetime(*fecha[:6], tzinfo=timezone.utc) < limite:
                    continue
                titulo = limpiar(e.get("title", ""), 200)
                clave = titulo.lower()[:60]
                if not titulo or clave in vistos:
                    continue
                vistos.add(clave)
                resumen = limpiar(e.get("summary", ""))
                lineas.append(f"- [{medio}] {titulo} — {resumen} <{e.get('link', '')}>")
                n += 1
                if n >= MAX_POR_FEED:
                    break
            print(f"{region} / {medio}: {n} noticias")
        bloques.append(f"### {region}\n" + ("\n".join(lineas) or "(sin noticias)"))
    return "\n\n".join(bloques)


def resumenes_semana(hoy: datetime) -> str:
    textos = []
    for i in range(1, 7):
        f = DATA / f"{(hoy - timedelta(days=i)).date()}.json"
        if f.exists():
            textos.append(f"## {f.stem}\n{f.read_text(encoding='utf-8')}")
    return "\n\n".join(textos)


PROMPT = """Eres el editor de un resumen de noticias personal para Marcin: ingeniero civil español \
que vive en Madrid y se muda a Eskilstuna (Suecia) en enero de 2027, de familia polaca, \
e invierte en una cartera indexada (MSCI World ~85% / Emergentes ~15%).

Hoy es {fecha_larga}. Abajo tienes titulares RSS de las últimas horas, agrupados por región.
{modo}

REGLAS
- Español de España, directo, sin relleno. Se lee en ~5 minutos en el móvil.
- Cada item: UNA frase con el dato concreto (cifras, nombres, fechas). Nada genérico.
- Usa solo información de los titulares que te doy; no inventes datos. Si una región \
no tiene nada relevante en un tema, omite ese tema.
- Política: neutral, sin opinar, describe hechos.
- Resume con tus palabras, no copies frases.
- Cada item lleva el medio y la URL exacta del titular del que sale.

Responde SOLO con JSON válido (sin ``` ni texto extra) con esta forma:
{{
  "fecha": "{fecha_iso}",
  "titulo": "{fecha_corta}",
  "semanal": {semanal_bool},
  "tema_del_dia": {{"titulo": "...", "texto": "3-4 frases con contexto", "fuente": "...", "url": "..."}},
  "regiones": [
    {{"nombre": "España", "bandera": "🇪🇸", "secciones": [
      {{"tema": "Política", "items": [{{"texto": "...", "fuente": "...", "url": "..."}}]}},
      {{"tema": "Economía", "items": [...]}},
      {{"tema": "Medioambiente", "items": [...]}}
    ]}}
    // en este orden: España 🇪🇸, Polonia 🇵🇱, Suecia 🇸🇪, Unión Europea 🇪🇺, EE. UU. 🇺🇸
    // 1-2 items por tema (3 si es semanal); Medioambiente solo si hay algo
  ],
  "me_afecta": [{{"texto": "...", "fuente": "...", "url": "..."}}],
  // 3-5 items: BCE/euríbor, Riksbank/corona, luz en Suecia, mercados MSCI World/emergentes, \
cosas prácticas para vivir en Madrid o mudarse a Suecia
  "positivas": [{{"texto": "...", "fuente": "...", "url": "..."}}],
  // 2-3 buenas noticias
  "agenda": [{{"texto": "...", "fecha": "..."}}]
  // solo si es semanal: fechas clave de la próxima semana; si no, lista vacía
}}

TITULARES
{titulares}
{extra}"""


def pedir_resumen(titulares: str, hoy: datetime, semanal: bool) -> dict:
    fecha_larga = f"{DIAS[hoy.weekday()]} {hoy.day} de {MESES[hoy.month - 1]} de {hoy.year}"
    modo = ("Es DOMINGO: haz el resumen SEMANAL (lo más importante de la semana por región, "
            "usando también los resúmenes diarios anteriores que te paso al final) y rellena 'agenda'."
            if semanal else "Haz el resumen DIARIO.")
    extra = ""
    if semanal:
        previos = resumenes_semana(hoy)
        if previos:
            extra = "\nRESÚMENES DIARIOS DE ESTA SEMANA\n" + previos
    prompt = PROMPT.format(
        fecha_larga=fecha_larga, fecha_iso=hoy.date().isoformat(),
        fecha_corta=fecha_larga.capitalize(), semanal_bool="true" if semanal else "false",
        modo=modo, titulares=titulares, extra=extra,
    )
    cliente = anthropic.Anthropic()
    ultimo_error = None
    for intento in range(2):
        resp = cliente.messages.create(
            model=MODELO, max_tokens=8000,
            messages=[{"role": "user", "content": prompt}],
        )
        texto = "".join(b.text for b in resp.content if b.type == "text").strip()
        texto = re.sub(r"^```(?:json)?\s*|\s*```$", "", texto)
        print(f"Tokens: entrada {resp.usage.input_tokens}, salida {resp.usage.output_tokens}")
        try:
            return json.loads(texto)
        except json.JSONDecodeError as e:
            ultimo_error = e
            print(f"[aviso] JSON inválido (intento {intento + 1}): {e}")
    raise SystemExit(f"No se pudo obtener JSON válido: {ultimo_error}")


def main():
    hoy = datetime.now(ZONA)
    semanal = "--semanal" in sys.argv or hoy.weekday() == 6
    titulares = leer_feeds()
    datos = pedir_resumen(titulares, hoy, semanal)
    datos["generado"] = hoy.isoformat(timespec="minutes")

    DATA.mkdir(parents=True, exist_ok=True)
    (DATA / f"{hoy.date()}.json").write_text(
        json.dumps(datos, ensure_ascii=False, indent=2), encoding="utf-8")

    # Índice de días disponibles (más reciente primero)
    dias = sorted((p.stem for p in DATA.glob("????-??-??.json")), reverse=True)
    (DATA / "indice.json").write_text(json.dumps(dias), encoding="utf-8")
    print(f"OK: {hoy.date()} ({'semanal' if semanal else 'diario'})")


if __name__ == "__main__":
    main()
