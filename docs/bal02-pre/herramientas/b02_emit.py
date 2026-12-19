# -*- coding: utf-8 -*-
import sys,os,csv,collections
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import b02_datos as d
R=os.environ.get('BAL01_RAIZ','.');OUT=os.path.join(R,'docs/bal02-pre');os.makedirs(OUT+'/csv',exist_ok=True)
CAB='> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.\n\n'
LEY='**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.\n\n'
def W(n,t): open(f'{OUT}/{n}','w',encoding='utf-8').write(CAB+LEY+t.strip()+'\n')
def Tb(h,rows): return '| '+' | '.join(h)+' |\n|'+'|'.join('---' for _ in h)+'|\n'+'\n'.join('| '+' | '.join(str(c).replace('|','/').replace('\n',' ') for c in r)+' |' for r in rows)+'\n\n'
def CSV(n,h,rows):
    with open(f'{OUT}/csv/{n}','w',encoding='utf-8-sig',newline='') as f:
        w=csv.writer(f,delimiter=';');w.writerow(h);w.writerows(rows)

# ---- 01 informe ----
nE10=len(d.E10)
W('01-informe-tecnico-preparacion.md',f'''
# 01 · Informe técnico de preparación de BAL-02

## 1. Conclusión
- **Base recomendada:** `ux-02/revision-android`, commit **`{d.BASE}`** (`{d.BASE_LARGO}`). Es la punta de la rama; su único cambio frente a `{d.VAL}` (el commit validado con 1.408 pruebas) son 7 archivos de registro (ROADMAP.md y docs/ux02), sin código. Ver `02-commit-base-recomendado.md`.
- BAL-02 se hará en ramas nuevas `bal02/*` creadas desde ese commit, **sin fusionar ramas completas**: de `bal-01`, `bal-01e` y `bal-01-diseno` solo se importan documentos y herramientas elegidos.
- El motor de producción **no contiene** los efectos experimentales (nodos `n_equip_*`, `n_exp_oc`, `d4_campanas`, bloque de museo `e9`, etc.): Codex los inyecta con parches de cadena sobre `app.js`. Por tanto casi todo el contenido de BAL-02 es **funcionalidad experimental que hay que portar como código**, y solo una parte son cambios de parámetros (ver matriz, columna «Tipo»).
- Dependencia de E.10: **{nE10} puntos** quedan marcados `[E10]`; no bloquean ningún bloque (se implementan con el valor recomendado y marca).

## 2. Verificación de la base (§1 del encargo)
{Tb(['Criterio','Resultado','Evidencia'],d.CRITERIOS_BASE)}
**Ramas y ascendencia**
{Tb(['Rama','Commit','Relación','www (árbol)','Motor igual','Papel'],d.RAMAS)}
Ancestros de la base verificados con `merge-base --is-ancestor`: {', '.join(d.ANCESTROS)}.

**Avisos**
'''+'\n'.join('- '+a for a in d.AVISOS_BASE)+f'''

Los resultados reproducibles están en `evidencia/verificacion-base.txt`, generado por `herramientas/verificar_base.sh` (solo lectura de objetos Git; extrae a `/tmp`).

## 3. Incorporación de los resultados de BAL-01E.9 (§2)
{Tb(['Id','Tema','Valor o decisión','Estado','Fuente'],d.E9)}
**Pendiente de E.10 (no bloquea)**
{Tb(['Id','Qué comprobar','Área','Parámetro afectado'],d.E10)}
Los documentos de D.8 **no se reescribieron**; las correcciones y los datos de E.9 que los sustituyen figuran en `01b-actualizacion-d8-e9.md` y prevalecen sobre D.8 en esos puntos.

## 4. Diferencia entre parámetro y funcionalidad
- **Parámetro simple:** subvención, topes, plazas, precios, ventanas de cola, escala de K (valor que ya existe en una tabla o fórmula del motor).
- **Funcionalidad experimental:** catálogo de 97 nodos con efectos, instantánea de equipo al reservar, pagador único de K con fracción, desarrollo de muestras I–V, réplicas, salas, maestría, donaciones, exposición destacada, extensiones de artefactos, retroactivo.
- Reparto en la matriz: ver `03` y la hoja «Resumen» del Excel.

## 5. Lo que no se hace
No se modifica el motor, `main`, `www`, Android, la rama de Codex ni partidas reales; no se genera APK; no se implementa monetización. BAL-02-PRE se detiene aquí.
''')

