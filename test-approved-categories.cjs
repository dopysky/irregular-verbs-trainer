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
c.startFolderTraining(false,'f');assert(c.session.items.every(q=>q.mode!=='verbForms'),'ordinary dictionary does not ask for irregular forms');
c.startFolderTraining(false,'meaning-actions');assert(c.session.items.some(q=>q.mode==='verbForms'),'dedicated irregular categories still teach the forms');
const health='Здоровье и самочувствие', actions='Общие действия';
const allergy={id:'vocabulary_VOC0007',word:'allergy',translation:'аллергия',sourceCardId:'VOC0007'};
const legacyAction={id:'personal-in-managed-action',word:'do the dishes',translation:'мыть посуду',personalVocab:true};
const running={index:2,folderId:'legacyAction'};
const regression={
 myWordsFolder:'my',selectedFolder:'legacyAction',
 customFolders:{
  oldHealth:{name:'Чувства и характер',sourceBlock:'Чувства и характер',managed:true,words:[allergy]},
  legacyAction:{name:'Действия',sourceBlock:'Действия',managed:true,words:[legacyAction]},
  approvedAction:{name:actions,sourceBlock:actions,managed:true,words:[{id:'vocabulary_VOC0362',word:'accept',sourceCardId:'VOC0362'}]},
  userAction:{name:'Действия',words:[{id:'other',word:'to act'}]}
 },
 customStats:{[allergy.id]:{level:3,attempts:6},[legacyAction.id]:{level:2,attempts:2}},
 vocabularyImport:{entries:{VOC0007:{folderId:'oldHealth',targetId:allergy.id}}},
 wordStudyV1:{sessions:{'review:oldHealth':{index:1,folderId:'oldHealth'},legacyAction:running}}
};
const stableStats=JSON.stringify(regression.customStats);
const allergyCard=ctx.window.VOCABULARY_READY.find(c=>c.id==='VOC0007');
assert.equal(allergyCard.block,health,'new imports file allergy in health from the start');
categories.apply(regression);
assert.equal(regression.customFolders.oldHealth?.words.some(w=>w.id===allergy.id)??false,false);
const healthFolder=regression.vocabularyImport.entries.VOC0007.folderId;
assert.equal(regression.customFolders[healthFolder].name,health);
assert.equal(regression.customFolders[healthFolder].words.filter(w=>w.id===allergy.id).length,1);
assert.equal(regression.wordStudyV1.sessions['review:oldHealth'].folderId,'oldHealth');
const managedActions=Object.entries(regression.customFolders).filter(([,f])=>f.managed&&/действия$/i.test(f.name)&&f.words.length);
assert.equal(managedActions.length,1);
assert.equal(managedActions[0][1].name,actions);
assert(managedActions[0][1].words.some(w=>w.id===legacyAction.id));
assert(Object.values(regression.customFolders).some(f=>f.sourceBlock==='Общение и отношения'&&f.words.some(w=>w.id==='vocabulary_VOC0362')));
assert.equal(regression.wordStudyV1.sessions.legacyAction,running,'the effective folder keeps its active session');
assert.equal(regression.customFolders.userAction.words[0].id,'other','leave same-named personal folders alone');
assert.equal(JSON.stringify(regression.customStats),stableStats);
assert.equal(Object.values(fresh.customFolders).filter(f=>f.managed&&/действия$/i.test(f.name)&&f.words.length).length,0);
assert(!Object.values(fresh.customFolders).some(f=>/неопредел[её]нные слова/i.test(f.name)));
const afterRegression=JSON.stringify(regression);
categories.apply(regression);assert.equal(JSON.stringify(regression),afterRegression,'focused migrations are repeatable');
const dualSessions={customFolders:{
 actions:{name:actions,sourceBlock:actions,managed:true,words:[{id:'one'}]},
 old:{name:'Действия',sourceBlock:'Действия',managed:true,words:[{id:'two'}]},
},wordStudyV1:{sessions:{actions:{index:1},'retry:old':{index:2}}}};
categories.apply(dualSessions);
assert.equal(dualSessions.wordStudyV1.sessions['retry:old'].index,2);
assert.equal(dualSessions.customFolders.old.words[0].id,'two');
delete dualSessions.wordStudyV1.sessions['retry:old'];categories.apply(dualSessions);
assert.equal(dualSessions.customFolders.old,undefined);
assert.deepEqual(dualSessions.customFolders.actions.words.map(w=>w.id),['one','two']);

