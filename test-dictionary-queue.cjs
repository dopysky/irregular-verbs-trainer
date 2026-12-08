const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {accepts}=require('./topics-core');
assert(accepts({answers:['ёлка']},'елка'));
assert(!accepts({answers:['ёлка']},'елки'));
for(const file of ['app.js','app-account-test.js']){
 const src=fs.readFileSync(file,'utf8');
 const get=n=>{const a=src.indexOf('function '+n+'('),b=src.indexOf('\nfunction ',a+1);assert(a>=0&&b>a);return src.slice(a,b)};
 const c={window:{}};vm.createContext(c);vm.runInContext(fs.readFileSync('vocabulary-data.js','utf8'),c);for(const n of ['normalize','acceptsWordMeaning','folderModes'])vm.runInContext(get(n),c);
 assert(c.acceptsWordMeaning({translation:'ёлка'},'елка'));
 assert(!c.acceptsWordMeaning({translation:'ёлка'},'елки'));
 assert(c.acceptsWordMeaning({translation:'взволнованный; испытывающий тревогу'},'взволнованный'));
 const deck=c.window.VOCABULARY_READY;
 const wardrobe=deck.find(w=>w.english==='wardrobe');
 for(const word of [{sourceCardId:wardrobe.id,word:'wardrobe',translation:wardrobe.russian},{word:'wardrobe',translation:'платяной шкаф',personalVocab:true}]){
  for(const answer of ['шкаф','шкаф для одежды','платяной шкаф'])assert(c.acceptsWordMeaning(word,answer),file+' wardrobe must accept '+answer);
  for(const answer of ['шкаф для посуды','шарф'])assert(!c.acceptsWordMeaning(word,answer));
 }
 const preposition=word=>{const card=deck.find(w=>w.english===word&&w.block==='Предлоги и расположение');return {sourceCardId:card.id,word,translation:card.russian}};
 const positives={at:['в','у','на','У.','в, у','у / в','в; у'],by:['к','до','не позднее'],until:['до','пока не','до определенного момента','до тех пор, пока','до указанного времени'],since:['с','со','с определенного момента','начиная с'],on:['на','в'],near:['около','возле','рядом с'],through:['через','сквозь'],behind:['позади','за']};
 for(const [w,answers] of Object.entries(positives))for(const a of answers)assert(c.acceptsWordMeaning(preposition(w),a),file+' should accept '+a+' for '+w);
 for(const [w,a] of [['at','в, под'],['at','у дома'],['at','место или время по контексту'],['at',''],['at','в,'],['by','мимо'],['until','после'],['until','не позднее'],['since','до определенного момента'],['on','под']])assert(!c.acceptsWordMeaning(preposition(w),a),file+' should reject '+a+' for '+w);
 assert(!c.acceptsWordMeaning({...preposition('at'),translation:'рядом'},'у'),'keeps an edited definition');
 assert(!c.acceptsWordMeaning({word:'at',translation:'рядом'},'у'),'does not change a personal word by spelling alone');
 for(const [word,translation,answer] of [
  ['since','с — начальный момент','с'],['since','с - начальный момент','со'],['since','с','с определенного момента'],
  ['until','до','до определенного момента'],['until','до – продолжение до момента','до определённого момента'],
  ['at','в; у — место или время по контексту','у'],['at','в; у','в, у']
 ])assert(c.acceptsWordMeaning({word,translation,personalVocab:true},answer),file+' saved '+word+' / '+answer);
 assert(!c.acceptsWordMeaning({word:'since',translation:'потому что'},'с'),'the causal and temporal senses remain distinct');
 assert(c.acceptsWordMeaning({word:'example',translation:'образец; пример'},'пример, образец'));
 for(const [id,v] of Object.entries(c.window.KokoraRussianAnswerVariants)){
   const card=deck.find(w=>w.id===id);
   assert.equal(card.english,v.word); assert.equal(card.russian,v.translation);
   for(const a of v.answers)assert(c.acceptsWordMeaning({sourceCardId:id,word:card.english,translation:card.russian},a));
 }
 const walk=deck.find(w=>w.id==='KPM08'), walkAnswer={sourceCardId:walk.id,word:walk.english,translation:walk.russian};
 for(const text of ['пошагово объяснять','пошаговое объяснять','объяснять пошагово','объяснять шаг за шагом','объяснить по шагам','объяснить процесс шаг за шагом'])assert(c.acceptsWordMeaning(walkAnswer,text),file+' accepts '+text);
 assert(c.acceptsWordMeaning({word:walk.english,translation:'пошагово объяснить кому-то процесс',personalVocab:true},'пошагово объяснять'));
 for(const text of ['гулять','объяснять','пошагово готовить'])assert(!c.acceptsWordMeaning(walkAnswer,text),file+' rejects '+text);
 assert(!c.acceptsWordMeaning({word:walk.english,translation:'прогуляться вместе'},'пошагово объяснять'));
 for(const folder of ['meaning-test','my'])assert(!c.folderModes(folder).includes('customListen'));
 assert(c.folderModes('irregular').includes('listen'));
 let focused=0;
 const field={getAttribute(){return null;},focus(){focused++}};
 const screen={session:{items:[{mode:'customEnToRuWrite'}],index:0},document:{querySelectorAll:()=>[field]},window:{matchMedia:()=>({matches:false}),TrainingUI:{bindReady:()=>()=>{}}},addReadyButton:()=>({}),legacyInputDispose:null};
 vm.createContext(screen);vm.runInContext(get('bindInputs'),screen);screen.bindInputs();
 assert.equal(focused,1,file+' focuses the desktop answer field');
 let touchFocused=0,inputMode='text';screen.document.querySelectorAll=()=>[{getAttribute:()=>inputMode,focus(){touchFocused++}}];screen.window.matchMedia=()=>({matches:true});screen.bindInputs();
 assert.equal(touchFocused,0,file+' does not open the opt-in system keyboard automatically');
 inputMode='none';screen.bindInputs();
 assert.equal(touchFocused,1,file+' focuses the Kokora keyboard answer immediately');
 const word={id:'w',word:'cat',translation:'кот'};
 const restore={state:{customFolders:{f:{}}},visibleFolderWords:()=>[word],verbs:[],Map,Set};vm.createContext(restore);vm.runInContext(get('decodeStudySession'),restore);
 const saved={items:[{v:{id:'w'},mode:'customListen',custom:true}],index:0,folderId:'f',wordStudy:true};
 assert.equal(restore.decodeStudySession(saved).items[0].mode,'customEnToRu');
 assert.equal(restore.decodeStudySession({...saved,answered:true}).items[0].mode,'customListen');
}
console.log('Russian ё and dictionary exercise checks passed');
