"""Run independent experimental configurations with a common seed list."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess

parser=argparse.ArgumentParser()
parser.add_argument('directory',type=Path)
parser.add_argument('ids',nargs='+')
parser.add_argument('--days',type=int,default=1)
parser.add_argument('--seeds',default='29,31')
parser.add_argument('--profile',default='regular')
args=parser.parse_args()
args.directory.mkdir(parents=True,exist_ok=True)
def run(task):
    scenario,seed=task
    file=args.directory/f'{scenario}-{seed}-{args.days}-{args.profile}.json'
    subprocess.run(['node','scripts/bal01e-run.cjs',str(file),scenario,seed,str(args.days),args.profile],check=True)
    print(file.name,flush=True)
with ThreadPoolExecutor(max_workers=2) as pool:
    list(pool.map(run,[(scenario,seed) for seed in args.seeds.split(',') for scenario in args.ids]))
