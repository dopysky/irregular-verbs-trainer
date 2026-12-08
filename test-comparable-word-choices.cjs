const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const catalogue=fs.readFileSync('vocabulary-data.js','utf8');
const memo=new Map();
for(const file of ['app.js','app-account-test.js']){
  const src=fs.readFileSync(file,'utf8');
  const get=n=>{const a=src.indexOf('function '+n+'('),b=src.indexOf('\nfunction ',a+1);assert(a>=0&&b>a);return src.slice(a,b)};
  let folder=[];
  const C={window:{VerbVocabulary:require('./verb-vocabulary')},state:{customFolders:{}},selectedFolder:'user-test',
    visibleFolderWords:()=>folder,shuffle:arr=>[...arr]};
  vm.createContext(C);vm.runInContext(catalogue,C);
  vm.runInContext(src.slice(0,src.indexOf('\nconst LEARNING_GROUPS='))+'\nthis.verbs=verbs;',C);
  for(const n of ['normalize','accepted','ruTokens','sameMeaning','pickOthers','optionSet','htmlEscape',
    'translationRuToEn','translationEnToRu','listenTask','acceptsWordMeaning','phraseWordCount','phraseFitsChoice','customOptions'])
    vm.runInContext(get(n),C);

  const medicine=[['allergy','аллергия'],['infection','инфекция'],['hepatitis','гепатит'],['asthma','астма'],['migraine','мигрень'],['injury','травма']]
    .map(([word,translation],i)=>({id:'m'+i,word,translation}));
  folder=[medicine[0],{id:'alt',word:'hypersensitivity',translation:'аллергия'},...medicine.slice(1),
    {id:'off',word:'pronounce',translation:'произносить'},{id:'off2',word:'heavy',translation:'тяжёлый'}];
  for(const [kind,key] of [['word','word'],['translation','translation']]){
    const choices=Array.from(C.customOptions(medicine[0],kind));
    assert.equal(choices.length,4,file+' '+kind);
    assert.equal(choices[0],medicine[0][key]);
    assert(choices.slice(1).every(opt=>medicine.slice(1).some(x=>x[key]===opt)),choices.join('; '));
    assert.equal(new Set(choices.map(C.normalize)).size,4);
  }

  folder=[{id:'source',word:'curious',translation:'любопытный'},
    {id:'syn',word:'inquisitive',translation:'любопытный'},
    {id:'verb',word:'learn',translation:'учить'},
    {id:'good1',word:'nervous',translation:'нервный'},
    {id:'good2',word:'polite',translation:'вежливый'},
    {id:'good3',word:'patient',translation:'терпеливый'}];
  for(const [kind,key] of [['word','word'],['translation','translation']]){
    const choices=Array.from(C.customOptions(folder[0],kind));
    assert.deepEqual(new Set(choices.slice(1)),new Set(folder.slice(-3).map(x=>x[key])),choices.join('; '));
  }
  folder=[];
  const sample=C.verbs.find(v=>v.inf==='swim');
  const peers=Array.from(C.pickOthers(sample,'forms'));
  assert(peers.every(v=>C.window.VerbVocabulary.categoryFor(v)==='Движение и положение'));
  const samples=['swim','sell','bite','speak','sink','be'].map(word=>C.verbs.find(v=>v.inf===word));
  for(const v of samples)for(const kind of ['meaning','meaning-ru','forms','listen']){
    const others=Array.from(C.pickOthers(v,kind));
    assert.equal(others.length,3);
    const key=x=>C.normalize(x[kind==='meaning-ru'?'ru':'inf']);
    assert.equal(new Set([v,...others].map(key)).size,4);
    assert(others.every(x=>!C.sameMeaning(x,v)));
  }
  for(const html of [C.translationRuToEn(sample),C.translationEnToRu(sample),C.listenTask(sample)]){
    assert.equal((html.match(/data-correct="1"/g)||[]).length,1);
    assert.equal((html.match(/data-correct="0"/g)||[]).length,3);
  }
  memo.set(file,'passed');
}
assert.equal(memo.size,2);
console.log('Short dictionary and irregular options use comparable, distinct distractors.');
