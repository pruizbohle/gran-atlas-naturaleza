# -*- coding: utf-8 -*-
"""BAL-01D.5 · especialización de yacimientos, probabilidades propuestas y excavaciones especializadas."""
from d5_modelo import *
MEDIA = {m: RENDIMIENTO[m] for m in RENDIMIENTO}
# identidad geológica y licencias de diseño (las fichas del motor sitúan los fósiles reales; el yacimiento es una región amplia)
YAC = {
 'british_cliffs': dict(ident='Acantilados costeros del sur de Inglaterra: lutitas y calizas marinas del Jurásico temprano (costa de Dorset) y depósitos fluviales del Cretácico temprano (Weald).',
   periodos='Jurásico temprano (principal) · Cretácico temprano (secundario)', pred='Fragmentos de hueso marino y vértebras', sec='Dientes y garras', raro='Cráneo de reptil marino; costillas articuladas',
   part=('fossil_bony_fin','Aleta ósea fósil'), tilt=(1.2,1.0,1.3), licencia='Sin licencia: Lyme Regis y el Weald son localidades reales citadas en las fichas.',
   rel='plesiosaurus ichthyosaurus iguanodon baryonyx'.split(), rel_geo='fuerte'),
 'alpine_basin': dict(ident='Calizas finas del Jurásico tardío de Europa central (litografías de Baviera y sureste de Francia), que conservan impresiones.',
   periodos='Jurásico tardío', pred='Fragmentos finos e impresiones', sec='Huellas e impresiones', raro='Cráneo; impresiones de pluma',
   part=('fossil_feather_impression','Impresión de pluma fósil'), tilt=(0.8,1.5,0.8), licencia='Licencia de diseño: Solnhofen y las calizas del sur de Alemania no son alpinas en sentido estricto; el nombre histórico representa el Jurásico de Europa central.',
   rel='archaeopteryx compsognathus pterodactylus'.split(), rel_geo='fuerte (con licencia de nombre)'),
 'namib_rocks': dict(ident='Afloramientos áridos del Cretácico africano con restos robustos de grandes depredadores.',
   periodos='Cretácico medio (Cenomaniense)', pred='Fragmentos de gran tamaño y dientes', sec='Garras', raro='Cráneo de depredador; espina de vela',
   part=('fossil_sail','Espina de vela fósil'), tilt=(1.3,0.7,1.2), licencia='Licencia de diseño: las fichas sitúan a Spinosaurus en el norte de África (Egipto, Marruecos), no en el Namib; el Namib representa el desierto africano en general.',
   rel=['spinosaurus'], rel_geo='por continente (licencia)'),
 'canadian_rocks': dict(ident='Sedimentos continentales del Cretácico tardío del oeste norteamericano, con megafauna de herbívoros y grandes depredadores.',
   periodos='Cretácico tardío (principal) · Jurásico tardío (secundario, por licencia)', pred='Fragmentos y dientes', sec='Huellas', raro='Cráneo; cuerno fósil',
   part=('fossil_horn','Cuerno fósil'), tilt=(1.3,0.8,0.9), licencia='Licencia de diseño: un único yacimiento norteamericano representa Alberta, Montana y la Formación Morrison; el nombre histórico es Columbia Británica.',
   rel='trex triceratops ankylosaurus parasaurolophus pachycephalosaurus styracosaurus deinonychus utahraptor allosaurus stegosaurus brachiosaurus diplodocus apatosaurus pteranodon quetzalcoatlus elasmosaurus mosasaurus'.split(), rel_geo='por continente (licencia)'),
 'anatolia_strata': dict(ident='Estratos continentales de Anatolia; sin dinosaurios célebres en las fichas del motor.',
   periodos='Cenozoico (Mioceno) y calizas mesozoicas', pred='Fragmentos de volumen', sec='Huellas', raro='Cráneo',
   part=('fossil_hollow_bone','Hueso hueco'), tilt=(0.9,1.4,0.8), licencia='Licencia de diseño: los dinosaurios de Asia en el motor proceden del Gobi, que no tiene yacimiento propio; Anatolia y Siwalik los sirven por continente. No se afirma ninguna asociación geológica real.',
   rel='velociraptor gallimimus oviraptor therizinosaurus'.split(), rel_geo='por continente (licencia)'),
 'siwalik_beds': dict(ident='Colinas del subcontinente indio: sucesiones fluviales del Neógeno ricas en vertebrados.',
   periodos='Mioceno–Plioceno (Neógeno)', pred='Fragmentos y garras', sec='Huellas', raro='Cráneo',
   part=('fossil_claw','Garra fósil (pieza suelta)'), tilt=(0.8,1.0,1.4), licencia='Licencia de diseño: las fichas de montajes no sitúan ninguna reconstrucción en Siwalik; sirve por continente a las de Asia.',
   rel='therizinosaurus oviraptor gallimimus velociraptor'.split(), rel_geo='por continente (licencia)'),
 'andes_strata': dict(ident='Estratos andinos con vertebrados mesozoicos y cenozoicos.',
   periodos='Cretácico tardío (principal)', pred='Fragmentos y garras', sec='Dientes', raro='Cráneo con cuernos',
   part=('fossil_horn','Cuerno fósil'), tilt=(1.0,0.7,1.4), licencia='Licencia de diseño: Carnotaurus procede de la Patagonia (Chubut); los Andes centrales representan Sudamérica.',
   rel=['carnotaurus'], rel_geo='por continente (licencia)'),
 'punta_alta': dict(ident='Barrancas costeras de las Pampas, célebres por la megafauna del Cenozoico tardío.',
   periodos='Plioceno–Pleistoceno', pred='Fragmentos y dientes de gran tamaño', sec='Huellas', raro='Cráneo',
   part=('fossil_rib','Costilla fósil'), tilt=(1.3,0.9,0.8), licencia='Licencia de diseño: son mamíferos cenozoicos; ninguna reconstrucción del juego pertenece a este periodo; proporciona materiales genéricos.',
   rel=['carnotaurus'], rel_geo='por continente (licencia)'),
 'australia_strata': dict(ident='Interior árido australiano: antiguos mares y llanuras del Cretácico temprano.',
   periodos='Cretácico temprano', pred='Fragmentos marinos y vértebras', sec='Dientes', raro='Cráneo marino',
   part=('fossil_bony_fin','Aleta ósea fósil'), tilt=(1.2,0.8,1.0), licencia='Licencia de diseño: ninguna reconstrucción del juego se sitúa en Australia; los reptiles marinos del Cretácico justifican el perfil marino.',
   rel='plesiosaurus ichthyosaurus mosasaurus elasmosaurus'.split(), rel_geo='materiales genéricos marinos (licencia)'),
 'moa_deposits': dict(ident='Depósitos del Cuaternario de Nueva Zelanda con aves gigantes (moa).',
   periodos='Pleistoceno–Holoceno', pred='Fragmentos y huesos huecos', sec='Garras', raro='Cráneo de ave',
   part=('fossil_hollow_bone','Hueso hueco'), tilt=(0.6,1.2,1.3), licencia='Licencia de diseño: el moa no es un dinosaurio no aviano; las aves son dinosaurios avianos descendientes, pero este yacimiento es cuaternario. Ninguna reconstrucción del juego pertenece a este periodo; aporta huesos huecos, no dientes (las aves no tienen).',
   rel='archaeopteryx gallimimus oviraptor pteranodon'.split(), rel_geo='materiales genéricos (licencia)'),
}
assert set(YAC) == {s['id'] for s in SITIOS}
PART_PROB = 0.015   # hallazgo particular por excavación normal [H]
def probs_propuestas(s):
    """Reponderación neutra: conserva el valor de escasez de dientes+huellas+garras del yacimiento. Fragmentos y cráneo no cambian."""
    t = YAC[s['id']]['tilt']; mats = ['tooth','track','claw']; v = {'tooth':1/MEDIA['fossil_tooth'],'track':1/MEDIA['fossil_track'],'claw':1/MEDIA['fossil_claw']}
    base = {m: s[m] for m in mats}; presup = sum(base[m]*v[m] for m in mats)
    nuevo = {m: base[m]*t[i] for i,m in enumerate(mats)}; k = presup/sum(nuevo[m]*v[m] for m in mats)
    nuevo = {m: min(0.95, nuevo[m]*k) for m in mats}
    return base, {m: round(nuevo[m],4) for m in mats}
