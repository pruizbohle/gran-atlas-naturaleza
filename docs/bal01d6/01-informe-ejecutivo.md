# 01 · Informe ejecutivo

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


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
