> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# 07 · Orden de implementación y checkpoints

## Ajustes respecto al orden de D.8
| Ajuste | Motivo |
|---|---|
| Migración antes, no al final | D.8 ubicaba «Persistencia y migración» como bloque 8; cada bloque que añade estado necesita migrar al nacer → B0 la crea y cada bloque añade su paso |
| Comercio sube de 4 a 5 y se separa de Instalaciones | La prioridad del encargo es Eco → Inv → Inst → Exp → Cart → Colas → Com → Paleo → Equip → Museo; Cartografía y Colas viajan con Expediciones (misma ruta de reserva) |
| Equipamiento después de Paleontología y Expediciones | El descuento del abrigo toca el precio de excavación (B6) y la instantánea de reserva (B4) |
| Interfaz en paralelo | D.8 la dejaba como bloque 9 serial; aquí cada bloque lleva su UI y B9 solo consolida |
| Parámetros E10 | Se implementan con valor recomendado y marca E10; no bloquean ningún bloque |


## Bloques
### B0 · Fundaciones: rama, estado bal02, migración y arnés
- **Rama:** `bal02/b0-fundaciones` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** —
- **Alcance:** Crear state.bal02{schema,applied,log,retro}; normalizeBal02 en load() y restoreGame(); copia previa; reloj inyectable; fixtures; indicadores de función (flags) apagados
- **Configuración de entrada:** Ninguna (sin cambios de balance)
- **Pruebas funcionales:** BL-01..BL-06; migrar×2 idéntico; GM rechazado
- **Cierre:** Todo verde y comportamiento idéntico a la base · **Checkpoint:** tag bal02-cp0 (tag + commit + push)
- **Reversión:** Descartar la rama (no toca main)

### B1 · Economía, conocimiento y prestigio
- **Rama:** `bal02/b1-economia` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** B0
- **Alcance:** Un pagador de K con fracción acumulada; escala de conocimiento automático; subvención; compuertas de prestigio
- **Configuración de entrada:** D.8 doc 02 (CE), knowledge 35 % [E10-01 sensibilidad]
- **Pruebas funcionales:** Caracterización de grant; manual×1/auto×escala; prestigio no baja
- **Cierre:** BL-07/08; rangos conservados · **Checkpoint:** tag bal02-cp1 (tag + commit + push)
- **Reversión:** git revert del merge del bloque

### B2 · Investigaciones (catálogo de 97 nodos)
- **Rama:** `bal02/b2-investigaciones` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** B0,B1
- **Alcance:** Datos de nodos con ids estables y efectos como funciones; sin tocar compras previas
- **Configuración de entrada:** catalogo.json + adenda.json (E.5B/E.6)
- **Pruebas funcionales:** Cada nodo: comprar→efecto; compras V5.7.0 intactas
- **Cierre:** Los 97 nodos comprables sin error · **Checkpoint:** tag bal02-cp2 (tag + commit + push)
- **Reversión:** Revertir; nodos sin comprar no dejan estado

### B3 · Instalaciones y plazas
- **Rama:** `bal02/b3-instalaciones` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** B0,B1
- **Alcance:** Tabla única de plazas; compuertas de etapa; contabilidad común
- **Configuración de entrada:** Plazas Caravana/Prospecciones/Excavaciones del harness [E]
- **Pruebas funcionales:** Reserva al máximo de plazas por nivel
- **Cierre:** Ningún nivel retrocede · **Checkpoint:** tag bal02-cp3 (tag + commit + push)
- **Reversión:** Revertir

### B4 · Expediciones, cartografía y colas offline
- **Rama:** `bal02/b4-expediciones` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** B0,B2,B3
- **Alcance:** Reglas estampadas al reservar; recompensa y sorteo cartográfico; ventana de cola
- **Configuración de entrada:** Q0 y 8 h (12 h solo sensibilidad)
- **Pruebas funcionales:** Reservas legado intactas; offline 8 h
- **Cierre:** BL-05/07 · **Checkpoint:** tag bal02-cp4 (tag + commit + push)
- **Reversión:** Revertir; trabajos con reglas ausentes siguen legado

