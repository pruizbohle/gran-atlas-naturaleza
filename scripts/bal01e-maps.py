"""Exact distributions under repeated-route, independent-draw assumptions."""
import csv
from collections import defaultdict
import json
import math
from pathlib import Path

root=Path('docs/bal01e')
configs=json.loads((root/'configuraciones.json').read_text())['scenarios']
catalog=json.loads(Path('docs/bal01geo/motor.json').read_text())['tables']['mapSources']
voyages={x['id']:x for x in json.loads(Path('docs/bal01b/inventario-motor.json').read_text())['tables']['expeditions']}
routes={
 'asia_map_piece':['coast','north','alps','carpathians','balkans'],
 'africa_map_piece':['coast','carpathians','balkans','ethiopia_survey','namib_survey']
}
sizes={'asia_map_piece':10,'africa_map_piece':10}
rows=[]
for id,spec in configs.items():
    if id!='base' and 'map' not in spec:
        continue
    opts=spec.get('map',{})
    for index,(piece,options) in enumerate(routes.items()):
        dedicated=options[1]
        relevant=options[1:3]
        for route in options:
            historical=next((x['probabilityBase'] for x in catalog
              if x['route']==route and x['fragment']==piece and x['channel']=='rollLoot'),0)
            eligible=bool(opts) and (opts['routes']=='all' or
              opts['routes']=='relevant' and route in relevant or
              opts['routes']=='dedicated' and route==dedicated)
            direct=opts['rate'] if eligible else 0
            if not (direct or historical):
                continue
            target=opts.get('quantity',sizes[piece])
            next_piece='africa_map_piece' if index==0 else 'north_america_map_piece'
            historical_ahead=next((x['probabilityBase'] for x in catalog
              if x['route']==route and x['fragment']==next_piece and x['channel']=='rollLoot'),0)
            voyage=voyages[route]
            for mode,rolls,factor,shipyard in [('normal',1,1,1),('ampliada',2,2,.9)]:
                ordinary=[math.comb(rolls,i)*historical**i*(1-historical)**(rolls-i) for i in range(rolls+1)]
                state={(0,0):1.0}
                total=first=surplus=0.0
                quantiles={.05:None,.25:None,.5:None,.75:None,.95:None,.99:None}
                first95=None
                for step in range(1,20000):
                    total+=sum(state.values())
                    first+=sum(mass for (stock,_),mass in state.items() if stock==0)
                    after=defaultdict(float)
                    for (stock,streak),mass in state.items():
                        increase=min(.20,max(0,streak-25)*.02) if opts.get('protection') and eligible else 0
                        p=direct+increase
                        for found,weight in [(0,1-p),(1,p)]:
                            if not weight:
                                continue
                            misses=0 if found else min(35,streak+1) if opts.get('protection') and eligible else 0
                            for n,fraction in enumerate(ordinary):
                                if not fraction:
                                    continue
                                got=stock+found+n
                                amount=mass*weight*fraction
                                if got<target:
                                    after[got,misses]+=amount
                                else:
                                    surplus+=amount*(got-target)
                    state=after
                    cumulative=1-sum(state.values())
                    for quantile,previous in quantiles.items():
                        if previous is None and cumulative>=quantile:
                            quantiles[quantile]=step
                    if first95 is None and sum(mass for (stock,_),mass in state.items() if stock==0)<=.05:
                        first95=step
                    if cumulative>=1-1e-11:
                        break
                assert quantiles[.99] and first95
                duration=math.floor(voyage['seconds']*shipyard+.5)*factor
                ahead=opts.get('ahead',0) if eligible else 0
                rows.append(dict(config=id,mapPiece=piece,route=route,mode=mode,eligibleDirected=eligible,
                    fragmentsRequired=target,historicalPerRoll=historical,historicalRolls=rolls,directedPerVoyage=direct,
                    firstMean=first,firstP95=first95,meanVoyages=total,p05=quantiles[.05],p25=quantiles[.25],
                    p50=quantiles[.5],p75=quantiles[.75],p95=quantiles[.95],p99=quantiles[.99],
                    meanSlotHours=total*duration/3600,meanLaunchHours=total*18/3600,
                    idealCalendarDaysAt8Launches=total/8,meanNetLibras=total*(voyage['prize']-voyage['cost']*factor),
                    meanSurplus=surplus,meanHistoricalNext=total*rolls*historical_ahead,
                    meanExperimentalAhead=total*ahead))
with (root/'mapas.csv').open('w',newline='') as out:
    writer=csv.DictWriter(out,fieldnames=list(rows[0]),lineterminator='\n')
    writer.writeheader()
    writer.writerows(rows)
(root/'mapas.json').write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':'))+'\n')
