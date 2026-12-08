const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const cat=require('./vocabulary-categories'),importer=require('./vocabulary-import'),verbVocabulary=require('./verb-vocabulary');
const group=require('./dictionary-groups');
const box={window:{}};vm.runInNewContext(fs.readFileSync('vocabulary-data.js','utf8'),box);
const verbs=JSON.parse(fs.readFileSync('app.js','utf8').split('\n')[0].slice(12,-1));
assert.equal(group.groups.length,10);
for(const category of new Set([...Object.values(cat.mapping),'Город и услуги','Путешествия'])){
 if(['Готовые фразы','Общие действия','Свойства и описание'].includes(category))continue;
 assert.ok(group.groupId({managed:true,sourceBlock:category}),category);
}
assert.equal(group.groupId({name:'Дом и быт',managed:false}),null);
assert.equal(cat.mapping.vocabulary_VOC0379,'Качества человека');
assert.equal(cat.mapping.vocabulary_VOC0092,'Характер и поведение');
assert.equal(cat.mapping.verb_vocabulary_40,'Вещи и предметы');
assert.equal(cat.mapping.verb_vocabulary_140,'Общие действия');
assert.equal(cat.mapping.vocabulary_VOC0173,'Предлоги');
// Validate existing IDs, all personal records, progress and an in-flight queue exactly.
const personal={id:'w_my_learning',word:'brisk',translation:'бодрый',personalVocab:true};
const keep={id:'w_keep_in_traits',word:'bold',translation:'смелый',personalVocab:true};
const record=(id,sourceCardId,word,translation)=>({id,sourceCardId,word,translation,preset:true});
const state={myWordsFolder:'my',selectedFolder:'chars',customFolders:{
 my:{name:'Мои слова',words:[personal]},
 chars:{name:'Характер и поведение',managed:true,sourceBlock:'Характер и поведение',words:[record('vocabulary_VOC0379','VOC0379','kind','добрый'),keep]},
 actions:{name:'Общие действия',managed:true,sourceBlock:'Общие действия',words:[{id:'verb_vocabulary_40',verbNumber:40,preset:true},{id:'verb_vocabulary_140',verbNumber:140,preset:true}]},
},customStats:{vocabulary_VOC0379:{level:2,attempts:5},w_my_learning:{level:1}},wordStudyV1:{sessions:{actions:{items:[{v:{id:'verb_vocabulary_40'},custom:true,mode:'customRuToEn'}],index:0}}}};
const all=()=>Object.values(state.customFolders).flatMap(f=>f.words.map(w=>w.id)).sort();
const membership=id=>Object.values(state.customFolders).find(f=>f.words.some(w=>w.id===id))?.sourceBlock;
const before=all(),progress=JSON.stringify(state.customStats),sessions=JSON.stringify(state.wordStudyV1);
cat.apply(state);
assert.deepEqual(all(),before);
assert.equal(membership(keep.id),'Характер и поведение');
assert.equal(membership('vocabulary_VOC0379'),'Качества человека');
assert.equal(membership('verb_vocabulary_40'),'Общие действия');
assert.equal(membership('verb_vocabulary_140'),'Общие действия');
assert.equal(JSON.stringify(state.customStats),progress);
assert.equal(JSON.stringify(state.wordStudyV1),sessions);
delete state.wordStudyV1.sessions.actions;
cat.apply(state);
assert.equal(membership('verb_vocabulary_40'),'Вещи и предметы');
assert.equal(membership('verb_vocabulary_140'),'Общие действия');
assert.deepEqual(all(),before);
assert.equal(cat.apply(state),false);
const fresh={myWordsFolder:'my',customFolders:{my:{name:'Мои слова',words:[]}}};
importer.apply(fresh,verbs,box.window.VOCABULARY_READY);
verbVocabulary.apply(fresh,verbs);
const cardsBefore=Object.keys(fresh.customFolders).flatMap(id=>importer.visibleWords(fresh,id)).map(w=>w.id).sort();
cat.apply(fresh);
const cardsAfter=Object.keys(fresh.customFolders).flatMap(id=>importer.visibleWords(fresh,id)).map(w=>w.id).sort();
assert.deepEqual(cardsAfter,cardsBefore);
assert.equal(cardsAfter.length,585);
assert.equal(new Set(cardsAfter).size,585);
console.log('10 dictionary groups, exact group coverage, 585 word IDs, preserved own words, progress and open sessions.');
