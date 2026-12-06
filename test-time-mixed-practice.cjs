const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const core=require('./topics-core'),scheduler=require('./review-schedule'),window={};
for(const name of ['vocabulary-data','grammar-cards','new-exercises','topics-data','like-would-like','present-continuous-now','future-will-going-to','there-is-there-are','prepositions-of-movement-new','lesson-context-extension']){
 vm.runInNewContext(fs.readFileSync(name+'.js','utf8'),{window});
}
const t=window.TRAINING_TOPICS.find(x=>x.id==='prepositions-time');
const source=t.exercises;
const bank=source.flatMap(q=>(q.available_modes||[q.mode]).map(mode=>core.task(q,mode)));
const additions=source.filter(q=>q.id.startsWith('time-mix-'));
assert.equal(additions.length,18);
assert.equal(new Set(source.map(q=>q.id)).size,source.length);
assert.equal(new Set(additions.map(q=>core.normalize(q.material))).size,18);
assert(!additions.some(q=>source.some(other=>other!==q&&core.normalize(other.material)===core.normalize(q.material))));
assert(additions.filter(q=>q.practiceFocus==='during').length>=4);
assert(new Set(additions.map(q=>q.rule_id)).size>=7);
assert(new Set(additions.map(q=>q.mode)).size>=3);
for(const q of additions){
 const view=core.task(q);
 assert(q.feedback_explanation&&q.correct_display);
 assert(q.answers.every(a=>core.accepts(view,a+'.')),q.id);
 if(q.options){
  assert.equal(q.options.filter(a=>core.accepts(view,a)).length,1,q.id);
  for(const a of q.options.filter(a=>!core.accepts(view,a)))assert(q.choice_feedback[a],q.id+': '+a);
 }
 for(const [text,english] of q.word_hints){
  assert((q.translation||q.material).includes(text),q.id);
  assert(!q.answers.includes(english),q.id);
 }
}
for(let run=0;run<30;run++){
 const states={},results={};
 const start=scheduler.selectMixedPracticeBatch(bank,results,states,{step:0});
 assert.equal(start.length,18);
 assert(start.some(q=>q.source.practiceFocus==='during'||q.answers.some(a=>/\bduring\b/i.test(a))));
 assert(start.some(q=>q.source.practiceFocus==='while'||q.answers.some(a=>/\bwhile\b/i.test(a))));
 assert(new Set(start.map(q=>q.source.practiceFocus||q.source.rule_id)).size>=7);
 start.forEach((q,i)=>{
  results[q.id]={attempts:1,error:false};
  states[q.id]=scheduler.record(null,{ok:true,step:i+1,now:0});
 });
 const current=scheduler.selectMixedPracticeBatch(bank,results,states,{step:18});
 assert.equal(current.length,18);
 const old=current.filter(q=>states[q.id]);
 assert.equal(old.length,6);
 assert(!states[current[0].id]&&!states[current[1].id],'lead with new tasks');
 assert(old.every(q=>states[q.id].dueStep<=18),'no early review');
 assert.equal(new Set(current.map(q=>q.source.id)).size,18,'no alternative modes of the same question');
 const endStates=Object.fromEntries(bank.slice(0,-2).map(q=>[q.id,{dueStep:0}]));
 const end=scheduler.selectMixedPracticeBatch(bank,{},endStates,{step:18});
 assert.equal(end.filter(q=>!endStates[q.id]).length,2);
 assert(end.filter(q=>endStates[q.id]).length<=1,'near the end still use mostly new');
 const notReady=Object.fromEntries(bank.map(q=>[q.id,{dueStep:99}]));
 assert.equal(scheduler.selectMixedPracticeBatch(bank,{},notReady,{step:18}).length,0);
 const fullySeen=Object.fromEntries(bank.map(q=>[q.id,{dueStep:0}]));
 assert.equal(scheduler.selectMixedPracticeBatch(bank,{},fullySeen,{step:18}).length,18);
}
console.log('18 new time exercises, 12 new + 6 due after a first round, diverse queues and no premature reviews.');
const seenOlder=Object.fromEntries(bank.filter(q=>!q.source.id.startsWith('time-mix-')).map(q=>[q.id,{dueStep:99}]));
const newContent=scheduler.selectMixedPracticeBatch(bank,{},seenOlder,{step:18});
assert.equal(newContent.length,18);
assert(newContent.every(q=>q.source.id.startsWith('time-mix-')),'new content reaches practice without depending on random order');
