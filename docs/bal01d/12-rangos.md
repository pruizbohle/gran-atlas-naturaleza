# 12 · Propuesta de los veinte rangos (BAL-01D-ECO · E3)

Conceptual. Requisitos, recompensas y desbloqueos actuales [C] de `inventario-motor.json` (tabla `ranks`). Todos los rangos están marcados `provisional` en el motor [C]. Los tipos de requisito disponibles son prestigio, especies, investigaciones, ingresos, coleccionables, monografías, regiones, expediciones y colecciones [C]; **no se propone ningún tipo nuevo**.

## 1. Relación con continentes

El prestigio de entrada de cada continente [C] y el prestigio de cada rango son casi paralelos, lo que se conserva:

| Continente | Prestigio de entrada [C] | Rango más cercano [C] |
|---|---|---|
| Asia | 10 | 3 (12) |
| África | 53 | 5 (45) / 6 (70) |
| Norteamérica | 125 | 8 (135) |
| Sudamérica | 182 | 9 (175) |
| Oceanía | 233 | 10 (215) / 11 (255) |
| Polos | 282 | 12 (295) |
| Océanos | 332 | 13 (335) |
| Océanos profundos | 429 | 15 (410) / 16 (440) |
| Fosas abisales | 475 | 17 (465) / 18 (480) |

## 2. Rangos 1 a 12 (cambios mínimos)

Se propone **mantener** prestigio, recompensas y desbloqueos actuales. El único cambio es el número de investigaciones exigidas, que se reescala porque el catálogo pasa de 57 a 104 nodos (×1,82):

| Rango | Nombre [C] | Investigaciones actuales | Propuestas |
|---|---|---|---|
| 3 | Aspirante | 3 | 5 |
| 7 | Socio auxiliar | 12 | 22 |
| 10 | Socio titular | 20 | 36 |

El primer ascenso (rango 2) cambia por el coste de las monografías (doc. 11), no por el requisito.

## 3. Rangos 13 a 20

Hoy estos rangos **no desbloquean casi nada** salvo el 14 (patronazgo y maravillas del Museo) [C]. La propuesta añade un beneficio claro por rango sin exigir el catálogo completo: ningún rango pide más del 64 % de las investigaciones del catálogo propuesto, y el 20 no pide investigaciones.

| Rango | Requisitos actuales [C] | Requisitos propuestos [H] | Recompensa actual [C] | Nuevas posibilidades o beneficios [H] | Hito |
|---|---|---|---|---|---|
| 13 · Explorador mayor | prestigio 335, 150 monografías, 28 investigaciones | prestigio 335, 150 monografías, 51 investigaciones | £3.500 / K1.400 | Una ranura de expedición adicional [P] | Entrada a Océanos |
| 14 · Miembro del Consejo | 375, 110 coleccionables, ingresos £500.000 | Igual | £4.000 / K1.600 | Patronazgo y maravillas del Museo [C] | Mitad del Museo |
| 15 · Consejero honorario | 410, 400 especies, 3 colecciones | 410, 400 especies, 8 colecciones | £4.500 / K1.800 | Segunda modalidad de Sociedad (especialización) | Antes de Océanos profundos |
| 16 · Catedrático | 440, 55 regiones, 50 expediciones | 440, 55 regiones, 50 expediciones, 15 relictos hallados [P] | £5.000 / K2.000 | Cátedra: reduce el coste de materiales avanzados | Océanos profundos |
| 17 · Director de sección | 465, 250 monografías, 36 investigaciones | 465, 250 monografías, 66 investigaciones | £5.500 / K2.200 | Archivo: segundo Atlas por continente | Entrada a Fosas |
| 18 · Vicepresidente | 480, 160 coleccionables, ingresos £2.000.000 | 475, 160 coleccionables, ingresos £2.000.000, 20 montajes completos | £6.000 / K2.400 | Mejoras de Museo extraordinarias | Fosas abisales |
| 19 · Presidente honorario | 485, 500 especies, 75 regiones | 490, 500 especies, 75 regiones | £7.000 / K2.800 | Protección contra mala suerte en pistas (doc. 16) [P] | Cola larga |
| 20 · Gran Naturalista | 500, 300 monografías, 200 coleccionables, 6 colecciones | Igual; sin investigaciones | £10.000 / K4.000 | Reconocimiento final y Atlas honorífico | Final del camino principal |

Observaciones:

- Los requisitos añadidos (colecciones, relictos, montajes) **existen** como tipos o contadores en el motor; la forma de leerlos en cada caso se verifica en BAL-01E. «Relictos hallados» y «montajes completos» no figuran en la lista de tipos de requisito citada; si no existen, **la propuesta se cae** y se sustituye por el requisito actual. [P]
- Prestigio: 18 pasa de 480 a 475 y 19 de 485 a 490, para separarlos (5 puntos entre ambos hoy) y alinear el 18 con las Fosas abisales (475) [H].
- El rango 20 mantiene sus 300 monografías y no exige todo el catálogo: especies 500 en el 19, no se piden todas.
- Totales de recompensa: sin cambios, £59.200 y 23.650 de conocimiento [A].

## 4. Revisión de la elección de requisitos

| Requisito | Dónde aparece [C] | Comentario |
|---|---|---|
| Ingresos acumulados | 3, 7, 10, 14, 18 | Se cumple solo gastando; no necesita cambios |
| Coleccionables | 4, 6, 9, 11, 14, 18, 20 | Sin ampliar catálogo (431 piezas): 200 es el 46 % [A] |
| Monografías | 5, 9, 13, 17, 20 | Dependen del coste del Cuaderno (doc. 11) |
| Expediciones | 6, 8, 12, 16 | 50 expediciones al rango 16: trivial con ranuras largas |

## 5. Estado de la evidencia

Todas las propuestas son hipótesis. Qué se mide en BAL-01E: tiempo entre rangos, distancia entre la entrada de cada continente y su rango, proporción de jugadores que se atascan en un requisito concreto.
