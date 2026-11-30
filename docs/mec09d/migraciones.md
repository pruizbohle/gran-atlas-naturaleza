# MEC-09D §34 · Migraciones y compatibilidad

La beta V5.6.9 se comprobó con los respaldos archivados y copias independientes. El arnés carga el juego y su gestor de guardado reales, con transporte de archivos simulado. Importa, exporta, vuelve a abrir el guardado y reimporta el respaldo exportado. Los archivos originales permanecen intactos.

| Origen | Evidencia disponible | Resultado |
|---|---|---|
| V3.19.9–V3.23.1 | Seis estados archivados con SHA-256 en `tests/fixtures/stability-saves-v3240.json`. | Los seis pasan la importación y el ciclo de respaldo, incluidos los escenarios de varios continentes, Museo y variantes. |
| V3.28–V3.42 | Compatibilidad histórica en `tests/cp3430-migrations.test.cjs` y `tests/and3420-migrations.test.cjs`, con datos de prueba construidos por los exportadores de las revisiones correspondientes. | Cobertura complementaria de esquema, progreso y recuperación. Los casos solapados comparten versiones y no cuentan como respaldos archivados adicionales. |
| V4.x | [Informe V4.9.6](../cientifica-v496/migraciones-pwa.json), otros informes V4.9.x y gestores de guardado en `0719d281` (4.3.0) y `660d7407` (4.9.6). | Los gestores conservan `gran_atlas_v05`, la envoltura `el-gran-atlas-save` de formato 1 y las entradas históricas sin envoltura, `game`, `state` o clave de almacenamiento. Los informes registran pruebas en sus respectivas versiones. Falta un archivo original de V4.x para verificar una importación directa en V5.6.9. |
| V5.4.0, V5.4.2, V5.5.1 y V5.6.0 anteriores a MEC-01 | Cuatro estados archivados en `tests/fixtures/mec09a-saves.json` con referencia al commit de origen. El generador ejercita las revisiones históricas con entradas controladas. | Los cuatro pasan la importación y el ciclo de respaldo. |
| V5.6.1–V5.6.8, MEC-01 a MEC-08 | Ocho estados del mismo corpus y con la misma procedencia. | Los ocho pasan la importación y el ciclo de respaldo. |
| Beta V5.6.9 | Tres referencias preexistentes de [MEC-09C](../mec09c/saves), desde intermedia hasta 1.000 especies. | Las tres pasan la importación y el ciclo de respaldo. |
| Fallo de importación | Dos de las referencias de la beta. Se bloquea la escritura de la partida durante la restauración. | Se mantienen la partida en memoria y los bytes guardados. El respaldo de emergencia contiene los mismos bytes. Al restablecer la escritura se puede reimportar la partida de 1.000 especies. |

Se probaron 21 archivos en cuatro grupos más el caso de fallo y reintento. Se compararon las huellas disponibles y los datos originales de avistamientos, especies descubiertas, publicaciones, investigaciones, equipamiento y recursos. Cuando estaban presentes se verificó que las actividades y los encargos históricos conservaran sus identificadores. El ciclo de la beta compara también el estado migrado de Museo, Sociedad, Campamento, logros, colecciones, regiones, expediciones, comercio, prospección, fotografía, historial económico y tiempo pendiente. La reapertura comprueba que la normalización se estabiliza. Las cadenas E y F añaden el cobro único, la expiración y el procesamiento de actividades sin conexión. [Integración entre sistemas](integracion-sistemas.md)

El cotejo de V4.x cubrió los directorios de guardado y auditoría de la rama actual y el árbol de V4.9.6. Los informes de migración PWA y el resumen de respaldo en `docs/auditoria-v502/respaldo.json` no incluyen el contenido íntegro de una partida original V4.x. Para ampliar esa fila hace falta un archivo exportado o el contenido original de almacenamiento de esa versión con procedencia verificable.

Reproducción desde la raíz del repositorio:

```sh
node --test tests/mec09d-migrations.test.cjs
```

Resultado focalizado **5/5**. La cobertura adicional no requirió cambios al juego ni al formato de respaldo.

## Reserva V4.x al cierre

MEC-09D.8 amplió la búsqueda a los nombres de JSON de todas las referencias Git locales, al árbol de V4.3.0 y a los archivos aportados en el espacio de trabajo. Se localizaron informes y respaldos de otros periodos. Sigue pendiente obtener un respaldo original V4.x.

Cuando exista, registrar versión y procedencia verificable, calcular su SHA-256 y conservar el original de solo lectura fuera de los perfiles de prueba. En un perfil aislado, importar una copia mediante la pantalla de guardado de la beta, registrar saldos, especies, inventario, bloqueos y actividades antes y después, volver a abrir, reexportar y reimportar. Comparar el estado durable y documentar diferencias previstas de tiempo o migración. La fila V4.x solo se cambia a importación probada tras ese recorrido.
