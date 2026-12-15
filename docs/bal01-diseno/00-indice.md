# BAL-01-DISEÑO · Índice y método

Análisis independiente de experiencia, longevidad y equilibrio de El Gran Atlas.

- Rama: `bal-01-diseno/experiencia-progresion`
- Commit de referencia: `6af842b49f48068e3062a571d40c354d87a2e24f` (`ux-02/revision-android`)
- Alcance: solo documentación en `docs/bal01-diseno/`. No se modificó motor, interfaz, catálogos, recetas ni valores de balance.
- Relación con Codex: BAL-01A (auditoría cuantitativa y simulador) es trabajo paralelo y no se duplica aquí. Todo lo que dependa de resultados del motor queda marcado como pendiente.

## Clasificación de cada observación

Cada afirmación relevante lleva una etiqueta:

| Etiqueta | Significado |
|---|---|
| **[C]** | Confirmada mediante el código en el commit de referencia. Se cita archivo y línea. Incluye aritmética directa sobre parámetros del código, siempre indicada como tal. |
| **[H]** | Hipótesis de diseño. Es una propuesta o un juicio de experiencia, no un hecho. |
| **[S]** | Pendiente de simulación. Requiere BAL-01A (extracción y simulador) o BAL-01B (indicadores). |
| **[P]** | Decisión reservada al propietario. |

Las cifras de la curva de progresión (documentos 04 y 05) son objetivos de diseño propuestos. **No son resultados del motor.**

## Documentos

| Nº | Documento | Contenido |
|---|---|---|
| 01 | [Informe ejecutivo](01-informe-ejecutivo.md) | Conclusiones, hallazgos confirmados y prioridades |
| 02 | [Ciclos y economía](02-ciclos-y-economia.md) | Auditoría de ciclos de juego y análisis económico conceptual |
| 03 | [Evaluación de mecánicas](03-evaluacion-mecanicas.md) | Las 19 mecánicas con las siete preguntas |
| 04 | [Curva de progresión](04-curva-progresion.md) | Curva deseada, progresión principal frente a completismo |
| 05 | [Matriz de objetivos](05-matriz-objetivos.md) | Objetivos por horizonte temporal |
| 06 | [Perfiles de jugador](06-perfiles-jugador.md) | Seis perfiles y patrones para el simulador |
| 07 | [Matriz de riesgos](07-matriz-riesgos.md) | Riesgos de diseño priorizados |
| 08 | [Indicadores](08-indicadores.md) | Indicadores cuantificables para BAL-01B |
| 09 | [Observaciones específicas](09-observaciones-especificas.md) | Paleontología, equipamiento, legendarios y relictos, investigación, offline, coleccionables |
| 10 | [Hipótesis para simulación](10-hipotesis-simulacion.md) | Lista de hipótesis que Codex debe evaluar |
| 11 | [Propuestas preliminares BAL-01D](11-propuestas-bal01d.md) | Propuestas ordenadas por impacto |
| — | [Datos derivados del código](datos-derivados-codigo.md) | Tablas calculadas a partir de parámetros del repositorio |

## Método y límites

1. Se leyó el código y la documentación del repositorio sin ejecutarlo. No se corrió ninguna simulación ni el motor.
2. Los parámetros estáticos citados (costes, duraciones, probabilidades por tirada, requisitos de rango) son literales del código. Lo que se deduce de ellos, por ejemplo costes esperados, se calcula con aritmética simple y se declara como tal. Un cálculo con probabilidades por tirada **no** equivale a lo que hará el motor completo: puede haber condicionamientos, límites diarios o efectos de equipamiento que no se hayan leído.
3. Se leyó `docs/ux02/pendientes-bal-01.md`, que ya reservaba a BAL-01 las cuestiones de paleontología, equipamiento e investigación.
4. No se evaluó la jugabilidad real en dispositivo. Los juicios sobre «sensación» son hipótesis.
5. Los requisitos de rango de tipo `income` se interpretan en este análisis solo como umbrales; su definición exacta (ingreso acumulado, por hora u otro) queda **[S]** para BAL-01A.

## Discrepancia detectada con el enunciado

El encargo indica que las 30 reconstrucciones pueden completarse con un único yacimiento británico. **[C]** `docs/ux02/pendientes-bal-01.md` lo confirma: la prueba PALEO-01 completó los 30 montajes con 2.497 excavaciones simuladas en un único yacimiento. Pero el código ya define **diez** yacimientos (`app.js:3831-3834`, `mec04-society.js:21-23`, `mec09b-geography.js:35-37`). Ninguna receta exige un yacimiento concreto, por eso el británico basta. El problema de diseño no es la ausencia de yacimientos sino que ninguno es necesario. Se desarrolla en el documento 09.
