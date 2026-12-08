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
assert.ok(voice.length>=2);
assert.ok(voice.every((i,k)=>!k||i-voice[k-1]>=3));
assert.deepEqual(queue.map(x=>x.v.id).sort(),items.map(x=>x.v.id).sort());
assert.equal(queue[voice[0]].voiceFallback,'customEnToRuWrite');
assert.equal(items[4].mode,'customEnToRuWrite');
assert.ok(queue.some(q=>q.v.id==='stay in'&&q.mode==='customRuToEnWrite'));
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
assert.match(fs.readFileSync('mixed-voice-training.js','utf8'),/Пропустить без ошибки/);
assert.match(fs.readFileSync('app.js','utf8'),/onUnrecognized:.*nextFolderQ/);
const {retryContext}=require('./mixed-voice-training');
assert.equal(retryContext('think'),'I … so.');
assert.equal(retryContext('foresee'),'I did not … that.');
assert.equal(retryContext('night'),'');
const repeated=[
 make('night','studyWord'),make('night','customRuToEnWrite'),
 ...['warm','rain','early','late','then'].map(id=>make(id,'customRuToEn')),
 make('night','customRuToEnWrite'),
 ...['warm','rain','early','late','then'].map(id=>make(id,'customEnToRu')),
 make('night','customEnToRuWrite'),
 ...['warm','rain','early','late','then'].map(id=>make(id,'customRuToEnWrite')),
];
const arranged=plan(repeated);
const nightVoice=arranged.map((q,i)=>q.mode==='voiceSpeak'&&q.v.id==='night'?i:-1).filter(i=>i>=0);
assert.equal(nightVoice.length,2,'a new word gets a second spoken recall after a gap');
assert.equal(arranged[1].mode,'customRuToEn','recognition before spoken recall');
assert.ok(nightVoice[0]>=4&&nightVoice[0]<7,'first speech follows other cards soon after initial choice');
assert.ok(nightVoice[1]-nightVoice[0]>=6,'later review is separated from first speech');
assert.deepEqual(arranged.map(q=>q.v.id).sort(),repeated.map(q=>q.v.id).sort());
const reviewBatch=(ids)=>['customRuToEn','customEnToRu','customRuToEnWrite'].flatMap(mode=>ids.map(id=>make(id,mode)));
const dueBatch=reviewBatch(['night','warm','rain','early','late','then']);
const voicedReview=plan(dueBatch,{review:true});
const reviewSlots=voicedReview.flatMap((q,i)=>q.mode==='voiceSpeak'?[i]:[]);
assert.ok(reviewSlots.length>=3&&reviewSlots.length<=Math.floor(dueBatch.length/4),'several voice cards in a regular review');
assert.ok(reviewSlots.every((i,k)=>i>=2&&(!k||i-reviewSlots[k-1]>=3)));
assert.equal(plan(reviewBatch(['night']),{review:true}).filter(q=>q.mode==='voiceSpeak').length,1,'even a one-word review has oral recall');
assert.equal(plan(reviewBatch(['stay in','on purpose']),{review:true}).filter(q=>q.mode==='voiceSpeak').length,0,'phrases remain non-oral');
assert.deepEqual(voicedReview.map(q=>q.v.id),dueBatch.map(q=>q.v.id),'review keeps the same cards and order');
assert.match(fs.readFileSync('app.js','utf8'),/KokoraVoiceTraining\?\.plan\(items,\{review:true\}\)/);
const beginners=['night','warm','rain','early','late','then'];
const learning=beginners.flatMap(id=>[make(id,'studyWord'),make(id,'customRuToEnWrite')]).concat(reviewBatch(beginners));
const newQueue=plan(learning,{newWords:true});
assert.deepEqual(newQueue.slice(0,2).map(q=>[q.v.id,q.mode]),[['night','studyWord'],['night','voiceSpeak']]);
assert.deepEqual(newQueue.map(q=>q.v.id).sort(),learning.map(q=>q.v.id).sort(),'retain all repetitions');
for(const id of beginners.slice(1)){
 const intro=newQueue.findIndex(q=>q.v.id===id&&q.mode==='studyWord');
 const choice=newQueue.findIndex(q=>q.v.id===id&&q.mode==='customRuToEn');
 const oral=newQueue.findIndex(q=>q.v.id===id&&q.mode==='voiceSpeak');
 assert.ok(choice>intro&&oral-choice>=3,id+' must get a choice, then delayed speaking');
}
assert.ok(newQueue.filter(q=>q.v.id==='night'&&q.mode==='voiceSpeak').length>=2,'first word returns for spoken recall in a long batch');
const justOne=[make('night','studyWord'),...reviewBatch(['night'])];
assert.equal(plan(justOne,{newWords:true})[1].mode,'voiceSpeak','voice appears even in a one-word folder');
const withPhrases=[make('on purpose','studyWord'),...reviewBatch(['on purpose'])];
assert.ok(plan(withPhrases,{newWords:true}).every(q=>q.mode!=='voiceSpeak'));
const voiceSrc=fs.readFileSync('mixed-voice-training.js','utf8');
assert.match(voiceSrc,/warmWhenIdle\(\(\)=>true\);\s*$/m,'warm the cached model on entry, before the dictionary');
assert.match(voiceSrc,/prepareTimer=setTimeout\(\(\)=>\{if\(valid\(\)&&pending\)neutral.hidden=false;\},4500\)/,'slow preparation is skippable without an error');
const engineSrc=fs.readFileSync('mixed-voice-engine.js','utf8');
assert.match(engineSrc,/usedSaved && error.code==='archive-size'/,'transient startup failures do not delete the saved archive');
assert.ok(recognizes('sync',recognitionTargets('sink')),'spoken homophones have the same sound');
assert.ok(recognizes('synch',recognitionTargets('sink')));
assert.ok(recognizes('sink',recognitionTargets('sync')));
assert.ok(!recognizes('sing',recognitionTargets('sink')),'near sounds are not accepted');
assert.ok(!recognizes('sank',recognitionTargets('sink')));
const { speechBoundary }=require('./mixed-voice-engine');
const loud=new Float32Array(1600).fill(.04), quiet=new Float32Array(1600);
const utterance={};
for(let i=0;i<12;i++)assert.equal(speechBoundary(quiet,utterance).flush,false,'no finalization without speech');
assert.equal(speechBoundary(loud,utterance).heard,true);
assert.equal(speechBoundary(loud,utterance).flush,false);
for(let i=0;i<6;i++)assert.equal(speechBoundary(quiet,utterance).flush,false);
assert.equal(speechBoundary(quiet,utterance).flush,true,'flush after a brief pause');
assert.equal(speechBoundary(quiet,utterance).flush,false,'do not flush silence repeatedly');
assert.match(fs.readFileSync('mixed-voice-training.js','utf8'),/Не слышу голос/);
