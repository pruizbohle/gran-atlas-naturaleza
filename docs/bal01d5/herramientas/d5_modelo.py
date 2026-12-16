# -*- coding: utf-8 -*-
"""BAL-01D.5 · modelo de desarrollo I–V, clasificación y beneficios. Todo propuesto salvo el nivel I (histórico)."""
import math
from d5_base import *
NIV = ['I','II','III','IV','V']
NOMBRE_NIVEL = {'I':'Reconstrucción inicial','II':'Muestra ampliada','III':'Reconstrucción detallada','IV':'Muestra de referencia','V':'Ejemplar magistral'}
# Longitud o envergadura estimada en m, resumida de las fichas del motor (FICHAS[...]['dimensions']) [C→A]
TAM = dict(trex=12.5,velociraptor=2,triceratops=8.5,stegosaurus=7.5,brachiosaurus=20,diplodocus=25,apatosaurus=21,spinosaurus=13,allosaurus=9,ankylosaurus=7,iguanodon=9.5,
  parasaurolophus=9,pachycephalosaurus=4.5,gallimimus=5.5,carnotaurus=7.5,compsognathus=1,archaeopteryx=0.5,baryonyx=9,utahraptor=5.5,deinonychus=3.2,oviraptor=1.8,
  therizinosaurus=9.5,styracosaurus=5.5,pteranodon=5.5,quetzalcoatlus=10.5,pterodactylus=1,mosasaurus=12,plesiosaurus=3,elasmosaurus=10.5,ichthyosaurus=2.5)
def corto(mid): return mid.replace('_mount','')
def tamano(mid):
    t = TAM[corto(mid)]
    return 'Pequeño' if t < 3 else 'Mediano' if t < 8 else 'Grande' if t < 15 else 'Gigante'
U = {'Pequeño':1,'Mediano':2,'Grande':3,'Gigante':4}
ANAT = {}
for k in 'trex allosaurus spinosaurus carnotaurus baryonyx'.split(): ANAT[k]='terópodo grande'
for k in 'velociraptor deinonychus utahraptor'.split(): ANAT[k]='dromeosáurido'
for k in 'compsognathus archaeopteryx'.split(): ANAT[k]='terópodo pequeño'
for k in 'gallimimus oviraptor therizinosaurus'.split(): ANAT[k]='celurosaurio sin dientes'
for k in 'brachiosaurus diplodocus apatosaurus'.split(): ANAT[k]='saurópodo'
for k in 'stegosaurus ankylosaurus'.split(): ANAT[k]='tireóforo'
for k in 'triceratops styracosaurus'.split(): ANAT[k]='ceratopsio'
for k in 'iguanodon parasaurolophus pachycephalosaurus'.split(): ANAT[k]='ornitópodo y paquicefalosaurio'
for k in 'pteranodon quetzalcoatlus pterodactylus'.split(): ANAT[k]='pterosaurio'
for k in 'mosasaurus plesiosaurus elasmosaurus ichthyosaurus'.split(): ANAT[k]='reptil marino'
assert len(ANAT)==30
GRUPO = {'dinosaur':'Dinosaurio','pterosaur':'Pterosaurio','marine':'Reptil marino'}
def grupo(mid):
    g = REC[mid].get('group')
    return GRUPO[g] if g else 'Dinosaurio'   # los ocho montajes históricos son dinosaurios
PERIODO = {k:v['period'] for k,v in FICHAS.items()}
CONT = dict(  # continentes según la distribución de la ficha del motor [C]
 trex='NA',triceratops='NA',stegosaurus='NA/EU',brachiosaurus='NA',diplodocus='NA',apatosaurus='NA',spinosaurus='AF',allosaurus='NA/EU',ankylosaurus='NA',iguanodon='EU',
 parasaurolophus='NA',pachycephalosaurus='NA',gallimimus='AS',carnotaurus='SA',compsognathus='EU',archaeopteryx='EU',baryonyx='EU',utahraptor='NA',deinonychus='NA',oviraptor='AS',
 therizinosaurus='AS',styracosaurus='NA',pteranodon='NA',quetzalcoatlus='NA',pterodactylus='EU',mosasaurus='EU/NA',plesiosaurus='EU',elasmosaurus='NA',ichthyosaurus='EU',velociraptor='AS')
# Rareza = material más raro de la receta expandida; dificultad = excavaciones limitantes del nivel I [A]
def rareza(e):
    if e.get('fossil_skull'): return 'Muy rara'
    if e.get('fossil_claw'): return 'Rara'
    if e.get('fossil_tooth') or e.get('fossil_track'): return 'Poco común'
    return 'Común'
def dificultad(mid):
    L = excav_limitante(exp_receta(mid))
    return 'Pequeña' if L <= 6 else 'Mediana' if L <= 15 else 'Grande' if L < 30 else 'Excepcional'
