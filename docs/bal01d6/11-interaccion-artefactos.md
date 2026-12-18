# 11 · Interacción con artefactos

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Los **artefactos** son los objetos científicos de `mec06-workshop.js` (20 ids): se instalan en el Museo, el Taller o el Campamento y casi todos solo aportan atracción [C]. Solo dos tienen beneficio funcional:

| Artefacto | Ubicación | Beneficio [C] | Interacción con el equipo |
|---|---|---|---|
| globo_celeste | Campamento (función D) | Duración de expedición −10 % (límite −10 %) | Las prendas **no** reducen la duración de expediciones; la suma con el Abrigo solo existiría en una actividad común que no hay |
| estereoscopio_espejos | Taller (B) | Fotografía: probabilidad +15 % | Ninguna prenda toca fotografía |
| Resto (18) | Museo/Taller/Campamento | Atracción de 0,01 a 0,05; sin beneficio funcional | Ninguna |

- **Intermedios reutilizados**: Engranaje, Espejo y Carta estelar son materiales de artefacto fabricables en el Taller [C] y son ingredientes de las prendas; no se amplía el catálogo y se les da un destino.
- **Competencia**: las prendas consumen latón y lentes que también piden los artefactos, pero en cantidades de 1 a 2 unidades.
- **Tope**: duración y coste ≤ 30 % cuentan investigación y equipo; los artefactos mantienen su propio límite (grupo separado).
