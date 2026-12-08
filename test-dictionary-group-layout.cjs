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
assert.equal(cat.mapping.verb_vocabulary_40,'Действия с вещами');
assert.equal(cat.mapping.verb_vocabulary_140,'События и обстоятельства');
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
assert.equal(membership('verb_vocabulary_40'),'Действия с вещами');
assert.equal(membership('verb_vocabulary_140'),'События и обстоятельства');
assert.deepEqual(all(),before);
assert.equal(cat.apply(state),false);
const fresh={myWordsFolder:'my',customFolders:{my:{name:'Мои слова',words:[]}}};
importer.apply(fresh,verbs,box.window.VOCABULARY_READY);
verbVocabulary.apply(fresh,verbs);
const cardsBefore=Object.keys(fresh.customFolders).flatMap(id=>importer.visibleWords(fresh,id)).map(w=>w.id).sort();
cat.apply(fresh);
const cardsAfter=Object.keys(fresh.customFolders).flatMap(id=>importer.visibleWords(fresh,id)).map(w=>w.id).sort();
assert.deepEqual(cardsAfter,cardsBefore);
assert.ok(cardsAfter.length>=585);
assert.equal(new Set(cardsAfter).size,cardsAfter.length);
console.log('10 dictionary groups, exact group coverage, all word IDs, preserved own words, progress and open sessions.');
const resolve=id=>{
 const folder=Object.values(fresh.customFolders).find(x=>x.words.some(w=>w.id===id));
 const word=folder?.words.find(w=>w.id===id);
 return [folder?.sourceBlock,word&&verbVocabulary.resolve(word,verbs)?.translation];
};
assert.deepEqual(resolve('verb_vocabulary_66'),['Движение и транспорт','уходить']);
assert.deepEqual(resolve('vocabulary_KSENSE01'),['Действия с вещами','оставлять']);
assert.deepEqual(resolve('verb_vocabulary_97'),['Природа и окружающий мир','тонуть']);
assert.equal(verbs.find(v=>v.n===66).ru,'уходить, оставлять');
assert.equal(cat.dictionaryVerbTranslation(verbs.find(v=>v.n===66)),'уходить');
assert.equal(group.groupId({managed:true,sourceBlock:'Порядок событий'}),'speech');
const styles=fs.readFileSync('dictionary-groups.css','utf8');
assert.match(styles,/#folders \.dictionary-group-items\{display:grid;grid-template-columns:minmax\(0,1fr\)/,'opened groups are always one column, even if a phone requests the desktop site');
assert.equal(cat.mapping.verb_vocabulary_86,'Описание вещей и мест');
assert.equal(cat.mapping.vocabulary_VOC0431,'Качества человека');
assert.ok(![...Object.values(fresh.customFolders)].some(f=>['Общие действия','Свойства и описание'].includes(f.sourceBlock)&&f.words.length),'old shared folders are empty in a clean account');
assert.doesNotMatch(fs.readFileSync('app.js','utf8'),/Все готовые фразы/);
assert.equal(new Set(group.groups.map(([id])=>group.icon(id))).size,10,'each topic has its own icon');
assert.match(group.icon('home'),/^<svg [^>]+aria-hidden="true"/);
assert.equal(group.icon('unknown'),'');
assert.doesNotMatch(fs.readFileSync('app.js','utf8'),/Сохранённые папки/,'do not render a separate shelf for legacy folders');
assert.doesNotMatch(styles,/--shelf-from|--shelf-to/,'no category-specific colored headers');
assert.match(styles,/\.dictionary-group>summary\{[^}]*background:transparent/,'header shares the same surface as the content');
assert.match(styles,/\.dictionary-group-items \.folder-card\{[^}]*background:transparent!important/,'child rows should not reintroduce alternating colored cards');
