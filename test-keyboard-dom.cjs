const assert=require('node:assert/strict');
class Element {
  constructor(tag){this.tagName=tag.toUpperCase();this.type=tag==='input'?'text':'';this.inputMode='';this.value='';this.selectionStart=this.selectionEnd=0;this.isConnected=true;this.attrs={};this.dataset={};this.children=[];this.events={};this.classList={add(){},remove(){}};this.style={setProperty(){},removeProperty(){}};}
  setAttribute(k,v){this.attrs[k]=v;} getAttribute(k){return this.attrs[k]??null;} removeAttribute(k){delete this.attrs[k];}
  appendChild(x){this.children.push(x);x.parent=this;return x;} replaceChildren(){this.children=[];} remove(){this.removed=true;}
  addEventListener(k,f){(this.events[k]??=[]).push(f);} removeEventListener(k,f){this.events[k]=(this.events[k]||[]).filter(x=>x!==f);}
  dispatchEvent(e){e.target=this;for(const f of this.events[e.type]||[])f(e);return true;}
  fire(type,extra={}){this.dispatchEvent({type,preventDefault(){},...extra});} focus(){doc.activeElement=this;this.fire('focus');} scrollIntoView(){} setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b;} contains(x){return this===x||this.children.some(c=>c.contains(x));}
}
const doc=new Element('document');doc.body=new Element('body');doc.documentElement=new Element('html');doc.createElement=t=>new Element(t);
let timeoutFn,intervalFn;const vibrations=[];
global.window={document:doc,navigator:{vibrate:n=>vibrations.push(n)},matchMedia:()=>({matches:true}),Event:class{constructor(type){this.type=type;}},setTimeout:f=>(timeoutFn=f,1),clearTimeout:()=>{},setInterval:f=>(intervalFn=f,2),clearInterval:()=>{intervalFn=null;},addEventListener(){},removeEventListener(){}};
const {attach}=require('./keyboard');const field=new Element('input'),submit=new Element('button');submit.disabled=false;let submits=0;submit.click=()=>submits++;
const dispose=attach([field],submit);assert.equal(field.getAttribute('inputmode'),'none');const panel=doc.body.children[0];assert.equal(panel.hidden,false);
let row=panel.children[0];row.children[0].fire('pointerdown');assert.equal(doc.activeElement,field);row.children[0].fire('pointerup');row.children[0].fire('click');assert.equal(field.value,'q');assert.deepEqual(vibrations,[8]);
assert.match(panel.children[2].children[0].innerHTML||'',/<svg/);assert.match(panel.children[2].children.at(-1).innerHTML||'',/<svg/);
let menuPrevented=false;row.children[0].fire('contextmenu',{preventDefault(){menuPrevented=true;}});assert(menuPrevented);
field.value='abcd';field.setSelectionRange(1,3);row.children[1].fire('click');assert.equal(field.value,'awd');
field.value='abcd';field.setSelectionRange(4,4);const backspace=panel.children[2].children.at(-1);backspace.fire('pointerdown');timeoutFn();intervalFn();assert.equal(field.value,'ab');assert.deepEqual(vibrations,[8,8,8,8]);backspace.fire('pointerup');assert.equal(intervalFn,null);
window.navigator.vibrate=()=>{throw Error('unsupported')};row.children[1].fire('click');assert.equal(field.value,'abw');delete window.navigator.vibrate;row.children[1].fire('click');assert.equal(field.value,'abww');
let bottom=panel.children.at(-1);bottom.children.at(-1).fire('click');assert.equal(submits,1);
assert.equal(bottom.children[1].children[0].textContent,'KOKORA');assert.equal(bottom.children[2].textContent,'↵');
const space=bottom.children[1];field.value='hello world';field.setSelectionRange(11,11);
space.fire('pointerdown',{pointerId:1,clientX:100});assert.equal(field.value,'hello world ','space is inserted immediately on press');timeoutFn();space.fire('pointermove',{pointerId:1,clientX:64});
assert.equal(field.value,'hello world');assert.equal(field.selectionStart,8);
space.fire('pointerup',{pointerId:1,clientX:64});space.fire('click');assert.equal(field.value,'hello world');
space.fire('pointerdown',{pointerId:2,clientX:100});assert.equal(field.value,'hello wo rld');space.fire('pointerup',{pointerId:2,clientX:100});space.fire('click');assert.equal(field.value,'hello wo rld');
space.fire('pointerdown',{pointerId:3,clientX:100});timeoutFn();space.fire('pointermove',{pointerId:3,clientX:-500});assert.equal(field.selectionStart,0);
space.fire('pointermove',{pointerId:3,clientX:500});assert.equal(field.selectionStart,field.value.length);space.fire('pointercancel',{pointerId:3});assert.equal(field.value,'hello wo rld');
field.value='abcdef';field.setSelectionRange(1,4);space.fire('pointerdown',{pointerId:5,clientX:100});assert.equal(field.value,'a ef');timeoutFn();assert.equal(field.value,'abcdef');assert.equal(field.selectionStart,1);assert.equal(field.selectionEnd,4);space.fire('pointerup',{pointerId:5,clientX:100});space.fire('click');
field.value='hello wo rld';field.setSelectionRange(field.value.length,field.value.length);
space.fire('click',{detail:0});assert.equal(field.value,'hello wo rld ');
doc.fire('focusin',{target:doc.body});assert.equal(panel.hidden,false);dispose();assert.equal(field.getAttribute('inputmode'),null);assert(panel.removed);
const russian=new Element('input'),disposeRussian=attach([russian],submit,'ru'),russianPanel=doc.body.children.at(-1);
assert.equal(russianPanel.attrs['aria-label'],'Русская клавиатура');russianPanel.children[0].children[0].fire('click');assert.equal(russian.value,'й');russian.fire('keydown',{isTrusted:true,key:'Escape'});assert.equal(russianPanel.hidden,true);assert.equal(russian.getAttribute('inputmode'),'text');disposeRussian();
const bilingual=new Element('input'),disposeBilingual=attach([bilingual],submit,'en',{bilingual:true}),bilingualPanel=doc.body.children.at(-1);
for(const [before,after] of [['en','ru'],['ru','en']]){
  const language=bilingualPanel.children.at(-1).children.find(x=>x.dataset.keyId==='language');
  language.fire('pointerdown');assert.equal(bilingualPanel.dataset.language,before,'do not replace the switch before the touch click');
  language.fire('pointerup');language.fire('click',{detail:1});assert.equal(bilingualPanel.dataset.language,after,'one tap toggles the language exactly once');
}
disposeBilingual();
console.log('Keyboard attach, edit, submit, fallback and cleanup OK');
const correctionField=new Element('input');
const stopCorrection=attach([correctionField],submit,'en',{completions:()=>[],reliableSpace:true});
const correctionPanel=doc.body.children.at(-1);
function key(id){return correctionPanel.children.flatMap(row=>row.children).find(button=>button.dataset.keyId===id);}
function setWord(word){
  correctionField.value=word;
  correctionField.setSelectionRange(word.length,word.length);
  correctionField.fire('input');
}
function tap(id){key(id).fire('click',{detail:0});}
function originalSuggestion(){return correctionPanel.children[0].children[0];}
setWord('the parcle');
tap('space');
assert.equal(correctionField.value,'the parcel ');
tap('backspace');
assert.equal(correctionField.value,'the parcel','deleting the separator leaves the corrected word');
assert.equal(originalSuggestion().textContent,'«parcle»');
originalSuggestion().onclick();
assert.equal(correctionField.value,'the parcle','explicitly restore the original after deleting the separator');
tap('space');
assert.equal(correctionField.value,'the parcle ','the explicit restore survives retyping a space');
setWord('Kanada');
tap('space');
assert.equal(correctionField.value,'Canada ');
originalSuggestion().onclick();
assert.equal(correctionField.value,'Kanada ','explicit restore preserves the separator if it is still there');
setWord('parcle');
tap('space');
tap('space');
tap('backspace');
tap('backspace');
assert.equal(correctionField.value,'parcel','deleting two spaces leaves the corrected word');
tap('backspace');
assert.equal(correctionField.value,'parce','a further press deletes a letter normally');
stopCorrection();
const ruAlt=new Element('input');
const stopRuAlt=attach([ruAlt],submit,'ru',{bilingual:true,completions:()=>[]});
const altPad=doc.body.children.at(-1);
function altButton(id){return altPad.children.flatMap(row=>row.children).find(button=>button.dataset.keyId===id);}
function ruKey(char){return altButton('text-'+char.charCodeAt(0));}
const e=ruKey('е'),soft=ruKey('ь');
e.fire('pointerdown',{pointerId:6,clientX:0,clientY:0});
e.fire('pointerup',{pointerId:6});
e.fire('click',{detail:1});
assert.equal(ruAlt.value,'е','simple tap enters the visible letter once');
e.fire('pointerdown',{pointerId:7,clientX:0,clientY:0});
timeoutFn();
e.fire('pointerup',{pointerId:7});
e.fire('click',{detail:1});
assert.equal(ruAlt.value,'её','hold E inserts only Ё');
soft.fire('pointerdown',{pointerId:8,clientX:0,clientY:0});
timeoutFn();
soft.fire('pointerup',{pointerId:8});
soft.fire('click',{detail:1});
assert.equal(ruAlt.value,'еёъ','hold Ь inserts only Ъ');
e.fire('pointerdown',{pointerId:9,clientX:0,clientY:0});
e.fire('pointermove',{pointerId:9,clientX:80,clientY:0});
timeoutFn();e.fire('pointerup',{pointerId:9});
assert.equal(ruAlt.value,'еёъ','sliding away from the alternate does not type');
altButton('symbols').fire('click',{detail:1});
assert(ruKey('ё')&&ruKey('ъ'),'extra letters also have visible keys on the symbols page');
ruKey('ё').fire('click',{detail:0});
assert.equal(ruAlt.value,'еёъё');
stopRuAlt();
window.location={search:'?keyboard=native'};
const existingPanelCount=doc.body.children.length;
const nativeField=new Element('input');nativeField.setAttribute('spellcheck','false');
let nativeDone=0;
const stopNative=attach([nativeField],submit,'ru',{onDone:()=>nativeDone++});
assert.equal(doc.body.children.length,existingPanelCount,'native preview does not open the custom pad');
assert.equal(nativeField.getAttribute('inputmode'),'text');
assert.equal(nativeField.getAttribute('autocomplete'),'off');
assert.equal(nativeField.getAttribute('autocorrect'),'on');
assert.equal(nativeField.getAttribute('spellcheck'),'true');
assert.equal(nativeField.getAttribute('lang'),'ru');
nativeField.fire('keydown',{key:'Enter',isComposing:true});assert.equal(nativeDone,0);
nativeField.fire('keydown',{key:'Enter'});assert.equal(nativeDone,1);
stopNative();
assert.equal(nativeField.getAttribute('inputmode'),null);
assert.equal(nativeField.getAttribute('spellcheck'),'false');
assert.equal(nativeField.getAttribute('lang'),null);
delete window.location;
