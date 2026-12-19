# El Gran Atlas · BAL-01E.9
## Informe ejecutivo

**Recomendación experimental — moderada con S5 y AT26.** Mantener los conjuntos históricos, limitar a 10 puntos porcentuales (pp) el ingreso zoológico nuevo y abonar la mitad del conocimiento de coleccionismo por evento. Reconocer familias y gabinetes sin prestigio extra. Las monografías opcionales conservan hasta cinco puntos de prestigio.

El principal riesgo observado es el pago inicial de conocimiento. En siete partidas regulares, la mediana al migrar fue 5.724 K con D.7 corregida y 2.881 K con la moderada. La diferencia supera la mitad de la producción mediana de una hora de esos controles. Las dos variantes generaron los mismos ingresos. La prueba de catálogo completo reveló además 21 puntos potenciales de prestigio por familias y gabinetes en D.7. Ninguno de los once controles alcanzó esos premios.

[Consolidado Excel](consolidado.xlsx) · [Configuración](configuracion.json) · [Actividades](actividades.json) · [Pruebas](pruebas.json)

Implementación ejecutable en el simulador de la rama de experimentación. Se transforma el motor en memoria. Las acciones se invocan mediante la API experimental, sin interfaz jugable nueva. El punto de partida fue E.8 en 24b9a313 y la propuesta de Claudio en 50b2dc3f. [D.7 original](d7.json) conserva las hipótesis de diseño. Prevalecen la configuración y las recetas corregidas de esta etapa. Sin fusión, cambios en www o main, APK, partidas reales, arte ni decisiones de MON-01.

## Ingresos y reconocimiento

| Componente | Condición y efecto | Tratamiento |
|---|---|---|
| Conjuntos fósiles | 5, 5 y 2,5 pp al completar los requisitos de cada conjunto | Histórico, máximo 12,5 |
| Investigación, colgante, curaduría y conjuntos de relictos | Reglas originales. Colgante 10 pp, curaduría hasta 20 | Históricos fuera del tope |
| Atractivo de artefactos | Tarifa nativa por segundo según exposición | Separado de la base zoológica |
| Desarrollo | Puntos 0, 1, 2,5, 4,5 y 7 por nivel, ponderados por tamaño, dificultad, rareza y unidad D.7 | Hasta 4,5 pp |
| Series anatómicas | Escalón III o V según el menor nivel de los miembros | Hasta 0,8 pp |
| Réplicas | Dos por ejemplar, sin vitrina | 1,1896 pp efectivos con límite 1,2 |
| Salas | Seis temas, cada uno con al menos un ejemplar visible | Hasta 0,9 pp |
| Maestría | 0,0125 pp por lámina | Hasta 1,2 pp |
| Reconocimiento | 0,1 pp cada cinco relictos expuestos y por umbral de 1, 3, 5 y 10 legendarios registrados | Hasta 0,8 pp |
| Autómata | Artefacto y huevo expuestos | 0,1 pp |
| Especial X6 | Una ventana activa de 12 o 13 horas | Hasta 1,2 pp dentro del margen restante |

El ingreso por minuto usa la base de especies multiplicada por uno más la suma de porcentajes históricos y nuevos. El modelo M1 de E.7 queda fuera del cálculo económico. Se conservan sus hitos globales y la deduplicación de prestigio. Los [150 hitos](hitos.json) se registran por montaje y nivel sin premio repetido. La tabla expresa la contribución del nivel vigente, no la suma de los cinco niveles.

Con todo activo, el bloque permanente condicionado alcanza **9,4896 pp** y X6 añade **0,5104 pp**. El tope temporal teórico de 2 pp nunca amplía los 10 pp globales. El bloque de ingreso aporta como máximo 10/110 = 9,09 % del ingreso zoológico resultante con base positiva, incluso omitiendo los demás bonos. Este límite matemático no cubre premios puntuales, efectos indirectos ni el porcentaje del saldo neto tras gastos. La liquidación respeta las primeras ocho horas acreditables y cuenta solo el solapamiento con X6.

## Decisiones de juego

