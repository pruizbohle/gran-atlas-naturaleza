# 08 · Matriz de costes

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


| Modalidad | Objetivo | £ | £ con descuento | K | Materiales | Coste total (£ + materiales a precio de mercado) |
|---|---|---|---|---|---|---|
| Estudio local | Flora local | 120 | 108 | 0 | Fragmento de pergamino ×2 | 210 |
| Estudio local | Fauna local | 120 | 108 | 0 | Fragmento de pergamino ×2 | 210 |
| Estudio local | Levantamiento topográfico | 120 | 108 | 0 | Fragmento de pergamino ×2 | 210 |
| Campaña extendida | Exploración regional | 500 | 450 | 0 | Fragmento de pergamino ×3, Guijarro de río ×2 | 695 |
| Campaña extendida | Abastecimiento comercial | 500 | 450 | 0 | Fragmento de pergamino ×3, Guijarro de río ×2 | 695 |
| Campaña extendida | Campaña geológica | 500 | 450 | 0 | Fragmento de pergamino ×3, Guijarro de río ×2 | 695 |
| Expedición nocturna | Censo nocturno | 700 | 560 | 0 | Lente pulida ×1, Fragmento de pergamino ×2 | 950 |
| Expedición nocturna | Estudio de conducta | 700 | 560 | 0 | Lente pulida ×1, Fragmento de pergamino ×2 | 950 |
| Travesía de largo recorrido | Campaña oceanográfica | 1400 | 1120 | 40 | Esquirla de latón ×1, Madera tallada ×2 | 1760 |
| Travesía de largo recorrido | Paleontología de superficie | 1400 | 1120 | 40 | Esquirla de latón ×1, Madera tallada ×2 | 1760 |
| Gran expedición científica | Proyecto cartográfico | 2000 | 1600 | 100 | Lente pulida ×2, Tinta antigua ×2, Esquirla de latón ×1 | 2880 |
| Gran expedición científica | Proyecto científico | 2000 | 1600 | 100 | Lente pulida ×2, Tinta antigua ×2, Esquirla de latón ×1 | 2880 |

## Criterios

1. **Libras y materiales dominan; el conocimiento casi no se cobra** (0–100). E.5 señala que el conocimiento ya sobra en el tramo tardío: pedirlo no aporta decisión.
2. **Materiales**: se gastan los existentes (sin ampliar catálogos). Precios de referencia = `TRADE_MARKET` [C] y dos hipótesis de valoración [H] para la huella animal (60) y el fragmento fósil (50).
3. **Descuentos**: `n_logistica_1` (−10 %) para Estudio local y Extendida; `n_exp_oc` (−20 %) para Nocturna, Largo y Gran. Disjuntos.
4. **Coste anticipado**: se reserva al programar (doc 15); el coste efectivo no cambia.
5. **No se financia con recompensas futuras no acreditadas**: la reserva solo usa recursos del inventario actual.

## Coste por clase de jugador (referencia)

Una Nocturna cuesta £700 (£560 con `n_exp_oc`). Una Gran cuesta £2.000 (£1.600 con descuento): en comparación, subir una instalación del nivel III al IV cuesta £8.000 en E.5, por lo que la modalidad no compite con la inversión de instalaciones.
