'use strict';
// BAL-02 B3: las pruebas históricas del Campamento parten de una partida que ya visitó todas las etapas.
// Los rechazos por etapa no visitada se comprueban en tests/bal02-b3.test.cjs.
module.exports=(h,skip=[])=>{const s=h.g.state;s.regionsVisited??={};// Una región por continente: alcanza todas las etapas sin agotar las regiones por visitar.
 const done=new Set(skip);for(const r of h.g.REGIONS.slice(1))if(!done.has(r.continent)){done.add(r.continent);s.regionsVisited[r.id]=true;}return h;};
