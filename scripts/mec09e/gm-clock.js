const gmWallDate=globalThis.Date;
const gmWallNow=()=>gmWallDate.now();
const gmSchema=1;
const gmMaxOffset=50*365*24*3600000;
const acceptsSaveChannel=save=>save.gmTest?.schema===gmSchema &&
 Number.isSafeInteger(save.gmTest.offset) && save.gmTest.offset>=0 && save.gmTest.offset<=gmMaxOffset &&
 Number.isFinite(save.gmTest.startedAt) && Number.isSafeInteger(save.gmTest.synthetic) && save.gmTest.synthetic>=0 && Array.isArray(save.gmTest.log);
let gmOffset=0;
try {
 const previous=JSON.parse(localStorage.getItem(STORAGE_KEY));
 if(previous&&acceptsSaveChannel(previous))gmOffset=previous.gmTest.offset;
}catch(_){/* El cargador conserva y diagnostica una partida ilegible. */}
function gmSetOffset(offset){gmOffset=offset;}
const gmFresh=()=>({schema:gmSchema,offset:gmOffset,synthetic:0,startedAt:gmWallNow()+gmOffset,scenario:'inicial',log:[]});
globalThis.Date=class GMDate extends gmWallDate {
 constructor(...args){super(...(args.length?args:[gmWallNow()+gmOffset]));}
 static now(){return gmWallNow()+gmOffset;}
};
