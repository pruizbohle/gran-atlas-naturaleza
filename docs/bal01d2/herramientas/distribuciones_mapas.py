# -*- coding: utf-8 -*-
"""Distribución del número de expediciones hasta reunir k fragmentos con fuente dirigida (aritmética; no simula el motor)."""
import json, random, os
from math import comb
def nb_cdf(k,p,n): # P(T<=n): al menos k éxitos en n intentos
    return 1-sum(comb(n,j)*p**j*(1-p)**(n-j) for j in range(k))
def cuantil(k,p,q):
    n=k
    while nb_cdf(k,p,n)<q: n+=1
    return n
res={'exacta':{},'proteccion':{}}
for k in (6,8,10):
    for p in (0.25,0.30,0.35,0.45,0.50):
        res['exacta'][f'k{k}_p{int(p*100)}']={'media':round(k/p,1),'p05':cuantil(k,p,.05),'p50':cuantil(k,p,.5),'p95':cuantil(k,p,.95),'p99':cuantil(k,p,.99)}
# protección: tras U expediciones consecutivas sin fragmento, +d puntos por expedición adicional hasta un tope; se reinicia al acertar
def sim(k,p,U,d,tope,N=100000,seed=7):
    r=random.Random(seed); out=[]
    for _ in range(N):
        got=0;t=0;sin=0
        while got<k:
            t+=1
            extra=min(tope,max(0,sin-U+1)*d) if U is not None else 0
            if r.random()<min(1,p+extra): got+=1;sin=0
            else: sin+=1
        out.append(t)
    out.sort()
    q=lambda x: out[int(x*(N-1))]
    return {'media':round(sum(out)/N,1),'p50':q(.5),'p95':q(.95),'p99':q(.99),'max_observado':out[-1]}
for k,p in ((10,0.30),(8,0.35),(10,0.35)):
    res['proteccion'][f'k{k}_p{int(p*100)}']={'sin':sim(k,p,None,0,0),'U25_d2_tope20':sim(k,p,25,0.02,0.20),'U15_d3_tope30':sim(k,p,15,0.03,0.30)}
json.dump(res,open(os.path.join(os.path.dirname(__file__),'..','distribuciones-mapas-fuente-dirigida.json'),'w'),indent=1)
for k,v in res['exacta'].items(): print(k,v)
for k,v in res['proteccion'].items(): print(k,json.dumps(v))
