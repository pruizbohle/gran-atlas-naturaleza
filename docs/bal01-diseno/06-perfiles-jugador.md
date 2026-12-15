# 06 · Perfiles de jugador

**Todo el documento es hipótesis de diseño [H].** Los parámetros de sesión son propuestas para que Codex las incorpore al simulador de BAL-01A/B; no describen jugadores reales medidos. Referencia principal: **jugador regular**.

## 1. Resumen

| Perfil | Sesiones/día | Duración media | Minutos activos/día | Peso en el diseño |
|---|---|---|---|---|
| Casual | 1–2 | 3–6 min | 5–10 | Debe poder progresar sin culpa |
| **Regular (referencia)** | **3–4** | **8–12 min** | **30–45** | **Eje del balance** |
| Intensivo | 6–10 | 10–20 min | 90–150 | No debe agotar el contenido en semanas |
| Completista | 3–5 | 12–20 min | 45–90 | Debe tener cola larga con metas |
| Especialista en fauna | 3–4 | 8–15 min | 30–50 | Debe tener profundidad propia |
| Especialista en colecciones, Museo o paleontología | 3–4 | 10–20 min | 40–70 | Debe tener decisiones, no solo repetición |

## 2. Perfiles

### Casual

- **Patrón [H]**: una o dos aperturas al día, normalmente por la mañana o la noche; la sesión consiste en reclamar, relanzar una o dos actividades y comprar una mejora.
- **Necesidades**: progreso significativo en pocos minutos; no perderse nada importante; recompensa clara por regresar tras uno o más días.
- **Riesgos**: abandono por sentir que está «atrasado»; ver contenido con requisitos que parecen inalcanzables.
- **Exigencias de diseño**: la progresión principal debe ser alcanzable sin sesiones largas; las ventanas de actividad deben ser compatibles con una o dos visitas diarias; los eventos no deben tener ventanas que obliguen a conectar.
- **Para el simulador [H]**: 1–2 sesiones/día; reclama todo; lanza la actividad más rentable disponible sin planificar; gasta en cuanto puede.
- **Expectativa [H]**: rango 20 en 10–14 meses; completismo fuera de alcance razonable.

### Regular (referencia)

- **Patrón [H]**: 3 o 4 aperturas separadas por 3–6 horas (mañana, mediodía, tarde, noche). Sesión de 8–12 minutos: reclamar, reponer, 1–2 decisiones de peso.
- **Necesidades**: objetivos visibles en cada sesión; variedad de actividades; sensación de crecimiento semanal.
- **Riesgos**: ranuras ociosas por duraciones cortas [C], rutina de «recorrer la lista», agotar la progresión principal sin haber visto los sistemas opcionales.
- **Exigencias de diseño**: cada sesión debe ofrecer al menos 2–4 decisiones reales y al menos un resultado tangible; la progresión principal debería durar 5–6 meses.
- **Para el simulador [H]**: sesiones a horas pseudoaleatorias dentro de franjas (07:30±45 min, 12:30±45, 18:00±60, 22:00±45); en cada sesión reclama, inicia las actividades de mayor rentabilidad y gasta según prioridad (investigación → Campamento → fabricación); cuando hay varias opciones, usa la regla de mayor valor relativo.
- **Expectativa [H]**: rango 20 en 5–6 meses; completismo en 12–18 meses.

### Intensivo

- **Patrón [H]**: 6–10 aperturas, con sesiones largas ocasionales; busca optimizar.
- **Necesidades**: sistemas profundos, opciones que escalen con el esfuerzo.
- **Riesgos**: consumir el contenido en semanas, encontrar estrategias dominantes, aburrimiento por falta de cuellos de botella interesantes.
- **Exigencias de diseño**: los límites deben ser «de calendario» (ranuras, duraciones, probabilidades) y no «de paciencia»; el esfuerzo extra debe acelerar, pero no más de ×2 o ×3 respecto al regular **[P]**.
- **Para el simulador [H]**: 6–10 sesiones/día, todas con la estrategia óptima conocida; lanza todas las ranuras en cuanto están libres; usa siempre la rentabilidad máxima.
- **Expectativa [H]**: rango 20 en 2,5–3,5 meses; completismo en 6–9 meses.

