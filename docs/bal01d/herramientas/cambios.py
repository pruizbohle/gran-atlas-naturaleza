# -*- coding: utf-8 -*-
"""Registro de cambios propuestos (CH-xx) agrupados en los diez paquetes de BAL-01E.
Solo datos. Genera los documentos 19 y 20 y las hojas del Excel (build_docs.py)."""

PAQUETES = {
 'PK-01': 'Progresión geográfica',
 'PK-02': 'Cartografía',
 'PK-03': 'Investigaciones',
 'PK-04': 'Cuaderno y Sociedad',
 'PK-05': 'Automatización',
 'PK-06': 'Economía',
 'PK-07': 'Actividades cronometradas',
 'PK-08': 'Paleontología',
 'PK-09': 'Equipamiento',
 'PK-10': 'Coleccionismo y hallazgos extraordinarios',
}

# claves: id, pk, nombre, actual, propuesto, cons, inter, amb, just, efecto, dep, ind, riesgo, prio, rev, evid
C = []
def ch(*a): C.append(dict(zip(
 ['id','pk','nombre','actual','propuesto','cons','inter','amb','just','efecto','dep','ind','riesgo','prio','rev','evid'], a)))

ch('CH-01','PK-01','Actividades básicas en Británicas',
 'Astillero, expediciones, excavación y comercio figuran como «Europa» en la matriz de Codex',
 'Versión básica desde Británicas con el Astillero (`astillero`, £150)',
 'Se mantiene todo en Europa y solo se reordena la oferta','Versión básica en Británicas (propuesta)','Además Museo básico en Británicas',
 'Mantener fuentes tempranas de materiales y suministros sin saturar el inicio','Misma accesibilidad, relato más claro de lo que es básico','Ninguna','Acciones disponibles en la primera sesión; tiempo hasta el Astillero','Bajo: ya existe en el motor','Alta','Alta','[C] matriz; [H] efecto')
ch('CH-02','PK-01','Caravana avanzada en Asia',
 'Cuatro rutas por prestigio 0/10/53/125 desde Europa',
 'Comercio básico (4 h y 8 h) permanece; Caravana avanzada (lotes ×5, trueque) en Asia con `n_caravana_1/2`',
 'Solo lotes ×5 en Asia','Propuesta','Además rutas regionales propias de Asia',
 'Asia aporta una función nueva sin retirar el comercio necesario para fabricar','Novedad en Asia sin bloquear recetas','CH-13','Uso de la Caravana por continente','Medio: puede retrasar materiales de Taller','Media','Alta','[H]')
ch('CH-03','PK-01','Prospecciones en África',
 'Prospecciones disponibles en Europa (1 ranura)',
 'Prospecciones completas desde África (`n_prosp_1/2`); `indicios` se mantiene antes',
 'Solo la prospección geológica pasa a África','Propuesta','Además `especializada` pasa a Sudamérica',
 'La prospección geológica ya se asocia a siete colecciones (Codex), coherente con África','Novedad africana y compuerta natural de relictos','CH-13','Fracción de relictos hallados por continente','Medio: relictos europeos dejan de buscarse hasta África','Media','Alta','[H]')
ch('CH-04','PK-01','Excavaciones coordinadas y montajes mayores en Norteamérica',
 'Excavaciones y reconstrucciones desde Europa',
 'Excavación introductoria en Británicas; coordinadas y montajes mayores en Norteamérica (`n_montaje_na`)',
 'Solo montajes nivel C-D en Norteamérica','Propuesta','Además excavación especial en Asia',
 'Evita completar 30 montajes en Europa','Paleontología como tema norteamericano','CH-33','Montajes completados por semana','Medio','Media','Alta','[H]')
ch('CH-05','PK-01','Coleccionismo, equipo polar y oceanografía por continente',
 'Sin etapa propia',
 'Sudamérica: coleccionismo (`n_colec_1`); Polos: equipo (`n_polo_equip`); Océanos: oceanografía (`n_ocean_1`)',
 'Solo oceanografía','Propuesta','Además modalidades de Museo por continente',
 'Cada continente aporta una especialización','Identidad continental','CH-13','Número de decisiones nuevas por etapa','Bajo','Media','Alta','[H]')
