# 04 · Matriz de desbloqueos

Propuesta conceptual. Estado actual: `bal01geo/desbloqueos.csv` (28 acciones: 3 Británicas, 15 Europa, 9 por verificar, 1 Océanos profundos) [C]. Columna *Etapa propuesta* = hipótesis [H]. Los ids `n_*` son nodos nuevos del doc. 05. «B» = versión básica, «C» = completa, «M» = modalidad avanzada, «E» = especialización.

## 1. Mecánicas e instalaciones

| Elemento | Etapa actual [C] | Etapa propuesta [H] | Forma | Habilitador |
|---|---|---|---|---|
| Campo, Cuaderno, Atlas | Británicas | Británicas | Completa | — |
| Astillero (`astillero`) | Europa (según matriz) | Británicas | B | `capacitacion_1` (conservado) |
| Expediciones 1.ª (costa, norte, Alpes) | Europa | Británicas | B | Astillero |
| Excavación introductoria (Costa británica) | Europa | Británicas | B | Astillero |
| Cabotaje básico (comercio de suministros) | Europa | Británicas | B | Astillero |
| Taller | Europa | Europa | C | `n_taller_1` |
| Sociedad | Europa | Europa | C | `sociedad_1` |
| Museo (3 piezas) | Europa | Europa | B | `n_museo_1` |
| Subvenciones | Europa | Europa | C | `fondos_x1` |
| Caravana | Europa | Asia | C | `n_caravana_1` |
| Prospecciones | Europa | África | C | `n_prosp_1` |
| Excavaciones coordinadas | Europa | Norteamérica | C | `excavaciones_1` |
| Reconstrucciones mayores | Europa | Norteamérica | C | `n_montaje_na` |
| Coleccionismo científico | Europa | Sudamérica | E | `n_colec_1` |
| Equipo polar | Por verificar | Polos | E | `n_polo_equip` |
| Oceanografía | Océanos profundos | Océanos | C | `n_ocean_1` |

## 2. Capacidades

| Capacidad | Valor inicial [C] | Cuándo crece [H] |
|---|---|---|
| Ranuras de expedición | 2 | +1 en Asia, +1 en Norteamérica, +1 en Oceanía (con Astillero nivel y rango [P]) |
| Excavaciones | 1 | +1 en Norteamérica, +1 en Sudamérica |
| Prospecciones | 1 | +1 en África tardía, +1 en Sudamérica |
| Museo | 3 | +2 en Europa tardía, +3 en Norteamérica, +4 en Oceanía [H] |
| Ayudantes máx. | 0 → 10 | 2 / 4 / 6 / 8 / 10 en Europa / Asia / África / Norteamérica+Sudamérica / Oceanía (doc. 09) |

Los valores efectivos actuales no se alteran; solo se propone el momento en que se concede cada incremento.

## 3. Investigaciones

La lista completa con continente, requisitos y dependencias está en [05](05-catalogo-investigaciones.md). Reparto del catálogo propuesto frente al actual:

| Continente | Total | Históricos (conservados / reubicados / divididos) | Nuevos |
|---|---|---|---|
| Islas Británicas | 8 | 7 / 0 / 1 | 0 |
| Europa | 19 | 12 / 0 / 0 | 7 |
| Asia | 15 | 1 / 8 / 0 | 6 |
| África | 16 | 2 / 8 / 0 | 6 |
| Norteamérica | 12 | 1 / 5 / 0 | 6 |
| Sudamérica | 11 | 1 / 4 / 0 | 6 |
| Oceanía | 7 | 1 / 1 / 0 | 5 |
| Polos | 4 | 1 / 0 / 0 | 3 |
| Océanos | 6 | 1 / 1 / 0 | 4 |
| Océanos profundos | 3 | 1 / 0 / 0 | 2 |
| Fosas abisales | 3 | 1 / 0 / 0 | 2 |
| **Total** | **104** | **29 / 27 / 1** | **47** |

Cifras generadas desde `catalogo-investigaciones.csv`.

## 4. Recetas, equipo y materiales

| Elemento | Hoy [C] | Propuesta [H] |
|---|---|---|
| Chaleco de naturalista | Marcador de UX-01F sin receta ni fuente [C] | Se fabrica con `n_equip_1` (Europa) |
| Chaqueta de exploración | Marcador sin receta ni fuente [C] | Asia, `n_equip_2` |
| Abrigo impermeable | Marcador sin receta ni fuente [C] | Sudamérica, `n_equip_3` |
| Abrigo avanzado de expedición | Marcador sin receta ni fuente [C] | Oceanía, `n_equip_4` |
| Cuadrante transatlántico | Europa, sin compuerta | África, `n_nav_af` |
| Brújula de latón | Por verificar (receta en `items`) | Europa (sin cambio, preparación de Asia) |
| Telescopio de campo (Catalejo de precisión) | Por verificar | Asia/África (doc. 08) |
| Sombrero académico | Por verificar | Europa, Sociedad |
| Abrigo polar (clave) | Por verificar | Polos |
| Equipo de sondeo (clave) | Océanos profundos | Océanos profundos |
| Guijarros, latón, lentes, tinta, pergamino | Mercado por Astillero | Se conservan en Británicas y Europa (suministros básicos) |

## 5. Artefactos, coleccionables, objetivos y especializaciones

| Tipo | Propuesta |
|---|---|
| Artefactos y piezas de Museo | Se conservan los 431 elementos y las 32 colecciones; solo cambia la etapa en la que cada colección puede completarse (doc. 17) |
| Objetivos institucionales | Hitos 1–20 vinculados a continentes (doc. 12) |
| Especializaciones | Una por continente: Asia comercio, África prospección, Norteamérica excavación coordinada, Sudamérica coleccionismo y paleontología avanzada, Oceanía expediciones largas, Polos equipamiento, Océanos oceanografía |

## 6. Comprobación de acceso

- Todo lo actual sigue siendo alcanzable: ningún elemento se retira; solo se retrasa o se subordina a un nodo [H].
- Las partidas existentes conservan lo ya construido y comprado (doc. 19, «Migración»).
- Un elemento que hoy es requisito para fabricar algo no se mueve a una etapa posterior a ese algo; la comprobación se hace en el script de validación del catálogo y en la matriz de objetos (doc. 08).
