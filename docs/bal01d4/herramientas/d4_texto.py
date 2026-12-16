# -*- coding: utf-8 -*-
"""BAL-01D.4 · tablas descriptivas: auditoría, estados, eventos, pruebas, integración, perfiles."""
from d4_datos import *

# ---------------- A. Auditoría de actividades vigentes ----------------
AUD_CAMPOS = ['actividad','instalacion','estado','duracion','coste','requisitos','capacidad','modalidades','recompensas','tiradas','probabilidades','liquidacion','reclamacion','offline','cancelacion','equipo','evidencia']
AUD = [
 dict(actividad='Expediciones (19 rutas)',instalacion='Astillero',estado='Implementado [C]',duracion='90–1.000 s (×voyageTime, mínimo 30 s; −10 % desde Astillero III provisional)',
  coste='£35–2.900 + 10–920 de conocimiento al zarpar',requisitos='Astillero comprado, prestigio 0–340, mapa/cartografía/investigación según ruta',
  capacidad='2 históricas (+1 «Segundo destacamento») + bonus de nivel 0/1/1/2/2',modalidades='normal; botánica, reconocimiento, oceanográfica, arqueológica, extraordinaria (niveles II–V); ampliada (V)',
  recompensas='Premio en libras, apuntes de conocimiento, muestra garantizada (reconocimiento), botín, fósil, material histórico, ámbar, pieza de mapa, indicio de relicto',
  tiradas='1 botín (35 %+equipo) + 1 fósil + 1 artefacto + 1 ámbar + tirada extra por Paleontología + cartografía fijada al zarpar',
  probabilidades='Botín 35 % (+6 pp gorra, +3 pp mochila); cráneo 2,5 %, diente 20,5 %; artefacto 13/7/11 %; ámbar 3,5 % (coast, namib) o 1,4 %',
  liquidacion='Automática por reloj en processVoyages (también tras >8 h); idempotente con voyageSettled',reclamacion='Ninguna necesaria; finishVoyage existe como atajo manual',
  offline='Liquida todo lo vencido sin tope de 8 h',cancelacion='No existe',equipo='Collar de concha +5 % libras; brújula +4 % conocimiento; gorra y mochila suben el botín',evidencia='app.js:5113, 5131, 5190'),
 dict(actividad='Caravana (4 rutas)',instalacion='Caravana',estado='Implementado [C]',duracion='4 / 8 / 12 / 24 h',coste='£120 / 280 / 500 / 900 + 20 / 50 / 90 / 160 de conocimiento',
  requisitos='Prestigio 0 / 10 / 53 / 125',capacidad='Rutas simultáneas 1 / 2 / 2 / 3 / 4 por nivel',modalidades='Manifiesto de carga opcional (consume materiales)',
  recompensas='Libras (180 / 420 / 750 / 1.350) y materiales fijos; manifiesto añade libras y conocimiento',tiradas='Ninguna: premio determinista',probabilidades='Ninguna',
  liquidacion='Automática por reloj (settleTrade3300), una vez por id; recibos tradeReceipts',reclamacion='Ninguna',offline='Liquida todo lo vencido sin tope',cancelacion='No existe',equipo='Sin efecto conocido',evidencia='app.js:7259, 7270'),
 dict(actividad='Excavaciones (10 yacimientos)',instalacion='Excavaciones',estado='Implementado [C]',duracion='180–720 s',coste='£55–850 + 15–260 de conocimiento',requisitos='Región desbloqueada, investigación del yacimiento',
  capacidad='1 + «Excavaciones coordinadas» + bonus de nivel 0/1/1/2/2',modalidades='normal; profunda (III); especial (V)',recompensas='Fragmentos (rango del yacimiento +1 con nivel), diente, huella, garra, cráneo',
  tiradas='Rango de fragmentos + 4 tiradas independientes',probabilidades='Huella +0,10 por preparación; garra +0,05; resto por yacimiento',
  liquidacion='MANUAL: collectExcavation exige now ≥ endAt; excavationSettled impide duplicados',reclamacion='Requerida (botón)',offline='El trabajo queda pendiente; se cobra una vez sin tope al volver',cancelacion='No existe',equipo='Sin efecto conocido',evidencia='app.js:3900–3960'),
 dict(actividad='Prospecciones documentales (relictos)',instalacion='Prospecciones',estado='Implementado [C]',duracion='300–540 s (según continente)',coste='£140–620 + 65–240 de conocimiento',
  requisitos='Región desbloqueada; el relicto no está en el museo y tiene <3 indicios',capacidad='1 (2 con «Archivos de historia natural») + bonus de nivel',modalidades='Una',
  recompensas='1–2 indicios del relicto; 20 % de una huella animal',tiradas='1 (huella)',probabilidades='20 % huella; indicios fijos',liquidacion='MANUAL: collectRelictSurvey; relictSurveySettled',
  reclamacion='Requerida',offline='Pendiente hasta que el jugador cobre',cancelacion='No existe',equipo='Sin efecto conocido',evidencia='app.js:4094–4125'),
 dict(actividad='Prospecciones de colección (regional / geológica / especializada)',instalacion='Prospecciones',estado='Implementado [C]',duracion='1.200 / 2.400 / 5.400 s',
  coste='£60+40 K / £120+80 K / £400+250 K',requisitos='Prospecciones nivel 1 / 2 / 4; región',capacidad='Comparte hueco con las documentales (suma en el panel)',modalidades='3 tipos',
  recompensas='Coleccionables por familia, conocimiento 45–90',tiradas='2 / 2 / 3',probabilidades='0,70 / 0,65 / 0,70 por tirada',liquidacion='MANUAL: collectProspection; prospections.settled',
  reclamacion='Requerida',offline='Pendiente hasta cobrar',cancelacion='No existe',equipo='Sin efecto conocido',evidencia='app.js:9162–9200; mec03-collect.js:34'),
 dict(actividad='Sondeo profundo',instalacion='(Campo)',estado='Implementado [C]',duracion='60 / 180 / 300 s',coste='£10 + 2 K / £30 + 5 K / £60 + 10 K',requisitos='Según método',capacidad='Lista propia',
  modalidades='Sondeo, muestreo, extraordinario',recompensas='Hallazgos del método',tiradas='Según método',probabilidades='—',liquidacion='Automática (processDeep3330)',reclamacion='Ninguna',
  offline='Liquida por reloj',cancelacion='No existe',equipo='—',evidencia='app.js:7504–7505'),
 dict(actividad='Taller · fabricación',instalacion='Taller',estado='Implementado [C]',duracion='Instantánea',coste='Materiales de la receta',requisitos='Nivel de receta',capacidad='Sin hueco',modalidades='Lotes 1/5/10 según nivel (E.4)',
  recompensas='Un objeto',tiradas='0',probabilidades='—',liquidacion='Inmediata',reclamacion='Ninguna',offline='No aplica',cancelacion='No aplica',equipo='Crea el equipo',evidencia='app.js:4964'),
 dict(actividad='Taller · estudios científicos',instalacion='Taller',estado='Implementado [C]',duracion='Instantánea',coste='Materiales (p. ej. herbario: 3 flores + 1 pergamino)',requisitos='Materiales',capacidad='Sin hueco',
  modalidades='Lotes 1/5/10/25 según nivel',recompensas='Libras y conocimiento fijos',tiradas='0',probabilidades='—',liquidacion='Inmediata',reclamacion='Ninguna',offline='No aplica',cancelacion='No aplica',equipo='—',evidencia='app.js:4938'),
 dict(actividad='Búsqueda automática (ayudantes)',instalacion='Sociedad',estado='Implementado [C]',duracion='Intervalo 0,5–3 s',coste='Salario de ayudantes',requisitos='Ayudantes, método',capacidad='Tope de ayudantes 2–10',
  modalidades='Una',recompensas='Avistamientos, conocimiento, fósiles (0,15 %/0,035 %/0,0015 %)',tiradas='Una por intervalo',probabilidades='Ver E.5 fosiles.md',liquidacion='Continua; offline capada',reclamacion='Ninguna',
  offline='Tope MAX_OFFLINE_MS = 8 h (app.js:4, 5842, 5862, 5932)',cancelacion='No aplica',equipo='Ver compatibilidad',evidencia='app.js:5849–5932'),
 dict(actividad='Museo (ingreso por exhibición)',instalacion='Museo',estado='Implementado [C]',duracion='Continuo',coste='Montaje',requisitos='Nivel de museo',capacidad='3–25 plazas de animales y 4–20 de gabinete',modalidades='—',
  recompensas='Libras por exhibición',tiradas='0',probabilidades='—',liquidacion='Continua',reclamacion='Ninguna',offline='Tope de 8 h (app.js:9896)',cancelacion='No aplica',equipo='—',evidencia='app.js:9896'),
 dict(actividad='Contratos (MEC-08)',instalacion='Sociedad',estado='Implementado [C]',duracion='Por periodo',coste='—',requisitos='Oferta',capacidad='Lista limitada',modalidades='—',recompensas='Libras, conocimiento, materiales',tiradas='0',
  probabilidades='—',liquidacion='Al completar; cobro por el jugador',reclamacion='Requerida (cobrar)',offline='Caduca por periodo',cancelacion='Abandonar sin penalización [C] (único precedente)',equipo='—',evidencia='app.js:10622'),
 dict(actividad='Misiones científicas',instalacion='—',estado='Implementado [C]',duracion='Sin duración (una vez)',coste='—',requisitos='Contadores',capacidad='—',modalidades='—',recompensas='Libras y conocimiento (p. ej. censo_50: £250, 150 K)',
  tiradas='0',probabilidades='—',liquidacion='Al cumplir',reclamacion='—',offline='No aplica',cancelacion='No aplica',equipo='—',evidencia='g.SCIENTIFIC_MISSIONS'),
 dict(actividad='Modalidades Intermedia, Extendida, Nocturna, Largo recorrido, Gran',instalacion='Astillero',estado='PROPUESTO [H] — no existe en el motor',duracion='Ver 07',coste='Ver 08',requisitos='Investigación habilitante',
  capacidad='Ocupa un hueco del Astillero',modalidades='Ver 03',recompensas='Ver 09',tiradas='Ver 09',probabilidades='Ver 09',liquidacion='Automática (propuesta)',reclamacion='Ninguna',offline='Liquida por reloj',cancelacion='Propuesta en 15',equipo='Ver 17',evidencia='BAL-01D.2 doc 07 (sustituido)'),
]

