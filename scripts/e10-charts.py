"""Static, self-contained vector plots from the final integral cuts only."""
import csv,math,html
from pathlib import Path
p=Path('docs/bal01e10')
r=list(csv.DictReader((p/'cortes.csv').open(encoding='utf-8-sig')))
r=[x for x in r if x['perfil']=='regular' and x['semilla']=='29']
data=sorted((x for x in r if x['variante']=='CAND-E9'),key=lambda x:int(x['dia']))
ink='#183b39';muted='#536962';gold='#a7501e';blue='#235a91'
a=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 780" width="1100" height="780" font-family="DejaVu Sans, sans-serif"><rect width="1100" height="780" fill="#f9f8f2"/>']
def text(x,y,s,size=15,c=ink,bold=0,end='start'):
 a.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{c}" font-weight="{700 if bold else 400}" text-anchor="{end}">{html.escape(str(s))}</text>')
def line(x,y,u,v,c,w=1):
 a.append(f'<path d="M{x} {y} L{u} {v}" stroke="{c}" stroke-width="{w}" fill="none"/>')
def dot(x,y,c,t=4):a.append(f'<circle cx="{x}" cy="{y}" r="{t}" fill="{c}"/>')
text(50,43,'EL GRAN ATLAS     /     BAL-01E.10',15,gold,1)
text(50,90,'Progresión de la partida regular 29',35,ink,1)
text(50,123,'Motor experimental con S5, AT26 y Museo moderado. Cada punto corresponde a un cierre observado.',17,muted)
top=int(data[-1]['dia'])
def plot(y,series,tick):
 maxv=max(float(d[k]) for d in data for k,_,_ in series)
 ceiling=math.ceil(maxv/tick)*tick
 left=113
 for k,label,c in series:
  line(left,y,left+32,y,c,4);text(left+44,y+6,label,17,c,1);left+=298
 for j in range(5):
  yy=y+224-45*j
  line(115,yy,1040,yy,'#d7dfd8')
  text(96,yy+5,format(round(ceiling*j/4),',').replace(',','.'),14,muted,0,'end')
 for t in range(0,top+1,15 if top<=120 else 30):
  text(115+925*t/top,y+249,t,14,muted,0,'middle')
 for k,label,c in series:
  previous=None
  for d in data:
   xx=115+925*int(d['dia'])/top;yy=y+224-180*float(d[k])/ceiling
   if previous:line(*previous,xx,yy,c,3)
   dot(xx,yy,c);previous=(xx,yy)
plot(175,[('P','Prestigio',ink),('obras','Monografías',gold),('nodos','Investigaciones',blue)],40)
plot(482,[('entraK','K recibido',ink),('gastaK','K gastado',gold),('K','K disponible',blue)],400000)
text(1040,763,'Días desde el inicio de la partida',15,muted,0,'end')
a.append('</svg>');(p/'progresion.svg').write_text('\n'.join(a)+'\n')
