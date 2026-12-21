# Especialización a 180, 365 y 540 días · AIS

## Alcance

Estos ensayos de presupuesto no son partidas completas. Se hicieron 18 continuaciones aisladas desde tres cortes reales del simulador (regular 29 y 31 al día 60 y regular 29 al 90). Se cruzan tres calendarios futuros y dos políticas de taller. Las observaciones a días 180, 365 y 540 proceden de la misma trayectoria y no son independientes. Los perfiles alternativos de esta prueba cambian la frecuencia de sesiones futura. No representan la historia anterior de un jugador casual o intensivo. [Detalle de los cortes](ais.csv) y [registros individuales](ais/).

Se cargan dinero, K, prestigio, inventario, regiones, investigaciones y muestras existentes. No se conceden recursos adicionales. Se congela la geografía, se aplican S2 y el ingreso zoológico limitado a ocho horas por intervalo y se excluyen otros flujos de Campo, comercio, expediciones y órdenes anteriores pendientes. No se contabilizan gastos ordinarios de publicaciones ni viajes. El presupuesto resultante es favorable en libras y conservador en hallazgos incidentales y K. Los cálculos no cierran I01–I15 ni demuestran solvencia general.

En cada sesión se intenta una excavación en el sitio accesible de mayor tasa histórica de cráneo, con fórmula P3 corregida, cupos y cobro al vencimiento observado. El coste se descuenta antes del sorteo. La orientación craneal exige tecnologías y ausencia de cráneos en inventario. Se construye a lo sumo un nivel con prioridad al menor. Se prueban monografías, réplicas, salas y exposición especial solo con margen. Después de los 30 V cesan las excavaciones. Las tiradas se emparejan por semilla y número de orden. Las reglas de inscripción en la primera sesión contemplan n_montaje_na, paleontologia_3 y n_equip_4 cuando hay acceso. No se simula cambio de continente ni se gasta para perseguir un día objetivo.

## Ronda acotada de ajuste

La política de equipo podía tener recursos para fabricar un engranaje sin fabricarlo. En la variante taller se solicita ese componente intermedio si falta y ya se puede fabricar el abrigo tras obtenerlo. Se mantienen precio, anatomía, tasas y bono S5. El comparador base intenta el abrigo con las existencias de partida. Esta es una corrección de prioridad de prueba, sin recetas o ayudas nuevas.

| Corte regular | Calendario posterior | Primer V, base / taller | Día de 30 V, base / taller | Ahorro bruto del abrigo |
|---|---|---|---|---|
| 29, día 60 | Regular | 69 / 66 | 261 / 261 | £25.715 sobre 695 órdenes en taller |
| 31, día 60 | Regular | 69 / 69 | 255 / 255 | £0 |
| 29, día 90 | Regular | 76 / 76, ya observado | 211 / 211 | £0 |

En la primera pareja el ahorro neto de saldo al día 540 fue £25.101,60. El coste del abrigo también compite por seis fragmentos. En los otros dos cortes la intervención no dio acceso al abrigo. Hay que mostrar la cadena completa de requisitos y comprobar si el jugador la usa antes de abaratarla.

El calendario regular especializado termina los 30 V antes del rango propuesto de días 300–540. Influye especialmente la cantidad de cráneos, dientes y fragmentos ya obtenidos en la partida integral. El calendario casual desde la regular 29 al día 60 llegó a 30 V el 510 y el intensivo el 147. Con el mismo corte y ritmo regular quedaron 77 huellas y 5 garras al final de la variante taller. No se deduce una tasa poblacional a partir de estos contrastes.

Se repitió la orden puntual de Canadá con el motor en seis copias del simulador. [Registro del Taller](taller.json). En 29/60, tras comprar el nodo de £1.040, la fabricación del engranaje habilitó el abrigo. La reserva de £750 pasó a £713 con la misma semilla y 660 segundos. La recarga conservó el precio cobrado. El ahorro cubre las libras del nodo en 29 órdenes, sin valorar materiales ni K. En 31/60 y 29/90 faltaron respectivamente seis y tres fragmentos incluso después de preparar el engranaje. Recomendación para el traslado del bloque 6. Conviene presentar el origen de los componentes y reservar explícitamente los materiales al confirmar. Mantener el descuento del 5 %.
