# INT-01 · Plan de integración artística

Estado: plan de integración. La auditoría leyó las puntas remotas y comparó los árboles. El trabajo de integración requiere una etapa separada desde la rama mecánica validada.

## Origen y orden

| Referencia verificada | Relación |
|---|---|
| `d7cc4cb30b44656f922c2413a020ea93ee03c989` | Base común de la mecánica y ambas ramas de arte. |
| `ec84903d20ebfa042e16fc1bfb0a936f99dde12e` · ART-OBJ-13 | 15 commits sobre la base común, incluidos ART-OBJ-12 y los seis lotes OBJ-13. Último lote de piezas `beef378a`. El informe de la rama acredita 431/431 ilustraciones, con 129 nuevas y 302 anteriores. |
| `9f31084620cf1e6e41149a78dc5f9097100f2ce7` · ART-CAMP-03 | Desciende de ART-OBJ-13 y añade 17 commits. `19652422` incorpora el fondo y `4e0e1e41` lo integra. El informe de la rama acredita 30 etapas, 60 variantes WebP, fondo y laboratorio. |

Separar el delta `d7cc4cb3..ec84903d` del delta `ec84903d..9f310846` para aplicar OBJ una sola vez y CAMP sobre el resultado. El primer delta comparte cuatro rutas modificadas con la mecánica (`app.js`, `mec01-ui.js`, `sw.js` y `atlas-integrity.json`). El segundo comparte tres (`app.js`, `sw.js` y `atlas-integrity.json`). Esta intersección por ruta identifica revisión obligatoria. La existencia de un conflicto de líneas se determinará al preparar la integración.

## Cambios que requieren revisión conjunta

| Ruta | Resolución prevista y verificación |
|---|---|
| `www/js/app.js` | Incorporar los puntos de resolución de arte de OBJ en Inventario, Taller, colecciones, Museo y Cámara preservando contexto, foco e IDs de acción de 09D.6, y consumo, procedencia y tiradas de 09D.5. Los cuatro bloques de etiquetas de hábitat consolidados editan otras líneas. CAMP modifica la presentación de instalaciones. Respetar las compuertas y liquidación de actividades. |
| `www/js/mec01-ui.js` | Combinar la resolución de imágenes con las tarjetas de Inventario y su contrato `data-action="inv-item"`. Comparar búsqueda, pestaña, ficha y vuelta al mismo foco. |
| `www/index.html`, `atlas-release.json`, `atlas-pwa-update.js` | Incorporar las dependencias gráficas respetando el orden de carga y el protocolo de actualización autorizada. Revisar el metadato de canal por separado del inventario de assets. |
| `www/objetos-cientificos/`, `art-obj-12-assets.js` y `art-obj-12.js` | Inventario por ID desde la matriz de OBJ-13. Verificar tamaño/ruta, hashes, alternativas de render y mismo ID en Inventario, Museo, Taller y laboratorio. Conservar la excepción documentada RAR-07/FOS-05. |
| `www/art-camp-02/`, `www/img/campamento-art-camp-03.webp`, `campamento-perfil-ui-v3430.js`, `mec02-camp-ui.js` | Incorporar manifiestos, 60 WebP, anclas y fondo aprobados. Las cinco instalaciones operativas deben mostrar la etapa que corresponde a su estado. El Campamento central es visual. Conservar el acceso al laboratorio y cotejar los hashes con la punta aprobada. |
| `scripts/build-naturalist-release.cjs`, `www/sw.js`, `www/atlas-integrity.json`, `tests/mec09d-worker.test.cjs` | Unificar el inventario de fuentes y la precarga. Regenerar la huella y la revisión en el árbol integrado. Combinar las garantías del trabajador sobre autorización, respaldo, revisión corrupta y recuperación con las comprobaciones de los recursos gráficos offline. |

## Ejecución futura

1. Crear la rama de integración desde la punta de cierre publicada con esta matriz. Fijar las tres fuentes por SHA y guardar un inventario de IDs, rutas y huellas aprobadas.
2. Aplicar los cambios de OBJ en grupos revisables. Resolver las referencias de presentación compartidas con la mecánica. Ejecutar sus pruebas y las de Inventario, Museo, placas, guardado e integridad antes de incorporar CAMP.
3. Aplicar solo el delta CAMP. Verificar la matriz gráfica y el mapa en móvil y escritorio con etapas I, III y V y una combinación mixta. Comparar el fondo, las anclas y los 60 WebP byte a byte.
4. Regenerar el manifiesto y la revisión desde las fuentes integradas. Cotejar las pruebas de arte, 431 piezas, 32 colecciones, guardado actual y migraciones disponibles, progreso y actividades, además de la suite completa y release. En Chromium, autorizar la descarga en local, cortar la red y abrir el juego con los recursos de ambas ramas desde la caché.
5. Verificar el candidato en una preview independiente conservando la partida de pruebas compatible. La publicación y cualquier etapa posterior quedan fuera de INT-01 hasta su propia revisión.
