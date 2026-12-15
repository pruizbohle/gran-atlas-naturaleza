"""Aggregate completed seed files without treating missing targets as observations."""
import argparse
import csv
import json
import math
import statistics
from collections import defaultdict
from pathlib import Path

parser=argparse.ArgumentParser()
parser.add_argument('directory', type=Path)
parser.add_argument('design_hypotheses', type=Path)
parser.add_argument('destination', type=Path)
parser.add_argument('files', nargs='+',type=Path)
args=parser.parse_args()
docs=[json.loads(file.read_text()) for file in args.files]
engine={(d['baseline'],d['tree']) for d in docs}
assert len(engine)==1
baseline,tree=engine.pop()
runs={}
for doc in docs:
    for run in doc['runs']:
        key=(run['profile'],run['seed'])
        prior=runs.get(key)
        if prior is None or run['days']>prior['days']:
            runs[key]=run

def quantile(values,p):
    position=(len(values)-1)*p
    low,high=math.floor(position),math.ceil(position)
    return values[low]+(values[high]-values[low])*(position-low)

rows=[]
for (profile,seed),run in sorted(runs.items()):
    for horizon,snapshot in run['snapshots'].items():
        for metric,value in snapshot.items():
            if metric!='at' and isinstance(value,(int,float)):
                rows.append(dict(profile=profile,seed=seed,horizon=horizon,metric=metric,value=value))
buckets=defaultdict(list)
for row in rows:
    buckets[(row['profile'],row['horizon'],row['metric'])].append(row['value'])
stats=[]
for (profile,horizon,metric),values in sorted(buckets.items()):
    values.sort()
    stats.append(dict(profile=profile,horizon=horizon,metric=metric,n=len(values),mean=statistics.mean(values),
        median=statistics.median(values),p05=quantile(values,.05),p25=quantile(values,.25),
        p75=quantile(values,.75),p95=quantile(values,.95),min=values[0],max=values[-1],
        sd=statistics.stdev(values) if len(values)>1 else None))
targets={'5min':(3,6),'firstSession':(12,20),'day1':(35,55),'day3':(80,110),'day7':(150,200),'day14':(250,310),'day30':(400,470),'day60':(580,660),'day90':(720,800),'day180':(900,950),'day365':(980,1000)}
comparison=[]
for horizon,(minimum,maximum) in targets.items():
    observed=buckets.get(('regular',horizon,'discovered'),[])
    comparison.append(dict(horizon=horizon,minimum=minimum,maximum=maximum,n=len(observed),
        median=statistics.median(observed) if observed else None,
        shareInBand=sum(minimum<=n<=maximum for n in observed)/len(observed) if observed else None))
hypotheses=[]
for line in args.design_hypotheses.read_text().splitlines():
    if not line.startswith('| H-'):
        continue
    key,hypothesis,measure,*_=map(str.strip,line.strip('|').split('|'))
    classification='Evidencia insuficiente'
    basis='Horizonte, políticas o instrumentación insuficientes para la conclusión.'
    if key=='H-17':
        classification='Parcialmente respaldada'
        basis='Compra ordinaria por £30 tras Astillero, demostrada en PALEO-01. Refuta que no exista una fuente ordinaria. Su fluidez sigue abierta.'
    if key=='H-15':
        classification='Parcialmente respaldada'
        basis='El caso PALEO-01 reprodujo 2497 excavaciones. Falta estimar la distribución con el mismo protocolo.'
    if key in {'H-13','H-25','H-26','H-28'}:
        classification='No evaluable con la simulación actual'
        basis='La cohorte temprana carece de la medición específica de uso e impacto exigida.'
    hypotheses.append(dict(id=key,hypothesis=hypothesis,measure=measure,classification=classification,basis=basis))
assert len(hypotheses)==29

curve=[dict(Horizonte=row['horizon'],Mediana=row['median']) for row in comparison if row['median'] is not None]
tables={'Por semilla':rows,'Agregados':stats,'Objetivos':comparison,'Hipótesis':hypotheses,'Curva':curve}
args.destination.parent.mkdir(parents=True,exist_ok=True)
args.destination.write_text(json.dumps(dict(baseline=baseline,tree=tree,tables=tables,curve=curve),ensure_ascii=False,indent=2)+'\n')
for name,table in [('por-semilla',rows),('agregados',stats),('objetivos',comparison),('hipotesis',hypotheses)]:
    with (args.directory/(name+'.csv')).open('w',newline='') as out:
        writer=csv.DictWriter(out,fieldnames=table[0])
        writer.writeheader()
        writer.writerows(table)
