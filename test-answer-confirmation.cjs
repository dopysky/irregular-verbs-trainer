const assert=require('node:assert/strict');
const fs=require('node:fs');
const {showCorrect,celebration}=require('./training-ui');
function confirmation(tagName){
  const created=[];
  const ownerDocument={createElement(tag){const e={tag,children:[],appendChild(v){this.children.push(v)},setAttribute(k,v){this[k]=v}};created.push(e);return e;}};
  const parentNode={insertBefore(a,b){this.child=a;assert.equal(b,target);}};
  const target={tagName,ownerDocument,parentNode,classList:{add(v){target.class=v;}},appendChild(e){this.child=e;}};
  assert.doesNotThrow(()=>showCorrect({querySelectorAll:()=>[target]}));
  const overlay=created[0];
  assert.equal(overlay.className,'answer-confirmation');
  assert.equal(overlay.role,'status');
  assert.equal(overlay.textContent,'Верно');
  assert.equal(overlay.innerHTML,undefined);
  if(tagName==='INPUT')assert.deepEqual(parentNode.child.children,[target,overlay]);
  else assert.equal(target.child,overlay);
}
confirmation('INPUT');
confirmation('BUTTON');
const styles=fs.readFileSync('training.css','utf8');
assert.match(styles,/\.answer-confirmation\{[^}]*font-style:normal/);
for(const file of ['index.html','account.html','sw.js']){
 const source=fs.readFileSync(file,'utf8');
 for(const asset of ['training-ui.js?v=54.16.6','training.css?v=54.15.3'])assert(source.includes(asset),file+': '+asset);
}
assert.match(celebration(true),/kokora-confetti/);
assert(!celebration(false).includes('kokora-confetti'));
assert(!/✓|✔/.test(celebration(true)));
assert(styles.includes('@media(prefers-reduced-motion:reduce){.kokora-confetti{display:none;animation:none}}'));
console.log('Text-only feedback and a small reduced-motion-safe confetti celebration.');