[Las ocho actividades](actividades.json) detallan acceso, consumo y rendimientos. H significa huellas, G garras, K conocimiento y P prestigio. X1–X7 son voluntarias desde Norteamérica con al menos un montaje. Las excavaciones especializadas siguen disponibles desde Norteamérica. X8 conserva todos los proyectos originales. Los límites de tiempo solo afectan a usos voluntarios. No se pierde progreso por ausencia.

- **Réplicas.** [60 recetas](replicas.json) sobre ejemplares únicos. Primera en III desde Norteamérica, segunda en V desde Sudamérica. Se redondea hacia arriba el 55 % de huellas y el 50 % de garras de cada receta D.7. Se usan como material de moldes didácticos independiente del esqueleto. Cero dientes, cráneos y fragmentos. Se reserva la muestra de X4 para X5, evitando otra espera en X1. La línea principal conserva las recetas E.7 corregidas por AT26 en E.8.
- **Salas y estudios.** [Seis listas temáticas](salas.json). Una sala adquirida se suspende si no queda un miembro visible. X3 consume excedentes con rendimiento decreciente hasta 40 K. X5 consume una muestra y solo puede publicarse una vez por montaje.
- **Coleccionismo.** [431 identificadores](piezas.json) cotejados con MEC01 por colección, gabinete y distribución de rareza. El registro permanente otorga una vez 10, 25, 60 o 150 K nominales. Al descubrir la mitad se cobra un cuarto del sello y al completar las 32 colecciones se puede cobrar cada sello individual. Cada una de las 11 familias abona un cuarto de la suma de sus sellos. D.7 añade 1 P por familia y 2 P por gabinete. La moderada redondea cada pago científico al 50 %, incluidos indicios y donaciones, con mínimo 1 K para premios positivos. X3 y X5 conservan el importe íntegro.
- **Inventario.** La posesión mide existencias y la exposición mide piezas colocadas. Se reserva una unidad adicional a las expuestas para comercio, donación y estudio. El registro permanece al perder existencias. Donar hasta cinco duplicados por ID paga el 25 % del descubrimiento multiplicado por 1, 0,5, 0,25, 0,1 y 0,1. Se admiten más duplicados sin nuevos pagos de donación. Cada maestría usa cuatro sobrantes de la colección en alas II, IV y V.
- **Gabinetes.** Al descubrir el 50, 75 y 100 % de un gabinete, su límite interno sube un 10, 15 y 25 % respectivamente. Permanecen los topes de actividad MEC05 y sus capacidades. La exposición destacada se cambia gratis y dura siete días experimentales. Multiplica por 1,25 el tema activo hasta 12 %. Una sola pieza no activa por sí sola un tema.
- **Indicios.** Se leen hasta tres por relicto y se reconocen 5, 10 y 20 acumulados con 50, 100 y 200 K nominales una vez. No se crean indicios ni se intervienen localizaciones, tiradas o requisitos de aparición.

### Artefactos científicos

[La matriz de 20 artefactos](artefactos.json) separa lugares admitidos, atractivo vigente y efecto experimental. Poseer permite registrar. Exponer y utilizar un instrumento son estados excluyentes. Se conserva MEC06, incluido el globo celeste instalado en campamento (−10 % de duración clásica), el estereoscopio (+15 % de fotografía) y la cámara instalada con placa. El Medallón viajero expuesto aporta atractivo. El 10 % corresponde al colgante equipado museum_medallion.

Siete extensiones usan acciones existentes. El astrolabio y la bobina se fijan al reservar expediciones programadas, con +3 % K y −4 % de duración desde Extendida para la bobina. La cámara expuesta aplica +15 % al primer descubrimiento de imágenes, recortando el 25 % propuesto. El autómata requiere huevos. Máquina, microscopio y linterna modifican respectivamente X1, X4 y X6. Los descuentos de equipamiento S5 se aplican una vez. Se aplazan cambios de interfaz cartográfica, registros MEC07, recompensas de investigación y refrescos sin una operación inequívoca. El resto conserva sus usos nativos.

## Evidencia y alcance

[33 observaciones](controles.json) proceden de once guardados sintéticos E6-INT. Se vacía el trabajo automático pendiente con E.8 y el reloj detenido antes de clonar cada estado. Una hora por variante sin compras, viajes nuevos ni visitas deliberadas. Histórica mantiene S5, AT26, hitos globales y conjuntos originales, con los incentivos nuevos apagados.

