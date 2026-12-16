# 08 · Matriz de efectos

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Cada efecto se expresa con un operador (`unlock`, `add`, `mul`, `set`), una clave de parámetro, un valor, un ámbito y un tope. Las claves son propuestas.

## 1. Efectos por nodo

| Id | Magnitud (parámetros) | Evento | Acumulación | Límite | Compl. |
|---|---|---|---|---|---|
| metodo_1 | {"op": "conservar", "param": "efecto histórico", "value": "Intervalo (s) 3"} | onPurchase | Sustitutiva (el intervalo más rápido com | Intervalo mínimo 0,5 s; cupo 100 por esp | 1 |
| capacitacion_1 | {"op": "conservar", "param": "efecto histórico", "value": "+8 % relativo a probabilidad automática (se acumula con ayudantes hasta +45 %)"} | onPurchase | Aditiva hasta +45 % relativo con capacit | Tope de ayudantes por etapa | 1 |
| novato | {"op": "conservar", "param": "efecto histórico", "value": "Añade 1 naturalista: +3 % relativo a encuentros automáticos por ayudante (máx. 10, bonifica | onPurchase | Aditiva hasta +45 % relativo con capacit | Tope de ayudantes por etapa | 1 |
| astillero | {"op": "conservar", "param": "efecto histórico", "value": "Desbloquea expediciones"} | onPurchase | Una vez | — | 1 |
| cuaderno_1 | {"op": "conservar", "param": "efecto histórico", "value": "+25% conocimiento por observación"} | onPurchase | Una vez | — | 1 |
| rutas_1 | {"op": "conservar", "param": "efecto histórico", "value": "Desbloquea nuevas rutas de expedición"} | onPurchase | Una vez | — | 1 |
| prismaticos_1 | {"op": "conservar", "param": "efecto histórico", "value": "+12 % relativo sobre probabilidad base manual (50 % → 56 %)"} | onPurchase | Aditiva hasta el tope | Tope 96 % | 1 |
| fondos_x1 | {"op": "conservar", "param": "efecto histórico", "value": "Habilita el aporte básico £100 → 70 conocimiento en Sociedad"} | onPurchase | Una vez | Tamaño de lote | 1 |
| metodo_2 | {"op": "conservar", "param": "efecto histórico", "value": "Intervalo (s) 2.5"} | onPurchase | Sustitutiva (el intervalo más rápido com | Intervalo mínimo 0,5 s; cupo 100 por esp | 1 |
| n_auxiliar_0 | {"op": "conservar", "param": "efecto histórico", "value": "Sube el tope de ayudantes de 2 a 4"} | onPurchase | Aditiva hasta +45 % relativo con capacit | Tope de ayudantes por etapa | 1 |
| asia_1 | {"op": "conservar", "param": "efecto histórico", "value": "Desbloquea el acceso a Asia; cada región exige un prestigio mínimo acumulado, sin consumirl | onPurchase | Una vez | Un permiso por continente | 1 |
| n_cart_as | {"op": "conservar", "param": "efecto histórico", "value": "Mejora opcional de ruta dirigida en 2 puntos porcentuales"} | onPurchase | Una vez | Un permiso por continente | 1,6 |
| censo_campo_1 | {"op": "conservar", "param": "efecto histórico", "value": "×2 avistamientos de la misma especie en búsquedas manuales."} | onPurchase | Sustitutiva por nivel | Cupo por especie y hora | 1 |
| n_equip_1 | {"op": "unlock", "param": "recipe.naturalist_vest", "value": true, "recipeLevel": 1} | onCraft | Una vez | Una prenda equipada en Torso | 1,2,6 |
| casco_1 | {"op": "conservar", "param": "efecto histórico", "value": "Reduce 15% el tiempo de viaje"} | onPurchase | Una vez | — | 1 |
| n_taller_1 | {"op": "add", "param": "workshop.saveUnit", "value": 1, "scope": "recetas con ≥3 ingredientes comunes distintos", "cap_per_craft": 1} | onCraft | No acumulable | 1 unidad por fabricación | 3,6 |
| masto_1 | {"op": "conservar", "param": "efecto histórico", "value": "Peso relativo de mamíferos: poco común ×1,12, raro ×1,30 y muy raro ×1,10."} | onPurchase | Una vez | — | 1 |
| gabinete_1 | {"op": "conservar", "param": "efecto histórico", "value": "Habilita muestras de especies elegibles: 2 % por encuentro manual y 0,5 % por automático"} | onPurchase | Una vez | — | 1 |
| n_museo_1 | {"op": "mul", "param": "museum.exhibitIncome", "value": 1.1, "scope": "conjuntos regionales completos"} | onMuseumIncomeTick | No acumulable | Un bono por conjunto | 2,6 |
| n_metodo_1 | {"op": "mul", "param": "notebook.cost", "value": 0.85, "scope": ["II", "III"], "currency": "money"} | onNotebookAction | Multiplicativo con la reducción uniforme | — | 1,6 |
| rutas_2 | {"op": "conservar", "param": "efecto histórico", "value": "Desbloquea rutas avanzadas"} | onPurchase | Una vez | — | 1 |
| prismaticos_2 | {"op": "conservar", "param": "efecto histórico", "value": "+24 % relativo acumulado (50 % → 62 %, sin equipo)"} | onPurchase | Aditiva hasta el tope | Tope 96 % | 1 |
| ornito_1 | {"op": "conservar", "param": "efecto histórico", "value": "Peso relativo de aves: poco común ×1,12, raro ×1,30 y muy raro ×1,10."} | onPurchase | Una vez | — | 1 |
| paleontologia_1 | {"op": "set", "param": "voyage.fossilExtra", "fragment": 0.06, "tooth": 0.005, "legacy": "efecto anterior hasta la primera visita a Norteamérica"} | onVoyageStart/onVoyageSettle | Una vez | — | 1,4,6 |
| grupos_1 | {"op": "conservar", "param": "efecto histórico", "value": "10 % de registrar una segunda especie por búsqueda manual."} | onPurchase | Sustitutiva por nivel | — | 1 |
| sociedad_1 | {"op": "conservar", "param": "efecto histórico", "value": "+25% libras al solicitar subvención"} | onPurchase | Una vez | Tamaño de lote | 1 |
| sociedad_2 | {"op": "conservar", "param": "efecto histórico", "value": "+50% libras al canjear notas de campo"} | onPurchase | Una vez | Tamaño de lote | 1 |
| metodo_3 | {"op": "conservar", "param": "efecto histórico", "value": "Intervalo (s) 1.5"} | onPurchase | Sustitutiva (el intervalo más rápido com | Intervalo mínimo 0,5 s; cupo 100 por esp | 1 |
| capacitacion_2 | {"op": "conservar", "param": "efecto histórico", "value": "+16 % relativo total por capacitación; comparte límite +45 % con ayudantes"} | onPurchase | Aditiva hasta +45 % relativo con capacit | Tope de ayudantes por etapa | 1 |
| n_auxiliar_1 | {"op": "conservar", "param": "efecto histórico", "value": "Sube el tope de ayudantes de 4 a 6"} | onPurchase | Aditiva hasta +45 % relativo con capacit | Tope de ayudantes por etapa | 1 |
| africa_1 | {"op": "conservar", "param": "efecto histórico", "value": "Investiga África; requiere conservar el Mapa de África. Preparación acumulativa fabricada ( | onPurchase | Una vez | Un permiso por continente | 1 |
| n_cart_af | {"op": "conservar", "param": "efecto histórico", "value": "Mejora opcional de ruta dirigida en 2 puntos porcentuales"} | onPurchase | Una vez | Un permiso por continente | 1,6 |
| n_caravana_1 | {"op": "mul", "param": "trade.routeCost", "value": 0.9, "scope": ["4h", "8h"]} | onTradeStart | No acumulable | — | 1,6 |
| n_equip_2 | {"op": "unlock", "param": "recipe.exploration_jacket", "value": true, "recipeLevel": 1} | onCraft | Una vez | Una prenda en Torso | 1,2,6 |
| etologia_1 | {"op": "conservar", "param": "efecto histórico", "value": "Detección del sexo por encuentro: manual 18 % → 24 %; automático 12 % → 15 %."} | onPurchase | Una vez | — | 1 |
| n_conducta_1 | {"op": "mul", "param": "notebook.feedingEvidenceProb", "value": 1.25, "scope": "búsqueda manual"} | onNotebookAction | No acumulable | Probabilidad ≤ 1 | 2,6 |
| n_herbario_1 | {"op": "add", "param": "voyage.botanicRolls", "value": 1, "scope": "modo botanica"} | onVoyageStart/onVoyageSettle | No acumulable | +1 | 1,6 |
| flota_1 | {"op": "conservar", "param": "efecto histórico", "value": "Permite una expedición adicional simultánea"} | onPurchase | Una vez | — | 1 |
| n_logistica_1 | {"op": "mul", "param": "voyage.cost", "value": 0.9, "scope": "modo normal"} | onVoyageStart/onVoyageSettle | No acumulable | — | 1,6 |
| economia_museo_1 | {"op": "conservar", "param": "efecto histórico", "value": "Aumenta en 15 % el ingreso periódico de exposiciones."} | onPurchase | Una vez | — | 1 |
| n_paleo_cons | {"op": "unlock", "param": "paleo.fieldReserve", "cap": 20, "convertOn": "primera excavación recogida"} | onReconstruction | No acumulable | Reserva ≤ 20 | 3,4,6 |
| grupos_2 | {"op": "conservar", "param": "efecto histórico", "value": "20 % de registrar una segunda especie por búsqueda manual."} | onPurchase | Sustitutiva por nivel | — | 1 |
| fondos_x10 | {"op": "conservar", "param": "efecto histórico", "value": "Permite aportes de £1.000 → 700 conocimiento en una operación"} | onPurchase | Una vez | Tamaño de lote | 1 |
| metodo_4 | {"op": "conservar", "param": "efecto histórico", "value": "Intervalo (s) 1"} | onPurchase | Sustitutiva (el intervalo más rápido com | Intervalo mínimo 0,5 s; cupo 100 por esp | 1 |
| n_auxiliar_2 | {"op": "conservar", "param": "efecto histórico", "value": "Sube el tope de ayudantes de 6 a 8"} | onPurchase | Aditiva hasta +45 % relativo con capacit | Tope de ayudantes por etapa | 1 |
| norteamerica_1 | {"op": "conservar", "param": "efecto histórico", "value": "Habilita Norteamérica; requiere mapa completo y navegación atlántica. Preparación acumulati | onPurchase | Una vez | Un permiso por continente | 1 |
| censo_campo_2 | {"op": "conservar", "param": "efecto histórico", "value": "×3 avistamientos de la misma especie en búsquedas manuales."} | onPurchase | Sustitutiva por nivel | Cupo por especie y hora | 1 |
| n_equip_3 | {"op": "unlock", "param": "recipe.waterproof_coat", "value": true, "recipeLevel": 1} | onCraft | Una vez | Una prenda en Torso | 1,2,6 |
| etologia_2 | {"op": "conservar", "param": "efecto histórico", "value": "Detección de sexo: manual 27 %, automático 16,5 %; variantes especiales 1 % → 1,5 %."} | onPurchase | Una vez | — | 1 |
| herpeto_1 | {"op": "conservar", "param": "efecto histórico", "value": "Peso relativo de reptiles y anfibios: poco común ×1,12, raro ×1,30 y muy raro ×1,10."} | onPurchase | Una vez | — | 1,6 |
| masto_2 | {"op": "conservar", "param": "efecto histórico", "value": "Peso relativo de mamíferos: poco común ×1,25, raro ×1,65 y muy raro ×1,45."} | onPurchase | Una vez | — | 1 |
| nuevo_mundo_1 | {"op": "conservar", "param": "efecto histórico", "value": "Permite viajes atlánticos, exige Cuadrante transatlántico."} | onPurchase | Una vez | — | 1 |
| n_turnos_1 | {"op": "mul", "param": "encounter.manualProb", "value": 1.15, "scope": "turno nocturno", "cap": 0.96} | onManualSearch | No acumulable | Probabilidad ≤ 0,96 | 1,6 |
| grupos_3 | {"op": "conservar", "param": "efecto histórico", "value": "25 % de dos especies y 5 % de tres especies por búsqueda manual."} | onPurchase | Sustitutiva por nivel | — | 1 |
| n_prosp_1 | {"op": "add", "param": "survey.materialRolls", "value": 1, "scope": ["regional", "geologica"]} | onSurveyStart/onSurveySettle | No acumulable | +1 | 1,6 |
| n_prosp_2 | {"op": "mul", "param": "survey.duration", "value": 0.85, "scope": ["geologica", "especializada"], "floor_total_factor": 0.6} | onSurveyStart/onSurveySettle | Multiplicativo con el nivel de instalaci | Factor total ≥ 0,6 | 1,6 |
| relictos_1 | {"op": "conservar", "param": "efecto histórico", "value": "Permite dos prospecciones simultáneas y un indicio adicional al recogerlas. Al investigar,  | onPurchase | Una vez | — | 1 |
| relictos_2 | {"op": "conservar", "param": "efecto histórico", "value": "Duplica la probabilidad de hallar indicios en Campo. Al investigar, registra un indicio si  | onPurchase | Una vez | — | 1 |
| fondos_x100 | {"op": "conservar", "param": "efecto histórico", "value": "Permite aportes de £10.000 → 7.000 conocimiento en una operación"} | onPurchase | Una vez | Tamaño de lote | 1 |
| grupos_auto_1 | {"op": "conservar", "param": "efecto histórico", "value": "Permite grupos automáticos: 12 % de dos especies y 2 % de tres (si hay suficientes)."} | onPurchase | Sustitutiva (el intervalo más rápido com | Intervalo mínimo 0,5 s; cupo 100 por esp | 1 |
| metodo_5 | {"op": "conservar", "param": "efecto histórico", "value": "Intervalo (s) 0.75"} | onPurchase | Sustitutiva (el intervalo más rápido com | Intervalo mínimo 0,5 s; cupo 100 por esp | 1 |
| n_auxiliar_3 | {"op": "conservar", "param": "efecto histórico", "value": "Tope de ayudantes de 8 a 10"} | onPurchase | Aditiva hasta +45 % relativo con capacit | Tope de ayudantes por etapa | 1 |
| n_cart_sa | {"op": "conservar", "param": "efecto histórico", "value": "Mejora opcional de ruta dirigida en 2 puntos porcentuales"} | onPurchase | Una vez | Un permiso por continente | 1,6 |
| sudamerica_1 | {"op": "conservar", "param": "efecto histórico", "value": "Extiende la cartografía del Nuevo Mundo hacia el sur. Cada región exige prestigio acumulado | onPurchase | Una vez | Un permiso por continente | 1 |
| n_equip_4 | {"op": "unlock", "param": "recipe.advanced_expedition_coat", "value": true, "recipeLevel": 1} | onCraft | Una vez | Una prenda en Torso | 1,2,6 |
| n_series_1 | {"op": "mul", "param": "knowledge.perSighting", "value": 1.25, "scope": "especies con monografía publicada"} | onSighting | No acumulable | Respeta el cupo de 100 por especie y hor | 2,6 |
| excavaciones_1 | {"op": "conservar", "param": "efecto histórico", "value": "Permite 2 yacimientos simultáneos y añade 1 fragmento fósil garantizado en cada excavación. | onPurchase | Una vez | — | 1 |
| n_montaje_na | {"op": "mul", "param": "paleo.fragmentCost", "value": 0.85, "scope": "ingrediente fossil_fragment"} | onReconstruction | No acumulable | Mínimo 1 por pieza | 2,6 |
| paleontologia_2 | {"op": "conservar", "param": "efecto histórico", "value": "Por viaje, tirada extra: 38 % fragmento, 8 % diente o 1,2 % cráneo."} | onPurchase | Una vez | — | 1 |
| preparacion_fosiles_1 | {"op": "conservar", "param": "efecto histórico", "value": "Añade 10 puntos porcentuales a huellas fosilizadas y 5 puntos a garras fósiles en excavacio | onPurchase | Una vez | — | 1 |
| censo_auto_1 | {"op": "conservar", "param": "efecto histórico", "value": "Autoriza censos automáticos ×2, con límite por especie y hora."} | onPurchase | Sustitutiva (el intervalo más rápido com | Intervalo mínimo 0,5 s; cupo 100 por esp | 1 |
| metodo_6 | {"op": "conservar", "param": "efecto histórico", "value": "Intervalo (s) 0.5"} | onPurchase | Sustitutiva (el intervalo más rápido com | Intervalo mínimo 0,5 s; cupo 100 por esp | 1 |
| n_cart_oc | {"op": "conservar", "param": "efecto histórico", "value": "Mejora opcional de ruta dirigida en 2 puntos porcentuales"} | onPurchase | Una vez | Un permiso por continente | 1,6 |
| oceania_1 | {"op": "conservar", "param": "efecto histórico", "value": "Rutas del Pacífico; prestigio acumulado, sin consumirlo. Preparación acumulativa fabricada  | onPurchase | Una vez | Un permiso por continente | 1 |
| herpeto_2 | {"op": "conservar", "param": "efecto histórico", "value": "Peso relativo de reptiles y anfibios: poco común ×1,25, raro ×1,65 y muy raro ×1,45."} | onPurchase | Una vez | — | 1 |
| ornito_2 | {"op": "conservar", "param": "efecto histórico", "value": "Peso relativo de aves: poco común ×1,25, raro ×1,65 y muy raro ×1,45."} | onPurchase | Una vez | — | 1 |
| paleontologia_3 | {"op": "conservar", "param": "efecto histórico", "value": "Por viaje, tirada extra: 52 % fragmento, 12 % diente o 2,5 % cráneo."} | onPurchase | Una vez | — | 1 |
| n_prosp_3 | {"op": "mul", "param": "survey.familyWeight", "value": 2.0, "scope": "primera tirada de especializada", "requires": "elección de familia"} | onSurveyStart/onSurveySettle | No acumulable | Una familia por operación | 2,5,6 |
| n_cart_po | {"op": "conservar", "param": "efecto histórico", "value": "Mejora opcional de ruta dirigida en 2 puntos porcentuales"} | onPurchase | Una vez | Un permiso por continente | 1,6 |
| n_exp_oc | {"op": "mul", "param": "voyage.cost", "value": 0.8, "scope": ["nocturna", "largo_recorrido"], "dependsOn": "BAL-01E.6"} | onVoyageStart/onVoyageSettle | No acumulable | — | 1,3,6 |
| n_isla_1 | {"op": "add", "param": "voyage.materialRolls", "value": 1, "scope": ["pacific"]} | onVoyageStart/onVoyageSettle | No acumulable | +1 | 1,6 |
| polos_1 | {"op": "conservar", "param": "efecto histórico", "value": "Ártico y Antártida: sectores separados. Requiere las cinco preparaciones fabricadas, sin co | onPurchase | Una vez | — | 1 |
| ictio_1 | {"op": "conservar", "param": "efecto histórico", "value": "Peso relativo de peces: poco común ×1,12, raro ×1,30 y muy raro ×1,10."} | onPurchase | Una vez | — | 1,6 |
| n_polo_equip | {"op": "mul", "param": "voyage.duration", "value": 0.85, "scope": ["polar", "antarctic"]} | onVoyageStart/onVoyageSettle | No acumulable | — | 1,6 |
| n_hielo_1 | {"op": "mul", "param": "voyage.cost", "value": 0.85, "scope": ["polar", "antarctic"]} | onVoyageStart/onVoyageSettle | No acumulable | — | 1,6 |
| mares_superficiales_1 | {"op": "conservar", "param": "efecto histórico", "value": "Doce sectores de superficie; requiere las cinco preparaciones acreditadas. Se reutiliza el  | onPurchase | Una vez | — | 1 |
| ictio_2 | {"op": "conservar", "param": "efecto histórico", "value": "Peso relativo de peces: poco común ×1,25, raro ×1,65 y muy raro ×1,45."} | onPurchase | Una vez | — | 1,6 |
| exploracion_profunda_1 | {"op": "conservar", "param": "efecto histórico", "value": "Red vertical, cabo graduado y examen de muestras; no observación directa desde cubierta. Re | onPurchase | Una vez | — | 1 |
| n_ocean_1 | {"op": "add", "param": "voyage.sampleRolls", "value": 1, "scope": "modo oceanografica, superficie"} | onVoyageStart/onVoyageSettle | No acumulable | +1 | 1,6 |
| fondos_x1000 | {"op": "conservar", "param": "efecto histórico", "value": "Permite aportes de £100.000 → 70.000 conocimiento en una operación"} | onPurchase | Una vez | Tamaño de lote | 1 |
| exploracion_abisal_1 | {"op": "conservar", "param": "efecto histórico", "value": "Planicie abisal y sectores hadales separados. Reutiliza el equipo de sondeo. Las reconstruc | onPurchase | Una vez | — | 1 |
| n_dragado_1 | {"op": "mul", "param": "deep.duration", "value": 0.8, "scope": "sondeo profundo"} | onDeepStart/onDeepSettle | No acumulable | — | 1,6 |
| n_hadal_1 | {"op": "add", "param": "deep.hadalSampleRolls", "value": 1, "scope": "sondeo hadal"} | onDeepStart/onDeepSettle | No acumulable | +1 | 1,6 |
| n_registro | {"op": "add", "param": "prestige.once", "value": 2, "oncePerSave": true} | onPurchase | Una vez | +2 una vez | 1,6 |


Complejidad: 1 reutiliza parámetro; 2 amplía función; 3 función nueva; 4 persistencia; 5 interfaz; 6 pruebas.

## 2. Predicados y eventos

Eventos de referencia: `onCraft`, `onVoyageStart/Settle`, `onSurveyStart/Settle`, `onReconstruction`, `onMuseumIncomeTick`, `onTradeStart`, `onManualSearch`, `onSighting`, `onNotebookAction`, `onDeepStart/Settle`, `onPurchase`. El predicado de cada efecto es su campo «operaciones afectadas».

## 3. Automatización: interacciones (Bloque F)

Se conserva la dirección aprobada: ayudantes distribuidos, seis intervalos (3; 2,5; 1,5; 1; 0,75 y 0,5 s), cupo inicial de 100 por especie y hora y 8 h sin conexión. No se añade ningún multiplicador nuevo de gran magnitud.

| Intervalo | Intentos por hora y ranura [A] | Encuentros por hora con probabilidad 0,551 [A] | Especies elegibles para no saturar el cupo [A] | Nodo |
|---|---|---|---|---|
| 5 s (inicial) | 720 | 396 | 4 | — |
| 3 s | 1.200 | 661 | 7 | metodo_1 |
| 2,5 s | 1.440 | 793 | 8 | metodo_2 |
| 1,5 s | 2.400 | 1.322 | 14 | metodo_3 |
| 1 s | 3.600 | 1.983 | 20 | metodo_4 |
| 0,75 s | 4.800 | 2.644 | 27 | metodo_5 |
| 0,5 s | 7.200 | 3.967 | 40 | metodo_6 |


La probabilidad 0,551 es el máximo con diez ayudantes y Capacitación II (base 0,38 × 1,45) [C: B.3]. Interacciones relevantes:

- **El cupo de 100 por especie y hora es el verdadero límite.** Por contexto (hábitat, turno y estación) hay una mediana de **3 especies elegibles** (p25 = 1, p75 = 6, p95 = 13, máximo 47; 9.611 combinaciones) [C: cálculo propio sobre el catálogo]. Con 3 especies el techo es de 300 avistamientos por hora; con 5 s y la probabilidad máxima ya se producen ≈ 397 encuentros por hora. Para no saturar el cupo hacen falta tantas especies elegibles como indica la cuarta columna: con 13 especies (p95) quedan sin saturar solo los intervalos de 2,5 s o más lentos, y los de 1 s a 0,5 s exigen 20–40 especies [A; hipótesis a verificar: el cupo podría aplicarse por especie y hora en todo el juego y no por ranura ni contexto].
- **Capacitación y ayudantes** comparten el tope de +45 % relativo: `capacitacion_2` y los ayudantes adicionales dejan de aportar al llegar a él (diez ayudantes dan +30 %; Capacitación I y II, +8 y +16 %).
- **Grupos y censos** multiplican el número de especies o de avistamientos por búsqueda pero **respetan el cupo**; con el cupo ocupado tienen valor casi nulo.
- **Equipamiento**: Amuleto (+8 %) y Capucha (+5 %) suben la probabilidad dentro del tope de 96 %; el Chaleco (+8 % unidades) se excluye de las búsquedas automáticas.
- **Conocimiento**: 3 por encuentro automático y 1,5 sin encuentro; 99,7 % de los avistamientos fueron automáticos y el 98 % del conocimiento procedió de tiempo sin conexión [C: B.3].

**Consecuencia para el diseño:** la diferencia entre los intervalos de las etapas avanzadas puede ser menor en la práctica que en la tabla; es una hipótesis para Codex (H-D3-02). Los tramos de ayudantes por etapa (tope 2 → 4 → 6 → 8 → 10) y los intervalos no se solapan en su efecto sobre el cupo.
