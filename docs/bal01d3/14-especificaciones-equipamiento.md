# 14 · Especificaciones de equipamiento

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Se conservan las **cuatro prendas históricamente aprobadas** como piezas utilizables en la ranura de Torso. No se sustituyen por herramientas de comparación; las cuatro ranuras (Cabeza, Torso, Instrumento, Colgante), el Abrigo polar como objeto clave, la compatibilidad de partidas y la identidad artística no cambian. La implementación y la prueba definitiva corresponden a BAL-01E.8.

## 1. Las cuatro prendas

| Id | Nombre | Se desbloquea con | Etapa | Efecto | Parámetros | Se aplica a | Excluido |
|---|---|---|---|---|---|---|---|
| naturalist_vest | Chaleco de naturalista | n_equip_1 | Europa | +8 % de unidades | {"op": "mul", "param": "loot.units", "value": 1.08, "scope": "materiales y coleccionables comunes del botín ordinario"} | Expediciones, excavaciones y prospecciones normales | Fragmentos de mapa, hallazgos extraordinarios, relictos, legendarios, recompensas únicas, objetos clave, búsqueda automática, Caravana |
| exploration_jacket | Chaqueta de exploración | n_equip_2 | Asia | −8 % de duración | {"op": "mul", "param": "activity.duration", "value": 0.92, "scope": ["voyage normal", "excavacion normal"]} | Expediciones y excavaciones en modo normal | Modos botánica, reconocimiento, oceanográfica, arqueológica y extraordinaria; prospecciones; Caravana; modalidades nocturna y largo recorrido |
| waterproof_coat | Impermeable | n_equip_3 | África | +10 % de recompensa | {"op": "mul", "param": "voyage.prize", "value": 1.1, "scope": "premio en libras del viaje; no el coste"} | Premio en libras de las expediciones | Excavaciones, venta de coleccionables, recompensas de monografía o rango, premios únicos |
| advanced_expedition_coat | Abrigo de expedición avanzado | n_equip_4 | Norteamérica | Una tirada ordinaria adicional | {"op": "add", "param": "loot.ordinaryRolls", "value": 1, "cap_total_rolls": 3} | Tabla de botín ordinaria de expediciones, excavaciones y prospecciones | Fuente cartográfica dirigida, hallazgos extraordinarios, relictos, legendarios, cráneos, recompensas únicas; tope de 3 tiradas ordinarias junto con la modalidad ampliada |


## 2. Recetas conceptuales

| Prenda | Ingredientes (sugeridos) | Fuente |
|---|---|---|
| naturalist_vest | pressed_flower ×3, parchment_scrap ×2, river_pebble ×2 | Taller; materiales de la etapa y las anteriores |
| exploration_jacket | carved_wood ×2, parchment_scrap ×2, brass_shard ×1 | Taller; materiales de la etapa y las anteriores |
| waterproof_coat | rain_hood ×1, carved_wood ×2, parchment_scrap ×2 | Taller; materiales de la etapa y las anteriores |
| advanced_expedition_coat | sturdy_pack ×1, rain_hood ×1, carved_wood ×3, brass_shard ×2 | Taller; materiales de la etapa y las anteriores |


Los ids de material proceden de las recetas y tablas de botín actuales [C: `motor.json`, tablas de E.4]; cantidades y fuentes son **valores sugeridos** que BAL-01E.8 ajustará con los precios del mercado y comprobará su disponibilidad.

## 3. Reglas comunes

1. Una sola prenda ocupa el Torso: no se apilan.
2. **Exclusiones comunes** (Bloque H): ninguna bonificación se aplica a fragmentos cartográficos, relictos, legendarios, recompensas únicas ni objetos clave.
3. Los bonos de unidades y tiradas se aplican **antes** de los modificadores de especialidad de ruta y no multiplican los hallazgos extraordinarios.
4. El Abrigo avanzado y la modalidad «ampliada» (2 tiradas) se limitan a 3 tiradas ordinarias en total.
5. El Chaleco no se aplica a la búsqueda automática, de modo que no interactúa con ayudantes, intervalos ni cupos.
6. El efecto de duración de la Chaqueta no se combina con el modo extraordinario (×1,5) ni con modalidades de 8 h o más.
7. Cada prenda se desbloquea por **receta** (nodo de investigación); `recipeLevel` = 1 para no exigir además un nivel de Taller.

## 4. Abrigo polar

Se mantiene como **objeto clave**, no ocupa el Torso. `n_polo_equip` y `n_hielo_1` mejoran las expediciones polares pero no sustituyen su receta.

## 5. Pruebas

AT-14 a AT-17 en [16](16-pruebas-aceptacion.md).
