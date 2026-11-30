# INT-01 · Integración

## B · Coleccionables y objetos

Se aplicó el delta `d7cc4cb3..ec84903d` sobre MEC-09D.8. Se incorporaron las ilustraciones aprobadas, el resolutor, el laboratorio y sus pruebas. El orden de scripts deja disponibles los manifiestos antes de cargar `app.js`. Inventario, Gabinetes y las fichas consultan la misma tabla por ID. Museo, Taller y las vistas de artefactos reutilizan esa tabla, incluida la cámara y los daguerrotipos. Las piezas sin descubrir conservan su silueta de progreso.

Los cambios compartidos en `app.js` y `mec01-ui.js` entraron por hunks. El diff conserva el controlador de tarjetas, los enlaces de colección, la selección, el retorno del foco y el diálogo de MEC-09D.6. La procedencia, consumo y reglas del revelado de MEC-09D.5 permanecen en sus implementaciones. Los cambios de presentación conservan los IDs, precios, requisitos y acciones existentes. Los derivados y la actualización PWA se reservan para D.

La ejecución focalizada de arte aprobó 6/6 y las pruebas Chromium de interfaz 6/6. En la regresión mecánica focalizada pasaron 118 de 119 casos. La única diferencia fue la huella de `app.js` comparada con el manifiesto anterior, que se regenerará una sola vez después de incorporar el Campamento en el Bloque D. La suite integra los dos casos adicionales de metadatos y manifiesto de ART-OBJ-12 en ese punto.

## C · Campamento evolutivo

Se aplicó solo `ec84903d..9f310846`. Se preservaron los 60 WebP con alfa, el fondo definitivo, los anclajes por etapa, escalas y posiciones. El plano y la ficha leen el nivel vigente de cada instalación. El sector central se dibuja con Fogón I y carece de acción de mejora. La hoja de colocación y el catálogo se cargan antes de las vistas que los usan.

Chromium abrió el laboratorio y comprobó las composiciones [I](capturas/camp-I-390.jpg), [III](capturas/camp-III-390.jpg), [V](capturas/camp-V-390.jpg) y [mixta](capturas/camp-mixto-390.jpg) en 390×844 y 1280×800. La inspección visual comprobó la ribera, el acceso a los muelles, la alineación de la excavación y el camino libre. En el juego, una copia de la partida avanzada cargó cinco variantes IV y Fogón I. El Taller mostró la misma variante que el plano y los niveles se conservaron tras recargar. No hubo errores de página ni HTTP. Dos pruebas focalizadas de plano, ficha y selector pasaron. [Partida avanzada móvil](capturas/camp-partida-avanzada-390.jpg) · [Escritorio](capturas/camp-partida-avanzada-1280.jpg)
