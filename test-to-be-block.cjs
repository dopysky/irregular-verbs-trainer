const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx={window:{TRAINING_TOPICS:[]}};vm.runInNewContext(fs.readFileSync('to-be.js','utf8'),ctx);
const t=ctx.window.TRAINING_TOPICS[0],core=require('./topics-core');
assert.equal(t.id,'to-be');assert.equal(t.cards.length,5);assert.equal(t.exercises.length,12);
for(const c of t.cards){assert(fs.existsSync(c.figures[0].src));assert.equal(c.figures[0].captions.length,1);}
for(const q of t.exercises){const v=core.task(q);assert(q.feedback_explanation);for(const a of v.answers)assert(core.accepts(v,a),q.id);assert(t.cards.some(c=>c.id===q.rule_id),q.id);if(q.mode==='choice')assert.equal(q.options.filter(x=>core.accepts(v,x)).length,1);}
const tb=id=>core.task(t.exercises.find(q=>q.id===id));
for(const a of ["I'm not ready to talk yet.",'I am not ready to talk yet'])assert(core.accepts(tb('TB-05'),a));
for(const a of ["We're fine",'We are fine',"We’re okay",'We are okay',"We're OK",'We are OK'])assert(core.accepts(tb('TB-10'),a));
assert(!core.accepts(tb('TB-12'),'am dance'));console.log('to be: five approved pictures, twelve answers, contractions and contrasts');
