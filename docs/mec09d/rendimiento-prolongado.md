# MEC-09D.7 · §32 Rendimiento prolongado

La rama `mec-09d/codex-stability` parte de `0a50c4d1`, punta remota verificada de MEC-09D.6. Los dos commits sobre `44333f9f` solo modifican documentación. Los archivos de producción, pruebas y scripts son idénticos a la validación de 1.359/1.359 casos y 302/302 en release, incluidos los complementos de Chromium. La versión sigue siendo V5.6.9 Beta.

## Método reproducible

- Motor con Node.js 24.22.3, reloj virtual y semilla 31 sobre una copia de la partida final de MEC-09B. Incluye 3.600 ciclos de un segundo y 12 cambios de región dentro de Europa. En dos sesiones nuevas del mismo arnés se salta 8 h o 72 h y se drena la cola completa. Las duraciones de CPU corresponden al arnés síncrono. El recorrido de 125 ciclos como máximo reutiliza el margen de `mec09d-persistence` G2.
- Chromium 156 a 390×844, partida nueva y copia de la final de MEC-09B. Son 12 rondas de nueve pestañas y 240 búsquedas manuales, con 16 minutos de reloj adelantado por las búsquedas. Cada ronda cambia la selección del Atlas, abre Coleccionables, Gabinetes e Investigación y visita Campamento y Bestiario. Se mide tras recolectar basura al inicio, en reposo durante cinco segundos y tras seis y doce rondas. Los cambios de pestaña incluyen dos fotogramas. Se registra CPU del callback de intervalos, memoria JS, listeners y nodos de CDP, además del DOM conectado.
- El ensayo cierra la pestaña y vuelve a abrirla con el almacenamiento del mismo perfil. El reloj de prueba vuelve a su origen virtual al abrir. Se comprueba continuidad de los avistamientos guardados bajo esa discontinuidad.
- Ambas revisiones se miden con el mismo guion, tamaño y partidas. Los números históricos de MEC-09C se citan aparte porque su carga y duración eran distintas.

```sh
git archive 1500e425 www | tar -x -C /tmp/atlas-d7-mec09c
node scripts/mec09d-endurance.cjs engine
MEC09C_WWW=/tmp/atlas-d7-mec09c/www node scripts/mec09d-endurance.cjs browser
node scripts/mec09d-endurance.cjs browser
```

Crear el directorio de salida antes de extraer y configurar `PLAYWRIGHT` y `CHROME` con las rutas del entorno. Los ensayos escriben JSON por la salida estándar y usan contextos desechables. [Referencia histórica](../mec09c/rendimiento.md)

## Resultados

| Chromium y partida | Inicio, ms | Mayor mediana / mayor p95 de pestaña, ms | DOM máx. | Memoria JS inicio / ronda 6 / ronda 12, MB | Mediana / p95 búsqueda manual, ms |
|---|---:|---:|---:|---:|---:|
| MEC-09C, nueva | 871 | 44,3 / 59,6 | 1.068 | 5,11 / 9,91 / 10,17 | 5,2 / 10,0 |
| Base MEC-09D.6, nueva | 794 | 31,2 / 43,0 | 1.068 | 5,10 / 9,78 / 10,17 | 5,1 / 8,0 |
| MEC-09C, final | 792 | 49,0 / 70,3 | 1.846 | 7,70 / 12,55 / 12,97 | 21,5 / 29,8 |
| Base MEC-09D.6, final | 734 | 48,7 / 74,5 | 1.846 | 7,70 / 12,60 / 12,99 | 21,7 / 29,2 |

Tras la ronda 6 y la 12 se midieron los mismos listeners en ambos árboles (144 en nueva, 140 en final) y dos intervalos activos. Los nodos de CDP en la base pasaron de 1.431 a 1.425 (nueva) y de 1.714 a 1.408 (final). En cinco segundos de reposo, los callbacks acumularon 19,5 ms en nueva y 138,3 ms en final en la base, frente a 13,3 y 166,0 ms en MEC-09C. En la sesión final de la base hubo 324 escrituras hasta la ronda 12, con 761.122 bytes en la última. Las búsquedas y transiciones también escriben, de modo que esa cifra incluye acciones manuales. La reapertura conservó los avistamientos. Las cuatro sesiones terminaron sin errores de página.

| Motor sobre partida final | Ciclos | Mediana / p95 por ciclo, ms | Escrituras | Máx. bytes | Avistamientos / conocimiento ganados |
|---|---:|---:|---:|---:|---:|
| 1 h continua y 12 viajes de región | 3.600 | 14,6 / 28,2 | 3.612 | 766.153 | 4.300 / 11.640 |
| 8 h de ausencia | 51 | 252,2 / 431,3 | 51 | 771.050 | 26.524 / 73.468 |
| 72 h de ausencia | 51 | 262,6 / 481,8 | 51 | 771.007 | 26.524 / 73.468 |

La cola se vació en los tres recorridos. La mediana de cambio real de región del motor fue 14,7 ms. En el arnés síncrono la recuperación completa cuesta más que la apertura de interfaz medida en MEC-09C, que históricamente registró 669 ms de inicio desde una copia final de 8 h. Son operaciones distintas. La medición final de pestañas en Chromium queda dentro del umbral heredado de MEC-09C de 250 ms, comprobado además por la prueba histórica. El crecimiento al visitar pantallas también aparece en MEC-09C y se desacelera tras el calentamiento. El ensayo permite contrastar retención durante esa carga y ese horizonte, con límite de un equipo y sin medición energética de dispositivo físico.

No apareció una regresión atribuible a esta rama que justificara alterar el procesamiento offline o la cadencia de guardado. La equivalencia 8 h / 72 h conserva el tope existente. [Mediciones completas](rendimiento-prolongado.json)
