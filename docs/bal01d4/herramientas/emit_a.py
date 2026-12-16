# -*- coding: utf-8 -*-
"""Documentos 00–10 de BAL-01D.4."""
import os, sys, json
sys.path.insert(0, os.path.dirname(__file__))
from d4_datos import *
from d4_texto import *
OUT = os.path.join(RAIZ, 'docs/bal01d4')
def W(n,t): open(os.path.join(OUT,n),'w',encoding='utf-8').write(t.strip()+'\n')
def Tb(head,rows):
    s='| '+' | '.join(head)+' |\n|'+'|'.join('---' for _ in head)+'|\n'
    for r in rows: s+='| '+' | '.join(str(x).replace('|','/').replace('\n',' ') for x in r)+' |\n'
    return s
LEY = "Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario."
CAB = "> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.\n\n"+LEY+"\n\n"
EX = {m:esperado(m) for m in MOD}
import math
TOTAL = 94+len(ADENDA_NUEVOS)
def exr(m,o): return EX[m][o]

# ---------------------------------------------------------------- 00 índice
W('00-indice.md', "# BAL-01D.4 / E.6-DISEÑO · Índice\n\n"+CAB+Tb(['Nº','Entregable','Archivo'],[
 (1,'Informe ejecutivo','01-informe-ejecutivo.md'),(2,'Auditoría de actividades vigentes','02-auditoria-actividades.md'),(3,'Catálogo de modalidades','03-catalogo-modalidades.md'),
 (4,'Matriz de desbloqueos','04-matriz-desbloqueos.md'),(5,'Investigaciones habilitantes','05-investigaciones-habilitantes.md'),(6,'Adenda al catálogo D.3','06-adenda-catalogo-d3.md (+ .json, 20-csv/adenda-*.csv)'),
 (7,'Matriz de duraciones','07-matriz-duraciones.md'),(8,'Matriz de costes','08-matriz-costes.md'),(9,'Matriz de recompensas','09-matriz-recompensas.md'),(10,'Especializaciones','10-especializaciones.md'),
 (11,'Diseño de liquidación automática','11-liquidacion-automatica.md'),(12,'Máquina de estados','12-maquina-de-estados.md'),(13,'Informe de resultados','13-informe-de-resultados.md'),
 (14,'Diseño de colas','14-diseno-de-colas.md'),(15,'Reserva y cancelación','15-reserva-y-cancelacion.md'),(16,'Progresión offline y perfiles','16-progresion-offline-y-perfiles.md'),
 (17,'Compatibilidad','17-compatibilidad.md'),(18,'Pruebas de aceptación','18-pruebas-aceptacion.md'),(19,'Configuraciones JSON','19-configuracion-d4.json'),
 (20,'Configuraciones CSV','20-csv/'),(21,'Excel consolidado','21-consolidado.xlsx'),(22,'Propuestas conceptuales de interfaz','22-propuestas-interfaz.md'),
 (23,'Instrucciones para BAL-01E.6','23-instrucciones-bal01e6.md'),(24,'Riesgos y decisiones pendientes','24-riesgos-decisiones.md')])+
 "\nHerramientas reproducibles: `herramientas/{d4_datos.py, d4_texto.py, build_d4.py, emit_a.py, emit_b.py}` (`BAL01_RAIZ=. python3 docs/bal01d4/herramientas/build_d4.py`).\n")

