const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ids=['account-gate','account-bar','account-message','account-email','account-password','account-status','account-form','account-submit','account-switch','account-reset','account-title','account-description','account-password-group','account-switch-label','account-google','account-google-note','account-recovery','account-recovery-message','account-new-password','account-logout','account-loading-delay','account-loading-retry'];
const elements=Object.fromEntries(ids.map(id=>[id,{hidden:false,addEventListener(){}}]));
const classes=new Set(['account-locked','account-checking']);let finish;
const auth={onAuthStateChange(){},getUser:()=>new Promise(resolve=>{finish=resolve;})};
let watchdog;const context={document:{body:{classList:{add:x=>classes.add(x),remove:x=>classes.delete(x)}},getElementById:id=>elements[id]},window:{supabase:{createClient:()=>({auth})},KokoraAccount:require('./account-session')},location:{origin:'https://example.test',pathname:'/account.html'},fetch:async()=>({ok:false}),setTimeout:(fn,delay)=>{if(delay===15000)watchdog=fn;return delay},clearTimeout:()=>{},URL,URLSearchParams};
(async()=>{
  vm.runInNewContext(fs.readFileSync(__dirname+'/account-test.js','utf8'),context);
  assert(classes.has('account-checking'),'login form stays hidden while checking the session');
  assert.equal(typeof watchdog,'function','show recovery instructions when loading stalls');elements['account-loading-delay'].hidden=true;watchdog();assert.equal(elements['account-loading-delay'].hidden,false);
  finish({data:{user:null},error:{name:'AuthSessionMissingError',message:'Auth session missing!'}});await new Promise(r=>setImmediate(r));
  assert(!classes.has('account-checking'),'login form appears after confirming there is no session');
  assert.equal(elements['account-message'].textContent||'','','a signed-out user must not see a connection error');
  console.log('Login form waits for the session check.');
})().catch(error=>{console.error(error);process.exitCode=1;});
