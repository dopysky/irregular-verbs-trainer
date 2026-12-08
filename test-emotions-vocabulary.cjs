const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const ctx={window:{}};vm.createContext(ctx);
const app=fs.readFileSync(__dirname+'/app.js','utf8');
vm.runInContext(app.slice(app.indexOf('const verbs='),app.indexOf('const LEARNING_GROUPS'))+';globalThis.verbs=verbs',ctx);
vm.runInContext(fs.readFileSync(__dirname+'/vocabulary-data.js','utf8'),ctx);
const words=ctx.window.VOCABULARY_READY;
const category='Чувства и эмоции';
const wanted='proud calm worried lonely jealous guilty grateful relieved embarrassed annoyed disappointed confident curious ashamed frustrated hopeful'.split(' ');
for(const text of wanted){
  const found=words.filter(x=>x.english.trim().toLowerCase()===text);
  assert.equal(found.length,1,text+' is a single distinct built-in headword');
  assert.equal(found[0].block,category);
  assert(found[0].russian);
}
const importVocab=require('./vocabulary-import'),verb=require('./verb-vocabulary'),categories=require('./vocabulary-categories');
const state={myWordsFolder:'my',customFolders:{my:{name:'Мои слова',words:[]}},customStats:{}};
function load(){importVocab.apply(state,ctx.verbs,words);verb.apply(state,ctx.verbs);categories.apply(state);}
load();load();
const folder=Object.values(state.customFolders).filter(x=>x.name===category&&x.words.length);
assert.equal(folder.length,1);
for(const word of wanted)assert.equal(folder[0].words.filter(w=>w.word===word).length,1,word+' is placed once');
console.log(wanted.length+' individual emotion words import once into the existing category');
const personalWord={id:'w_personal',word:'delighted',translation:'в восторге',personalVocab:true};
const personalFolder={name:category,words:[personalWord]};
const existing={myWordsFolder:'my',customFolders:{my:{name:'Мои слова',words:[]},personal:personalFolder},customStats:{}};
const oldWords=words.filter(w=>!/^KFEEL/.test(w.id));
importVocab.apply(existing,ctx.verbs,oldWords);verb.apply(existing,ctx.verbs);categories.apply(existing);
const oldId=Object.keys(existing.customFolders).find(id=>existing.customFolders[id].name===category&&existing.customFolders[id].managed);
const oldWord=existing.customFolders[oldId].words[0];
existing.customStats[oldWord.id]={level:2,attempts:5};
const saved={index:1,folderId:oldId};existing.wordStudyV1={sessions:{[oldId]:saved}};
importVocab.apply(existing,ctx.verbs,words);verb.apply(existing,ctx.verbs);categories.apply(existing);
const upgraded=Object.entries(existing.customFolders).filter(([,f])=>f.name===category&&f.managed&&f.words.length);
assert.equal(upgraded.length,1);
assert.equal(upgraded[0][0],oldId);
assert.equal(upgraded[0][1].words.filter(w=>/^vocabulary_KFEEL/.test(w.id)).length,wanted.length);
assert.deepEqual(existing.customStats[oldWord.id],{level:2,attempts:5});
assert.equal(existing.wordStudyV1.sessions[oldId],saved);
assert.equal(existing.customFolders.personal,personalFolder);
assert.deepEqual(personalFolder.words,[personalWord]);
{
 const phrases={id:'vocabulary_KPM05',sourceCardId:'KPM05',word:'go through a difficult period',translation:'переживать непростой период'};
 const saved={items:[{v:{id:phrases.id},mode:'studyWord',custom:true}],index:0,folderId:'movementPhrases',wordStudy:true};
 const state={myWordsFolder:'my',customFolders:{movementPhrases:{name:'Выражения движения',sourceBlock:'Выражения движения',managed:true,words:[phrases]},personal:{name:'Выражения движения',words:[{id:'my-record'}]}},wordStudyV1:{sessions:{movementPhrases:saved}}};
 categories.apply(state);
 assert.equal(state.customFolders.movementPhrases.name,'Переносные выражения');
 assert.equal(state.customFolders.movementPhrases.words[0],phrases);
 assert.equal(state.wordStudyV1.sessions.movementPhrases,saved);
 assert.equal(state.customFolders.personal.name,'Выражения движения');
 assert.equal(categories.apply(state),false);
}
