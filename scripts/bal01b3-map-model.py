"""Exact stopping-time calculation for repeating a single eligible route."""
import csv
import json
import math
from pathlib import Path

source=json.loads(Path('docs/bal01geo/motor.json').read_text())['tables']['mapSources']
routes={row['id']:row for row in json.loads(Path('docs/bal01b/inventario-motor.json').read_text())['tables']['expeditions']}
equipment=('probabilityBase','probabilityFeatherCap','probabilitySturdyPack','probabilityBoth')
rows=[]
for route in source:
    if route['channel']!='rollLoot':
        continue
    spec=routes[route['route']]
    target=route['quantity']
    guaranteed=int(spec.get('sample')==route['fragment'])
    for item in equipment:
        probability=route[item]
        for mode,rolls,factor,shipyard in [('normal',1,1,1),('ampliada',2,2,.9)]:
            gains={guaranteed+k:math.comb(rolls,k)*probability**k*(1-probability)**(rolls-k)
                   for k in range(rolls+1)}
            # E[n] solves directly after isolating the zero-gain term.
            mean=[0.0]*(target+1)
            overshoot=[0.0]*(target+1)
            for missing in range(1,target+1):
                moving=sum(weight for amount,weight in gains.items() if amount)
                mean[missing]=(1+sum(weight*mean[max(0,missing-amount)] for amount,weight in gains.items() if amount))/moving
                overshoot[missing]=sum(weight*(overshoot[max(0,missing-amount)]+max(0,amount-missing))
                                       for amount,weight in gains.items() if amount)/moving
            pending=[1.0]+[0.0]*(target-1)
            quantiles={.05:None,.25:None,.5:None,.75:None,.95:None}
            day=0
            while quantiles[.95] is None:
                day+=1
                updated=[0.0]*target
                for have,mass in enumerate(pending):
                    for gain,weight in gains.items():
                        if have+gain<target:
                            updated[have+gain]+=mass*weight
                pending=updated
                for level,old in quantiles.items():
                    if old is None and 1-sum(pending)>=level:
                        quantiles[level]=day
            expected=mean[target]
            duration=math.floor(spec['seconds']*shipyard+.5)*factor
            rows.append(dict(fragment=route['fragment'],route=route['route'],mode=mode,equipment=item,
                perRoll=probability,rolls=rolls,guaranteed=guaranteed,atLeastOne=1-gains.get(0,0),
                meanVoyages=expected,p05=quantiles[.05],p25=quantiles[.25],p50=quantiles[.5],
                p75=quantiles[.75],p95=quantiles[.95],meanExtraOnLast=overshoot[target],
                meanSlotHours=expected*duration/3600,meanActiveLaunchHours=expected*18/3600,
                meanNetLibras=expected*(spec['prize']-spec['cost']*factor),
                meanNetKnowledge=expected*(spec['notes']-spec['knowledge']*factor)))
path=Path('docs/bal01b3')
with (path/'mapas-distribuciones.csv').open('w',newline='') as output:
    writer=csv.DictWriter(output,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)
(path/'mapas-distribuciones.json').write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':'))+'\n')
