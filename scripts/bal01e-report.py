"""Build BAL-01E observed cuts, paired effects and right-censored times."""
from collections import defaultdict
import csv
import json
import math
from pathlib import Path
import statistics
import sys

source=Path(sys.argv[1])
root=Path('docs/bal01e')
calibration=json.loads((root/'calibracion.json').read_text())
old=json.loads(Path('docs/bal01b3/resultados.json').read_text())
baseline=next(r for r in old['runs'] if r['policy']=='objetivos_prioridad' and r['seed']==29)
runs={('base',29,'regular'):dict(id='base',profile='regular',seed=29,days=30,
 tree=old['tree'],source='BAL-01B.3 e0222d25',result=baseline,configurationHash=calibration['configurationHashes']['base'])}
for file in sorted([*source.glob('*.json'),*source.glob('*.json.day*')]):
    record=json.loads(file.read_text())
    assert record['tree']==calibration['tree']
    record['checkpointOnly']=not file.name.endswith('.json')
    record['days']=record['result']['days']
    key=record['id'],record['seed'],record['profile']
    if key==('base',29,'regular'):
        for horizon,snapshot in record['result']['snapshots'].items():
            assert baseline['snapshots'][horizon]==snapshot
    if key not in runs or record['days']>runs[key]['days']:
        runs[key]=record
metrics=('discovered','identified','monographs','prestige','rank','regions','visited','research','money','knowledge','sightings','activeSeconds','offlineEligibleSeconds')
rows=[]
events=[]
for (config,seed,profile),doc in sorted(runs.items()):
    report=doc['result']
    trace=report.get('trace',[])
    partial=doc.get('checkpointOnly',False)
    for horizon,shot in report['snapshots'].items():
        cuts=[event for event in trace if event['at']<=shot['at'] and event.get('success')]
        notebook=[event for event in cuts if event['key']=='notebook']
        row=dict(config=config,profile=profile,seed=seed,horizon=horizon,checkpointOnly=partial,**{k:shot[k] for k in metrics})
        row['asiaParts']=shot['maps']['asia_map_piece']
        row['asiaMaps']=shot['maps']['asia_map']
        row['asiaAccredited']=None if partial else int(any(event['key']=='research:asia_1' for event in cuts))
        row['asiaVisited']=None if partial else int(any(event['key']=='travel' and event.get('continent')=='Asia' for event in cuts))
        row['notebookLibrasSpent']=None if partial else sum(max(0,event['before']['money']-event['after']['money']) for event in notebook)
        row['notebookKnowledgeSpent']=None if partial else sum(max(0,event['before']['knowledge']-event['after']['knowledge']) for event in notebook)
        row['publicationLibras']=None if partial else sum(max(0,event['after']['money']-event['before']['money']) for event in notebook)
        for channel in ('manual','auto','auto_active','auto_offline'):
            row[channel+'Sightings']=shot['searches'].get(channel,{}).get('sightings',0)
            row[channel+'Knowledge']=shot['searches'].get(channel,{}).get('knowledge',0)
        assert row['manualSightings']+row['autoSightings']==row['sightings']
        rows.append(row)
    if partial:
        continue
    stages={
        'primera identificación':[e for e in trace if e['key']=='notebook' and e.get('success')],
        'primera monografía':[e for e in trace if e['key']=='notebook' and e.get('success') and e['after']['prestige']>e['before']['prestige']],
        'rango 2':[e for e in trace if e['key']=='rank' and e.get('success')][:1],
        'rango 3':[e for e in trace if e['key']=='rank' and e.get('success')][1:2],
        'mapa de Asia':[e for e in trace if e['key']=='craft:asia_map' and e.get('success')],
        'acreditación de Asia':[e for e in trace if e['key']=='research:asia_1' and e.get('success')],
        'entrada a Asia':[e for e in trace if e['key']=='travel' and e.get('success') and e.get('continent')=='Asia']
    }
    start=report['sessions'][0]['start']
    cutoff=report['sessions'][-1]['end']
    for name,matching in stages.items():
        events.append(dict(config=config,profile=profile,seed=seed,event=name,observed=bool(matching),
          elapsedDays=(matching[0]['at']-start)/86400000 if matching else None,censoredAt=(cutoff-start)/86400000 if not matching else None))
