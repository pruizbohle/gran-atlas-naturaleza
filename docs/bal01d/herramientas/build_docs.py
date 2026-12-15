# -*- coding: utf-8 -*-
"""Genera los documentos 19, 20, 22, 23 y el Excel consolidado a partir de cambios.py y del catálogo."""
import csv, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from cambios import C, PAQUETES, ORDEN

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DEC = [
 ('D-01','Modelo híbrido y tabla de etapas (doc. 03)','Adoptar el modelo híbrido con las once etapas de referencia, o ajustar la distribución','CH-01…CH-06','Alta'),
 ('D-02','Variante de intervalos de búsqueda automática','Conservadora (3/2/1/0,5 s), intermedia (3/2,5/1,5/1/0,75/0,5) o ambiciosa','CH-25','Alta'),
 ('D-03','Cupo por especie y hora en etapas tempranas (40/60/80/100)','Puede percibirse como recorte; se puede rechazar sin afectar al resto','CH-24','Alta'),
 ('D-04','Cuadrante transatlántico ligado a África','Aprobar compuerta `n_nav_af`; qué hacer con partidas que ya lo tienen (derecho adquirido)','CH-08','Alta'),
 ('D-05','Partes por mapa y tasas de la fuente dirigida','10→8 o 6; 25/35/50 %','CH-07, CH-11','Alta'),
 ('D-06','Contador antibloqueo cartográfico','Aprobar o no un contador (no es mapa garantizado)','CH-10','Media'),
 ('D-07','Definición de «continente de origen» de una especie','Primer continente donde aparece, otra regla o coste uniforme','CH-17','Media'),
 ('D-08','Desplazar libras a conocimiento en las etapas 4–5','Cambia costes efectivos','CH-18','Media'),
 ('D-09','Nuevas fuentes de prestigio','Relicto, legendario, montaje, colección, mapa; cada una por separado','CH-20','Alta'),
 ('D-10','Beneficios y requisitos de los rangos 13–20','Algunos requisitos (relictos, montajes) pueden no existir en el motor','CH-21','Media'),
 ('D-11','Capacidades adicionales por etapa (expediciones, excavaciones, prospecciones, Museo)','Qué se concede en qué etapa','CH-06','Media'),
 ('D-12','Ausencia máxima: 8 h o 10–12 h','El enunciado pide evaluar; no hay recomendación','CH-30','Baja'),
 ('D-13','Probabilidad de cráneo en yacimientos europeos y medidor acumulable','Cambia probabilidades; el medidor puede exigir motor','CH-31, CH-32','Media'),
 ('D-14','Efectos y recetas de las prendas de Torso; ninguna prenda requisito de progresión','Magnitudes indicativas','CH-34, CH-35','Media'),
 ('D-15','Protección contra mala suerte en relictos y legendarios','Para legendarios la recomendación es no aplicarla sin aprobación expresa','CH-36','Media'),
 ('D-16','Duplicados de coleccionables y bonificación por colección','Conversión en libras/materiales, intercambio','CH-38, CH-39','Baja'),
 ('D-17','Tamaño del árbol de investigación','57 reorganizados, ~104 (propuesto) o ~150','CH-13, CH-14','Alta'),
 ('D-18','Coste total del catálogo','×0,75, ×1 o ×1,2','CH-15, CH-27','Media'),
 ('D-19','Frontera entre comercio básico y Caravana','Qué rutas quedan en el comercio básico','CH-02','Media'),
 ('D-20','Objetivos de la curva global','5–6 meses y 12–18 meses son referencias provisionales','—','Alta'),
 ('D-21','Política de derechos adquiridos','Conservar todo lo adquirido; si hay conversión de excedentes (partes de mapa, prendas)','Todos','Alta'),
 ('D-22','Intercambio de fragmentos de mapa en la Caravana','Aprobar o no el intercambio y su tope','CH-12','Baja'),
]

