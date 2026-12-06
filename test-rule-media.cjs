const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const window={};
const sources=['vocabulary-data','grammar-cards','new-exercises','topics-data','like-would-like','present-continuous-now','future-will-going-to','there-is-there-are','prepositions-of-movement-new','lesson-context-extension','rule-media'];
for(const name of sources)vm.runInNewContext(fs.readFileSync(name+'.js','utf8'),{window});
const all=new Set();
function scan(x){
 if(typeof x==='string'&&x.startsWith('assets/grammar/'))all.add(x);
 else if(x&&typeof x==='object')for(const v of Object.values(x))scan(v);
}
for(const t of window.TRAINING_TOPICS)scan(t.cards);
scan(window.GrammarCards.dinnerFeedback);
let old=0,newSize=0,optimized=0;
for(const f of all){
 const [url,w,h]=window.KokoraRuleMedia[f]||[];
 assert(url&&w>0&&h>0,f);
 old+=fs.statSync(f).size;newSize+=fs.statSync(url).size;
 if(url!==f){optimized++;assert(url.endsWith('.webp'));assert(Math.max(w,h)<=960,url);}
}
assert(optimized>=30);
assert(newSize<old*.15);
const sw=fs.readFileSync('sw.js','utf8');
assert.match(sw,/r\.destination==='image'/);
for(const [file,script] of [['index.html','topics.js'],['account.html','topics-account-test.js']]){
 const s=fs.readFileSync(file,'utf8');
 assert(s.indexOf('rule-media.js?v=1')>0&&s.indexOf('rule-media.js?v=1')<s.indexOf(script+'?v=54.46'),file);
}
console.log(all.size+' scenes have dimensions; '+optimized+' optimized; '+old+' → '+newSize+' bytes.');
