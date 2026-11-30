# INT-01 · Validación

## Navegador

Chromium recorrió las partidas nueva, intermedia y avanzada a 390×844 y 1280×800 en perfiles desechables. Se usaron las copias de MEC-09C para los dos perfiles con avance. La partida nueva registró un avistamiento real. El Campamento cambió de las etapas iniciales a las de la copia restaurada y la capa central siguió en Fogón I.

En Inventario, Gabinetes y las fichas se verificó la misma lámina por ID, con Rosa silvestre (BOT-01) y Westminster (DAG-01). La búsqueda del gabinete localizó la pieza dentro de su colección paginada. En una copia avanzada de prueba se preparó únicamente el conocimiento requerido y se confirmó la mejora real del Taller IV → V. Perfiles móvil y escritorio comprobaron la variante en ficha y plano, el descuento exacto del coste vigente, el historial y los niveles persistidos tras recargar. Inventario, avistamientos, fotografía, encargos y colas de viajes y comercio conservaron sus estados durante la mejora.

Las seis sesiones terminaron sin errores de página, consola o HTTP en los recorridos observados. La carga local, con la suite activa, fue de 1,49 a 2,93 s y el heap de JavaScript tras recolección de 6,94 a 7,79 MiB. Son medidas puntuales en el mismo entorno. [Métricas por perfil](metricas-navegador.json)

[Herbario en móvil](capturas/BOT-01-ficha-390.jpg) · [Daguerrotipo en móvil](capturas/DAG-01-ficha-390.jpg) · [Herbario en escritorio](capturas/BOT-01-ficha-1280.jpg) · [Daguerrotipo en escritorio](capturas/DAG-01-ficha-1280.jpg)

## Compatibilidad y caché

La comprobación real de actualización en D instaló el cierre mecánico y luego INT-01 a la misma versión V5.6.9. El cambio de revisión exigió autorización, respaldó la partida exacta y conservó los avistamientos. Volvió a abrir Campo y Campamento sin red. La prueba del trabajador valida los 61 WebP del Campamento, ambos laboratorios, el rechazo de la descarga alterada y la ampliación bajo demanda, incluida su sustitución retina. La revisión incluye 9.112 rutas de precarga y 430 ampliaciones. [Integración y comprobaciones](INTEGRACION.md#d--conflictos-versión-e-integridad)

## Diferencias detectadas en la primera ejecución

La primera suite ejecutó 1.387 casos. Dos aserciones históricas de Inventario interpretaban exclusivamente el marcado gráfico anterior. Se mantuvo la comprobación de los 60 SVG originales y las acciones de equipar, mejorar, consumir y estudiar. La vista actual ahora debe resolver por ID la ruta aprobada cuando tiene una lámina ART-OBJ. La repetición focalizada y las guardas de trazabilidad pasaron. En navegador se añadió además una prueba de apertura sobre la lámina y confinamiento de foco, a partir del problema observado en las primeras capturas.

Con el foco inicial corregido se regeneró el manifiesto. La revisión final es `gran-atlas-v5.6.9-naturalist-cfd966007cec`. Su huella SHA-256 es `547e04059a053164453b7e999b8d128c7c43a832ea9dd52ea75089fee6a0ed1e`. Volvió a pasar la actualización autorizada desde MEC-09D.8, con respaldo exacto y Campo, Campamento y cuatro WebP servidos sin red. No cambió el inventario de 9.112 rutas de precarga y 430 ampliaciones.

## Pendientes y preparación para MEC-09E

Las reservas documentales de MEC-09D siguen en sus informes, incluidos el respaldo original V4.x y las especificaciones numeradas ausentes. Las decisiones de fotografía histórica, zoología y balance permanecen a cargo del propietario o de sus fases previstas. INT-01 deja una base para la revisión visual y técnica del propietario antes de avanzar a MEC-09E. No instala un modo Game Master, no cambia las reglas del juego y no exige migración de esquema. [Reservas mecánicas](../mec09d/CIERRE-MEC-09D.md#reservas-de-cierre)

## Resultado final

| Comprobación | MEC-09D.8 | INT-01 |
|---|---:|---:|
| Suite completa, casos únicos | 1.374/1.374 | **1.388/1.388** |
| Release | 302/302 | **302/302** |
| Complemento Chromium | 21/21 | **22/22** |

La repetición completa de Node pasó 1.372 casos, sin fallos, y omitió 16 por las rutas predeterminadas de Chromium. Release pasó 293 casos y omitió nueve por la misma razón. Se cotejaron por nombre y los 16 y nueve pasaron en el complemento. La comparación por título conserva los 1.374 casos originales y añade 13 de arte y uno de foco. La suite cubre guardado, las 21 partidas disponibles, economía, actividades simultáneas, progresión offline, Inventario, Museo, Taller, Campamento, fotografía y PWA. Tres informes heredados regenerados por la suite se devolvieron a su estado anterior.

Un cotejo adicional del motor confirmó 1.000 especies, 125 regiones, 30 legendarios, 20 relictos, los 431 IDs de piezas con sus cuatro variantes, 32 colecciones y cinco instalaciones mecánicas. Las 30 etapas visuales pertenecen a seis sectores. El central se conserva como capa decorativa en Fogón I durante el juego.

```sh
node --test --test-reporter=tap --test-concurrency=2 tests/*.test.cjs
npm run release:verify
PLAYWRIGHT=/ruta/a/playwright CHROME=/ruta/a/chromium node --test --test-concurrency=1 tests/mec09c.test.cjs tests/mec09d-interface.test.cjs
```

## Preview integrada

[Abrir El Gran Atlas — INT-01 Preview 01](https://rawcdn.githack.com/pruizbohle/gran-atlas-naturaleza/2618989aad2bb622c3bc8e24199aefc5fe222eee/index.html). Si aparece el aviso de Githack, elegir **Open the page**.

La rama `preview-int-01-01` fija el commit `2618989a`, construido desde `deca0f63` con `node scripts/build-preview-mec09d.cjs /tmp/atlas-int01-preview --label 'INT-01 Preview 01'`. Tiene 10.568 archivos. Conserva las claves `_preview_mec09d`, sin vínculo al manifiesto instalable y con el registro del trabajador y el actualizador desactivados. La prueba PWA real corresponde a `www/`.

La validación remota en escritorio y móvil abrió y conservó una partida de Preview 05 incluso después de cerrar y reabrir Chromium. Se comprobaron el Campamento I y IV sobre el fondo definitivo, Fogón I, el daguerrotipo visible en el juego y los laboratorios de [objetos](https://rawcdn.githack.com/pruizbohle/gran-atlas-naturaleza/2618989aad2bb622c3bc8e24199aefc5fe222eee/art-obj-12/) y [Campamento](https://rawcdn.githack.com/pruizbohle/gran-atlas-naturaleza/2618989aad2bb622c3bc8e24199aefc5fe222eee/art-camp-02/). Ambos recorridos terminaron sin errores de página ni HTTP observados.
