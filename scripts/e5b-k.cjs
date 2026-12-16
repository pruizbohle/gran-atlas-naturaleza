function factor(model,stage,n){
 const a=[1,.85,.85,.65,.45,.25][stage]??1;
 if(model==='A')return a;
 if(!model)return 1;
 const b=n<=100?1:n<=500?1-(n-100)*.0005:n<=1000?.8-(n-500)*.0004:n<=5000?.6-(n-1000)*.00005:.4;
 return model==='B'?b:Math.max(.4,b*(stage===5?.97:1));
}
function installK(scale,model,weight){
 const species={},stages={},sources={},s=state;
 s.bFraction??=0;
 function record(table,key,base,value){
  const r=table[key]??=[0,0,0];r[0]++;r[1]+=base;r[2]+=value;
 }
 let cursor=0;
 function pay(manual,amount,ids,at){
  const windows=window.b.windows||[];
  if(!manual)while(cursor<windows.length&&at>windows[cursor][1])cursor++;
  const src=manual?'manual':(cursor>=windows.length||at<windows[cursor][0])?'ausencia':'activo';
  const rate=manual?1:scale;
  let value=0;
  if(ids){
   const split=amount/ids.length;
   for(const id of ids){
    const st=stage(id),k=split*rate*weight(model,st,sight(id));
    record(species,id,split,k);record(stages,st,split,k);value+=k;
   }
  }else value=amount*rate;
  record(sources,src+(ids?' · encuentro':' · rastros'),amount,value);
  const micro=s.bFraction+Math.round(value*1e6);
  s.bFraction=micro%1e6;
  return Math.floor(micro/1e6);
 }
 Object.assign(window.b,{pay,species,stages,sources});
}
function knowledge(app,scale,model){
 for(const [name,ids] of [['k','null'],['knowledgeGain','selected']]){
  const re=new RegExp('const '+name+'=(Math.round[^;]+);');
  if(!re.test(app))throw Error(name);
  app=app.replace(re,'const '+name+'=window.b.pay(manual,$1,'+ids+',at);');
 }
 return app.replace(/\n\}\)\(\);\s*$/,()=> '\n('+installK+')('+scale+','+JSON.stringify(model)+','+factor+');\n})();');
}
module.exports={knowledge,factor};
