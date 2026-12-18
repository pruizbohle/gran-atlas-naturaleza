> **BAL-01D.7 · Museo y sistemas de progresión** — PROPUESTA de diseño. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www` ni la rama de Codex (BAL-01E.8). Sin precios reales ni tiendas.

**Etiquetas:** [C] confirmado en código · [A] aritmética · [E] evidencia de Codex (E.7) · [H] hipótesis de diseño · [S] pendiente de simulación · [P] decisión del propietario.

# 11 · Pruebas de aceptación e instrucciones para Codex (BAL-01E.9)

## Pruebas [S]
| ID | Prueba | Criterio |
|---|---|---|
| T01 | Conjuntos históricos | Con montajes de los 3 conjuntos en nivel I el Museo recibe exactamente +12,5 pp |
| T02 | Sin sustitución | Activar el BDM no reduce nunca el total histórico (total ≥ 12,5 pp) |
| T03 | Nivel I no suma al BDM | BDM(I) = 0 para los 30 montajes |
| T04 | Cálculo BDM | 30 montajes en V → 4,5 pp (±0,001) |
| T05 | Tope BDM | Ningún estado supera 4,5 pp |
| T06 | Tope bloque | Con todo activo el bloque D.7 ≤ 10 pp |
| T07 | Series | Un solo escalón por serie, tope 0,8 pp |
| T08 | Réplicas | Máx. 2 por montaje; exige nivel ≥III; no consume cráneos ni fragmentos |
| T09 | Réplica no ocupa gabinete | La capacidad del gabinete no cambia |
| T10 | Unicidad de montajes | Un 2.º montaje sigue rechazado |
| T11 | Excedentes opcionales | Ninguna acción X1–X7 es requisito de otra mecánica |
| T12 | X3 decrece | Recompensa K = 150·0,8ⁿ con mínimo 40 |
| T13 | X7 limitado | 1 por periodo; nunca Raro/Muy raro |
| T14 | Probabilidades | Tasas de fósiles y de cráneos idénticas a la configuración vigente |
| T15 | Primer descubrimiento | K una sola vez por pieza; vender/intercambiar no lo repite |
| T16 | Estados | descubierta/poseída/expuesta se calculan por separado |
| T17 | Sello | Se otorga una vez por colección |
| T18 | Maestría | 3 niveles por colección; tope 1,2 pp |
| T19 | Donación | Máx. 5 por pieza; K decrece |
| T20 | Protección | Nunca se consume la última unidad protegida |
| T21 | Artefactos | Los 3 vigentes no cambian; ninguno bloquea progreso |
| T22 | Reconocimiento | Relictos/legendarios/indicios: aparición y probabilidades idénticas |
| T23 | Colas | Capacidad de colas sin cambios |
| T24 | Migración | Partidas con colecciones antiguas conservan su estado y reciben recompensas retroactivas una vez [P] |
| T25 | Exposición del mes | Cambiarla es gratis; el bono no supera el tope temático |

## Instrucciones para Codex en E.9
1. Implementar M0 + BDM + series + réplicas como **términos aditivos** sobre `museumRate`; no tocar el término de conjuntos.
2. Medir en campañas integrales *con y sin* paleontología si el prestigio global desplaza visitas.
3. Medir absorción real de huellas/garras por X1–X7 en la corrida regular (meta: ≤ 50 % excedente al cierre).
4. Validar que el bloque 10 pp aporta ≤ 12 % del ingreso total (E.7 recomienda no superar el 10 %).
5. Decidir AT-26 (crestas con dientes) antes de activar réplicas de esos 8 montajes.
6. Confirmar mecánicas de apoyo de los artefactos «Nueva (E.9)» antes de implementar; si no existen, dejar solo registro.
7. No usar estos valores como definitivos: son propuestas [S].
