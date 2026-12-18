# -*- coding: utf-8 -*-
"""BAL-01D.6 · conjuntos derivados: catálogo, recetas, paleontología, escenarios, migración, pruebas, riesgos."""
import csv, os
from d6_datos import *
def rareza(e, rec=None):
    if 'fossil_amber' in e: return 'Muy rara'
    t, _ = limitante(e)
    return 'Común' if t < 100 else 'Poco común' if t < 200 else 'Rara'
# consumo de otro equipable al fabricar (coste de oportunidad) [C]
CONSUME = {k: [x for x in v['recipe'] if x in MOTOR and MOTOR[x].get('slot')] for k, v in MOTOR.items() if v.get('recipe')}
CLAVE = {'brass_compass':'África','oceanic_quadrant':'Norteamérica','field_telescope':'Sudamérica','scholar_hat':'Oceanía','polar_coat':'Polos'}   # CONTINENT_RULES3300 [C]
def catalogo():
    rows = []
    for k in ['binoculars','field_telescope','brass_compass','sturdy_pack','field_hat','scholar_hat','feather_cap','rain_hood','amulet','amber_charm','shell_necklace','museum_medallion']:
        m = MOTOR[k]; a = AUD[k]; e = expandir(m['recipe'])
        rows.append(dict(id=k, nombre=m['name'], origen='histórico [C]', ranura=m['slot'], ranura_nombre=SLOT_ES[m['slot']], especializacion=ESP[k], ilustracion='Placa vectorial (item-art-v3198.js)', rareza_propuesta=rareza(e), receta=m['recipe'], expandido=e, tiradas_limitantes=round(limitante(e)[0]), material_limitante=limitante(e)[1], consume_equipo=CONSUME[k], objeto_clave=CLAVE.get(k,''), bono_declarado=m['bonus'], efecto_motor=a['efecto_motor'], funcion=a['hook'], aplicacion=a['aplica'], estado_efecto=a['ef'], diagnostico=a['estado'], contexto=a['ctx'], acumulacion=a['acum'], nota=a['nota']))
    for k, p in PRENDAS.items():
        e = expandir(p['rec'])
        rows.append(dict(id=k, nombre=p['nombre'], origen='marcador en el motor; diseño propuesto [H]', ranura='torso', ranura_nombre='Torso', especializacion=p['esp'], ilustracion=p['art'], rareza_propuesta=p['rareza'], receta=p['rec'], expandido=e, tiradas_limitantes=round(limitante(e)[0]), material_limitante=limitante(e)[1], consume_equipo=[], objeto_clave='', bono_declarado='«Efectos pendientes de BAL-01.» (marcador)', efecto_motor='Ninguno: sin receta ni efecto', funcion='inventory-ux01f.js:73–76', aplicacion='—', estado_efecto='Declarado, no aplicado [C]', diagnostico='pendiente', contexto='—', acumulacion='—', nota='Nombre de motor: '+p['nombre_motor']))
    pc = MOTOR['polar_coat']; e = expandir(pc['recipe'])
    rows.append(dict(id='polar_coat', nombre=pc['name'], origen='histórico [C]', ranura='—', ranura_nombre='Objeto clave (no equipable)', especializacion='—', ilustracion='Placa vectorial', rareza_propuesta=rareza(e), receta=pc['recipe'], expandido=e, tiradas_limitantes=round(limitante(e)[0]), material_limitante=limitante(e)[1], consume_equipo=CONSUME['polar_coat'], objeto_clave='Polos', bono_declarado=pc['bonus'], efecto_motor='Preparación exigida por polos_1 (no se consume al investigar)', funcion='app.js:7407–7409, 2198', aplicacion='Acceso a regiones polares', estado_efecto='Aplicado como requisito [C]', diagnostico='clave', contexto='—', acumulacion='—', nota='Se conserva; no ocupa Torso'))
    return rows
def paleo():
    f = os.path.join(RAIZ, 'docs/bal01d5/23-csv/probabilidades.csv'); rows = list(csv.DictReader(open(f, encoding='utf-8-sig')))
    out = []
    for sitio in ['canadian_rocks', 'namib_rocks', 'british_cliffs']:
        r = {x['material']: x for x in rows if x['yacimiento'] == sitio}
        h, g, sk = float(r['huella']['propuesta']), float(r['garra']['propuesta']), float(r['cráneo']['propuesta'])
        for lab, hm, gm, skm, pph, ppg in [('Sin ayudas', 1, 1, 1, 0, 0), ('Laboratorio de fósiles', 1, 1, 1, .10, .05), ('Laboratorio + Abrigo', 1, 1, 1, .12, .06), ('Laboratorio + Abrigo + Levantamiento de huellas', 1.8, .8, 1, .12, .06), ('Laboratorio + Abrigo + Extracción de garras', 1, 2.0, 1, .12, .06), ('Laboratorio + Abrigo + Prospección craneal', .8, .8, 2.0, .12, .06)]:
            hh = min(.85, (h + pph) * hm); gg = min(.35, (g + ppg) * gm); ss = min(.08, sk * skm)
            out.append(dict(yacimiento=sitio, combinacion=lab, huella=round(hh, 3), garra=round(gg, 3), craneo=round(ss, 4), excavaciones_por_craneo=round(1 / ss)))
    return out
