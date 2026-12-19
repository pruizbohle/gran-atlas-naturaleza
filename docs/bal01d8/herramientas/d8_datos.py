# -*- coding: utf-8 -*-
"""BAL-01D.8 · datos de consolidación. Nada aquí introduce mecánicas: solo reúne, clasifica y planifica.
Estados: DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura.
Evidencia: INT simulación integral · AIS experimento aislado/sintético · DIS diseño o aritmética · COD leído del código · PRO decisión del propietario."""
EST = {'DA': 'Decisión aprobada', 'CE': 'Configuración experimental recomendada', 'RC': 'Resultado comprobado', 'PV': 'Pendiente de validación', 'MF': 'Mejora futura'}
EVI = {'INT': 'Simulación integral', 'AIS': 'Experimento aislado o sintético', 'DIS': 'Diseño / aritmética', 'COD': 'Código', 'PRO': 'Decisión del propietario'}

# (id, área, asunto, valor / contenido, estado, evidencia, fuente, nota)
CONS = [
 # Economía
 ('EC01', 'Economía', 'Principio económico', 'Economía equilibrada: recursos suficientes para progresar y decisiones relevantes de inversión', 'DA', 'PRO', 'E.5 §2.3', ''),
 ('EC02', 'Economía', 'Diversificación de inversiones', 'Entre investigaciones, instalaciones, equipamiento y Museo', 'DA', 'PRO', 'E.5 §2.8', ''),
 ('EC03', 'Economía', 'Política de inversión ECO-P2', 'Reserva una oportunidad flexible de inversión; límite de dos decisiones descartado como base', 'CE', 'INT', 'E.5', 'Piloto semilla 29; 7 semillas regulares de control'),
 ('EC04', 'Economía', 'Subvenciones S2', 'Conservar S2 para el siguiente ensayo; reducir el tramo superior a £700 estudiado en E.5', 'CE', 'INT', 'E.5B', 'La reducción a la mitad solo se probó reproduciendo movimientos, sin decisiones adaptativas'),
 ('EC05', 'Economía', 'Exceso de liquidez en E.5', 'Día 60, mediana: £379.626 disponibles y £422.555 en subvenciones acumuladas', 'RC', 'INT', 'E.5', '7 regulares; corregido parcialmente en E.5B'),
 ('EC06', 'Economía', 'Museo: tarifa por minuto', 'Tarifa por minuto y tres precios revisados (saldo £14.800 al día 10 frente a £245.317)', 'CE', 'INT', 'E.5', 'El ensayo combinó ajustes: no atribuible solo a la galería'),
 ('EC07', 'Economía', 'Ingreso del Museo con el bloque D.7', 'Bono nuevo ≤ 10 pp sobre 12,5 + 10 + 20 pp vigentes (techo 52,5 pp)', 'PV', 'DIS', 'D.7 · BAL-01E.9', 'Medir el peso en el ingreso total'),
 ('EC08', 'Economía', 'Estatus de los valores', 'Las decisiones autorizan experimentación, no publicación definitiva', 'DA', 'PRO', 'E.5 §2', 'Regla de lectura de todo el consolidado'),
 # Conocimiento
 ('KN01', 'Conocimiento', 'Conocimiento automático', '35 % como referencia regular; penaliza el arranque intensivo', 'CE', 'INT', 'E.5B', ''),
 ('KN02', 'Conocimiento', 'Transición 60 → 45 → 35 %', 'Candidata por registros científicos, sin penalizar desplazamientos ni exigir publicar', 'CE', 'INT', 'E.6', 'Intensivas llegaron a Asia los días 4 y 6; con 35 % constante seguían sin visitarla el día 7 (2 partidas)'),
 ('KN03', 'Conocimiento', 'Saldo de K al día 60', 'E.5: 6.672.133 → E.5B: 291.615 (mediana)', 'RC', 'INT', 'E.5 / E.5B', '7 regulares; el exceso de K automático estaba corregido'),
 ('KN04', 'Conocimiento', 'Curva alternativa de D.4', 'No se incorpora; se usan las curvas SCI y TIME', 'DA', 'PRO', 'E.6 decisiones', 'E.7 usa SCI'),
 ('KN05', 'Conocimiento', 'Procesamiento de segmentos pendientes (casual)', '38–39 segmentos sin procesar; al vaciarlos +136.700 / +137.365 K', 'PV', 'AIS', 'E.6', 'Ensayar finalización prioritaria de obras y consulta más breve'),
 # Prestigio
 ('PR01', 'Prestigio', 'Fuentes y puertas', 'Prestigio diversificado (ciencia y exploración); seis ediciones únicas; puertas 10, 53, 116 y 125', 'DA', 'PRO', 'E.5 §2.4–5; E.5B', 'Los hitos siguen siendo únicos'),
 ('PR02', 'Prestigio', 'Trayectoria larga', 'Semilla 41: 216 puntos, 154 monografías y 53 investigaciones al día 77–90', 'RC', 'INT', 'E.6', 'Una sola trayectoria: no valida el horizonte'),
 ('PR03', 'Prestigio', 'Hitos globales paleontológicos', 'G01–G07, máximo +7', 'CE', 'DIS', 'D.5', 'No se duplican con los de D.7'),
 ('PR04', 'Prestigio', 'Prestigio por familias y gabinetes (Museo)', '+1 por familia (11) y +2 por gabinete (5)', 'PV', 'DIS', 'D.7 · P3', 'Solo si E.9 confirma que no desplaza visitas'),
 # Investigaciones
 ('IN01', 'Investigaciones', 'Tamaño del árbol', '90–100 investigaciones útiles (catálogo de 97 en E.6)', 'DA', 'PRO', 'E.4 §2.1; E.6', ''),
 ('IN02', 'Investigaciones', 'Investigaciones informativas', 'Eliminar las exclusivamente informativas (26 consultas quedan fuera de la política de compra)', 'DA', 'PRO', 'E.5 §2.6', ''),
 ('IN03', 'Investigaciones', 'Costes por investigación', 'Ajuste individual según utilidad y etapa; costes de etapas IV y V del Cuaderno reducidos de forma uniforme', 'DA', 'PRO', 'E.4 §2.6, §2.8', 'Valores finales determinados experimentalmente'),
 ('IN04', 'Investigaciones', 'Escala de compra', 'Comprar las 68 funcionales y todos los niveles de instalaciones = 141.175 K, el 2,1 % del saldo mediano de E.5 al día 60', 'RC', 'INT', 'E.5', 'Incluye compras ya realizadas'),
 ('IN05', 'Investigaciones', 'Comprensión por jugadores nuevos', 'Sin evidencia', 'PV', 'DIS', 'BAL-03', 'No medible con simulación'),
 # Progresión continental
 ('PC01', 'Progresión continental', 'Ventanas de primera visita efectiva', 'Asia 7–10 · África 21–30 · Norteamérica 40–60 (días de partida), como objetivo estadístico del regular', 'DA', 'PRO', 'E.4 §2.4; E.5 §2.1–2', 'No hay bloqueos por días de partida'),
 ('PC02', 'Progresión continental', 'Medianas observadas (regular)', 'Asia 7–8 · África 26–27 · Norteamérica 55–56; 7/7 en plazo en E.5B y E.6', 'RC', 'INT', 'E.4, E.5B, E.6', '7 semillas: no constituye garantía poblacional'),
 ('PC03', 'Progresión continental', 'Requisitos territoriales', 'Se mantienen (puertas de prestigio, mapa, acreditación)', 'DA', 'PRO', 'E.6 decisiones', ''),
 ('PC04', 'Progresión continental', 'Sudamérica', 'Una trayectoria llegó el día 77', 'PV', 'INT', 'E.6', 'Sin ventana definida ni muestra'),
 ('PC05', 'Progresión continental', 'Casual hacia Asia', 'Las dos casuales no habían visitado Asia al día 30 (9 y 6 puntos frente a 10)', 'PV', 'INT', 'E.6', 'Resolver la demora casual antes de aprobar el equilibrio'),
 # Exploración y avistamientos
 ('EA01', 'Exploración y avistamientos', 'Ayudantes e intervalos por continente', 'Distribución de ayudantes e intervalos de automatización por continente', 'DA', 'PRO', 'E.4 §2.5', ''),
 ('EA02', 'Exploración y avistamientos', 'Intervalo británico', 'Con 3 s los avistamientos pasan de 12.894 a 2.129 en 4 h sintéticas con mejoras (A2)', 'RC', 'AIS', 'E.1–E.3', 'Aislado, no integral'),
 ('EA03', 'Exploración y avistamientos', 'Intervalo de la configuración candidata', '15 min', 'CE', 'AIS', 'E.7', 'Parte del candidato (P3, M1, S2, SCI, 8/10/12 h)'),
 ('EA04', 'Exploración y avistamientos', 'Relictos y legendarios', 'Mecánica aprobada: no se rediseña aparición, probabilidad ni localización', 'DA', 'PRO', 'D.5–D.7', ''),
 # Instalaciones y campamento
 ('IC01', 'Instalaciones y campamento', 'Desbloqueo híbrido', 'Algunos módulos completos y otros progresivos; módulos futuros ocultos con pista del próximo desbloqueo', 'DA', 'PRO', 'E.4 §2.2, §2.7', ''),
 ('IC02', 'Instalaciones y campamento', 'Excavaciones', 'Hallazgos fósiles ocasionales desde Europa; instalación de Excavaciones desde Norteamérica; reducir considerablemente los hallazgos antes de Norteamérica', 'DA', 'PRO', 'E.4 §2.3; E.5 §2.7', ''),
 ('IC03', 'Instalaciones y campamento', 'Campamento', '5 instalaciones × 5 niveles; efectos reales en capacidades', 'DA', 'COD', 'MEC-02', 'Derechos adquiridos al migrar'),
 ('IC04', 'Instalaciones y campamento', 'Capacidad del Astillero', 'Separar uso en sesión, utilización entre sesiones y tiempo ahorrado antes de valorar otra plaza', 'PV', 'INT', 'E.5', ''),
 # Offline
 ('OF01', 'Actividades offline', 'Producción pasiva', 'Ocho horas de producción pasiva; ventanas candidatas 8/10/12 h', 'CE', 'INT', 'E.5B; E.7', 'Sensibilidades de 10 y 12 h se ensayan por separado'),
 ('OF02', 'Actividades offline', 'Entrega al volver', 'Entrega automática e informe al volver', 'CE', 'INT', 'E.5B; E.6', ''),
 ('OF03', 'Actividades offline', 'Rendimiento en dispositivo', 'No medido', 'PV', 'DIS', 'E.6', 'Validar en BAL-03 (móvil)'),
 # Expediciones
 ('EX01', 'Expediciones', 'Seis modalidades', 'Breve · Estudio local £120 · Extendida £500 · Nocturna £700 · Largo £1.400 · Gran £2.000 (por continente de acceso)', 'CE', 'INT', 'D.4; E.6', ''),
 ('EX02', 'Expediciones', 'Premios y acceso', 'Modalidades largas solo por investigación; premios por cantidad, rareza y especialización', 'CE', 'INT', 'D.4; E.5B', ''),
 ('EX03', 'Expediciones', 'Uso efectivo', 'Semilla 41 completó 16 operaciones de 12 h y 8 de 24 h', 'RC', 'INT', 'E.6', 'Una trayectoria'),
 ('EX04', 'Expediciones', 'Utilización efectiva', 'Por perfil y horizonte', 'PV', 'INT', 'E.10', 'Indicador nuevo del protocolo'),
 # Cartografía
 ('CA01', 'Cartografía', 'Fragmentos', 'Diez fragmentos por mapa continental; máximo diez por tipo; objetos clave', 'DA', 'PRO', 'E.4 §2.9–11', ''),
 ('CA02', 'Cartografía', 'Rutas M3', 'M3 en rutas relevantes: mediana 142 → 19 expediciones (p95 227 → 30) en Norte', 'RC', 'AIS', 'E.1–E.3', 'Modelo de rutas repetidas'),
 ('CA03', 'Cartografía', 'Comparación continental de costes', 'En reserva hasta definir clasificación de especies multirregionales', 'MF', 'DIS', 'E.1–E.3', ''),
 # Comercio
 ('CO01', 'Comercio', 'Caravana', 'Ofertas deterministas por semilla, periodo y nivel; protección de la última unidad', 'DA', 'COD', 'MEC-03', ''),
 ('CO02', 'Comercio', 'Canje de materiales paleontológicos', 'Proporcionado (X7: 8 huellas + 4 garras → 1 pieza ≤ Poco común); sin venta indiscriminada', 'PV', 'DIS', 'D.7', 'Venta general excluida por E.7'),
 ('CO03', 'Comercio', 'Frecuencia de oferta y compra por método', 'Registrar en ensayos', 'PV', 'INT', 'E.1–E.3', ''),
 # Colas
 ('CL01', 'Colas de actividades', 'Cola gratuita', 'Común a cada instalación; crece con sus niveles; ampliar la espera no añade capacidad simultánea', 'CE', 'INT', 'E.6', 'Q0 es el caso principal'),
 ('CL02', 'Colas de actividades', 'Plazas adicionales', 'Solo como parámetro de sensibilidad; no existe saldo ni mecanismo de adquisición', 'DA', 'PRO', 'E.6 §2.4–5', 'Reservado a MON-01'),
 ('CL03', 'Colas de actividades', 'Presupuesto 4/4/3', 'Excluido; se comprueba sexta tirada el mismo día y tope físico de diez', 'DA', 'PRO', 'E.6 §2.2', ''),
 ('CL04', 'Colas de actividades', 'Capacidad de colas vigente', 'No se modifica en D.7 ni en D.8', 'DA', 'PRO', 'D.7 §8', ''),
 # Paleontología
 ('PA01', 'Paleontología', 'Reconstrucciones', '30 montajes × 5 niveles (150 hitos); curva progresiva ×[1; 1,5; 2,3; 3,2; 4,2]', 'CE', 'INT', 'D.5; E.7', 'Pendiente decidir mantener la curva'),
 ('PA02', 'Paleontología', 'Materiales tempranos', 'Seis materiales fósiles con rareza diferenciada', 'CE', 'INT', 'E.5B', ''),
 ('PA03', 'Paleontología', 'Ritmo observado', 'Primer nivel V al día 26; 30 en V entre los días 336 y 420; medianas ≥I/≥III/≥V: 16/14/6 (día 60), 20/18/11 (90), 26/25/24 (180), 30/30/30 (540)', 'RC', 'INT', 'E.7', 'Perfil regular, 3 pedidos/día'),
 ('PA04', 'Paleontología', 'Excedentes al cierre', '394 huellas y 119 garras (medianas)', 'RC', 'INT', 'E.7', 'Atendidos por D.7 (X1–X7)'),
 ('PA05', 'Paleontología', 'Bono histórico', 'Conservar los 12,5 pp de conjuntos fósiles; sumar BDM ≤ 4,5 pp, series ≤ 0,8 pp y réplicas ≤ 1,2 pp', 'CE', 'DIS', 'D.7', 'Corrige la sustitución de M1/M2'),
 ('PA06', 'Paleontología', 'AT-26 anatomía incompatible', '8 mejoras con crestas que exigen dientes', 'PV', 'DIS', 'E.7', 'Congelar I–V o aprobar sustitución anatómica'),
 ('PA07', 'Paleontología', 'Muestras I–V', 'Siguen con diseño de Claudio; no se desarrollan en E.6', 'DA', 'PRO', 'E.6 §2.7', ''),
 # Equipamiento
 ('EQ01', 'Equipamiento', 'Equipables históricos', 'Se mantienen los doce; se activan cuatro prendas de torso', 'CE', 'AIS', 'E.8', ''),
 ('EQ02', 'Equipamiento', 'Variante recomendada por Codex', 'S5: el abrigo cambia tiempo, huellas y garras por −5 % £ de excavación', 'CE', 'AIS', 'E.8', '66 continuaciones de 75 min desde 11 partidas sintéticas'),
 ('EQ03', 'Equipamiento', 'Diseño de D.6', 'Chaleco, chaqueta, casaca y abrigo con topes de descuento ≤30 %; abrigo −10 % de duración, +2 pp huella, +1 pp garra', 'CE', 'DIS', 'D.6', 'DIVERGE de S5: ver DD8-02'),
 ('EQ04', 'Equipamiento', 'Acceso casual', 'Falta la pluma de garza; no dar por validado el acceso temprano casual', 'PV', 'AIS', 'E.8', 'Mostrar origen y faltantes antes de invertir'),
 ('EQ05', 'Equipamiento', 'Rutina de cambio de equipo', 'Riesgo de cambio obligado antes de cada orden', 'PV', 'AIS', 'E.8', 'Medir en E.10'),
 # Museo
 ('MU01', 'Museo y coleccionables', 'Estructura vigente', '5 gabinetes, 32 colecciones, 431 piezas, niveles 1–5 (4 y 5 beta, rangos 11 y 14)', 'DA', 'COD', 'MEC-01/05', ''),
 ('MU02', 'Museo y coleccionables', 'Modelos de beneficio fósil', 'Con galería completa: M0 12,5 pp; M1 8,171; M2 9,882; M3 8,171', 'RC', 'AIS', 'E.7', 'Galería completa impuesta'),
 ('MU03', 'Museo y coleccionables', 'Diseño de D.7', 'Descubrimiento, sellos, 11 familias, maestría, réplicas, artefactos y reconocimiento, con bloque ≤ 10 pp', 'CE', 'DIS', 'D.7', 'Implementación experimental en BAL-01E.9'),
 ('MU04', 'Museo y coleccionables', 'Colecciones antiguas', 'Decidir su protección antes de migrar a producción', 'PV', 'DIS', 'E.7', 'Recompensas retroactivas una sola vez (D7-P4)'),
 ('MU05', 'Museo y coleccionables', 'Extensiones cosméticas', 'Decoraciones, vitrinas alternativas y apariencias reservadas a MON-01; contenido científico siempre gratuito', 'MF', 'DIS', 'D.5–D.7', 'Sin precios ni tiendas'),
]
AREAS = ['Economía', 'Conocimiento', 'Prestigio', 'Investigaciones', 'Progresión continental', 'Exploración y avistamientos', 'Instalaciones y campamento', 'Actividades offline', 'Expediciones', 'Cartografía', 'Comercio', 'Colas de actividades', 'Paleontología', 'Equipamiento', 'Museo y coleccionables']

