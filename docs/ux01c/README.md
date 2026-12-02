# UX-01C · Museo

Rama `ux-01c/museo-movil`, creada desde `eb24165e` de UX-01B. La compilación web de revisión toma el código de `31af1cb4`. El diagnóstico primero identificó cajas, estilos heredados y transparencias. También deja el inventario de SVG pendientes. [Auditoría inicial y recursos](auditoria.md)

[Preview privado Game Master](https://gran-atlas-ux01c-gm.muddyroadrunner17.chatgpt.site/) · [Galería privada antes y después](https://gran-atlas-ux01c-gm.muddyroadrunner17.chatgpt.site/evidencia/) · [Mediciones CSV](https://gran-atlas-ux01c-gm.muddyroadrunner17.chatgpt.site/evidencia/mediciones.csv)

## Cambios

| Bloque | Implementación | Punto de recuperación |
| --- | --- | --- |
| C1 | Tres columnas en móvil para los catálogos de artefactos, gabinetes, componentes fósiles y registros y las piezas científicas en exposición. Miniaturas con proporción original, títulos de hasta dos líneas y ajuste selectivo de seis transparencias con márgenes amplios. | `f9df2e30` |
| C2 | Ingredientes en filas de 40 × 40 px. Reconstrucciones con una caja propia y una tarjeta por fila en móvil. Entre 350 y 700 px, la lámina comparte la fila con los ingredientes y la acción. | `473578ad` |
| C3 | Ficha del Museo desde toda la tarjeta, también en Relictos. Conserva foco, filtros y desplazamiento. Presenta disponibilidad, coste y motivo de bloqueo antes de la descripción. Los efectos de gabinetes y el resumen de capacidad se pueden desplegar. | `326a33f7` |

Se ajustó el contraste de artefactos listos y se redujo el espacio vacío de gabinetes en `7fddbd9e`. La compactación de reconstrucciones en 350–700 px quedó en `976c7fdd`. El ajuste de láminas ampliadas y la regresión de navegador quedaron en `8c6e5466`. El diccionario conserva la traducción de retirada y cubre los nuevos rótulos de las fichas en `31af1cb4`. La colección zoológica y el Bestiario conservan dos columnas en móvil. Prospecciones de Campamento conserva sus tarjetas operativas. Montar un fósil mantiene la exposición automática original y la retirada sigue usando la acción existente.

Los archivos de interfaz son `www/js/app.js`, `www/js/museum-ui-v3270.js`, `www/js/mec01-ui.js`, `www/js/mec09e-i18n.js` y `www/css/mobile-v569c.css`. Se regeneraron `www/sw.js`, `www/atlas-integrity.json` y `www/atlas-release.json` para el mismo canal y versión. Las pruebas actualizadas cubren la apertura de fichas y preservan las comprobaciones de filtrado, pistas y exposición. [Prueba de flujo](../../tests/ux01c-museum.test.cjs)

## Mediciones

Comparación de la misma partida GM avanzada. Alturas, distancias y recorrido en píxeles CSS. «Primera fila» mide desde el inicio visible del área de contenido. En Botánica y Componentes se alineó primero su desplegable. «Visibles» cuenta tarjetas completas en ese encuadre. El recorrido es el máximo del panel en la sala, con los mismos desplegables abiertos en ambas versiones.

| Vista a 390 × 844 | Columnas | Altura de la primera tarjeta | Caja principal | Primera fila | Tarjetas completas visibles | Recorrido |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| Artefactos | 2 → 3 | 533 → 163 | 172 × 102 → 110 × 74 | 134 → 134 | 0 → 9 | 6.494 → 707 |
| Gabinete de Botánica | 2 → 3 | 223 → 148 | 165 × 102 → 105 × 74 | 453 → 334 | 0 → 6 | 13.165 → 8.456 |
| Reconstrucciones | 2 → 1 | 795 → 215 | 172 × 102 → 138 × 133 | 437 → 437 | 0 → 1 | 3.590 → 2.310 |
| Componentes | 2 → 3 | 367 → 133 | 165 × 102 → 105 × 74 | 96 → 96 | 2 → 9 | 5.859 → 2.726 |
| Relictos | 1 → 3 | 739 → 133 | 345 × 259 → 110 × 74 | 184 → 184 | 0 → 7 | 4.018 → 298 |
| Vitrinas animales | 2 → 2 | 257 → 257 | 172 × 102 → 172 × 102 | 1.028 → 750 | 0 → 0 | 4.255 → 3.937 |

| Tamaño | Artefactos completos visibles | Recorrido en Artefactos | Altura de primera reconstrucción | Recorrido en Fósiles |
| --- | ---: | ---: | ---: | ---: |
| 320 × 568 | 0 → 3 | 7.506 → 891 | 820 → 388 | 4.034 → 4.018 |
| 360 × 780 | 0 → 6 | 6.475 → 732 | 782 → 215 | 3.601 → 2.374 |
| 390 × 844 | 0 → 9 | 6.494 → 707 | 795 → 215 | 3.590 → 2.310 |
| 412 × 915 | 2 → 9 | 6.411 → 650 | 766 → 215 | 3.451 → 2.239 |
| Escritorio 1.366 × 900 | 0 → 0 | 3.928 → 971 | 847 → 486 | 2.328 → 2.059 |

Los WebP intrínsecos de ingredientes pasaron de 128 × 128 a 40 × 40 en las vistas que los mostraban al tamaño original. En Artefactos, los costes, descripción y acción pasan a la ficha. En Componentes pasan dos grupos, receta y lotes. En Botánica se trasladan exposición y retirada, detalles de colección, procedencia y existencias completas. En Relictos se trasladan acciones, pistas detalladas y antecedentes. El catálogo conserva el estado resumido y, en Botánica, las existencias disponibles.

En el escenario avanzado a 390 × 844, el primer botón «Catalogar» de UX-01B quedaba a 620 px del inicio del panel. En UX-01C, la primera tarjeta abre la ficha desde 135 px y, en la prueba de partida normal con los materiales, «Catalogar» aparece a 179 px del cuerpo de la ficha, dentro de su primer encuadre. «Montar pieza» queda a 185 px del cuerpo de la ficha con los tres materiales completos. Son referencias de superficies distintas. En 320 × 568, Botánica aún requiere un desplazamiento corto tras filtros y paginación para consultar una tarjeta completa.

## Validación

`npm run release:verify` aprobó 302/302 pruebas. Las pruebas complementarias aprobaron 36/36.

Chromium con cuatro tamaños móviles y escritorio, en partida normal, GM inicial y GM avanzada. Se revisaron capturas antes y después y seis estados de fichas. La galería reúne 42 pares de capturas y seis vistas de detalle o estados. Se verificaron tres columnas en los catálogos correspondientes, dos en Bestiario, marco fijo, ausencia de desbordamiento horizontal y acceso a GM solo en su compilación. En 320 × 568 y 1.366 × 900 se abrió la última pieza de la página 7 de Botánica y se verificaron márgenes, foco y posición al cerrar.

En el flujo de navegador se verificaron una colección vacía, incompleta y completa, piezas del comienzo y del final del catálogo, reserva de una unidad de tres al exponer, vuelta al mismo filtro y posición, recetas con materiales insuficientes y completos, coste exacto de T. rex y de la carta cartográfica, retirada y exposición, y persistencia tras recargar. Las 36 pruebas complementarias incluyen partidas antiguas, Taller, Sociedad, idioma y funcionamiento de GM. La verificación se ejecutó en navegador y con el arnés del motor. Queda pendiente la revisión en Android físico.

## Recomendaciones para UX-01D

- Comparar el encuadre de Atlas y Campo a 320 y 390 px con las mismas regiones, hábitats y tamaños de ejemplar. Medir el área aprovechable bajo el marco móvil de UX-01B.
- Definir el encuadre del animal y la posición de binoculares respecto a esa área, incluyendo extremos de relación de aspecto y áreas seguras.
- Medir el alcance de los controles y la visibilidad del ejemplar antes y después de ajustar el zoom y la composición.
