> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# 08 · Plan de pruebas por bloque

| Bloque | Id | Prueba | Tipo |
|---|---|---|---|
| B0 | P0-1 | Migrar dos veces produce el mismo estado | bloqueante |
| B0 | P0-2 | Partida nueva: bal02.schema creado, sin efectos de balance | bloqueante |
| B0 | P0-3 | Respaldo GM (gmTest) rechazado en build pública | bloqueante |
| B0 | P0-4 | restoreGame conserva bal02 | bloqueante |
| B1 | P1-1 | Mismo entrada→misma subvención con parámetros antiguos | bloqueante |
| B1 | P1-2 | K manual×1, automático×escala, fracción sin pérdida | bloqueante |
| B1 | P1-3 | Prestigio no baja tras migrar | bloqueante |
| B2 | P2-1 | Cada uno de los 97 nodos: comprar y observar efecto | bloqueante |
| B2 | P2-2 | Compras V5.7.0 conservadas | bloqueante |
| B3 | P3-1 | Reserva con máximo de plazas por nivel | bloqueante |
| B3 | P3-2 | Compuerta de etapa bloquea y desbloquea | funcional |
| B4 | P4-1 | Reserva legado liquida con fórmula antigua | bloqueante |
| B4 | P4-2 | Offline 8 h/72 h sin regresión | bloqueante |
| B4 | P4-3 | Reservar→cerrar→reabrir: un solo cobro | bloqueante |
| B4 | P4-4 | Cartografía version 1 se lee | funcional |
| B5 | P5-1 | Liquidaciones iguales con configuración antigua | funcional |
| B6 | P6-1 | Precio mostrado == precio cobrado con descuento | bloqueante |
| B6 | P6-2 | AT26: −1 cresta, +3 hueso hueco, +2 fragmentos, −1 diente | funcional |
| B6 | P6-3 | Montajes existentes quedan en nivel I | bloqueante |
| B7 | P7-1 | Efectos S5 aplicados una vez; reequipar no duplica | bloqueante |
| B7 | P7-2 | Reservas con instantánea mantienen el equipo reservado | bloqueante |
| B8 | P8-1 | Ingreso nuevo ≤10 pp (objetivo 10 %, alerta 12 %) | bloqueante |
| B8 | P8-2 | K de primer hallazgo una vez por id; escala solo en K nuevo | bloqueante |
| B8 | P8-3 | Reproducir T01–T25 y R1–R7 de E.9 | funcional |
| B8 | P8-4 | Exponer e instrumento excluyentes | funcional |
| B9 | P9-1 | Capturas en 5 viewports sin desbordamiento | funcional |
| B9 | P9-2 | Foco y teclado en paneles nuevos | funcional |
| B10 | P10-1 | Suite completa + release:verify | bloqueante |
| B10 | P10-2 | Fixtures nuevo/migrado/GM | bloqueante |
| B10 | P10-3 | Preview PC y móvil, APK GM solo con autorización | posterior |


## Preview y validación (§7)
| Entorno | Descripción | Cuándo |
|---|---|---|
| Preview privada en PC | Servidor estático local o preview privada de la rama bal02/*; no publica nada en main/GitHub Pages | Cada checkpoint |
| Preview adaptada a móvil | Mismos archivos con viewports 320×568, 360×780, 390×844, 412×915; revisión por el propietario | B9 y B10 |
| APK de prueba con Game Master | Solo con autorización explícita; paquete com.elgranatlas.naturaleza.gmtest; certificado GM SHA-256 c2505873…455f; build-android-gm.cjs; no se genera en BAL-02-PRE | Autorización del propietario |
| Separación de canales | Canal GM (gmChannel:"private-build", partidas con gmTest, paquete gmtest) distinto del canal público (appId com.elgranatlas.naturaleza.beta314); nunca mezclar ahorros | Siempre |
| Juego nuevo y juegos migrados | Fixtures de §05: nuevo, V5.5.1, V5.7.0 casual/regular/intensivo, con reservas en curso | B10 |


Regla firme: **no generar APK sin autorización.** El canal GM de prueba se mantiene separado de la futura versión pública.
