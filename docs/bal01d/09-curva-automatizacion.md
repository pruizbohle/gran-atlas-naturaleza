# 09 · Curva de automatización (BAL-01D-ECO · E1)

Propuesta conceptual, nada se implementa. Valores actuales de `effectiveInitial` y de `research` [C]; el resto son hipótesis [H]. Decisiones del propietario [P].

## 1. Punto de partida [C]

| Parámetro | Valor |
|---|---|
| Intervalo automático inicial | 5 s |
| Ayudantes iniciales / máximo | 0 / 10; +3 % relativo cada uno |
| Entrenamiento (capacitación) | tope combinado +45 % |
| Conocimiento por encuentro automático / manual | 3 / 5 |
| Cupo automático por especie y hora | 100 |
| Ausencia máxima computada | 8 h (28.800 s) |
| Probabilidad manual inicial | 0,5 (hasta 0,62 con prismáticos) |
| Escalera de intervalo | 5 → 3 → 2 → 1 → 0,5 s (`metodo_1` a `metodo_4`) |

**Problema [C][E]:** toda la escalera, los 10 ayudantes y los grupos automáticos están en Europa; en la semilla regular el 99,7 % de los avistamientos fue automático [E]. El jugador agota la mejora de automatización dentro del primer continente.

## 2. Índice de potencia automática

Índice = (5 s ÷ intervalo) × (1 + 0,03 × ayudantes), sin entrenamiento. Es una medida comparativa **[A]**, no una predicción de avistamientos.

| Etapa (final) | Intervalo | Ayudantes | Índice | % del máximo |
|---|---|---|---|---|
| Hoy, final de Europa [C] | 0,5 s | 10 | 13,0 | 100 % |
| Británicas | 3 s | 2 | 1,77 | 14 % |
| Europa | 2 s | 4 | 2,80 | 22 % |
| Asia | 1 s | 6 | 5,90 | 45 % |
| África | 0,5 s | 8 | 12,4 | 95 % |
| Norteamérica | 0,5 s | 10 | 13,0 | 100 % |

Con la escalera actual, el 95 % se alcanza en África. Por eso hay tres variantes:

| Variante | Reparto de intervalos | Índice al final de África | Índice al final de Sudamérica |
|---|---|---|---|
| Conservadora (catálogo de referencia) | 3 / 2 / 1 / 0,5 s en BR/EU/AS/AF | 12,4 (95 %) | 13,0 |
| **Intermedia** | 3 / 2,5 / 1,5 / 1 / 0,75 / 0,5 s en BR/EU/AS/AF/NA/SA | 6,2 (48 %) | 13,0 |
| Ambiciosa | Igual que la intermedia, con ayudantes 2/4/5/6/8/10 en BR/EU/AS/AF/NA/SA | 5,9 (45 %) | 13,0 |

Las variantes intermedia y ambiciosa exigen **un nodo nuevo de método** (0,75 s) y cambiar la magnitud de otros tres; no están en el catálogo del doc. 05, que usa la conservadora porque no cambia ninguna magnitud histórica. [P] Elegir variante.

Distribución de Europa: con la variante intermedia, Europa (2,5 s, 4 ayudantes) queda en 2,0 × 1,12 = 2,24, el 17 % del máximo, por debajo del 25 % que se fijó como cota [A].

## 3. Elementos de la curva

| Elemento | Propuesta | Por qué |
|---|---|---|
| Ayudantes | Tope 2 (Británicas), 4 (Europa), 6 (Asia), 8 (África), 10 (Norteamérica) | `novato` existe; los nodos `n_auxiliar_0..3` suben el tope. El incremento por ayudante no cambia (+3 %) |
| Cupo por especie y hora | 40 (Europa) → 60 (Asia) → 80 (África) → 100 (Norteamérica) | Evita que el exceso de encuentros se concentre en pocas especies; **se aplica solo a partidas nuevas** [P] |
| Probabilidad automática | `capacitacion_1/2/3`: tope +45 % repartido en Británicas, Asia, Oceanía | Tope fijo, rendimientos decrecientes |
| Conocimiento por encuentro | Sin cambio (3 auto / 5 manual) | La diferencia ya premia la acción manual |
| Individuos por encuentro | `grupos_1/2/3` (manual) y `grupos_auto_1` (automático, Norteamérica) | La segunda especie automática llega tarde |
| Censos | Manuales en Europa y África; automáticos ×2 en Sudamérica con límite | Evita censos automáticos tempranos |
| Mejoras de conocimiento | `cuaderno_1` conserva +25 %; el resto reparte pequeñas mejoras | Distribuido, no concentrado |
| Offline | 8 h se mantiene; 10–12 h solo como evaluación (doc. 13) | No aprobado |

## 4. Relevancia del Campo manual

El Campo debe seguir importando. Propuestas, todas hipótesis:

1. La probabilidad manual (50–62 %) y el conocimiento manual (5 frente a 3) no se tocan.
2. Los multiplicadores de grupos y de censos manuales aparecen **antes** que sus equivalentes automáticos, de modo que la acción manual es la forma eficaz de obtener segundas especies hasta Norteamérica [H].
3. Objetivos de Atlas, registros naturales y legendarios con pista se resuelven en Campo, no por automatización (doc. 16).
4. Indicador de control: fracción de avistamientos manuales, hoy 0,3 % en una semilla [E]. Meta orientativa: 3–10 % en la semana 1 [H]. **No es objetivo aprobado**; se mide en BAL-01E.

## 5. Curva de recompensas: sin recortes generales

No se propone reducir la recompensa de ninguna acción. Lo que cambia es **cuándo** llega cada mejora. Cualquier reducción de cupo por especie en etapas tempranas (40 frente a 100) es el único efecto que puede percibirse como recorte y se aísla en el paquete PK-05 para poder rechazarlo por separado.

## 6. Hipótesis y medición

| Id | Hipótesis | Medición en BAL-01E |
|---|---|---|
| H-B09 | La curva distribuida baja el avistamiento medio de la semana 1 sin afectar la identificación | Avistamientos, especies identificadas, monografías |
| H-B13 | El cupo de 40/hora no provoca saturación en Europa | Tiempo hasta completar etapas por especie |
| H-B09 | La fracción manual sube con la curva distribuida | % manual |
| H-B08 | Las partidas largas no quedan sin objetivo automático | Índice de potencia por semana |

Valores simulados: **ninguno aún**.