ch('CH-06','PK-01','Capacidades por etapa',
 '2 expediciones, 1 excavación, 1 prospección, Museo 3 [C]',
 '+1 expedición en Asia, Norteamérica y Oceanía; +1 excavación en NA y SA; +1 prospección en África y SA; Museo +2/+3/+4',
 'Solo +1 expedición en Norteamérica','Propuesta','Todas, y capacidad también por rango',
 'Hacer que cada continente amplíe la capacidad en vez de una mejora única','Menos saturación inicial','CH-13','Horas de ranura ocupadas/disponibles','Medio','Media','Alta','[H][P]')

ch('CH-07','PK-02','Fuente dirigida del mapa siguiente',
 'Mapas de Asia y África por tirada de botín (1,04–6,82 %), compartida con otros materiales; Sudamérica en adelante: 50 % independiente [C]',
 'Tirada independiente por expedición del mapa de la etapa siguiente: 35 % (+10 puntos con `n_cart_*`)',
 '25 %; +5 puntos','35 %; +10 puntos','50 %; +15 puntos',
 'El siguiente mapa debe ser mucho más accesible que los posteriores','Asia en ≈ 3 días (regular) en vez de bloqueo posible','CH-13','Días hasta el mapa; expediciones por mapa','Medio: puede acelerar demasiado','Alta','Alta','[C] canal; [H] valores; [S]')
ch('CH-08','PK-02','Cuadrante transatlántico ligado a África',
 'Receta sin compuerta africana [C]','Fabricación permitida con `n_nav_af` (África); ingredientes adelantables',
 'Solo fabricación','Propuesta','Además uso (`nuevo_mundo_1`) ligado al mapa de África',
 'Corrige la observación del propietario','El Cuadrante llega después de África','CH-13','Días entre Cuadrante y entrada a África','Bajo (derecho adquirido para partidas existentes)','Alta','Alta','[C]')
ch('CH-09','PK-02','Hallazgo extraordinario de mapa avanzado',
 'Partes avanzadas pueden salir en la misma tirada de botín',
 'Tirada propia por expedición, mapa de 2 etapas por delante: 0,5 %',
 '0,2 %','0,5 %','1 %',
 'Fragmentos avanzados como hallazgo extraordinario','Baja la competencia entre mapas','CH-07','Fragmentos avanzados por 100 expediciones','Medio','Media','Alta','[H]')
ch('CH-10','PK-02','Protección contra bloqueo cartográfico',
 'Ninguna','Tras 25 expediciones sin fragmento dirigido, +2 puntos por expedición hasta +20',
 'Umbral 40, tope +10','Umbral 25, tope +20','Umbral 15, tope +30',
 'Cota superior de espera sin garantizar mapa','Espera máxima acotada','CH-07','Percentil 95 de expediciones por mapa','Bajo','Media','Alta','[H][P]')
ch('CH-11','PK-02','Partes necesarias por mapa',
 'Asia 10, África 10, NA 8, SA 10, OC 10, Polos 8 [C]','8 en todos (intermedio)',
 'Sin cambio','8','6',
 'Reducir bloqueos sin eliminar el esfuerzo','Menos expediciones por mapa','CH-07','Expediciones por mapa','Medio (cambia requisito)','Media','Alta','[H][P]')
ch('CH-12','PK-02','Intercambio y duplicados de fragmentos',
 'Sin intercambio','2 fragmentos del mapa actual por 1 del siguiente en la Caravana, con tope diario; duplicados a Museo',
 'Solo conversión a Museo','Propuesta','Intercambio sin tope diario',
 'Segundo camino en caso de mala suerte','Menos frustración','CH-02','Uso del intercambio','Medio: puede esquivar la fuente dirigida','Baja','Alta','[H]')

ch('CH-13','PK-03','Catálogo de investigaciones',
 '57 nodos; 47 sin acreditación posterior [C]','104 nodos (29 conservados, 27 reubicados, 1 dividido, 47 nuevos)',
 '57 reorganizados','~104','~150',
 'Más nodos con menor impacto individual; Europa ≈ 26 % del árbol','Menos potencia europea y más decisiones','Ninguna','Proporción del árbol alcanzable en Europa','Medio','Alta','Media','[C] estructura; [H]')
