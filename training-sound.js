/* Единые сигналы интерфейса. Произношение работает отдельно. */
(function(root){
  'use strict';
  const signals={
    correct:{volume:.32,length:.52,type:'sine',tones:[[784,0,.22],[1046.5,.07,.30],[1318.5,.14,.32]]}
  };
  function bind(document,isEnabled){
    let context,stopEffect,resumePending,sequence=0;
    const oscillators=new Set();
    const effects={};
    for(const [kind,src] of Object.entries({
      click:'assets/sounds/neutral.mp3',
      correct:'assets/sounds/correct.mp3',
      wrong:'assets/sounds/incorrect-270300.mp3'
    })){
      try{const audio=new root.Audio(src);audio.preload='auto';effects[kind]=audio;}catch{}
    }
    function unlock(){
      const Audio=root.AudioContext||root.webkitAudioContext;
      if(!Audio)return;
      context ||= new Audio();
      if((context.state==='suspended'||context.state==='interrupted')&&!resumePending){
        const promise=context.resume();
        if(promise?.then){resumePending=promise;const clear=()=>{if(resumePending===promise)resumePending=null;};promise.then(clear,clear);}
      }
      return context;
    }
    function stop(){
      sequence++;root.clearTimeout(stopEffect);
      for(const audio of Object.values(effects)){try{audio.pause();audio.currentTime=0;}catch{}}
      for(const oscillator of oscillators){try{oscillator.stop();}catch{}}
      oscillators.clear();
    }
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
    root.addEventListener?.('pagehide',stop);
    function play(kind){
      if(!isEnabled()||document.hidden)return;
      const request=++sequence,requestedAt=Date.now();
      const active=()=>request===sequence&&!document.hidden&&isEnabled()&&Date.now()-requestedAt<=1000;
      // Use a media element directly in the answer gesture. On iOS a running
      // Web Audio context does not guarantee audible feedback.
      function playClip(audio,onFailure){
        try{
          audio.pause();audio.currentTime=0;
          audio.play()?.catch(()=>{if(active())onFailure?.();});
          return true;
        }catch{return false;}
      }
      root.clearTimeout(stopEffect);
      if(kind==='wrong'){
        const audio=effects.wrong;
        if(audio&&playClip(audio))stopEffect=root.setTimeout(()=>audio.pause(),650);
        return;
      }
      function synthesize(){
        if(!active())return;
        try{
          const c=unlock();
          if(!c)return;
          const emit=()=>{
            if(!active()||c.state!=='running')return;
            const {volume,length,type,tones}=signals[kind],now=c.currentTime;
            const master=c.createGain();
            master.gain.setValueAtTime(.0001,now);
            master.gain.exponentialRampToValueAtTime(volume,now+.012);
            master.gain.exponentialRampToValueAtTime(.0001,now+length);
            master.connect(c.destination);
            let remaining=tones.length;
            for(const [frequency,delay,duration] of tones){
              const start=now+delay,oscillator=c.createOscillator(),gain=c.createGain();
              oscillator.type=type;
              oscillator.frequency.setValueAtTime(frequency,start);
              gain.gain.setValueAtTime(.0001,start);
              gain.gain.exponentialRampToValueAtTime(.72,start+.012);
              gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
              oscillator.connect(gain);gain.connect(master);
              oscillator.onended=()=>{
                oscillators.delete(oscillator);
                oscillator.disconnect();gain.disconnect();
                if(--remaining===0)master.disconnect();
              };
              oscillators.add(oscillator);oscillator.start(start);oscillator.stop(start+duration+.02);
            }
          };
          if(c.state==='running')emit();else resumePending?.then(emit,()=>{});
        }catch{}
      }
      if(!effects.correct||!playClip(effects.correct,synthesize))synthesize();
    }
    document.addEventListener('keydown',event=>{if(event.isTrusted&&isEnabled())try{unlock();}catch{}},true);
    document.addEventListener('click',event=>{
      if(!event.isTrusted)return;
      const button=event.target.closest?.('button, [role="button"], summary');
      if(!button||button.matches(':disabled,[aria-disabled="true"]'))return;
      if(isEnabled()||button.id==='sound-toggle')try{unlock();}catch{}
    },true);
    return {
      result(ok){
        play(ok?'correct':'wrong');
      },
      click(){}
    };
  }
  root.bindTrainingSound=bind;
})(window);
