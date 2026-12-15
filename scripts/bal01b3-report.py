"""Package the frozen BAL-01B.3 runs and compare them with the prior policies."""
from collections import defaultdict
from pathlib import Path
import csv
import json
import math
import statistics
import sys

workspace=Path(sys.argv[1])
out=Path('docs/bal01b3')
historical=json.loads(Path('docs/bal01geo/comparacion.json').read_text())
paths=[
 *(workspace/f'original-{seed}-clock.json' for seed in (29,31)),
 *(workspace/f'objetivos-{seed}-reserva.json' for seed in (29,31))
]
paths.extend(sorted(path for path in (workspace/'day1').glob('*.json') if '.checkpoint-' not in path.name))
for seed,extensions in [(29,(30,14)),(31,(7,))]:
    longer=next((workspace/f'objetivos-{seed}-dia{days}.json' for days in extensions
                 if (workspace/f'objetivos-{seed}-dia{days}.json').exists()),None)
    if longer is not None:
        paths.remove(workspace/f'objetivos-{seed}-reserva.json')
        paths.append(longer)
priority=workspace/'objetivos_prioridad-29-dia30.json'
if priority.exists():
    paths.append(priority)
data=[json.loads(path.read_text()) for path in paths]
assert all(doc['tree']==historical['tree'] for doc in data)
runs=[doc['result'] for doc in data]+[run for run in historical['runs'] if run['policy']!='original']
rows=[]
metrics=('sightings','discovered','identified','monographs','prestige','rank','research','regions','visited',
 'money','knowledge','activeSeconds','offlineEligibleSeconds','offlineDiscardedSeconds')
for run in runs:
    for horizon,reading in run['snapshots'].items():
        row=dict(policy=run['policy'],seed=run['seed'],horizon=horizon)
        row.update({key:reading[key] for key in metrics})
        for channel in ('manual','auto','auto_active','auto_offline','auto_processed_active','auto_processed_offline'):
            for metric in ('attempts','sightings','knowledge'):
                row[channel+'_'+metric]=reading['searches'].get(channel,{}).get(metric)
        row['asiaPieces']=reading['maps']['asia_map_piece']
        row['asiaMap']=reading['maps']['asia_map']
        assert row['sightings']==(row['manual_sightings'] or 0)+(row['auto_sightings'] or 0)
        if row['auto_active_sightings'] is not None or row['auto_offline_sightings'] is not None:
            assert row['auto_sightings']==(row['auto_active_sightings'] or 0)+(row['auto_offline_sightings'] or 0)
        rows.append(row)
by_run={(row['policy'],row['seed'],row['horizon']):row for row in rows}
paired=[]
for row in rows:
    if row['policy'] not in ('objetivos','objetivos_prioridad'):
        continue
    peer=by_run.get(('original',row['seed'],row['horizon']))
    if peer is None:
        continue
    paired.append(dict(policy=row['policy'],seed=row['seed'],horizon=row['horizon'],
      **{metric:row[metric]-peer[metric] for metric in ('discovered','identified','monographs','prestige','research','regions','money','knowledge','asiaPieces')}))
grouped=defaultdict(list)
for row in rows:
    for key,value in row.items():
        if key not in {'policy','seed','horizon'} and value is not None:
            grouped[row['policy'],row['horizon'],key].append(value)

def percentile(values,fraction):
    position=(len(values)-1)*fraction
    lower=math.floor(position)
    return values[lower]+(position-lower)*(values[math.ceil(position)]-values[lower])

stats=[]
for (policy,horizon,key),values in sorted(grouped.items()):
    values.sort()
    stats.append(dict(policy=policy,horizon=horizon,metric=key,n=len(values),
      mean=statistics.mean(values),median=statistics.median(values),p05=percentile(values,.05),
      p25=percentile(values,.25),p75=percentile(values,.75),p95=percentile(values,.95),
      min=values[0],max=values[-1],sd=statistics.stdev(values) if len(values)>1 else None))

