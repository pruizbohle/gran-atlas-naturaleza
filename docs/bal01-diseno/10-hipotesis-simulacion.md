# 10 · Hipótesis que requieren simulación

Lista de hipótesis que este análisis no puede cerrar sin el simulador del motor real. Cada una indica qué medir, con qué perfil y qué resultado la confirmaría o refutaría. Todas son **[S]**. Los resultados deben provenir de BAL-01A (extracción y simulador) y evaluarse con los indicadores de [08](08-indicadores.md) en BAL-01B.

Convención: «regular» es el perfil de [06](06-perfiles-jugador.md); semillas recomendadas: 30–100 por perfil.

## A. Curva y ritmo

| ID | Hipótesis | Qué medir | Se confirma si | Se refuta si |
|---|---|---|---|---|
| H-01 | El regular alcanza el rango 20 en 5–7 meses | Días hasta rango 20 (I-20) | 150–210 días | < 100 o > 270 días |
| H-02 | El completismo del regular lleva 12–18 meses | Días hasta completismo; sistema limitante (I-20, I-17) | 360–540 días | < 240 o > 720 días |
| H-03 | La curva de especies, regiones, investigaciones y rango sigue la matriz de [05](05-matriz-objetivos.md) | Valores en cada horizonte (I-08, I-12) | Dentro de ±25 % | Desviaciones sistemáticas |
| H-04 | Tras el día 3 las especies dejan de ser el requisito limitante del rango | Qué requisito bloquea cada ascenso | Colecciones, monografías o prestigio bloquean con más frecuencia | Las especies siguen bloqueando |
| H-05 | El ritmo de hitos de [04](04-curva-progresion.md) §4 se cumple | I-02, I-03 | Dentro de la banda | Intervalos > 10 días antes del mes 6 |
| H-06 | La separación progresión principal / completismo no deja metas vacías entre mes 6 y 18 | Hitos disponibles y consumidos tras el rango 20 | Hay ≥ 1 hito por semana | Semanas sin objetivo |

## B. Economía

| ID | Hipótesis | Qué medir | Se confirma si | Se refuta si |
|---|---|---|---|---|
| H-07 | Las libras crecen más rápido que los sumideros a partir del mes 3 | Libras acumuladas y gasto semanal (I-07) | Reserva > 1 semana de gasto planificado | Reserva estable |
| H-08 | Los requisitos `income` de rango (hasta 2.000.000) son alcanzables en el calendario propuesto y su definición no distorsiona el ritmo | Definición de `income` en código y valores simulados | La definición coincide con la hipótesis y el ritmo es coherente | El umbral se alcanza muy pronto o es inalcanzable |
| H-09 | La rentabilidad neta de expediciones en MEC-04 es casi plana, incluyendo drops y notas | Valor por minuto de ranura por destino (I-10) | Cociente máx/mín < 1,5 entre destinos MEC-04 | Diferencias reales por drops |
| H-10 | Existen actividades claramente inferiores (yacimientos lejanos, destinos intermedios) | I-10 por actividad | Alguna actividad < 0,5× de su tramo | Todas dentro de 0,5–2× |
| H-11 | Hay una estrategia dominante en excavación (permanecer en las Islas Británicas) | Distribución de excavaciones por yacimiento del jugador óptimo (I-18) | El óptimo no sale del británico | El óptimo usa otros |
| H-12 | Los multiplicadores acumulables no producen un crecimiento superlineal | Tasa de ingreso en función del tiempo, por perfil | Crecimiento acotado | Se acelera sin tope |
| H-13 | El tope de atractivo de artefactos se alcanza pronto y reduce su relevancia | Momento en que `ATTRACTION.cap` se satura | Antes del mes 3 | Después del mes 6 |

## C. Paleontología

