# 08 · Indicadores de calidad propuestos

Estos indicadores están pensados para que Codex los incorpore a BAL-01B sobre el simulador del motor real. Los umbrales de la columna «Banda orientativa» son **hipótesis de diseño [H]** para el jugador regular, no mediciones. Un valor fuera de banda es una señal para revisar, no un fallo automático.

Convenciones: «sesión» = periodo continuo de actividad con una pausa posterior ≥ 30 min. «Hito» = desbloqueo de región, instalación, rango, investigación, montaje, colección, legendario o relicto.

## Catálogo

| ID | Indicador | Definición operativa | Banda orientativa [H] | Cubre |
|---|---|---|---|---|
| I-01 | Tiempo hasta el primer descubrimiento relevante | Minutos de juego activo hasta la primera especie, investigación y mejora tangible | Especie ≤ 1 min; investigación ≤ 5 min; rango 2 ≤ 20 min | §9 |
| I-02 | Frecuencia de desbloqueos | Hitos por día de juego, por fase | Según [04](04-curva-progresion.md) §4: día 1 ≥ 3; semana 1 ≥ 1/día; mes 3 ≥ 3/semana | §9 |
| I-03 | Tiempo hasta el siguiente objetivo | Mediana de minutos activos entre hitos consecutivos; y máximo de la distribución | Mediana ≤ 1 sesión en primera semana; ≤ 3 días en mes 2–3; ningún intervalo > 10 días antes de mes 6 | §9 |
| I-04 | Decisiones significativas por sesión | Número de acciones con alternativas reales y consecuencias distintas (qué investigar, qué fabricar, qué lanzar, qué construir) | 2–4 por sesión de 10 min | §9 |
| I-05 | Diversidad de actividades por sesión | Número de tipos de actividad distintos utilizados (Campo, Investigación, Taller, Expedición, Excavación, Prospección, Comercio, Museo, Encargos) | ≥ 3 en semana 2–8; ≥ 4 después | §9 |
| I-06 | Tiempo sin actividades útiles | Fracción del tiempo en que ranuras disponibles están vacías o terminadas sin reclamar mientras el jugador estaría ausente, y minutos de sesión sin acción útil | Ranuras ociosas ≤ 40 % de la capacidad en perfil regular; sesión sin acción útil: 0 | §9 |
| I-07 | Recursos acumulados sin destino | Valor (libras, conocimiento, materiales, duplicados) por encima de lo que se gastaría en los siguientes N hitos; medir mediana y máximo semanales | Reserva ≤ 3 días de gasto planificado hasta mes 3; después tolerable si hay sumidero opcional | §9 |
| I-08 | Progresión territorial | Regiones accesibles y regiones con ≥ 50 % de especies descubiertas, por semana | Según [05](05-matriz-objetivos.md); sin plateau > 2 semanas antes de mes 6 | §9 |
| I-09 | Distribución del tiempo entre módulos | Porcentaje del tiempo activo por módulo y fase | Según [04](04-curva-progresion.md) §5; alerta si un módulo supera 60 % pasada la semana 2 | §9 |
| I-10 | Rentabilidad relativa de actividades | Valor por minuto de ranura (libras + conocimiento + materiales + probabilidad de piezas) normalizado por actividad y tramo | Ninguna actividad ≥ 2× al resto de su mismo tramo; ninguna < 0,5× salvo que tenga rol distinto | §6, §9 |
| I-11 | Utilidad de duplicados y piezas | Porcentaje de duplicados con un destino activo (exhibición, intercambio, conversión, encargo) | ≥ 80 % de las categorías con al menos un destino útil | §8, §9 |
| I-12 | Descubrimiento de especies por sesión | Especies nuevas por sesión, por fase | Según [05](05-matriz-objetivos.md); caída suave, no brusca | §4 |
| I-13 | Cobertura regional | Especies descubiertas / especies disponibles en cada región al cambiar de región | 60–80 % antes de abandonar la región, no 100 % forzado | §4 |
| I-14 | Repetición | Longitud máxima de acciones idénticas consecutivas y número de repeticiones de la misma receta, excavación o encargo por pieza obtenida | Alerta si > 100 repeticiones idénticas por pieza clave en perfil regular; PALEO-01 reporta 2.497 excavaciones en un yacimiento [C] | §6, §8 |
| I-15 | Uso de capacidad del Campamento | Nivel medio y porcentaje de ranuras ocupadas por instalación | Tras mes 3: nivel medio ≥ 3 y ocupación ≥ 60 % en sesión | §9 |
| I-16 | Hallazgos extraordinarios | Para legendarios y relictos: tiempo hasta primer hallazgo, hallazgos por mes, distribución de tiempo hasta el hallazgo (mediana y percentil 95) | Mediana ≈ objetivo de [09](09-observaciones-especificas.md); percentil 95 ≤ 2× mediana | §9 |
| I-17 | Completismo parcial | Avance de colecciones, montajes, logros, relictos y legendarios frente a su calendario objetivo | Dentro de ±20 % del calendario de [05](05-matriz-objetivos.md) | §9 |
| I-18 | Diversidad de yacimientos y destinos | Porcentaje de excavaciones y expediciones realizadas fuera del más barato, a partir del mes 2 | ≥ 50 % en perfil regular (si se diferencian) | §8 |
| I-19 | Diferencias entre perfiles | Cociente de tiempos hasta los hitos principales entre perfiles casual, regular e intensivo | Intensivo ≥ 0,33× del regular; casual ≤ 2× del regular | §9 |
| I-20 | Tiempo hasta progresión principal y completismo | Días hasta rango 20 y días hasta completismo, por perfil | Regular: rango 20 en 150–180 días; completismo en 360–540 días | §9, §4 |

## Notas para BAL-01B

1. **Los indicadores deben calcularse por perfil** (casual, regular, intensivo, completista, fauna, colecciones), con 30–100 semillas por perfil para obtener distribuciones, no valores únicos.
2. **I-06 requiere modelar ausencia**: el simulador debe incluir ventanas de ausencia del [06](06-perfiles-jugador.md) §4. Sin ello el indicador es incalculable.
3. **I-10 debe medirse con el motor completo**: las cifras de rentabilidad calculadas en este análisis [C] omiten drops, notas, conocimiento y especies.
4. **I-14 e I-18** deben registrar cada acción con tipo, ubicación y resultado, no solo contadores finales.
5. **I-16** debe medirse con simulaciones numerosas, porque las tasas de relictos (0,02–0,3 % [C]) producen colas muy largas.
6. **Severidad de alerta** propuesta: «amarillo» fuera de banda; «rojo» cuando I-03 máximo > 14 días antes de mes 6, I-06 > 60 %, I-14 > 500 repeticiones por pieza clave o I-20 fuera de ±40 %.
7. Los indicadores solo ayudan a decidir. La decisión de qué valor es aceptable corresponde al propietario **[P]**.

## Indicadores adicionales sugeridos [H]

- **Tasa de regreso**: sesiones con al menos una acción útil que no existía en la sesión previa.
- **Tasa de cierre de sesión con objetivo claro**: porcentaje de sesiones que terminan con al menos un objetivo visible a ≤ 1 día.
- **Sobre-aceleración**: razón entre el ritmo de hitos de la semana 1 y el de la semana 4.
