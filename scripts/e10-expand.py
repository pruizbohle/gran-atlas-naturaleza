"""Incremental waves for D.8. Two processes maximum within each wave."""
import subprocess,sys,json
from pathlib import Path
base=Path(sys.argv[1])
cfg=json.loads(Path('docs/bal01e10/config.json').read_text())
for start,end in [(3,7),(7,10),(10,15),(15,20),(20,25),(25,30)]:
 jobs=['1/'+p+'/'+str(n)+'/7' for p in ['regular','casual','intensivo'] for n in cfg['profiles'][p][start:end]]
 subprocess.run([sys.executable,'scripts/e10-batch.py',base,*jobs],check=True)
 print('wave',end,flush=True)
