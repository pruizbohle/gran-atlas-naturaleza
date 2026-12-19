> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# 05 · Esquema de migración y recuperación

## Principios
- **Aditiva:** una sola clave nueva de nivel superior `state.bal02` (nunca dentro de `state.museum`, que otros módulos reconstruyen — CF-01). `load()` y `restoreGame()` ya propagan claves desconocidas (`{...base,...saved}` y `{...initialState(),...imported}`) [C]; se añade `normalizeBal02(state)` en ambos (CF-11).
- **Sin renombrar ni borrar** ids ni claves existentes. **Idempotente:** `bal02.schema` y `bal02.applied`.
- **No se tocan partidas reales:** todas las pruebas usan fixtures sintéticos o respaldos de prueba.
- La clave `gmTest` **no se usa** (aislamiento GM: `acceptsSaveChannel`, app.js L3 y save-manager.js L8) [C].

## Estructura propuesta
```
state.bal02 = { schema:1, applied:{}, log:[], retro:{}, paleo:{nivel:{},serie:{},replicas:{}},
               museo:{pagados:{},maestria:{},donado:{},salas:{},destacada:null},
               prestigioPiso:0, modoRetro:'inmediato' }
```
(Valores definitivos de `museo` dependen de [E10]; los nombres son orientativos y no deben coincidir con los de `state.museum.e9` del experimento.)

## Elementos a migrar
| Id | Elemento | Origen | Destino | Regla | Retroactivo | Idempotencia | Reversión |
|---|---|---|---|---|---|---|---|
| MG-01 | Investigaciones compradas | state.purchases{id:true}, state.upgrades{} | Sin cambio de claves; nodos nuevos quedan sin comprar | No se renombra ni elimina ningún id; precios nuevos no reembolsan ni cobran | Ninguno | Reaplicar no cambia purchases | Restaurar copia previa |
| MG-02 | Reconstrucciones paleontológicas existentes | Montajes en inventario/museo (ubicación por confirmar en BAL-02.0 [H]) | bal02.paleo.nivel[id]=1 (I) | Las existentes quedan en nivel I; AT26 solo se ofrece al subir de nivel; no se consume nada ya montado | Ninguno; PD I = 0 pp (E.7) | Si nivel[id] existe no se toca | Restaurar copia previa |
| MG-03 | Niveles de desarrollo nuevos | — | bal02.paleo{nivel,serie,replicas} | Valores por defecto; el bono de desarrollo ≤4,5 pp se calcula, no se guarda | Ninguno | Crear solo claves ausentes | Eliminar bal02.paleo (aditivo) |
| MG-04 | Colecciones descubiertas y expuestas | state.museum.collections/displays/exhibits + registro MEC01 (431 ids) | bal02.museo.pagados{id:true} | K del primer hallazgo se paga una vez por id con escala 0,5 (moderada) a lo ya descubierto; 11 familias a ¼ de la suma de sellos | Sí, una vez: mediana 2.881 K (casual: considerar escalonado [E10-02]) | Registro por id en bal02.retro; reaplicar no repaga | Restaurar copia previa (devuelve el K) |
| MG-05 | Equipamiento fabricado | state.craftedItems, state.inventory (4 prendas), state.equipment.torso | Sin cambio de claves | No hay cobros ni devoluciones; el efecto S5 aplica a reservas nuevas | Ninguno | — | Restaurar copia previa |
| MG-06 | Actividades y colas en curso | state.voyages[], museum.excavations, museum.relictSurveys, prospecciones, comercio, autoPending | Se añade reglas:0 implícito (ausente = legado) | Lo reservado antes conserva fórmula y hora de fin; reglas nuevas solo en reservas nuevas; liquidación offline usa las reglas del propio trabajo | Ninguno | Un trabajo con reglas ya estampadas no se reestampa | Restaurar copia previa; trabajos legado no se alteran |
| MG-07 | Recompensas retroactivas | — | bal02.retro{id:{at,valor}} | Una entrada por id de recompensa; modo inmediato o escalonado (ventanas de 1/n por sesión) [E10-02] | Sí, controlado | Clave primaria = id: segunda ejecución no hace nada | Restaurar copia; retro no se deshace sola |
| MG-08 | Artefactos científicos | state.inventory (20 ids), displays | Sin cambio de claves | Si un artefacto estuviera a la vez expuesto y en uso (excluyentes) se conserva el instrumento en uso y se retira de la exposición, se registra en bal02.log | Ninguno | Estado ya excluyente no se toca | Restaurar copia previa |
| MG-09 | Indicadores de prestigio y récords | state.prestige (número), records MEC07 (por confirmar) | bal02.prestigioPiso=max(actual) | El prestigio nunca baja; fuentes nuevas suman hacia adelante; no hay P retroactivo en moderada | Ninguno | max() es idempotente | Restaurar copia previa |


## Procedimiento y recuperación
| Paso | Acción | Detalle |
|---|---|---|
| 1 | Detectar versión | Si state.bal02?.schema>=N no hacer nada (idempotente). |
| 2 | Copia previa | Antes de migrar guardar la cadena original en localStorage con clave gran_atlas_backup_pre_bal02_v1 (mismo patrón que gran_atlas_backup_pre_import_v301 de save-manager.js) y ofrecer exportación en formato el-gran-atlas-save. |
| 3 | Migrar en memoria | Aplicar pasos MG-xx en una copia profunda; validar invariantes (dinero, K, prestigio, compras no disminuyen salvo gasto declarado). |
| 4 | Confirmar | Persistir con persist({verify:true}) y comprobar con verifySavedGame; si falla, no reemplazar la partida. |
| 5 | Registro | Anotar en bal02.applied{paso:{at,desde}} y bal02.log (máx. 50 entradas). |
| 6 | Reversión | Restaurar la cadena de la copia previa a gran_atlas_v05 (restoreSelected de save-manager.js ya revierte si la restauración falla). Las compilaciones anteriores ignoran claves desconocidas, por lo que bal02 no rompe una vuelta atrás de versión. |


## Fixtures de prueba (no reales)
- Partida nueva (sin respaldo)
- Partida V5.5.1 pública
- Partida V5.7.0 beta casual
- Partida V5.7.0 regular con paleontología
- Partida V5.7.0 intensiva
- Partida con reservas en curso y offline de 8 h
- Partida con coleccionables y gabinetes
- Respaldo GM (clave gmTest) — debe rechazarse en la build pública

## Condiciones de aceptación
1. migrar(migrar(x)) == migrar(x) para todos los fixtures.
2. Dinero, conocimiento, prestigio, compras, inventario y colecciones no disminuyen salvo por el pago declarado.
3. Una restauración desde la copia previa devuelve exactamente la cadena original.
4. Un trabajo en curso liquida con las reglas con que se reservó (MG-06).
5. El respaldo GM se rechaza en la build pública.
