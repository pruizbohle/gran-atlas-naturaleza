# 17 · Excavaciones especializadas

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Objetivo: orientar la búsqueda hacia dientes, huellas, garras, cráneos o piezas sin **garantizar** nada y sin que la modalidad especializada sea siempre superior.

## Reglas

1. Se desbloquean con las excavaciones de Norteamérica [P] y con una investigación concreta (columna «Investigación»).
2. Son una **orientación** del yacimiento, independiente de la modalidad (normal, profunda, especial): multiplican la tabla del yacimiento, no la sustituyen.
3. Todas **sacrifican** algo (fragmentos, otros materiales) y cuestan más tiempo y libras.
4. Ninguna garantiza cráneo, ámbar ni hallazgo: la tasa de cráneo sube como máximo ×2 y siempre es una probabilidad.
5. Valor esperado por unidad de coste **inferior** al de la excavación estándar: nunca es una opción dominante.

| Orientación | Investigación | Coste y duración | Fragm. | Diente | Huella | Garra | Cráneo | Hallazgo particular | Sacrifica |
|---|---|---|---|---|---|---|---|---|---|
| Estándar | — | ×1 | ×1 | ×1 | ×1 | ×1 | ×1 | ×1 | — |
| Cata de dentición | paleontologia_2 | ×1.3 | ×0.6 | ×2.0 | ×1 | ×1 | ×1 | ×1 | Menos fragmentos (−40 %) |
| Levantamiento de huellas | preparacion_fosiles_1 | ×1.3 | ×0.7 | ×0.8 | ×1.8 | ×1 | ×1 | ×1 | Menos fragmentos y dientes |
| Extracción de garras | paleontologia_3 | ×1.4 | ×0.6 | ×0.8 | ×1 | ×2.0 | ×1 | ×1 | Menos fragmentos y dientes |
| Prospección craneal | paleontologia_3 + n_montaje_na | ×1.6 | ×0.5 | ×0.5 | ×0.8 | ×0.8 | ×2.0 | ×1 | Mitad de fragmentos y dientes; no garantiza cráneo |
| Hallazgo preparado | n_montaje_na | ×1.3 | ×0.7 | ×0.9 | ×0.9 | ×0.9 | ×1 | ×3.0 | Menos fragmentos; el componente suelto es raro (4,5 %) |

## Comparación de valor esperado por coste [A]

Unidad: «excavaciones-equivalentes» (cada material se mide frente a su rendimiento medio, de modo que la excavación estándar vale 5).

| Orientación | Valor esperado | Coste | Valor por coste |
|---|---|---|---|
| Estándar | 5 | ×1 | 5.0 |
| Cata de dentición | 5.6 | ×1.3 | 4.31 |
| Levantamiento de huellas | 5.3 | ×1.3 | 4.08 |
| Extracción de garras | 5.4 | ×1.4 | 3.86 |
| Prospección craneal | 4.6 | ×1.6 | 2.87 |
| Hallazgo preparado | 4.4 | ×1.3 | 3.38 |

Referencias: normal = 5,0 por coste 1; profunda ≈ 6.37 por ×2 ≈ 3.18; especial ≈ 6.70 por ×1,5 ≈ 4.47. Todas las orientaciones rinden menos por coste que la estándar, de modo que son una **elección de objetivo**, no un ascenso de eficiencia.

## Combinación con investigaciones y equipo

- `paleontologia_2` y `_3` ya dan tiradas extra por viaje (cráneo 1,2–2,5 %); las orientaciones **no se suman** a esas tiradas.
- `preparacion_fosiles_1` (+10 pp huellas, +5 pp garras): se aplica sobre la tasa del yacimiento antes de la orientación.
- `n_montaje_na` (−15 % de fragmentos por reconstrucción): reduce la necesidad de fragmentos y hace más valiosa la orientación a dientes y cráneos.
- **Equipo**: ninguno afecta a las excavaciones hoy [C]; no se crea.

## Qué sacrifica el jugador

Una Prospección craneal da el doble de oportunidades de cráneo, pero el 50 % de fragmentos y dientes y 1,6× coste: para mantener un nivel V de cuarenta fragmentos hay que volver a la estándar. La emoción del hallazgo extraordinario se mantiene porque sigue siendo una probabilidad.

## Hallazgos extraordinarios tempranos

Se conservan los de D.4 (0,5 % en Extendida o Nocturna) sin alterar. Antes de Norteamérica no hay excavaciones especializadas.
