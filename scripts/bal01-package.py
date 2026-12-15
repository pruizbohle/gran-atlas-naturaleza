"""Package the completed simulations for a reproducible report."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
import re
import subprocess

parser=argparse.ArgumentParser()
parser.add_argument('cohort',type=Path)
parser.add_argument('design',type=Path)
parser.add_argument('out',type=Path)
parser.add_argument('additional',type=Path,nargs='*')
args=parser.parse_args()
raw=args.out/'semillas'
raw.mkdir(parents=True,exist_ok=True)
docs=defaultdict(list)
for file in sorted(args.cohort.glob('*.json')):
    if not re.fullmatch(r'[a-z]+-\d+d-\d+\.json',file.name):
        continue
    docs[file.name.split('-')[0]].append(json.loads(file.read_text()))
packs=[]
for profile,profile_docs in docs.items():
    engines={(doc['baseline'],doc['tree']) for doc in profile_docs}
    assert len(engines)==1
    baseline,tree=engines.pop()
    path=raw/(profile+'.json')
    path.write_text(json.dumps(dict(baseline=baseline,tree=tree,times=profile_docs[0]['times'],
      runs=[run for doc in profile_docs for run in doc['runs']]),ensure_ascii=False,separators=(',',':'))+'\n')
    packs.append(path)
subprocess.run(['python3','scripts/bal01-validate.py',*map(str,[*args.additional,*packs])],check=True)
subprocess.run(['python3','scripts/bal01-aggregate.py',str(args.out),str(args.design),str(args.out/'resultados.json'),
 *map(str,[*args.additional,*packs])],check=True)
