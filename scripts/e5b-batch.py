"""Repetir campañas en un directorio nuevo. La referencia E.5 se conserva."""
import sys,subprocess,concurrent.futures
from pathlib import Path
dest=Path(sys.argv[1])
dest.mkdir(parents=True,exist_ok=False)
def run(job):
 cfg,seed,days,profile=job
 subprocess.run(['node','scripts/e5-run.cjs',cfg,str(seed),str(days),profile,str(dest)],check=True)
jobs=[('FINAL',seed,60,'regular') for seed in (31,43,47,53)]
jobs+=[('B-'+name,29,14 if name in ('D3','S1','S2','S3') else 10,'regular') for name in 'D3 K1 K2 K3 A B C KC S1 S2 S3'.split()]
jobs+=[('B-INT',seed,90 if seed==41 else 60,'regular') for seed in (41,29,31,37,43,47,53)]
jobs+=[('B-INT',seed,7,p) for p in ('casual','intensivo') for seed in (29,41)]
jobs+=[('B-ARR',seed,7,'intensivo') for seed in (29,41)]
with concurrent.futures.ThreadPoolExecutor(2) as pool:list(pool.map(run,jobs))
