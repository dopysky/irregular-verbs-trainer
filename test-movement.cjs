const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const window = {TRAINING_TOPICS: []};
vm.runInNewContext(fs.readFileSync('prepositions-of-movement-new.js','utf8'), {window});
const topic = window.TRAINING_TOPICS.find(t => t.id === 'prepositions-of-movement-new');
assert.equal(topic.cards.length, 6);
assert.equal(topic.exercises.length, 49);
for (const card of topic.cards) assert.ok(fs.existsSync(card.figures[0].src));
for (const exercise of topic.exercises) {
  assert.ok(exercise.answers.includes(exercise.answer));
  assert.ok(exercise.feedback_explanation);
}
for (const answer of ['towards', 'toward', 'to']) assert.ok(topic.exercises[4].answers.includes(answer));
for (const answer of ['onto', 'on']) assert.ok(topic.exercises[10].answers.includes(answer));
console.log('Movement block checks passed');
const core=require('./topics-core'),scheduler=require('./review-schedule');
const ids=topic.exercises.map(q=>q.id), all=topic.exercises.map(q=>core.task(q));
assert.equal(new Set(ids).size,49);
assert.equal(new Set(topic.exercises.slice(19).map(x=>x.material)).size,30);
assert.ok(topic.exercises.slice(19).every(q=>!topic.exercises.slice(0,19).some(old=>old.material===q.material)));
const modes={};for(const e of topic.exercises.slice(19)){
  modes[e.mode]=(modes[e.mode]||0)+1;
  assert.equal(e.mode==='full'?e.full_translation_prompt:e.material.includes('___')&&e.translation,e.mode==='full'?e.material:e.translation);
  const view=core.task(e);
  for(const a of e.answers)assert.ok(core.accepts(view,a+'.'),e.id+': '+a);
  if(e.options){
    assert.equal(e.options.filter(a=>core.accepts(view,a)).length,1,e.id);
    for(const answer of e.options.filter(a=>!core.accepts(view,a)))assert.ok(e.choice_feedback[answer],e.id);
  }
  for(const [text,answer] of e.word_hints){
    assert.ok((e.mode==='full'?e.material:e.translation).includes(text),e.id+': '+text);
    if(e.mode!=='full')assert.ok(!e.answers.includes(answer),e.id+': '+answer);
  }
}
assert.deepEqual(modes,{choice:10,gap:12,full:8});
const results={},states={};let step=0;
const batch=()=>scheduler.selectPracticeBatch(all,results,states,topic.practiceBatch);
const record=(q,ok)=>{results[q.id]={attempts:(results[q.id]?.attempts||0)+1,error:!ok};states[q.id]=scheduler.record(states[q.id],{ok,step:++step});};
let sizes=[];
while(true){const queue=batch();if(!queue.length)break;sizes.push(queue.length);for(const q of queue){assert.ok(!results[q.id],q.id+' returned after a correct answer');record(q,true);}}
assert.deepEqual(sizes,[10,10,10,10,9]);
assert.ok(scheduler.select(all,states,0,true,{balanceModes:true,step}).length>0,'completed exercises are still available in scheduled review');
record(all.at(-1),false);
assert.deepEqual(batch().map(q=>q.id),[all.at(-1).id],'only unresolved errors return when new tasks run out');
record(all.at(-1),true);
assert.equal(batch().length,0);
console.log('30 unique prompts, all modes and accepted answers; five successive non-overlapping batches and separate review.');
