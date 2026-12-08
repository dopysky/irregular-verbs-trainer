const assert=require('node:assert/strict');
const fs=require('node:fs');
const {plan, mask}=require('./mixed-voice-training');
const make=(id,mode,word=id)=>({v:{id,word},mode,custom:true});
const items=[
 make('night','studyWord'),make('night','customRuToEn'),make('early','studyWord'),make('early','customEnToRu'),
 make('night','customEnToRuWrite'),make('early','customRuToEnWrite'),make('stay in','customRuToEn'),make('stay in','customRuToEnWrite'),
 make('late','customRuToEn'),make('then','customRuToEn'),make('early','customEnToRuWrite'),make('late','customRuToEnWrite'),make('then','customEnToRuWrite'),
];
const queue=plan(items);
const voice=queue.map((x,i)=>x.mode==='voiceSpeak'?i:null).filter(x=>x!==null);
assert.deepEqual(voice,[4,10]);
assert.deepEqual(queue.map(x=>x.v.id),items.map(x=>x.v.id));
assert.equal(queue[4].voiceFallback,'customEnToRuWrite');
assert.equal(items[4].mode,'customEnToRuWrite');
assert.equal(queue[7].mode,'customRuToEnWrite');
assert.equal(mask('usually',0),'');
assert.equal(mask('usually',1),'u · · · · · ·');
assert.equal(mask('usually',70),'u s u a l l ·');
assert.match(fs.readFileSync('app.js','utf8'),/KokoraVoiceTraining\?\.plan\(items\)/);
assert.match(fs.readFileSync('app.js','utf8'),/'studyWord','verbForms','voiceSpeak'/);
console.log('Voice queue is spaced, follows multiple choice, offers written fallback and preserves IDs.');
assert.match(fs.readFileSync('app.js','utf8'),/mountEntry\(document.querySelector\('#dict-tools \.dictionary-training'\)\)/);
assert.match(fs.readFileSync('mixed-voice-training.js','utf8'),/id='dictionary-voice-entry'/);
const {recognitionTargets}=require('./mixed-voice-training');
const {recognizes}=require('./mixed-voice-engine');
assert.ok(recognizes('for see you',recognitionTargets('foresee')));
assert.ok(recognizes('four see',recognitionTargets('foresee')));
assert.ok(!recognizes('see you',recognitionTargets('foresee')));
assert.ok(!recognizes('for sea',recognitionTargets('foresee')));
assert.deepEqual(recognitionTargets('night'),['night']);
assert.doesNotMatch(fs.readFileSync('mixed-voice-training.js','utf8'),/Ответить письменно/);
assert.match(fs.readFileSync('mixed-voice-training.js','utf8'),/Дальше без оценки/);
assert.match(fs.readFileSync('app.js','utf8'),/onUnrecognized:.*nextFolderQ/);
const {retryContext}=require('./mixed-voice-training');
assert.equal(retryContext('think'),'I … so.');
assert.equal(retryContext('foresee'),'I did not … that.');
assert.equal(retryContext('night'),'');
