# -*- coding: utf-8 -*-
"""BAL-01D.4 / E.6-DISEÑO · datos de diseño y cálculos aritméticos. Solo propuestas; no toca el motor."""
import json, os, math
RAIZ = os.environ.get('BAL01_RAIZ', '.')
D3 = os.path.join(RAIZ, 'docs/bal01d3')
ETAPAS = ['Islas Británicas','Europa','Asia','África','Norteamérica','Sudamérica','Oceanía','Polos','Océanos','Océanos profundos','Fosas abisales']
IDX = {e:i for i,e in enumerate(ETAPAS)}
TIER = {'T1':120,'T2':300,'T3':650,'T4':1200}
def coste(t,e):
    m = round(TIER[t]*(1+0.15*IDX[e])/5)*5
    return m, round(m*0.75/5)*5

# Precios de mercado vigentes [C] (TRADE_MARKET); los dos últimos son hipótesis de valoración [H].
PRECIO = {'parchment_scrap':45,'pressed_flower':40,'river_pebble':30,'carved_wood':80,'polished_lens':160,'brass_shard':200,'old_ink':180,'animal_trace':60,'fossil_fragment':50}
NOMBRE = {'parchment_scrap':'Fragmento de pergamino','pressed_flower':'Flor prensada','river_pebble':'Guijarro de río','carved_wood':'Madera tallada','polished_lens':'Lente pulida','brass_shard':'Esquirla de latón','old_ink':'Tinta antigua','animal_trace':'Huella animal','fossil_fragment':'Fragmento fósil'}
VAL_FOSIL = {'fossil_tooth':120,'fossil_skull':900,'fossil_amber':600}  # valoración nominal [H] solo para comparar
P_CART = 0.35   # fuente dirigida principal por tirada cartográfica (E.5) [C]
P_EXTRA = 0.002 # extra de la fuente avanzada (E.5) [C]

