# 08 · Matriz de acumulaciones

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Reglas

1. **Tres grupos** de modificadores: *equipo*, *investigación* y *artefactos*. Dentro de cada grupo los bonos del mismo parámetro se **suman**; entre grupos se combinan por **producto** como máximo. Nunca se suman porcentajes de ámbitos distintos (p. ej. K de búsquedas y libras de viajes).
2. **Una prenda por Torso**; las otras tres ranuras aportan efectos de ámbitos propios.
3. **Topes comunes** [H], solo donde el riesgo es real:

| Parámetro | Límite | Origen |
|---|---|---|
| Probabilidad de encuentro | ≤ 0,96 (histórico) | Existente [C] |
| Descuento total de coste en libras | ≤ 30 % | Evita costes triviales; propuesta [H] |
| Reducción total de duración | ≤ 30 % (el globo celeste suma −10 % propio) | Propuesta [H] |
| Probabilidad de huella tras orientación | ≤ 0,85 | Propuesta [H] |
| Probabilidad de garra tras orientación | ≤ 0,35 | Propuesta [H] |
| Probabilidad de cráneo por excavación | ≤ 0,08 y sin ningún bono de equipo | Garantía de no determinismo [H] |
| Tirada de evidencia | ≤ 80 % | Propuesta [H] |
| Hallazgo ambiental manual | ≤ 0,08 | Propuesta [H] |
| Bono de ingreso del Museo | Aditivo dentro del multiplicador del Museo; el de D.5 ≤ +10 % | D.5 [H] |

## Acumulaciones

| Parámetro | Fuentes de equipo | Fuentes de investigación y artefactos | Regla |
|---|---|---|---|
| Probabilidad de encuentro manual | Prismáticos o Catalejo (no suman) | Mejora Prismáticos 1 y 2 (+0,12 cada una) | Suma dentro de 1 + …; tope 0,96 [C] |
| Encuentro automático | Capucha +0,05, Amuleto +0,08 | Ayudantes (+0,03 cada uno, tope 0,45), Adiestramiento (+0,08) | Suma; tope 0,96 [C]; **la prenda no toca** |
| Conocimiento | Sombrero de campo o académico (no suman) | Diario (+0,25/nivel), relictos | Suma [C]; la Casaca no lo toca |
| Coste en libras de modalidades | Chaqueta −10 % (≥ 3 h) | n_exp_oc −20 % (Nocturna, Largo, Gran); n_logistica_1 −10 % (rutas clásicas europeas) | Suma; tope −30 %: Nocturna/Largo/Gran quedan exactamente en −30 % |
| Duración de excavaciones y prospecciones | Abrigo −10 % | n_prosp_2 −15 % (prospecciones geológica y especializada); globo celeste −10 % (solo expediciones) | Suma; tope −30 %; mínimo 30 s |
| Huella y garra | Abrigo +2 pp huella, +1 pp garra | preparacion_fosiles_1 +10/+5 pp; orientación ×1,8 o ×2 | pp antes de la orientación; tope 0,85 / 0,35 |
| Cráneo | **Ninguno** | Tiradas de viaje (paleontologia_2 y _3), orientación craneal ×2 | Equipo no participa; ≤ 0,08 |
| Evidencia | Casaca +10 pp | Variante L3 de E.6 (60 %) | Suma en pp; tope 80 % |
| Ingreso del Museo | Medallón +10 % | Economía del Museo, conjuntos fósiles, curaduría (20 pts), D.5 (+10 % máx.) | Aditivo dentro del multiplicador del Museo [C] |

## Cargas óptimas y combinaciones dominantes [A]

| Actividad | Mejor carga | Observación |
|---|---|---|
| Búsqueda manual | Catalejo + Sombrero académico + Chaleco | Combinación natural; no es dominante sobre otras actividades |
| Búsqueda automática | Amuleto + Capucha | Torso sin efecto: no se multiplica lo automático |
| Expediciones breves | Gorro + Morral + Collar de conchas | Torso indiferente |
| Modalidades prolongadas | Chaqueta + Collar de conchas | La Chaqueta ahorra 10 % de £500–2.000 |
| Estudios científicos | Casaca + Sombrero académico | Solo la Casaca afecta a evidencias |
| Excavaciones | Abrigo (+ Medallón fuera de la actividad) | Indiferentes los demás |
| Museo | Medallón | Ranura Colgante |

Ninguna carga mejora **todas** las actividades a la vez, porque el Torso es único y cada prenda actúa en una actividad distinta. El único objeto que domina su ranura es el Sombrero académico, por diseño histórico.
