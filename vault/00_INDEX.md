# Albion Stats · web pública

Página pública que presenta **Albion Stats** (la app de `~/Work/albion-calculator`): qué hace, capturas reales y ejemplos de uso. La pidió el usuario el 2026-12-02: «Haz una página pública, hostéala en el portátil donde tengo también un bot de Discord, en su propio docker, quiero que tenga información acerca de la aplicación de albion stats, comprueba otras webs con el mismo producto o parecido, pon imágenes de la aplicación y sus ejemplos de uso».

El mismo día, al querer una dirección fija sin pagar un dominio, eligió pasarla a **Cloudflare Pages** ([[04-despliegue]]). Desde el 2026-12-03 está en español, inglés y portugués, según el idioma del visitante ([[08-idiomas]]).

Lee esto antes de cambiar nada.

| Nota | De qué va |
|---|---|
| [[01-que-es]] | Qué es la web, qué hay en cada carpeta y reglas |
| [[02-contenido]] | Secciones de la página y de dónde sale cada dato |
| [[03-capturas]] | Cómo se sacaron las capturas y cómo rehacerlas |
| [[04-despliegue]] | Cloudflare Pages, cómo publicar y la copia del portátil (parada) |
| [[05-competencia]] | Webs parecidas que se revisaron y qué se copió de ellas |
| [[06-pendientes]] | Lo que falta o hay que decidir |
| [[07-buscadores]] | Google: robots, sitemap, datos estructurados y Search Console |
| [[08-idiomas]] | Español, inglés y portugués: cómo se elige el idioma y cómo mantener las tres |

**Enlaces rápidos**
- Código: `~/Work/albion-stats-web`, con copia **pública** en GitHub `lucasgonz4lez/albion-stats-web` desde el 2026-12-04 (rama `master`; tras cada commit, `git push`). Historial reescrito ese día con la dirección privada de GitHub y sin `.wrangler/` (copia del viejo en `~/Work/.archivo/albion-stats-web-antes-email-2026-12-04.bundle`).
- **URL pública: https://albion-stats.pages.dev** (Cloudflare Pages; publicar con `bash tools/publicar-pages.sh`, [[04-despliegue]]).
- En el portátil (`~/albion-stats-web`) estuvo al principio con Docker; ahora está parada.
- La app: `~/Work/albion-calculator` (su vault enlaza aquí en la sección 31).
