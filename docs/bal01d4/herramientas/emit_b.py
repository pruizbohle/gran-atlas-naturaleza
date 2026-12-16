# -*- coding: utf-8 -*-
"""Documentos 11–24 de BAL-01D.4."""
import os, sys, math
sys.path.insert(0, os.path.dirname(__file__))
from emit_a import W, Tb, CAB, EX, TOTAL
from d4_datos import *
from d4_texto import *

# ---------------------------------------------------------------- 11 liquidación
W('11-liquidacion-automatica.md', "# 11 · Diseño de liquidación automática\n\n"+CAB+"""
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
""")

# ---------------------------------------------------------------- 12 estados
W('12-maquina-de-estados.md', "# 12 · Máquina de estados\n\n"+CAB+"\n"+Tb(['Nº','Estado','Campo','Descripción','Cancelable'],[(a,b,c,d,e) for a,b,c,d,e in ESTADOS])+"""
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

"""+Tb(['Id','Desde','Hasta','Disparador','Guardas','Efectos'],TRANS)+"""
## Eventos

"""+Tb(['Evento','Descripción','Parámetros'],EVENTOS)+"""
## Invariantes

1. Una actividad pasa por `Liquidada` **como máximo una vez**.
2. `Finalizada` es transitoria: nunca se persiste fuera de una transacción.
3. `Cancelada` y `Liquidada` son terminales.
4. Ningún estado de informe revierte el abono.
5. Un hueco libre con cola no vacía es un estado imposible tras un tick.
""")

# ---------------------------------------------------------------- 13 informe
W('13-informe-de-resultados.md', "# 13 · Informe de resultados\n\n"+CAB+"""
Decisión D4-09: **un único informe consolidado** por periodo de ausencia o de sesión, no una ventana por actividad.

## Contenido

| Bloque | Datos |
|---|---|
| Cabecera | Rango de tiempo cubierto, número de actividades |
| Por actividad | Modalidad, objetivo, lugar, duración real, materiales, libras, conocimiento, hallazgos, piezas de mapa, evidencias, objetos extraordinarios |
| Aún en curso | Actividades que siguen ejecutándose con hora de fin |
| En cola | Actividades programadas con su orden |
| Producción pasiva | Resumen separado (ayudantes, Museo), con el límite aplicado |

Todo lo mostrado **ya está en el inventario**: el informe lo dice explícitamente («Ya en tu inventario») y no ofrece ningún botón de «reclamar».

## Agrupación y destacados

1. Agrupación por **instalación** (Astillero, Caravana, Excavaciones, Prospecciones), plegable; dentro, por actividad.
2. Los hallazgos **extraordinarios** (rareza alta, pieza de mapa completa, fósil extraordinario) se destacan en una franja superior de **máximo 3** elementos; el resto se resume en un contador, sin saturar.
3. Los totales se agregan por objeto; el detalle por actividad queda accesible.

## Ciclo de vida

- Se crea o se **amplía** el informe abierto cuando se liquida una actividad. No se crea otro hasta que el jugador lea el vigente.
- Al abrir el juego tras una ausencia se muestra **una sola tarjeta** si hay informe pendiente; si no lo abre, no vuelve a aparecer como ventana (queda un indicador).
- Leerlo cambia `reportState`; archivarlo lo mueve al historial (máx. 30 informes, 200 entradas); el historial es consultable.

## Estética y límites

Estética naturalista (cuaderno de campo, papel y tinta); sin animaciones de espera. Conceptos de móvil en el doc 22; **no es la interfaz definitiva**.

## Casos

| Caso | Informe |
|---|---|
| Ausencia de 72 h con 3 actividades | 1 informe con 3 entradas, producción pasiva limitada |
| 5 breves en una sesión | Se agregan en una entrada por ruta |
| Actividad migrada | Marcada «recuperada» (`source=migrada`) |
| Cola vacía y nada en curso | Sin bloque de pendientes |
""")

# ---------------------------------------------------------------- 14 colas
rows=[]
for f,cap in CAP.items():
    for i,l in enumerate(NIVELES):
        rows.append((f,l,cap[i],COLA_INST[i],cap[i]+COLA_INST[i],COLA_SLOT[i]*cap[i],cap[i]+COLA_SLOT[i]*cap[i]))
