const assert=require('node:assert/strict');
const keyboard=require('./keyboard');
assert.deepEqual(keyboard.edit('abcdef',2,4,'X'),{value:'abXef',position:3});
assert.deepEqual(keyboard.erase('abcdef',2,4),{value:'abef',position:2});
assert.deepEqual(keyboard.erase('a😀b',3,3),{value:'ab',position:1});
assert.deepEqual(keyboard.erase('abc',0,0),{value:'abc',position:0});
assert.equal(keyboard.layout(false)[0].join(''),'qwertyuiop');
assert.deepEqual(keyboard.layout(false,'ru').map(row=>row.join('')),['йцукенгшщзх','фывапролджэ','ячсмитьбю']);
for(const extra of ['ё','ъ'])assert(keyboard.layout(true,'ru').flat().includes(extra));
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
const correctPhrase=(text,preview=false)=>keyboard.autocorrect(text,text.length,text.length,' ','en',{preview,isKnown:(_,w)=>['if','do','out','of','from','quiz'].includes(w)});
assert.equal(correctPhrase('oyt')?.result.value,'out ');
assert.equal(correctPhrase('oyt if')?.result.value,'out of ');
assert.equal(correctPhrase('out if')?.result.value,'out of ');
assert.equal(correctPhrase('go out if'),null,'a real if in a full sentence is not silently rewritten');
assert.equal(correctPhrase('go out if',true)?.result.value,'go out of ');
assert.equal(correctPhrase('if'),null);
assert.equal(correctPhrase('ofz')?.result.value,'of ');
assert.equal(correctPhrase('fromz')?.result.value,'from ');
assert.equal(correctPhrase('quiz'),null);
assert.equal(correctPhrase('z'),null);
assert.equal(correctPhrase('because if'),null);
assert.equal(correctPhrase('go out or'),null);
assert.equal(correctPhrase('next do'),null);
assert.equal(correctPhrase('oyt i',true)?.result.value,'out of ');
