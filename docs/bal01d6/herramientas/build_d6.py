# -*- coding: utf-8 -*-
"""BAL-01D.6 · JSON, CSV y XLSX. Uso: BAL01_RAIZ=. python3 docs/bal01d6/herramientas/build_d6.py"""
import csv, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from d6_extra import *
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
CSVD = os.path.join(OUT, '23-csv'); os.makedirs(CSVD, exist_ok=True)
J_ = lambda v: json.dumps(v, ensure_ascii=False, sort_keys=True) if isinstance(v, (dict, list)) else v
def wcsv(n, rows):
    cols = list(rows[0].keys())
    with open(os.path.join(CSVD, n), 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.DictWriter(f, fieldnames=cols); w.writeheader()
        for r in rows: w.writerow({k: J_(v) for k, v in r.items()})
    return rows
PRUEBAS = []
def P(area, dado, cuando, entonces):
    PRUEBAS.append(dict(id='AT6-%02d' % (len(PRUEBAS) + 1), area=area, dado=dado, cuando=cuando, entonces=entonces))
# los siete primeros identificadores coinciden con EF-01..07 (columna prueba)
P('EF-01','Chaleco equipado','Búsqueda manual','Probabilidad ambiental 0,04; en automática 0,0075')
P('EF-02','Chaleco equipado','Búsqueda manual con alimentación pendiente','Tirada de alimentación +2 pp; sin cambio en automática')
P('EF-03','Chaqueta equipada','Reservar Campaña extendida','Coste £450; Estudio local y Salida breve sin cambio')
P('EF-04','Abrigo equipado','Iniciar excavación profunda de 1 h','Duración 54 min; la duración queda fijada')
P('EF-05','Abrigo equipado y orientación de huellas','Liquidar 10.000 excavaciones sintéticas','Huella ≤ 0,85; cráneo idéntico al sin abrigo')
P('EF-06','Casaca equipada','Programar un Estudio local científico','Tirada de evidencia +10 pp; nunca se supera el máximo por especie')
P('EF-07','Medallón equipado','Calcular museumRate','Sin cambio respecto al motor')
P('Ranuras','Cualquier estado','Abrir el equipo','Cuatro ranuras: Cabeza, Torso, Instrumento, Colgante')
P('Ranuras','Ranura Torso vacía','Pulsar la ranura','Muestra las prendas en posesión o el mensaje de que no se posee ninguna')
P('Ranuras','Prenda sin posesión','Intentar equipar','Rechazado; sin cambios')
P('Bolsa/Equipo','Pestañas Bolsa y Equipo','Navegar','Siguen separadas')
P('Instantánea','Chaqueta equipada y actividad reservada','Cambiar de prenda a mitad','El coste comprometido no cambia')
P('Instantánea','Abrigo equipado al iniciar excavación','Quitar el abrigo antes de recoger','La duración y las probabilidades capturadas se mantienen')
P('Instantánea','Actividad terminada sin informe procesado','Cambiar equipo y procesar','El informe usa la instantánea; no hay repetición de tirada')
P('Desconexión','Jugador ausente con actividad programada','Volver','Se liquida con la instantánea; no con el equipo actual')
P('Desconexión','Actividad en cola','Cambiar equipo','Las programadas conservan su instantánea; las nuevas toman el equipo nuevo')
P('Topes','Descuento de investigación −20 % + chaqueta −10 %','Reservar','Descuento total 30 % (suma aditiva)')
P('Topes','Reducción de duración de investigaciones −25 % + abrigo −10 %','Iniciar excavación','Reducción total 30 %; mínimo 30 s')
P('Paleontología','Cualquier combinación de D.5 y equipo','Liquidar excavaciones','Cráneo sin bono de equipo y ≤ 0,08')
P('Paleontología','Antes de Norteamérica','Obtener hallazgos tempranos','Tasas de E.5B intactas; el abrigo no está disponible')
P('Paleontología','Abrigo equipado','Liquidar excavación','Ningún cambio en fragmentos, dientes ni ámbar')
P('Recetas','Cada prenda','Fabricar con inventario justo','Consume exactamente la receta; no consume equipables')
P('Recetas','Casaca','Fabricar','Consume Carta estelar y Espejo ya fabricados')
P('Recetas','Cualquier prenda','Verificar','No exige cráneos, ámbar, garras ni piedras de ranura clave')
P('Dependencias','Ingredientes de prendas','Revisar','Ninguno requiere equipo para obtenerlo')
P('Objetos clave','Abrigo polar y preparaciones','Fabricar una prenda','No se modifica ninguno; polos_1 sin cambio')
P('Migración','Partida anterior sin prendas','Cargar','Sin errores; torso null')
P('Migración','n_equip_1…4 comprados en la rama experimental','Cargar','Se hereda la compra; sin cobro ni pago')
P('Interfaz','Ficha de prenda','Abrir','Efecto concreto, magnitud, alcance y faltantes')
P('Interfaz','Ficha de dos objetos de la misma ranura','Comparar','Muestra ambos efectos y la diferencia')
P('Interfaz','Móvil','Abrir ficha','Cabe en una pantalla sin desplazamiento horizontal')
P('Cosmética','Apariencia alternativa','Equipar','Atributos idénticos')
P('Monetización','Cualquier prenda','Revisar','Ninguna exclusiva de pago; sin tienda ni precios')
P('Regresión','Sin prendas fabricadas','Jugar','Idéntico al motor actual')
P('Efectos','Prismáticos y catalejo','Equipar','El catalejo sustituye, no suma')
P('Efectos','Gorro y morral','Botín clásico','+0,09 de probabilidad en total; sin cambios en E.6 hasta decidir D6-07')
# validaciones
assert len(PRENDAS) == 4 and all(p['etapa'] for p in PRENDAS.values())
for k, p in PRENDAS.items():
    e = expandir(p['rec'])
    assert all(x in LOOT or x in INTER or x in ('fossil_fragment',) for x in list(p['rec'])), k
    assert not [x for x in p['rec'] if x in MOTOR and MOTOR[x].get('slot')], k          # no consume equipables
    assert not set(e) & {'fossil_skull', 'fossil_tooth', 'fossil_amber', 'fossil_claw', 'river_pearl'}
assert len({p['esp'] for p in PRENDAS.values()}) == 4
assert all(a['hook'] for a in AUD.values()) and len(AUD) == 12
assert len([e for e in EFECTOS if e['pieza'] in PRENDAS]) == 6
# --- tablas
cat = catalogo(); wcsv('catalogo.csv', cat)
wcsv('auditoria.csv', [dict(id=r['id'], nombre=r['nombre'], ranura=r['ranura_nombre'], bono_declarado=r['bono_declarado'], efecto_motor=r['efecto_motor'], funcion=r['funcion'], estado_efecto=r['estado_efecto'], diagnostico=r['diagnostico'], contexto=r['contexto'], acumulacion=r['acumulacion'], nota=r['nota']) for r in cat])
wcsv('recetas.csv', [dict(id=r['id'], nombre=r['nombre'], receta=r['receta'], expandido=r['expandido'], tiradas_limitantes=r['tiradas_limitantes'], material_limitante=r['material_limitante'], rareza=r['rareza_propuesta'], consume_equipo=r['consume_equipo'], objeto_clave=r['objeto_clave']) for r in cat])
wcsv('ranuras.csv', [dict(ranura=s, nombre=SLOT_ES[s], piezas=[r['id'] for r in cat if r['ranura'] == s]) for s in ['hat', 'torso', 'instrument', 'necklace']])
prendas = [dict(id=k, nombre=p['nombre'], nombre_motor=p['nombre_motor'], especializacion=p['esp'], etapa=p['etapa'], nodo=p['nodo'], nodo_nombre=p['nodo_nombre'], coste_nodo=p['coste'], receta=p['rec'], expandido=expandir(p['rec']), tiradas_limitantes=round(limitante(expandir(p['rec']))[0]), rareza=p['rareza'], d3=D3[k], e5b=E5B[p['nodo']], silueta=p['silueta'], material=p['material'], color=p['color'], detalles=p['detalles'], ilustracion=p['art']) for k, p in PRENDAS.items()]
wcsv('prendas.csv', prendas)
wcsv('efectos.csv', EFECTOS)
wcsv('actividades.csv', [dict(pieza=p, **{a: APL.get(p, {}).get(a, '') for a in ACT}) for p in PIEZAS])
wcsv('limites.csv', [dict(id=a, parametro=b, limite=c, origen=d) for a, b, c, d in LIMITES])
wcsv('paleontologia.csv', paleo())
wcsv('escenarios.csv', [dict(id=a, nombre=b, contenido=c, objetivo=d) for a, b, c, d in ESCENARIOS])
wcsv('migracion.csv', [dict(caso=a, estado_actual=b, tratamiento=c) for a, b, c in MIGRACION])
wcsv('pruebas.csv', PRUEBAS)
wcsv('riesgos.csv', [dict(id=a, riesgo=b, mitigacion=c) for a, b, c in RIESGOS])
wcsv('decisiones.csv', [dict(id=a, decision=b, motivo=c) for a, b, c in DECISIONES])
# --- JSON (contrato)
cfg = dict(version='BAL-01D.6 configuración propuesta', aviso='Valores propuestos [H]. No modifica el motor.', referencias=dict(d6='docs/bal01d6', e6='9bc4eb61d97f1214d0998bedf891eb4e8ff9e91d', d5='docs/bal01d5'),
 slots=[dict(id=s, nombre=SLOT_ES[s]) for s in ['hat', 'torso', 'instrument', 'necklace']],
 equipment=cat, recipes=[dict(id=r['id'], receta=r['receta'], expandido=r['expandido'], consume_equipo=r['consume_equipo']) for r in cat],
 unlockConditions=[dict(prenda=k, nodo=p['nodo'], etapa=p['etapa'], op='unlock', param='recipe.' + k, recipeLevel=1, coste=p['coste']) for k, p in PRENDAS.items()],
 effects=EFECTOS,
 effectScope=[dict(efecto=e['id'], afecta=e['accion'], excluye=e['excl'], momento=e['momento'], funcion=e['hook'], componentes=e['comp']) for e in EFECTOS],
 stackingRules=dict(prendas='Una sola prenda en Torso', mismo_parametro='Los bonos del mismo parámetro y ámbito se suman dentro de su grupo (equipo; investigación; artefactos)', entre_ambitos='Nunca se suman porcentajes de ámbitos distintos', grupos='Tres grupos como máximo se combinan por producto: equipo, investigación, artefactos; cada grupo se limita antes', instantanea='Descuentos al reservar; beneficios de resultado en instantánea al iniciar o programar'),
 limits=[dict(id=a, parametro=b, limite=c, origen=d) for a, b, c, d in LIMITES],
 migrationRules=[dict(caso=a, estado_actual=b, tratamiento=c) for a, b, c in MIGRACION],
 activities=ACT, matrizActividades={p: APL.get(p, {}) for p in PIEZAS}, paleontologia=paleo(), escenarios=[dict(id=a, nombre=b, contenido=c) for a, b, c, d in ESCENARIOS], medir=MEDIR, pruebas=PRUEBAS)
json.dump(cfg, open(os.path.join(OUT, '22-configuracion-d6.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# --- XLSX
wb = Workbook(); wb.remove(wb.active)
def sheet(n, rows):
    ws = wb.create_sheet(n[:31]); cols = list(rows[0].keys()); ws.append(cols)
    for c in ws[1]: c.font = Font(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor='5A4630'); c.alignment = Alignment(wrap_text=True, vertical='top')
    for r in rows: ws.append([J_(r[k]) for k in cols])
    for i, c in enumerate(cols, 1): ws.column_dimensions[ws.cell(1, i).column_letter].width = min(46, max(12, len(str(c)) + 4))
    ws.freeze_panes = 'A2'
for n, rr in (('Catálogo', cat), ('Auditoría', list(csv.DictReader(open(os.path.join(CSVD, 'auditoria.csv'), encoding='utf-8-sig')))), ('Ranuras', list(csv.DictReader(open(os.path.join(CSVD, 'ranuras.csv'), encoding='utf-8-sig')))), ('Prendas', prendas), ('Efectos', EFECTOS), ('Actividades', list(csv.DictReader(open(os.path.join(CSVD, 'actividades.csv'), encoding='utf-8-sig')))), ('Límites', list(csv.DictReader(open(os.path.join(CSVD, 'limites.csv'), encoding='utf-8-sig')))), ('Paleontología', paleo()), ('Escenarios', list(csv.DictReader(open(os.path.join(CSVD, 'escenarios.csv'), encoding='utf-8-sig')))), ('Migración', list(csv.DictReader(open(os.path.join(CSVD, 'migracion.csv'), encoding='utf-8-sig')))), ('Pruebas', PRUEBAS), ('Riesgos', list(csv.DictReader(open(os.path.join(CSVD, 'riesgos.csv'), encoding='utf-8-sig')))), ('Decisiones', list(csv.DictReader(open(os.path.join(CSVD, 'decisiones.csv'), encoding='utf-8-sig'))))):
    sheet(n, rr)
wb.save(os.path.join(OUT, '24-consolidado.xlsx'))
print('OK', len(cat), len(EFECTOS), len(PRUEBAS), len(os.listdir(CSVD)))