# ---- Curvas (multiplicador acumulado sobre componentes estructurales) ----
CURVAS = {'moderada':[1,1.5,2,2.5,3],'progresiva':[1,1.5,2.3,3.2,4.2],'completismo':[1,2,3.5,6,10]}
MOD_DIF = {'Pequeña':1.2,'Mediana':1.0,'Grande':0.9,'Excepcional':0.8}   # modulación de la curva recomendada
CRANEOS = {'carnivore_skull','herbivore_skull'}
RAROS = {'fossil_claw','fossil_tooth','fossil_track','fossil_horn','fossil_cranial_crest','fossil_sail','fossil_feather_impression'}
def mult(curva, nivel, dif):
    m = CURVAS[curva][NIV.index(nivel)]
    return 1 + (m-1)*(MOD_DIF[dif] if curva == 'progresiva' else 1)
def S(c, *q): return (c, dict(zip(['III','IV','V'], q)))   # cantidades acumuladas en III, IV y V
def especiales(mid):
    k = corto(mid); u = U[tamano(mid)]; base = REC[mid]['requires']; out = []
    def add(c, *q):
        if c not in base: out.append(S(c, *q))
    a = ANAT[k]
    if a == 'terópodo grande':
        add('fossil_vertebra',2*u,3*u,4*u); add('fossil_rib',0,2*u,3*u); add('fossil_claw',0,1,2); add('carnivore_skull',0,0,1)
    elif a == 'dromeosáurido':
        add('fossil_hollow_bone',2*u,3*u,4*u); add('fossil_feather_impression',1,2,3); add('fossil_claw',0,1,2); add('carnivore_skull',0,0,1)
    elif a == 'terópodo pequeño':
        if k=='compsognathus': add('fossil_vertebra',2,3,4)
        else: add('fossil_hollow_bone',2,3,4); add('fossil_claw',0,1,1)
    elif a == 'celurosaurio sin dientes':
        add('fossil_hollow_bone',2*u,3*u,4*u); add('fossil_feather_impression',1,2,3); add('fossil_claw',0,1,2)
    elif a == 'saurópodo':
        add('fossil_rib',3,5,7); add('herbivore_skull',0,0,1)
    elif a == 'tireóforo':
        add('fossil_hard_bone' if False else 'hard_bone',2,4,6); add('fossil_rib',2,3,4); add('herbivore_skull',0,0,1)
    elif a == 'ceratopsio':
        add('fossil_rib',3,4,5); add('fossil_vertebra',2,3,4); add('herbivore_skull',0,0,1)
    elif a == 'ornitópodo y paquicefalosaurio':
        add('fossil_vertebra',2*u,3*u,5*u//1 if u==1 else 2*u+u+1); add('herbivore_skull',0,0,1)
    elif a == 'pterosaurio':
        if k=='pteranodon': add('bone_short',4,6,8)
        elif k=='quetzalcoatlus': add('fossil_vertebra',3,5,7)
        else: add('bone_long',2,3,4)
    elif a == 'reptil marino':
        add('fossil_rib',2*u//1 if u>1 else 2,3*u//1 if u>1 else 3,4*u//1 if u>1 else 4); add('fossil_tooth',2,3,4); add('carnivore_skull',0,0,1)
    return [x for x in out if x[1]['V']>0]
def nivel_requisitos(mid, curva='progresiva', dif=None):
    """Requisito ACUMULADO por nivel, a nivel de componentes de primer orden."""
    dif = dif or dificultad(mid); base = REC[mid]['requires']; esp = especiales(mid); res = {}
    for n in NIV:
        r = {}
        for c, q in base.items():
            if c in CRANEOS: r[c] = q
            else:
                f = mult(curva, n, dif)
                if c in RAROS: f = 1 + (f-1)*0.5
                r[c] = max(q, math.ceil(q*f - 1e-9)) if n != 'I' else q
        if n != 'I':
            for c, d in esp:
                v = d.get(n, 0) if n in d else 0
                if n == 'II': v = 0
                # cumulativo: se conserva la cantidad del nivel previo
                if v: r[c] = v
        res[n] = r
    # monotonía: cada componente conserva o aumenta respecto al nivel previo
    for i in range(1,5):
        for c, q in res[NIV[i-1]].items():
            res[NIV[i]][c] = max(res[NIV[i]].get(c,0), q)
    return res
def incremental(res):
    out = {}
    for i,n in enumerate(NIV):
        prev = res[NIV[i-1]] if i else {}
        out[n] = {c: q-prev.get(c,0) for c,q in res[n].items() if q-prev.get(c,0) > 0}
    return out
def expandido(req): return expandir(req)
def pool(curva):
    tot = {n:{} for n in NIV}
    for m in MONTAJES:
        r = nivel_requisitos(m, curva)
        for n in NIV:
            for b,q in expandir(r[n]).items(): tot[n][b] = tot[n].get(b,0)+q
    return tot
if __name__ == '__main__':
    for cv in CURVAS:
        t = pool(cv)
        for n in NIV:
            e = {CORTO[k]:v for k,v in t[n].items()}
            print(cv, n, e, 'excav limit', round(excav_limitante(t[n])), 'total', round(excav_total(t[n])))