W('01b-actualizacion-d8-e9.md',f'''
# 01b · Actualización de los documentos de D.8 con BAL-01E.9

Los 12 documentos de `docs/bal01d8/` se conservan tal cual (historial). Para los puntos siguientes **prevalece este documento**.

## Correcciones
{Tb(['Documento D.8','Dice','Corrección'],[
 ('07 §1 · 04 · 10','Que `bal-01` y `bal-01e` derivan de `ux-02` según un clon superficial','Con historial completo nacen de `f999f694` (padre de la punta de ux-02), con 19 y 60 commits por delante; árbol `www` idéntico a la base. La base de BAL-02 es la punta `6af842b4`.'),
 ('02, 04','Equipamiento en estado pendiente de elegir entre candidatos','E.8/E.9: S5 variante «coste» recomendado experimentalmente; D.6 EF-04/05 sustituidos (confirmación del propietario deseable).'),
 ('02, 04','Museo: D.7 con 21 P potenciales y recompensa completa de coleccionar','E.9: variante moderada 0,5; sin P extra por familias/gabinetes; históricos conservados.'),
 ('02','Réplicas sin cifras finales','60 recetas, 1,1896 pp efectivos (tope 1,2), segunda réplica desde V [E10].'),
 ('04','AT-26 pendiente','AT26 resuelto experimentalmente (8 mejoras: 1 cresta → 3 huesos huecos).'),
])}
## Estado actualizado de elementos
{Tb(['Id','Tema','Valor','Estado','Fuente'],d.E9)}
''')

# ---- 02 commit ----
W('02-commit-base-recomendado.md',f'''
# 02 · Commit base recomendado

| Dato | Valor |
|---|---|
| Rama | `ux-02/revision-android` |
| Commit | **`{d.BASE_LARGO}`** (`{d.BASE}`, 2026-12-14, «UX-02F E · registra la validación integral del candidato») |
| Equivalencia funcional con el commit validado | `{d.VAL}` (UX-02F D, 1.408 pruebas): el diff son 7 archivos: `ROADMAP.md` y 6 en `docs/ux02`, sin código [C] |
| Árbol `www` | `bb48083b9e…` (idéntico en bal-01, bal-01e, bal-01-diseno) |
| Versión | 5.7.0 (package.json, atlas-release.json, sw.js) |
| Caché | `gran-atlas-v5.7.0-naturalist-1aca917516ac` == `revision` de atlas-release.json |
| Integridad | 9.168 archivos del manifiesto: 0 faltantes, 0 con hash distinto; 1.455 archivos fuera del manifiesto por diseño (p. ej. `sw.js`, `atlas-release.json`) |

## Cómo crear la rama
```
git fetch --all            # historial completo
git switch -c bal02/b0-fundaciones {d.BASE}
```
Prohibido: fusionar `bal-01*`; tocar `main`. Para traer docs o herramientas: `git checkout <rama> -- <ruta_concreta>` solo en la rama bal02 (nunca en la de diseño; no usar comandos de descarte).

## Qué se importa de otras ramas
- De `bal-01-diseno/experiencia-progresion`: `docs/bal01d*/`, `docs/bal02-pre/` (solo docs).
- De `bal-01e/experimentacion`: **solo lectura** de `scripts/e*`, `docs/bal01e*/` y JSON de datos para consultar; el código no se copia, se reescribe (ver CF-02).
- Nada de `tests/paleo01.test.cjs` ni `tests/helpers/mec01-game.cjs` modificados por Codex, salvo que BAL-02 los necesite (diferencias no funcionales).

## Comprobación a repetir
`bash docs/bal02-pre/herramientas/verificar_base.sh` — salida guardada en `evidencia/verificacion-base.txt`.

## Riesgos de la base
{Tb(['Riesgo','Gravedad','Mitigación'],[
 ('Versión 5.7.0 en metadatos mientras el APK GM se planifica como 5.7.2','Baja','Decidir versión en B10'),
 ('Revisión física del propietario (TEST-01) no cerrada','Media','Preview privada; no bloquea desarrollo'),
 ('Base distinta de la rama de Codex solo en pruebas/docs','Baja','Ya verificado; repetir con el script antes de B0'),
])}
''')