# ---------------------------------------------------------------- 01 ejecutivo
ratios = [(m,o,v['ratio']) for m in EX if EX[m] for o,v in EX[m].items()]
W('01-informe-ejecutivo.md', "# 01 · Informe ejecutivo\n\n"+CAB+f"""
Base: último commit de D.3 `75c7c7e3` y auditoría de la rama de Codex `01dd785b` (E.5), leída sin tocarla.

## Qué se propone

1. **Cinco modalidades temporizadas en un solo contenedor, el Astillero** [H]: la **Breve** que ya existe (sin cambios) y cuatro nuevas — **Estudio local** (30–60 min), **Campaña extendida** (2–4 h), **Expedición nocturna** (8 h), **Travesía de largo recorrido** (12 h) — más la **Gran expedición científica** (24 h). Son seis bandas, pero **no seis variantes de cada actividad**: Caravana, Excavaciones, Prospecciones y Taller conservan su modelo temporal propio (doc 02).
2. **Desbloqueo solo por investigación** [P]. Tres nodos nuevos (`d4_campanas`, `d4_largo`, `d4_gran`) y dos reutilizados (`n_logistica_1` → Extendida, `n_turnos_1` → Nocturna). El catálogo D.3 pasa de 94 a **{TOTAL} nodos** en la adenda; D.3 no se sobrescribe.
3. **Recompensas con identidad propia** [H]: cada modalidad y objetivo tiene su tabla, sus tiradas y su especialización; ninguna es «la breve × constante». Las modalidades largas son **casi neutras en libras** (valor/coste de {min(r for _,_,r in ratios)} a {max(r for _,_,r in ratios)}) porque E.5 señala exceso de ingresos; su atractivo está en materiales especializados, piezas de mapa acotadas y menos interacción.
4. **Liquidación automática** con estado separado de informe: la lectura del informe no condiciona el abono (doc 11–12). Excavaciones y prospecciones, hoy manuales, pasan a automáticas con migración sin pérdida ni duplicados.
5. **Informe consolidado único** al volver, sin ventanas en serie (doc 13).
6. **Colas limitadas por instalación** (0/0/1/2/3), con reserva anticipada y cancelación sin penalización arbitraria (docs 14–15).
7. **Producción pasiva sin conexión**: 8 h inicial, 10 h (`n_auxiliar_1`), 12 h (`n_auxiliar_3`). Reloj de actividades independiente: una expedición de 24 h termina con límite pasivo de 8 h (doc 16).

## Estado frente al motor

| Aspecto | Hoy [C] | Propuesta |
|---|---|---|
| Expediciones, Caravana, Sondeo | Liquidan solas por reloj | Sin cambios de mecánica |
| Excavaciones, prospecciones (ambas) | Cobro manual | Liquidación automática |
| Cancelación | No existe (solo contratos) | Nueva, con reembolso |
| Colas | No existen | Nuevas, por instalación |
| Límite offline | 8 h fijo (`MAX_OFFLINE_MS`) | 8/10/12 h derivado de compras |

## Decisiones tomadas (D4)

D4-01 contenedor único Astillero · D4-02 desbloqueo solo por investigación · D4-03 reutilizar nodos · D4-04 tablas propias · D4-05 neutralidad en libras · D4-06 presupuesto cartográfico · D4-07 extraordinarios previos a Norteamérica al 0,5 % por operación · D4-08 liquidación sin condicionar al informe · D4-09 informe consolidado · D4-10 cola por instalación · D4-11 reserva anticipada · D4-12 offline 8/10/12 con relojes separados · D4-13 conocimiento con rendimientos decrecientes por especie y estudios especializados · D4-14 migración de manuales a automáticas · D4-15 la nocturna no entrega relictos · D4-16 el equipo afecta libras y conocimiento, no el botín.

## Qué no se ha hecho

No se ejecutaron simulaciones (corresponden a Codex, E.6 y E.5B). Las cifras de valor son **aritmética de tablas** [A], no resultados simulados. Con 30 semillas aún pendientes en E.5, las referencias de ritmo por perfil son orientativas [E].

## Riesgos principales (doc 24)

Exceso de libras si se modifican los retornos; solape de capacidad entre nodos históricos y niveles; coordinación con E.5B sobre conocimiento; migración de trabajos heredados; reloj del dispositivo.
""")