ch('CH-14','PK-03','Distribución por continente',
 'Casi todo en Europa y Británicas','Europa 26 %; resto repartido (BR 8, EU 19, AS 15, AF 16, NA 12, SA 11, OC 7, PO 4, MA 6, PR 3, AB 3)',
 'Europa ≈ 40 %','Europa ≈ 26 %','Europa ≈ 20 %',
 'Observación del propietario','Europa deja de cerrar el árbol','CH-13','Investigaciones completadas antes de Asia','Medio','Alta','Media','[H]')
ch('CH-15','PK-03','Coste del catálogo',
 '£53.455 y 42.845 K','£183.075 y 149.425 K',
 'Todo ×0,6','Todo ×0,75 o ×1','Todo ×1,2',
 'Mantener una proporción razonable frente a los sumideros','Absorbe parte del exceso de conocimiento','CH-13','Gasto en investigación sobre gasto total','Medio','Media','Alta','[A]; [S]')

ch('CH-16','PK-04','Primeras monografías baratas',
 'Todas £1.660 / K16.600 [C]','Las 3 primeras al 25 %',
 '3 primeras al 50 %','3 primeras al 25 %','5 primeras al 25 %',
 'Evitar coste excesivo del primer ascenso (£8.300)','Rango 2 ≈ £2.905 en vez de £8.300 (intermedia)','Ninguna','Días hasta rango 2','Bajo','Alta','Alta','[A]; [S]')
ch('CH-17','PK-04','Coste por continente de origen',
 'Uniforme','Europa ×0,5; Asia ×0,7; África ×0,85; NA ×1; SA ×1,1; OC ×1,2; PO y MA ×1,5',
 'Rango 0,75–1,2','Propuesta','Rango 0,35–1,7',
 'Mismo coste total y curva más suave','Monografías tempranas más accesibles','Ninguna','Monografías por mes','Medio: la especie puede aparecer en varios continentes','Media','Media','[A]; [S]; [P]')
ch('CH-18','PK-04','Desplazar libras a conocimiento en etapas 4–5 (Europa y Asia)',
 'Etapa 4: £500/K5.000; etapa 5: £1.000/K10.000','Etapa 4: £350/K7.000; etapa 5: £700/K14.000',
 'Sin cambio','Propuesta','£250/K8.000 y £500/K16.000',
 'El juego es rico en conocimiento y pobre en libras','−27 % en libras por monografía','CH-17','Libras en Cuaderno/libras totales','Medio (cambia costes efectivos)','Media','Alta','[E][A]; [P]')
ch('CH-19','PK-04','Prestigio del rango 2',
 '5','4 (intermedio)',
 '5','4','3',
 'Facilitar el primer ascenso','Rango 2 antes','CH-16','Días hasta rango 2','Bajo','Baja','Alta','[H]')
ch('CH-20','PK-04','Nuevas fuentes de prestigio',
 'Monografía, Atlas, registros [C]','Relicto +2, legendario +1, montaje +1, colección +1, mapa +2',
 'Solo montajes y colecciones','Propuesta (sin legendarios)','Todas',
 'No depender solo de monografías; sin ellas 300+50 = 350 < 500','Prestigio más variado','CH-13','Prestigio por fuente','Medio: cambia el motor','Alta','Media','[H][P]')
ch('CH-21','PK-04','Rangos 13–20',
 'Casi sin beneficios salvo rango 14','Un beneficio por rango; 18 y 19 prestigio 475/490; sin investigaciones en el 20',
 'Solo reescalar investigaciones','Propuesta','Además requisitos de relictos/montajes',
 'Dar sentido a la parte alta del camino','Rangos con contenido','CH-20','Tiempo entre rangos 13–20','Medio: requisitos pueden no existir','Media','Alta','[C][H]')
ch('CH-22','PK-04','Reescalado de investigaciones en rangos 3, 7, 10, 13, 17',
 '3, 12, 20, 28, 36 [C]','5, 22, 36, 51, 66',
 'Sin reescalar','×1,82','×1,5',
 'El catálogo pasa de 57 a 104','Mantiene la proporción','CH-13','Atascos por requisito','Bajo','Media','Alta','[A]')