### Completista

- **Patrón [H]**: 3–5 sesiones, prioriza lo que falta aunque sea poco rentable.
- **Necesidades**: listas claras de lo pendiente, pistas, medios de progreso en piezas raras.
- **Riesgos**: frustración ante piezas de probabilidad muy baja sin mecanismo de progreso; repetición extrema (por ejemplo, miles de excavaciones iguales [C] PALEO-01).
- **Exigencias de diseño**: toda pieza de la cola debe tener una vía de progreso acumulable o un atajo con coste (comercio, trueque, encargo).
- **Para el simulador [H]**: igual que el regular pero con prioridad a la casilla más cercana a completar; no abandona nunca; mide cuántas acciones repetidas consecutivas realiza.
- **Expectativa [H]**: completismo en 12–15 meses si no hay cuellos extremos.

### Especialista en fauna

- **Patrón [H]**: sesiones centradas en Campo, Atlas y Cuaderno; usa investigación solo para observar mejor.
- **Necesidades**: variedad geográfica, dimorfismos, estaciones, estados de conocimiento, legendarios.
- **Riesgos**: que la automatización convierta el Campo en pasivo; que las especies tardías sean estructuralmente iguales.
- **Exigencias de diseño**: razones activas para observar (condiciones, horarios, indicios); descubrimiento con decisión, no solo con paciencia.
- **Para el simulador [H]**: prioriza regiones con más especies pendientes, utiliza únicamente el equipamiento de observación, evita expediciones.
- **Expectativa [H]**: 1.000 especies en 8–12 meses.

### Especialista en colecciones, Museo o paleontología

- **Patrón [H]**: 70 % del tiempo en Museo, Taller, Excavaciones, Comercio.
- **Necesidades**: decisiones sobre qué excavar y dónde; utilidad de duplicados; exhibición con sentido.
- **Riesgos**: repetición de excavación británica; cuellos de botella en cráneos, garras y huellas [C].
- **Exigencias de diseño**: cada yacimiento debe aportar algo que los demás no; los 30 montajes deben tener dificultad y recompensa diferenciadas.
- **Para el simulador [H]**: elige yacimiento por coste/probabilidad; prioriza el montaje con menos materiales faltantes; intercambia duplicados; mide distribución entre yacimientos.
- **Expectativa [H]**: 30 montajes en 6–12 meses según yacimiento.

## 3. Sesión tipo para el simulador [H]

Estructura propuesta para el jugador regular (≈10 minutos):

1. **Reclamar** (30–60 s): recoger actividades terminadas y avisos de eventos.
2. **Reponer** (1–2 min): relanzar ranuras libres (expedición, excavación, prospección, comercio).
3. **Decidir** (2–4 min): una investigación, una fabricación, una mejora de Campamento o un encargo.
4. **Observar** (2–4 min): campo manual, hasta el objetivo de la sesión.
5. **Cerrar** (30 s): revisar el siguiente objetivo y salir.

## 4. Ausencias típicas [H]

| Perfil | Ausencia habitual | Ausencia ocasional |
|---|---|---|
| Casual | 12–24 h | 3–7 días |
| Regular | 3–6 h; 8–10 h nocturna | 1–2 días |
| Intensivo | 1–3 h; 8 h nocturna | rara |
| Completista | 4–8 h | 1–2 días |

Para evaluar el tope offline (8 h [C]), el simulador debe incluir la ausencia nocturna del perfil regular: 22:00 a 07:30 son 9,5 horas, lo que excede el tope en 1,5 horas. **[S]** cuantificar cuánto se pierde.

## 5. Indicadores para comparar perfiles

I-19 compara tiempos hasta hitos entre perfiles. Aspiración [H]: el jugador intensivo no debe llegar a ser más de 2–3 veces más rápido que el regular, y el casual no más de 2 veces más lento. Una diferencia mayor señala que el juego premia demasiado la frecuencia de conexión. Ver [08](08-indicadores.md).
