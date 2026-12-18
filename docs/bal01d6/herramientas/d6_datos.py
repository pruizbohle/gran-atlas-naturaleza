# -*- coding: utf-8 -*-
"""BAL-01D.6 · datos del equipamiento (auditoría [C], diseño [H])."""
import json, os, math
RAIZ = os.environ.get('BAL01_RAIZ', '.')
OUT = os.path.join(RAIZ, 'docs/bal01d6')
MOTOR = json.load(open(os.path.join(OUT, 'datos-motor/objetos.json'), encoding='utf-8'))
NOM_BASE = {'pressed_flower':'Flor prensada','parchment_scrap':'Fragmento de pergamino','river_pebble':'Piedra de río pulida','animal_trace':'Muestra de huellas','ancient_coin':'Moneda antigua','map_fragment':'Fragmento de mapa','polished_lens':'Lente pulida','fossil_fragment':'Fragmento fósil','old_ink':'Tintero antiguo','brass_shard':'Pieza de latón antiguo','carved_wood':'Madera tallada','heron_feather':'Pluma de garza','owl_feather':'Pluma de búho','wolf_tooth':'Colmillo de lobo','otter_whisker':'Bigote de nutria','beaver_tail_scale':'Escama de cola de castor','fossil_amber':'Ámbar fósil','river_pearl':'Perla fluvial'}
LOOT = {'map_fragment':8,'parchment_scrap':7,'pressed_flower':7,'river_pebble':5,'animal_trace':6,'ancient_coin':3,'polished_lens':4,'fossil_fragment':3,'old_ink':2,'brass_shard':2,'carved_wood':3,'heron_feather':2}   # app.js:4799 [C]
LOOT_P = 0.35                     # rollLoot base, app.js:4816 [C]
W = sum(LOOT.values())            # 52
INTER = {'engranaje':{'brass_shard':2},'espejo':{'polished_lens':1,'brass_shard':1},'carta_estelar':{'parchment_scrap':1,'old_ink':1},'placa_daguerrotipo':{'brass_shard':1,'polished_lens':1}}   # RECIPES [C]
NOM_BASE.update({'engranaje':'Engranaje de latón','espejo':'Espejo pulido','carta_estelar':'Carta estelar'})
# fuente de cada ingrediente básico: (origen, tipo de acceso) [C] V316_ORIGINS
FUENTE = {'pressed_flower':'Botín de expedición','parchment_scrap':'Botín de expedición','river_pebble':'Botín de expedición','animal_trace':'Botín de expedición','ancient_coin':'Botín de expedición','map_fragment':'Botín de expedición','polished_lens':'Botín de expedición','fossil_fragment':'Botín, excavaciones','old_ink':'Botín de expedición','brass_shard':'Botín de expedición','carved_wood':'Botín de expedición','heron_feather':'Botín y avistamiento (Gabinete)',
 'owl_feather':'Avistamiento con Gabinete de especímenes','wolf_tooth':'Avistamiento con Gabinete de especímenes','otter_whisker':'Avistamiento con Gabinete de especímenes','beaver_tail_scale':'Avistamiento con Gabinete de especímenes','fossil_amber':'Expedición excepcional (más probable en costa y Namib)','river_pearl':'Campo, biomas Río o Costa, tras avistar fauna'}
def prob_loot(i): return LOOT_P*LOOT[i]/W if i in LOOT else None
def tiradas(i, q): return q/prob_loot(i) if i in LOOT else None
RECETA = {k: v['recipe'] for k, v in MOTOR.items() if v.get('recipe')}
def expandir(req, mult=1, _p=()):
    out = {}
    for k, q in req.items():
        if k in INTER: sub = INTER[k]
        elif k in RECETA and MOTOR[k].get('slot'): sub = RECETA[k]       # equipable fabricado que se consume
        else: out[k] = out.get(k, 0) + q*mult; continue
        for kk, qq in expandir(sub, q*mult).items(): out[kk] = out.get(kk, 0) + qq
    return out
def limitante(e):
    # los fragmentos fósiles también salen de excavaciones (5,45 por excavación): no se cuentan como tiradas de botín
    t = {k: tiradas(k, q) for k, q in e.items() if k in LOOT and k != 'fossil_fragment'}
    return (max(t.values()), max(t, key=t.get)) if t else (0, '')
def total_tiradas(e): return sum(tiradas(k, q) for k, q in e.items() if k in LOOT and k != 'fossil_fragment')
# --- los 12 equipables reales: auditoría [C]
ESP = {  # especialización funcional D1..D5
 'binoculars':'D1','field_telescope':'D1','field_hat':'D4','scholar_hat':'D4','feather_cap':'D2','rain_hood':'D1',
 'brass_compass':'D2','sturdy_pack':'D2','amulet':'D1','amber_charm':'D4','shell_necklace':'D2','museum_medallion':'D5'}
