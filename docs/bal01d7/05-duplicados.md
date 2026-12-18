> **BAL-01D.7 · Museo y sistemas de progresión** — PROPUESTA de diseño. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www` ni la rama de Codex (BAL-01E.8). Sin precios reales ni tiendas.

**Etiquetas:** [C] confirmado en código · [A] aritmética · [E] evidencia de Codex (E.7) · [H] hipótesis de diseño · [S] pendiente de simulación · [P] decisión del propietario.

# 05 · Utilidad de duplicados

## Principios
1. **Los montajes siguen siendo únicos** [C]. No se permite fabricar esqueletos idénticos ni exponer dos copias.
2. Los duplicados se tratan como **mecánica complementaria con beneficios acumulativos controlados**.

## A. Réplicas didácticas de paleontología (desde nivel III)
- Máximo **2 por montaje** (60 en total). No exponen un segundo esqueleto: se «prestan» a centros educativos, por lo que **no ocupan gabinete**.
- Coste: huellas, garras y dientes (**sin cráneos ni fragmentos**) más £, escalados por tamaño (u = Pequeño 1 … Gigante 4): R1 = 3+2u huellas, 1+⌊u/2⌋ garras, 1+⌊u/2⌋ dientes, £150u; R2 = ×1,5 materiales y £220u.
- Bono: R1 = 0.0215 pp × factor, R2 = 0.0125 pp × factor; **tope total 1.2 pp** (nominal 1.1896 pp).
- Totales a completar todo: 582 huellas, 144 garras, 144 dientes. El excedente mediano de E.7 (394 huellas, 119 garras, 43 dientes) cubre ≈ 68 % de las huellas y 83 % de las garras: es una **meta larga opcional**, no un requisito [A].

| Montaje | R1 huellas | R1 garras | R1 dientes | R1 £ | R1 pp | R2 huellas | R2 pp |
|---|---|---|---|---|---|---|---|
| trex | 9 | 2 | 2 | 450 | 0.0372 | 14 | 0.0217 |
| triceratops | 9 | 2 | 2 | 450 | 0.0372 | 14 | 0.0217 |
| stegosaurus | 7 | 2 | 2 | 300 | 0.0258 | 10 | 0.015 |
| spinosaurus | 9 | 2 | 2 | 450 | 0.0372 | 14 | 0.0217 |
| ankylosaurus | 7 | 2 | 2 | 300 | 0.0258 | 10 | 0.015 |
| iguanodon | 9 | 2 | 2 | 450 | 0.0372 | 14 | 0.0217 |
| pachycephalosaurus | 7 | 2 | 2 | 300 | 0.0355 | 10 | 0.0206 |
| carnotaurus | 7 | 2 | 2 | 300 | 0.0355 | 10 | 0.0206 |
| velociraptor | 5 | 1 | 1 | 150 | 0.0159 | 8 | 0.0093 |
| brachiosaurus | 11 | 3 | 3 | 600 | 0.0237 | 16 | 0.0138 |
| diplodocus | 11 | 3 | 3 | 600 | 0.0237 | 16 | 0.0138 |
| apatosaurus | 11 | 3 | 3 | 600 | 0.0237 | 16 | 0.0138 |
| allosaurus | 9 | 2 | 2 | 450 | 0.0279 | 14 | 0.0162 |
| parasaurolophus | 9 | 2 | 2 | 450 | 0.0233 | 14 | 0.0135 |
| gallimimus | 7 | 2 | 2 | 300 | 0.0177 | 10 | 0.0103 |
| compsognathus | 5 | 1 | 1 | 150 | 0.0159 | 8 | 0.0093 |
| archaeopteryx | 5 | 1 | 1 | 150 | 0.0199 | 8 | 0.0116 |
| baryonyx | 9 | 2 | 2 | 450 | 0.0239 | 14 | 0.0139 |
| utahraptor | 7 | 2 | 2 | 300 | 0.0228 | 10 | 0.0133 |
| deinonychus | 7 | 2 | 2 | 300 | 0.0177 | 10 | 0.0103 |
| oviraptor | 5 | 1 | 1 | 150 | 0.0159 | 8 | 0.0093 |
| therizinosaurus | 9 | 2 | 2 | 450 | 0.0287 | 14 | 0.0167 |
| styracosaurus | 7 | 2 | 2 | 300 | 0.0266 | 10 | 0.0155 |
| pteranodon | 7 | 2 | 2 | 300 | 0.0221 | 10 | 0.0129 |
| quetzalcoatlus | 9 | 2 | 2 | 450 | 0.0233 | 14 | 0.0135 |
| pterodactylus | 5 | 1 | 1 | 150 | 0.0159 | 8 | 0.0093 |
| mosasaurus | 9 | 2 | 2 | 450 | 0.0279 | 14 | 0.0162 |
| plesiosaurus | 7 | 2 | 2 | 300 | 0.0215 | 10 | 0.0125 |
| elasmosaurus | 9 | 2 | 2 | 450 | 0.0226 | 14 | 0.0131 |
| ichthyosaurus | 5 | 1 | 1 | 150 | 0.0199 | 8 | 0.0116 |


## B. Duplicados de coleccionables
- **Estado:** `sobrante = poseídas − expuestas − 1 (protección de la última unidad [C])`.
- **Donación didáctica:** 1 sobrante → K = 25 % del K de primer descubrimiento de su rareza × [1; 0,5; 0,25; 0,1; 0,1] según el orden de donación de **esa pieza**; máximo 5 por pieza. Sin £.
- **Lámina de estudio:** 4 sobrantes de la misma colección → 1 punto de **maestría de colección** (3 niveles, +0.0125 pp cada uno; 32 colecciones → tope 1.2 pp).
- **Intercambio** de la Caravana: sin cambios [C].
- Tras completar una colección los sobrantes **siguen siendo útiles** (donación, láminas, intercambio) pero con techo: no existe conversión repetible en £.

## C. Qué no se hace
Venta general, bono por unidad extra, escalado exponencial, fabricación ilimitada. E.7 también los descarta [E].