# ---------------- E. Máquina de estados ----------------
ESTADOS = [
 (1,'Programada','settlement=programada','En cola con costes reservados; todavía no ocupa hueco.','Sí: cancelación sin penalización.'),
 (2,'En ejecución','settlement=ejecucion','Ocupa un hueco; costes comprometidos; reloj corriendo.','Sí: reembolso proporcional.'),
 (3,'Finalizada','settlement=finalizada','plannedEndAt ≤ ahora; recompensas aún no acreditadas. Estado transitorio dentro de una transacción.','No.'),
 (4,'Liquidada','settlement=liquidada','Recompensas acreditadas exactamente una vez; hueco libre; siguiente de la cola iniciada.','No.'),
 (5,'Informe pendiente de lectura','report=pendiente','Liquidada con entrada en el informe consolidado sin leer.','No aplica.'),
 (6,'Informe leído','report=leido','El jugador abrió el informe. No altera nada acreditado.','No aplica.'),
 (7,'Archivada','report=archivado','Sale del informe activo y pasa al historial (máx. 30 informes).','No aplica.'),
]
TRANS = [
 ('T1','—','1 Programada','El jugador programa','Modalidad desbloqueada; cola con espacio; reserva suficiente','Reserva anticipada de libras, conocimiento y materiales; id único; semilla'),
 ('T2','1 Programada','2 En ejecución','Hueco libre (inmediato o al liquidar la anterior)','Hueco disponible; modalidad aún desbloqueada','Reserva → coste comprometido; startedAt = max(programada, fin de la anterior)'),
 ('T3','—','2 En ejecución','El jugador lanza sin cola y hay hueco','Idem T1 + hueco libre','Atajo T1+T2 en una transacción'),
 ('T4','2 En ejecución','3 Finalizada','Reloj ≥ plannedEndAt (tick, carga, reapertura)','now = min(Date.now(), …); reloj no retrocedido','Ninguno todavía'),
 ('T5','3 Finalizada','4 Liquidada','Misma transacción que T4','id ∉ ledger','Acreditar, anotar ledger, crear/ampliar informe, liberar hueco, T2 del siguiente'),
 ('T6','4 Liquidada','5 Informe pendiente','Misma transacción','Informe consolidado abierto o nuevo','report=pendiente'),
 ('T7','5 Pendiente','6 Leído','El jugador abre el informe','—','report=leido; idempotente'),
 ('T8','6 Leído','7 Archivada','Cierre del informe o 7 días','—','Mover al historial; recortar a 30'),
 ('T9','1 Programada','Cancelada','El jugador cancela','—','Reembolso 100 % de la reserva; reordenar la cola'),
 ('T10','2 En ejecución','Cancelada','El jugador cancela y confirma','—','Reembolso proporcional al tiempo restante; sin recompensas'),
]
EVENTOS = [
 ('onActivitySchedule','Programar','facility, modality, objective, queueOrder'),('onActivityStart','Empezar','id, startedAt, plannedEndAt'),
 ('onActivitySettle','Liquidar','id, rewards, rolls, seed'),('onActivityCancel','Cancelar','id, refund, phase'),
 ('onReportCreate','Crear o ampliar informe','reportId, entries'),('onReportRead','Leer informe','reportId'),('onOfflineReturn','Volver tras ausencia','absenceMs, passiveCreditedMs, settledCount'),
 ('onClockAnomaly','Reloj retrocedido o inválido','lastSeenAt, now'),('onMigrate','Migrar actividad heredada','legacyKind, legacyId, outcome'),
]