ch('CH-23','PK-05','Tope de ayudantes por continente',
 '0–10 en Europa [C]','2 / 4 / 6 / 8 / 10 (BR / EU / AS / AF / NA)',
 '2/6/8/10/10','2/4/6/8/10','2/4/5/6/8/10',
 'Europa no debe agotar la potencia','Índice de automatización europeo ≈ 17–22 %','CH-13','Índice por continente','Medio','Alta','Alta','[H]')
ch('CH-24','PK-05','Cupo automático por especie y hora',
 '100 [C]','40 (EU) / 60 (AS) / 80 (AF) / 100 (NA)',
 '60/80/100','40/60/80/100','30/50/70/100',
 'Evitar que la automatización sature pocas especies al inicio','Reparte el avistamiento','CH-23','Avistamientos por especie','Alto: puede percibirse como recorte','Media','Alta','[H][P]')
ch('CH-25','PK-05','Escalera de intervalos',
 '5→3→2→1→0,5 s, todo en Europa [C]','3 / 2,5 / 1,5 / 1 / 0,75 / 0,5 s (BR…SA)',
 '3/2/1/0,5 (reubicado)','3/2,5/1,5/1/0,75/0,5','Igual con más ayudantes',
 'Distribuir la automatización','Índice al final de África 48 % en vez de 95 %','CH-13','Índice por semana','Medio','Alta','Media','[A]; [S]')

ch('CH-26','PK-06','Fuentes y sumideros de libras por continente',
 'Subvenciones, expediciones, comercio','Una fuente y un sumidero específicos por continente',
 'Solo sumideros','Propuesta','Además subvenciones por continente',
 'Cada continente añade libras y gasto propios','Libras no saturadas','CH-13','Libras/hora por fuente','Medio','Media','Media','[H]')
ch('CH-27','PK-06','Reducir un 25 % el coste del catálogo',
 '£183.075 (catálogo propuesto)','£137.300',
 '£137.300','£183.075','£220.000',
 'Contener el sumidero nuevo','Menos presión sobre £','CH-15','Gasto en investigación','Bajo','Baja','Alta','[A]')

ch('CH-28','PK-07','Modalidad intermedia (×4)',
 'Normal y ampliada/profunda (×2) [C]','Modalidad ×4 para expediciones y excavaciones',
 'Solo expediciones','Propuesta','Además prospecciones',
 'Hueco entre 17 min y 4 h','Sesiones de 30–60 min con oferta','CH-06','Uso por modalidad','Medio','Media','Alta','[H]')
ch('CH-29','PK-07','Largo recorrido nocturno (×12)',
 'No existe','Expedición de largo recorrido en Oceanía (`n_exp_oc`)',
 'Solo con equipo avanzado','Propuesta','Disponible desde Asia',
 'Ausencias largas con recompensa distinta, no solo más espera','Ausencias útiles','CH-28','Ocupación de ranura en ausencias','Medio','Media','Alta','[H]')
ch('CH-30','PK-07','Ausencia máxima computada',
 '8 h [C]','Sin cambio; evaluar 10–12 h',
 '8 h','8 h','10–12 h (solo evaluación)',
 'El enunciado pide evaluar, no aprobar','Efecto marginal esperado en avistamiento','Ninguna','Ocupación de ranuras y avistamiento','Medio','Baja','Alta','[H][P]')

ch('CH-31','PK-08','Probabilidad de cráneo en yacimientos europeos',
 'Británicas 0,4 %, Alpes 0,9 % [C]','Británicas 0,2 %, Alpes 0,6 %',
 '0,3 % y 0,9 %','0,2 % y 0,6 %','0,1 % y 0,5 %',
 'Los yacimientos europeos dominan en coste por cráneo','Cráneo en Británicas pasa de £13.750 a £27.500','CH-32','Excavaciones por montaje','Alto sin protección','Media','Alta','[C][A]; [P]')
ch('CH-32','PK-08','Medidor acumulable de yacimiento',
 'Sin protección','Progreso por excavación; cráneo garantizado a 150 puntos',
 'Umbral 250','Umbral 150','Umbral 100',
 'Evitar que la compleción dependa de miles de excavaciones','Percentil 95 acotado','CH-31','Percentil 95 de excavaciones','Medio: requiere motor','Alta','Media','[A]; [P]')
