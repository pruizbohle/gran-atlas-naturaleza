#!/usr/bin/env bash
set -eu
for f in docs/bal01e6/runs/E6-INT-*.json; do
 node -e 'const {profile,seed,day}=require("./"+process.argv[1]);for(const id of ["E7-C","E7-INT"])console.log(id,seed,day+1,profile,"../work/e7pilot")' "$f"
done | xargs -P2 -n5 node scripts/e5-run.cjs
