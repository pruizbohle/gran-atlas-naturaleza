# -*- coding: utf-8 -*-
"""Genera el catálogo conceptual de investigaciones BAL-01D (no toca el motor)."""
import json, csv, sys, collections
import os
INV=os.environ.get('BAL01B_INVENTARIO','docs/bal01b/inventario-motor.json')  # ruta del inventario de Codex (rama bal-01/auditoria-cuantitativa, solo lectura)
OUT=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'')
T=json.load(open(INV))['tables']
HIST={r['id']:r for r in T['research']}
GRAPH=[(e['from'],e['to']) for e in T['researchGraph']]
HDEPS=collections.defaultdict(list)
for a,b in GRAPH: HDEPS[b].append(a)

CONT=['BR','EU','AS','AF','NA','SA','OC','PO','MA','PR','AB']
CNAME={'BR':'Islas Británicas','EU':'Europa','AS':'Asia','AF':'África','NA':'Norteamérica','SA':'Sudamérica','OC':'Oceanía','PO':'Polos','MA':'Océanos','PR':'Océanos profundos','AB':'Fosas abisales'}
CIDX={c:i for i,c in enumerate(CONT)}
GATE={'asia_1':'AS','africa_1':'AF','nuevo_mundo_1':'AF','norteamerica_1':'NA','sudamerica_1':'SA','oceania_1':'OC','polos_1':'PO','mares_superficiales_1':'MA','exploracion_profunda_1':'PR','exploracion_abisal_1':'AB'}
# acreditación necesaria para comprar nodos del continente (nodo-compuerta que lo abre)
ACRED={'AS':'asia_1','AF':'africa_1','NA':'norteamerica_1','SA':'sudamerica_1','OC':'oceania_1','PO':'polos_1','MA':'mares_superficiales_1','PR':'exploracion_profunda_1','AB':'exploracion_abisal_1'}

