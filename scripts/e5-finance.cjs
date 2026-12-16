'use strict';
const fs=require('fs'),assert=require('assert/strict'),{game,reconcile}=require('./e5-model.cjs');
const h=game('P2',29,Date.UTC(2027,2,1)),{g}=h,s=g.state;
const stages=require('../docs/bal01e4/etapas.json');
s.money=1e6;s.knowledge=1e5;
const results=[];
for(const mult of [1,10,100,1000]){
 const id='fondos_x'+mult,node=g.RESEARCH_NODES.find(r=>r.id===id);
 const prior=s.money;
 g.spendMoneyForKnowledge(mult);
 const beforeUnlock=prior-s.money;assert.equal(beforeUnlock,mult===1?100:0);
 for(const t of stages.slice(1,node.e4Stage+1))s.regionsVisited[g.REGIONS.find(r=>h.window.e4.continent(r)===t.name&&r.id!==g.REGIONS[0].id).id]=true;
 assert.ok(g.canBuy(node));g.buyNode(id);
 const a=s.money,b=s.knowledge;
 for(let k=0;k<2;k++)g.spendMoneyForKnowledge(mult);
 assert.equal(a-s.money,200*mult);assert.equal(s.knowledge-b,140*mult);
 results.push({id,stage:stages[node.e4Stage].name,req:node.req||'—',unlockGBP:node.money,unlockK:node.knowledge,beforeUnlock,cost:(a-s.money)/2,gain:(s.knowledge-b)/2,repetitions:2});
}
reconcile(s,h.window.audit);
fs.writeFileSync('docs/bal01e5/fondos.json',JSON.stringify(results,null,2)+'\n');
