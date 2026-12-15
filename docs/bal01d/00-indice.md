# BAL-01C + BAL-01D · Propuesta integral de diseño

Rama: `bal-01-diseno/experiencia-progresion` · Base de diseño anterior: `b8355a45aa3c8e42b62cd3ebf0244e355c7a32a6` · Evidencia de Codex consultada: `bal-01/auditoria-cuantitativa` en `6494dd39a861f7c829063001e01b4041a7ce0346` (solo lectura; no se intervino en esa rama).

**Estado: propuesta para revisión del propietario. No se implementó nada.** No se modificaron motor, interfaz, probabilidades, recetas, requisitos, costes efectivos ni catálogos. Todos los valores son hipótesis para BAL-01E.

## Etiquetas

| Etiqueta | Significado |
|---|---|
| **[C]** | Confirmado en código o en tablas extraídas por Codex (se cita la fuente) |
| **[A]** | Aritmética directa sobre parámetros confirmados |
| **[E]** | Evidencia de simulación preliminar (una semilla o una cohorte corta); no concluyente |
| **[H]** | Hipótesis de diseño o de comportamiento, pendiente de medición |
| **[P]** | Decisión reservada al propietario |

Los hallazgos se clasifican además como: problema confirmado, riesgo respaldado por evidencia preliminar, limitación del simulador, hipótesis pendiente o decisión de diseño.

## Entregables (los 23 solicitados)

| Nº | Entregable | Archivo |
|---|---|---|
| 1 | Informe de BAL-01C | [01-informe-bal01c.md](01-informe-bal01c.md) |
| 2 | Matriz de problemas confirmados e hipótesis | [02-matriz-problemas-hipotesis.md](02-matriz-problemas-hipotesis.md) |
| 3 | Propuesta integral de progresión continental | [03-progresion-continental.md](03-progresion-continental.md) |
| 4 | Matriz de desbloqueos | [04-matriz-desbloqueos.md](04-matriz-desbloqueos.md) |
| 5 | Catálogo propuesto de investigaciones | [05-catalogo-investigaciones.md](05-catalogo-investigaciones.md), `catalogo-investigaciones.csv` |
| 6 | Grafo de dependencias | [06-grafo-dependencias.md](06-grafo-dependencias.md) |
| 7 | Propuesta cartográfica | [07-cartografia.md](07-cartografia.md) |
| 8 | Matriz de objetos clave | [08-objetos-clave.md](08-objetos-clave.md) |
| 9 | Curva de automatización | [09-curva-automatizacion.md](09-curva-automatizacion.md) |
| 10 | Propuesta de economía | [10-economia.md](10-economia.md) |
| 11 | Propuesta del Cuaderno | [11-cuaderno.md](11-cuaderno.md) |
| 12 | Propuesta de los veinte rangos | [12-rangos.md](12-rangos.md) |
| 13 | Duraciones y modalidades | [13-duraciones-modalidades.md](13-duraciones-modalidades.md) |
| 14 | Balance paleontológico | [14-paleontologia.md](14-paleontologia.md) |
| 15 | Equipamiento | [15-equipamiento.md](15-equipamiento.md) |
| 16 | Legendarios y relictos | [16-legendarios-relictos.md](16-legendarios-relictos.md) |
| 17 | Coleccionables y Museo | [17-coleccionables-museo.md](17-coleccionables-museo.md) |
| 18 | Nueva curva global de progresión | [18-curva-global.md](18-curva-global.md) |
| 19 | Matriz de valores actuales y propuestos | [19-valores-actuales-propuestos.md](19-valores-actuales-propuestos.md) |
| 20 | Configuraciones conceptuales para BAL-01E | [20-configuraciones-bal01e.md](20-configuraciones-bal01e.md) |
| 21 | Excel consolidado | `bal01d-consolidado.xlsx` |
| 22 | Decisiones pendientes del propietario | [22-decisiones-propietario.md](22-decisiones-propietario.md) |
| 23 | Hipótesis que requieren nuevos resultados de Codex | [23-hipotesis-codex.md](23-hipotesis-codex.md) |

Herramientas reproducibles (`herramientas/`): `build_catalog.py` genera el catálogo y valida el grafo (acíclico, alcanzable, ordenado por continente); lee el inventario de Codex indicado en la variable `BAL01B_INVENTARIO`. `cambios.py` y `build_docs.py` generan los documentos 19, 20, 22 y 23 y el Excel desde un único registro de cambios `CH-xx`. Ninguna toca el motor.

## Cómo revisar y aprobar cambios individualmente

Cada cambio propuesto tiene un identificador `CH-xx` en el documento 19 y un paquete (`PK-01` a `PK-10`) en el 20. El propietario puede aprobar, rechazar o modificar cada `CH-xx` en el Excel (columna `Decisión`). El documento 22 lista las decisiones que solo él puede tomar.

## Correcciones a BAL-01-DISEÑO a la luz de la evidencia de Codex

| Afirmación anterior | Evidencia nueva | Corrección |
|---|---|---|
| H-08: definición de `income` pendiente | `income = floor(moneyLedger.total)`, ingresos acumulados registrados [C] (`bal01b/diagnostico-a.md`) | Resuelta. Los 2.000.000 del rango 18 son libras ganadas acumuladas |
| H-17: los guijarros podrían no tener fuente ordinaria | Se compran por £30 tras el Astillero y aparecen en el cabotaje [C] | Refutada en parte; queda abierta su fluidez |
| H-15: la diferencia entre ~1.500 y 2.497 excavaciones sugería una regla adicional | Codex: el 2.497 es del conjunto de ingredientes; con 6 cráneos a 0,4 % hay ≈ 6,7 % de probabilidad de superar 2.496 tiradas [C][A] | No se demostró diferencia de reglas; se retira la sospecha |
| Objetivos de día 1 de 35–55 especies | Mediana regular simulada 29,5 con sesiones de 8–12 min; ninguna semilla llegó a 35 [E] | Se revisan a la baja (doc. 18); parte es limitación de configuración del simulador |
| Paleontología: «los yacimientos no entregan materiales exclusivos» | Se confirma en `siteEconomics` [C] | Sin cambio |
