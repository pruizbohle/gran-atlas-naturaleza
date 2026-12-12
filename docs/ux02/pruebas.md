# Validación de UX-02, PALEO-01 e ICON-ENV-01

| Ejecución | Aprobadas | Fallidas | Omitidas |
| --- | ---: | ---: | ---: |
| `npm run release:verify` con Chromium y Playwright | 302 | 0 | 0 |
| Complementaria completa, antes de las últimas correcciones | 1.097 | 5 | 0 |
| Repetición enfocada de trazabilidad y Subvenciones | 2 | 0 | 0 |
| Repetición del archivo de curaduría | 3 | 0 | 0 |
| Trabajador y PALEO-01 sobre el código final | 6 | 0 | 0 |
| Complementaria consolidada tras las repeticiones | 1.104 | 0 | 0 |

La fila consolidada sustituye los errores repetidos por su resultado final. El error de carga del archivo de curaduría contaba como uno en la ejecución inicial y la repetición ejecutó sus tres pruebas. El recuento consolidado elimina duplicados entre las repeticiones.

## Correcciones de la validación

- **AND08 · trazabilidad histórica.** La marca de la prueba de guardado quedó registrada. La nueva ejecución verificó la presencia de todos los títulos y marcas.
- **Fondos científicos IV.** El arnés abre Subvenciones. Conserva el coste, los requisitos y el canje ×1000.
- **Trabajador offline y ampliación de arte.** Se retiró una entrada vacía de la lista precargada. La nueva ejecución comprobó los hashes, el acceso offline y los recursos grandes bajo demanda.
- **Curaduría · tres pruebas.** Se separó el comentario de trazabilidad de la declaración del arnés. Se verificaron los tres casos, incluida la equivalencia de ingresos a ocho horas.

## Navegador y recursos

- Chromium instaló la PWA ordinaria con 9.162 recursos en el manifiesto. Tras desconectar la red y recargar, los 39 recursos comprobados se sirvieron desde caché y la región persistió. Se verificaron 30 láminas, ocho iconos y la hoja de interfaz.
- Game Master se validó en la preview con guardado propio, búsqueda real, perfiles, reloj, cobro y restauración. El canal ordinario rechazó una partida marcada GM.
- Las cinco resoluciones tuvieron 60 capturas por revisión. El recorrido final registró cero errores JS, peticiones propias fallidas y desbordamientos horizontales en las vistas capturadas.
- El dispositivo Android físico queda pendiente. La preview GM conserva el aislamiento de almacenamiento y mantiene desactivada la instalación PWA.
