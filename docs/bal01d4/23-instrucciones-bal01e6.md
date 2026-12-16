# 23 · Instrucciones para BAL-01E.6

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Orden de integración sugerido

1. **Esquema y ledger** (`activityLedger`, marcas de reloj) sin cambiar valores; incluir migración y AT-28 a AT-31.
2. **Liquidación automática** de Excavaciones y Prospecciones usando el código de cobro actual (`collectExcavation`, `collectRelictSurvey`, `collectProspection`).
3. **Informe consolidado** (solo estado y datos).
4. **Modalidades nuevas** con `19-configuracion-d4.json` y `20-csv/*.csv` (sin tocar las tablas de rutas actuales).
5. **Colas y reserva.**
6. **Límite offline derivado de compras.**

## Puntos de enganche en el motor [C]

| Función | Ubicación |
|---|---|
| `sail`, `resolveVoyageReward`, `processVoyages` | `app.js:5113`, `5131`, `5190` |
| `startTrade3300`, `settleTrade3300` | `app.js:7259`, `7270` |
| `startExcavation`, `collectExcavation` | `app.js:3900–3960` |
| `startRelictSurvey`, `collectRelictSurvey` | `app.js:4094–4125` |
| `startProspection`, `collectProspection` | `app.js:9162–9200` |
| `MAX_OFFLINE_MS` | `app.js:4, 5842, 5862, 5932, 9896, 10126` |

## Qué debe simular Codex (no se ha hecho aquí)

1. Valor/coste de cada objetivo (`20-csv/costes.csv`) por perfil y su efecto en libras acumuladas (E.5: ingresos del Museo ya excesivos).
2. Presupuesto cartográfico: días por mapa por perfil (referencia [A]: 4,8 d regular; 2,6 d máximo).
3. Frecuencia de extraordinarios previos a Norteamérica (0,5 %/operación).
4. Límite offline ampliado: solo búsquedas frente a también Museo.
5. Rendimientos decrecientes por especie (`C = 100`) con E.5B.
6. Huecos ociosos del Astillero con la matriz de duraciones, **antes** de vender más capacidad (E.5).
7. Tamaño de las colas (por instalación frente a por hueco).

## Parámetros a calibrar (no definitivos)

Costes y retornos (`modalidades.csv`), 0,5 %, presupuesto 4/4/3, `C`, cola 0/0/1/2/3, límite 8/10/12.

## No hacer

No tocar la mecánica de relictos; no añadir especies ni coleccionables; no multiplicar tiradas cartográficas por duración; no condicionar el abono a la lectura del informe; no programar modalidades bloqueadas; no mezclar con monetización.
