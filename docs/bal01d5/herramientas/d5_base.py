# -*- coding: utf-8 -*-
"""BAL-01D.5 · lectura de datos del motor (volcados en datos-motor/) y cálculos básicos."""
import json, os, statistics
RAIZ = os.environ.get('BAL01_RAIZ', '.')
DM = os.path.join(RAIZ, 'docs/bal01d5/datos-motor')
def J(n): return json.load(open(os.path.join(DM, n), encoding='utf-8'))
SITIOS = J('yacimientos.json'); RECETAS = J('recetas.json'); FICHAS = J('fichas-paleo.json'); OBJ = J('objetos-base.json')
REC = {r['id']: r for r in RECETAS}
BASICOS = ['fossil_fragment','fossil_tooth','fossil_skull','fossil_track','fossil_claw','river_pebble']
CORTO = {'fossil_fragment':'frag','fossil_tooth':'diente','fossil_skull':'craneo','fossil_track':'huella','fossil_claw':'garra','river_pebble':'piedra'}
COMPONENTES = [r['id'] for r in RECETAS if not r.get('unique')]
MONTAJES = [r['id'] for r in RECETAS if r.get('unique')]
assert len(COMPONENTES)==14 and len(MONTAJES)==30, (len(COMPONENTES), len(MONTAJES))
def expandir(req, mult=1):
    out = {}
    for k, n in req.items():
        if k in REC:
            for b, m in expandir(REC[k]['requires'], n).items(): out[b] = out.get(b, 0) + m
        else: out[k] = out.get(k, 0) + n
    return {k: v*mult for k, v in out.items()}
def exp_receta(i): return expandir(REC[i]['requires'])
# rendimiento medio por excavación normal (10 yacimientos) [A]
def media(k): return statistics.mean(s[k] for s in SITIOS)
RENDIMIENTO = {'fossil_fragment': statistics.mean((s['fragments'][0]+s['fragments'][1])/2 for s in SITIOS), 'fossil_tooth': media('tooth'), 'fossil_track': media('track'), 'fossil_claw': media('claw'), 'fossil_skull': media('skull')}
def excav_limitante(mat):
    """Excavaciones esperadas si solo se usase la excavación normal: máximo por material."""
    return max((q/RENDIMIENTO[m] for m, q in mat.items() if m in RENDIMIENTO), default=0)
def excav_total(mat): return sum(q/RENDIMIENTO[m] for m, q in mat.items() if m in RENDIMIENTO)
