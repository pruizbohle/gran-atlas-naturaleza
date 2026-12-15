# 01 · Informe ejecutivo

Etiquetas: **[C]** código · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario. Ver [00-indice](00-indice.md).

## Veredicto en una página

El Gran Atlas tiene una base de contenido amplia y bien articulada: seis ciclos de actividad, 20 rangos con desbloqueos explícitos, cinco instalaciones con cinco niveles y un árbol de 57 investigaciones. El riesgo principal para varios meses de entretenimiento **no es la falta de contenido sino la forma en que el contenido se encadena**: gran parte del catálogo es opcional para llegar al final de la progresión institucional, varios sistemas son sustituibles entre sí, y los ciclos de actividad son tan cortos que un jugador de tres o cuatro sesiones diarias deja la mayor parte del tiempo sus ranuras vacías.

Ninguna de las conclusiones siguientes es un resultado del motor. Los números de curva son objetivos de diseño que Codex debe contrastar con simulaciones.

## Hallazgos confirmados en el código [C]

1. **La progresión principal exige solo la mitad del catálogo.** Alcanzar el rango 20 requiere como máximo 500 de 1.000 especies, 75 de 125 regiones, 200 de 431 coleccionables, 6 de 32 colecciones y 36 de 57 investigaciones. El propio texto del rango 20 declara que no exige completar todo el contenido (`mec04-society.js:111`). Es una decisión legítima, pero implica que la mitad del juego carece de incentivo institucional.
2. **Los rangos altos no desbloquean nada.** Los rangos 13, 15, 16, 17, 18, 19 y 20 no abren capacidades; solo entregan libras y conocimiento. Entre los rangos 12 y 20 la única apertura de capacidades es la del rango 14 (patrocinio y maravillas del Museo); los demás ascensos no cambian las reglas.
3. **Las actividades duran minutos y el tope offline es de 8 horas.** Las excavaciones van de 3 a 12 minutos; las expediciones de 1,5 a 16 minutos (`app.js:3831+`, `4696+`). El tope offline se aplica al tick y al ingreso de artefactos (`app.js:4`, `5932`, `9896`). Un jugador con ranuras que terminan en minutos y que vuelve cada cuatro a seis horas dejará la ranura ociosa casi todo el tiempo; el factor limitante es el número de ranuras por sesión, no la duración.
4. **La paleontología no obliga a salir de Gran Bretaña.** El código define diez yacimientos, pero ninguno entrega materiales exclusivos y las Islas Británicas son las más baratas en libras para todos los materiales. Seis de los diez yacimientos son peores que Namib y Columbia Británica en coste y tiempo (aritmética en `datos-derivados-codigo.md`).
5. **El rendimiento neto de las expediciones es casi plano.** Los destinos de MEC-04 rinden entre 29 y 33 £/min netos, frente a 20 £/min de la costa y 45 £/min de Etiopía (el máximo). Sin contar coleccionables, conocimiento ni especies, la jerarquía de destinos es débil. El estudio completo es **[S]**.
6. **Hay requisitos de rango que apuntan a una economía de varios órdenes de magnitud.** Los umbrales `income` van de 1.000 a 2.000.000, mientras el coste de investigación más alto es 6.800 £. Si `income` mide libras acumuladas, la economía crece mucho más rápido que sus sumideros. Su definición exacta es **[S]**.
7. **El Campamento tiene niveles marcados «provisional» o «preparado».** Varios beneficios (−10 % duración, −20 % duración, tiradas extra, recetas nivel 2–5) están definidos con ese estatus (`mec02-camp.js:23-74`). El balance de las instalaciones está explícitamente pendiente.
8. **Las investigaciones tempranas cuestan decenas de libras y las tardías miles.** La razón entre la más cara (6.800/5.800) y la media del primer tramo (~50/40) es ~130×. **[C]** el rango; **[H]** que la distancia es demasiado grande para mantener decisiones significativas entre ambas.

## Principales riesgos de experiencia [H]

| # | Riesgo | Impacto |
|---|---|---|
| R1 | Ranuras ociosas por duraciones cortas frente a ventanas de ausencia de 4–6 h | Alto |
| R2 | Mitad del contenido sin incentivo hacia la progresión principal | Alto |
| R3 | Ascensos sin novedad en rangos 13–20 | Alto |
| R4 | Yacimientos y destinos sin razón para variar | Medio-alto |
| R5 | Inflación de libras sin sumideros de peso en el tramo tardío | Alto, **[S]** |
| R6 | Investigaciones sin decisiones relevantes tras el primer mes | Medio |
| R7 | Legendarios y relictos como lotería sin progreso acumulable | Medio |
| R8 | Equipamiento reducido a escalones de una misma bonificación | Medio |

El detalle y las mitigaciones están en [07-matriz-riesgos](07-matriz-riesgos.md).

## Curva propuesta, en dos líneas [H]

- **Progresión principal** (rango 20) para el jugador regular en aproximadamente **5–6 meses**.
- **Completismo** (todas las especies, regiones, colecciones, montajes, legendarios y relictos) en **12–18 meses o más**, con una cola larga deliberada.

Estos valores son objetivos de diseño y requieren simulación. Su desglose está en [04](04-curva-progresion.md) y [05](05-matriz-objetivos.md). La relación entre ambos horizontes es una decisión **[P]**.

## Prioridades de intervención

Ordenadas por impacto previsto en la experiencia (detalle en [11](11-propuestas-bal01d.md)):

1. **Cadena de objetivos a corto plazo y ranuras útiles**: asegurar que cada sesión tenga entre dos y cuatro decisiones con recompensa visible, y que las duraciones y capacidades se ajusten a las ventanas reales de ausencia.
2. **Post-rango 20 y rangos 13–20**: dar contenido, no solo títulos, a la parte alta de la progresión.
3. **Diferenciación geográfica de la paleontología**: que cada yacimiento aporte algo que los otros no.
4. **Sumideros económicos de peso en el tramo tardío**, pendientes de la definición de `income`.
5. **Identidad funcional del equipamiento**, sin escalones de una misma bonificación.
6. **Mecanismo de progreso para legendarios y relictos**, además de la probabilidad.
7. **Utilidad de duplicados y exhibición**.

## Qué no cubre este análisis

- No evalúa jugabilidad real ni sensaciones medidas en dispositivo.
- No cuantifica tiempos reales del motor: esos datos dependen de BAL-01A.
- No propone cambios de valores ni de contenido. Todo lo propuesto se entrega como criterio de diseño para BAL-01D.
- No trata monetización.

## Decisión del propietario [P] necesarias antes de BAL-01D

1. ¿La progresión principal debe terminar en rango 20 sin exigir el 100 % del catálogo, como ya declara el juego?
2. ¿Cuánto debe durar la progresión principal y cuánto el completismo? (propuesta: 5–6 y 12–18 meses).
3. ¿Se acepta que el post-rango 20 tenga una capa de metas propias?
4. ¿Se acepta rediseñar la utilidad de cada yacimiento, aun si implica tocar recetas en una fase posterior?
5. ¿Qué tolerancia hay a que unas pocas piezas coleccionables sean de suerte muy baja?