# ---------------------------------------------------------------- 02 auditoría
rutas=[('coast',90,35,65,0,10),('north',180,90,150,1,35),('alps',300,180,260,2,75),('carpathians',420,260,380,4,110),('balkans',520,340,500,6,150),('ethiopia_survey',600,950,1400,92,380),('namib_survey',720,1250,1750,95,460),('atlantic_survey',720,1700,2050,116,650),('mesoamerica_survey',780,1500,1900,130,560),('asia_survey',780,1300,1700,100,520),('andes_survey',840,1900,2300,190,640),('pacific_survey',900,2300,2800,240,760),('polar_survey',960,2800,3300,285,900),('himalaya_survey',840,1600,1950,120,560),('malay_survey',900,1800,2100,150,600),('amazon_survey',840,1850,2250,185,620),('nz_survey',900,2200,2700,235,740),('antarctic_survey',1000,2900,3400,290,920),('indian_ocean_survey',960,2600,3100,340,820)]
def audit_block(a): return "### "+a['actividad']+f" — {a['estado']}\n\n"+Tb(['Campo','Valor'],[(k.capitalize(),a[k]) for k in AUD_CAMPOS if k!='actividad'])
W('02-auditoria-actividades.md', "# 02 · Auditoría de actividades vigentes\n\n"+CAB+"""
Método: lectura del código (`app.js`, `mec02`, `mec03`) y de las tablas del motor mediante el arnés de pruebas en modo lectura. Se **distingue lo implementado [C] de lo propuesto [H]**. No hay un único modelo temporal: hay tres.

| Modelo | Actividades | Liquidación | Cobro |
|---|---|---|---|
| A · automático por reloj | Expediciones, Caravana, Sondeo profundo | Al vencer, también tras >8 h | Ninguno |
| B · pendiente de cobro manual | Excavaciones, prospecciones documentales, prospecciones de colección | El jugador pulsa; idempotente por mapa de liquidados | Requerido |
| C · instantáneo | Fabricación, estudios del Taller | Al pulsar | — |

"""+"\n".join(audit_block(a) for a in AUD)+"""
## Rutas de expedición (19) [C]

"""+Tb(['Ruta','Segundos','Coste £','Premio £','Prestigio','Coste conocimiento'],[(a,b,c,d,e,f) for a,b,c,d,e,f in rutas])+"""
Duraciones efectivas: `max(30, round(segundos × voyageTime))`. Las 19 rutas están entre 1,5 y 16,7 min: **todas son «breves»** en el sentido del encargo (2–15 min con tolerancia en los extremos).

## Hallazgos de la auditoría

1. **Asimetría de reclamación** [C]: tres actividades liquidan solas y tres exigen botón. Las liquidaciones manuales ya son idempotentes (`excavationSettled`, `relictSurveySettled`, `prospections.settled`), lo que facilita pasar a automáticas.
2. **Sin cancelación** [C] salvo el abandono de contratos, que no tiene penalización: precedente para el diseño.
3. **Sin colas** [C]. Con viajes de minutos y ausencias de horas, E.5 observa hueco ocioso elevado: la duración es el recurso a ajustar, no la capacidad.
4. **Límite offline** [C]: `MAX_OFFLINE_MS = 8 h` actúa en seis puntos (búsquedas automáticas, tasa por ayudantes y del Museo) y **no** limita las actividades temporizadas.
5. **Cartografía** [C]: la tirada se fija al zarpar (`job.cartography`); no se recalcula en la liquidación.
6. **Pistas de relicto** [C]: solo las expediciones breves (`creditRelictVoyageClue`); no se extienden a las modalidades nuevas.
7. **Equipo** [C]: collar +5 % libras, brújula +4 % conocimiento, gorra y mochila suben la probabilidad de botín.
""")

# ---------------------------------------------------------------- 03 catálogo de modalidades
def mod_sec(mid):
    m=MOD[mid]; ex=EX[mid]
    s=f"## {m['orden']}. {m['nombre']} (`{mid}`)\n\n{m['desc']}\n\n"
    rows=[('Investigación habilitante',f"`{m['inv']}` — {m['inv_nombre']}"),('Etapa de disponibilidad',m['etapa']),('Instalación',m['inst']),
      ('Duración',f"{fmt(m['dur'])}"),('Coste en libras',m['costeL'] if m['costeL'] is not None else 'Vigente por ruta'),('Coste en conocimiento',m['costeK'] if m['costeK'] is not None else 'Vigente por ruta'),
      ('Recursos',', '.join(f"{NOMBRE[i]} ×{n}" for i,n in m['mats'].items()) or '—'),('Huecos',m['slots']),
      ('Objetivos','; '.join(o['nombre']+' ('+o['esp']+')' for o in m.get('obj',{}).values()) or m['objetivos'][0]),('Tiradas de material',m['rolls'] if m['rolls'] else 'Vigentes'),
      ('Retorno',f"£{m['ret']} · {m['k']} de conocimiento" if m['ret'] is not None else 'Vigente'),('Condiciones',m['cond']),('Especialización',m['espec']),('Informe','Una entrada en el informe consolidado')]
    s+=Tb(['Campo','Valor'],rows)
    if ex:
        s+="\n"+Tb(['Objetivo','Valor esperado £','Coste total £','Neto £','Valor/coste','Neto por hora','Piezas de mapa (esp./máx.)'],[(m['obj'][o]['nombre'],v['valor_total'],v['coste_total'],v['neto'],v['ratio'],v['neto_h'],f"{v['cart_esp']} / {v['cart_max']}") for o,v in ex.items()])
    return s+"\n"
