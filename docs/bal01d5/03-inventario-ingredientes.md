# 03 · Inventario de ingredientes

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


**Materiales básicos**: se obtienen del mundo. **Componentes fabricados**: se hacen en el Taller del Museo a partir de básicos u otros componentes. No se deben confundir al calcular costes.

## Materiales básicos [C][A]

| Material | Tipo | Rendimiento medio por excavación normal | Excavaciones por unidad | Recetas que lo usan (expandido) |
|---|---|---|---|---|
| Fragmento fósil | Material básico | 5.4500 | 0.2 | 42 |
| Diente fósil | Material básico | 0.2410 | 4.1 | 21 |
| Cráneo fósil | Material básico | 0.0198 | 50.5 | 8 |
| Huella fosilizada | Material básico | 0.3700 | 2.7 | 6 |
| Garra fósil | Material básico | 0.1095 | 9.1 | 5 |
| Piedra de río pulida | Material básico | — | — | 3 |

El rendimiento es la media de los diez yacimientos (fragmentos: punto medio del rango). El ámbar fósil no interviene en ninguna receta.

Otras fuentes sin cambios: expediciones (investigaciones Paleontología I–III), búsqueda manual y automática (tasas efectivas de E.5B, ver `docs/bal01e5b/probabilidades.csv`) y recompensas.

## Componentes fabricados [C]

| Componente | Receta | Expandido | Usado por (reconstrucciones) |
|---|---|---|---|
| Hueso corto | Fragmento fósil ×2 | frag ×2 | 0 |
| Hueso largo | Fragmento fósil ×4 | frag ×4 | 0 |
| Cráneo carnívoro | Cráneo fósil ×1, Diente fósil ×10 | crán ×1, dient ×10 | 0 |
| Cráneo herbívoro | Cráneo fósil ×1, Diente fósil ×4 | crán ×1, dient ×4 | 0 |
| Cuerno fósil | Fragmento fósil ×4, Diente fósil ×2 | frag ×4, dient ×2 | 0 |
| Hueso duro | Fragmento fósil ×6, Piedra de río pulida ×2 | frag ×6, pied ×2 | 0 |
| Placa fósil dorsal | Fragmento fósil ×5 | frag ×5 | 0 |
| Espina de vela fósil | Fragmento fósil ×8, Diente fósil ×2 | frag ×8, dient ×2 | 0 |
| Costilla fósil | Fragmento fósil ×3 | frag ×3 | 0 |
| Vértebra fósil | Fragmento fósil ×3 | frag ×3 | 0 |
| Hueso hueco | Fragmento fósil ×2 | frag ×2 | 0 |
| Aleta ósea fósil | Fragmento fósil ×4 | frag ×4 | 0 |
| Impresión de pluma fósil | Huella fosilizada ×1, Fragmento fósil ×2 | huel ×1, frag ×2 | 0 |
| Cresta craneal fósil | Fragmento fósil ×4, Diente fósil ×1 | frag ×4, dient ×1 | 0 |

«Usado por» cuenta las reconstrucciones que lo piden de forma directa. Los componentes más compartidos son el hueso corto y el hueso largo: son los que justifican «componentes compartidos» (decisión 3 del propietario) sin crear ingredientes por especie.
