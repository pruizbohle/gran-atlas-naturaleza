(function(root){
'use strict';
const categories=Object.freeze({
 all:'Todos',materials:'Materiales',animals:'Animales',fossils:'Fósiles',
 components:'Componentes',collectibles:'Coleccionables',keys:'Objetos clave',artifacts:'Artefactos'
});
const keyItems=new Set(['polar_coat','sounding_kit','oceanic_quadrant']);
const fossilItems=new Set(['fossil_fragment','fossil_amber']);
function category(id,item={}){
 const science=root.AtlasMEC06;
 if(science?.ARTIFACTS[id])return 'artifacts';
 if(item.slot)return 'equipment';
 if(root.AtlasMEC03Catalog?.pieces[id]||item.kind==='regional'||item.kind==='beta')return 'collectibles';
 if(keyItems.has(id)||/_map(?:_piece)?$/.test(id))return 'keys';
 if(science?.COMPONENTS[id])return 'components';
 if(item.kind==='fossil'||fossilItems.has(id))return 'fossils';
 if(item.kind==='animal'||id==='animal_trace')return 'animals';
 return 'materials';
}
root.AtlasInventoryF={categories,category};
})(globalThis);
