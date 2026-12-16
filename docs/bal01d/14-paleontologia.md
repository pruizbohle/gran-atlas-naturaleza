# 14 · Balance paleontológico (BAL-01D · F1)

> **Nota BAL-01D.2.** La reducción del cráneo británico (CH-31) se anula y se comparan tres opciones. Ver 08. Texto original conservado como historia; ver `docs/bal01d2/01-informe-correcciones.md`.

Conceptual. Datos de `siteEconomics`, `fossils`, `fossilSets` y `yacimientos.csv` [C]. Aritmética [A]; hipótesis [H]; propietario [P]. **Se conservan las 30 reconstrucciones y sus ilustraciones; no se amplía ningún catálogo.**

## 1. Situación [C]

| Yacimiento | Duración | Libras | Fragmentos | Diente | Huella | Garra | Cráneo | Requisito |
|---|---|---|---|---|---|---|---|---|
| Británicas | 180 s | 55 | 2–3 | 12 % | 24 % | 3 % | 0,4 % | — |
| Alpes | 300 s | 135 | 3–5 | 20 % | 32 % | 7,5 % | 0,9 % | — |
| Namib | 540 s | 550 | 5–8 | 30 % | 43 % | 13 % | 2,5 % | `africa_1` |
| Anatolia | 600 s | 600 | 4–7 | 25 % | 35 % | 10 % | 2 % | `asia_1` |
| Siwalik | 640 s | 680 | 4–7 | 26 % | 36 % | 10 % | 2 % | `asia_1` |
| Columbia Británica | 660 s | 750 | 6–9 | 32 % | 50 % | 16 % | 3,5 % | `norteamerica_1` |
| Andes | 660 s | 750 | 4–7 | 25 % | 40 % | 12 % | 2 % | `sudamerica_1` |
| Punta Alta | 660 s | 720 | 4–7 | 25 % | 38 % | 12 % | 2 % | `sudamerica_1` |
| Australia | 720 s | 850 | 5–8 | 28 % | 42 % | 12 % | 2,5 % | `oceania_1` |
| Moa | 700 s | 800 | 4–7 | 18 % | 30 % | 14 % | 2 % | `oceania_1` |

Los 30 montajes se expanden a 1.650 fragmentos, 83 dientes, 9 huellas, 9 garras, 6 cráneos y 20 guijarros [C].

**Hallazgos.**
1. Todos los yacimientos dan los mismos cinco materiales; solo cambian las probabilidades [C]. No hay material exclusivo.
2. El coste por cráneo es £13.750 en Británicas y £15.000 en los Alpes, frente a £21.400–£37.500 en el resto [C]: **los yacimientos de Europa dominan en coste por cráneo**, por lo que no hay motivo para salir de ellos [A].
3. El cuello de botella de cráneos en Británicas es ≈ 1.500 excavaciones (6 cráneos al 0,4 %) [A]. La reproducción de Codex dio 2.497 excavaciones con semilla fija, coherente con una probabilidad de ≈ 6,7 % de superar 2.496 [A].

## 2. Principios

1. Cada yacimiento recibe una utilidad propia; ninguno domina a los demás en todos los materiales.
2. El **progreso de una reconstrucción no depende de miles de excavaciones británicas**.
3. Nada se retira: el yacimiento británico sigue siendo viable, pero deja de ser el óptimo para cráneos.
4. Cualquier material nuevo se justifica en tabla aparte; la propuesta de referencia **no añade ninguno**.

## 3. Especialidades regionales (hipótesis)

| Región | Especialidad [H] | Cómo se refleja sin añadir materiales |
|---|---|---|
| Británicas / Alpes | Fragmentos y dientes baratos | Se conserva; se rebaja el peso de los cráneos |
| Namib | Garras | Probabilidad de garra relativa alta (13 %) |
| Anatolia / Siwalik | Huellas y dientes | Peso de huella alto |
| Columbia Británica | Cráneos y fragmentos de mayor tamaño | Mejor rendimiento por excavación en cráneo |
| Andes / Punta Alta | Garras y huellas medianas | Dos yacimientos con especialidades distintas |
| Australia | Cráneos y fragmentos grandes | Cráneo 2,5 % |
| Moa | Garras (14 %) | Mayor garra de todos |

