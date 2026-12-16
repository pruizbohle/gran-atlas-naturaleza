# -*- coding: utf-8 -*-
"""Emite los documentos 04 (catálogo revisado) y 05 (alternativas de costes) de BAL-01D.2 desde el CSV revisado."""
import csv, json, os
RAIZ = os.environ.get('BAL01_RAIZ', '.')
OUT = os.path.join(RAIZ, 'docs/bal01d2')
rows = list(csv.DictReader(open(os.path.join(OUT, 'catalogo-investigaciones-revisado.csv'), encoding='utf-8-sig')))
S = json.load(open(os.path.join(OUT, 'resumen-catalogo-revisado.json'), encoding='utf8'))
ORDEN = ['Islas Británicas', 'Europa', 'Asia', 'África', 'Norteamérica', 'Sudamérica', 'Oceanía', 'Polos', 'Océanos', 'Océanos profundos', 'Fosas abisales']
fmt = lambda n: f'{int(n):,}'.replace(',', '.')
def tabla(head, filas):
    s = '| ' + ' | '.join(head) + ' |\n|' + '|'.join(['---'] * len(head)) + '|\n'
    for f in filas: s += '| ' + ' | '.join(str(x).replace('|', '/') for x in f) + ' |\n'
    return s
cl = {'C': 'Conserva', 'R': 'Reubica', 'P': 'Puerta de mecánica existente', 'Q': 'Mejora sobre mecánica existente', 'N': 'Función nueva'}