# ---- históricas: id -> (continente, familia, nivel, estado, tipo, magnitud/propuesta, límite, utilidad, justificación)
# estado: C conservada, D dividida en niveles, R reubicada
H={
'cuaderno_1':('BR','Métodos científicos',1,'C','multiplicativa controlada','+25 % conocimiento por observación (sin cambio)','Suma con sombrero y relictos; tope combinado a definir en BAL-01E','Base del Cuaderno desde el primer minuto','Núcleo del bucle inicial; debe seguir al inicio'),
'prismaticos_1':('BR','Observación',1,'C','cuantitativa aditiva','+12 % relativo manual (50→56 %)','Sustituido por Catalejo de campo (artefacto)','Mejora temprana del Campo manual','Primera decisión de compra barata'),
'prismaticos_2':('EU','Observación',2,'C','cuantitativa aditiva','Actual +24 % acumulado; intermedia +18 %; ambiciosa +15 %','Máximo de probabilidad manual 62 % (actual)','Mantiene valor del Campo manual en Europa','Conserva el efecto y lo limita a Europa'),
'metodo_1':('BR','Automatización',1,'C','función','Búsqueda automática cada 3 s (sin cambio)','Intervalo mínimo 3 s en Británicas','Primera automatización; la partida deja de ser solo manual','Al inicio acerca el juego incremental'),
'metodo_2':('EU','Automatización',2,'C','cuantitativa aditiva','Búsqueda cada 2 s (sin cambio)','Europa no baja de 2 s','Techo automático europeo','Evita 0,5 s en Europa'),
'metodo_3':('AS','Automatización',3,'R','cuantitativa aditiva','Búsqueda cada 1 s (sin cambio, reubicada)','Techo asiático 1 s','Distribuye la automatización por continentes','Relocalizar sin cambiar magnitud preserva derechos adquiridos'),
'metodo_4':('AF','Automatización',4,'R','cuantitativa aditiva','Búsqueda cada 0,5 s (sin cambio, reubicada)','Techo africano 0,5 s','Cierre de la curva de velocidad','Evita 0,5 s antes de África'),
'novato':('BR','Ayudantes',1,'D','capacidad','Cada ayudante +3 % relativo; tope de ayudantes por continente (2/4/6/8/10)','Tope 2 en Británicas; sube con los nodos de auxiliares','Primer ayudante; crecimiento continental','Hoy se llegan a 10 ayudantes en Europa'),
'capacitacion_1':('BR','Ayudantes',1,'C','cuantitativa aditiva','+8 % relativo a probabilidad automática (sin cambio)','Tope combinado +45 %','Mejora la eficiencia de ayudantes','Requisito de Astillero; debe quedar temprano'),
'capacitacion_2':('AS','Ayudantes',2,'R','cuantitativa aditiva','+16 % total (reubicada)','Tope combinado +45 %','Mejora tras abrir Asia','Retrasa la potencia de ayudantes'),
'astillero':('BR','Expediciones',1,'C','función','Desbloquea expediciones (sin cambio)','—','Expediciones tempranas pedidas por el propietario','Debe estar al inicio'),
'sociedad_1':('EU','Sociedad',1,'C','cuantitativa aditiva','+25 % libras en subvenciones','—','Mejora de ingresos de ritmo','Sociedad en Europa según modelo híbrido'),
'sociedad_2':('EU','Sociedad',2,'C','cuantitativa aditiva','+50 % libras al canjear notas','—','Hace útiles las notas de campo','Se conserva'),
'rutas_1':('BR','Navegación',1,'C','función','Nuevas rutas de expedición','—','Variedad de expediciones tempranas','Parte del Astillero temprano'),
'rutas_2':('EU','Navegación',2,'C','función','Rutas avanzadas','—','Prepara Asia','Eslabón previo a la cartografía de Asia'),
'casco_1':('EU','Logística',1,'C','multiplicativa controlada','−15 % tiempo de viaje','Tope acumulado con el Astillero a definir','Reduce esperas','Se conserva'),
'flota_1':('AS','Logística',2,'R','capacidad','+1 expedición simultánea (reubicada)','—','Capacidad de actividades','Evita capacidad de expediciones máxima en Europa'),
'gabinete_1':('EU','Museología',1,'C','función','Muestras de especies elegibles (2 % manual / 0,5 % auto)','—','Abre muestras y Museo inicial','Museo inicial en Europa'),
'economia_museo_1':('AS','Museología',2,'R','multiplicativa controlada','+15 % ingreso de exposiciones','Tope de atractivo del Museo','Ingresos del Museo','Relocalizada para no inflar ingresos en Europa'),
'asia_1':('AS','Cartografía',1,'C','acceso','Acceso a Asia (requiere Mapa de Asia)','—','Compuerta continental','Se conserva como compuerta'),
'africa_1':('AF','Cartografía',2,'C','acceso','Acceso a África (requiere Mapa de África)','—','Compuerta continental','Se conserva'),
'nuevo_mundo_1':('AF','Navegación',3,'C','acceso','Viajes atlánticos; exige Cuadrante (fabricable solo tras África)','—','Compuerta atlántica','Se vincula a la etapa africana'),
'norteamerica_1':('NA','Cartografía',3,'C','acceso','Acceso a Norteamérica','—','Compuerta continental','Se conserva'),
'sudamerica_1':('SA','Cartografía',4,'C','acceso','Acceso a Sudamérica','—','Compuerta continental','Se conserva'),
'oceania_1':('OC','Cartografía',5,'C','acceso','Acceso a Oceanía','—','Compuerta continental','Se conserva'),
'polos_1':('PO','Expediciones',6,'C','acceso','Acceso a los Polos (Abrigo polar)','—','Compuerta continental','Se conserva'),
'mares_superficiales_1':('MA','Oceanografía',1,'C','acceso','Acceso a Océanos (superficie)','—','Compuerta continental','Se conserva'),
'exploracion_profunda_1':('PR','Oceanografía',2,'C','acceso','Acceso a Océanos profundos (Equipo de sondeo)','—','Compuerta continental','Se conserva'),
'exploracion_abisal_1':('AB','Oceanografía',3,'C','acceso','Acceso a Fosas abisales','—','Compuerta continental','Se conserva'),
'fondos_x1':('BR','Sociedad',1,'C','función','Aporte £100→70 conocimiento','—','Convierte libras en conocimiento','Útil si se corrige la proporción £/conocimiento'),
'fondos_x10':('AS','Sociedad',2,'R','función','Aporte ×10 (comodidad)','—','Comodidad','Sin decisión: se reubica'),
'fondos_x100':('AF','Sociedad',3,'R','función','Aporte ×100 (comodidad)','—','Comodidad','Sin decisión: se reubica'),
'fondos_x1000':('MA','Sociedad',4,'R','función','Aporte ×1000 (comodidad)','—','Comodidad','Se reubica a la etapa de grandes importes'),
'grupos_1':('EU','Precisión',1,'C','cuantitativa aditiva','10 % de segunda especie (manual)','—','Más descubrimientos manuales','Se conserva'),
'grupos_2':('AS','Precisión',2,'R','cuantitativa aditiva','20 % de segunda especie (manual)','—','Escalón de Campo manual','Reubicada'),
'grupos_3':('AF','Precisión',3,'R','cuantitativa aditiva','25 % de dos y 5 % de tres (manual)','—','Escalón de Campo manual','Reubicada'),
'censo_campo_1':('EU','Censos',1,'C','multiplicativa controlada','×2 avistamientos manuales','—','Avistamientos manuales','Se conserva'),
'censo_campo_2':('AF','Censos',2,'R','multiplicativa controlada','×3 avistamientos manuales','—','Avistamientos manuales','Reubicada'),
'grupos_auto_1':('NA','Automatización',5,'R','función','12 % de dos y 2 % de tres especies automáticas','—','Automatización de grupos','Evita grupos automáticos antes de Norteamérica'),
'censo_auto_1':('SA','Automatización',6,'R','multiplicativa controlada','Censos automáticos ×2 con límite por especie y hora','Límite por especie/hora según continente','Cierra la automatización','Evita censo automático ×2 antes de Sudamérica'),
'masto_1':('EU','Mastozoología',1,'C','multiplicativa controlada','Peso de mamíferos raros ×1,12/×1,30/×1,10','—','Orienta el hallazgo hacia mamíferos','Se conserva'),
'masto_2':('AF','Mastozoología',2,'R','multiplicativa controlada','Pesos ×1,25/×1,65/×1,45','—','Orienta hacia fauna de sabana','Reubicada a la sabana'),
'ornito_1':('EU','Ornitología',1,'C','multiplicativa controlada','Pesos de aves ×1,12/×1,30/×1,10','—','Orienta hacia aves','Se conserva'),
'ornito_2':('SA','Ornitología',2,'R','multiplicativa controlada','Pesos ×1,25/×1,65/×1,45','—','Orienta hacia aves neotropicales','Reubicada'),
'herpeto_1':('AS','Herpetología',1,'R','multiplicativa controlada','Pesos de reptiles y anfibios ×1,12/×1,30/×1,10','—','Orienta hacia reptiles','Reubicada a Asia'),
'herpeto_2':('SA','Herpetología',2,'R','multiplicativa controlada','Pesos ×1,25/×1,65/×1,45','—','Orienta hacia herpetofauna','Reubicada'),
'ictio_1':('NA','Ictiología',1,'R','multiplicativa controlada','Pesos de peces ×1,12/×1,30/×1,10','—','Orienta hacia peces','Reubicada a América'),
'ictio_2':('OC','Ictiología',2,'R','multiplicativa controlada','Pesos ×1,25/×1,65/×1,45','—','Orienta hacia peces del Pacífico','Reubicada'),
'etologia_1':('AS','Etología',1,'R','cuantitativa aditiva','Detección de sexo manual 18→24 %, auto 12→15 %','Evidencia del Cuaderno, etapa 4','Provee evidencia de Cuaderno','Reubicada; mantiene el valor del Campo manual'),
'etologia_2':('AF','Etología',2,'R','cuantitativa aditiva','Manual 27 %, auto 16,5 %; variantes especiales 1,5 %','—','Evidencia y variantes','Reubicada'),
'paleontologia_1':('EU','Paleontología',1,'C','función','Tirada extra de fósiles por viaje (24 % fragmento / 2,5 % diente)','—','Primer contacto con fósiles','Paleontología introductoria en Europa'),
'paleontologia_2':('NA','Paleontología',2,'R','cuantitativa aditiva','38 % fragmento, 8 % diente, 1,2 % cráneo por viaje','—','Escalón paleontológico','Reubicada a Norteamérica'),
'paleontologia_3':('SA','Paleontología',3,'R','cuantitativa aditiva','52 % fragmento, 12 % diente, 2,5 % cráneo por viaje','—','Escalón paleontológico','Reubicada a Sudamérica'),
'excavaciones_1':('NA','Paleontología',2,'R','capacidad','2 yacimientos simultáneos; +1 fragmento garantizado','—','Capacidad de excavación','Retrasa la capacidad doble'),
'preparacion_fosiles_1':('NA','Paleontología',3,'R','cuantitativa aditiva','+10 pp huellas y +5 pp garras en excavaciones','—','Acelera materiales raros','Reubicada'),
'relictos_1':('AF','Prospecciones',1,'R','capacidad','2 prospecciones simultáneas y un indicio adicional','—','Abre la caza de relictos','Prospecciones en África según el propietario'),
'relictos_2':('AF','Prospecciones',2,'R','multiplicativa controlada','Duplica la probabilidad de indicios en Campo','—','Mantiene vínculo con el Campo','Reubicada'),
}
EXTRA_DEPS={}   # dependencias añadidas a históricas (compuertas y encadenamientos nuevos)
# --- nuevas: id -> (nombre, familia, nivel, cont, deps, dinero, conocimiento, efecto, tipo, magnitud, límite, utilidad, justificación)
N={}
def n(id,name,fam,lvl,c,deps,m,k,eff,typ,mag,lim,util,just): N[id]=(name,fam,lvl,c,deps,m,k,eff,typ,mag,lim,util,just)
# Europa
n('n_taller_1','Banco de trabajo del naturalista','Logística',1,'EU',['cuaderno_1'],110,80,'Habilita el Taller (fabricación de componentes y estudios)','función','Taller nivel I','—','Fabricar componentes y estudios','Hoy el Taller está disponible desde el primer minuto')
n('n_museo_1','Sala de exposiciones','Museología',1,'EU',['gabinete_1'],150,110,'Habilita el Museo básico (capacidad inicial de 3 piezas)','función','Capacidad 3','—','Exhibir piezas, ingreso pasivo','Museo inicial en Europa')
n('n_comercio_1','Corresponsales de suministros','Comercio',1,'EU',['astillero'],130,90,'Habilita Proveedores del taller y el trueque básico (el cabotaje y el mercado siguen desde el Astillero)','función','2 rutas básicas','—','Suministros para fabricar','Separa comercio básico de Caravana')
n('n_cart_as','Informes de viajeros del Oriente','Cartografía',2,'EU',['rutas_1'],260,200,'Habilita la fuente dirigida del Mapa de Asia (ver cartografía)','función','Fuente dirigida','—','Hace alcanzable la cartografía de Asia','Mapa siguiente significativamente más accesible')
n('n_equip_1','Sastrería de campo','Equipamiento',1,'EU',['n_taller_1'],240,180,'Habilita la receta del Chaleco de naturalista','función','Receta','—','Primera prenda con identidad propia','Equipamiento en Europa')
n('n_conserv_1','Reserva de especímenes','Conservación',1,'EU',['gabinete_1'],300,220,'Permite conservar duplicados comunes y canjearlos por materiales','función','Reserva 5 duplicados','—','Da destino a duplicados comunes','Utilidad de duplicados')
# Asia
n('n_caravana_1','Caravana regional','Comercio',1,'AS',['asia_1'],420,300,'Habilita la Caravana (rutas regionales, Caravana de cartógrafos)','función','Caravana nivel I','—','Comercio avanzado de Asia','Caravana como sistema avanzado')
n('n_caravana_2','Rutas de volumen','Comercio',2,'AS',['n_caravana_1'],700,520,'Lotes ×5 y trueque ampliado en Caravana','función','Lote ×5','—','Ahorra pasos al comprar volumen','Modalidad avanzada')
n('n_cart_af','Informes de las rutas caravaneras','Cartografía',3,'AS',['n_caravana_1'],480,360,'Habilita la fuente dirigida del Mapa de África','función','Fuente dirigida','—','Hace alcanzable el mapa africano','Cartografía por transición')
n('n_auxiliar_0','Ayudantes de la Sociedad','Ayudantes',1,'EU',['novato','sociedad_1'],300,230,'Sube el tope de ayudantes de 2 a 4','capacidad','+2 ayudantes','Tope 4','Primer crecimiento de automatización','Evita 10 ayudantes en Europa')
n('n_auxiliar_1','Auxiliares regionales','Ayudantes',2,'AS',['capacitacion_2','n_auxiliar_0'],520,380,'Sube el tope de ayudantes de 4 a 6','capacidad','+2 ayudantes','Tope 6','Crecimiento de automatización distribuido','Evita 10 ayudantes en Europa')
n('n_censo_as','Censo regional de Asia','Censos',2,'AS',['censo_campo_1'],560,420,'Sube el cupo automático por especie y hora de 40 a 60','cuantitativa aditiva','+20 cupo','Cupo 60','Más avistamientos con rendimientos decrecientes','Cupo escalonado')
n('n_equip_2','Sastrería de viaje','Equipamiento',2,'AS',['n_equip_1'],650,480,'Habilita la receta de la Chaqueta de exploración','función','Receta','—','Alcance y movilidad','Equipamiento por etapas')
# África
n('n_prosp_1','Reconocimiento regional','Prospecciones',1,'AF',['africa_1'],1100,850,'Habilita las Prospecciones del Campamento (modo regional)','función','Prospecciones nivel I','—','Nuevo sistema continental','Prospecciones en África')
n('n_prosp_2','Prospección geológica','Prospecciones',2,'AF',['n_prosp_1'],1500,1150,'Habilita el modo geológico (minerales, metales, meteoritos)','modalidad','Modo geológico','—','Coleccionables geológicos','Especialización continental')
n('n_nav_af','Tablas náuticas transatlánticas','Navegación',2,'AF',['africa_1'],1300,1000,'Habilita fabricar el Cuadrante transatlántico (permiso)','función','Permiso de fabricación','—','Prepara la etapa transatlántica','Cuadrante vinculado a África')
n('n_auxiliar_2','Ayudantes de campo africanos','Ayudantes',3,'AF',['n_auxiliar_1'],1200,900,'Sube el tope de ayudantes de 6 a 8','capacidad','+2 ayudantes','Tope 8','Crecimiento distribuido','Curva de automatización')
n('n_censo_af','Censo de sabana','Censos',3,'AF',['n_censo_as'],1300,980,'Cupo automático por especie y hora de 60 a 80','cuantitativa aditiva','+20 cupo','Cupo 80','Más avistamientos','Cupo escalonado')
n('n_conserv_2','Conservación de campo','Conservación',2,'AF',['n_conserv_1'],1000,780,'Reserva de duplicados regionales y trueque por materiales raros','función','Reserva 10','—','Duplicados regionales útiles','Trueque como mecanismo de mala suerte')
# Norteamérica
n('n_yac_na','Yacimientos de las Rocosas','Paleontología',3,'NA',['norteamerica_1','excavaciones_1'],2200,1700,'Especialidad del yacimiento norteamericano (cráneos y fragmentos grandes)','función','Probabilidad diferenciada','—','Utilidad del yacimiento','Distribuye utilidad entre yacimientos')
n('n_montaje_na','Montaje de ejemplares mayores','Paleontología',4,'NA',['preparacion_fosiles_1'],2600,2000,'Habilita montajes de nivel C (grandes herbívoros y terópodos)','función','Montajes nivel C','—','Dificultad progresiva','Etapas de desbloqueo')
n('n_cart_sa','Cartas del istmo','Cartografía',4,'NA',['norteamerica_1'],2400,1900,'Fuente dirigida del Mapa de Sudamérica','función','Fuente dirigida','—','Hace alcanzable el siguiente mapa','Cartografía por transición')
n('n_censo_na','Censo de praderas','Censos',4,'NA',['n_censo_af'],2300,1800,'Cupo automático de 80 a 100','cuantitativa aditiva','+20 cupo','Cupo 100','Llega al cupo vigente en Norteamérica','Cupo escalonado')
n('n_auxiliar_3','Naturalistas de la frontera','Ayudantes',4,'NA',['n_auxiliar_2'],2100,1600,'Tope de ayudantes de 8 a 10','capacidad','+2 ayudantes','Tope 10','Cierra la curva de ayudantes','Curva de automatización')
n('n_museo_2','Ala de paleontología','Museología',3,'NA',['n_museo_1','paleontologia_2'],2500,1900,'Exhibición paleontológica y conjuntos','función','Conjuntos fósiles','—','Da sentido a los montajes','Museo ligado a paleontología')
# Sudamérica
n('n_colec_1','Catálogo del coleccionista','Museología',3,'SA',['n_conserv_2'],3000,2300,'Habilita el intercambio de coleccionables raros y colecciones científicas','función','Intercambio nivel raro','—','Coleccionismo científico','Especialidad sudamericana')
n('n_yac_sa','Estratos sudamericanos','Paleontología',4,'SA',['sudamerica_1','paleontologia_3'],3300,2600,'Especialidad de los yacimientos andinos y pampeanos (garras y huellas)','función','Probabilidad diferenciada','—','Utilidad del yacimiento','Distribuye utilidad')
n('n_cart_oc','Cartas del Pacífico','Cartografía',5,'SA',['sudamerica_1'],3500,2700,'Fuente dirigida del Mapa de Oceanía','función','Fuente dirigida','—','Hace alcanzable el siguiente mapa','Cartografía por transición')
n('n_equip_3','Impermeables de selva','Equipamiento',3,'SA',['n_equip_2'],3200,2500,'Habilita la receta del Abrigo impermeable','función','Receta','—','Condiciones adversas','Equipamiento por etapas')
n('n_prosp_3','Prospección especializada','Prospecciones',3,'SA',['n_prosp_2'],3400,2650,'Habilita el modo especializado de Prospecciones','modalidad','Modo especializado','—','Especialización científica','Especialización continental')
n('n_etno_sa','Observación de comportamiento avanzada','Etología',3,'SA',['etologia_2'],3000,2300,'Revela horarios de actividad en la ficha (nivel de información Horario)','función','Información de horario','—','Apoyo a legendarios y relictos','Niveles de información hexágono, bioma, horario')
# Oceanía
n('n_exp_oc','Expediciones de largo recorrido','Expediciones',3,'OC',['oceania_1'],4000,3200,'Modalidad de expedición especializada de larga duración','modalidad','Modo largo recorrido','—','Actividad larga para ausencias','Actividades temporizadas')
n('n_cart_po','Cartas polares','Cartografía',6,'OC',['oceania_1'],4200,3300,'Fuente dirigida del Mapa polar','función','Fuente dirigida','—','Hace alcanzable el siguiente mapa','Cartografía por transición')
n('n_equip_4','Equipo de expedición avanzada','Equipamiento',4,'OC',['n_equip_3'],4300,3400,'Habilita la receta del Abrigo avanzado de expedición','función','Receta','—','Extremos y apuesta','Equipamiento por etapas')
n('n_yac_oc','Yacimientos australes','Paleontología',5,'OC',['n_yac_sa'],4100,3250,'Especialidad de los yacimientos de Australia y Nueva Zelanda','función','Probabilidad diferenciada','—','Utilidad del yacimiento','Distribuye utilidad')
n('n_museo_3','Colecciones del Pacífico','Museología',4,'OC',['n_museo_2'],4000,3100,'Bonificación de colecciones completas (exhibición)','multiplicativa controlada','+3 % por colección','Tope +30 %','Objetivo de largo plazo','Bonificaciones de colección')
# Polos
n('n_polo_equip','Técnicas de campamento polar','Equipamiento',5,'PO',['polos_1'],4800,4200,'Mejora de Abrigo polar para operaciones extremas','función','Operación polar','—','Exploración extrema','Polos: equipamiento')
n('n_cart_ma','Preparación oceanográfica','Cartografía',7,'PO',['polos_1'],5000,4400,'Fuente dirigida del Mapamundi y preparación de Océanos','función','Fuente dirigida','—','Prepara el último mapa','Cartografía por transición')
n('n_sociedad_po','Patrocinio de expediciones extremas','Sociedad',3,'PO',['polos_1'],4900,4300,'Subvención de patrocinio para expediciones extremas','función','Subvención','—','Línea de patronazgo','Rangos altos con contenido')
# Océanos
n('n_ocean_1','Muestreo de superficie','Oceanografía',2,'MA',['mares_superficiales_1'],5300,4700,'Redes y botellas de muestreo; nuevas fichas de peces','función','Muestreo','—','Oceanografía progresiva','Oceanografía antes de profundidades')
n('n_ocean_2','Corrientes y mareas','Oceanografía',3,'MA',['n_ocean_1'],5500,4800,'Condiciones marinas visibles en el mapa; reducen el tiempo de viaje en océano','multiplicativa controlada','−10 % tiempo','Solo océano','Utilidad oceánica','Oceanografía')
n('n_ictio_ma','Ictiología marina','Ictiología',3,'MA',['ictio_2'],5400,4750,'Pesos de peces marinos','multiplicativa controlada','×1,25/×1,65','—','Peces marinos','Familia')
n('n_cart_pr','Preparación del sondeo','Cartografía',8,'MA',['n_ocean_1'],5600,4900,'Fuente de preparación del Equipo de sondeo','función','Preparación','—','Habilita Océanos profundos','Objeto clave')
# Profundos
n('n_ocean_3','Perfiles de profundidad','Oceanografía',4,'PR',['exploracion_profunda_1'],6200,5400,'Estratos de profundidad en el sondeo','función','Estratos','—','Operaciones especializadas','Profundos')
n('n_ocean_4','Redes de columna','Oceanografía',5,'PR',['n_ocean_3'],6400,5500,'Red de columna y draga (muestreo)','modalidad','Modo red','—','Operaciones especializadas','Profundos')
# Abisales
n('n_ocean_5','Instrumental hadal','Oceanografía',6,'AB',['exploracion_abisal_1'],7000,6000,'Sectores hadales y examen indirecto','función','Sectores hadales','—','Exploración científica extrema','Fosas')
n('n_registro','Registro científico final','Sociedad',4,'AB',['exploracion_abisal_1'],7200,6200,'Cierre de la obra científica del jugador (hito de Sociedad)','función','Hito','—','Objetivo de largo plazo','Rango máximo sin exigir completismo')