AUD = {
 'binoculars':dict(efecto_motor='manualEncounterBonus(): +0,12 al multiplicador (se suma a prism×0,12)',hook='app.js:2628',aplica='Búsqueda manual',ef='Aplicado [C]',estado='funcional',ctx='Solo búsqueda manual; manualSearchChance = mín(0,96; 0,50×bono)',acum='Aditivo con la mejora «Prismáticos»; sustituido por el catalejo (no suman)',nota='Funcionalmente duplicado por el catalejo (mismo ámbito, doble magnitud)'),
 'field_telescope':dict(efecto_motor='manualEncounterBonus(): +0,24 (sustituye a prismáticos)',hook='app.js:2628',aplica='Búsqueda manual',ef='Aplicado [C]',estado='dominante en su ranura',ctx='Solo búsqueda manual',acum='No suma con prismáticos',nota='Objeto clave: se exige fabricarlo para abrir Sudamérica (CONTINENT_RULES3300); equiparlo no es obligatorio'),
 'brass_compass':dict(efecto_motor='voyageKnowledgeReward(): +round(notas×0,04)',hook='app.js:5130',aplica='Recompensa de conocimiento de expediciones clásicas',ef='Aplicado [C]',estado='débil',ctx='Con notas de 10–40 K el redondeo da +0 a +2 K',acum='Aditivo no existe: bono único',nota='Objeto clave para África (fabricar). Efecto casi nulo'),
 'sturdy_pack':dict(efecto_motor='rollLoot(): +0,03 a la probabilidad de botín (0,35→0,38)',hook='app.js:4816',aplica='Botín de expediciones clásicas',ef='Aplicado en rollLoot [C]; no consultado por las recompensas de E.6 [E: AT-44]',estado='débil; declarado y parcialmente aplicado',ctx='Expediciones cortas y ampliadas; no modalidades de E.6',acum='Suma con el gorro emplumado (0,41 en total)',nota='Ingrediente del Abrigo polar (se consume al fabricarlo)'),
 'field_hat':dict(efecto_motor='knowledgeBonus(): +0,10',hook='app.js:2629',aplica='Conocimiento por búsqueda (manual y automática)',ef='Aplicado [C]',estado='intermedio',ctx='Todas las búsquedas',acum='Aditivo con diario (+0,25/nivel) y relictos; el sombrero académico lo sustituye',nota='Se consume al fabricar el sombrero académico'),
 'feather_cap':dict(efecto_motor='rollLoot(): +0,06 a la probabilidad de botín',hook='app.js:4816',aplica='Botín de expediciones clásicas',ef='Aplicado en rollLoot [C]; no consultado por E.6 [E: AT-44]',estado='débil',ctx='Expediciones clásicas',acum='Suma con el morral',nota='Se consume al fabricar el sombrero académico (coste de oportunidad)'),
 'rain_hood':dict(efecto_motor='helperBonus(): +0,05',hook='app.js:2630',aplica='Probabilidad de encuentro automático',ef='Aplicado [C]',estado='débil',ctx='Solo búsqueda automática con naturalistas',acum='Aditivo con ayudantes y colgante',nota='Se consume en el Abrigo polar'),
 'amulet':dict(efecto_motor='helperBonus(): +0,08',hook='app.js:2630',aplica='Probabilidad de encuentro automático',ef='Aplicado [C]',estado='intermedio',ctx='Búsqueda automática; tope 0,96',acum='Aditivo con la capucha: +13 % relativo',nota='Se consume al fabricar el medallón'),
 'amber_charm':dict(efecto_motor='requestGrant(): +0,05 sobre la subvención base',hook='app.js:2996',aplica='Subvención manual de la Sociedad',ef='Aplicado [C]; interacción con los tramos S2 de E.5B por verificar [E]',estado='débil',ctx='Subvención base (mín. 60 s)',acum='Aditivo con grantBonus',nota='Ingrediente barato (flor + colmillo)'),
 'shell_necklace':dict(efecto_motor='voyageMoneyReward(): +5 % del premio en libras',hook='app.js:5129',aplica='Premio de expediciones clásicas; E.6 aplica ×1,05 una vez [E: AT-44]',ef='Aplicado [C]',estado='débil/útil',ctx='Premio en libras',acum='No acumula con otros descuentos o premios (bono único)',nota='—'),
 'scholar_hat':dict(efecto_motor='knowledgeBonus(): +0,20 (sustituye a field_hat)',hook='app.js:2629',aplica='Conocimiento por búsqueda',ef='Aplicado [C]',estado='dominante en su ranura',ctx='Todas las búsquedas',acum='Aditivo con diario y relictos',nota='Objeto clave para Oceanía; consume sombrero de campo y gorro emplumado'),
 'museum_medallion':dict(efecto_motor='museumRate(): +0,10 dentro del multiplicador del Museo',hook='app.js:4462, 9605',aplica='Ingresos del Museo por animales expuestos',ef='Aplicado [C]',estado='intermedio',ctx='Ingreso pasivo del Museo',acum='Aditivo con economía, conjuntos fósiles, curaduría (tope 20 pts) [C]',nota='Consume amuleto, ámbar fósil, perla fluvial y latón'),
}
SLOT_ES = {'instrument':'Instrumento','hat':'Cabeza','necklace':'Colgante','torso':'Torso'}
# --- cuatro prendas
PRENDAS = {
 'naturalist_vest': dict(nombre='Chaleco de campo', nombre_motor='Chaleco de naturalista', esp='D1', etapa='Europa', nodo='n_equip_1', coste='£345 / 260 K', nodo_nombre='Sastrería de campo · chaleco',
   rec={'pressed_flower':4,'parchment_scrap':3,'river_pebble':2,'heron_feather':1}, rareza='Común',
   silueta='Chaleco abotonado de seis botones, cuello solapa pequeño, dos bolsillos inferiores con solapa y uno de pecho', material='Tweed de lana', color='Verde oliva a marrón tierra', detalles='Botones de asta, costuras de refuerzo, cuaderno asomando por el bolsillo de pecho (opcional)',
   art='Existe: naturalist_vest.webp (280×243, RGBA)', coh='Adecuada: sastrería de 1842'),
 'exploration_jacket': dict(nombre='Chaqueta de expedición', nombre_motor='Chaqueta de exploración', esp='D2', etapa='Asia', nodo='n_equip_2', coste='£390 / 290 K', nodo_nombre='Sastrería de viaje · chaqueta',
   rec={'carved_wood':3,'parchment_scrap':3,'animal_trace':3,'engranaje':1}, rareza='Poco común',
   silueta='Chaqueta corta tipo sahariana con cuatro bolsillos de fuelle y cinturón', material='Lona encerada', color='Arena y ocre', detalles='Hebillas de latón, correas de porte, costuras dobles',
   art='Existe: exploration_jacket.webp (280×252, RGBA)', coh='Adecuada'),
 'advanced_expedition_coat': dict(nombre='Casaca de investigador', nombre_motor='Abrigo de expedición avanzado', esp='D4', etapa='África', nodo='n_equip_3', coste='£435 / 325 K', nodo_nombre='Sastrería de gabinete · casaca',
   rec={'carta_estelar':1,'espejo':1,'old_ink':1,'parchment_scrap':3,'pressed_flower':2}, rareza='Poco común',
   silueta='Casaca larga cruzada a la rodilla, solapas anchas, manga con puño vuelto', material='Paño de lana', color='Burdeos académico con vivos crema', detalles='Botonadura doble de latón, bolsillos interiores para láminas, cuello sin piel (variante propuesta)',
   art='Existe: advanced_expedition_coat.webp (270×320); el cuello de piel sugiere clima frío y choca con el abrigo polar', coh='Aceptable; se propone variante sin piel (prompt 3)'),
 'waterproof_coat': dict(nombre='Abrigo de explorador', nombre_motor='Abrigo impermeable', esp='D3', etapa='Norteamérica', nodo='n_equip_4', coste='£1.040 / 780 K', nodo_nombre='Equipo de exploración exigente',
   rec={'carved_wood':3,'parchment_scrap':3,'animal_trace':3,'fossil_fragment':6,'engranaje':1,'polished_lens':1}, rareza='Poco común',
   silueta='Capote largo con esclavina corta y cuello alto con correa', material='Lona encerada verde', color='Verde militar mate', detalles='Botones de latón, bolsillos hondos, cierre de cuello',
   art='Existe: waterproof_coat.webp (274×320, RGBA)', coh='Adecuada'),
}
# D.3 (alternativa histórica aprobada) para el contraste
D3 = {'naturalist_vest':'+8 % de unidades del botín ordinario (n_equip_1, Europa)','exploration_jacket':'−8 % duración de viaje y excavación normales (Asia)','waterproof_coat':'+10 % premio en libras de expediciones (África)','advanced_expedition_coat':'+1 tirada ordinaria adicional, tope 3 (Norteamérica)'}
E5B = {'n_equip_1':'+6 % relativo de probabilidad manual con field_hat equipado','n_equip_2':'+8 % con binoculars','n_equip_3':'+10 % con sturdy_pack','n_equip_4':'+12 % con scholar_hat'}   # catalogo.csv de E.5B [E]
# --- efectos (bloque E y L)
def ef(i, **k): k['id'] = i; return k
EFECTOS = [
 ef('EF-01', pieza='naturalist_vest', efecto='Hallazgo ambiental manual +1 pp', magnitud=0.01, unidad='puntos porcentuales', accion='Búsqueda manual: tirada de hallazgo ambiental (0,03 → 0,04)', excl='Búsqueda automática; relictos; coleccionables extraordinarios; hallazgos de expedición', momento='En cada búsqueda manual, al calcular la probabilidad', acum='Suma en pp con otros bonos del mismo parámetro', tope='Probabilidad ambiental ≤ 0,08', red='Ninguno (probabilidad)', dep='Ninguna', hook='mec03-collect.js:19 (ambiental.manual) [C]', prueba='AT6-01', comp='Coleccionables ambientales de campo', res='+33 % relativo sobre 0,03; ≈ +0,3 hallazgos por 100 búsquedas'),
 ef('EF-02', pieza='naturalist_vest', efecto='Registro de alimentación manual +2 pp', magnitud=0.02, unidad='puntos porcentuales', accion='Tirada manual de alimentación (12 → 14 %; con «Conducta» de E.5B 15 → 17 %)', excl='Búsqueda automática; evidencias ya registradas', momento='En cada búsqueda manual', acum='Suma en pp con la investigación Conducta', tope='≤ 20 %', red='Ninguno', dep='Especie con registro de alimentación pendiente', hook='Tirada de alimentación de E.5B [E]; localizar en E.8 (parametrizada en integracion.md)', prueba='AT6-02', comp='Evidencias de alimentación', res='+2 pp; sin efecto fuera de la búsqueda manual'),
 ef('EF-03', pieza='exploration_jacket', efecto='−10 % del coste en libras de modalidades prolongadas', magnitud=-0.10, unidad='descuento relativo', accion='Reserva de Campaña extendida, Expedición nocturna, Travesía de largo recorrido y Gran expedición científica', excl='Salida breve; Estudio local; costes en conocimiento; materiales; Caravana; excavaciones', momento='Al reservar recursos (se fija; no se reajusta)', acum='Los descuentos de coste se suman entre sí (equipo + investigación) y no se multiplican', tope='Descuento total de coste ≤ 30 %', red='Hacia arriba al penique', dep='Modalidad habilitada', hook='Coste de reserva de modalidades E.6 (mod_extendida…mod_gran en modalidades.json) [E]', prueba='AT6-03', comp='Libras', res='£500→450, £700→630, £1.400→1.260, £2.000→1.800'),
 ef('EF-04', pieza='waterproof_coat', efecto='−10 % de duración de excavaciones y prospecciones', magnitud=-0.10, unidad='reducción de duración', accion='startExcavation(): duración en cualquier modalidad y orientación; prospecciones documentales', excl='Expediciones; Estudio local; Caravana; Taller; la duración ya fijada de actividades en curso', momento='Al iniciar o programar la actividad (instantánea)', acum='Las reducciones de duración se suman; las ya existentes del juego no se tocan', tope='Reducción total de duración ≤ 30 %', red='Hacia arriba al segundo, mínimo 30 s', dep='Excavaciones habilitadas (Norteamérica)', hook='app.js:3908 startExcavation; mec02-camp.js (modalidades) [C]', prueba='AT6-04', comp='Tiempo', res='Profunda 2×: 1 h → 54 min; sin efecto en probabilidades'),
 ef('EF-05', pieza='waterproof_coat', efecto='Huella +2 pp y garra +1 pp en excavaciones', magnitud=0.02, unidad='puntos porcentuales', accion='Probabilidad de huella y de garra en collectExcavation() antes de la orientación', excl='Cráneo (nunca); diente; ámbar; hallazgos previos a Norteamérica; expediciones y búsquedas', momento='Al liquidar la excavación, sobre la instantánea tomada al iniciarla', acum='Suma en pp con preparacion_fosiles_1 (+10/+5 pp) antes de multiplicar por la orientación', tope='Huella ≤ 0,85; garra ≤ 0,35 tras la orientación', red='Ninguno (probabilidad)', dep='Excavación', hook='app.js:3923 collectExcavation (`track`, `claw`) [C]', prueba='AT6-05', comp='Fragmentos: no; huellas y garras: sí', res='Huella 0,40 → 0,42; garra 0,145 → 0,155 en Columbia Británica'),
 ef('EF-06', pieza='advanced_expedition_coat', efecto='+10 pp en la tirada de evidencia de modalidades científicas', magnitud=0.10, unidad='puntos porcentuales', accion='Tirada de evidencia de Estudio local y Gran expedición (60 → 70 % en la variante L3 de E.6)', excl='Máximo de evidencias por especie; relictos; hallazgos extraordinarios', momento='Instantánea al programar la actividad', acum='Suma en pp con investigaciones de evidencia', tope='Tirada ≤ 80 %', red='Ninguno', dep='Modalidad científica; la variante L3 no está decidida', hook='recompensas de E.6 (recompensas.md, variante L3) [E]', prueba='AT6-06', comp='Evidencias', res='+10 pp de oferta; la realizada nunca supera el máximo por especie'),
 ef('EF-07', pieza='museum_medallion', efecto='Sin cambio: +10 % ingreso del Museo (conserva)', magnitud=0.10, unidad='relativo aditivo', accion='museumRate()', excl='—', momento='Continuo', acum='Aditivo dentro del multiplicador del Museo', tope='El del Museo', red='—', dep='—', hook='app.js:4462 [C]', prueba='AT6-07', comp='—', res='Conserva el valor actual'),
]
# --- actividades
ACT = ['Expedición breve','Estudio local','Campaña extendida','Expedición nocturna','Travesía de largo recorrido','Gran expedición científica','Caravana','Excavaciones','Prospecciones','Taller']
PIEZAS = ['binoculars','field_telescope','brass_compass','sturdy_pack','field_hat','scholar_hat','feather_cap','rain_hood','amulet','amber_charm','shell_necklace','museum_medallion','naturalist_vest','exploration_jacket','advanced_expedition_coat','waterproof_coat']
APL = {  # pieza -> {actividad: 'texto corto'}; vacío = no aplica
 'binoculars':{}, 'field_telescope':{},  # solo búsqueda manual (no es actividad temporizada)
 'brass_compass':{'Expedición breve':'K +4 % (clásicas)'},
 'sturdy_pack':{'Expedición breve':'Botín +3 pp'},
 'feather_cap':{'Expedición breve':'Botín +6 pp'},
 'shell_necklace':{'Expedición breve':'Premio +5 %','Estudio local':'Retorno £ ×1,05 (E.6)','Campaña extendida':'Retorno £ ×1,05 (E.6)','Expedición nocturna':'Retorno £ ×1,05 (E.6)','Travesía de largo recorrido':'Retorno £ ×1,05 (E.6)','Gran expedición científica':'Retorno £ ×1,05 (E.6)'},
 'field_hat':{}, 'scholar_hat':{}, 'rain_hood':{}, 'amulet':{}, 'amber_charm':{}, 'museum_medallion':{},
 'naturalist_vest':{},
 'exploration_jacket':{'Campaña extendida':'Coste £ −10 %','Expedición nocturna':'Coste £ −10 %','Travesía de largo recorrido':'Coste £ −10 %','Gran expedición científica':'Coste £ −10 %'},
 'advanced_expedition_coat':{'Estudio local':'Evidencia +10 pp','Gran expedición científica':'Evidencia +10 pp'},
 'waterproof_coat':{'Excavaciones':'Duración −10 %; huella +2 pp, garra +1 pp','Prospecciones':'Duración −10 %'},
}
# --- límites comunes [H]
LIMITES = [
 ('prob_encuentro','Probabilidad de encuentro','≤ 0,96 (histórico)','Existente [C]'),
 ('desc_coste','Descuento total de coste en libras','≤ 30 %','Evita costes triviales; propuesta [H]'),
 ('red_duracion','Reducción total de duración','≤ 30 % (el globo celeste suma −10 % propio)','Propuesta [H]'),
 ('huella','Probabilidad de huella tras orientación','≤ 0,85','Propuesta [H]'),
 ('garra','Probabilidad de garra tras orientación','≤ 0,35','Propuesta [H]'),
 ('craneo','Probabilidad de cráneo por excavación','≤ 0,08 y sin ningún bono de equipo','Garantía de no determinismo [H]'),
 ('evidencia','Tirada de evidencia','≤ 80 %','Propuesta [H]'),
 ('ambiental','Hallazgo ambiental manual','≤ 0,08','Propuesta [H]'),
 ('museo','Bono de ingreso del Museo','Aditivo dentro del multiplicador del Museo; el de D.5 ≤ +10 %','D.5 [H]'),
]
