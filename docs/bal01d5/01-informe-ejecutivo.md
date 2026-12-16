# 01 · Informe ejecutivo

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Base: último commit propio `41ddcd0f` (D.4) y referencia E.5B de Codex `b4a238ca` (leída sin tocar su rama).

## Qué se propone

1. **Diez yacimientos especializados** [H] por continente, periodo y tipo de fósil, con perfiles de probabilidad **neutros en valor de escasez** (no alteran el motor ni los valores efectivos): fragmentos y cráneo no cambian; dientes, huellas y garras se reponderan por yacimiento y un hallazgo particular (1,5 %) entrega un componente asociado.
2. **Treinta reconstrucciones clasificadas** por grupo, tamaño, dificultad y rareza: 6 pequeñas, 12 medianas, 6 grandes y 6 excepcionales. El tamaño del animal no decide la dificultad (el Archaeopteryx mide 0,5 m y es mediano por sus tres impresiones de pluma).
3. **Niveles I–V** para las 30 muestras (**150 hitos**), con requisitos acumulados no decrecientes y coste incremental. El nivel I es la receta histórica sin encarecer. Curva recomendada: **progresiva modulada por dificultad** (×1 → ×4,2 en estructura, la mitad en piezas raras).
4. **Piezas existentes**: ningún componente nuevo. Los niveles III–V añaden componentes ya presentes (vértebras, costillas, cuernos, impresiones, cráneos) solo donde la anatomía lo permite.
5. **Excavaciones especializadas** por investigación: cinco orientaciones (dentición, huellas, garras, craneal, componentes). Ninguna es superior a la normal por coste; ninguna garantiza un hallazgo.
6. **Beneficio del Museo acotado**: bono aditivo con tope **+10 %** (puntos ponderados por dificultad + series anatómicas); no se multiplica entre muestras. Prestigio solo por **7 hitos globales** (máx. +7), nunca por material.
7. **Compatibilidad**: toda reconstrucción histórica se reconoce como nivel I sin cobrar de nuevo; los montajes son únicos, así que no existen duplicados que convertir.

## Cifras de referencia [A][H][S]

| Concepto | Valor |
|---|---|
| Recetas del motor | 44 = 14 componentes + 30 reconstrucciones |
| Coste expandido de las 30 reconstrucciones en nivel I | 1650 fragmentos, 83 dientes, 6 cráneos, 9 huellas, 9 garras |
| Excavaciones limitantes (solo excavaciones, rendimiento medio) | I: 344 · III: 717 · V: 1293 |
| Meses para nivel I completo (3 excavaciones/día) | 3.8 |
| Meses para nivel V completo (3 excavaciones/día) | 14.2 (6/día: 7.1) |
| Reconstrucciones asequibles con la existencia media previa a Norteamérica | 3: compsognathus, velociraptor, pterodactylus |
| Bono máximo paleontológico del Museo | +10 % (aditivo, con tope) |

## Hallazgo clave

El ejemplo del propietario (×10 del nivel I al V) aplicado a las 30 especies exigiría **16602 fragmentos y 3046 excavaciones** limitantes (≈33.4 meses a 3 por día): incompatible con un completismo de 12–18 meses. Con la curva recomendada son 1293 excavaciones (≈14.2 meses). Los cráneos del nivel V (22 en total) y los dientes (274) son los materiales limitantes en paralelo con los fragmentos.

## Restricciones respetadas

No se modificó el motor ni se implementaron reconstrucciones, no se alteraron probabilidades efectivas, no se amplió el catálogo, no se tocó la mecánica de relictos y no se diseñó monetización de contenido paleontológico.

## Decisiones D5 tomadas

D5-01 especialización neutra en escasez · D5-02 licencia de diseño documentada por yacimiento · D5-03 dificultad por excavaciones limitantes, no por tamaño · D5-04 nivel I = receta histórica · D5-05 requisitos acumulados con incremento · D5-06 curva progresiva modulada · D5-07 solo componentes existentes · D5-08 calidad = nivel, no crecimiento del animal · D5-09 una muestra principal por especie, sin duplicados · D5-10 bono aditivo con tope +10 % · D5-11 prestigio solo por 7 hitos globales · D5-12 orientaciones por investigación, sin garantía · D5-13 sobrantes hacia curaduría y componentes · D5-14 todo alcanzable jugando.