# ---------------- J. Pruebas de aceptación ----------------
def T(i,area,dado,cuando,entonces,tipo='Unidad'): return dict(id='AT-%02d'%i,area=area,dado=dado,cuando=cuando,entonces=entonces,tipo=tipo)
PRUEBAS = [
 T(1,'Compra de investigación','Europa visitada y £≥coste','Comprar d4_campanas','Se descuenta una vez; Estudio local pasa a disponible; no cambia ningún valor histórico'),
 T(2,'Compra de investigación','Asia visitada','Comprar n_logistica_1 sin d4_campanas','Compra rechazada: dependencia no cumplida'),
 T(3,'Modalidad bloqueada','Sin d4_campanas','Programar Estudio local','Rechazado con motivo «investigación pendiente»; sin cargo'),
 T(4,'Modalidad bloqueada','Investigación comprada, continente del objetivo sin visitar','Programar Campaña extendida','Rechazado: «continente no visitado»; el mero hecho de visitar no la habilita sola'),
 T(5,'Modalidad disponible','d4_campanas + región visitada','Programar Estudio local · Flora','Aceptado; ocupa un hueco del Astillero'),
 T(6,'Modalidad disponible','n_turnos_1 comprada','Programar Expedición nocturna','Aceptado; su tabla no contiene relictos ni indicios'),
 T(7,'Capacidad','Astillero II con 3 huecos ocupados','Lanzar una cuarta salida','Rechazada; con cola 0 no admite programada'),
 T(8,'Capacidad','Hueco ocupado y cola III con 1 plaza libre','Programar','Queda Programada con reserva'),
 T(9,'Reserva','£ justo para una actividad','Programar dos','La segunda se rechaza: la reserva no se financia con recompensas futuras'),
 T(10,'Reserva','Programada con reserva','Iniciar al liquidar la anterior','No se cobra por segunda vez; costes pasan de reservados a comprometidos'),
 T(11,'Cola llena','Cola del nivel III llena','Programar otra','Rechazada con «cola completa»'),
 T(12,'Cancelación','Programada','Cancelar','Reembolso íntegro de libras, conocimiento y materiales; cola reordenada'),
 T(13,'Cancelación','En ejecución al 25 %','Cancelar y confirmar','Reembolso del 75 % de libras y conocimiento y floor(75 %·n) de materiales; sin recompensas'),
 T(14,'Cancelación','Liquidada','Intentar cancelar','Rechazado'),
 T(15,'Fin automático','En ejecución y app abierta','Llegar a plannedEndAt','Liquidada sin pulsar nada; informe pendiente'),
 T(16,'Liquidación única','Liquidada','Disparar tick/carga 3 veces','Un solo abono; ledger contiene el id una vez'),
 T(17,'Informe pendiente','Dos actividades liquidadas con app cerrada','Abrir la app','Un único informe con las dos; recompensas ya en inventario'),
 T(18,'Informe leído','Informe pendiente','Abrir y cerrar','report=leido; el inventario no cambia'),
 T(19,'Informe no condiciona','Liquidada sin leer','Cerrar el juego una semana','Recompensas acreditadas; el informe sigue pendiente hasta leerlo'),
 T(20,'Recarga','En ejecución','Recargar a mitad','Mismos startedAt/plannedEndAt; mismo resultado final (misma semilla)'),
 T(21,'Cierre inesperado','Transacción de liquidación','Cerrar justo antes de guardar','O todo (abono+ledger+informe) o nada; no hay abono sin ledger'),
 T(22,'Exportar/importar','Liquidada y ledger','Exportar e importar','El ledger viaja; no se duplica al reimportar'),
 T(23,'Ausencia 8 h','Nocturna lanzada al cerrar','Volver a las 8 h','Liquidada; producción pasiva acreditada 8 h'),
 T(24,'Ausencia 10 h','Límite 8 h','Volver a las 10 h','Pasiva = 8 h; Nocturna liquidada; cola avanzada 2 h'),
 T(25,'Ausencia 12 h','Límite 10 h (n_auxiliar_1)','Volver a las 12 h','Pasiva = 10 h; Largo liquidada si partió a t=0'),
 T(26,'Ausencia 24 h','Gran lanzada','Volver a las 24 h','Gran liquidada aunque el límite pasivo sea 8 h'),
 T(27,'Ausencia 72 h','Cola con 3 actividades de 12 h','Volver a las 72 h','Las tres liquidadas en orden con tiempos reales; pasiva = límite'),
 T(28,'Actividades heredadas','Excavación terminada sin cobrar','Migrar y cargar','Liquidada una vez (migrada=true); excavationSettled respetado'),
 T(29,'Actividades heredadas','Prospección en curso','Migrar','Conserva endAt y costes ya pagados; no se vuelve a cobrar'),
 T(30,'Actividades heredadas','Expedición con cartografía fijada al zarpar','Migrar','job.cartography se conserva y se consume una vez'),
 T(31,'Actividades heredadas','Mismo id en settled y en jobs','Migrar','Prevalece settled: se elimina el trabajo, no se acredita'),
 T(32,'Regreso a continentes','Norteamérica visitada, volver a Europa','Programar Largo','Sigue disponible: la investigación es permanente'),
 T(33,'Cartografía','Mapa con 9 piezas','Gran cartográfico entrega 3','Se acreditan 1; tope de 10 respetado'),
 T(34,'Cartografía','Mapa completo','Estudio local · Levantamiento','No hay tirada cartográfica; la tirada de material se mantiene'),
 T(35,'Cartografía','Muchas salidas breves en 24 h','Superar el presupuesto de 4 tiradas','Las siguientes no tiran cartografía; sí el resto de la recompensa'),
 T(36,'Cartografía','Gran cartográfico','Liquidar','Máximo 3 piezas por operación; nunca 10'),
 T(37,'Extraordinarios','Extendida o Nocturna pre-Norteamérica','Tirada extraordinaria 0,5 %','Con éxito entrega cráneo o ámbar, saltando el filtro de E.5, y se destaca en el informe'),
 T(38,'Extraordinarios','Cualquier modalidad nueva','Revisar tablas','Ninguna contiene relictos, indicios ni legendarios garantizados'),
 T(39,'Límite offline','n_auxiliar_1 comprado','Guardar y recargar','Límite 10 h derivado de compras, no almacenado como valor suelto'),
 T(40,'Límite offline','n_auxiliar_3 comprado','Exportar/importar','Límite 12 h tras importar'),
 T(41,'Cola','Gran en ejecución y siguiente programada','Liquidar la Gran estando cerrado','La siguiente empieza en el instante exacto de fin; tiempos reales registrados'),
 T(42,'Reloj','Date.now() retrocede','Tick','No avanza ni liquida antes de tiempo (onClockAnomaly)'),
 T(43,'Reloj','Cierre y reapertura repetidos','Reabrir cada minuto','Sin aceleración: todo se mide con marcas absolutas'),
 T(44,'Equipo','Collar +5 % libras','Liquidar Extendida','Retorno de libras ×1,05 aplicado una sola vez; gorra/mochila sin efecto'),
 T(45,'Informe','Cinco liquidaciones en una ausencia','Abrir informe','Agrupa por instalación, destaca ≤3 hallazgos y sin ventanas emergentes en serie'),
 T(46,'Descuentos','n_exp_oc y n_logistica_1','Comprar ambos','Ámbitos disjuntos: no se multiplican sobre la misma modalidad'),
 T(47,'Valores históricos','Sin modalidades nuevas compradas','Jugar con expediciones breves','Resultado idéntico al motor actual (regresión)'),
 T(48,'Guardados reales','—','Ejecutar pruebas','Usan guardados sintéticos; nunca se modifica un guardado real'),
]

