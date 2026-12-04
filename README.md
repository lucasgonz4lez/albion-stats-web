# Albion Stats · web

Página de presentación de **Albion Stats**, una aplicación de escritorio con calculadoras y herramientas de mercado para Albion Online.

**🔗 https://albion-stats.pages.dev**

![Portada de Albion Stats](site/img/inicio.webp)

Este repositorio es solo la web. El código de la aplicación es privado.

## Qué tiene

- **Tres idiomas**: español, inglés y portugués. Una **Cloudflare Pages Function** (`functions/index.js`) elige el idioma de la portada según el navegador o según lo que eligió el visitante antes (se guarda en una cookie).
- **Sin dependencias ni terceros**: ni frameworks, ni analítica, ni fuentes externas. La política de seguridad (CSP en `site/_headers`) solo permite recursos de la propia web.
- **Capturas reales** de la app en WebP. Se amplían en un `<dialog>`, y sin JavaScript el enlace abre la imagen.
- **Capturas automáticas**: unos scripts de Node manejan Chromium sin ventana (Chrome DevTools Protocol) para rehacer todas las capturas cuando cambia la app (`tools/capturas/`).
- **SEO**: `sitemap.xml` con `hreflang`, datos estructurados JSON-LD y verificación en Google Search Console.
- **Comprobación de idiomas**: `tools/comprobar-idiomas.py` verifica que las tres versiones tengan la misma estructura antes de publicar.

## Tecnologías

HTML, CSS y JavaScript sin framework · Cloudflare Pages y Pages Functions · Node (capturas) · Python (comprobaciones)

## Publicar

```bash
npx wrangler@4 login          # solo la primera vez
bash tools/publicar-pages.sh  # comprueba los idiomas y publica site/ y functions/
```

## Estructura

```
site/          lo que se publica (index.html, en/, pt/, estilos, capturas)
functions/     elección de idioma en Cloudflare
tools/         publicación, comprobaciones y scripts de capturas
vault/         documentación (Obsidian): empieza por vault/00_INDEX.md
nginx.conf     versión anterior, autoalojada con nginx en Docker
```