def fmt(d):
    mn,mx,f=d
    def u(s): return f"{s} s" if s<120 else f"{s//60} min" if s<7200 else f"{s/3600:g} h"
    return u(mn) if mn==mx else f"{u(mn)}–{u(mx)}"+(f" (referencia {u(f)})" if f else '')
W('03-catalogo-modalidades.md', "# 03 · Catálogo de modalidades\n\n"+CAB+"""
Identidad de cada modalidad (decisión D4-01): **no son la breve multiplicada por una constante**. Cada una tiene su propia tabla de recompensas, sus objetivos, su preparación y su coste; las tablas están en el doc 09 y los CSV de `20-csv/`.

| Modalidad | Identidad | Banda |
|---|---|---|
| Breve | Dentro de una sesión; útil toda la partida | 2–15 min |
| Estudio local | Estudios locales de regiones ya conocidas | 30–60 min |
| Campaña extendida | Campañas regionales con objetivo | 2–4 h |
| Expedición nocturna | Hábitats y fauna nocturnos (no sustituye a Campo) | 8 h |
| Travesía de largo recorrido | Operaciones de alta preparación | 12 h |
| Gran expedición científica | Proyectos científicos, logísticos o cartográficos avanzados | 24 h |

**Alcance** (D4-01): las modalidades nuevas existen **solo en el Astillero**. No se crean variantes de Excavaciones, Prospecciones ni Taller, porque no añadirían decisiones distintas: las prospecciones de colección ya cubren 20–90 min y las excavaciones tienen sus modos propios (normal, profunda, especial). La Caravana mantiene 4/8/12/24 h como actividad comercial determinista: no compite con Largo ni Gran porque estas dan materiales y evidencias, no un premio fijo.

"""+"\n".join(mod_sec(m) for m in MOD))

# ---------------------------------------------------------------- 04 matriz desbloqueos
W('04-matriz-desbloqueos.md', "# 04 · Matriz de desbloqueos\n\n"+CAB+"""
Reglas [P]:

1. **Visitar un continente habilita la investigación; comprar la investigación habilita la modalidad.** Visitar no concede la modalidad.
2. **Ninguna modalidad exige un nivel de instalación.** La instalación solo da capacidad, huecos, colas, comodidad y eficiencia física; la investigación da técnicas, métodos, modalidades y especializaciones. No se duplican.
3. El módulo base (Breve) está disponible desde el inicio.
4. Una vez comprada, la modalidad es **permanente**: volver a continentes anteriores no la pierde (AT-32).

"""+Tb(['Modalidad','Investigación','Nombre','Continente de referencia','Comprar habilita','Nivel de instalación'],[(MOD[m]['nombre'],f"`{MOD[m]['inv']}`",MOD[m]['inv_nombre'],MOD[m]['etapa'],'Sí' if not MOD[m]['inv'].startswith('(') else '—','Ninguno') for m in MOD])+"""
## Cadena de dependencias

`astillero` → `d4_campanas` (Europa) → `n_logistica_1` (Asia, Extendida) → `d4_largo` (Norteamérica) → `d4_gran` (Sudamérica).
`prismaticos_2` → `n_turnos_1` (África, Nocturna): rama independiente de la cadena de duración.
`oceania_1` → `n_exp_oc` (Oceanía): abarata Nocturna, Largo y Gran; no habilita nada.

## Tiempo estimado de acceso [E]

Referencias de E.5 (primera visita efectiva): Asia ~día 8, África ~día 26, Norteamérica ~día 55 (mediana de 7/7/3 partidas; 30 semillas pendientes). Con la cadena anterior: Intermedia desde Europa (días iniciales), Extendida ~día 8–10, Nocturna ~día 26–30, Largo ~día 55–60, Gran después de Sudamérica. Un jugador casual puede acceder más tarde; ninguna modalidad se pierde.

## Combinaciones bloqueadas (rechazos)

Programar una modalidad sin su investigación, con la investigación pero sin el continente del objetivo visitado, con la cola llena o sin reserva suficiente. Ninguna se reintenta ni se cobra parcialmente (docs 14–15, AT-03/04).
""")

