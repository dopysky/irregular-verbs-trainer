const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const core=require('./topics-core.js');
const active=[
  'grammar-cards.js','new-exercises.js','topics-data.js','like-would-like.js',
  'present-continuous-now.js','future-will-going-to.js','there-is-there-are.js',
  'prepositions-of-movement-new.js','to-be.js','lesson-context-extension.js','real-life-practice-v1.js',
];
const target='practice-expansion.js?v=5';
const layouts=[
  ['index.html',/<script src="([^"]+)"><\/script>/g,/^topics\.js\?/],
  ['account.html',/data-account-src="([^"]+)"/g,/^topics-account-test\.js\?/],
];
const keys=source=>source?.trim()?.toLowerCase()?.normalize('NFKC').replace(/[’‘`]/g,"'").replace(/[^\p{L}\p{N}'_]+/gu,' ').trim().replace(/ё/g,'е')||'';
const attempts=topics=>JSON.parse(JSON.stringify(topics.map(t=>[t.id,t.exercises])));
const problems=[];
const check=(condition,problem)=>{if(!condition)problems.push(problem);};
const hasAnchor=(text,anchor)=>[...text.matchAll(new RegExp(anchor.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gu'))].some(m=>{
  const before=text[m.index-1]||'',after=text[m.index+m[0].length]||'';
  return !/[\p{L}\p{N}]/u.test(before)&&!/[\p{L}\p{N}]/u.test(after);
});
function run(file,context){
  vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
let guestCounts;
for(const [layout,regex,ui] of layouts){
  const files=[...fs.readFileSync(layout,'utf8').matchAll(regex)].map(m=>m[1]);
  const pos=files.indexOf(target);
  assert(pos>=0&&pos===files.lastIndexOf(target),layout+': exactly one expansion script');
  assert(files.findIndex(x=>ui.test(x))>pos,layout+': data loaded before the UI');
  for(const file of active)assert(files.findIndex(x=>x.split('?')[0]===file)>=0&&files.findIndex(x=>x.split('?')[0]===file)<pos,layout+': load '+file+' first');
  const beforeVM=vm.createContext({window:{}});
  for(const file of files.slice(0,pos).map(x=>x.split('?')[0]).filter(x=>active.includes(x)))run(file,beforeVM);
  const items=beforeVM.window.TRAINING_TOPICS;
  const before=attempts(items);
  const seen=new Set(before.flatMap(([,qs])=>qs.map(q=>q.id)));
  const prompts=new Map(),solved=new Map();
  const exactPrompt=q=>[keys(q.context),keys(q.material)].join('|');
  for(const [id,questions] of before)for(const q of questions){
    if(q.material)prompts.set(exactPrompt(q),q.id);
    const solution=keys(q.correct_sentence||q.full_translation_answer);
    if(solution)solved.set(solution,q.id);
  }
  run(target.split('?')[0],beforeVM);
  const after=attempts(items);
  assert.deepEqual(after.map(([id])=>id),before.map(([id])=>id),layout+': no new or reordered topics');
  const counts={};
  for(const [index,[id,questions]] of after.entries()){
    const prior=before[index][1];
    const withoutChoicePresentation=q=>{
      if(!q.options?.length || !(q.available_modes||[q.mode]).includes('choice')) return q;
      const {options,choice_feedback,...content}=q;
      return content;
    };
    assert.deepEqual(questions.slice(0,prior.length).map(withoutChoicePresentation),
      prior.map(withoutChoicePresentation), layout+': preserve every existing question aside from distractors in '+id);
    const added=questions.slice(prior.length);
    counts[id]=added.length;
    const topic=items.find(t=>t.id===id);
    for(const q of added){
      const label=layout+' '+q.id;
      const view=core.task(q);
      check(!seen.has(q.id),label+': duplicate ID');seen.add(q.id);
      check(topic.cards.some(c=>c.id===q.rule_id),label+': unknown rule '+q.rule_id);
      check(view.correctSentence&&core.explanation(view),label+': missing correction or explanation');
      check(view.answers.length>0&&view.answers.every(v=>core.accepts(view,v)&&core.accepts(view,v+'.')),label+': engine rejects valid answer');
      if(q.mode==='choice'){
        check(view.options?.filter(v=>core.accepts(view,v)).length===1,label+': requires exactly one accepted option');
        check(view.options?.filter(v=>!core.accepts(view,v)).every(v=>core.choiceExplanation(q,v)),label+': missing distractor explanation');
      }
      if(q.mode==='gap'){
        check(q.material.includes('___')&&q.translation,label+': gap missing blank or translation');
        check(!view.correctSentence.includes('___'),label+': unsolved correct sentence');
      }
      if(q.mode==='full')check(/[а-яё]/i.test(view.material)&&/[a-z]/i.test(view.correctSentence),label+': wrong translation direction');
      check(!view.material.endsWith('.')&&!view.translation.endsWith('.'),label+': trailing period in display');
      for(const [anchor,headword,meaning] of q.word_hints||[]){
        check(anchor&&headword&&meaning,label+': incomplete Russian hint');
        check([q.material,q.translation,q.context].filter(Boolean).some(value=>hasAnchor(value,anchor)),label+': missing Russian hint anchor '+anchor);
        if(q.mode!=='full')check(!core.accepts(view,headword),label+': Russian hint discloses answer '+headword);
      }
      for(const [anchor,headword,meaning] of q.en_word_hints||[]){
        check(anchor&&headword&&meaning,label+': incomplete English hint');
        check(hasAnchor(q.material,anchor),label+': missing English hint anchor '+anchor);
        if(q.mode!=='full')check(!core.accepts(view,headword),label+': English hint discloses answer '+headword);
      }
      const prompt=exactPrompt(q),solution=keys(view.correctSentence);
      check(!prompts.has(prompt),label+': duplicates prompt of '+prompts.get(prompt));prompts.set(prompt,q.id);
      check(!solved.has(solution),label+': duplicates sentence of '+solved.get(solution));solved.set(solution,q.id);
    }
    if(added.length){
      assert.deepEqual([...new Set(added.map(q=>q.mode))].sort(),['choice','full','gap'],layout+': varied formats in '+id);
      const positions=added.filter(q=>q.mode==='choice').map(q=>q.options.findIndex(v=>core.accepts(core.task(q),v)));
      assert(new Set(positions).size>=2,layout+': vary the correct option position in '+id);
    }
  }
  assert.equal(after.find(([id])=>id==='to-be')[1].length,48);
  assert.equal(counts['to-be'],36);
  assert.equal(Object.values(counts).filter(count=>count===25).length,8);
  assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),236);
  run(target.split('?')[0],beforeVM);
  assert.deepEqual(attempts(items),after,layout+': reloading data cannot duplicate new questions');
  if(guestCounts)assert.deepEqual(counts,guestCounts);else guestCounts=counts;
}
assert(fs.readFileSync('sw.js','utf8').includes("'./"+target+"'"),'the new script must be in the PWA precache');
assert.equal(problems.length,0,[...new Set(problems.map(p=>p.replace(/^(index|account)\.html /,'')))].join('\n'));
console.log('Guest/account parity, all 236 new exercises checked, to be 48 total, prior data preserved:',guestCounts);

const feedbackContext=vm.createContext({window:{TRAINING_TOPICS:[]}});
for(const name of active)run(name,feedbackContext);
run('practice-expansion.js',feedbackContext);
const corrected=id=>core.task(feedbackContext.window.TRAINING_TOPICS.flatMap(t=>t.exercises).find(q=>q.id==='practice-extra-01-'+id));
for(const [id,good,bad] of [
  ['like-18','Does your brother like comic books?','Do your brother like comic books?'],
  ['there-04','There are six windows in the dance hall','There is six windows in the dance hall'],
]){
  const item=corrected(id);
  assert(core.accepts(item,good),id+' valid vocabulary alternative');
  assert(core.accepts(item,item.answers[0]),id+' original answer');
  assert(!core.accepts(item,bad),id+' invalid agreement');
}
const tea=corrected('future-18');
assert.deepEqual(JSON.parse(JSON.stringify(tea.source.en_word_hints)),[['no tea left','no tea left','чая больше нет']]);
assert(tea.material.includes('no tea left')&&core.accepts(tea,'will'));

const balloon=corrected('move-11');
assert.equal(balloon.mode,'gap');
assert.equal(balloon.material,'The balloon went ___');
assert(core.accepts(balloon,'up'));
assert(!core.accepts(balloon,'above'));
assert(!core.accepts(balloon,'down'));

const parcel=core.task(feedbackContext.window.TRAINING_TOPICS.find(t=>t.id==='prepositions-of-movement-new').exercises.find(q=>q.id==='prepositions-of-movement-new-25'));
assert.equal(parcel.correctSentence,'The parcel arrived from Canada');
for(const [anchor,word,contextual] of [['Посылка','parcel'],['пришла','arrive','arrived'],['Канады','Canada']]){
  const h=parcel.source.word_hints.find(row=>row[0]===anchor);
  assert.equal(h?.[1],word);
  assert.equal(h?.[5],contextual);
}
assert(core.accepts(parcel,'the parcel arrived from Canada'));
assert(core.accepts(parcel,'the parcel came from Canada'));
assert(!core.accepts(parcel,'the parcel arrives from Canada'));
assert(!core.accepts(parcel,'the parcel arrived to Canada'));
