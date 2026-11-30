# MEC-09D · Continuidad Codex

Para retomar desde el final de la auditoría, usar la rama `mec-09d/codex-closure` y sus [resultados de cierre](#mec-09d8--cierre-técnico). Se conserva a continuación el historial de cada etapa.

El bloque §19–§21 se completó en la rama `mec-09d/codex-continuation`. Para retomar, usar la punta de esa rama. El commit `a278839e` contiene los cambios de juego y las pruebas nuevas. Su padre `d7cc4cb3` es la entrega parcial de Claude y añade 15 pruebas a la línea histórica de 1.333 de MEC-09D.4 (`39c4e25b`).

| Sección | Evidencia |
|---|---|
| §19 · AVAIL y encargos | 36 encargos permanentes y seis perfiles en diez periodos, con aceptación, abandono, cobro único y conservación tras recarga. |
| §20 · Calendario y progreso sin conexión | Diez eventos, cinco zonas horarias, cambio de año, ediciones y progreso offline. La prueba de reglas exige los dos tipos admitidos. |
| §21 · Placas y fotografía | Cinco pruebas nuevas sobre fabricación, consumo FIFO, fallo de guardado, revelado en Campamento o Taller tras una ausencia, recarga y referencias de las 20 imágenes. |

[Encargos y calendario](encargos-calendario.md) · [Fotografía e historia](fotografia.md)

## Verificación

| Revisión | Suite completa | `release:verify` |
|---|---:|---:|
| MEC-09D.4, referencia histórica (`39c4e25b`) | 1.333/1.333 (143 archivos) | 302/302 |
| Línea de partida (`d7cc4cb3`) | 1.348/1.348 (145 archivos) | 302/302 |
| Continuación (`a278839e`) | **1.353/1.353** (146 archivos) | **302/302** |

Recuentos por casos únicos. Se ejecutó `node --test --test-reporter=tap --test-concurrency=2 tests/*.test.cjs` y `npm run release:verify` en las dos revisiones. La primera orden aprobó 1.339 casos en la base y 1.344 en la continuación. La segunda aprobó 293 casos en cada revisión y verificó el manifiesto de integridad. Ambas omitieron los mismos nueve casos de navegador al buscar Chromium y Playwright en las rutas predeterminadas. Esos nueve se ejecutaron aparte en cada revisión con `CHROME` y `PLAYWRIGHT` configurados. La medición de cambio de pestaña de MEC-09C superó el límite de 250 ms bajo carga concurrente en ambas revisiones y aprobó en las repeticiones focalizadas. Se conservaron el umbral y las aserciones.

La comparación por nombre entre las suites de la base y la continuación encontró 1.348 casos en común y las cinco incorporaciones de fotografía. Las 15 pruebas heredadas de `d7cc4cb3` explican el incremento anterior desde 1.333. Las diferencias históricas aprobadas mantienen su trazabilidad en [matriz-221.csv](matriz-221.csv). El único ajuste de prueba de este bloque exige un tipo de regla válido de calendario donde bastaba un valor no vacío.

La suite verificó guardado y persistencia, economía y transacciones, progresión, actividades, integridad de contenido y PWA offline. El trabajador de `www/` verificó los 7.246 recursos del manifiesto y sirvió recursos desde la caché sin red, rechazó una revisión parcial y comprobó la política de instalación. La revisión de caché es `gran-atlas-v5.6.9-naturalist-384cc2df684e`.

Se usó Node.js 24.22.3 y Chromium 156. El sandbox inicial devolvía `spawnSync git EPERM` al recuperar algunas revisiones históricas. La repetición con el acceso de ejecución necesario para Git resolvió ese problema de entorno. Los JSON de evidencia que algunas pruebas heredadas regeneraron se restauraron en ambas copias locales.

## Preview web

[Abrir MEC-09D Preview 02](https://rawcdn.githack.com/pruizbohle/gran-atlas-naturaleza/45912709d9bac35fc10e0228b1b9b345170727bc/index.html). En el aviso inicial de Githack, elegir **Open the page**.

La rama de despliegue `preview-mec09d-02` fija el commit `45912709`, generado desde `a278839e` con `scripts/build-preview-mec09d.cjs`. El manifiesto de preview identifica 8.264 archivos del juego. V5.6.9 Beta usa las claves de guardado de preview y desactiva la instalación PWA en esa copia. La verificación PWA corresponde a `www/`.

Chromium verificó el enlace remoto y la copia local con ventanas de 1366×900 y 390×844. En ambos casos se abrieron Sociedad y Campo, se registró un avistamiento con la tirada controlada, se conservó tras recargar y siguió ausente la clave de guardado pública `gran_atlas_v05`. Las pruebas de navegador terminaron sin errores de página ni respuestas HTTP de error.

## Integración artística posterior

- La base común verificada es `d7cc4cb3`. `art-obj-13` termina en `ec84903d`, 15 commits después de esa base. `art-camp-03` termina en `9f310846`, 17 commits después de `art-obj-13` y 32 después de la base.
- Para la integración posterior, partir del cierre mecánico en una rama separada y revisar primero el delta de ART-OBJ-13 sobre la base común y después el delta de ART-CAMP-03 sobre ART-OBJ-13. Esta secuencia evita contabilizar dos veces los cambios de coleccionables.
- `www/js/app.js`, el generador de release y los archivos derivados de integridad y caché requieren revisión conjunta. Conservar las rutas y los archivos de arte aprobados. Regenerar la integridad y la revisión del trabajador offline sobre el árbol integrado y verificar 431 ilustraciones, 30 etapas, fondo y laboratorio, carga en navegador y suite completa. La integración sigue pendiente para después del cierre mecánico.

## Pendientes

- §32–§39 y la validación final quedan pendientes. §7 conserva la consolidación parcial documentada en el índice.
- El propietario tiene pendiente la decisión histórica sobre DAG-13 a DAG-16 y la discrepancia entre el catálogo y el revelado de DAG-20.
- Los legendarios, rendimiento y duración de expediciones, rotación de la Caravana, fuentes únicas de coleccionables, economía y tiempos de progresión siguen en [reservado-bal.md](reservado-bal.md). O1 (relicto del cocodrilo enano africano) y O2 (Arco del mar Rojo con siete especies) esperan decisión del propietario. [Informe MEC-09D.3](README.md#8-mec-09d3--integridad-zoológica-y-grafo-de-progresión)


## MEC-09D.6 · Continuación de interfaz

- Base mecánica verificada `f38b4145` y rama de trabajo `mec-09d/codex-interface`.
- A `59584b53` conserva la línea base, la matriz y los hallazgos. B `fbbe99a8` corrige cuatro recorridos. C `64a7ea6b` añade foco de teclado, requisitos visibles, texto coherente en Museo y comparativas. D reúne `3057ed70` para evidencias, `44333f9f` para compatibilidad de Inventario y `83cf1c6d` para el enlace definitivo. Retomar desde la punta de la rama de interfaz.
- [Informe de interfaz](interfaz-22-31.md). Falta el texto numerado original para el cotejo individual de §22–31. Todo el avance de interfaz corresponde a la versión V5.6.9 Beta.
- [Preview 03](https://rawcdn.githack.com/pruizbohle/gran-atlas-naturaleza/e9f7ba8f1c3145c0503ed2d6ee2149022a65c2e9/index.html), despliegue `e9f7ba8f` sobre `preview-mec09d-03`, fuente `44333f9f`. Al abrir el enlace, Githack puede pedir **Open the page**. La copia usa las claves históricas de preview y desactiva la instalación PWA. Se probó en Chromium a 1280×800 y 390×844 con avistamiento y recarga.

- Verificación final: **1.359/1.359** casos frente a 1.353/1.353 de MEC-09D.5 y **302/302** en release con la corrida complementaria de Chromium. El cotejo original de §22–31 sigue pendiente para cerrar MEC-09D.6.

## MEC-09D.7 · Estabilidad e integración

- Rama `mec-09d/codex-stability` desde `0a50c4d1` (producción idéntica a `44333f9f`). Se recuperó el commit local A `517a9def` con el guion, la comparación Chromium y los resultados de §32. También se recuperó el borrador local de las pruebas de §33.
- La búsqueda acotada mantuvo explícita la ausencia del texto numerado de §22–31. Se conserva la evidencia de MEC-09D.6 y se continúa con §32–34 según el alcance autorizado. [Informe de interfaz](interfaz-22-31.md)
- §21: MEC-06 y MEC-09B confirman que el revelado virgen usa continentes con regiones desbloqueadas. La prueba añadida reproduce un resultado de Asia sin haber viajado a ella. La procedencia de placas expuestas sigue ligada a la expedición. [Cotejo de fotografía](fotografia.md#cotejo-de-placas-vírgenes-durante-mec-09d7)
- Bloque B: se ejecutaron las cadenas A–H con 26 casos focalizados aprobados. Se corrigieron premisas del arnés de fallo y vencimiento. Los casos de 8 h y 72 h prueban el reinicio tras escrituras bloqueadas. [Integración entre sistemas](integracion-sistemas.md)
- Bloque C: cinco pruebas focalizadas aprobadas. Se importaron y reexportaron 21 partidas archivadas o de referencia y se comprobó el respaldo de emergencia al fallar una importación. Para V4.x se cotejaron el formato y los informes históricos. Falta un archivo original de esa familia para verificar la importación directa en la beta actual. [Matriz de migraciones](migraciones.md)

### Bloque D · Validación de MEC-09D.7

| Bloque | Commit |
|---|---|
| A · Línea base y rendimiento | `517a9def` |
| Cotejo §21 · Placas vírgenes | `3ddbdc68` |
| B · Integración entre sistemas | `5cf0a69f` |
| C · Migraciones y restauración | `898254f7` |

| Validación | MEC-09D.6 | MEC-09D.7 |
|---|---:|---:|
| Suite completa, casos únicos | 1.359/1.359 | **1.373/1.373** |
| `release:verify`, casos únicos | 302/302 | **302/302** |

La corrida `node --test --test-reporter=tap --test-concurrency=2 tests/*.test.cjs` aprobó 1.358 casos y `npm run release:verify` aprobó 293, además de validar la integridad de release. El complemento `node --test --test-concurrency=1 tests/mec09c.test.cjs tests/mec09d-interface.test.cjs`, con `PLAYWRIGHT` y `CHROME` configurados, aprobó 21/21. Incluye los 15 omitidos por la primera corrida y los nueve omitidos por la segunda. Se cotejaron por nombre los 1.359 casos de la línea base. Se añadieron 14 (una prueba de fotografía, ocho de integración y cinco de migraciones) y se conservaron todos los anteriores. Se usó Node.js 24.22.3 y Chromium 156. Los tres JSON de informes ajenos a este bloque que se regeneraron en pruebas se restauraron.

Para comprobar la PWA vigente se sirvió `www/` en un origen local con un perfil Chromium desechable a 390×844. Se abrió el actualizador, se autorizó la descarga, se instaló la revisión `gran-atlas-v5.6.9-naturalist-d691fd2feb51` y se comprobaron sus 7.246 archivos en caché. Con la red desactivada, el navegador cargó Campo desde el trabajador, conservó el avistamiento inicial y permitió registrar otro. La suite del trabajador cubre además la instalación sin autorización, los recursos alterados y la conservación de la revisión anterior.

[Abrir MEC-09D Preview 04](https://rawcdn.githack.com/pruizbohle/gran-atlas-naturaleza/bfb6053602944a9966d040078205152fd48e73c6/index.html). Si aparece el aviso de Githack, elegir **Open the page**. La rama separada `preview-mec09d-04` fija `bfb60536`, generada desde `898254f7` con `node scripts/build-preview-mec09d.cjs /tmp/atlas-mec09d-preview-04 --label 'MEC-09D Preview 04'`. El manifiesto remoto identifica 8.264 archivos y las claves `_preview_mec09d`. La copia conserva las partidas de las previews anteriores en el mismo origen y desactiva la instalación PWA.

Chromium comprobó el enlace remoto a 1280×800 y 390×844. Abrió Sociedad y Campo, registró un avistamiento y lo conservó tras cerrar y volver a abrir Chromium con el mismo perfil de prueba. En ambos tamaños comprobó el bloqueo del registro del trabajador PWA, la clave independiente y la ausencia de errores de página o HTTP.

Quedan para la verificación siguiente §35–39 y la auditoría final. Para el cotejo individual de §22–31 falta la especificación original numerada. Para migración directa V4.x falta un respaldo original. Las [reservas de balance](reservado-bal.md), las dos decisiones de [fotografía histórica](fotografia.md) y la integración artística mantienen sus etapas asignadas.

## MEC-09D.8 · Cierre técnico

La rama `mec-09d/codex-closure` parte de la punta remota `e781cb5c`. El Bloque A registra los contratos de integración futura y la auditoría documental Android. V5.6.9 Beta, 1.373/1.373 y 302/302 son la línea base; la nueva ejecución completa corresponde a la validación final. [Informe de cierre](CIERRE-MEC-09D.md)
- Bloque A `e2481ca9`: contratos §35 y documentación §36. Bloque B: versión e integridad coincidentes, 13/13 pruebas focalizadas y PWA probada offline en Chromium. [Evidencia de §37](CIERRE-MEC-09D.md#37--versión-manifiesto-y-pwa)
- Bloque B `e2dbbf69`. Bloque C: 42 capturas con dos resoluciones y dos partidas, más matriz de requisitos comprobables. El original numerado de las pruebas 1–26 sigue pendiente. [Galería](CIERRE-MEC-09D.md#38--evidencia-visual) · [Matriz](MATRIZ-FINAL-MEC-09D.md)
- Bloque C `51789dd2`. Bloque D: consolidación equivalente de etiquetas de hábitat, reservas con respaldo documental y plan de integración INT-01. Pruebas focalizadas de consolidación y trabajador: 8/8. [§7](funciones-redefinidas.md) · [Plan INT-01](PLAN-INT-01.md)

Bloque D `6a943974`. Bloque E: aislamiento de la preview `5af155a1` y este registro de cierre. La comparación de nombres conserva los 1.373 casos previos y añade uno. La validación aprueba **1.374/1.374** y **302/302** en release. Chromium aprueba 21/21 en el complemento, con todos los casos omitidos por las rutas predeterminadas. La PWA real vuelve a funcionar sin red en la revisión `gran-atlas-v5.6.9-naturalist-959d5aa76914`.

[Preview 05](https://rawcdn.githack.com/pruizbohle/gran-atlas-naturaleza/549664034f3bfc9f897cea4bb2e4b3201282c31e/index.html) en `54966403`, rama `preview-mec09d-05`. Verificada a 390×844 y 1280×800, con continuidad desde Preview 04 y después del reinicio. La publicación pública mantiene su punta y las ramas artísticas mantienen sus SHA.

**Cierre técnicamente validado con reservas.** Quedan pendientes los originales numerados de §22–31 y §39, el respaldo V4.x y la futura prueba física Android. §7 conserva el aplazamiento de cadenas con efectos de estado. Siguen registradas las decisiones del propietario y de balance. Retomar INT-01 solo al abrir la etapa. [Cierre](CIERRE-MEC-09D.md) · [Plan INT-01](PLAN-INT-01.md)
