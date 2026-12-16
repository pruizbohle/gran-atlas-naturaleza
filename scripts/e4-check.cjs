const assert=require('node:assert/strict'),fs=require('fs');
const {engine,floors,configs}=require('./e4-engine.cjs');
const dir='docs/bal01e4/';
function game(id){
 const {transform,preludeTransform}=engine(id);
 return require('../tests/helpers/mec01-game.cjs').make({full:true,headless:true,preludeTransform,app:transform(fs.readFileSync('www/js/app.js','utf8')).replace(/\n\}\)\(\);\s*$/, "\nwindow.testCompile=compileAtlas;\n})();")});
}
const save=(key,val)=>fs.writeFileSync(dir+key+'.json',JSON.stringify(val,null,2)+'\n');
const h=game('GEO-INTEGRAL'),g=h.g,s=g.state,e=h.window.e4;
assert.equal(g.RESEARCH_NODES.length,94);
assert.equal(e.interval(),5);
assert.equal(g.MUSEUM_DIG_SITES.length,10);
s.money=s.knowledge=1e6;
g.buyNode('metodo_1');assert.equal(e.interval(),3);
g.buyNode('metodo_2');assert.equal(e.interval(),3);
for(const [i,t] of require('../docs/bal01e4/etapas.json').entries()){
 if(i===0)continue;
 const r=g.REGIONS.find(x=>e.continent(x)===t.name&&x.id!==g.REGIONS[0].id);
 s.regionsVisited[r.id]=true;
 assert.equal(e.geo.stage(),i);
 if(i<=5){
  g.buyNode('metodo_'+(i+1));assert.equal(e.interval(),[3,2.5,1.5,1,.75,.5][i]);
 }
}
save('instalaciones',Object.keys(floors).flatMap(id=>h.x.AtlasCampMEC02.facility(id).levels.map(l=>({id,stage:floors[id][l.level-1],...l}))));
save('configuraciones',configs);
const tests=[];
for(const id of ['BASE','FIRST','GEO-INTEGRAL','R5']){
 const x=game(id),a=x.g.state;
 a.knowledge=5000;
 for(let i=0;i<25;i++){
  a.published[i]=true;
  if(i===19||i===24)for(let j=0;j<2;j++)(x.window.e4?.compile||x.window.testCompile)();
 }
 tests.push({id,points:a.prestige});
 assert.equal(a.prestige,id==='BASE'?4:id==='FIRST'?1:2);
}
save('ediciones',tests);
