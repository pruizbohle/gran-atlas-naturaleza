# INT-01 · Integración

## B · Coleccionables y objetos

Se aplicó el delta `d7cc4cb3..ec84903d` sobre MEC-09D.8. Se incorporaron las ilustraciones aprobadas, el resolutor, el laboratorio y sus pruebas. El orden de scripts deja disponibles los manifiestos antes de cargar `app.js`. Inventario, Gabinetes y las fichas consultan la misma tabla por ID. Museo, Taller y las vistas de artefactos reutilizan esa tabla, incluida la cámara y los daguerrotipos. Las piezas sin descubrir conservan su silueta de progreso.

Los cambios compartidos en `app.js` y `mec01-ui.js` entraron por hunks. El diff conserva el controlador de tarjetas, los enlaces de colección, la selección, el retorno del foco y el diálogo de MEC-09D.6. La procedencia, consumo y reglas del revelado de MEC-09D.5 permanecen en sus implementaciones. Los cambios de presentación conservan los IDs, precios, requisitos y acciones existentes. Los derivados y la actualización PWA se reservan para D.

La ejecución focalizada de arte aprobó 6/6 y las pruebas Chromium de interfaz 6/6. En la regresión mecánica focalizada pasaron 118 de 119 casos. La única diferencia fue la huella de `app.js` comparada con el manifiesto anterior, que se regenerará una sola vez después de incorporar el Campamento en el Bloque D. La suite integra los dos casos adicionales de metadatos y manifiesto de ART-OBJ-12 en ese punto.
