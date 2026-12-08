const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const speech=require('./card-speech.js');
const local={lang:'en-GB',name:'Daniel',localService:true};
const remote={lang:'en-US',name:'Google US English',localService:false};
const native={lang:'en-US',name:'Samantha',localService:true,default:true};

function fixture(file,{voices=[],visible=true}={}){
  const source=fs.readFileSync(__dirname+'/'+file,'utf8');
  const start=source.indexOf('let speechTimer=null;'),end=source.indexOf('\nfunction autoSpeakForQuestion',start);
  assert(start>=0&&end>start,'pronunciation implementation is available');
  const spoken=[],events={},timers=new Map(),plays=[];let next=0;
  let rejectPlayback,cancellations=0,resumes=0;
  class U{constructor(text){this.text=text}}
  class Audio{
    play(){plays.push(this.src);return new Promise((_res,reject)=>{rejectPlayback=reject;});}
    pause(){}
  }
  const doc={hidden:!visible,addEventListener(name,fn){events[name]=fn}};
  const synth={pending:false,speaking:false,paused:false,getVoices:()=>voices,speak(u){spoken.push(u);},cancel(){cancellations++;},resume(){resumes++}};
  const window={document:doc,speechSynthesis:synth,CardSpeech:speech,addEventListener(){},setTimeout(fn){timers.set(++next,fn);return next},clearTimeout(i){timers.delete(i)}};
  const context={window,document:doc,SpeechSynthesisUtterance:U,Audio,AUDIO_DATA:{49:'data:audio/mpeg;base64,abc'},soundOn:false,normalize:t=>t.toLowerCase(),verbs:[{n:49,inf:'go'}],clearTimeout:window.clearTimeout};
  vm.createContext(context);vm.runInContext(source.slice(start,end),context);
  return {context,synth,spoken,plays,events,doc,timers,cancelCount:()=>cancellations,resumeCount:()=>resumes,reject:()=>rejectPlayback(new Error('play failed'))};
}
(async()=>{
  for(const file of ['app.js','app-account-test.js']){
    const opts={hint:true,allowRecording:true};
    const noVoices=fixture(file);
    noVoices.context.speak('parcel',false,opts);
    assert.equal(noVoices.spoken.length,0,'automatic effects remain muted');
    noVoices.context.speak('parcel',true,opts);
    assert.equal(noVoices.spoken[0].text,'parcel','a tap speaks without waiting for voice enumeration');
    assert.equal(noVoices.spoken[0].lang,'en-US');
    assert.equal(noVoices.cancelCount(),0,'do not disturb a fresh iOS gesture with unnecessary cancellation');
    assert.equal(noVoices.resumeCount(),0);
    noVoices.synth.paused=true;noVoices.context.speak('boxes',true,opts);
    assert.equal(noVoices.resumeCount(),1,'a paused engine resumes on the tap');
    assert.equal(noVoices.spoken.at(-1).text,'boxes');

    const localFirst=fixture(file,{voices:[remote,local,native]});
    localFirst.context.speak('parcel',true,opts);
    assert.equal(localFirst.spoken[0].voice,native,'manual hint prefers the available device voice');
    const onlyUK=fixture(file,{voices:[remote,local]});
    onlyUK.context.speak('parcel',true,opts);
    assert.equal(onlyUK.spoken[0].voice,local);
    assert.equal(onlyUK.spoken[0].lang,'en-GB');

    const remoteError=fixture(file,{voices:[remote]});
    remoteError.context.speak('parcel',true,opts);
    const first=remoteError.spoken[0];assert.equal(first.voice,remote);
    first.onerror({error:'network'});assert.equal(remoteError.spoken.length,2,'try English default on unavailable voices');
    assert.equal(remoteError.spoken[1].voice,undefined);
    remoteError.context.speak('later',true,opts);
    remoteError.spoken[1].onerror({error:'voice-unavailable'});
    assert.equal(remoteError.spoken.length,3,'stale errors cannot restart replaced speech');
    remoteError.spoken[2].onerror({error:'interrupted'});
    assert.equal(remoteError.spoken.length,3,'intentionally interrupted audio does not restart');

    const media=fixture(file);
    media.context.speak('go',true,opts);
    assert.equal(media.plays.length,1,'known exact base word plays an embedded recording directly from the click');
    assert.equal(media.spoken.length,0);
    media.reject();await Promise.resolve();
    assert.equal(media.spoken[0].text,'go','failed media falls back to native synthesis');
    media.context.speak('went',true,{hint:true,allowRecording:false});
    assert.equal(media.spoken.at(-1).text,'went','contextual form must not play the base recording');
    assert.equal(media.plays.length,1);
    media.context.speak('go',true,opts);media.doc.hidden=true;media.events.visibilitychange();
    const before=media.spoken.length;
    media.reject();await Promise.resolve();
    assert.equal(media.spoken.length,before,'failed recording does not play after backgrounding');
  }
  console.log('Hint pronunciation: synchronous activation, device/default TTS, exact offline recordings, and cancellation.');
})().catch(err=>{console.error(err);process.exitCode=1;});
