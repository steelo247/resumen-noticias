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

Entrega el resultado llamando a la herramienta "guardar_resumen" (no escribas texto aparte).
- regiones, en este orden: España 🇪🇸, Polonia 🇵🇱, Suecia 🇸🇪, Unión Europea 🇪🇺, EE. UU. 🇺🇸.
- Temas por región: Política, Economía y (solo si hay algo) Medioambiente; 1-2 items por tema \
({max_items} como máximo si es semanal).
- me_afecta: 3-5 items (BCE/euríbor, Riksbank/corona, luz en Suecia, mercados MSCI World/emergentes, \
cosas prácticas para vivir en Madrid o mudarse a Suecia).
- positivas: 2-3 buenas noticias.
- agenda: solo si es semanal (fechas clave de la próxima semana); si no, lista vacía.
- titulo: "{fecha_corta}". fecha: "{fecha_iso}". semanal: {semanal_bool}.
- Sé conciso: cada texto, una sola frase.

TITULARES
{titulares}
{extra}"""


ITEM = {"type": "object", "properties": {"texto": {"type": "string"}, "fuente": {"type": "string"}, "url": {"type": "string"}}, "required": ["texto", "fuente", "url"]}

HERRAMIENTA = {
    "name": "guardar_resumen",
    "description": "Guarda el resumen de noticias estructurado.",
    "input_schema": {
        "type": "object",
        "properties": {
            "fecha": {"type": "string"},
            "titulo": {"type": "string"},
            "semanal": {"type": "boolean"},
            "tema_del_dia": {"type": "object", "properties": {
                "titulo": {"type": "string"}, "texto": {"type": "string"},
                "fuente": {"type": "string"}, "url": {"type": "string"}},
                "required": ["titulo", "texto"]},
            "regiones": {"type": "array", "items": {"type": "object", "properties": {
                "nombre": {"type": "string"}, "bandera": {"type": "string"},
                "secciones": {"type": "array", "items": {"type": "object", "properties": {
                    "tema": {"type": "string"},
                    "items": {"type": "array", "items": ITEM}},
                    "required": ["tema", "items"]}}},
                "required": ["nombre", "bandera", "secciones"]}},
            "me_afecta": {"type": "array", "items": ITEM},
            "positivas": {"type": "array", "items": ITEM},
            "agenda": {"type": "array", "items": {"type": "object", "properties": {
                "fecha": {"type": "string"}, "texto": {"type": "string"}},
                "required": ["fecha", "texto"]}},
        },
        "required": ["fecha", "titulo", "semanal", "tema_del_dia", "regiones", "me_afecta", "positivas", "agenda"],
    },
}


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
        modo=modo, titulares=titulares, extra=extra, max_items=3 if semanal else 2,
    )
    cliente = anthropic.Anthropic()
    for intento in range(2):
        resp = cliente.messages.create(
            model=MODELO, max_tokens=16000,
            tools=[HERRAMIENTA],
            tool_choice={"type": "auto"},
            messages=[{"role": "user", "content": prompt}],
        )
        print(f"Tokens: entrada {resp.usage.input_tokens}, salida {resp.usage.output_tokens}, "
              f"fin: {resp.stop_reason}")
        if resp.stop_reason != "max_tokens":
            for bloque in resp.content:
                if bloque.type == "tool_use":
                    return bloque.input
            # Plan B: si respondió con texto, buscar el JSON dentro
            texto = "".join(b.text for b in resp.content if b.type == "text")
            ini, fin = texto.find("{"), texto.rfind("}")
            if ini != -1 and fin > ini:
                try:
                    return json.loads(texto[ini:fin + 1])
                except json.JSONDecodeError:
                    pass
        print(f"[aviso] Respuesta incompleta (intento {intento + 1})")
    raise SystemExit("No se pudo obtener el resumen.")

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
