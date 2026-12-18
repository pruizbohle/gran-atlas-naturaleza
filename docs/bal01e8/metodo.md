# E.8 · Diseño experimental y reproducción

## Fuentes y separación

Se tomó como base [E.7](https://github.com/pruizbohle/gran-atlas-naturaleza/tree/1bbc4d415fc2b9231b16bcaeaf7b3032ac3bbb63/docs/bal01e7) y se leyó [D.6](https://github.com/pruizbohle/gran-atlas-naturaleza/tree/0454d0d5f6303c5b806480c8ea78d837d1d4a110/docs/bal01d6) sin fusionar ramas. El volcado [objetos.json](objetos.json) coincidió byte a byte con la extracción del motor local. [d6.json](d6.json) es el diseño original. [configuracion.json](configuracion.json) selecciona la variante recomendada. Los valores de tiradas limitantes de [catalogo.json](catalogo.json) son estimaciones D.6, no tiempos observados.

El punto de entrada es game de scripts/e8-effects.cjs. Admite semilla, exportación sintética opcional, variante y lista de efectos que se quieran desactivar para pruebas. Extiende en memoria la copia de E.7, usando el taller, la validación de compras, el inventario, el registro de actividades y los pagos originales. Cada experimento recibe una copia de su estado y de su libro de órdenes. Los programas previos conservan sus rutas predeterminadas. Las muestras E.8 se mejoran mediante h.build y se consultan mediante h.e8.quote.

## Perfiles y escenarios

Se usaron los cierres de docs/bal01e6/runs/E6-INT, los mismos que alimentaron los pilotos E.7. Las regulares 29, 31, 37, 43, 47 y 53 se retoman al día 60, la 41 al 90. Las casuales 29 y 41 se retoman al 30 y las intensivas 29 y 41 al 14. Primero se vacían las búsquedas pendientes a reloj fijo en E.7. No se contabiliza ese trabajo como producción del equipo.

|Caso|Investigación y ropa|Elección de equipo|
|---|---|---|
|E7|Semántica anterior, incluidos sustitutos adquiridos|Equipo de la partida|
|S1|Doce equipables, sin los cuatro bonos sustitutos|Equipo de la partida|
|S2|S1 con textos de alcance corregidos|Equipo de la partida|
|S3|Prendas D.6 disponibles en ese cierre|Alterna torso según la acción|
|S4|Como S3|También alterna las otras ranuras entre piezas en posesión|
|S5|Como S4 con descuento de excavación en el abrigo|Misma regla que S4|

En S3–S5 se intentan comprar en orden los nodos elegibles y fabricar con el taller y el stock existentes. Se respetan las dependencias y el nivel mínimo de cada componente. Se conserva una compra aunque los materiales no alcancen. Las variantes reciben el mismo punto de partida tras estas operaciones. La columna when de [acceso](acceso.json) procede del registro previo. Un nodo comprado por el piloto solo demuestra que era accesible al corte. No se atribuye un primer día de disponibilidad a cortes sin registro. [Consumo](consumo.json) detalla las salidas reales. [Uso](uso.json) mide horas equipadas en las trayectorias históricas y no las extrapola a E.8.

Cada piloto avanza 15 minutos, solicita S2, intenta una extendida o un estudio local y, si corresponde, una excavación en el primer sitio admisible. Después realiza 8, 20 o 40 búsquedas manuales según perfil, en un bloque sin coste de reloj por pulsación. Finalmente avanza una hora y agota el procesamiento. Se trata de ausencia simulada. Las órdenes más largas pueden seguir en curso. Los escenarios especializados prefieren amuleto de ámbar para la solicitud, collar, morral y gorro para el bloque de viajes, catalejo y académico en campo, capucha y colgante del explorador durante la ausencia. Si falta una pieza, conservan la disponible. No se simula tiempo de navegación de menús.

[Resultados por semilla](pilotos.json) registra GBP y K desde después de las compras, net y netK desde antes. La compra de investigación entra en el segundo par. No se convierten materias primas ni conocimiento a libras. El resumen calcula primero diferencias pareadas y después la mediana. Con dos casos puede aparecer media unidad. La misma semilla no asegura eventos idénticos después de que una acción altere el consumo de aleatoriedad. Las 66 ejecuciones se repitieron con resultados idénticos por SHA-256 para acceso, consumo y pilotos.

## Pruebas dirigidas y prioridades

1. **Campo.** [Base](base.json), [efectos individuales](individual.json) y [256 cargas](combinaciones.json) usan una región inicial, una especie descubierta y expuesta, tres ayudantes, sin prisma ni diario. manual y auto son probabilidades. Kmanual y Kauto son expectativas brutas tras redondeo del encuentro o rastro, antes de ponderar por especie y SCI. loot mide el umbral de la primera tirada clásica en puntos sobre cien. classicK y classicGBP son notas y premio de costa. grant es una solicitud con una especie. museum es la tasa por minuto del arnés. costGBP y returnGBP agregan una orden por modalidad programable, con investigaciones habilitadas. digGBP corresponde a Canadá estándar. En individual, la ausencia de una columna indica delta cero. No hay puntuación compuesta ni hipótesis de precios para comparar conocimiento con libras.
2. **Chaleco.** [Campo](campo.json) usa uniformes emparejados y una probabilidad de observación de 0,50. Se compara 0,03 con 0,04 en la misma tirada ambiental y 0,12 con 0,14 si hay observación y faltan registros. Conducta permite 0,15 a 0,17, con tope 0,20. Se conservan las bandas preexistentes del Museo sobre la tasa original. La búsqueda automática conserva 0,0075 ambiental y 0,12 de alimentación. El encuentro sigue limitado a 0,96. Las búsquedas se agotan antes de cambiar equipo. En producción se debe impedir el cambio mientras se liquida tiempo anterior.
3. **Reservas.** Las breves nuevas capturan el equipo al zarpar. Las que ya existían sin instantánea mantienen la semántica anterior. Las órdenes largas fijan precio, retorno y probabilidad de evidencia al reservar, incluidas las que esperan en cola. Los descuentos de Logística u Oceanía se suman al de la chaqueta hasta 30 %, sin acumular ambas investigaciones. Redondeo hacia arriba a libras enteras, unidad de la cola. El collar modifica el retorno una vez. La brújula, el gorro y el morral conservan su alcance clásico. No se cambian las provisiones ni los intentos cartográficos. [Viajes](viajes.json) usa 10.000 semillas por fila, una especie elegible y un objetivo por modalidad. n cuenta éxitos y offers suma las unidades ofertadas. En la liquidación se aplica el límite de 20 por especie. La casaca actúa en las modalidades Estudio local y Gran expedición con evidencia habilitada. No convierte una orden sin especie en evidencia.
4. **Excavación.** Se usa h.dig con la cola E.6 y probabilidades E.7. [Abrigo](abrigo.json) cubre diez yacimientos, cuatro orientaciones y cuatro tratamientos de 10.000 órdenes normales cada uno. Se activan preparación y el fragmento de mejora. El tratamiento D6 suma 0,02 de huella y 0,01 de garra antes de orientar, con máximos 0,85 y 0,35. Reduce un 10 % el tiempo de excavación y prospección ordinaria, aditivo hasta 30 % y mínimo de 30 segundos. No se interviene en relictos. La alternativa de fragmentos usa un flujo separado para añadir uno con probabilidad 0,20. S5 reduce solo el coste en libras ya orientado. Ninguna variante modifica cráneos ni añade una tirada de rareza. Los tiempos de órdenes en espera se fijan al programar. Se conservan capacidades, reservas, cancelaciones e informe.
5. **Persistencia y anatomía.** No se reasignan identificadores de prendas ni se reabre una compra ya pagada. Las recetas usan el inventario real y descuentan las piezas intermedias que se tienen. El [registro AT-26](AT26.json) enumera solo deltas modificados. Sobre la progresiva afecta a Oviraptor II y IV, Pteranodon II a V y Quetzalcoatlus II y IV. Una cresta superior ya instalada cuenta por tres huesos huecos exclusivamente en la ficha de esa muestra. La marca e8Credit evita volver a acreditarla al importar. No se toca la bolsa, la exposición, los pagos anteriores ni la receta compartida de cresta. Se verificaron los 450 pasos de las tres curvas sin reabrir las campañas de paleontología.
6. **Limitaciones.** El comparador es una ficha local de lectura con bolsa ilustrativa y equipo prefijado. Se verificó que caben los 16 casos en 320, 360 y 390 × 640 px con Chromium. No acredita el cliente Android. Los cambios rápidos de prendas pueden favorecer la microgestión. Antes de integrar, probar el flujo de cambios y etiquetas de reserva con jugadores, y confirmar la decisión del abrigo. El medallón usa el cálculo actual. Los conjuntos históricos y su protección quedan fuera de E.8.

## Reproducción

Desde la raíz experimental con Node, Python, Chromium y Playwright. Los pilotos no leen guardados del usuario. La consolidación necesita el entorno de hojas de cálculo de Codex. Los datos se generan en docs/bal01e8 y el constructor temporal de Excel usa el motor de informes del repositorio.

```bash
node scripts/e8-gear.cjs
node scripts/e8-effects.cjs
node scripts/e8-pilots.cjs
node scripts/e8-compare.cjs
node scripts/e8-check.cjs
node scripts/e7-test.cjs
node scripts/e6-test-contracts.cjs
node scripts/e6-test-facilities.cjs
python3 scripts/e8-report.py
```

Los controles de regresión anteriores se ejecutaron con sus opciones originales. El listado [pruebas.json](pruebas.json) distingue el control directo de lo que solo se ha comprobado en modelo, prototipo o con la conciliación de precio.
