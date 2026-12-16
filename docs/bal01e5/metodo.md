# Reproducción y alcance

## Base experimental

La rama bal-01e/experimentacion parte de 920aef03201a83879aacce1fcf57e78ea186787c. El motor de referencia es f999f6940f81a8542f16db43f3864d4bf54d383e y el árbol de producción es bb48083b9eab24f946936ee74f481cff6979b026. La rama de Claudio permanece separada. La consulta de D y D.2 utiliza el commit ee8f43491fd90f9e4af20718cc08a853a48bd9c3, incluida su curva de automatización y su revisión de yacimientos. Para localizar los insumos y sus huellas consultar [referencias E.4](../bal01e4/referencias.json). También se tomaron como controles las [políticas B.3](../bal01b3/politicas.md), [ausencias B.3](../bal01b3/ausencias.md), [automatización E.2](../bal01e/automatizacion.md), [campaña E.4](../bal01e4/README.md) y [dependencias de E.4](../bal01e4/sistemas.md).

El código de prueba trabaja en memoria en procesos separados con el arnés del repositorio. El juego usa un generador reproducible por semilla y otro para el calendario. Ninguna regla de compra mira el día objetivo. Los tres perfiles conservan la distribución de sesiones, duración y ausencias de E.4. La política P2 modifica también el reparto del tiempo activo. El contraste con E.4 mide el cambio de controlador completo. Los recorridos de E.4 se reutilizan con sus propios cortes, sin inventar el día 21 ni atribuirles los registros brutos nuevos.

Las 26 consultas no se compran y siguen visibles en las matrices para medir exposición. Hay 68 identificadores con efecto funcional de referencia. La lista de inversiones prioriza un subconjunto explícito y no refleja la demanda de todos los jugadores. Una fila asequible sin compra no demuestra falta de interés. Para revisar el futuro catálogo, sustituir la entrada de datos en un adaptador nuevo tras su aprobación, verificar identificadores, requisitos y efectos, excluir filas informativas y repetir con las mismas semillas. No se ha integrado D.3.

## Lectura de resultados

- Los días empiezan en 1. Un hito sin fecha queda censurado al último corte de esa partida. En entradas.csv se incluyen quienes tienen seguimiento hasta el cierre de la ventana del continente. La mediana usa eventos observados. censura.csv permite ver cómo cambia el denominador por día. Los cuartiles usan rango superior y la mediana promedia los dos centros en muestras pares.
- Las columnas de piezas en semillas.csv indican llegar a diez. La primera visita se obtiene de regiones visitadas, nunca del viaje de reconocimiento. Los valores de visitas.csv se leen antes de entrar y después de aplicar premios, sin contar el pago de la visita como requisito anterior.
- En uso30.csv se normaliza la observación al día 30. En exposicion.csv los cortes son los propios de cada simulación. El primer día disponible significa acceso a la rama y sus prerrequisitos inmediatos, no necesariamente que ya se tengan materiales, saldo o acreditación. La elegibilidad real se consulta con el motor. La alternativa es la siguiente opción del orden de preferencia y puede no haberse ejecutado.
- Las tablas de flujos, fósiles y márgenes son acumuladas. No sumar días sucesivos. Los ingresos clasificados como automático son operaciones del procesamiento automático, que puede liquidar búsquedas atrasadas. No se atribuyen a Campo manual. El controlador respeta el límite de ocho horas por ausencia. Las colas visibles al corte quedan pendientes. Los gastos proceden de cambios brutos. Un coste ausente puede indicar que la acción consume solo materiales o que no se ejecutó.
- El cálculo de sensibilidad mantiene las mismas compras. Se registra el primer día con saldo negativo si se elimina el ingreso del Museo, se eliminan subvenciones, se reducen a la mitad o se paga solo la mitad del tramo que supera £700 por cobro. Se calcula sobre lo acreditado, incluidos los bonos. Los valores vacíos indican que no se produjo déficit en el horizonte. No es una nueva simulación adaptativa.
- El tiempo de posesión se expresa en días desde adquisición. El tiempo de equipamiento en horas se acumuló en la finalista. No implica uso activo durante toda la ausencia. Las reclamaciones de excavación que solo entregan materiales pueden quedar sin duración propia en el registro de acciones, que reconoce cambios monetarios, científicos o de estado seleccionados. Se contabilizan sus entregas físicas por separado. La primera excavación marca el inicio, no el cobro.

## Control de calidad

Durante el desarrollo una reversión de transacción podía invalidar el seguimiento contable o desvincular el registro de hitos. El arnés mantiene los descriptores de saldo, revierte los asientos fallidos y consulta el registro de premios vigente. Se repitieron las variantes afectadas. El lector independiente e5-audit.cjs reconstruye los saldos desde los movimientos comprimidos, comprueba ausencia de saldos negativos, coteja los premios únicos y exige el 100 % de entregas fósiles posteriores al desbloqueo. No se aceptan resultados parciales en el cierre.

La caché de E.4 memoriza la selección ambiental y las fechas. Se reutiliza además el calendario anual. En la ampliación, e5-fast limita el recuento de logros en memoria a las claves presentes en los diccionarios pertinentes de una partida nueva. No altera la lista de especies del juego. La trayectoria repetida de la semilla 41 permite verificar la estabilidad de la progresión. Las copias sintéticas de pruebas unitarias se mantienen fuera de los resultados ordinarios.

## Comandos desde la raíz

Se necesitan Node 24, Python 3 y Git. El Excel requiere @oai/artifact-tool. Las ejecuciones escriben exclusivamente en el área experimental indicada. El conjunto completo es intensivo en CPU. Ejecutar en una copia de la rama para conservar los resultados originales.

```bash
for id in P1 P2 P3 DOS; do node scripts/e5-run.cjs "$id" 29 10 regular docs/bal01e5/pilotos; done
node scripts/e5-check.cjs
node scripts/e5-finance.cjs
node scripts/e5-unique.cjs
node scripts/e5-paleo.cjs
python scripts/e5-batch.py control premios larga ampliacion perfiles
node scripts/e5-audit.cjs
python scripts/e5-report.py --excel
git diff --exit-code 920aef03 -- www
```

Los pilotos iniciales y los controles anteriores a la instrumentación conservan su esquema histórico. Para repetir exactamente sus archivos originales utilizar los commits de cada punto de control. Las versiones más recientes añaden columnas de auditoría. Las pruebas sintéticas de fondos, unicidad y conservación no miden tiempos de juego.
