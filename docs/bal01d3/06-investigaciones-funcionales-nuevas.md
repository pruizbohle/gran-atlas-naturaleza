# 06 · Investigaciones funcionales nuevas

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Once nodos nuevos que cubren beneficios pedidos por el propietario y que no estaban en E.4 (Bloque B). Ninguno es requisito de acceso a un continente.

| Id | Nombre | Etapa de compra | Dependencias | Efecto exacto | Utilidad | Justificación |
|---|---|---|---|---|---|---|
| n_metodo_1 | Estudio comparado de campo | Europa | cuaderno_1 | −15 % del coste en libras de las etapas II y III del Cuaderno. | Reduce moderadamente una etapa del Cuaderno | Beneficio científico directo y frecuente; coordinar con E.5 |
| n_conducta_1 | Registro de conducta | Asia | etologia_1 | +25 % relativo a la probabilidad de registrar una observación de alimentación en encuentros manuales. | Mejora el registro conductual | Beneficio concreto sobre un requisito de etapa IV; VERIFICAR el parámetro actual |
| n_logistica_1 | Aprovisionamiento por mayor | Asia | astillero | −10 % del coste en libras de las expediciones en modo normal. | Reduce el gasto de una actividad muy frecuente | Complementa a `casco_1` (tiempo) con coste; no toca premios |
| n_herbario_1 | Herbario de campo | Asia | astillero | +1 tirada de material vegetal en las expediciones de modo botánica. | Mejor acceso a materiales | Da identidad a un modo ya existente de nivel 2 de Astillero |
| n_turnos_1 | Guardias nocturnas | África | prismaticos_2 | +15 % relativo a la probabilidad de encuentro en búsquedas manuales del turno nocturno. | Favorece un turno que hoy se juega poco | Prepara la modalidad nocturna de E.6 sin multiplicar relictos |
| n_paleo_cons | Conservación de campo | Asia | paleontologia_1 | Los fragmentos fósiles hallados antes de visitar Norteamérica se guardan en una reserva (hasta 20) y se entregan 1:1 en la primera excavación recogida. | Conserva materiales (Bloque I) | Da sentido a conservar los hallazgos reducidos antes de Norteamérica |
| n_series_1 | Series de observación | Norteamérica | censo_campo_2 | Los avistamientos de especies ya publicadas (etapa V) otorgan +25 % de conocimiento. | Mejora el tratamiento de observaciones repetidas | Da valor a las observaciones tras la publicación; VERIFICAR con E.5 el efecto sobre el conocimiento |
| n_dragado_1 | Draga de muestreo | Océanos profundos | exploracion_profunda_1 | −20 % de duración en operaciones de sondeo profundo. | Beneficio adecuado a la profundidad | Da identidad al tramo de profundos |
| n_hadal_1 | Cámara de presión | Fosas abisales | exploracion_abisal_1 | +1 tirada de muestra en los sondeos hadales. | Beneficio de condiciones extremas | Cierra el árbol con una mejora de uso y no solo un hito |
| n_isla_1 | Estudio de islas | Oceanía | oceania_1 | +1 tirada de material en las expediciones a las rutas del Pacífico. | Mejora el acceso a materiales de la etapa | Da a Oceanía una mejora propia; la etapa tenía solo cuatro nodos |
| n_hielo_1 | Provisiones polares | Polos | polos_1 | −15 % del coste en libras de las expediciones polares (`polar`, `antarctic`). | Reduce el coste del tramo más caro | Complementa `n_polo_equip` (tiempo) con coste; da a Polos una segunda mejora |


## Por qué estos nodos

- **Cuaderno y método**: `n_metodo_1` y `n_series_1`.
- **Observación y conducta**: `n_conducta_1`, `n_turnos_1`.
- **Logística y materiales**: `n_logistica_1`, `n_herbario_1`, `n_isla_1`, `n_hielo_1`.
- **Paleontología**: `n_paleo_cons` (preparación y conservación antes de Norteamérica).
- **Oceanografía**: `n_dragado_1`, `n_hadal_1`.

Se evitó un nodo por cada beneficio posible: Comercio, Museo y Cartografía ya tienen nodos sustituidos; las rutas de reconocimiento ya dependen de prestigio y no se les añade una puerta de investigación (Bloque E).
