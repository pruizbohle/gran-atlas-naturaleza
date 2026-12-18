# 03 · Matriz de ranuras

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Se preserva la decisión UX-01F de cuatro ranuras alrededor del naturalista. Las categorías exactas son las de `slots` en `inventory-ux01f.js:72` [C]: `hat` Cabeza, `torso` Torso, `instrument` Instrumento y `necklace` Colgante. **No se renombra ni se añade ninguna ranura.**

| Ranura (id) | Nombre | Hoy [C] | Propuesta [H] | Especializaciones |
|---|---|---|---|---|
| hat | Cabeza | Sombrero de campo, Gorro emplumado, Capucha impermeable, Sombrero académico | Sin cambio | D1 conocimiento, D2 botín, D4 estudio |
| torso | Torso | Ninguno funcional (4 marcadores) | Cuatro prendas: Chaleco, Chaqueta, Casaca, Abrigo | D1, D2, D3, D4 |
| instrument | Instrumento | Prismáticos, Catalejo, Brújula, Morral | Sin cambio | D1 observación, D2 logística |
| necklace | Colgante | Amuleto, Amuleto de ámbar, Collar de conchas, Medallón | Sin cambio | D1 automático, D2 libras, D4 subvención, D5 Museo |

## Reglas conservadas

- **Una pieza por ranura**; equipar la que ya está equipada la quita (`equipItem`, `app.js:4982`) [C].
- Una pieza cuya cantidad llega a 0 se desequipa sola (`app.js:4972`, `7803`) [C].
- El equipo no usado se consulta **al pulsar su ranura** (`slotDialog`/`pieceDialog`) [C]; la ficha compara con la pieza activa solo con texto.
- **Bolsa y Equipo** siguen siendo secciones diferenciadas (`inventory-ux01f.js`, función `equipment`) [C].
- **Sin durabilidad, desgaste ni reparación** (no existen hoy; no se proponen).

## Carga por especialización [A]

| Especialización | Cabeza | Torso | Instrumento | Colgante |
|---|---|---|---|---|
| D1 Naturalista de campo | Sombrero académico | Chaleco de campo | Catalejo | Amuleto |
| D2 Explorador | Gorro emplumado | Chaqueta de expedición | Morral / Brújula | Collar de conchas |
| D3 Paleontólogo | Sombrero académico | Abrigo de explorador | Catalejo (sin efecto en excavaciones) | Medallón |
| D4 Investigador | Sombrero académico | Casaca de investigador | Brújula | Amuleto de ámbar |
| D5 Coleccionista | Sombrero académico | Chaleco de campo | Catalejo | Medallón |

El Sombrero académico es la mejor opción de Cabeza para casi todos los perfiles (dominante). Es un resultado esperado, no un fallo; se recomienda no tocarlo.
