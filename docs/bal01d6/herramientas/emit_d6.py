# -*- coding: utf-8 -*-
"""Documentos de BAL-01D.6."""
import os, sys, csv
sys.path.insert(0, os.path.dirname(__file__))
from d6_extra import *
CSVD = os.path.join(OUT, '23-csv')
def W(n, t): open(os.path.join(OUT, n), 'w', encoding='utf-8').write(t.strip() + '\n')
def Tb(head, rows):
    s = '| ' + ' | '.join(head) + ' |\n|' + '|'.join('---' for _ in head) + '|\n'
    for r in rows: s += '| ' + ' | '.join(str(x).replace('|', '/').replace('\n', ' ') for x in r) + ' |\n'
    return s
LEY = "Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario."
CAB = "> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.\n\n" + LEY + "\n\n"
def q(d): return ', '.join('%s ×%s' % (NOM_BASE.get(k, MOTOR.get(k, {}).get('name', k)), v) for k, v in d.items()) or '—'
CAT = catalogo(); NM = {r['id']: r['nombre'] for r in CAT}
H12 = [r for r in CAT if r['origen'].startswith('histórico') and r['id'] != 'polar_coat']
# 01 ------------------------------------------------------------------------------------------------
W('01-informe-ejecutivo.md', "# 01 · Informe ejecutivo\n\n" + CAB + """
Base: último commit propio `f77a29f4` (D.5) y la referencia E.6 de Codex `9bc4eb61` (leída sin tocar su rama).

## Resultado

1. **Equipo real**: 12 objetos equipables [C] (cuatro por ranura: Cabeza, Instrumento, Colgante y, en Torso, ninguno funcional). Los 12 llevan placa vectorial. Ningún objeto tiene durabilidad.
2. **Las cuatro prendas de torso ya existen como marcadores** («Efectos pendientes de BAL-01», `inventory-ux01f.js:73–76`), con ilustración propia pero **sin receta ni efecto**: no se pueden fabricar. D.3 ya había especificado cuatro efectos lineales y E.5B los sustituyó experimentalmente por bonos a objetos existentes.
3. **Propuesta**: conservar los cuatro identificadores y las ilustraciones y darles **funciones diferenciadas, no lineales**:

| Id | Nombre | Función | Efecto principal [H] | Etapa |
|---|---|---|---|---|
| `naturalist_vest` | Chaleco de campo | Naturalista de campo | +1 pp hallazgo ambiental manual y +2 pp alimentación manual | Europa |
| `exploration_jacket` | Chaqueta de expedición | Explorador | −10 % del coste en libras de las cuatro modalidades prolongadas | Asia |
| `advanced_expedition_coat` | Casaca de investigador | Investigador | +10 pp en la tirada de evidencia de modalidades científicas | África |
| `waterproof_coat` | Abrigo de explorador | Paleontólogo / entornos exigentes | −10 % duración de excavaciones y prospecciones; +2 pp huella y +1 pp garra | Norteamérica |

4. **El Abrigo de expedición polar** sigue siendo objeto clave (no equipable, no ocupa Torso, exigido por `polos_1`).
5. **Seguridad**: ningún bono de equipo toca el cráneo, el diente, el ámbar, las probabilidades previas a Norteamérica, la cola, las ranuras simultáneas ni los avistamientos automáticos. En el peor caso paleontológico el cráneo sigue en ≈ 1 de cada 14 excavaciones (por la orientación de D.5, no por el equipo).
6. **Topes comunes**: descuentos ≤ 30 %, duración ≤ 30 %, huella ≤ 0,85, garra ≤ 0,35. Las instantáneas se toman al reservar o programar.
7. **Cosmética reservada** separada de lo funcional; no se implementa tienda, precios ni coronas.

## Hallazgos de la auditoría [C]

- Dominantes en su ranura: **Catalejo** (+0,24 manual) y **Sombrero académico** (+0,20 conocimiento).
- Débiles: Brújula de latón (+4 % redondeado), Morral (+3 pp), Gorro (+6 pp), Capucha (+5 %), Amuleto de ámbar (+5 % subvención).
- Funcionalmente duplicados: Prismáticos/Catalejo, Sombrero de campo/Académico, Gorro/Morral (ambos suman probabilidad de botín).
- Declarados pero no consultados por E.6: gorro emplumado y morral reforzado [E: AT-44].
- Objetos clave cuyo equipamiento no es obligatorio pero cuya fabricación sí: Brújula (África), Catalejo (Sudamérica), Sombrero académico (Oceanía), Abrigo polar (Polos).
- Cuatro objetos consumen otros equipables al fabricarse (Sombrero académico, Medallón, Abrigo polar, Catalejo): coste de oportunidad real.

## Decisiones D6 tomadas

D6-01 a D6-10 (doc 27). Pendientes del propietario: intercambio de etapas del abrigo y la casaca (P1), variante sin piel de la casaca (P2).
""")
# 02 ------------------------------------------------------------------------------------------------
W('02-auditoria-equipamiento.md', "# 02 · Auditoría del equipamiento histórico\n\n" + CAB + """
Método: volcado de `ITEMS` y `RECIPES` mediante el arnés de pruebas (`herramientas/volcado_equipo.cjs`, datos en `datos-motor/objetos.json`) y lectura de las funciones de efecto. **Distinguimos**: *histórico* (motor), *propuesto* (D.3 y este informe) e *implementado en experimentación* (E.5B/E.6).

## Los 12 equipables históricos [C]

""" + Tb(['Id', 'Nombre', 'Ranura', 'Ilustración', 'Receta', 'Bono declarado', 'Efecto real y función', 'Estado', 'Contexto', 'Acumulación'],
 [(r['id'], r['nombre'], r['ranura_nombre'], 'Placa vectorial', q(r['receta']), r['bono_declarado'], r['efecto_motor'] + ' (' + r['funcion'] + ')', r['diagnostico'], r['contexto'], r['acumulacion']) for r in H12]) + """
## Objetos clave y marcadores

""" + Tb(['Id', 'Naturaleza', 'Comentario'], [('polar_coat', 'Objeto clave [C]', 'Receta: ' + q(MOTOR['polar_coat']['recipe']) + '. No ocupa ranura; se exige para `polos_1`. Consume Capucha y Morral al fabricarse.'), ('naturalist_vest, exploration_jacket, waterproof_coat, advanced_expedition_coat', 'Marcadores del Torso [C]', 'Ilustración existente; bono «Efectos pendientes de BAL-01»; sin receta: no obtenibles.')]) + """
## Diagnóstico

| Pregunta | Respuesta |
|---|---|
| Duplicados de función | Prismáticos/Catalejo (manual), Sombrero de campo/Académico (conocimiento), Gorro/Morral (botín), Capucha/Amuleto (automático) |
| Demasiado débiles | Brújula (+0–2 K), Morral (+3 pp), Capucha (+5 %), Amuleto de ámbar (+5 %) |
| Dominantes | Catalejo, Sombrero académico |
| Declarados y no aplicados | Cuatro prendas (sin efecto); gorro y morral en las recompensas de E.6 [E] |
| Posible interacción con E.5B | Amuleto de ámbar frente a los tramos S2 de subvención: verificar [E] |
| Recetas incongruentes | `scholar_hat` consume `field_hat` y `feather_cap`; `museum_medallion` consume `amulet`; `polar_coat` consume capucha y morral: se fabrica a costa de objetos equipables |
| Ilustraciones ausentes | Ninguna en los 12 y en el Abrigo polar; las cuatro prendas usan imágenes raster (`img/equipo-ux01f/*.webp`, ≈ 270–280 px) sin variante 64/128 |

## Sustituciones experimentales de E.5B [E]

""" + Tb(['Nodo', 'D.3 (diseño aprobado)', 'E.5B (experimento)'], [(PRENDAS[k]['nodo'], D3[k], E5B[PRENDAS[k]['nodo']]) for k in PRENDAS]) + """
E.5B probó bonos a objetos existentes porque «las cuatro prendas propuestas no existen». Este informe las vuelve a diseñar como objetos con función propia y propone que el nodo vuelva a **habilitar la receta**.
""")
# 03 ------------------------------------------------------------------------------------------------
W('03-matriz-ranuras.md', "# 03 · Matriz de ranuras\n\n" + CAB + """
Se preserva la decisión UX-01F de cuatro ranuras alrededor del naturalista. Las categorías exactas son las de `slots` en `inventory-ux01f.js:72` [C]: `hat` Cabeza, `torso` Torso, `instrument` Instrumento y `necklace` Colgante. **No se renombra ni se añade ninguna ranura.**

""" + Tb(['Ranura (id)', 'Nombre', 'Hoy [C]', 'Propuesta [H]', 'Especializaciones'], [
 ('hat', 'Cabeza', 'Sombrero de campo, Gorro emplumado, Capucha impermeable, Sombrero académico', 'Sin cambio', 'D1 conocimiento, D2 botín, D4 estudio'),
 ('torso', 'Torso', 'Ninguno funcional (4 marcadores)', 'Cuatro prendas: Chaleco, Chaqueta, Casaca, Abrigo', 'D1, D2, D3, D4'),
 ('instrument', 'Instrumento', 'Prismáticos, Catalejo, Brújula, Morral', 'Sin cambio', 'D1 observación, D2 logística'),
 ('necklace', 'Colgante', 'Amuleto, Amuleto de ámbar, Collar de conchas, Medallón', 'Sin cambio', 'D1 automático, D2 libras, D4 subvención, D5 Museo')]) + """
## Reglas conservadas

- **Una pieza por ranura**; equipar la que ya está equipada la quita (`equipItem`, `app.js:4982`) [C].
- Una pieza cuya cantidad llega a 0 se desequipa sola (`app.js:4972`, `7803`) [C].
- El equipo no usado se consulta **al pulsar su ranura** (`slotDialog`/`pieceDialog`) [C]; la ficha compara con la pieza activa solo con texto.
- **Bolsa y Equipo** siguen siendo secciones diferenciadas (`inventory-ux01f.js`, función `equipment`) [C].
- **Sin durabilidad, desgaste ni reparación** (no existen hoy; no se proponen).

## Carga por especialización [A]

""" + Tb(['Especialización', 'Cabeza', 'Torso', 'Instrumento', 'Colgante'], [
 ('D1 Naturalista de campo', 'Sombrero académico', 'Chaleco de campo', 'Catalejo', 'Amuleto'),
 ('D2 Explorador', 'Gorro emplumado', 'Chaqueta de expedición', 'Morral / Brújula', 'Collar de conchas'),
 ('D3 Paleontólogo', 'Sombrero académico', 'Abrigo de explorador', 'Catalejo (sin efecto en excavaciones)', 'Medallón'),
 ('D4 Investigador', 'Sombrero académico', 'Casaca de investigador', 'Brújula', 'Amuleto de ámbar'),
 ('D5 Coleccionista', 'Sombrero académico', 'Chaleco de campo', 'Catalejo', 'Medallón')]) + """
El Sombrero académico es la mejor opción de Cabeza para casi todos los perfiles (dominante). Es un resultado esperado, no un fallo; se recomienda no tocarlo.
""")
# 04 ------------------------------------------------------------------------------------------------
W('04-catalogo-consolidado.md', "# 04 · Catálogo consolidado\n\n" + CAB + "17 registros: 12 equipables históricos, 4 prendas propuestas y el Abrigo polar (objeto clave). Datos completos en `23-csv/catalogo.csv`.\n\n" + Tb(['Id', 'Nombre', 'Origen', 'Ranura', 'Espec.', 'Rareza', 'Receta', 'Efecto'], [(r['id'], r['nombre'], r['origen'], r['ranura_nombre'], r['especializacion'], r['rareza_propuesta'], q(r['receta']), r['efecto_motor']) for r in CAT]) + "\n**Rareza** [H]: según la tirada limitante de botín: < 100 Común, < 200 Poco común, ≥ 200 Rara; con ámbar fósil, Muy rara (solo el Medallón). Los objetos históricos no tienen rareza en el motor.\n")
# 05 ------------------------------------------------------------------------------------------------
fich = ''
for k, p in PRENDAS.items():
    ef_ = [e for e in EFECTOS if e['pieza'] == k]
    fich += f"\n## {p['nombre']} (`{k}`)\n\n- **Función**: {p['esp']} · **Etapa**: {p['etapa']} · **Nodo**: `{p['nodo']}` ({p['nodo_nombre']}, {p['coste']})\n- **Efecto**: " + '; '.join(e['efecto'] + ' (' + e['id'] + ')' for e in ef_) + f"\n- **Frente a D.3**: {D3[k]}; **frente a E.5B**: {E5B[p['nodo']]}\n- **Receta**: {q(p['rec'])} · **Rareza** {p['rareza']}\n- **Ilustración**: {p['art']}; coherencia: {p['coh']}\n"