# ---------------- Integración con D.3 / E.5 ----------------
INTEG = [
 ('n_logistica_1','D.3 · Asia','Ajustado','Habilita Campaña extendida; −10 % de libras en normal, Estudio local y Campaña extendida','Mezcla abaratamiento y habilitación: justificado por reutilización'),
 ('n_turnos_1','D.3 · África','Ajustado','Habilita Expedición nocturna','Su efecto manual nocturno no cambia'),
 ('n_exp_oc','D.3 · Oceanía','Ajustado','−20 % libras en Nocturna, Largo y Gran','Llega tras Norteamérica: Largo cuesta íntegro hasta Oceanía'),
 ('n_auxiliar_1','D.3 · Asia','Ajustado','Límite offline 10 h','Solo producción pasiva'),
 ('n_auxiliar_3','D.3 · Norteamérica','Ajustado','Límite offline 12 h','Solo producción pasiva'),
 ('n_herbario_1','D.3 · Asia','Sin cambio','+1 tirada solo en modo botánica de la expedición breve','No se extiende a Flora local para evitar acumulación'),
 ('n_prosp_1 / 2 / 3','D.3 · África–Sudamérica','Sin cambio','Actúan sobre prospecciones de colección; Intermedia no es una prospección','Sin solape'),
 ('n_paleo_cons','D.3 · Asia','Sin cambio','Reserva de fragmentos pre-Norteamérica; los extraordinarios no pasan por la reserva','Documentar en E.7'),
 ('n_polo_equip / n_hielo_1','D.3 · Polos','Sin cambio','Aplican a expediciones polares breves','Gran no es polar'),
 ('n_isla_1','D.3 · Oceanía','Sin cambio','Rutas del Pacífico breves','—'),
 ('n_caravana_1','D.3 · Asia','Sin cambio','Rutas comerciales de 4 y 8 h; Caravana no se mezcla con modalidades','Comercio de las modalidades solo como objetivo de Extendida'),
 ('n_cart_*','D.3 · varias','Sin cambio','Mejora de rutas dirigidas en puntos; el presupuesto diario las limita','Ver 09 cartografía'),
 ('metodo_1..6, grupos_auto_1, capacitacion_*','D.3 · histórico','Sin cambio','Producción pasiva; ligada al límite offline','No se deshacen las reducciones económicas de E.5B'),
 ('flota_1 / excavaciones_1 / relictos_1','D.3 · histórico','Sin cambio','Capacidad histórica + bonus de nivel (aditivos)','Posible solape de capacidad: verificar con E.5B'),
 ('n_museo_1 / gabinete_1','D.3 · Europa','Sin cambio','Museo pasivo con tope de 8 h (+2/+4 h con las dos investigaciones)','Ver 16'),
 ('E.5 · ECO-P2','Codex','Compatible','Una oportunidad preferente por sesión; las actividades temporizadas reducen decisiones','No duplicar'),
 ('E.5 · conocimiento automático','Codex','Pendiente E.5B','Rendimientos decrecientes por especie; estudios especializados lo restituyen','Ver 10 y 16'),
 ('E.5 · fósiles diferenciados','Codex','Compatible','Extraordinarios previos a Norteamérica se anotan aparte','Ver 09'),
]

