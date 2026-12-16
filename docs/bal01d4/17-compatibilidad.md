# 17 · Compatibilidad

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Matriz de integración con D.3, E.5 y el motor

| Elemento | Origen | Estado | Relación | Nota |
|---|---|---|---|---|
| n_logistica_1 | D.3 · Asia | Ajustado | Habilita Campaña extendida; −10 % de libras en normal, Estudio local y Campaña extendida | Mezcla abaratamiento y habilitación: justificado por reutilización |
| n_turnos_1 | D.3 · África | Ajustado | Habilita Expedición nocturna | Su efecto manual nocturno no cambia |
| n_exp_oc | D.3 · Oceanía | Ajustado | −20 % libras en Nocturna, Largo y Gran | Llega tras Norteamérica: Largo cuesta íntegro hasta Oceanía |
| n_auxiliar_1 | D.3 · Asia | Ajustado | Límite offline 10 h | Solo producción pasiva |
| n_auxiliar_3 | D.3 · Norteamérica | Ajustado | Límite offline 12 h | Solo producción pasiva |
| n_herbario_1 | D.3 · Asia | Sin cambio | +1 tirada solo en modo botánica de la expedición breve | No se extiende a Flora local para evitar acumulación |
| n_prosp_1 / 2 / 3 | D.3 · África–Sudamérica | Sin cambio | Actúan sobre prospecciones de colección; Intermedia no es una prospección | Sin solape |
| n_paleo_cons | D.3 · Asia | Sin cambio | Reserva de fragmentos pre-Norteamérica; los extraordinarios no pasan por la reserva | Documentar en E.7 |
| n_polo_equip / n_hielo_1 | D.3 · Polos | Sin cambio | Aplican a expediciones polares breves | Gran no es polar |
| n_isla_1 | D.3 · Oceanía | Sin cambio | Rutas del Pacífico breves | — |
| n_caravana_1 | D.3 · Asia | Sin cambio | Rutas comerciales de 4 y 8 h; Caravana no se mezcla con modalidades | Comercio de las modalidades solo como objetivo de Extendida |
| n_cart_* | D.3 · varias | Sin cambio | Mejora de rutas dirigidas en puntos; el presupuesto diario las limita | Ver 09 cartografía |
| metodo_1..6, grupos_auto_1, capacitacion_* | D.3 · histórico | Sin cambio | Producción pasiva; ligada al límite offline | No se deshacen las reducciones económicas de E.5B |
| flota_1 / excavaciones_1 / relictos_1 | D.3 · histórico | Sin cambio | Capacidad histórica + bonus de nivel (aditivos) | Posible solape de capacidad: verificar con E.5B |
| n_museo_1 / gabinete_1 | D.3 · Europa | Sin cambio | Museo pasivo con tope de 8 h (+2/+4 h con las dos investigaciones) | Ver 16 |
| E.5 · ECO-P2 | Codex | Compatible | Una oportunidad preferente por sesión; las actividades temporizadas reducen decisiones | No duplicar |
| E.5 · conocimiento automático | Codex | Pendiente E.5B | Rendimientos decrecientes por especie; estudios especializados lo restituyen | Ver 10 y 16 |
| E.5 · fósiles diferenciados | Codex | Compatible | Extraordinarios previos a Norteamérica se anotan aparte | Ver 09 |

## Equipo

| Efecto actual [C] | Aplica a modalidades nuevas |
|---|---|
| Collar de concha: +5 % libras | Sí, sobre el retorno de libras (una vez) |
| Brújula de latón: +4 % conocimiento | Sí, sobre el retorno de conocimiento |
| Gorra de pluma / mochila resistente: +6 pp / +3 pp de botín | **No**: las modalidades usan tablas propias, no `rollLoot` (D4-16) |
| 12 recetas equipables (E.5) | Revisar con E.8 si alguna toca expediciones |

## Lo que no cambia

Relictos (mecánica, pistas, probabilidades), legendarios, catálogos de especies y coleccionables, ruta de Caravana, producción de ayudantes, probabilidades efectivas, valores económicos de E.5B.

## Compatibilidad con E.5

- ECO-P2 (una oportunidad preferente por sesión): las actividades largas reducen decisiones por sesión; no la contradicen.
- Compras de investigación: el coste de las modalidades sale de libras y materiales, no de conocimiento.
- Fósiles: los extraordinarios previos a Norteamérica se anotan aparte; el filtro diferenciado sigue vigente para el resto.
- Subvenciones y conocimiento automático: E.6 deberá comparar por separado el tramo de subvenciones, el conocimiento automático y la rentabilidad de actividades (recomendación de E.5).
