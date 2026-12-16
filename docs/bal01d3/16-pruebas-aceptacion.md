# 16 · Pruebas de aceptación

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Pruebas globales. Cada nodo tiene además su «prueba necesaria» y su «indicador de balance» en [CSV](catalogo-finalista.csv) y [JSON](catalogo-finalista.json).

| Id | Ámbito | Criterio |
|---|---|---|
| AT-01 | Ids históricos | Los 57 ids existen y su coste no cambia |
| AT-02 | Catálogo | Hay 94 nodos; ninguno es solo informativo |
| AT-03 | Grafo | Sin ciclos; sin dependencias de etapa posterior |
| AT-04 | Cadena obligatoria | Los 14 nodos de acceso solo dependen de históricos; el viaje hasta las fosas es posible con las compras de la cadena |
| AT-05 | Primera visita | Comprar un nodo sin haber visitado su etapa no habilita su función |
| AT-06 | Persistencia | Un desbloqueo se conserva al volver a regiones anteriores y tras recargar |
| AT-07 | Cupo | El cupo de 100 por especie y hora no cambia con ningún nodo |
| AT-08 | Intervalos | Los seis intervalos coinciden con la tabla; el inicial sigue en 5 s |
| AT-09 | Relictos | Ningún nodo altera pistas, tasas ni la aparición de relictos |
| AT-10 | Probabilidades | Ningún nodo cambia una probabilidad efectiva fuera de las listadas en la matriz de efectos |
| AT-11 | Fragmentos | Ningún efecto de tirada o unidad actúa sobre fragmentos de mapa |
| AT-12 | Paleontología | Sin visita a Norteamérica no hay Excavaciones; `paleontologia_1` rinde 6 % y 0,5 % en perfiles nuevos y el efecto previo en perfiles antiguos hasta la visita |
| AT-13 | Reserva de campo | La reserva no supera 20 y se convierte 1:1 en la primera excavación recogida |
| AT-14 | Chaleco | Solo botín ordinario de actividades manuales |
| AT-15 | Chaqueta | Solo duración en modo normal |
| AT-16 | Impermeable | Solo el premio en libras de expediciones; no el coste |
| AT-17 | Abrigo avanzado | Una tirada ordinaria; tope de 3 con la modalidad ampliada; no actúa en lo excluido |
| AT-18 | Taller | La receta de 3 ingredientes comunes gasta una unidad menos; las de 2 no cambian |
| AT-19 | Prospecciones | Duración total no menor de 0,6 × base |
| AT-20 | Costes | Cada nodo se compra al coste indicado y una sola vez |


## Pruebas por nodo

| Id | Prueba necesaria | Indicador de balance |
|---|---|---|
| n_equip_1 | La receta no aparece sin la compra; con ella es fabricable con ingredientes de Europa; la prenda es equipable | Fabricaciones del chaleco por jugador |
| n_taller_1 | Una receta de 3 ingredientes consume una unidad menos del mayor; una de 2 no cambia | Materiales ahorrados por fabricación |
| n_museo_1 | VERIFICAR antes contra `museumCurationBonus` y `exhibitIncome`: si ya existe un bono equivalente, retirar el nodo | Ingreso del Museo por hora |
| n_metodo_1 | Etapa II cuesta £42,50; III £85 (con costes actuales de £50 y £100) | £ por monografía |
| paleontologia_1 | Con un perfil previo, el efecto anterior persiste hasta la primera visita a Norteamérica; con perfil nuevo, tasas 6 % / 0,5 % | Utilidad del beneficio |
| n_caravana_1 | Coste de ruta 4 h y 8 h = 0,9 × base; 12 h y 24 h sin cambio | Beneficio neto de la Caravana por hora |
| n_equip_2 | Receta presente tras la compra y la visita a Asia | Uso de la prenda por perfil |
| n_conducta_1 | La probabilidad sube un 25 % relativo; el parámetro actual debe leerse del motor antes de fijarlo | Observaciones de alimentación por hora |
| n_herbario_1 | Una tirada más solo en botánica | Materiales vegetales por expedición |
| n_logistica_1 | Coste de Norte 90 → 81; premio igual | Beneficio neto de expedición |
| n_paleo_cons | La reserva no supera 20; no se puede excavar antes de la visita; migración conserva fragmentos existentes | Fragmentos conservados por jugador |
| n_equip_3 | Receta presente tras la compra y la visita a África | Premio de expedición por prenda |
| herpeto_1 | El efecto se aplica una vez y respeta los límites | Utilidad del beneficio |
| n_turnos_1 | La probabilidad nocturna sube un 15 % relativo; los relictos no cambian | Encuentros nocturnos por sesión |
| n_prosp_1 | Las dos prospecciones dan una tirada más; las pistas de relicto no cambian | Materiales por prospección |
| n_prosp_2 | Duración geológica 2.400 s → 2.040 s sin nivel; con L4 (0,8) → 1.632 s | Prospecciones por día |
| n_equip_4 | Receta presente tras la compra y la visita a Norteamérica | Tiradas adicionales por expedición |
| n_series_1 | Conocimiento por avistamiento de especie publicada ×1,25; cupo horario sin cambio | Conocimiento por hora |
| n_montaje_na | Una reconstrucción de 20 fragmentos pide 17; cráneos sin cambio. No habilita reconstrucciones antes de Norteamérica | Excavaciones por reconstrucción |
| n_prosp_3 | Con familia elegida, la primera tirada favorece la familia con peso 2; sin elegir, sin efecto | Familias completadas por prospección |
| n_exp_oc | Sin E.6 no tiene efecto: no se compra antes de que existan las modalidades | Beneficio neto de la modalidad nocturna |
| n_isla_1 | Una tirada más solo en `pacific`; los fragmentos de mapa no cambian | Materiales por expedición del Pacífico |
| ictio_1 | El efecto se aplica una vez y respeta los límites | Utilidad del beneficio |
| n_polo_equip | Duración polar 960 s → 816 s; el Abrigo sigue exigido | Expediciones polares por sesión |
| n_hielo_1 | Coste polar −15 %; sin efecto en otras rutas | Beneficio neto de expedición polar |
| ictio_2 | El efecto se aplica una vez y respeta los límites | Utilidad del beneficio |
| n_ocean_1 | Una tirada más en superficie; ninguna en profundidad | Muestras por expedición |
| n_dragado_1 | Duración −20 %; sin efecto en hadal | Sondeos por día |
| n_hadal_1 | Una tirada más solo en hadal | Muestras hadales por sondeo |
| n_registro | Una sola concesión de prestigio, también tras recarga | Prestigio por fuente |


