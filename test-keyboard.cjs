const assert=require('node:assert/strict');
const keyboard=require('./keyboard');
assert.deepEqual(keyboard.edit('abcdef',2,4,'X'),{value:'abXef',position:3});
assert.deepEqual(keyboard.erase('abcdef',2,4),{value:'abef',position:2});
assert.deepEqual(keyboard.erase('a😀b',3,3),{value:'ab',position:1});
assert.deepEqual(keyboard.erase('abc',0,0),{value:'abc',position:0});
assert.equal(keyboard.layout(false)[0].join(''),'qwertyuiop');
assert.equal(keyboard.layout(false,'ru')[0].join(''),'йцукенгшщзхъ');
assert(keyboard.layout(true).flat().includes("'"));
assert(keyboard.layout(true).flat().includes('!'));
console.log('Keyboard editing and layouts OK');
for(const [typo,lang,corrected] of [
  ['Kanada','en','Canada'],['kanada','en','Canada'],['KANADA','en','CANADA'],
  ['parcle','en','parcel'],['parcell','en','parcel'],['arived','en','arrived'],
  ['кнаада','ru','Канада'],['псоылка','ru','посылка']
]){
  const correction=keyboard.autocorrect(typo,typo.length,typo.length,' ',lang,{strictCorrection:true});
  assert.equal(correction?.result.value,corrected+' ');
  assert.equal(correction?.undo.value,typo);
}
for(const word of ['Canada','parcel','package','came','arrived']){
  assert.equal(keyboard.autocorrect(word,word.length,word.length,' ','en',{strictCorrection:true}),null);
}