# Decisiones aprobadas del propietario (resumen numerado) y pendientes
APROBADAS = [
 ('DA-E4-01', 'E.4', 'Árbol de 90–100 investigaciones útiles'), ('DA-E4-02', 'E.4', 'Desbloqueo híbrido: módulos completos y progresivos'),
 ('DA-E4-03', 'E.4', 'Hallazgos fósiles ocasionales desde Europa; Excavaciones desde Norteamérica'), ('DA-E4-04', 'E.4', 'Primera visita efectiva a Asia entre los días 7 y 10 (regular)'),
 ('DA-E4-05', 'E.4', 'Ayudantes e intervalos de automatización por continente'), ('DA-E4-06', 'E.4', 'Reducción uniforme de costes de las etapas IV y V del Cuaderno'),
 ('DA-E4-07', 'E.4', 'Ocultar módulos futuros y anticipar el próximo con una pista'), ('DA-E4-08', 'E.4', 'Costes de investigaciones ajustados individualmente'),
 ('DA-E4-09', 'E.4', 'Diez fragmentos por mapa continental'), ('DA-E4-10', 'E.4', 'Máximo diez unidades por tipo de fragmento'), ('DA-E4-11', 'E.4', 'Fragmentos cartográficos como objetos clave'),
 ('DA-E5-01', 'E.5', 'Primera visita a África entre los días 21 y 30'), ('DA-E5-02', 'E.5', 'Primera visita a Norteamérica entre los días 40 y 60'),
 ('DA-E5-03', 'E.5', 'Economía equilibrada con decisiones relevantes'), ('DA-E5-04', 'E.5', 'Prestigio diversificado entre ciencia y exploración'),
 ('DA-E5-05', 'E.5', 'Atlas por ediciones importantes con requisitos científicos progresivos'), ('DA-E5-06', 'E.5', 'Eliminar investigaciones exclusivamente informativas'),
 ('DA-E5-07', 'E.5', 'Reducir considerablemente los hallazgos fósiles antes de Norteamérica'), ('DA-E5-08', 'E.5', 'Diversificar inversiones entre investigaciones, instalaciones, equipamiento y Museo'),
 ('DA-E5-09', 'E.5', 'Sin bloqueos por días de partida; las ventanas son objetivos estadísticos'),
 ('DA-E6-01', 'E.6', 'Salidas largas con recursos de especialidad, colecciones y evidencia'), ('DA-E6-02', 'E.6', 'Presupuesto 4/4/3 excluido'),
 ('DA-E6-03', 'E.6', 'Cola gratuita común a cada instalación, creciente con sus niveles'), ('DA-E6-04', 'E.6', 'Dos plazas adicionales solo como sensibilidad; Q0 principal'),
 ('DA-E6-05', 'E.6', 'Coronas futuras: jugando o pagando; sin saldo ni mecanismo'), ('DA-E6-06', 'E.6', 'Cosméticos, comodidad y consumibles en reserva MON-01'),
 ('DA-E6-07', 'E.6', 'Muestras paleontológicas I–V con diseño de Claudio'), ('DA-E6-08', 'E.6', 'Curva de conocimiento alternativa de D.4 no incorporada'),
 ('DA-D7-01', 'D.7', 'No rediseñar relictos, legendarios e indicios'), ('DA-D7-02', 'D.7', 'No modificar la capacidad vigente de colas'),
 ('DA-D7-03', 'D.7', 'Contenido científico, colecciones y reconstrucciones accesibles gratis; sin precios ni tiendas'),
]
PENDIENTES = [
 ('P-D6-1…5', 'D.6', 'Cinco decisiones de diseño de equipamiento (p. ej. permuta de etapas de n_equip_3/n_equip_4, variante artística sin pelaje)', 'Ver bal01d6/27', 'No'),
 ('D7-P1', 'D.7', 'Topes: bloque 10 pp y BDM 4,5 pp', 'Aprobar; BDM 3,5 si el ingreso crece más de lo esperado', 'Sí'),
 ('D7-P2', 'D.7', 'Réplicas didácticas (duplicados controlados)', 'Aprobar con tope 1,2 pp', 'Sí'),
 ('D7-P3', 'D.7', 'Prestigio por familias y gabinetes', 'Solo si E.9 confirma que no desplaza visitas', 'Sí'),
 ('D7-P4', 'D.7', 'Recompensas retroactivas para partidas existentes', 'Una vez, en la primera carga', 'Sí'),
 ('D7-P5', 'D.7', 'Funciones nuevas de artefactos', 'Solo si la mecánica de apoyo existe', 'Sí'),
 ('D7-P6', 'D.7', 'Exposición del mes (×1,25 temático)', 'Aprobar', 'Sí'),
 ('D7-P7 / AT-26', 'D.7 / E.7', 'Anatomía incompatible de 8 mejoras', 'Congelar I–V o sustituir anatómicamente', 'Sí'),
 ('E7-01', 'E.7', 'Mantener la curva progresiva y el tope del 10 %; probar M2 con jugadores', 'Decidir tras E.9/E.10', 'Sí'),
 ('E6-01', 'E.6', 'Resolver la demora casual y contrastar el rendimiento de ampliar la ausencia', 'Antes de aprobar el equilibrio', 'No'),
 ('E8-01', 'E.8', 'Acceso temprano casual al equipo; rutina de cambio de equipo', 'Mostrar origen y faltantes', 'No'),
]
NUEVAS = [
 ('DD8-01', 'Base de BAL-02', 'Tomar `ux-02/revision-android` (V5.7.2 GM, `6af842b4`) como base: su árbol `www` es idéntico al de `bal-01`, `bal-01e` y `bal-01-diseno` y contiene todos los archivos `www` de las ramas de mecánicas, arte e integración revisadas.', 'Recomendada · requiere aprobación'),
 ('DD8-02', 'Equipamiento: D.6 frente a S5', 'Reconciliar el abrigo (D.6: −10 % duración, +2 pp huella, +1 pp garra; E.8 S5: −5 % £ de excavación) con una única configuración antes de BAL-02 bloque 6. Hasta entonces S5 es la referencia experimental porque tiene simulación.', 'Decisión pendiente del propietario'),
 ('DD8-03', 'Estado de TEST-01', 'La hoja de ruta condiciona BAL-01 a MEC-09E y TEST-01. Confirmar que UX-01/UX-02 cubrieron TEST-01 o registrar lo que falta.', 'Decisión pendiente del propietario'),
 ('DD8-04', 'Reversión por bloque', 'Cada bloque de BAL-02 se integra con configuración aditiva, etiquetas `bal02-bN-pre/post` y migración idempotente.', 'Resuelta autónomamente (técnica menor)'),
 ('DD8-05', 'Resultados de E.9', 'Los elementos que dependen de E.9 se marcan «E9» y se incorporan sin bloquear el resto.', 'Resuelta autónomamente'),
]

