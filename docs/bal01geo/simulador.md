# BAL-01B.2 · Políticas y trazabilidad

Se conserva la configuración de los seis perfiles y se comparan las tres políticas primero en el regular. Calendario y azar del motor usan semillas separadas. La sesión conserva 8–12 minutos y 3–4 aperturas. La matriz de Claudio cita una primera sesión de 15–20 minutos.

- **Original** conserva la prioridad histórica. Sirve de control cruzado contra BAL-01B.
- **Equilibrada** revisa las acciones de Cuaderno elegibles, en lugar de detenerse ante la ficha mejor posicionada si esa ficha no puede avanzar. Alterna prioridades entre estudio, ascenso, investigación, fabricación y mejoras.
- **Geográfica** privilegia mapas y útiles, investiga acreditaciones accesibles, prioriza rutas Norte y Alpes cuando se habilitan y permite cambiar a regiones accesibles con fauna pendiente. Estas reglas son aproximaciones a decisiones humanas. La política usa el catálogo de opciones, no el resultado futuro de tiradas.

La sonda rodea `encounter` únicamente dentro del arnés. Registra intentos invocados, encuentros, encuentros con varias especies, individuos acreditados y delta de conocimiento dentro de la llamada. Un intervalo sin candidatos puede saltarse sin invocar `encounter`. La sonda no cuenta esos saltos como intentos. El conocimiento observado incluye otros efectos que se produzcan dentro de la llamada. Gastos, subvenciones, expediciones y otras fuentes necesitan su propia conciliación si se quiere explicar el saldo al céntimo. Las acciones ajenas a Campo registran hora, sesión, región, saldo y resultado; sigue pendiente instrumentar el motivo y la identidad específica de cada transacción y modo.

Verifiqué dos recargas usando una partida ordinaria con una excavación iniciada mediante el motor. Después de 24 horas seguía sin reclamar. La reclamación surtió efecto una vez y la segunda recarga conservó la liquidación. La compilación analizada declara 8 horas de límite; esta prueba no mide la producción pasiva perdida. La campaña principal conserva la misma instancia entre sesiones. Los checkpoints siguen siendo observaciones agregadas y carecen del cierre de estado interno necesario para reanudar exactamente una trayectoria.

```sh
node scripts/bal01-geo.cjs
node scripts/bal01-geo-reload.cjs
node scripts/bal01-geo-run.cjs /tmp/regular-original.json original 29 7
node scripts/bal01-geo-run.cjs /tmp/regular-equilibrada.json equilibrada 29 7
node scripts/bal01-geo-run.cjs /tmp/regular-geografica.json geografica 29 7
python3 scripts/bal01-geo-report.py /ruta/a/corridas docs/bal01geo
```
