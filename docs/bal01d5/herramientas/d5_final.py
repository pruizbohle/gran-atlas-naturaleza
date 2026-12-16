# -*- coding: utf-8 -*-
"""BAL-01D.5 · conjuntos de datos derivados: beneficios, hitos, migración, pruebas, sobrantes."""
from d5_yac import *
NOM = {r['id']: r['name'] for r in RECETAS}
NOM.update({'fossil_fragment':'Fragmento fósil','fossil_tooth':'Diente fósil','fossil_skull':'Cráneo fósil','fossil_track':'Huella fosilizada','fossil_claw':'Garra fósil','river_pebble':'Piedra de río pulida','fossil_amber':'Ámbar fósil'})
PTS = {'I':1,'II':2,'III':4,'IV':7,'V':11}                      # puntos de exposición acumulados por nivel [H]
PESO = {'Pequeña':0.8,'Mediana':1.0,'Grande':1.2,'Excepcional':1.5}
K_PUNTO = 0.00017                                                 # fracción de ingreso base por punto ponderado [H]
K_SERIE = 0.002                                                   # +0,2 % por serie en nivel III y +0,2 % en nivel V [H]
TOPE_PALEO = 0.10
def pct(mid, n): return K_PUNTO*PTS[n]*PESO[dificultad(mid)]
def resumen_beneficios():
    tot = {n: sum(K_PUNTO*PTS[n]*PESO[dificultad(m)] for m in MONTAJES) for n in NIV}
    series = len(set(ANAT.values()))
    return tot, series
SERIES = sorted(set(ANAT.values()))
def serie_miembros(s): return [m for m in MONTAJES if ANAT[corto(m)] == s]
HITOS_GLOBALES = [
 ('G01','Primera reconstrucción','Obtener cualquier reconstrucción en nivel I',1,'Conserva el reconocimiento de la primera reconstrucción [P]'),
 ('G02','Diez reconstrucciones','10 reconstrucciones en nivel I o superior',1,''),
 ('G03','Colección completa','Las 30 reconstrucciones en nivel I',1,''),
 ('G04','Primer ejemplar de referencia','Primera reconstrucción en nivel IV',0,'Solo reconocimiento'),
 ('G05','Primer ejemplar magistral','Primera reconstrucción en nivel V',1,''),
 ('G06','Diez muestras detalladas','10 reconstrucciones en nivel III o superior',1,''),
 ('G07','Galería magistral','Las 30 reconstrucciones en nivel V',2,'Hito final'),
]
PRESTIGIO_MAX = sum(h[3] for h in HITOS_GLOBALES)
INV_APL = {'n_montaje_na':'−15 % de fragmentos por reconstrucción (D.3)','preparacion_fosiles_1':'+10 pp huellas, +5 pp garras en excavaciones','paleontologia_2':'Tirada extra de cráneo en viaje (1,2 %)','paleontologia_3':'Tirada extra de cráneo en viaje (2,5 %)','excavaciones_1':'+1 fragmento por excavación; 2 yacimientos','n_paleo_cons':'Reserva de fragmentos previa a Norteamérica'}
def investigaciones(mid):
    e = expandir(REC[mid]['requires']); out = ['n_montaje_na','excavaciones_1']
    if e.get('fossil_track') or e.get('fossil_claw'): out.append('preparacion_fosiles_1')
    if e.get('fossil_skull'): out += ['paleontologia_2','paleontologia_3']
    return out
def yacimientos_relevantes(mid):
    k = corto(mid); return [s for s in YAC if k in YAC[s]['rel']]