# ---------------- Perfiles ----------------
PERF = {  # operaciones diarias en la etapa África (cuatro modalidades) [H]
 'Casual (1,5 sesiones)':dict(sesiones=1.5,breve=2,intermedia=.5,extendida=.5,nocturna=.5),
 'Regular (3,5 sesiones)':dict(sesiones=3.5,breve=6,intermedia=1.5,extendida=1,nocturna=.8),
 'Intensivo (6 sesiones)':dict(sesiones=6,breve=14,intermedia=3,extendida=2,nocturna=1),
 'Completista':dict(sesiones=5,breve=8,intermedia=2,extendida=1.5,nocturna=1),
 'Fauna':dict(sesiones=4,breve=4,intermedia=2,extendida=.5,nocturna=1),
 'Museo':dict(sesiones=3.5,breve=4,intermedia=1,extendida=1,nocturna=.5),
}
BREVE_NETO = 160   # Balkans: 500 − 340 [C]
BREVE_H = 520/3600
def neto_medio(mid):
    r = esperado(mid); return sum(v['neto'] for v in r.values())/len(r)
def perfiles():
    out=[]
    ref=None
    for n,p in PERF.items():
        v_b = p['breve']*BREVE_NETO
        v_nb = p['intermedia']*neto_medio('mod_intermedia')+p['extendida']*neto_medio('mod_extendida')+p['nocturna']*neto_medio('mod_nocturna')
        horas = p['breve']*BREVE_H + p['intermedia']*0.75 + p['extendida']*3 + p['nocturna']*8
        seg = (p['breve']+p['intermedia']+p['extendida']+p['nocturna'])*24 + p['sesiones']*12
        out.append(dict(perfil=n,sesiones=p['sesiones'],ops_dia=round(p['breve']+p['intermedia']+p['extendida']+p['nocturna'],1),neto_breve=round(v_b),neto_largas=round(v_nb),neto_total=round(v_b+v_nb),
                        horas_hueco=round(horas,1),seg_interaccion=round(seg),neto_por_min=round((v_b+v_nb)/(seg/60)),pct_largas=round(100*v_nb/(v_b+v_nb))))
    inten=[o for o in out if o['perfil'].startswith('Intensivo')][0]['neto_total']
    for o in out: o['pct_vs_intensivo']=round(100*o['neto_total']/inten)
    return out