### B5 · Comercio y materiales
- **Rama:** `bal02/b5-comercio` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** B0,B3
- **Alcance:** Plazas y costes de materiales; sin tocar tasas ni decisiones
- **Configuración de entrada:** Solo materiales consolidados
- **Pruebas funcionales:** Liquidaciones iguales con config antigua
- **Cierre:** Sin cambio de tasas · **Checkpoint:** tag bal02-cp5 (tag + commit + push)
- **Reversión:** Revertir

### B6 · Paleontología y desarrollo de muestras I–V
- **Rama:** `bal02/b6-paleo` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** B0,B2,B3
- **Alcance:** Estructura bal02.paleo; AT26; precio único de excavación (gancho); réplicas
- **Configuración de entrada:** AT26.json, replicas.json
- **Pruebas funcionales:** Precio==cobro; 8 mejoras AT26; nivel I migrado
- **Cierre:** BL-08 · **Checkpoint:** tag bal02-cp6 (tag + commit + push)
- **Reversión:** Revertir; bal02.paleo aditivo

### B7 · Equipamiento S5
- **Rama:** `bal02/b7-equipo` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** B0,B4,B6
- **Alcance:** Efectos EF-01,02,03,06,07 y −5 % excavación; instantánea al reservar; quitar pendingBalance
- **Configuración de entrada:** configuracion E.8 (S5 «coste»)
- **Pruebas funcionales:** Efecto una vez; sin cobros retroactivos
- **Cierre:** CF-03 confirmado por el propietario · **Checkpoint:** tag bal02-cp7 (tag + commit + push)
- **Reversión:** Revertir

### B8 · Museo, colecciones y artefactos (moderada)
- **Rama:** `bal02/b8-museo` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** B0,B6,B7
- **Alcance:** museoBal() ≤10 pp dentro de museumRate; K de primer hallazgo; gabinetes; destacada; artefactos; retroactivo
- **Configuración de entrada:** variants.moderada=0,5; marcados E10: escala, nivel 2.ª réplica, duración destacada
- **Pruebas funcionales:** 32 pruebas E.9 (T01–T25, R1–R7) sobre producción
- **Cierre:** Ingreso nuevo ≤10 pp; sin K doble · **Checkpoint:** tag bal02-cp8 (tag + commit + push)
- **Reversión:** Revertir; retro solo se deshace con copia previa

### B9 · Interfaz y móvil
- **Rama:** `bal02/b9-ui` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** B1..B8 (en paralelo por bloque)
- **Alcance:** Textos, paneles, accesibilidad; sin rediseño
- **Configuración de entrada:** —
- **Pruebas funcionales:** Capturas 5 viewports; foco/teclado
- **Cierre:** Sin desbordes ni recursos rotos · **Checkpoint:** tag bal02-cp9 (tag + commit + push)
- **Reversión:** Revertir

### B10 · Consolidación y release
- **Rama:** `bal02/b10-release` (desde la rama anterior cerrada, o desde `6af842b4` para B0) · **Depende de:** B1..B9
- **Alcance:** Regenerar manifiesto/caché; versión; build GM; preview
- **Configuración de entrada:** Versión decidida por el propietario
- **Pruebas funcionales:** Suite completa + release:verify + fixtures
- **Cierre:** Todos los BL verdes; E.10 aplicado · **Checkpoint:** tag bal02-rc1 (tag + commit + push)
- **Reversión:** Volver a tag bal02-cp9; main no se toca

## Reglas comunes
1. Un commit por unidad lógica; tag al cerrar cada bloque; push siempre.
2. Tras cada cambio en `www`: `node scripts/build-naturalist-release.cjs` y `npm run release:verify`.
3. Preservar avances visuales y funcionales: nunca reemplazar el motor completo ni copiar bloques de código del harness.
4. Los parámetros `[E10]` se implementan con el valor recomendado y bandera; el valor final entra por configuración sin reabrir el bloque.
5. No generar APK sin autorización. No tocar `main`.
