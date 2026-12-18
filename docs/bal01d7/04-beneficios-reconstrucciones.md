> **BAL-01D.7 · Museo y sistemas de progresión** — PROPUESTA de diseño. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www` ni la rama de Codex (BAL-01E.8). Sin precios reales ni tiendas.

**Etiquetas:** [C] confirmado en código · [A] aritmética · [E] evidencia de Codex (E.7) · [H] hipótesis de diseño · [S] pendiente de simulación · [P] decisión del propietario.

# 04 · Tabla de beneficios de reconstrucciones I a V

## Regla
`bono_museo_fósil = 12,5 pp (conjuntos históricos, sin cambios) + min(4.5, Σ BDM) + min(0.8, Σ series) + min(1.2, Σ réplicas)`
- `BDM(montaje, nivel) = 0.01838 pp × PD(nivel) × factor`, con PD = I 0 · II 1 · III 2,5 · IV 4,5 · V 7.
- `factor = dificultad × tamaño × rareza`: dificultad Pequeña 0,8 / Mediana 1 / Grande 1,2 / Excepcional 1,5; tamaño Pequeño 0,9 / Mediano 1 / Grande 1,05 / Gigante 1,1; rareza Común 1 / Poco común 1,03 / Rara 1,06 / Muy rara 1,10.
- Σ factor de los 30 montajes = 34.982; con todos en V, Σ BDM = 4.5006 pp = tope 4.5 (calibrado para que el tope no morda antes del final).
- **Nivel I no suma** (la receta histórica ya cuenta en conjuntos): evita cobrar dos veces. Los hitos y prestigio globales G01–G07 de D.5 se conservan (máx. +7 prestigio).

## Qué cambia respecto de M1/M2 (E.7)
| Aspecto | M1 / M2 (E.7) | D.7 |
|---|---|---|
| Conjuntos históricos 12,5 pp | Sustituidos | **Conservados** |
| Bono nivel V (30 montajes) | 8,171 / 9,882 pp | 12,5 + 5,3 = **17,8 pp** |
| T. rex II→III | +0,051 pp | +0,0478 pp BDM (+prestigio y K de hito D.5): pequeño pero sin reemplazar nada |
| Reconoce dificultad/tamaño/rareza | Solo puntos ponderados | Factor explícito 0,58–1,73 |
| Duplica avance | — | No: nivel I no suma; series y réplicas son términos distintos |


## Tabla por reconstrucción (pp acumulados)
| Montaje | Anatomía | Dif. | Tam. | Rareza | Factor | I | II | III | IV | V |
|---|---|---|---|---|---|---|---|---|---|---|
| trex | terópodo grande | Excepcional | Grande | Muy rara | 1.7325 | 0 | 0.0318 | 0.0796 | 0.1433 | 0.2229 |
| triceratops | ceratopsio | Excepcional | Grande | Muy rara | 1.7325 | 0 | 0.0318 | 0.0796 | 0.1433 | 0.2229 |
| stegosaurus | tireóforo | Grande | Mediano | Común | 1.2 | 0 | 0.0221 | 0.0551 | 0.0993 | 0.1544 |
| spinosaurus | terópodo grande | Excepcional | Grande | Muy rara | 1.7325 | 0 | 0.0318 | 0.0796 | 0.1433 | 0.2229 |
| ankylosaurus | tireóforo | Grande | Mediano | Común | 1.2 | 0 | 0.0221 | 0.0551 | 0.0993 | 0.1544 |
| iguanodon | ornitópodo y paquicefalosaurio | Excepcional | Grande | Muy rara | 1.7325 | 0 | 0.0318 | 0.0796 | 0.1433 | 0.2229 |
| pachycephalosaurus | ornitópodo y paquicefalosaurio | Excepcional | Mediano | Muy rara | 1.65 | 0 | 0.0303 | 0.0758 | 0.1365 | 0.2123 |
| carnotaurus | terópodo grande | Excepcional | Mediano | Muy rara | 1.65 | 0 | 0.0303 | 0.0758 | 0.1365 | 0.2123 |
| velociraptor | dromeosáurido | Pequeña | Pequeño | Poco común | 0.7416 | 0 | 0.0136 | 0.0341 | 0.0613 | 0.0954 |
| brachiosaurus | saurópodo | Mediana | Gigante | Común | 1.1 | 0 | 0.0202 | 0.0505 | 0.091 | 0.1415 |
| diplodocus | saurópodo | Mediana | Gigante | Común | 1.1 | 0 | 0.0202 | 0.0505 | 0.091 | 0.1415 |
| apatosaurus | saurópodo | Mediana | Gigante | Común | 1.1 | 0 | 0.0202 | 0.0505 | 0.091 | 0.1415 |
| allosaurus | terópodo grande | Grande | Grande | Poco común | 1.2978 | 0 | 0.0239 | 0.0596 | 0.1073 | 0.167 |
| parasaurolophus | ornitópodo y paquicefalosaurio | Mediana | Grande | Poco común | 1.0815 | 0 | 0.0199 | 0.0497 | 0.0895 | 0.1391 |
| gallimimus | celurosaurio sin dientes | Pequeña | Mediano | Poco común | 0.824 | 0 | 0.0151 | 0.0379 | 0.0682 | 0.106 |
| compsognathus | terópodo pequeño | Pequeña | Pequeño | Poco común | 0.7416 | 0 | 0.0136 | 0.0341 | 0.0613 | 0.0954 |
| archaeopteryx | terópodo pequeño | Mediana | Pequeño | Poco común | 0.927 | 0 | 0.017 | 0.0426 | 0.0767 | 0.1193 |
| baryonyx | terópodo grande | Mediana | Grande | Rara | 1.113 | 0 | 0.0205 | 0.0511 | 0.0921 | 0.1432 |
| utahraptor | dromeosáurido | Mediana | Mediano | Rara | 1.06 | 0 | 0.0195 | 0.0487 | 0.0877 | 0.1364 |
| deinonychus | dromeosáurido | Pequeña | Mediano | Poco común | 0.824 | 0 | 0.0151 | 0.0379 | 0.0682 | 0.106 |
| oviraptor | celurosaurio sin dientes | Pequeña | Pequeño | Poco común | 0.7416 | 0 | 0.0136 | 0.0341 | 0.0613 | 0.0954 |
| therizinosaurus | celurosaurio sin dientes | Grande | Grande | Rara | 1.3356 | 0 | 0.0245 | 0.0614 | 0.1105 | 0.1718 |
| styracosaurus | ceratopsio | Grande | Mediano | Poco común | 1.236 | 0 | 0.0227 | 0.0568 | 0.1022 | 0.159 |
| pteranodon | pterosaurio | Mediana | Mediano | Poco común | 1.03 | 0 | 0.0189 | 0.0473 | 0.0852 | 0.1325 |
| quetzalcoatlus | pterosaurio | Mediana | Grande | Poco común | 1.0815 | 0 | 0.0199 | 0.0497 | 0.0895 | 0.1391 |
| pterodactylus | pterosaurio | Pequeña | Pequeño | Poco común | 0.7416 | 0 | 0.0136 | 0.0341 | 0.0613 | 0.0954 |
| mosasaurus | reptil marino | Grande | Grande | Poco común | 1.2978 | 0 | 0.0239 | 0.0596 | 0.1073 | 0.167 |
| plesiosaurus | reptil marino | Mediana | Mediano | Común | 1.0 | 0 | 0.0184 | 0.046 | 0.0827 | 0.1287 |
| elasmosaurus | reptil marino | Mediana | Grande | Común | 1.05 | 0 | 0.0193 | 0.0482 | 0.0868 | 0.1351 |
| ichthyosaurus | reptil marino | Mediana | Pequeño | Poco común | 0.927 | 0 | 0.017 | 0.0426 | 0.0767 | 0.1193 |

Incrementos por nivel y las 150 combinaciones (30×5): `09-csv/montajes-bdm.csv`.

## Series anatómicas (+0.04 pp en III y +0.08 pp en V, todos los miembros)
| Serie | Miembros | III | V |
|---|---|---|---|
| celurosaurio sin dientes | gallimimus, oviraptor, therizinosaurus | 0.04 | 0.08 |
| ceratopsio | triceratops, styracosaurus | 0.04 | 0.08 |
| dromeosáurido | velociraptor, utahraptor, deinonychus | 0.04 | 0.08 |
| ornitópodo y paquicefalosaurio | iguanodon, pachycephalosaurus, parasaurolophus | 0.04 | 0.08 |
| pterosaurio | pteranodon, quetzalcoatlus, pterodactylus | 0.04 | 0.08 |
| reptil marino | mosasaurus, plesiosaurus, elasmosaurus, ichthyosaurus | 0.04 | 0.08 |
| saurópodo | brachiosaurus, diplodocus, apatosaurus | 0.04 | 0.08 |
| terópodo grande | trex, spinosaurus, carnotaurus, allosaurus, baryonyx | 0.04 | 0.08 |
| terópodo pequeño | compsognathus, archaeopteryx | 0.04 | 0.08 |
| tireóforo | stegosaurus, ankylosaurus | 0.04 | 0.08 |

Total ≈ 0.80 pp = tope 0.8. Se cobra solo el escalón más alto alcanzado por serie (III *o* V). *El término de serie ya existía en M1 (0,2 pp por familia en III): aquí **no se duplica**, se reemplaza por esta versión de dos escalones.*

## Efecto por tramos [A][H]
| Hito | pp nuevos |
|---|---|
| Primer montaje en V (T. rex) | 0,22 |
| 10 montajes en III (promedio) | 0,54 |
| Todos en III | 1,61 |
| Todos en V | 4,50 |