W('14-diseno-de-colas.md', "# 14 · Diseño de colas\n\n"+CAB+"""
## Regla (D4-10)

Cola **limitada y por instalación**, ampliada solo con mejoras de instalación: niveles I y II sin cola, III 1, IV 2, V 3. El jugador elige cada actividad de antemano: **no existe repetición automática**.

## Por hueco o por instalación (evaluación)

La hipótesis del encargo (cola por hueco: 0/0/1/2/3) se evaluó frente a la cola por instalación con la misma serie:

"""+Tb(['Instalación','Nivel','Huecos','Cola por instalación','Programadas máx. (recomendada)','Cola si fuera por hueco','Programadas máx. (por hueco)'],rows)+"""
Resultado: en el Astillero V, por hueco habría **12 en cola + 4 en curso = 16** actividades comprometidas, equivalente en la práctica a repetición automática, con los costes de todas bloqueados por adelantado. Por instalación son **7** (4+3). En instalaciones de un solo hueco (nivel I) ambas son idénticas. **Se recomienda por instalación** [H][S]; se mantiene la serie 0/0/1/2/3 de la hipótesis como techo.

Capacidades históricas por nodo (aditivas a las del nivel): `flota_1` +1 Astillero, `relictos_1` +1 Prospecciones, `excavaciones_1` +1 Excavaciones. Con ellos, el máximo del Astillero V es 5+3 = 8.

## No confundir

*Huecos simultáneos* (cuántas actividades corren a la vez) y *plazas de cola* (cuántas esperan). Un hueco ocupado por una Gran de 24 h no se libera por tener cola; la cola solo avanza al liquidar.

## Al terminar una actividad

1. Liquidar (acreditar, ledger, informe).
2. Liberar el hueco.
3. Arrancar la primera programada compatible (`startedAt` = fin exacto de la anterior).
4. Registrar tiempos reales.

La cola **avanza sin que el jugador esté conectado** y se **reconstruye al reabrir** a partir de las marcas guardadas (procesa en cadena las que ya vencieron, doc 11).

## Qué entra en la cola

Solo modalidades **desbloqueadas** y con reserva completa. Orden FIFO; el jugador puede reordenar o eliminar las programadas.

## Prohibido

Colas infinitas · repetición automática sin autorización · programar modalidades bloqueadas · más huecos de los disponibles · recompensas duplicadas · acelerar reiniciando la aplicación (AT-43).

## Instalaciones sin cola

Taller (instantáneo) y Sondeo (segundos) no tienen cola.
""")

# ---------------------------------------------------------------- 15 reserva
W('15-reserva-y-cancelacion.md', "# 15 · Reserva y cancelación\n\n"+CAB+"""
## Reserva anticipada frente a pago al comenzar

| Criterio | Reserva anticipada | Pago al comenzar |
|---|---|---|
| Coherencia | La cola solo contiene actividades pagables | La cola puede contener actividades que luego no se pueden pagar |
| Doble cobro | No (la reserva se convierte en coste comprometido) | No, pero hay riesgo de fallo al arrancar sin presencia |
| Financiación con recompensas futuras | Imposible | Posible si la liquidación anterior da libras: ambiguo |
| Capital bloqueado | Sí, hasta el inicio | No |
| Simplicidad con ausencia | Alta: arranque garantizado | Baja: puede quedar un hueco ocioso |

**Decisión D4-11: reserva anticipada**, porque garantiza arranque en ausencia y evita financiar actividades con recompensas que aún no existen. El coste es capital bloqueado temporalmente, mitigado porque la cola es corta (≤3).

## Reglas

1. Al programar se descuentan libras, conocimiento y materiales del inventario a una reserva (`reservationId`).
2. Al iniciar, la reserva pasa a coste comprometido **sin nuevo cargo**.
3. Si no hay recursos suficientes, se rechaza; **nunca** se usa un abono futuro (AT-09).
4. Las reservas no cuentan como inventario para fabricar, vender, comerciar ni exhibir.

## Cancelación

| Fase | Reembolso | Notas |
|---|---|---|
| Programada | 100 % de libras, conocimiento y materiales | Reordena la cola |
| En ejecución | Libras y conocimiento: proporcional al tiempo restante. Materiales: ⌊n × restante⌋. Recompensas: ninguna | Requiere confirmación; no hay tarifa fija |
| Liquidada / Cancelada | No procede | — |

Sin penalizaciones arbitrarias [P]: el reembolso proporcional elimina el incentivo de lanzar y cancelar (no hay recompensa), y el redondeo hacia abajo de materiales evita fabricar unidades fraccionarias. El abandono de contratos (MEC-08) ya es sin penalización [C].

Casos: cancelar la primera de la cola libera la reserva y mueve las demás; cancelar la actividad en curso libera el hueco y **arranca la siguiente** en ese instante; una Caravana con manifiesto devuelve sus materiales con la misma regla.
""")

