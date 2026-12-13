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
    ],
}

# Máximo de titulares por feed (controla el coste: más titulares = más tokens).
MAX_POR_FEED = 12
# Solo noticias de las últimas N horas.
HORAS = 30
