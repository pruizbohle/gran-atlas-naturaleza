# 13 · Informe de resultados

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Decisión D4-09: **un único informe consolidado** por periodo de ausencia o de sesión, no una ventana por actividad.

## Contenido

| Bloque | Datos |
|---|---|
| Cabecera | Rango de tiempo cubierto, número de actividades |
| Por actividad | Modalidad, objetivo, lugar, duración real, materiales, libras, conocimiento, hallazgos, piezas de mapa, evidencias, objetos extraordinarios |
| Aún en curso | Actividades que siguen ejecutándose con hora de fin |
| En cola | Actividades programadas con su orden |
| Producción pasiva | Resumen separado (ayudantes, Museo), con el límite aplicado |

Todo lo mostrado **ya está en el inventario**: el informe lo dice explícitamente («Ya en tu inventario») y no ofrece ningún botón de «reclamar».

## Agrupación y destacados

1. Agrupación por **instalación** (Astillero, Caravana, Excavaciones, Prospecciones), plegable; dentro, por actividad.
2. Los hallazgos **extraordinarios** (rareza alta, pieza de mapa completa, fósil extraordinario) se destacan en una franja superior de **máximo 3** elementos; el resto se resume en un contador, sin saturar.
3. Los totales se agregan por objeto; el detalle por actividad queda accesible.

## Ciclo de vida

- Se crea o se **amplía** el informe abierto cuando se liquida una actividad. No se crea otro hasta que el jugador lea el vigente.
- Al abrir el juego tras una ausencia se muestra **una sola tarjeta** si hay informe pendiente; si no lo abre, no vuelve a aparecer como ventana (queda un indicador).
- Leerlo cambia `reportState`; archivarlo lo mueve al historial (máx. 30 informes, 200 entradas); el historial es consultable.

## Estética y límites

Estética naturalista (cuaderno de campo, papel y tinta); sin animaciones de espera. Conceptos de móvil en el doc 22; **no es la interfaz definitiva**.

## Casos

| Caso | Informe |
|---|---|
| Ausencia de 72 h con 3 actividades | 1 informe con 3 entradas, producción pasiva limitada |
| 5 breves en una sesión | Se agregan en una entrada por ruta |
| Actividad migrada | Marcada «recuperada» (`source=migrada`) |
| Cola vacía y nada en curso | Sin bloque de pendientes |
