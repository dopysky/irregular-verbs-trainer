const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8');
const window={};
for(const name of ['vocabulary-data.js','vocabulary-pronunciation.js','vocabulary-import.js','verb-vocabulary.js','vocabulary-categories.js','dictionary-groups.js'])vm.runInNewContext(read(name),{window});
assert.ok(fs.existsSync('airport-vocabulary.js'),'approved airport vocabulary and artwork metadata must exist');
assert.doesNotMatch(read('airport-vocabulary.js'),/libfile_/,'private Library source IDs must never be embedded in the public site');
vm.runInNewContext(read('airport-vocabulary.js'),{window});
const api=window.KokoraAirport, cards=window.VOCABULARY_READY.filter(x=>x.id.startsWith('KAIR'));
assert.ok(cards.length>=60);
assert.equal(new Set(cards.map(x=>x.id)).size,cards.length);
assert.equal(api.imageCount(),64);
const allIds=window.VOCABULARY_READY.map(c=>c.id);
assert.equal(new Set(allIds).size,allIds.length);
const excluded=['water please','water, please',"i'll have the chicken, please",'mineral water','be born','emperor','poet'];
assert.ok(!cards.some(c=>excluded.includes(c.english.toLowerCase())));
assert.ok(cards.some(c=>c.english==='No ice, please'));
for(const c of cards){
 assert.ok(c.sources&&c.example&&c.exampleRu&&c.english&&c.russian);
 assert.ok(window.VocabularyPronunciation.get(c.english),c.english+' IPA');
 assert.ok(api.detailsFor({sourceCardId:c.id,word:c.english,translation:c.russian}),c.english+' artwork');
}
for(const v of Object.values(api.artwork))assert.ok(fs.existsSync(v.image),v.image);
const verbs=JSON.parse(read('app.js').split('\n')[0].slice(12,-1));
const state={customFolders:{my:{name:'Мои слова',words:[]}},myWordsFolder:'my',customStats:{'vocabulary_KTR09':{level:3,attempts:6}}};
const load=()=>{window.VocabularyImport.apply(state,verbs,window.VOCABULARY_READY);window.VerbVocabulary.apply(state,verbs);window.VocabularyCategories.apply(state)};
load();
const folder=Object.entries(state.customFolders).find(([id,f])=>f.name==='Аэропорт и перелёт');
assert.ok(folder);assert.equal(window.KokoraDictionaryGroups.groupId(folder[1]),'travel');
const wordIds=()=>Object.values(state.customFolders).flatMap(f=>f.words||[]).map(w=>w.id);
const initial=wordIds();
const categoryNames=Object.values(state.customFolders).map(f=>f.name);
assert.equal(new Set(categoryNames).size,categoryNames.length,'new rows must not create parallel category names');
for(const c of cards)assert.equal(state.customFolders[state.vocabularyImport.entries[c.id].folderId]?.sourceBlock,c.block,c.english+' category');
assert.ok(cards.every(c=>/\p{Script=Cyrillic}/u.test(c.russian)&&/\p{Script=Cyrillic}/u.test(c.exampleRu)),'all new cards have Russian translation and example');
assert.equal(new Set(initial).size,initial.length);
const list=api.folderRecords(state,folder[0],window.VocabularyImport.visibleWords(state,folder[0]));
for(const id of ['KTR02','KTR03','KTR04','KTR05','KTR06','KTR07','KTR08','KTR09','KTR10','KTR11','KTR18']){
 const canonical=state.vocabularyImport.entries[id].targetId;
 assert.equal(list.filter(r=>r.id===canonical).length,1,id+' shared canonical ID');
 assert.equal(initial.filter(x=>x===canonical).length,1,id+' only one stored card');
}
load();assert.equal(wordIds().length,initial.length);
assert.equal(state.customStats.vocabulary_KTR09.attempts,6);
assert.ok(api.acceptsEnglish({sourceCardId:'KTR09',word:'carry-on baggage',translation:'ручная кладь'},'hand luggage'));
assert.ok(!api.acceptsEnglish({sourceCardId:'KTR09',word:'carry-on baggage',translation:'ручная кладь'},'luggage'));
for(const file of ['app.js','app-account-test.js']) {
 assert.match(read(file),/KokoraAirport\?\.folderRecords/);
 assert.match(read(file),/airportCardDetails\(v\)/);
}
console.log('Airport vocabulary: image assets, canonical reuse, idempotency, aliases, category and preserved progress verified.');
