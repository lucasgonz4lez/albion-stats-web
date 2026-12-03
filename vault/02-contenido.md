# Contenido de la página

> Índice: [[00_INDEX]].

Orden de las secciones (anclas entre paréntesis):

1. **Cabecera fija**: logo, menú (se oculta por debajo de 980 px) y botón «Cómo conseguirla».
2. **Portada**: titular «Gana plata en Albion con datos, no a ojo», resumen, píldoras (Windows y Linux · Europa, América y Asia · Se actualiza sola · Sin cuentas) y la captura de Plan › Rutinas.
3. **Todo en un sitio**: seis tarjetas (Inicio, Producción, Plan, Mercado, Combate, Personaje) que llevan a su sección.
4. **Producción** (`#produccion`): optimizador de refinado → calculadora, con un recuadro «Ejemplo» (Cuero T4 Thetford → Martlock → Caerleon, 716.842 de beneficio con 1.000.000), y capturas de Fabricación, Cocina y Especializaciones (`#personaje`).
5. **Plan** (`#plan`): tres pasos con captura cada uno (Sugerencias, «Tu rutina, de un vistazo» y «Combinar lo que tienes»; «+ Paso 2» y «La cadena, montada» se quitaron el 2026-12-03 porque la app ya no los tiene) y el recuadro «Tus órdenes y tus cofres, solos» (Órdenes y Almacenamiento de la 3.3.0/3.4.0) con dos capturas **de ejemplo** (`almacenamiento.webp`, `ordenes.webp`). El usuario eligió el 2026-12-03 «Ejemplo, marcado como tal» en vez de enseñar sus datos: cofres y órdenes inventados, objetos y precios reales de la API de ese día. El pie de cada captura empieza por «Ejemplo:».
6. **Inicio** (`#inicio-app`): resumen y avisos cada hora.
7. **Mercado** (`#mercado`): Precios por objeto, Flipeo, Oportunidades y un recuadro de Tab check (sin captura: hace falta abrir el banco en el juego).
8. **Combate** (`#combate`): medidor de daño y fama por hora, **sin captura** (ver [[06-pendientes]]).
9. **Cómo funciona** (`#como-funciona`): precios de AODP, cliente de datos, todo en tu PC; y «Qué la hace distinta».
10. **Cómo conseguirla** (`#conseguirla`): instalador personal, Windows y Linux (Omarchy). Sin precio ni contacto (ver [[06-pendientes]]).
11. **Preguntas** (`#preguntas`): oficial, garantías, precios, servidores, juego abierto, dónde se guarda, idioma.
12. **Pie**: aviso de que no está afiliada a Sandbox Interactive, fuente de precios y fecha de las capturas.

## De dónde sale cada afirmación (documentación de la app)
- Optimizadores, calculadoras, bono del día y de ciudad: secciones 1, 6, 13, 17b, 17c y 22.
- Plan (sugerencias, pasos, coste real, Combinar, vueltas cerradas): sección 27. Inicio: sección 28.
- Oportunidades cada 5 min: sección 17. Flipeo y sus tarjetas: 18b. Tab check: 18. Precios por objeto: market.js.
- Medidor y fama: secciones 19 y 19b. Cliente de datos: 14.
- Instaladores (Windows con el cliente y Npcap; Omarchy de un archivo), actualización y acceso: secciones 21, 24, 29 y 30.

## Números de ejemplo (capturas del 2026-12-03, Europa)
- Refinado: 1.701 rutas probadas; Cuero T4.1 Lymhurst → Martlock → Martlock, 2.279 uds, 1.075.594 de beneficio, margen 107,6 %, retorno 36,7 % (bonus de Martlock +40 % para cuero).
- Plan (portada y paso 2): Tablones T4.1, 939 maderas con orden de compra en Thetford a 80, refinas en Brecilien, cada tablón a 332 (valen 550), ganas ahora +101.228, beneficio 10 de 11 días.
- Sugerencias: Tela T4.0 (Thetford → Caerleon) 27 de 29 días.
- Combinar (captura del 2026-12-03, `5-combinar-almacen.mjs`): 8.000 Tablones T4.1 en Fort Sterling y 350 Lingotes T6.1 en Thetford apuntados a mano → 422 cosas posibles; la mejor, Arco de guerra T4.1 en Lymhurst, +39.777, beneficio 26 de 26 días.
- Precios: Tablas de pino T4, 292.545 vendidas al día entre todos los mercados.
- Almacenamiento y Órdenes: datos de ejemplo (ver arriba).

Si se rehacen las capturas, hay que cambiar estos números en `index.html`, `en/index.html` y `pt/index.html` (pies de foto, recuadros y pasos; cada idioma con su formato de números, [[08-idiomas]]) y la fecha del pie.

## Actualización del 2026-12-03 (app 3.4.0)
El usuario: «actualiza la página».
- **Plan:** la tarjeta de «Todo en un sitio» nombra tus órdenes, tus cofres y Combinar. El paso 5 pasa a «Combinar lo que tienes», con captura nueva (lista con lo que ganas y detalle abierto). Después de los pasos va el recuadro «Tus órdenes y tus cofres, solos».
- **Cómo funciona:** el juego también hace falta para tus órdenes y tus cofres.
- **Pie:** capturas del 2 y 3 de diciembre.
- **No se anuncia lo que en la app está sin comprobar:** el foco puesto solo desde el juego y las órdenes vistas en la lista del mercado de un objeto.

## Segunda actualización del 2026-12-03: todas las capturas nuevas
El usuario: «pero actualízalo con todo» y después «hazlo».
- Todas las capturas son de la app 3.4.0 del 3 de diciembre (barra lateral con Órdenes, Almacenamiento y Combinar). El pie dice solo «3 de diciembre».
- Portada: «rutinas de órdenes de compra, apunta tus órdenes y tus cofres del juego» (antes «paso a paso»).
- Plan: fuera «+ Paso 2» y «La cadena, montada»; «Tu rutina, paso a paso» pasa a «Tu rutina, de un vistazo» (compras, fabricas, vendes; historial y registro).
- Inicio: las tarjetas ya no tienen vueltas en curso ni beneficio de la semana, sino Almacenamiento y el cliente del juego.
- «Qué la hace distinta»: «Rutinas por pasos con coste real» → «Tus órdenes y tus cofres del juego».
- Se borraron `plan-paso2.webp` y `plan-paso2-tarjeta.webp`; `compartir.jpg` sale ahora de `plan-rutinas`.