# ---- 03 matriz ----
H3=['Prio','Mecánica','Archivo','Función / constante / estructura','Identificador / ancla','Comportamiento actual','Cambio requerido','Tipo','Dependencias','Riesgo de duplicación','Cambios de UI','Prueba de aceptación','E10']
CSV('matriz-tecnica.csv',H3,d.M)
secs=''
for p in range(1,11):
    rows=[m for m in d.M if m[0]==p]
    if not rows:continue
    secs+=f'## {d.EXTRA_PRIORIDAD[p-1]}\n'
    for m in rows:
        secs+=f'''**{m[3]}** — `{m[2]}`
- Identificador / ancla: {m[4]}
- Actual: {m[5]}
- Cambio: {m[6]} · **Tipo:** {m[7]}
- Dependencias: {m[8]} · Duplicación: {m[9]}
- UI: {m[10]}
- Aceptación: {m[11]}{(' · **'+m[12]+'**') if m[12] else ''}

'''
nparam=sum(1 for m in d.M if m[7].startswith('Parámetro'));nfun=sum(1 for m in d.M if m[7].startswith('Funcionalidad'));
W('03-matriz-archivos-funciones-cambios.md',f'''
# 03 · Matriz detallada de archivos, funciones y cambios

Números de línea medidos en `www/js/app.js` del commit `{d.BASE}` (11.130 líneas). Los anclajes marcados [E] provienen de los parches de Codex (`scripts/e4–e9`) y confirman dónde engancha el experimento, no son código de producción. **Si un ancla [H] no coincide al empezar, se corrige en BAL-02.0 antes de implementar.**

Resumen: {len(d.M)} filas · parámetro simple/mixto {nparam} · funcionalidad experimental {nfun} · sin cambio {len(d.M)-nparam-nfun}. CSV: `csv/matriz-tecnica.csv`.

'''+secs)

# ---- 04 conflictos ----
CSV('conflictos.csv',['Id','Conflicto','Detalle','Resolución','Gravedad','Bloque'],d.CONF)
W('04-conflictos-dependencias.md',f'''
# 04 · Conflictos y dependencias

## Conflictos
{Tb(['Id','Conflicto','Detalle','Resolución','Gravedad','Bloque'],d.CONF)}
## Dependencias entre bloques
{Tb(['Bloque','Depende de'],d.DEP)}
## Qué se puede hacer en paralelo
B2 y B3 tras B1; B5 junto a B4; la UI (B9) por bloque. B6→B7→B8 es una cadena rígida (precio de excavación → equipo → ingreso del museo).
''')

# ---- 05 migración ----
CSV('migracion.csv',['Id','Elemento','Origen V5.7.0','Destino','Regla','Retroactivo','Idempotencia','Reversión'],d.MIG)
W('05-esquema-migracion-recuperacion.md',f'''
# 05 · Esquema de migración y recuperación

## Principios
- **Aditiva:** una sola clave nueva de nivel superior `state.bal02` (nunca dentro de `state.museum`, que otros módulos reconstruyen — CF-01). `load()` y `restoreGame()` ya propagan claves desconocidas (`{{...base,...saved}}` y `{{...initialState(),...imported}}`) [C]; se añade `normalizeBal02(state)` en ambos (CF-11).
- **Sin renombrar ni borrar** ids ni claves existentes. **Idempotente:** `bal02.schema` y `bal02.applied`.
- **No se tocan partidas reales:** todas las pruebas usan fixtures sintéticos o respaldos de prueba.
- La clave `gmTest` **no se usa** (aislamiento GM: `acceptsSaveChannel`, app.js L3 y save-manager.js L8) [C].

## Estructura propuesta
```
state.bal02 = {{ schema:1, applied:{{}}, log:[], retro:{{}}, paleo:{{nivel:{{}},serie:{{}},replicas:{{}}}},
               museo:{{pagados:{{}},maestria:{{}},donado:{{}},salas:{{}},destacada:null}},
               prestigioPiso:0, modoRetro:'inmediato' }}
```
(Valores definitivos de `museo` dependen de [E10]; los nombres son orientativos y no deben coincidir con los de `state.museum.e9` del experimento.)

## Elementos a migrar
{Tb(['Id','Elemento','Origen','Destino','Regla','Retroactivo','Idempotencia','Reversión'],d.MIG)}
## Procedimiento y recuperación
{Tb(['Paso','Acción','Detalle'],d.MIG_PROC)}
## Fixtures de prueba (no reales)
'''+'\n'.join('- '+f for f in d.FIXT)+'''

## Condiciones de aceptación
1. migrar(migrar(x)) == migrar(x) para todos los fixtures.
2. Dinero, conocimiento, prestigio, compras, inventario y colecciones no disminuyen salvo por el pago declarado.
3. Una restauración desde la copia previa devuelve exactamente la cadena original.
4. Un trabajo en curso liquida con las reglas con que se reservó (MG-06).
5. El respaldo GM se rechaza en la build pública.
''')