# ---------------------------------------------------------------- 05 investigaciones habilitantes
W('05-investigaciones-habilitantes.md', "# 05 · Investigaciones habilitantes\n\n"+CAB+"""
Nombres orientativos del encargo frente a la solución adoptada:

"""+Tb(['Nombre orientativo','Solución','Tipo','Etapa','Coste £ / K'],[
 ('Campañas regionales','`d4_campanas`','Nuevo','Europa',f"{coste('T2','Europa')[0]} / {coste('T2','Europa')[1]}"),
 ('Logística de campo','`n_logistica_1` (reutilizado)','Reutilizado','Asia',"845 / 635 (sin cambio)"),
 ('Expediciones extendidas','`n_logistica_1` (reutilizado; ver nota)','Reutilizado','Asia','—'),
 ('Métodos de observación nocturna','`n_turnos_1` (reutilizado)','Reutilizado','África',"940 / 705 (sin cambio)"),
 ('Travesías de largo recorrido','`d4_largo`','Nuevo','Norteamérica',f"{coste('T3','Norteamérica')[0]} / {coste('T3','Norteamérica')[1]}"),
 ('Grandes expediciones científicas','`d4_gran`','Nuevo','Sudamérica',f"{coste('T4','Sudamérica')[0]} / {coste('T4','Sudamérica')[1]}")])+"""
Nota: «Logística de campo» y «Expediciones extendidas» se fusionan en un único nodo existente, porque ambas pertenecen a Asia y a la misma decisión del jugador. Crear dos nodos obligaría a comprar dos veces para una sola modalidad (redundancia). **Tres nodos nuevos, justificados uno a uno:**

"""+Tb(['Nodo','Por qué hace falta','Alternativa descartada'],[
 ('`d4_campanas`','Europa no tiene ningún nodo que habilite estudios de duración media.','Reutilizar `n_metodo_1` (−15 % del Cuaderno): mezcla dos funciones sin relación.'),
 ('`d4_largo`','Norteamérica no tiene nodo de operaciones de 12 h; `n_exp_oc` está en Oceanía y retrasaría Largo ≥40 días.','Mover `n_exp_oc` a Norteamérica: cambia la distribución continental de D.3.'),
 ('`d4_gran`','Cierra la cadena y justifica un coste T4.','Reutilizar `n_prosp_3`: es una especialización de prospección.')])+"""
## Qué hace cada investigación y qué NO hace

Las investigaciones habilitan una modalidad y pueden abaratarla (`n_logistica_1`, `n_exp_oc`); **no** conceden huecos ni colas (eso son instalaciones) ni modifican las tablas de recompensa.

## Efectos que las investigaciones NO tocan

Probabilidades de relicto, pistas de hexágono/bioma/horario, probabilidades efectivas de encuentro, rutas de Caravana.
""")

# ---------------------------------------------------------------- 06 adenda
W('06-adenda-catalogo-d3.md', "# 06 · Adenda al catálogo D.3\n\n"+CAB+f"""
**No se sobrescribe** `docs/bal01d3/`. Esta adenda se aplica por encima: 94 nodos + 3 nuevos = **{TOTAL} nodos** (dentro de 90–100). Validación automática (`build_d4.py`): sin ciclos, etapas ordenadas, ids históricos intactos, todos los preservados de D.3 conservados.

## Nodos nuevos

"""+Tb(['Id','Nombre','Etapa','Tier','£','K','Efecto','Dependencias'],[(n['id'],n['nombre'],n['etapa'],n['tier'],n['libras'],n['conocimiento'],n['efecto'],', '.join(n['deps'])) for n in ADENDA_NUEVOS])+"""
## Ajustes a nodos existentes (ids históricos y de D.3 conservados)

"""+Tb(['Nodo','Cambio','Motivo'],[(a['id'],a['cambio'],a['motivo']) for a in ADENDA_AJUSTES])+"""
Dependencia añadida: `n_logistica_1` ← `d4_campanas` (Extendida exige haber comprado Estudio local).

## Redundancias evaluadas

| Posible redundancia | Decisión |
|---|---|
| `flota_1`, `excavaciones_1`, `relictos_1` (capacidad histórica) frente a niveles de instalación | Conservar: son aditivos; documentar el máximo en 14 y vigilar con E.5B |
| Dos nodos para Logística/Extendida | Fusionados en `n_logistica_1` |
| Descuentos `n_logistica_1` y `n_exp_oc` | Ámbitos disjuntos: no se acumulan sobre la misma modalidad |

Los 90–100 útiles se mantienen sin retirar nodos funcionales de D.3. Datos: `06-adenda-catalogo-d3.json`, `20-csv/adenda-*.csv`.
""")

