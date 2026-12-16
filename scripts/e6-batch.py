"""E6. Usar un destino nuevo para preservar evidencias."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess,sys,json,time
dest=Path(sys.argv[1])
dest.mkdir(exist_ok=True,parents=True)
jobs=[('INT',s,90 if s==41 else 60,'regular') for s in [41,29,31,37,43,47,53]]
jobs += [('INT',s,30 if p=='casual' else 14,p) for p in ('casual','intensivo') for s in (29,41)]
jobs += [(cfg,29,21,'regular') for cfg in ('LONG','FREE','OFF','Q1','Q2')]
jobs += [('SCI',29,14,'regular')]+[(cfg,s,10,'intensivo') for s in (29,41) for cfg in ('SCI','TIME')]
jobs+=[('DRAIN',s,30,'casual') for s in (29,41)]
def run(job):
 cfg,seed,days,profile=job
 name=dest/f'E6-{cfg}-{profile}-{seed}.json'
 if name.exists() and json.loads(name.read_text())['day']==days:return
 subprocess.run(['node','scripts/e5-run.cjs','E6-'+cfg,str(seed),str(days),profile,str(dest)],check=True)
with ThreadPoolExecutor(2) as pool:list(pool.map(run,jobs[int(sys.argv[2]) if len(sys.argv)>2 else 0:]))
