# 19 · Compatibilidad con guardados existentes

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


No se modifica ningún guardado real. Reglas de migración para una futura implementación [H]:

| Caso | Origen | Tratamiento | Nota |
|---|---|---|---|
| Reconstrucción histórica completada | collections[id]===true | Se reconoce como nivel I (`paleo.levels[id]=1`) | Sin coste; exposición y bonificaciones históricas intactas |
| Materiales ya consumidos en el montaje | — | Se registran como aportados al nivel I (`contributed`) | Mejora posterior cobra solo el incremento |
| Exposición | displays[collection:id] | Se conserva el estado expuesto/retirado | — |
| Conjuntos históricos (`MUSEUM_FOSSIL_SETS`) | — | Se mantienen sobre el ingreso | No se pagan dos veces: son un bono distinto al paleontológico |
| Componentes sin usar en inventario | inventory[bone_short…] | Se mantienen como existencias | Sirven para niveles II–V |
| Ejemplares «idénticos» | Los montajes son únicos [C]: no existen duplicados | No aplica a montajes; solo a componentes, que son apilables | Sin conversión |
| Partida sin reconstrucciones | — | `paleo.levels` vacío | Nada que migrar |
| Hitos globales | — | Se calculan al cargar desde los niveles (idempotentes, sin pagar con retroactivo duplicado) | Prestigio se acredita una vez por hito en un registro |
| Migración fallida | — | Se conserva el estado heredado y se reintenta | Sin pérdida |

## Equivalencia para ejemplares «idénticos»

En el motor los montajes son únicos: `craftMuseumFossil` rechaza una segunda copia [C]. No pueden existir partidas con montajes duplicados. Si una versión futura los permitiera, la equivalencia sería: el primero ocupa el nivel I; los demás se convierten en los componentes recuperables correspondientes a un 50 % del coste expandido (sin ingresos duplicados).

## Compensación: tres alternativas

| Alternativa | Ventaja | Inconveniente | Dictamen |
|---|---|---|---|
| Materiales | Concreta | Crea un inventario repentino; riesgo de inflación | Descartar |
| **Progreso acumulado** (`contributed` ya incorpora los materiales del nivel I) | El jugador no pierde ni gana: mejora cobra solo el incremento | Ninguno | **Adoptar** |
| Registro histórico («Legado») | Conserva el origen del montaje | Solo informativo | **Adoptar junto con la anterior** |

Recomendación: progreso acumulado + registro histórico.

## Estado persistente propuesto

`state.museum.paleo = { version, levels:{id:1..5}, contributed:{id:{material:cantidad}}, milestones:{id:true}, legacy:{id:true} }`. `collections[id]` se conserva como nivel ≥ I y sigue siendo la fuente de verdad de la reconstrucción (retrocompatible).
