# UX-01E1 · Campamento

Rama `ux-01e1/campamento`. La auditoría recuperó `5be9483b` en GitHub y el código de la galería y del preview ya desplegados en el sitio privado. UX-01A a UX-01D forman parte del historial de la rama. La base para las comparativas es `65c766b5` (UX-01D). Sites conserva la galería y el preview en su versión privada 2, con fuente `8016f0a` y código del juego `27dd26cb`.

[Preview privado Game Master](https://gran-atlas-ux01e1-gm.muddyroadrunner17.chatgpt.site/) · [Galería privada y matriz I–V](https://gran-atlas-ux01e1-gm.muddyroadrunner17.chatgpt.site/evidencia/) · [Inventario de recursos y medidas alfa](recursos.csv)

| Bloque | Implementación recuperada |
| --- | --- |
| E1-A · Auditoría · `933c704c` | Inventario de recursos WebP de 384 y 768 px, cajas efectivas con alfa > 0 y alfa ≥ 32, anclas y diagnóstico de escala. La matriz reúne las cinco instalaciones en cinco etapas. La sexta zona, la Tienda, usa el Fogón. |
| E1-B · Escala y composición · `1c2cbcc7` | Tamaño por sector y nivel, apoyo en los claros y el muelle del terreno ART-CAMP-03, lámina correspondiente en la ficha. |
| E1-C · Interacción · `5be9483b` | Edificios interactivos, rótulos compactos, prioridad de cobros y retorno a la escena con foco en el edificio de origen. Los regresos automáticos conservan el flujo del motor. |

[Auditoría gráfica original](auditoria.md)

La primera captura GM a 390 × 844 muestra el efecto en el nivel I. Los anchos efectivos medidos en el plano pasan de 62 a 112 px en Astillero, de 25 a 86 en Caravana, de 16 a 78 en Taller, de 23 a 82 en Excavaciones y de 14 a 67 en Prospecciones. El tamaño se mide sobre el contenido visible de la lámina, incluidas sus sombras.

El ajuste de cierre `27dd26cb` adapta el mapa de escritorio al alto disponible. En la referencia de 1366 × 900 pasan de cuatro a seis los accesos del plano que quedan enteros en la vista inicial. El indicador de Taller considera también estudios de materiales y preparaciones de colección habilitadas. El de Prospecciones consulta los permisos de las modalidades regional, geológica y especializada, además de los expedientes de relictos. En las fichas, al vencer un trabajo, el cobro se mueve al inicio de la lista sin sustituir el panel ni perder el foco.

## Evidencias y validación

Se comprobaron las dimensiones y dos cajas alfa de 60 WebP, incluidas las variantes de la familia central. Las 33 comparativas incluyen una partida normal inicial, perfiles GM iniciales, intermedios y avanzados, niveles uniformes y combinaciones. En Chromium se midieron 198 accesos en 320 × 568, 360 × 780, 390 × 844, 412 × 915 y 1366 × 900. Los edificios y rótulos quedaron dentro del plano y del área visible, sin solapes y con cajas táctiles de al menos 44 × 44 px. Se abrió cada una de las 25 combinaciones de instalación y etapa desde la ilustración y se comprobó que el regreso devolviera el foco al edificio. [Medidas de la composición final](https://gran-atlas-ux01e1-gm.muddyroadrunner17.chatgpt.site/evidencia/geometria-cierre.json)

El recorrido de Taller y Sociedad comprobó fabricación, estudios, desplazamiento y estabilidad del marco. En partidas normales intermedia y avanzada también se comprobó el retorno con foco desde las cinco fichas. Una prueba con reloj simulado mantuvo abierta la ficha de Prospecciones durante un vencimiento y confirmó que el cobro sube en la lista sin reconstruir el DOM ni perder el foco. El escenario GM ejecutó expediciones y prospecciones simultáneas, avanzó el reloj, verificó la prioridad del cobro y recogió un resultado conservando la actividad en curso. Las pruebas de regresión ejercitaron la navegación Atlas–Campo y las fichas, costes y persistencia del Museo. `npm run release:verify` aprobó 293 casos y omitió nueve de navegador por la detección de Chromium. La repetición de MEC-09C con `CHROME` y `PLAYWRIGHT` explícitos aprobó 15/15, incluidos los nueve omitidos, para 302/302 casos cubiertos. La suite complementaria aprobó 114/114 pruebas. La comprobación del estado de Taller con un estudio habilitado se repitió por separado tras ampliar la prueba de navegador. La validación móvil usó emulación táctil en Chromium. La prueba en Android físico queda para UX-01G.

## Dependencias para UX-01E2

- Reutilizar `AtlasCampMEC02.check` y el flujo existente de mejora en la nueva entrada de Investigación. Los niveles e historiales viven en `state.camp` y los requisitos avanzados consultan el rango de Sociedad (MEC-04).
- Inventariar las entradas desde cada instalación y los enlaces desde Investigación. Validar éxito, requisitos pendientes, nivel máximo, guardado y retorno a la instalación en partidas normales y GM.
- Mantener los estados operativos y cobros de UX-01E1 en las fichas. La propuesta «Legendarios» queda para aprobación en UX-01G.