def cadena(S,Q,d,T):
    """Operaciones liquidadas a las T h con S huecos, Q en cola, duración d h (todas empiezan a t=0)."""
    n=S+Q; fin=[]; libre=[0]*S
    for _ in range(n):
        i=min(range(S),key=lambda k:libre[k]); libre[i]+=d; fin.append(libre[i])
    return sum(1 for f in fin if f<=T+1e-9)
def ausencias():
    rows=[]
    for T in ABS:
        for nom,d in (('Nocturna 8 h',8),('Largo 12 h',12),('Gran 24 h',24)):
            rows.append(dict(ausencia_h=T,modalidad=nom,astillero_III=cadena(3,1,d,T),astillero_V=cadena(4,3,d,T)))
    return rows
def offline_tabla():
    return [dict(ausencia_h=T,**{('limite_%dh'%l):pasivo_acreditado(T,l) for l in (8,10,12)},**{('perdido_%dh'%l):max(0,T-l) for l in (8,10,12)}) for T in ABS]
def cart_tabla():
    r=[]
    for nom,rolls,note in (('Breve (existente, 1 tirada)',1,'Presupuesto 4 tiradas/24 h compartido con Intermedia'),('Estudio local · Levantamiento',1,'1 tirada'),('Campaña extendida · Regional',2,'máx. 2 piezas'),('Expedición nocturna',0,'ninguna'),('Largo recorrido',0,'ninguna'),('Gran · Cartográfico',3,'máx. 3 piezas')):
        r.append(dict(modalidad=nom,tiradas=rolls,esperado=round(rolls*P_CART,2),maximo=rolls,nota=note))
    return r
