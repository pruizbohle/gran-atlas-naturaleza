# 05 · Matriz de objetivos por horizonte temporal

**Todos los valores son hipótesis de diseño [H] para el jugador regular (3–4 sesiones al día). No son resultados del motor.** Codex debe evaluarlos mediante simulación (BAL-01A/B). Se expresan como rangos acumulados desde el inicio de la partida.

Las referencias a rangos se apoyan en los requisitos literales [C] de `mec04-society.js:93-111`; ver `datos-derivados-codigo.md`.

## Matriz principal

| Horizonte | Especies | Regiones | Investigaciones (de 57) | Rango (de 20) | Coleccionables / colecciones completas | Montajes | Legendarios / relictos |
|---|---|---|---|---|---|---|---|
| 5 minutos | 3–6 | 1 | 1–2 | 1 | 0 / 0 | 0 | 0 / 0 |
| Primera sesión (~15–20 min) | 12–20 | 1–2 | 4–6 | 2 (Corresponsal) | 0 / 0 | 0 | 0 / 0 |
| Primer día | 35–55 | 2–3 | 8–11 | 3 | 0–2 / 0 | 0 | 0 / 0 |
| Día 3 | 80–110 | 4–5 | 14–17 | 4 | 3–6 / 0 | 0–1 | 0 / 0 |
| Semana 1 | 150–200 | 6–9 | 20–24 | 5–6 | 12–18 / 0 | 1–2 | 0–1 / 0 |
| Semana 2 | 250–310 | 10–14 | 26–30 | 7 | 25–35 / 0 | 2–3 | 1 / 0 |
| Mes 1 | 400–470 | 20–28 | 33–38 | 8–9 | 55–75 / 1 | 3–6 | 1–2 / 0–1 |
| Mes 2 | 580–660 | 40–55 | 42–46 | 10–11 | 100–130 / 2–3 | 8–12 | 3–5 / 1–2 |
| Mes 3 | 720–800 | 60–75 | 48–52 | 12–13 | 150–190 / 3–4 | 12–16 | 5–8 / 2–3 |
| Mes 6 | 900–950 | 105–115 | 55–57 | 19–20 | 250–300 / 8–10 | 22–26 | 12–15 / 6–8 |
| Año 1 | 980–1.000 | 125 | 57 | 20 (ya en cola larga) | 380–431 / 22–32 | 28–30 | 25–30 / 12–16 |

Notas de coherencia con los rangos [C]: el rango 7 exige 100 especies y 12 investigaciones; el 11, 250 especies y 70 coleccionables; el 12, 30 regiones y 25 expediciones; el 15, 3 colecciones; el 16, 55 regiones y 50 expediciones; el 19, 500 especies y 75 regiones. Las celdas anteriores se fijan para que esos umbrales no sean el factor limitante antes que otros. Qué requisito limita en cada tramo es **[S]**.

## Matriz de actividades y estructura

| Horizonte | Actividades disponibles | Campamento | Museo | Qué impulsa a continuar |
|---|---|---|---|---|
| 5 min | Observación manual; Cuaderno | — | Cerrado | Primeras especies y conocimiento visibles |
| Sesión 1 | + primeras investigaciones (Cuaderno ilustrado, Prismáticos, Método I) | Taller L1 abierto | Cerrado | Rango Corresponsal; primera mejora tangible |
| Día 1 | + Taller, Sociedad básica, primera subvención | Taller L1, Excavaciones L1 | Primera pieza de exhibición | Ver el siguiente rango (3) y el primer yacimiento |
| Día 3 | + Astillero (investigación), primera expedición, excavación en Islas Británicas | Astillero L1; 2–3 instalaciones L1–L2 | Primera exhibición | Primer montaje ya visible; segunda región |
| Semana 1 | + Comercio básico, encargos de cancillería, ayudantes | 2 instalaciones en L2 | 1–2 montajes sencillos; primeras exhibiciones | Rango 5–6: Campamento nivel 4 abierto [C]; colecciones |
| Semana 2 | + subastas (rango 6), gabinete, expediciones lejanas | 4 instalaciones en L2 | Colección en marcha | Primer legendario; subvención de expediciones |
| Mes 1 | + comercio de especialistas, encargos de estudio, rutas de otro continente | L3 en 2–3 instalaciones; L4 desbloqueable | 3–6 montajes; 1 colección completa | Primer relicto en indicios; elegir especialización |
| Mes 2 | + subvenciones de proyectos, ampliaciones del Museo | L3 general, L4 en 2 | 8–12 montajes; 2–3 colecciones | Rango 10–11: Curador; Museo ampliado [C] |
| Mes 3 | + comercio extraordinario, encargos institucionales | L4 general, L5 en 1 | 12–16 montajes | Rango 12–13; segundo continente completo |
| Mes 6 | + patrocinio, maravillas del Museo | L5 en 3–4 | 22–26 montajes | Rango 20; empieza la cola larga |
| Año 1 | todo disponible | L5 en 5 | 28–30 montajes | Piezas extraordinarias y logros pendientes |

Un detalle es relevante [C][H]: las instalaciones de nivel 4 y 5 están ligadas a los rangos 5 y 9 (`mec04-society.js`), por lo que su desbloqueo debe producirse como pronto en la semana 1 y el mes 1 respectivamente según este diseño. El **ritmo real de adquisición de libras** puede hacerlas inaccesibles aunque el rango las permita **[S]**.

## Hitos de referencia que debería ofrecer el juego [H]

| Horizonte | Hito de referencia |
|---|---|
| 5 min | Primera especie descubierta y primer conocimiento |
| Sesión 1 | Primera investigación completada y rango 2 |
| Día 1 | Rango 3 y primera excavación |
| Día 3 | Primera expedición lanzada y recibida |
| Semana 1 | Primera reconstrucción; Campamento a nivel 2; rango 5 |
| Semana 2 | Primer legendario (entregado como experiencia guiada, no solo azar) |
| Mes 1 | Primera colección completa y apertura de otro continente |
| Mes 2 | Museo ampliado; primer relicto en búsqueda activa |
| Mes 3 | Segundo continente completo; instalación nivel 5 |
| Mes 6 | Rango 20 |
| Año 1 | Completismo casi total; solo piezas extraordinarias pendientes |

## Qué se evaluará con el simulador

Indicadores de verificación para cada fila:

- I-12 (especies nuevas por sesión) para especies y regiones.
- I-02 (frecuencia de desbloqueos) para investigaciones y rangos.
- I-17 (completismo parcial) para colecciones.
- I-16 (hallazgos extraordinarios) para legendarios y relictos.
- I-20 (tiempo hasta rango 20 y hasta completismo) para el horizonte global.

Definiciones y fórmulas en [08](08-indicadores.md).
