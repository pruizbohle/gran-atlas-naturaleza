# UX-01E2 · Infraestructura

Rama `ux-01e2/infraestructura` desde `c9d06b3`. [Auditoría funcional](auditoria.md) · [Matriz de las veinte transiciones](transiciones.csv)

E2-A quedó registrada en `8fee20c2`, E2-B en `a17923ba` y E2-C en `4e51ff9d`. La versión privada 1 usa el código estabilizado de `5a677fb7` y la fuente de Sites `86b43aae`.

[Preview GM privada](https://gran-atlas-ux01e2-gm.muddyroadrunner17.chatgpt.site/) · [Galería privada](https://gran-atlas-ux01e2-gm.muddyroadrunner17.chatgpt.site/evidencia/) · [Mediciones](https://gran-atlas-ux01e2-gm.muddyroadrunner17.chatgpt.site/evidencia/mediciones.csv)

En Investigación, **Infraestructura** reúne las cinco instalaciones. El selector muestra sus láminas, niveles y disponibilidad. Cada ficha abre en la mejora siguiente, o en V con estado máximo. Las etapas alcanzadas y la siguiente se pueden consultar. Las etapas más lejanas aparecen bloqueadas, sin vista previa de la lámina ni de sus beneficios. El coste y el estado de cada requisito quedan junto a la acción. El proyecto Astillero básico y el rango de Sociedad enlazan a sus consultas existentes. Los beneficios adicionales se abren bajo demanda.

Desde la vista operativa, **Mejoras** abre la instalación correspondiente en un toque. En UX-01E1 se llegaba a la misma información desplazándose hasta el final y abriendo el desplegable. Desde el plano, consultar requiere dos toques en ambas versiones. Ejecutar añade un toque y la confirmación. El enlace **Ir a…** permite regresar a la ficha operativa. Si se abrió desde esa misma ficha, recupera su posición y el foco del enlace. El indicador de mejora disponible queda en ese enlace, separado de los cobros y de los tiempos.

## Mediciones

Chromium, 25 pares operativos en cinco resoluciones, con partidas normales y GM. A 390 × 844, los valores corresponden a una partida GM avanzada. La altura es la de la tarjeta al pie de la vista. El recorrido es todo el desplazamiento vertical del panel. La primera acción útil se mide desde el inicio del panel hasta un control operativo habilitado.

| Instalación | Altura anterior → nueva | Recorrido anterior → nuevo | Primera acción |
| --- | ---: | ---: | ---: |
| Astillero | 274 → 133 px | 326 → 199 px | 343 px |
| Caravana | 1.877 → 1.777 px | 2.770 → 2.684 px | 344 px |
| Taller | 293 → 142 px | 1.450 → 1.314 px | 361 px |
| Excavaciones | 272 → 133 px | 2.070 → 1.945 px | 116 px |
| Prospecciones | 306 → 165 px | 399 → 272 px | 188 px |

En esas cinco vistas se retiraron dos desplegables por instalación y un botón de mejora de cada desplegable estructural, para 15 bloques o controles contabilizados. En el nivel V el mensaje de desarrollo máximo también se traslada. La primera acción útil conserva su posición en los casos medidos con una acción habilitada. El recorrido se reduce entre 86 y 191 px en los 25 pares.

| Resolución | Perfil | Altura de Infraestructura | Recorrido de la vista |
| --- | --- | ---: | ---: |
| 320 × 568 | Normal inicial | 506 px | 208 px |
| 360 × 780 | Normal intermedia | 583 px | 73 px |
| 390 × 844 | GM avanzada | 523 px | 0 px |
| 412 × 915 | GM, Taller V | 320 px | 0 px |
| 1366 × 900 | GM avanzada | 489 px | 100 px |

En 320 × 568, la consulta completa de requisitos y del botón de mejora requiere desplazarse. En los escenarios de 360, 390 y escritorio el botón queda visible al abrir. Los cinco controles de instalaciones y las cinco etapas alcanzan al menos 44 × 44 px en todas las resoluciones medidas. La galería incluye 15 comparativas entre Investigación, pantallas operativas y sus tarjetas.

## Equivalencia y validación

Las veinte transiciones se ejecutaron desde los controles de ambas versiones. En los dos recorridos, la ejecución coincidió con MEC-02 en gasto, nivel, historial, inventario, efectos y estado guardado. El recorrido final también comprobó el cupo efectivo en cada nivel. Se verificó que las actividades simultáneas de Astillero, Caravana, Excavaciones y Prospecciones conservaran sus trabajos y sus fechas. La tabla de costes, requisitos y efectos de `mec02-camp.js` y los rangos de `mec04-society.js` son los de la base. Una prueba en navegador verificó un regreso que cambia la disponibilidad de la mejora abierta sin sustituir el control.

Las pruebas específicas cubren insuficiencia de libras y conocimiento, investigación pendiente, rango insuficiente, V, intento de saltar de I a III, doble pulsación, fallo de escritura con reversión, títulos ilustrados, apertura de requisitos, retorno con foco, carga de partida anterior y recarga. El motor conservó sus confirmaciones y su historial transaccional. La suite complementaria incluyó guardado, migraciones, Game Master y regresiones de Atlas, Campo, Bestiario, Taller, Sociedad, Museo y ventanas emergentes.

| Ejecución | Aprobadas | Fallidas | Omitidas |
| --- | ---: | ---: | ---: |
| `npm run release:verify` con Chromium y Playwright explícitos | 302 | 0 | 0 |
| Suite complementaria, incluidas las tres pruebas específicas de UX-01E2 | 127 | 0 | 0 |
| Repetición de MEC-09C y UX-01E2 sobre la revisión visual | 18 | 0 | 0 |
| Repetición específica tras añadir la comparación explícita de cupos | 3 | 0 | 0 |
| Recorrido de referencia UX-01E1 con las veinte transiciones | 1 | 0 | 0 |

La verificación de integridad se ejecutó de nuevo sobre el código exacto de la preview tras los ajustes visuales.

## Archivos y dependencias futuras

La presentación cambia en `www/js/expeditions-research-ui-v3280.js`, `www/js/mec02-camp-ui.js`, `www/js/campamento-perfil-ui-v3430.js`, `www/js/app.js` y `www/css/mobile-v569c.css`. La integridad, identidad de la revisión y caché se regeneran en `www/atlas-integrity.json`, `www/atlas-release.json` y `www/sw.js`. La prueba específica está en `tests/ux01e2-infrastructure.test.cjs`.

Para UX-01F hay que preservar el acceso al Taller desde Campamento, el retorno desde Infraestructura y las entradas contextuales a recetas, materiales, instrumentos y estudios. Las recetas y datos de disponibilidad siguen dependiendo de los motores vigentes y del nivel del Taller en `state.camp`. Caravana y otras vistas operativas siguen teniendo listas largas cuando se habilitan muchas operaciones. Su optimización queda fuera de la centralización estructural. La validación se realizó en Chromium. La revisión de WebView y Android físico sigue en UX-01G, junto con la propuesta Legendarios y las observaciones acumuladas. UX-01F queda pendiente de la definición del propietario.
