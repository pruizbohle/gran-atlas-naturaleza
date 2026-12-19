> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# 01b · Actualización de los documentos de D.8 con BAL-01E.9

Los 12 documentos de `docs/bal01d8/` se conservan tal cual (historial). Para los puntos siguientes **prevalece este documento**.

## Correcciones
| Documento D.8 | Dice | Corrección |
|---|---|---|
| 07 §1 · 04 · 10 | Que `bal-01` y `bal-01e` derivan de `ux-02` según un clon superficial | Con historial completo nacen de `f999f694` (padre de la punta de ux-02), con 19 y 60 commits por delante; árbol `www` idéntico a la base. La base de BAL-02 es la punta `6af842b4`. |
| 02, 04 | Equipamiento en estado pendiente de elegir entre candidatos | E.8/E.9: S5 variante «coste» recomendado experimentalmente; D.6 EF-04/05 sustituidos (confirmación del propietario deseable). |
| 02, 04 | Museo: D.7 con 21 P potenciales y recompensa completa de coleccionar | E.9: variante moderada 0,5; sin P extra por familias/gabinetes; históricos conservados. |
| 02 | Réplicas sin cifras finales | 60 recetas, 1,1896 pp efectivos (tope 1,2), segunda réplica desde V [E10]. |
| 04 | AT-26 pendiente | AT26 resuelto experimentalmente (8 mejoras: 1 cresta → 3 huesos huecos). |


## Estado actualizado de elementos
| Id | Tema | Valor | Estado | Fuente |
|---|---|---|---|---|
| E9-01 | Equipamiento | Candidato S5, variante «coste»; prendas n_equip_1..4; activar EF-01,02,03,06,07; sustituir EF-04/05 por −5 % £ de excavación (abrigo impermeable), tope −30 %; instantánea al reservar; sin cobros retroactivos; 0 ranuras extra | Recomendado experimentalmente (confirmación del propietario deseable por conflicto con D.6) | docs/bal01e8/configuracion.json [E] |
| E9-02 | Corrección anatómica AT26 | 8 mejoras (oviraptor y pteranodon II/IV y equivalentes): cada una cambia 1 fossil_cranial_crest por 3 fossil_hollow_bone (fragmentDelta +2, toothDelta −1) | Recomendado experimentalmente | docs/bal01e8/AT26.json [E] |
| E9-03 | Museo variante moderada | variants{historica:0, D7:1, moderada:0.5}; recomendada = moderada con S5 y AT26; bloque nuevo ≤10 pp | Recomendado experimentalmente; escala exacta [E10] | docs/bal01e9/configuracion.json [E] |
| E9-04 | Bonos históricos | Se conservan los conjuntos fósiles históricos (máx. 12,5 pp = 5+5+2,5) y los premios existentes; el nuevo ingreso zoológico no pasa de 10 pp (≈9,09 % del ingreso zoológico total) | Recomendado experimentalmente (conservación = decisión aprobada D.7) | D.7 + E.9 [E] |
| E9-05 | Réplicas didácticas corregidas | 60 recetas; primera desde nivel III (Norteamérica), segunda desde V (Sudamérica); materiales 55 % huellas y 50 % garras de las recetas D.7; sin dientes, cráneos ni fragmentos; efecto 1,1896 pp (tope 1,2) | Recomendado experimentalmente; nivel de la segunda réplica [E10] | docs/bal01e9/replicas.json [E] |
| E9-06 | Recompensas científicas por coleccionar reducidas | K del primer hallazgo 10/25/60/150 una vez; mitad descubierta paga ¼ del sello; cada familia (11) paga ¼ de la suma de sus sellos; escala 0,5 solo sobre K nuevo (mediana al migrar 2.881 K vs 5.724 K en D.7 sobre 7 partidas regulares) | Recomendado experimentalmente; pago escalonado para casuales [E10] | README E.9 [E] |
| E9-07 | Reconocimiento sin prestigio extra | Familias y gabinetes dan reconocimiento (≤0,8 pp) sin P adicional; los 21 P potenciales de D.7 no se otorgan en moderada; monografías conservan hasta 5 P; hitos paleontológicos globales 7 P | Recomendado experimentalmente | README E.9 [E] |
| E9-08 | Funciones de artefactos verificadas | 20 artefactos; poseer registra; exponer e instrumento/uso son excluyentes; MEC06 intacto; 7 extensiones con acciones existentes (astrolabio +3 % K al reservar; bobina −4 % duración desde Extendida; cámara expuesta +15 % K inicial de imágenes; autómata ave +0,10 pp con huevos; máquina electrostática −10 % £ X1; microscopio −20 % espera X4; linterna +1 h a X6) | Recomendado experimentalmente (T01–T25 y R1–R7: 32/32 OK) | docs/bal01e9/artefactos.json, pruebas.json [E] |
| E9-09 | Componentes y topes del bloque | Desarrollo ≤4,5 pp (PD 0/1/2,5/4,5/7); series ≤0,8; réplicas ≤1,2; salas ≤0,9 (6 salas); maestría 0,0125 pp/lámina ≤1,2; reconocimiento ≤0,8; autómata 0,1; ventana especial X6 12–13 h hasta 1,2 pp. Máx. permanente 9,4896 + X6 0,5104 = 10 pp | Recomendado experimentalmente | README E.9 [E][A] |
| E9-10 | Excedentes X1–X8 y exposición destacada | X1–X7 voluntarios desde Norteamérica con ≥1 montaje; X8 conserva proyectos curatoriales originales; donaciones hasta 5 por id al 25 % × [1;.5;.25;.1;.1]; exposición destacada de 7 días experimentales ×1,25 del tema activo hasta 12 % | Recomendado; duración de la exposición [E10] | README E.9 [E] |
| E9-11 | Gabinetes e indicios | Límite interno del gabinete 10/15/25 % con 50/75/100 % descubierto; hasta 3 indicios por reliquia; 5/10/20 reconocidos pagan 50/100/200 K una vez; sin indicios nuevos ni cambios de aspecto | Recomendado experimentalmente | README E.9 [E] |
| E9-12 | Evidencia | 33 observaciones de 11 partidas sintéticas E6-INT (1 h por variante); prueba extrema catálogo completo: 25.392 K y 21 P (D.7) vs 12.755 K y 0 P (moderada); 21 ensayos de excedentes desde el día 540 | Comprobado en simulación (no en jugadores reales) | README E.9 [E] |
