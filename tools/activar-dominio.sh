#!/usr/bin/env bash
# Pasa la web del túnel rápido (URL que cambia) al túnel con nombre de albion-stats.com (vault/04-despliegue.md).
# Antes: el dominio en Cloudflare, el túnel creado en Zero Trust con sus nombres públicos (albion-stats.com y
# www.albion-stats.com → http://web:80) y su token guardado en ~/.config/albion-stats/tunel-web (solo el token).
# El token no sale por pantalla: va del archivo al .env del portátil por SSH.
set -euo pipefail
TOKEN_FILE="${TOKEN_FILE:-$HOME/.config/albion-stats/tunel-web}"
HOST="${PORTATIL:-$(avahi-resolve -4 -n omarchy-2.local 2>/dev/null | awk '{print $2}')}"
HOST="${HOST:-192.168.1.150}"
APP="$(cd "$(dirname "$0")/.." && pwd)"
[[ -s "$TOKEN_FILE" ]] || { echo "Falta el token en $TOKEN_FILE"; exit 1; }
chmod 600 "$TOKEN_FILE"
# Por si se pegó la orden entera de Cloudflare («cloudflared service install eyJ…»): se queda solo con el token
TOKEN="$(grep -o 'eyJ[A-Za-z0-9_=-]*' "$TOKEN_FILE" | tail -1)"
[[ -n "$TOKEN" ]] || { echo "No encuentro un token (empieza por eyJ) en $TOKEN_FILE"; exit 1; }
printf 'TUNNEL_TOKEN=%s\n' "$TOKEN" | ssh "$HOST" 'umask 077; cat > ~/albion-stats-web/.env'
scp -q "$APP/docker-compose.dominio.yml" "$HOST:albion-stats-web/docker-compose.override.yml"
ssh "$HOST" 'cd ~/albion-stats-web && docker compose up -d --force-recreate tunnel >/dev/null 2>&1 && sleep 8 && docker logs --since 1m albion-stats-web-tunnel 2>&1 | grep -c "Registered tunnel connection"' \
  | { read -r n; echo "Conexiones del túnel registradas: $n"; }
for u in https://albion-stats.com/ https://www.albion-stats.com/; do
  echo "$u → $(curl -s -o /dev/null -w '%{http_code}' -m 20 "$u")"
done
