# 05 · Investigaciones habilitantes

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Nombres orientativos del encargo frente a la solución adoptada:

| Nombre orientativo | Solución | Tipo | Etapa | Coste £ / K |
|---|---|---|---|---|
| Campañas regionales | `d4_campanas` | Nuevo | Europa | 345 / 260 |
| Logística de campo | `n_logistica_1` (reutilizado) | Reutilizado | Asia | 845 / 635 (sin cambio) |
| Expediciones extendidas | `n_logistica_1` (reutilizado; ver nota) | Reutilizado | Asia | — |
| Métodos de observación nocturna | `n_turnos_1` (reutilizado) | Reutilizado | África | 940 / 705 (sin cambio) |
| Travesías de largo recorrido | `d4_largo` | Nuevo | Norteamérica | 1040 / 780 |
| Grandes expediciones científicas | `d4_gran` | Nuevo | Sudamérica | 2100 / 1575 |

Nota: «Logística de campo» y «Expediciones extendidas» se fusionan en un único nodo existente, porque ambas pertenecen a Asia y a la misma decisión del jugador. Crear dos nodos obligaría a comprar dos veces para una sola modalidad (redundancia). **Tres nodos nuevos, justificados uno a uno:**

| Nodo | Por qué hace falta | Alternativa descartada |
|---|---|---|
| `d4_campanas` | Europa no tiene ningún nodo que habilite estudios de duración media. | Reutilizar `n_metodo_1` (−15 % del Cuaderno): mezcla dos funciones sin relación. |
| `d4_largo` | Norteamérica no tiene nodo de operaciones de 12 h; `n_exp_oc` está en Oceanía y retrasaría Largo ≥40 días. | Mover `n_exp_oc` a Norteamérica: cambia la distribución continental de D.3. |
| `d4_gran` | Cierra la cadena y justifica un coste T4. | Reutilizar `n_prosp_3`: es una especialización de prospección. |

## Qué hace cada investigación y qué NO hace

Las investigaciones habilitan una modalidad y pueden abaratarla (`n_logistica_1`, `n_exp_oc`); **no** conceden huecos ni colas (eso son instalaciones) ni modifican las tablas de recompensa.

## Efectos que las investigaciones NO tocan

Probabilidades de relicto, pistas de hexágono/bioma/horario, probabilidades efectivas de encuentro, rutas de Caravana.
