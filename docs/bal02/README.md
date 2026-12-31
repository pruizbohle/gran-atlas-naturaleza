# BAL-02 · Integración hasta B10

[B10 · Consolidación técnica](B10.md) · [91 casos](B10-deuda.json) · [Parámetros](B10-parametros.json) · [Migraciones](B10-migraciones.json) · [Móvil](B10-movil.json) · [Reservas](B10-reservas.csv)

[B8 · Museo moderado](B8.md) · [Matriz de beneficios](B8-beneficios.csv) · [Parámetros E.10](B8-parametros.csv)

[B7 · Equipamiento S5, especialización e instantáneas](B7.md) · [Objetos e investigaciones](B7-matriz.json) · [Ahorro por orientación](B7-ahorro.csv)

[B6 · Paleontología, excavaciones, niveles y réplicas](B6.md) · [B5 · Comercio, materiales y evaluación económica](B5.md) · [B4 · Expediciones, cartografía y colas](B4.md)

Informes posteriores a B1: [B2 · Investigaciones](B2.md), [matriz de las 97](B2-matriz.md) y [B3 · Instalaciones y capacidades](B3.md). Lo que sigue describe B0 y B1.

El propietario aceptó el cierre de BAL-01 con las reservas de [E.10](https://github.com/pruizbohle/gran-atlas-naturaleza/tree/bb658853/docs/bal01e10). Se ejecutaron los dos primeros bloques del [plan de Claudio](https://github.com/pruizbohle/gran-atlas-naturaleza/blob/0345b1c1/docs/bal02-pre/07-orden-implementacion-checkpoints.md). Se partió directamente de UX-02 6af842b49f48068e3062a571d40c354d87a2e24f. Las ramas de diseño y experimentación se consultaron como referencias. La aplicación sigue siendo la beta 5.7.0 y el cambio de caché identifica el contenido de cada bloque.

| Bloque | Rama y etiqueta | Resultado |
|---|---|---|
| [B0](B0.md) | bal02/b0-fundaciones · bal02-cp0 (f042b5b4) | Estado, migración, recuperación, pruebas y separación de canales. Sin efecto de balance. |
| B1 | bal02/b1-economia · bal02-cp1 | Nace de cp0. Motor y pruebas en 4b88504c. Se activan economía, ciencia y prestigio. |

## Reglas integradas en B1

Se verificó la huella del [conjunto de 386 registros](https://github.com/pruizbohle/gran-atlas-naturaleza/blob/bb658853/docs/bal01e10/parametros.json). Se aplican los diez de bloque 1. Los demás permanecen como referencia para los siguientes bloques. Los identificadores de los guardados siguen siendo estables.

| Fila E.10 | Efecto y punto de aplicación |
|---|---|
| Cuaderno IV–V | stageRequirements calcula £350 y £700. La validación de avance y el cobro comparten el mismo precio. Los niveles antiguos no se recalculan. |
| Rango II | RANKS de mec04-society.js usa 4 P y diez especies. Los otros 19 umbrales se conservan. La tabla archivada de la beta permanece intacta. |
| Prestigio continental | Se mantienen Asia 10, África 53, Reconocimiento del Atlántico 116 y Norteamérica 125. Se verifican además los mapas, las investigaciones y los derechos históricos del motor. Ninguna fecha de visita habilita o deniega un viaje. |
| Ediciones | Sociedad → Publicaciones → Atlas total muestra el siguiente objetivo. nextAtlasB1 exige obras, visitas, compras y K. Los seis cobros suman 50.000 K y conceden 27 P. Cada botón lleva el identificador de la edición, por lo que un evento repetido no compra la siguiente. |
| Prestigio por hito | syncPrestigeB1 acredita dos puntos por mapa continental, primera visita fuera de Europa por territorio cartográfico y colección completa. Un punto por relicto o legendario. Se registran con valor cero los hitos presentes al migrar. Se mantienen las monografías ordinarias y se reservan los hitos paleontológicos para su bloque. |
| Subvención | Intervalo de 900 segundos. grantQuote usa la fórmula histórica con su redondeo y equipo antes de aplicar S2. El importe mostrado y la transacción usan la misma función. Se mantiene el libro por fuente. |
| S2 | Se paga el 100 % de las primeras £700, el 50 % hasta £2.000 y el 25 % del exceso. Se conservan fracciones de libra. |
| SCI | Antes de cada encuentro se selecciona 60 %, 45 % o 35 % según el acumulado, con cambios en 120.000 y 240.000. La búsqueda manual usa 100 % en esta capa. Los rastros no incrementan el contador. |
| Modelo C | fieldKnowledge calcula una sola recompensa por búsqueda, repartida entre especies seleccionadas antes del multiplicador de censo. Interpola 1, 0,8, 0,6 y 0,4 a 100, 500, 1.000 y 5.000 avistamientos. Aplica 0,97 en etapa V y suelo 0,4. Se conserva el residuo en millonésimas hasta que se pueda pagar un entero. |
| Museo | animalRateB1 conserva los factores históricos y expresa las muestras en £/min. tick divide el tiempo en milisegundos por 60.000. Los artefactos siguen en £/s. museumRate y exhibitIncome ofrecen equivalentes por segundo a los consumidores antiguos para sumar unidades homogéneas. El límite offline continúa en ocho horas. |

## Persistencia y límites

Se amplía bal02 con el paso b1, el contador science, microK, el límite legacyUntil para segmentos ya encolados y el registro paid. La migración inicial estima SCI desde la suma de avistamientos históricos, como E.7. Las partidas antiguas no distinguen individuos de búsquedas en grupo. En adelante cuenta cada especie seleccionada. La fecha del último segmento previo separa su pago anterior de los nuevos intentos. Las reservas de expediciones y las investigaciones adquiridas permanecen intactas.

El registro de hitos se inicializa cuando ya están disponibles los catálogos y la cartografía. Se sincroniza al guardar, dentro de la misma imagen que los saldos. Las subvenciones y ediciones usan la transacción de MEC-03 y revierten ante error de escritura. Se mantiene el mecanismo de recuperación de [B0](B0.md). Las compilaciones históricas del Atlas repetible no tenían identificadores de edición. Se conserva todo el prestigio adquirido y las seis nuevas ediciones se ofrecen en orden con requisitos y pago explícito, sin abono automático.

## Pruebas reproducibles

Usar Node 24, el historial Git con bb658853 y 6af842b4 y Chromium con Playwright. Se trabajó exclusivamente con perfiles de navegador desechables y partidas de prueba.

```sh
export CHROME=/usr/bin/chromium
export PLAYWRIGHT=$(node -p "require.resolve('playwright')")
node scripts/build-naturalist-release.cjs
node scripts/bal02-integrity.cjs
node scripts/bal02-reference.cjs
node --test tests/bal02-*.test.cjs tests/mec09d-{activities,migrations,persistence}.test.cjs tests/mec09e-gm.test.cjs
node scripts/bal02-mobile.cjs
npm run release:verify
```

- La comparación independiente del JSON con el motor cubrió las diez filas, 7.001 importes, 10.402 factores por especie y seis valores de frontera de SCI.
- Las pruebas B1 cubren selección múltiple, residuo entre sesiones, pagos reales de Campo, segmentos previos, restauración, doble toque, fallo de disco, importe mostrado, límites horarios y ausencia de acceso por calendario.
- En Chromium a 320 y 390 píxeles se publicó la primera edición, se comprobó el descuento de 500 K y el aumento de 2 P, se solicitó una subvención y se recargó la partida. No se detectaron errores de página ni desbordamiento horizontal en la vista de edición. Game Master pasó sus tres pruebas.
- La primera ejecución de versión señaló la comparación de rango II contra los cinco puntos de la tabla histórica. Se actualizó la expectativa a los cuatro de E.10 y se mantuvo la igualdad de los otros 19 rangos.

- La subvención pasó del grupo histórico de operaciones en memoria al de transacciones completas. Al fallar el guardado se revierten el saldo, la fecha y el libro. Se probó que reintentar equivale a un único cobro limpio. Las 62 pruebas de B0, B1, migración, actividades y persistencia pasaron sin omisiones.
- La ejecución final de release:verify con Chromium pasó 302/302 sin omisiones. Una ejecución concurrente previa había medido 264 ms al abrir Objetos. La repetición sin carga competidora pasó el límite original de 250 ms. Conviene medir de nuevo en un teléfono de gama baja.
- Se verificó el contenido de los 9.168 recursos offline y 430 bajo demanda contra la revisión de B1 df6a2af9f5a6. Los recursos artísticos permanecen intactos.

## Reserva de progresión detectada en B1

La prueba histórica de MEC-09B partía de una partida nueva, sin ayudas, y exigía alcanzar Asia y el rango IV. Se agotaron sus 130 pasos con 5 P, una obra, £15.709 y 8.426 K. En la base el mismo presupuesto bastaba. Se amplió el presupuesto de comprobación a 330 pasos manteniendo semilla 31, intervalos, decisiones por defecto y todos los hitos exigidos. El cambio de ritmo queda documentado como riesgo. No se introdujo ningún umbral temporal en el motor.

| Hito del controlador | Política histórica | Reserva para publicar |
|---|---:|---:|
| Primera monografía | 40 | 69 |
| Fabricación del mapa de Asia | 79 | 148 |
| Desbloqueo de la primera región de Asia | 230 | 162 |
| Rango III | 242 | 181 |
| Rango IV | 322 | 246 |

[Cortes e hitos observados](progresion.json). Son pasos de una política de prueba con 12 búsquedas manuales y un avance de reloj de 30 minutos por paso más el tiempo de búsqueda. El desbloqueo no mide la visita efectiva de E.10. La política anterior canjea K por encima de 8.000 en los primeros rangos. La variante evita canjear si dispone de £1.500 y deja al menos 10.000 K tras pagar un canje. Otros gastos siguen compitiendo por esos recursos. La primera obra y el mapa se retrasan, aunque los rangos posteriores llegan antes. Cambian dos decisiones y las tiradas posteriores. No se generaliza esta observación a toda la población.

Para repetir, ejecutar desde la raíz con true para la variante de reserva y false para el control. Es una simulación de varios minutos.

```sh
node -e "const {log}=require('./scripts/mec09b-progression.cjs').run({seed:31,maxSteps:330,reservePublication:true}); console.log(log.milestones.map(m=>[m.id,m.step]))"
```

## Riesgos y recomendación para B2

1. Tomar bal02-cp1 como origen cuando se autorice B2. Comparar por ID los 97 nodos de investigación de E.10 y mantener los efectos funcionales existentes. La matriz de E.10 agrupa también instalaciones en su bloque 2. El plan de ejecución de Claudio las separa en B3.
2. Repetir el recorrido de la semilla 31 tras incorporar los nodos. Vigilar si un jugador puede identificar cuánto conocimiento conviene reservar para la próxima publicación. Para cada nodo comprobar requisitos, una compra rechazada y otra aceptada, efecto observable y relectura. Probar específicamente los multiplicadores de conocimiento y las bonificaciones del Museo antes y después de una compra. Evitar multiplicar SCI o aplicar dos veces la conversión de unidades.
3. Conservar los derechos de una partida avanzada aunque el nuevo coste sea superior. Verificar las ediciones y los accesos históricos con los nuevos nodos. El árbol vigente limita la extrapolación de ritmo hasta integrar los siguientes bloques.
4. Sigue pendiente validar en Android físico la suspensión, recuperación con poco espacio, lector de pantalla y almacenamiento. La cobertura de Chromium no sustituye esa prueba. Continúan las reservas de E.10 sobre el ritmo paleontológico, los usos opcionales y las colas. No se cambian sus parámetros en B1.

No se inició B2. No se generó APK ni se modificaron main, Android, recursos gráficos, monetización o partidas reales.

## B9 · Consolidación de interfaz

Informe: [B9.md](B9.md) (matriz `B9-problemas.csv`, rendimiento, recorridos, pruebas históricas y capturas).
