# Protocolo y reproducción

## Alcance y fuentes

La referencia es el árbol www de la aplicación vigente V5.7.2 GM, identificado por contenido en config.json. Se utilizó el protocolo de D.8 en la revisión 21063883 de bal-01-diseno/experiencia-progresion, con las precisiones del encargo. Se consultaron las conclusiones y los controladores de [E.1–3](../bal01e/informe.md), [E.4](../bal01e4/README.md), [E.5](../bal01e5/README.md), [E.5B](../bal01e5b/README.md), [E.6](../bal01e6/README.md), [E.7](../bal01e7/README.md), [E.8](../bal01e8/README.md) y [E.9](../bal01e9/README.md).

Las pruebas de Cuaderno y mapas de E.1–3 y las comparaciones de materiales y equipo de E.7–8 orientan la selección, sin incorporarse como nuevas partidas. Se conserva la corrección de recompensas de E.9. Las investigaciones de torso sustituyen los multiplicadores antiguos de equipo. No confundir la configuración histórica de Museo de E.9, que todavía incluye S5, con el control íntegro de esta evaluación.

- **INT** ejecuta el motor real en memoria contra un reloj simulado. El control conserva tarifas, probabilidades y condiciones del motor histórico. Se usan cachés de lecturas constantes, instrumentación de saldos y un controlador común adaptado a las funciones disponibles. En control, la decisión de solicitar subvención ocurre una vez por sesión aunque la aplicación permita más.
- **AIS** aísla decisiones de taller y ciclos de excavación y Museo desde copias de guardados INT. El [alcance del ensayo](avanzado.md) describe qué fuentes y gastos quedan fuera. Los horizontes de especialización no completan campañas continentales.
- **Pruebas dirigidas** verifican reglas como la recarga, las tasas de referencia, la cola llena y los vencimientos. No equivalen a observaciones de una distribución de jugadores.

## Calendario y políticas

Inicio el 1 de marzo de 2027 UTC. El reloj deriva de la semilla mediante XOR con 0x97ed011 y el generador congruencial de las etapas anteriores. El flujo de decisiones del juego es independiente del calendario. Las semillas se reutilizan entre perfiles. Los 70 casos son pares perfil–semilla, con 30 números distintos. Las decisiones divergentes cambian la secuencia posterior de tiradas.

| Perfil | Sesiones y minutos por día de juego | Horario |
|---|---|---|
| Casual | 1–2 de 3–6 min | 07:30 y 22:00 con variación de 45 min |
| Regular | 3–4 de 8–12 min | 07:30, 12:30, 18:00 y 22:00 con variación de 45/45/60/45 min |
| Intensivo | 6–10 de 10–20 min | Distribución entre 07:30 y 22:00 con variación de 25 min |

Primero se liquida el trabajo vencido y se drenan los segmentos de Campo sin avanzar el reloj. Se reserva tiempo de consulta, cobro de subvención, lanzamiento de operaciones y búsqueda manual. Las decisiones de inversión aplican ECO-P2 y compiten por dinero, requisitos y minutos. El controlador prioriza progresión territorial y ciencia y no compra todo el árbol. Las ventanas de visita nunca autorizan acciones. La intensidad de interacción, ausencia de errores humanos y automatización del controlador limitan la extrapolación a personas.

En la rama sin desarrollo se desactivan las órdenes paleontológicas y sus actividades. Se conservan hallazgos incidentales, investigaciones ordinarias y las mismas prioridades de exposición. Antes de Norteamérica no hay acción divergente. Para la 29 se bifurcó el día 45. Para la 31 se usa el mismo principio. La medición incluye efectos de oportunidad y diferencias posteriores de RNG. No es un experimento que varíe únicamente el prestigio.

## Lectura de los registros

