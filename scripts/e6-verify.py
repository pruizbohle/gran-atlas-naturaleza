"""Directed tests in fresh processes. Only synthetic data."""
from pathlib import Path
import subprocess as sp,json,hashlib
D=Path('docs/bal01e6')
records=[]
for path in [Path('scripts/e6-audit.cjs'),*sorted(Path('scripts').glob('e6-test-*.cjs')),Path('scripts/e6-pressure.cjs')]:
 sp.run(['node',str(path)],check=True)
 records.append(dict(prueba=path.name,huella=hashlib.sha256(path.read_bytes()).hexdigest(),resultado='Correcto'))
for path in ('e5b-test.cjs','e5b-k-test.cjs','e5b-f-test.cjs','e5b-compat.cjs','e5b-contract.cjs'):
 sp.run(['node','scripts/'+path],check=True)
sp.run(['git','diff','--exit-code','b4a238ca','--','www','docs/bal01e5b'],check=True)
(D/'pruebas.json').write_text(json.dumps(records,indent=1)+'\n')
