# 09 · Revisión de relictos — corrección del diseño

[C] código o tablas · [A] aritmética · [H] hipótesis · [P] propietario. Se auditó la implementación (`www/js/app.js` 4046–4140) antes de proponer nada; no se modificó.

## 1. Concepto aprobado (se conserva)

- El relicto **se halla en Campo**.
- Puede aparecer **extraordinariamente sin pistas**.
- La pista 1 revela el hexágono (región); la 2, el bioma (hábitat); la 3, el turno.
- Cada pista puede **favorecer su probabilidad**.
- Las pistas **nunca sustituyen** al hallazgo de Campo.

## 2. Implementación auditada [C]

| Elemento | Implementación |
|---|---|
| Pistas por relicto | `relictLeads` de 0 a 3 |
| Qué revela cada pista | 1 «Localización» (hexágono o región); 2 «Hábitat»; 3 «Turno favorable» |
| Tasa por búsqueda válida | `RELICT_DISCOVERY_RATES = [0,0002; 0,0005; 0,0012; 0,003]` según pistas (0, 1, 2, 3); sin pistas 0,02 % |
| Búsqueda válida | Región, hábitat y turno correctos (`relictsInField`) |
| Búsqueda automática | Una tirada por relicto y hora |
| Fuentes de pistas | Campo (4 % manual, 0,7 % automático por búsqueda; ×2 con `relictos_2`); prospecciones; investigaciones `relictos_1` y `relictos_2` (registran una pista) |
| Prospecciones | Por continente: Norteamérica [540 s, £620, K240], África [480, 350, 140], Asia [420, 290, 120], otros [300, 140, 65]; máximo 1 (2 con el nivel); +1 pista (+1 con Estación topográfica, +2 con `relictSurveyTier`); exigen la región desbloqueada |
| Relictos | 20, por continente: África 6, Norteamérica 5, Oceanía 4, Asia 2, Océanos 2, Europa 1 |
| Legendarios | 30 (según continentes de su especie: África 7, Asia 5, Norteamérica 3, Océanos 4, Oceanía 2, Sudamérica 2 y varios multicontinente) |

Es decir: **el diseño aprobado ya está implementado** y las pistas favorecen la probabilidad sin garantizar el hallazgo.

## 3. Correcciones a BAL-01D

| BAL-01D | Estado |
|---|---|
| Doc. 16: restringir las pistas 2 y 3 a África o Sudamérica | **Retirada.** Contradice la implementación, donde las tres pistas valen para cualquier relicto |
| Doc. 16: especulación sobre la distribución de relictos | **Retirada.** Se sustituye por la distribución real (apartado 2) |
| Nodo `n_etno_sa` (pista adicional en Sudamérica) | **Retirado.** Sudamérica no tiene relictos propios [C]; el nodo no tenía sentido |
| Hacer obligatoria la primera pista | **No se propone.** La primera pista no es requisito de aparición |
| «Legendarios garantizados» | **No se propone.** Ningún legendario garantizado |

## 4. Lo que se mantiene como propuesta (reserva)

- **Contador de mala suerte** (más probabilidad por cada búsqueda válida sin hallazgo) permanece **en reserva**: solo se activa si BAL-01E.9 muestra una cola excesiva. Texto: «reduce la cola, no la elimina».
- Ajustar los valores de `RELICT_DISCOVERY_RATES` solo si BAL-01E.9 lo justifica. Las tasas son bajas: con 0,02 % sin pistas, la espera media es 5.000 búsquedas válidas; con tres pistas, 333 [A].

## 5. Qué se estudia en BAL-01E.9

| Pregunta | Dato necesario |
|---|---|
| Tiempo medio por relicto con 0, 1, 2 y 3 pistas | Tasas y número de búsquedas por hora (1 tirada por relicto en la automática) |
| Equilibrio por continente | Seis relictos africanos frente a uno europeo |
| Efecto de las prospecciones | 1 pista por prospección frente a Campo (0,7 % automático) |
| Rareza relativa | 20 relictos y 30 legendarios |

## 6. Cambios en el catálogo y en la matriz

- `n_etno_sa` pasa a **Retirar**. Si se acepta, el catálogo pierde un nodo.
- La redistribución de pistas del doc. 16 de BAL-01D queda **anulada**; CH-36 (protección) queda en reserva.
- La definición de relictos de BAL-01D (doc. 16) se anota como superada.
