# BAL-01E.0–3 · Evaluación controlada

**C1 y C4L son los comparadores prioritarios del Cuaderno.** Las semillas regulares 29 y 31 ganaron una monografía al día 7 con cada variante. C1 descuenta ambas monedas durante los primeros tres expedientes elegibles. C4L reduce solo libras en las dos etapas finales y conserva la demanda de conocimiento por publicación. R4 adelantó el ascenso en la semilla 29, que llegó al requisito de cuatro puntos sin una quinta publicación. Las pruebas dirigidas confirmaron cinco recompensas nuevas de prestigio con acreditación única por hito. Compilar Atlas conserva su recompensa repetible en el control original.

**M3 en rutas relevantes reduce la espera modelada y consigue el mapa en partidas ordinarias.** En Norte, la mediana y el p95 pasan de 142 y 227 a 19 y 30 expediciones. Las dos semillas M3 fabricaron el mapa de Asia y compraron la acreditación antes del corte de siete días. La visita efectiva quedó censurada en ambas. Dar la misma tirada a Costa favorece repetir la expedición corta por horas de ranura. La prueba de 80 viajes por variante corroboró que la extracción dirigida de M3 se añade al botín ordinario.

**A2 aísla el intervalo y A4 permite conservar un cupo de respaldo.** En cuatro horas sintéticas con mejoras cargadas, el intervalo británico de 3 s redujo los avistamientos de 12.894 a 2.129. La trayectoria regular A4 de la semilla 29 repitió todos los indicadores de la base al día 7. Los cupos de A3 y A4 quedaron por encima del máximo registrado en ese estado. En África, el cupo A3 redujo el resultado de 6.444 a 5.761 respecto de A2/A4. Las compras de uno o pocos ayudantes en arranque exponen mal este efecto. La comparación regular temprana necesita partidas en las que ya se hayan adquirido las mejoras que activan los límites.

## Comparación regular al día 7

Los pares corresponden a las mismas semillas y a los mismos calendarios. Las cifras en cada celda corresponden a las semillas 29 y 31 en ese orden. Los conteos territoriales separan puesta en inventario, acreditación y visita.

| Configuración | Monografías | Rango | Mapas Asia | Acreditaciones Asia | Visitas Asia |
| --- | --- | --- | --- | --- | --- |
| Base | 4 / 5 | 1 / 2 | 0 / 0 | 0 / 0 | 0 / 0 |
| C1 | 5 / 6 | 2 / 2 | 0 / 0 | 0 / 0 | 0 / 0 |
| C4L | 5 / 6 | 2 / 2 | 0 / 0 | 0 / 0 | 0 / 0 |
| M3 | 4 / 5 | 1 / 2 | 1 / 1 | 1 / 1 | 0 / 0 |
| Combinado C1 + R4 + A4 + M3 | 5 / 6 | 2 / 2 | 1 / 1 | 0 / 0 | 0 / 0 |

El combinado conservó la mejora de publicaciones y obtuvo ambos mapas. Coincidió con un ascenso adicional frente al control de la semilla 29. Las diferencias de producción automática fueron +12 y −1 avistamientos al combinar paquetes. El controlador compró tres investigaciones en cada combinada, frente a seis con M3 solo. La acreditación ya apareció en las dos M3 aisladas y quedó censurada en las combinadas. El resultado establece una diferencia entre fabricar mapa y avanzar territorialmente. Estas trayectorias permiten revisar la selección de compras y la exposición a la automatización, con solo dos observaciones y varias reglas que interactúan.

## Cobertura y límites

- Base regular con 30 semillas al día 1, dos series a 14 días y la serie BAL-01B.3 de la semilla 29 a 30 días. Esa trayectoria alcanzó Asia alrededor del día 19 y cerró con 176 especies, 27 monografías, 21 regiones desbloqueadas y rango 4. La repetición base disponible para esa semilla coincide con los cortes históricos en todos sus indicadores.
- Los finalistas C1, C4L, M3 y el combinado tienen dos semillas regulares al día 7. El resto aporta cortes exploratorios, con una prueba casual y una intensiva al día 1 para la base, C1, M3 y el combinado. El libro muestra el tamaño por métrica y horizonte. Los percentiles interpolados con n muy pequeño describen esas observaciones.
- El CSV de hitos contiene censura a la última sesión completada de la ejecución. Los cortes guardados durante una ejecución interrumpida aparecen con `checkpointOnly=true`; sus métricas que requieren trazas se dejan vacías. Los cambios de flujo de acciones pueden cambiar el consumo posterior del generador, aun con la misma semilla.
- Las probabilidades de mapa corresponden a viajes de una ruta/modalidad repetida y condiciones constantes. Las horas de ranura y el coste esperado describen expediciones del modelo. El calendario, el tiempo activo y los requisitos intermedios pertenecen a la campaña. Las colas, decisiones, monedas e hitos censurados se pueden inspeccionar en las trazas JSON.
- La política mide un controlador regular de objetivos visibles. La relevancia para un jugador de Campo, la frecuencia de las nuevas fuentes de prestigio, la saturación bajo más equipamiento y la expansión posterior a Asia requieren observaciones adicionales. La comparación continental de costes queda en reserva hasta definir una clasificación estable para especies multirregionales.

## Decisiones para revisión

Conservar base como control común. Llevar C1, C4L y R4 a una comparación con prioridad territorial fija. Usar A2 para aislar el intervalo y medir A4 en estados donde el cupo pueda actuar. Comparar M1 y M3 en rutas relevantes con seguimientos separados de mapa, acreditación y visita. Para la revisión previa a BAL-01E.4, registrar en futuros ensayos frecuencia de oferta y compra por método, fuentes de prestigio acreditadas por especie o hito, y dependencias de objetos e investigaciones entre mapa y visita. La matriz incluye las decisiones individuales y sus fundamentos.

## Archivos y reproducción

- [Calibración e integridad](calibracion.md) · [Configuraciones y parámetros](configuraciones.json) · [Resultados E.1](cuaderno.md) · [Resultados E.2](automatizacion.md) · [Resultados E.3](cartografia.md).
- [Excel consolidado](consolidado.xlsx) · [JSON con trazas](resultados.json) · [Semillas](por-semilla.csv) · [Agregados](agregados.csv) · [Pareadas](pareadas.csv) · [Hitos](hitos.csv) · [Curvas](curvas.csv) · [Interacciones](interacciones.csv) · [Decisiones](decisiones.csv).
- El motor `f999f694` y la referencia `e0222d25` comparten el árbol `www` `bb48083b9eab24f946936ee74f481cff6979b026`. Las variantes solo existen en la máquina virtual del arnés y se identifican por configuración, versión y hashes. Los comandos de calibración permiten reproducir cada trayectoria.
