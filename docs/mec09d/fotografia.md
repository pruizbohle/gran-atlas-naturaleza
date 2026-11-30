# MEC-09D §21 · Placas, daguerrotipos y fotografía

La auditoría enlaza las reglas de [MEC-06](../mec06/README.md), la procedencia de [MEC-09B](../mec09b/placas.md) y el catálogo comprobado en [MEC-09D.4](coleccionables.md).

| Recorrido | Resultado |
|---|---|
| Fabricación de placas | El Taller IV consume los materiales de la receta vigente. El lote virgen guarda la fuente «fabricación» y su fecha. |
| Fabricación y catalogación de la cámara | La placa se descuenta del inventario y del lote virgen más antiguo en la misma transacción. Si falla el guardado, se recuperan materiales, estado del artefacto y lotes. |
| Salida de expedición | La cámara daguerrotípica instalada en el Campamento es opcional y requiere una placa y un destino con imágenes compatibles. Se fija la tirada al zarpar. La placa expuesta a bordo queda fuera de las existencias disponibles. |
| Regreso y revelado | Si la tirada fotográfica produce una imagen, se registra el revelado en el Campamento. Si falla, queda una placa expuesta que se puede revelar con la cámara oscura en el Taller. El diálogo identifica el destino de la placa cuando se usa esa evidencia. Al usar una placa virgen rige la selección entre territorios accesibles. |
| Regreso sin conexión y recarga | Las dos rutas de regreso conservan el recibo y el lote. Cada placa produce como máximo una imagen, aparte de los hallazgos propios de la expedición. |
| Catálogo | Las 20 imágenes tienen referencias válidas y aparecen en algún destino fotográfico vigente. En doce horas de ausencia se verificaron ambos resultados de la tirada de expedición con el motor real. |
| Partidas anteriores | Se conservan los lotes existentes y la política de procedencia desconocida de MEC-09B, comprobada por las pruebas históricas de migración. |

Las pruebas del bloque están en [mec09d-photography.test.cjs](../../tests/mec09d-photography.test.cjs). El flujo usa las probabilidades, costes, recompensas y duraciones vigentes.

## Observaciones que requieren decisión

- **DAG-20, Moáis de Rapa Nui.** La preparación de coleccionables «Procesamiento de daguerrotipos» de MEC-03 y el estudio «Revelado de placas daguerrotípicas» de MEC-06 son acciones distintas. El catálogo general declara expediciones y comercio para DAG-20. La prueba manual con el motor confirmó que el estudio puede obtenerla con una placa virgen y Oceanía accesible. Sigue pendiente decidir si la ficha debe documentar esta fuente o si se desea revisar el conjunto de resultados del estudio. Cambiar ese conjunto afectaría la disponibilidad o la distribución de las imágenes.
- **Ambientación de 1842.** MEC-09B sitúa el inicio público de la daguerrotipia en 1839 y considera compatible Westminster. Taj Mahal (DAG-12), Cusco (DAG-19) y Rapa Nui (DAG-20) son licencias históricas sin un daguerrotipo de 1842 acreditado en el informe original. Gran Muralla (DAG-13), Ciudad Prohibida (DAG-14), Monte Fuji (DAG-15) y Angkor Wat (DAG-16) conservan la clasificación D por acceso histórico. La decisión sobre incorporar una nota de licencia, representar un grabado fotografiado o reasignar la vista corresponde al propietario. [Revisión histórica y matriz de MEC-09B](../mec09b/cientifico-historico.md)

## Cotejo de placas vírgenes durante MEC-09D.7

MEC-06, en la revisión `8e4e9f52`, dice «Solo salen imágenes de territorios desbloqueados». Su función `photoPool` toma los continentes con al menos una región marcada en `state.regionUnlocked`. MEC-09B (`05fc5228`) mantiene esa selección para la placa virgen. La placa expuesta, en cambio, conserva los continentes del destino de su expedición. El código vigente mantiene ambos criterios y el revelado virgen no consulta `state.regionsVisited`.

La prueba histórica MEC-06 punto 15 abre solo Europa y verifica la procedencia de la fotografía. La prueba MEC-09B 26d verifica el consumo de una virgen y su lote, con la tirada fotográfica fallida. Ninguna aislaba un continente desbloqueado sin visita. La nueva regresión de §21 desbloquea una región de Asia en el arnés, comprueba que el continente carece de visitas, revela una placa virgen y registra DAG-12 con procedencia Asia. El mismo daguerrotipo queda fuera del conjunto mientras todas las regiones de Asia estén bloqueadas.

La indicación de usar continentes visitados se comunicó como trabajo local de Claude. No apareció en las ramas, stashes, reflogs ni objetos de commit disponibles en las dos copias de trabajo. Las reglas versionadas y el motor original coinciden, por lo que se conserva el desbloqueo como criterio. Si aparece documentación posterior aprobada que lo reemplace, su aplicación exigiría revisar la disponibilidad de fotografías. [Reglas de MEC-06](../mec06/README.md) · [Reglas de placas de MEC-09B](../mec09b/placas.md)
