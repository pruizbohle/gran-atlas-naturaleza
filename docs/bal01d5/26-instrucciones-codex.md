# 26 · Instrucciones para Codex (E.7)

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Orden recomendado

1. Leer `22-configuracion-d5.json` y `23-csv/`. Nivel I = receta histórica (verificar contra `MUSEUM_FOSSIL_RECIPES`).
2. Simular con las probabilidades efectivas de E.5B como línea base (`b4a238ca`), sin los perfiles propuestos; luego, con ellos.
3. Comparar las tres curvas de doc 10 y los tres modelos de beneficio de doc 15.
4. No cambiar nada en la rama de Codex fuera de su propio trabajo; esta rama solo aporta documentación.

## Hipótesis para E.7 [S] (objetivos orientativos, no resultados validados)

| Variable | Hipótesis | Referencia |
|---|---|---|
| Tiempo hasta el primer montaje | Pocos días tras desbloquear Excavaciones; 3 reconstrucciones pequeñas con el inventario medio previo | Doc 07 |
| Tiempo hasta una muestra en nivel III | Pequeñas en semanas; excepcionales en meses | Doc 10 |
| Tiempo hasta el primer nivel V | Una pequeña en 1–2 meses tras Norteamérica; excepcionales en 4–8 meses | Doc 10 |
| Coste de las 30 en nivel I y en V | I ≈ 344 excavaciones, V ≈ 1293 (rendimiento medio, solo excavaciones) | Doc 14 |
| Utilidad de yacimientos | Los tempranos siguen siendo útiles por coste y por huellas y garras | Doc 06 |
| Sobrantes y limitantes | Cráneos y dientes limitan; el resto sobra | Doc 18 |
| Rentabilidad del Museo | El bono paleontológico ≤ +10 % y no revierte E.5B | Doc 15 |
| Distribución de prestigio | ≤ +7 en total; opcional | Doc 16 |
| Tiempo por perfil | Casual 1/día, regular 3/día, intensivo 6/día | Doc 10 |
| Dependencia de hallazgos extraordinarios | Ninguna reconstrucción exige un hallazgo no garantizado salvo los 6 cráneos históricos | Doc 09 |
| Riesgo de bloqueo | Revisar cráneos (22 al nivel V) | Doc 28 |
| Compatibilidad con 5–6 meses y 12–18 meses | Progresión principal sin paleontología; completismo en 12–18 meses con la curva progresiva | Doc 10 |

## Qué medir

Distribución de cráneos por partida, tasa de bloqueo por material, excavaciones por perfil hasta cada nivel, bono de ingreso real frente al tope y proporción de jugadores que usan orientaciones.