# ---------------------------------------------------------------- 07 duraciones
def t_h(s): return round(s/3600,2)
W('07-matriz-duraciones.md', "# 07 · Matriz de duraciones\n\n"+CAB+"\n"+Tb(['Modalidad','Mín.','Máx.','Referencia','Existente / propuesta','Nota'],[
 ('Breve',fmt((120,900,None)),'','Rutas de 90–1.000 s','Existente [C]','No cambia; el Astillero III aplica ×0,9'),
 ('Estudio local','30 min','60 min','45 min','Propuesta [H]','Entre la breve y la prospección de colección geológica (40 min), sin solaparse con ella: esta es del Astillero'),
 ('Campaña extendida','2 h','4 h','3 h','Propuesta [H]','Cabe en una jornada sin tocar el hueco'),
 ('Expedición nocturna','8 h','8 h','8 h','Propuesta [H]','Igual al límite pasivo inicial; pensada para la noche'),
 ('Largo recorrido','12 h','12 h','12 h','Propuesta [H]','Exige límite pasivo ≥ 12 h para coincidir con una ausencia'),
 ('Gran expedición','24 h','24 h','24 h','Propuesta [H]','Siempre acaba aunque el límite pasivo sea 8 h')])+f"""
## Duraciones de las demás actividades [C]

Caravana 4/8/12/24 h · Excavaciones 3–12 min · Prospecciones documentales 5–9 min · Prospecciones de colección 20/40/90 min · Sondeo 1/3/5 min · Taller instantáneo.

## Efectos sobre la duración

El nivel III del Astillero aplica ×0,9 a las salidas nuevas (E.4); `casco_1` reduce el tiempo de la breve. **Propuesta [H]**: el factor se aplica también a las modalidades de duración variable (Estudio local, Extendida) y no a las de duración fija (Nocturna, Largo, Gran), de modo que una nocturna siga ocupando una noche completa. Prospecciones IV–V (×0,8) y `n_prosp_2` (−15 %) no cambian.

## Por qué estas duraciones y no otras

La banda de 8 h coincide con el límite pasivo inicial: una ausencia de una noche liquida una Nocturna **y** acredita producción pasiva completa. 12 h exige la investigación `n_auxiliar_3` para que la producción pasiva y la expedición acaben juntas; si no, la expedición termina igual (reloj de actividades independiente). 24 h se queda en un día natural. No se proponen duraciones intermedias para limitar el número de modalidades.
""")

# ---------------------------------------------------------------- 08 costes
def costrow(mid,oid,v):
    m=MOD[mid]; desc=min(DESCUENTO_EXP_OC.get(mid,1),DESCUENTO_LOGISTICA.get(mid,1))
    return (m['nombre'],m['obj'][oid]['nombre'],m['costeL'],round(m['costeL']*desc),m['costeK'],', '.join(f"{NOMBRE[i]} ×{n}" for i,n in m['mats'].items()),v['coste_total'])
W('08-matriz-costes.md', "# 08 · Matriz de costes\n\n"+CAB+"\n"+Tb(['Modalidad','Objetivo','£','£ con descuento','K','Materiales','Coste total (£ + materiales a precio de mercado)'],[costrow(m,o,v) for m in EX if EX[m] for o,v in EX[m].items()])+"""
## Criterios

1. **Libras y materiales dominan; el conocimiento casi no se cobra** (0–100). E.5 señala que el conocimiento ya sobra en el tramo tardío: pedirlo no aporta decisión.
2. **Materiales**: se gastan los existentes (sin ampliar catálogos). Precios de referencia = `TRADE_MARKET` [C] y dos hipótesis de valoración [H] para la huella animal (60) y el fragmento fósil (50).
3. **Descuentos**: `n_logistica_1` (−10 %) para Estudio local y Extendida; `n_exp_oc` (−20 %) para Nocturna, Largo y Gran. Disjuntos.
4. **Coste anticipado**: se reserva al programar (doc 15); el coste efectivo no cambia.
5. **No se financia con recompensas futuras no acreditadas**: la reserva solo usa recursos del inventario actual.

## Coste por clase de jugador (referencia)

Una Nocturna cuesta £700 (£560 con `n_exp_oc`). Una Gran cuesta £2.000 (£1.600 con descuento): en comparación, subir una instalación del nivel III al IV cuesta £8.000 en E.5, por lo que la modalidad no compite con la inversión de instalaciones.
""")

