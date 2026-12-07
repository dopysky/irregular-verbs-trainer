const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const window={};for(const f of ['grammar-cards.js','new-exercises.js','topics-data.js','like-would-like.js','present-continuous-now.js','future-will-going-to.js','there-is-there-are.js','prepositions-of-movement-new.js','lesson-context-extension.js'])vm.runInNewContext(fs.readFileSync(f,'utf8'),{window});
const before=new Map(window.TRAINING_TOPICS.map(t=>[t.id,t.exercises.map(q=>q.id)]));
vm.runInNewContext(fs.readFileSync('real-life-practice-v1.js','utf8'),{window});
const added=window.TRAINING_TOPICS.flatMap(t=>t.exercises.filter(q=>q.id.startsWith('real-life-01-')).map(q=>({q,t})));
assert.equal(added.length,30);assert.equal(new Set(added.map(({q})=>q.id)).size,30);assert.equal(new Set(added.map(({t})=>t.id)).size,8);
const core=require('./topics-core');
for(const {q,t} of added){assert(t.cards.some(c=>c.id===q.rule_id),q.id);const v=core.task(q);assert(q.feedback_explanation&&q.correct_sentence,q.id);for(const answer of v.answers)assert(core.accepts(v,answer+'.'),q.id);if(q.mode==='choice')assert.equal(q.options.filter(o=>core.accepts(v,o)).length,1,q.id);for(const [token] of q.word_hints||[])assert([q.material,q.translation,q.context].some(text=>text?.includes(token)),q.id);for(const [token] of q.en_word_hints||[]){const at=q.material.indexOf(token);assert(at>=0,q.id);assert(!/[\p{L}\p{N}]/u.test(q.material[at-1]||'')&&!/[\p{L}\p{N}]/u.test(q.material[at+token.length]||''),q.id+' partial hint');}}
assert(added.find(({q})=>q.id==='real-life-01-pl01').q.context,'context is separate from the English prompt');
const sourcePath='K:/Learning site/study_blocks/real-life-practice-v1/existing-blocks-v1.json';
if(fs.existsSync(sourcePath))for(const item of JSON.parse(fs.readFileSync(sourcePath,'utf8')).exercises){const entry=added.find(({q})=>q.id===item.id);assert(entry,item.id);assert.equal(entry.t.id,item.topic_id);for(const answer of item.answers)assert(entry.q.answers.includes(answer),item.id+' missing answer');assert.deepEqual(Array.from(entry.q.options||[]),item.options||[],item.id+' options');assert.equal(entry.q.feedback_explanation,item.feedback,item.id+' feedback');}
const ct=core.task(added.find(({q})=>q.id==='real-life-01-ct01').q);assert(core.accepts(ct,"'m trying"));assert(core.accepts(ct,'’m trying'));assert.equal(ct.correctSentence,'Please wait a minute. I am trying a new AI tool right now');
for(const t of window.TRAINING_TOPICS)assert.deepEqual(t.exercises.slice(0,before.get(t.id).length).map(q=>q.id),before.get(t.id));
console.log('real life: 30 unique exercises, eight topics, answers, hints and old IDs');