W('05-cuatro-prendas-torso.md', "# 05 · Cuatro prendas de torso\n\n" + CAB + """
Exactamente cuatro prendas funcionales, con identidad visual, función y receta propias. **No son cuatro versiones crecientes de lo mismo**: cada una actúa sobre una actividad distinta y ninguna sustituye a las demás.

Nombres de la propuesta frente a los del motor:

""" + Tb(['Id (se conserva)', 'Nombre de motor', 'Nombre propuesto'], [(k, p['nombre_motor'], p['nombre']) for k, p in PRENDAS.items()]) + fich + """
## Por qué no son lineales

""" + Tb(['Prenda', 'Actividad', 'Tipo de efecto', 'Efecto sobre'], [('Chaleco', 'Búsqueda manual', 'Probabilidad (pp)', 'Hallazgos y registros'), ('Chaqueta', 'Modalidades de 3 h o más', 'Descuento', 'Libras'), ('Casaca', 'Estudios y grandes expediciones científicas', 'Probabilidad (pp)', 'Evidencias'), ('Abrigo', 'Excavaciones y prospecciones', 'Reducción de duración y pp', 'Tiempo, huellas y garras')]) + """
## Reglas

- **Abrigo de expedición polar**: se conserva como objeto clave, fuera de las cuatro prendas y de la ranura.
- **Ninguna prenda es obligatoria** para completar el juego ni exclusiva de pago: no se añaden a `CONTINENT_RULES3300`.
- Cada una se fabrica en el Taller; el nodo habilita la receta (`recipeLevel` 1).
- Intercambio de etapas **[P pendiente]**: n_equip_3 abre la **Casaca** (África) y n_equip_4 el **Abrigo** (Norteamérica); en D.3 era al revés. Razón: el abrigo actúa en excavaciones, que abren con Norteamérica.
""")
# 06 ------------------------------------------------------------------------------------------------
W('06-especializaciones-funcionales.md', "# 06 · Especializaciones funcionales\n\n" + CAB + "Clasificación del equipo según estilos de juego. Las magnitudes son las del motor [C] o de este informe [H].\n\n" + Tb(['Especialización', 'Piezas históricas', 'Prenda', 'Beneficios posibles', 'No se hace'], [
 ('D1 Naturalista de campo', 'Prismáticos, Catalejo, Capucha, Amuleto', 'Chaleco de campo', 'Observación manual, hallazgos ambientales, registros de alimentación', 'Multiplicar avistamientos automáticos'),
 ('D2 Explorador', 'Brújula, Morral, Gorro, Collar de conchas', 'Chaqueta de expedición', 'Coste de modalidades prolongadas, botín clásico, premio en libras', 'Aumentar cola o ranuras simultáneas'),
 ('D3 Paleontólogo', '— (ninguno hoy)', 'Abrigo de explorador', 'Duración de excavaciones, huellas y garras', 'Cráneos, ámbar, diente, catálogo'),
 ('D4 Investigador', 'Sombrero de campo, Sombrero académico, Amuleto de ámbar', 'Casaca de investigador', 'Evidencias de estudios y grandes expediciones', 'Alterar la corrección de K de E.5B y E.6'),
 ('D5 Coleccionista y conservador', 'Medallón de ámbar', '— (Chaleco aporta hallazgos ambientales)', 'Ingreso del Museo, familias de coleccionables', 'Garantizar coleccionables excepcionales')]) + """
## Observaciones

- **D3** no tiene equipo histórico: toda su oferta es la prenda. Se evita añadir piezas paleontológicas a otras ranuras (no se amplía el catálogo).
- **D5** solo tiene el Medallón: se deja así; ampliar queda para una etapa futura.
- **D4** preserva las correcciones de conocimiento de E.5B y E.6: la Casaca no toca K ni los pesos de K automático.
""")
# 07 ------------------------------------------------------------------------------------------------
rows7 = [(e['id'], NM[e['pieza']], e['efecto'], f"{e['magnitud']:+}", e['unidad'], e['accion'], e['excl'], e['momento'], e['acum'], e['tope'], e['red'], e['dep']) for e in EFECTOS]
W('07-bonificaciones.md', "# 07 · Bonificaciones actuales y propuestas\n\n" + CAB + """
## Actuales [C]

""" + Tb(['Pieza', 'Magnitud', 'Tipo', 'Acción', 'Función'], [(r['nombre'], r['efecto_motor'].split(':', 1)[-1].strip(), {'binoculars': 'relativo (suma al multiplicador)', 'field_telescope': 'relativo', 'brass_compass': 'relativo redondeado', 'sturdy_pack': 'pp', 'field_hat': 'relativo', 'feather_cap': 'pp', 'rain_hood': 'relativo', 'amulet': 'relativo', 'amber_charm': 'relativo', 'shell_necklace': 'relativo', 'scholar_hat': 'relativo', 'museum_medallion': 'relativo aditivo'}[r['id']], r['aplicacion'], r['funcion']) for r in H12]) + """
## Propuestas por pieza [H]

""" + Tb(['Id', 'Pieza', 'Efecto', 'Magnitud', 'Unidad', 'Acción', 'Exclusiones', 'Momento', 'Acumulación', 'Tope', 'Redondeo', 'Dependencias'], rows7) + """
## Distinciones

Cada efecto declara su tipo: **porcentaje relativo** (EF-07), **puntos porcentuales** (EF-01, 02, 05, 06), **descuento** (EF-03), **reducción de duración** (EF-04). No hay cantidades fijas nuevas ni probabilidad adicional de hallazgo extraordinario. Los efectos de hallazgos son pp sobre una probabilidad existente, no tiradas nuevas.

## Correcciones sobre el equipo histórico [H]

- **Gorro y morral**: documentar que sus +6 y +3 pp valen solo para el botín de expediciones clásicas (D6-07). Cambiarlo es una decisión de E.8.
- **Sin buffs** a los objetos débiles: el objetivo es la especialización, no la escalada.
""")
# 08 ------------------------------------------------------------------------------------------------
W('08-matriz-acumulaciones.md', "# 08 · Matriz de acumulaciones\n\n" + CAB + """
## Reglas

1. **Tres grupos** de modificadores: *equipo*, *investigación* y *artefactos*. Dentro de cada grupo los bonos del mismo parámetro se **suman**; entre grupos se combinan por **producto** como máximo. Nunca se suman porcentajes de ámbitos distintos (p. ej. K de búsquedas y libras de viajes).
2. **Una prenda por Torso**; las otras tres ranuras aportan efectos de ámbitos propios.
3. **Topes comunes** [H], solo donde el riesgo es real:

""" + Tb(['Parámetro', 'Límite', 'Origen'], [(b, c, d) for a, b, c, d in LIMITES]) + """
## Acumulaciones

""" + Tb(['Parámetro', 'Fuentes de equipo', 'Fuentes de investigación y artefactos', 'Regla'], [
 ('Probabilidad de encuentro manual', 'Prismáticos o Catalejo (no suman)', 'Mejora Prismáticos 1 y 2 (+0,12 cada una)', 'Suma dentro de 1 + …; tope 0,96 [C]'),
 ('Encuentro automático', 'Capucha +0,05, Amuleto +0,08', 'Ayudantes (+0,03 cada uno, tope 0,45), Adiestramiento (+0,08)', 'Suma; tope 0,96 [C]; **la prenda no toca**'),
 ('Conocimiento', 'Sombrero de campo o académico (no suman)', 'Diario (+0,25/nivel), relictos', 'Suma [C]; la Casaca no lo toca'),
 ('Coste en libras de modalidades', 'Chaqueta −10 % (≥ 3 h)', 'n_exp_oc −20 % (Nocturna, Largo, Gran); n_logistica_1 −10 % (rutas clásicas europeas)', 'Suma; tope −30 %: Nocturna/Largo/Gran quedan exactamente en −30 %'),
 ('Duración de excavaciones y prospecciones', 'Abrigo −10 %', 'n_prosp_2 −15 % (prospecciones geológica y especializada); globo celeste −10 % (solo expediciones)', 'Suma; tope −30 %; mínimo 30 s'),
 ('Huella y garra', 'Abrigo +2 pp huella, +1 pp garra', 'preparacion_fosiles_1 +10/+5 pp; orientación ×1,8 o ×2', 'pp antes de la orientación; tope 0,85 / 0,35'),
 ('Cráneo', '**Ninguno**', 'Tiradas de viaje (paleontologia_2 y _3), orientación craneal ×2', 'Equipo no participa; ≤ 0,08'),
 ('Evidencia', 'Casaca +10 pp', 'Variante L3 de E.6 (60 %)', 'Suma en pp; tope 80 %'),
 ('Ingreso del Museo', 'Medallón +10 %', 'Economía del Museo, conjuntos fósiles, curaduría (20 pts), D.5 (+10 % máx.)', 'Aditivo dentro del multiplicador del Museo [C]')]) + """
## Cargas óptimas y combinaciones dominantes [A]

""" + Tb(['Actividad', 'Mejor carga', 'Observación'], [
 ('Búsqueda manual', 'Catalejo + Sombrero académico + Chaleco', 'Combinación natural; no es dominante sobre otras actividades'),
 ('Búsqueda automática', 'Amuleto + Capucha', 'Torso sin efecto: no se multiplica lo automático'),
 ('Expediciones breves', 'Gorro + Morral + Collar de conchas', 'Torso indiferente'),
 ('Modalidades prolongadas', 'Chaqueta + Collar de conchas', 'La Chaqueta ahorra 10 % de £500–2.000'),
 ('Estudios científicos', 'Casaca + Sombrero académico', 'Solo la Casaca afecta a evidencias'),
 ('Excavaciones', 'Abrigo (+ Medallón fuera de la actividad)', 'Indiferentes los demás'),
 ('Museo', 'Medallón', 'Ranura Colgante')]) + """
Ninguna carga mejora **todas** las actividades a la vez, porque el Torso es único y cada prenda actúa en una actividad distinta. El único objeto que domina su ranura es el Sombrero académico, por diseño histórico.
""")
# 09 ------------------------------------------------------------------------------------------------
W('09-matriz-actividades.md', "# 09 · Matriz de actividades afectadas\n\n" + CAB + """
E.6 incorpora seis modalidades de expedición [E]. No todas las prendas afectan a todas las actividades; las celdas vacías no se ven afectadas. «Búsqueda manual» y «automática» no son actividades temporizadas y se tratan en el doc 8.

""" + Tb(['Pieza'] + ACT, [[NM[p]] + [APL.get(p, {}).get(a, '') for a in ACT] for p in PIEZAS]) + """
Notas: **Taller** y **Caravana** no reciben ningún efecto de equipo (el Taller es el destino de las recetas; la Caravana tiene sus propias investigaciones). Los efectos de búsqueda manual y automática (Prismáticos, Catalejo, Sombreros, Capucha, Amuleto, Chaleco) y del Museo (Medallón) no pertenecen a actividades temporizadas y por eso aparecen vacíos.

## Cambio de equipo durante una actividad [H]

Recomendación del propietario, adoptada: **los descuentos se fijan al reservar**; **los beneficios de resultado se capturan en una instantánea al iniciar o programar**; cambiar equipo no modifica un coste comprometido ni permite repetir una tirada.

""" + Tb(['Situación', 'Qué ocurre', 'Función afectada'], [
 ('Actividad en curso', 'Conserva el coste, la duración y la instantánea; cambiar equipo no tiene efecto', 'Reserva y liquidación'),
 ('Actividad programada (en cola)', 'La instantánea se toma al **programar**; las nuevas usan el equipo actual', 'Programación de E.4'),
 ('Terminada, informe sin procesar', 'El informe usa la instantánea del inicio; el equipo actual no interviene', 'Informe de expedición'),
 ('Jugador desconectado', 'La liquidación usa la instantánea; no hay cambios retroactivos', 'Cálculo fuera de línea')]) + """
**Instantánea** = `{pieza, efectos, valores}` guardada en el registro de la actividad. Evita cambios de equipo de último segundo con bonificaciones retroactivas.
""")
# 10 ------------------------------------------------------------------------------------------------
W('10-interaccion-investigaciones.md', "# 10 · Interacción con investigaciones\n\n" + CAB + Tb(['Investigación (id)', 'Efecto [C/E]', 'Pieza que toca el mismo parámetro', 'Resolución'], [
 ('prismaticos_1/2', 'Probabilidad manual 50 → 56 → 62 % (sin equipo)', 'Prismáticos / Catalejo', 'Suman en el mismo multiplicador; tope 0,96'),
 ('journal (mejora)', 'K +0,25 por nivel', 'Sombreros', 'Suman [C]'),
 ('n_metodo_1', '−15 % del coste en libras del Cuaderno (etapas II y III)', '—', 'Sin solape'),
 ('n_logistica_1', '−10 % libras de rutas europeas clásicas; desbloquea Campaña extendida', 'Chaqueta (−10 % en modalidades)', 'Ámbitos distintos: rutas clásicas frente a modalidades'),
 ('n_exp_oc', '−20 % libras de Nocturna, Largo y Gran', 'Chaqueta', 'Suman −30 %: tope'),
 ('n_caravana_1', '−10 % libras de rutas comerciales de 4 y 8 h', 'Ninguna', 'La Chaqueta **no** afecta a Caravana'),
 ('n_prosp_2', '−15 % duración de prospecciones geológica y especializada', 'Abrigo (−10 %)', 'Suman −25 %; tope 30 %'),
 ('excavaciones_1', '2 yacimientos y +1 fragmento garantizado', 'Abrigo', 'Sin solape'),
 ('preparacion_fosiles_1', '+10 pp huella, +5 pp garra', 'Abrigo (+2/+1)', 'Suman antes de la orientación; tope 0,85 / 0,35'),
 ('paleontologia_1–3', 'Tiradas extra de viaje (cráneo 1,2–2,5 %)', 'Ninguna (equipo no toca cráneo)', 'Sin solape'),
 ('n_montaje_na', '−15 % fragmentos por reconstrucción', 'Ninguna', 'Sin solape'),
 ('n_taller_1', 'Ahorra 1 unidad del ingrediente común si la receta tiene 3 o más ingredientes comunes distintos', 'Las cuatro prendas (4–6 ingredientes)', 'Se aplica a la fabricación: reduce el coste real en una unidad'),
 ('n_equip_1…4', 'D.3: habilita recetas; E.5B: bonos a objetos', 'Las prendas', 'Se restaura la semántica de D.3 (doc 17)'),
 ('Conducta (E.5B)', 'Alimentación manual 12 → 15 %', 'Chaleco (+2 pp)', 'Suman a 17 %; tope 20 %')]) + """
**Correcciones de conocimiento de E.5B y E.6**: ninguna pieza propuesta modifica K ni los pesos de K automático. El Sombrero y la Casaca quedan en ámbitos separados.
""")
# 11 ------------------------------------------------------------------------------------------------
W('11-interaccion-artefactos.md', "# 11 · Interacción con artefactos\n\n" + CAB + """
Los **artefactos** son los objetos científicos de `mec06-workshop.js` (20 ids): se instalan en el Museo, el Taller o el Campamento y casi todos solo aportan atracción [C]. Solo dos tienen beneficio funcional:

""" + Tb(['Artefacto', 'Ubicación', 'Beneficio [C]', 'Interacción con el equipo'], [
 ('globo_celeste', 'Campamento (función D)', 'Duración de expedición −10 % (límite −10 %)', 'Las prendas **no** reducen la duración de expediciones; la suma con el Abrigo solo existiría en una actividad común que no hay'),
 ('estereoscopio_espejos', 'Taller (B)', 'Fotografía: probabilidad +15 %', 'Ninguna prenda toca fotografía'),
 ('Resto (18)', 'Museo/Taller/Campamento', 'Atracción de 0,01 a 0,05; sin beneficio funcional', 'Ninguna'),
]) + """
- **Intermedios reutilizados**: Engranaje, Espejo y Carta estelar son materiales de artefacto fabricables en el Taller [C] y son ingredientes de las prendas; no se amplía el catálogo y se les da un destino.
- **Competencia**: las prendas consumen latón y lentes que también piden los artefactos, pero en cantidades de 1 a 2 unidades.
- **Tope**: duración y coste ≤ 30 % cuentan investigación y equipo; los artefactos mantienen su propio límite (grupo separado).
""")
# 12 ------------------------------------------------------------------------------------------------
pal = paleo()
W('12-compatibilidad-paleontologica.md', "# 12 · Compatibilidad paleontológica\n\n" + CAB + """
Referencia: D.5. Codex desarrolla los niveles I–V en E.7 y **las propuestas de D.5 no están definitivamente aprobadas** [P]: los efectos paleontológicos (EF-04, EF-05) son separables y se pueden desactivar sin tocar el resto.

## Qué hace y qué no hace el equipo

""" + Tb(['Objetivo', 'Equipo', 'Decisión'], [
 ('Fragmentos', 'Ninguno', 'Abundantes; ya los cubren las investigaciones'),
 ('Dientes', 'Ninguno', 'Limitante junto con el cráneo; fuera del equipo'),
 ('Garras', 'Abrigo +1 pp', 'Pequeño; tope 0,35'),
 ('Huellas', 'Abrigo +2 pp', 'Pequeño; tope 0,85'),
 ('Excavaciones orientadas', 'Sin efecto propio', 'La orientación es de D.5; el equipo no la altera'),
 ('Preparación de componentes', 'Ninguno', 'No se tocan recetas ni catálogo paleontológico'),
 ('Reconstrucciones', 'Ninguno', 'Niveles I–V pertenecen a D.5/E.7'),
 ('Duración de excavaciones', 'Abrigo −10 %', 'Reducción de duración; no de probabilidad')]) + """
## Interacciones [A]

Probabilidad = (tasa del yacimiento + puntos porcentuales de investigación y equipo) × orientación, con los topes comunes. **El cráneo no recibe bono de equipo.**

""" + Tb(['Yacimiento', 'Combinación', 'Huella', 'Garra', 'Cráneo', 'Excavaciones por cráneo'], [(r['yacimiento'], r['combinacion'], r['huella'], r['garra'], r['craneo'], r['excavaciones_por_craneo']) for r in pal]) + """
- En el peor caso (Prospección craneal) el cráneo sigue en ≈ 1 de cada 14 excavaciones en Columbia Británica: **no está garantizado**. El equipo no lo cambia.
- El tope de huella 0,85 y el de garra 0,35 absorben la suma de orientación, investigación y prenda: el Abrigo aporta poco en las combinaciones extremas y no crea una opción dominante.
- Las probabilidades de hallazgos tempranos previos a Norteamérica **no se alteran**: el Abrigo se obtiene en Norteamérica.
- **Descuentos existentes**: la duración del Abrigo suma con `n_prosp_2` (prospecciones) dentro del tope 30 %.

## Alternativas según E.7

""" + Tb(['Si E.7…', 'Entonces'], [
 ('Confirma las orientaciones de D.5', 'Mantener EF-04 y EF-05 tal cual'),
 ('Cambia las orientaciones', 'Mantener EF-04 (duración) y recalibrar EF-05'),
 ('Descarta las orientaciones', 'Mantener solo EF-04; EF-05 pasa a ser +1 pp de huella como máximo'),
 ('Muestra exceso de huellas o garras', 'Retirar EF-05 y conservar la reducción de duración')]) + """
## Competencia por cráneos

Las prendas **no consumen** cráneos, dientes, garras ni piedras de ranura clave (las cuatro recetas usan solo materiales de botín, el Engranaje, el Espejo y la Carta estelar). Con un único material fósil (fragmentos) el Abrigo usa 6, frente a 1.650 del nivel I de las 30 reconstrucciones.
""")
# 13 ------------------------------------------------------------------------------------------------
W('13-recetas-historicas.md', "# 13 · Recetas históricas\n\n" + CAB + "Recetas equipables [C] (`RECIPES`). «Tiradas limitantes» = tiradas de botín esperadas para reunir el ingrediente más escaso con la tabla de base (probabilidad 0,35 × peso/52) [A]. Las rutas añaden pesos propios; el valor es un orden de magnitud.\n\n" + Tb(['Id', 'Nombre', 'Receta', 'Expandida', 'Tiradas limitantes', 'Material limitante', 'Consume equipo', 'Clave'], [(r['id'], r['nombre'], q(r['receta']), q(r['expandido']), r['tiradas_limitantes'], NOM_BASE.get(r['material_limitante'], r['material_limitante']), ', '.join(NM.get(x, x) for x in r['consume_equipo']) or '—', r['objeto_clave'] or '—') for r in CAT if r['origen'].startswith('histórico')]) + """
## Disponibilidad real de los ingredientes [C]

""" + Tb(['Ingrediente', 'Fuente', 'Probabilidad por tirada'], [(NOM_BASE[k], FUENTE[k], f'{prob_loot(k)*100:.2f} %' if k in LOOT else 'por avistamiento / excepcional') for k in FUENTE]))
# 14 ------------------------------------------------------------------------------------------------
W('14-recetas-nuevas.md', "# 14 · Recetas nuevas\n\n" + CAB + """
Cuatro recetas con ingredientes ya existentes [C] y sin ampliar el catálogo general. Rangos de dificultad dentro del histórico (85–149 tiradas limitantes frente a 42–149 en los equipables históricos). Cantidades **propuestas**; Codex las ajusta con la economía.

""" + Tb(['Prenda', 'Etapa', 'Receta', 'Expandida', 'Tiradas limitantes', 'Material limitante', 'Rareza'], [(p['nombre'], p['etapa'], q(p['rec']), q(expandir(p['rec'])), round(limitante(expandir(p['rec']))[0]), NOM_BASE[limitante(expandir(p['rec']))[1]], p['rareza']) for p in PRENDAS.values()]) + """
## Comprobaciones

- **Sin ingredientes inaccesibles al desbloquearse**: todos salen de la tabla de botín universal (cualquier etapa); el Engranaje, el Espejo y la Carta estelar se fabrican en el Taller.
- **Sin dependencia circular**: ningún ingrediente exige tener equipo; no se consumen equipables (a diferencia del Sombrero académico, el Medallón y el Abrigo polar).
- **Sin competir por cráneos** ni por otros materiales fósiles raros.
- **Destino de las expediciones largas**: Estudio local, Extendida, Nocturna, Largo y Gran devuelven pergamino, tinta, lentes y latón (`modalidades.json`): son los ingredientes de la Casaca y el Abrigo.
- **Coste no trivial**: 85–149 tiradas limitantes equivalen a entre 14 expediciones de 6 tiradas y 11 de 14. Los 6 fragmentos fósiles del Abrigo salen de una excavación (5,45 de media) y no cuentan como tiradas de botín.
- **n_taller_1** ahorra 1 unidad común en recetas de 3 o más ingredientes comunes distintos: las cuatro cumplen.
""")
# 15 ------------------------------------------------------------------------------------------------
W('15-costes-expandidos.md', "# 15 · Costes expandidos\n\n" + CAB + Tb(['Pieza', 'Pergamino', 'Flor', 'Piedra', 'Pluma garza', 'Madera', 'Huellas', 'Latón', 'Lente', 'Tinta', 'Fragmento fósil', 'Tiradas totales'], [(r['nombre'], *[r['expandido'].get(k, '') for k in ['parchment_scrap', 'pressed_flower', 'river_pebble', 'heron_feather', 'carved_wood', 'animal_trace', 'brass_shard', 'polished_lens', 'old_ink', 'fossil_fragment']], round(total_tiradas(r['expandido']))) for r in CAT if r['id'] in PRENDAS]) + """
La suma total de tiradas es orientativa. **Costes de oportunidad** relevantes de los objetos históricos:

""" + Tb(['Pieza', 'Gasta', 'Qué pierde el jugador'], [('Sombrero académico', 'Sombrero de campo y Gorro emplumado', 'Botín +6 pp'), ('Medallón', 'Amuleto', 'Automático +8 %'), ('Abrigo polar', 'Capucha y Morral', 'Automático +5 %, botín +3 pp'), ('Catalejo', 'Prismáticos', 'Nada (el catalejo los sustituye)'), ('Las cuatro prendas', '—', 'Ningún equipable consumido')]) + """
Los costes en libras y conocimiento de las prendas están en los nodos `n_equip_1…4`: £345/260, £390/290, £435/325 y £1.040/780 [E, catálogo de E.5B/D.3].
""")
# 16 ------------------------------------------------------------------------------------------------
W('16-progresion-territorial.md', "# 16 · Progresión territorial\n\n" + CAB + Tb(['Etapa', 'Objeto clave', 'Prenda disponible', 'Modalidad', 'Observaciones'], [
 ('Europa', '—', 'Chaleco de campo (n_equip_1)', 'Estudio local (d4_campanas)', 'Los 12 equipables básicos fabricables sin investigación [C]'),
 ('Asia', '—', 'Chaqueta de expedición (n_equip_2)', 'Campaña extendida (n_logistica_1)', 'La Chaqueta llega con la primera modalidad que descuenta'),
 ('África', 'Brújula de latón', 'Casaca de investigador (n_equip_3)', 'Expedición nocturna (n_turnos_1)', 'La Casaca llega con los estudios científicos'),
 ('Norteamérica', 'Cuadrante transatlántico', 'Abrigo de explorador (n_equip_4)', 'Travesía de largo recorrido (d4_largo); Excavaciones', 'El Abrigo llega con las excavaciones'),
 ('Sudamérica', 'Catalejo de precisión', '—', 'Gran expedición (d4_gran)', 'El descuento de la Chaqueta ya es máximo'),
 ('Oceanía', 'Sombrero académico', '—', 'n_exp_oc (−20 %)', 'Con la Chaqueta suma −30 % (tope)'),
 ('Polos', 'Abrigo polar', '—', '—', 'Las cuatro prendas no sustituyen al Abrigo polar')]) + """
Las prendas **no** se añaden a los objetos exigidos para abrir un continente (`CONTINENT_RULES3300`) [C]: no hay equipamiento obligatorio nuevo. Impacto previsto en la progresión: nulo; se mide en E.8 [S].
""")
# 17 ------------------------------------------------------------------------------------------------
W('17-compatibilidad-migracion.md', "# 17 · Compatibilidad y migración\n\n" + CAB + Tb(['Caso', 'Estado actual', 'Tratamiento'], MIGRACION) + """
Las prendas **no son obtenibles hoy** (marcadores sin receta), de modo que ninguna partida real las tiene: no hay riesgo de pérdida. No se modifica ninguna partida.
""")
# 18 ------------------------------------------------------------------------------------------------
def ficha_ui(k):
    p = PRENDAS[k]; e = [x for x in EFECTOS if x['pieza'] == k][0]
    return f"""```
┌────────────────────────────────────────┐
│ [ilustración]  {p['nombre']:<24}│
│ Torso · {p['esp']} · {p['rareza']:<12}[Equipar]    │
│ Efecto: {e['efecto'][:30]:<30}│
│ Se aplica a: {e['accion'][:26]:<26}│
│ No afecta: {e['excl'][:28]:<28}│
│ Receta: {q(p['rec'])[:30]:<30}│
│ Falta: (según inventario)              │
└────────────────────────────────────────┘
```"""
W('18-propuestas-interfaz.md', "# 18 · Propuestas de interfaz\n\n" + CAB + """
Interfaz móvil compacta. Se conserva la composición de UX-01F (cuatro ranuras alrededor del naturalista) y la separación Bolsa/Equipo.

## Ficha de pieza

La ficha muestra **el efecto concreto con números**, no descripciones ambiguas:

""" + ficha_ui('exploration_jacket') + """

## Funciones

""" + Tb(['Función', 'Diseño'], [
 ('Equipar / Desequipar', 'Un botón en la ficha; la ranura ocupada se reemplaza'),
 ('Comparar dos objetos de la misma ranura', 'Ficha doble: efecto, magnitud y diferencia ante el activo (hoy solo texto)'),
 ('Consultar beneficios', 'Pulsar la ranura; consultar es gratis'),
 ('Fabricar', 'Desde la ficha de una pieza no poseída: receta, existencias y faltantes'),
 ('Materiales faltantes', '«Faltan N» con la fuente habitual del material'),
 ('Efecto activo', 'Resumen «Bonificaciones · n/4» con una línea por efecto y su alcance')]) + """
## Conjuntos guardados

Posibilidad **futura** de comodidad: guardar dos o tres cargas para cambiar entre actividades. No se implementa ahora: ni cambio automático de equipo, ni ranuras nuevas, ni inventario premium, ni conjuntos pagados, ni equipo exclusivo superior.
""")
# 19 / 20 -------------------------------------------------------------------------------------------
art = ''
for k, p in PRENDAS.items(): art += f"\n## {p['nombre']} (`{k}`)\n\n" + Tb(['Aspecto', 'Descripción'], [('Silueta', p['silueta']), ('Material', p['material']), ('Color', p['color']), ('Detalles', p['detalles']), ('Proporciones', 'Vista frontal completa, aprox. 3:4 de alto a ancho, sin maniquí'), ('Encuadre', 'Centrado con margen del 8 %'), ('Fondo', 'Transparente (PNG/WebP RGBA)'), ('Ilustración actual', p['art'])])
W('19-fichas-artisticas.md', "# 19 · Fichas artísticas\n\n" + CAB + "Estética del naturalista de 1842: paños de lana, lona encerada, botonadura de latón, colores terrosos y poco saturados, sin elementos modernos.\n" + art + """
## Coherencia con la iconoteca existente [C]

- Los **12 equipables** y el Abrigo polar son **placas vectoriales** de 100×100 (`item-art-v3198.js`).
- Las **cuatro prendas** son imágenes raster RGBA de ≈ 270–280 px de ancho, sin variantes 64/128 y con estilo más fotográfico.
- No se rediseña la iconoteca. Se recomienda, en una etapa futura, una placa vectorial por prenda o una pasada de unificación; no se genera ningún asset ahora.
""")
prompts = [('naturalist_vest', 'Chaleco de campo de naturalista de 1842, vista frontal completa, tweed de lana verde oliva con tonos tierra, seis botones de asta, dos bolsillos inferiores con solapa y un bolsillo de pecho, costuras de refuerzo; ilustración científica de época con acuarela y tinta, textura de papel, colores apagados, sin figura humana, fondo transparente, proporción 4:3.'),
 ('exploration_jacket', 'Chaqueta corta de expedición de 1842, tipo sahariana, lona encerada arena y ocre, cuatro bolsillos de fuelle con solapa, cinturón con hebilla de latón y correas de porte, costuras dobles; ilustración científica de época con acuarela y tinta, colores apagados, vista frontal, sin figura humana, fondo transparente.'),
 ('advanced_expedition_coat', 'Casaca larga de investigador de 1842, paño de lana burdeos con vivos crema, cruzada con doble hilera de botones de latón, solapas anchas, puños vueltos, bolsillos interiores para láminas, SIN cuello de piel; ilustración científica de época con acuarela y tinta, vista frontal, colores apagados, sin figura humana, fondo transparente.'),
 ('waterproof_coat', 'Abrigo de explorador de 1842, capote largo de lona encerada verde militar mate con esclavina corta, cuello alto con correa, botones de latón, bolsillos hondos; ilustración científica de época con acuarela y tinta, vista frontal, colores apagados, sin figura humana, fondo transparente.')]
