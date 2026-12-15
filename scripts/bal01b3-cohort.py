"""Run the paired day-one BAL-01B.3 cohort, reusing existing completed files."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess
import sys

root=Path(sys.argv[1])
root.mkdir(parents=True,exist_ok=True)

def simulate(job):
    policy,seed=job
    output=root/f'{policy}-{seed}.json'
    if output.is_file():
        return
    temp=output.with_suffix('.partial')
    subprocess.run(['node','scripts/bal01-geo-run.cjs',str(temp),policy,str(seed),'1'],check=True)
    temp.replace(output)
    for checkpoint in root.glob(temp.name+'.checkpoint-*.json'):
        checkpoint.unlink()

jobs=[(policy,seed) for seed in range(29,59) if seed not in (29,31)
      for policy in ('original','objetivos')]
with ThreadPoolExecutor(max_workers=2) as workers:
    list(workers.map(simulate,jobs))
