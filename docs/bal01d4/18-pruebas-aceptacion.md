# 18 · Pruebas de aceptación

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Se ejecutan sobre **guardados sintéticos** generados por el arnés; nunca se modifica un guardado real (AT-48). Formato Dado / Cuando / Entonces. Datos en `20-csv/pruebas.csv`.

| Id | Área | Dado | Cuando | Entonces | Tipo |
|---|---|---|---|---|---|
| AT-01 | Compra de investigación | Europa visitada y £≥coste | Comprar d4_campanas | Se descuenta una vez; Estudio local pasa a disponible; no cambia ningún valor histórico | Unidad |
| AT-02 | Compra de investigación | Asia visitada | Comprar n_logistica_1 sin d4_campanas | Compra rechazada: dependencia no cumplida | Unidad |
| AT-03 | Modalidad bloqueada | Sin d4_campanas | Programar Estudio local | Rechazado con motivo «investigación pendiente»; sin cargo | Unidad |
| AT-04 | Modalidad bloqueada | Investigación comprada, continente del objetivo sin visitar | Programar Campaña extendida | Rechazado: «continente no visitado»; el mero hecho de visitar no la habilita sola | Unidad |
| AT-05 | Modalidad disponible | d4_campanas + región visitada | Programar Estudio local · Flora | Aceptado; ocupa un hueco del Astillero | Unidad |
| AT-06 | Modalidad disponible | n_turnos_1 comprada | Programar Expedición nocturna | Aceptado; su tabla no contiene relictos ni indicios | Unidad |
| AT-07 | Capacidad | Astillero II con 3 huecos ocupados | Lanzar una cuarta salida | Rechazada; con cola 0 no admite programada | Unidad |
| AT-08 | Capacidad | Hueco ocupado y cola III con 1 plaza libre | Programar | Queda Programada con reserva | Unidad |
| AT-09 | Reserva | £ justo para una actividad | Programar dos | La segunda se rechaza: la reserva no se financia con recompensas futuras | Unidad |
| AT-10 | Reserva | Programada con reserva | Iniciar al liquidar la anterior | No se cobra por segunda vez; costes pasan de reservados a comprometidos | Unidad |
| AT-11 | Cola llena | Cola del nivel III llena | Programar otra | Rechazada con «cola completa» | Unidad |
| AT-12 | Cancelación | Programada | Cancelar | Reembolso íntegro de libras, conocimiento y materiales; cola reordenada | Unidad |
| AT-13 | Cancelación | En ejecución al 25 % | Cancelar y confirmar | Reembolso del 75 % de libras y conocimiento y floor(75 %·n) de materiales; sin recompensas | Unidad |
| AT-14 | Cancelación | Liquidada | Intentar cancelar | Rechazado | Unidad |
| AT-15 | Fin automático | En ejecución y app abierta | Llegar a plannedEndAt | Liquidada sin pulsar nada; informe pendiente | Unidad |
| AT-16 | Liquidación única | Liquidada | Disparar tick/carga 3 veces | Un solo abono; ledger contiene el id una vez | Unidad |
| AT-17 | Informe pendiente | Dos actividades liquidadas con app cerrada | Abrir la app | Un único informe con las dos; recompensas ya en inventario | Unidad |
| AT-18 | Informe leído | Informe pendiente | Abrir y cerrar | report=leido; el inventario no cambia | Unidad |
| AT-19 | Informe no condiciona | Liquidada sin leer | Cerrar el juego una semana | Recompensas acreditadas; el informe sigue pendiente hasta leerlo | Unidad |
| AT-20 | Recarga | En ejecución | Recargar a mitad | Mismos startedAt/plannedEndAt; mismo resultado final (misma semilla) | Unidad |
| AT-21 | Cierre inesperado | Transacción de liquidación | Cerrar justo antes de guardar | O todo (abono+ledger+informe) o nada; no hay abono sin ledger | Unidad |
| AT-22 | Exportar/importar | Liquidada y ledger | Exportar e importar | El ledger viaja; no se duplica al reimportar | Unidad |
| AT-23 | Ausencia 8 h | Nocturna lanzada al cerrar | Volver a las 8 h | Liquidada; producción pasiva acreditada 8 h | Unidad |
| AT-24 | Ausencia 10 h | Límite 8 h | Volver a las 10 h | Pasiva = 8 h; Nocturna liquidada; cola avanzada 2 h | Unidad |
| AT-25 | Ausencia 12 h | Límite 10 h (n_auxiliar_1) | Volver a las 12 h | Pasiva = 10 h; Largo liquidada si partió a t=0 | Unidad |
| AT-26 | Ausencia 24 h | Gran lanzada | Volver a las 24 h | Gran liquidada aunque el límite pasivo sea 8 h | Unidad |
| AT-27 | Ausencia 72 h | Cola con 3 actividades de 12 h | Volver a las 72 h | Las tres liquidadas en orden con tiempos reales; pasiva = límite | Unidad |
| AT-28 | Actividades heredadas | Excavación terminada sin cobrar | Migrar y cargar | Liquidada una vez (migrada=true); excavationSettled respetado | Unidad |
| AT-29 | Actividades heredadas | Prospección en curso | Migrar | Conserva endAt y costes ya pagados; no se vuelve a cobrar | Unidad |
| AT-30 | Actividades heredadas | Expedición con cartografía fijada al zarpar | Migrar | job.cartography se conserva y se consume una vez | Unidad |
| AT-31 | Actividades heredadas | Mismo id en settled y en jobs | Migrar | Prevalece settled: se elimina el trabajo, no se acredita | Unidad |
| AT-32 | Regreso a continentes | Norteamérica visitada, volver a Europa | Programar Largo | Sigue disponible: la investigación es permanente | Unidad |
| AT-33 | Cartografía | Mapa con 9 piezas | Gran cartográfico entrega 3 | Se acreditan 1; tope de 10 respetado | Unidad |
| AT-34 | Cartografía | Mapa completo | Estudio local · Levantamiento | No hay tirada cartográfica; la tirada de material se mantiene | Unidad |
| AT-35 | Cartografía | Muchas salidas breves en 24 h | Superar el presupuesto de 4 tiradas | Las siguientes no tiran cartografía; sí el resto de la recompensa | Unidad |
| AT-36 | Cartografía | Gran cartográfico | Liquidar | Máximo 3 piezas por operación; nunca 10 | Unidad |
| AT-37 | Extraordinarios | Extendida o Nocturna pre-Norteamérica | Tirada extraordinaria 0,5 % | Con éxito entrega cráneo o ámbar, saltando el filtro de E.5, y se destaca en el informe | Unidad |
| AT-38 | Extraordinarios | Cualquier modalidad nueva | Revisar tablas | Ninguna contiene relictos, indicios ni legendarios garantizados | Unidad |
| AT-39 | Límite offline | n_auxiliar_1 comprado | Guardar y recargar | Límite 10 h derivado de compras, no almacenado como valor suelto | Unidad |
| AT-40 | Límite offline | n_auxiliar_3 comprado | Exportar/importar | Límite 12 h tras importar | Unidad |
| AT-41 | Cola | Gran en ejecución y siguiente programada | Liquidar la Gran estando cerrado | La siguiente empieza en el instante exacto de fin; tiempos reales registrados | Unidad |
| AT-42 | Reloj | Date.now() retrocede | Tick | No avanza ni liquida antes de tiempo (onClockAnomaly) | Unidad |
| AT-43 | Reloj | Cierre y reapertura repetidos | Reabrir cada minuto | Sin aceleración: todo se mide con marcas absolutas | Unidad |
| AT-44 | Equipo | Collar +5 % libras | Liquidar Extendida | Retorno de libras ×1,05 aplicado una sola vez; gorra/mochila sin efecto | Unidad |
| AT-45 | Informe | Cinco liquidaciones en una ausencia | Abrir informe | Agrupa por instalación, destaca ≤3 hallazgos y sin ventanas emergentes en serie | Unidad |
| AT-46 | Descuentos | n_exp_oc y n_logistica_1 | Comprar ambos | Ámbitos disjuntos: no se multiplican sobre la misma modalidad | Unidad |
| AT-47 | Valores históricos | Sin modalidades nuevas compradas | Jugar con expediciones breves | Resultado idéntico al motor actual (regresión) | Unidad |
| AT-48 | Guardados reales | — | Ejecutar pruebas | Usan guardados sintéticos; nunca se modifica un guardado real | Unidad |

## Cobertura respecto al encargo

Compra de investigación (1–2) · modalidad bloqueada (3–4) · disponible (5–6) · capacidad (7–8) · reserva (9–10) · cola llena (11) · cancelación (12–14) · fin automático (15) · liquidación única (16) · informe pendiente y leído (17–19) · recarga y cierre inesperado (20–21) · exportar/importar (22) · ausencias 8/10/12/24/72 h (23–27) · actividades heredadas (28–31) · regreso a continentes (32) · cartografía (33–36) · extraordinarios (37–38) · límite offline (39–40) · cola y reloj (41–43) · equipo y descuentos (44–46) · regresión (47).
