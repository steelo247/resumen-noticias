# Resumen de noticias

Resumen diario personal (España, Polonia, Suecia, UE, EE. UU.) generado con Claude Sonnet
y publicado en GitHub Pages: https://steelo247.github.io/resumen-noticias/

## Cómo funciona
1. Cada mañana (05:00 UTC) GitHub Actions ejecuta `scripts/generar.py`.
2. El script lee los feeds RSS de `scripts/fuentes.py`, se los pasa a Claude y guarda
   el resultado en `docs/data/AAAA-MM-DD.json`.
3. La web (`docs/`) lee esos JSON y los muestra. Los domingos el resumen es semanal.

## Qué tocar para personalizar
| Quiero cambiar…            | Archivo                                    |
|----------------------------|--------------------------------------------|
| Colores / estilo           | `docs/style.css` (variables al principio)  |
| Estructura de la página    | `docs/app.js`, `docs/index.html`           |
| Fuentes de noticias        | `scripts/fuentes.py`                       |
| Qué y cómo resume Claude   | `PROMPT` en `scripts/generar.py`           |
| Modelo (Sonnet/Haiku)      | `MODELO` en `scripts/generar.py`           |
| Hora de ejecución          | `cron` en `.github/workflows/resumen-diario.yml` |

## Lanzarlo a mano
Pestaña **Actions → Resumen diario → Run workflow**.

La clave de la API va SOLO en *Settings → Secrets and variables → Actions* como
`ANTHROPIC_API_KEY`. Nunca en el código.
