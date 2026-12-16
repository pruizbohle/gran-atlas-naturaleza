# 11 · Diseño de liquidación automática

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Decisión D4-08: toda actividad temporizada **termina y entrega sola**; leer el informe nunca condiciona el abono. Hoy [C] ya es así en Expediciones, Caravana y Sondeo; este diseño unifica el resto.

## Registro de actividad (esquema propuesto)

| Campo | Contenido |
|---|---|
| `id` | Único, nunca reutilizado: `act-<instalación>-<secuencia>` |
| `facility`, `modality`, `objective` | Qué se hace y dónde |
| `scheduledAt` | Cuándo se programó |
| `plannedStartAt`, `startedAt` | Inicio planificado y real (el real de una actividad en cola es el instante exacto de fin de la anterior) |
| `plannedEndAt`, `endedAt` | Fin planificado y fin real |
| `committed` | Libras, conocimiento y materiales ya pagados |
| `reservationId` | Reserva asociada (doc 15) |
| `seed` | Semilla fijada al programar: el resultado no cambia al recargar |
| `rewards` | Recibo de lo acreditado |
| `settlementState`, `reportState` | Dos campos ortogonales (doc 12) |
| `queueOrder`, `source`, `reportId` | Posición en cola, origen (`nueva` / `migrada`), informe |

## Algoritmo de liquidación

```
tick(now):
  now = min(Date.now(), now)                     # nunca aceptar un reloj futuro del llamante
  if Date.now() < lastSeenAt: emitir onClockAnomaly; return   # reloj retrocedido: no avanza
  lastSeenAt = max(lastSeenAt, Date.now())
  para cada actividad en ejecución con plannedEndAt <= now, en orden de plannedEndAt:
     transacción(                                 # una sola transacción sobre un único objeto de estado
        si id en ledger: descartar; continuar
        recompensas = resolver(modalidad, objetivo, seed)
        acreditar(recompensas); ledger.add(id); informe.añadir(id)
        liberar hueco; arrancar la primera de la cola (startedAt = plannedEndAt de la anterior)
     )
  repetir mientras la actividad recién arrancada ya haya vencido     # ausencias largas
```

## Reglas de robustez

| Caso | Regla |
|---|---|
| Cierre inesperado | El guardado es un único objeto: o se persisten abono + ledger + informe, o ninguno. Al reabrir, la actividad sigue «En ejecución» y se liquida entonces |
| Recarga | Misma semilla y mismas marcas: mismo resultado; sin repetir tiradas |
| Exportación / importación | El ledger y los informes viajan en el guardado. Importar un guardado anterior revierte inventario **y** ledger a la vez: sin doble abono |
| Consulta del informe | Solo cambia `reportState`; no toca inventario |
| Doble tick / dos pestañas | `ledger` impide duplicados; el segundo tick no encuentra el id pendiente |
| Reloj | Marcas absolutas; reabrir repetidamente no acelera nada (AT-43) |
| Actividad con modalidad ya no disponible | Se liquida igual: el desbloqueo solo se exige al programar |

## Auditoría del paso de manual a automático

| Actividad | Hoy | Después | Riesgo |
|---|---|---|---|
| Excavaciones | Cobro manual; `excavationSettled[id]` | Liquidación automática; mismo cálculo (`collectExcavation`) invocado por el tick | Mantener el historial de 12 entradas y el contador `excavationsCompleted` |
| Prospecciones documentales | Cobro manual; `relictSurveySettled` | Automática | Indicios idénticos; no modificar la mecánica de relictos |
| Prospecciones de colección | Cobro manual; `prospections.settled` | Automática | La instantánea `mec` de la tarea se conserva |
| Expediciones, Caravana, Sondeo | Ya automáticas | Sin cambio | Registrar también en el ledger |

## Migración (sin tocar guardados reales)

| Estado heredado | Tratamiento |
|---|---|
| Pendiente (en curso) | Se convierte en actividad `En ejecución` con su `endAt`; costes ya pagados (`legacyPaid=true`); no se vuelve a cobrar |
| Terminada sin cobrar | Se liquida **una vez** al migrar (`source=migrada`), con el mismo código de cobro; entra en el informe |
| Ya cobrada | Sus ids de `*Settled` pasan al ledger; nunca se reabona |
| Recompensa reservada | `job.cartography` (expediciones) y la instantánea `mec` (prospecciones) se conservan y se consumen una vez |
| Id en `jobs` y en `settled` a la vez | Prevalece `settled`: se descarta el trabajo |
| Fallo a mitad de migración | Se restaura la copia previa en memoria; la migración es idempotente (`migration.d4`) |

Pruebas: AT-28 a AT-31 y AT-48.
