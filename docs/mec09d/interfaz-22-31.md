# MEC-09D.6 · Auditoría de interfaz

## A · Línea base y alcance documentado

La rama `mec-09d/codex-interface` parte de la punta remota `f38b4145`. Los dos commits sobre `a278839e` solo cambian documentación. La comparación de `www/`, `tests/`, `scripts/` y los archivos npm es idéntica a la ejecución archivada de MEC-09D.5 (1.353 casos en verde y 302 comprobaciones de release con el complemento de navegador). En `f38b4145` se volvieron a ejecutar las 15 pruebas de MEC-09C con Chromium y Playwright, todas aprobadas. V5.6.9 Beta.

El índice de MEC-09D agrupa §22–31 en una sola fila y el historial de las ramas mecánicas no contiene el texto numerado de cada sección. [ROADMAP](../../ROADMAP.md) remite a [las observaciones de MEC-09C](../mec09c/pendientes-mec09d.md). Esa fuente y la [matriz contextual](../mec09c/matriz-navegacion.csv) sí describen cuatro accesos incompletos. La lectura exacta y el cierre individual de §22 a §31 quedan pendientes de localizar la especificación original. Los nombres de pantallas de este informe identifican recorridos del encargo actual.

## Recorrido en Chromium

Se abrieron las nueve pantallas principales en las veinte combinaciones de resolución y partida (180 visitas). Se usaron contextos desechables con copias de los tres respaldos de MEC-09C y una partida nueva. La medición de la matriz registra ancho de página, recortes fuera de contenedores con desplazamiento y errores de página. El barrido inicial dio cero incidencias de esos tres tipos. Se probaron además los cinco accesos del Campamento en la partida final con 320×568 y se volvió al plano desde cada instalación. [Matriz inicial](interfaz-matriz.csv)

| Pantalla | Comprobación inicial |
|---|---|
| Campo y exploración | Entrada, búsqueda y filtros de entorno accesibles. La regresión MEC-09C confirma actualización de la búsqueda y del panel sin reconstrucción completa. |
| Atlas | Mapa, controles de escala y centrado. La prueba MEC-09C pasa al enlazar requisitos de una región bloqueada. |
| Cuaderno y Bestiario | Listados, filtros de Bestiario, ficha y retorno de foco pasan en MEC-09C. Se localizaron dos destinos contextuales pendientes en Récords. |
| Campamento | Astillero, Caravana, Taller, Excavaciones y Prospecciones abren sus paneles. Se usó el arte mecánico vigente. |
| Inventario y Taller | Al abrir una tarjeta del resultado se pierde el filtro. La navegación contextual al planificador desde fuera del listado pasa en MEC-09C. |
| Museo | Salas accesibles. Se reprodujo una contradicción en Gabinetes y se confirmó la ausencia del acceso contextual desde Coleccionables. |
| Sociedad | Pestañas y entradas de Sociedad accesibles en los cuatro respaldos. |
| Investigación | Ramas, lista de proyectos y estado de los controles visibles. La prueba MEC-09C confirma el acceso desde la cadena de requisitos. |

## Incidencias reproducidas y accesos pendientes

| ID | Pantalla, ventana y partida | Esperado / observado | Gravedad | Corrección prevista y regresión |
|---|---|---|---|---|
| INT-01 | Inventario · 320×568 · final | Abrir una tarjeta del resultado conserva consulta y pestaña. La consulta `pluma` queda vacía tras elegir una tarjeta. [Captura](capturas-interfaz/antes/inventario.png) | Media funcional | Distinguir selección de tarjeta y navegación contextual. Comprobar consulta, resultado seleccionado y foco en navegador. |
| INT-02 | Coleccionables a Museo · 320×568 · final | Acceso al gabinete y colección desde la ficha según matriz MEC-09C. La ficha de Rosa silvestre solo ofrece Cerrar. [Captura](capturas-interfaz/antes/ficha.png) | Media navegación | Abrir Gabinetes en la colección correspondiente y comprobar retorno. |
| INT-03 | Cuaderno · Récords · 320×568 · final | La fila de un récord conocido permite ver su ficha de especie. Ofrece acceso al Atlas sin acceso a la ficha. [Matriz MEC-09C](../mec09c/matriz-navegacion.csv) | Media navegación | Reutilizar la ficha del Bestiario y comprobar retorno de foco. |
| INT-04 | Cuaderno · evidencia científica · 320×568 · final | El requisito de instrumento se puede leer y la receta se puede consultar. El requisito queda en el título de un botón deshabilitado y falta el enlace al instrumento. [Matriz MEC-09C](../mec09c/matriz-navegacion.csv) | Media navegación y accesibilidad | Mostrar requisito y abrir la ficha con receta existente. Verificar que la consulta conserva evidencia. |
| INT-05 | Coleccionables y Taller · fichas · 320×568 · final | Tab permanece dentro del modal y Escape devuelve el foco. Tab salió de la ficha de Rosa silvestre al documento. [Captura](capturas-interfaz/antes/ficha.png) | Media accesibilidad | Retener foco en el diálogo y restituirlo al cerrar. Probar Tab, Mayús+Tab y Escape. |
| INT-06 | Museo · Gabinetes · 320×568 · final | La nota coincide con los efectos de las piezas expuestas. El panel de efectos y la nota «Por ahora las vitrinas no dan ingresos ni bonificaciones» coexisten. [Captura](capturas-interfaz/antes/museo.png) | Media información | Alinear la nota con los efectos activos de MEC-05. Verificar ambos textos en la sala. |

## B · Correcciones de navegación

