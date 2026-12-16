# 13 · Requisitos de desarrollo

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

No se implementa nada; esta tabla sirve para priorizar. Se prioriza la reutilización de funciones existentes.

| Clase técnica | Nodos (entre los nuevos, sustituidos y ajustados) | Cantidad total en el catálogo |
|---|---|---|
| 1. Reutilizar un parámetro existente | n_equip_1, n_metodo_1, paleontologia_1, n_caravana_1, n_equip_2, n_herbario_1, n_logistica_1, n_equip_3, n_turnos_1, n_prosp_1, n_prosp_2, n_equip_4, n_exp_oc, n_isla_1, n_polo_equip, n_hielo_1, n_ocean_1, n_dragado_1, n_hadal_1, n_registro | 87 |
| 2. Ampliar una función existente | n_equip_1, n_museo_1, n_equip_2, n_conducta_1, n_equip_3, n_equip_4, n_series_1, n_montaje_na, n_prosp_3 | 9 |
| 3. Incorporar una función nueva | n_taller_1, n_paleo_cons, n_exp_oc | 3 |
| 4. Modificar persistencia | paleontologia_1, n_paleo_cons | 2 |
| 5. Crear una interfaz | n_prosp_3 | 1 |
| 6. Crear pruebas adicionales | n_equip_1, n_taller_1, n_museo_1, n_metodo_1, paleontologia_1, n_caravana_1, n_equip_2, n_conducta_1, n_herbario_1, n_logistica_1, n_paleo_cons, n_equip_3, n_turnos_1, n_prosp_1, n_prosp_2, n_equip_4, n_series_1, n_montaje_na, n_prosp_3, n_exp_oc, n_isla_1, n_polo_equip, n_hielo_1, n_ocean_1, n_dragado_1, n_hadal_1, n_registro | 35 |


## Lo que se reutiliza

Los 57 históricos y los 11 de E.4 solo reutilizan parámetros (clase 1). La mayor parte de los nodos nuevos (reducciones de coste y de duración, tiradas adicionales, desbloqueos de receta) se apoyan en funciones que el motor ya aplica a expediciones, prospecciones, excavaciones y Taller.

## Costes de desarrollo por función nueva

| Función nueva | Nodos | Coste de desarrollo | Justificación |
|---|---|---|---|
| Ahorro de ingredientes por fabricación | n_taller_1 | Bajo | Una condición en el consumo de recetas |
| Reserva de campo de fragmentos fósiles | n_paleo_cons | Medio (persistencia + migración) | Cumple la preparación y conservación (Bloque I); opcional |
| Dependencia de modalidades de E.6 | n_exp_oc | Depende de E.6 | Sin E.6 no tiene efecto |
| Elección de familia en prospección | n_prosp_3 | Medio (interfaz) | Agrega una decisión; se puede simplificar a la familia pendiente más cercana |
| Efectos de Torso | n_equip_1…4 | Medio | Aplica la lógica ya usada en las otras tres ranuras; añade las exclusiones de [14](14-especificaciones-equipamiento.md) |


## Priorización sugerida

1. Parámetros que ya existen (clase 1).
2. Ampliaciones (clase 2).
3. Funciones nuevas por orden de beneficio: Torso, Taller, reserva de campo.
4. Persistencia solo para `n_paleo_cons`.
5. Interfaz solo para `n_prosp_3` (la elección de familia).
