import subprocess,sys
from pathlib import Path
root=Path(sys.argv[1])
target=Path('docs/bal01e10/ais')
target.mkdir(exist_ok=True)
for src in sorted(root.glob('CAND-E9-regular-*-60.gz'))+sorted(root.glob('CAND-E9-regular-*-90.gz')):
 for p in ['regular','casual','intensivo']:
  for mode in ['base','taller']:
   name=src.name.removeprefix('CAND-E9-').removesuffix('.gz')+'-'+p+'-'+mode+'.json'
   if not (target/name).exists():subprocess.run(['node','scripts/e10-tail.cjs',src,p,mode,target],check=True)
