# El Gran Atlas · Cierre experimental de BAL-01

**Recomiendo cerrar BAL-01 con reservas.** Mantener la candidata integral congelada en BAL-01E.10 para el traslado por bloques. En las pruebas ejecutadas no se identificó una condición bloqueante. La amplitud de la muestra tardía, la adopción voluntaria de colas y las pruebas de recuperación en móvil limitan el alcance de esta recomendación. Queda pendiente la aceptación del propietario. BAL-02 no ha comenzado.

[Consolidado Excel](consolidado.xlsx) · [20 criterios de aceptación](criterios.csv) · [Plan de integración](integracion.md) · [Método y reproducción](metodo.md)

## Qué se comprobó

| Día | Casual | Regular | Intensivo | Comparadores adicionales |
|---|---:|---:|---:|---|
| 7 | 20 | 30 | 20 | Arranque de la candidata |
| 30 | 3 | 3 | 3 | Motor V5.7.2, semilla 29 de cada perfil |
| 60 | 1 | 2 | 1 | Sin desarrollo paleontológico, regulares 29 y 31 |
| 90 | 1 | 1 | 0 | Sin desarrollo paleontológico, regular 29 |
| 180 | 0 | 1 | 0 | Solo candidata |
| 365 y 540 | 0 | 0 | 0 | Solo especialización aislada |

Las columnas de perfil cuentan partidas integrales con la candidata en cada corte. Los 70 arranques combinan perfil y semilla, con 30 semillas numéricas distintas. El [piloto](piloto.md) se amplió por etapas desde los guardados sintéticos. El tramo regular 29 del día 60 al 90 requirió 338 segundos de pared con desarrollo y 233 sin él. Repetir solo esos dos tramos en 70 casos al mismo coste supondría unas 11 horas de ejecución en serie. Se priorizaron el arranque, los pares que divergen tras Norteamérica y una continuación larga. [Tiempos y huellas de guardado](manifest.csv).

## Resultados que orientan la decisión

- **Arranque.** 30 de 30 regulares publicaron en tres días y 17 de 20 casuales en siete. La primera salida regular tuvo mediana de tres días y el primer ascenso de cuatro. Al séptimo día la mediana regular alcanzó seis obras, 13 P y £7.204. El saldo osciló entre £4.179 y £10.799, con p10 de £5.516, p90 de £8.914 y desviación de £1.416.
- **Territorios.** Las tres regulares visitaron Asia los días 6, 8 y 9 y África los días 26, 26 y 28. Dos llegaron a Norteamérica los días 55 y 56. El 2/3 dentro de la ventana de Asia queda por debajo de la referencia del 80 % por una llegada temprana. Conservar acceso por requisitos. El casual 29 seguía en Asia al día 90 con 35 P y 1.618.543 K. Revisar si el jugador entiende cómo conseguir prestigio. El intensivo 29 seguía en África al día 60 con 107 P.
- **Dinero y ciencia.** Al día 30 la regular 29 pasó de £1.128.106 en control a £69.178 en candidata. El ingreso del Museo pasó de £1.085.411 a £18.123. Es una comparación del conjunto de reglas con una semilla. Al día 60 la mediana regular fue £185.523, 140 P y 700.508 K. El saldo representó el 36,9 % de los cargos acumulados. Ambas partidas gastaron al menos 1,69 millones de K. La intensiva 29 conservó solo 1.709 K. Evitar una reducción general del conocimiento por el saldo casual. No se observó una racha regular superior a siete días atribuida a K por el controlador.
- **Coste de la paleontología.** La regular 29 comenzó a excavar el día 57 y logró su primer V el 76. Llegó a Sudamérica el 78 frente al 79 sin desarrollo. Al día 90 tenía £95.529,56 menos y cuatro puntos menos de prestigio. Las decisiones alternativas y las tiradas posteriores también varían. Este par no permite aislar el efecto causal del prestigio. [Comparación completa](progresion.md).
- **Actividad y Museo.** Al día 90 la regular 29 registró 884 viajes breves, 251 operaciones largas, 220 piezas, 20 expuestas y un sello. Obtuvo cuatro legendarios y nueve indicios, sin relictos. El Museo aportó el 3,85 % de los ingresos y el bloque nuevo sumaba 2,637 puntos porcentuales al corte. La ocupación fue 14,35 % en Astillero, 7,32 % en Caravana, 0,80 % en Prospecciones y 1,29 % en Excavaciones. La política deja huecos entre sesiones. Elevar la capacidad no está justificado.

## Juego avanzado

**La regular 29 completó los 30 V el día 134**, 77 días después de la primera excavación. Visitó Oceanía el 97 y los Polos el 111. El tramo de 90 a 180 días duró 723 segundos de pared. Al día 180 había 327 obras, 63 investigaciones adquiridas, 457 P, £760.160 y 1.236.649 K. De £4.393.626 de ingresos, £130.681 procedían del Museo (2,97 %). A los 12,5 puntos históricos se añadieron 5,6 nuevos. Había nueve sellos, cuatro monografías paleontológicas y ninguna réplica.

Es la principal reserva de ritmo. La política intenta una excavación en cada sesión que puede pagarla y sigue haciéndolo tras completar el catálogo. Hubo 427 órdenes de excavación (426 liquidadas y una en curso), 154 de ellas posteriores al día 134. Se comprobaron los 150 pagos de nivel, cinco por muestra y en orden. Al día 180 sobraban 1.542 dientes y 130 cráneos, mientras que quedaban cuatro garras. Las 120 huellas representan el 55,3 % del total rastreado, frente al 4,8 % de las garras. El excedente final incluye 46 días posteriores a la última reconstrucción. Antes de cambiar AT26 o las tasas, repetir con menor frecuencia de excavación y medir existencias al completar el último V. Una partida optimizada no permite fijar la mediana de la población.