# ---------------------------------------------------------------- 16 offline y perfiles
tab_off=offline_tabla(); prof=perfiles(); aus=ausencias()
W('16-progresion-offline-y-perfiles.md', "# 16 · Progresión offline y perfiles\n\n"+CAB+"""
## Tres relojes separados (D4-12)

| Reloj | Qué mide | Límite |
|---|---|---|
| Producción pasiva | Búsquedas automáticas de ayudantes y, aparte, ingresos del Museo | Límite offline (8/10/12 h para búsquedas) |
| Actividades programadas | Marcas absolutas de inicio y fin; costes comprometidos | **Ninguno**: una Gran de 24 h termina con límite pasivo de 8 h |
| Colas | Se encadenan sobre el reloj de actividades | Ninguno |

El límite pasivo **nunca detiene** una actividad ya pagada.

## Niveles del límite

"""+Tb(['Nivel','Horas','Desbloqueo','Continente'],[('Inicial',8,'Módulo base','—'),('Intermedia',10,'`n_auxiliar_1` · Auxiliares regionales (organización de ayudantes)','Asia ~día 8'),('Avanzada',12,'`n_auxiliar_3` · Naturalistas de la frontera (administración avanzada)','Norteamérica ~día 55')])+"""
Alternativas evaluadas: logística científica (`n_logistica_1`) ya habilita Extendida; añadirle el límite acumularía tres efectos en un nodo. Coordinación de expediciones y administración avanzada se cubren con los dos nodos de ayudantes sin ampliar el catálogo. El límite se **deriva de las compras** (no se guarda suelto) y respeta exportar/importar (AT-39/40).

## Qué limita exactamente

Seis puntos del motor usan `MAX_OFFLINE_MS` [C]: `app.js:4`, `5842`, `5862`, `5932`, `9896`, `10126`.

**Propuesta [H][S] para no deshacer las reducciones económicas de Codex**: el límite ampliado se aplica **solo a las búsquedas automáticas** (avistamientos y fósiles); **los ingresos del Museo y de artefactos conservan 8 h**, porque E.5 muestra ingresos de museo excesivos y el controlador mantiene el límite de 8 h. El conocimiento procedente de las búsquedas queda sujeto a los rendimientos decrecientes por especie (doc 10).

## Producción pasiva acreditada según la ausencia [A]

"""+Tb(['Ausencia (h)','Acreditado con 8 h','Con 10 h','Con 12 h','Perdido con 8 h (%)','Perdido con 12 h (%)'],[(r['ausencia_h'],r['limite_8h'],r['limite_10h'],r['limite_12h'],round(100*r['perdido_8h']/r['ausencia_h']),round(100*r['perdido_12h']/r['ausencia_h'])) for r in tab_off])+"""
Una noche completa (8 h) no pierde nada con ningún límite. Una jornada laboral (10 h) pierde un 20 % con 8 h y nada con 10 h. Ausencias de uno o varios días siempre pierden el exceso: el límite protege de la acumulación sin fin, que es lo buscado.

## Actividades completadas durante la ausencia [A]

Tiempos desde t = 0 con todas las actividades programadas al cerrar (huecos + cola):

"""+Tb(['Ausencia (h)','Modalidad','Astillero III (3 huecos + 1 cola)','Astillero V (4 huecos + 3 cola)'],[(r['ausencia_h'],r['modalidad'],r['astillero_III'],r['astillero_V']) for r in aus])+"""
Con 72 h, **todo lo programado queda liquidado** (4 en el Astillero III, 7 en el V) con cualquiera de las tres modalidades; con 24 h, una Gran solo liquida los huecos (4 de 7 en el V; la cola acaba a las 48 h). El jugador que se ausenta mucho ve **todo lo comprometido liquidado**, pero no obtiene más actividades de las que programó.

## Interacciones evaluadas

| Elemento | Interacción |
|---|---|
| Ayudantes | El límite amplía el tiempo de búsqueda automática; no el tope de ayudantes |
| Intervalos (3/2,5/1,5/1/0,75/0,5 s) | Con intervalos cortos el tope de 100 por especie y hora se satura rápido; ampliar el límite añade poco al conocimiento por especie |
| Avistamientos | Más horas = más avistamientos; no se multiplican fósiles por ayudante |
| Rendimientos decrecientes | `k = k₀/(1 + c/100)`: el límite ampliado no regala conocimiento |
| Museo | Conserva 8 h |
| Instalaciones | Más huecos dan sentido a cola + límite largo |
| Colas | Independientes del límite pasivo |

## Perfiles [A][H]

Operaciones diarias por perfil en la etapa de África (cuatro modalidades disponibles):

"""+Tb(['Perfil','Sesiones','Ops/día','Neto breves £','Neto largas £','Neto total £','Huecos-hora','Seg. interacción','Neto/min interacción','% largas','% del intensivo'],[(p['perfil'],p['sesiones'],p['ops_dia'],p['neto_breve'],p['neto_largas'],p['neto_total'],p['horas_hueco'],p['seg_interaccion'],p['neto_por_min'],p['pct_largas'],p['pct_vs_intensivo']) for p in prof])+"""
Lectura:

- El **intensivo** obtiene más valor absoluto (3.313 £/día) por más sesiones y más breves: ventaja legítima.
- El **casual** consigue el 20 % del neto del intensivo con el 25 % de sus sesiones; **por sesión** retiene ≈ 80 %, y es el perfil con mayor valor por minuto de interacción (389) porque la mitad de su valor viene de modalidades largas que no exigen presencia. No pierde ninguna oportunidad: toda modalidad desbloqueada está a su alcance.
- **Fauna** y **Museo** se apoyan en objetivos (Fauna local, Censo nocturno; Abastecimiento y Geológica) que no dependen de las breves.
- **Completista**: la variedad de objetivos (12) amplía la colección sin exigir más sesiones.
- Ningún perfil necesita un horario real: las operaciones largas se pueden lanzar a cualquier hora; la Nocturna solo es «de noche» por su duración.

Los neto diarios usan el neto de la breve de referencia (Balkans £160) y los netos medios de cada modalidad del doc 09; son aritmética, no simulación [S].
""")

