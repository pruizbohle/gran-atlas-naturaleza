# 15 · Equipamiento (BAL-01D · F2)

> **Nota BAL-01D.2.** Definición por prenda con operaciones incluidas y excluidas. Ver 10. Texto original conservado como historia; ver `docs/bal01d2/01-informe-correcciones.md`.

Conceptual. Datos de `www/js/inventory-ux01f.js` y de `items`/`recipes` [C]. Efectos y recetas son **propuestas indicativas** [H]; no se implementa nada y no se altera ninguna ranura.

## 1. Situación [C]

| Ranura | Piezas con efecto hoy |
|---|---|
| Cabeza | Sombrero de naturalista (+10 % conocimiento por búsqueda), Gorro emplumado (+6 pp botín de expedición), Capucha impermeable (+5 % encuentro automático), Sombrero académico (+20 % conocimiento por búsqueda) |
| Instrumento | Prismáticos (+12 % encuentro manual), Brújula de latón (+4 % conocimiento de expediciones), Morral reforzado (+3 pp botín), Catalejo de precisión (+24 % encuentro manual, sustituye a los prismáticos) |
| Colgante | Colgante del explorador (+8 % encuentro automático), Amuleto de ámbar (+5 % subvención base), Collar de conchas (+5 % libras de expedición), Medallón de ámbar (+10 % ingresos de piezas de Museo) |
| **Torso** | Chaleco de naturalista, Chaqueta de exploración, Abrigo impermeable, Abrigo de expedición avanzado: **solo marcadores, sin efecto, receta ni fuente** |

El Abrigo polar y el Equipo de sondeo son objetos clave sin ranura [C].

Observación [A]: las 12 piezas con efecto son **mejoras unidimensionales** (un porcentaje en una acción). Las cuatro prendas de Torso pueden ser la primera ranura con identidad funcional.

## 2. Principio de diseño

Una sola prenda ocupa la ranura Torso a la vez. Para que haya elección real:

1. Cada prenda es la mejor en **una** situación y mediocre en las demás.
2. Las magnitudes son comparables (5–10 %); ninguna iguala el efecto del Sombrero académico (+20 %).
3. Las prendas no se sustituyen unas a otras: la avanzada no hace obsoleta a la primera.
4. Se fabrican con materiales que ya existen, sin añadir objetos.

## 3. Identidad funcional

| Prenda | Etapa [H] | Situación en la que gana | Efecto indicativo | Por qué no es dominante |
|---|---|---|---|---|
| **Chaleco de naturalista** | Europa (`n_equip_1`) | Sesiones de Campo y excavaciones cortas | +8 % de unidades de material por excavación o expedición ampliada (redondeo hacia arriba) | No ayuda con ausencias largas |
| **Chaqueta de exploración** | Asia (`n_equip_2`) | Expediciones y rutas | −8 % de duración de expediciones normales y +3 pp de probabilidad dirigida de mapa | No afecta a excavaciones ni a Campo |
| **Abrigo impermeable** | Sudamérica (`n_equip_3`) | Ausencias largas, prospecciones, Caravana | +10 % de recompensa en actividades de 4 h o más | Cuesta un 30 % más de materiales; no actúa en sesiones cortas |
| **Abrigo de expedición avanzado** | Oceanía (`n_equip_4`) | Expediciones extremas y de largo recorrido | −10 % de coste en libras y +1 tirada de botín en expediciones de nivel ampliada o superior | Inútil en actividades cortas |

Es un esquema de **uso por situación**. El jugador cambia de prenda según lo que vaya a hacer; nunca hay una óptima universal. Las cifras son puntos de partida de BAL-01E, no cifras con evidencia.

## 4. Recetas indicativas con materiales existentes

| Prenda | Receta [H] | Fuentes de los materiales [C] |
|---|---|---|
| Chaleco | 3 pergaminos + 1 tintero + 1 piedra de río | Cabotaje (pergamino, flor, piedra), mercado |
| Chaqueta | 1 Morral reforzado + 2 madera tallada + 2 pergaminos + 1 pieza de latón | Taller y Proveedores |
| Abrigo impermeable | 1 Capucha impermeable + 1 Morral reforzado + 3 madera tallada + 2 tinteros | Taller, Caravana de cartógrafos |
| Abrigo avanzado | 1 Capucha impermeable + 1 Morral reforzado + 4 madera tallada + 3 tinteros + 2 latón + 2 lentes | Caravana y travesías |

Se parecen a la receta del Abrigo polar (capucha, morral, 3 madera, 2 pergamino) [C]; **se diferencian de él**, que sigue siendo objeto clave, sin ranura, requisito de las expediciones polares, y no se sustituye por la prenda.

## 5. Obtención por etapa

| Etapa | Cómo se obtiene |
|---|---|
| Descubrir | Investigación `n_equip_*` de la etapa |
| Ingredientes | Pueden reunirse una etapa antes |
| Fabricar | Taller, tras la investigación |
| Usar | Torso; cambia de prenda sin coste |

## 6. Riesgos

- Ninguna prenda debe ser requisito de la progresión principal [H][P]; el Abrigo avanzado, en particular, es opcional.
- Si las magnitudes se fijan por encima de ≈ 10 %, el Torso pasa a dominar a las demás ranuras.
- Piezas actuales sin cambios: sin migración.

## 7. Hipótesis para BAL-01E

H-B16 (cada prenda es la mejor en su situación), H-B16 (el uso real de las cuatro se reparte), H-B16 (el Abrigo impermeable no sustituye al polar). Indicador: reparto de uso por prenda en perfiles distintos.
