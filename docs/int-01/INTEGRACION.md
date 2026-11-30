# INT-01 · Integración

## B · Coleccionables y objetos

Se aplicó el delta `d7cc4cb3..ec84903d` sobre MEC-09D.8. Se incorporaron las ilustraciones aprobadas, el resolutor, el laboratorio y sus pruebas. El orden de scripts deja disponibles los manifiestos antes de cargar `app.js`. Inventario, Gabinetes y las fichas consultan la misma tabla por ID. Museo, Taller y las vistas de artefactos reutilizan esa tabla, incluida la cámara y los daguerrotipos. Las piezas sin descubrir conservan su silueta de progreso.

Los cambios compartidos en `app.js` y `mec01-ui.js` entraron por hunks. El diff conserva el controlador de tarjetas, los enlaces de colección, la selección, el retorno del foco y el diálogo de MEC-09D.6. La procedencia, consumo y reglas del revelado de MEC-09D.5 permanecen en sus implementaciones. Los cambios de presentación conservan los IDs, precios, requisitos y acciones existentes. Los derivados y la actualización PWA se reservan para D.

La ejecución focalizada de arte aprobó 6/6 y las pruebas Chromium de interfaz 6/6. En la regresión mecánica focalizada pasaron 118 de 119 casos. La única diferencia fue la huella de `app.js` comparada con el manifiesto anterior, que se regenerará una sola vez después de incorporar el Campamento en el Bloque D. La suite integra los dos casos adicionales de metadatos y manifiesto de ART-OBJ-12 en ese punto.

## C · Campamento evolutivo

Se aplicó solo `ec84903d..9f310846`. Se preservaron los 60 WebP con alfa, el fondo definitivo, los anclajes por etapa, escalas y posiciones. El plano y la ficha leen el nivel vigente de cada instalación. El sector central se dibuja con Fogón I y carece de acción de mejora. La hoja de colocación y el catálogo se cargan antes de las vistas que los usan.

Chromium abrió el laboratorio y comprobó las composiciones [I](capturas/camp-I-390.jpg), [III](capturas/camp-III-390.jpg), [V](capturas/camp-V-390.jpg) y [mixta](capturas/camp-mixto-390.jpg) en 390×844 y 1280×800. La inspección visual comprobó la ribera, el acceso a los muelles, la alineación de la excavación y el camino libre. En el juego, una copia de la partida avanzada cargó cinco variantes IV y Fogón I. El Taller mostró la misma variante que el plano y los niveles se conservaron tras recargar. No hubo errores de página ni HTTP. Dos pruebas focalizadas de plano, ficha y selector pasaron. [Partida avanzada móvil](capturas/camp-partida-avanzada-390.jpg) · [Escritorio](capturas/camp-partida-avanzada-1280.jpg)

## D · Conflictos, versión e integridad

| Archivo | Cotejo y resolución |
|---|---|
| `app.js` y `mec01-ui.js` | Los hunks de arte se aplicaron sobre las funciones actuales. El controlador de Inventario, la accesibilidad, las etiquetas de hábitat, las transacciones y las acciones de fotografía vigentes se conservan. El Campamento añade `artLevel` al modelo visual y reutiliza el nivel mecánico. |
| `index.html` | Se añadieron las hojas y los scripts de ambas fuentes conservando el orden de datos, resolutores y motor. |
| `sw.js` | La única divergencia mecánica desde la base eran la revisión y la huella generadas. Se incorporaron los módulos de arte, la lista offline, la caché de ampliaciones verificadas y el respaldo retina de 256 px. Se conservan el flujo de autorización, los marcadores de instalación completa y la activación con otras pestañas cerradas. |
| `build-naturalist-release.cjs`, `atlas-integrity.json`, `atlas-release.json` | Se unificaron los catálogos de fotos, Campamento y los objetos. Se regeneraron los derivados una vez incorporados ambos deltas. El metadato identifica INT-01 y conserva V5.6.9 Beta. |
| `atlas-pwa-update.js` y pruebas del trabajador | Se incorporó la comprobación de revisión para actualizar dentro de V5.6.9. Las aserciones previas de corrupción, respaldo, autorización y navegación se conservan y se prueban junto con arte offline. |

La revisión `gran-atlas-v5.6.9-naturalist-56f646484075` incluye **9.112 recursos offline** y **430 ampliaciones bajo demanda**, con SHA-256 del manifiesto `47dfcdb39d3725ca23f23649165bb47d9be7607e7d640584ab8956ff69d33e89`. Las 2.069 rutas trazadas en el inventario coinciden en tamaño y SHA-256 con los originales y el manifiesto. Los casos de D aprobaron 35/35, incluida la comprobación de huella que esperaba la regeneración en B.

En Chromium se instaló MEC-09D.8 y se actualizó a INT-01 en el mismo origen con autorización explícita, conservando los bytes del respaldo y el avistamiento. Con la red desactivada, Campo y Campamento abrieron desde el trabajador. Se obtuvieron del trabajador el fondo, el Taller, una lámina de Inventario y el respaldo retina de una ampliación aún sin consultar.

## E · Apertura de fichas ilustradas

La ficha larga daba foco a Cerrar en el extremo inferior y desplazaba la lámina fuera de vista. En las fichas con imagen, el foco inicial queda en el título sin desplazar el contenido. Shift+Tab mantiene el ciclo y Escape devuelve el foco a la tarjeta. Las fichas sin ilustración conservan el comportamiento anterior. La nueva aserción de Chromium comprueba que la imagen entera aparece al abrir, el foco y el cierre. Los resultados regenerados de caché y navegador figuran en [Validación](VALIDACION.md).
