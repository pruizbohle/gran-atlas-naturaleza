import csv,json,sys
from pathlib import Path
from collections import Counter
p=Path('docs/bal01e7')
def read(n):return json.loads((p/(n+'.json')).read_text())
def rows(n):return list(csv.DictReader((Path(sys.argv[1])/'23-csv'/(n+'.csv')).open(encoding='utf-8-sig')))
def write(n,a):
 with (p/(n+'.csv')).open('w') as f:
  w=csv.DictWriter(f,a[0],lineterminator='\n')
  w.writeheader()
  for r in a:w.writerow({k:json.dumps(v,ensure_ascii=False) if isinstance(v,dict) else v for k,v in r.items()})
d=read('d5')
m={r['id']:r for r in read('motor')['recipes']}
b={r['id'] for r in rows('ingredientes') if r['tipo']=='material básico'}
def expand(req):
 out=Counter()
 for k,v in req.items():
  if k in b:out[k]+=v
  else:
   assert not m[k].get('unique')
   for i,n in expand(m[k]['requires']).items():out[i]+=n*v
 return dict(out)
a=[]
for r in rows('recetas-historicas'):
 k=r['id']
 q=m[k]['requires']
 assert q==json.loads(r['requiere']) and expand(q)==json.loads(r['expandido'])
 assert bool(m[k].get('unique'))==(r['tipo']!='componente')
 t=next((x for x in d['reconstrucciones'] if x['id']==k),None)
 if m[k].get('unique'):assert t and q==t['receta_I'] and expand(q)==t['expandido_I']
 a.append(dict(id=k,tipo=r['tipo'],motor=q,expandido=expand(q),csv='OK',json='OK' if t else 'componente',anatomia=t['coherencia'] if t else ''))
assert len(a)==len(m)==44 and len({r['id'] for r in a})==44
write('compatibilidad',a)
c={r['id']:r for r in rows('niveles')}
assert len(c)==len(d['hitos_150'])==150
for t in d['hitos_150']:
 r=c[t['id']]
 assert r['reconstruccion']==t['reconstruccion'] and r['nivel']==t['nivel']
 for key,ext in [('requisitos_acumulados','expandido_acumulado'),('coste_incremental','expandido_incremental')]:
  assert json.loads(r[key])==t[key] and expand(t[key])==t[ext]==json.loads(r[ext])
write('niveles',d['hitos_150'])
for key in ('probabilidades','orientaciones','yacimientos'):
 ref=d[key]
 if isinstance(ref,dict):ref=[dict(id=k,**v) for k,v in ref.items()]
 tab=rows(key)
 assert len(tab)==len(ref)
 for row,t in zip(tab,ref):
  for k,v in t.items():
   value=row[k] if isinstance(v,str) else json.loads(row[k])
   assert value==v,(key,k,value,v)
