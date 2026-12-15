# 04 · Curva de progresión deseada

**Estatus: hipótesis de diseño [H].** Ninguna cifra de este documento procede del motor. Todas son objetivos que BAL-01A/B deben contrastar mediante simulación, y deben leerse como rangos orientativos para el **jugador regular** (3–4 sesiones al día, ver [06](06-perfiles-jugador.md)). La relación entre duración de la progresión principal y del completismo es una decisión **[P]**.

## 1. Principios de la curva

1. **Descubrimiento frecuente al inicio, cadencia decreciente después.** En la primera hora conviene un hito reconocible cada pocos minutos; en el tercer mes, uno cada pocos días; después, hitos de mayor tamaño y menor frecuencia.
2. **Siempre un objetivo visible a menos de una sesión.** El jugador nunca debería necesitar más de una sesión para ver cumplido un objetivo corto, aunque su objetivo grande esté lejos.
3. **Varias metas en paralelo con relojes distintos.** Cada sesión debe poder avanzar al menos tres frentes: una meta inmediata (especie o pieza), una de sesión (investigación o fabricación) y una de largo plazo (región, colección, instalación).
4. **El progreso nunca castiga la ausencia.** La progresión offline cubre al menos una noche (ver §6 y [09](09-observaciones-especificas.md)); los eventos y encargos deben poder reclamarse al regresar.
5. **El final de la progresión principal no es el final del juego.** Debe quedar un segundo horizonte voluntario, con metas propias y no solo contadores.

## 2. Fases propuestas [H]

| Fase | Horizonte | Rol | Sensación objetivo |
|---|---|---|---|
| Iniciación | 0–1 día | Enseñar el bucle y dar victorias rápidas | «Entiendo qué hago y avanzo ya» |
| Expansión | Días 2–14 | Abrir sistemas y regiones; primeras decisiones de verdad | «Cada día se abre algo nuevo» |
| Consolidación | Semanas 3–8 | Profundizar y especializarse | «Elijo mi camino» |
| Maestría | Meses 3–6 | Cerrar la progresión principal | «Estoy llegando a lo más alto» |
| Cola larga | Meses 6–18+ | Completismo y piezas extraordinarias | «Todavía hay cosas especiales por conseguir» |

## 3. Progresión principal frente a completismo

### Progresión principal

Definición propuesta: **alcanzar el rango 20 (Gran Naturalista)**. Es la única meta institucional explícita y el propio texto del rango declara que no exige completar todo el contenido [C] `mec04-society.js:111`.

Contenido que exige como máximo, según la tabla de rangos [C]:

| Dimensión | Máximo exigido por rangos | Total del juego | Cobertura |
|---|---|---|---|
| Especies | 500 | 1.000 | 50 % |
| Regiones | 75 | 125 | 60 % |
| Investigaciones | 36 | 57 | 63 % |
| Coleccionables | 200 | 431 | 46 % |
| Colecciones completas | 6 | 32 | 19 % |
| Legendarios / relictos | 0 / 0 | 30 / 20 | 0 % |
| Montajes paleontológicos | 0 | 30 | 0 % |
| Instalaciones de Campamento | no exigidas directamente (niveles 4–5 ligados a rango 5 y 9) | 5 × 5 niveles | — |

**Lectura [C]+[H]:** los 30 montajes, los 30 legendarios y los 20 relictos son contenido plenamente opcional respecto del rango 20. Esto es coherente con una meta de completismo, pero implica que los jugadores que maximicen el rango dejarán sin tocar buena parte de los sistemas más vistosos. Decisión **[P]**: mantener esa separación o vincular algún hito a rangos medios.

Duración propuesta para el jugador regular: **5–6 meses** (rango 20 en torno al mes 6; ventana plausible 5–7).

### Completismo

Definición propuesta: **todas las especies (1.000), regiones (125), coleccionables (431 en 32 colecciones), montajes (30), legendarios (30), relictos (20), investigaciones (57), niveles del Campamento (25), rangos (20) y logros.**

Duración propuesta: **12–18 meses o más** para el jugador regular, con piezas «extraordinarias» deliberadamente en la cola. Un completismo a los 4–5 meses sería señal de que el contenido se consume demasiado rápido; uno a los 24+ meses solo es tolerable si cada pieza de cola tiene mecanismo de progreso (ver [09](09-observaciones-especificas.md)). **[P]**.

## 4. Ritmo objetivo de desbloqueos [H]

| Periodo | Hito reconocible (región, instalación, rango, investigación importante, montaje) |
|---|---|
| Primeros 5 minutos | 1 cada 1–2 min (primera especie, primer conocimiento, primera mejora) |
| Primera sesión | 1 cada 3–5 min |
| Día 1 | 1 por sesión como mínimo |
| Semana 1 | 1–2 al día |
| Semanas 2–4 | ~1 al día |
| Meses 2–3 | 3–5 por semana |
| Meses 4–6 | 2–3 por semana |
| Mes 7 en adelante | 1–2 por semana, con un hito grande al mes |

La función de estos objetivos es servir de referencia para I-02 e I-03 ([08](08-indicadores.md)).

## 5. Distribución del esfuerzo entre sistemas [H]

Proporción propuesta del tiempo activo del jugador regular. Sirve para I-09.

| Fase | Campo/Cuaderno | Investigación/Sociedad | Campamento/Taller | Expediciones/Comercio | Museo/Colecciones/Paleo |
|---|---|---|---|---|---|
| Iniciación | 60 % | 25 % | 10 % | 0 % | 5 % |
| Expansión | 40 % | 20 % | 15 % | 15 % | 10 % |
| Consolidación | 25 % | 15 % | 20 % | 20 % | 20 % |
| Maestría | 15 % | 15 % | 20 % | 20 % | 30 % |
| Cola larga | 15 % | 5 % | 10 % | 25 % | 45 % |

Si el simulador muestra una distribución muy alejada (p. ej. más del 60 % del tiempo en un solo módulo en el mes 3), es señal de que ese módulo domina el juego.

## 6. Ausencia y offline [H]

- El jugador de referencia puede dejar el juego entre 4 y 8 horas seguidas (noche o jornada laboral).
- El tope actual de 8 horas [C] `app.js:4` cubre una noche corta o una jornada, pero no una noche larga más una mañana. **[S]** medir la pérdida típica.
- Lo importante no es solo el tope, sino qué se pierde: ingresos pasivos y búsquedas automáticas se limitan por el tope [C]; las actividades con ranura (duran minutos) parecen terminar y esperar a ser reclamadas, de modo que el tope no las limitaría. Esta lectura es **[S]**: el código valida también que ningún trabajo supere las 8 h (`app.js:5842`), y no se verificó el comportamiento de reclamo con el motor.

## 7. Qué debe contrastar Codex

1. Para cada horizonte, rango de especies, regiones, investigaciones, rango y coleccionables que alcanza un perfil regular simulado.
2. Si el rango 20 se alcanza en 5–7 meses con ese perfil.
3. Si el completismo se alcanza dentro de 12–18 meses, o se distancia mucho de ese rango, por qué sistema (probable cuello: cráneos de montajes, legendarios, relictos).
4. Qué dimensión es limitante en cada tramo (especies, prestigio, coleccionables, monografías, ingreso).
5. Si el ritmo de hitos propuesto en §4 se cumple.
