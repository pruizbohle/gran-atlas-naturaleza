# -*- coding: utf-8 -*-
"""Auditoría del catálogo BAL-01D (104 nodos) frente al motor. Solo lectura.
Uso: BAL01B_INVENTARIO=ruta/inventario-motor.json python3 audit_catalogo.py"""
import csv, json, os, re, collections
INV=os.environ.get('BAL01B_INVENTARIO','docs/bal01b/inventario-motor.json')
CAT=os.environ.get('BAL01D_CATALOGO','docs/bal01d/catalogo-investigaciones.csv')
T=json.load(open(INV,encoding='utf8'))['tables']
orig={n['id']:n for n in T['research']}
cat=list(csv.DictReader(open(CAT,encoding='utf-8-sig')))
byid={r['id']:r for r in cat}
def deps(r):
    s=r['dependencias'].strip()
    if not s or s.startswith('Ninguno'): return []
    return [x.strip() for x in re.split(r'[,;+]| y ',s) if x.strip() in byid or x.strip() in orig]
def odeps(n):
    out=[]
    for k in ('req',):
        if n.get(k): out.append(n[k])
    out+=n.get('reqAll',[]) or []
    return list(dict.fromkeys(out))
res={}
# 1 ids
res['historicos_en_catalogo']=[i for i in orig if i in byid]
res['historicos_ausentes']=[i for i in orig if i not in byid]
res['nuevos_que_chocan_con_id_historico']=[r['id'] for r in cat if r['id'].startswith('n_') and r['id'] in orig]
# 2 dependencias cambiadas
chg=[]
for i,n in orig.items():
    if i in byid:
        a=set(odeps(n)); b=set(deps(byid[i]))
        if a!=b: chg.append((i,sorted(a),sorted(b)))
res['dependencias_historicas_cambiadas']=chg
# 3 costes
cost=[]
for i,n in orig.items():
    if i in byid:
        m=int(float(byid[i]['coste_libras'] or 0)); k=int(float(byid[i]['coste_conocimiento'] or 0))
        if m!=n['money'] or k!=n['knowledge']: cost.append((i,n['money'],m,n['knowledge'],k))
res['costes_historicos_cambiados']=cost
res['reqItem']={i:(n.get('reqItem'),n.get('reqItemQty')) for i,n in orig.items() if n.get('reqItem')}
# 4 coste por continente
order=['Islas Británicas','Europa','Asia','África','Norteamérica','Sudamérica','Oceanía','Polos','Océanos','Océanos profundos','Fosas abisales']
agg=collections.OrderedDict((c,[0,0,0]) for c in order)
for r in cat:
    a=agg[r['continente']];a[0]+=1;a[1]+=int(float(r['coste_libras']));a[2]+=int(float(r['coste_conocimiento']))
res['coste_por_continente']=agg
json.dump(res,open(os.path.join(os.path.dirname(__file__),'..','auditoria-catalogo.json'),'w',encoding='utf8'),ensure_ascii=False,indent=1,default=list)
for k,v in res.items():
    print('##',k); print(json.dumps(v,ensure_ascii=False,default=list)[:1500])
