# INT-01 · Inventario de recursos aprobados

Se comprobaron las puntas remotas `26b5dafc` (MEC-09D.8), `ec84903d` (ART-OBJ-13) y `9f310846` (ART-CAMP-03). Base común `d7cc4cb3`. El segundo delta empieza exactamente en `ec84903d`. Se inspeccionaron ambos worktrees y el stash. Estaban limpios y todavía no existía una rama INT-01.

| Fuente | Inventario | Referencias y carga |
|---|---|---|
| ART-OBJ-13 | 504 IDs, de los cuales 431 son coleccionables. Cuatro resoluciones cuadradas WebP (64, 128, 256, 512) por ID. 2.008 rutas únicas con alfa. | La matriz CSV de 431 piezas, los 504 IDs del laboratorio y los mapas de rutas coinciden. 237 referencias de comparación existen. `art-obj-12-assets.js` se carga antes del resolutor `art-obj-12.js` y ambos antes de `app.js`. |
| ART-CAMP-03 | 30 IDs. 60 WebP con alfa en 384×269 y 768×538, y un fondo opaco WebP en 1024×1536. | Correspondencia entre entradas, sectores, medidas y 61 rutas. `art-camp-02/assets.js` y su hoja de colocación alimentan el laboratorio y las vistas del juego. Las cinco instalaciones funcionales leen sus niveles existentes. El Campamento central es visual. |

Se extrajeron los dos árboles con `git archive`. Se cotejaron los manifiestos ejecutados con Node y se abrieron los WebP con Pillow para comprobar formato, dimensiones y canal alfa real, incluidos píxeles transparentes y contenido opaco o semitransparente. Se calcularon tamaño y SHA-256 de cada archivo. El [registro de 2.077 filas](recursos-sha256.csv) contiene 2.069 rutas únicas, sin ausencias ni archivos idénticos bajo rutas distintas. Dos pares de IDs comparten legítimamente una misma ilustración en cuatro tamaños: INS-09/cámara y FOS-05/RAR-07. Son alias del arte y conservan sus IDs mecánicos.

La revisión de origen dejó 432 variantes de 512 px de OBJ fuera del manifiesto offline. Se conserva la política aprobada que permite al juego volver a la variante de 256 px cuando la variante retina no esté disponible. C verifica la composición del Campamento y D comprueba las rutas y la política de caché del resultado.