# Matriz de procedencia: (parámetro, valor, origen, doc, rama, estado, ¿en motor ux-02?, ¿en simulación integral?)
PROC = [
 ('Puertas de prestigio por continente', '10 / 53 / 116 / 125', 'Propietario + E.5', 'bal01e5', 'bal-01e', 'DA', 'No verificado', 'Sí'),
 ('Ventanas de primera visita', 'A 7–10 · Af 21–30 · NA 40–60', 'Propietario', 'bal01e4, bal01e5', 'bal-01e', 'DA', 'No (objetivo)', 'Sí'),
 ('Árbol de investigaciones', '97 (catálogo E.6)', 'Propietario + E.6', 'bal01e6/catalogo.json', 'bal-01e', 'CE', 'No', 'Sí'),
 ('Política ECO-P2', 'oportunidad flexible', 'E.5', 'bal01e5/politica.md', 'bal-01e', 'CE', 'No', 'Sí'),
 ('Subvención S2', 'tramos E.5B', 'E.5B', 'bal01e5b', 'bal-01e', 'CE', 'No', 'Sí'),
 ('Conocimiento automático', '35 % (ref.) · 60→45→35 (cand.)', 'E.5B / E.6', 'bal01e5b, bal01e6', 'bal-01e', 'CE', 'No', 'Sí'),
 ('Modalidades y duraciones', '6 (Breve … Gran)', 'D.4 + E.6', 'bal01d4, bal01e6', 'D / E', 'CE', 'No', 'Sí'),
 ('Colas', 'Q0; cola gratuita por instalación', 'E.6', 'bal01e6/colas.md', 'bal-01e', 'CE', 'Parcial [C: vigente]', 'Sí'),
 ('Ventanas offline', '8 h (10/12 h sensibilidad)', 'E.5B / E.7', 'bal01e5b, bal01e7', 'bal-01e', 'CE', 'No', 'Sí'),
 ('Cartografía', '10 fragmentos/mapa; M3', 'Propietario + E.1–3', 'bal01e', 'bal-01e', 'DA/CE', 'No', 'Sí'),
 ('Reconstrucciones I–V', 'curva progresiva, 150 hitos', 'D.5 + E.7', 'bal01d5, bal01e7', 'D / E', 'CE', 'Nivel I [C: 30 montajes únicos]', 'Sí (E.7)'),
 ('Bono fósil histórico', '12,5 pp (3 conjuntos)', 'Motor', 'mec05 / app.js', 'ux-02', 'DA', 'Sí [C]', 'Sí (M0)'),
 ('Bono D.7 (BDM, series, réplicas)', '≤ 4,5 / 0,8 / 1,2 pp; bloque 10 pp', 'D.7', 'bal01d7', 'bal-01-diseno', 'CE', 'No', 'No (E.9)'),
 ('Equipamiento: 4 prendas', 'S5 (E.8) / D.6', 'E.8 / D.6', 'bal01e8, bal01d6', 'D / E', 'CE', 'Ids y arte vigentes [C]', 'Sí (75 min)'),
 ('Gabinetes y colecciones', '5 / 32 / 431', 'Motor', 'mec03-catalog.js', 'ux-02', 'DA', 'Sí [C]', 'Sí'),
 ('Recompensas de colección D.7', 'K 10/25/60/150, sellos, familias', 'D.7', 'bal01d7', 'bal-01-diseno', 'CE', 'No', 'No (E.9)'),
 ('Relictos y legendarios', '20 / 30', 'Motor', 'app.js', 'ux-02', 'DA', 'Sí [C]', 'Parcial'),
 ('Clave de guardado y respaldo', '`gran_atlas_v05`; `el-gran-atlas-save` v1', 'Motor', 'README', 'ux-02', 'DA', 'Sí [C]', 'Sí'),
]

