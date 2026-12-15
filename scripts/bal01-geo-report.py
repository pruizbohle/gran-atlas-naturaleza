"""Extract comparable observations and preserve absent milestones."""
import argparse
from collections import defaultdict
import csv
import json
from pathlib import Path
import statistics

parser=argparse.ArgumentParser()
parser.add_argument('runs',type=Path)
parser.add_argument('out',type=Path)
args=parser.parse_args()
runs={}
for file in sorted(args.runs.glob('*.json')):
    data=json.loads(file.read_text())
    run=data['result']
    key=(data['policy'],run['seed'])
    if key not in runs or run['days']>runs[key][1]['days']:
        runs[key]=(data['tree'],dict(run,policy=data['policy']))
rows=[]
groups=defaultdict(list)
for (policy,seed),(tree,run) in sorted(runs.items()):
    for horizon,shot in run['snapshots'].items():
        row={k:shot[k] for k in ('discovered','identified','sightings','monographs','regions','visited','research','rank','prestige','money','knowledge','activeSeconds','offlineEligibleSeconds','offlineDiscardedSeconds')}
        for channel in ('manual','auto'):
            for metric in ('attempts','encounters','multiSpecies','sightings','knowledge','helpersMax','knowledgeMultiplierMax'):
                row[channel+'_'+metric]=shot['searches'].get(channel,{}).get(metric,0)
        for channel in ('manual','auto'):
            attempts=row[channel+'_attempts']
            row[channel+'_sightingsPerAttempt']=row[channel+'_sightings']/attempts if attempts else None
            row[channel+'_knowledgePerAttempt']=row[channel+'_knowledge']/attempts if attempts else None
            sightings=row[channel+'_sightings']
            row[channel+'_knowledgePerSighting']=row[channel+'_knowledge']/sightings if sightings else None
        row['searchKnowledge']=row['manual_knowledge']+row['auto_knowledge']
        row['sightingsResidual']=row['sightings']-row['manual_sightings']-row['auto_sightings']
        row.update(shot['maps'])
        rows.append(dict(policy=policy,seed=seed,horizon=horizon,**row))
        groups[policy,horizon].append(row)
stats=[]
for (policy,horizon),cohort in sorted(groups.items()):
    for metric in (k for k in cohort[0] if k not in ('policy','seed','horizon')):
        values=sorted(row[metric] for row in cohort if row[metric] is not None)
        if not values:
            continue
        def percentile(p):
            pos=p*(len(values)-1)
            lo=int(pos)
            return values[lo]+(pos-lo)*(values[min(lo+1,len(values)-1)]-values[lo])
        stats.append(dict(policy=policy,horizon=horizon,metric=metric,n=len(values),
          mean=statistics.mean(values),median=statistics.median(values),p05=percentile(.05),
          p25=percentile(.25),p75=percentile(.75),p95=percentile(.95),
          min=values[0],max=values[-1],sd=statistics.stdev(values) if len(values)>1 else None))
matrix=[]
for key in sorted(runs):
    _,run=runs[key]
    last=run['final']
    matrix.append(dict(policy=key[0],seed=key[1],days=run['days'],
        asiaUnlocked='Asia' in last['continents'],asiaMap=last['maps']['asia_map']>0,
        asiaPieces=last['maps']['asia_map_piece']))
curves=[]
for horizon in ('5min','firstSession','day1','day3','day7'):
    series={name:groups.get((name,horizon),[]) for name in ('original','equilibrada','geografica')}
    if all(series.values()):
        curves.append(dict(Horizonte=horizon,**{name:statistics.median(r['discovered'] for r in group) for name,group in series.items()}))
inventory=json.loads((args.out/'motor.json').read_text())
tables={'Curva':curves,'Por corrida':rows,'Agregados':stats,'Hitos cartográficos':matrix,**inventory['tables']}
result=dict(baseline=inventory['reference'],tree=inventory['tree'],curve=curves,tables=tables,
    runs=[run for _,run in runs.values()])
(args.out/'comparacion.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':'))+'\n')
for name,table in [('corridas',rows),('agregados',stats),('hitos-cartograficos',matrix)]:
    with (args.out/(name+'.csv')).open('w',newline='') as file:
        writer=csv.DictWriter(file,fieldnames=list(table[0]))
        writer.writeheader()
        writer.writerows(table)