ch('CH-33','PK-08','Especialidades por yacimiento',
 'Mismos cinco materiales con probabilidades distintas [C]','Reparto de pesos por especialidad (garras, huellas, cráneos)',
 'Solo cráneo','Propuesta','Además desbloqueos por montaje',
 'Utilidad propia para cada yacimiento','Los 10 yacimientos tienen uso','CH-31','Reparto de excavaciones por yacimiento','Medio','Media','Alta','[H]')

ch('CH-34','PK-09','Efectos de las cuatro prendas de Torso',
 'Sin efecto [C]','Chaleco +8 % unidades; Chaqueta −8 % duración; Abrigo impermeable +10 % en ≥ 4 h; Abrigo avanzado −10 % coste y +1 tirada',
 'Mitad de magnitud','Propuesta','Magnitudes ×1,25',
 'Identidad funcional sin prenda dominante','Elección real en Torso','Ninguna','Reparto de uso por prenda','Medio','Media','Alta','[H]')
ch('CH-35','PK-09','Recetas y etapas de las prendas',
 'Sin receta ni fuente [C]','Una receta con materiales existentes por prenda; EU / AS / SA / OC',
 'Todas en Europa y Asia','Propuesta','Distribuidas en más etapas',
 'Obtención coherente con la fase','Prendas por etapa','CH-34','Fecha de obtención','Bajo','Media','Alta','[H]')

ch('CH-36','PK-10','Protección de relictos',
 'Sin verificar','Contador por relicto, +pequeño por fallo, tope ×3',
 'Solo relictos','Propuesta','Además legendarios [P]',
 'Acortar la cola larga sin garantizar','Percentil 95 menor','Ninguna','Percentil 95 de intentos','Medio','Media','Alta','[H][P]')
ch('CH-37','PK-10','Tres niveles de información de relictos',
 'Una sola información','Hexágono, bioma y horario por nivel de prospección',
 'Solo dos niveles','Propuesta','Con bonificación mayor',
 'Pistas que favorecen sin sustituir','Búsqueda dirigida','CH-03','Relictos por hora de búsqueda','Medio','Media','Alta','[H]')
ch('CH-38','PK-10','Duplicados de coleccionables',
 'No verificado','Conversión en libras o materiales; intercambio en Caravana',
 'Solo conversión','Propuesta','Con tope diario',
 'Evitar pérdida de valor','Menos frustración','CH-02','Duplicados convertidos','Bajo','Baja','Alta','[H]')
ch('CH-39','PK-10','Bonificación por colección completa',
 'No verificada','+1 % de ingresos del Museo por colección',
 '0,5 %','1 %','2 %',
 'Metas a largo plazo','Metas continuas','CH-38','Ingresos del Museo','Bajo','Baja','Alta','[H]')

ORDEN = [
 ('E0','Calibración del simulador','Política que use Cuaderno; recuento de tiradas de mapa por modalidad; verificar si Compilar Atlas es repetible; total de especies. Sin cambios de balance.','—'),
 ('E1','Cuaderno y Sociedad (PK-04)','Se cambia solo coste y requisitos del Cuaderno y rangos. El cuello de botella observado es £.','E0'),
 ('E2','Automatización (PK-05)','Se aísla el efecto de la curva sobre avistamientos e identificación.','E0'),
 ('E3','Cartografía (PK-02)','Variación de tasas dirigidas y protección; con árbol actual.','E0'),
 ('E4','Investigaciones (PK-03) + progresión geográfica (PK-01)','Deben ir juntas: el catálogo es el mecanismo de desbloqueo.','E1,E2,E3'),
 ('E5','Economía (PK-06)','Con E4 aplicada, comparar las variantes de costes.','E4'),
 ('E6','Actividades cronometradas (PK-07)','Con ranuras ya distribuidas.','E4'),
 ('E7','Paleontología (PK-08)','Independiente; puede ir en paralelo con E6.','E4'),
 ('E8','Equipamiento (PK-09)','Depende de las etapas de E4.','E4'),
 ('E9','Coleccionismo y extraordinarios (PK-10)','Independiente; puede ir en paralelo.','E4'),
 ('E10','Integración y curva global','Todos los paquetes aprobados; 30 semillas por perfil y horizonte de 90 días.','E1–E9'),
]
