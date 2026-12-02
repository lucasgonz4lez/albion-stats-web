# Qué es

> Índice: [[00_INDEX]].

Una página estática (HTML + CSS + un JS mínimo) en tres idiomas (español neutro, inglés y portugués de Brasil, [[08-idiomas]]), con los colores y la fuente de la app.

## Carpetas
- `site/`: lo que se publica.
  - `index.html`: toda la página, en español. `en/index.html` y `pt/index.html`: la misma en inglés y portugués.
  - `styles.css`: colores de `:root` copiados de `styles.css` de la app, más el latón de su icono (`--gold-1`, `--gold-2`, `--gold`).
  - `site.js`: amplía las capturas en un `<dialog>`. Sin JS, el enlace abre la imagen.
  - `img/`: capturas en WebP y `compartir.jpg` (1200×630, para redes sociales).
  - `fonts/manrope-latin.woff2`: Manrope (licencia OFL), servida desde la propia web para no mandar a los visitantes a Google Fonts.
  - `icon.svg`: el icono de la app.
  - `_headers`: cabeceras de seguridad y caché para Cloudflare Pages.
  - `404.html`: página de «no existe» (y una en `en/` y `pt/`).
  - `robots.txt`, `sitemap.xml`: para buscadores ([[07-buscadores]]).
- `functions/index.js`: elige el idioma de la portada ([[08-idiomas]]).
- `tools/publicar-pages.sh`: publica en Cloudflare Pages ([[04-despliegue]]). `tools/comprobar-idiomas.py`: comprueba que las tres versiones coinciden.
- `nginx.conf`, `docker-compose.yml`: la copia del portátil, ahora parada ([[04-despliegue]]).
- `tools/capturas/`: scripts para rehacer las capturas ([[03-capturas]]).
- `vault/`: esta documentación. No se despliega.

## Reglas
- **Nada inventado.** Las mismas reglas que la app: cada número de la página sale de una captura real (servidor Europa, 2026-12-02) y lo dice. No se afirma nada de la app que no esté en su documentación; lo que en la app está «sin comprobar» no se anuncia (por ejemplo, la detección de compras y ventas del Flipeo, o «fórmulas comprobadas» de fabricación y alquimia).
- **Sin datos personales.** Ni el nombre, ni el correo, ni el usuario de GitHub del dueño. Los nombres de jugadores salen difuminados en cualquier captura de combate.
- **Sin terceros.** Ni fuentes, ni analítica, ni scripts de fuera. La CSP de `_headers` (y de `nginx.conf`) lo impone (`default-src 'self'`).
- **No se reparte la app desde aquí.** Cada instalador es personal (sección 30 de la app, `tools/instaladores.py`). La página no lleva enlaces de descarga ni precio.
- Si cambia la app (una sección nueva, otra que se quita), actualiza la página **en los tres idiomas** y [[02-contenido]].