def build():
    rows=[]
    for id,h in HIST.items():
        c,fam,lvl,st,typ,mag,lim,util,just=H[id]
        deps=list(HDEPS[id])+EXTRA_DEPS.get(id,[])
        # compuerta continental
        if c in ACRED and id not in GATE and ACRED[c] not in deps: deps.append(ACRED[c])
        rows.append(dict(id=id,name=h['name'],family=fam,level=lvl,cont=c,deps=deps,money=h['money'],know=h['knowledge'],
            effect_now=h['desc'],effect=mag,type=typ,magnitude=mag,limit=lim,utility=util,just=just,status={'C':'Histórica conservada','D':'Histórica dividida en niveles','R':'Histórica reubicada'}[st],hist=True))
    for id,(name,fam,lvl,c,deps,m,k,eff,typ,mag,lim,util,just) in N.items():
        d=list(deps)
        if c in ACRED and ACRED[c] not in d and not any(x in GATE for x in d) : d.append(ACRED[c])
        rows.append(dict(id=id,name=name,family=fam,level=lvl,cont=c,deps=d,money=m,know=k,effect_now='—',effect=eff,type=typ,magnitude=mag,limit=lim,utility=util,just=just,status='Investigación nueva propuesta',hist=False))
    return rows

def validate(rows):
    ids={r['id']:r for r in rows}; errs=[]
    def idx(r):
        return CIDX[r['cont']]-(0.1 if r['id'] in GATE else 0)
    for r in rows:
        for d in r['deps']:
            if d not in ids: errs.append(('falta',r['id'],d)); continue
            if idx(ids[d])>idx(r)+1e-9 and not (ids[d]['id'] in GATE and CIDX[ids[d]['cont']]<=CIDX[r['cont']]):
                errs.append(('orden',r['id'],r['cont'],d,ids[d]['cont']))
    # ciclos
    color={}
    def dfs(u,path):
        color[u]=1
        for v in ids[u]['deps']:
            if v not in ids: continue
            if color.get(v)==1: errs.append(('ciclo',u,v)); continue
            if v not in color: dfs(v,path+[v])
        color[u]=2
    for u in ids:
        if u not in color: dfs(u,[u])
    # alcanzabilidad desde la partida nueva (raíces sin deps)
    reach=set(); changed=True
    while changed:
        changed=False
        for r in rows:
            if r['id'] not in reach and all(d in reach for d in r['deps']): reach.add(r['id']); changed=True
    for r in rows:
        if r['id'] not in reach: errs.append(('inalcanzable',r['id']))
    return errs