keys=('config','profile','seed','horizon')
index={tuple(row[key] for key in keys):row for row in rows}
paired=[]
for row in rows:
    if row['config']=='base':
        continue
    base=index.get(('base',row['profile'],row['seed'],row['horizon']))
    if base:
        paired.append({**{k:row[k] for k in keys},
          **{k:row[k]-base[k] if row[k] is not None and base[k] is not None else None for k in metrics+('asiaParts','asiaAccredited','asiaVisited','notebookLibrasSpent','notebookKnowledgeSpent')}})
groups=defaultdict(list)
for row in rows:
    for metric,value in row.items():
        if metric not in keys and metric!='checkpointOnly' and value is not None:
            groups[(row['config'],row['profile'],row['horizon'],metric)].append(value)
def percentile(values,p):
    i=(len(values)-1)*p
    lower=math.floor(i)
    return values[lower]+(i-lower)*(values[math.ceil(i)]-values[lower])
summaries=[]
for (config,profile,horizon,metric),values in sorted(groups.items()):
    values.sort()
    summaries.append(dict(config=config,profile=profile,horizon=horizon,metric=metric,n=len(values),
        mean=statistics.mean(values),median=statistics.median(values),p05=percentile(values,.05),
        p25=percentile(values,.25),p75=percentile(values,.75),p95=percentile(values,.95),
        sd=statistics.stdev(values) if len(values)>1 else None,min=values[0],max=values[-1]))
curve=[]
for horizon in ('firstSession','day1','day3','day7','day14','day30'):
    line={config: float(statistics.median(groups[config,'regular',horizon,'monographs']))
     for config in ('base','C1','C4L','M3','Combinado') if groups.get((config,'regular',horizon,'monographs'))}
    if line:
        curve.append(dict(horizonte=horizon,**line))
tables={'Corridas':rows,'Agregados':summaries,'Pareadas':paired,'Hitos':events,'Curva':curve,
 'Mapas':json.loads((root/'mapas.json').read_text())}
for sheet,filename in [('Pruebas','pruebas-dirigidas.json'),('Automatización','automatizacion-prueba.json')]:
    path=root/filename
    if not path.exists() or not path.stat().st_size:
        continue
    table=json.loads(path.read_text())
    if type(table) is dict:
        for subgroup,subtable in table.items():
            if isinstance(subtable,list):
                tables[sheet+' '+subgroup]=subtable
    else:
        tables[sheet]=table
interaction_metrics=('identified','monographs','rank','money','knowledge','autoSightings',
    'asiaMaps','asiaAccredited','asiaVisited','notebookLibrasSpent','notebookKnowledgeSpent')
interactions=[]
for row in rows:
    if row['config']!='Combinado' or row['horizon']!='day7' or row['profile']!='regular':
        continue
    def sibling(config):
        return index.get((config,row['profile'],row['seed'],row['horizon']),{})
    for metric in interaction_metrics:
        values={config:sibling(config).get(metric) for config in ('base','C1','R4','A4','M3','Combinado')}
        baseline_value=values['base']
        delta=values['Combinado']-baseline_value if None not in (values['Combinado'],baseline_value) else None
        interactions.append(dict(seed=row['seed'],profile=row['profile'],horizon=row['horizon'],
            metric=metric,**values,combinedMinusBase=delta))
tables['Interacciones']=interactions
for title,filename in [('Decisiones','decisiones.csv')]:
    path=root/filename
    if path.exists():
        with path.open() as stream:
            tables[title]=list(csv.DictReader(stream))
for name,table in [('por-semilla',rows),('agregados',summaries),('pareadas',paired),('hitos',events),('interacciones',interactions),('curvas',curve)]:
    with (root/(name+'.csv')).open('w',newline='') as file:
        writer=csv.DictWriter(file,fieldnames=list(dict.fromkeys(key for row in table for key in row)),lineterminator='\n')
        writer.writeheader()
        writer.writerows(table)
(root/'resultados.json').write_text(json.dumps(dict(baseline=old['baseline'],tree=old['tree'],tables=tables,
 curve=curve,runs=list(runs.values())),ensure_ascii=False,separators=(',',':'))+'\n')
print(f'{len(runs)} ejecuciones distintas, {len(rows)} cortes, {len(paired)} comparaciones pareadas')
