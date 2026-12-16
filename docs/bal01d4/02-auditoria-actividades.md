# 02 · Auditoría de actividades vigentes

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Método: lectura del código (`app.js`, `mec02`, `mec03`) y de las tablas del motor mediante el arnés de pruebas en modo lectura. Se **distingue lo implementado [C] de lo propuesto [H]**. No hay un único modelo temporal: hay tres.

| Modelo | Actividades | Liquidación | Cobro |
|---|---|---|---|
| A · automático por reloj | Expediciones, Caravana, Sondeo profundo | Al vencer, también tras >8 h | Ninguno |
| B · pendiente de cobro manual | Excavaciones, prospecciones documentales, prospecciones de colección | El jugador pulsa; idempotente por mapa de liquidados | Requerido |
| C · instantáneo | Fabricación, estudios del Taller | Al pulsar | — |

### Expediciones (19 rutas) — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | Astillero |
| Estado | Implementado [C] |
| Duracion | 90–1.000 s (×voyageTime, mínimo 30 s; −10 % desde Astillero III provisional) |
| Coste | £35–2.900 + 10–920 de conocimiento al zarpar |
| Requisitos | Astillero comprado, prestigio 0–340, mapa/cartografía/investigación según ruta |
| Capacidad | 2 históricas (+1 «Segundo destacamento») + bonus de nivel 0/1/1/2/2 |
| Modalidades | normal; botánica, reconocimiento, oceanográfica, arqueológica, extraordinaria (niveles II–V); ampliada (V) |
| Recompensas | Premio en libras, apuntes de conocimiento, muestra garantizada (reconocimiento), botín, fósil, material histórico, ámbar, pieza de mapa, indicio de relicto |
| Tiradas | 1 botín (35 %+equipo) + 1 fósil + 1 artefacto + 1 ámbar + tirada extra por Paleontología + cartografía fijada al zarpar |
| Probabilidades | Botín 35 % (+6 pp gorra, +3 pp mochila); cráneo 2,5 %, diente 20,5 %; artefacto 13/7/11 %; ámbar 3,5 % (coast, namib) o 1,4 % |
| Liquidacion | Automática por reloj en processVoyages (también tras >8 h); idempotente con voyageSettled |
| Reclamacion | Ninguna necesaria; finishVoyage existe como atajo manual |
| Offline | Liquida todo lo vencido sin tope de 8 h |
| Cancelacion | No existe |
| Equipo | Collar de concha +5 % libras; brújula +4 % conocimiento; gorra y mochila suben el botín |
| Evidencia | app.js:5113, 5131, 5190 |

### Caravana (4 rutas) — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | Caravana |
| Estado | Implementado [C] |
| Duracion | 4 / 8 / 12 / 24 h |
| Coste | £120 / 280 / 500 / 900 + 20 / 50 / 90 / 160 de conocimiento |
| Requisitos | Prestigio 0 / 10 / 53 / 125 |
| Capacidad | Rutas simultáneas 1 / 2 / 2 / 3 / 4 por nivel |
| Modalidades | Manifiesto de carga opcional (consume materiales) |
| Recompensas | Libras (180 / 420 / 750 / 1.350) y materiales fijos; manifiesto añade libras y conocimiento |
| Tiradas | Ninguna: premio determinista |
| Probabilidades | Ninguna |
| Liquidacion | Automática por reloj (settleTrade3300), una vez por id; recibos tradeReceipts |
| Reclamacion | Ninguna |
| Offline | Liquida todo lo vencido sin tope |
| Cancelacion | No existe |
| Equipo | Sin efecto conocido |
| Evidencia | app.js:7259, 7270 |

### Excavaciones (10 yacimientos) — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | Excavaciones |
| Estado | Implementado [C] |
| Duracion | 180–720 s |
| Coste | £55–850 + 15–260 de conocimiento |
| Requisitos | Región desbloqueada, investigación del yacimiento |
| Capacidad | 1 + «Excavaciones coordinadas» + bonus de nivel 0/1/1/2/2 |
| Modalidades | normal; profunda (III); especial (V) |
| Recompensas | Fragmentos (rango del yacimiento +1 con nivel), diente, huella, garra, cráneo |
| Tiradas | Rango de fragmentos + 4 tiradas independientes |
| Probabilidades | Huella +0,10 por preparación; garra +0,05; resto por yacimiento |
| Liquidacion | MANUAL: collectExcavation exige now ≥ endAt; excavationSettled impide duplicados |
| Reclamacion | Requerida (botón) |
| Offline | El trabajo queda pendiente; se cobra una vez sin tope al volver |
| Cancelacion | No existe |
| Equipo | Sin efecto conocido |
| Evidencia | app.js:3900–3960 |

