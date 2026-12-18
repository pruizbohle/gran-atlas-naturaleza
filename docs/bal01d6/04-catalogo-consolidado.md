# 04 · Catálogo consolidado

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.

17 registros: 12 equipables históricos, 4 prendas propuestas y el Abrigo polar (objeto clave). Datos completos en `23-csv/catalogo.csv`.

| Id | Nombre | Origen | Ranura | Espec. | Rareza | Receta | Efecto |
|---|---|---|---|---|---|---|---|
| binoculars | Prismáticos de viaje | histórico [C] | Instrumento | D1 | Común | Lente pulida ×2, Fragmento de mapa ×1 | manualEncounterBonus(): +0,12 al multiplicador (se suma a prism×0,12) |
| field_telescope | Catalejo de precisión | histórico [C] | Instrumento | D1 | Poco común | Prismáticos de viaje ×1, Lente pulida ×2, Pieza de latón antiguo ×2, Fragmento de pergamino ×2 | manualEncounterBonus(): +0,24 (sustituye a prismáticos) |
| brass_compass | Brújula de latón | histórico [C] | Instrumento | D2 | Común | Moneda antigua ×1, Fragmento de mapa ×1 | voyageKnowledgeReward(): +round(notas×0,04) |
| sturdy_pack | Morral reforzado | histórico [C] | Instrumento | D2 | Común | Muestra de huellas ×2, Escama de cola de castor ×1 | rollLoot(): +0,03 a la probabilidad de botín (0,35→0,38) |
| field_hat | Sombrero de naturalista | histórico [C] | Cabeza | D4 | Común | Flor prensada ×2, Fragmento de pergamino ×2 | knowledgeBonus(): +0,10 |
| scholar_hat | Sombrero académico | histórico [C] | Cabeza | D4 | Poco común | Sombrero de naturalista ×1, Gorro emplumado ×1, Tintero antiguo ×1, Flor prensada ×3 | knowledgeBonus(): +0,20 (sustituye a field_hat) |
| feather_cap | Gorro emplumado | histórico [C] | Cabeza | D2 | Común | Pluma de búho ×2, Flor prensada ×1 | rollLoot(): +0,06 a la probabilidad de botín |
| rain_hood | Capucha impermeable | histórico [C] | Cabeza | D1 | Común | Flor prensada ×1, Muestra de huellas ×1 | helperBonus(): +0,05 |
| amulet | Colgante del explorador | histórico [C] | Colgante | D1 | Común | Moneda antigua ×1, Bigote de nutria ×1 | helperBonus(): +0,08 |
| amber_charm | Amuleto de ámbar | histórico [C] | Colgante | D4 | Común | Flor prensada ×1, Colmillo de lobo ×1 | requestGrant(): +0,05 sobre la subvención base |
| shell_necklace | Collar de conchas | histórico [C] | Colgante | D2 | Común | Moneda antigua ×1, Fragmento fósil ×1 | voyageMoneyReward(): +5 % del premio en libras |
| museum_medallion | Medallón de ámbar | histórico [C] | Colgante | D5 | Muy rara | Colgante del explorador ×1, Ámbar fósil ×1, Perla fluvial ×1, Pieza de latón antiguo ×1 | museumRate(): +0,10 dentro del multiplicador del Museo |
| naturalist_vest | Chaleco de campo | marcador en el motor; diseño propuesto [H] | Torso | D1 | Común | Flor prensada ×4, Fragmento de pergamino ×3, Piedra de río pulida ×2, Pluma de garza ×1 | Ninguno: sin receta ni efecto |
| exploration_jacket | Chaqueta de expedición | marcador en el motor; diseño propuesto [H] | Torso | D2 | Poco común | Madera tallada ×3, Fragmento de pergamino ×3, Muestra de huellas ×3, Engranaje de latón ×1 | Ninguno: sin receta ni efecto |
| advanced_expedition_coat | Casaca de investigador | marcador en el motor; diseño propuesto [H] | Torso | D4 | Poco común | Carta estelar ×1, Espejo pulido ×1, Tintero antiguo ×1, Fragmento de pergamino ×3, Flor prensada ×2 | Ninguno: sin receta ni efecto |
| waterproof_coat | Abrigo de explorador | marcador en el motor; diseño propuesto [H] | Torso | D3 | Poco común | Madera tallada ×3, Fragmento de pergamino ×3, Muestra de huellas ×3, Fragmento fósil ×6, Engranaje de latón ×1, Lente pulida ×1 | Ninguno: sin receta ni efecto |
| polar_coat | Abrigo de expedición polar | histórico [C] | Objeto clave (no equipable) | — | Poco común | Capucha impermeable ×1, Morral reforzado ×1, Madera tallada ×3, Fragmento de pergamino ×2 | Preparación exigida por polos_1 (no se consume al investigar) |

**Rareza** [H]: según la tirada limitante de botín: < 100 Común, < 200 Poco común, ≥ 200 Rara; con ámbar fósil, Muy rara (solo el Medallón). Los objetos históricos no tienen rareza en el motor.
