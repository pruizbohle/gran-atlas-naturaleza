# UX-01D · Atlas y Campo

La rama `ux-01d/atlas-campo` parte de `a9584905`. El preview toma el código de `425852c5`. [Diagnóstico técnico y de ilustraciones](auditoria.md)

[Preview privado Game Master](https://gran-atlas-ux01d-gm.muddyroadrunner17.chatgpt.site/) · [Galería privada antes y después](https://gran-atlas-ux01d-gm.muddyroadrunner17.chatgpt.site/evidencia/) · [Mediciones CSV](https://gran-atlas-ux01d-gm.muddyroadrunner17.chatgpt.site/evidencia/mediciones.csv)

## Implementación y recuperación

| Bloque | Cambios | Punto de recuperación |
| --- | --- | --- |
| D1 · Atlas | Escala calculada a partir de la caja disponible, la extensión de las celdas jugables y el ancho útil de cada hexágono. Los controles están fuera del área de mapa en móvil. El porcentaje restablece el encuadre automático. Alejar llega a la vista panorámica. Se conserva la escala y el desplazamiento por continente durante la sesión. La ficha admite cierre directo y vuelve a enfocar el hexágono. | `7435f217` |
| D2 · Campo | Escena con altura adaptativa, lámina individual centrada y cajas distintas para grupos. Se preservan proporciones y escalas por especie. Los binoculares ocupan el centro de la zona cuando no hay ejemplares. Observar queda siempre encima de la escena. Resultados, entorno y progreso esencial permanecen accesibles. Equipo, Diario y el aviso de relicto despliegan la información secundaria. | `09c0646e` |

La ficha se cierra al viajar a Campo (`52f6ccae`) y la sombra parte de la caja del ejemplar (`425852c5`). Los cambios de código están en `www/js/atlas-map-v3211.js`, `www/js/atlas-ui-v3211.js`, `www/js/frame-v550.js`, `www/js/field-ui-v3210.js`, `www/js/app.js` y `www/css/mobile-v569c.css`. Se regeneraron el manifiesto de integridad, el manifiesto de versión y el Service Worker.

## Medidas

En Atlas se registran sectores jugables completos dentro de la ventana. Un sector compartido puede contener varias regiones. La carta se desplaza por dentro de la ventana y mantiene acceso a todos los sectores. En móvil, el selector continental ocupa una fila propia de 44 px y deja de cubrir la carta.

| GM avanzada a 390 × 844 | Escala inicial | Ancho del hexágono | Sectores completos visibles |
| --- | ---: | ---: | ---: |
| Europa | 91 → 99 % | 72,2 → 79,1 px | 10 → 9 |
| Asia | 54 → 91 % | 42,6 → 72,3 px | 23 → 14 |
| Norteamérica | 57 → 91 % | 45,3 → 72,3 px | 18 → 13 |
| Polos | 100 → 112 % | 79,7 → 89,0 px | 7 → 6 |
| Océanos | 61 → 91 % | 48,3 → 72,3 px | 19 → 10 |

La ventana del mapa a 390 × 844 pasa de 376 × 591 px con controles superpuestos a 376 × 547 px despejados. Los cuatro móviles conservan 0 px de recorrido del panel del Atlas en uso habitual. Los nombres del encuadre de detalle se distribuyen en hasta dos líneas, con nombre completo en la ficha. Los marcadores y la progresión territorial se verificaron con regiones bloqueadas, habilitadas y compartidas.

| Campo GM a 390 × 844 | UX-01C | UX-01D |
| --- | ---: | ---: |
| Área de escena | 374 × 374 px | 374 × 494 px |
| Centro vertical de binoculares, desde la escena | 253 px | 220 px |
| Centro vertical de la lámina individual | 154 px | 220 px |
| Caja del ciervo rojo | 78 × 78 px | 240 × 240 px |
| Caja del murciélago con su escala 0,35 | 27 × 27 px | 84 × 84 px |
| Primera caja de un grupo de tres | 66 × 66 px | 112 × 112 px |
| Barra con 0/5 etapas y suficientes avistamientos | 100 % | 0 % |
| Distancia hasta Observar, desde el panel | 4 px | 4 px |
| Recorrido del panel con controles secundarios cerrados | 0 px | 0 px |

La observación inicial de Campo ocupa 304 × 218 px en 320 × 568 y 396 × 550 px en 412 × 915. Se puede observar sin desplazamiento en los cuatro tamaños móviles. A 320 × 568, el recorrido habitual del panel de Campo pasó de 83 px a 0 px en la partida GM avanzada. Las explicaciones abiertas pueden extender el panel. En escritorio el documento puede requerir desplazamiento para los controles inferiores. Los sectores de sondeo profundo conservan el flujo especializado de operaciones y sus controles previos.

## Validación

`npm run release:verify` aprobó 302/302 pruebas. Las pruebas complementarias aprobaron 102/102.

Se hicieron capturas antes y después en Chromium a 320 × 568, 360 × 780, 390 × 844, 412 × 915 y 1.366 × 900. Se utilizaron partidas normales, GM iniciales y GM avanzadas. La galería contiene 44 comparativas. Los casos controlados de Campo incluyen ausencia de fauna, avistamiento individual, grupo, albino, melánico, legendario, relicto, mamíferos de distintas tallas, ave, reptil, anfibio y pez alargado.

En navegador se comprobó el retorno tras viajar desde una región, el cambio de continente, la continuidad al redimensionar, el paneo, la panorámica completa, el cierre de la ficha, el retorno de foco y el marco móvil. La prueba de Campo ejercitó la búsqueda real sin avistamiento, el progreso con distintos niveles, la composición con tres ejemplares, la consulta y cierre del relicto y el acceso a Diario y Equipo. El motor y las pruebas complementarias cubren las regresiones de Museo, Taller, Sociedad, Bestiario, sondeos, costas y GM. La prueba del gabinete sincroniza el cambio de filtro con el evento nativo de apertura. [Pruebas de exploración](../../tests/ux01d-exploration.test.cjs)

## Pendientes de UX-01G

Quedan para la auditoría integral el recorrido de Botánica, la distancia hasta las primeras vitrinas animales, las reconstrucciones en 320 px, las ilustraciones paleontológicas SVG enumeradas en UX-01C y la altura del marco global. Queda pendiente la validación en Android físico, incluida la revisión de Taller y Sociedad. La serie conserva el congelamiento de versiones públicas y reserva la próxima APK GM para el cierre de UX-01G, con el rediseño de Inventario integrado.

## Recomendaciones para UX-01E1

- Medir la superficie de Campamento por debajo del marco global y comparar el tamaño aparente de edificios y zonas táctiles en 320 y 390 px.
- Documentar la asociación de cada edificio con su acción y la posición de actividades listas, en curso y disponibles. Usar una partida inicial y otra con varias actividades simultáneas.
- Comprobar el retorno a Campamento desde sus instalaciones con el mismo encuadre y medir la distancia hasta el primer cobro disponible.