HIP = [
 ('H-B01','Número de tiradas de botín por expedición y probabilidad total de obtener un mapa por viaje','Recuentos de tiradas por ruta y modalidad; tasa de fragmento por expedición','Regular, 30 semillas, 14 días','CH-07, CH-11','Alta'),
 ('H-B02','Política del simulador que persiga Cuaderno (identificación y monografías)','Monografías al día 7, 14, 30 con política «equilibrada» corregida','Regular y casual, 30 semillas','CH-16…CH-18','Alta'),
 ('H-B03','«Compilar Atlas» es repetible en la función; verificar si la interfaz lo limita','Prestigio por compilación, límite en UI','Código y 1 partida','CH-20','Alta'),
 ('H-B04','Total de especies del catálogo y distribución por continente de origen','Tabla especie → primer continente','Datos','CH-17, doc. 18','Alta'),
 ('H-B05','Distribución actual de relictos y legendarios por continente','Tabla por continente y región','Datos','CH-36, CH-37','Media'),
 ('H-B06','Tratamiento actual de duplicados de coleccionables','Código','Código','CH-38','Media'),
 ('H-B07','Ingresos en libras por día y por fuente en cada perfil','£/día por subvención, expedición, comercio, Museo, monografía','Regular, casual, intensivo; 30 semillas; 30 días','CH-26, CH-27','Alta'),
 ('H-B08','Comportamiento a 30, 90 y 180 días (hoy solo 7)','Entradas a continente, prestigio, rango','3 perfiles; 30 semillas; 180 días','doc. 18','Alta'),
 ('H-B09','Fracción manual de avistamientos y utilidad del Campo bajo la curva distribuida','% manual y conocimiento manual','3 perfiles','CH-23…CH-25','Media'),
 ('H-B10','Ocupación real de ranuras (denominador sin cupo bloqueado)','Horas ocupadas/horas disponibles','3 perfiles','CH-28…CH-30','Media'),
 ('H-B11','Alcance efectivo de la investigación en Europa (47 sin acreditación)','Investigaciones completadas antes de entrar a Asia','Regular, 30 semillas','CH-13, CH-14','Media'),
 ('H-B12','Existencia de tipos de requisito de rango «relictos hallados» y «montajes completos»','Código','Código','CH-21','Media'),
 ('H-B13','Efecto del cupo horario por especie sobre el avistamiento total','Avistamientos con cupo 40/60/80/100 y 100','3 perfiles','CH-24','Media'),
 ('H-B14','Efecto de 8 h frente a 10–12 h de ausencia','Avistamientos, ocupación de ranuras','Intensivo, 30 semillas','CH-30','Baja'),
 ('H-B15','Excavaciones por montaje con las alternativas de cráneo y medidor','Excavaciones por montaje, percentil 95','Regular, 30 semillas','CH-31, CH-32','Media'),
 ('H-B16','Efecto de las prendas de Torso sobre el reparto de uso','Reparto de prenda equipada por perfil','3 perfiles','CH-34','Baja'),
 ('H-B17','Días hasta el mapa siguiente con las tasas dirigidas intermedias y la protección','Días y expediciones por transición','3 perfiles','CH-07…CH-11','Alta'),
 ('H-B18','Hallazgos extraordinarios de mapa por cada 100 expediciones','Fragmentos avanzados','Regular','CH-09','Media'),
]

def t(rows, head):
    out = ['| ' + ' | '.join(head) + ' |', '|' + '|'.join(['---'] * len(head)) + '|']
    for r in rows:
        out.append('| ' + ' | '.join(str(x).replace('|', '/') for x in r) + ' |')
    return '\n'.join(out)

def write(name, text):
    open(os.path.join(BASE, name), 'w', encoding='utf-8').write(text)