# ---------------------------------------------------------------- 17 compatibilidad
W('17-compatibilidad.md', "# 17 · Compatibilidad\n\n"+CAB+"\n## Matriz de integración con D.3, E.5 y el motor\n\n"+Tb(['Elemento','Origen','Estado','Relación','Nota'],INTEG)+"""
## Equipo

| Efecto actual [C] | Aplica a modalidades nuevas |
|---|---|
| Collar de concha: +5 % libras | Sí, sobre el retorno de libras (una vez) |
| Brújula de latón: +4 % conocimiento | Sí, sobre el retorno de conocimiento |
| Gorra de pluma / mochila resistente: +6 pp / +3 pp de botín | **No**: las modalidades usan tablas propias, no `rollLoot` (D4-16) |
| 12 recetas equipables (E.5) | Revisar con E.8 si alguna toca expediciones |

## Lo que no cambia

Relictos (mecánica, pistas, probabilidades), legendarios, catálogos de especies y coleccionables, ruta de Caravana, producción de ayudantes, probabilidades efectivas, valores económicos de E.5B.

## Compatibilidad con E.5

- ECO-P2 (una oportunidad preferente por sesión): las actividades largas reducen decisiones por sesión; no la contradicen.
- Compras de investigación: el coste de las modalidades sale de libras y materiales, no de conocimiento.
- Fósiles: los extraordinarios previos a Norteamérica se anotan aparte; el filtro diferenciado sigue vigente para el resto.
- Subvenciones y conocimiento automático: E.6 deberá comparar por separado el tramo de subvenciones, el conocimiento automático y la rentabilidad de actividades (recomendación de E.5).
""")

# ---------------------------------------------------------------- 18 pruebas
W('18-pruebas-aceptacion.md', "# 18 · Pruebas de aceptación\n\n"+CAB+"""
Se ejecutan sobre **guardados sintéticos** generados por el arnés; nunca se modifica un guardado real (AT-48). Formato Dado / Cuando / Entonces. Datos en `20-csv/pruebas.csv`.

"""+Tb(['Id','Área','Dado','Cuando','Entonces','Tipo'],[(p['id'],p['area'],p['dado'],p['cuando'],p['entonces'],p['tipo']) for p in PRUEBAS])+"""
## Cobertura respecto al encargo

Compra de investigación (1–2) · modalidad bloqueada (3–4) · disponible (5–6) · capacidad (7–8) · reserva (9–10) · cola llena (11) · cancelación (12–14) · fin automático (15) · liquidación única (16) · informe pendiente y leído (17–19) · recarga y cierre inesperado (20–21) · exportar/importar (22) · ausencias 8/10/12/24/72 h (23–27) · actividades heredadas (28–31) · regreso a continentes (32) · cartografía (33–36) · extraordinarios (37–38) · límite offline (39–40) · cola y reloj (41–43) · equipo y descuentos (44–46) · regresión (47).
""")

