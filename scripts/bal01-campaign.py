"""Run independent reproducible profile/seed cohorts with atomic result files."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import fcntl
import subprocess

parser = argparse.ArgumentParser()
parser.add_argument('out', type=Path)
parser.add_argument('profile', choices=['casual','regular','intensivo','completista','fauna','museo'])
parser.add_argument('--days', type=int, default=1)
parser.add_argument('--first', type=int, default=29)
parser.add_argument('--count', type=int, default=30)
parser.add_argument('--workers', type=int, default=2)
args = parser.parse_args()
args.out.mkdir(parents=True, exist_ok=True)
locks=args.out/'.locks'
locks.mkdir(exist_ok=True)

def run(seed):
    target = args.out / f'{args.profile}-{args.days}d-{seed}.json'
    with (locks/target.name).open('a') as lock:
        fcntl.flock(lock,fcntl.LOCK_EX)
        if target.exists():
            return
        temporary = target.with_suffix('.partial')
        subprocess.run(['node','scripts/bal01-sessions.cjs',str(temporary),str(args.days),str(seed),args.profile],check=True)
        temporary.replace(target)
        print(target.name, flush=True)

with ThreadPoolExecutor(max_workers=args.workers) as pool:
    for _ in pool.map(run,range(args.first,args.first+args.count)):
        pass
