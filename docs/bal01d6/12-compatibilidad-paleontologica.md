# 12 · Compatibilidad paleontológica

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Referencia: D.5. Codex desarrolla los niveles I–V en E.7 y **las propuestas de D.5 no están definitivamente aprobadas** [P]: los efectos paleontológicos (EF-04, EF-05) son separables y se pueden desactivar sin tocar el resto.

## Qué hace y qué no hace el equipo

| Objetivo | Equipo | Decisión |
|---|---|---|
| Fragmentos | Ninguno | Abundantes; ya los cubren las investigaciones |
| Dientes | Ninguno | Limitante junto con el cráneo; fuera del equipo |
| Garras | Abrigo +1 pp | Pequeño; tope 0,35 |
| Huellas | Abrigo +2 pp | Pequeño; tope 0,85 |
| Excavaciones orientadas | Sin efecto propio | La orientación es de D.5; el equipo no la altera |
| Preparación de componentes | Ninguno | No se tocan recetas ni catálogo paleontológico |
| Reconstrucciones | Ninguno | Niveles I–V pertenecen a D.5/E.7 |
| Duración de excavaciones | Abrigo −10 % | Reducción de duración; no de probabilidad |

## Interacciones [A]

Probabilidad = (tasa del yacimiento + puntos porcentuales de investigación y equipo) × orientación, con los topes comunes. **El cráneo no recibe bono de equipo.**

| Yacimiento | Combinación | Huella | Garra | Cráneo | Excavaciones por cráneo |
|---|---|---|---|---|---|
| canadian_rocks | Sin ayudas | 0.402 | 0.145 | 0.035 | 29 |
| canadian_rocks | Laboratorio de fósiles | 0.502 | 0.195 | 0.035 | 29 |
| canadian_rocks | Laboratorio + Abrigo | 0.522 | 0.205 | 0.035 | 29 |
| canadian_rocks | Laboratorio + Abrigo + Levantamiento de huellas | 0.85 | 0.164 | 0.035 | 29 |
| canadian_rocks | Laboratorio + Abrigo + Extracción de garras | 0.522 | 0.35 | 0.035 | 29 |
| canadian_rocks | Laboratorio + Abrigo + Prospección craneal | 0.417 | 0.164 | 0.07 | 14 |
| namib_rocks | Sin ayudas | 0.281 | 0.145 | 0.025 | 40 |
| namib_rocks | Laboratorio de fósiles | 0.381 | 0.195 | 0.025 | 40 |
| namib_rocks | Laboratorio + Abrigo | 0.401 | 0.205 | 0.025 | 40 |
| namib_rocks | Laboratorio + Abrigo + Levantamiento de huellas | 0.721 | 0.164 | 0.025 | 40 |
| namib_rocks | Laboratorio + Abrigo + Extracción de garras | 0.401 | 0.35 | 0.025 | 40 |
| namib_rocks | Laboratorio + Abrigo + Prospección craneal | 0.32 | 0.164 | 0.05 | 20 |
| british_cliffs | Sin ayudas | 0.213 | 0.035 | 0.004 | 250 |
| british_cliffs | Laboratorio de fósiles | 0.313 | 0.085 | 0.004 | 250 |
| british_cliffs | Laboratorio + Abrigo | 0.333 | 0.095 | 0.004 | 250 |
| british_cliffs | Laboratorio + Abrigo + Levantamiento de huellas | 0.599 | 0.076 | 0.004 | 250 |
| british_cliffs | Laboratorio + Abrigo + Extracción de garras | 0.333 | 0.189 | 0.004 | 250 |
| british_cliffs | Laboratorio + Abrigo + Prospección craneal | 0.266 | 0.076 | 0.008 | 125 |

- En el peor caso (Prospección craneal) el cráneo sigue en ≈ 1 de cada 14 excavaciones en Columbia Británica: **no está garantizado**. El equipo no lo cambia.
- El tope de huella 0,85 y el de garra 0,35 absorben la suma de orientación, investigación y prenda: el Abrigo aporta poco en las combinaciones extremas y no crea una opción dominante.
- Las probabilidades de hallazgos tempranos previos a Norteamérica **no se alteran**: el Abrigo se obtiene en Norteamérica.
- **Descuentos existentes**: la duración del Abrigo suma con `n_prosp_2` (prospecciones) dentro del tope 30 %.

## Alternativas según E.7

| Si E.7… | Entonces |
|---|---|
| Confirma las orientaciones de D.5 | Mantener EF-04 y EF-05 tal cual |
| Cambia las orientaciones | Mantener EF-04 (duración) y recalibrar EF-05 |
| Descarta las orientaciones | Mantener solo EF-04; EF-05 pasa a ser +1 pp de huella como máximo |
| Muestra exceso de huellas o garras | Retirar EF-05 y conservar la reducción de duración |

## Competencia por cráneos

Las prendas **no consumen** cráneos, dientes, garras ni piedras de ranura clave (las cuatro recetas usan solo materiales de botín, el Engranaje, el Espejo y la Carta estelar). Con un único material fósil (fragmentos) el Abrigo usa 6, frente a 1.650 del nivel I de las 30 reconstrucciones.
