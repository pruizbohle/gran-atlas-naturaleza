# 07 · Modalidades temporizadas

Propuesta; no se implementa. [C] código o tablas · [A] aritmética · [H] hipótesis · [P] propietario.

## 1. Por qué se descartan ×4 y ×12

BAL-01D propuso multiplicar por 4 y por 12 las actividades cortas. Con las duraciones reales (Costa 90 s … Balcanes 520 s; sondeos 600–1.000 s; excavaciones 180–720 s [C]) una expedición de 17 minutos ×12 dura ≈ 3 h 24 min y **no cubre una noche**; una actividad de 8 h tampoco puede ser «una corta por una constante» [A]. Se sustituyen por cinco modalidades con identidad propia.

## 2. Lo que ya existe [C]

| Banda | Ya existe |
|---|---|
| Breve (dentro de una sesión) | Expedición y excavación normales (90–1.000 s) |
| Intermedia (30–60 min) | Prospecciones: regional 1.200 s, geológica 2.400 s, especializada 5.400 s |
| Extendida (2–4 h) | Nada; la Caravana más corta dura 4 h |
| Nocturna (8 h) | Caravana de 8 h; tope de ausencia de 8 h en producción pasiva |
| Largo recorrido (12–24 h) | Caravana de 12 y 24 h |

Los modos de expedición (botánica, reconocimiento, oceanográfica, arqueológica, extraordinaria) cambian coste y duración en ×1,25 a ×2 y dependen del nivel de Astillero (2 a 5) [C]. Las tasas de coleccionables son {1 tirada, 0,4}, {2, 0,6} y {2, 0,5} en expediciones, y {1, 0,25}, {2, 0,35} y {3, 0,45} en excavaciones [C].

## 3. Qué falta

Faltan tres bandas: **Extendida**, **Nocturna** y **Largo recorrido** como **expediciones de campo** (la Caravana es comercio, no exploración). Las tres tienen que ser actividades propias y no versiones multiplicadas.

## 4. Definición de las cinco modalidades

| | Breve | Intermedia | Extendida | Nocturna | Largo recorrido |
|---|---|---|---|---|---|
| Duración | 1,5–9 min | 30–60 min | 2–4 h | 8 h | 12–24 h |
| Identidad | Expedición de sesión | Prospección o campaña local | Campaña de campo con campamento | Estudio de noche (guardia nocturna) | Travesía de larga distancia |
| Coste [H] | Actual | £400 y 250 de conocimiento (ya existe en especializada) | £900–£1.800; 2 provisiones | £2.400; 1 provisión y 1 instrumento | £4.000–£9.000; 3 provisiones y 1 objeto clave |
| Capacidad (ranuras) | Todas | 1 | 1 | 1 | 1 (usa una ranura de Caravana) |
| Tiradas | 1–2 | 2 | 3 | 4 (sesgadas a nocturnos) | 5 a 6 |
| Objetivo | Fragmento y botín | Material y pistas | Rareza: una especie de «Raro» | Especies de turno nocturno y relictos con turno favorable | Cartografía de la etapa siguiente, objetos clave |
| Recompensa | Neto actual | Neto ×1,0 | Neto ×1,1 y 1 ejemplar especial | Neto ×1,2; mayor tasa de relictos nocturnos [H] | Neto ×1,3; fragmentos dirigidos garantizando sólo la tirada, no el resultado |
| Requisitos | Ninguno | Instalación nivel 2 | Visita a Asia y nivel 3 | Visita a África y nivel 3 | Visita a Norteamérica y nivel 4 |
| Disponibilidad | Inicio | Inicio | Asia | África | Norteamérica |

Valores indicativos; **ninguno** se convierte en probabilidad ni coste efectivo.

## 5. Las identidades en detalle

- **Extendida.** Un campamento de 2–4 h con aparición de especies *Raras*. A diferencia de una sesión corta, el campamento requiere provisiones y ofrece una elección: qué hábitat vigilar. Puede combinarse con Equipamiento (el chaleco de naturalista reduce un 8 % la duración, ver doc. 10).
- **Nocturna.** Estudio de 8 h que solo se puede cerrar al terminar. Cubre una noche, produce especies de turno nocturno y se alinea con el «turno favorable» de los relictos [C: `relictsInField` exige habitat y turno]. No se multiplica por ninguna cifra: sus tiradas se calculan con su propia tabla.
- **Largo recorrido.** 12 y 24 h; usa una ranura de Caravana (la capacidad de ruta es 1/2/2/3/4 según nivel [C]) y compite con el comercio. Es el lugar natural de los objetos clave y los mapas de la siguiente etapa, no de los hallazgos de Campo.

## 6. Distribución por etapa y nivel de instalación

| Etapa | Modalidades disponibles | Nivel de instalación mínimo |
|---|---|---|
| Europa | Breve, Intermedia | 1 y 2 |
| Asia | + Extendida | 3 |
| África | + Nocturna | 3 |
| Norteamérica | + Largo recorrido (12 h) | 4 |
| Sudamérica y Oceanía | Largo recorrido de 24 h | 4 |
| Polos y Océanos | Modalidades con requisito de equipo (Abrigo polar; Equipo de sondeo) | 5 |

Con la propuesta D-24 (umbral de niveles ligado a hitos continentales) el nivel y la etapa se mueven juntos.

## 7. Producción pasiva frente a liquidación [C]

Reglas del motor que se mantienen:

| Tipo | Regla actual | Efecto en las modalidades largas |
|---|---|---|
| Producción pasiva (búsqueda automática) | Limitada a 8 h al reabrir | Se conserva el tope de 8 h como referencia vigente |
| Expedición y Caravana | Liquidan por reloj aunque pasen más de 8 h | La nocturna y el largo recorrido se liquidan por reloj sin tope |
| Excavación y prospección | Mantienen su reclamo y pagan una vez al volver, sin tope | Idéntico |

Por tanto el límite de 8 h **no** acota las modalidades; solo la producción pasiva. Una actividad nocturna de 8 h coincide con el tope de ausencia: el jugador la inicia por la noche y la liquida por la mañana.

## 8. Evitar interacciones indeseadas

- La modalidad Nocturna aumenta la tasa de relictos (turno favorable): no se le añade el bonus de ayudantes ni las 2 tiradas de Astillero nivel 5 [H].
- Los bonus de Equipamiento se aplican según el doc. 10 (qué operaciones incluyen y excluyen).

## 9. Cuestiones para BAL-01E

El coste de desarrollo de las tres bandas nuevas es nuevo (nueva tabla de actividades; ninguna es reutilización de un modo). Si el propietario no quiere ese desarrollo, la alternativa mínima es conservar Breve e Intermedia, y trasladar Extendida, Nocturna y Largo recorrido a la Caravana, ampliando sus rutas de 4/8/12/24 h con rutas de Campo. Decisión D-27.
