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
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

import anthropic
import feedparser

sys.path.insert(0, str(Path(__file__).parent))
from fuentes import FUENTES, HORAS, HORAS_POR_REGION, LUGARES, MAX_POR_FEED  # noqa: E402
try:
    from fuentes import FOTOS_FIJAS
except ImportError:
    FOTOS_FIJAS = {}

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


def imagen_entrada(e) -> str:
    for clave in ("media_content", "media_thumbnail"):
        for m in e.get(clave, []) or []:
            if m.get("url"):
                return m["url"]
    for enl in e.get("links", []):
        if enl.get("type", "").startswith("image/"):
            return enl.get("href", "")
    m = re.search(r'<img[^>]+src="([^"]+)"', e.get("summary", "") + str(e.get("content", "")))
    return m.group(1) if m else ""


def leer_feeds() -> str:
    bloques = []
    for region, feeds in FUENTES.items():
        horas = HORAS_POR_REGION.get(region, HORAS)
        limite = datetime.now(timezone.utc) - timedelta(hours=horas)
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
                resumen = limpiar(e.get("summary", ""), 160)  # entradilla corta: abarata el resumen
                img = imagen_entrada(e) if region == "Positivas" else ""
                img = f" [img: {img}]" if img else ""
                lineas.append(f"- [{medio}] {titulo} — {resumen} <{e.get('link', '')}>{img}")
                n += 1
                if n >= MAX_POR_FEED:
                    break
            print(f"{region} / {medio}: {n} noticias")
        bloques.append(f"### {region}\n" + ("\n".join(lineas) or "(sin noticias)"))
    return "\n\n".join(bloques)


def foto_lugar(region: str, hoy: datetime) -> dict | None:
    """Busca en Wikimedia Commons una foto horizontal de un lugar de la región."""
    if region in FOTOS_FIJAS:
        return FOTOS_FIJAS[region]
    lugares = LUGARES.get(region)
    if not lugares:
        return None
    inicio = (hoy.toordinal() + len(region)) % len(lugares)
    for k in range(len(lugares)):  # si un lugar falla, prueba el siguiente
        lugar = lugares[(inicio + k) % len(lugares)]
        params = urllib.parse.urlencode({
            "action": "query", "format": "json", "generator": "search",
            "gsrsearch": f"{lugar} filetype:bitmap", "gsrnamespace": 6, "gsrlimit": 15,
            "prop": "imageinfo", "iiprop": "url|size|mime", "iiurlwidth": 1200,
        })
        req = urllib.request.Request(
            f"https://commons.wikimedia.org/w/api.php?{params}",
            headers={"User-Agent": "resumen-noticias/1.0 (https://github.com/steelo247/resumen-noticias)"})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                paginas = json.load(r).get("query", {}).get("pages", {})
        except Exception as e:
            print(f"[aviso] foto {lugar}: {e}")
            continue
        candidatas = []
        for pg in paginas.values():
            info = (pg.get("imageinfo") or [{}])[0]
            w, h = info.get("width", 0), info.get("height", 1)
            if info.get("mime") == "image/jpeg" and w >= 1600 and w / h >= 1.4:
                candidatas.append((pg.get("index", 99), info))
        if candidatas:
            info = sorted(candidatas, key=lambda c: c[0])[0][1]
            return {"url": info.get("thumburl") or info["url"], "lugar": lugar,
                    "pagina": info.get("descriptionurl", "")}
    return None


def versiculos_usados(dias: int = 14) -> list[str]:
    """Referencias de los versículos de los últimos días, para no repetirlos."""
    usados = []
    for f in sorted(DATA.glob("????-??-??.json"), reverse=True)[:dias]:
        try:
            ref = (json.loads(f.read_text(encoding="utf-8")).get("frase") or {}).get("referencia")
        except Exception:
            continue
        if ref and ref not in usados:
            usados.append(ref)
    return usados


def aviso_repetidos() -> str:
    usados = versiculos_usados()
    return ("NO repitas ninguno de estos versículos, ya usados en los últimos días: "
            + "; ".join(usados) + ". Elige uno distinto.") if usados else ""


def agenda_previa() -> str:
    previos = sorted(DATA.glob("????-??-??.json"), reverse=True)
    for f in previos[:3]:
        try:
            agenda = json.loads(f.read_text(encoding="utf-8")).get("agenda")
        except Exception:
            continue
        if agenda:
            return f"\nAGENDA PUBLICADA EL {f.stem} (actualízala; quita lo que ya pasó)\n" + \
                json.dumps(agenda, ensure_ascii=False)
    return ""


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
- regiones, en este orden: España 🇪🇸, Suecia 🇸🇪, Polonia 🇵🇱, Unión Europea 🇪🇺, EE. UU. 🇺🇸.
- Temas por región: Política, Economía y (solo si hay algo) Medioambiente; 1-2 items por tema \
({max_items} como máximo si es semanal).
- me_afecta: EXACTAMENTE 5 items. SIEMPRE empieza por 1 item sobre el MSCI World y 1 sobre mercados \
emergentes (cómo van y por qué); después BCE/euríbor, Riksbank/corona, luz en Suecia y cosas \
prácticas para vivir en Madrid o mudarse a Suecia.
- positivas: 3-4 buenas noticias variadas: naturaleza y ecosistemas (especies que se recuperan, \
conservación), inventos y avances científicos curiosos, y sociedad. Si el titular trae [img: URL], \
pon esa URL en "imagen"; si no, deja "imagen" vacío. Prioriza las que tengan imagen.
- agenda: eventos importantes con fecha de los próximos 7 días (bancos centrales, datos de \
IPC/empleo, votaciones, cumbres, elecciones). Solo fechas que aparezcan en los titulares o en la \
agenda previa; no inventes. Ordénalos por fecha.
- frase: un versículo breve de la Biblia (máx. 35 palabras) que encaje con el día: tiempo \
litúrgico (Adviento, Navidad, Cuaresma, Semana Santa, Pascua…), festividad o, si no hay nada \
especial, uno inspirador. Cita LITERAL de la Reina-Valera 1909 y su referencia en formato "Libro capítulo:versículo". \
Si no estás seguro del texto exacto, elige otro versículo que sí conozcas bien. {repetidos}
- titulo: "{fecha_corta}". fecha: "{fecha_iso}". semanal: {semanal_bool}.
- Sé conciso: cada texto, una sola frase.