### Prospecciones documentales (relictos) — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | Prospecciones |
| Estado | Implementado [C] |
| Duracion | 300–540 s (según continente) |
| Coste | £140–620 + 65–240 de conocimiento |
| Requisitos | Región desbloqueada; el relicto no está en el museo y tiene <3 indicios |
| Capacidad | 1 (2 con «Archivos de historia natural») + bonus de nivel |
| Modalidades | Una |
| Recompensas | 1–2 indicios del relicto; 20 % de una huella animal |
| Tiradas | 1 (huella) |
| Probabilidades | 20 % huella; indicios fijos |
| Liquidacion | MANUAL: collectRelictSurvey; relictSurveySettled |
| Reclamacion | Requerida |
| Offline | Pendiente hasta que el jugador cobre |
| Cancelacion | No existe |
| Equipo | Sin efecto conocido |
| Evidencia | app.js:4094–4125 |

### Prospecciones de colección (regional / geológica / especializada) — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | Prospecciones |
| Estado | Implementado [C] |
| Duracion | 1.200 / 2.400 / 5.400 s |
| Coste | £60+40 K / £120+80 K / £400+250 K |
| Requisitos | Prospecciones nivel 1 / 2 / 4; región |
| Capacidad | Comparte hueco con las documentales (suma en el panel) |
| Modalidades | 3 tipos |
| Recompensas | Coleccionables por familia, conocimiento 45–90 |
| Tiradas | 2 / 2 / 3 |
| Probabilidades | 0,70 / 0,65 / 0,70 por tirada |
| Liquidacion | MANUAL: collectProspection; prospections.settled |
| Reclamacion | Requerida |
| Offline | Pendiente hasta cobrar |
| Cancelacion | No existe |
| Equipo | Sin efecto conocido |
| Evidencia | app.js:9162–9200; mec03-collect.js:34 |

### Sondeo profundo — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | (Campo) |
| Estado | Implementado [C] |
| Duracion | 60 / 180 / 300 s |
| Coste | £10 + 2 K / £30 + 5 K / £60 + 10 K |
| Requisitos | Según método |
| Capacidad | Lista propia |
| Modalidades | Sondeo, muestreo, extraordinario |
| Recompensas | Hallazgos del método |
| Tiradas | Según método |
| Probabilidades | — |
| Liquidacion | Automática (processDeep3330) |
| Reclamacion | Ninguna |
| Offline | Liquida por reloj |
| Cancelacion | No existe |
| Equipo | — |
| Evidencia | app.js:7504–7505 |

### Taller · fabricación — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | Taller |
| Estado | Implementado [C] |
| Duracion | Instantánea |
| Coste | Materiales de la receta |
| Requisitos | Nivel de receta |
| Capacidad | Sin hueco |
| Modalidades | Lotes 1/5/10 según nivel (E.4) |
| Recompensas | Un objeto |
| Tiradas | 0 |
| Probabilidades | — |
| Liquidacion | Inmediata |
| Reclamacion | Ninguna |
| Offline | No aplica |
| Cancelacion | No aplica |
| Equipo | Crea el equipo |
| Evidencia | app.js:4964 |

### Taller · estudios científicos — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | Taller |
| Estado | Implementado [C] |
| Duracion | Instantánea |
| Coste | Materiales (p. ej. herbario: 3 flores + 1 pergamino) |
| Requisitos | Materiales |
| Capacidad | Sin hueco |
| Modalidades | Lotes 1/5/10/25 según nivel |
| Recompensas | Libras y conocimiento fijos |
| Tiradas | 0 |
| Probabilidades | — |
| Liquidacion | Inmediata |
| Reclamacion | Ninguna |
| Offline | No aplica |
| Cancelacion | No aplica |
| Equipo | — |
| Evidencia | app.js:4938 |

### Búsqueda automática (ayudantes) — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | Sociedad |
| Estado | Implementado [C] |
| Duracion | Intervalo 0,5–3 s |
| Coste | Salario de ayudantes |
| Requisitos | Ayudantes, método |
| Capacidad | Tope de ayudantes 2–10 |
| Modalidades | Una |
| Recompensas | Avistamientos, conocimiento, fósiles (0,15 %/0,035 %/0,0015 %) |
| Tiradas | Una por intervalo |
| Probabilidades | Ver E.5 fosiles.md |
| Liquidacion | Continua; offline capada |
| Reclamacion | Ninguna |
| Offline | Tope MAX_OFFLINE_MS = 8 h (app.js:4, 5842, 5862, 5932) |
| Cancelacion | No aplica |
| Equipo | Ver compatibilidad |
| Evidencia | app.js:5849–5932 |

### Museo (ingreso por exhibición) — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | Museo |
| Estado | Implementado [C] |
| Duracion | Continuo |
| Coste | Montaje |
| Requisitos | Nivel de museo |
| Capacidad | 3–25 plazas de animales y 4–20 de gabinete |
| Modalidades | — |
| Recompensas | Libras por exhibición |
| Tiradas | 0 |
| Probabilidades | — |
| Liquidacion | Continua |
| Reclamacion | Ninguna |
| Offline | Tope de 8 h (app.js:9896) |
| Cancelacion | No aplica |
| Equipo | — |
| Evidencia | app.js:9896 |