# ---------- Documento 04 ----------
d = '''# 04 · Catálogo de investigaciones revisado

Auditoría del catálogo de 104 nodos de BAL-01D contra el motor (`inventario-motor.json` de Codex, `www/js/app.js`, `mec02-camp.js`, `mec03-collect.js`) y reglas del modelo de primera visita ([03](03-modelo-primera-visita.md)). Se **preserva** el catálogo; cada nodo recibe una revisión. **No se impone un número exacto de nodos.** Todo es propuesta; no se implementa nada. Datos: `catalogo-investigaciones-revisado.csv`, `auditoria-catalogo.json`, `herramientas/`.

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [H] hipótesis · [P] decisión del propietario.

## 1. Qué se auditó y qué se encontró

| Aspecto | Resultado |
|---|---|
| Identificadores históricos | Los 57 ids originales están en el catálogo, sin cambios de id y sin choques con los 47 nuevos [C] |
| Costes históricos | Ningún coste histórico se modificó; el aumento total (£53.455 → £183.075) procede íntegramente de los 47 nodos nuevos (£129.620 y 106.580 de conocimiento) [A] |
| Dependencias | 27 nodos reubicados se habían atado a la **acreditación** del continente (p. ej. `metodo_4` ← `africa_1`). Eso contradice el modelo de primera visita y permitiría usar funciones africanas tras acreditar África desde Asia. Se sustituye por el requisito «primera visita efectiva» |
| Etapa de compra | Las diez acreditaciones de la cadena se **compran en el continente anterior** (preparación). BAL-01D las rotulaba con el continente que acreditan. Con la corrección, Europa tiene 20 nodos y Fosas abisales 2 |
| Mecánicas existentes | De los 47 nuevos, 19 son «puertas» de mecánicas que el motor ya tiene y 1 es una mejora sobre una existente; solo 27 son funciones que exigen desarrollo |
| Redundancias | 11 nodos duplican algo que ya existe y 1 contradice el diseño de relictos vigente; son candidatos a retirar |
| Grafo | Sin ciclos y sin dependencias de una etapa posterior [A]; la comprobación se repite en `build_revisado.py` |

## 2. Las tres palancas de desbloqueo

El catálogo mezclaba puertas de distinto tipo. El motor ofrece tres [C]:

1. **Nodos de investigación** (p. ej. `astillero`, que habilita Astillero y Caravana).
2. **Niveles de instalación**, que fijan modalidades y capacidad. Los 25 niveles exigen prestigio de 0 a 20 y rango de 5 a 10; la modalidad «ampliada», la excavación «profunda» y la «especial» están todas abiertas antes del prestigio 53 de África [C].
3. **Primer viaje efectivo** a una región del continente (`regionsVisited`), que el motor ya registra [C]; es la palanca que usa el modelo de primera visita.

Una puerta de investigación sobre una mecánica que ya se controla con niveles de instalación no añade decisiones, solo un paso. Por eso 19 nodos nuevos se marcan «P». La alternativa preferente (D-24) es **mover los umbrales de nivel de instalación a hitos continentales** y conservar los nodos solo donde añaden una elección.

## 3. Recuento

'''
d += tabla(['Revisión', 'Nodos'], [(k, v) for k, v in S['revision'].items()]) + '\n'
d += f'''Sin los 12 nodos en revisión de retirada quedan **{S['nodos_sin_candidatos']}**. El árbol final depende de las decisiones D-17 y D-24 y de la variante de intervalos de automatización:

| Variante de intervalos ([P] D-02) | Nodos de método | Cambio de recuento |
|---|---|---|
| A · Conservadora: 3 / 2 / 1 / 0,5 s (los cuatro actuales, reubicados) | 4 | Ninguno |
| B · Compacta: 3 / 2,5 / 1,5 / 1 / 0,5 s | 5 (+`metodo_5` nuevo, 0,5 s en Norteamérica) | +1 |
| C · Intermedia: 3 / 2,5 / 1,5 / 1 / 0,75 / 0,5 s | 6 (+`metodo_5` 0,75 s en Norteamérica y +`metodo_6` 0,5 s en Sudamérica) | +2 |

Los valores 2,5 y 1,5 s modifican la magnitud de dos nodos históricos (`metodo_2` y `metodo_3`); las partidas existentes los conservan por derecho adquirido. El nodo adicional **no** estaba en el catálogo de BAL-01D (que usaba la variante A) y la variante intermedia del doc. 09 de BAL-01D lo omitía: el catálogo con la variante C tiene **106 nodos** (104 − 0 + 2), con la B **105**, y con todas las retiradas aceptadas y la variante C, **{S['nodos_sin_candidatos'] + 2}**. No se fija un número como objetivo.

## 4. Preparación del continente siguiente y alcanzabilidad

La ausencia de ciclos no garantiza alcanzabilidad económica y material. Para cada transición se comprueba qué hay que comprar y fabricar antes de la primera visita. Costes de investigación de la cadena [A]; materiales del Cuadrante según mercado (latón £200, lente £160, pergamino £45) [C].

| Transición | Cadena de investigación | £ / K de la cadena | Objetos y fragmentos | Prestigio de entrada [C] |
|---|---|---|---|---|
| Europa → Asia | `capacitacion_1`, `astillero`, `rutas_1`, `rutas_2`, `asia_1` | £1.515 / 1.205 | 10 fragmentos y mapa de Asia | 10 |
| Asia → África | + `africa_1` | £2.715 / 2.105 | 10 fragmentos de África y Brújula de latón | 53 |
| África → Nuevo Mundo | + `nuevo_mundo_1` (y `n_nav_af`, £1.300) | £4.915 / 3.905 (+£1.300) | Cuadrante (≈ £965 y 2 fragmentos genéricos) | 116 para el reconocimiento del Atlántico |
| Nuevo Mundo → Norteamérica | + `norteamerica_1` | £7.715 / 6.305 | 8 partes del Atlántico | 125 |
| Norteamérica → Sudamérica | + `sudamerica_1` | £11.115 / 9.305 | Mapa de Sudamérica | 182 |
| Sudamérica → Oceanía | + `oceania_1` | £14.915 / 12.705 | Mapa de Oceanía | 233 |
| Oceanía → Polos | + `polos_1` | £19.415 / 16.705 | Mapa polar y Abrigo polar | 282 |
| Polos → Océanos | + `mares_superficiales_1` (exige las cinco preparaciones acreditadas; reutiliza el Cuadrante [C]) | £24.615 / 21.305 | Cuadrante ya fabricado; el Mapamundi se pide para el reconocimiento del Índico [C] | 332 |
| Océanos → profundos | + `exploracion_profunda_1` | £30.615 / 26.505 | Equipo de sondeo | 429 |
| profundos → Fosas | + `exploracion_abisal_1` | £37.415 / 32.305 | Equipo de sondeo | 475 |

**Lectura [A].** Lo único obligatorio es la cadena (acumulada); los nodos nuevos son opcionales respecto del acceso, de modo que el catálogo ampliado no bloquea la progresión por coste. El riesgo real está en el **prestigio**: la cadena de Asia cuesta £1.515, pero llegar a 10 de prestigio exige 10 monografías o sus equivalentes (≈ £16.600 a coste actual, o menos con las alternativas del doc. 05). Por eso el cuello de botella de las primeras transiciones no es la investigación, sino el Cuaderno. La prueba de Codex confirma que la política con objetivos llega a Asia hacia el día 19, en una semilla [C].

Comprobaciones materiales: los ingredientes de cada objeto clave proceden de fuentes de etapas anteriores (cabotaje, Proveedores del taller, caravanas, botín). El único objeto sin fuente comprobada de una etapa previa es el Equipo de sondeo (latón ×4, madera ×4, pergamino ×3, morral reforzado): sus materiales están en las rutas de Caravana de 12 y 24 h (prestigio 53 y 125) y en el mercado [C].

## 5. Coste por etapa de compra y escalas

'''
for esc in ('conservadora', 'intermedia', 'avanzada'):
    pass
