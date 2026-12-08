const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const window={}, ctx={window};
const load=name=>vm.runInNewContext(fs.readFileSync(name+'.js','utf8'),ctx);
for(const n of ['vocabulary-data','grammar-cards','new-exercises','topics-data','like-would-like','present-continuous-now','future-will-going-to','there-is-there-are','prepositions-of-movement-new'])load(n);
const counts=new Map(window.TRAINING_TOPICS.map(t=>[t.id,t.exercises.length]));
load('lesson-context-extension');
const core=require('./topics-core');
let number=0,withExpressions=0;
for(const t of window.TRAINING_TOPICS){
 const n=counts.get(t.id),added=t.exercises.slice(n).filter(q=>q.id.startsWith('extra-context-'));
 assert.equal(added.length,t.id==='prepositions-time'?9:8,t.id);
 assert.equal(new Set(t.exercises.map(q=>q.id)).size,t.exercises.length,t.id);
 assert.equal(new Set(added.map(e=>core.normalize(e.material))).size,added.length,t.id);
 assert(added.every(e=>!t.exercises.slice(0,n).some(q=>core.normalize(q.material)===core.normalize(e.material))),t.id);
 assert(t.cards.some(c=>c.optionalSections?.length),t.id);
 const modes=new Set();
 for(const q of added){
  modes.add(q.mode);number++;
  const view=core.task(q);
  assert(q.material&&q.answer&&q.correct_sentence&&q.feedback_explanation,q.id);
  if(q.mode==='full')assert(q.full_translation_prompt,q.id);
  else assert.match(q.material,/___/,q.id);
  for(const a of q.answers)assert.ok(core.accepts(view,a),q.id+': '+a);
  if(q.mode==='choice'){
   assert(q.options.length>=3,q.id);
   assert.equal(q.options.filter(a=>core.accepts(view,a)).length,1,q.id);
   for(const a of q.options.filter(a=>!core.accepts(view,a)))assert.ok(q.choice_feedback[a],q.id+': '+a);
  }
  for(const [text,word,translation] of q.word_hints){
   assert((q.translation||q.material).includes(text),q.id+': '+text);
   assert(word&&translation,q.id+': '+text);
   if(q.mode!=='full')assert(!q.answers.some(a=>core.normalize(a)===core.normalize(word)),q.id+': leaks '+word);
  }
  if(q.study_expressions.length)withExpressions++;
  for(const [word,translation] of q.study_expressions)assert(word.trim()&&translation.trim(),q.id);
 }
 assert.equal(modes.size,3,t.id+' should use all three exercise types');
}
assert.equal(number,65);
assert(withExpressions>0&&withExpressions<24,withExpressions);
for(const file of ['index.html','account.html','sw.js'])
 for(const asset of ['lesson-context-extension.js?v=11','vocabulary-quick.js?v=26','topics.css?v=54.46'])assert(fs.readFileSync(file,'utf8').includes(asset),file+': '+asset);
for(const file of ['index.html','account.html']){
 const html=fs.readFileSync(file,'utf8');
 assert(html.indexOf('prepositions-of-movement-new.js')<html.indexOf('lesson-context-extension.js'));
 assert(html.indexOf('lesson-context-extension.js')<html.indexOf('vocabulary-quick.js'));
}
const movement=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-of-movement-new');
const extract=movement.exercises.find(q=>q.material.startsWith('Вытащи зарядку'));
assert.deepEqual(Array.from(extract.word_hints.find(([x])=>x==='Вытащи')),['Вытащи','take','достань','Начни с take the charger. Потом укажи, откуда.']);
const extractView=core.task(extract);
assert(core.accepts(extractView,'Take the charger out of the backpack'));
assert(core.accepts(extractView,'Pull the charger out of the backpack'));
assert(core.accepts(extractView,'Take the charger from the backpack'));
assert(!core.accepts(extractView,'Take out the charger out of the backpack'));
assert.match(core.explanation(extractView),/out пишется один раз/);
console.log(number+' new exercises in all eight blocks, '+withExpressions+' with saveable expressions.');

const processExercise=movement.exercises.find(q=>q.id==='prepositions-of-movement-new-49');
assert.equal(processExercise.mode,'gap');
assert.equal(processExercise.material,'Read ___ the list from start to finish.');
assert.deepEqual(Array.from(processExercise.answers),['through']);
assert.equal(processExercise.study_expressions.length,0);
assert.equal(movement.exercises[28].instruction,'Выбери только предлог движения');

const turn=movement.exercises.find(q=>q.id==='prepositions-of-movement-new-42');
assert.equal(turn.material,'The talk turned ___ a fight.');
assert.equal(turn.mode,'gap');
assert.equal(turn.answers[0],'into');
assert(turn.word_hints.some(([ru,en])=>ru==='ссору'&&en==='fight'));
for(const t of window.TRAINING_TOPICS){
  assert(t.studySketch.length>=2&&t.studySketch.length<=3,t.id+' concise visual guide');
  assert(t.cards.some(c=>c.optionalSections?.length),t.id+' extra notes remain available');
}
const inCard=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-time').cards.find(c=>c.id==='P10');
assert.equal(inCard.note,undefined,'no legacy repeated note');
assert.equal(inCard.figures.length,3,'original art stays');
assert.deepEqual(Array.from(inCard.sections.find(s=>s.timelines).timelines,x=>x.span),['30 мин','30 мин']);
assert.deepEqual(Array.from(inCard.sections.find(s=>s.title==='Готовая фраза').fixedExpressions),['in no time']);
assert(!inCard.sections.flatMap(s=>s.examples||[]).some(([en])=>en.includes('back on your feet')),'no second idiom in this example');
assert(window.KokoraFixedExpressions.has('fall into the wrong hands'));
assert(!window.KokoraFixedExpressions.has('at the door'),'a plain phrase is not marked fixed');
const timeBank=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-time').exercises;
const onSchedule=timeBank.find(q=>q.id==='extra-context-prepositions-time-04');
assert.equal(onSchedule.material,'The bus arrived ___ schedule.');
assert.equal(onSchedule.study_expressions.length,1);
assert(onSchedule.word_hints.some(([,word])=>word==='arrive'));
assert(core.accepts(core.task(onSchedule),'on'));
assert(movement.exercises.find(q=>q.id==='prepositions-of-movement-new-42').study_expressions.length===0);
const waitForReturn=timeBank.find(q=>q.id==='extra-context-prepositions-time-05');
assert.equal(core.task(waitForReturn).material,'Wait by the door ___ I come back');
assert(core.accepts(core.task(waitForReturn),'until'));
assert(core.accepts(core.task(waitForReturn),'till'));
assert(!core.accepts(core.task(waitForReturn),'get'));
assert(waitForReturn.word_hints.some(([,en])=>en==='come back'));

const parkTopic=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-of-movement-new');
const parkItem=parkTopic.exercises.find(q=>q.id==='prepositions-of-movement-new-45');
const parkCore=require('./topics-core.js');
const parkView=parkCore.task(parkItem);
assert.equal(parkView.id,'prepositions-of-movement-new-45');
assert.equal(parkView.material,'We’re walking ___ the park');
assert.equal(parkView.mode,'gap');
assert.equal(parkItem.available_modes.join(','),'gap');
assert(parkCore.accepts(parkView,'across')&&parkCore.accepts(parkView,'through'));
assert(!parkCore.accepts(parkView,'in')&&!parkCore.accepts(parkView,'to'));
assert.equal(parkItem.en_word_hints.map(row=>row[0]).join(','),'walking,park');
