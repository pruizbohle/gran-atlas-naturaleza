# 10 · Propuesta de economía (BAL-01D-ECO)

> **Nota BAL-01D.2.** Hay tres escalas de coste y el conocimiento puede ser escaso; CH-18 queda pendiente. Ver 05. Texto original conservado como historia; ver `docs/bal01d2/01-informe-correcciones.md`.

Conceptual. Cifras actuales [C] de `inventario-motor.json` y de código; aritmética [A]; hipótesis [H]; propietario [P]. **No se cambia ninguna recompensa, coste ni probabilidad.**

## 1. Diagnóstico

El juego es **rico en conocimiento y pobre en libras** [E]: en la semilla regular, 786.904 de conocimiento en una semana y saldo final de £65. Los sumideros de conocimiento del juego completo son 42.845 (investigación) + 87.500 (Campamento) = 130.345 [A], y los de libras, £53.455 + £177.500 = £230.955, sin contar el Cuaderno [A]. El Cuaderno es el sumidero dominante: una monografía cuesta £1.660 y 16.600 de conocimiento [C]; 300 monografías, £498.000 y 4,98 millones de conocimiento [A].

## 2. Fuentes y sumideros conocidos

| Concepto | Valor [C] |
|---|---|
| Recompensa por monografía | £90 y +1 prestigio |
| Recompensa por descubrir una especie | £15 |
| Recompensa de rango (2 a 20) | £59.200 y 23.650 de conocimiento en total [A] |
| Expediciones | premio mayor que el coste en todas; p. ej. costa 65 frente a 35, Balcanes 500 frente a 340 |
| Cabotaje (4 h) | cuesta £120, devuelve £180 y materiales |
| Caravanas | 8 h: £280 → £420; 12 h: £500 → £750; 24 h: £900 → £1.350 |
| Subvenciones | principal fuente pasiva (£4.625 en la semana 1 de la semilla [E]) |

Todas las rutas comerciales devuelven un 50 % más que su coste, aparte de los materiales [A].

## 3. Principios

1. No se recortan recompensas de manera general.
2. El primer ascenso y las primeras monografías se hacen accesibles; el coste total de las 300 monografías **se mantiene** y se redistribuye (doc. 11).
3. Cada continente añade al menos una fuente de libras específica y un sumidero específico.
4. El prestigio no depende solo de monografías.

## 4. Libras por continente (propuesta)

| Continente | Nueva fuente [H] | Nuevo sumidero [H] |
|---|---|---|
| Británicas | Expediciones de costa y norte; cabotaje | Astillero (£150), `capacitacion_1` |
| Europa | Proveedores del taller (£280 → £420); subvención de la Sociedad | Taller, Museo, Chaleco |
| Asia | Caravana regional y de volumen (lotes ×5) | Chaqueta, Caravana, Campamento L4 |
| África | Prospecciones: venta de minerales y colecciones geológicas | Cuadrante (≈ £965) y `n_nav_af` |
| Norteamérica | Montajes de excavación (sets, doc. 14) | Montajes mayores, Ala de paleontología |
| Sudamérica | Coleccionismo: venta de duplicados | Abrigo impermeable, prospección especializada |
| Oceanía | Expediciones de largo recorrido | Abrigo avanzado, colecciones del Pacífico |
| Polos | Patrocinio de expediciones extremas | Equipo polar, Campamento L5 |
| Océanos | Venta de muestras oceanográficas | Equipo de sondeo, instrumental |
| Profundos y Fosas | Subvenciones de proyecto | Instrumental hadal, registro final |

Los importes se fijan en BAL-01E; aquí solo se establece que **cada continente tenga al menos una de cada**.

## 5. Efecto del catálogo de investigaciones

El catálogo propuesto cuesta £183.075 y 149.425 de conocimiento (doc. 05), frente a £53.455 y 42.845 de los 57 nodos actuales [A]: **+£129.620 y +106.580 de conocimiento**. El catálogo completo equivale al 37 % del coste en libras de 300 monografías (£498.000), y el aumento neto respecto al árbol actual al 26 % [A]. Alternativa conservadora: multiplicar todos los costes del catálogo por 0,75, resultando £137.300 [A]. [P] Elegir.

## 6. Prestigio fuera de monografías

El enunciado pide no depender solo de monografías. Las fuentes actuales son monografía, Atlas general (≥ 20 monografías), hitos y conductas de registros [C]. Propuestas, **todas pendientes de aprobación**:

| Fuente nueva | Prestigio | Máximo total | Observación |
|---|---|---|---|
| Relicto hallado | +2 | 40 (20 relictos) | Ligado a Campo y pistas |
| Legendario hallado | +1 | según catálogo | Extraordinario |
| Montaje paleontológico completo | +1 | 30 | Reconstrucciones |
| Colección completada | +1 | 32 | Museo |
| Mapa de continente | +2 | 12 | Cartografía |

Suma de las propuestas, sin legendarios: 40 + 30 + 32 + 12 = 114 [A]. Con 25 hitos de registros (+50 máximo) y 300 monografías (+300), quedan cubiertos 464 de los 500 del rango 20, de modo que unos 36 puntos vendrían de Atlas, conductas o legendarios [A]. Esa suma **no está verificada contra el código** y se compara con la compilación del Atlas (H-B03).

Sociedad se concibe como **desarrollo científico**: aporta capacidades (ayudantes, expediciones, subvenciones), no solo dinero.

## 7. Indicadores

Libras por hora activa y por hora de ausencia; razón entre gasto en Cuaderno y gasto total; saldo mediano al cierre del día; días hasta el rango 5; número de monografías al día 30.

## 8. Reversibilidad

Todos los cambios son parámetros de tablas; son reversibles cambiando la tabla, sin migrar guardados (salvo los derechos adquiridos del doc. 19).