# ---- Modalidades ------------------------------------------------------------------------------
# dur: (min,max,fija) en segundos; ret: libras de retorno; k: conocimiento de retorno; rolls: tiradas de material.
MOD = {
 'mod_breve': dict(nombre='Salida breve', orden=1, inv='(módulo base)', inv_nombre='Sin investigación: disponible desde el inicio', etapa='Islas Británicas',
   inst='Astillero (expediciones), Excavaciones, Prospecciones documentales, Sondeo', dur=(120,900,None), costeL=None, costeK=None, mats={}, ret=None, k=None, rolls=None,
   slots=1, objetivos=['Modos vigentes (normal, botánica, reconocimiento, oceanográfica, arqueológica, extraordinaria)'], cart_tiradas=1,
   cond='Requisitos vigentes de cada ruta (prestigio, mapas, investigación)', espec='Sin especialización añadida', desc='Lo que ya existe: dentro de una sesión y útil toda la partida. No cambia ningún valor.'),
 'mod_intermedia': dict(nombre='Estudio local', orden=2, inv='d4_campanas', inv_nombre='Campañas regionales', etapa='Europa',
   inst='Astillero', dur=(1800,3600,2700), costeL=120, costeK=0, mats={'parchment_scrap':2}, ret=100, k=15, rolls=3,
   slots=1, cart_tiradas=0, cond='Región del objetivo ya visitada; una por tipo de objetivo no es obligatoria', espec='Botánica · Zoología · Cartografía',
   desc='Estudio de una región ya conocida de 30–60 min: un hallazgo especializado, sin tiempo de espera en sesión.',
   obj={'flora':dict(nombre='Flora local',esp='Botánica',w={'pressed_flower':.5,'parchment_scrap':.2,'river_pebble':.15,'carved_wood':.15}),
        'fauna':dict(nombre='Fauna local',esp='Zoología',w={'animal_trace':.5,'pressed_flower':.15,'river_pebble':.15,'parchment_scrap':.2}),
        'levantamiento':dict(nombre='Levantamiento topográfico',esp='Cartografía',w={'parchment_scrap':.35,'river_pebble':.30,'polished_lens':.15,'carved_wood':.20},cart=1)}),
 'mod_extendida': dict(nombre='Campaña extendida', orden=3, inv='n_logistica_1', inv_nombre='Aprovisionamiento por mayor (reutilizado como «Logística de campo»)', etapa='Asia',
   inst='Astillero', dur=(7200,14400,10800), costeL=500, costeK=0, mats={'parchment_scrap':3,'river_pebble':2}, ret=400, k=30, rolls=6,
   slots=1, cart_tiradas=2, cond='Continente del objetivo visitado; requiere Campañas regionales (cadena de dependencias)', espec='Exploración regional · Comercio · Geología',
   desc='Campaña regional de 2–4 h: dirige un objetivo (mapa, abastecimiento o geología) y deja un informe al volver.',
   obj={'regional':dict(nombre='Exploración regional',esp='Exploración regional',w={'parchment_scrap':.30,'river_pebble':.25,'polished_lens':.2,'carved_wood':.15,'old_ink':.10},cart=2),
        'abastecimiento':dict(nombre='Abastecimiento comercial',esp='Comercio',w={'brass_shard':.15,'old_ink':.15,'polished_lens':.10,'carved_wood':.30,'parchment_scrap':.20,'river_pebble':.10}),
        'geologica':dict(nombre='Campaña geológica',esp='Geología',w={'river_pebble':.45,'polished_lens':.25,'brass_shard':.2,'carved_wood':.10})},
   extra_fosil=0.005),
 'mod_nocturna': dict(nombre='Expedición nocturna', orden=4, inv='n_turnos_1', inv_nombre='Guardias nocturnas (reutilizado como «Métodos de observación nocturna»)', etapa='África',
   inst='Astillero', dur=(28800,28800,28800), costeL=700, costeK=0, mats={'polished_lens':1,'parchment_scrap':2}, ret=450, k=40, rolls=8,
   slots=1, cart_tiradas=0, cond='Continente del objetivo visitado; nunca entrega relictos ni indicios', espec='Zoología nocturna · Estudios de conducta',
   desc='Ocho horas de observación de hábitats y fauna nocturnos: pensada para dejarla de noche; no sustituye la búsqueda de relictos en Campo.',
   garantizado={'animal_trace':2},
   obj={'censo':dict(nombre='Censo nocturno',esp='Zoología',w={'animal_trace':.45,'pressed_flower':.10,'polished_lens':.15,'old_ink':.10,'river_pebble':.20}),
        'conducta':dict(nombre='Estudio de conducta',esp='Estudios de conducta',w={'animal_trace':.35,'old_ink':.25,'parchment_scrap':.25,'polished_lens':.15})},
   extra_fosil=0.005),
 'mod_largo': dict(nombre='Travesía de largo recorrido', orden=5, inv='d4_largo', inv_nombre='Travesías de largo recorrido', etapa='Norteamérica',
   inst='Astillero', dur=(43200,43200,43200), costeL=1400, costeK=40, mats={'brass_shard':1,'carved_wood':2}, ret=900, k=60, rolls=11,
   slots=1, cart_tiradas=0, cond='Alta preparación: consume provisiones; requiere Norteamérica visitada', espec='Oceanografía · Paleontología de superficie',
   desc='Operación de 12 h con preparación alta (provisiones y libras). No es una expedición breve multiplicada: tiene tablas propias.',
   fosil_op={'fossil_tooth':0.06,'fossil_skull':0.005,'fossil_amber':0.03},
   obj={'oceano':dict(nombre='Campaña oceanográfica',esp='Oceanografía',w={'river_pebble':.2,'polished_lens':.25,'brass_shard':.2,'old_ink':.2,'carved_wood':.15}),
        'paleo':dict(nombre='Paleontología de superficie',esp='Paleontología',w={'fossil_fragment':.5,'river_pebble':.15,'animal_trace':.15,'brass_shard':.1,'polished_lens':.1},solo_fosil=True)}),
 'mod_gran': dict(nombre='Gran expedición científica', orden=6, inv='d4_gran', inv_nombre='Grandes expediciones científicas', etapa='Sudamérica',
   inst='Astillero', dur=(86400,86400,86400), costeL=2000, costeK=100, mats={'polished_lens':2,'old_ink':2,'brass_shard':1}, ret=1300, k=120, rolls=14,
   slots=1, cart_tiradas=3, cond='Proyecto: un único proyecto Gran por mapa pendiente; sin hallazgos extraordinarios garantizados', espec='Cartografía · Proyecto científico',
   desc='Proyecto de 24 h, cartográfico o científico. Aporta como máximo 3 de las 10 piezas de un mapa y evidencias para estudios especializados.',
   obj={'cartografico':dict(nombre='Proyecto cartográfico',esp='Cartografía',w={'parchment_scrap':.30,'old_ink':.25,'polished_lens':.25,'river_pebble':.20},cart=3),
        'cientifico':dict(nombre='Proyecto científico',esp='Proyecto científico',w={'animal_trace':.25,'pressed_flower':.2,'polished_lens':.2,'old_ink':.2,'brass_shard':.15},evid=2)}),
}
DESCUENTO_EXP_OC = {'mod_nocturna':0.8,'mod_largo':0.8,'mod_gran':0.8}   # n_exp_oc ampliado a Gran (adenda)
DESCUENTO_LOGISTICA = {'mod_intermedia':0.9,'mod_extendida':0.9}          # n_logistica_1 ampliado (adenda)