curve=[]
for horizon in ('5min','firstSession','day1','day3','day7','day14','day30'):
    line={policy:statistics.median(values) for policy in
        ('original','equilibrada','geografica','objetivos','objetivos_prioridad')
        if (values:=grouped.get((policy,horizon,'identified')))}
    if line:
        curve.append(dict(horizonte=horizon,**line))
absence=json.loads((out/'ausencias.json').read_text())
automation=json.loads((out/'automatizacion.json').read_text())['rows']
maps=json.loads((out/'mapas-distribuciones.json').read_text())
milestones=[]
for run in runs:
    trace=run.get('trace',[])
    start=run['sessions'][0]['start']
    finish=run['sessions'][-1]['end']
    predicates={
        'primera monografía':lambda e:e['key']=='notebook' and e['after']['prestige']>e['before']['prestige'],
        'primer ascenso':lambda e:e['key']=='rank',
        'fabricación de mapa de Asia':lambda e:e['key']=='craft:asia_map',
        'compra de Cartografía de Asia':lambda e:e['key']=='research:asia_1',
        'viaje a Asia':lambda e:e['key']=='travel' and e.get('continent')=='Asia'
    }
    for label,predicate in predicates.items():
        event=next((e for e in trace if e.get('success') and predicate(e)),None)
        milestones.append(dict(policy=run['policy'],seed=run['seed'],event=label,
          status='observado' if event else 'censurado',
          daysSinceFirstSession=(event['at']-start)/86400000 if event else None,
          observedThroughDays=(finish-start)/86400000))
blocks=[]
for run in runs:
    for event in run.get('trace',[]):
        if event['key']!='objective_blocked':
            continue
        info=event.get('blocker') or {}
        balance=event['balance']
        session=run['sessions'][event['session']-1]
        seconds=(session['end']-event['at'])/1000-25
        reasons=[]
        if seconds<48:
            reasons.append('presupuesto de sesión')
        if info.get('requirements'):
            reasons.append('investigación previa')
        if info.get('item') and info.get('itemCount',0)<1:
            reasons.append('objeto pendiente')
        if balance['money']<info.get('moneyRequired',0):
            reasons.append('libras o reserva de la política')
        if balance['knowledge']<info.get('knowledgeRequired',0):
            reasons.append('conocimiento')
        blocks.append(dict(policy=run['policy'],seed=run['seed'],virtualTime=event['at'],
            session=event['session'],region=event['region'],nextResearch=event.get('nextResearch'),
            decisionSecondsLeft=seconds,money=balance['money'],knowledge=balance['knowledge'],
            prestige=balance['prestige'],reasons=' / '.join(reasons) or 'requisito no atribuido'))
with (out/'prestigio.csv').open() as source:
    prestige=list(csv.DictReader(source))
with (out/'conocimiento-fuentes.csv').open() as source:
    knowledge_sources=list(csv.DictReader(source))
with (out/'transiciones.csv').open() as source:
    transitions=list(csv.DictReader(source))
tables={'Transiciones':transitions,'Fuentes de conocimiento':knowledge_sources,'Curva':curve,'Por semilla':rows,'Diferencias pareadas':paired,'Agregados':stats,'Automatización':automation,
        'Ausencias':absence,'Bloqueos':blocks,'Hitos':milestones,'Mapas':maps,'Prestigio':prestige}
for name,table in [('por-semilla',rows),('agregados',stats),('automatizacion',automation),('ausencias',absence),('bloqueos',blocks),('diferencias-pareadas',paired),('hitos',milestones)]:
    with (out/(name+'.csv')).open('w',newline='') as target:
        writer=csv.DictWriter(target,fieldnames=list(table[0]))
        writer.writeheader()
        writer.writerows(table)
(out/'resultados.json').write_text(json.dumps(dict(baseline=historical['baseline'],tree=historical['tree'],
    curve=curve,tables=tables,runs=runs),ensure_ascii=False,separators=(',',':'))+'\n')
