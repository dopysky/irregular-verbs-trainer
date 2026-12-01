const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {accepts}=require('./topics-core');
assert(accepts({answers:['ёлка']},'елка'));
assert(!accepts({answers:['ёлка']},'елки'));
for(const file of ['app.js','app-account-test.js']){
 const src=fs.readFileSync(file,'utf8');
 const get=n=>{const a=src.indexOf('function '+n+'('),b=src.indexOf('\nfunction ',a+1);assert(a>=0&&b>a);return src.slice(a,b)};
 const c={};vm.createContext(c);for(const n of ['normalize','acceptsWordMeaning','folderModes'])vm.runInContext(get(n),c);
 assert(c.acceptsWordMeaning({translation:'ёлка'},'елка'));
 assert(!c.acceptsWordMeaning({translation:'ёлка'},'елки'));
 assert(c.acceptsWordMeaning({translation:'взволнованный; испытывающий тревогу'},'взволнованный'));
 for(const folder of ['meaning-test','my'])assert(!c.folderModes(folder).includes('customListen'));
 assert(c.folderModes('irregular').includes('listen'));
 let focused=0;
 const field={focus(){focused++}};
 const screen={session:{items:[{mode:'customEnToRuWrite'}],index:0},document:{querySelectorAll:()=>[field]},window:{matchMedia:()=>({matches:false}),TrainingUI:{bindReady:()=>()=>{}}},addReadyButton:()=>({}),legacyInputDispose:null};
 vm.createContext(screen);vm.runInContext(get('bindInputs'),screen);screen.bindInputs();
 assert.equal(focused,1,file+' focuses the desktop answer field');
 let touchFocused=0;screen.document.querySelectorAll=()=>[{focus(){touchFocused++}}];screen.window.matchMedia=()=>({matches:true});screen.bindInputs();
 assert.equal(touchFocused,0,file+' does not open the mobile keyboard automatically');
 const word={id:'w',word:'cat',translation:'кот'};
 const restore={state:{customFolders:{f:{}}},visibleFolderWords:()=>[word],verbs:[],Map,Set};vm.createContext(restore);vm.runInContext(get('decodeStudySession'),restore);
 const saved={items:[{v:{id:'w'},mode:'customListen',custom:true}],index:0,folderId:'f',wordStudy:true};
 assert.equal(restore.decodeStudySession(saved).items[0].mode,'customEnToRu');
 assert.equal(restore.decodeStudySession({...saved,answered:true}).items[0].mode,'customListen');
}
console.log('Russian ё and dictionary exercise checks passed');
