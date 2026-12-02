#!/usr/bin/env bash
# Publica site/ en Cloudflare Pages (proyecto «albion-stats» → https://albion-stats.pages.dev). vault/04-despliegue.md.
# Usa la sesión de Cloudflare de este PC: la primera vez, el usuario ejecuta «npx wrangler@4 login» (abre el navegador).
# La primera publicación crea el proyecto. Sube también functions/ (vault/08-idiomas.md).
# RAMA=prueba bash tools/publicar-pages.sh → copia de prueba en https://prueba.albion-stats.pages.dev (Google no la indexa).
set -euo pipefail
APP="$(cd "$(dirname "$0")/.." && pwd)"
PROJECT="${PROJECT:-albion-stats}"
W=(npx --yes wrangler@4.170.0)
cd "$APP"                                   # functions/ (idioma de la portada) se sube desde aquí
python3 tools/comprobar-idiomas.py          # es, en y pt con la misma estructura
"${W[@]}" whoami >/dev/null 2>&1 || { echo "Sin sesión de Cloudflare: ejecuta «npx wrangler@4 login»"; exit 1; }
if ! "${W[@]}" pages project list 2>/dev/null | grep -q "│ $PROJECT "; then
  "${W[@]}" pages project create "$PROJECT" --production-branch main
fi
"${W[@]}" pages deploy "$APP/site" --project-name "$PROJECT" --branch "${RAMA:-main}" --commit-dirty=true