W('20-prompts-ilustracion.md', "# 20 · Prompts de ilustración\n\n" + CAB + "Cuatro prompts **preparados**; no se generó ningún asset. Las ilustraciones actuales se conservan salvo aprobación expresa (la de la Casaca quizá requiera la variante sin piel, P2).\n\n" + '\n'.join(f"## {PRENDAS[k]['nombre']}\n\n> {t}\n\n**Negativo**: elementos modernos, cremalleras, logotipos, texto, manos, maniquí, sombras duras, fondo con color.\n" for k, t in prompts))
# 21 ------------------------------------------------------------------------------------------------
W('21-cosmeticos-reservados.md', "# 21 · Cosméticos reservados\n\n" + CAB + """
**Separación**: la prenda funcional se fabrica jugando; la apariencia alternativa puede obtenerse jugando o mediante coronas; cambiar de apariencia **no modifica los atributos**.

""" + Tb(['Se reserva', 'Condiciones'], [('Vestimentas cosméticas', 'Sin estadísticas'), ('Temas del naturalista', 'Visual'), ('Variaciones visuales de herramientas', 'Sin cambio de efecto'), ('Paquetes de fundador', 'Solo cosméticos'), ('Accesorios decorativos', 'Sin estadísticas')]) + """
## No se hace

Ningún equipo superior exclusivo de pago; ninguna estadística en disfraces; ninguna prenda de pago; no se implementa tienda, precios, coronas funcionales ni pagos.
""")
# 22–24 ---------------------------------------------------------------------------------------------
W('22-configuracion-json.md', "# 22 · Configuración JSON\n\nArchivo: [`22-configuracion-d6.json`](22-configuracion-d6.json). Claves (nombres orientativos): `slots`, `equipment`, `recipes`, `unlockConditions`, `effects`, `effectScope`, `stackingRules`, `limits`, `migrationRules`, más `matrizActividades`, `paleontologia`, `escenarios`, `medir` y `pruebas`.\n\n" + CAB + "Cada efecto lleva: función del motor, momento de cálculo, exclusiones, prueba de aceptación, componentes afectados y resultado esperado.")
W('23-configuraciones-csv.md', "# 23 · Configuraciones CSV\n\n" + CAB + "Directorio [`23-csv/`](23-csv/):\n\n" + '\n'.join('- `%s`' % f for f in sorted(os.listdir(CSVD))) + "\n\nUTF-8 con BOM; los campos compuestos son JSON.")
W('24-excel-consolidado.md', "# 24 · Excel consolidado\n\nArchivo: [`24-consolidado.xlsx`](24-consolidado.xlsx). Hojas: Catálogo, Auditoría, Ranuras, Prendas, Efectos, Actividades, Límites, Paleontología, Escenarios, Migración, Pruebas, Riesgos y Decisiones.\n\n" + CAB)
# 25 ------------------------------------------------------------------------------------------------
pr = list(csv.DictReader(open(os.path.join(CSVD, 'pruebas.csv'), encoding='utf-8-sig')))
W('25-pruebas-aceptacion.md', "# 25 · Pruebas de aceptación\n\n" + CAB + Tb(['Id', 'Área', 'Dado', 'Cuando', 'Entonces'], [(r['id'], r['area'], r['dado'], r['cuando'], r['entonces']) for r in pr]))
# 26 ------------------------------------------------------------------------------------------------
W('26-instrucciones-codex.md', "# 26 · Instrucciones para Codex E.8\n\n" + CAB + """
## Orden recomendado

1. Leer `22-configuracion-d6.json` y `23-csv/`. Verificar que el volcado `datos-motor/objetos.json` coincide con el motor de la rama de Codex.
2. Implementar **por separado**: recetas y desbloqueos, efectos EF-01 a EF-07, instantáneas, topes. Cada efecto es desactivable.
3. Conciliar con E.6 (modalidades, recompensas, aceptacion.csv AT-44) y con la documentación de E.7 que esté disponible. **No asumir que las propuestas paleontológicas están aprobadas**; ver alternativas del doc 12.
4. No tocar objetos clave, relictos ni legendarios.

## Escenarios a comparar [S]

""" + Tb(['Id', 'Escenario', 'Contenido'], [(a, b, c) for a, b, c, d in ESCENARIOS]) + """
## Qué medir

""" + '\n'.join('- ' + m for m in MEDIR) + """

## Hipótesis [H]

- Las cuatro prendas se fabrican por jugadores de cada perfil en su etapa, sin retrasar la progresión territorial.
- La Chaqueta ahorra ≈ 10 % del gasto de modalidades prolongadas (£50 a £200 por operación).
- El Abrigo ahorra ≈ 10 % del tiempo de excavación; el efecto en huellas y garras es pequeño.
- Ninguna carga domina todas las actividades (el Torso es único).
- No hay bloqueo por falta de ingredientes: 85–149 tiradas limitantes.

No se ejecutaron simulaciones integrales; corresponden a Codex.
""")
# 27 ------------------------------------------------------------------------------------------------
W('27-riesgos-y-decisiones.md', "# 27 · Riesgos y decisiones pendientes\n\n" + CAB + "## Riesgos\n\n" + Tb(['Id', 'Riesgo', 'Mitigación'], RIESGOS) + "\n## Decisiones tomadas\n\n" + Tb(['Id', 'Decisión', 'Motivo'], DECISIONES) + "\n## Pendientes del propietario\n\n" + Tb(['Id', 'Decisión', 'Recomendación'], PENDIENTES))
# índice
fs = sorted(f for f in os.listdir(OUT) if f.endswith('.md') and f[0].isdigit() and f != '00-indice.md')
W('00-indice.md', "# BAL-01D.6 / E.8-DISEÑO · Índice\n\n" + CAB + '\n'.join(f'- [{f}]({f})' for f in fs) + "\n- [22-configuracion-d6.json](22-configuracion-d6.json) · [23-csv/](23-csv/) · [24-consolidado.xlsx](24-consolidado.xlsx)\n- Herramientas: `herramientas/` (`BAL01_RAIZ=.`). Volcados del motor: `datos-motor/`.\n")
print('docs', len(fs))
