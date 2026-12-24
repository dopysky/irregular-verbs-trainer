const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const account=fs.readFileSync(path.join(__dirname,'account.html'),'utf8');
const guest=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const links=html=>[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"([^>]*)>/g)];
assert(account.includes('account-locked account-checking account-styles-pending'));
assert(account.indexOf('id="account-start-critical"')<account.indexOf('rel="stylesheet"'));
assert(!guest.includes('account-styles-pending'),'the guest page is not modified');
assert.deepEqual(links(account).map(x=>x[1]).filter(x=>!x.startsWith('mixed-voice-training.css')).sort(),[...links(guest).map(x=>x[1]),'account-test.css?v=6'].sort());
assert(links(account).filter(x=>!x[1].startsWith('home-intro.css')).every(x=>x[2].includes('media="print" data-account-start-style')),'heavy styles do not block the first account paint');
assert(links(account).some(x=>x[1].startsWith('home-intro.css')&&!x[2].includes('media="print"')),'intro styles are available immediately');

const script=fs.readFileSync(path.join(__dirname,'account-start-critical.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const handlers=new Map(),pending=new Set(),root=new Set(['account-styles-pending']);
const loadingDelay={hidden:true};let onSlow,cancelled;
function sheet(){
  const link={media:'print',matches:()=>pending.has(link),removeAttribute:()=>pending.delete(link)};
  pending.add(link);return link;
}
const css1=sheet();
const document={body:{classList:{contains:x=>root.has(x),remove:x=>root.delete(x)}},querySelector:()=>pending.values().next().value,
  addEventListener:(name,fn)=>handlers.set(name,fn),removeEventListener:(name,fn)=>{if(handlers.get(name)===fn)handlers.delete(name);},
  getElementById:()=>loadingDelay};
vm.runInNewContext(script,{document,setTimeout:(fn,delay)=>{assert.equal(delay,15000);onSlow=fn;return 12;},clearTimeout:id=>{cancelled=id;}});
handlers.get('load')({target:css1,type:'load'});
assert.equal(css1.media,'all');
assert(root.has('account-styles-pending'),'do not reveal before the HTML is complete');
const css2=sheet(),css3=sheet();
handlers.get('DOMContentLoaded')();
assert(root.has('account-styles-pending'),'do not reveal unstyled login or application');
onSlow();
assert.equal(loadingDelay.hidden,false,'a stalled stylesheet still offers retry');
handlers.get('error')({target:css2,type:'error'});
assert(root.has('account-styles-pending'),'wait for other styles even if one fails');
handlers.get('load')({target:css3,type:'load'});
assert.equal(css3.media,'all');
assert(!root.has('account-styles-pending'),'release once styles settle');
assert.equal(cancelled,12);
assert(!handlers.has('load')&&!handlers.has('error'));
console.log('Account loader can paint before external CSS; screens reveal only once styles settle.');