# ---- Excavaciones especializadas ----
# multiplicadores sobre la excavación normal; cráneo y diente/huella/garra se refieren a la tasa del yacimiento [H]
ORIENT = {
 'estandar': dict(nombre='Estándar',inv='—',coste=1,dur=1,frag=1,diente=1,huella=1,garra=1,craneo=1,part=1,sacrifica='—'),
 'denticion': dict(nombre='Cata de dentición',inv='paleontologia_2',coste=1.3,dur=1.3,frag=0.6,diente=2.0,huella=1,garra=1,craneo=1,part=1,sacrifica='Menos fragmentos (−40 %)'),
 'huellas': dict(nombre='Levantamiento de huellas',inv='preparacion_fosiles_1',coste=1.3,dur=1.3,frag=0.7,diente=0.8,huella=1.8,garra=1,craneo=1,part=1,sacrifica='Menos fragmentos y dientes'),
 'garras': dict(nombre='Extracción de garras',inv='paleontologia_3',coste=1.4,dur=1.4,frag=0.6,diente=0.8,huella=1,garra=2.0,craneo=1,part=1,sacrifica='Menos fragmentos y dientes'),
 'craneal': dict(nombre='Prospección craneal',inv='paleontologia_3 + n_montaje_na',coste=1.6,dur=1.6,frag=0.5,diente=0.5,huella=0.8,garra=0.8,craneo=2.0,part=1,sacrifica='Mitad de fragmentos y dientes; no garantiza cráneo'),
 'componentes': dict(nombre='Hallazgo preparado',inv='n_montaje_na',coste=1.3,dur=1.3,frag=0.7,diente=0.9,huella=0.9,garra=0.9,craneo=1,part=3.0,sacrifica='Menos fragmentos; el componente suelto es raro (4,5 %)'),
}
def ev(o):
    """Valor de escasez por excavación, en unidades de «excavación media» por material (cinco materiales = 5 en la estándar)."""
    return o['frag']+o['diente']+o['huella']+o['garra']+o['craneo']