# Ramas (datos medidos en esta etapa; clon superficial: ascendencia por igualdad de contenido)
RAMAS = [
 ('main (= versión pública)', '9006b53b', '2026-11-24', '5.5.1', 'Referencia pública. Sin 2.400 archivos `www` de MEC/UX/BAL', 'No es base'),
 ('integration/int-01', '17a1e731', '2026-11-30', '5.6.9', '2.336 archivos nuevos frente a main; 2.321 idénticos en ux-02 y 15 evolucionados; 0 ausentes', 'Contenida'),
 ('art-camp-03 / art-obj-13', '9f31084 / ec84903', '2026-11-26/28', '—', 'Arte de Campamento y objetos: 2.320 de 2.336 y 2.254 de 2.269 archivos idénticos; el resto evolucionó; 0 ausentes', 'Contenidas'),
 ('mec-09d/consolidation', 'd7cc4cb3', '2026-11-25', '5.6.9', '31 archivos; 14 idénticos, 17 evolucionados, 0 ausentes', 'Contenida'),
 ('mec-09e/v5.7.0-beta · android/gm-test-v5.7.0', 'ad4078fb · f27b6398', '2026-11-30', '5.7.0', 'Árbol `www` igual entre sí; 15 archivos evolucionaron en ux-02; 0 ausentes', 'Contenidas'),
 ('ux-01g/consolidacion-movil-gm', 'a91a7379', '2026-12-07', '5.7.0 (APK GM V5.7.1)', '2.350 de 2.365 idénticos; 15 evolucionados; 0 ausentes', 'Contenida'),
 ('ux-02/revision-android', '6af842b4', '2026-12-14', '5.7.0 (candidato V5.7.2 GM)', 'Añade 56 archivos sobre ux-01g (p. ej. `paleo-science-ux02f.js`, `css/ux02.css`)', 'Última rama de mecánicas y UX'),
 ('bal-01/auditoria-cuantitativa', 'e0222d25', '2026-12-15', '5.7.0', 'Diferencia de `www`, `android` y `package.json` con ux-02: ninguna', 'Mismo motor'),
 ('bal-01e/experimentacion', '24b9a313', '2026-12-18', '5.7.0', 'Frente a bal-01: 432 archivos, solo `docs/bal01e*` y 2 scripts (`bal01-geo-probe`, `bal01-sessions`); sin cambios en `www`', 'Mismo motor + evidencia'),
 ('bal-01-diseno/experiencia-progresion', '50b2dc3f', '2026-12-18', '5.7.0', 'Solo `docs/bal01*`; sin cambios en `www`', 'Mismo motor + diseño'),
]

