# 24 · Riesgos y decisiones pendientes

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Riesgos

| Id | Riesgo | Impacto | Mitigación |
|---|---|---|---|
| R1 | Las libras de retorno inflan una economía con ingresos ya excesivos | Alto | Valor/coste ≈ 1; E.6 simula antes de integrar |
| R2 | Doble abono en la migración | Alto | Ledger unificado + AT-28 a AT-31 |
| R3 | Capacidad doble (nodos históricos + nivel) | Medio | Documentado en 14; validar con E.5B |
| R4 | Límite offline mayor vuelve a subir conocimiento | Medio | Solo búsquedas; rendimientos decrecientes |
| R5 | Presupuesto cartográfico percibido como límite arbitrario | Medio | Mostrarlo en la interfaz con el contador de 24 h |
| R6 | Reloj del dispositivo manipulado | Medio | Misma exposición actual; guardas de retroceso |
| R7 | El informe oculta un hallazgo | Bajo | Franja de destacados y historial |
| R8 | Cola excesiva por hueco | Medio | Cola por instalación |
| R9 | `n_logistica_1` acumula dos efectos | Bajo | Justificado; cambiar a nodo propio si se prefiere (97 → 98) |
| R10 | Muestras pequeñas de E.5 (7/3/1; 30 semillas pendientes) | Medio | Tratar los plazos como [E] |

## Decisiones pendientes del propietario

| Id | Decisión | Recomendación |
|---|---|---|
| DP-01 | ¿Cola por instalación (recomendada) o por hueco (hipótesis)? | Por instalación |
| DP-02 | ¿Extendida habilitada por `n_logistica_1` o nodo propio? | Reutilizar |
| DP-03 | ¿Largo recorrido en Norteamérica o más tarde? | Norteamérica |
| DP-04 | Retornos de libras: neutros (propuesta) o menores | Neutros |
| DP-05 | ¿Museo conserva 8 h con límites 10/12? | Sí |
| DP-06 | Tope extraordinarios 0,5 %/operación | Aceptar y simular |
| DP-07 | Presupuesto cartográfico 4/4/3 | Aceptar y simular |
| DP-08 | Cancelación en curso proporcional | Aceptar |
| DP-09 | Informe: máximo de 3 destacados | Aceptar |
| DP-10 | Estudios especializados (C = 100) | Delegar en E.5B |