# ---------------------------------------------------------------- 22 interfaz
W('22-propuestas-interfaz.md', "# 22 · Propuestas conceptuales de interfaz\n\n> Esquemas orientativos para móvil. **No es la interfaz definitiva**; no se modifica la interfaz actual.\n\n"+CAB+"""
## Informe de resultados (tarjeta única al volver)

```
┌──────────────────────────────────┐
│ Cuaderno de campo · Tu regreso   │
│ Ausente 9 h 40 min               │
├──────────────────────────────────┤
│ ✦ Hallazgos destacados (2)       │
│   · Ámbar fósil                  │
│   · Pieza de mapa: África 10/10  │
├──────────────────────────────────┤
│ ▸ Astillero (3 actividades)      │
│   Expedición nocturna · Censo    │
│   8 h · huellas ×6 · +£450       │
│   Estudio local · Flora · 45 min │
│ ▸ Excavaciones (1)               │
│ ▸ Aún en curso (1)  · Gran 14 h  │
│ ▸ En cola (2)                    │
│ Ya en tu inventario              │
│ [ Cerrar ]        [ Historial ]  │
└──────────────────────────────────┘
```

## Selector de modalidad

```
Astillero · Programar            Cola 1/2
 ( ) Breve            2–15 min
 (•) Estudio local    45 min    £120
 ( ) Extendida  🔒 Falta «Logística de campo»
 ( ) Nocturna   🔒 Falta «Guardias nocturnas»
Objetivo: [Flora local ▾]   Reserva: £120 · pergamino ×2
[ Programar ]
```

## Panel de colas

```
Astillero III        Huecos 3/3   Cola 1/1
 1 ▶ Nocturna · Censo      quedan 5 h 12 min
 2 ▶ Campaña · Regional    quedan 1 h 40 min
 3 ▶ Estudio local         quedan 12 min
 ⏳ Largo recorrido  (empieza al liberarse un hueco)  [ ↑ ] [ ✕ ]
```

La cancelación de una actividad en curso pide confirmación e indica exactamente el reembolso.
""")

# ---------------------------------------------------------------- 23 instrucciones
W('23-instrucciones-bal01e6.md', "# 23 · Instrucciones para BAL-01E.6\n\n"+CAB+"""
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
""")

# ---------------------------------------------------------------- 24 riesgos
W('24-riesgos-decisiones.md', "# 24 · Riesgos y decisiones pendientes\n\n"+CAB+"""
## Riesgos

| Id | Riesgo | Impacto | Mitigación |
|---|---|---|---|
| R1 | Las libras de retorno inflan una economía con ingresos ya excesivos | Alto | Valor/coste ≈ 1; E.6 simula antes de integrar |
| R2 | Doble abono en la migración | Alto | Ledger unificado + AT-28 a AT-31 |
| R3 | Capacidad doble (nodos históricos + nivel) | Medio | Documentado en 14; validar con E.5B |
| R4 | Límite offline mayor vuelve a subir conocimiento | Medio | Solo búsquedas; rendimientos decrecientes |
| R5 | Presupuesto cartográfico percibido como límite arbitrario | Medio | Mostrarlo en la interfaz con el contador de 24 h |
| R6 | Reloj del dispositivo manipulado | Medio | Misma exposición actual; guardas de retroceso |
| R7 | El informe oculta un hallazgo | Bajo | Franja de destacados y historial |
| R8 | Cola excesiva por hueco | Medio | Cola por instalación |
| R9 | `n_logistica_1` acumula dos efectos | Bajo | Justificado; cambiar a nodo propio si se prefiere (97 → 98) |
| R10 | Muestras pequeñas de E.5 (7/3/1; 30 semillas pendientes) | Medio | Tratar los plazos como [E] |

## Decisiones pendientes del propietario

| Id | Decisión | Recomendación |
|---|---|---|
| DP-01 | ¿Cola por instalación (recomendada) o por hueco (hipótesis)? | Por instalación |
| DP-02 | ¿Extendida habilitada por `n_logistica_1` o nodo propio? | Reutilizar |
| DP-03 | ¿Largo recorrido en Norteamérica o más tarde? | Norteamérica |
| DP-04 | Retornos de libras: neutros (propuesta) o menores | Neutros |
| DP-05 | ¿Museo conserva 8 h con límites 10/12? | Sí |
| DP-06 | Tope extraordinarios 0,5 %/operación | Aceptar y simular |
| DP-07 | Presupuesto cartográfico 4/4/3 | Aceptar y simular |
| DP-08 | Cancelación en curso proporcional | Aceptar |
| DP-09 | Informe: máximo de 3 destacados | Aceptar |
| DP-10 | Estudios especializados (C = 100) | Delegar en E.5B |
""")
print('B OK')
