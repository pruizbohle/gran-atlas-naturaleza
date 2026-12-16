# 15 · Compatibilidad y derechos adquiridos

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Principio: no eliminar beneficios históricos sin alternativa; no quitar nada ya comprado; los ids históricos se preservan.

| Cambio | Efecto anterior | Efecto nuevo | Compatibilidad / derechos adquiridos |
|---|---|---|---|
| `paleontologia_1` (ajustar efecto) | 24 % fragmento fósil o 2,5 % diente por viaje | 6 % y 0,5 % | Los perfiles que ya la compraron **conservan el efecto anterior hasta su primera visita a Norteamérica**; desde entonces rige el nuevo y el beneficio previo se sustituye por las Excavaciones. Alternativa para todos: `n_paleo_cons` (reserva de campo) |
| `herpeto_1` Asia → África | Compra tras visitar Asia | Compra tras visitar África | Quien ya la compró la conserva; se recoloca solo para compras futuras |
| `ictio_1` Norteamérica → Oceanía | Compra tras Norteamérica | Compra tras Oceanía | Igual |
| `ictio_2` Oceanía → Océanos | Compra tras Oceanía | Compra tras Océanos | Igual |
| Cinco `n_cart_*` (ajustar coste) | £260–£1.890 por +2 puntos | £140–£230 | Los costes son de E.4 (rama experimental); sin partidas afectadas |
| 11 consultas retiradas y 15 sustituidas | Ids de E.4 | Funciones gratuitas / efectos nuevos | No existen en producción; una partida de E.4 sin migrar conserva los ids de las 15 sustituidas |


## Reglas generales

- No se conceden tiradas retroactivas por una sustitución.
- La migración es idempotente: se reutiliza el mecanismo de E.4 (`e4Legacy`).
- Los 57 identificadores históricos se mantienen sin cambio de id (comprobado por `build_d3.py`).
- Las partidas anteriores al cambio de `n_taller_1`, `n_prosp_*`, etc. no tienen esos ids comprados en producción.