ESCENARIOS = [
 ('S1','Equipo histórico','Solo los 12 equipables reales y sus efectos tal cual; Torso vacío; sin n_equip_1…4.','Línea base'),
 ('S2','Equipo corregido','S1 + correcciones documentales (alcance real de gorro y morral) + equivalencia de textos; sin prendas.','Mide el efecto de las correcciones'),
 ('S3','Cuatro prendas nuevas','S2 + las cuatro prendas con un solo Torso equipado según actividad.','Mide ahorro, uso y preferencia'),
 ('S4','Especialización completa','S3 con la mejor carga por actividad (cambiando de equipo entre actividades).','Detecta combinaciones dominantes'),
 ('S5','Configuración equilibrada','S3 con topes comunes (doc 7) y el ajuste que indique S4.','Candidata para implementar'),
]
MEDIR = ['Adquisición por etapa','Utilización real (tiempo equipado)','Preferencia por objetos','Objetos dominantes','Materiales consumidos','Ahorro de tiempo','Ahorro de recursos','Producción pasiva','Rendimiento de expediciones','Rendimiento paleontológico','Efecto económico','Impacto en la progresión territorial']
MIGRACION = [
 ('Partidas sin prendas','`state.equipment.torso` = null y ninguna prenda en `inventory`','No hay nada que migrar: los marcadores no son fabricables hoy'),
 ('Objetos históricos fabricados','12 equipables conservan id, receta, efecto','Sin cambio'),
 ('Equipo ya equipado','`state.equipment[slot]`','Se conserva; ninguna ranura cambia de nombre ni de orden'),
 ('Objetos clave','brass_compass, oceanic_quadrant, field_telescope, scholar_hat, polar_coat','Sin cambio; no se añaden prendas a `CONTINENT_RULES3300`'),
 ('Nodos n_equip_1…4 comprados en la rama experimental','Compra con la semántica de E.5B (bonos a objetos existentes)','El id se reutiliza: hereda la compra sin cobro ni pago retroactivo (regla de E.5B); el bono sustituto se retira y se concede la receta; ninguna partida de producción lo tiene'),
 ('Intercambio de etapa de dos prendas','n_equip_3 abre la casaca y n_equip_4 el abrigo (antes al revés en D.3)','Solo configuración; sin efecto en partidas porque no se implementó'),
 ('Efectos al cargar partida','Los descuentos y las instantáneas están en la actividad','Una actividad reservada antes de la actualización conserva su coste y su resultado'),
 ('Pieza retirada','`equipItem` y 7803 ya desequipan si la cantidad llega a 0','Se conserva'),
 ('Apariencias','Futuras','Una apariencia es un campo aparte (`skin`) sin efectos'),
]
RIESGOS = [
 ('R1','Prendas casi irrelevantes: el efecto de +1 o +2 pp pasa desapercibido','Mostrar el efecto concreto con ejemplos; Codex mide uso y ahorro'),
 ('R2','El Abrigo de explorador se vuelve obligatorio para excavar','Efecto moderado (−10 % duración, +2/+1 pp); el jugador que no excava no lo necesita'),
 ('R3','Combinaciones que garantizan cráneos','Ningún bono de equipo toca el cráneo; tope 0,08; peor caso ≈ 1 cada 14 excavaciones'),
 ('R4','Apilamiento de descuentos y duración con investigaciones y artefactos','Topes comunes de 30 % y suma aditiva dentro de cada ámbito'),
 ('R5','Cambio de equipo de último segundo','Instantánea al reservar o programar; sin repetición de tirada'),
 ('R6','Casaca depende de la variante L3 de E.6 no decidida','Alternativa descrita en EF-06'),
 ('R7','Efectos declarados de gorro y morral no consultados por E.6','Decisión D6-07: documentar el alcance real'),
 ('R8','Ilustraciones raster y vectoriales conviven con estilo distinto','Placas unificadas en una pasada futura; no se rediseña la iconoteca'),
 ('R9','Las prendas aumentan la demanda de talla/latón y compiten con artefactos','Cantidades dentro del rango histórico (85–149 tiradas)'),
 ('R10','Propuestas paleontológicas pendientes de E.7','Efectos EF-04 y EF-05 separables y desactivables'),
]
DECISIONES = [
 ('D6-01','Mantener los identificadores y las ilustraciones de las cuatro prendas','Compatibilidad y arte existente [P]'),
 ('D6-02','Reasignar nombres: Chaleco de campo, Chaqueta de expedición, Casaca de investigador, Abrigo de explorador','Funciones diferenciadas'),
 ('D6-03','Intercambiar las etapas de n_equip_3 (casaca, África) y n_equip_4 (abrigo, Norteamérica)','El abrigo actúa en excavaciones, que abren con Norteamérica'),
 ('D6-04','Un único efecto principal por prenda y ninguna prenda lineal','Evita cuatro versiones crecientes de lo mismo'),
 ('D6-05','No tocar cola, ranuras simultáneas, avistamientos automáticos ni cráneos','Restricciones del propietario'),
 ('D6-06','Topes comunes: descuentos 30 %, duración 30 %, huella 0,85, garra 0,35','Evitar exponenciales'),
 ('D6-07','Documentar el alcance real de gorro y morral (solo expediciones clásicas)','Sin alterar equilibrio en E.8'),
 ('D6-08','Instantánea de efectos al reservar o programar','Recomendación del propietario'),
 ('D6-09','Recetas con ingredientes existentes y sin equipo consumido','Evita dependencias circulares'),
 ('D6-10','Conjuntos guardados: futura comodidad, no ahora','Fuera de alcance'),
]
PENDIENTES = [
 ('P1','Aprobar el intercambio de etapas de n_equip_3 y n_equip_4','Recomendado: aprobar'),
 ('P2','Variante sin piel para la ilustración de la casaca','Recomendado: sí (prompt 3)'),
 ('P3','Si el abrigo conserva el bono de huella y garra o solo el de duración','Recomendado: conservar ambos y medir en E.8'),
 ('P4','Alcance del gorro y el morral en E.6','Documentar el alcance real'),
 ('P5','Variante L3 de evidencias de E.6','Depende de Codex'),
]
