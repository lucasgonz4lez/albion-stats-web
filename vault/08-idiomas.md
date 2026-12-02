# Idiomas

> Índice: [[00_INDEX]].

Desde el 2026-12-03 la web está en **español, inglés y portugués (Brasil)**. El usuario pidió: «En la página, quiero que adaptes el idioma de la página al usuario». Se eligieron esos tres (Brasil es una de las comunidades grandes de Albion; el inglés sirve a todos los demás). La app sigue solo en español, y las versiones en inglés y portugués lo dicen claro (píldora «App in Spanish», pie de página, preguntas y «Cómo conseguirla»). Las capturas son las mismas en los tres.

## Páginas
| Idioma | Dirección | Archivo |
|---|---|---|
| Español (original) | `/` | `site/index.html` |
| Inglés | `/en/` | `site/en/index.html` |
| Portugués (Brasil) | `/pt/` | `site/pt/index.html` |

Cada una tiene su `404.html` en su carpeta (Pages usa el más cercano). Todas usan rutas absolutas (`/img/…`, `/styles.css`) para servir igual desde cualquier carpeta.

## Cómo se elige el idioma
Solo la portada (`/`) cambia de idioma sola, con `functions/index.js` (Cloudflare Pages Functions, solo corre para `/`; el resto son archivos fijos):
1. `/?lang=es|en|pt`: lo que pulsa el visitante en el selector **ES · EN · PT** de la cabecera. Se guarda un año en la cookie `idioma` (solo esa preferencia; no hace falta aviso de cookies) y lleva a su página.
2. La cookie `idioma`, si ya eligió antes.
3. El idioma del navegador (`Accept-Language`), por orden de preferencia: español, inglés o portugués; catalán, gallego y euskera → español; cualquier otro → inglés.
4. Sin `Accept-Language` (Googlebot no la manda) o si es un robot (Googlebot, Bing, vistas previas de Discord, WhatsApp, Telegram…): español, sin redirigir. Así Google indexa la portada en español y los enlaces compartidos en Discord salen en español.

`/en/` y `/pt/` nunca redirigen (lo que recomienda Google): quien llega por un enlace a una de ellas la ve tal cual y puede cambiar con el selector.

## Para Google
- Cada página tiene su `canonical` y los `hreflang` de las tres (`es`, `en`, `pt`) más `x-default` → `/` (la portada que elige idioma).
- `sitemap.xml` tiene las tres direcciones con sus alternativas. Cambia `lastmod` si cambias el contenido.
- `og:locale` en cada una y `SoftwareApplication` (JSON-LD) traducido. `WebSite` (nombre del sitio) solo en la portada.

## Si cambias el contenido
**Hay que cambiar los tres archivos.** `tools/comprobar-idiomas.py` compara la estructura (secciones, capturas, enlaces, ids y `hreflang`, en el mismo orden; el texto y las negritas pueden variar) y para si no coinciden. `publicar-pages.sh` lo ejecuta antes de publicar.

Números en cada idioma: español y portugués `716.842` y `71,7 %`/`71,7%`; inglés `716,842` y `71.7%`. Fechas: «2 de diciembre de 2026», «2 December 2026», «2 de dezembro de 2026».

Términos usados (los de la comunidad de cada idioma): plata/silver/prata; refinado/refining/refino; fabricación/crafting/fabricação; cocina/cooking/culinária; órdenes de compra/buy orders/ordens de compra; Mercado Negro/Black Market/Mercado Negro; flipeo/flipping/flip; foco/focus/foco; Tablones/Planks/Tábuas; Lingotes/Metal Bars/Barras; Cuero/Leather/Couro; Tablas de pino/Pine Planks/Tábuas de pinho.

## Probar antes de publicar
`RAMA=prueba bash tools/publicar-pages.sh` sube una copia a `https://prueba.albion-stats.pages.dev` (Cloudflare le pone `noindex`). Ahí se prueba con:
```bash
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' -H 'Accept-Language: pt-BR' https://prueba.albion-stats.pages.dev/
```
Lo probado el 2026-12-03: sin cabecera, español y catalán → español (200); en-US, ruso y alemán → `/en/`; pt-BR y «fr, luego pt» → `/pt/`; Googlebot y Discordbot con en-US → español; la cookie manda sobre el navegador; `?lang=en` guarda la cookie; `/en/` con navegador español no redirige; 404 en cada idioma; en Chromium, el selector cambia y se recuerda, y en móvil (390 px) nada se sale.

## Añadir otro idioma
Copia `site/en/` a `site/<código>/`, tradúcela, añade el código a `PAGINAS` en `functions/index.js`, al selector `.langs` y a los `hreflang` de **todas** las páginas, a `IDIOMAS` de `tools/comprobar-idiomas.py` y al `sitemap.xml`.
