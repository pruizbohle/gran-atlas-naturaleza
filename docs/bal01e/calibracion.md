# BAL-01E.0 · Calibración

La rama parte de `e0222d25`. El árbol de referencia `www` es `bb48083b9eab24f946936ee74f481cff6979b026`. Cada ejecución verifica ese árbol y el estado de Git antes de cargar el arnés. La especificación se identifica por versión y SHA-256 y la corrida incorpora hashes del adaptador y del controlador. El arnés carga una variante en memoria por proceso. Los parámetros del motor de referencia siguen siendo la fuente de la configuración base.

La extracción contó 1.000 especies, 125 regiones, 431 coleccionables, 32 colecciones, 30 montajes, 30 legendarios, 20 relictos y 57 investigaciones. El CSV conceptual de Claudio tiene 104 filas de investigación. El control de Compilar Atlas partió de un **estado sintético** con 20 publicaciones y 1.500 de conocimiento. Tres llamadas concedieron +3 prestigio y agotaron el conocimiento. La cuarta no pagó. La operación vigente se puede repetir financiándola.

BAL-01B.3 validó la política `objetivos_prioridad` en la semilla 29, con visita a Asia tras unos 19 días y cierre del día 30 con 176 especies descubiertas, 27 monografías, 21 regiones y rango 4. Esa trayectoria aporta la serie de referencia de largo plazo para esa semilla. Puede reutilizarse si el corte coincide con la configuración base. Los hitos de otras semillas deben evaluarse con su horizonte observado.

```sh
node scripts/bal01e-calibrate.cjs
node scripts/bal01e-run.cjs /tmp/atlas-base.json base 29 1
python3 scripts/bal01e-batch.py /tmp/atlas-e1 C1 C2 --days 7 --seeds 29,31
```