Los [18 ensayos de especialización](avanzado.md) parten de tres estados regulares. Con calendario regular dedicado completaron 30 V entre los días 211 y 261, antes de la ventana orientativa de 300–540. Congelan la geografía y omiten otros gastos. Se mantienen aparte de los percentiles integrales. La única ronda de ajuste cambió la prioridad de fabricación del engranaje en el ensayo. En la [prueba pareada de Taller](taller.json), una de tres situaciones permitió bajar el coste de £750 a £713. Las otras dos carecían de fragmentos. Explicar las dependencias de la receta y mantener su precio.

![Progresión observada en la regular 29](progresion.svg)

## Configuración recomendada

Conservar [config.json](config.json), congelado en b4299506, y los 386 registros de [parámetros JSON](parametros.json) y [CSV](parametros.csv). Incluyen referencia, candidata, recomendación, motivo, evidencia y ubicación. Los valores recomendados coinciden con la candidata. Aplicar S5 con el descuento del 5 % del abrigo, I–V con AT26 y Museo moderado E.9. Conservar los beneficios históricos. Limitar los nuevos a 10 puntos porcentuales en conjunto. Las réplicas no consumen dientes, cráneos ni fragmentos. Familias y gabinetes no otorgan prestigio adicional. Las monografías paleontológicas conceden hasta cinco puntos en total. Mantener Q0 y reservar ampliaciones por coronas para MON-01.

## Dictamen por mecánica

| Indicador y mecánica | Dictamen | Evidencia y prueba pendiente |
|---|---|---|
| I01 · Cuaderno y primer logro | Aprobado experimentalmente | [Hitos](hitos.csv). Verificar comprensión del primer objetivo con jugadores. |
| I02 · Cartografía, permisos y visitas | Aprobado con reservas | [Cortes](cortes.csv). Aumentar la muestra tras África y revisar el retraso casual. |
| I03 · Instalaciones y Campamento | Aprobado con reservas | [Acceso y compra](activos.csv). Contrastar niveles no elegidos con jugadores. |
| I04 · Investigaciones | Aprobado con reservas | [Oferta](oferta.csv) y [rachas por K](bloqueos.csv). Separar coste de utilidad percibida. |
| I05 · Economía, comercio, conocimiento y prestigio | Aprobado con reservas | [Fuentes y gastos](fuentes.csv), [prestigio](prestigio.csv) y [pares](pares.csv). Revisar acumulación y coste de oportunidad. |
| I06 · Equipamiento S5 | Aprobado con reservas | Primera prenda regular el día 5 en las tres del piloto. Probar el descubrimiento del abrigo. |
| I07 · Expediciones y liquidación | Aprobado con reservas | [Frecuencias y recompensas](ordenes.csv) e [informes](informes.csv). Contrastar retorno tras ausencias largas. |
| I07 · Uso de colas | Pendiente de validación jugable | [Ocupación](ocupacion.csv). Medir reservas espontáneas por actividad con tres sesiones. |
| I08 · Colecciones y sellos | Aprobado con reservas | Comparar exposición temprana y tardía sin forzar la última pieza. |
| I09 · Reconstrucción progresiva | Aprobado con reservas | Medir los 30 V con gastos continentales y con otros ritmos. |
| I10 · Fórmula del Museo | Aprobado experimentalmente | [Términos](detalle.csv). Repetir topes con bonificaciones históricas al trasladar. |
| I10 · Réplicas y monografías opcionales | Pendiente de validación jugable | Observar su elección en competencia con otros usos de las piezas. |
| I11 · Hallazgos extraordinarios | Aprobado experimentalmente | Tasas autorizadas contrastadas por regla. La muestra integral no estima con precisión eventos raros. |
| I12 · Materiales y excedentes | Pendiente de validación jugable | [Consumo y cobertura](materiales.csv) e [inventario](inventario.csv). Medir usos voluntarios de huellas y garras. |
| I13 · Producción offline | Aprobado con reservas | Repetir 8/10/12 h en dispositivo con suspensión y recarga. |
| I14 · Decisiones por sesión | Pendiente de validación jugable | Comparar los minutos programados y las decisiones del controlador con sesiones reales. |
| I15 · Guardado e integridad | Aprobado con reservas | [Pruebas](pruebas.json). Probar migración, exportación e interrupción en mitad de reserva y cobro. |

[Medianas](resumen.csv) · [Percentiles, extremos, dispersión y datos ausentes](distribucion.csv) · [Guardados y resultados por semilla](runs/)

Los 33 controles registrados pasaron. Se conciliaron 111 cortes. De los 20 criterios, cinco se aprobaron experimentalmente, doce con reservas y tres quedan pendientes de validación jugable. Ninguno se clasificó como «Requiere corrección antes de integrar».

Las ventanas estadísticas de D.8 sirven para detectar desviaciones. El cierre con reservas aplica las precisiones de E.10 y no acredita todos los umbrales originales. Antes de integrar cada bloque deben repetirse sus controles y detenerse ante pérdida de datos, abonos duplicados, existencias negativas, bloqueo permanente, incumplimiento de decisiones o regresión grave. Se conserva la separación entre simulador y aplicación. No se modificaron main, www ni partidas reales y no se generó APK.
