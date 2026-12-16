# 06 · Grafo de dependencias

> **Nota BAL-01D.2.** Las dependencias de acreditación se sustituyen por requisitos de primera visita; ver 03 y 04. Texto original conservado como historia; ver `docs/bal01d2/01-informe-correcciones.md`.

Generado con `build_catalog.py` a partir del catálogo del documento 05. **Validaciones ejecutadas (todas superadas):**

- 104 nodos, **sin ciclos**.
- **Todos los nodos son alcanzables** desde una partida nueva (raíces sin dependencias: `cuaderno_1`, `prismaticos_1`, `metodo_1`, `novato`, `capacitacion_1`, `fondos_x1`).
- Ninguna dependencia apunta a un continente posterior (orden Británicas → Europa → Asia → África → Norteamérica → Sudamérica → Oceanía → Polos → Océanos → Profundos → Abisales).
- Las 10 compuertas continentales conservan su orden histórico.

## Cadena continental (compuertas)

`rutas_2` (Europa) → `asia_1` → `africa_1` → `nuevo_mundo_1` (exige Cuadrante, fabricable solo tras `n_nav_af`) → `norteamerica_1` → `sudamerica_1` → `oceania_1` → `polos_1` → `mares_superficiales_1` → `exploracion_profunda_1` → `exploracion_abisal_1`.

## Diagrama (flechas = «requiere»)

