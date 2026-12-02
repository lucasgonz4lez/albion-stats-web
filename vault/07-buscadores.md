# Google y otros buscadores

> Índice: [[00_INDEX]].

El usuario preguntó el 2026-12-02 cómo hacer que la web salga en Google al buscar «albion stats».

## Hecho en la web
- `site/robots.txt`: deja pasar a todos los buscadores y dice dónde está el mapa del sitio.
- `site/sitemap.xml`: las tres versiones de idioma con sus `hreflang` ([[08-idiomas]]). Si se añaden páginas o cambia mucho el contenido, añádelas y cambia `lastmod`.
- En `index.html`, datos estructurados (JSON-LD): `WebSite` con `name: "Albion Stats"` (para que Google enseñe ese nombre de sitio en los resultados) y `SoftwareApplication` (qué es, Windows y Linux, en español). **Sin valoraciones ni precio**: no hay datos reales. La CSP no lo bloquea: el navegador no ejecuta ese bloque.
- El texto encima del titular dice «Albion Stats · para Albion Online, en español», para que el nombre salga en la página y no solo en el título.
- Las publicaciones de prueba (`<id>.albion-stats.pages.dev`) ya llevan `X-Robots-Tag: noindex` de Cloudflare: no compiten con la buena. Además `canonical` apunta a `https://albion-stats.pages.dev/`.

## Lo que hace el usuario (cuenta de Google suya)
1. [Google Search Console](https://search.google.com/search-console) → Añadir propiedad → **Prefijo de la URL**: `https://albion-stats.pages.dev/` (no «Dominio»: no tenemos el DNS de pages.dev).
2. Verificar con **Etiqueta HTML** (o archivo HTML). El usuario pasa la etiqueta (`<meta name="google-site-verification" …>`); se pone en `index.html` y se publica. El código no es secreto (queda a la vista en la página), pero no hace falta guardarlo en ningún otro sitio. Hay que dejarlo puesto: si se quita, se pierde la verificación.
   - **Hecho el 2026-12-02:** etiqueta puesta en `index.html` (debajo de `canonical`) y publicada. Verificada el mismo día. Sitemap enviado (estado «No se ha podido obtener» sin «Última lectura»: Google aún no lo ha leído, normal en una propiedad nueva). «Solicitar indexación» dio **«Cuota superada»**: Google limita esas peticiones por día y en propiedades nuevas a veces salta a la primera; se reintenta al día siguiente o se deja al sitemap.
3. En Search Console: Sitemaps → `sitemap.xml`; y en «Inspección de URLs», la portada → «Solicitar indexación».
4. Opcional: [Bing Webmaster Tools](https://www.bing.com/webmasters) → importar desde Search Console (Bing también alimenta a DuckDuckGo y otros).

## Qué esperar
- Indexar una web nueva tarda de unos días a unas semanas.
- «albion stats» a secas en Google (2026-12-02) da resultados de fútbol (Brighton & Hove Albion, West Bromwich Albion, jugadores llamados Albion) y, con «albion online», estadísticas de jugadores de Steam. Salir arriba ahí no se puede prometer. Con el nombre en el título, el nombre del sitio y la página en español, lo normal es salir antes con búsquedas como «albion stats app», «albion stats albion online» o en español («calculadora refinado albion»).
- Lo que más ayuda después: enlaces desde otros sitios (Reddit, foros de Albion, Discord con web pública, vídeos). Es decisión del usuario dónde y si la anuncia, porque la app se reparte solo con instaladores personales.
- Un dominio propio (`albion-stats.com`) no es imprescindible, pero ayuda a la confianza y deja la dirección para siempre; si se cambia, Search Console necesita la propiedad nueva y una redirección.
