const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const core=require('./topics-core'),schedule=require('./review-schedule'),window={};
for(const name of ['vocabulary-data','grammar-cards','new-exercises','topics-data','like-would-like','present-continuous-now','future-will-going-to','there-is-there-are','prepositions-of-movement-new','lesson-context-extension','lesson-word-links'])vm.runInNewContext(fs.readFileSync(name+'.js','utf8'),{window});
for(const t of window.TRAINING_TOPICS){
 const n=t.practiceBatch||18,all=t.exercises.flatMap(q=>(q.available_modes||[q.mode]).map(v=>core.task(q,v)));
 for(let run=0;run<8;run++){
  const results={},states={};
  const first=schedule.selectMixedPracticeBatch(all,results,states,{step:0,size:n,focusReserve:[]});
  assert.equal(first.length,n,t.id);
  first.forEach((q,i)=>{
   results[q.id]={attempts:1,error:false};
   states[q.id]=schedule.record(null,{ok:true,step:i+1,now:0});
  });
  const second=schedule.selectMixedPracticeBatch(all,results,states,{step:n,size:n,focusReserve:[]});
  const reviews=second.filter(q=>results[q.id]);
  assert.equal(second.length,n,t.id);
  assert(reviews.length<=Math.floor(n/3),t.id);
  assert(reviews.every(q=>states[q.id].dueStep<=n),t.id);
  assert(!results[second[0].id],t.id);
  assert.equal(new Set(second.map(q=>q.source.id)).size,n,t.id);
 }
 for(const q of t.exercises.filter(x=>x.id.startsWith('movement-mix-')||x.id.startsWith('extra-context-'))){
   const v=core.task(q);
   assert.equal(q.options?.filter(a=>core.accepts(v,a)).length,q.options?1:undefined,q.id);
   for(const [surface,en] of q.word_hints||[]){
     assert((q.translation||q.material).includes(surface),q.id+': '+surface);
     if(q.mode!=='full')assert(!q.answers.some(a=>core.normalize(a)===core.normalize(en)),q.id+': '+en);
   }
 }
}
const movement=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-of-movement-new');
const charger=core.task(movement.exercises.find(q=>q.id==='prepositions-of-movement-new-37'),'full');
for(const a of ['Pull charger out of backpack','Pull the charger out of your backpack','Take the charger out of the backpack','Pull the charger from the backpack'])assert(core.accepts(charger,a),a);
for(const a of ['Pull the charger into the backpack','Put charger in backpack','Pull charger'])assert(!core.accepts(charger,a),a);
assert.equal(charger.correctSentence,'Take the charger out of the backpack');

assert.equal(movement.exercises.filter(q=>q.id.startsWith('movement-mix-')).length,12);
assert.equal(movement.exercises.length,69);
assert.equal(new Set(movement.exercises.map(q=>q.id)).size,69);
assert(movement.exercises.some(q=>q.practiceFocus==='figurative-through'));
console.log('Mixed batches verified in eight grammar lessons; 12 new movement items and audited supplemental vocabulary.');
