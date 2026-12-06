const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const window={};
for(const name of ['vocabulary-data','grammar-cards','new-exercises','topics-data','prepositions-of-movement-new','lesson-context-extension','rule-media']){
 vm.runInNewContext(fs.readFileSync(name+'.js','utf8'),{window});
}
const byId=id=>window.TRAINING_TOPICS.find(t=>t.id===id);
const time=byId('prepositions-time').cards;
const movement=byId('prepositions-of-movement-new');
for(const [id,count] of Object.entries({P10:3,P11:3,P12:3,P14:1,P16:1,P17:2})){
 assert.equal(time.find(c=>c.id===id).visualRows.length,count,id);
}
for(const card of [...time.filter(c=>c.visualRows),...movement.cards]){
 for(const row of card.visualRows){
  assert(window.KokoraRuleMedia[row.figure.src],row.figure.src);
  assert(row.text&&row.title);
  assert(row.examples.length>0&&row.examples.length<=4);
  assert(row.examples.every(([en,ru])=>en&&ru));
 }
 assert(card.optionalSections.length>0,card.id);
}
assert(time.find(c=>c.id==='P11').visualRows.at(-1).figure.src.endsWith('/on-arrival-ticket.webp'));
assert.deepEqual(Array.from(time.find(c=>c.id==='P16').visualRows[0].markers),['1 · BEFORE','2 · DURING','3 · AFTER']);
assert.equal(time.find(c=>c.id==='P15').quickRule.length,2);
assert.equal(movement.lessonVocab.flatMap(s=>s.vocabulary).length,12);
for(const name of ['topics.js','topics-account-test.js']){
 const render=fs.readFileSync(name,'utf8');
 assert.match(render,/class="visual-rule-row"/);
 assert.match(render,/class="visual-rule-copy"/);
 assert.match(render,/<details class="rule-intro rule-more lesson-vocab-section"><summary>Выражения из блока/);
}
