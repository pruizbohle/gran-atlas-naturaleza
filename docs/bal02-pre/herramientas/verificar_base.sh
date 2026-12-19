#!/usr/bin/env bash
# BAL-02-PRE · verificación NO destructiva de la rama base. Solo lee objetos Git y extrae a /tmp.
# Uso (desde la raíz del repo, con historial completo): bash docs/bal02-pre/herramientas/verificar_base.sh [base] [salida]
set -u
BASE=${1:-origin/ux-02/revision-android}
TMP=$(mktemp -d /tmp/bal02pre.XXXXXX)
echo "# Verificación de base · $(date -u +%FT%TZ)"
echo "repo superficial: $(git rev-parse --is-shallow-repository)"
echo "base: $BASE -> $(git rev-parse $BASE)"
echo; echo "## 1. Ascendencia (¿es ancestro de la base?)"
for b in origin/main origin/integration/int-01 origin/mec-09d/consolidation origin/mec-09e/v5.7.0-beta origin/android/gm-test-v5.7.0 origin/ux-01g/consolidacion-movil-gm origin/ux-01f/inventario-equipo-taller origin/feat/relictos-5 origin/feat/museo-avanzado-v3380 origin/gm05/consolidacion-mundial origin/feat/v560-beta origin/art-camp-03 origin/art-obj-13; do
  if git rev-parse -q --verify $b >/dev/null; then git merge-base --is-ancestor $b $BASE && r=SI || r=NO; echo "$r  $b ($(git rev-parse --short $b))"; fi; done
echo; echo "## 2. Árboles del motor (hash de árbol Git = contenido idéntico)"
for b in $BASE origin/bal-01/auditoria-cuantitativa origin/bal-01e/experimentacion origin/bal-01-diseno/experiencia-progresion origin/android/gm-test-v5.7.0 origin/mec-09e/v5.7.0-beta; do
  printf "%-52s www=%s android-native=%s capacitor=%s package=%s lock=%s workflows=%s\n" "$b" "$(git rev-parse -q $b:www|cut -c1-10)" "$(git rev-parse -q $b:android-native|cut -c1-10)" "$(git rev-parse -q $b:capacitor.config.json|cut -c1-8)" "$(git rev-parse -q $b:package.json|cut -c1-8)" "$(git rev-parse -q $b:package-lock.json|cut -c1-8)" "$(git rev-parse -q $b:.github|cut -c1-8)"; done
echo; echo "## 3. Divergencias de bal-01 y bal-01e frente a la base (fuera de docs/ y scripts/)"
for b in origin/bal-01/auditoria-cuantitativa origin/bal-01e/experimentacion origin/bal-01-diseno/experiencia-progresion; do
  echo "$b merge-base=$(git merge-base $BASE $b|cut -c1-8) adelante=$(git rev-list --count $BASE..$b) detrás=$(git rev-list --count $b..$BASE)"
  git diff --name-only $BASE $b | grep -v '^docs/\|^scripts/' | sed 's/^/   /'; done
echo; echo "## 4. Manifiesto de integridad de la base"
git archive $BASE www | tar -x -C $TMP
python3 -I - "$TMP/www" <<'PY'
import json,hashlib,os,sys
root=sys.argv[1]; d=json.load(open(root+'/atlas-integrity.json')); bad=miss=0
for k,(sz,h) in d['files'].items():
    p=os.path.join(root,k)
    if not os.path.exists(p): miss+=1; continue
    b=open(p,'rb').read()
    if len(b)!=sz or hashlib.sha256(b).hexdigest()!=h: bad+=1
rel=json.load(open(root+'/atlas-release.json'))
sw=open(root+'/sw.js',encoding='utf-8').read()
import re
cache=re.search(r"const CACHE='([^']+)'",sw).group(1); md=re.search(r"manifestDigest:'([0-9a-f]+)'",sw).group(1)
man=open(root+'/atlas-integrity.json','rb').read()
print('version',d['version'],'archivos',len(d['files']),'faltan',miss,'hash distinto',bad)
print('revision release == CACHE del SW:',rel['revision']==cache,'|',cache)
print('digest del manifiesto == sw.js:',hashlib.sha256(man).hexdigest()==md)
PY
git show $BASE:package.json | python3 -I -c "import json,sys;d=json.load(sys.stdin);print('package.json version',d['version'])"
echo; echo "## 5. Última diferencia entre el commit validado por UX-02F y la punta"
git diff --stat f999f694 $BASE | tail -6
rm -rf "$TMP"
