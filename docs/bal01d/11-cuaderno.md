# 11 · Propuesta del Cuaderno (BAL-01D-ECO · E2)

> **Nota BAL-01D.2.** Las etapas suman **500** avistamientos acumulados, no 860; no hay continente de origen único (CH-17 anulado). Ver 05. Texto original conservado como historia; ver `docs/bal01d2/01-informe-correcciones.md`.

Conceptual. Datos actuales [C] de `knowledgeStages.csv` y `inventario-motor.json`; aritmética [A]; hipótesis [H].

## 1. Las cinco etapas actuales

| Etapa | £ | Conocimiento | Avistamientos acumulados necesarios |
|---|---|---|---|
| 1 | 10 | 100 | — |
| 2 | 50 | 500 | — |
| 3 | 100 | 1.000 | — |
| 4 | 500 | 5.000 | — |
| 5 (monografía) | 1.000 | 10.000 | — |
| **Total** | **1.660** | **16.600** | **860** |

La columna de avistamientos por etapa se conserva en `knowledgeStages.csv`; solo el total (860) está confirmado en mi lectura [C]. Dos hechos [A]: el cociente conocimiento/libras es ≈ 10:1, y las dos últimas etapas suponen el 90 % de ambos costes. Como el jugador acumula conocimiento con facilidad y libras con dificultad (doc. 10), **las libras de las etapas 4 y 5 son el cuello de botella** [E: una semilla].

## 2. Primer ascenso

Rango 2: prestigio 5 y 10 especies [C]. Se obtiene con 5 monografías (+1 cada una) = £8.300 y 83.000 de conocimiento [A]. El enunciado pide evitar un coste excesivo.

| Alternativa | Cambio | Coste de las 5 primeras monografías [A] |
|---|---|---|
| Actual | — | £8.300 / 83.000 K |
| Conservadora | Las 3 primeras monografías al 50 % | £5.810 |
| **Intermedia** | Las 3 primeras al 25 %; Europa al 50 % | £2.905 |
| Ambiciosa | Prestigio del rango 2: 5 → 3 y las 3 primeras al 25 % | £1.245 |

(Intermedia: 3 × 415 + 2 × 830 = 2.905. Ambiciosa: 3 × 415.)

## 3. Coste por continente

Se redistribuye sin cambiar el total. Factor sobre el coste actual, según el continente donde **aparece primero** la especie [H][P]:

| Continente | Factor conservador | Intermedio | Ambicioso |
|---|---|---|---|
| Británicas / Europa | 0,75 | 0,5 | 0,35 |
| Asia | 0,9 | 0,7 | 0,6 |
| África | 1,0 | 0,85 | 0,8 |
| Norteamérica | 1,0 | 1,0 | 1,0 |
| Sudamérica | 1,05 | 1,1 | 1,2 |
| Oceanía | 1,1 | 1,2 | 1,3 |
| Polos y Océanos | 1,2 | 1,5 | 1,7 |

Con un reparto supuesto de las 300 monografías (Europa 35, Asia 45, África 60, Norteamérica 40, Sudamérica 35, Oceanía 20, Polos 10, Océanos 55), el factor medio del esquema intermedio es **1,0**, es decir, igual coste total al actual, pero con las primeras monografías mucho más baratas [A]. El reparto de 300 monografías es una suposición mía, no un dato; el efecto real depende de qué especies se elijan (hipótesis H-B04 para Codex).

## 4. Composición de las etapas 4 y 5

Para aliviar el cuello de botella en libras sin recortar el coste total, se propone **desplazar costes de libras a conocimiento** en las etapas 4 y 5 de las primeras especies:

| Etapa | Actual | Propuesta (intermedia) |
|---|---|---|
| 4 | £500 / K5.000 | £350 / K7.000 |
| 5 | £1.000 / K10.000 | £700 / K14.000 |

Con ello, una monografía cuesta £1.210 y 22.600 de conocimiento frente a £1.660 y 16.600: −27 % en libras y +36 % en conocimiento [A]. Se aplicaría solo a Europa y Asia; en continentes avanzados vuelve al valor actual. [P] Aprobar el desplazamiento, porque cambia costes efectivos.

## 5. Condiciones de avistamientos

860 avistamientos por especie son triviales con automatización [E: 135.067 en una semana]. No se propone aumentarlos: sirven de barrera mínima y el verdadero límite es el cupo horario por especie (doc. 09).

## 6. Prestigio y monografía

La monografía sigue dando +1 prestigio. No se propone subir la recompensa (£90) ni el prestigio por monografía. Para que el prestigio no dependa solo de ellas, véanse las fuentes nuevas del doc. 10 §6.

## 7. Riesgos

| Riesgo | Mitigación |
|---|---|
| Monografías baratas demasiado pronto adelantan los continentes | Prestigio por continente fijo; las puertas por mapa no cambian |
| Reparto distinto del supuesto cambia el coste total | Paquete PK-04 medible por separado |
| Cambio de costes en partidas existentes | Derechos adquiridos: lo ya gastado no se devuelve ni se cobra de nuevo |

Estado de la evidencia: aritmética confirmada, efecto jugable **pendiente de simulación**.
