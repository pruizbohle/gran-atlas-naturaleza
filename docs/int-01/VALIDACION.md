# INT-01 · Validación

## Navegador

Chromium recorrió las partidas nueva, intermedia y avanzada a 390×844 y 1280×800 en perfiles desechables. Se usaron las copias de MEC-09C para los dos perfiles con avance. La partida nueva registró un avistamiento real. El Campamento cambió de las etapas iniciales a las de la copia restaurada y la capa central siguió en Fogón I.

En Inventario, Gabinetes y las fichas se verificó la misma lámina por ID, con Rosa silvestre (BOT-01) y Westminster (DAG-01). La búsqueda del gabinete localizó la pieza dentro de su colección paginada. En una copia avanzada de prueba se preparó únicamente el conocimiento requerido y se confirmó la mejora real del Taller IV → V. Perfiles móvil y escritorio comprobaron la variante en ficha y plano, el descuento exacto del coste vigente, el historial y los niveles persistidos tras recargar. Inventario, avistamientos, fotografía, encargos y colas de viajes y comercio conservaron sus estados durante la mejora.

Las seis sesiones terminaron sin errores de página, consola o HTTP en los recorridos observados. La carga local, con la suite activa, fue de 1,23 a 1,65 s y el heap de JavaScript tras recolección de 6,91 a 7,80 MiB. Son medidas puntuales en el mismo entorno. [Métricas por perfil](metricas-navegador.json)

[Herbario en móvil](capturas/BOT-01-ficha-390.jpg) · [Daguerrotipo en móvil](capturas/DAG-01-ficha-390.jpg) · [Herbario en escritorio](capturas/BOT-01-ficha-1280.jpg) · [Daguerrotipo en escritorio](capturas/DAG-01-ficha-1280.jpg)

## Compatibilidad y caché

La comprobación real de actualización en D instaló el cierre mecánico y luego INT-01 a la misma versión V5.6.9. El cambio de revisión exigió autorización, respaldó la partida exacta y conservó los avistamientos. Volvió a abrir Campo y Campamento sin red. La prueba del trabajador valida los 61 WebP del Campamento, ambos laboratorios, el rechazo de la descarga alterada y la ampliación bajo demanda, incluida su sustitución retina. La revisión incluye 9.112 rutas de precarga y 430 ampliaciones. [Integración y comprobaciones](INTEGRACION.md#d--conflictos-versión-e-integridad)

## Diferencias detectadas en la primera ejecución

La primera suite ejecutó 1.387 casos. Dos aserciones históricas de Inventario interpretaban exclusivamente el marcado gráfico anterior. Se mantuvo la comprobación de los 60 SVG originales y las acciones de equipar, mejorar, consumir y estudiar. La vista actual ahora debe resolver por ID la ruta aprobada cuando tiene una lámina ART-OBJ. La repetición focalizada y las guardas de trazabilidad pasaron. En navegador se añadió además una prueba de apertura sobre la lámina y confinamiento de foco, a partir del problema observado en las primeras capturas.
