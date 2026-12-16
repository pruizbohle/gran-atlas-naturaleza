# 12 · Máquina de estados

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


| Nº | Estado | Campo | Descripción | Cancelable |
|---|---|---|---|---|
| 1 | Programada | settlement=programada | En cola con costes reservados; todavía no ocupa hueco. | Sí: cancelación sin penalización. |
| 2 | En ejecución | settlement=ejecucion | Ocupa un hueco; costes comprometidos; reloj corriendo. | Sí: reembolso proporcional. |
| 3 | Finalizada | settlement=finalizada | plannedEndAt ≤ ahora; recompensas aún no acreditadas. Estado transitorio dentro de una transacción. | No. |
| 4 | Liquidada | settlement=liquidada | Recompensas acreditadas exactamente una vez; hueco libre; siguiente de la cola iniciada. | No. |
| 5 | Informe pendiente de lectura | report=pendiente | Liquidada con entrada en el informe consolidado sin leer. | No aplica. |
| 6 | Informe leído | report=leido | El jugador abrió el informe. No altera nada acreditado. | No aplica. |
| 7 | Archivada | report=archivado | Sale del informe activo y pasa al historial (máx. 30 informes). | No aplica. |

Los siete estados del encargo se implementan con **dos campos ortogonales**: `settlementState` ∈ {programada, ejecucion, finalizada, liquidada, cancelada} y `reportState` ∈ {ninguno, pendiente, leido, archivado}. Los estados 5–7 describen el informe; **no condicionan** el abono, que ya ocurrió en el 4.

```mermaid
stateDiagram-v2
  [*] --> Programada: T1 programar (reserva)
  [*] --> EnEjecucion: T3 lanzar sin cola
  Programada --> EnEjecucion: T2 hueco libre
  EnEjecucion --> Finalizada: T4 reloj >= fin
  Finalizada --> Liquidada: T5 acreditar una vez
  Liquidada --> InformePendiente: T6
  InformePendiente --> InformeLeido: T7 abrir informe
  InformeLeido --> Archivada: T8
  Programada --> Cancelada: T9
  EnEjecucion --> Cancelada: T10
```

## Transiciones

| Id | Desde | Hasta | Disparador | Guardas | Efectos |
|---|---|---|---|---|---|
| T1 | — | 1 Programada | El jugador programa | Modalidad desbloqueada; cola con espacio; reserva suficiente | Reserva anticipada de libras, conocimiento y materiales; id único; semilla |
| T2 | 1 Programada | 2 En ejecución | Hueco libre (inmediato o al liquidar la anterior) | Hueco disponible; modalidad aún desbloqueada | Reserva → coste comprometido; startedAt = max(programada, fin de la anterior) |
| T3 | — | 2 En ejecución | El jugador lanza sin cola y hay hueco | Idem T1 + hueco libre | Atajo T1+T2 en una transacción |
| T4 | 2 En ejecución | 3 Finalizada | Reloj ≥ plannedEndAt (tick, carga, reapertura) | now = min(Date.now(), …); reloj no retrocedido | Ninguno todavía |
| T5 | 3 Finalizada | 4 Liquidada | Misma transacción que T4 | id ∉ ledger | Acreditar, anotar ledger, crear/ampliar informe, liberar hueco, T2 del siguiente |
| T6 | 4 Liquidada | 5 Informe pendiente | Misma transacción | Informe consolidado abierto o nuevo | report=pendiente |
| T7 | 5 Pendiente | 6 Leído | El jugador abre el informe | — | report=leido; idempotente |
| T8 | 6 Leído | 7 Archivada | Cierre del informe o 7 días | — | Mover al historial; recortar a 30 |
| T9 | 1 Programada | Cancelada | El jugador cancela | — | Reembolso 100 % de la reserva; reordenar la cola |
| T10 | 2 En ejecución | Cancelada | El jugador cancela y confirma | — | Reembolso proporcional al tiempo restante; sin recompensas |

## Eventos

| Evento | Descripción | Parámetros |
|---|---|---|
| onActivitySchedule | Programar | facility, modality, objective, queueOrder |
| onActivityStart | Empezar | id, startedAt, plannedEndAt |
| onActivitySettle | Liquidar | id, rewards, rolls, seed |
| onActivityCancel | Cancelar | id, refund, phase |
| onReportCreate | Crear o ampliar informe | reportId, entries |
| onReportRead | Leer informe | reportId |
| onOfflineReturn | Volver tras ausencia | absenceMs, passiveCreditedMs, settledCount |
| onClockAnomaly | Reloj retrocedido o inválido | lastSeenAt, now |
| onMigrate | Migrar actividad heredada | legacyKind, legacyId, outcome |

## Invariantes

1. Una actividad pasa por `Liquidada` **como máximo una vez**.
2. `Finalizada` es transitoria: nunca se persiste fuera de una transacción.
3. `Cancelada` y `Liquidada` son terminales.
4. Ningún estado de informe revierte el abono.
5. Un hueco libre con cola no vacía es un estado imposible tras un tick.
