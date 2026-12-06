const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const core=require('./topics-core'),ui=require('./training-ui'),window={};
for(const name of ['vocabulary-data','grammar-cards','new-exercises','topics-data','like-would-like','present-continuous-now','future-will-going-to','there-is-there-are','prepositions-of-movement-new','lesson-context-extension'])vm.runInNewContext(fs.readFileSync(name+'.js','utf8'),{window});
let fullCount=0,improved=0;
for(const t of window.TRAINING_TOPICS){
  let n=0;
  for(const q of t.exercises){
    if(!(q.available_modes||[q.mode]).includes('full'))continue;
    fullCount++; if(!q.full_word_hints)continue;
    n++; improved++;
    const task=core.task(q,'full'),names=new Set();
    for(const [surface,en,ru] of q.full_word_hints){
      assert(task.material.includes(surface),q.id+': '+surface);
      assert(en,q.id+': '+surface);
      assert(!names.has(surface),q.id+': '+surface);
      assert(!task.answers.some(a=>core.normalize(a)===core.normalize(en)),q.id+': complete answer '+en);
      names.add(surface);
    }
    const html=ui.hintWords(task.material,q.full_word_hints);
    assert.equal((html.match(/data-word-hint=/g)||[]).length,names.size,q.id+' overlapping hints');
  }
  assert(n,t.id);
}
const screenshot=window.TRAINING_TOPICS.flatMap(t=>t.exercises).find(q=>q.id==='extra-context-future-will-going-to-06');
assert.deepEqual(Array.from(screenshot.full_word_hints,h=>h[0]),['Не волнуйся','присмотрю за','твоей собакой']);
assert(screenshot.full_word_hints.every(h=>!h[1].includes('will')));
assert(core.accepts(core.task(screenshot),"Don't worry, I'll look after your dog"));
assert(core.accepts(core.task(screenshot),"Don't worry, I will take care of your dog"));
console.log(fullCount+' full-translation exercises, '+improved+' with expanded optional vocabulary.');
