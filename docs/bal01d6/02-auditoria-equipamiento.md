# 02 · Auditoría del equipamiento histórico

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Método: volcado de `ITEMS` y `RECIPES` mediante el arnés de pruebas (`herramientas/volcado_equipo.cjs`, datos en `datos-motor/objetos.json`) y lectura de las funciones de efecto. **Distinguimos**: *histórico* (motor), *propuesto* (D.3 y este informe) e *implementado en experimentación* (E.5B/E.6).

## Los 12 equipables históricos [C]

| Id | Nombre | Ranura | Ilustración | Receta | Bono declarado | Efecto real y función | Estado | Contexto | Acumulación |
|---|---|---|---|---|---|---|---|---|---|
| binoculars | Prismáticos de viaje | Instrumento | Placa vectorial | Lente pulida ×2, Fragmento de mapa ×1 | +12 % relativo de probabilidad de encuentro manual | manualEncounterBonus(): +0,12 al multiplicador (se suma a prism×0,12) (app.js:2628) | funcional | Solo búsqueda manual; manualSearchChance = mín(0,96; 0,50×bono) | Aditivo con la mejora «Prismáticos»; sustituido por el catalejo (no suman) |
| field_telescope | Catalejo de precisión | Instrumento | Placa vectorial | Prismáticos de viaje ×1, Lente pulida ×2, Pieza de latón antiguo ×2, Fragmento de pergamino ×2 | +24 % relativo de encuentro manual (sustituye el bono de prismáticos) | manualEncounterBonus(): +0,24 (sustituye a prismáticos) (app.js:2628) | dominante en su ranura | Solo búsqueda manual | No suma con prismáticos |
| brass_compass | Brújula de latón | Instrumento | Placa vectorial | Moneda antigua ×1, Fragmento de mapa ×1 | +4 % de conocimiento de expediciones (redondeado) | voyageKnowledgeReward(): +round(notas×0,04) (app.js:5130) | débil | Con notas de 10–40 K el redondeo da +0 a +2 K | Aditivo no existe: bono único |
| sturdy_pack | Morral reforzado | Instrumento | Placa vectorial | Muestra de huellas ×2, Escama de cola de castor ×1 | +3 puntos porcentuales de probabilidad de botín de expedición | rollLoot(): +0,03 a la probabilidad de botín (0,35→0,38) (app.js:4816) | débil; declarado y parcialmente aplicado | Expediciones cortas y ampliadas; no modalidades de E.6 | Suma con el gorro emplumado (0,41 en total) |
| field_hat | Sombrero de naturalista | Cabeza | Placa vectorial | Flor prensada ×2, Fragmento de pergamino ×2 | +10 % de conocimiento por búsquedas | knowledgeBonus(): +0,10 (app.js:2629) | intermedio | Todas las búsquedas | Aditivo con diario (+0,25/nivel) y relictos; el sombrero académico lo sustituye |
| scholar_hat | Sombrero académico | Cabeza | Placa vectorial | Sombrero de naturalista ×1, Gorro emplumado ×1, Tintero antiguo ×1, Flor prensada ×3 | +20 % de conocimiento por búsqueda | knowledgeBonus(): +0,20 (sustituye a field_hat) (app.js:2629) | dominante en su ranura | Todas las búsquedas | Aditivo con diario y relictos |
| feather_cap | Gorro emplumado | Cabeza | Placa vectorial | Pluma de búho ×2, Flor prensada ×1 | +6 puntos porcentuales de probabilidad de botín de expedición | rollLoot(): +0,06 a la probabilidad de botín (app.js:4816) | débil | Expediciones clásicas | Suma con el morral |
| rain_hood | Capucha impermeable | Cabeza | Placa vectorial | Flor prensada ×1, Muestra de huellas ×1 | +5 % relativo de probabilidad de encuentro automático | helperBonus(): +0,05 (app.js:2630) | débil | Solo búsqueda automática con naturalistas | Aditivo con ayudantes y colgante |
| amulet | Colgante del explorador | Colgante | Placa vectorial | Moneda antigua ×1, Bigote de nutria ×1 | +8 % relativo de probabilidad de encuentro automático | helperBonus(): +0,08 (app.js:2630) | intermedio | Búsqueda automática; tope 0,96 | Aditivo con la capucha: +13 % relativo |
| amber_charm | Amuleto de ámbar | Colgante | Placa vectorial | Flor prensada ×1, Colmillo de lobo ×1 | +5 % relativo sobre la subvención base | requestGrant(): +0,05 sobre la subvención base (app.js:2996) | débil | Subvención base (mín. 60 s) | Aditivo con grantBonus |
| shell_necklace | Collar de conchas | Colgante | Placa vectorial | Moneda antigua ×1, Fragmento fósil ×1 | +5 % de libras recibidas en expediciones | voyageMoneyReward(): +5 % del premio en libras (app.js:5129) | débil/útil | Premio en libras | No acumula con otros descuentos o premios (bono único) |
| museum_medallion | Medallón de ámbar | Colgante | Placa vectorial | Colgante del explorador ×1, Ámbar fósil ×1, Perla fluvial ×1, Pieza de latón antiguo ×1 | +10 % de ingresos de las muestras expuestas en el Museo | museumRate(): +0,10 dentro del multiplicador del Museo (app.js:4462, 9605) | intermedio | Ingreso pasivo del Museo | Aditivo con economía, conjuntos fósiles, curaduría (tope 20 pts) [C] |

