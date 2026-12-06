const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const core=require('./topics-core'),ui=require('./training-ui'),window={};
for(const n of ['vocabulary-data','grammar-cards','new-exercises','topics-data','like-would-like','present-continuous-now','future-will-going-to','there-is-there-are','prepositions-of-movement-new','lesson-context-extension'])vm.runInNewContext(fs.readFileSync(n+'.js','utf8'),{window});
assert.equal(window.TRAINING_TOPICS.length,8);
assert.equal(window.TRAINING_TOPICS.flatMap(t=>t.exercises).length,497);
let english=0;
for(const t of window.TRAINING_TOPICS){
  let count=0;
  for(const q of t.exercises){
    if(!q.en_word_hints?.length)continue;
    count++;english+=q.en_word_hints.length;
    const task=core.task(q);
    assert.notEqual(task.mode,'full',q.id);
    assert(q.en_word_hints.length<=3,q.id);
    for(const [surface,en,ru] of q.en_word_hints){
      assert(task.material.includes(surface)&&en&&ru,q.id+': '+surface);
      assert(!surface.includes('_')&&!task.answers.some(a=>core.normalize(a)===core.normalize(surface)),q.id+': reveals answer '+surface);
    }
  }
  assert(count,t.id+' English stems have selected translations');
}
assert(english>=400);
const movement=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-of-movement-new');
const check=id=>core.task(movement.exercises.find(q=>q.id===id));
const leaf=check('prepositions-of-movement-new-32');
assert.equal(leaf.material,'A bus went ___ our house. It did not stop');
assert(core.accepts(leaf,'past'));
assert(!/leaves|grate/.test(leaf.correctSentence));
assert(leaf.source.en_word_hints.some(([surface])=>surface==='bus'||surface==='went'));
const direction=check('prepositions-of-movement-new-26');
assert(!/blew|cup/.test(direction.material));
assert(core.accepts(direction,'towards'));
const shore=check('extra-context-prepositions-of-movement-new-07');
assert.equal(shore.material,'Я гуляю вдоль реки');
assert(core.accepts(shore,'I walk along the river'));
assert(!/моря/.test(shore.material));
assert.equal((ui.hintWords('Я сейчас жду час.',[['час','hour']]).match(/>час<\/button>/g)||[]).length,1);
assert(!ui.hintWords('Я сейчас жду.',[['час','hour']]).includes('data-word-hint'));
assert.match(ui.hintWords('The red flower is here.',[['red','red'],['red flower','red flower']]),/>red flower<\/button>/);
console.log(english+' English vocabulary links selected without giving away the grammar.');
