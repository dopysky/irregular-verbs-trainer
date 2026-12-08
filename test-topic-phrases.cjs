const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const categories=require('./vocabulary-categories'),importer=require('./vocabulary-import'),verb=require('./verb-vocabulary');
const ctx={window:{VocabularyCategories:categories,VocabularyImport:importer,VerbVocabulary:verb,VerbSemanticGroups:require('./verb-semantic-groups')},state:{myWordsFolder:'my',customFolders:{my:{name:'Мои слова',words:[]}},customStats:{}}};
vm.createContext(ctx);
const app=fs.readFileSync('app.js','utf8');
vm.runInContext(app.slice(app.indexOf('const verbs='),app.indexOf('const LEARNING_GROUPS'))+';globalThis.verbs=verbs',ctx);
vm.runInContext(fs.readFileSync('vocabulary-data.js','utf8'),ctx);
importer.apply(ctx.state,ctx.verbs,ctx.window.VOCABULARY_READY);verb.apply(ctx.state,ctx.verbs);categories.apply(ctx.state);
for(const n of ['semanticGroup','visibleFolderWords','dictionaryCategoryEntries']){
 const a=app.indexOf('function '+n+'('),b=app.indexOf('\nfunction ',a+1);
 vm.runInContext(app.slice(a,b),ctx);
}
const byName=n=>Object.keys(ctx.state.customFolders).find(id=>ctx.state.customFolders[id].name===n);
const ids=words=>Array.from(words,w=>w.sourceCardId);
const emotion=byName('Чувства и эмоции'),money=byName('Деньги и покупки'),ready=byName('Готовые фразы');
const emotionPractice=categories.topicPhrasePracticeId(ctx.state,emotion);
const moneyPractice=categories.topicPhrasePracticeId(ctx.state,money);
assert.equal(categories.topicPhraseParent(ctx.state,emotionPractice),emotion);
assert.equal(categories.topicPhrasePracticeId(ctx.state,ready),null,'general phrases should not include a duplicate button');
assert.deepEqual(ids(ctx.visibleFolderWords(emotionPractice)).sort(),['KPM05','KPM10','KPM11']);
assert.deepEqual(ids(ctx.visibleFolderWords(moneyPractice)).sort(),['KPM01','KPM02']);
assert(ctx.visibleFolderWords(emotion).every(w=>!String(w.sourceCardId).startsWith('KPM')));
assert(ctx.visibleFolderWords(money).every(w=>!String(w.sourceCardId).startsWith('KPM')));
assert.equal(ids(ctx.visibleFolderWords(ready)).filter(id=>String(id).startsWith('KPM')).length,12);
assert.equal(Object.values(ctx.state.customFolders).flatMap(f=>f.words).filter(w=>String(w.sourceCardId).startsWith('KPM')).length,12,'no duplicated cards');
assert.equal(Object.keys(ctx.window.KokoraPhrasePracticeTopics).length,27);
assert.equal(ctx.window.KokoraPhrasePracticeTopics.KPM08,'Общение и отношения');
assert.equal(ctx.window.KokoraPhrasePracticeTopics.KPM06,'Общение и отношения');
assert(!ctx.state.customFolders[emotionPractice],'virtual diagnostic training is not a second folder');
console.log('Topic phrase trainings have a separate queue and shared word IDs.');
const themeItems=Object.keys(ctx.state.customFolders).flatMap(id=>{
 const topic=categories.topicPhrasePracticeId(ctx.state,id);
 return topic?ids(ctx.visibleFolderWords(topic)):[];
});
assert.equal(themeItems.length,27,'every built-in phrase belongs to one topical training');
assert.equal(new Set(themeItems).size,27,'topic queues use one shared vocabulary card each');
const personal={name:'Чувства и эмоции',words:[{id:'p',word:'glad',translation:'радостный'}]};
ctx.state.customFolders.personal=personal;
assert.equal(categories.topicPhrasePracticeId(ctx.state,'personal'),null);
