# BAL-01A · Parámetros extraídos del motor vigente

El árbol Git `www` es `bb48083b9eab24f946936ee74f481cff6979b026`, idéntico al de `f999f6940f81a8542f16db43f3864d4bf54d383e`. El piloto histórico se conserva en `docs/bal-01/`. Leí los documentos de Claudio en `b8355a45aa3c8e42b62cd3ebf0244e355c7a32a6` como hipótesis de diseño.

El [inventario estructurado](inventario-motor.json) y el [Excel por sistema](inventario-motor.xlsx) cubren 57 investigaciones, 55 aristas de investigación, 25 niveles de Campamento, 20 rangos, 125 regiones, 529 objetos del arnés, 44 recetas paleontológicas, 19 viajes y 10 yacimientos. Incluyen fuentes declaradas de materiales, insumos de recetas, costes, recompensas, condiciones de acceso y modalidades de la infraestructura. Para dependencias transversales, consultar el [grafo integral anterior](../mec09d/grafo-progresion.md) y las tablas de continente, investigación, rango y Campamento de esta extracción. El grafo anterior tiene su propia revisión de origen.

Los valores declarados proceden de las tablas que carga el arnés. La pestaña `effectiveInitial` ejecuta funciones del motor sobre la partida nueva. Los valores con modificadores durante progresión requieren un estado explícito. El inventario conserva la marca `provisional` de los niveles y los factores de las modalidades. La extracción refleja tablas serializables. Las funciones dinámicas, multiplicadores acumulados de estados avanzados y canales secundarios de recompensa siguen requiriendo trazas para cerrar la auditoría integral.

## Economía

`income` de Sociedad es `floor(moneyLedger.total)`, un acumulado de libras registradas por el motor. Las compras reducen el saldo y el acumulador registra entradas según su procedencia. Separar saldo, gasto e ingreso antes de estimar excedentes. La muestra de sesiones registra el libro por fuente y las reducciones netas de saldo observadas en cada clase de acción. Las operaciones con pagos y cobros simultáneos pueden requerir trazabilidad adicional.

## Paleontología

La costa británica declara £55 por excavación y 3 % por garra. La Cuenca Alpina declara £135 y 7,5 %. El coste esperado por garra en modalidad base es £1.833,33 frente a £1.800 respectivamente. Con Preparación de especímenes, al sumar cinco puntos porcentuales, los costes pasan a £687,50 y £1.080. La comparación excluye conocimiento, acceso, duración, ocupación, otras recompensas y tiradas adicionales. Por tanto, una ventaja puntual para un material no determina una política dominante.

Los guijarros se compran por £30 tras habilitar el comercio con Astillero. También constan en el cargamento de Cabotaje de suministros y en las tablas de hallazgos de costa y Alpes. La prueba PALEO-01 compra guijarros mediante la operación ordinaria del motor y completa los 30 montajes. La prueba de alcanzabilidad se reprodujo sobre este árbol.

El caso reproducido utilizó la semilla `0x507001` y reunió 1.650 fragmentos, 6 cráneos, 83 dientes, 20 guijarros, 9 garras y 9 huellas. El tiempo de 144,82 h es virtual y deriva de la política de excavación continua con financiación por subvención. No estima cuánto tardaría un jugador con sesiones. [Salida reproducible](paleo-reproduccion.json)

```sh
ATLAS_PALEO_METRICS=1 node --test --test-name-pattern='completa los 30 montajes' tests/paleo01.test.cjs
```

Como control aritmético, seis cráneos con probabilidad constante de 0,004 por excavación tardan en promedio 1.500 tiradas. Bajo ese modelo binomial, la probabilidad de seguir con menos de seis tras 2.496 tiradas es aproximadamente 6,73 %. El cálculo solo describe cráneos con tiradas independientes y probabilidad constante. Los 2.497 del ensayo corresponden al conjunto de ingredientes, y el dato observado por sí solo no demuestra una diferencia de reglas.

La [comparación por yacimiento y material](yacimientos.csv) desglosa coste monetario, conocimiento y segundos de trabajo por unidad esperada en modalidad normal. Presenta tanto la base como Preparación de especímenes. El escenario preparado mantiene constantes los demás modificadores, incluido el nivel de excavación. El coste del terreno, el tiempo de ranura libre, los extras de modalidad y las restricciones de acceso se interpretan aparte.
