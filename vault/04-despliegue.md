# Despliegue

> Índice: [[00_INDEX]].

## Ahora: Cloudflare Pages → https://albion-stats.pages.dev
Desde el 2026-12-02 la web está en **Cloudflare Pages**, proyecto `albion-stats`, en la cuenta de Cloudflare del usuario. Dirección fija, HTTPS y siempre en línea (no depende del portátil). Gratis.

Por qué (el usuario eligió entre opciones, 2026-12-02): quería `albionstats.com`, que ya es de otra persona (registrado hasta 2027-01-25). `albion-stats.com` estaba libre, pero un .com se paga, y preguntó si había algo sin comprar. Se le ofrecieron Pages (`albion-stats.pages.dev`), seguir en el portátil con el túnel rápido (URL que cambia) o DuckDNS con el router (seguramente imposible: la conexión de casa sale por la red interna de la operadora, 10.249.0.1). Eligió Pages.

### Publicar cambios
```bash
cd ~/Work/albion-stats-web
bash tools/publicar-pages.sh
```
- Antes comprueba que las tres versiones de idioma coinciden (`tools/comprobar-idiomas.py`). Con `RAMA=prueba` sube una copia de prueba en vez de la de verdad ([[08-idiomas]]).
- Sube `site/` entera y `functions/` (el idioma de la portada) con wrangler (versión fija 4.170.0, por `npx`). Usa la sesión de Cloudflare de este PC (`~/.config/.wrangler`); si caduca, el usuario vuelve a ejecutar `npx wrangler@4 login` (abre el navegador).
- Cada publicación tiene además su propia dirección (`https://<id>.albion-stats.pages.dev`); la de producción es `albion-stats.pages.dev`.
- El proyecto se creó con `wrangler pages project create albion-stats --production-branch main --force`. **Ojo:** wrangler 4.170 intenta convertir los proyectos nuevos de Pages en un Worker (dirección `…workers.dev`, con el subdominio de la cuenta) y fallaba; `--force` solo hizo falta al crearlo. No lo pongas en `pages deploy`.

### Cabeceras y errores
- `site/_headers`: las mismas cabeceras que `nginx.conf` (CSP `default-src 'self'`, `X-Frame-Options DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`) y 7 días de caché para `img/` y `fonts/`. Pages no sirve ese archivo.
- `site/404.html`: sin él, Pages devolvía la portada para cualquier dirección.
- `og:image`, `og:url` y `canonical` con la dirección completa de Pages. Si un día cambia la dirección (dominio propio), cámbialas en `index.html`.

### Dominio propio (si algún día se compra)
`albion-stats.com` estaba libre el 2026-12-02. Si el usuario lo compra (en Cloudflare es lo más sencillo): Pages → proyecto `albion-stats` → Custom domains → añadir `albion-stats.com` y `www.albion-stats.com`. Luego cambiar `og:image`, `og:url` y `canonical`.

## Antes: el portátil (parado)
Del 2026-12-02 a las 16:52 hasta el paso a Pages (unas horas) estuvo en el portátil omarchy-2, en `~/albion-stats-web`, con `docker compose` propio. **Está parado** (`docker compose down`), pero los archivos siguen allí por si se quiere volver.

- `albion-stats-web`: `nginx:1.30.8-alpine`, solo lectura, `./site` y `nginx.conf` montados; `127.0.0.1:8095` del portátil.
- `albion-stats-web-tunnel`: `cloudflare/cloudflared:2025.1.0`, túnel rápido a `http://web:80`. La URL (`…trycloudflare.com`) cambia en cada reinicio: `docker logs albion-stats-web-tunnel 2>&1 | grep -o "https://[a-z0-9-]*\.trycloudflare\.com" | tail -1`.

Volver a levantarla:
```bash
cd ~/Work/albion-stats-web
rsync -a --delete --exclude .git --exclude vault --exclude .obsidian --exclude tools ./ 192.168.1.150:albion-stats-web/
ssh 192.168.1.150 'cd ~/albion-stats-web && docker compose up -d'
```
El portátil: IP dinámica (`avahi-resolve -4 -n omarchy-2.local`), SSH con clave, disco cifrado (al reiniciar pide la contraseña en pantalla). Ahí corre también el bot de Discord, con su propio compose: no se toca.