if __name__=='__main__':
    rows=build()
    errs=validate(rows)
    print(len(rows),'nodos;',len(errs),'errores')
    for e in errs[:40]: print(e)
    cnt=collections.Counter(r['cont'] for r in rows)
    print({c:cnt[c] for c in CONT})
    print('hist',sum(1 for r in rows if r['hist']),'nuevas',sum(1 for r in rows if not r['hist']))

PRESTIGE={'BR':0,'EU':0,'AS':10,'AF':53,'NA':125,'SA':182,'OC':233,'PO':282,'MA':332,'PR':429,'AB':475}
def emit():
    rows=build(); errs=validate(rows); assert not errs, errs
    rows.sort(key=lambda r:(CIDX[r['cont']],r['family'],r['level'],r['id']))
    f=['id','nombre','familia','nivel','continente','requisitos','dependencias','coste_libras','coste_conocimiento','efecto_propuesto','tipo_de_efecto','magnitud_propuesta','limite','utilidad','justificacion','estado','efecto_actual']
    with open(OUT+'catalogo-investigaciones.csv','w',newline='',encoding='utf-8-sig') as fh:
        w=csv.writer(fh); w.writerow(f)
        for r in rows:
            req='Prestigio mínimo del continente: %d; acreditación %s'%(PRESTIGE[r['cont']],ACRED.get(r['cont'],'—')) if r['cont'] in ACRED and r['id'] not in GATE else ('Compuerta continental (mapa + objeto)' if r['id'] in GATE else 'Ninguno adicional')
            w.writerow([r['id'],r['name'],r['family'],r['level'],CNAME[r['cont']],req,'; '.join(r['deps']) or '—',r['money'],r['know'],r['effect'],r['type'],r['magnitude'],r['limit'],r['utility'],r['just'],r['status'],r['effect_now']])
    return rows