## Objetos clave y marcadores

| Id | Naturaleza | Comentario |
|---|---|---|
| polar_coat | Objeto clave [C] | Receta: Capucha impermeable ×1, Morral reforzado ×1, Madera tallada ×3, Fragmento de pergamino ×2. No ocupa ranura; se exige para `polos_1`. Consume Capucha y Morral al fabricarse. |
| naturalist_vest, exploration_jacket, waterproof_coat, advanced_expedition_coat | Marcadores del Torso [C] | Ilustración existente; bono «Efectos pendientes de BAL-01»; sin receta: no obtenibles. |

## Diagnóstico

| Pregunta | Respuesta |
|---|---|
| Duplicados de función | Prismáticos/Catalejo (manual), Sombrero de campo/Académico (conocimiento), Gorro/Morral (botín), Capucha/Amuleto (automático) |
| Demasiado débiles | Brújula (+0–2 K), Morral (+3 pp), Capucha (+5 %), Amuleto de ámbar (+5 %) |
| Dominantes | Catalejo, Sombrero académico |
| Declarados y no aplicados | Cuatro prendas (sin efecto); gorro y morral en las recompensas de E.6 [E] |
| Posible interacción con E.5B | Amuleto de ámbar frente a los tramos S2 de subvención: verificar [E] |
| Recetas incongruentes | `scholar_hat` consume `field_hat` y `feather_cap`; `museum_medallion` consume `amulet`; `polar_coat` consume capucha y morral: se fabrica a costa de objetos equipables |
| Ilustraciones ausentes | Ninguna en los 12 y en el Abrigo polar; las cuatro prendas usan imágenes raster (`img/equipo-ux01f/*.webp`, ≈ 270–280 px) sin variante 64/128 |

## Sustituciones experimentales de E.5B [E]

| Nodo | D.3 (diseño aprobado) | E.5B (experimento) |
|---|---|---|
| n_equip_1 | +8 % de unidades del botín ordinario (n_equip_1, Europa) | +6 % relativo de probabilidad manual con field_hat equipado |
| n_equip_2 | −8 % duración de viaje y excavación normales (Asia) | +8 % con binoculars |
| n_equip_3 | +1 tirada ordinaria adicional, tope 3 (Norteamérica) | +10 % con sturdy_pack |
| n_equip_4 | +10 % premio en libras de expediciones (África) | +12 % con scholar_hat |

E.5B probó bonos a objetos existentes porque «las cuatro prendas propuestas no existen». Este informe las vuelve a diseñar como objetos con función propia y propone que el nodo vuelva a **habilitar la receta**.