// Previously saved sessions from the old source category must not keep
// scheduling editorially moved entries. Keep the score, history and word IDs.
const oldCategory='Чувства и характер';
const movedCards=[['VOC0076','coincidence','совпадение','События и обстоятельства'],['VOC0078','surprise','сюрприз','События и обстоятельства']];
const oldWords=movedCards.map(([id,word,translation])=>({id:'vocabulary_'+id,word,translation,sourceCardId:id}));
const studyItem=(id)=>({mode:'studyWord',v:{id},custom:true});
const saved={wordStudy:true,folderId:'legacyFeelings',index:1,score:1,answered:false,initialIds:['keep',...oldWords.map(w=>w.id)],initialCount:3,completedIds:['keep'],items:[studyItem('keep'),...oldWords.map(w=>studyItem(w.id)),studyItem('keep')]};
const legacyState={myWordsFolder:'my',customFolders:{legacyFeelings:{name:oldCategory,sourceBlock:oldCategory,managed:true,words:[...oldWords,{id:'keep',word:'happy',translation:'счастливый',personalVocab:true}]}},customStats:{[oldWords[0].id]:{level:2,attempts:5}},wordStudyV1:{sessions:{legacyFeelings:saved}}};
const oldStats=JSON.stringify(legacyState.customStats);
categories.apply(legacyState);
for(const [i,[id,,,target]] of movedCards.entries()){
 assert.equal(ctx.window.VOCABULARY_READY.find(c=>c.id===id).block,target);
 assert.equal(legacyState.customFolders.legacyFeelings.words.some(w=>w.id===oldWords[i].id),false);
 assert.equal(Object.values(legacyState.customFolders).find(f=>f.words.some(w=>w.id===oldWords[i].id)).name,target);
}
assert.equal(JSON.stringify(legacyState.customStats),oldStats);
const resumed=categories.reconcileSavedSession(legacyState,saved);
assert.deepEqual(resumed.items.map(q=>q.v.id),['keep','keep']);
assert.deepEqual(resumed.initialIds,['keep']);
assert.equal(resumed.index,1);
assert.equal(resumed.score,1);
assert.deepEqual(resumed.completedIds,['keep']);
assert.equal(saved.items.length,4,'leave original saved snapshot untouched');
const response={ok:true};
const answeredCurrent=categories.reconcileSavedSession(legacyState,{...saved,answered:true,response});
assert.equal(answeredCurrent.items[1].v.id,oldWords[0].id,'do not replace already graded current question');
assert.equal(answeredCurrent.response,response);
assert.equal(answeredCurrent.items.length,3);
assert.equal(categories.reconcileSavedSession(legacyState,{...saved,folderId:'my'}).items.length,4);
const retiredWords=[
 {id:'vocabulary_VOC0003',word:'at least',translation:'по меньшей мере',sourceCardId:'VOC0003'},
 {id:'verb_vocabulary_53',verbNumber:53,preset:true},
 {id:'my-saved-word',word:'idea',translation:'идея',personalVocab:true}
];
const retiredState={myWordsFolder:'my',customFolders:{my:{words:[]},dis:{name:'Для обсуждения',sourceBlock:'Для обсуждения',managed:true,words:[retiredWords[0],retiredWords[2]]},sense:{name:'Восприятие и чувства',sourceBlock:'Восприятие и чувства',managed:true,words:[retiredWords[1]]},personal:{name:'Для обсуждения',words:[{id:'separate'}]}},wordStudyV1:{sessions:{dis:{index:0,folderId:'dis',wordStudy:true,items:[studyItem(retiredWords[0].id),studyItem(retiredWords[2].id)]}}}};
assert(categories.isRetiredFolder(retiredState.customFolders.dis));
assert(!categories.isRetiredFolder(retiredState.customFolders.personal));
const retiredSnapshot=retiredState.wordStudyV1.sessions.dis;
categories.apply(retiredState);
assert.equal(retiredState.customFolders.dis.words.length,0);
assert.deepEqual(categories.reconcileSavedSession(retiredState,retiredSnapshot).items,[]);
assert(retiredState.customFolders.my.words.some(w=>w.id==='my-saved-word'));
assert(retiredState.customFolders.personal.words.some(w=>w.id==='separate'));
assert(Object.values(retiredState.customFolders).find(f=>f.words.some(w=>w.id===retiredWords[0].id)).name==='Количество и сравнение');
assert(Object.values(retiredState.customFolders).find(f=>f.words.some(w=>w.id===retiredWords[1].id)).name==='Описание вещей и мест');
const travelWords=Object.values(fresh.customFolders).find(f=>f.name==='Путешествия').words;
assert.equal(travelWords.length,24);
assert.equal(new Set(travelWords.map(w=>w.word)).size,24);
assert(!Object.values(fresh.customFolders).some(f=>categories.isRetiredFolder(f)&&f.words.length));
const freshTech=Object.values(fresh.customFolders).find(f=>f.name==='Техника и интернет').words;
const freshCity=Object.values(fresh.customFolders).find(f=>f.name==='Город и услуги').words;
assert.equal(freshTech.length,20);
assert.equal(freshCity.length,20);
for(const [list,c] of [[freshTech,'Техника и интернет'],[freshCity,'Город и услуги']])assert.equal(list.length,new Set(list.map(w=>w.word)).size,c);
