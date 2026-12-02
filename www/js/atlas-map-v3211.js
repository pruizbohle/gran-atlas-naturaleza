/* Viewport and selection only. Camera preferences live in the running session. */
(function(root){
'use strict';
const steps=[.4,.55,.75,1,1.25,1.5,2];
const parts=map=>({viewport:map.querySelector('.atlas-map-viewport'),board:map.querySelector('#atlasMap')});
const size=board=>board.getAttribute('viewBox').split(/\s+/).slice(2).map(Number);

function fitScale(map){
 const {viewport,board}=parts(map);
 if(!viewport||!board||!viewport.clientWidth||!viewport.clientHeight)return 1;
 const [width,height]=size(board);
 return Math.min(1,viewport.clientWidth/width,viewport.clientHeight/height);
}

function automaticScale(map){
 const {viewport,board}=parts(map);
 if(!viewport||!board||!viewport.clientWidth||!viewport.clientHeight)return 1;
 const cells=[...board.querySelectorAll('.atlas-tile')];
 if(!cells.length)return fitScale(map);
 const x=cells.map(cell=>Number(cell.dataset.x)),y=cells.map(cell=>Number(cell.dataset.y));
 const radius=root.AtlasGeography.radius,pitch=root.AtlasGeography.dx;
 const width=Math.max(...x)-Math.min(...x)+pitch;
 const height=Math.max(...y)-Math.min(...y)+2*radius;
 const availableWidth=viewport.clientWidth,availableHeight=viewport.clientHeight;
 const fit=Math.min((availableWidth-20)/width,(availableHeight-20)/height);
 const tileWidth=Math.min(84,Math.max(64,Math.min(availableWidth/5.2,availableHeight/3.5)));
 return Math.min(1.35,Math.max(fit,tileWidth/pitch));
}

function capture(map){
 const {viewport,board}=parts(map);
 const zoom=Number(map.dataset.zoom)||1;
 if(!viewport||!board)return {zoom};
 const view=viewport.getBoundingClientRect(),paper=board.getBoundingClientRect();
 return {left:viewport.scrollLeft,top:viewport.scrollTop,zoom,mode:map.dataset.camera||'auto',
  width:viewport.clientWidth,height:viewport.clientHeight,
  x:(view.left+viewport.clientWidth/2-paper.left)/zoom,
  y:(view.top+viewport.clientHeight/2-paper.top)/zoom};
}

function scale(map,value,mode){
 const {board}=parts(map);
 if(!board)return;
 const [width,height]=size(board);
 map.dataset.zoom=String(value);
 map.dataset.overview=String(value<.75);
 map.dataset.camera=mode;
 board.style.width=width*value+'px';
 board.style.height=height*value+'px';
 for(const icon of map.querySelectorAll('.atlas-overview-icon'))icon.setAttribute('transform','scale('+(.75/value)+')');
 const label=map.querySelector('[data-atlas-zoom-level]');
 if(label)label.textContent=Math.round(value*100)+'%';
 const min=fitScale(map);
 for(const button of map.querySelectorAll('[data-action="atlas-zoom"]')){
  button.disabled=button.dataset.id==='out'?value<=min+.0001:button.dataset.id==='in'&&value>=steps.at(-1);
 }
}

function centerOn(map,x,y){
 const {viewport,board}=parts(map);
 const v=viewport.getBoundingClientRect(),b=board.getBoundingClientRect(),z=Number(map.dataset.zoom);
 viewport.scrollLeft+=b.left+x*z-v.left-viewport.clientWidth/2;
 viewport.scrollTop+=b.top+y*z-v.top-viewport.clientHeight/2;
}

function centerSelection(map){
 const focus=map.querySelector('.atlas-tile.atlas-selected,.atlas-tile.atlas-actual');
 if(focus)centerOn(map,Number(focus.dataset.x),Number(focus.dataset.y));
}

function restore(map,view){
 const {viewport,board}=parts(map);
 if(!board||!viewport)return;
 const mode=view?.mode||'auto';
 const sameSize=view?.width===viewport.clientWidth&&view?.height===viewport.clientHeight;
 const value=sameSize?view.zoom:mode==='overview'?fitScale(map):mode==='manual'?Math.max(fitScale(map),view.zoom):automaticScale(map);
 scale(map,value,mode);
 if(sameSize){
  viewport.scrollLeft=view.left;
  viewport.scrollTop=view.top;
 }else if(view&&Number.isFinite(view.x)&&Number.isFinite(view.y))centerOn(map,view.x,view.y);
 else centerSelection(map);
}

let observer;
function unobserve(){
 observer?.disconnect();
 observer=null;
}
function observe(map){
 unobserve();
 const {viewport,board}=parts(map);
 if(!root.ResizeObserver||!viewport||!board)return;
 let previous=[viewport.clientWidth,viewport.clientHeight];
 observer=new root.ResizeObserver(()=>{
  const next=[viewport.clientWidth,viewport.clientHeight];
  if(!next.every(Boolean)||next.every((n,i)=>n===previous[i]))return;
  const view=capture(map);
  previous=next;
  restore(map,{...view,width:0,height:0});
 });
 observer.observe(viewport);
}

function zoom(map,direction){
 const {viewport,board}=parts(map);
 if(!viewport||!board)return;
 if(direction==='fit'){
  restore(map);
  return;
 }
 const view=capture(map),min=fitScale(map);
 const levels=[min,...steps.filter(z=>z>min+.001)];
 const value=direction==='in'?levels.find(z=>z>view.zoom+.001)||levels.at(-1):
  levels.findLast(z=>z<view.zoom-.001)||min;
 scale(map,value,value===min?'overview':'manual');
 centerOn(map,view.x,view.y);
}

const includesRegion=(tile,id)=>tile.dataset.id===id||JSON.parse(tile.dataset.regionIds||'[]').includes(id);
function center(map,id){
 const {viewport}=parts(map),tile=[...map.querySelectorAll('.atlas-tile')].find(candidate=>includesRegion(candidate,id));
 if(viewport&&tile)centerOn(map,Number(tile.dataset.x),Number(tile.dataset.y));
}
function select(map,id,html){
 for(const tile of map.querySelectorAll('.atlas-tile')){
  const selected=includesRegion(tile,id);
  if(selected)tile.dataset.id=id;
  tile.classList.toggle('atlas-selected',selected);
  tile.setAttribute('aria-pressed',String(selected));
 }
 const panel=map.querySelector('#atlasRegionPanel');
 if(panel)panel.innerHTML=html;
}
function keyboard(event,tile){const direction={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];if(!direction)return;const root=tile.closest('.atlas-game'),b=tile.getBoundingClientRect(),cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2;let next=null,score=Infinity;for(const candidate of root.querySelectorAll('.atlas-tile')){if(candidate===tile)continue;const c=candidate.getBoundingClientRect(),dx=(c.left+c.right)/2-cx,dy=(c.top+c.bottom)/2-cy,along=dx*direction[0]+dy*direction[1],across=Math.abs(dx*direction[1]-dy*direction[0]);if(along<=1)continue;const cost=along+across*2;if(cost<score){next=candidate;score=cost;}}event.preventDefault();if(next){next.focus({preventScroll:true});next.dispatchEvent(new MouseEvent('click',{bubbles:true}));center(root,next.dataset.id);}}
const api=Object.freeze({capture,restore,zoom,center,select,keyboard,fitScale,automaticScale,observe,unobserve});root.AtlasMap=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
