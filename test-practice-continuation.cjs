const assert=require('node:assert/strict'),fs=require('node:fs');
const scheduler=require('./review-schedule');
function checkContinuation(scheduler){
 const items=Array.from({length:60},(_,i)=>({id:'q'+i,mode:['choice','gap','full'][i%3],source:{id:'q'+i,rule_id:'R'+i%5},answers:['x']}));
 const firstView=items[0],alt={...firstView,id:'q0::full',mode:'full'};
 const bank=[...items,alt],results={},states={};let step=0;
 const first=scheduler.selectMixedPracticeBatch(bank,results,states,{step,size:18});
 for(const q of first){results[q.id]={attempts:1,error:false};states[q.id]=scheduler.record(null,{ok:true,step:++step,now:0});}
 const seen=new Set(first.map(q=>q.source.id));
 for(let n=0;n<4;n++){
  const batch=scheduler.selectMixedPracticeBatch(bank,results,states,{step,size:18,freshOnly:true});
  if(n<3&&batch.length!==Math.min(18,60-seen.size))throw Error('wrong continuation length');
  for(const q of batch){if(seen.has(q.source.id))throw Error('repeated scenario '+q.source.id);seen.add(q.source.id);results[q.id]={attempts:1,error:false};states[q.id]=scheduler.record(null,{ok:true,step:++step,now:0});}
  if(n===3&&batch.length)throw Error('continuation loops after exhaustion');
 }
 if(seen.size!==60)throw Error('unseen tasks missed');
 if(!scheduler.select(bank,states,0,true,{step:step+150,balanceModes:true}).length)throw Error('review unavailable');
}

for(let run=0;run<30;run++)checkContinuation(scheduler);
for(const file of ['topics.js','topics-account-test.js']){
 const s=fs.readFileSync(file,'utf8');
 assert(s.includes("practiceQueue(s.topic,false,18,true).length>0"));
 assert(s.includes("button('Продолжить практику','continue:'+s.topic.id,true)"));
 assert(s.includes("start(t,action==='review',action==='continue')"));
 assert(s.includes("focusReserve,freshOnly}"));
}
console.log('Continuation uses only unseen scenarios; review remains available. Guest/account entry points verified.');
