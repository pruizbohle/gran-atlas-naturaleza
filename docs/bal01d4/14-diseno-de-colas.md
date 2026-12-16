# 14 · Diseño de colas

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Regla (D4-10)

Cola **limitada y por instalación**, ampliada solo con mejoras de instalación: niveles I y II sin cola, III 1, IV 2, V 3. El jugador elige cada actividad de antemano: **no existe repetición automática**.

## Por hueco o por instalación (evaluación)

La hipótesis del encargo (cola por hueco: 0/0/1/2/3) se evaluó frente a la cola por instalación con la misma serie:

| Instalación | Nivel | Huecos | Cola por instalación | Programadas máx. (recomendada) | Cola si fuera por hueco | Programadas máx. (por hueco) |
|---|---|---|---|---|---|---|
| Astillero | I | 2 | 0 | 2 | 0 | 2 |
| Astillero | II | 3 | 0 | 3 | 0 | 3 |
| Astillero | III | 3 | 1 | 4 | 3 | 6 |
| Astillero | IV | 4 | 2 | 6 | 8 | 12 |
| Astillero | V | 4 | 3 | 7 | 12 | 16 |
| Caravana | I | 1 | 0 | 1 | 0 | 1 |
| Caravana | II | 2 | 0 | 2 | 0 | 2 |
| Caravana | III | 2 | 1 | 3 | 2 | 4 |
| Caravana | IV | 3 | 2 | 5 | 6 | 9 |
| Caravana | V | 4 | 3 | 7 | 12 | 16 |
| Prospecciones | I | 1 | 0 | 1 | 0 | 1 |
| Prospecciones | II | 2 | 0 | 2 | 0 | 2 |
| Prospecciones | III | 2 | 1 | 3 | 2 | 4 |
| Prospecciones | IV | 2 | 2 | 4 | 4 | 6 |
| Prospecciones | V | 3 | 3 | 6 | 9 | 12 |
| Excavaciones | I | 1 | 0 | 1 | 0 | 1 |
| Excavaciones | II | 2 | 0 | 2 | 0 | 2 |
| Excavaciones | III | 2 | 1 | 3 | 2 | 4 |
| Excavaciones | IV | 3 | 2 | 5 | 6 | 9 |
| Excavaciones | V | 3 | 3 | 6 | 9 | 12 |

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
