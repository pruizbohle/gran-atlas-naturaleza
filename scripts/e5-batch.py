"""Reproducción por bloques sin escritura en archivos anteriores."""
from pathlib import Path
import subprocess,sys,json
D=Path('docs/bal01e5/runs')
seeds=[29,31,37,41,43,47,53]
groups={
 'control':[('P2',seed,10) for seed in seeds]+[('COSTE',29,10)],
 'premios':[(x,29,14) for x in ['DIVERSO','EDICIONES','P-BASE','P-CONSERVADOR','P-DIVERSIFICADO']],
 'larga':[('FINAL',41,90),('FINAL',29,60),('FINAL',37,60)],
 'ampliacion':[('FINAL',s,30) for s in (31,43,47,53)],
 'perfiles':[('FINAL',s,7,p) for p in ['casual','intensivo'] for s in (29,41)]
}
from concurrent.futures import ThreadPoolExecutor
def run(spec):
  name,seed,days,*profile=spec
  subprocess.run(['node','scripts/e5-run.cjs',name,str(seed),str(days),*(profile or ['regular']),str(D)],check=True)
for step in sys.argv[1:]:
 with ThreadPoolExecutor(max_workers=2) as pool:list(pool.map(run,groups[step]))
