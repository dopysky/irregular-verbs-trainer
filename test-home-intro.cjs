'use strict';
const fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
function boot(src,{hash='',search='',route='',locked=false,redirect=false,reduced=false,mobile=true,store=new Map(),local=new Map(),denied=false,storageBlocked=false}={}){
 function eventTarget(){const events=new Map();return {addEventListener(n,f,o){if(!events.has(n))events.set(n,new Map());events.get(n).set(f,o)},removeEventListener(n,f){events.get(n)?.delete(f)},fire(n,e={}){for(const [f,o] of [...(events.get(n)??[])]){if(o?.once)events.get(n).delete(f);f(e)}}};}
 function el(tag){return Object.assign(eventTarget(),{tag,children:[],append(...elements){for(const x of elements){x.parent=this;this.children.push(x)}},remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this)},setAttribute(){},removeAttribute(k){if(k==='src')this.src=''},load(){this.unloaded=!this.src},pause(){this.paused=true},play(){return denied?Promise.reject(Error('denied')):Promise.resolve()}});}
 const body=el('body');const classes=new Set(locked?['account-locked']:[]);body.classList={contains:n=>classes.has(n),add:n=>classes.add(n),remove:n=>classes.delete(n)};
 const link=eventTarget();const welcome=Object.assign(eventTarget(),{open:false,querySelector:()=>link,showModal(){this.open=true},close(){this.open=false;this.fire('close')}});
 const doc=Object.assign(eventTarget(),{body,documentElement:{dataset:redirect?{kokoraAccountRedirect:'1'}:{}},hidden:false,createElement:el,getElementById:id=>route==='account.html'?null:id==='kokora-welcome'?welcome:null});
 const win=eventTarget(),tasks=new Map();let seq=0,observer;
 class MutationObserver{constructor(cb){this.cb=cb}observe(){observer=this}disconnect(){if(observer===this)observer=null}}
 const loc={hash,search,pathname:'/irregular-verbs-trainer/'+route};
 const ss={getItem:k=>{if(storageBlocked)throw Error('blocked');return store.get(k)},setItem:(k,v)=>store.set(k,v)};
 const ls={getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v)};
 new Function('document','window','location','sessionStorage','localStorage','matchMedia','MutationObserver','setTimeout','clearTimeout',src)(doc,win,loc,ss,ls,q=>({matches:q.includes('reduced-motion')?reduced:mobile}),MutationObserver,(f,ms)=>{tasks.set(++seq,{f,ms});return seq},id=>tasks.delete(id));
 return {body,doc,win,tasks,loc,welcome,link,classes,get overlay(){return body.children[0]},get video(){return body.children[0]?.children[0]},unlock(){classes.delete('account-locked');observer?.cb()},observing(){return !!observer}};
}
(async()=>{
 const src=read('home-intro.js');
 // The direct account entry must start its presentation before authentication unlocks.
 const acct=boot(src,{route:'account.html',locked:true});
 A.ok(acct.overlay?.hidden&&acct.video?.muted&&acct.video?.playsInline,'direct mobile account begins intro while gate is locked');
 A.ok(acct.classes.has('kokora-intro-pending'),'account form remains hidden as animation attempts to start');
 acct.video.fire('playing');A.equal(acct.overlay.hidden,false);acct.unlock();A.ok(acct.overlay,'auth unlock does not remove a playing intro');
 acct.video.fire('ended');A.ok(!acct.overlay&&!acct.classes.has('kokora-intro-pending'),'account form released when intro ends');
 console.log('PASS direct mobile account opens intro before login and releases gate');
 const local=new Map(),store=new Map(),a=boot(src,{local,store});
 A.ok(a.overlay?.hidden&&a.video?.playsInline);A.equal(a.welcome.open,false);a.video.fire('playing');A.equal(a.overlay.hidden,false);A.equal(a.welcome.open,false);const av=a.video;a.video.fire('ended');A.ok(!a.overlay&&av.unloaded);A.equal(a.welcome.open,true,'welcome appears after video');a.welcome.close();A.equal(local.get('kokora.welcome-choice.v1'),'1');
 const next=boot(src,{route:'account.html',locked:true,local,store});A.ok(!next.overlay&&!next.classes.has('kokora-intro-pending'),'no second intro after optional entry');
 const repeat=boot(src,{local,store});A.ok(!repeat.overlay&&!repeat.welcome.open,'skip is remembered');
 console.log('PASS home intro -> optional entry, skip and session reuse');
 for(const opts of [{hash:'#dictionary'},{route:'account.html',hash:'#access_token=123&type=recovery'},{route:'account.html',search:'?code=callback'},{route:'topics.html'},{redirect:true},{mobile:false},{reduced:true},{storageBlocked:true}]){const b=boot(src,opts);A.ok(!b.overlay&&!b.classes.has('kokora-intro-pending'),'no intro for '+JSON.stringify(opts));}
 console.log('PASS deep links, recovery, redirects, desktop, accessibility and storage failure');
 for(const name of ['escape','error','denied','timeout','pagehide','hashchange','pointer','visibility']){
   const b=boot(src,{route:'account.html',locked:true,denied:name==='denied'}),v=b.video;
   A.ok(b.overlay?.hidden&&b.classes.has('kokora-intro-pending'));
   if(name==='escape'){v.fire('playing');b.win.fire('keydown',{key:'Escape'})}
   else if(name==='error')v.fire('error');else if(name==='denied')await Promise.resolve();
   else if(name==='timeout'){const timer=[...b.tasks.values()][0];A.ok(timer.ms<=1800,'bounded load');timer.f()}
   else if(name==='visibility'){b.doc.hidden=true;b.doc.fire('visibilitychange')}
   else b.win.fire(name==='pointer'?'pointerdown':name);
   A.ok(!b.overlay&&v.unloaded&&!b.classes.has('kokora-intro-pending'),'cleanup and unlock on '+name);
 }
 console.log('PASS autoplay, error, timeout, Escape, pointer and navigation release login');
 const desktop=boot(src,{mobile:false});A.equal(desktop.welcome.open,true);A.ok(!desktop.overlay);
 const guest=boot(src,{mobile:false,search:'?guest=1'});A.ok(!guest.welcome.open);
 const html=read('account.html');A.match(html,/<h1 id="account-title">Добро пожаловать в Kokora!<\/h1>/);
 A.ok(html.indexOf('src="home-intro.js?v=5"')<html.indexOf('src="account-test.js?v=8"'),'splash script loads before account boot');
 for(const name of ['index.html','account.html']){A.match(read(name),/home-intro\.css\?v=5/);A.match(read(name),/home-intro\.js\?v=5/)}
 A.match(read('sw.js'),/home-intro\.css\?v=5/);A.match(read('sw.js'),/home-intro\.js\?v=5/);
 A.match(read('home-intro.css'),/width:100%;height:100%;object-fit:cover;object-position:center top/);
 console.log('PASS neutral title and compatible cache versions');
})().catch(error=>{console.error(error);process.exitCode=1;});