### Contratos (MEC-08) — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | Sociedad |
| Estado | Implementado [C] |
| Duracion | Por periodo |
| Coste | — |
| Requisitos | Oferta |
| Capacidad | Lista limitada |
| Modalidades | — |
| Recompensas | Libras, conocimiento, materiales |
| Tiradas | 0 |
| Probabilidades | — |
| Liquidacion | Al completar; cobro por el jugador |
| Reclamacion | Requerida (cobrar) |
| Offline | Caduca por periodo |
| Cancelacion | Abandonar sin penalización [C] (único precedente) |
| Equipo | — |
| Evidencia | app.js:10622 |

### Misiones científicas — Implementado [C]

| Campo | Valor |
|---|---|
| Instalacion | — |
| Estado | Implementado [C] |
| Duracion | Sin duración (una vez) |
| Coste | — |
| Requisitos | Contadores |
| Capacidad | — |
| Modalidades | — |
| Recompensas | Libras y conocimiento (p. ej. censo_50: £250, 150 K) |
| Tiradas | 0 |
| Probabilidades | — |
| Liquidacion | Al cumplir |
| Reclamacion | — |
| Offline | No aplica |
| Cancelacion | No aplica |
| Equipo | — |
| Evidencia | g.SCIENTIFIC_MISSIONS |

### Modalidades Intermedia, Extendida, Nocturna, Largo recorrido, Gran — PROPUESTO [H] — no existe en el motor

| Campo | Valor |
|---|---|
| Instalacion | Astillero |
| Estado | PROPUESTO [H] — no existe en el motor |
| Duracion | Ver 07 |
| Coste | Ver 08 |
| Requisitos | Investigación habilitante |
| Capacidad | Ocupa un hueco del Astillero |
| Modalidades | Ver 03 |
| Recompensas | Ver 09 |
| Tiradas | Ver 09 |
| Probabilidades | Ver 09 |
| Liquidacion | Automática (propuesta) |
| Reclamacion | Ninguna |
| Offline | Liquida por reloj |
| Cancelacion | Propuesta en 15 |
| Equipo | Ver 17 |
| Evidencia | BAL-01D.2 doc 07 (sustituido) |

## Rutas de expedición (19) [C]

| Ruta | Segundos | Coste £ | Premio £ | Prestigio | Coste conocimiento |
|---|---|---|---|---|---|
| coast | 90 | 35 | 65 | 0 | 10 |
| north | 180 | 90 | 150 | 1 | 35 |
| alps | 300 | 180 | 260 | 2 | 75 |
| carpathians | 420 | 260 | 380 | 4 | 110 |
| balkans | 520 | 340 | 500 | 6 | 150 |
| ethiopia_survey | 600 | 950 | 1400 | 92 | 380 |
| namib_survey | 720 | 1250 | 1750 | 95 | 460 |
| atlantic_survey | 720 | 1700 | 2050 | 116 | 650 |
| mesoamerica_survey | 780 | 1500 | 1900 | 130 | 560 |
| asia_survey | 780 | 1300 | 1700 | 100 | 520 |
| andes_survey | 840 | 1900 | 2300 | 190 | 640 |
| pacific_survey | 900 | 2300 | 2800 | 240 | 760 |
| polar_survey | 960 | 2800 | 3300 | 285 | 900 |
| himalaya_survey | 840 | 1600 | 1950 | 120 | 560 |
| malay_survey | 900 | 1800 | 2100 | 150 | 600 |
| amazon_survey | 840 | 1850 | 2250 | 185 | 620 |
| nz_survey | 900 | 2200 | 2700 | 235 | 740 |
| antarctic_survey | 1000 | 2900 | 3400 | 290 | 920 |
| indian_ocean_survey | 960 | 2600 | 3100 | 340 | 820 |

Duraciones efectivas: `max(30, round(segundos × voyageTime))`. Las 19 rutas están entre 1,5 y 16,7 min: **todas son «breves»** en el sentido del encargo (2–15 min con tolerancia en los extremos).

## Hallazgos de la auditoría

1. **Asimetría de reclamación** [C]: tres actividades liquidan solas y tres exigen botón. Las liquidaciones manuales ya son idempotentes (`excavationSettled`, `relictSurveySettled`, `prospections.settled`), lo que facilita pasar a automáticas.
2. **Sin cancelación** [C] salvo el abandono de contratos, que no tiene penalización: precedente para el diseño.
3. **Sin colas** [C]. Con viajes de minutos y ausencias de horas, E.5 observa hueco ocioso elevado: la duración es el recurso a ajustar, no la capacidad.
4. **Límite offline** [C]: `MAX_OFFLINE_MS = 8 h` actúa en seis puntos (búsquedas automáticas, tasa por ayudantes y del Museo) y **no** limita las actividades temporizadas.
5. **Cartografía** [C]: la tirada se fija al zarpar (`job.cartography`); no se recalcula en la liquidación.
6. **Pistas de relicto** [C]: solo las expediciones breves (`creditRelictVoyageClue`); no se extienden a las modalidades nuevas.
7. **Equipo** [C]: collar +5 % libras, brújula +4 % conocimiento, gorra y mochila suben la probabilidad de botín.
