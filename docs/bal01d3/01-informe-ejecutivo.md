# 01 · Informe ejecutivo (BAL-01D.3)

Rediseño de las investigaciones: de investigaciones informativas a investigaciones funcionales. Punto de partida: `ee8f43491fd90f9e4af20718cc08a853a48bd9c3` (mi rama) y `920aef03201a83879aacce1fcf57e78ea186787c` (E.4 de Codex, `bal-01e/experimentacion`, leído sin modificar). No se tocó el motor, la interfaz, la rama de Codex ni probabilidades efectivas.

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

## 1. Resultado

| Concepto | E.4 | BAL-01D.3 |
|---|---|---|
| Investigaciones | 94 (57 históricas, 37 añadidas) | **94** (57 históricas + 37 nuevas o sustituidas); rango aprobado 90–100 |
| Consultas informativas | 26 | **0**: 11 retiradas y 15 sustituidas por efectos funcionales |
| Nodos funcionales nuevos | — | 11 |
| Coste del catálogo (£ / conocimiento) | 96.440 / 77.800 | **81.390 / 63.800** (−16 % en libras) |
| Coste solo de los 57 históricos | £53.455 / 42.845 | sin cambios (derechos adquiridos) |
| Ciclos y dependencias hacia etapas posteriores | — | 0 y 0 [A] (validado en `build_d3.py`) |
| Nodos obligatorios que no son históricos | — | 0: la cadena de acceso continental (14 nodos) es histórica |

## 2. Qué se hizo

1. **Auditoría de las 94** ([02](02-auditoria-94.md)): función real, beneficio, utilidad, etapa, coste, dependencias, relevancia, equivalencia, desarrollo y simplificación.
2. **Consultas** ([03](03-revision-26-consultas.md)): las 26 eran listas, comparaciones o filtros sobre datos que el jugador ya posee. Se retiran 11 ([04](04-investigaciones-retiradas.md)); su valor útil pasa a funciones gratuitas de interfaz. Las otras 15 se convierten en efectos con parámetros verificables ([05](05-investigaciones-sustituidas.md)).
3. **Nodos funcionales nuevos** (11; [06](06-investigaciones-funcionales-nuevas.md)): para dar a cada etapa objetivos propios y no repetir pequeños porcentajes.
4. **Especialización zoológica** ([02 §3](02-auditoria-94.md)): no hay una especialidad general que haga innecesarias a las demás; se reubican tres nodos por la distribución real de especies no comunes.
5. **Paleontología**: el hallazgo fósil de viaje antes de Norteamérica baja un 75–80 % y existe una reserva de campo que conserva los fragmentos; ninguna investigación abre Excavaciones antes ([14](14-especificaciones-equipamiento.md), [15](15-compatibilidad.md)).
6. **Equipamiento**: las cuatro prendas de Torso se conservan y se desbloquean por receta (n_equip_1…4) con efectos y exclusiones precisos ([14](14-especificaciones-equipamiento.md)).
7. **Automatización**: se conservan los seis intervalos y se muestra que el cupo de 100 por especie y hora puede ser el verdadero límite ([08 §3](08-matriz-efectos.md)).
8. **Entrega estructurada**: [CSV](catalogo-finalista.csv), [JSON](catalogo-finalista.json) y [Excel](catalogo-finalista.xlsx) con parámetros, eventos, predicados e indicadores ([21](21-instrucciones-integracion-codex.md)).

## 3. Decisiones aprobadas que se respetan

| Decisión aprobada | Cómo se respeta |
|---|---|
| 90–100 investigaciones útiles | 94 nodos; ninguna es solo informativa |
| Modelo híbrido y primera visita efectiva | Cada nodo declara «etapa de compra» = visita requerida |
| Costes individuales según utilidad y etapa | Cuatro niveles de utilidad; factor de etapa moderado ([09](09-matriz-costes.md)) |
| Asia 7–10, África 21–30, Norteamérica 40–60 | Ningún nodo nuevo es requisito de acceso, y su coste es modesto; no deberían desplazar estos días (a medir: H-D3-01) |
| Excavaciones desde Norteamérica | Ninguna investigación abre Excavaciones antes |
| Fósiles reducidos antes de Norteamérica | `paleontologia_1` baja a 6 % y 0,5 % |

## 4. Limitaciones

- La evidencia de E.4 sobre Asia procede de **siete partidas regulares** (visitas los días 7–9); África y América proceden de **una partida extendida** y quedan sin muestra [E].
- Las prestaciones de varios efectos nuevos dependen de parámetros del motor que no se leyeron aquí (`n_museo_1`, `n_conducta_1`, `n_series_1`): se marcan «VERIFICAR».
- Los costes son propuestas; los evalúa Codex en BAL-01E.5.

Se detiene BAL-01D.3 al entregar; decisiones en [20](20-decisiones-pendientes.md).
