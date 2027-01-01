"""Fuentes RSS por región. Edita libremente: añade, quita o cambia feeds.

Cada entrada: (nombre_del_medio, url_del_feed).
Los feeds de Google News (news.google.com/rss/search?...) son un buen comodín:
cambia el texto de q= para buscar lo que quieras. "when:1d" = último día.
"""


def gnews(query: str, lang: str = "es", country: str = "ES") -> str:
    from urllib.parse import quote_plus
    q = quote_plus(f"{query} when:1d")
    return f"https://news.google.com/rss/search?q={q}&hl={lang}&gl={country}&ceid={country}:{lang}"


FUENTES = {
    "España": [
        ("El País", "https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada"),
        ("El Mundo", "https://e00-elmundo.uecdn.es/elmundo/rss/portada.xml"),
        ("Europa Press", "https://www.europapress.es/rss/rss.aspx"),
        ("Expansión", "https://e00-expansion.uecdn.es/rss/economia.xml"),
        ("Google News ES", gnews("España política economía")),
    ],
    "Polonia": [
        ("Notes from Poland", "https://notesfrompoland.com/feed/"),
        ("Google News PL", gnews("Polska rząd gospodarka", "pl", "PL")),
        ("Google News Poland EN", gnews("Poland", "en", "GB")),
    ],
    "Suecia": [
        ("The Local Sweden", "https://www.thelocal.se/feeds/rss.php"),
        ("SVT Nyheter", "https://www.svt.se/nyheter/rss.xml"),
        ("Google News SE", gnews("Sweden", "en", "GB")),
    ],
    "Unión Europea": [
        ("Politico Europe", "https://www.politico.eu/feed/"),
        ("Euronews", "https://www.euronews.com/rss?level=theme&name=news"),
        ("Google News UE", gnews("Unión Europea Bruselas Comisión")),
    ],
    "EE. UU.": [
        ("NPR", "https://feeds.npr.org/1001/rss.xml"),
        ("BBC US", "https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml"),
        ("Google News US", gnews("United States Trump Congress economy", "en", "US")),
    ],
    "Mercados y bolsillo": [
        ("Google News MSCI World", gnews("MSCI World index stocks", "en", "US")),
        ("Google News emergentes", gnews("emerging markets stocks MSCI", "en", "US")),
        ("Google News BCE", gnews("BCE euríbor tipos")),
        ("Google News Riksbank", gnews("Riksbanken OR elpriset OR kronan", "sv", "SE")),
        ("Google News mercados", gnews("bolsas Wall Street Ibex mercados")),
    ],
    "Medioambiente": [
        ("Google News clima", gnews("clima medioambiente energía renovable")),
    ],
    "Positivas": [
        ("Positive News", "https://www.positive.news/feed/"),
        ("Good News Network", "https://www.goodnewsnetwork.org/feed/"),
        ("ScienceDaily", "https://www.sciencedaily.com/rss/top/science.xml"),
        ("Google News inventos", gnews("invento innovación descubrimiento científico")),
        ("Google News naturaleza", gnews("species recovery conservation wildlife rewilding", "en", "GB")),
    ],
}

# Horas hacia atrás por región (las positivas se publican menos, así que miramos más días).
HORAS_POR_REGION = {"Positivas": 96}

# Lugares para la foto de cabecera de cada región (se elige uno distinto cada día
# y se busca la foto en Wikimedia Commons). Añade o quita los que quieras.
LUGARES = {
    "España": ["Puente Nuevo Ronda", "Alhambra Granada", "La Concha San Sebastián",
               "Plaza de España Sevilla", "Picos de Europa", "Toledo skyline",
               "Teide Tenerife", "Gran Vía Madrid", "Sagrada Família", "Cuenca casas colgadas"],
    "Polonia": ["Kraków Main Square", "Morskie Oko", "Gdańsk Long Bridge", "Wrocław Market Square",
                "Poznań Old Market Square", "Malbork Castle", "Warsaw Old Town", "Bieszczady"],
    "Suecia": ["Gamla stan Stockholm", "Abisko", "Visby", "Stockholm archipelago",
               "Eskilstuna", "Gothenburg harbour", "Kebnekaise", "Uppsala Cathedral"],
    "Unión Europea": ["Grand-Place Brussels", "Prague Charles Bridge", "Lisbon Alfama",
                      "Amsterdam canals", "Dolomites Tre Cime", "Hallstatt", "Dubrovnik", "Tallinn Old Town"],
    "EE. UU.": ["Grand Canyon", "Manhattan skyline", "Yosemite Valley", "Golden Gate Bridge",
                "Monument Valley", "Chicago skyline", "Yellowstone Grand Prismatic", "Zion Canyon"],
}

# Máximo de titulares por feed (controla el coste: más titulares = más tokens).
MAX_POR_FEED = 8
# Solo noticias de las últimas N horas.
HORAS = 30


# Fotos fijas de cabecera por región (si una región está aquí, se usa siempre esta foto
# en vez de buscar una distinta cada día). Formato: {"url":..., "lugar":..., "pagina":...}
FOTOS_FIJAS = {}