# ---- 06 TEST-01 ----
CSV('test01.csv',['Clase','Id','Prueba','Estado','Evidencia','Bloquea integración','Nota'],d.T01)
cnt=collections.Counter(t[3] for t in d.T01)
W('06-estado-test01.md',f'''
# 06 · Estado de TEST-01

**Aclaración:** en `ROADMAP.md` TEST-01 es la «revisión personal del propietario y correcciones (incluye la prueba física con lector de pantalla)». Ninguna prueba automática puede cerrarla; aquí se clasifican las pruebas previstas que ya cubren MEC-09 y UX-01/UX-02.

Resumen: {', '.join(f'{k} {v}' for k,v in cnt.items())}.

{Tb(['Id','Prueba','Estado','Evidencia','¿Bloquea integración?','Nota'],[t[1:] for t in d.T01])}
## Lista reducida de pruebas **bloqueantes** para integrar
{Tb(['Id','Prueba','Criterio'],d.BLOQUEANTES)}
## Validaciones jugables **posteriores**
{Tb(['Id','Validación','Origen','Cuándo'],d.POSTERIORES)}
No se repiten pruebas documentadas salvo que cambie el árbol (hash) o falte evidencia verificable.
''')

# ---- 07 orden ----
CSV('bloques.csv',['Bloque','Nombre','Rama','Depende de','Alcance','Configuración de entrada','Pruebas funcionales','Criterio de cierre','Checkpoint','Reversión'],d.B)
W('07-orden-implementacion-checkpoints.md',f'''
# 07 · Orden de implementación y checkpoints

## Ajustes respecto al orden de D.8
{Tb(['Ajuste','Motivo'],d.CAMBIOS_ORDEN)}
## Bloques
'''+''.join(f'''### {b[0]} · {b[1]}
- **Rama:** `{b[2]}` (desde la rama anterior cerrada, o desde `{d.BASE}` para B0) · **Depende de:** {b[3]}
- **Alcance:** {b[4]}
- **Configuración de entrada:** {b[5]}
- **Pruebas funcionales:** {b[6]}
- **Cierre:** {b[7]} · **Checkpoint:** {b[8]} (tag + commit + push)
- **Reversión:** {b[9]}

''' for b in d.B)+'''## Reglas comunes
1. Un commit por unidad lógica; tag al cerrar cada bloque; push siempre.
2. Tras cada cambio en `www`: `node scripts/build-naturalist-release.cjs` y `npm run release:verify`.
3. Preservar avances visuales y funcionales: nunca reemplazar el motor completo ni copiar bloques de código del harness.
4. Los parámetros `[E10]` se implementan con el valor recomendado y bandera; el valor final entra por configuración sin reabrir el bloque.
5. No generar APK sin autorización. No tocar `main`.
''')

# ---- 08 pruebas ----
CSV('pruebas.csv',['Bloque','Id','Prueba','Tipo'],d.PRUEBAS)
W('08-plan-pruebas-por-bloque.md',f'''
# 08 · Plan de pruebas por bloque

{Tb(['Bloque','Id','Prueba','Tipo'],d.PRUEBAS)}
## Preview y validación (§7)
{Tb(['Entorno','Descripción','Cuándo'],d.PREVIEW)}
Regla firme: **no generar APK sin autorización.** El canal GM de prueba se mantiene separado de la futura versión pública.
''')