# ---------------------------------------------------------------- 09 recompensas
cart=cart_tabla()
W('09-matriz-recompensas.md', "# 09 · Matriz de recompensas\n\n"+CAB+"""
Principio (D4-04): **cantidad, rareza y especialización se combinan**. Dar más de todo por más tiempo se evita con tablas distintas por objetivo y topes por operación.

## Tablas por objetivo

"""+"\n".join(f"### {MOD[m]['nombre']} · {o['nombre']} ({o['esp']})\n\n"+Tb(['Objeto','Probabilidad por tirada','Tiradas','Esperado'],[(NOMBRE[i],f"{p*100:.0f} %",MOD[m]['rolls'],round(p*MOD[m]['rolls'],2)) for i,p in o['w'].items()])+("\nGarantizado: "+', '.join(f"{NOMBRE[i]} ×{n}" for i,n in MOD[m]['garantizado'].items())+".\n" if MOD[m].get('garantizado') else '') for m in MOD if MOD[m].get('obj') for o in MOD[m]['obj'].values())+"""
## Comparación de rendimiento [A]

"""+Tb(['Actividad','Neto £ por operación','Neto por hora de hueco','Segundos de interacción','Neto por minuto de interacción','Huecos-hora','Sesiones que bloquea (jugador regular)'],
  [('Breve (Balkans, referencia)',160,round(160/(520/3600)),24,round(160/24*60),round(520/3600,2),0)]+
  [(f"{MOD[m]['nombre']} · {MOD[m]['obj'][o]['nombre']}",v['neto'],v['neto_h'],24,round(v['neto']/24*60),v['h'],max(0,math.ceil(v['h']/6.9)-1)) for m in EX if EX[m] for o,v in EX[m].items()])+"""
El neto es valor de materiales a precio de mercado más libras de retorno menos coste total; **excluye** el valor de las piezas de mapa, de las evidencias para estudios y de las rarezas, que es precisamente lo que justifica Largo (paleo) y Gran. Interacción de 24 s = lanzar (18 s) + elegir objetivo (6 s) [H]; la lectura del informe se reparte entre las operaciones.

Lectura:

- **El neto por hora de hueco baja con la duración**: las largas no rinden más por hora. Su ventaja es que **no exigen estar presente** (24 s de interacción por lanzamiento, el informe es automático) y entregan materiales y evidencias que la breve no da.
- Costes de oportunidad: con ~6,9 h entre sesiones de un jugador regular (24/3,5) [A], una Nocturna lanzada de día bloquea una sesión; lanzada por la noche, ninguna. La Gran bloquea ~3 sesiones de un hueco, y por eso su neto es ≈ 0 y su valor está en el mapa o en las evidencias.
- **Probabilidad de recompensa rara**: ninguna modalidad nueva entrega objetos raros de forma garantizada; los extraordinarios previos a Norteamérica son 0,5 % por operación (Extendida y Nocturna) y las fosilizaciones de Largo paleo son por operación (diente 6 %, cráneo 0,5 %, ámbar 3 %) [H][S].

## Cartografía (D4-06)

Se conservan 10 piezas por mapa, tope de 10 unidades, objetos clave, prioridad del siguiente mapa, piezas extraordinarias avanzadas (0,2 % extra) y la referencia de probabilidad dirigida experimental (35 %). **No se multiplican tiradas por duración**; cada modalidad define su beneficio:

"""+Tb(['Modalidad','Tiradas cartográficas','Piezas esperadas','Máximo por operación','Nota'],[(c['modalidad'],c['tiradas'],c['esperado'],c['maximo'],c['nota']) for c in cart])+f"""
Reglas:

1. Se acreditan `min(piezas obtenidas, 10 − poseídas)`; con el mapa completo no se tira y la recompensa de material se conserva (AT-33/34).
2. **Presupuesto diario móvil** (24 h) de tiradas dirigidas: Breve+Intermedia {CART_PRESUPUESTO_DIA['breve+intermedia']}, Extendida {CART_PRESUPUESTO_DIA['extendida']}, Gran {CART_PRESUPUESTO_DIA['gran']}. Impide que la breve repetida domine (con 8 breves al día el esperado sería 2,8; con presupuesto 1,4) [A].
3. Ninguna operación entrega más de 3 piezas: una Gran jamás completa un mapa (necesita ≥4 operaciones). Máximo diario con presupuesto: 4+4+3 tiradas × 0,35 = {round((4+4+3)*0.35,2)} piezas; un mapa completo tarda ≥{dias_mapa(round((4+4+3)*0.35,2))} días en el caso extremo [A].
4. Jugador regular típico (1 Extendida regional al día + breves hasta presupuesto): ≈ {round((4+2)*0.35,2)} piezas/día → ~{dias_mapa(round((4+2)*0.35,2))} días por mapa [A][S].

## Reliquias y legendarios

Se mantienen las mecánicas aprobadas: los relictos se encuentran en Campo; **ninguna tabla nueva contiene relictos, indicios ni legendarios**, y la nocturna no los entrega como botín (AT-38). No hay legendarios garantizados. La probabilidad extraordinaria sin pista y las pistas de hexágono, bioma y horario no cambian.

## Fósiles extraordinarios previos a Norteamérica (decisión 10)

Con Extendida o Nocturna (disponibles antes de Norteamérica), cada operación liquidada hace **una** tirada independiente del 0,5 %: éxito = cráneo o ámbar (50/50), que **salta el filtro diferenciado de E.5** y aparece destacado en el informe. Esperado: con ~25 operaciones en 30 días, ≈ {round(1-(1-0.005)**25,3)*100:.1f} % de ver una [A]. Coherente con la rareza: no es garantizado ni acumulable [H][S].

## Conocimiento

Las modalidades devuelven poco conocimiento (15–120 por operación). Se prefieren **evidencias** (huellas, flores) y estudios especializados (doc 10). Coordinación con E.5B: ver doc 16.
""")

