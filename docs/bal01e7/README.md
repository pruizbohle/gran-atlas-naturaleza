# EL GRAN ATLAS · BAL-01E.7

**Recomiendo conservar la progresiva como candidata, probar M2 con jugadores y mantener el tope del 10 %.** El coste de oportunidad pesa más que la capacidad de la instalación. Buscar cráneos sin mirar el resto del inventario puede demorar la colección. Queda abierta una incompatibilidad anatómica que afecta a ocho mejoras.

[Excel consolidado](consolidado.xlsx) · [Método, migración y reproducción](metodo.md) · [Procesamiento](procesamiento.md) · [Pruebas](pruebas.json) · [Configuración](configuracion.json)

## Alcance de la evidencia

* E6-INT aporta once controles sintéticos. Las siete partidas regulares visitaron Norteamérica en los días 54–57. Solo la 41 siguió hasta el 90 y visitó Sudamérica el 77. Los controles casuales e intensivos se cortaron en 30 y 14 respectivamente antes del acceso. [Cortes y marcas](control.json)
* Se ejecutaron 11 pares en motor completo, un día adicional desde cada cierre, con y sin tratamiento. Las siete regulares E.7 montaron cuatro muestras cada una. El Museo ingresó entre £0,18 y £0,21 adicionales ese día frente al par, mientras el saldo final quedó unas £2.700–2.800 por debajo. Cambiaron tanto la elección de sitio como las acciones. El efecto conjunto no identifica causalmente cada componente. Las marcas heredadas no son nuevas conquistas. [Pares](pares.json)
* Las 99 trayectorias específicas cubren nueve configuraciones por once combinaciones de perfil y semilla. Los cortes en 60, 90, 180 y 540 son días **desde el acceso**. Los horizontes largos modelan materiales y esfuerzo bajo supuestos explícitos. No validan 540 días de economía continental. [Resumen](resumen.csv) · [Detalle](trayectorias.json)

## Qué cambia para el jugador regular

Medianas de siete semillas, tres órdenes al día. Los recuentos incluyen muestras superiores. La primera I se obtiene al abrir, la primera III en el día 14 y la primera V en el 26. La décima I llega el 13 y la trigésima el 302. Es posible mejorar una pequeña mientras se esperan materiales de las demás.

|Días|Al menos I|Al menos III|V|Gasto acumulado £|Conocimiento gastado|
|---:|---:|---:|---:|---:|---:|
|60|16|14|6|105.120|31.500|
|90|20|18|11|172.620|51.750|
|180|26|25|24|381.420|114.390|
|540|30|30|30|455.930|136.000|

|Tratamiento aislado|Primera V|30 en V, mediana|Completas a 540|Lectura|
|---|---:|---:|---:|---|
|P0, receta I|—|—|No aplica|30 en I hacia el 98|
|P0 progresiva|21|380|7/7|Control de probabilidades|
|P1 progresiva|21|376|7/7|Cambio pequeño|
|P2 progresiva|26|371|7/7|Incluye componente particular|
|P2 moderada|17|371|7/7|Los cráneos siguen limitando|
|P2 avanzada|165|Sin alcanzar|0/7|Mediana de 18 magistrales|
|P3 craneal sistemática|26|415|7/7|Pierde fragmentos y dientes|
|P3 adaptativa con montaje|26|336|7/7|Rango 312–348|
|Misma con financiación acotada|26|420|7/7|245 días con alguna orden bloqueada, mediana|

La candidata combina investigación, estrategia y geografía. No se puede atribuir toda la mejora a la orientación. La ocupación sobre dos puestos fue apenas 1,1 % a 180 días. El ritmo elegido y los recursos restringen más que los segundos disponibles. De dos casuales con inicio vacío ninguno completó en 540 días (25 y 22 en V). Ambos intensivos completaron antes de 180. Son sensibilidades de baja muestra, condicionadas a haber llegado al desbloqueo.

## Lo que limita las mejoras

La matriz de [44 recetas](compatibilidad.csv) y los [150 hitos](niveles.csv) concuerdan numéricamente. La progresiva exige 7.045 fragmentos, 274 dientes, 22 cráneos, 32 huellas, 38 garras **y 88 piedras de río** antes de descuentos. La moderada baja a 5.392 fragmentos y la avanzada sube a 16.602. Las tres exigen 22 cráneos. [Costes por curva](curvas.json)