Se trata de **repartir pesos entre las columnas ya existentes**. Cambiar probabilidades queda fuera de esta fase; se ofrecen tres alternativas para BAL-01E.

| Alternativa | Cambio en Británicas | Cambio en yacimientos avanzados |
|---|---|---|
| Conservadora | Cráneo 0,4 % → 0,3 % | Sin cambio |
| Intermedia | Cráneo 0,4 % → 0,2 %; Alpes 0,9 % → 0,6 % | Cráneo +10 % relativo |
| Ambiciosa | Cráneo 0,4 % → 0,1 % | Cráneo +25 % relativo; garras +10 % |

Con 0,2 % el coste de un cráneo en Británicas sube de £13.750 a £27.500 [A], por encima de Columbia Británica (£21.400) [C]: así deja de ser el óptimo. [P] Esto cambia probabilidades; por eso es una propuesta, no una instrucción.

## 4. Dificultad por montaje

Los 30 montajes se agrupan por dificultad según los materiales que exigen, sin cambiar sus recetas:

| Nivel | Qué exige [H] | Etapa de acceso |
|---|---|---|
| A | Solo fragmentos y dientes | Europa |
| B | + huellas | Asia |
| C | + garras | África / Norteamérica |
| D | + cráneo | Norteamérica / Sudamérica / Oceanía |

La asignación exacta de cada montaje se verifica con `fossils` en BAL-01E. 9 huellas, 9 garras y 6 cráneos repartidos entre 30 montajes implican que **muchos montajes no piden cráneo** [A], lo que es coherente con el esquema.

## 5. Desbloqueos y excavaciones especiales

| Elemento | Propuesta |
|---|---|
| Excavación introductoria | Británicas, normal, 1 ranura |
| Excavación `profunda` | Europa tardía (nivel de Campamento 3) |
| Excavación `especial` (huella garantizada) | Asia |
| Excavación intermedia (×4) y acumulable | Norteamérica (`n_yac_na`) |
| Montajes mayores | Norteamérica (`n_montaje_na`) |
| Yacimientos de Sudamérica y Oceanía | `n_yac_sa`, `n_yac_oc` |

## 6. Progreso acumulable («medidor de yacimiento»)

Propuesta conceptual: cada excavación que no produzca un cráneo suma **progreso** a un medidor del yacimiento (p. ej. 1 punto por excavación); al llegar a un umbral (p. ej. 150 puntos) el yacimiento entrega un cráneo garantizado. Con el 0,4 % actual, la espera esperada pasa de 250 a 150 excavaciones, y su desviación a casi cero [A]. No se trata de un cráneo garantizado inmediato; es una **protección contra mala suerte**, y la ambición de BAL-01E es fijar el umbral. [P] Aprobar esta mecánica; puede requerir cambios en el motor y queda fuera de este documento.

## 7. Recompensas y conjuntos

Los conjuntos existentes (`fossilSets`: «Dinosaurios contrastados» con bonificación del 5 %, «Galería de esqueletos» del 5 % y «Cráneos y defensas fósiles» del 2,5 %) [C] se conservan. Propuesta: que la finalización de cada montaje dé +1 de prestigio (doc. 10) y que cada conjunto abra una colección del Museo (doc. 17) [P].

## 8. Indicadores y riesgos

- Excavaciones por montaje completado, y distribución de excavaciones por yacimiento.
- Riesgo: reducir la probabilidad de cráneo en Británicas sin proteger puede crear un cuello de botella peor; la protección del §6 es la mitigación.
- Evidencia: PALEO-01 es **una** reproducción con semilla fija; no se estima una tasa de excavaciones real.
