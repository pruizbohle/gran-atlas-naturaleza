# UX-01C · Auditoría de partida

La comparación parte de `eb24165e`, punta local y remota de UX-01B. El Museo contiene vitrinas zoológicas, gabinetes científicos y de colección, artefactos, relictos, reconstrucciones, componentes, registros paleontológicos y proyectos de conservación. Inventario mantiene su catálogo independiente. [UX-01A](../ux01a/README.md) · [UX-01B](../ux01b/README.md)

| Vista | Causa observada |
| --- | --- |
| Artefactos, componentes y registros | La grilla compartida de Museo establece dos columnas y las piezas reutilizan una tarjeta de lámina zoológica con altura fija, requisitos y botones de tamaño completo. |
| Gabinetes de coleccionables | La tarjeta repite el nombre de la colección y un botón de exposición por resultado, además del indicador de rareza. Se acumulan bloques de capacidad, filtros y efectos antes del catálogo. |
| Ingredientes de fósiles, artefactos y proyectos | El selector de iconos contemplaba SVG directos y raster de clase `.atlas-object-art`, pero los WebP de iconografía `.atlas-item-naturalist` conservaban 128 × 128 px intrínsecos. En filas estrechas desplazaban los nombres y cantidades. Los contenedores y reglas heredadas operaban de manera distinta según el recurso. |
| Reconstrucciones | La misma grilla comprimía ingredientes y nombres largos. La ilustración principal y los materiales necesitan cajas distintas. |
| Relictos y vitrinas | Los relictos completos acumulan estados, antecedentes y acciones dentro de cada tarjeta. Prospecciones de Campamento utiliza parte del mismo HTML y requiere conservar sus acciones. Las vitrinas zoológicas y Bestiario son recorridos por ejemplares. |
| Diálogos | La ficha de Museo conservaba `window.scrollY`, aunque el contenedor móvil que se desplaza es `#panel`. Varios repintados cerraban la ficha y eliminaban su botón de origen. Inventario ya tiene un diálogo independiente. |

Se midió el canal alfa de los 504 WebP de 128 px del manifiesto con transparencia y contenido. La mediana del lado visible más largo es 89,1 %. Seis piezas HUE ocupan entre 57,8 % y 81,3 % de su caja. Se ajustarán solo esas miniaturas para aprovechar el margen interno. Los archivos, sus proporciones y las láminas de consulta se conservan.

## Recursos paleontológicos

| Piezas | Recurso de partida | Trabajo pendiente de arte |
| --- | --- | --- |
| T. rex, Triceratops, Estegosaurio y Espinosaurio | SVG en línea de `museumCardArt`. Sin lámina equivalente en el manifiesto. | Láminas de perfil con esqueleto y rasgos diagnósticos. |
| Anquilosaurio, Iguanodonte, Paquicefalosaurio y Carnotauro | SVG en línea de `museumCardArt`. Sin lámina equivalente en el manifiesto. | Priorizar la identificación visual de cola, pulgar, cúpula craneana y cuernos. |
| Fósil catalogado, Registro de huellas antiguas, Archivo de pisadas fósiles y Estudio de estratos antiguos | SVG en línea de `museumCardArt`. Sin lámina equivalente en el manifiesto. | Una placa de fósil, dos estampas de icnitas diferenciadas y una sección de estratos. |
| Fragmentos, huesos, cráneos y componentes | Iconografía de objetos, con WebP y variantes SVG según el identificador. | Conservar iconos funcionales y revisar legibilidad en la caja de 40 px al sustituirlos. |

UX-01C conserva estos recursos. La caja de reconstrucciones y las cajas de ingredientes aplican tamaños independientes. El Taller convencional ya utiliza miniaturas de 36 px y conserva su presentación.
