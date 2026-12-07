const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
async function testSignals(){
  const events={},started=[],stopped=[];let resolveResume,context;
  class Audio{constructor(src){if(src.endsWith('/correct.mp3'))throw Error('test the Web Audio fallback')}pause(){} play(){return Promise.resolve()}}
  class AudioContext{constructor(){context=this;this.state='suspended';this.currentTime=0;this.destination={}}resume(){return new Promise(resolve=>{resolveResume=()=>{this.state='running';resolve()}})}createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}}}createOscillator(){return {frequency:{setValueAtTime(){}},connect(){},disconnect(){},start(){started.push(1)},stop(){stopped.push(1)}}}}
  const document={hidden:false,addEventListener(name,fn){events[name]=fn}},window={Audio,AudioContext,setTimeout,clearTimeout,addEventListener(name,fn){events['window:'+name]=fn}};
  vm.runInNewContext(fs.readFileSync(__dirname+'/training-sound.js','utf8'),{window});const sound=window.bindTrainingSound(document,()=>true);
  sound.result(true);assert.equal(started.length,0,'do not schedule tones in a suspended audio context');
  document.hidden=true;events.visibilitychange();resolveResume();await Promise.resolve();await Promise.resolve();assert.equal(started.length,0,'an answer sound must not play after returning from the background');
  document.hidden=false;context.state='suspended';sound.result(true);assert.equal(started.length,0);resolveResume();await Promise.resolve();await Promise.resolve();assert.equal(started.length,3,'a new foreground answer plays when audio resumes');
  document.hidden=true;events.visibilitychange();assert(stopped.length>=6,'backgrounding stops active answer sounds');
}
function testSpeech(file){
  const src=fs.readFileSync(__dirname+'/'+file,'utf8'),start=src.indexOf('let speechTimer=null;'),end=src.indexOf('\nfunction autoSpeakForQuestion',start);assert(start>=0&&end>start);
  const events={},timers=new Map(),spoken=[];let next=0,cancels=0;
  const document={hidden:false,addEventListener(name,fn){events[name]=fn}};
  const window={document,addEventListener(name,fn){events['window:'+name]=fn},CardSpeech:{chooseVoice:()=>null},speechSynthesis:{cancel(){cancels++},resume(){},getVoices(){return []},speak(u){spoken.push(u)}},setTimeout(fn){timers.set(++next,fn);return next},clearTimeout(id){timers.delete(id)}};
  class SpeechSynthesisUtterance{constructor(text){this.text=text}}
  const c={window,document,SpeechSynthesisUtterance,clearTimeout:window.clearTimeout,soundOn:true};vm.createContext(c);vm.runInContext(src.slice(start,end),c);
  c.autoSpeakCurrent('hello');assert.equal(timers.size,1);document.hidden=true;events.visibilitychange();assert.equal(timers.size,0,'backgrounding cancels pending speech');
  c.speak('hello',true);assert.equal(spoken.length,0,'no speech while hidden');document.hidden=false;c.speak('hello',true);assert.equal(spoken.length,1,'speech works again when visible');assert(cancels>0);
}
(async()=>{await testSignals();testSpeech('app.js');testSpeech('app-account-test.js');console.log('Backgrounded sound is cancelled; new sound remains available.')})().catch(e=>{console.error(e);process.exitCode=1});