# Preservación (§5): capacidad → archivos de apoyo → verificación
PRESERVA = [
 ('Interfaz móvil UX-01', 'mobile-ux-v569c.js, mobile-ui.js, frame-v550.js; css/mobile-v569c.css, ux02.css, frame-v550.css', 'Capturas móviles de referencia; sin recorte de cifras; barra de 9 iconos'),
 ('Inventario y equipamiento', 'inventory-ux01f.js, css/inventory-v3400.css, mec06-workshop.js', 'Bolsa visual y Equipo de cuatro ranuras; ids de prendas inalterados'),
 ('Ilustraciones científicas', 'naturalist-assets-v400.js, iconoteca/, naturalist-art/, art-obj-12/, art-camp-02/', 'Inventarios de arte (scripts art0N-inventory) y WebP idénticos por hash'),
 ('Coleccionables y biblioteca de objetos', 'mec03-catalog.js, mec03-collect.js, iconoteca/library-data.js', '431 piezas, 32 colecciones, ilustraciones por id'),
 ('Campamento ilustrado', 'campamento-perfil-ui-v3430.js, mec02-camp-ui.js, css/campamento-*.css, img/campamento-art-camp-03.webp', '30 etapas, 60 WebP, fondo'),
 ('Mapa mundial y regiones', 'atlas-map-v3211.js, atlas-ui-v3211.js, atlas-geography-v3211b.js, mec09b-geography.js, *-geography-*.js', '125 regiones, 1.000 especies activas'),
 ('Legendarios y relictos', 'legendary-art-v3197.js, relict-art-v3199.js, app.js (legendaryFound, MUSEUM_RELICTS)', '30 legendarios, 20 relictos; mecánica de aparición idéntica'),
 ('Game Master', 'js/gm06, js/gm07-a04, js/gm07-m01, js/gm07-p04; canal privado', 'Aislado de la preview pública'),
 ('Guardado y respaldo', 'save-manager.js; clave `gran_atlas_v05`; formato `el-gran-atlas-save` v1', 'Ida y vuelta exportar/importar; migraciones idempotentes'),
 ('Compatibilidad Android', 'android/, capacitor config, scripts/android_release.py, scripts/mec09e/*', 'Sin APK sin autorización; huella del certificado fijada'),
]