INT-01 separa la selección de una tarjeta de los enlaces a materiales y requisitos. INT-02 abre Gabinetes con el filtro de la colección de la pieza y el foco en su gabinete. INT-03 reutiliza la ficha del Bestiario para especies descubiertas. INT-04 reutiliza la ficha de artefacto y su receta desde la evidencia pendiente.

Las cuatro pruebas focalizadas de `tests/mec09d-interface.test.cjs` pasaron en Chromium. [Récord antes](capturas-interfaz/antes/record.png) · [Evidencia antes](capturas-interfaz/antes/evidencia.png)

## C · Legibilidad y teclado

INT-04 muestra el requisito de instalación junto al botón. Los controles de evidencia se ajustan en 320 px. INT-05 mantiene el foco del teclado dentro de la ficha y lo devuelve al control inicial al cerrar. INT-06 usa el modelo vigente para describir los efectos de Gabinetes.

| Pantalla | Antes | Después |
|---|---|---|
| Inventario | [Consulta perdida](capturas-interfaz/antes/inventario.png) | [Consulta y selección conservadas](capturas-interfaz/despues/inventario.png) |
| Ficha de pieza | [Solo acción de cierre](capturas-interfaz/antes/ficha.png) | [Acceso al gabinete y cierre](capturas-interfaz/despues/ficha.png) |
| Cuaderno | [Récord](capturas-interfaz/antes/record.png) | [Acceso a la ficha de especie](capturas-interfaz/despues/record.png) |
| Cuaderno | [Evidencia](capturas-interfaz/antes/evidencia.png) | [Acceso al instrumento y requisitos](capturas-interfaz/despues/evidencia.png) |
| Museo | [Información anterior](capturas-interfaz/antes/museo.png) | [Información coherente](capturas-interfaz/despues/museo.png) |

## D · Validación

Se repitió la matriz de 180 visitas sobre `64a7ea6b`. Volvió a dar cero desbordamientos de página, recortes detectados y errores de ejecución. [Matriz antes y después](interfaz-matriz.csv)

Se registraron 312 observaciones de subpantallas en las cuatro partidas a 390×844 y 768×1024. Se recorrieron los mapas continentales, los selectores y hallazgos de Campo, fichas del Bestiario, cinco instalaciones, Inventario, salas del Museo, vistas de Sociedad y ramas de Investigación. Un intento en la partida final a 390×844 agotó el tiempo de un clic bajo carga. El recorrido completo pasó en la repetición. [Observaciones de subpantallas](interfaz-flujos.csv)

**Preview 03** se abre en Chromium a 1280×800 y 390×844. La comprobación navegó a Campo y Sociedad, obtuvo un avistamiento, recargó y verificó el guardado aislado. La preview tiene instalación PWA desactivada. [Abrir Preview 03](https://rawcdn.githack.com/pruizbohle/gran-atlas-naturaleza/e9f7ba8f1c3145c0503ed2d6ee2149022a65c2e9/index.html)

### Compatibilidad de Inventario

La primera suite detectó una incompatibilidad en la marca de acción histórica de las tarjetas. Se conservó `data-action="inv-item"` y se añadió una marca local para distinguir las tarjetas del listado de los atajos contextuales. Se verificó la prueba histórica de Inventario junto con las seis pruebas del bloque: 13/13. La corrección conserva las capturas y los recorridos de validación visual.

### Resultados definitivos

| Revisión | Suite completa | Casos de release |
|---|---:|---:|
| MEC-09D.5 · base `f38b4145` equivalente a `a278839e` | 1.353/1.353 | 302/302 |
| MEC-09D.6 · fuente `44333f9f` | **1.359/1.359** | **302/302** |

`node --test --test-reporter=tap --test-concurrency=2 tests/*.test.cjs` aprobó 1.344 casos. `npm run release:verify` aprobó 293 y verificó el manifiesto de 7.246 recursos. En ambas ejecuciones el arnés omitió las pruebas de navegador por las rutas predeterminadas. La ejecución complementaria `node --test --test-concurrency=1 tests/mec09c.test.cjs tests/mec09d-interface.test.cjs`, con Chromium y Playwright configurados y las suites intensivas cerradas, aprobó 21/21. Incluye los 15 casos omitidos de la suite y los nueve omitidos del comando de release. La comparación por nombre conservó los 1.353 casos históricos y añadió seis.

Se verificaron compatibilidad de guardados y respaldos, economía, actividades, calendario, encargos, integridad del catálogo y PWA offline con la suite existente. `www/js/app.js`, `www/js/mec01-ui.js` y `www/css/mec08.css` contienen los cambios de presentación, con `www/sw.js` y `www/atlas-integrity.json` regenerados. La revisión es `gran-atlas-v5.6.9-naturalist-d691fd2feb51`. Las partidas de referencia, el formato de guardado, los recursos artísticos, Android y los datos de balance se conservaron.

### Pendientes y preparación

Las seis incidencias reproducidas quedaron corregidas. En Atlas se observó como detalle menor la repetición del rótulo «Ruta habilitada» en algunas fichas abiertas. Las pruebas físicas con lector de pantalla siguen registradas en MEC-09C. Ninguna incidencia crítica se reprodujo en los recorridos auditados. El cotejo individual de los diez apartados §22–31 sigue pendiente del original numerado.


### Revisión documental desde MEC-09D.7

Se revisaron el índice, ROADMAP, la matriz contextual de MEC-09C y los nombres y encabezados del historial local de las ramas de consolidación. Sigue faltando el texto original numerado. Se mantiene el cotejo individual abierto y se conservan las pruebas de los seis cambios, las 180 visitas comparadas y los recorridos de subpantallas. MEC-09D.7 continúa según el alcance autorizado, dado que en esos recorridos no se reprodujeron incidencias críticas.
