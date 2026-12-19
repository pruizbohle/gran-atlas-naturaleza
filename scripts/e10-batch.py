"""Run resumable cells. Never overwrite a complete cut."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess as sp,sys,json
cfg=json.loads(Path('docs/bal01e10/config.json').read_text())
root=Path(sys.argv[1])
root.mkdir(parents=True,exist_ok=True)
def run(args):
 idx,p,n,target=args.split('/')
 v=cfg['variants'][int(idx)]
 name=f'{v}-{p}-{n}'
 path=lambda d:root/f'{name}-{d}.gz'
 done=[d for d in sorted(cfg['cuts']+[45]) if d<=int(target) and path(d).exists() and path(d).with_suffix('.json').exists()]
 if int(target) in done:return
 prefix=[str(path(max(done)))] if done else []
 if not prefix and idx=='2':
  for d in reversed(sorted(cfg['cuts']+[45])):
   a=root/f'CAND-E9-{p}-{n}-{d}.json'
   if d<int(target) and a.exists() and not json.loads(a.read_text())['marks'].get('Norteamérica'):
    prefix=[str(a.with_suffix('.gz'))];break
 with (root/(name+'.log')).open('a') as out:
  code=sp.call(['node','scripts/e10-run.cjs',v,n,target,p,str(root)]+prefix,stdout=out,stderr=out)
 print(args,code,flush=True)
 if code:raise RuntimeError(name)
with ThreadPoolExecutor(2) as pool:list(pool.map(run,sys.argv[2:]))
