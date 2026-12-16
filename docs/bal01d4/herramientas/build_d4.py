# -*- coding: utf-8 -*-
"""BAL-01D.4 · genera CSV, JSON, XLSX y valida la adenda. Uso: BAL01_RAIZ=. python3 docs/bal01d4/herramientas/build_d4.py"""
import csv, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from d4_datos import *
from d4_texto import *
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
OUT = os.path.join(RAIZ, 'docs/bal01d4'); CSVD = os.path.join(OUT, '20-csv'); os.makedirs(CSVD, exist_ok=True)
def wcsv(name, rows, cols=None):
    cols = cols or list(rows[0].keys())
    with open(os.path.join(CSVD, name), 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.DictWriter(f, fieldnames=cols, extrasaction='ignore'); w.writeheader()
        for r in rows: w.writerow({k:(json.dumps(v,ensure_ascii=False) if isinstance(v,(dict,list)) else v) for k,v in r.items()})
    return rows
def fmt_dur(s): return ('%d s'%s) if s<120 else ('%d min'%(s//60)) if s<7200 else ('%g h'%(s/3600))

# ---------- Validaciones de la adenda ----------
d3 = cargar_d3(); nodos = {n['id']:n for n in d3['nodos']}
assert len(nodos)==94, len(nodos)
for n in ADENDA_NUEVOS: assert n['id'] not in nodos
for a in ADENDA_AJUSTES: assert a['id'] in nodos, a['id']
todos = dict(nodos); todos.update({n['id']:n for n in ADENDA_NUEVOS})
# dependencias nuevas
dep_extra = {'n_logistica_1':['d4_campanas']}
def deps(i): return list(todos[i].get('deps',[]))+dep_extra.get(i,[])
for i in todos:
    for d in deps(i): assert d in todos, (i,d)
vis=set(); pila=set()
def dfs(i):
    assert i not in pila, 'ciclo '+i
    if i in vis: return
    pila.add(i)
    for d in deps(i): dfs(d)
    pila.discard(i); vis.add(i)
for i in todos: dfs(i)
# orden de etapas respetado
for i,n in todos.items():
    for d in deps(i):
        assert IDX[todos[d]['etapa']] <= IDX[n['etapa']], (i,d)
TOTAL = len(todos); assert 90 <= TOTAL <= 100, TOTAL
# pesos
for mid,m in MOD.items():
    for oid,o in m.get('obj',{}).items(): assert abs(sum(o['w'].values())-1)<1e-9,(mid,oid)
# cada investigación habilitante existe y su etapa coincide con la modalidad
for mid,m in MOD.items():
    if m['inv'].startswith('('): continue
    assert m['inv'] in todos, m['inv']; assert todos[m['inv']]['etapa']==m['etapa'],(mid,m['inv'])

# ---------- Modalidades ----------
mod_rows=[]
for mid,m in MOD.items():
    ex = esperado(mid) or {}
    dmin,dmax,dfix = m['dur']
    mod_rows.append(dict(id=mid,nombre=m['nombre'],descripcion=m['desc'],investigacion_habilitante=m['inv'],etapa_disponibilidad=m['etapa'],instalacion=m['inst'],
        duracion_min_s=dmin,duracion_max_s=dmax,duracion_ref_s=dfix or '',coste_libras=m['costeL'] if m['costeL'] is not None else 'vigente',coste_conocimiento=m['costeK'] if m['costeK'] is not None else 'vigente',
        recursos=json.dumps(m['mats'],ensure_ascii=False),huecos=m['slots'],objetivos='; '.join(o['nombre'] for o in m.get('obj',{}).values()) or m['objetivos'][0],
        tiradas_material=m['rolls'] if m['rolls'] is not None else 'vigente',tiradas_cartograficas_max=max([o.get('cart',0) for o in m.get('obj',{}).values()] or [m['cart_tiradas']]),
        retorno_libras=m['ret'] if m['ret'] is not None else 'vigente',retorno_conocimiento=m['k'] if m['k'] is not None else 'vigente',condiciones=m['cond'],especializacion=m['espec'],
        beneficio_esperado='; '.join('%s: valor %s / coste %s (×%s)'%(k,v['valor_total'],v['coste_total'],v['ratio']) for k,v in ex.items()) or 'Sin cambios',
        informe='Entrada consolidada del informe de resultados'))
wcsv('modalidades.csv',mod_rows)
rec=[]; 
for mid,m in MOD.items():
    for oid,o in m.get('obj',{}).items():
        for it,p in o['w'].items():
            rec.append(dict(modalidad=mid,objetivo=oid,objetivo_nombre=o['nombre'],especializacion=o['esp'],objeto=it,nombre=NOMBRE[it],probabilidad_por_tirada=p,tiradas=m['rolls'],esperado_unidades=round(p*m['rolls'],2),precio_ref=PRECIO[it],valor_esperado=round(p*m['rolls']*PRECIO[it],1)))
wcsv('recompensas.csv',rec)
cost=[]
for mid,m in MOD.items():
    if m['costeL'] is None: continue
    for oid,v in esperado(mid).items():
        desc=min([DESCUENTO_EXP_OC.get(mid,1),DESCUENTO_LOGISTICA.get(mid,1)])
        cost.append(dict(modalidad=mid,objetivo=oid,duracion_h=v['h'],libras=m['costeL'],libras_con_descuento=round(m['costeL']*desc),conocimiento=m['costeK'],materiales=json.dumps(m['mats'],ensure_ascii=False),
          valor_materiales_coste=val_mats(m['mats']),coste_total=v['coste_total'],retorno_libras=m['ret'],valor_materiales_recompensa=v['valor_mats'],valor_total=v['valor_total'],neto=v['neto'],ratio=v['ratio'],neto_por_hora=v['neto_h'],cart_esperada=v['cart_esp'],cart_max=v['cart_max']))
wcsv('costes.csv',cost)
dur=[dict(modalidad=mid,nombre=m['nombre'],min_s=m['dur'][0],max_s=m['dur'][1],ref_s=m['dur'][2] or '',min=fmt_dur(m['dur'][0]),max=fmt_dur(m['dur'][1])) for mid,m in MOD.items()]
wcsv('duraciones.csv',dur)
unl=[dict(modalidad=mid,nombre=m['nombre'],investigacion=m['inv'],nombre_investigacion=m['inv_nombre'],etapa=m['etapa'],continente_referencia=m['etapa'],visitar_habilita='Sí (disponibilidad de la investigación)' if not m['inv'].startswith('(') else 'No aplica',
     comprar_habilita='Sí',nivel_instalacion_requerido='Ninguno (la instalación solo da capacidad)',permanente='Sí: no se pierde al volver a continentes anteriores') for mid,m in MOD.items()]
wcsv('desbloqueos.csv',unl)
# adenda
ad=[]
for n in ADENDA_NUEVOS:
    r=dict(n); r['deps']=';'.join(n['deps']); r['magnitud']=json.dumps(n['magnitud'],ensure_ascii=False); ad.append(r)
wcsv('adenda-nodos-nuevos.csv',ad,['id','nombre','familia','etapa','visita','libras','conocimiento','tier','efecto','deps','just','evento','magnitud','estado','clase'])
wcsv('adenda-ajustes.csv',ADENDA_AJUSTES)
json.dump(dict(version='BAL-01D.4 adenda',nota='Adenda al catálogo D.3; no sobrescribe docs/bal01d3.',nodos_base=94,nodos_nuevos=ADENDA_NUEVOS,ajustes=ADENDA_AJUSTES,dependencias_añadidas=dep_extra,total=TOTAL),
  open(os.path.join(OUT,'06-adenda-catalogo-d3.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
# colas
cols=[]
for f,cap in CAP.items():
    for i,l in enumerate(NIVELES):
        q=COLA_INST[i]; qs=COLA_SLOT[i]*cap[i]
        cols.append(dict(instalacion=f,nivel=l,huecos=cap[i],cola_recomendada_por_instalacion=q,cola_hipotesis_por_hueco=COLA_SLOT[i],cola_total_si_por_hueco=qs,programadas_maximas_recomendada=cap[i]+q,programadas_maximas_por_hueco=cap[i]+qs))
wcsv('colas.csv',cols)
off=[dict(nivel=n,limite_h=h,desbloqueo=u) for n,h,u in OFF]; wcsv('offline.csv',off)
wcsv('offline-ausencias.csv',offline_tabla()); wcsv('ausencias-actividades.csv',ausencias())
wcsv('estados.csv',[dict(n=a,estado=b,campo=c,descripcion=d,cancelable=e) for a,b,c,d,e in ESTADOS])
wcsv('transiciones.csv',[dict(id=a,desde=b,hasta=c,disparador=d,guardas=e,efectos=f) for a,b,c,d,e,f in TRANS])
wcsv('eventos.csv',[dict(evento=a,descripcion=b,parametros=c) for a,b,c in EVENTOS])
wcsv('pruebas.csv',PRUEBAS); wcsv('integracion.csv',[dict(elemento=a,origen=b,estado=c,relacion=d,nota=e) for a,b,c,d,e in INTEG])
wcsv('auditoria-actividades.csv',AUD,AUD_CAMPOS); wcsv('perfiles.csv',perfiles()); wcsv('cartografia.csv',cart_tabla())
# ---------- JSON consolidado ----------
cfg = dict(version='BAL-01D.4 configuración propuesta', aviso='Valores propuestos [H]; no aprobados; no modifican el motor.', fuentes=['docs/bal01d3/catalogo-finalista.json','BAL-01E.5 (Codex)'],
  modalidades={mid:dict(m, dur=list(m['dur']), esperado=esperado(mid)) for mid,m in MOD.items()},
  descuentos=dict(n_exp_oc=DESCUENTO_EXP_OC, n_logistica_1=DESCUENTO_LOGISTICA),
  cartografia=dict(piezas_por_mapa=10,tope=10,p_directa=P_CART,p_extra=P_EXTRA,presupuesto_dia=CART_PRESUPUESTO_DIA,tabla=cart_tabla(),regla='Una tirada cartográfica solo se hace si el mapa objetivo no está completo; las piezas acreditadas son min(tiradas, 10 − poseídas).'),
  extraordinarios_prenorteamerica=dict(modalidades=['mod_extendida','mod_nocturna'],probabilidad_por_operacion=0.005,tabla={'fossil_skull':0.5,'fossil_amber':0.5},salta_filtro_e5=True,relictos=False),
  colas=dict(por='instalacion',niveles=NIVELES,cola=COLA_INST,capacidad=CAP,capacidad_nodos=CAP_NODO,reserva='anticipada',cancelacion=dict(programada='reembolso 100 %',en_ejecucion='proporcional al tiempo restante',liquidada='no cancelable')),
  offline=dict(niveles=[dict(nombre=n,horas=h,desbloqueo=u) for n,h,u in OFF],reloj_pasivo='limitado',reloj_actividades='sin límite; por marcas absolutas',sitios_motor=['app.js:4','app.js:5842','app.js:5862','app.js:5932','app.js:9896','app.js:10126']),
  estados=[dict(n=a,estado=b,campo=c) for a,b,c,d,e in ESTADOS], transiciones=[dict(id=a,desde=b,hasta=c,disparador=d,guardas=e,efectos=f) for a,b,c,d,e,f in TRANS],
  eventos=[dict(evento=a,parametros=c) for a,b,c in EVENTOS],
  registro_actividad=['id','facility','modality','objective','scheduledAt','plannedStartAt','startedAt','plannedEndAt','endedAt','settledAt','committed','reservationId','seed','rewards','settlementState','reportState','queueOrder','source','reportId'],
  persistencia=dict(ledger='activityLedger.settledIds (unión de excavationSettled, relictSurveySettled, prospections.settled, voyageSettled, commerce receipts)',informes_max=30,entradas_max=200),
  dependencias=dep_extra, pruebas=PRUEBAS, integracion=[dict(elemento=a,origen=b,estado=c,relacion=d) for a,b,c,d,e in INTEG], perfiles=perfiles(), ausencias=ausencias())
json.dump(cfg,open(os.path.join(OUT,'19-configuracion-d4.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
# ---------- XLSX ----------
wb=Workbook(); wb.remove(wb.active)
def sheet(name,rows):
    ws=wb.create_sheet(name[:31]); cols=list(rows[0].keys()); ws.append(cols)
    for c in ws[1]: c.font=Font(bold=True,color='FFFFFF'); c.fill=PatternFill('solid',fgColor='3F5B3C'); c.alignment=Alignment(wrap_text=True,vertical='top')
    for r in rows: ws.append([json.dumps(r[k],ensure_ascii=False) if isinstance(r[k],(dict,list)) else r[k] for k in cols])
    for i,c in enumerate(cols,1): ws.column_dimensions[ws.cell(1,i).column_letter].width=min(60,max(12,len(str(c))+4))
    ws.freeze_panes='A2'
sheet('Modalidades',mod_rows); sheet('Costes',cost); sheet('Recompensas',rec); sheet('Duraciones',dur); sheet('Desbloqueos',unl)
sheet('Adenda nodos',ad); sheet('Adenda ajustes',ADENDA_AJUSTES); sheet('Colas',cols); sheet('Offline',off); sheet('Ausencias offline',offline_tabla()); sheet('Ausencias actividades',ausencias())
sheet('Perfiles',perfiles()); sheet('Cartografia',cart_tabla())
sheet('Estados',[dict(n=a,estado=b,campo=c,descripcion=d,cancelable=e) for a,b,c,d,e in ESTADOS]); sheet('Transiciones',[dict(id=a,desde=b,hasta=c,disparador=d,guardas=e,efectos=f) for a,b,c,d,e,f in TRANS])
sheet('Pruebas',PRUEBAS); sheet('Integracion',[dict(elemento=a,origen=b,estado=c,relacion=d,nota=e) for a,b,c,d,e in INTEG]); sheet('Auditoria',AUD)
wb.save(os.path.join(OUT,'21-consolidado.xlsx'))
json.dump(dict(nodos_total=TOTAL,modalidades=len(MOD),pruebas=len(PRUEBAS),csv=sorted(os.listdir(CSVD))),open(os.path.join(OUT,'resumen.json'),'w'),ensure_ascii=False,indent=1)
print('OK',TOTAL,len(PRUEBAS),len(os.listdir(CSVD)))
