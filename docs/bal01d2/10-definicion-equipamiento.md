# 10 · Definición precisa del equipamiento

Propuesta; no se implementa. [C] código o tablas · [A] aritmética · [H] hipótesis · [P] propietario.

## 1. Estado actual [C]

Cuatro ranuras: Cabeza, Torso, Instrumento, Colgante. Existen 12 piezas con efecto (3 ranuras × 4). Las **cuatro prendas de Torso** (`naturalist_vest`, `exploration_jacket`, `waterproof_coat`, `advanced_expedition_coat`) existen en `www/js/inventory-ux01f.js` como marcadores («Efectos pendientes de BAL-01»), **sin receta, fuente ni efecto**. Efectos ya presentes: Amuleto +8 % de probabilidad de ayudantes, Capucha +5 % [C], objetos clave (Abrigo polar, Cuadrante, Brújula).

## 2. Los cuatro efectos solicitados

| Prenda | Efecto | Se aplica a | Se excluye de |
|---|---|---|---|
| Chaleco de naturalista | **+8 % de unidades** (cantidad de unidades de botín, no de especies) | Expediciones, excavaciones y prospecciones normales: cantidad de **materiales y coleccionables comunes** | Fragmentos de mapa dirigidos y hallazgos extraordinarios; Caravana |
| Chaqueta de exploración | **−8 % de duración** | Expediciones y excavaciones propias (no ampliada ni extraordinaria) | Prospecciones; Caravana; actividades Nocturna y Largo recorrido |
| Impermeable | **+10 % de recompensa** (premio en £ de la expedición) | Expediciones: premio de cabotaje y rutas marinas, **sin el coste** | Excavaciones; premios de monografía; venta de coleccionables |
| Abrigo de expedición avanzado | **Una tirada adicional** (+1) | Expediciones, excavaciones y prospecciones: la tabla de botín ordinaria | Fragmentos de mapa dirigidos; hallazgos extraordinarios; relictos; legendarios; cráneo |

Las magnitudes son las del enunciado y se mantienen como propuestas; el doc. 10 de BAL-01D usaba las mismas.

## 3. Reglas de composición

1. **Una sola prenda en Torso**: las cuatro compiten por la ranura, de modo que no se apilan entre sí.
2. **El bonus de unidades se calcula sobre la cantidad base**, antes de modificadores marinos y de especialidad de ruta.
3. **La tirada adicional no puede tocar la fuente dirigida ni el hallazgo extraordinario**: cada una se evalúa de forma independiente, sin que la prenda multiplique la probabilidad cartográfica [H: modelo del doc. 06].
4. **La reducción de duración no es cumulativa con el modo extraordinario** (que ya alarga ×1,5); se aplica solo al modo normal.
5. **Duplicación de bonus**: no se añade nada que ya exista. La tirada adicional del modo ampliada (Astillero nivel 5, 2 tiradas [C]) **no se suma** con la del Abrigo avanzado: máximo 3 tiradas ordinarias por expedición ampliada [H].

## 4. Fuentes y recetas de las prendas

Las prendas no tienen receta; se proponen fuentes de etapa:

| Prenda | Fuente | Etapa |
|---|---|---|
| Chaleco de naturalista | Taller | Europa |
| Chaqueta de exploración | Taller | Asia |
| Impermeable | Taller; requiere un hallazgo de la Caravana | África |
| Abrigo de expedición avanzado | Taller + objeto clave | Norteamérica |

No se detallan materiales: se definirán en BAL-01E.8 con los precios del mercado.

## 5. Abrigo polar: objeto clave

Se mantiene como **objeto clave** (receta `rain_hood`, `sturdy_pack`, `carved_wood` ×3, `parchment_scrap` y más [C]). No es una prenda de Torso: **no compite** con las cuatro, es un requisito de viaje y vive en el inventario de objetos clave. Se evita así su duplicación con el Impermeable.

## 6. Colecciones completas: beneficios existentes

BAL-01D (CH-39) proponía un beneficio al completar colecciones. Antes de proponerlo hay que comprobar los efectos que ya existen [C: 32 colecciones, 431 coleccionables]:

- La Caravana ya ofrece **intercambio de coleccionables** por nivel (comunes, regionales, raros, especializados en L2–L5).
- Los efectos de colección ya existentes no se han enumerado aquí: se verifican en el motor antes de definir nada nuevo.

CH-39 queda **en estado «Por verificar»**: se pide a BAL-01E que enumere los beneficios actuales antes de definir otro. Cualquier beneficio nuevo debe ser **una vez por colección**, sin multiplicar probabilidades ni producción y sin superponerse al intercambio de la Caravana.

## 7. Interacciones evitadas

| Combinación | Riesgo | Mitigación |
|---|---|---|
| Abrigo avanzado + modo ampliada | 3 tiradas ordinarias; botín ×1,5 | Tope de 3 tiradas ordinarias |
| Chaleco + modalidades largas | Unidades acumuladas en actividades de 8–24 h | Excluida de la Nocturna y el Largo recorrido |
| Impermeable + `grant` de rango | Recompensa de premio ×1,1 y ×(rango) | Se aplica una sola vez, al premio base |
| Tirada extra + hallazgo extraordinario | Probabilidad cartográfica ×1,3 implícita | Fuente dirigida y extraordinaria excluidas |