# ---- 10 prompt ----
W('10-prompt-ejecucion-bal02.md',f'''
# 10 · Prompt de ejecución preparado para BAL-02

> Usar cuando BAL-01E.10 termine. Pegar completo.

```
BAL-02 · Integración de BAL-01 en el motor de producción

Rol: agente de implementación. Idioma de los mensajes finales: español.

BASE
- Rama base: ux-02/revision-android, commit {d.BASE} ({d.BASE_LARGO}).
- Crear bal02/b0-fundaciones desde ese commit. No fusionar ramas completas. No tocar main.
- No tocar la rama de Codex (bal-01e/experimentacion). La información de E.10 se lee desde esa rama o desde docs/bal01e10/.

ANTES DE EMPEZAR (BAL-02.0)
1. Ejecutar docs/bal02-pre/herramientas/verificar_base.sh y comparar con evidencia/verificacion-base.txt. Si cambió el árbol www, detenerse y avisar.
2. Leer docs/bal02-pre/ (01–09) y docs/bal01d8/ + 01b-actualizacion-d8-e9.md.
3. Incorporar los resultados de E.10 en los parámetros marcados [E10] (ver 01 §3). Los que sigan sin resultado se implementan con el valor recomendado y una bandera.
4. Confirmar las anclas [H] de la matriz (03). Corregir el documento si alguna no coincide.

EJECUCIÓN
- Seguir el orden de 07: B0 → B10. Una rama por bloque, commit por unidad lógica, tag bal02-cpN al cerrar, push en cada checkpoint.
- Portar la funcionalidad experimental como funciones de producción con un solo punto de enganche por mecánica; no copiar parches de cadena del harness.
- Nueva información de estado solo en state.bal02; migración aditiva e idempotente (05) con copia previa gran_atlas_backup_pre_bal02_v1.
- Reservas en curso conservan sus reglas (MG-06). Sin cobros retroactivos salvo MG-07.
- Tras cada cambio en www: node scripts/build-naturalist-release.cjs y npm run release:verify.
- Pruebas por bloque: 08. Bloqueantes: 06 (BL-01..BL-08). No marcar un bloque cerrado con pruebas bloqueantes rojas.

RESTRICCIONES
- No generar APK sin autorización explícita del propietario. No implementar monetización. No tocar partidas reales. No usar la clave gmTest. No ejecutar comandos de descarte (checkout -- ., reset --hard).
- Preservar los avances visuales y funcionales; no reemplazar el motor.
- Mantener separados el canal GM y el público.

ENTREGA
- Al cerrar cada bloque: resumen corto en español con commit, tag, pruebas y desviaciones.
- Al terminar B10: preview privada (PC y móvil), informe de cierre y lista de pendientes (TEST-01: lector de pantalla, recorrido Android, revisión del propietario).
- Detenerse antes de generar APK o publicar.
```
''')

# ---- 00 índice ----
W('00-indice.md','''
# BAL-02-PRE · Índice

| N.º | Documento |
|---|---|
| 01 | `01-informe-tecnico-preparacion.md` (+ `01b-actualizacion-d8-e9.md`) |
| 02 | `02-commit-base-recomendado.md` |
| 03 | `03-matriz-archivos-funciones-cambios.md` |
| 04 | `04-conflictos-dependencias.md` |
| 05 | `05-esquema-migracion-recuperacion.md` |
| 06 | `06-estado-test01.md` |
| 07 | `07-orden-implementacion-checkpoints.md` |
| 08 | `08-plan-pruebas-por-bloque.md` |
| 09 | `09-consolidado-excel.md` y `09-consolidado.xlsx` |
| 10 | `10-prompt-ejecucion-bal02.md` |

Herramientas: `herramientas/verificar_base.sh`, `b02_datos.py`, `b02_emit.py`. Evidencia: `evidencia/verificacion-base.txt`. CSV en `csv/`.
Regeneración: `BAL01_RAIZ=. python3 -I docs/bal02-pre/herramientas/b02_emit.py`.
''')

