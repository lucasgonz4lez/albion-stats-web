# Capturas

> Índice: [[00_INDEX]].

Se sacaron el 2026-12-02 con Chromium sin ventana (headless) sobre la app real servida en `http://localhost:8765`, a 1440×900, con un perfil nuevo (sin las rutinas ni ajustes del usuario). Los precios son los de la API de ese momento (servidor Europa).

## Scripts (`tools/capturas/`)
- `cdp2.mjs`: abre Chromium y le pasa al script `ev`, `shot`, `sleep` y `go`. `cdp3.mjs` además `send` (órdenes de CDP sueltas). Uso: `SCRATCH=<carpeta> node cdp2.mjs <puerto> ./script.mjs 1440 900`. Las capturas van a `<carpeta>/shots/`.
- `1-produccion-mercado-combate.mjs`: Refinado, Fabricación, Cocina, Flipeo, Precios, Medidor, Fama, Especializaciones y Oportunidades. Difumina los nombres de jugadores (`.dps-name span`, `#dpsStatus b`, `#fameStatus b`).
- `2-optimizador-flipeo-precios.mjs`: optimizador de refinado → clic en el primero (calculadora), Oportunidades, Fabricación con «Buscar», Flipeo con mínimo 50.000 y Precios de «tablas de pino».
- `3-plan.mjs`: Sugerencias solo de refinado, añade la primera de Tablones y la primera de Lingotes, Rutinas con «Buscar» e Inicio. Su Combinar es el viejo: no usarlo (Combinar sale de `5-combinar-almacen.mjs`). «+ Paso 2» se quitó del guion el 2026-12-03 porque ya no existe en la app.
- **Qué captura sale de qué guion (2026-12-03):** `1-…` refinado-opt y especializaciones (su Fabricación sale sin buscar, su Flipeo vacío y su refinado-calc no es la ruta abierta: no usarlos); `2-…` refinado-calc, fabricacion-opt, precios y oportunidades; `3-plan` plan-sugerencias, plan-rutinas e inicio; `7-cocina-flipeo.mjs` cocina-opt (espera a los iconos) y flipeo (sin mínimo; con 50.000 salía vacío).
- `4-combinar.mjs`: Combinar otra vez, sin «Solo lo que junta materiales de varias rutinas» (con el filtro no salía nada con esas dos rutinas).
- `5-combinar-almacen.mjs` (2026-12-03): cierra la conexión con el medidor y vacía órdenes y cofres (para no sacar datos del juego del usuario), apunta a mano 8.000 Tablones T4.1 (`T4_PLANKS_LEVEL1@1`) en Fort Sterling y 350 Lingotes T6.1 en Thetford, busca en Combinar sin el filtro y abre el detalle de la primera opción. Se convirtió con `magick … -quality 82 -define webp:method=6`.
- `6-almacen-ordenes.mjs` (2026-12-03): **datos de ejemplo**. Corta el medidor del usuario y mete con `dpsSource.onmessage` cofres (banco de Martlock con 2 pestañas, banco de Fort Sterling, una isla de «Ejemplo»), inventario y tres listas de órdenes en Martlock (5.000 maderas de las que se compran 3.000, un arco vendido, una orden de mena cancelada) más lo reclamado. Precios de la API de ese momento. Saca `almacenamiento` y `ordenes`. Si la API corta (`Throttled`), esperar: no lanzarlo a la vez que otros guiones.
- `convertir.sh <carpeta shots>`: pasa los PNG a WebP en `site/img/`, recorta el panel de Oportunidades y hace `compartir.jpg`.
- `web-vistas.mjs`: vistas de la propia web para revisarla.

## Cuidado
- Cada script pide precios a la API (límite de 180 por minuto, compartido con la app del usuario si está abierta). No los lances seguidos sin necesidad.
- El perfil es nuevo en cada ejecución: las rutinas hay que crearlas en el mismo script.
- Chromium sin ventana a veces no contesta al capturar zonas de la web con muchas imágenes (pasa al azar). Es del modo sin ventana, no de la página: en móvil la página entera salió bien.
- **Medidor y Fama por hora** necesitan combate de verdad en los últimos 30 min (el lector los guarda ese rato) del personaje o su party. El 2026-12-02 no había, y no se pusieron.

## Hallazgos de la app al sacar las capturas
- Combinar con rutinas de pociones enseñaba el id (`T5_POTION_CLEANSE2`) en vez del nombre.
- El panel de Oportunidades enseña ids de artefactos (`T4_ARTEFACT_TOKEN_FAVOR_1`) en vez del nombre.
- El panel de Oportunidades salía descolocado a la izquierda en Chromium sin ventana (se recortó la captura). Sin comprobar si pasa en la app de verdad.