def ev_modo(modo):
    return {'normal':dict(coste=1,dur=1,ev=5.0),'profunda':dict(coste=2,dur=2,ev=(RENDIMIENTO['fossil_fragment']+2)/RENDIMIENTO['fossil_fragment']+2+3),   # +2 fragmentos, 2.ª tirada de diente
            'especial':dict(coste=1.5,dur=1.5,ev=1+1+1/ MEDIA['fossil_track']+1+1)}[modo]
def tabla_orientaciones():
    rows = []
    for k, o in ORIENT.items():
        e = ev(o); rows.append(dict(id=k, nombre=o['nombre'], investigacion=o['inv'], coste=o['coste'], dur=o['dur'], ev=round(e,2), ev_por_coste=round(e/o['coste'],2), sacrifica=o['sacrifica']))
    return rows
def costes_yacimiento():
    rows = []
    for s in SITIOS:
        n = s['id']; f = (s['fragments'][0]+s['fragments'][1])/2
        e_eq = f/RENDIMIENTO['fossil_fragment'] + s['tooth']/RENDIMIENTO['fossil_tooth'] + s['track']/RENDIMIENTO['fossil_track'] + s['claw']/RENDIMIENTO['fossil_claw'] + s['skull']/RENDIMIENTO['fossil_skull']
        rows.append(dict(id=n, libras=s['money'], conocimiento=s['knowledge'], segundos=s['seconds'], fragmentos=f, valor=round(e_eq,2), libras_por_valor=round(s['money']/e_eq,1), segundos_por_valor=round(s['seconds']/e_eq)))
    return rows
if __name__ == '__main__':
    for s in SITIOS: print(s['id'], probs_propuestas(s))
    for r in tabla_orientaciones(): print(r)
    for r in costes_yacimiento(): print(r)
    print(ev_modo('profunda'), ev_modo('especial'))
