const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const window={};
for(const name of ['vocabulary-data','grammar-cards','new-exercises','topics-data','prepositions-of-movement-new','lesson-context-extension','rule-media']){
 vm.runInNewContext(fs.readFileSync(name+'.js','utf8'),{window});
}
const byId=id=>window.TRAINING_TOPICS.find(t=>t.id===id);
const time=byId('prepositions-time').cards;
const movement=byId('prepositions-of-movement-new');
for(const [id,count] of Object.entries({P10:3,P11:3,P12:3,P14:2,P15:2,P16:1,P17:2})){
 assert.equal(time.find(c=>c.id===id).visualRows.length,count,id);
}
for(const card of [...time.filter(c=>c.visualRows),...movement.cards]){
 for(const row of card.visualRows){
  assert(window.KokoraRuleMedia[row.figure.src],row.figure.src);
  assert(row.text&&row.title);
  assert((row.examples.length>0||row.deadline)&&row.examples.length<=4);
  assert(row.examples.every(([en,ru])=>en&&ru));
 }
 assert(card.visibleNotes.length>0,card.id);
}
assert(time.find(c=>c.id==='P11').visualRows.at(-1).figure.src.endsWith('/on-arrival-ticket.webp'));
assert.deepEqual(Array.from(time.find(c=>c.id==='P16').visualRows[0].markers),['1 · BEFORE','2 · DURING','3 · AFTER']);
assert.equal(time.find(c=>c.id==='P15').quickRule.length,2);
assert.equal(movement.lessonVocab.flatMap(s=>s.vocabulary).length,12);
assert.equal(new Set(movement.lessonVocab.map(s=>s.vocabFigure.src)).size,3);
for(const section of movement.lessonVocab){
 assert(window.KokoraRuleMedia[section.vocabFigure.src]);
 assert.equal(section.vocabFigure.captions.length,1);
 assert(section.vocabFigure.captions[0].every(Boolean));
}
for(const name of ['topics.js','topics-account-test.js']){
 const render=fs.readFileSync(name,'utf8');
 assert.match(render,/class="visual-rule-row"/);
 assert.match(render,/class="visual-rule-copy"/);
 assert.match(render,/class="visual-rule-row lesson-vocab-visual"/);
 assert.match(render,/<details class="rule-intro rule-more lesson-vocab-section"><summary>Выражения из блока/);
 assert.doesNotMatch(render,/Выражения из задания|appendExerciseExpressions/);
 assert.match(render,/mountRuleLinks\(sentence,/);
}
for(const id of ['P10','P11','P12','P14','P15','P16','P17']){
 const card=time.find(c=>c.id===id);
 assert(card.visualRows.every(r=>r.figure.captions?.length),id);
 assert(card.visibleNotes.every(n=>n.text.length<=145&&n.examples.length<=3),id);
}
const until=time.find(c=>c.id==='P15');
assert(until.visibleNotes.some(n=>n.title==='Как сказать «пока не»'));
assert(until.visibleNotes.some(n=>n.title.startsWith('By the time')));
for(const p of ['topics.js','topics-account-test.js']){
 const render=fs.readFileSync(p,'utf8');
 assert.match(render,/class="rule-mini-notes"/);
 assert.doesNotMatch(render,/deadline-more|function optionalRuleSections/);
 assert.match(render,/renderFigure\(figure,ruleImageCount>=2\)/);
}
const core=require('./topics-core');
const timeQuestions=byId('prepositions-time').exercises;
const check=(id,yes,no)=>{
 const q=core.task(timeQuestions.find(q=>q.id===id),'full');
 for(const a of yes)assert(core.accepts(q,a),id+': '+a);
 for(const a of no)assert(!core.accepts(q,a),id+': '+a);
};
check('P12-2',['The lesson starts at 7','The lesson starts at seven','The lesson starts at 7:00','The class starts at 7'],['The lesson starts at 7:30','The lesson starts in 7','The lesson starts at 8']);
check('prepositions-2',['The lesson starts at 9','The lesson starts at nine'],['The lesson starts at 7']);
check('prepositions-time-3',['She gets up at 6','She gets up at 6:00'],['She gets up at 5']);
check('prepositions-time-35',['The museum closes at 17:00','The museum closes at 5 pm'],['The museum closes at 5 am','The museum closes at 5']);
check('P17-2',['I work from 10 to 6','I work from ten to 6:00'],['I work from 6 to 10','I work from 10 to 7']);
check('new-time-07',['The shop is open until 6','The store is open till 6:00'],['The shop is open by 6']);
for(const p of ['topics.js','topics-account-test.js']){
 const render=fs.readFileSync(p,'utf8');
 assert.doesNotMatch(render,/button\('Пора повторить','review-screen:/);
 assert.match(render,/button\('Пора повторить','review-start:/);
}
