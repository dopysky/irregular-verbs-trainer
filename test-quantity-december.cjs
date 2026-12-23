const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const window = {};
const order = ["grammar-cards.js","new-exercises.js","topics-data.js","like-would-like.js","at-the-cafe.js","present-continuous-now.js","future-will-going-to.js","there-is-there-are.js","prepositions-of-movement-new.js","topics-core.js","lesson-context-extension.js","to-be.js","real-life-practice-v1.js","practice-expansion.js"];
const html = fs.readFileSync('index.html','utf8');
const account = fs.readFileSync('account.html','utf8');
const accountScripts=order.map(path=>account.indexOf('data-account-src="'+path+'?'));
assert.ok(accountScripts.every((p,i)=>p>=0&&(i===0||p>accountScripts[i-1])), 'Account must load grammar in the same order');
let previous = -1;
for (const path of order) {
  const pos = html.indexOf('src="'+path+'?');
  assert.ok(pos>previous, path+' is missing or out of order');
  previous=pos;
  vm.runInNewContext(fs.readFileSync(path,'utf8'),{window});
}
const topic=window.TRAINING_TOPICS.find(t=>t.id==='at-the-cafe');
const polite=window.TRAINING_TOPICS.find(t=>t.id==='like-would-like');
assert.ok(topic.title.startsWith('Количество'));
assert.ok(topic.cards.length>=5);
assert.equal(topic.exercises.length,100);
assert.equal(new Set(topic.exercises.map(q=>window.TrainingAnswers.normalize(q.correct_sentence))).size,100);
assert.ok(topic.exercises.filter(q=>q.id.startsWith('quantity-extra-dec23-')).length===72);
for (const form of ['much','many','a lot of','lots of','some','any','a couple of']){
  assert.ok(JSON.stringify(topic.cards).includes(form),form);
}
const rows=window.TRAINING_TOPICS.flatMap(t=>t.exercises);
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
assert.ok(!rows.some(r=>/Официант ставит тарелку|main ___/.test(r.material)));
for(const id of ['cafe-05','cafe-07','cafe-08','cafe-15']){
  const q=polite.exercises.find(q=>q.id===id);
  assert.ok(q&&q.word_hints.length, id);
}
for (const t of [topic,polite]) for (const q of t.exercises) {
  const v=window.TrainingAnswers.task(q,q.mode);
  assert.ok(window.TrainingAnswers.accepts(v,q.answer),q.id);
  if(q.mode==='choice') assert.equal(q.options.filter(o=>window.TrainingAnswers.accepts(v,o)).length,1,q.id);
  if(q.mode!=='full'&&/^[A-Za-z]/.test(q.material)) assert.ok(q.translation,q.id);
  for(const [word] of q.word_hints||[]) assert.ok([q.material,q.translation,q.russian,q.context].some(v=>typeof v==='string'&&v.includes(word)),q.id+': '+word);
  if(q.mode==='full') for(const alt of q.full_translation_accepted_answers||[]) assert.ok(window.TrainingAnswers.accepts(v,alt),q.id+': '+alt);
}
const test=topic.exercises.find(q=>q.id==='quantity-lots-full');
for(const sentence of ['I have a lot of photos','I have lots of photos','I have many photos']) assert.ok(window.TrainingAnswers.accepts(window.TrainingAnswers.task(test,'full'),sentence));
const figures=topic.cards.flatMap(c=>c.figures);
assert.equal(figures.length,6);
assert.equal(new Set(figures.map(f=>f.src)).size,6);
for(const f of figures){
 assert.ok(f.src.startsWith('assets/grammar/quantity/'), 'Quantity must have dedicated illustrations');
 assert.ok(fs.existsSync(f.src),f.src);
 assert.ok(fs.readFileSync('sw.js','utf8').includes("'./"+f.src+"'"),'offline cache: '+f.src);
}
console.log('Quantity: 5 illustrated rules, 100 exercises; migrated polite questions and answer variants verified.');
