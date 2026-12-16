# Método, reproducción y siguientes pruebas

## Procedencia

Rama bal-01e/experimentacion desde 759aa23ff54b71c664e4bd76782d726776d10e4e. Diseño leído desde ee8f43491fd90f9e4af20718cc08a853a48bd9c3 mediante git show. Motor f999f6940f81a8542f16db43f3864d4bf54d383e, árbol www bb48083b9eab24f946936ee74f481cff6979b026. [Referencias](referencias.json) identifica por SHA-256 los archivos de E, B.3, GEO, D y D.2. La lectura automatizada recorre todos los archivos y comprueba los JSON y los contenedores comprimidos. La revisión de contenido se centró en el catálogo, las decisiones, rutas, sistemas y resultados pertinentes. No hubo fusión ni escritura en diseño.

## Cómo interpretar la campaña

Se usaron procesos independientes con el motor instrumentado en memoria. El controlador procede de bal01-sessions.cjs. Se conservan tres o cuatro sesiones de ocho a doce minutos, horas con variación, dos decisiones regulares y hasta dos salidas por sesión. La semilla del reloj se separa de la del juego. Las decisiones divergentes cambian la secuencia posterior de tiradas. Los pares controlan calendario y semilla inicial, sin imponer coincidencia de resultados.

Ante un documento listo se da prioridad a la investigación territorial elegible. Si falta dinero se intenta reservar el coste y £100. Se elige la primera compra realizable, se verifica el cambio en purchases y se mantienen alternativas de rango, fabricación, exploración, Cuaderno, mejoras e investigación. La política no lee el día objetivo. En todos los tratamientos se usa la misma preferencia de ruta según visitas previas. La disponibilidad real depende del motor. La sesión puede agotar sus decisiones entre acreditar y viajar. Las prioridades explícitas de compra llegan a las fosas, pero la reserva especial de fondos llega a Norteamérica. La ruta dirigida de estrés sí gestiona materiales intermedios repetidos. El controlador regular requiere más desarrollo para ese tramo.

Se registran hitos al ejecutar decisiones y al cerrar la sesión. La fecha de una pieza mide su observación en inventario. El primer viaje fuera de las islas se reconstruye con travel. En bruto visit_Europa incluye las islas. Las celdas vacías de hitos son eventos no observados al corte. Los agregados usan la mediana habitual y cuartiles por rango superior. Las proporciones de acceso se leen en mean para Asia, África y NA. La curva del Excel compara las medianas disponibles por horizonte, con tamaños distintos. Consultar Agregados antes de comparar. Los cortes 30, 60 y 90 corresponden a la misma partida.

[Archivos de partida simulada](runs/) contiene instantáneas, compras, objetos, balances, fuentes, sesiones, gastos y trazas de bloqueo. [Gastos](gastos.csv) recoge caídas netas por acción, por lo que un ingreso simultáneo puede compensar un gasto. [Agotamiento](agotamiento.csv) calcula identificadores distintos adquiridos entre los de la etapa. [Bloqueos](bloqueos.csv) lista requisitos observados del siguiente destino. Las sesiones sin acción prioritaria son un indicador parcial. No equivalen a tiempo subjetivo sin objetivos. Las ranuras de excavación registran tiempo libre y espera tras finalizar en el controlador heredado. Antes de Norteamérica están inhabilitadas en GEO y ese tiempo debe excluirse de la ociosidad productiva. No se dispone de medición continua de todas las demás ranuras.

El tiempo pasivo útil se limita a ocho horas por ausencia. Los vencimientos dependen del reloj, la reclamación del retorno y la producción del instante de búsqueda. auto_offline clasifica avistamientos por su origen y auto_processed_offline por el momento de procesamiento. En la extensión a 90 días fueron 1.107.435 y 67.131 respectivamente. La diferencia no se suma al Campo manual. Las búsquedas pendientes pueden continuar al abrir la sesión.

## Niveles de prueba