```mermaid
flowchart LR
  subgraph BR["Islas Británicas"]
    metodo_1["Método de rastreo I"]
    capacitacion_1["Capacitación profesional I"]
    novato["Contratar ayudante novato"]
    astillero["Astillero básico"]
    cuaderno_1["Cuaderno ilustrado"]
    rutas_1["Cartografía naval I"]
    prismaticos_1["Prismáticos de latón"]
    fondos_x1["Fondos científicos I · ×1"]
  end
  subgraph EU["Europa"]
    metodo_2["Método de rastreo II"]
    n_auxiliar_0["Ayudantes de la Sociedad"]
    n_cart_as["Informes de viajeros del Oriente"]
    censo_campo_1["Censo poblacional I"]
    n_comercio_1["Corresponsales de suministros"]
    n_conserv_1["Reserva de especímenes"]
    n_equip_1["Sastrería de campo"]
    casco_1["Casco aligerado"]
    n_taller_1["Banco de trabajo del naturalista"]
    masto_1["Mastozoología básica"]
    gabinete_1["Gabinete de especímenes"]
    n_museo_1["Sala de exposiciones"]
    rutas_2["Cartografía naval II"]
    prismaticos_2["Lentes calibrados"]
    ornito_1["Ornitología básica"]
    paleontologia_1["Paleontología básica"]
    grupos_1["Observación en grupo I"]
    sociedad_1["Gestión de subvenciones"]
    sociedad_2["Catálogo de notas"]
  end
  subgraph AS["Asia"]
    metodo_3["Método de rastreo III"]
    capacitacion_2["Capacitación profesional II"]
    n_auxiliar_1["Auxiliares regionales"]
    asia_1["Cartografía de Asia"]
    n_cart_af["Informes de las rutas caravaneras"]
    n_censo_as["Censo regional de Asia"]
    n_caravana_1["Caravana regional"]
    n_caravana_2["Rutas de volumen"]
    n_equip_2["Sastrería de viaje"]
    etologia_1["Etología básica"]
    herpeto_1["Herpetología básica"]
    flota_1["Segundo destacamento"]
    economia_museo_1["Economía científica del Museo"]
    grupos_2["Observación en grupo II"]
    fondos_x10["Fondos científicos II · ×10"]
  end
  subgraph AF["África"]
    metodo_4["Método de rastreo IV"]
    n_auxiliar_2["Ayudantes de campo africanos"]
    africa_1["Estudios cartográficos de África"]
    censo_campo_2["Censo poblacional II"]
    n_censo_af["Censo de sabana"]
    n_conserv_2["Conservación de campo"]
    etologia_2["Etología media"]
    masto_2["Mastozoología media"]
    n_nav_af["Tablas náuticas transatlánticas"]
    nuevo_mundo_1["Navegación al Nuevo Mundo"]
    grupos_3["Observación en grupo III"]
    n_prosp_1["Reconocimiento regional"]
    relictos_1["Archivos de historia natural"]
    n_prosp_2["Prospección geológica"]
    relictos_2["Rastreo de poblaciones singulares"]
    fondos_x100["Fondos científicos III · ×100"]
  end
  subgraph NA["Norteamérica"]
    grupos_auto_1["Patrullas de observación"]
    n_auxiliar_3["Naturalistas de la frontera"]
    norteamerica_1["Cartografía de Norteamérica"]
    n_cart_sa["Cartas del istmo"]
    n_censo_na["Censo de praderas"]
    ictio_1["Ictiología básica"]
    n_museo_2["Ala de paleontología"]
    excavaciones_1["Excavaciones coordinadas"]
    paleontologia_2["Paleontología media"]
    n_yac_na["Yacimientos de las Rocosas"]
    preparacion_fosiles_1["Laboratorio de fósiles"]
    n_montaje_na["Montaje de ejemplares mayores"]
  end
  subgraph SA["Sudamérica"]
    censo_auto_1["Censo automatizado"]
    sudamerica_1["Cartografía de Sudamérica"]
    n_cart_oc["Cartas del Pacífico"]
    n_equip_3["Impermeables de selva"]
    n_etno_sa["Observación de comportamiento avanzada"]
    herpeto_2["Herpetología media"]
    n_colec_1["Catálogo del coleccionista"]
    ornito_2["Ornitología media"]
    paleontologia_3["Paleontología avanzada"]
    n_yac_sa["Estratos sudamericanos"]
    n_prosp_3["Prospección especializada"]
  end
  subgraph OC["Oceanía"]
    oceania_1["Cartografía de Oceanía"]
    n_cart_po["Cartas polares"]
    n_equip_4["Equipo de expedición avanzada"]
    n_exp_oc["Expediciones de largo recorrido"]
    ictio_2["Ictiología media"]
    n_museo_3["Colecciones del Pacífico"]
    n_yac_oc["Yacimientos australes"]
  end
  subgraph PO["Polos"]
    n_cart_ma["Preparación oceanográfica"]
    n_polo_equip["Técnicas de campamento polar"]
    polos_1["Exploración de las regiones polares"]
    n_sociedad_po["Patrocinio de expediciones extremas"]
  end
  subgraph MA["Océanos"]
    n_cart_pr["Preparación del sondeo"]
    n_ictio_ma["Ictiología marina"]
    mares_superficiales_1["Navegación de mares superficiales"]
    n_ocean_1["Muestreo de superficie"]
    n_ocean_2["Corrientes y mareas"]
    fondos_x1000["Fondos científicos IV · ×1000"]
  end
  subgraph PR["Océanos profundos"]
    exploracion_profunda_1["Sondeo y muestreo de océanos profundos"]
    n_ocean_3["Perfiles de profundidad"]
    n_ocean_4["Redes de columna"]
  end
  subgraph AB["Fosas abisales"]
    exploracion_abisal_1["Sondeo extraordinario de fosas"]
    n_ocean_5["Instrumental hadal"]
    n_registro["Registro científico final"]
  end
  capacitacion_1 --> astillero
  astillero --> rutas_1
  metodo_1 --> metodo_2
  novato --> n_auxiliar_0
  sociedad_1 --> n_auxiliar_0
  rutas_1 --> n_cart_as
  cuaderno_1 --> censo_campo_1
  astillero --> n_comercio_1
  gabinete_1 --> n_conserv_1
  n_taller_1 --> n_equip_1
  astillero --> casco_1
  cuaderno_1 --> n_taller_1
  cuaderno_1 --> masto_1
  sociedad_1 --> gabinete_1
  gabinete_1 --> n_museo_1
  rutas_1 --> rutas_2
  prismaticos_1 --> prismaticos_2
  cuaderno_1 --> ornito_1
  astillero --> paleontologia_1
  prismaticos_1 --> grupos_1
  cuaderno_1 --> sociedad_1
  sociedad_1 --> sociedad_2
  metodo_2 --> metodo_3
  asia_1 --> metodo_3
  capacitacion_1 --> capacitacion_2
  asia_1 --> capacitacion_2
  capacitacion_2 --> n_auxiliar_1
  n_auxiliar_0 --> n_auxiliar_1
  asia_1 --> n_auxiliar_1
  rutas_2 --> asia_1
  n_caravana_1 --> n_cart_af
  asia_1 --> n_cart_af
  censo_campo_1 --> n_censo_as
  asia_1 --> n_censo_as
  asia_1 --> n_caravana_1
  n_caravana_1 --> n_caravana_2
  asia_1 --> n_caravana_2
  n_equip_1 --> n_equip_2
  asia_1 --> n_equip_2
  cuaderno_1 --> etologia_1
  asia_1 --> etologia_1
  cuaderno_1 --> herpeto_1
  asia_1 --> herpeto_1
  rutas_1 --> flota_1
  asia_1 --> flota_1
  gabinete_1 --> economia_museo_1
  asia_1 --> economia_museo_1
  grupos_1 --> grupos_2
  asia_1 --> grupos_2
  fondos_x1 --> fondos_x10
  asia_1 --> fondos_x10
  metodo_3 --> metodo_4
  africa_1 --> metodo_4
  n_auxiliar_1 --> n_auxiliar_2
  africa_1 --> n_auxiliar_2
  asia_1 --> africa_1
  censo_campo_1 --> censo_campo_2
  africa_1 --> censo_campo_2
  n_censo_as --> n_censo_af
  africa_1 --> n_censo_af
  n_conserv_1 --> n_conserv_2
  africa_1 --> n_conserv_2
  etologia_1 --> etologia_2
  africa_1 --> etologia_2
  masto_1 --> masto_2
  africa_1 --> masto_2
  africa_1 --> n_nav_af
  africa_1 --> nuevo_mundo_1
  grupos_2 --> grupos_3
  africa_1 --> grupos_3
  africa_1 --> n_prosp_1
  gabinete_1 --> relictos_1
  africa_1 --> relictos_1
  n_prosp_1 --> n_prosp_2
  africa_1 --> n_prosp_2
  relictos_1 --> relictos_2
  etologia_1 --> relictos_2
  africa_1 --> relictos_2
  fondos_x10 --> fondos_x100
  africa_1 --> fondos_x100
  grupos_3 --> grupos_auto_1
  metodo_2 --> grupos_auto_1
  norteamerica_1 --> grupos_auto_1
  n_auxiliar_2 --> n_auxiliar_3
  norteamerica_1 --> n_auxiliar_3
  nuevo_mundo_1 --> norteamerica_1
  norteamerica_1 --> n_cart_sa
  n_censo_af --> n_censo_na
  norteamerica_1 --> n_censo_na
  cuaderno_1 --> ictio_1
  norteamerica_1 --> ictio_1
  n_museo_1 --> n_museo_2
  paleontologia_2 --> n_museo_2
  norteamerica_1 --> n_museo_2
  paleontologia_1 --> excavaciones_1
  norteamerica_1 --> excavaciones_1
  paleontologia_1 --> paleontologia_2
  norteamerica_1 --> paleontologia_2
  norteamerica_1 --> n_yac_na
  excavaciones_1 --> n_yac_na
  excavaciones_1 --> preparacion_fosiles_1
  paleontologia_2 --> preparacion_fosiles_1
  norteamerica_1 --> preparacion_fosiles_1
  preparacion_fosiles_1 --> n_montaje_na
  norteamerica_1 --> n_montaje_na
  censo_campo_2 --> censo_auto_1
  metodo_3 --> censo_auto_1
  sudamerica_1 --> censo_auto_1
  norteamerica_1 --> sudamerica_1
  sudamerica_1 --> n_cart_oc
  n_equip_2 --> n_equip_3
  sudamerica_1 --> n_equip_3
  etologia_2 --> n_etno_sa
  sudamerica_1 --> n_etno_sa
  herpeto_1 --> herpeto_2
  sudamerica_1 --> herpeto_2
  n_conserv_2 --> n_colec_1
  sudamerica_1 --> n_colec_1
  ornito_1 --> ornito_2
  sudamerica_1 --> ornito_2
  paleontologia_2 --> paleontologia_3
  sudamerica_1 --> paleontologia_3
  sudamerica_1 --> n_yac_sa
  paleontologia_3 --> n_yac_sa
  n_prosp_2 --> n_prosp_3
  sudamerica_1 --> n_prosp_3
  sudamerica_1 --> oceania_1
  oceania_1 --> n_cart_po
  n_equip_3 --> n_equip_4
  oceania_1 --> n_equip_4
  oceania_1 --> n_exp_oc
  ictio_1 --> ictio_2
  oceania_1 --> ictio_2
  n_museo_2 --> n_museo_3
  oceania_1 --> n_museo_3
  n_yac_sa --> n_yac_oc
  oceania_1 --> n_yac_oc
  polos_1 --> n_cart_ma
  polos_1 --> n_polo_equip
  oceania_1 --> polos_1
  polos_1 --> n_sociedad_po
  n_ocean_1 --> n_cart_pr
  mares_superficiales_1 --> n_cart_pr
  ictio_2 --> n_ictio_ma
  mares_superficiales_1 --> n_ictio_ma
  polos_1 --> mares_superficiales_1
  mares_superficiales_1 --> n_ocean_1
  n_ocean_1 --> n_ocean_2
  mares_superficiales_1 --> n_ocean_2
  fondos_x100 --> fondos_x1000
  mares_superficiales_1 --> fondos_x1000
  mares_superficiales_1 --> exploracion_profunda_1
  exploracion_profunda_1 --> n_ocean_3
  n_ocean_3 --> n_ocean_4
  exploracion_profunda_1 --> n_ocean_4
  exploracion_profunda_1 --> exploracion_abisal_1
  exploracion_abisal_1 --> n_ocean_5
  exploracion_abisal_1 --> n_registro
```

## Rutas críticas por continente

- `asia_1`: `capacitacion_1` → `astillero` → `rutas_1` → `rutas_2` → `asia_1`
- `africa_1`: `capacitacion_1` → `astillero` → `rutas_1` → `rutas_2` → `asia_1` → `africa_1`
- `nuevo_mundo_1`: `capacitacion_1` → `astillero` → `rutas_1` → `rutas_2` → `asia_1` → `africa_1` → `nuevo_mundo_1`
- `norteamerica_1`: `capacitacion_1` → `astillero` → `rutas_1` → `rutas_2` → `asia_1` → `africa_1` → `nuevo_mundo_1` → `norteamerica_1`
- `exploracion_abisal_1`: `capacitacion_1` → `astillero` → `rutas_1` → `rutas_2` → `asia_1` → `africa_1` → `nuevo_mundo_1` → `norteamerica_1` → `sudamerica_1` → `oceania_1` → `polos_1` → `mares_superficiales_1` → `exploracion_profunda_1` → `exploracion_abisal_1`
