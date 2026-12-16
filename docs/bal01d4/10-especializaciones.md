# 10 · Especializaciones

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


| Especialidad | Dónde existe | Adoptada | Observación |
|---|---|---|---|
| Botánica | Estudio local · Flora | Sí | Flores prensadas; herbario de campo sigue siendo de la breve |
| Zoología | Estudio local · Fauna; Nocturna · Censo | Sí | Huellas; tabla animal |
| Cartografía | Estudio local · Levantamiento; Extendida · Regional; Gran · Cartográfico | Sí | Piezas con presupuesto y topes |
| Geología | Extendida · Geológica | Sí | Guijarros, lentes; no sustituye a la prospección geológica |
| Comercio | Extendida · Abastecimiento | Sí | Materiales de la Caravana sin premio fijo |
| Paleontología | Largo · Superficie | Sí, desde Norteamérica | Fragmentos y rarezas por operación; Excavaciones sigue sin existir antes de Norteamérica |
| Oceanografía | Largo · Oceánica | Sí | Tabla propia de la modalidad |
| Exploración regional | Extendida · Regional | Fusionada con Cartografía | Mismo objetivo; se evita un décimo objetivo |
| Estudios de conducta | Nocturna · Conducta | Sí | Evidencias de comportamiento (huellas, tinta) |

## Reglas de coherencia

1. La especialización se elige **al programar** (objetivo) y fija la tabla; no se cambia en curso.
2. Cada especialidad existe donde la instalación y el continente la sostienen. Paleontología queda tras Norteamérica; ninguna modalidad introduce excavaciones antes de Norteamérica.
3. Una modalidad ofrece 2–3 objetivos como máximo (la Breve conserva sus modos vigentes). Total: 12 objetivos en cuatro modalidades [A].

## Estudios especializados y especies publicadas (decisiones 8–9)

**Problema [C/E]**: E.5 comprueba que el conocimiento automático crece más rápido que el gasto útil (mediana en el día 60: 6,67 M; las investigaciones funcionales y las instalaciones son el 2,1 %). Para que las especies publicadas conserven utilidad sin inflar conocimiento:

1. **Rendimientos decrecientes por especie** [H][S]: conocimiento automático de una especie `k = k₀ / (1 + c / C)`, con `c` avistamientos automáticos desde el último estudio y `C = 100`, coherente con el tope de 100 por especie y hora.
2. **Estudio especializado** en el Taller: consume 2 evidencias de la especialización de la especie (huellas para fauna, flores para flora) más libras, **repone `c` a 0** (1 por especie y 24 h) y otorga un beneficio no monetario (ficha de Museo). No concede conocimiento adicional.
3. Las evidencias proceden de Estudio local, Nocturna y Gran científico: son la **utilidad tardía** de las especies ya publicadas.

Coordinación con E.5B: C y el tope de estudios por especie son los parámetros que Codex debe calibrar; este documento no los fija como definitivos.
