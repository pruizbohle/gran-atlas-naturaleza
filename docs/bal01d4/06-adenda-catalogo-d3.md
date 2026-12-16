# 06 · Adenda al catálogo D.3

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


**No se sobrescribe** `docs/bal01d3/`. Esta adenda se aplica por encima: 94 nodos + 3 nuevos = **97 nodos** (dentro de 90–100). Validación automática (`build_d4.py`): sin ciclos, etapas ordenadas, ids históricos intactos, todos los preservados de D.3 conservados.

## Nodos nuevos

| Id | Nombre | Etapa | Tier | £ | K | Efecto | Dependencias |
|---|---|---|---|---|---|---|---|
| d4_campanas | Campañas regionales | Europa | T2 | 345 | 260 | Habilita la modalidad Estudio local (30–60 min) en el Astillero. | astillero |
| d4_largo | Travesías de largo recorrido | Norteamérica | T3 | 1040 | 780 | Habilita la modalidad Travesía de largo recorrido (12 h) en el Astillero. | n_logistica_1 |
| d4_gran | Grandes expediciones científicas | Sudamérica | T4 | 2100 | 1575 | Habilita la modalidad Gran expedición científica (24 h) en el Astillero. | d4_largo |

## Ajustes a nodos existentes (ids históricos y de D.3 conservados)

| Nodo | Cambio | Motivo |
|---|---|---|
| n_logistica_1 | Añade efecto: habilita Campaña extendida; el −10 % de libras se extiende a Estudio local y Campaña extendida. Dependencia adicional: `d4_campanas`. Coste sin cambios. | Reutilización: la investigación «Logística de campo» del encargo ya existe como Aprovisionamiento por mayor (Asia). |
| n_turnos_1 | Añade efecto: habilita Expedición nocturna. Sin dependencias nuevas. Coste sin cambios. | Reutilización: «Métodos de observación nocturna»; D.3 ya la justificaba como preparación de la modalidad nocturna. |
| n_exp_oc | El −20 % de libras se extiende a Gran expedición (además de Nocturna y Largo recorrido). No se acumula con n_logistica_1 (ámbitos disjuntos). | El nodo ya dependía de E.6; Gran es la modalidad de mayor coste. |
| n_auxiliar_1 | Añade efecto: el límite de producción sin conexión sube de 8 h a 10 h (solo producción pasiva). | Organización de ayudantes (Asia, ~día 8). |
| n_auxiliar_3 | Añade efecto: el límite de producción sin conexión sube de 10 h a 12 h (solo producción pasiva). | Administración avanzada de ayudantes (Norteamérica, ~día 55). |

Dependencia añadida: `n_logistica_1` ← `d4_campanas` (Extendida exige haber comprado Estudio local).

## Redundancias evaluadas

| Posible redundancia | Decisión |
|---|---|
| `flota_1`, `excavaciones_1`, `relictos_1` (capacidad histórica) frente a niveles de instalación | Conservar: son aditivos; documentar el máximo en 14 y vigilar con E.5B |
| Dos nodos para Logística/Extendida | Fusionados en `n_logistica_1` |
| Descuentos `n_logistica_1` y `n_exp_oc` | Ámbitos disjuntos: no se acumulan sobre la misma modalidad |

Los 90–100 útiles se mantienen sin retirar nodos funcionales de D.3. Datos: `06-adenda-catalogo-d3.json`, `20-csv/adenda-*.csv`.
