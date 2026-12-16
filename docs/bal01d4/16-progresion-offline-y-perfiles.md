# 16 · Progresión offline y perfiles

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Tres relojes separados (D4-12)

| Reloj | Qué mide | Límite |
|---|---|---|
| Producción pasiva | Búsquedas automáticas de ayudantes y, aparte, ingresos del Museo | Límite offline (8/10/12 h para búsquedas) |
| Actividades programadas | Marcas absolutas de inicio y fin; costes comprometidos | **Ninguno**: una Gran de 24 h termina con límite pasivo de 8 h |
| Colas | Se encadenan sobre el reloj de actividades | Ninguno |

El límite pasivo **nunca detiene** una actividad ya pagada.

## Niveles del límite

| Nivel | Horas | Desbloqueo | Continente |
|---|---|---|---|
| Inicial | 8 | Módulo base | — |
| Intermedia | 10 | `n_auxiliar_1` · Auxiliares regionales (organización de ayudantes) | Asia ~día 8 |
| Avanzada | 12 | `n_auxiliar_3` · Naturalistas de la frontera (administración avanzada) | Norteamérica ~día 55 |

Alternativas evaluadas: logística científica (`n_logistica_1`) ya habilita Extendida; añadirle el límite acumularía tres efectos en un nodo. Coordinación de expediciones y administración avanzada se cubren con los dos nodos de ayudantes sin ampliar el catálogo. El límite se **deriva de las compras** (no se guarda suelto) y respeta exportar/importar (AT-39/40).

## Qué limita exactamente

Seis puntos del motor usan `MAX_OFFLINE_MS` [C]: `app.js:4`, `5842`, `5862`, `5932`, `9896`, `10126`.

**Propuesta [H][S] para no deshacer las reducciones económicas de Codex**: el límite ampliado se aplica **solo a las búsquedas automáticas** (avistamientos y fósiles); **los ingresos del Museo y de artefactos conservan 8 h**, porque E.5 muestra ingresos de museo excesivos y el controlador mantiene el límite de 8 h. El conocimiento procedente de las búsquedas queda sujeto a los rendimientos decrecientes por especie (doc 10).

## Producción pasiva acreditada según la ausencia [A]

| Ausencia (h) | Acreditado con 8 h | Con 10 h | Con 12 h | Perdido con 8 h (%) | Perdido con 12 h (%) |
|---|---|---|---|---|---|
| 8 | 8 | 8 | 8 | 0 | 0 |
| 10 | 8 | 10 | 10 | 20 | 0 |
| 12 | 8 | 10 | 12 | 33 | 0 |
| 24 | 8 | 10 | 12 | 67 | 50 |
| 72 | 8 | 10 | 12 | 89 | 83 |

Una noche completa (8 h) no pierde nada con ningún límite. Una jornada laboral (10 h) pierde un 20 % con 8 h y nada con 10 h. Ausencias de uno o varios días siempre pierden el exceso: el límite protege de la acumulación sin fin, que es lo buscado.

## Actividades completadas durante la ausencia [A]

Tiempos desde t = 0 con todas las actividades programadas al cerrar (huecos + cola):

| Ausencia (h) | Modalidad | Astillero III (3 huecos + 1 cola) | Astillero V (4 huecos + 3 cola) |
|---|---|---|---|
| 8 | Nocturna 8 h | 3 | 4 |
| 8 | Largo 12 h | 0 | 0 |
| 8 | Gran 24 h | 0 | 0 |
| 10 | Nocturna 8 h | 3 | 4 |
| 10 | Largo 12 h | 0 | 0 |
| 10 | Gran 24 h | 0 | 0 |
| 12 | Nocturna 8 h | 3 | 4 |
| 12 | Largo 12 h | 3 | 4 |
| 12 | Gran 24 h | 0 | 0 |
| 24 | Nocturna 8 h | 4 | 7 |
| 24 | Largo 12 h | 4 | 7 |
| 24 | Gran 24 h | 3 | 4 |
| 72 | Nocturna 8 h | 4 | 7 |
| 72 | Largo 12 h | 4 | 7 |
| 72 | Gran 24 h | 4 | 7 |

Con 72 h, **todo lo programado queda liquidado** (4 en el Astillero III, 7 en el V) con cualquiera de las tres modalidades; con 24 h, una Gran solo liquida los huecos (4 de 7 en el V; la cola acaba a las 48 h). El jugador que se ausenta mucho ve **todo lo comprometido liquidado**, pero no obtiene más actividades de las que programó.

## Interacciones evaluadas

| Elemento | Interacción |
|---|---|
| Ayudantes | El límite amplía el tiempo de búsqueda automática; no el tope de ayudantes |
| Intervalos (3/2,5/1,5/1/0,75/0,5 s) | Con intervalos cortos el tope de 100 por especie y hora se satura rápido; ampliar el límite añade poco al conocimiento por especie |
| Avistamientos | Más horas = más avistamientos; no se multiplican fósiles por ayudante |
| Rendimientos decrecientes | `k = k₀/(1 + c/100)`: el límite ampliado no regala conocimiento |
| Museo | Conserva 8 h |
| Instalaciones | Más huecos dan sentido a cola + límite largo |
| Colas | Independientes del límite pasivo |

## Perfiles [A][H]

Operaciones diarias por perfil en la etapa de África (cuatro modalidades disponibles):

| Perfil | Sesiones | Ops/día | Neto breves £ | Neto largas £ | Neto total £ | Huecos-hora | Seg. interacción | Neto/min interacción | % largas | % del intensivo |
|---|---|---|---|---|---|---|---|---|---|---|
| Casual (1,5 sesiones) | 1.5 | 3.5 | 320 | 341 | 661 | 6.2 | 102 | 389 | 52 | 20 |
| Regular (3,5 sesiones) | 3.5 | 9.3 | 960 | 639 | 1599 | 11.4 | 265 | 362 | 40 | 48 |
| Intensivo (6 sesiones) | 6 | 20 | 2240 | 1073 | 3313 | 18.3 | 552 | 360 | 32 | 100 |
| Completista | 5 | 12.5 | 1280 | 878 | 2158 | 15.2 | 360 | 360 | 41 | 65 |
| Fauna | 4 | 7.5 | 640 | 586 | 1226 | 11.6 | 228 | 323 | 48 | 37 |
| Museo | 3.5 | 6.5 | 640 | 512 | 1152 | 8.3 | 198 | 349 | 44 | 35 |

Lectura:

- El **intensivo** obtiene más valor absoluto (3.313 £/día) por más sesiones y más breves: ventaja legítima.
- El **casual** consigue el 20 % del neto del intensivo con el 25 % de sus sesiones; **por sesión** retiene ≈ 80 %, y es el perfil con mayor valor por minuto de interacción (389) porque la mitad de su valor viene de modalidades largas que no exigen presencia. No pierde ninguna oportunidad: toda modalidad desbloqueada está a su alcance.
- **Fauna** y **Museo** se apoyan en objetivos (Fauna local, Censo nocturno; Abastecimiento y Geológica) que no dependen de las breves.
- **Completista**: la variedad de objetivos (12) amplía la colección sin exigir más sesiones.
- Ningún perfil necesita un horario real: las operaciones largas se pueden lanzar a cualquier hora; la Nocturna solo es «de noche» por su duración.

Los neto diarios usan el neto de la breve de referencia (Balkans £160) y los netos medios de cada modalidad del doc 09; son aritmética, no simulación [S].
