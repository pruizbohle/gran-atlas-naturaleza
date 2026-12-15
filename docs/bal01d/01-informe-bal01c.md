# 01 · Informe de BAL-01C · Interpretación

Etiquetas: [C] código/tablas de Codex · [A] aritmética sobre parámetros · [E] simulación preliminar · [H] hipótesis · [P] propietario. Ver [00-indice](00-indice.md).

## 1. Resumen

Las observaciones del propietario y la evidencia de Codex apuntan a un mismo diagnóstico: **el juego abre casi todos sus sistemas y casi toda su potencia incremental dentro de Europa, y la geografía solo se usa como una fila de compuertas de mapa**. Hoy 18 de 28 acciones cuentan como disponibles desde Europa o antes [C]; 47 de 57 investigaciones no exigen ninguna acreditación continental posterior [C]; y el Cuadrante transatlántico se puede fabricar sin haber pasado por África [C]. Eso explica por qué el propietario percibe «demasiadas mecánicas al principio» y por qué un continente no se siente como una ampliación.

La evidencia de simulación es **una sola semilla** para la semana 1 y una cohorte de 30 partidas solo para el día 1. Sirve para reproducir y entender el caso observado, no para estimar tasas. Se usa aquí con ese límite.

## 2. Observaciones del propietario

| Observación | Qué dice la evidencia | Clasificación |
|---|---|---|
| Demasiadas mecánicas al principio | La matriz de desbloqueos de Codex sitúa 3 acciones en Británicas, 15 en Europa y 9 «por verificar»; la partida nueva ya tiene 2 expediciones, 1 excavación, 1 prospección y Museo de 3 piezas [C] | Problema confirmado |
| Casi todas las investigaciones en Europa | 47 de 57 sin acreditación posterior, con coste total £16.755 y 11.095 de conocimiento [C][A]. Codex advierte que no certifica que los materiales y requisitos efectivos se reúnan allí | Riesgo respaldado por evidencia preliminar |
| Dificultad para obtener fragmentos de Asia | Asia exige 10 partes y su probabilidad por tirada de botín va de 1,04 % (Costa) a 6,82 % (Norte) [C]. Se desconoce el número de tiradas por expedición | Hipótesis pendiente (cuantía) |
| Fragmentos africanos demasiado pronto | En Balcanes África pesa 5,68 % y Asia 2,36 %; en Cárpatos 3,04 % y 3,55 % [C] | Problema confirmado en Balcanes |
| Cuadrante antes de África | La receta (3 latón, 2 lentes, 2 fragmentos de mapa, 1 pergamino) no tiene compuerta africana; coste mínimo de materiales £965 más 2 fragmentos genéricos [C][A] | Problema confirmado |
| Continentes como fuente de mecánicas | Es una decisión de diseño; no hay evidencia a favor o en contra todavía | Decisión de diseño |
| Astillero temprano | `astillero` cuesta £150/90 y depende solo de `capacitacion_1` [C] | Decisión de diseño (se preserva) |
| Más investigaciones y menor impacto individual | Hoy el efecto medio de las investigaciones tempranas es grande (p. ej. +25 % conocimiento) [C] | Decisión de diseño (se propone ~104) |

## 3. Evidencia cuantitativa

### Semilla regular original, semana 1 [E]

| Dato | Valor |
|---|---|
| Avistamientos | 135.067, 99,7 % automáticos |
| Conocimiento | 786.904 |
| Investigaciones | 32 |
| Regiones / rango | 1 / 1 |
| Especies identificadas / monografías | 1 / 0 |
| Ingresos de la semana | £4.625 en subvenciones, £495 en descubrimientos, £260 en expediciones; saldo final £65 |

Codex documenta que el máximo de ayudantes fue 10 y que el multiplicador de conocimiento fue 1,25 en ese caso.

### Lectura

1. **El conocimiento no es el cuello de botella; las libras sí.** Una monografía exige 16.600 de conocimiento y £1.660 en total (cinco etapas) [A]. Los 786.904 del caso alcanzarían para unas 47 monografías, pero £4.625 de ingresos semanales cubren menos de 3 [A]. Con libras escasas y conocimiento abundante, el progreso institucional se detiene aunque haya mucha actividad [E].
2. **La investigación completa no absorbe el conocimiento.** Las 57 investigaciones suman 42.845 de conocimiento y los 25 niveles del Campamento 87.500 [A]: 130.345 en total, el 17 % de lo producido en una semana en este caso [E].
3. **El primer ascenso es caro.** Rango 2 exige prestigio 5 [C]; la fuente ordinaria es +1 por monografía [C]; cinco monografías cuestan £8.300 [A], frente a un saldo mediano de £680 al cierre del día 1 [E].
4. **Las políticas alternativas mejoran la identificación pero no el territorio** (equilibrada: 12 identificadas, 7 investigaciones; geográfica: 6 y 17) [E]. Ninguna alcanzó Asia ni un fragmento asiático en los cortes analizados; es un hito censurado en una semilla, no una tasa [E].
5. **Lo que el simulador no puede concluir:** probabilidad total de obtener un mapa por expedición (faltan recuentos de tiradas por modalidad), sensibilidad de cada multiplicador, premios de eventos y ritmo a más de 7 días [C: Codex].

## 4. Prestigio: todas las fuentes existentes

El enunciado pide revisar las fuentes antes de proponer otras. Lo que el código contiene (`app.js:2984`, `3290`, `10217`; `mec07-natural-records.js:44`):

| Fuente | Prestigio | Condición | Observación |
|---|---|---|---|
| Publicar monografía | +1 y £90 | Etapa 5 de la especie | Cuesta £1.660 y 16.600 de conocimiento; neto −£1.570 [A] |
| Compilar Atlas general | +1 | ≥ 20 monografías y 500 de conocimiento | La función no limita repeticiones [C]. No se verificó si la interfaz las limita **[H]** |
| Hito de registros naturales | +2 | 25 hitos, una vez por hito | Provisional [C] |
| Conducta de registros | +1 | Primera observación por conducta | Provisional [C] |

Sin otras fuentes en el código leído. **[H]** Si «Compilar Atlas» es repetible sin tope, el conocimiento abundante puede convertirse en prestigio a razón de 500:1 una vez superadas las 20 monografías, y ese camino evita la identificación. Codex debe comprobarlo antes de calibrar (doc. 23, H-B03).

Consecuencia de diseño: el rango 20 pide prestigio 500 y 300 monografías, y Fosas abisales pide 475 [C]. Con 25 hitos de registros (+50), el resto debe venir de monografías, Atlas y conductas **[A]**. Los continentes se abren por prestigio, de modo que el ritmo de prestigio **es** el ritmo geográfico. Las propuestas de los documentos 11 y 12 parten de eso.

## 5. Qué se concluye y qué no

Se concluye, con evidencia de código y tablas: la estructura geográfica está sin explotar, el Cuadrante carece de compuerta, Asia es más difícil que África en algunas rutas y el primer ascenso es costoso. No se concluye, por falta de datos: cuánto tardaría un jugador en cada hito, cuál es la tasa de bloqueo en Asia, ni el crecimiento a más de 7 días. Cada propuesta indica su estado de evidencia y se vincula a una hipótesis de Codex.
