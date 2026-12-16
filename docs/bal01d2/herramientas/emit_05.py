# -*- coding: utf-8 -*-
import json, os
RAIZ=os.environ.get('BAL01_RAIZ','.'); OUT=os.path.join(RAIZ,'docs/bal01d2')
S=json.load(open(os.path.join(OUT,'resumen-catalogo-revisado.json'),encoding='utf8'))
ORDEN=['Islas Británicas','Europa','Asia','África','Norteamérica','Sudamérica','Oceanía','Polos','Océanos','Océanos profundos','Fosas abisales']
fmt=lambda n:f'{int(round(n)):,}'.replace(',','.')
# neto por minuto de ranura de expedición en cada etapa (premio − coste) / duración, de la tabla `expeditions` [C]
NETO={'Islas Británicas':60/3,'Europa':60/3,'Asia':(1950-1600)/14,'África':(1400-950)/10,'Norteamérica':(1900-1500)/13,'Sudamérica':(2300-1900)/14,'Oceanía':(2800-2300)/15,'Polos':(3300-2800)/16,'Océanos':(3100-2600)/16,'Océanos profundos':(3100-2600)/16,'Fosas abisales':(3100-2600)/16}
# horas de ranura = coste de la etapa / (neto por hora); con una sola ranura y sin otro gasto
d='# 05 · Alternativas de costes\n\nPropuestas; no se cambian costes efectivos. [C] confirmado · [A] aritmética · [H] hipótesis · [P] decisión del propietario.\n\n'
d+='''## Parte A · Costes de la investigación

### A.1 Qué sube y por qué

BAL-01D aumentó los nodos un 82 % (57 → 104) y el coste acumulado 3,4 veces en libras (£53.455 → £183.075) y 3,5 en conocimiento (42.845 → 149.425) [A]. Los 57 nodos históricos **no cambian de coste**; todo el aumento sale de los 47 nuevos, con una media de £2.758 por nodo frente a £938 de los históricos [A]. Aumentar a la vez cantidad, coste y requisitos exige justificación; aquí se separan los tres efectos:

| Efecto | Qué cambia | Justificación |
|---|---|---|
| Cantidad | +47 nodos (hasta −12 por redundancia) | Más decisiones con menor impacto individual |
| Coste | Cada nodo nuevo cuesta de £110 a £7.200 | Crece con la etapa: debe pesar menos que el Cuaderno |
| Requisitos | Primera visita en lugar de acreditación; sin requisitos de prestigio nuevos | Evita adelantar funciones sin añadir barreras |

### A.2 Tres escalas

Regla común: los nodos **tempranos** (compra en Británicas, Europa y Asia) conservan el coste de BAL-01D en las tres escalas (£540 en Británicas, £3.560 en Europa, £5.505 en Asia); la escala solo afecta a los nodos **nuevos** desde África. Así la entrada se mantiene barata y el jugador no encuentra un muro de costes antes de la primera visita a África [H].

| Escala | Factor sobre los nodos nuevos desde África | Total (114 nodos propuestos: ver recuento) |
|---|---|---|
'''
for e,f in (('conservadora','×0,45'),('intermedia','×0,70'),('avanzada','×1,00 (= BAL-01D)')):
    d+=f"| {e.capitalize()} | {f} | {len(ORDEN) and 104} nodos · £{fmt(S['totales'][e][0])} / {fmt(S['totales'][e][1])} |\n"
