# Método y reproducción

Las pruebas se ejecutan sobre la copia en memoria del juego del arnés MEC-01. El controlador de E.5B conserva sus calendarios y vuelve a elegir inversiones y publicaciones con los recursos de cada partida. La semilla fija los horarios y los flujos aleatorios iniciales. La divergencia de decisiones modifica el consumo posterior de aleatoriedad. La selección de las actividades nuevas se guarda con su propia semilla, materiales, región, bonificaciones, investigación y tabla de recompensas. Las partidas sintéticas exportadas en runs/*.json.gz incluyen el estado completo del motor, el estado del generador, el registro y el tiempo simulado.

## Configuraciones

|Código|Cambio|Cobertura|
|---|---|---|
|B-INT|E.5B, 35 % constante, S2, ocho horas|Controles versionados en E.5B|
|B-ARR|60 % inicial|Dos intensivas hasta el día 7|
|E6-TIME|Transición por tiempo|Dos intensivas hasta el día 10|
|E6-SCI|Transición global por registros|Dos intensivas a 10 y una regular a 14|
|E6-LONG|SCI, 97 nodos, actividades y abono automático, L0, sin cola|Regular 29 a 21|
|E6-FREE|LONG con colas gratuitas|Regular 29 a 21|
|E6-OFF|FREE con ampliaciones de ausencia|Regular 29 a 21|
|E6-INT|OFF con L3, sin permisos adicionales|Siete regulares a 60, incluida 41 a 90, dos casuales a 30 y dos intensivas a 14|
|E6-Q1 y E6-Q2|INT con una o dos plazas adicionales|Regular 29 a 21 y ejercicio de capacidad por perfil|
|E6-DRAIN|INT con procesamiento completo de búsquedas pendientes en cada actualización|Dos casuales a 30|

Cada decisión de salida larga exige 18 segundos y se intenta una vez por sesión antes de completar las plazas con rutas breves. Se conservan £600 de margen como comprobación previa sobre la reserva del controlador, sin imponer un saldo posterior mínimo. La prioridad rota según la sesión entre los objetivos disponibles. Se prueban modalidades más cortas si la preferida no se puede financiar, si falta el permiso o si no hay litoral. Las nuevas investigaciones y auxiliares avanzados tienen prioridad 52. El comportamiento no maximiza el número de pedidos. Se considera leído el informe al regresar dentro de la consulta inicial. El tiempo de una acción manual de cobro evitada se estima en doce segundos, como en E.5B. No se deducen ahorros de pantalla para trabajos que antes ya se cobraban automáticamente.

Los pilotos de 21 días permiten separar calendario, cola y ausencia en la misma semilla. Las diferencias a 60 días entre B-INT y E6-INT reflejan la combinación completa. Los resultados emparejados no representan una estimación poblacional. La disponibilidad de Gran se observa en una sola trayectoria del controlador ordinario. No se amplía hacia 30 ni 180 días mientras persistan la desviación casual, el excedente de conocimiento y la escasa exposición de las colas.

## Lectura de las tablas

Los saldos parten de £420 y cero K. El informe verifica entradas menos gastos en cada corte. Las medianas se calculan por columna y no tienen por qué sumar. El saldo está neto de reservas. Los tiempos de inactividad son horas de ranura del Astillero y la ocupación es una fracción entre cero y uno. Los cortes son acumulados. Los blancos indican que un dato no se recogía o un evento no se observó. En ventanas.csv la censura incluye cualquier seguimiento que termina sin visita. El horizonte se consulta en semillas.csv.

retornos.csv recoge los pedidos liquidados por objetivo al cierre de cada seguimiento. La primera columna de piezas de mapa cuenta fragmentos, no mapas completos. En uso.csv el mínimo de unidades utilizadas es la diferencia positiva entre la entrega acumulada de salidas nuevas y las existencias finales. Es una cota inferior porque el inventario se mezcla con otras fuentes. No es tasación monetaria. Los coleccionables pueden incluir duplicados y el registro de evidencia adicional está limitado por especie.

El perfil casual de la referencia acumula segmentos de búsqueda. La prueba de pendientes.json procesa la instantánea final sin avanzar el reloj. E6-DRAIN reconstruye todas las decisiones desde el inicio drenando cada segmento admisible antes de la siguiente acción. No se conceden más horas de producción. Ambos escenarios son cotas de procesamiento del simulador. El rendimiento efectivo en un teléfono depende de cómo se distribuyen las actualizaciones.

## Ejecución

Desde la raíz con Node y Python disponibles, usar un directorio nuevo para el lote.

```sh
python scripts/e6-verify.py
python scripts/e6-batch.py ../work/repeticion-e6
node scripts/e6-drain.cjs
python scripts/e6-report.py --excel
git diff --exit-code b4a238ca -- www
```

Las dos últimas herramientas de datos leen las evidencias versionadas de runs. El exportador usa el entorno Node con artifact-tool y sus variables CODEX_PRIMARY_RUNTIME_NODE y CODEX_PRIMARY_RUNTIME_NODE_MODULES. Las tablas CSV pueden generarse omitiendo --excel. Para una partida individual usar por ejemplo `node scripts/e5-run.cjs E6-INT 29 60 regular ../work/ensayo`. La nueva capa solo se carga con un identificador E6. Los ensayos auxiliares no alteran las partidas de referencia ni el repositorio de diseño.
