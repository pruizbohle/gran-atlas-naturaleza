# UX-01G D · Equivalencia con el juego anterior

| Contrato | Comparación y comprobación |
| --- | --- |
| Campo, probabilidades, rarezas, Relictos y Legendarios | Se conserva la tirada y el registro. El identificador del aviso sirve para evitar un reemplazo visual. Se comprueba unicidad, persistencia y aparición de cada uno de los 30 legendarios. |
| Costes, recompensas, economía, lotes, tiempos e historiales | Caravana mantiene sus controles y llama al motor existente. Los requisitos y retornos siguen consultables. Los módulos MEC-02/03/04/05/06 y el calendario permanecen byte a byte frente a UX-01F. |
| Progresión, recetas y capacidades | Infraestructura continúa usando las transacciones de MEC-02. Fósiles y gabinetes conservan cupos, recetas y reservas. Las doce láminas nuevas reemplazan exclusivamente la capa gráfica. |
| Inventario, equipo y canales de obtención | Se conservan las 431 piezas y las fuentes de UX-01F. Los respaldos históricos reciben `torso:null` y conservan las otras claves. Las prendas de revisión siguen reservadas al GM. El abrigo polar sigue siendo un objeto clave. |
| Historial de colecciones | Legendarios proyecta `legendaryFound` sin escribir en el guardado. La prueba real carga Nácar desde una partida recargada, comprueba la ilustración y confirma que una fecha o región inexistente no se muestra. Exposiciones y el registro paleontológico conservan sus operaciones. |
| Modo normal y GM | La transformación y las claves de canal de MEC-09E siguen separadas. Las pruebas verifican rechazo de importación cruzada, recursos, perfiles, reloj de prueba, cancelación, restauración, retorno real y fallo de escritura. |

Los cambios de expectativa históricos sobre Torso, los cuatro IDs aprobados y la ubicación de porcentajes de encuentro corresponden a [UX-01F](../ux01f/README.md). Se conserva la comparación exacta de los campos anteriores y se comprueba la ranura adicional. El número de salas cambia en la presentación M-3270 por la entrada de Legendarios de UX-01G. La presentación antigua conserva su propia cobertura.