d=d.replace('Total (114 nodos propuestos: ver recuento)','Total del catálogo de 104 nodos (£ / conocimiento)')
d+='''
Totales sin los 12 nodos en revisión de retirada (92 nodos): '''+' · '.join(f"{e}: £{fmt(S['sin_candidatos_a_retirar'][e][0])} / {fmt(S['sin_candidatos_a_retirar'][e][1])}" for e in ('conservadora','intermedia','avanzada'))+'''.

Las escalas no equivalen a una recomendación: son los tres puntos de partida para BAL-01E.5. El coste de investigación conviene medirlo siempre **frente al del Cuaderno** (300 monografías ≈ £498.000 a coste actual): la escala avanzada supone el 37 %; la intermedia el 29 %; la conservadora el 23 % [A].

### A.3 Coste por etapa y esfuerzo equivalente

Esfuerzo = coste de los nodos que se compran en la etapa dividido por el beneficio neto horario de una ranura de expedición de la etapa (premio − coste de la tabla de expediciones [C]), con una ranura y sin ningún otro gasto. Es una cota inferior de tiempo: ignora Cuaderno, instalaciones y materiales [A].

| Etapa de compra | Neto por hora de ranura [A] | Intermedia: £ de la etapa | Horas de ranura (interm.) | Avanzada: horas de ranura |
|---|---|---|---|---|
'''
for c in ORDEN:
    n=S['por_etapa_coste']['intermedia'][c];a=S['por_etapa_coste']['avanzada'][c];h=NETO[c]*60
    d+=f"| {c} | £{fmt(h)} | £{fmt(n[1])} | {('%.1f'%(n[1]/h)).replace('.',',')} | {('%.1f'%(a[1]/h)).replace('.',',')} |\n"