| Perfil y día | Casos | K inicial histórica / D.7 / moderada, mediana | Ingreso adicional observado por hora |
|---|---:|---:|---:|
| Casual, 30 | 2 | 0 / 1.450,5 / 727,5 | £0–0,0288 |
| Intensivo, 14 | 2 | 0 / 2.786,5 / 1.403 | £0,0288–0,0576 |
| Regular, 60 o 90 | 7 | 0 / 5.724 / 2.881 | £0,0576–0,0864 |

No cambió la etapa continental ni el prestigio de los controles. Solo la semilla regular 47 añadió K durante la hora frente al control, 10 en D.7 y 5 en moderada. La ventana no mide fechas futuras de visita.

[Prueba extrema](extremos.json) con catálogo completo, duplicados suficientes y una especie de £0,24/min. El catálogo entrega 25.392 K y 21 P en D.7 frente a 12.755 K y 0 P en moderada. Treinta montajes V aportan 7 P globales en los tres casos. Con maestría, el ingreso pasa de £16,20/h históricos a £17,136/h. Sin paleontología, el catálogo por sí solo deja £14,40/h. Son estados construidos para aislar efectos.

[21 ensayos de excedentes](excedentes.json) reutilizan solo los saldos E.7 regulares del día 540. Se suponen 30 V, acceso sudamericano y liquidez suficiente. Reservar mantiene intactas las existencias. Fabricar las 60 réplicas cuesta £26.270, 339 H y 87 G. Partiendo de medianas de 394 H y 119 G quedan 55 H y 32 G. La estrategia mixta abre seis salas, ejecuta una vez X3–X7 y fabrica por orden de catálogo mientras haya insumos. Medianas de 51 réplicas, £22.450 de gasto neto, 355 K, 1 P y remanente de 2 H y 1 G. Ambas estrategias de consumo dejan menos de la mitad de cada recurso en las siete semillas. Esto mide capacidad de consumo, sin estimar adopción espontánea ni asequibilidad.

## Reproducción y límites

Desde la raíz, con Node 24, ejecutar en orden los siguientes comandos.

```sh
node scripts/e9-paleo.cjs
node scripts/e9-museum.cjs
node scripts/e9-test.cjs
node scripts/e9-sim.cjs
python3 scripts/e9-report.py
```

El último paso necesita el entorno de hojas de cálculo de Codex con artifact-tool. El [registro](pruebas.json) contiene T01–T25 y R1–R7. También pasaron e6-test-contracts, e6-test-facilities, e6-test-queue, e6-test-rewards, e7-test y e8-check. La invariancia de tasas se verifica por reutilización del controlador y alcance del cambio. No se hizo una estimación estadística nueva de rarezas. Para integrar acciones en el simulador usar game de scripts/e9-museum.cjs, avanzar con e6.tick antes de actuar y consultar e9.parts, e9.status y e9.p. Las variantes se comparan desde copias independientes, sin cambiar de variante sobre pagos ya registrados.

## Riesgos y requisitos para BAL-01E.10

1. Cruzar perfiles y semillas con y sin paleontología, con S5 constante. Medir días hasta visitas, umbrales de prestigio, investigaciones y acceso a excavaciones. Aislar los 7 P globales, los 5 P de monografías y los 21 P opcionales de D.7.
2. Comparar partidas nuevas y migradas. Evaluar si conviene escalonar el pago retroactivo, en especial para perfiles casuales. Contrastar el conocimiento recibido con gasto real, publicaciones y tiempo de espera.
3. Medir la elección espontánea entre reservas y gastos, liquidez antes de X1, escasez de garras y repeticiones de X3. Revisar niveles de acceso a la segunda réplica y la duración de la exposición destacada antes de fijarlos.
4. Registrar por separado ingreso base, histórico, permanente, temporal, atractivo y premios puntuales. Comprobar la participación sobre ingreso bruto total, con objetivo de hasta 10 % y alerta al 12 %. Repetir vencimientos offline y reservas con cambios de equipo e instrumentos.
5. Mantener las tasas, capacidades y decisiones comerciales fuera de este ajuste. La validación integral y la adopción definitiva quedan pendientes. **E.10 no se ha iniciado.**