El inventario temprano regular varió entre 77 y 106 fragmentos, 13 y 28 dientes y 0 y 2 cráneos. Cuatro semillas llegaron sin cráneo. Con el descuento ya adquirido, seis permiten cuatro montajes y la 41 permite cinco. Es el máximo conjunto simultáneo calculado por búsqueda combinatoria. La política del piloto puede elegir otra combinación. [Inventarios y soluciones](tempranos.json)

### Llegar a 22 cráneos desde cero

500 repeticiones por combinación, 10.000 en total. Cada fila fija sitio y orientación. P95 es el número de órdenes que bastó en el 95 % de las repeticiones. El umbral prolongado de 1.620 equivale a 540 días de tres órdenes.

|Sitio|Orientación|P50|P95|Más de 1.620|£ a P50|
|---|---|---:|---:|---:|---:|
|Islas Británicas|Estándar|5.428|7.444|500|298.540|
|Alpino|Craneal|1.215|1.650|32|262.440|
|Namib|Estándar|866|1.193|0|476.300|
|Canadá|Estándar|617|850|0|462.750|
|Canadá|Craneal|310|422|0|372.000|

En Canadá los fragmentos al conseguir el cráneo 22 bajan de 4.614 a 1.240 de mediana al orientar. Conviene alternar. Gran Bretaña sirve para reponer comunes a bajo coste. Namib ofrece una alternativa al 5 % orientada frente al 7 % canadiense. [Diez sitios con P10 a P99 y materiales](craneos.json). En P2 regular hubo una mediana de 116 cortes diarios con al menos una mejora detenida solo por cráneo. En la candidata fueron cero, aunque siguieron faltando otros materiales.

Al cierre de la candidata regular quedan medianas de 8 fragmentos, 43 dientes, 2 cráneos, 394 huellas y 119 garras. Usar primero niveles y componentes compartidos. Tras V, la curaduría actual permite gastar dos huellas y un rastro por dos puntos hasta el tope de 20. Diez análisis desde cero solo absorberían 20 huellas. Fabricar sin demanda desplaza el exceso. Una venta general puede inflar libras, el canje perder escasez y la donación duplicar reconocimiento. Mantener esas tres posibilidades fuera de la candidata. No hay duplicados rentables.

## Museo y Sociedad

Sobre la partida 29 del día 60 y una galería completa impuesta para aislar tasas, el motor partió de £0,552 por minuto en la escala del arnés. [Tasas medidas](tasas.json) · [Cinco niveles y familias](museo.json)

|Modelo|Bono máximo observado|£ por minuto|Prestigio global E.7|
|---|---:|---:|---:|
|M0 conjuntos históricos|12,5 %|0,612000|Sistema anterior|
|M1 D.5|8,171 %|0,591221|7|
|M2 diferenciada|9,882 %|0,599434|7|
|M3 topes 15 y 20 %|8,171 %|0,591221|7|

El propietario tiene motivos para dudar del retorno individual. En M1, pasar T. rex de II a III añade 0,051 puntos porcentuales antes de series. El techo ya deja margen. M2 hace visibles III y V y reconoce familias sin obligar a completar ninguna para viajar. Incluso M2 queda por debajo del máximo histórico. Decidir la protección de colecciones antiguas antes de migrar a producción.

Aplicar los bonos diariamente al ingreso medio observado de cada control da, a 540 días, unas £22.264 extra con M1 y £26.614 con M2 en la candidata regular. Son estimaciones con exposición fija. La mediana del retorno M1 menos excavaciones fue −£433.433. No se monetiza el conocimiento ni se atribuye valor a descubrimientos. La paleontología funciona como destino de recursos y objetivo de colección. No debería prometer autofinanciación.

## Decisiones pendientes y secuencia sugerida

1. Resolver AT-26 con Claudio. Las crestas de Oviraptor, Pteranodon y Quetzalcoatlus requieren dientes indirectamente. Mantener I y decidir si congelar esas crestas en II–V o aprobar una sustitución anatómica. Las cifras aquí conservan D.5 íntegro.
2. Mantener SCI, S2 y quince minutos en evaluación. La mediana de 136.000 de conocimiento gastado durante toda la colección y el saldo E6 de 643.187 en el día 60 tienen horizontes distintos. Hace falta observar el gasto conjunto antes de reducir SCI.
3. Para E.8, contrastar el coste de oportunidad con el diseño de equipamiento cuando esté disponible. Para E.9, repetir campañas integrales con y sin paleontología y medir si el prestigio desplaza visitas. Para E.10, validar cierres Android, comprensibilidad de la ficha y atractivo de III/V. Son recomendaciones sin implementación.

Se cierra la experimentación E.7 en su rama. Sin cambios en www, APK, producción, partidas reales, pagos, catálogos o rama de diseño.
