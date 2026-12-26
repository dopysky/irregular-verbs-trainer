const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=name=>fs.readFileSync(name,'utf8');
const source=(app,name)=>{const a=app.indexOf('function '+name+'('),b=app.indexOf('\nfunction ',a+1);assert(a>=0&&b>a,name);return app.slice(a,b);};
const ids=[10,14,22,27,40,54,56,58,70,71,142,143,87,95,105,108,109,113,121,123,133].map(n=>'verb_vocabulary_'+n).concat('vocabulary_KSENSE01');
assert.ok(fs.existsSync('action-vocabulary-art.js'),'approved action illustration lookup must exist');
const window={};for(const file of ['vocabulary-data.js','vocabulary-pronunciation.js','vocabulary-import.js','verb-vocabulary.js','vocabulary-categories.js','airport-vocabulary.js','action-vocabulary-art.js'])vm.runInNewContext(read(file),{window});
const api=window.KokoraActionArtwork;
const verbs=JSON.parse(read('app.js').split('\n')[0].slice(12,-1));
const state={customFolders:{my:{name:'Мои слова',words:[]}},myWordsFolder:'my',v:{22:{level:2,attempts:7}},customStats:{verb_vocabulary_22:{level:1,attempts:4},vocabulary_KSENSE01:{level:3,attempts:9}}};
const load=()=>{window.VocabularyImport.apply(state,verbs,window.VOCABULARY_READY);window.VerbVocabulary.apply(state,verbs);window.VocabularyCategories.apply(state)};load();
state.customFolders.my.words.push({id:'personal_copy',word:'leave',translation:'оставлять',personalVocab:true});
const entries=Object.entries(state.customFolders);const [folderId,folder]=entries.find(([,f])=>f.name==='Действия с вещами');
const words=folder.words.map(w=>window.VerbVocabulary.resolve(w,verbs,window.VocabularyPronunciation));
assert.equal(words.length,25);assert.equal(ids.length,22);
const art=words.filter(v=>api.detailsFor(v));assert.deepEqual(Array.from(art,v=>v.id).sort(),ids.sort());
for(const v of art){const item=api.detailsFor(v);assert.equal(item.english,v.word);assert.ok(item.example&&item.exampleRu);assert.match(item.image,/^assets\/vocabulary\/actions\/.+\.webp$/);assert.ok(fs.existsSync(item.image),item.image);}
assert.equal(api.detailsFor({id:'verb_vocabulary_66',word:'leave',translation:'уходить',verbNumber:66}),null);
assert.equal(api.detailsFor({id:'personal_copy',word:'leave',translation:'оставлять',personalVocab:true}),null);
for(const id of ['vocabulary_KAIR052','vocabulary_KAIR058','vocabulary_KAIR060']){const v=words.find(v=>v.id===id);assert(v);assert(!api.detailsFor(v));assert(window.KokoraAirport.detailsFor(v),id+' old image retained');}
const snapshot=JSON.stringify({v:state.v,stats:state.customStats,words:Object.values(state.customFolders).flatMap(f=>f.words).map(w=>w.id)});load();assert.equal(JSON.stringify({v:state.v,stats:state.customStats,words:Object.values(state.customFolders).flatMap(f=>f.words).map(w=>w.id)}),snapshot,'migration must not change existing progress or IDs');
const htmlEscape=x=>String(x??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
for(const file of ['app.js','app-account-test.js']){
  const app=read(file);let received;
  const ctx={window,htmlEscape,session:{folderId,index:0,items:[{}]},verbs,document:{querySelector:()=>null,querySelectorAll:()=>[]},setPracticeActions(){},stopPronunciation(){},playFeedbackSound(){},showAnswerCard(...args){received=args},formsBlock:()=>'<div>FORMS</div>'};
  vm.createContext(ctx);for(const n of ['airportCardDetails','answerCardHtml','presentLegacyAnswer'])vm.runInContext(source(app,n),ctx);
  const catchWord=words.find(v=>v.id==='verb_vocabulary_22');
  for(const v of art){const html=ctx.answerCardHtml(v,false);assert(html.includes(htmlEscape(v.word))&&html.includes(htmlEscape(v.translation)));assert(html.includes(api.detailsFor(v).image));assert.match(html,/loading="lazy"/);}
  assert(!ctx.answerCardHtml(verbs.find(v=>v.n===22),true).includes('/actions/'));
  ctx.presentLegacyAnswer({v:catchWord,mode:'customEnToRu',custom:true},false,()=>{});assert.equal(received[1],true,'existing forms reveal stays intact');assert.equal(received[5]?.id,catchWord.id,'wrong dictionary answer uses the exact approved picture');
  ctx.session.semanticFormsV1=true;ctx.presentLegacyAnswer({v:catchWord,mode:'verbForms',custom:true},false,()=>{});assert(!received[5],'forms trainer remains separate');
  assert.doesNotMatch(source(app,'renderQFolder').split('if(q.mode===\'studyWord\')')[1].split('let title=')[1],/airportCardDetails|KokoraActionArtwork|\/actions\//,'never give away quiz answers');
  assert.match(source(app,'showAnswerCard'),/airportCardDetails\(dictionaryRecord\)/);
}
for(const file of ['index.html','account.html']) assert.match(read(file),/action-vocabulary-art\.js\?v=1/);
const sw=read('sw.js');assert.match(sw,/action-vocabulary-art\.js\?v=1/);assert.doesNotMatch(sw.split('\n')[1],/assets\/vocabulary\/actions\//,'images must not be required for a cold install');
console.log('22 approved ID-specific action images, study and reveal, existing airport images, no quiz hints and unchanged progress verified.');