# ---- 09 Excel ----
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment
wb=Workbook();ws=wb.active;ws.title='Resumen'
def sheet(name,head,rows):
    s=wb.create_sheet(name);s.append(head)
    for c in s[1]:c.font=Font(bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor='1F4E78');c.alignment=Alignment(wrap_text=True,vertical='top')
    for r in rows:s.append(list(r))
    for col in s.columns:s.column_dimensions[col[0].column_letter].width=min(60,max(12,max(len(str(c.value or '')) for c in col[:30])//2+8))
    for row in s.iter_rows(min_row=2):
        for c in row:c.alignment=Alignment(wrap_text=True,vertical='top')
    s.freeze_panes='A2';s.auto_filter.ref=s.dimensions;return s
sheet('Ramas',['Rama','Commit','Relación','www','Motor igual','Papel'],d.RAMAS)
sheet('E9',['Id','Tema','Valor','Estado','Fuente'],d.E9)
sheet('E10',['Id','Qué comprobar','Área','Parámetro'],d.E10)
sheet('Matriz',H3,d.M)
sheet('Conflictos',['Id','Conflicto','Detalle','Resolución','Gravedad','Bloque'],d.CONF)
sheet('Migración',['Id','Elemento','Origen','Destino','Regla','Retroactivo','Idempotencia','Reversión'],d.MIG)
sheet('TEST-01',['Clase','Id','Prueba','Estado','Evidencia','Bloquea','Nota'],d.T01)
sheet('Bloques',['Bloque','Nombre','Rama','Depende de','Alcance','Entrada','Pruebas','Cierre','Checkpoint','Reversión'],d.B)
sheet('Pruebas',['Bloque','Id','Prueba','Tipo'],d.PRUEBAS)
ws.append(['BAL-02-PRE · resumen (fórmulas vivas)']);ws['A1'].font=Font(bold=True,size=13)
ws.append(['Base recomendada',d.BASE_LARGO]);ws.append([]);
items=[('Filas de la matriz técnica',"=COUNTA(Matriz!A2:A200)"),
 ('— parámetro (simple o mixto)','=COUNTIF(Matriz!H2:H200,"Parámetro*")'),
 ('— funcionalidad experimental','=COUNTIF(Matriz!H2:H200,"Funcionalidad*")'),
 ('— sin cambio','=COUNTIF(Matriz!H2:H200,"Sin cambio")'),
 ('Conflictos','=COUNTA(Conflictos!A2:A200)'),
 ('— gravedad alta','=COUNTIF(Conflictos!E2:E200,"Alto")'),
 ('Elementos de migración','=COUNTA(Migración!A2:A200)'),
 ('Pruebas TEST-01: comprobadas','=COUNTIF(\'TEST-01\'!D2:D200,"Comprobada")'),
 ('— parcialmente','=COUNTIF(\'TEST-01\'!D2:D200,"Parcialmente comprobada")'),
 ('— pendientes de ejecución','=COUNTIF(\'TEST-01\'!D2:D200,"Pendiente de ejecución")'),
 ('— obsoletas y sustituidas','=COUNTIF(\'TEST-01\'!D2:D200,"Obsoleta y sustituida")'),
 ('Puntos pendientes de E.10','=COUNTA(E10!A2:A200)'),
 ('Pruebas bloqueantes','=COUNTIF(Pruebas!D2:D200,"bloqueante")'),
 ('Bloques','=COUNTA(Bloques!A2:A200)')]
for k,v in items:ws.append([k,v])
ws.column_dimensions['A'].width=44;ws.column_dimensions['B'].width=70
wb.save(f'{OUT}/09-consolidado.xlsx')
W('09-consolidado-excel.md','''
# 09 · Consolidado Excel
Archivo: `09-consolidado.xlsx`. Hojas: Resumen (fórmulas COUNTIF), Ramas, E9, E10, Matriz, Conflictos, Migración, TEST-01, Bloques, Pruebas. Las mismas tablas están en `csv/`. Se regenera con `b02_emit.py`; no editar a mano.
''')
print('ok',len(d.M),len(d.CONF),len(d.MIG),len(d.T01),len(d.B),len(d.PRUEBAS))
