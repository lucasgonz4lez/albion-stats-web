# Despliegue

> Índice: [[00_INDEX]].

Corre en el **portátil omarchy-2** (el mismo del bot de Discord), en `~/albion-stats-web`, con su propio `docker compose` (proyecto `albion-stats-web`, red propia). No toca nada del bot.

- IP dinámica, ahora `192.168.1.150`; se encuentra con `avahi-resolve -4 -n omarchy-2.local`. SSH con clave.
- Disco cifrado: si el portátil se reinicia, pide la contraseña en pantalla y hasta entonces no hay web (ni bot).
- Docker arranca solo y los contenedores tienen `restart: unless-stopped`.

## Contenedores
- `albion-stats-web`: `nginx:1.30.8-alpine` (versión fija), sistema de archivos de solo lectura, `./site` montado solo lectura y `nginx.conf` como `default.conf`. Escucha en `127.0.0.1:8095` del portátil, solo para probar desde allí (`curl http://127.0.0.1:8095/`).
  - Cabeceras: CSP `default-src 'self'` (nada de terceros), `X-Frame-Options DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`. HTML con `no-cache`; imágenes y fuente 7 días.
- `albion-stats-web-tunnel`: `cloudflare/cloudflared:2025.1.0` (la misma imagen que el túnel del bot), túnel rápido a `http://web:80`.

## URL pública
Túnel rápido de Cloudflare (trycloudflare.com), como el del bot: sin cuenta, sin dominio y sin abrir puertos del router. **La URL cambia cada vez que se reinicia el contenedor del túnel** (o el portátil). Para verla:

```bash
ssh 192.168.1.150 'docker logs albion-stats-web-tunnel 2>&1 | grep -o "https://[a-z0-9-]*\.trycloudflare\.com" | tail -1'
```

Primera URL (2026-12-02): `https://journalist-gardens-wants-friday.trycloudflare.com`. Recién creada, el DNS de este PC tardó en resolverla (lo hacía bien el de Cloudflare, 1.1.1.1).

## Dominio fijo: albion-stats.com
El usuario lo eligió el 2026-12-02 (albionstats.com ya era de otra persona, registrado hasta 2027-01-25). Lo compra y lo da de alta él (pago y cuenta a su nombre). Pasos:

1. **El usuario:** compra `albion-stats.com` y lo añade a una cuenta gratuita de Cloudflare (si lo compra en Cloudflare, ya está).
2. **El usuario:** en Cloudflare Zero Trust → Networks → Tunnels, crea un túnel (tipo Cloudflared) y le añade dos nombres públicos: `albion-stats.com` y `www.albion-stats.com`, los dos con servicio `HTTP` y URL `web:80` (el nombre del contenedor dentro de su red de Docker).
3. **El usuario:** guarda el token del túnel en `~/.config/albion-stats/tunel-web` (sirve pegar la orden entera que enseña Cloudflare; el script saca el token).
4. `bash tools/activar-dominio.sh`: manda el token al `.env` del portátil (600, sin enseñarlo), copia `docker-compose.dominio.yml` como `docker-compose.override.yml` (el túnel pasa a `tunnel run` con el token) y recrea solo el túnel. Comprueba las dos direcciones.
5. Después: `og:image` con la dirección completa (`https://albion-stats.com/img/compartir.jpg`) y quitar de aquí lo del túnel rápido.

El `.env` y el `docker-compose.override.yml` solo existen en el portátil: el `rsync` de abajo los excluye para no borrarlos.

## Actualizar la web
```bash
cd ~/Work/albion-stats-web
rsync -a --delete --exclude .git --exclude vault --exclude .obsidian --exclude tools \
  --exclude .env --exclude docker-compose.override.yml ./ 192.168.1.150:albion-stats-web/
# Solo si cambian docker-compose.yml o nginx.conf:
ssh 192.168.1.150 'cd ~/albion-stats-web && docker compose up -d'
```
Cambiar archivos de `site/` no necesita reiniciar nada (nginx los lee del volumen). Reiniciar el túnel cambia la URL: evítalo.

## Comprobar
```bash
ssh 192.168.1.150 'docker ps --format "{{.Names}}\t{{.Status}}" | grep albion-stats-web; curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8095/'
```

## Quitarla
```bash
ssh 192.168.1.150 'cd ~/albion-stats-web && docker compose down'
```
