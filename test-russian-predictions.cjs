const assert=require('node:assert/strict');
global.window={};
require('./vocabulary-ru-predictions');
require('./vocabulary-frequency');
const {build}=require('./vocabulary-russian-predict');
const kb=require('./keyboard');
const vocabulary=window.KOKORA_FREQUENCY_RU.flatMap(([,v])=>v).flatMap(s=>s.match(/[а-яё]+/gi)||[]);
const ru=build(vocabulary,window.KOKORA_RU_PREDICTIONS);
const config={strictCorrection:true,isKnown:(_,w)=>ru.isKnown(w),corrections:(_,w,m)=>ru.corrections(w,m)};
function correction(input,preview=false){
  return kb.autocorrect(input,input.length,input.length,' ','ru',{...config,preview});
}
assert.equal(correction('гртб',true)?.replacement,'гриб');
assert.equal(correction('гртб')?.result.value,'гриб ');
assert.equal(correction('гртб')?.undo.value,'гртб');
assert.equal(correction('кощка')?.result.value,'кошка ');
assert.equal(correction('лсе')?.result.value,'лес ');
assert.equal(correction('яблко')?.result.value,'яблоко ');
assert.equal(correction('гроб'),null);
assert.equal(correction('пза'),null);
const tie=build(['ракп','рако'],['ракп','рако']);
assert.equal(tie.corrections('ракр').length,0);
console.log('Russian predictions, space correction, original text, known words and uncertainty: passed');
const broader=new Map(Object.entries({
  молко:'молоко', сегодння:'сегодня', сабака:'собака', здавствуйте:'здравствуйте',
  фотограии:'фотографии', машна:'машина', картошака:'картошка', телфон:'телефон',
  'МОЛКО':'МОЛОКО', 'Т мое молко':'Т мое молоко',
}));
for(const [typo,expected] of broader)assert.equal(correction(typo)?.result.value,expected+' ',typo);
for(const value of ['кошк','карошка','аккупойнт','гриб','кошки','времени','собака','работаю'])assert.equal(correction(value),null,value);
let calls=0;
window.KokoraSpellcheck={options(lang,word){calls++;return lang==='en'&&word==='enviroment'?['environment']:[];}};
const unified={...config,strictCorrection:lang=>lang==='ru'};
const apply=(word,lang,boundary=' ')=>kb.autocorrect(word,word.length,word.length,boundary,lang,unified);
assert.equal(apply('teh','en')?.result.value,'the ');
assert.equal(apply('enviroment','en')?.result.value,'environment ');
assert.equal(apply('молко','ru','.').result.value,'молоко.');
assert.equal(calls,2,'only English uses the English spell-assist fallback');
assert.equal(apply('молко','ru','\n'),null,'Enter does not rewrite a response');
console.log('Shared EN/RU correction, real words, uncertain words and Enter: passed');
