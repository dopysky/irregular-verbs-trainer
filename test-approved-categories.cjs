const assert=require('node:assert/strict');
const categories=require('./vocabulary-categories');
const state={myWordsFolder:'my',selectedFolder:'old',customFolders:{
 my:{name:'Мои слова',words:[{id:'personal',word:'cat',translation:'кот'}]},
 old:{name:'Старое',managed:true,sourceBlock:'Старое',words:[{id:'vocabulary_VOC0093',word:'nervous',translation:'взволнованный; испытывающий тревогу',sourceCardId:'VOC0093'},{id:'verb_vocabulary_1',verbNumber:1,preset:true},{id:'custom',word:'mine',translation:'личное'}]},
 active:{name:'Незаконченная',managed:true,sourceBlock:'Незаконченная',words:[{id:'vocabulary_VOC0001',word:'x',sourceCardId:'VOC0001'}]}
},customStats:{vocabulary_VOC0093:{level:2,attempts:5}},vocabularyImport:{entries:{VOC0093:{kind:'word',status:'imported',folderId:'old',targetId:'vocabulary_VOC0093'},VOC0001:{kind:'word',status:'imported',folderId:'active',targetId:'vocabulary_VOC0001'}}},verbVocabulary:{entries:{1:{folderId:'old',targetId:'verb_vocabulary_1'}}},wordStudyV1:{sessions:{active:{index:1}}}};
const original=JSON.stringify(state.customStats);categories.apply(state);
const find=id=>Object.entries(state.customFolders).find(([,f])=>f.words.some(w=>w.id===id));
assert.equal(find('vocabulary_VOC0093')[1].name,categories.mapping.vocabulary_VOC0093);
assert.equal(find('verb_vocabulary_1')[1].name,categories.mapping.verb_vocabulary_1);
assert.equal(find('custom')[0],'old');assert.equal(find('personal')[0],'my');
assert.equal(find('vocabulary_VOC0001')[0],'active','unfinished session keeps its folder and words');
assert.equal(JSON.stringify(state.customStats),original);assert.equal(state.wordStudyV1.sessions.active.index,1);
assert.equal(state.vocabularyImport.entries.VOC0093.folderId,find('vocabulary_VOC0093')[0]);
assert.equal(state.verbVocabulary.entries[1].folderId,find('verb_vocabulary_1')[0]);
const after=JSON.stringify(state);categories.apply(state);assert.equal(JSON.stringify(state),after,'migration is repeatable');
delete state.wordStudyV1.sessions.active;categories.apply(state);
assert.equal(find('vocabulary_VOC0001')[1].name,categories.mapping.vocabulary_VOC0001);
console.log('Approved categories preserve personal words, progress and unfinished sessions.');
const fs=require('node:fs'),vm=require('node:vm');
const ctx={window:{}};vm.createContext(ctx);
const app=fs.readFileSync('app.js','utf8'),start=app.indexOf('const verbs='),end=app.indexOf('const LEARNING_GROUPS',start);
vm.runInContext(app.slice(start,end)+';globalThis.verbs=verbs',ctx);vm.runInContext(fs.readFileSync('vocabulary-data.js','utf8'),ctx);
const imp=require('./vocabulary-import'),verb=require('./verb-vocabulary'),fresh={myWordsFolder:'my',customFolders:{my:{name:'Мои слова',words:[]}},customStats:{}};
imp.apply(fresh,ctx.verbs,ctx.window.VOCABULARY_READY);verb.apply(fresh,ctx.verbs);categories.apply(fresh);
const placed=Object.values(fresh.customFolders).flatMap(f=>(f.words||[]).filter(w=>categories.mapping[w.id]).map(w=>[w.id,f.name]));
assert.equal(placed.length,Object.keys(categories.mapping).length,'all approved words are present once');
assert.equal(new Set(placed.map(x=>x[0])).size,placed.length,'no approved word is duplicated');
for(const [id,name] of placed)assert.equal(name,categories.mapping[id],id);
const sample={id:'verb_vocabulary_1',word:'arise',translation:'возникать',verbNumber:1};
const c={state:{customFolders:{f:{name:'Тест'}},customStats:{}},selectedFolder:'f',selectedGroup:1,session:null,verbs:[],Number,Set,Map,Math,
 visibleFolderWords:()=>[sample],folderPercent:()=>0,save(){},show(){},renderQFolder(){},renderDictionary(){},finishSession(){},presentLegacyAnswer(){},nextFolderQ(){},window:{ReviewSchedule:{select(){return[]}}}};
vm.createContext(c);for(const n of ['wordStudyStatus','planWordBatch','folderModes','makeFolderItem','encodeStudySession','decodeStudySession','wordStudyStoreKey','saveWordSession','startFolderTraining']){const a=app.indexOf('function '+n+'('),b=app.indexOf('\nfunction ',a+1);vm.runInContext(app.slice(a,b),c);}
c.startFolderTraining(false,'f');assert(c.session.items.some(q=>q.mode==='verbForms'),'dictionary batches teach irregular verb forms');