def val_mats(m): return sum(PRECIO[i]*n for i,n in m.items())
def valor_tirada(w): return sum(PRECIO[i]*p for i,p in w.items())
def esperado(mid):
    m = MOD[mid]
    if not m.get('obj'): return None
    out = {}
    for oid,o in m['obj'].items():
        tir = m['rolls']
        v_mats = tir*valor_tirada(o['w'])
        if m.get('garantizado'): v_mats += sum(PRECIO[i]*n for i,n in m['garantizado'].items())
        cart = o.get('cart',0)
        costo_total = m['costeL'] + val_mats(m['mats'])
        valor = m['ret'] + v_mats
        if m.get('fosil_op'): valor += sum(VAL_FOSIL[i]*p for i,p in m['fosil_op'].items()) if o.get('solo_fosil') else 0
        h = m['dur'][2]/3600
        out[oid] = dict(valor_mats=round(v_mats), valor_total=round(valor), coste_total=round(costo_total), neto=round(valor-costo_total), ratio=round(valor/costo_total,2),
                        neto_h=round((valor-costo_total)/h), cart_esp=round(cart*P_CART,2), cart_max=cart, h=h)
    return out

# ---- Cartografía: aritmética de mapas (10 piezas, tope 10) ------------------------------------
CART_PRESUPUESTO_DIA = {  # tiradas cartográficas dirigidas máximas por 24 h móviles (hipótesis)
 'breve+intermedia':4, 'extendida':4, 'gran':3}
def dias_mapa(piezas_dia): return round(10/piezas_dia,1)

# ---- Instalaciones y colas ----------------------------------------------------------------------
NIVELES = ['I','II','III','IV','V']
COLA_SLOT = [0,0,1,2,3]      # hipótesis del encargo: cola adicional por hueco
COLA_INST = [0,0,1,2,3]      # recomendada: por instalación
CAP = {  # capacidad simultánea sin nodos históricos (E.4 instalaciones.json) [C]
 'Astillero':[2,3,3,4,4], 'Caravana':[1,2,2,3,4], 'Prospecciones':[1,2,2,2,3], 'Excavaciones':[1,2,2,3,3]}
CAP_NODO = {'Astillero':('flota_1',1),'Prospecciones':('relictos_1',1),'Excavaciones':('excavaciones_1',1),'Caravana':(None,0)}