MIGRACION = [
 ('Reconstrucción histórica completada','collections[id]===true','Se reconoce como nivel I (`paleo.levels[id]=1`)','Sin coste; exposición y bonificaciones históricas intactas'),
 ('Materiales ya consumidos en el montaje','—','Se registran como aportados al nivel I (`contributed`)','Mejora posterior cobra solo el incremento'),
 ('Exposición','displays[collection:id]','Se conserva el estado expuesto/retirado','—'),
 ('Conjuntos históricos (`MUSEUM_FOSSIL_SETS`)','—','Se mantienen sobre el ingreso','No se pagan dos veces: son un bono distinto al paleontológico'),
 ('Componentes sin usar en inventario','inventory[bone_short…]','Se mantienen como existencias','Sirven para niveles II–V'),
 ('Ejemplares «idénticos»','Los montajes son únicos [C]: no existen duplicados','No aplica a montajes; solo a componentes, que son apilables','Sin conversión'),
 ('Partida sin reconstrucciones','—','`paleo.levels` vacío','Nada que migrar'),
 ('Hitos globales','—','Se calculan al cargar desde los niveles (idempotentes, sin pagar con retroactivo duplicado)','Prestigio se acredita una vez por hito en un registro'),
 ('Migración fallida','—','Se conserva el estado heredado y se reintenta','Sin pérdida'),
]
SOBRANTES = [
 ('Reutilizar en otras reconstrucciones','Los componentes compartidos (hueso corto/largo, vértebra, costilla…) sirven a varias especies','Vigente; prioritaria','Sin riesgo'),
 ('Proyectos de curaduría','Existen y ya convierten fragmentos, huellas y huesos en puntos con tope de 20','Vigente [C]','Tope existente 20 puntos'),
 ('Donación científica','Entrega de sobrantes a la Sociedad: avanza un contador de reconocimiento, sin libras','Propuesta [H]','Sin economía: evita comprar prestigio'),
 ('Intercambio','La Caravana ya tiene intercambios de coleccionables por rareza; incluir fósiles sobrantes solo al nivel de «raras» con pérdida','Propuesta [H][S]','Evaluar con E.7'),
 ('Venta','Precio muy bajo y fijo, solo como último recurso','No recomendada','Puede reabrir inflación de libras'),
 ('Duplicados físicos','No se permiten reconstrucciones duplicadas: el nivel V es el máximo','Decisión [P]','Evita ingresos acumulativos ilimitados'),
]
PRUEBAS = []
def P(i, area, dado, cuando, entonces): PRUEBAS.append(dict(id='AT-%02d'%i, area=area, dado=dado, cuando=cuando, entonces=entonces))
P(1,'Nivel I','Reconstrucción histórica no completada','Fabricar con la receta vigente','Coste idéntico al histórico; nivel I')
P(2,'Nivel I','Partida con collections[id]=true','Cargar tras la migración','levels[id]=1; no se cobra nada')
P(3,'Mejora','Nivel I y materiales acumulados del nivel II','Mejorar I→II','Se consume solo el incremento')
P(4,'Mejora','Faltan componentes','Mejorar','Rechazado sin cargo; la ficha lista faltantes')
P(5,'Monotonía','Cualquier reconstrucción','Comparar niveles','Cada componente es ≥ al del nivel anterior')
P(6,'Sin retroceso','Nivel III','Cambiar curva de configuración','Los materiales ya aportados no se reducen')
P(7,'Nivel máximo','Nivel V','Intentar mejorar','Rechazado: no existe nivel VI')
P(8,'Consulta gratuita','Ficha abierta','Consultar','Sin cargo ni cambio de estado')
P(9,'Exposición','Mejora de una reconstrucción expuesta','Mejorar','Sigue expuesta')
P(10,'Beneficio','Nivel II→III','Calcular ingreso','Aumenta exactamente el delta de puntos ponderados')
P(11,'Tope','Todas en V','Calcular bono paleontológico','No supera +10 %')
P(12,'Series','Todas las de una serie en III','Evaluar','+0,2 % una sola vez')
P(13,'Prestigio','Primera reconstrucción','Obtener nivel I','+1 prestigio una vez; no se repite al migrar')
P(14,'Prestigio','Hito ya pagado','Recargar','Sin pago duplicado')
P(15,'Prestigio','Fuente','Revisar','Ninguna ruta de continente exige estos hitos')
P(16,'Excavación','Normal','Excavar','Probabilidades idénticas a las del motor')
P(17,'Orientación','Cata de dentición','Excavar','Menos fragmentos, más dientes; coste ×1,3')
P(18,'Orientación','Prospección craneal','Excavar 100 veces','Cráneo no garantizado en ninguna tirada')
P(19,'Orientación','Sin la investigación','Elegir orientación','Rechazada')
P(20,'Excavaciones','Antes de Norteamérica','Intentar excavar','No disponible; los hallazgos tempranos siguen por expediciones y búsqueda')
P(21,'Hallazgo temprano','Cráneo antes de Norteamérica','Entrega con uniforme bajo','Se acredita; sin filtro nuevo')
P(22,'Hallazgo particular','Yacimiento con componente asociado','Excavar','1,5 % por excavación normal; nunca garantizado')
P(23,'Compatibilidad','Equipo actual','Excavar','Sin cambio (ningún equipo afecta excavaciones [C])')
P(24,'Persistencia','Mejorar y recargar','Cargar','Mismo nivel y existencias')
P(25,'Persistencia','Exportar/importar','Importar','Niveles y hitos conservados')
P(26,'Coherencia','Especie sin dientes','Niveles II–V','Ningún nivel añade dientes ni cuernos que no correspondan')
P(27,'Interfaz','Ficha','Abrir','Muestra nivel actual y siguiente, faltantes, beneficio actual y siguiente')
P(28,'Cosmética','Cualquier compra futura','Revisar','Ningún nivel ni yacimiento se vende')
P(29,'Bloqueos','Jugador sin cráneos','Nivel I–IV','Alcanzable sin cráneo salvo las 6 reconstrucciones históricas que lo exigen')
P(30,'Regresión','Sin usar niveles','Jugar','Idéntico al motor actual')
# Datos de hitos tempranos de E.5B (siete partidas regulares, día 45, antes de la primera visita) [E]
E5B = dict(partidas=7,fragmentos=473,dientes=111,huellas=8,ambares=3,garras=2,craneos=0,encuentros_auto=7376164,manuales=13415,viajes=3152,craneos_esperados=3.58)
def inmediatas():
    """Reconstrucciones de nivel I costeables con la existencia media previa a Norteamérica [A]."""
    stock = {'fossil_fragment':E5B['fragmentos']/7,'fossil_tooth':E5B['dientes']/7,'fossil_track':E5B['huellas']/7,'fossil_claw':E5B['garras']/7,'fossil_skull':0}
    lista = sorted(MONTAJES, key=lambda m: exp_receta(m).get('fossil_fragment',0)); ok = []
    for m in lista:
        e = exp_receta(m)
        if all(stock.get(k,0) >= v for k,v in e.items() if k!='river_pebble'):
            ok.append(corto(m))
            for k,v in e.items():
                if k in stock: stock[k] -= v
    return stock, ok
if __name__ == '__main__':
    print(resumen_beneficios(), len(SERIES), PRESTIGIO_MAX); print(inmediatas())
    for s in SERIES: print(s, [corto(m) for m in serie_miembros(s)])
