# BAL-01B.3 · Validación del simulador y diagnóstico cuantitativo

El Cuaderno, Corresponsal, la navegación europea y las acreditaciones cartográficas se verificaron con acciones ordinarias sobre el motor de `f999f6940f81a8542f16db43f3864d4bf54d383e`. Las pruebas dirigidas muestran que conseguir una acreditación y poder visitar una región son hitos distintos.

## Resultados comparables

La cohorte regular del día 1 utilizó las mismas 30 semillas para la política original y la de objetivos visibles. La mediana de especies descubiertas fue 29,5 con la original y 24,5 con objetivos. La mediana de identificadas fue cero en ambas. La política de objetivos se dedica antes al Astillero y al Cuaderno y adquiere una mediana de tres investigaciones frente a siete. Ninguna de las 60 partidas del día 1 tenía aún una parte de Asia. Las políticas equilibrada y geográfica se conservan como referencia histórica con dos semillas tempranas.

| Semilla 29, día 7 | Descubiertas | Identificadas | Monografías | Prestigio | Regiones | Partes de Asia |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original | 33 | 1 | 0 | 0 | 1 | 0 |
| Equilibrada | 33 | 12 | 0 | 0 | 1 | 0 |
| Geográfica | 33 | 6 | 0 | 0 | 1 | 0 |
| Objetivos visibles | 86 | 5 | 4 | 4 | 5 | 2 |

Al día 7 la política de objetivos ejecutó las operaciones de Cuaderno hasta publicación, fabricación en la prueba dirigida y navegación europea en la corrida. Su siguiente ascenso seguía pendiente por un punto de prestigio en el corte del día 7. Este corte usa una sola semilla. Los días 3 comparables entre original y objetivos tienen dos. Las fechas de objetivos ausentes se mantienen censuradas mediante el último horizonte observado.

## Qué explica el volumen de Campo

La corrida de control volvió a registrar 135.067 avistamientos. Hubo 401 manuales, 2.562 automáticos con hora virtual dentro de las sesiones y 132.104 automáticos con hora virtual de ausencia. El motor procesó dentro de las sesiones 129.783 avistamientos automáticos, incluidos intentos atrasados. Clasificar únicamente por hora de procesamiento atribuiría al juego activo gran parte de la producción offline.

De los 788.736 puntos acreditados dentro de llamadas automáticas, 773.246 corresponden a la hora virtual de ausencia. Las llamadas manuales aportaron 2.358 puntos. Las decisiones y las recompensas ajenas a esas llamadas explican la diferencia con el saldo final de 786.904. El registro por fuente enumera las operaciones que permanecen pendientes de conciliación exhaustiva.

## Pruebas dirigidas y límites

- Verifiqué la secuencia de las cinco etapas, los débitos de £1.660 y 16.600 de conocimiento por expediente y el primer ascenso ordinario. Monografías, hitos de récords y conductas pueden combinarse para reunir el prestigio. [Cuaderno](cuaderno.md) · [Prestigio](prestigio.csv)
- El ensayo ordinario acreditó Asia y África y compró Navegación al Nuevo Mundo desde Europa. Entrar a Asia pide al menos 10 de prestigio y entrar a África 53. El Atlántico exigía 116 y quedó bloqueado en la prueba. [Cartografía](cartografia.md) · [Distribuciones](mapas-distribuciones.csv)
- Se contrastaron cuatro actividades ya iniciadas durante siete ausencias. Expedición y Caravana se liquidaron por reloj. Excavación y prospección conservaron su reclamación y pagaron una vez tras recarga. [Ausencias](ausencias.md)
- El motor y las partidas del repositorio se conservaron. La sensibilidad distingue partidas archivadas y estados sintéticos. Sigue pendiente medir las modalidades de cada actividad y las contribuciones causales de todos los eventos, fondos y hallazgos. [Automatización](automatizacion.md) · [Fuentes de conocimiento](conocimiento-fuentes.csv)

## Datos para BAL-01E

[CSV por semilla](por-semilla.csv) · [CSV agregado](agregados.csv) · [JSON con trazas](resultados.json) · [Excel con curvas](consolidado.xlsx) · [Metodología de políticas](politicas.md)

Las comparaciones más informativas para BAL-01E son coste acumulado del Cuaderno frente a capacidad de convertir conocimiento en libras, cadencia automática frente a resultados manuales, y accesibilidad de Norte frente al número de salidas necesarias para un mapa. La evolución del rango institucional y las transiciones deben analizarse con eventos de primera adquisición y fechas censuradas. El protocolo de reanudación exacta y una cohorte completa para los horizontes de 14 y 30 días siguen pendientes.

Al día 14, la extensión de objetivos visibles en la semilla 29 alcanzó **rango 3**, 13 de prestigio, 11 monografías, 10 regiones y siete fragmentos de Asia. La corrida ya demuestra ascenso dentro de sesiones. La diferencia entre los 13 puntos de prestigio y las 11 publicaciones muestra que la trayectoria no depende exclusivamente de monografías.

La segunda prueba dirigida comprobó además la entrada física a **Asia, región HX-03-13**, partiendo de un guardado ordinario con diez puntos de prestigio. África y Norteamérica conservan sus bloqueos geográficos documentados. Las suites existentes aprobaron 8 casos de cartografía y 5 de ascensos y requisitos institucionales. [Traza de entrada](entrada-asia.json)

La versión inicial de objetivos acabó el día 30 con 29 monografías, 31 de prestigio, rango 4 y el mapa asiático fabricado. Había dejado pendiente Cartografía de Asia dando prioridad al Cuaderno. Corregí esa decisión en una variante explícita y verifiqué con el guardado ordinario que compra la acreditación en su primera sesión y entra en Asia. La comparación conserva la trayectoria que reveló el error. [Diagnóstico de políticas](politicas.md) · [Prueba de prioridad territorial](prioridad-prueba.json) · [Registro de bloqueos](bloqueos.csv)

La diferencia pareada del día 1 fue de cuatro descubrimientos menos en la mediana al pasar a la primera política de objetivos. Hubo menos descubrimientos en 26 de 30 semillas y más en cuatro. La identificación mejoró en dos y empató en 28. [Diferencias por semilla](diferencias-pareadas.csv) · [Requisitos y resultados por transición](transiciones.csv)

En la repetición desde cero con la prioridad corregida, la semilla 29 conservó exactamente los cortes anteriores al mapa hasta el día 14. En la sesión 63 fabricó el mapa y compró Cartografía de Asia. En la sesión 64, unos 19 días después de la primera apertura, visitó HX-03-13. Al día 30 tenía 176 especies descubiertas, 27 monografías, 21 regiones desbloqueadas y rango 4. África permaneció fuera de alcance en esa corrida. Es un resultado de validación en una semilla, con cuya fecha no se puede estimar la distribución del tiempo para llegar a Asia. [Hitos con censura](hitos.csv)
