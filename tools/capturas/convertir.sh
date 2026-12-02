#!/usr/bin/env bash
# Pasa las capturas PNG (carpeta $1, la de SCRATCH/shots) a WebP en site/img/. Ver vault/03-capturas.md.
set -euo pipefail
SRC="${1:?carpeta con los PNG}"; DST="$(cd "$(dirname "$0")/../.." && pwd)/site/img"
magick "$SRC/oportunidades.png" -crop 545x762+0+138 +repage "$SRC/oportunidades-panel.png"
for f in inicio refinado-opt refinado-calc fabricacion-opt cocina-opt plan-sugerencias plan-rutinas plan-paso2 plan-paso2-tarjeta plan-combinar precios flipeo especializaciones oportunidades-panel; do
  [[ -f "$SRC/$f.png" ]] && magick "$SRC/$f.png" -quality 82 -define webp:method=6 "$DST/$f.webp"
done
magick "$SRC/plan-paso2-tarjeta.png" -crop 1440x756+0+0 +repage -resize 1200x630 -quality 85 "$DST/compartir.jpg"
ls -l "$DST"
