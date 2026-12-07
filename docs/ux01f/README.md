# UX-01F · Bolsa, Equipo y Taller

Rama `ux-01f/inventario-equipo-taller` desde `63d6645c`. La revisión privada 2 contiene el código de juego de `c55a418f` y la fuente de Sites `f0eab067`. [Auditoría y casos ambiguos](auditoria.md) · [Matriz del catálogo](catalogo.json)

[Vista privada GM](https://gran-atlas-ux01f-gm.muddyroadrunner17.chatgpt.site/) · [Galería privada](https://gran-atlas-ux01f-gm.muddyroadrunner17.chatgpt.site/evidencia/) · [Mediciones de Chromium](https://gran-atlas-ux01f-gm.muddyroadrunner17.chatgpt.site/evidencia/metricas.json)

## Qué cambió

- **Bolsa.** Vista Todos y siete categorías de consulta. Cuatro columnas en móvil, búsqueda sin distinción de tildes, orden y tandas de 24. Los cuadritos usan la ilustración existente, la cantidad total y el borde de rareza del catálogo cuando corresponde. Las fichas conservan búsqueda, filtro, posición y foco. Distinguen exposición, reserva y disponibilidad, y enlazan con los destinos pertinentes.
- **Equipo.** Ilustración corporal y selectores para Cabeza, Torso, Instrumento y Colgante. Cada selector compara las piezas poseídas y cambia únicamente su ranura. Los doce modelos anteriores conservan sus IDs, recetas y efectos. La restauración añade `torso:null` a partidas de tres ranuras y mantiene el equipo anterior.
- **Taller.** Desde Campamento se accede a Fabricación, Instrumentos, Estudios y Preparaciones. Fabricación incluye el planificador, la guía contextual, lotes y subcomponentes. Los ingredientes abren una ficha de consulta. MEC-06 conserva la ubicación de los instrumentos y sus operaciones. Las demostraciones se ejecutan desde la sección existente de Museo. El enlace a Infraestructura permanece junto al nivel y la ilustración de Taller.

## Equivalencia

La matriz incluye 544 IDs anteriores y cuatro nuevos. Los saldos se leen desde `state.inventory`, salvo la posesión de artefactos, que se consulta en MEC-06. La exposición de una pieza de gabinete forma parte de su posesión total. El catálogo de 431 coleccionables, las recetas, las condiciones territoriales, la capacidad de las instalaciones y los motores de las actividades se mantienen. El abrigo polar conserva su acreditación y se clasifica en Objetos clave.

Los cuatro ID nuevos son `naturalist_vest`, `exploration_jacket`, `waterproof_coat` y `advanced_expedition_coat`. Se incluyen en los escenarios de la compilación privada Game Master y quedan equipables sin efecto. Las fuentes de obtención, recetas, costes y beneficios de las prendas se decidirán en BAL-01.

## Evidencias y mediciones

La galería incluye la Bolsa inicial, perfiles con más de 400 tipos, todas las categorías, una pieza expuesta con total 15 y disponibles 14, el abrigo polar, un artefacto instalado y las cuatro prendas y secciones de Taller. Compara dos pantallas de UX-01E2 y UX-01F. Las imágenes anteriores usan el perfil avanzado original y las de Bolsa posterior incorporan existencias de prueba para mostrar el catálogo en carga. Se comprobaron 320 × 568, 360 × 780, 390 × 844, 412 × 915 y 1366 × 900.

La cuadrícula inicia con 24 elementos y agrega otros 24 al entrar el final en el margen de carga. Dependiendo del alto de la pantalla y el momento de la medición, se observaron 24 a 48 nodos antes de desplazar. A continuación se comprobó una carga de 48 a 72 con el primer botón intacto. La prueba específica recorrió más de 400 tipos sin duplicar IDs. Las capturas de rendimiento registran tiempos de interacción de pared, sensibles a la carga del entorno. La repetición bajo carga se recoge en la galería.

Una medición separada sobre Chromium a 390 × 844 registró ocho interacciones de cada tipo sobre la partida avanzada. Las medianas del trabajo síncrono fueron 7,9 ms al abrir Bolsa, 3,9 ms al cambiar de categoría y 14,4 ms al abrir una ficha. Estas cifras no incluyen el pintado ni la decodificación de imágenes. En el recorrido offline, el montón JavaScript fue de 30,9 MB al entrar y 21,9 MB tras cargar las 431 tarjetas. Son dos instantáneas de Chromium sujetas a recolección de basura, no una medida de memoria pico.

En modo offline se verificó una instalación real de la PWA y se recargó sin conexión. La caché contenía 9.120 entradas incluyendo la marca de integridad. Se verificaron los seis recursos de UX-01F, se abrió la ficha de una pieza y se cargó el naturalista desde caché. La preview GM conserva su configuración aislada de revisión web.

## Resultados de pruebas

| Ejecución | Pasaron | Fallaron | Omitidas |
| --- | ---: | ---: | ---: |
| `release:verify` | 302 | 0 | 0 |
| Suite complementaria de regresión y UX-01F | 89 | 1 | 0 |
| Repetición aislada de UX-01D | 2 | 0 | 0 |
| Bolsa con las cuatro ubicaciones de artefactos | 1 | 0 | 0 |

El caso de Campo que falló en el lote complementario perdió el elemento durante el desplazamiento de Playwright. Pasó al repetir el archivo de UX-01D sin cambios de código.

## Archivos y recuperación

- F-A `72c6de6f`. Auditoría, matriz y proyección de categorías.
- F-B `b098eda6`. Cuadrícula, búsqueda, carga progresiva y fichas.
- F-C `250a1767`. Equipo, cuatro prendas WebP y compatibilidad de guardado.
- F-D `f7be4ee3`. Separación de Taller y navegación.
- F-E incorpora las pruebas específicas, la actualización de regresiones, este informe y ROADMAP.

La presentación se concentra en `www/js/inventory-ux01f.js`, `www/js/app.js` y `www/css/mobile-v569c.css`. Los recursos están en `www/img/equipo-ux01f/`. Se modificaron la inicialización de guardado y el generador GM privado. El manifiesto de integridad y el Service Worker incluyen el módulo y los cinco WebP.

## Pendientes

UX-01G conserva la validación en WebView y Android físico, el repaso integral de navegación y la propuesta Legendarios. La medición física de memoria y latencia queda en esa revisión. La APK GM privada se reserva para UX-01G tras la aprobación del propietario. BAL-01 conserva las decisiones de obtención, recetas, costes y efectos de las prendas.
