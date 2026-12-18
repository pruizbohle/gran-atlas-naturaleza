# 17 · Compatibilidad y migración

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.

| Caso | Estado actual | Tratamiento |
|---|---|---|
| Partidas sin prendas | `state.equipment.torso` = null y ninguna prenda en `inventory` | No hay nada que migrar: los marcadores no son fabricables hoy |
| Objetos históricos fabricados | 12 equipables conservan id, receta, efecto | Sin cambio |
| Equipo ya equipado | `state.equipment[slot]` | Se conserva; ninguna ranura cambia de nombre ni de orden |
| Objetos clave | brass_compass, oceanic_quadrant, field_telescope, scholar_hat, polar_coat | Sin cambio; no se añaden prendas a `CONTINENT_RULES3300` |
| Nodos n_equip_1…4 comprados en la rama experimental | Compra con la semántica de E.5B (bonos a objetos existentes) | El id se reutiliza: hereda la compra sin cobro ni pago retroactivo (regla de E.5B); el bono sustituto se retira y se concede la receta; ninguna partida de producción lo tiene |
| Intercambio de etapa de dos prendas | n_equip_3 abre la casaca y n_equip_4 el abrigo (antes al revés en D.3) | Solo configuración; sin efecto en partidas porque no se implementó |
| Efectos al cargar partida | Los descuentos y las instantáneas están en la actividad | Una actividad reservada antes de la actualización conserva su coste y su resultado |
| Pieza retirada | `equipItem` y 7803 ya desequipan si la cantidad llega a 0 | Se conserva |
| Apariencias | Futuras | Una apariencia es un campo aparte (`skin`) sin efectos |

Las prendas **no son obtenibles hoy** (marcadores sin receta), de modo que ninguna partida real las tiene: no hay riesgo de pérdida. No se modifica ninguna partida.