| ID | Hipótesis | Qué medir | Se confirma si | Se refuta si |
|---|---|---|---|---|
| H-14 | El cuello de botella son los cráneos (6 en total), seguidos de huellas y garras | Excavaciones por material hasta cada montaje (I-14) | Cráneos y raros dominan el tiempo total | Los fragmentos dominan |
| H-15 | El número real de excavaciones es mayor que el obtenido con una tirada independiente (~1.500) | Reproducir los 2.497 de PALEO-01 e identificar el origen | Se identifica la regla adicional | No hay diferencia |
| H-16 | Un jugador regular tarda más de 6 meses solo en completar los montajes con cráneo con el modelo actual | Tiempo por tier y yacimiento | > 6 meses | < 3 meses |
| H-17 | Los guijarros de río no están disponibles en el flujo normal | Fuente de `river_pebble` | Fuente ausente o muy limitada | Fuente fluida |
| H-18 | El camino lento permanece alcanzable con los criterios propuestos de [09](09-observaciones-especificas.md) | Simulación de la versión de diseño | Todos los montajes se alcanzan | Algún montaje queda inalcanzable |

## D. Ciclos, ranuras y ausencia

| ID | Hipótesis | Qué medir | Se confirma si | Se refuta si |
|---|---|---|---|---|
| H-19 | El regular deja más del 60 % de la capacidad de ranuras sin usar entre sesiones | Ocupación de ranuras con ausencias de 3–6 h (I-06) | > 60 % ocioso | < 30 % ocioso |
| H-20 | El tope de 8 h de offline no obliga a conectarse de noche al regular | Producción perdida con 9,5 h de ausencia (I-06) | ≤ 10 % del total pasivo | > 25 % |
| H-21 | El tope penaliza de forma desproporcionada al casual | Producción efectiva con ausencia de 24 h frente a 8 h | Pérdida ≥ 50 % del tiempo ausente | Pérdida ≤ 25 % |
| H-22 | Las actividades con ranura son reclamables sin límite de tiempo tras terminar | Comportamiento del motor al reclamar tras 8, 24 y 72 h | Siempre reclamables | Caducan o se limitan |
| H-23 | La proporción casual : regular : intensivo en tiempo hasta el rango 20 es ≤ 2 : 1 : 0,4 | I-19 | Dentro del rango | Fuera |

## E. Sistemas

| ID | Hipótesis | Qué medir | Se confirma si | Se refuta si |
|---|---|---|---|---|
| H-24 | La automatización (Método IV, ayudantes) reduce la participación manual al punto de volver irrelevante el Campo tras la semana 3 | Fracción de especies obtenida manualmente (I-12, I-09) | < 20 % manual | > 50 % manual |
| H-25 | Las investigaciones iniciales se vuelven irrelevantes tras el mes 2 | Uso de nodos por fase; peso de cada nodo en el progreso | Nodos sin efecto relevante | Siguen relevantes |
| H-26 | Los rangos 13–20 no cambian la experiencia | Cambios en I-04, I-05 antes y después de cada ascenso | Sin cambios | Cambios claros |
| H-27 | Legendarios y relictos tienen colas largas por azar | Mediana y percentil 95 por perfil (I-16) | P95 > 3× la mediana | P95 ≤ 2× la mediana |
| H-28 | Los duplicados carecen de destino útil en la mitad de las categorías | I-11 | < 50 % de categorías con destino | ≥ 80 % |
| H-29 | Las instalaciones nivel 4–5 se retrasan respecto del rango que las habilita | Momento de acceso económico frente al rango (I-15) | Se retrasan | Se alcanzan antes |

## F. Preparación de datos solicitada a BAL-01A

Para poder simular lo anterior, se solicita (sin duplicar el trabajo de Codex):

1. Definición exacta de los requisitos `income`, `monographs`, `prestige` (fuentes y tasas).
2. Tasas de aparición de especies por región y por método, y de legendarios.
3. Regla exacta de las tiradas de excavación (orden, condicionamientos, exclusiones).
4. Recompensas por montaje, por conjunto y por colección.
5. Fuente de `river_pebble` y de otros materiales no fósiles que aparecen en recetas.
6. Reclamación y caducidad de actividades de ranura.
7. Eventos y encargos: cadencia, ventana, recompensas.
8. Capacidad total de ranuras por combinación de investigación y nivel.

## G. Criterio de uso

Mientras no haya simulación, ninguna cifra de los documentos 04–06 debe tratarse como hecho. Si una hipótesis se refuta, se corrige el documento afectado y se anota en la sección de historial de BAL-01D.