def emit_md():
    rows=emit()
    ids={r['id']:r for r in rows}
    L=['# 05 · Catálogo propuesto de investigaciones (BAL-01D-INV)','',
    '**Estatus: propuesta conceptual. No se implementa ningún nodo.** Los costes, magnitudes y límites son hipótesis para BAL-01E. La fuente de los valores actuales es `docs/bal01b/inventario-motor.json` (Codex, tabla `research`). El mismo catálogo, con las 14 columnas solicitadas más el efecto actual, está en `catalogo-investigaciones.csv` y en la hoja `Catalogo` del Excel consolidado.','',
    'Tipos de entrada: **histórica conservada** (mismo id y efecto, solo se mantiene o ajusta su ubicación), **histórica reubicada** (mismo id y efecto; se añade acreditación continental), **histórica dividida en niveles** y **investigación nueva propuesta**. Las reubicadas conservan su efecto para quien ya las posea (derechos adquiridos, ver doc. 19).','']
    for c in CONT:
        sub=[r for r in rows if r['cont']==c]
        if not sub: continue
        L+=['## %s (%d nodos)'%(CNAME[c],len(sub)),'','| ID | Nombre | Familia | Niv. | Requisitos | Dependencias | £ / Conoc. | Efecto propuesto | Tipo | Magnitud | Límite | Utilidad | Justificación | Estado |','|---|---|---|---|---|---|---|---|---|---|---|---|---|---|']
        for r in sub:
            req=('Prestigio ≥ %d; acred. `%s`'%(PRESTIGE[r['cont']],ACRED[r['cont']]) if r['cont'] in ACRED and r['id'] not in GATE else ('Compuerta continental' if r['id'] in GATE else '—'))
            L.append('| `%s` | %s | %s | %s | %s | %s | %s / %s | %s | %s | %s | %s | %s | %s | %s |'%(r['id'],r['name'],r['family'],r['level'],req,', '.join('`%s`'%d for d in r['deps']) or '—','{:,}'.format(r['money']).replace(',','.'),'{:,}'.format(r['know']).replace(',','.'),r['effect'],r['type'],r['magnitude'],r['limit'],r['utility'],r['just'],r['status']))
        L.append('')
    # resumen
    L+=['## Resumen del escenario preferente','','| Continente | Nodos | Históricas | Nuevas | £ totales | Conoc. totales |','|---|---|---|---|---|---|']
    for c in CONT:
        sub=[r for r in rows if r['cont']==c]
        L.append('| %s | %d | %d | %d | %s | %s |'%(CNAME[c],len(sub),sum(1 for r in sub if r['hist']),sum(1 for r in sub if not r['hist']),'{:,}'.format(sum(r['money'] for r in sub)).replace(',','.'),'{:,}'.format(sum(r['know'] for r in sub)).replace(',','.')))
    L.append('| **Total** | %d | %d | %d | %s | %s |'%(len(rows),57,len(rows)-57,'{:,}'.format(sum(r['money'] for r in rows)).replace(',','.'),'{:,}'.format(sum(r['know'] for r in rows)).replace(',','.')))
    open(OUT+'05-catalogo-investigaciones.md','w',encoding='utf8').write('\n'.join(L)+'\n')
    # grafo
    G=['# 06 · Grafo de dependencias','','Generado con `build_catalog.py` a partir del catálogo del documento 05. **Validaciones ejecutadas (todas superadas):**','',
    '- 104 nodos, **sin ciclos**.','- **Todos los nodos son alcanzables** desde una partida nueva (raíces sin dependencias: `cuaderno_1`, `prismaticos_1`, `metodo_1`, `novato`, `capacitacion_1`, `fondos_x1`).','- Ninguna dependencia apunta a un continente posterior (orden Británicas → Europa → Asia → África → Norteamérica → Sudamérica → Oceanía → Polos → Océanos → Profundos → Abisales).','- Las 10 compuertas continentales conservan su orden histórico.','',
    '## Cadena continental (compuertas)','','`rutas_2` (Europa) → `asia_1` → `africa_1` → `nuevo_mundo_1` (exige Cuadrante, fabricable solo tras `n_nav_af`) → `norteamerica_1` → `sudamerica_1` → `oceania_1` → `polos_1` → `mares_superficiales_1` → `exploracion_profunda_1` → `exploracion_abisal_1`.','',
    '## Diagrama (flechas = «requiere»)','','```mermaid','flowchart LR']
    for c in CONT:
        sub=[r for r in rows if r['cont']==c]
        G.append('  subgraph %s["%s"]'%(c,CNAME[c]))
        for r in sub: G.append('    %s["%s"]'%(r['id'],r['name'].replace('"','')))
        G.append('  end')
    for r in rows:
        for d in r['deps']: G.append('  %s --> %s'%(d,r['id']))
    G+=['```','','## Rutas críticas por continente','']
    def path(t):
        out=[];cur=t
        while True:
            out.append(cur)
            ds=[d for d in ids[cur]['deps'] if d in GATE or True]
            nxt=[d for d in ids[cur]['deps'] if ids[d]['id'] in GATE]
            if cur=='cuaderno_1' or not ids[cur]['deps']: break
            cur=ids[cur]['deps'][0]
            if len(out)>25: break
        return out[::-1]
    for t in ['asia_1','africa_1','nuevo_mundo_1','norteamerica_1','exploracion_abisal_1']:
        G.append('- `%s`: %s'%(t,' → '.join('`%s`'%x for x in path(t))))
    open(OUT+'06-grafo-dependencias.md','w',encoding='utf8').write('\n'.join(G)+'\n')
    return rows