# ---------------------------------------------------------------- 10 especializaciones
esp=[('Botánica','Estudio local · Flora','Sí','Flores prensadas; herbario de campo sigue siendo de la breve'),
 ('Zoología','Estudio local · Fauna; Nocturna · Censo','Sí','Huellas; tabla animal'),
 ('Cartografía','Estudio local · Levantamiento; Extendida · Regional; Gran · Cartográfico','Sí','Piezas con presupuesto y topes'),
 ('Geología','Extendida · Geológica','Sí','Guijarros, lentes; no sustituye a la prospección geológica'),
 ('Comercio','Extendida · Abastecimiento','Sí','Materiales de la Caravana sin premio fijo'),
 ('Paleontología','Largo · Superficie','Sí, desde Norteamérica','Fragmentos y rarezas por operación; Excavaciones sigue sin existir antes de Norteamérica'),
 ('Oceanografía','Largo · Oceánica','Sí','Tabla propia de la modalidad'),
 ('Exploración regional','Extendida · Regional','Fusionada con Cartografía','Mismo objetivo; se evita un décimo objetivo'),
 ('Estudios de conducta','Nocturna · Conducta','Sí','Evidencias de comportamiento (huellas, tinta)')]
W('10-especializaciones.md', "# 10 · Especializaciones\n\n"+CAB+"\n"+Tb(['Especialidad','Dónde existe','Adoptada','Observación'],esp)+"""
## Reglas de coherencia

1. La especialización se elige **al programar** (objetivo) y fija la tabla; no se cambia en curso.
2. Cada especialidad existe donde la instalación y el continente la sostienen. Paleontología queda tras Norteamérica; ninguna modalidad introduce excavaciones antes de Norteamérica.
3. Una modalidad ofrece 2–3 objetivos como máximo (la Breve conserva sus modos vigentes). Total: 12 objetivos en cuatro modalidades [A].

## Estudios especializados y especies publicadas (decisiones 8–9)

**Problema [C/E]**: E.5 comprueba que el conocimiento automático crece más rápido que el gasto útil (mediana en el día 60: 6,67 M; las investigaciones funcionales y las instalaciones son el 2,1 %). Para que las especies publicadas conserven utilidad sin inflar conocimiento:

1. **Rendimientos decrecientes por especie** [H][S]: conocimiento automático de una especie `k = k₀ / (1 + c / C)`, con `c` avistamientos automáticos desde el último estudio y `C = 100`, coherente con el tope de 100 por especie y hora.
2. **Estudio especializado** en el Taller: consume 2 evidencias de la especialización de la especie (huellas para fauna, flores para flora) más libras, **repone `c` a 0** (1 por especie y 24 h) y otorga un beneficio no monetario (ficha de Museo). No concede conocimiento adicional.
3. Las evidencias proceden de Estudio local, Nocturna y Gran científico: son la **utilidad tardía** de las especies ya publicadas.

Coordinación con E.5B: C y el tope de estudios por especie son los parámetros que Codex debe calibrar; este documento no los fija como definitivos.
""")
print('A OK')
