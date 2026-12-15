# 08 · Matriz de objetos clave

Propuesta conceptual. Recetas y requisitos **no se modifican** aquí; se describen momentos de descubrimiento, de ingredientes, de fabricación y de uso. Recetas actuales de `objects.csv` y `items` [C]. Hipótesis [H], decisión del propietario [P].

## 1. Distinciones

| Fase | Qué significa |
|---|---|
| **Descubrir** | El jugador conoce el objeto y su receta (pista, investigación) |
| **Ingredientes** | Puede reunir materiales (compra, botín, trueque) |
| **Fabricar** | El Taller lo permite |
| **Usar** | El objeto da efecto o abre contenido |

Los ingredientes se pueden adelantar: un jugador puede preparar con antelación; la fabricación y el uso no. Nada completa una etapa futura antes de tiempo.

## 2. Matriz

| Objeto | Receta actual [C] | Descubrir | Ingredientes | Fabricar | Usar | Compuerta propuesta [H] |
|---|---|---|---|---|---|---|
| Brújula de latón | Receta en `items` (latón: £200 en mercado) | Europa | Europa | Europa | Europa, expediciones a Asia | `n_taller_1` |
| Mapa de Asia | 10 partes | Europa | Etapa de Europa (fuente dirigida) | Taller, Europa tardía | Abre Asia | `n_cart_as` |
| Telescopio de campo | lentes, latón | Europa | Europa | Asia | Mejora la observación a distancia y la prospección | `n_equip_2` o `rutas_2` [P] |
| Mapa de África | 10 partes | Asia | Etapa de Asia | Taller, Asia | Abre África | `n_cart_af` |
| **Cuadrante transatlántico** | 3 latón + 2 lentes + 2 fragmentos de mapa + 1 pergamino; coste mínimo ≈ £965 y 2 fragmentos de mapa [A] | **África** | Desde Asia (latón, lentes, pergamino se pueden comprar o recibir en Caravana) | **África** | Abre la ruta a Norteamérica; `nuevo_mundo_1` | **`n_nav_af`** [P] |
| Mapa de Norteamérica | 8 partes | África | Etapa de África | Taller, África | Abre Norteamérica | `nuevo_mundo_1` |
| Mapa de Sudamérica | 10 partes | Norteamérica | Etapa de Norteamérica | Taller | Abre Sudamérica | `norteamerica_1`, `n_cart_sa` |
| Sombrero académico | Sociedad | Europa | Europa | Europa | Beneficios de la Sociedad | `sociedad_2` |
| Mapa de Oceanía | 10 partes | Sudamérica | Etapa de Sudamérica | Taller | Abre Oceanía | `sudamerica_1`, `n_cart_oc` |
| Abrigo polar (clave) | capucha impermeable + morral reforzado + 3 madera tallada + 2 pergamino | Oceanía | Oceanía (incluye el Abrigo avanzado) | Polos [H] | Polos | `n_polo_equip` |
| Mapa de los Polos | 8 partes | Oceanía | Etapa de Oceanía | Taller | Abre Polos | `oceania_1`, `n_cart_po` |
| Equipo de sondeo | 4 latón + 4 madera + 3 pergamino + 1 morral reforzado | Polos | Océanos | Océanos | Océanos profundos | `n_cart_pr` |
| Mapamundi | los 6 mapas, no destructivo [C] | Asia (se conoce al ver el primer mapa) | Con los seis mapas completos | Taller, Océanos | Hito final de cartografía y objetivo institucional [P] | Los seis mapas |

Cada fila se puede aprobar de forma independiente: el cambio de máxima prioridad es el Cuadrante (CH-08 en el doc. 19).

## 3. Cuadrante: relación con África

- Hoy es fabricable sin haber visitado África, cuyo botín no figura en la receta [C]. La propuesta lo liga a `n_nav_af` («Tablas náuticas transatlánticas», África).
- Sus ingredientes son materiales de Europa y Asia. Pueden comprarse antes; no hay forma de fabricarlo antes.
- Los dos fragmentos genéricos de mapa se obtienen en Europa y Asia, de modo que no obligan a completar África.
- Coste de la investigación `n_nav_af`: £1.300 y conocimiento según el catálogo (doc. 05), además de los ≈ £965 de materiales del objeto [A].

## 4. No dependencias circulares

Cuadrante → `n_nav_af` → (`n_cart_af` + `rutas_2`) → Asia. `nuevo_mundo_1` depende del Cuadrante, no a la inversa. Los mapas dependen del mapa anterior, nunca de sus propios derivados. Validado en el grafo (doc. 06).

## 5. Compatibilidad

- Partidas con Cuadrante ya fabricado: derecho adquirido; conservan el objeto y `nuevo_mundo_1`.
- Partidas con ingredientes en el inventario: se conservan.
- Un Cuadrante en cola de fabricación se completa.
