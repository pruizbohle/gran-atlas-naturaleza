"""Exact stopping-time calculation for repeating a single eligible route."""
import csv
import json
import math
from pathlib import Path

source=json.loads(Path('docs/bal01geo/motor.json').read_text())['tables']['mapSources']
map_order=['asia_map','africa_map','north_america_map','south_america_map','oceania_map','polar_map']
routes={row['id']:row for row in json.loads(Path('docs/bal01b/inventario-motor.json').read_text())['tables']['expeditions']}
catalog=Path('www/js/mec03-catalog.js').read_text()
destinations,_=json.JSONDecoder().raw_decode(catalog.split('voyageDestinations:',1)[1])
equipment=('probabilityBase','probabilityFeatherCap','probabilitySturdyPack','probabilityBoth')
rows=[]
for route in source:
    spec=routes[route['route']]
    target=route['quantity']
    ordinary=route['channel']=='rollLoot'
    guaranteed=int(spec.get('sample')==route['fragment'])
    destination=destinations.get(route['route'],{})
    modes=[('normal',1,1,1,1),('ampliada',5,2,2,2)]
    for name,level,cost,duration,requires in [
        ('botanica',2,1.25,1.25,('land',)),('reconocimiento',2,1.25,1.25,('land','marine')),
        ('oceanografica',3,1.25,1.25,('marine',)),('arqueologica',4,1.5,1.25,('land',)),
        ('extraordinaria',5,2,1.5,('land','marine'))
    ]:
        if any(destination.get(typ) for typ in requires):
            modes.append((name,level,1,cost,duration))
    for item in equipment if ordinary else ('probabilityBase',):
        probability=route[item]
        for mode,level,rolls,factor,duration_factor in modes:
            rolls=rolls if ordinary else 1
            shipyard=.9 if level>=3 else 1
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
                for quantile,old in quantiles.items():
                    if old is None and 1-sum(pending)>=quantile:
                        quantiles[quantile]=day
            expected=mean[target]
            duration=math.floor(math.floor(spec['seconds']*shipyard+.5)*duration_factor+.5)
            ahead={}
            if ordinary:
                for competing in source:
                    if competing['route']==route['route'] and competing['channel']=='rollLoot' and map_order.index(competing['map'])>map_order.index(route['map']):
                        ahead[competing['fragment']]=expected*rolls*competing[item]
            rows.append(dict(fragment=route['fragment'],route=route['route'],mode=mode,shipyardLevel=level,equipment=item,channel=route['channel'],
                perRoll=probability,rolls=rolls,guaranteed=guaranteed,atLeastOne=1-gains.get(0,0),
                meanVoyages=expected,p05=quantiles[.05],p25=quantiles[.25],p50=quantiles[.5],
                p75=quantiles[.75],p95=quantiles[.95],meanExtraOnLast=overshoot[target],
                meanSlotHours=expected*duration/3600,meanActiveLaunchHours=expected*18/3600,
                meanNetLibras=expected*(spec['prize']-spec['cost']-math.floor(spec['cost']*(factor-1)+.5)),
                meanNetKnowledge=expected*(spec['notes']-spec['knowledge']-math.floor(spec['knowledge']*(factor-1)+.5)),
                expectedAhead=json.dumps(ahead,separators=(',',':'))))
path=Path('docs/bal01b3')
with (path/'mapas-distribuciones.csv').open('w',newline='') as output:
    writer=csv.DictWriter(output,fieldnames=list(rows[0]))
    writer.writeheader()
    writer.writerows(rows)
(path/'mapas-distribuciones.json').write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':'))+'\n')
