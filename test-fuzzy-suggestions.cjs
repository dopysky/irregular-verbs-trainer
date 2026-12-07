const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const window={};
for(const file of ['vocabulary-data.js','vocabulary-frequency.js','vocabulary-ru-predictions.js']){
  vm.runInNewContext(fs.readFileSync(file,'utf8'),{window});
}
const lexicon=lang=>{
  const frequent=lang==='ru'?window.KOKORA_RU_PREDICTIONS:window.KOKORA_FREQUENCY_RU.map(row=>row[0]);
  const course=window.VOCABULARY_READY.flatMap(row=>
    (lang==='ru'?row.russian:row.english).toLowerCase().match(lang==='ru'?/[а-яё]+/giu:/[a-z]+/gi)||[]);
  const valid=lang==='ru'?/^[а-яё]{6,22}$/u:/^[a-z]{6,22}$/;
  return [...new Set([...frequent.slice(0,3500),...course].filter(w=>valid.test(w)))];
};
let output;
const self={postMessage:r=>{output=JSON.parse(JSON.stringify(r));}};
vm.runInNewContext(fs.readFileSync('spell-fuzzy-worker.js','utf8'),{self});
let id=0;
const run=(lang,word,words)=>{
  self.onmessage({data:{id:++id,lang,word,words}});
  assert.equal(output.id,id);
  assert(output.items.length<=2);
  return output.items;
};
assert(run('ru','подьбадотвать',lexicon('ru')).includes('подбадривать'));
assert(run('ru','настргроекие').includes('настроение'));
assert(run('ru','здраствуйтте').includes('здравствуйте'));
assert.deepEqual(run('ru','настроение'),[]);
assert.deepEqual(run('ru','з'),[]);
assert(run('en','enviroment',lexicon('en')).includes('environment'));
assert(run('ru','настрроекие',lexicon('ru')).includes('настроение'));
assert(fs.readFileSync('sw.js','utf8').includes('spell-fuzzy-worker.js?v=1'));
console.log('Bundled local SymSpell: multiple EN/RU slips, locale switching, known words and cache.');
