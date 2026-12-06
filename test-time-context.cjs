const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const core=require('./topics-core');
const window={};
for(const file of ['grammar-cards.js','new-exercises.js','topics-data.js'])vm.runInNewContext(fs.readFileSync(file,'utf8'),{window});
const topic=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-time');
const additions=topic.exercises.filter(x=>x.id.startsWith('time-context-'));
assert.equal(additions.length,17);
assert.equal(new Set(topic.exercises.map(x=>x.id)).size,topic.exercises.length);
const ruleExamples=new Set();
for(const c of topic.cards){
  assert(c.figures.length>0&&c.figures.every(f=>fs.existsSync(f.src)),c.id);
  const examples=c.sections.flatMap(s=>s.examples||[]);
  assert(examples.length>=4,c.id);
  assert(additions.filter(q=>q.rule_id===c.id).length>=2,c.id);
  for(const [en,ru] of examples){assert(en&&ru,c.id);ruleExamples.add(core.normalize(en));}
}
for(const q of additions){
 const view=core.task(q);
 assert(q.feedback_explanation&&q.correct_display);
 assert(!ruleExamples.has(core.normalize(view.correctSentence)),q.id);
 assert(!view.material.endsWith('.'),q.id);
 for(const a of q.answers)assert.equal(core.accepts(view,a+'.'),true,q.id+': '+a);
 if(q.options){
  assert.equal(q.options.filter(a=>core.accepts(view,a)).length,1,q.id);
  for(const a of q.options.filter(a=>!core.accepts(view,a)))assert.ok(q.choice_feedback[a],q.id+': '+a);
 }
 for(const [ru,en] of q.word_hints){assert((q.translation||q.material).includes(ru),q.id+': '+ru);if(q.mode!=='full')assert(!q.answers.includes(en),q.id+': '+en);}
}
for(const file of ['index.html','account.html','sw.js'])for(const asset of ['grammar-cards.js?v=54.20','new-exercises.js?v=54.17','topics.css?v=54.38'])assert(fs.readFileSync(file,'utf8').includes(asset),file+': '+asset);
console.log('All 7 time rules are covered; '+ruleExamples.size+' distinct examples and '+additions.length+' exercises validated.');

const synchrony=window.GrammarCards.blocks.time.find(c=>c.id==='P12').timeSectionFigures[1];
assert.match(synchrony.src,/jumped-at-the-same-time\.webp$/);
assert(fs.existsSync(synchrony.src));
assert.deepEqual(Array.from(synchrony.captions[0]),['The pig and the frog jumped at the same time.','Хрюшка и лягушка прыгнули одновременно.']);

const untilCard=topic.cards.find(c=>c.id==='P15');
const untilSimple=untilCard.sections.find(s=>s.title.startsWith('Until:'));
assert.equal(untilSimple.examples.length,2,'show only the two key use cases');
assert.equal(untilSimple.examples[0].join(' / '),'until six / до шести');
assert.equal(untilSimple.examples[1].join(' / '),'until the end comes out / пока конец не покажется');
assert(untilSimple.text.length<70,'one short lead-in');
const untilDetails=untilCard.optionalSections.flatMap(s=>s.examples);
assert(untilDetails.some(([en,ru])=>en==='until you get here'&&ru==='пока ты не придёшь'));
assert(untilDetails.some(([en,ru])=>en==='until then'&&ru.includes('до тех пор')));
const byThen=untilCard.sections.find(s=>s.title==='By noon или by then?');
assert.match(byThen.examples[0][0],/by noon/);
assert.match(byThen.examples[1][0],/at noon\. Send it by then/);
assert.equal(untilCard.quickRule.map(x=>x.key).join(','),'by,until');
assert.equal(untilCard.quickRule[0].example.join(' / '),'Finish by six. / Закончи к шести.');
assert.equal(untilCard.quickRule[1].example.join(' / '),'Keep working until six. / Продолжай работать до шести.');
const timeCopy=id=>JSON.stringify(topic.cards.find(c=>c.id===id).sections);
assert(!/between/i.test(timeCopy('P17')),'from/to does not introduce another construction');
assert(!/after all|before long/i.test(timeCopy('P16')),'standalone expressions do not distract from the rule');
const arrivalCard=topic.cards.find(c=>c.id==='P11');
const arrival=arrivalCard.timeSectionFigures[4];
assert(fs.existsSync(arrival.src));
assert.deepEqual(Array.from(arrival.captions[0]),['Show your ticket on arrival.','По прибытии покажи билет.']);
assert.equal(arrivalCard.sections[4].title,'On + событие');
