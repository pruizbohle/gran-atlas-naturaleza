# BAL-01 · Auditoría cuantitativa

Piloto reproducible desde el motor de `f999f6940f81a8542f16db43f3864d4bf54d383e`, capturado en una rama de análisis. La política del controlador MEC-09B se reutiliza con su arnés completo, reloj virtual y semilla fija. Parte de una partida ordinaria. El piloto aplica la misma política codiciosa a las semillas 29, 31 y 43, con hasta 24 pasos y 12 búsquedas manuales por paso.

- `observaciones.csv` contiene una observación por fila en UTF-8, con coma como separador.
- `observaciones.json` contiene las mismas filas junto con la política, el horizonte, las semillas y la identificación del motor.
- `observaciones.xlsx` conserva las filas con celdas numéricas y una pestaña con la configuración.
- Los informes de MEC-09B y la prueba de alcanzabilidad paleontológica siguen siendo antecedentes independientes. Sus cifras emplean otros horizontes y condiciones.

## Lectura y cruce con diseño

| Campo | Significado |
| --- | --- |
| `engine` | SHA del árbol Git `www`, que identifica el código y los catálogos del motor |
| `seed` | Semilla de la ejecución |
| `scope` | `initial`, `step`, `milestone`, `final` o `action` |
| `step` | Paso observado. Los hitos pueden ocurrir dentro del paso y `step` se captura al final |
| `event` | Identificador estable del hito o fase de captura |
| `metric`, `value`, `unit` | Medida, valor numérico y unidad. Los saldos y días virtuales heredan el redondeo del controlador |

Para cruzar los objetivos de diseño con el motor, usar `scope + event + metric + unit` y conservar semilla, motor y horizonte. Un hito ausente se interpreta como no observado dentro del horizonte, con tiempo censurado a la derecha. Tres semillas permiten comprobar la instrumentación. Para estimar percentiles y tasas de alcance hacen falta presupuestos y cohortes acordados. El tiempo virtual expresa la política del simulador y los relojes del motor.

## Reproducción

```sh
node scripts/bal01-sample.cjs /tmp/bal01-auditoria 24 29,31,43
```

El generador requiere un árbol `www` limpio y admite otros horizontes y semillas. Para regenerar Excel, ejecutar `scripts/bal01-workbook.mjs OBSERVACIONES.json DESTINO.xlsx` con Node y `@oai/artifact-tool` disponible.

## Resultado del piloto

Al completar 24 pasos, las tres semillas registraron 33 especies descubiertas, ninguna monografía publicada y una región desbloqueada. El diccionario de compras de la partida tenía 39, 39 y 43 claves activas en las semillas 29, 31 y 43 respectivamente. El horizonte fue de 0,51 días virtuales según el redondeo del controlador. Estos datos validan la captura temprana. Todavía quedan fuera del piloto la progresión avanzada y la comparación con los objetivos de diseño.