d+='''
Interpretación: incluso en la escala avanzada ninguna etapa exige más de ≈ 20 horas de una sola ranura, es decir, 5 horas con cuatro. La investigación **no** es el sumidero decisivo; lo es el Cuaderno. El riesgo de la escala avanzada no es el coste en libras sino el **conocimiento**, ver A.4.

### A.4 El conocimiento puede dejar de ser abundante

En la semilla regular de BAL-01B la semana 1 produjo 786.904 de conocimiento con diez ayudantes y 0,5 s (índice nominal 13); el 98 % del conocimiento acreditado en llamadas automáticas correspondía a horas de ausencia [C: BAL-01B.3]. La curva de automatización distribuida (doc. 09 de BAL-01D) reduce ese índice; si la producción fuera proporcional al índice (cota superior, sin cupo ni saturación) [H]:

| Etapa | Índice nominal (variante A/C del doc. 09) | Conocimiento de una semana, cota superior |
|---|---|---|
| Hoy | 13,0 | 787.000 |
| Europa | 2,8 / 2,2 | ≈ 170.000 / 135.000 |
| Asia | 5,9 / 3,9 | ≈ 357.000 / 236.000 |
| África | 12,4 / 6,2 | ≈ 750.000 / 375.000 |

Con el coste actual de 16.600 de conocimiento por monografía, un ritmo de tres monografías al día exige ≈ 50.000 al día, es decir 350.000 a la semana [A]. **Bajo la curva distribuida el conocimiento puede pasar a ser el recurso limitante en Europa y Asia** (135.000–170.000 a la semana frente a 350.000 de demanda), al revés que hoy. En consecuencia: (1) no se debe desplazar coste de libras a conocimiento (CH-18 de BAL-01D) hasta medir la producción real bajo la curva; (2) las escalas de investigación se evalúan también con una versión «conocimiento ligero» (coste en conocimiento ×0,5), indicada en el CSV como columna calculable; (3) se añade la hipótesis H-B19 para Codex.

## Parte B · Cuaderno y prestigio

### B.1 Hechos nuevos [C]

- Etapas: 10, 50, 100, 200 y 500 avistamientos **acumulados** (500 en total, no 860) [BAL-01B.3]. Las etapas IV y V exigen además evidencia (10 observaciones de alimentación o ambos sexos en especies dimórficas; un espécimen especial). Hay 59 especies dimórficas de 1.000 [C].
- Publicar paga £90 y +1 de prestigio una vez por especie.
- Hay 1.000 especies; rareza: Común 384, Poco común 274, Raro 268, Muy rara 74. 63 especies figuran en más de un continente; el continente de primera aparición reparte 122 (Europa), 167 (Asia), 195 (África), 138 (Norteamérica), 147 (Sudamérica), 101 (Oceanía), 18 (Polos) y 112 (Océanos) [C].
- Fuentes de prestigio confirmadas por Codex: monografía +1; hito de récord +2 (una vez por entrada); conducta +1 (una vez por entrada); Atlas general +1 (20 monografías y 500 de conocimiento **por operación**); primer registro de récord 0 [C]. Los hitos de récord y las conductas no se observaron en las pruebas.

### B.2 No existe «un continente de origen»

Con 63 especies en más de un continente (6,3 %), un coste «por continente» es ambiguo. Se descarta como regla principal. Se propone la **rareza** como dificultad científica, que sí es única por especie.

### B.3 Alternativas (por especie; coste actual £1.660 y 16.600 de conocimiento)

| Alternativa | Regla | 5 primeras monografías (£) | 4.ª frente a 3.ª | Total de 300 (£) |
|---|---|---|---|---|
| Actual | Uniforme | 8.300 | ×1 | 498.000 |
| BAL-01D | Las 3 primeras al 25 %; Europa ×0,5 | 2.905 | ×2 en Europa (415 → 830); ×4 en otros continentes (415 → 1.660) | ≈ 494.000 con el reparto supuesto |
| **U · Uniforme** | Todas las especies £ ×0,7 (conocimiento sin cambio) | 5.810 | ×1 | 348.600 |
| **R · Por rareza** | Común ×0,65; Poco común ×0,95; Raro ×1,30; Muy rara ×1,95 (media del catálogo 1,00) | Con comunes: 5.395 | ×1 | 498.000 si se publica en proporción del catálogo |
| **G · Rampa** | Factor = mín(1; 0,25 + 0,075 × (n − 1)) para la monografía n | 3.320 | +16 % (0,475 → 0,55) | ≈ 491.000 (la rampa solo afecta a las 10 primeras) |
| **UR · Uniforme y rareza** | £ ×0,8 y factores de rareza | Con comunes: 4.316 | ×1 | 398.400 |

Notas: (1) la rampa G elimina el salto brusco de la 4.ª monografía de BAL-01D (de 415 a 1.660) sustituyéndolo por incrementos de 0,075 (≈ £125 por monografía) hasta la 11.ª. (2) U y UR reducen el coste total del Cuaderno: no es un recorte de recompensas, pero sí un cambio de economía y **se evalúa con la hipótesis del conocimiento escaso** (A.4). (3) R preserva el total y da una decisión de selección al jugador (publicar primero las comunes), a costa de incentivar ese orden; la media 1,00 se verifica con la rareza real [A]. (4) Cualquier alternativa debe comprobar que el rango 2 (prestigio 5 o 4) y la primera entrada a Asia (10) no se desplazan más de lo previsto en el doc. 11.

### B.4 Prestigio: solo hitos únicos

Principio nuevo: **las fuentes añadidas premian hitos que ocurren una vez**, no acciones repetibles. «Atlas general» es repetible por operación [C]: debe tratarse como pendiente de verificación (H-B03) y, si lo es, limitarse a una vez por conjunto de 20 monografías o por continente [P].

| Hito único | Cantidad | Prestigio propuesto | Máximo |
|---|---|---|---|
| Relicto hallado | 20 [C] | +2 | 40 |
| Legendario hallado | 30 [C] | +1 | 30 |
| Montaje paleontológico completo | 30 [C] | +1 | 30 |
| Colección completada | 32 [C] | +1 | 32 |
| Mapa de continente ensamblado | 6 [C] | +2 | 12 |
| Primera visita a un continente (Asia a Océanos) | 7 | +2 | 14 |
| **Total propuesto, sin legendarios** | | | **128** |
| Fuentes ya existentes (hitos de récord y conductas) | 25 hitos × 2; conductas ×1 | | ≥ 50 [C] |
| Monografías | 300 (rango 20) | +1 | 300 |

300 + 50 + 128 = 478 sin legendarios, 508 con ellos [A]: el rango 20 (500) pide casi **todos** los hitos únicos o más monografías. Es una cuestión de diseño [P]: ajustar el prestigio del rango 20, ajustar los valores de los hitos o aceptar que el máximo exija la mayoría del contenido.

### B.5 Evitar el salto de la cuarta monografía

La alternativa G (rampa) y las alternativas por rareza (R, UR) lo evitan. La opción «3 primeras al 25 %» de BAL-01D se mantiene solo como variante conservadora y marcada con este defecto.
'''
open(os.path.join(OUT,'05-alternativas-costes.md'),'w',encoding='utf8').write(d)
print('ok')
