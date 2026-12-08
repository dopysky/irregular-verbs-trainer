const assert=require('node:assert/strict');
const {bindReady}=require('./training-ui');
function element(tag){return {tagName:tag,value:'',disabled:false,style:{},scrollHeight:80,handlers:{},addEventListener(name,fn){this.handlers[name]=fn;},removeEventListener(name){delete this.handlers[name];},fire(name,event={}){let prevented=false;this.handlers[name]?.({preventDefault(){prevented=true;},...event});return prevented;}};}
const input=element('TEXTAREA'),button=element('BUTTON');let commits=0;
const dispose=bindReady([input],{button,keyboard:false,commit(){commits++;}});
assert.equal(input.style.height,'82px');
assert.equal(input.fire('keydown',{key:'Enter'}),true);assert.equal(commits,0);
input.value='A long answer that wraps automatically.';input.scrollHeight=120;input.fire('input');assert.equal(input.style.height,'122px');
input.fire('compositionstart');assert.equal(input.fire('keydown',{key:'Enter',isComposing:true}),false);assert.equal(commits,0);
input.fire('compositionend');assert.equal(input.fire('keydown',{key:'Enter'}),true);assert.equal(commits,1);
button.fire('click');assert.equal(commits,1);dispose();
console.log('Enter submits once, IME remains usable, and long answers expand.');

// Run the actual legacy exercise binding with a tiny DOM double to catch
// touch-only focus regressions without adding a browser dependency.
const fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require.resolve('./app.js'),'utf8');
const legacyBinding=source.slice(source.indexOf('function bindInputs(){'),source.indexOf('function setPracticeActions('));
function initialExerciseFocus({coarse,inputMode,fieldCount=2}){
  let active=null,bound=false;
  const fields=Array.from({length:fieldCount},()=>({
    getAttribute(name){assert.equal(name,'inputmode');return bound?inputMode:null;},
    focus(opts){assert.deepEqual({...opts},{preventScroll:true});active=this;}
  }));
  vm.runInNewContext(legacyBinding+'\nbindInputs();',{
    window:{matchMedia:()=>({matches:coarse}),TrainingUI:{bindReady(inputs){assert.deepEqual([...inputs],fields);bound=true;}}},
    document:{querySelectorAll:()=>fields},session:{items:[{mode:'write'}],index:0},
    addReadyButton(){return {};},legacyInputDispose:null
  });
  return {active:active?fields.indexOf(active):-1,bound};
}
assert.deepEqual(initialExerciseFocus({coarse:true,inputMode:'none'}),{active:0,bound:true});
assert.deepEqual(initialExerciseFocus({coarse:false,inputMode:null}),{active:0,bound:true});
assert.deepEqual(initialExerciseFocus({coarse:true,inputMode:'text'}),{active:-1,bound:true});
assert.deepEqual(initialExerciseFocus({coarse:true,inputMode:'none',fieldCount:0}),{active:-1,bound:false});
console.log('First answer field focuses immediately on desktop and with the Kokora touch keyboard.');
