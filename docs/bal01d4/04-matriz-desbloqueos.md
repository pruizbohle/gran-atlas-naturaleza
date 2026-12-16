# 04 · Matriz de desbloqueos

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Reglas [P]:

1. **Visitar un continente habilita la investigación; comprar la investigación habilita la modalidad.** Visitar no concede la modalidad.
2. **Ninguna modalidad exige un nivel de instalación.** La instalación solo da capacidad, huecos, colas, comodidad y eficiencia física; la investigación da técnicas, métodos, modalidades y especializaciones. No se duplican.
3. El módulo base (Breve) está disponible desde el inicio.
4. Una vez comprada, la modalidad es **permanente**: volver a continentes anteriores no la pierde (AT-32).

| Modalidad | Investigación | Nombre | Continente de referencia | Comprar habilita | Nivel de instalación |
|---|---|---|---|---|---|
| Salida breve | `(módulo base)` | Sin investigación: disponible desde el inicio | Islas Británicas | — | Ninguno |
| Estudio local | `d4_campanas` | Campañas regionales | Europa | Sí | Ninguno |
| Campaña extendida | `n_logistica_1` | Aprovisionamiento por mayor (reutilizado como «Logística de campo») | Asia | Sí | Ninguno |
| Expedición nocturna | `n_turnos_1` | Guardias nocturnas (reutilizado como «Métodos de observación nocturna») | África | Sí | Ninguno |
| Travesía de largo recorrido | `d4_largo` | Travesías de largo recorrido | Norteamérica | Sí | Ninguno |
| Gran expedición científica | `d4_gran` | Grandes expediciones científicas | Sudamérica | Sí | Ninguno |

## Cadena de dependencias

`astillero` → `d4_campanas` (Europa) → `n_logistica_1` (Asia, Extendida) → `d4_largo` (Norteamérica) → `d4_gran` (Sudamérica).
`prismaticos_2` → `n_turnos_1` (África, Nocturna): rama independiente de la cadena de duración.
`oceania_1` → `n_exp_oc` (Oceanía): abarata Nocturna, Largo y Gran; no habilita nada.

## Tiempo estimado de acceso [E]

Referencias de E.5 (primera visita efectiva): Asia ~día 8, África ~día 26, Norteamérica ~día 55 (mediana de 7/7/3 partidas; 30 semillas pendientes). Con la cadena anterior: Intermedia desde Europa (días iniciales), Extendida ~día 8–10, Nocturna ~día 26–30, Largo ~día 55–60, Gran después de Sudamérica. Un jugador casual puede acceder más tarde; ninguna modalidad se pierde.

## Combinaciones bloqueadas (rechazos)

Programar una modalidad sin su investigación, con la investigación pero sin el continente del objetivo visitado, con la cola llena o sin reserva suficiente. Ninguna se reintenta ni se cobra parcialmente (docs 14–15, AT-03/04).
