const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {task,accepts}=require('./topics-core');
const window={};
for(const file of ['grammar-cards.js','new-exercises.js','topics-data.js'])vm.runInNewContext(fs.readFileSync(file,'utf8'),{window});
const exercises=window.TRAINING_TOPICS.flatMap(topic=>topic.exercises);
for(const [id,bare,full] of [['comparison-2','biggest','the biggest'],['comparison-11','worst','the worst']]){
  const view=task(exercises.find(q=>q.id===id));
  assert(accepts(view,full),`${id} accepts ${full}`);
  assert(!accepts(view,bare),`${id} requires the`);
  assert.match(view.instruction,/the/i,`${id} tells the learner to use the`);
}
console.log('Superlative exercises require the.');
