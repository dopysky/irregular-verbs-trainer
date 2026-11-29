const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const speech=require('./card-speech.js');
assert.deepEqual(speech.formsParts({inf:'burn',past:'burnt/burned',part:'burnt/burned'}),['burn','burnt, burned','burnt, burned']);
const src=fs.readFileSync(__dirname+'/app.js','utf8'),start=src.indexOf('let speechTimer=null;'),end=src.indexOf('\nfunction autoSpeakForQuestion',start);
let timers=new Map(),next=1,spoken=[];class U{constructor(text){this.text=text}}
const synth={cancel(){},resume(){},getVoices(){return []},speak(u){spoken.push(u)}};
const w={speechSynthesis:synth,CardSpeech:{chooseVoice:()=>null},setTimeout(fn,ms){let id=next++;timers.set(id,{fn,ms});return id},clearTimeout(id){timers.delete(id)}};
const c={window:w,SpeechSynthesisUtterance:U,clearTimeout:id=>w.clearTimeout(id),soundOn:true};vm.createContext(c);vm.runInContext(src.slice(start,end),c);
c.speak(speech.formsParts({inf:'burn',past:'burnt/burned',part:'burnt/burned'}),true);assert.equal(spoken.length,1);assert.equal(spoken[0].text,'burn');
spoken[0].onend();let t=[...timers.values()][0];assert.ok(t.ms>=400);timers.clear();t.fn();assert.equal(spoken[1].text,'burnt, burned');
spoken[1].onend();t=[...timers.values()][0];assert.ok(t.ms>=400);timers.clear();t.fn();assert.equal(spoken[2].text,'burnt, burned');
c.speak(['go','went','gone'],true);spoken.at(-1).onend();c.stopPronunciation();assert.equal(timers.size,0,'stopping cancels pending form');
console.log('A pause separates each verb form; cancellation stops the queue.');
