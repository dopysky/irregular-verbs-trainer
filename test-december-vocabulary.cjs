const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const window = {};
const read = file => fs.readFileSync(file, 'utf8');
for (const name of ['vocabulary-data.js','vocabulary-pronunciation.js','vocabulary-import.js','verb-vocabulary.js','vocabulary-categories.js','dictionary-groups.js']) {
  vm.runInNewContext(read(name), {window});
}
const verbs = JSON.parse(read('app.js').match(/const verbs=(\[.*?\]);/s)[1]);
const cards = window.VOCABULARY_READY.filter(card=>card.id.startsWith('KDEC23'));
assert.equal(cards.length,64);
assert.equal(new Set(cards.map(card=>card.id)).size,cards.length);
const state={customFolders:{my:{name:'Личный словарь',words:[{id:'my-salmon',word:'salmon',translation:'мой перевод',personalVocab:true}]}},myWordsFolder:'my',customStats:{'my-salmon':{level:3,attempts:5}}};
const load=()=>{
  window.VocabularyImport.apply(state,verbs,window.VOCABULARY_READY);
  window.VerbVocabulary.apply(state,verbs);
  window.VocabularyCategories.apply(state);
};
load();
const folderNames=Object.values(state.customFolders).map(folder=>folder.name);
assert.equal(new Set(folderNames).size,folderNames.length,'No duplicate category names on new installation');
const count=()=>Object.values(state.customFolders).flatMap(folder=>folder.words||[]).length;
const before=count();
for(const card of cards){
  const entry=state.vocabularyImport.entries[card.id];
  assert.ok(entry,card.english);
  assert.ok(window.VocabularyPronunciation.get(card.english),card.english);
  if(card.english==='salmon')assert.equal(entry.status,'merged');
  else{
    assert.equal(entry.status,'imported',card.english);
    assert.equal(state.customFolders[entry.folderId].sourceBlock,card.block);
  }
  const copies=Object.values(state.customFolders).flatMap(folder=>folder.words||[]).filter(w=>w.word?.toLowerCase()===card.english);
  assert.equal(copies.length,card.english==='offer'?2:1,card.english);
}
assert.equal(state.customFolders.my.words[0].translation,'мой перевод');
assert.equal(state.customStats['my-salmon'].attempts,5);
assert.equal(window.VocabularyImport.isExcluded(window.VOCABULARY_READY.find(c=>c.english==='spent')),true);
assert.equal(window.VocabularyImport.isExcluded(window.VOCABULARY_READY.find(c=>c.english==='seesaw')),true);
assert.ok(window.KokoraRussianAnswerVariants.KDEC2304.answers.includes('чипсы'));
assert.ok(window.KokoraRussianAnswerVariants.KDEC2304.answers.includes('картофель фри'));
load();
assert.equal(count(),before,'Repeated imports must not duplicate words');
console.log('December vocabulary: 64 cards, dialect meanings, existing categories, pronunciation and deduplication verified.');