'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const test=async (src) => {
const assert=(condition,label)=>{if(!condition)throw Error(label)};
function boot({hash="",route="",locked=false,redirect=false,reduced=false,mobile=true,store=new Map(),denied=false,storageBlocked=false}={}){
 function eventTarget(){const events=new Map(); return {addEventListener(n,f,o){if(!events.has(n))events.set(n,new Map());events.get(n).set(f,o)},removeEventListener(n,f){events.get(n)?.delete(f)},fire(n,e={}){for(const [f,o] of [...(events.get(n)??[])]){if(o?.once)events.get(n).delete(f);f(e)}}};}
 function el(tag){return Object.assign(eventTarget(),{tag,children:[],append(...elements){for(const x of elements){x.parent=this;this.children.push(x)}},remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this)},setAttribute(){},removeAttribute(k){if(k==="src")this.src=""},load(){this.unloaded=!this.src},pause(){this.paused=true},play(){return denied?Promise.reject(Error("denied")):Promise.resolve()}});}
 const body=el("body");let accountLocked=locked;
 body.classList={contains:n=>accountLocked&&n==="account-locked"};
 const doc=Object.assign(eventTarget(),{body,documentElement:{dataset:redirect?{kokoraAccountRedirect:"1"}:{}},hidden:false,createElement:el});
 const win=eventTarget(); const tasks=new Map();let seq=0,observer;
 class MutationObserver {constructor(cb){this.cb=cb}observe(){observer=this}disconnect(){if(observer===this)observer=null}}
 const loc={hash,pathname:"/irregular-verbs-trainer/"+route};
 const storage={getItem:k=>{if(storageBlocked)throw Error("blocked");return store.get(k)},setItem:(k,v)=>store.set(k,v)};
 new Function("document","window","location","sessionStorage","matchMedia","MutationObserver","setTimeout","clearTimeout",src)(
 doc,win,loc,storage,q=>({matches:q.includes("reduced-motion")?reduced:mobile}),MutationObserver,(f,ms)=>{tasks.set(++seq,{f,ms});return seq},id=>tasks.delete(id));
 return {body,doc,win,tasks,loc,get overlay(){return body.children[0]},get video(){return body.children[0]?.children[0]},unlock(){accountLocked=false;observer?.cb()},observing(){return !!observer}};
}
const outcomes=[];const a=boot();
assert(a.overlay?.hidden&&a.video?.muted&&a.video?.playsInline,"Mobile home overlay starts hidden");
assert(a.overlay.children.length===1&&a.overlay.children[0]===a.video,"Only the video, no skip button");
a.video.fire("playing"); assert(!a.overlay.hidden,"Play reveals overlay");
const av=a.video; a.video.fire("ended"); assert(!a.overlay&&av.unloaded,"End releases resources");
outcomes.push("mobile home, playback and cleanup");
for(const params of [{hash:"#dictionary"},{hash:"#prepositions-of-movement-new",route:"account.html"},{route:"topics.html"},{redirect:true},{mobile:false},{reduced:true},{storageBlocked:true}]){const b=boot(params);assert(!b.overlay&&!b.observing(),"No intro for "+JSON.stringify(params))}
outcomes.push("direct links, desktop, accessibility, storage and redirects");
const store=new Map();const guest=boot({redirect:true,store});const acct=boot({route:"account.html",locked:true,store});
assert(!guest.overlay&&!acct.overlay&&acct.observing(),"Wait until account boot");
acct.unlock();assert(acct.overlay&&acct.video.src.endsWith(".mp4"),"Account boot plays after redirect exactly once");
assert(!boot({route:"account.html",store}).overlay&&!boot({store}).overlay,"Same tab repeat suppressed");
const visit=boot({route:"account.html",locked:true});visit.loc.hash="#dictionary";visit.unlock();assert(!visit.overlay&&!visit.observing(),"No new video on route changed during boot");
const slow=boot({route:"account.html",locked:true});[...slow.tasks.values()][0].f();slow.unlock();assert(!slow.overlay&&!slow.observing(),"Slow boot can never trigger late video");
outcomes.push("account startup, tab reuse, route changes and startup deadline");
for(const name of ["escape","error","denied","timeout","pagehide","hashchange","pointer"]){
 const b=boot({denied:name==="denied"});const v=b.video;assert(b.overlay.hidden,"No block before playback");
 if(name==="escape"){v.fire("playing");b.win.fire("keydown",{key:"Escape"})}
 else if(name==="error")v.fire("error");
 else if(name==="denied")await Promise.resolve();
 else if(name==="timeout"){const timer=[...b.tasks.values()][0];assert(timer.ms<=1800,"Bounded load");timer.f()}
 else b.win.fire(name==="pointer"?"pointerdown":name);
 assert(!b.overlay&&v.unloaded,"Cleanup on "+name);
}
outcomes.push("escape, errors, autoplay rejection, slow video, and navigation");
return outcomes;
};
assert.match(read('home-intro.css'),/width:100%;height:100%;object-fit:cover;object-position:center top/);
assert.match(read('home-intro.css'),/position:fixed;inset:0/);
assert.doesNotMatch(read('home-intro.css'),/object-fit:(?:fill|contain)|kokora-home-intro button/);
for(const file of ['index.html','account.html']) {
 const html=read(file);
 assert.match(html,/viewport-fit=cover/);
 assert.match(html,/<meta name="apple-mobile-web-app-capable" content="yes">/);
 assert.match(html,/<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">/);
 assert.ok(html.includes('home-intro.css?v=3'));
}
assert.ok(read('sw.js').includes("'./home-intro.css?v=3'"));
test(read('home-intro.js')).then(lines=>lines.forEach(s=>console.log('PASS '+s)),e=>{console.error(e);process.exitCode=1;});