- [Cortes](cortes.csv) contiene una fila por estado y [distribución](distribucion.csv) agrupa por variante, perfil, horizonte y medida. Días desde la primera orden incluyen el día de inicio. Una marca vacía indica que no se observó el evento o no corresponde. No asignar como fecha el último día ni eliminar censurados al evaluar una ventana. Las cuantías son acumuladas desde el inicio. No sumar los distintos cortes de una partida.
- El resumen usa mediana, p10 y p90 de rango próximo, desviación poblacional, mínimo y máximo. Para menos de diez observaciones el uso es descriptivo. Los cuantiles de fechas se refieren solo a llegadas. Los percentiles de logros tardíos no son una estimación de supervivencia.
- [Manifiesto](manifest.csv) identifica cada guardado por SHA-256. El tiempo mide segundos de pared desde el comienzo de ese proceso, no horas jugadas. El indicador checkpointOnly señala cortes cortos de arranque anteriores a 30 días, incluso cuando existe una continuación posterior. Para saber hasta dónde llegó cada recorrido, consultar el día máximo de esa clave.
- [Fuentes](fuentes.csv) distingue moneda, dirección y origen. La conciliación parte de £420, 0 K y 0 P. En control se usa el desglose nativo de ingresos. En las candidatas, Campo y otras operaciones de tick pueden quedar bajo automático. Las recompensas por orden son movimientos observados, no márgenes netos, y ya forman parte de la economía. [Pares](pares.csv) expresa candidata menos referencia.
- [Hitos](hitos.csv) contiene primeras fechas de mapa, permiso, visita y equipo. [Activos](activos.csv) detalla visibilidad, asequibilidad según el controlador y primera adquisición. Algunos niveles iniciales cuentan como adquiridos. [Oferta](oferta.csv) cuenta cortes desde día 30, sin interpretarlos como usuarios únicos. [Bloqueos](bloqueos.csv) recoge rachas por nodo. La clasificación es jerárquica y no permite imputar causalidad exclusiva a K si hay requisitos simultáneos. Los motivos finales pueden cambiar con cada consulta.
- [Órdenes](ordenes.csv), [ocupación](ocupacion.csv) e [informes](informes.csv) describen instalaciones de la candidata. El retraso de registro mide el intervalo entre vencimiento y anotación en la siguiente actualización. No retrasa el inicio reconstruido de la siguiente orden. En control no existe el libro E.6. No interpretar la ausencia de registro como falta de actividad.
- [Detalle](detalle.csv) incluye términos aditivos, decisiones y horas de ausencia elegibles agrupadas por tope. [Prestigio](prestigio.csv) distingue hitos científicos. [Inventario](inventario.csv) recoge existencias positivas. [Materiales](materiales.csv) suma pagos reales de muestras y usos opcionales contabilizados. Fracción restante es stock / (stock + usos rastreados). No incluye otras pérdidas ni equivale siempre al total histórico producido. Los días de cobertura dividen el stock por el gasto medio desde la primera orden. Si no hubo gasto se deja vacío.
- [Pruebas](pruebas.json) documenta control del árbol, regresiones, comprobación de ventanas y reaperturas. Se contrastan saldos, objetos positivos, derechos y número de liquidaciones por orden. La serialización del simulador incluye datos ajenos al formato móvil que deberán migrarse al integrar. Un resultado sin anomalías en estos cortes no acredita recuperación física ante corrupción, fallos de disco ni cierre forzado de Android.

## Repetición

Usar Node 24 y Python 3 desde una copia de la rama. No ejecutar simultáneamente dos extensiones de la misma clave. El directorio de trabajo acepta copias de los archivos JSON y GZ de runs para reanudar. Las tablas se regeneran desde todos los archivos que se encuentren en el directorio de trabajo. No mezclar versiones.

```sh
D=../work/repeticion
mkdir -p "$D"
for P in casual regular intensivo
do
  python3 scripts/e10-batch.py "$D" 1/$P/29/30 1/$P/31/30 1/$P/41/30 0/$P/29/30
done
python3 scripts/e10-expand.py "$D"
python3 scripts/e10-batch.py "$D" 1/regular/29/60 1/regular/31/60 1/casual/29/90
python3 scripts/e10-batch.py "$D" 2/regular/29/60 2/regular/31/60 1/intensivo/29/60
python3 scripts/e10-batch.py "$D" 1/regular/29/90 2/regular/29/90
python3 scripts/e10-batch.py "$D" 1/regular/29/180
node scripts/e10-config.cjs
python3 scripts/e10-pack.py "$D"
node scripts/e10-check.cjs
node scripts/e10-focus.cjs
python3 scripts/e10-tail.py "$D"
python3 scripts/e10-assess.py
python3 scripts/e10-charts.py
python3 scripts/e10-report.py
```

La última operación necesita el entorno de hojas de cálculo de Codex. El tratamiento AIS omite archivos de salida ya existentes. Para regenerarlos desde cero usar una copia sin resultados anteriores de ais. Los archivos de tiempo y el contenedor Excel pueden variar aunque coincidan la partida y los saldos.

## Sesiones y hallazgos

Se reconstruye la duración programada de cada sesión desde la semilla. En todos los cortes se comprueban tanto el número de sesiones como la fase final del generador de calendario. La duración incluye tiempo libre dentro del intervalo. Las decisiones cuentan opciones elegidas por la política, excluyen consultas y gestos automatizados y no miden esfuerzo percibido. Al día 30 la mediana de decisiones por sesión fue 1,53 casual, 3,57 regular y 5,44 intensiva. El controlador de E.5 limita Campo manual al 40 % de la duración en los tres perfiles.

Se registran los relictos en vitrina según la regla museumIsDisplayed de app.js. Los legendarios se muestran en el catálogo por descubrimiento y los indicios son recursos. No se les atribuye una segunda exposición voluntaria. Los cambios de equipo se dividen por sesión en cortes.csv y por acción registrada en detalle.csv. La segunda medida no es una tasa por orden temporizada.
