const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('account-test.js','utf8'),start=src.indexOf('  function preloadScripts()'),end=src.indexOf('\n  let activeBridge',start);assert(start>=0&&end>start);
async function run(fail){
  const scripts=[],preloads=[],names=['one.js','two.js','three.js'];
  const document={querySelectorAll:()=>names.map(x=>({dataset:{accountSrc:x}})),createElement:()=>({remove(){this.removed=true}}),head:{append(link){preloads.push(link)}},body:{append(script){scripts.push(script)}}};
  const context={document,setTimeout,clearTimeout};vm.createContext(context);vm.runInContext(src.slice(start,end),context);
  const promise=context.loadScripts();assert.deepEqual(preloads.map(x=>x.href),names,'preload all scripts immediately');assert(preloads.every(x=>x.rel==='preload'&&x.as==='script'));assert.equal(scripts.length,1,'execute dependencies sequentially');
  scripts[0].onload();await Promise.resolve();await Promise.resolve();assert.equal(scripts.length,2);
  if(fail){scripts[1].onerror(new Error('network'));await assert.rejects(promise);assert.equal(scripts.length,2,'stop executing when a dependency fails');assert(preloads.every(x=>x.removed));return;}
  scripts[1].onload();await Promise.resolve();await Promise.resolve();assert.equal(scripts.length,3);scripts[2].onload();await promise;assert(preloads.every(x=>x.removed));assert.deepEqual(scripts.map(s=>s.src),names);
}
(async()=>{await run(false);await run(true);console.log('Scripts preload concurrently, execute in order and stop on failure.')})().catch(e=>{console.error(e);process.exitCode=1});
