# Método y reproducibilidad

La rama bal-01e/experimentacion parte de 01dd785b01c83ed356146d518ce9f355607b4016. Se usaron la propuesta 75c7c7e3c65253c142d5d4331a425d31e89f2c8a y el motor f999f6940f81a8542f16db43f3864d4bf54d383e con árbol www bb48083b9eab24f946936ee74f481cff6979b026. Los módulos se transforman en memoria para simulaciones aisladas. No se escribe una partida personal.

## Cohortes

Se repitieron FINAL 31, 43, 47 y 53 desde el origen. Todos los cortes hasta el día 30 coinciden exactamente con E.5, incluidos libro, fósiles y desbloqueos. Se conservan los nuevos movimientos comprimidos. Los otros tres controles y los cuatro perfiles de siete días se leen directamente de [E.5](../bal01e5/runs/). B-INT incorpora D.3 adaptado, KC, S2 y la selección fósil previa. A, B, C, K1–K3, KC y S1–S3 son cambios sobre B-D3. Se enlazan los controles por semilla, perfil y día. Se conserva el calendario aleatorio por semilla, aunque las compras y los sorteos divergen. Los resultados miden políticas adaptativas.

El arnés verifica dinero, conocimiento y prestigio en cada corte. El informe vuelve a cuadrar el saldo de £420 y los saldos científicos iniciales nulos con el libro por fuente. En los ensayos B se guardan acumulados, no cada asiento individual. En flujos.csv los importes son magnitudes positivas con sentido indicado. Los cortes son acumulativos y no deben sumarse entre sí. Los agregados son medianas independientes por columna. comparación.csv resta FINAL a B-INT por par. La censura se refiere a hitos sin observar hasta el último día disponible. Si termina el seguimiento antes de la ventana y no hubo visita, ese recorrido no entra en el denominador evaluable.

Las partidas usan las acciones ordinarias y las duraciones de [E.5](../bal01e5/metodo.md). Para las compras nuevas se añade prioridad 48 a diez mejoras, por debajo de la cadena científica habitual y de las puertas continentales. La política no elige automáticamente cada nodo. Los registros de segundos de equipo reflejan tiempo equipado, incluida ausencia. El motivo de elección y la alternativa inmediata están en inversiones.csv. El número de investigaciones es el de identificadores distintos adquiridos. El archivo activaciones.csv cuenta consultas instrumentadas de efectos específicos y no debe confundirse con usos consumados. Las operaciones en curso al corte se conservan. El motor procesa por lotes y puede dejar segmentos automáticos pendientes al terminar una sesión.

## Pruebas y límites

Se cotejaron los 94 identificadores del JSON y CSV de D.3. Se probaron 93 dependencias retirando una a la vez, la ausencia de etapa, la compra con requisitos completos y la recarga. efectos.csv distingue pruebas de compra y contrastes de operación. El ensayo de conducta usa una tirada de 0,13 que falla sin mejora y en automático, y tiene éxito en manual con mejora. El escenario de Museo usa una región publicada completa. El piloto ordinario no garantiza esa combinación. Los controles de fondos y sondeos se afinaron al cierre para que el primer permiso gratuito sea efectivo y el descuento de sondeo excluya fosas. Ninguna campaña ejecutó aportes ni sondeos abisales. En la comparación de recarga se contrasta con E.5 tras su propia normalización, que puede añadir una región desbloqueada al importar. Los campos de compatibilidad se ordenan como en snapshot de e5b-compat.cjs.

El contrato e5b-contract.cjs solo valida y serializa identificador, modalidad, investigación, fechas, duración, instalación, plaza, límite, cantidad, rareza, especialidad, recibo, entrega e informe. La duración no se trunca al límite de producción pasiva. Una actividad sintética de doce horas conserva su fecha de fin con ocho horas pasivas. No hay ejecutor de colas, entrega nueva, informes de retorno ni modos nuevos.

## Repetición desde la raíz

```sh
python scripts/e5b-catalog.py
node scripts/e5b-test.cjs
node scripts/e5b-k-test.cjs
node scripts/e5b-s-test.cjs
node scripts/e5b-f-test.cjs
node scripts/e5b-compat.cjs
node scripts/e5b-contract.cjs
python scripts/e5b-batch.py ../work/repeticion-e5b
python scripts/e5b-report.py --excel
git diff --exit-code 01dd785b -- www
```

El lote requiere un directorio nuevo. Para repetir una sola partida usar por ejemplo `node scripts/e5-run.cjs B-INT 29 60 regular ../work/otra-prueba`. El informe lee las evidencias versionadas. La exportación usa Node y artifact-tool del entorno de cálculo. Sin --excel se regeneran las tablas CSV. Los primeros pilotos sin tramos pueden carecer del campo grants adicional. El pago efectivo permanece en ledger.

## Comprobación intensiva añadida

Al observar presión sobre el Cuaderno en la semilla 29 se añadió B-ARR, idéntica a B-INT salvo por el 60 % automático durante los siete días de ensayo. Se utilizaron las mismas semillas 29 y 41. Estas pruebas no ensayan todavía una transición entre tasas. El resultado de los pilotos orienta una nueva prueba por progresión científica, sin convertir el perfil en un ajuste oculto de dificultad.

## Lectura de los indicadores

- Uso recoge los nodos comprados en regulares integrales. Se cuentan operaciones compatibles solo en días posteriores a la compra, excluyendo el propio día para evitar invertir la causalidad. El campo de visita registra la fecha de acceso vinculada. Un blanco indica que no hay medición suficiente.
- El desglose por especie contiene un registro por especie que participó en un encuentro. Los eventos de ese fichero no son aditivos entre especies. Los ingresos ponderados sí se reparten. Los registros de rastros se encuentran solo en fuentes. Las series usan marcas de observaciones, no agregan ingresos de K.
- Periodos cuenta avistamientos con encuentro y expediciones completadas como denominadores separados. Una expedición puede tener varias oportunidades de botín, por lo que unidades por mil viajes no equivale a probabilidad de éxito de una tirada. Se excluyen los períodos que cruzan la primera visita americana. Frecuencias acumula existencias entregadas por tiempo transcurrido hasta cada corte comparable.
- En los datos de E.5 se conserva la identificación económica original, sin inventar un desglose por etapa que el controlador antiguo no registró. Los nombres FINAL y B-D3 corresponden respectivamente al control histórico y al nuevo control de catálogo con series. Las primeras visitas de cada partida y los cortes de prestigio se encuentran en semillas.csv.
