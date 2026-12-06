const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {task,accepts,choiceExplanation}=require('./topics-core'),scheduler=require('./review-schedule');
const window={};for(const f of ['grammar-cards.js','new-exercises.js','topics-data.js','like-would-like.js','present-continuous-now.js','future-will-going-to.js','there-is-there-are.js','prepositions-of-movement-new.js'])vm.runInNewContext(fs.readFileSync(f,'utf8'),{window});
let count=0;
for(const topic of window.TRAINING_TOPICS){
 const all=topic.exercises.flatMap(q=>(q.available_modes||[q.mode]).map(mode=>task(q,mode)));
 for(const q of all){count++;for(const [label,text] of [['question',q.material],['translation',q.translation],['answer',q.correctSentence],...(q.options||[]).map(x=>['option',x])])if(text)assert(!/(?<!\.)\.$/.test(text),`${topic.id} ${q.id} ${label}: ${text}`);const prompt=(q.mode==='full'||q.source.hints_on_prompt)?q.material:q.translation;if(prompt)for(const h of q.source.word_hints||[]){const at=prompt.indexOf(h[0]);assert(at>=0,`${q.id}: missing hint ${h[0]}`);assert(!/[а-яёa-z]/i.test(prompt[at-1]||'')&&!/[а-яёa-z]/i.test(prompt[at+h[0].length]||''),`${q.id}: partial word hint ${h[0]}`);}if(q.options?.length)assert(q.options.some(x=>accepts(q,x)),`${q.id}: no accepted option`);}
 const kind=q=>q.mode==='choice'?'choice':q.mode==='full'?'full':'short';
 const available=['choice','short','full'].map(mode=>all.filter(q=>kind(q)===mode).length);
 for(let run=0;run<20;run++){const selected=scheduler.select(all,{},0,false,{balanceModes:true});assert.equal(selected.length,Math.min(18,all.length));if(available.every(n=>n>=6))for(const mode of ['choice','short','full'])assert.equal(selected.filter(q=>kind(q)===mode).length,6,topic.id+' '+mode);}
}
assert.equal(window.TRAINING_TOPICS.length,8);assert(count>400);
const movement=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-of-movement-new');
for(const id of ['prepositions-of-movement-new-16','prepositions-of-movement-new-19']){
 const exercise=movement.exercises.find(q=>q.id===id);
 assert(exercise.word_hints.some(([ru,en])=>ru==='тоннель'&&en==='tunnel'),id);
 assert(!exercise.word_hints.some(([,en])=>en==='through'),id+' must not reveal the answer');
}
const time=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-time');const source=time.exercises.find(q=>q.id==='new-time-10');
assert(source.word_hints.some(h=>h[0]==='пользовалась'&&h[1]==='use'));assert(source.word_hints.some(h=>h[0]==='урока'&&h[1]==='lesson'));
const q=task(source,'full');assert(accepts(q,'I did not use my phone during the lesson.'));assert(accepts(q,'I did not use my phone during the lesson'));
const sample=task({id:'test',mode:'full',russian:'First. Next.',answer:'First. Next.',answers:['First. Next.']});assert.equal(sample.material,'First. Next');assert.equal(task({id:'q',mode:'full',russian:'Why?',answer:'Why?',answers:['Why?']}).material,'Why?');
assert.equal(task({id:'dots',mode:'full',russian:'Wait...',answer:'Wait...',answers:['Wait...']}).material,'Wait...');
assert.equal(choiceExplanation({choice_feedback:{'Wrong.':'Specific explanation'}},'Wrong'),'Specific explanation');
const all=['choice','gap','full'].flatMap(mode=>Array.from({length:20},(_,i)=>({id:mode+i,mode,source:{id:mode+i}})));
const selected=scheduler.select(all,{},0,false,{balanceModes:true});for(const mode of ['choice','gap','full'])assert.equal(selected.filter(q=>q.mode===mode).length,6,mode);
assert.equal(new Set(selected.map(q=>q.id)).size,18);
const states=Object.fromEntries(all.map(q=>[q.id,{due:-1}]));const review=scheduler.select(all,states,0,true,{balanceModes:true});for(const mode of ['choice','gap','full'])assert.equal(review.filter(q=>q.mode===mode).length,6,'review '+mode);
const account=fs.readFileSync('account.html','utf8'),guest=fs.readFileSync('index.html','utf8');
for(const asset of ['topics-core.js?v=54.2','topics-data.js?v=54.15','review-schedule.js?v=54.20','present-continuous-now.js?v=14','future-will-going-to.js?v=5','there-is-there-are.js?v=6','prepositions-of-movement-new.js?v=10']){assert(guest.includes(asset),'guest '+asset);assert(account.includes(asset),'account '+asset);}
console.log(`Display, hints and balanced exercise types checked across ${count} exercise views.`);
