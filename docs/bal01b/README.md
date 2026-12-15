# BAL-01B · Simulación de sesiones del motor actual

- [Informe ejecutivo y entregables](informe.md)
- [Diagnóstico BAL-01A](diagnostico-a.md)
- [Configuración de los seis perfiles](perfiles.json)
- [Reproducción PALEO-01](paleo-reproduccion.json)
- [Hipótesis de Claudio en su commit](https://github.com/pruizbohle/gran-atlas-naturaleza/blob/b8355a45aa3c8e42b62cd3ebf0244e355c7a32a6/docs/bal01-diseno/10-hipotesis-simulacion.md)

## Método

Se ejecuta el motor de `f999f6940f81a8542f16db43f3864d4bf54d383e` mediante el arnés MEC-09B, con estado ordinario inicial e invocaciones a las operaciones del motor. Las semillas del calendario y del motor son independientes. La dispersión de horarios y duraciones es reproducible. El regular visita 07:30, 12:30, 18:00 y 22:00 con ventanas de ±45, ±45, ±60 y ±45 minutos, con omisión aleatoria de una sesión en días de tres aperturas. Intensivo y completista distribuyen sus sesiones a lo largo de la franja diurna. El piloto evalúa ausencias habituales derivadas del calendario. Faltan ausencias planificadas de varios días.

Una búsqueda ocupa 12 s, una reclamación 12 s, una salida 18 s, la consulta 45 s, una decisión 48 s y el cierre reserva 25 s. El reloj avanza durante las acciones y hasta el cierre. El saldo de tiempo representa lectura y espera. El reloj simulado no mide tiempo observado de una persona. En ausencia se ejecuta `tick` al volver. El código limita a 8 h los sistemas que usan `elapsed`. Viajes y comercio pueden liquidarse automáticamente por sus propias reglas. Excavaciones y prospecciones manuales se intentan reclamar únicamente durante una sesión. El indicador de tiempo elegible se refiere al tope del motor, incluso si el jugador todavía carece de una fuente pasiva.

Cada perfil tiene un orden de acciones y presupuesto de Campo. El casual limita sus decisiones, el regular prioriza progreso institucional e investigación, el intensivo ordena investigaciones elegibles por coste, el completista intenta cerrar fichas o montajes, fauna prioriza Cuaderno y viaje local, y Museo concentra decisiones en fabricación, excavación y montajes. Son aproximaciones operativas. La primera versión elige rutas y yacimientos elegibles por orden del catálogo y observa principalmente en las condiciones actuales. El especialista en Museo aún carece de comparación completa coste/probabilidad y el intensivo no resuelve una estrategia óptima. Los efectos de esta simplificación se mezclan con los del motor.

```sh
node scripts/bal01-inventory.cjs /tmp/bal01-inventario.json
node scripts/bal01-sessions.cjs /tmp/bal01-prueba.json 2 29
python3 scripts/bal01-campaign.py /tmp/bal01-regular regular --days 1 --first 29 --count 30
python3 scripts/bal01-validate.py /tmp/bal01-regular/*.json
```

El lanzador conserva un archivo completo y atómico por semilla, perfil y horizonte. Repetir el comando conserva los archivos ya terminados. Una corrida interrumpida se reinicia desde su semilla, ya que la continuidad exacta de reloj, estado interno y generadores aleatorios dentro de una corrida aún no está implementada. Usar otro directorio si cambian el simulador o su política.

## Interpretación

El corte de cinco minutos es exacto cuando la primera sesión alcanza esa duración. El primer día se registra tras la última sesión de ese día. La primera sesión regular dura 8–12 minutos y la matriz de Claudio anota 15–20 para su primera sesión de referencia. La comparación se conserva con esa diferencia explícita. La pestaña Objetivos usa **descubiertas** y los datos por semilla incluyen **identificadas** según el umbral visible del Cuaderno.

Los percentiles de recuentos usan interpolación lineal y la dispersión es la desviación estándar muestral. La proporción dentro de la banda usa solo semillas con la observación correspondiente. Los hitos ausentes quedan sin fecha. Calcular distribución de tiempo hasta rango 20 o catálogos completos requiere censura a la derecha y observación de horizonte suficiente. Si ninguna semilla llega al hito, su mediana temporal queda sin estimar.

Para BAL-01C conviene consolidar primero decisiones de navegación y uso de modalidades visibles, separar capacidad físicamente disponible de capacidad bloqueada por requisitos, instrumentar el detalle de fuentes de conocimiento y comprobar guardado y recarga explícita entre sesiones. El piloto no mide eficacia de uso de todas las investigaciones, valor subjetivo de recompensas, utilidad de todos los duplicados, impacto de rangos tardíos ni colas de legendarios y relictos.

El cierre verifica que el guardado escrito por el motor coincide con el reloj, las libras y el conocimiento en memoria. La recarga entre sesiones sigue fuera de esta prueba. Las corridas individuales de varios días escriben cortes acumulados reutilizables para el análisis aunque se interrumpa el proceso. Un corte conserva resultados ya medidos, no la imagen íntegra del ejecutor para reanudar la trayectoria.

## Continuación BAL-01-GEO y BAL-01B.2

[Diagnóstico, separación manual/automática y comparación de políticas](../bal01geo/informe.md). Se conservan las cohortes y los resultados de BAL-01B.

## Continuación BAL-01B.3

[Pruebas dirigidas, automatización y política con reservas](../bal01b3/informe.md). Se preservan los resultados anteriores como referencia.