def doc19():
    s = '''# 19 · Matriz de valores actuales y propuestos

Cada fila es un cambio individual (`CH-xx`) que el propietario puede aprobar, rechazar o modificar. Valores actuales: [C] código o tablas de Codex. Propuestos: hipótesis [H] para BAL-01E. «Evidencia»: [C] confirmado, [A] aritmética, [E] simulación preliminar, [H] hipótesis, [S] pendiente de simulación, [P] decisión del propietario. **Nada se implementa.**

'''
    s += t([(c['id'], c['pk'], c['nombre'], c['actual'], c['propuesto'], c['evid'], c['rev']) for c in C],
           ['Id', 'Paquete', 'Parámetro', 'Valor actual', 'Valor propuesto', 'Evidencia', 'Reversibilidad'])
    s += '''

## Migración y derechos adquiridos

Principio: **nada de lo ya adquirido se retira ni se cobra de nuevo**. Detalle propuesto [H][P]:

| Elemento | Qué ocurre en una partida existente |
|---|---|
| Investigaciones ya completadas | Se conservan; las reubicadas cuentan como completadas |
| Nuevas investigaciones del catálogo | Aparecen disponibles según su continente; sin retroactivos |
| Mapas ya ensamblados y partes acumuladas | Se conservan; las partes por encima del nuevo requisito se convierten en piezas de Museo |
| Cuadrante ya fabricado | Se conserva; `nuevo_mundo_1` sigue completado |
| Costes del Cuaderno | Lo ya pagado no se devuelve; las monografías futuras usan el coste nuevo |
| Rangos ya alcanzados | Se conservan aunque cambien requisitos |
| Prestigio acumulado | Se conserva; las fuentes nuevas solo suman hacia adelante |
| Ayudantes ya contratados | Se conservan aunque superen el tope de la etapa |
| Cupo por especie y hora | Solo se aplica en partidas nuevas [P] |
| Actividades en curso | Terminan con sus reglas actuales |
| Prendas del Torso | Sin efecto previo, por lo que no hay migración |

Los valores de la tabla son todos hipótesis; si una fila se rechaza, el resto permanece coherente salvo las dependencias indicadas en el documento 20.
'''
    write('19-valores-actuales-propuestos.md', s)

def doc20():
    s = '''# 20 · Configuraciones conceptuales para BAL-01E

Diez paquetes y un orden de experimentación que aísla el efecto de cada uno. **Ninguna configuración se ejecuta ni se implementa en esta fase.** Para cada cambio: valor actual, valor propuesto, tres alternativas, justificación, efecto esperado, dependencias, indicador, riesgo, prioridad, reversibilidad y estado de la evidencia.

## Orden de experimentación

'''
    s += t(ORDEN, ['Paso', 'Contenido', 'Qué se mide', 'Depende de'])
    s += '''

Reglas de diseño del experimento:

1. Cada paso compara contra la línea base actual con **las mismas semillas**; los cambios de un paquete no se mezclan con los de otro hasta E10.
2. Mínimo recomendado: **30 semillas por perfil y configuración** (casual, regular, intensivo); una sola semilla no se utiliza para conclusiones estadísticas.
3. Horizonte mínimo: 30 días para E1 a E3 y 90–180 días para E4 en adelante.
4. Cada configuración fija el cambio (`CH-xx`), la variante (conservadora / intermedia / ambiciosa) y el perfil.
5. Nombre sugerido: `BAL01E-<paso>-<CH>-<variante>-<perfil>`.

'''
    for pk, nom in PAQUETES.items():
        s += f'## {pk} · {nom}\n\n'
        for c in [x for x in C if x['pk'] == pk]:
            s += f'''### {c['id']} · {c['nombre']}

| Campo | Contenido |
|---|---|
| Valor actual | {c['actual']} |
| Valor propuesto | {c['propuesto']} |
| Alternativa conservadora | {c['cons']} |
| Alternativa intermedia | {c['inter']} |
| Alternativa ambiciosa | {c['amb']} |
| Justificación | {c['just']} |
| Efecto esperado | {c['efecto']} |
| Dependencias | {c['dep']} |
| Indicador | {c['ind']} |
| Riesgo | {c['riesgo']} |
| Prioridad | {c['prio']} |
| Reversibilidad | {c['rev']} |
| Estado de la evidencia | {c['evid']} |

'''
    write('20-configuraciones-bal01e.md', s)

