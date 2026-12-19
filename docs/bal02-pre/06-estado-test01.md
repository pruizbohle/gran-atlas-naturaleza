> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# 06 · Estado de TEST-01

**Aclaración:** en `ROADMAP.md` TEST-01 es la «revisión personal del propietario y correcciones (incluye la prueba física con lector de pantalla)». Ninguna prueba automática puede cerrarla; aquí se clasifican las pruebas previstas que ya cubren MEC-09 y UX-01/UX-02.

Resumen: Comprobada 11, Parcialmente comprobada 5, Pendiente de ejecución 4, Obsoleta y sustituida 2.

| Id | Prueba | Estado | Evidencia | ¿Bloquea integración? | Nota |
|---|---|---|---|---|---|
| T01-01 | Suite automática completa (1.408 pruebas) | Comprobada | UX-02F: 1.408/1.408 en f999f694; la punta solo añade docs | No |  |
| T01-02 | release:verify (302 casos) y manifiesto PWA | Comprobada | UX-02F 302/302; BAL-02-PRE: 9.168/9.168 archivos íntegros | No | Repetir tras cada bloque |
| T01-03 | Integridad de 1.000 especies/125 regiones, grafo de progresión | Comprobada | MEC-09D matriz final | No |  |
| T01-04 | Guardado, transacciones y fallo de escritura | Comprobada | MEC-09D | No |  |
| T01-05 | Actividades y offline 8 h/72 h | Comprobada | MEC-09D | No | Base de referencia para colas |
| T01-06 | 8 recorridos transversales entre sistemas | Comprobada | MEC-09D | No |  |
| T01-07 | Actualización PWA desde V5.6.9 y offline es/en | Comprobada | MEC-09E VALIDACION.md | No |  |
| T01-08 | 431 piezas × 4 variantes, 30 etapas, 2.077 WebP | Comprobada | MEC-09E | No |  |
| T01-09 | Rendimiento: 500 búsquedas GM 2,887 s (390×844) / 2,595 s (1280×800), 0 errores | Comprobada | MEC-09E | No | Medido en navegador emulado |
| T01-10 | Capturas en 5 viewports (320×568 a 1366×900) sin desbordamiento; arranque 1,78–3,09 s | Comprobada | UX-02F | No | Automática; no sustituye la revisión humana |
| T01-11 | Complemento Chromium 26/26 | Comprobada | MEC-09E | No |  |
| T01-12 | Migración de respaldos (21 archivos) | Parcialmente comprobada | MEC-09D; falta el respaldo original V4.x | No | Para BAL-02 se usan fixtures V5.x; V4.x queda declarado |
| T01-13 | Navegación contextual (coleccionable→colección→gabinete, récord→especie, evidencia→receta) | Parcialmente comprobada | MEC-09C/D: 4 enlaces hechos | No | Resto de enlaces diferido |
| T01-14 | Foco, teclado e interfaz | Parcialmente comprobada | MEC-09D; la numeración «1–26» original no se encontró | No | Sustituida por pruebas automáticas actuales |
| T01-15 | Compilación Android y permisos del manifiesto fusionado | Parcialmente comprobada | Documentación MEC-09D/E; android-native igual en toda la familia | No | Teléfono físico pendiente |
| T01-16 | APK GM V5.7.1 (firmado) y plan V5.7.2 | Parcialmente comprobada | ROADMAP/UX-01G/UX-02F | No | Recorrido físico pendiente |
| T01-17 | Lector de pantalla físico (TalkBack/VoiceOver) | Pendiente de ejecución | No hay dispositivo; «queda pendiente (TEST-01)» | No para BAL-02; sí para versión pública | Requiere al propietario |
| T01-18 | Recorrido físico del propietario en Android | Pendiente de ejecución | UX-01G / UX-02F | No para BAL-02; sí para aprobar la versión GM | Requiere al propietario |
| T01-19 | Revisión personal del propietario y correcciones | Pendiente de ejecución | ROADMAP: «Tras MEC-09E»; solo el propietario puede cerrarla | No (se solapa con la preview de BAL-02) | No puede darse por completada con pruebas automáticas |
| T01-20 | Iconos pendientes y marco apaisado de teléfono | Pendiente de ejecución | MEC-09C | No | Cosmético/opcional |
| T01-21 | Línea base INT-01 de 1.388 pruebas | Obsoleta y sustituida | Sustituida por 1.393 (MEC-09E) y 1.408 (UX-02F) | No | Justificada: el conjunto creció |
| T01-22 | Especificación numerada «1–26» de interfaz | Obsoleta y sustituida | No se encontró el original; cubierta por pruebas de interfaz y capturas vigentes | No | Justificada: sin fuente recuperable |


## Lista reducida de pruebas **bloqueantes** para integrar
| Id | Prueba | Criterio |
|---|---|---|
| BL-01 | Línea base verde en la rama bal02 antes del primer cambio | 1.408 pruebas + release:verify 302/302 sobre 6af842b4 (ya existe evidencia; repetir solo si el árbol cambia) |
| BL-02 | Arnés de migración idempotente | Migrar dos veces == migrar una; fixtures sin pérdida de dinero/K/prestigio/compras |
| BL-03 | Aislamiento del canal GM | La build pública rechaza partidas con gmTest; la GM no las mezcla |
| BL-04 | Manifiesto y caché regenerados | build-naturalist-release.cjs + release:verify tras cada bloque |
| BL-05 | Offline 8 h sin regresión | Pruebas MEC-09D de liquidación con reservas legado |
| BL-06 | Importación/restauración | restoreGame conserva bal02 y la copia previa revierte |
| BL-07 | Un solo cobro por reserva | Reservar→cerrar→reabrir no cobra dos veces ni deja reglas a medias |
| BL-08 | Efectos no duplicados | Precio mostrado == precio cobrado; K pagado por un solo pagador |


## Validaciones jugables **posteriores**
| Id | Validación | Origen | Cuándo |
|---|---|---|---|
| PO-01 | Lector de pantalla físico (TalkBack/VoiceOver) | T01-17 | Antes de versión pública |
| PO-02 | Recorrido físico Android con APK GM | T01-18 | Cuando se autorice generar APK |
| PO-03 | Revisión personal del propietario en la preview privada | T01-19 | Tras B9 |
| PO-04 | E.10: perfiles × semillas con y sin paleontología | E10-01 | Resultado fija parámetros marcados E10 |
| PO-05 | Juegos nuevos vs. migrados (casual con pago escalonado) | E10-02 | Tras B8 |
| PO-06 | Ingreso desglosado (objetivo 10 %, alerta 12 %) | E10-05 | Tras B8 |
| PO-07 | Iconos pendientes y marco apaisado | T01-20 | Opcional |


No se repiten pruebas documentadas salvo que cambie el árbol (hash) o falte evidencia verificable.
