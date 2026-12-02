# Capturas

> Índice: [[00_INDEX]].

Se sacaron el 2026-12-02 con Chromium sin ventana (headless) sobre la app real servida en `http://localhost:8765`, a 1440×900, con un perfil nuevo (sin las rutinas ni ajustes del usuario). Los precios son los de la API de ese momento (servidor Europa).

## Scripts (`tools/capturas/`)
- `cdp2.mjs`: abre Chromium y le pasa al script `ev`, `shot`, `sleep` y `go`. `cdp3.mjs` además `send` (órdenes de CDP sueltas). Uso: `SCRATCH=<carpeta> node cdp2.mjs <puerto> ./script.mjs 1440 900`. Las capturas van a `<carpeta>/shots/`.
- `1-produccion-mercado-combate.mjs`: Refinado, Fabricación, Cocina, Flipeo, Precios, Medidor, Fama, Especializaciones y Oportunidades. Difumina los nombres de jugadores (`.dps-name span`, `#dpsStatus b`, `#fameStatus b`).
- `2-optimizador-flipeo-precios.mjs`: optimizador de refinado → clic en el primero (calculadora), Oportunidades, Fabricación con «Buscar», Flipeo con mínimo 50.000 y Precios de «tablas de pino».
- `3-plan.mjs`: Sugerencias solo de refinado, añade la primera de Tablones y la primera de Lingotes, Rutinas con «Buscar», «+ Paso 2» (sugerencias automáticas), añade la primera y enseña la tarjeta del paso 2, Combinar e Inicio.
- `4-combinar.mjs`: Combinar otra vez, sin «Solo lo que junta materiales de varias rutinas» (con el filtro no salía nada con esas dos rutinas).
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