def doc22():
    s = '''# 22 · Registro de decisiones pendientes del propietario

Todas son decisiones que **solo el propietario puede tomar**. La columna «Decisión» queda en blanco. Cada fila se puede aprobar de forma independiente; las dependencias entre cambios están en el documento 20.

'''
    s += t([d + ('',) for d in DEC], ['Id', 'Tema', 'Qué se decide', 'Cambios afectados', 'Prioridad', 'Decisión'])
    write('22-decisiones-propietario.md', s + '\n')

def doc23():
    s = '''# 23 · Registro de hipótesis que requieren nuevos resultados de Codex

Se piden **nuevos resultados** (datos, código o simulaciones) para resolver cada hipótesis. Ninguna se resuelve en esta fase. Mínimo recomendado para simulaciones: 30 semillas por perfil.

'''
    s += t(HIP, ['Id', 'Hipótesis', 'Qué medir', 'Configuración', 'Cambios afectados', 'Prioridad'])
    write('23-hipotesis-codex.md', s + '\n')

def excel():
    from openpyxl import Workbook
    from openpyxl.styles import Font, PatternFill, Alignment
    wb = Workbook()
    def sheet(name, head, rows, first=False):
        ws = wb.active if first else wb.create_sheet()
        ws.title = name
        ws.append(head)
        for r in rows: ws.append(list(r))
        for c in ws[1]:
            c.font = Font(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor='2F4F4F')
            c.alignment = Alignment(wrap_text=True, vertical='top')
        for i, h in enumerate(head, 1):
            m = max([len(str(h))] + [len(str(r[i-1])) for r in rows if i-1 < len(r)])
            ws.column_dimensions[ws.cell(1, i).column_letter].width = min(max(12, m * 0.9), 60)
        for row in ws.iter_rows(min_row=2):
            for c in row: c.alignment = Alignment(wrap_text=True, vertical='top')
        ws.freeze_panes = 'A2'
    cat = list(csv.reader(open(os.path.join(BASE, 'catalogo-investigaciones.csv'), encoding='utf-8-sig')))
    sheet('Catalogo', cat[0], cat[1:], first=True)
    sheet('Cambios', ['id','paquete','nombre','actual','propuesto','conservadora','intermedia','ambiciosa','justificacion','efecto','dependencias','indicador','riesgo','prioridad','reversibilidad','evidencia','decision_propietario'],
          [(c['id'],c['pk'],c['nombre'],c['actual'],c['propuesto'],c['cons'],c['inter'],c['amb'],c['just'],c['efecto'],c['dep'],c['ind'],c['riesgo'],c['prio'],c['rev'],c['evid'],'') for c in C])
    sheet('Paquetes', ['paquete','nombre','cambios'], [(k,v,', '.join(c['id'] for c in C if c['pk']==k)) for k,v in PAQUETES.items()])
    sheet('Experimentos', ['paso','contenido','que_se_mide','depende_de'], ORDEN)
    sheet('Decisiones', ['id','tema','que_se_decide','cambios','prioridad','decision'], [d+('',) for d in DEC])
    sheet('Hipotesis_Codex', ['id','hipotesis','que_medir','configuracion','cambios','prioridad'], HIP)
    wb.save(os.path.join(BASE, 'bal01d-consolidado.xlsx'))

if __name__ == '__main__':
    doc19(); doc20(); doc22(); doc23(); excel()
    ids = [c['id'] for c in C]
    assert len(ids) == len(set(ids))
    for c in C:
        assert c['pk'] in PAQUETES
    print(len(C), 'cambios;', len(DEC), 'decisiones;', len(HIP), 'hipótesis')
