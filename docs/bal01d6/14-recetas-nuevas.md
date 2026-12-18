# 14 · Recetas nuevas

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Cuatro recetas con ingredientes ya existentes [C] y sin ampliar el catálogo general. Rangos de dificultad dentro del histórico (85–149 tiradas limitantes frente a 42–149 en los equipables históricos). Cantidades **propuestas**; Codex las ajusta con la economía.

| Prenda | Etapa | Receta | Expandida | Tiradas limitantes | Material limitante | Rareza |
|---|---|---|---|---|---|---|
| Chaleco de campo | Europa | Flor prensada ×4, Fragmento de pergamino ×3, Piedra de río pulida ×2, Pluma de garza ×1 | Flor prensada ×4, Fragmento de pergamino ×3, Piedra de río pulida ×2, Pluma de garza ×1 | 85 | Flor prensada | Común |
| Chaqueta de expedición | Asia | Madera tallada ×3, Fragmento de pergamino ×3, Muestra de huellas ×3, Engranaje de latón ×1 | Madera tallada ×3, Fragmento de pergamino ×3, Muestra de huellas ×3, Pieza de latón antiguo ×2 | 149 | Madera tallada | Poco común |
| Casaca de investigador | África | Carta estelar ×1, Espejo pulido ×1, Tintero antiguo ×1, Fragmento de pergamino ×3, Flor prensada ×2 | Fragmento de pergamino ×4, Tintero antiguo ×2, Lente pulida ×1, Pieza de latón antiguo ×1, Flor prensada ×2 | 149 | Tintero antiguo | Poco común |
| Abrigo de explorador | Norteamérica | Madera tallada ×3, Fragmento de pergamino ×3, Muestra de huellas ×3, Fragmento fósil ×6, Engranaje de latón ×1, Lente pulida ×1 | Madera tallada ×3, Fragmento de pergamino ×3, Muestra de huellas ×3, Fragmento fósil ×6, Pieza de latón antiguo ×2, Lente pulida ×1 | 149 | Madera tallada | Poco común |

## Comprobaciones

- **Sin ingredientes inaccesibles al desbloquearse**: todos salen de la tabla de botín universal (cualquier etapa); el Engranaje, el Espejo y la Carta estelar se fabrican en el Taller.
- **Sin dependencia circular**: ningún ingrediente exige tener equipo; no se consumen equipables (a diferencia del Sombrero académico, el Medallón y el Abrigo polar).
- **Sin competir por cráneos** ni por otros materiales fósiles raros.
- **Destino de las expediciones largas**: Estudio local, Extendida, Nocturna, Largo y Gran devuelven pergamino, tinta, lentes y latón (`modalidades.json`): son los ingredientes de la Casaca y el Abrigo.
- **Coste no trivial**: 85–149 tiradas limitantes equivalen a entre 14 expediciones de 6 tiradas y 11 de 14. Los 6 fragmentos fósiles del Abrigo salen de una excavación (5,45 de media) y no cuentan como tiradas de botín.
- **n_taller_1** ahorra 1 unidad común en recetas de 3 o más ingredientes comunes distintos: las cuatro cumplen.
