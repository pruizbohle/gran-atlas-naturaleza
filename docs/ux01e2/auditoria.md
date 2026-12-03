# UX-01E2 · Auditoría de las mejoras

Base `c9d06b3`. Se revisaron ROADMAP, las entregas UX-01A a UX-01E1 y los contratos de MEC-02 y MEC-04. Las cinco instalaciones y sus niveles I–V se declaran en `www/js/mec02-camp.js`. La Tienda carece de mejoras estructurales.

| Elemento | Ruta existente y equivalencia prevista |
| --- | --- |
| Identidad y etapa inicial | IDs de MEC-02. Nivel I por defecto y normalización compatible con partidas históricas. Historial y niveles adquiridos son permanentes. |
| Validación | `AtlasCampMEC02.check(state,id)` determina la siguiente etapa y exige libras, conocimiento, prestigio y, según la instalación, la habilitación de Astillero básico o el rango MEC-04. El nivel siguiente se obtiene del nivel vigente. |
| Gasto y ejecución | `upgrade602` confirma el coste y llama a `AtlasCampMEC02.upgrade` dentro de `tradeTransaction3300`. El motor revalida y descuenta libras y conocimiento. Prestigio, rango, investigación y objetos son recursos de acceso o referencias, sin consumo en la mejora. |
| Persistencia | `state.camp.levels` y `state.camp.history`, con fecha y coste, conservan la última cincuentena de entradas. Un guardado fallido restaura la instantánea de la transacción. Las lecturas de efectos y la ilustración usan el nivel vigente. |
| Duración y territorio | Mejora inmediata. Las condiciones territoriales pertenecen a actividades y a investigaciones previas, como las de expediciones, excavaciones y prospecciones. `check` carece de una condición territorial directa. |
| Reservas y actividades | Los trabajos mantienen su identidad y fechas. Astillero y Prospecciones aplican factores de duración a nuevas salidas. El indicio adicional de Prospecciones III se lee al recoger según el motor vigente, hasta el máximo existente. Caravana usa el nuevo cupo al iniciar, y Taller y Excavaciones conservan los requisitos individuales de receta o modalidad. |
| Dependencias | MEC-04 fija el rango de IV y V. MEC-03 usa niveles para modalidades, comerciantes y prospecciones. MEC-06 usa Taller para sus instrumentos, estudios y preparaciones. Los motores, el guardado anterior y Game Master siguen utilizando `state.camp`. |
| Presentación | Antes, `cardModel602` y `AtlasCampMEC02UI.card` mostraban el siguiente nivel y sus requisitos al final de la ficha operativa. Investigación ya disponía del acceso al Astillero y del enlace al proyecto Astillero básico. Se conserva la navegación contextual de Investigación y Sociedad. |

## Nivel I de cada instalación

| Instalación | Etapa y operación de partida |
| --- | --- |
| Astillero | Embarcadero. Usa el cupo histórico de la flota, dos salidas más «Segundo destacamento» si se adquirió. Requiere Astillero básico para operar. |
| Caravana | Carreta. Una ruta simultánea. Mercado, trueques y contratos conservan sus propios requisitos y Astillero básico habilita el comercio. |
| Taller | Mesa de trabajo. Recetas históricas con fabricación inmediata y estudios de materiales en lotes de uno o cinco. |
| Excavaciones | Pozo exploratorio. Un equipo, o dos con «Excavaciones coordinadas». Los yacimientos conservan sus requisitos. |
| Prospecciones | Reconocimiento. Una prospección, o dos con «Archivos de historia natural». Incluye prospección documental e inicio regional de MEC-03. |

La comprobación previa a confirmar y la revalidación en el motor cumplen roles distintos. La tarjeta existente proyecta los datos de la misma función `check`. Infraestructura trasladará esa presentación a Investigación y conservará la ejecución única. La matriz registra las veinte equivalencias usando sus IDs, costes, requisitos, capacidades y funciones vigentes.
