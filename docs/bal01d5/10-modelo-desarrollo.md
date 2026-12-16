# 10 · Modelo de desarrollo I–V

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Concepto [P]

Cada una de las 30 reconstrucciones tiene una **muestra principal** que sube de nivel con materiales:

| Nivel | Nombre orientativo | Significado |
|---|---|---|
| I | Reconstrucción inicial | Receta histórica |
| II | Muestra ampliada | Más piezas estructurales |
| III | Reconstrucción detallada | Se incorporan piezas especializadas |
| IV | Muestra de referencia | Más piezas y una pieza de gran rareza si procede |
| V | Ejemplar magistral | Nivel máximo; incluye cráneo cuando la anatomía lo permite |

La mejora representa **calidad, integridad y valor científico** de la exposición; **no** el crecimiento del animal. Nivel máximo V; sin nivel VI.

## Reglas

1. **Nivel I = receta histórica** sin encarecer; si una receta tuviera un fallo, se documenta y se conserva (doc 02).
2. **Requisitos acumulados**: por componente son crecientes o iguales; nunca se reducen cantidades ya aportadas.
3. **Coste incremental** = acumulado del nivel − acumulado del nivel previo; no se vuelve a cobrar lo ya incorporado.
4. **Escalado diferenciado** [H]: las piezas estructurales (huesos, vértebras, costillas, placas) usan el multiplicador de la curva; las piezas de materiales raros (cuernos, crestas, velas, impresiones, garras y dientes sueltos) usan la mitad del incremento; **los cráneos nunca se multiplican** (siguen siendo uno).
5. **Piezas nuevas** entre III y V solo si la anatomía de la clase las admite; no se crean ingredientes nuevos.
6. **Modulación por dificultad**: las pequeñas ×1,2 sobre el incremento, las medianas ×1,0, las grandes ×0,9 y las excepcionales ×0,8, de modo que las ya costosas no se vuelvan inalcanzables.

## Comparación de curvas (30 reconstrucciones, excavaciones limitantes) [A][S]

| Curva | Multiplicadores I–V | Fragmentos III | Fragmentos V | Exc. limitantes III | Exc. limitantes V | Meses V (3/día) | Meses V (6/día) |
|---|---|---|---|---|---|---|---|
| moderada | 1 / 1.5 / 2 / 2.5 / 3 | 3473 | 5392 | 637 | 1111 | 12.2 | 6.1 |
| progresiva | 1 / 1.5 / 2.3 / 3.2 / 4.2 | 3908 | 7045 | 717 | 1293 | 14.2 | 7.1 |
| completismo | 1 / 2 / 3.5 / 6 / 10 | 5922 | 16602 | 1087 | 3046 | 33.4 | 16.7 |

- **Moderada** (×3): alcanzable, pero poco «proyecto»: el nivel V es un 3,2× el nivel I.
- **Progresiva** (×4,2, modulada): I y II relativamente alcanzables; IV y V son proyectos de medio y largo plazo. **Recomendada.**
- **Completismo avanzado** (×10, el ejemplo del propietario): exige ≈16602 fragmentos y ≈3046 excavaciones solo para la estructura; inviable para las 30 en 12–18 meses.

Sensibilidad: con `n_montaje_na` (−15 % de fragmentos) los fragmentos del nivel V bajarían a ≈5988.

## Totales de la curva recomendada

| Nivel | Fragm. | Dientes | Cráneos | Huellas | Garras | Piedras | Excavaciones limitantes | Excavaciones totales |
|---|---|---|---|---|---|---|---|---|
| I | 1650 | 83 | 6 | 9 | 9 | 20 | 344 | 1057 |
| II | 2482 | 100 | 6 | 14 | 14 | 30 | 455 | 1339 |
| III | 3908 | 119 | 6 | 19 | 17 | 48 | 717 | 1720 |
| IV | 5403 | 137 | 6 | 27 | 28 | 66 | 991 | 2192 |
| V | 7045 | 274 | 22 | 32 | 38 | 88 | 1293 | 3974 |

## Dificultad por reconstrucción

La dificultad de cada nivel combina disponibilidad (qué material limita), rareza, número de yacimientos relevantes, tiempo de excavación, coste de fabricación y utilidad museística. El detalle por reconstrucción y nivel está en el doc 11 y en `23-csv/niveles.csv`.

## Especialistas añadidos (ejemplo: Velociraptor, curva progresiva)

| Nivel | Acumulado | Incremento |
|---|---|---|
| I | Hueso corto ×5, Hueso hueco ×3, Impresión de pluma fósil ×1 | Hueso corto ×5, Hueso hueco ×3, Impresión de pluma fósil ×1 |
| II | Hueso corto ×8, Hueso hueco ×5, Impresión de pluma fósil ×2 | Hueso corto ×3, Hueso hueco ×2, Impresión de pluma fósil ×1 |
| III | Hueso corto ×13, Hueso hueco ×8, Impresión de pluma fósil ×2 | Hueso corto ×5, Hueso hueco ×3 |
| IV | Hueso corto ×19, Hueso hueco ×11, Impresión de pluma fósil ×3, Garra fósil ×1 | Hueso corto ×6, Hueso hueco ×3, Impresión de pluma fósil ×1, Garra fósil ×1 |
| V | Hueso corto ×25, Hueso hueco ×15, Impresión de pluma fósil ×3, Garra fósil ×2, Cráneo carnívoro ×1 | Hueso corto ×6, Hueso hueco ×4, Garra fósil ×1, Cráneo carnívoro ×1 |

Compárese con el ejemplo hipotético del propietario (10/10/1/2 → 100/100/10/10/10/1): ilustra la intención, no es una receta aprobada. La receta real de nivel I del Velociraptor es mucho menor (5 huesos cortos, 3 huesos huecos, 1 impresión de pluma).
