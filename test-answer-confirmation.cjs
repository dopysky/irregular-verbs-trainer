const assert=require('node:assert/strict');
const fs=require('node:fs');
const {showCorrect}=require('./training-ui');
function confirmation(tagName){
  const created=[];
  const ownerDocument={createElement(tag){const e={tag,children:[],appendChild(v){this.children.push(v)},setAttribute(k,v){this[k]=v}};created.push(e);return e;}};
  const parentNode={insertBefore(a,b){this.child=a;assert.equal(b,target);}};
  const target={tagName,ownerDocument,parentNode,classList:{add(v){target.class=v;}},appendChild(e){this.child=e;}};
  assert.doesNotThrow(()=>showCorrect({querySelectorAll:()=>[target]}));
  const overlay=created[0];
  assert.equal(overlay.className,'answer-confirmation');
  assert.equal(overlay.role,'status');
  assert.match(overlay.innerHTML,/<svg .*aria-hidden="true"/);
  assert.match(overlay.innerHTML,/<span>Верно<\/span>/);
  assert(!overlay.innerHTML.includes('✓'));
  const check=/<path d="m5 12 4 4L19 6"\/>/;
  assert.match(overlay.innerHTML,check);
  assert.match(fs.readFileSync('vocabulary-quick.js','utf8'),check,'same check icon as dictionary');
  if(tagName==='INPUT')assert.deepEqual(parentNode.child.children,[target,overlay]);
  else assert.equal(target.child,overlay);
}
confirmation('INPUT');
confirmation('BUTTON');
const styles=fs.readFileSync('training.css','utf8');
assert.match(styles,/\.answer-confirmation\{[^}]*font-style:normal/);
for(const file of ['index.html','account.html','sw.js']){
 const source=fs.readFileSync(file,'utf8');
 for(const asset of ['training-ui.js?v=54.16.5','training.css?v=54.15.2'])assert(source.includes(asset),file+': '+asset);
}
console.log('Exercise confirmation uses the same SVG check as the dictionary; label is not italic.');
