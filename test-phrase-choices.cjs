const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
for(const file of ['app.js','app-account-test.js']){
 const src=fs.readFileSync(file,'utf8');
 const get=n=>{const a=src.indexOf('function '+n+'('),b=src.indexOf('\nfunction ',a+1);assert(a>=0&&b>a);return src.slice(a,b)};
 const C={window:{},state:{customFolders:{}},selectedFolder:'expressions',verbs:[{inf:'dream',ru:'мечтать'},{inf:'forget',ru:'забывать'},{inf:'hold',ru:'держать'}],visibleFolderWords:()=>[],shuffle:arr=>[...arr]};
 vm.createContext(C);vm.runInContext(fs.readFileSync('vocabulary-data.js','utf8'),C);
 for(const n of ['normalize','acceptsWordMeaning','phraseWordCount','customOptions'])vm.runInContext(get(n),C);
 const card=C.window.KOKORA_MOVEMENT_PHRASES.find(x=>x.id==='KPM04');
 const v={word:card.english,translation:card.russian,sourceCardId:card.id};
 const count=s=>s.trim().split(/\s+/).length;
 for(const [kind,key] of [['word','word'],['translation','translation']]){
  const choices=C.customOptions(v,kind);
  assert.equal(choices.length,4,file+' '+kind);
  assert.equal(choices[0],v[key]);
  assert.equal(new Set(choices).size,4);
  assert(choices.every(s=>count(s)>=3),'long answer should not stand out among single words');
  if(kind==='translation')assert.equal(choices.filter(s=>C.acceptsWordMeaning(v,s)).length,1);
 }
 const en=Array.from(C.customOptions(v,'word'));
 assert(en.includes('slip out of someone’s hands'),'use a natural related distractor, not a scramble');
 const user={word:'read an old magazine at home',translation:'читать старый журнал дома',personalVocab:true};
 const options=C.customOptions(user,'word');
 assert.equal(options.length,4);
 assert(options.every(x=>count(x)>=3),'long custom phrases also get phrase alternatives');
 const ordinary=C.customOptions({word:'keep',translation:'хранить'},'word');
 assert(ordinary.length>=2&&ordinary.slice(1).every(s=>count(s)===1),'ordinary word retains its old option style');
}
console.log('Phrasal distractors are similar-length, natural and mutually exclusive.');
