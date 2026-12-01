const assert=require('node:assert/strict');
const scheduler=require('./review-schedule');
const items=[{id:'one'}];
let state=scheduler.record(null,{now:1000,step:10,ok:true});
assert.equal(scheduler.due(items,{one:state},9999999999999,10).length,0,'time alone does not make an exercise due');
assert.equal(scheduler.due(items,{one:state},1001,state.dueStep).length,1,'learning actions make the exercise due');
const old={one:{attempts:3,stage:2,due:9999999999999,lastAt:1}};
assert.equal(scheduler.due(items,old,1000,0).length,1,'old calendar-based progress can be reviewed immediately');
const failed=scheduler.record(state,{now:1001,step:11,ok:false});
assert(failed.dueStep>11,'mistakes return after other learning actions');
assert.equal(failed.attempts,2,'attempt history is retained');
console.log('Review follows learning actions and retains earlier history.');
const fs=require('node:fs'),vm=require('node:vm');
for(const file of ['app.js','app-account-test.js']){
  const source=fs.readFileSync(file,'utf8');
  const get=name=>{const start=source.indexOf('function '+name+'('),end=source.indexOf('\nfunction ',start+1);assert(start>=0&&end>start,name);return source.slice(start,end)};
  const word={n:1},state={v:{1:{level:1,streak:1,wrong:0,attempts:1,due:9999999999999}}};
  const c={state,session:null,Date,Number,Math,logActivity(){},save(){}};
  vm.createContext(c);for(const n of ['st','legacyLearningStep','due','markAttempt'])vm.runInContext(get(n),c);
  assert(c.due(word),'old calendar-based verb is available for review');
  c.markAttempt(word,true,'letters');
  assert(!c.due(word),'verb is not immediately due after a correct response');
  state.v[2]={attempts:100};
  assert(c.due(word),'verb is due after further practice');
  assert.equal(state.v[1].attempts,2,'existing progress is retained');
}
