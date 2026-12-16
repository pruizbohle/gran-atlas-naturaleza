# 12 · Matriz de redundancias

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Principio (Bloque E): las instalaciones gestionan capacidad física, ranuras, ampliaciones, modalidades y operaciones simultáneas; las investigaciones aportan conocimiento, técnicas o beneficios científicos. No se exige una investigación para volver a desbloquear una función que ya concede un nivel.

## 1. Solapamientos conservados

| Id | Nombre | Solapamiento |
|---|---|---|
| flota_1 | Segundo destacamento | Parcial: el nivel del Astillero ya concede +1 expedición simultánea (capacityBonus). Mantener por derecho adquirido y tratar al diseñar los niveles (D-D3-06) |
| excavaciones_1 | Excavaciones coordinadas | Parcial: el nivel de Excavaciones ya da capacidad; el nodo añade el fragmento garantizado. Mantener |
| relictos_1 | Archivos de historia natural | Parcial: el nivel de Prospecciones ya da capacidad; el nodo añade el indicio. Mantener (no tocar relictos) |
| casco_1 | Casco aligerado | Parcial: el Astillero nivel 3 aplica ×0,9 de duración; se multiplican (0,9 × 0,85 = 0,765). Mantener y medir |
| astillero | Astillero básico | Parcial: el nodo abre expediciones y Caravana; el nivel 1 de Astillero y de Caravana existen. Histórico: mantener |
| n_prosp_2 | Perfilado geológico | Interacción con el nivel de Prospecciones (×0,8): factor total no menor de 0,6 |
| n_logistica_1 | Aprovisionamiento por mayor | Interacción con `casco_1` y el nivel de Astillero: tiempo y coste son ejes distintos |


Los cinco primeros son **históricos** y se conservan por derechos adquiridos; su efecto de capacidad se podría absorber por los niveles de instalación si el propietario lo decide (D3-06).

## 2. Puertas redundantes retiradas

| Id | Motivo |
|---|---|
| n_conserv_1 | Duplica Listar duplicados es información que ya muestra el inventario |
| n_censo_as | Duplica Solo muestra especies por bioma; ya está en el Cuaderno |
| n_censo_af | Duplica Solo muestra especies por horario; ya está en el Cuaderno |
| n_censo_na | Duplica Solo muestra especies por estación; ya está en el Cuaderno |
| n_nav_af | Duplica Compara costes de reconocimientos: información esencial; el Cuadrante lo regula la primera visita a África |
| n_museo_2 | Duplica Muestra huecos de series fósiles; el motor ya tiene `museumFossilSetBonus` y `MUSEUM_FOSSIL_SETS` |
| n_museo_3 | Duplica Agrupa series por procedencia: puramente informativo |
| n_cart_ma | Duplica Localiza mapas pendientes del Mapamundi: información |
| n_cart_pr | Duplica Localiza insumos de sondeo: información |
| n_ocean_2 | Duplica Compara cobertura marina por región: informativo |
| n_ictio_ma | Duplica Solo hay 51 especies no comunes de peces y las especialidades ya cubren los grupos; no aporta una función distinta |


## 3. Funciones que dan los niveles de instalación [C]

| Instalación | Lo que concede el nivel | Lo que NO debe hacer la investigación |
|---|---|---|
| Astillero | Capacidad (+1 a +2), duración ×0,9, modalidad ampliada (nivel 5) | Más ranuras o abrir la modalidad ampliada |
| Caravana | Rutas simultáneas 1–4, lote de mercado, intercambio de coleccionables por rareza | Abrir el intercambio o ampliar rutas |
| Taller | Nivel de recetas 1–5, lotes de fabricación, componentes (nivel 4) | Volver a habilitar componentes |
| Prospecciones | Capacidad, pistas adicionales, duración ×0,8 y recoger todo (nivel 4) | Más ranuras o la misma reducción |
| Excavaciones | Capacidad, excavación profunda (nivel 3) y especial (nivel 5) | Abrir Excavaciones antes de Norteamérica |


## 4. Interacciones justificadas

`n_prosp_2` (duración) con el nivel de Prospecciones: multiplicativo con un tope total de 0,6. `n_logistica_1` (coste) con `casco_1` (tiempo) y el Astillero (duración): ejes distintos. `n_equip_1…4` (recetas) no coinciden con el nivel del Taller: se fija `recipeLevel` 1 para evitar un doble requisito.