fil = []
for c in ORDEN:
    fil.append((c,) + tuple(f"{S['por_etapa_coste'][e][c][0]} · £{fmt(S['por_etapa_coste'][e][c][1])} / {fmt(S['por_etapa_coste'][e][c][2])}" for e in ('conservadora', 'intermedia', 'avanzada')))
fil.append(('**Total**',) + tuple(f"**{len(rows)} · £{fmt(S['totales'][e][0])} / {fmt(S['totales'][e][1])}**" for e in ('conservadora', 'intermedia', 'avanzada')))
d += tabla(['Etapa de compra', 'Conservadora (nodos · £ / K)', 'Intermedia', 'Avanzada (= BAL-01D)'], fil)
d += '''
Definición de las escalas y análisis de alternativas: [05](05-alternativas-costes.md).

## 6. Catálogo por nodo

Columnas: etapa de compra · visita requerida · clase funcional · revisión · dependencias revisadas · coste £ / K en la escala intermedia. El detalle completo (14 campos de BAL-01D más las columnas nuevas y las tres escalas) está en el CSV.

'''
for c in ORDEN:
    sub = [r for r in rows if r['etapa_compra'] == c]
    d += f'### {c} ({len(sub)})\n\n'
    d += tabla(['Id', 'Nodo', 'Visita', 'Clase', 'Revisión', 'Dependencias revisadas', 'Coste (interm.)', 'Correspondencia con el motor / motivo'],
               [(r['id'], r['nombre'], r['visita_requerida'], r['clase'], r['revision'], r['dependencias_revisadas'] or '—',
                 f"£{fmt(r['libras_intermedia'])} / {fmt(r['conocimiento_intermedia'])}", (r['motivo'] + ('. ' if r['motivo'] else '') + r['correspondencia_motor'])[:170]) for r in sub]) + '\n'
d += '''## 7. Nodos que reubican y nodos que desarrollan una función nueva

| Clase | Nodos | Qué implica |
|---|---|---|
| C · Conserva | 29 | Sin cambios |
| R · Reubica | 28 | Función existente; cambia la etapa (y la dependencia, de acreditación a visita). Sin desarrollo de motor |
| P · Puerta de mecánica existente | 19 | Solo mueve una disponibilidad; 11 son candidatos a retirar por duplicar niveles o desbloqueos |
| Q · Mejora sobre existente | 1 | Parámetro |
| N · Función nueva | 27 | Exige motor: topes por etapa (ayudantes, cupo), fuente dirigida y su modificador, receta con requisito de investigación (Cuadrante), efectos y recetas de Torso, dificultad de montajes, modificadores marinos |

Los 27 nodos «N» son el verdadero coste de desarrollo de BAL-01E.4 en adelante y se agrupan en seis funciones: **tope por etapa**, **fuente dirigida y hallazgo extraordinario**, **requisito de investigación en receta**, **efectos de Torso**, **dificultad por montaje** y **modificadores marinos**.
'''
open(os.path.join(OUT, '04-catalogo-investigaciones-revisado.md'), 'w', encoding='utf8').write(d)
print('04 ok', len(d))