# ---- Offline -------------------------------------------------------------------------------------
OFF = [('Inicial',8,'Módulo base'),('Intermedia',10,'n_auxiliar_1 · Auxiliares regionales (Asia)'),('Avanzada',12,'n_auxiliar_3 · Naturalistas de la frontera (Norteamérica)')]
def pasivo_acreditado(ausencia_h, limite_h): return min(ausencia_h, limite_h)
ABS = [8,10,12,24,72]

# ---- Adenda al catálogo D.3 ----------------------------------------------------------------------
def nodo_nuevo(id_, nombre, fam, etapa, tier, efecto, deps, just, magn):
    l,k = coste(tier, etapa)
    return dict(id=id_, nombre=nombre, familia=fam, etapa=etapa, visita=etapa, libras=l, conocimiento=k, tier=tier, efecto=efecto, deps=deps, just=just,
                evento='onPurchase', magnitud=magn, estado='Nuevo D.4', clase='Nuevo')
ADENDA_NUEVOS = [
 nodo_nuevo('d4_campanas','Campañas regionales','Expediciones','Europa','T2','Habilita la modalidad Estudio local (30–60 min) en el Astillero.',['astillero'],
   'No existe ningún nodo europeo que habilite estudios de duración media; la modalidad necesita su investigación (decisión D4-02).',{'op':'habilita','param':'modalidad','value':'mod_intermedia'}),
 nodo_nuevo('d4_largo','Travesías de largo recorrido','Expediciones','Norteamérica','T3','Habilita la modalidad Travesía de largo recorrido (12 h) en el Astillero.',['n_logistica_1'],
   'Ningún nodo norteamericano de D.3 habilita operaciones de 12 h; reutilizar `n_exp_oc` (Oceanía) lo retrasaría al menos 40 días.',{'op':'habilita','param':'modalidad','value':'mod_largo'}),
 nodo_nuevo('d4_gran','Grandes expediciones científicas','Expediciones','Sudamérica','T4','Habilita la modalidad Gran expedición científica (24 h) en el Astillero.',['d4_largo'],
   'Cierra la cadena de modalidades; coste T4 por ser la modalidad de mayor alcance.',{'op':'habilita','param':'modalidad','value':'mod_gran'}),
]
ADENDA_AJUSTES = [
 dict(id='n_logistica_1', cambio='Añade efecto: habilita Campaña extendida; el −10 % de libras se extiende a Estudio local y Campaña extendida. Dependencia adicional: `d4_campanas`. Coste sin cambios.',
      motivo='Reutilización: la investigación «Logística de campo» del encargo ya existe como Aprovisionamiento por mayor (Asia).'),
 dict(id='n_turnos_1', cambio='Añade efecto: habilita Expedición nocturna. Sin dependencias nuevas. Coste sin cambios.',
      motivo='Reutilización: «Métodos de observación nocturna»; D.3 ya la justificaba como preparación de la modalidad nocturna.'),
 dict(id='n_exp_oc', cambio='El −20 % de libras se extiende a Gran expedición (además de Nocturna y Largo recorrido). No se acumula con n_logistica_1 (ámbitos disjuntos).',
      motivo='El nodo ya dependía de E.6; Gran es la modalidad de mayor coste.'),
 dict(id='n_auxiliar_1', cambio='Añade efecto: el límite de producción sin conexión sube de 8 h a 10 h (solo producción pasiva).', motivo='Organización de ayudantes (Asia, ~día 8).'),
 dict(id='n_auxiliar_3', cambio='Añade efecto: el límite de producción sin conexión sube de 10 h a 12 h (solo producción pasiva).', motivo='Administración avanzada de ayudantes (Norteamérica, ~día 55).'),
]
def cargar_d3():
    return json.load(open(os.path.join(D3,'catalogo-finalista.json'),encoding='utf-8'))