TITULARES
{titulares}
{extra}{agenda}"""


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
            "frase": {"type": "object", "properties": {
                "texto": {"type": "string"}, "referencia": {"type": "string"}},
                "required": ["texto", "referencia"]},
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
            "positivas": {"type": "array", "items": {"type": "object", "properties": {
                "texto": {"type": "string"}, "fuente": {"type": "string"}, "url": {"type": "string"},
                "imagen": {"type": "string"}}, "required": ["texto", "fuente", "url"]}},
            "agenda": {"type": "array", "items": {"type": "object", "properties": {
                "fecha": {"type": "string"}, "texto": {"type": "string"}},
                "required": ["fecha", "texto"]}},
        },
        "required": ["fecha", "titulo", "semanal", "frase", "tema_del_dia", "regiones", "me_afecta", "positivas", "agenda"],
    },
}


def pedir_resumen(titulares: str, hoy: datetime, semanal: bool) -> dict:
    fecha_larga = f"{DIAS[hoy.weekday()]} {hoy.day} de {MESES[hoy.month - 1]} de {hoy.year}"
    modo = ("Es DOMINGO: haz el resumen SEMANAL (lo más importante de la semana por región, "
            "usando también los resúmenes diarios anteriores que te paso al final)."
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
        agenda=agenda_previa(), repetidos=aviso_repetidos(),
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


def pedir_frase(hoy: datetime) -> dict | None:
    """Plan B: si el resumen llega sin versículo, se pide aparte (consulta muy barata)."""
    fecha_larga = f"{DIAS[hoy.weekday()]} {hoy.day} de {MESES[hoy.month - 1]} de {hoy.year}"
    prompt = (f"Hoy es {fecha_larga}. Dame un versículo breve de la Biblia (máx. 35 palabras) que "
              "encaje con el día: tiempo litúrgico (Adviento, Navidad, Cuaresma, Semana Santa, Pascua…), "
              "festividad o, si no hay nada especial, uno inspirador. Cita LITERAL de la Reina-Valera 1909; "
              "si no estás seguro del texto exacto, elige otro que conozcas bien. " + aviso_repetidos() + " Responde SOLO con JSON: "
              '{"texto": "...", "referencia": "Libro capítulo:versículo"}')
    try:
        resp = anthropic.Anthropic().messages.create(
            model=MODELO, max_tokens=300, messages=[{"role": "user", "content": prompt}])
        texto = "".join(b.text for b in resp.content if b.type == "text")
        ini, fin = texto.find("{"), texto.rfind("}")
        frase = json.loads(texto[ini:fin + 1])
        return frase if frase.get("texto") else None
    except Exception as e:
        print(f"[aviso] frase: {e}")
        return None


def main():
    hoy = datetime.now(ZONA)
    if "--si-falta" in sys.argv and (DATA / f"{hoy.date()}.json").exists():
        print(f"Ya existe el resumen de {hoy.date()}: no hago nada.")
        return
    semanal = "--semanal" in sys.argv  # los domingos también es un resumen normal
    titulares = leer_feeds()
    datos = pedir_resumen(titulares, hoy, semanal)
    datos["generado"] = hoy.isoformat(timespec="minutes")
    if not (datos.get("frase") or {}).get("texto"):
        print("Sin versículo en el resumen: lo pido aparte")
        datos["frase"] = pedir_frase(hoy)
    print(f"Versículo: {(datos.get('frase') or {}).get('referencia', '—')}")
    for r in datos.get("regiones", []):
        foto = foto_lugar(r.get("nombre", ""), hoy)
        if foto:
            r["imagen"] = foto
            print(f"Foto {r['nombre']}: {foto['lugar']}")

    DATA.mkdir(parents=True, exist_ok=True)
    (DATA / f"{hoy.date()}.json").write_text(
        json.dumps(datos, ensure_ascii=False, indent=2), encoding="utf-8")

    # Índice de días disponibles (más reciente primero)
    dias = sorted((p.stem for p in DATA.glob("????-??-??.json")), reverse=True)
    (DATA / "indice.json").write_text(json.dumps(dias), encoding="utf-8")
    print(f"OK: {hoy.date()} ({'semanal' if semanal else 'diario'})")


if __name__ == "__main__":
    main()
