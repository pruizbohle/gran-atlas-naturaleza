# Método y límites de E.7

## Fuentes

Motor experimental 9bc4eb61d97f1214d0998bedf891eb4e8ff9e91d, con la economía y filtros de [E.5B](../bal01e5b/) y las actividades de [E.6](../bal01e6/). Diseño [D.5 fijado en f77a29f4](https://github.com/pruizbohle/gran-atlas-naturaleza/tree/f77a29f40a597f87dc2d5552450d5f34cdf5f24c/docs/bal01d5). El archivo [d5.json](d5.json) conserva la propuesta sin editar, incluidas hipótesis históricas que no se aplican. [motor.json](motor.json) contiene ingredientes, conjuntos y sitios extraídos del arnés sin descuentos.

El contraste exige igualdad de identificadores, 14 componentes y 30 piezas únicas, cantidades básicas, expansiones recursivas y deltas de 150 filas. Compara también las tablas de orientaciones, yacimientos y probabilidades. Los costes en excavaciones de D.5 son cocientes orientativos. Aquí se realizan tiradas. El ámbar no forma parte del coste final. La piedra procede de fuera de Excavaciones.

En E.5B se mantienen las probabilidades originales reducidas por fuente. Por ejemplo, el cráneo automático temprano conserva 0,000015 × 0,025 y el manual 0,00008 × 0,025. Una entrega controlada con uniforme 0,0000002 pasa el filtro. No se añade el 0,5 % de D.4 ni se vuelve a descontar. Se reconstruye el saldo temprano de los cinco materiales con los eventos anteriores a la visita. Se comprueba el saldo final contra cada inventario comprimido, sumando también los recibos directos de expediciones E.6 que no pasan por addInventory. La política antigua no gasta esos cinco materiales antes de la visita. Se verifica la compra previa de n_paleo_cons. Los máximos coinciden incluso variando las piedras de cero a cien.

## Modelo persistente

* Cada clave histórica de museum.collections se vincula a una entrada de museum.e7.samples. El legado guarda nivel I, cantidades instaladas y coste efectivo desconocido. La migración no debita materiales y no toca exhibits. El resto de entradas registra cada pago con objetivo, incremento nominal, descuento y consumos efectivos.
* La ficha calcula sin mutar. Primero utiliza piezas fabricadas y luego expande solo lo que falta. Descuenta un fragmento de hueso largo con n_paleo_cons o uno en los componentes con cinco o más fragmentos mediante n_montaje_na. No se aplican ambos a una misma pieza. Si falta algo se rechaza la operación completa. Al cambiar curva se conserva el máximo por ingrediente. No hay devolución, cobro retroactivo, salto de nivel ni VI.
* La progresiva modula la diferencia sobre uno por 1,2 / 1 / 0,9 / 0,8 según dificultad. Las otras dos siguen el generador de D.5 sin esa modulación. Los raros escalan a mitad de pendiente y se redondea hacia arriba. Los cráneos base se fijan. Se conservan las adiciones anatómicas escalonadas. Solo seis especies requieren cráneo antes de V.
* Los hitos G01–G07 se registran una vez en paid con valores 1, 1, 1, 0, 1, 1 y 2. En el legado, los umbrales de 1, 10 y 30 ya remunerados por montajes históricos no se pagan otra vez. Se conserva el prestigio anterior. Las nuevas muestras marcan el asiento E.5 como cubierto. El acceso continental sigue usando las reglas previas.
* El cálculo de M1 sustituye solo el término de conjuntos fósiles. Suma 0,00017 por punto ponderado y 0,002 por familia completa al menos en III. M2 es una hipótesis propia. Suma 0,00014 por punto ponderado, y por familia añade 0,0005 al llegar a I, 0,001 a III y 0,0015 a V. Cada muestra aporta además 0,0002 en III y 0,0004 en V. El reconocimiento descriptivo cuenta uno por III, dos adicionales por V y uno por cada etapa familiar I, III o V. No es moneda ni requisito. Los topes M3 cambian solo el máximo de M1. M0 usa los conjuntos históricos y la trayectoria histórica se detiene en I.

## Excavaciones y sesiones

Las [180 combinaciones](yacimientos.json) cruzan los diez sitios, seis orientaciones y tres modos antes de mejoras. Se conservan región, visita de Norteamérica e investigación del sitio. La columna inv de d5.json rige la orientación. El coste y la duración combinan modalidad y orientación una sola vez antes del redondeo. Profunda desde instalación III duplica coste y tiempo y conserva dos fragmentos y una tirada de diente extra. Especial en V aplica ×1,5 y mantiene la huella adicional. La investigación suma un fragmento antes del ajuste de orientación y preparación añade 0,10 de huella y 0,05 de garra antes de orientar, con límite uno.

P0 usa el recibo del motor. P1 sustituye los pesos de diente, huella y garra en sus tiradas originales. P2 añade una sola comprobación independiente para la pieza local al 1,5 %. P3 permite orientar, hasta 4,5 % para componentes. En los diez sitios se conserva la probabilidad base de cráneo. La prospección craneal la duplica y sacrifica la mitad de fragmentos y dientes. Los precios y condiciones de P1–P3 quedan en la reserva. El recibo vuelve a la transacción nativa. Se mantiene la cola gratuita de cero a tres puestos de espera por instalación, dos reservados e inactivos y sin sexta plaza. Las seis modalidades de expedición y la cartografía sin presupuesto diario siguen en E.6.

[Procesamiento y Android](procesamiento.md) · [Informe de cola tras reapertura](cola.json). En el contraste original, E6-DRAIN visitó Asia en los días 29 y 28, frente a dos controles casuales censurados a 30. El día adicional de E.7 comienza desde esos controles con atraso acumulado. Ambos controles pareados terminaron con 42 segmentos frente a cero. El intervalo de quince minutos dejó iguales las subvenciones de los dos intensivos en ese día. Los importes de casuales también dependen de descubrimientos tras el vaciado.

## Cómo interpretar los archivos

**Pares.** E7-C retoma E6-INT y E7-INT usa vaciado, S2 a 15 min y M1. Comparten guardado sintético y horario generado para un día nuevo. Se reinician los contadores de sesión y el programador horario con la semilla del perfil. Los saldos son finales, los flujos corresponden al día añadido. Se elige el mayor peso craneal accesible, con orientación solo si se investigó y no hay cráneo. Se intenta una mejora por sesión. El seguimiento prueba interoperabilidad, sin inferir una nueva fecha continental a largo plazo.

**Aisladas.** Arranque regular con saldo temprano y resto de perfiles sin fósiles por censura. Se provisionan 212 piedras, preparación y mejora de fragmentos, además del ahorro en hueso largo. No se simula la compra de esas investigaciones, la llegada de fósiles por otras rutas ni la apertura adicional de regiones. Los primeros cinco sitios se suponen disponibles para comparar políticas. Hay una, tres o seis excavaciones normales diarias según perfil. Se resuelve al cierre diario y se prioriza nivel menor y después menor gasto de fragmentos entre opciones asequibles. Las órdenes paran al completar el objetivo. Los resultados del día cero usan el inventario inicial.

En rotación se alternan Gran Bretaña, Alpes, Namib, Canadá y Anatolia. P3 sistemática orienta desde el día 31 hasta obtener 22 cráneos. La adaptativa supone también montaje disponible desde entonces, prioriza Canadá y orienta si no queda cráneo. Tras reunir 22 alterna Namib con menos de cinco dientes y Gran Bretaña en otro caso. La sensibilidad limitada acumula £1.500 y 500 de conocimiento por día para excavaciones. Es una hipótesis de financiación, sin límite sobre subvenciones. Las tiradas del estudio craneal parten de cero sin mejoras, con semillas 10007 × índice de 1 a 500. Se mide hasta el cráneo 22 sin consumir materiales. La columna over1620 cuenta ensayos y los percentiles usan rango superior.

**Diccionario.** I, III y V cuentan niveles mínimos. first, third, fifth, ten, thirty y all son días de primera I, III, V, décima I, trigésima I y trigésima V. Un blanco significa objetivo ausente o censurado. El resumen deja vacía la mediana de tiempo si falta algún caso. n son órdenes, occupation es tiempo ocupado dividido por el tiempo disponible de dos puestos, blocked cuenta días con insuficiencia financiera y skullOnly cortes con alguna mejora detenida exclusivamente por cráneo, incluido el inicial. got, spent, left y use detallan obtención, gasto efectivo, saldo y actividad. El saldo incluye la dotación inicial. M0–M3 son ingresos adicionales estimados al aplicar el bono al ingreso diario medio del control, que puede incluir otros extras. net resta a M1 el coste en libras, salvo en histórica que usa M0. Las tasas aisladas en tasas.json sí provienen directamente de museumRate.

## Verificación reproducible

Los [30 criterios](pruebas.json) se evaluaron en el arnés. Hay 27 OK, AT-27 limitado a la ficha de datos, AT-30 acotado a la ruta de control y AT-26 en conflicto. Los ocho incrementos indirectos son II y IV de Oviraptor y Quetzalcoatlus y II–V de Pteranodon. El ensayo identifica el conflicto expresamente. No lo contabiliza como conformidad. Se prueban además 450 pagos de nivel, las 180 combinaciones con investigación, cancelación, doble tick, recarga y guardado sintético local. El ensayo de interrupción de E.6 verifica escritura atómica y versiones obsoletas.

Desde la raíz, con Node y Python, sin cambiar de rama. El Excel usa el entorno de hojas de cálculo de Codex.

```bash
mkdir -p ../work/e7
git archive f77a29f40a597f87dc2d5552450d5f34cdf5f24c docs/bal01d5 | tar -x -C ../work/e7
node scripts/e7-base.cjs
python3 scripts/e7-catalog.py ../work/e7/docs/bal01d5
node scripts/e7-levels.cjs
node scripts/e7-digs.cjs
node scripts/e7-museum.cjs
node scripts/e6-test-contracts.cjs
node scripts/e6-test-facilities.cjs
node scripts/e7-test.cjs
bash scripts/e7-pairs.sh
node scripts/e7-sim.cjs
python3 scripts/e7-report.py
```
