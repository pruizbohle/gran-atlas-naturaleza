> **BAL-01D.7 · Museo y sistemas de progresión** — PROPUESTA de diseño. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www` ni la rama de Codex (BAL-01E.8). Sin precios reales ni tiendas.

**Etiquetas:** [C] confirmado en código · [A] aritmética · [E] evidencia de Codex (E.7) · [H] hipótesis de diseño · [S] pendiente de simulación · [P] decisión del propietario.

# 07 · Matriz de artefactos y funciones
20 artefactos [C] (MEC-06). **Poseer** da registro (K una vez). **Exponer** da la ventaja pasiva. **Usar** solo existe si hay mecánica que lo permita (campo `instrument`/`futureFunction` de MEC-05 [C]).

| Artefacto | Eje | Poseer | Exponer | Usar | Estado |
|---|---|---|---|---|---|
| Carta histórica | Cartografía | Registro del documento (K una vez) | +1 región con «mapa conocido» en la ficha del continente actual [H] | Sin uso activo | Historico; función nueva (E.9) |
| Medallón viajero | Museo (ya vigente) | Sin efecto | +10 % ingreso del Museo [C] | Sin uso activo | Vigente [C]; no se toca |
| Astrolabio de latón | Expediciones | Registro | +3 % K de expediciones al liquidarlas [H] | Sin uso activo | Nueva (E.9) |
| Diario del explorador | Interpretación | Registro | +10 % K en entradas de registro de campo | Sin uso activo | Nueva (E.9) |
| Globo cartográfico | Cartografía | Registro | Muestra el progreso por continente en la sala (cosmético funcional) | Sin uso activo | Cosmético/UI |
| Microscopio compuesto | Paleontología | Registro | +5 % K al preparar muestras (X4) | Instrumento: preparación de muestras reduce 20 % la espera | Nueva (E.9) |
| Telescopio astronómico | Investigaciones | Registro | +3 % K de investigaciones del árbol de Ciencias | Sin uso activo | Nueva (E.9) |
| Globo celeste | Expediciones | Registro | Expedición: duración −10 %, tope −10 % [C] | Vigente [C] | Vigente; no se toca |
| Esfera armilar | Cartografía | Registro | +5 % K al completar una cartografía de región | Sin uso activo | Nueva (E.9) |
| Planetario orrery | Exposiciones | Registro | La «Exposición del mes» dura +4 h de refresco gratis | Sin uso activo | Nueva (E.9) |
| Autómata ave | Exposiciones | Registro | +0,10 pp ingreso si hay ≥1 pieza de «Huevos de aves» expuesta | Sin uso activo | Nueva (E.9) |
| Autómata escribiente | Interpretación | Registro | +1 ficha de registro validable por semana (MEC-07) | Sin uso activo | Nueva (E.9) |
| Estereoscopio de espejos | Fotografía | Registro | Fotografía: probabilidad +15 % [C] | Vigente [C] | Vigente; no se toca |
| Cámara de daguerrotipos | Interpretación | Registro | Los daguerrotipos de la colección «Imágenes daguerrotipadas» valen +25 % K al descubrirse | Sin uso activo | Nueva (E.9) |
| Linterna mágica | Exposiciones | Registro | Ofrece la Exposición especial X6 con +1 h de ventana | Sin uso activo | Nueva (E.9) |
| Cámara oscura | Interpretación | Registro | +3 pp probabilidad de validación de un récord (MEC-07) | Sin uso activo | Nueva (E.9) |
| Máquina electrostática | Paleontología | Registro | −10 % £ de réplicas (X1) | Sin uso activo | Nueva (E.9) |
| Pila de Volta | Investigaciones | Registro | +3 % K de investigaciones de Física | Sin uso activo | Nueva (E.9) |
| Galvanómetro | Interpretación | Registro | +3 pp de validación (instrumento) en registros de MEC-07 | Sin uso activo | Nueva (E.9) |
| Bobina de inducción | Expediciones | Registro | −4 % duración de expediciones prolongadas (dentro del tope D.6 de 30 %) | Sin uso activo | Nueva (E.9) |


## Reglas
- Ejes: expediciones, cartografía, interpretación, investigaciones, exposiciones, paleontología; museo y fotografía solo los vigentes.
- **Tope por eje al exponer: ≤ 15 %**; no son multiplicadores económicos equivalentes: cada uno actúa sobre un eje distinto (tiempo, K, probabilidad de validación, capacidad de exposición, coste de réplicas).
- **Ninguno es requisito** de progreso continental ni de otra mecánica; sin objetos obligatorios nuevos.
- Los 3 vigentes (medallón, globo celeste, estereoscopio) no cambian.
- Los efectos «Nueva (E.9)» son **hipótesis** y entran solo si Codex confirma que la mecánica de apoyo existe sin cambiar motor; si no, quedan como etiqueta de registro.