- **Predicados sintéticos.** e4-check prepara saldos, ingredientes, visitas o compras. Prueba transiciones, límites, ediciones, bloqueos, ayudas, consultas, conservación y recarga. No mide dificultad. Al compilar dos veces con 20 publicaciones y dos con 25 se obtuvieron cuatro puntos en BASE, uno en FIRST y dos con ediciones. Las otras cinco recompensas conservan el control histórico de E.1–3. ALL queda como variante de reserva.
- **Distribuciones de salidas.** e4-routes prueba 10.000 claves por par mapa/ruta y 30 secuencias independientes del calendario, reutilizadas entre cuatro tasas y tres rarezas. El modelo termina al décimo acierto. Sus semillas no son 30 partidas completas. Los rendimientos por hora suponen relanzamiento inmediato y los costes se expresan por libra invertida antes del premio.
- **Grafo y materiales.** Las 941 aristas cubren 272 vértices. Los orígenes de recursos y las métricas son entradas, y las alternativas de ruta no se exigen simultáneamente en el motor. El orden topológico es una comprobación estructural. No demuestra solvencia, ni modela todos los sorteos, ni el consumo de dos morrales. El recorrido parte de £420 y cero conocimiento, hace avanzar el reloj en pasos de 15 minutos y utiliza acciones del juego. Su frecuencia y compilación repetible son deliberadamente extremas.
- **Campaña.** Siete regulares integrales hasta 14 días, tres BASE emparejadas, comparadores de diez días con 29, casual e intensivo de siete días y una extensión a 90. Sin GM ni edición de recursos. La prueba de 14 días de la integral 29 se reprodujo byte a byte. Las tablas de selección ambiental y las fechas de eventos se almacenan temporalmente por parámetros constantes. Se verificó también igualdad de un piloto CORE con y sin esa optimización.

## Ejecución desde la raíz

Se necesitan Node 24, Python 3, Git y acceso local a los dos commits. Solo la exportación Excel depende de @oai/artifact-tool. Los comandos regeneran los archivos experimentales. Cada semilla conserva su último horizonte, por lo que se ejecuta una vez hasta el corte mayor.

```bash
python scripts/e4-design.py
node scripts/e4-check.cjs
node scripts/e4-routes.cjs
python scripts/e4-graph.py
node scripts/e4-path.cjs --primero
node scripts/e4-path.cjs
for seed in 29 31 37; do node scripts/e4-run.cjs BASE "$seed" 14; done
for seed in 29 31 37 43 47 53; do node scripts/e4-run.cjs GEO-INTEGRAL "$seed" 14; done
node scripts/e4-run.cjs GEO-INTEGRAL 41 90
for id in GEO-CORE GEO-CART GEO-AUTO GEO-CUAD R5 P0 M25 M30 M40; do node scripts/e4-run.cjs "$id" 29 10; done
for profile in casual intensivo; do node scripts/e4-run.cjs GEO-INTEGRAL 29 7 "$profile"; done
python scripts/e4-report.py --excel
git diff --exit-code 759aa23 -- www
```

El diseño completo de configuraciones está en [configuraciones.json](configuraciones.json). Retirar --excel permite recalcular solo las tablas. El libro incluye 25 tablas con filtros y la curva. El exportador usa el paquete del entorno o node_modules local.

## Orden recomendado tras revisión

|Fase|Pregunta verificable|
|---|---|
|E.5|¿Cuánto cambia la liquidez reservando decisiones para ayudantes, Sociedad e instalaciones? Comparar 0/1/2 puntos por mapa y 4/5 de primer ascenso con calendarios comunes.|
|E.6|¿Qué ruta se escoge por tiempo, coste, premio y disponibilidad de sesión? Medir ocupación y demora de reclamación de cada instalación antes de fijar las cinco duraciones.|
|E.7|¿Qué fracción del depósito fósil puede aprovecharse al llegar al Nuevo Mundo? Conservar diez yacimientos y treinta montajes. Separar cráneos, dientes y otras fuentes.|
|E.8|¿Las comparativas de equipo justifican sus precios? Probar conflicto de ranuras, orden de consumo y reserva del segundo Morral sin crear prendas nuevas.|
|E.9|¿Se conserva la experiencia de Campo y la posibilidad sin indicios? Medir rachas sin introducir garantías ni modificar los tres indicios.|
|E.10|Repetir la combinación validada con hasta 30 pares, ampliar perfiles y comparar 60/90/180 días si la política ya compra mejoras. Decidir entonces sobre costes y ritmo final.|
