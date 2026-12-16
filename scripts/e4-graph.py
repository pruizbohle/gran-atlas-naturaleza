from pathlib import Path
import csv,json,graphlib
D=Path('docs/bal01e4')
load=lambda k:json.loads((D/(k+'.json')).read_text())
motor=load('motor')
stages=load('etapas')
edges=[]
def edge(a,b,kind='requiere',n=1):
 edges.append(dict(requisito=a,destino=b,tipo=kind,cantidad=n))
def cost(node,r):
 for k in ['money','knowledge','prestige']:
  if r.get(k):edge(k,node,'umbral' if k=='prestige' else 'gasto',r[k])
def visit(i):return 'visita '+stages[i]['name']
for r in load('arbol'):
 i=r['id']
 edge(visit(r['stage']),i)
 for x in r['req']:edge(x,i)
 if r.get('item'):edge(r['item'],i)
 cost(i,r)
for f in load('instalaciones'):
 node=f['id']+str(f['level'])
 edge(visit(f['stage']),node)
 if f['level']>1:edge(f['id']+str(f['level']-1),node)
 if f['id']=='shipyard':edge('astillero',node)
 if f['requires']['societyRank']:edge('rango '+str(f['requires']['societyRank']),node)
 cost(node,{**f['cost'],**f['requires']})
for r in motor['ranks']:
 node='rango '+str(r['level'])
 if r['level']>1:edge('rango '+str(r['level']-1),node)
 for k,n in r['requires'].items():edge('métrica '+k,node,'umbral',n)
for i,r in motor['recipes'].items():
 edge('workshop'+str(r.get('minWorkshop',1)),i)
 for k,n in r.get('requires',{}).items():edge(k,i,'conservar' if i=='world_map' else 'consumir',n)
for k,n in dict(oceanic_quadrant=3,polar_coat=6,sounding_kit=8).items():edge(visit(n),k)
for r in motor['voyages']:
 v=r['id']
 edge('shipyard1',v)
 cost(v,dict(money=r['cost'],knowledge=r['knowledge'],prestige=r['required']))
 for k in ['reqResearch','mapItem']:
  if r.get(k):edge(r[k],v)
 if r.get('routeReq'):edge('rutas_'+str(r['routeReq']),v)
for r in load('rutas'):
 node=r['map']+'_piece'
 edge(r['route'],node,'alternativa dirigida',r['p'])
for k in 'ancient_coin map_fragment polished_lens brass_shard parchment_scrap animal_trace carved_wood old_ink pressed_flower'.split():edge('coast',k,'botín posible')
for k in ['beaver_tail_scale','owl_feather','otter_whisker','wolf_tooth']:edge('gabinete_1',k,'encuentro elegible')
gates=list(csv.DictReader(open('docs/bal01geo/geographicGates.csv')))
for i,r in enumerate(gates):
 if i==0:edge('prestige',visit(1),'umbral',1);continue
 dest=['','asia_1','africa_1','norteamerica_1','sudamerica_1','oceania_1','polos_1','mares_superficiales_1','exploracion_profunda_1','exploracion_abisal_1'][i]
 if i<=6:edge(visit(i),list(motor['recipes']['world_map']['requires'])[i-1]+'_piece')
 for item in json.loads(r['items'])+([r['cartography']] if r['cartography'] else []):edge(item,dest)
 gate='región '+r['continent']
 edge(dest,gate);edge('prestige',gate,'umbral',int(r['initial']));edge(gate,visit(i+1),'viaje de Campo')
for r in motor['sites']:
 edge('excavations1',r['id']);edge('región '+r['region'],r['id'])
 if r.get('reqResearch'):edge(r['reqResearch'],r['id'])
 cost(r['id'],r)
for i in range(11):edge(visit(i),stages[i]['module'],'habilita')
graph={}
for e in edges:graph.setdefault(e['destino'],set()).add(e['requisito'])
print(len(edges),len(list(graphlib.TopologicalSorter(graph).static_order())))
with (D/'grafo.csv').open('w') as f:
 w=csv.DictWriter(f,fieldnames=edges[0],lineterminator='\n');w.writeheader();w.writerows(edges)
