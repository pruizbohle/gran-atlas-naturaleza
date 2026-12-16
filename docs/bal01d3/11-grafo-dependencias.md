# 11 · Grafo de dependencias

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Datos: [grafo.csv](grafo.csv) (93 aristas entre 94 nodos). Generado y validado por `herramientas/build_d3.py`.

## 1. Validaciones

| Verificación | Resultado |
|---|---|
| Ausencia de ciclos | Sin ciclos [A] |
| Dependencias de primera visita | Cada nodo declara la etapa de compra; ninguna dependencia apunta a un nodo de etapa posterior [A] |
| Nodos obligatorios que dependan de una mecánica posterior | Ninguno: los 14 de la cadena de acceso son históricos y solo dependen de históricos [A] |
| Objetos y mapas | asia_1 pide el mapa de Asia; africa_1 el de África; nuevo_mundo_1 el Cuadrante; norteamerica_1 el mapa de Norteamérica: todos se obtienen en la etapa anterior [C] |
| Preparación continental | Las acreditaciones se compran en el continente anterior; no abren funciones hasta la primera visita |
| Instalaciones | Los niveles se mantienen; ningún nodo vuelve a exigir una función que ya concede un nivel |
| Requisitos institucionales | Prestigio de entrada: Asia 10, África 53, Norteamérica 125 [C]; no se modifican |
| Requisitos económicos | Cadena de acceso: £37.415 / 32.305 [A]; el prestigio, no el dinero, limita las primeras transiciones |
| Materiales y equipamiento | Abrigo, Equipo de sondeo y Cuadrante se fabrican con materiales de etapas anteriores; E.4 completó un recorrido dirigido hasta las fosas [E: un recorrido, no calendario] |


**La ausencia de ciclos no garantiza alcanzabilidad integral.** Se comprobó además: (1) que ningún obligatorio es un nodo nuevo; (2) la secuencia de etapas; (3) los materiales con el recorrido de E.4. No se comprobó la alcanzabilidad económica bajo política ordinaria más allá del día 90: queda para E.10.

## 2. Cadena de acceso (obligatoria)

| Id | Etapa de compra | £ / K | Dependencias | Objeto |
|---|---|---|---|---|
| capacitacion_1 | Islas Británicas | 65 / 55 | — | — |
| astillero | Islas Británicas | 150 / 90 | capacitacion_1 | — |
| rutas_1 | Islas Británicas | 180 / 150 | astillero | — |
| rutas_2 | Europa | 320 / 260 | rutas_1 | — |
| asia_1 | Europa | 800 / 650 | rutas_2 | asia_map |
| africa_1 | Asia | 1.200 / 900 | asia_1 | africa_map |
| nuevo_mundo_1 | África | 2.200 / 1.800 | africa_1 | oceanic_quadrant |
| norteamerica_1 | África | 2.800 / 2.400 | nuevo_mundo_1 | north_america_map |
| sudamerica_1 | Norteamérica | 3.400 / 3.000 | norteamerica_1 | — |
| oceania_1 | Sudamérica | 3.800 / 3.400 | sudamerica_1 | — |
| polos_1 | Oceanía | 4.500 / 4.000 | oceania_1 | — |
| mares_superficiales_1 | Polos | 5.200 / 4.600 | polos_1 | — |
| exploracion_profunda_1 | Océanos | 6.000 / 5.200 | mares_superficiales_1 | — |
| exploracion_abisal_1 | Océanos profundos | 6.800 / 5.800 | exploracion_profunda_1 | — |


## 3. Nodos optativos que dependen de una mecánica futura

- `n_exp_oc`: depende de las modalidades de BAL-01E.6; sin ellas no tiene efecto. No se compra antes de que existan.
- `n_museo_1`, `n_conducta_1`, `n_series_1`: necesitan verificar el parámetro actual del motor (VERIFICAR).
