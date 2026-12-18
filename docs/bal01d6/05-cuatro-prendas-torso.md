# 05 · Cuatro prendas de torso

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Exactamente cuatro prendas funcionales, con identidad visual, función y receta propias. **No son cuatro versiones crecientes de lo mismo**: cada una actúa sobre una actividad distinta y ninguna sustituye a las demás.

Nombres de la propuesta frente a los del motor:

| Id (se conserva) | Nombre de motor | Nombre propuesto |
|---|---|---|
| naturalist_vest | Chaleco de naturalista | Chaleco de campo |
| exploration_jacket | Chaqueta de exploración | Chaqueta de expedición |
| advanced_expedition_coat | Abrigo de expedición avanzado | Casaca de investigador |
| waterproof_coat | Abrigo impermeable | Abrigo de explorador |

## Chaleco de campo (`naturalist_vest`)

- **Función**: D1 · **Etapa**: Europa · **Nodo**: `n_equip_1` (Sastrería de campo · chaleco, £345 / 260 K)
- **Efecto**: Hallazgo ambiental manual +1 pp (EF-01); Registro de alimentación manual +2 pp (EF-02)
- **Frente a D.3**: +8 % de unidades del botín ordinario (n_equip_1, Europa); **frente a E.5B**: +6 % relativo de probabilidad manual con field_hat equipado
- **Receta**: Flor prensada ×4, Fragmento de pergamino ×3, Piedra de río pulida ×2, Pluma de garza ×1 · **Rareza** Común
- **Ilustración**: Existe: naturalist_vest.webp (280×243, RGBA); coherencia: Adecuada: sastrería de 1842

## Chaqueta de expedición (`exploration_jacket`)

- **Función**: D2 · **Etapa**: Asia · **Nodo**: `n_equip_2` (Sastrería de viaje · chaqueta, £390 / 290 K)
- **Efecto**: −10 % del coste en libras de modalidades prolongadas (EF-03)
- **Frente a D.3**: −8 % duración de viaje y excavación normales (Asia); **frente a E.5B**: +8 % con binoculars
- **Receta**: Madera tallada ×3, Fragmento de pergamino ×3, Muestra de huellas ×3, Engranaje de latón ×1 · **Rareza** Poco común
- **Ilustración**: Existe: exploration_jacket.webp (280×252, RGBA); coherencia: Adecuada

## Casaca de investigador (`advanced_expedition_coat`)

- **Función**: D4 · **Etapa**: África · **Nodo**: `n_equip_3` (Sastrería de gabinete · casaca, £435 / 325 K)
- **Efecto**: +10 pp en la tirada de evidencia de modalidades científicas (EF-06)
- **Frente a D.3**: +1 tirada ordinaria adicional, tope 3 (Norteamérica); **frente a E.5B**: +10 % con sturdy_pack
- **Receta**: Carta estelar ×1, Espejo pulido ×1, Tintero antiguo ×1, Fragmento de pergamino ×3, Flor prensada ×2 · **Rareza** Poco común
- **Ilustración**: Existe: advanced_expedition_coat.webp (270×320); el cuello de piel sugiere clima frío y choca con el abrigo polar; coherencia: Aceptable; se propone variante sin piel (prompt 3)

## Abrigo de explorador (`waterproof_coat`)

- **Función**: D3 · **Etapa**: Norteamérica · **Nodo**: `n_equip_4` (Equipo de exploración exigente, £1.040 / 780 K)
- **Efecto**: −10 % de duración de excavaciones y prospecciones (EF-04); Huella +2 pp y garra +1 pp en excavaciones (EF-05)
- **Frente a D.3**: +10 % premio en libras de expediciones (África); **frente a E.5B**: +12 % con scholar_hat
- **Receta**: Madera tallada ×3, Fragmento de pergamino ×3, Muestra de huellas ×3, Fragmento fósil ×6, Engranaje de latón ×1, Lente pulida ×1 · **Rareza** Poco común
- **Ilustración**: Existe: waterproof_coat.webp (274×320, RGBA); coherencia: Adecuada

## Por qué no son lineales

| Prenda | Actividad | Tipo de efecto | Efecto sobre |
|---|---|---|---|
| Chaleco | Búsqueda manual | Probabilidad (pp) | Hallazgos y registros |
| Chaqueta | Modalidades de 3 h o más | Descuento | Libras |
| Casaca | Estudios y grandes expediciones científicas | Probabilidad (pp) | Evidencias |
| Abrigo | Excavaciones y prospecciones | Reducción de duración y pp | Tiempo, huellas y garras |

## Reglas

- **Abrigo de expedición polar**: se conserva como objeto clave, fuera de las cuatro prendas y de la ranura.
- **Ninguna prenda es obligatoria** para completar el juego ni exclusiva de pago: no se añaden a `CONTINENT_RULES3300`.
- Cada una se fabrica en el Taller; el nodo habilita la receta (`recipeLevel` 1).
- Intercambio de etapas **[P pendiente]**: n_equip_3 abre la **Casaca** (África) y n_equip_4 el **Abrigo** (Norteamérica); en D.3 era al revés. Razón: el abrigo actúa en excavaciones, que abren con Norteamérica.
