# 07 · Matriz de duraciones

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


| Modalidad | Mín. | Máx. | Referencia | Existente / propuesta | Nota |
|---|---|---|---|---|---|
| Breve | 2 min–15 min |  | Rutas de 90–1.000 s | Existente [C] | No cambia; el Astillero III aplica ×0,9 |
| Estudio local | 30 min | 60 min | 45 min | Propuesta [H] | Entre la breve y la prospección de colección geológica (40 min), sin solaparse con ella: esta es del Astillero |
| Campaña extendida | 2 h | 4 h | 3 h | Propuesta [H] | Cabe en una jornada sin tocar el hueco |
| Expedición nocturna | 8 h | 8 h | 8 h | Propuesta [H] | Igual al límite pasivo inicial; pensada para la noche |
| Largo recorrido | 12 h | 12 h | 12 h | Propuesta [H] | Exige límite pasivo ≥ 12 h para coincidir con una ausencia |
| Gran expedición | 24 h | 24 h | 24 h | Propuesta [H] | Siempre acaba aunque el límite pasivo sea 8 h |

## Duraciones de las demás actividades [C]

Caravana 4/8/12/24 h · Excavaciones 3–12 min · Prospecciones documentales 5–9 min · Prospecciones de colección 20/40/90 min · Sondeo 1/3/5 min · Taller instantáneo.

## Efectos sobre la duración

El nivel III del Astillero aplica ×0,9 a las salidas nuevas (E.4); `casco_1` reduce el tiempo de la breve. **Propuesta [H]**: el factor se aplica también a las modalidades de duración variable (Estudio local, Extendida) y no a las de duración fija (Nocturna, Largo, Gran), de modo que una nocturna siga ocupando una noche completa. Prospecciones IV–V (×0,8) y `n_prosp_2` (−15 %) no cambian.

## Por qué estas duraciones y no otras

La banda de 8 h coincide con el límite pasivo inicial: una ausencia de una noche liquida una Nocturna **y** acredita producción pasiva completa. 12 h exige la investigación `n_auxiliar_3` para que la producción pasiva y la expedición acaben juntas; si no, la expedición termina igual (reloj de actividades independiente). 24 h se queda en un día natural. No se proponen duraciones intermedias para limitar el número de modalidades.
