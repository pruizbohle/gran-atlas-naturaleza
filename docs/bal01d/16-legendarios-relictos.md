# 16 · Legendarios y relictos (BAL-01D · F3)

> **Nota BAL-01D.2.** La redistribución de pistas y la especulación sobre la distribución quedan **anuladas**; el diseño aprobado ya está implementado. Ver 09. Texto original conservado como historia; ver `docs/bal01d2/01-informe-correcciones.md`.

Conceptual. Existen 20 relictos y 30 legendarios en el inventario de Codex [C]. Las probabilidades efectivas de aparición, las pistas y los contadores **no se han leído en este análisis**; Codex marca H-27 («colas largas por azar») como evidencia insuficiente [C]. Todo lo que sigue es hipótesis de diseño [H] y no cambia probabilidades.

## 1. Principios

1. Los legendarios y los relictos siguen siendo **hallazgos extraordinarios**.
2. Los relictos siguen ligados a la **búsqueda en el Campo y a pistas**; no se obtienen por automatización indirecta.
3. Las pistas pueden **favorecer** la probabilidad, **nunca sustituir** el hallazgo.
4. No hay legendario garantizado ni adquisición automática sin justificación y aprobación [P].

## 2. Tres niveles de información (hexágono, bioma, horario)

Cada relicto tiene región, hábitats y horarios [C] (p. ej. el celacanto: región HX-10-12, costa, atardecer o noche). Propuesta para revelar esa información en tres niveles:

| Nivel | Qué revela | Cómo se obtiene [H] | Efecto en la probabilidad (hipótesis) |
|---|---|---|---|
| 1 · Hexágono | Región del relicto | Indicios de relictos (modo de prospección existente) | Habilita la búsqueda; sin bonificación |
| 2 · Bioma | Hábitats compatibles | Reconocimiento regional (`n_prosp_1`) | Bonificación pequeña y fija al buscar en ese hábitat |
| 3 · Horario | Franja horaria | Prospección especializada (`n_prosp_3`) | Bonificación pequeña al buscar en esa franja |

Los niveles 2 y 3 **no son acumulativos con el contador de mala suerte** y no garantizan nada: son acotamientos del espacio de búsqueda. Se pueden repartir entre continentes: un relicto de África se pregunta a partir de África, no antes.

## 3. Protección contra mala suerte

Evaluación. Los tres modelos son descartes o aprobaciones del propietario:

| Modelo | Descripción | Evaluación |
|---|---|---|
| A · Sin protección | Estado actual (no verificado en detalle) | Riesgo de colas largas [H] |
| **B · Contador discreto (preferente)** | Cada tirada fallida suma un pequeño incremento relativo al relicto concreto, con tope ×3 y reinicio al hallazgo | Acota la cola sin garantizar |
| C · Cota dura | Hallazgo garantizado tras N intentos | Contradice «no garantizado»; descartado sin aprobación |

Con B y tope ×3, la probabilidad nunca supera el triple de la base; la cola larga se acorta pero no desaparece [A]. [P] Aprobar o no la protección; para los legendarios la recomendación es **no aplicar** protección sin aprobación expresa, por tratarse de hallazgos que dan sentido al objeto.

## 4. Relación con prestigio y Museo

- Cada relicto hallado: +2 de prestigio propuesto (doc. 10), 20 relictos = 40 puntos.
- Cada legendario hallado: +1 de prestigio (30 = 30 puntos), por aprobar.
- Ambos pueden asociarse a colecciones del Museo (doc. 17) sin ampliar el catálogo.

## 5. Distribución por continente (hipótesis)

Con 20 relictos y 30 legendarios [C], y regiones por continente EU 10, AS 23, AF 25, NA 18, SA 14, OC 9, PO 7, MA 19 [C], **no se conoce la distribución actual de relictos y legendarios por continente** (solo se ven dos relictos en `gm06_antillas` y uno en cada una de varias regiones de la tabla). Codex debe aportarla (H-B05). Si resulta que una parte grande está en Europa, el principio «Europa no concentra potencia» pediría redistribuir su *acceso* (no su ubicación) mediante los niveles 2 y 3 de información, que requieren nodos de África y Sudamérica.

## 6. Hipótesis y medición

| Id | Hipótesis | Medición |
|---|---|---|
| H-B05 | Distribución actual de relictos y legendarios por continente | Tabla de Codex |
| H-B05 | La cola larga de los relictos es mayor que la deseada | Mediana y percentil 95 de intentos por relicto |
| H-B05 | La protección con tope ×3 reduce el percentil 95 sin cambiar la mediana de forma apreciable | Comparación de configuraciones |

Nada de esto afecta a las partidas existentes: los relictos ya hallados se conservan.
