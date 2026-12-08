(function(root){
  'use strict';
  const eligible=q=>/^custom(?:RuToEn|EnToRu)(?:Write)?$/.test(q.mode)&&
    !!String(q.v.translation??'x').trim()&&/^[a-z]{3,24}(?:'[a-z]+)?$/i.test(q.v.word);
  function planReview(items){
    const spoken=new Set(), budget=Math.max(1,Math.floor(items.length/4));
    let last=-3;
    return items.map((item,i)=>{
      if(i<2||i-last<3||spoken.size>=budget||!eligible(item)||spoken.has(item.v.id))return item;
      spoken.add(item.v.id);last=i;
      return {...item,mode:'voiceSpeak',voiceFallback:item.mode};
    });
  }
  function planNewWords(items){
    const intros=new Map(), firstChoices=new Map(), reserved=new Map();
    items.forEach((q,i)=>{
      const id=q.v.id;
      if(q.mode==='studyWord'&&!intros.has(id))intros.set(id,i);
      if(!intros.has(id)||!eligible(q))return;
      if(!firstChoices.has(id))firstChoices.set(id,i);
      else reserved.set(id,i);
    });
    if(!reserved.size)return null;
    const take=new Set(reserved.values()), pending=new Set(reserved.keys());
    const first=pending.values().next().value;
    const output=[], chosen=new Map(), lastSeen=new Map();
    let lastVoice=-3;
    const appendVoice=id=>{
      const item=items[reserved.get(id)];
      lastVoice=output.length;lastSeen.set(id,lastVoice);pending.delete(id);
      output.push({...item,mode:'voiceSpeak',voiceFallback:item.mode});
    };
    items.forEach((item,i)=>{
      if(take.has(i))return;
      const id=item.v.id;
      if(firstChoices.get(id)===i){
        chosen.set(id,output.length);
        if(item.mode.endsWith('Write'))item={...item,mode:'customRuToEn'};
      }
      lastSeen.set(id,output.length);output.push(item);
      if(id===first&&intros.get(id)===i){appendVoice(id);return;}
      if(output.length-lastVoice<3)return;
      const due=[...pending].find(key=>output.length-chosen.get(key)>=3&&output.length-lastSeen.get(key)>=3);
      if(due)appendVoice(due);
    });
    pending.forEach(appendVoice);
    // Bring back the first word once in longer sets, without clustering
    // microphone cards or losing all of the first word's written practice.
    const firstVoice=output.findIndex(q=>q.mode==='voiceSpeak'&&q.v.id===first);
    for(let i=output.length-1;i>=firstVoice+8;i--){
      const item=output[i];
      if(item.v.id!==first||!eligible(item)||output.slice(i-2,i+3).some(q=>q.mode==='voiceSpeak'))continue;
      output[i]={...item,mode:'voiceSpeak',voiceFallback:item.mode};break;
    }
    return output;
  }
  function plan(items,{review=false,newWords=false}={}){
    if(review)return planReview(items);
    if(newWords){const ready=planNewWords(items);if(ready)return ready;}
    const fresh=new Set(items.filter(q=>q.mode==='studyWord').map(q=>q.v.id));
    const choice=new Map(), latest=new Map(), voice=new Map(), used=new Set();
    const firstTest=new Set(), output=[];
    const budget=Math.floor(items.length/4);
    let voiceCount=0,lastVoice=-3;
    for(let i=0;i<items.length;i++){
      if(used.has(i))continue;
      let q=items[i];const id=q.v.id;
      if(fresh.has(id)&&eligible(q)&&!firstTest.has(id)){
        firstTest.add(id);
        if(q.mode.endsWith('Write'))q={...q,mode:'customRuToEn'};
      }
      const at=output.length;
      output.push(q);latest.set(id,at);
      if(['customRuToEn','customEnToRu'].includes(q.mode)&&!choice.has(id))choice.set(id,at);
      const next=output.length;
      if(voiceCount>=budget||next<4||next-lastVoice<3)continue;
      const due=[...choice].filter(([key,begin])=>{
        const prior=voice.get(key);
        return next-begin>=3&&next-latest.get(key)>=3&&(!prior||
          (fresh.has(key)&&prior.count===1&&next-prior.at>=6));
      }).sort(([a,x],[b,y])=>
        Number(fresh.has(b))-Number(fresh.has(a))||Number(voice.has(b))-Number(voice.has(a))||x-y);
      for(const [key] of due){
        // Move an existing later card into the speaking slot. No new cards,
        // no duplicate IDs, and a learner can still turn off speaking.
        const future=items.findIndex((it,j)=>j>i&&!used.has(j)&&it.v.id===key&&eligible(it));
        if(future===-1)continue;
        used.add(future);const item=items[future],previous=voice.get(key);
        voice.set(key,{at:next,count:(previous?.count||0)+1});latest.set(key,next);
        output.push({...item,mode:'voiceSpeak',voiceFallback:item.mode});
        voiceCount++;lastVoice=next;
        break;
      }
    }
    return output;
  }
  function mask(word,n){
    if(n<=0)return '';
    const chars=[...word], visible=Math.min(n,Math.max(1,chars.length-1));
    return chars.map((c,i)=>i<visible?c:'·').join(' ');
  }
  function recognitionTargets(word){
    // The local decoder sometimes splits this compound into homophones.
    // Preserve token boundaries; never accept arbitrary spelling distances.
    const normalized=String(word).trim().toLowerCase();
    // These are exact homophones, not spelling corrections. The
    // equivalence is only used for spoken cards; written answers stay strict.
    if(['sink','sync','synch'].includes(normalized))return [word,...['sink','sync','synch'].filter(form=>form!==normalized)];
    return normalized==='foresee'?[word,'for see','fore see','four see']:[word];
  }
  function retryContext(word){
    const normalized=String(word).trim().toLowerCase();
    return normalized==='think'?'I … so.':normalized==='foresee'?'I did not … that.':'';
  }
  if(typeof module!=='undefined'&&module.exports){module.exports={plan,mask,recognitionTargets,retryContext};return;}
  const pref='kokora-mixed-voice-v1';
  let preference='unset', settings, active, rendered, enginePrepared=false;
  try {const saved=root.localStorage.getItem(pref);if(saved==='on'||saved==='off')preference=saved;}catch{}
  const engine=()=>root.KokoraMixedVoice;
  function updateEntry(entry=document.getElementById('dictionary-voice-entry')){
    if(!entry)return;
    const enabled=preference==='on';
    entry.dataset.enabled=String(enabled);
    entry.querySelector('.mixed-voice-entry-state').textContent=enabled?'Вкл.':'Включить';
    entry.setAttribute('aria-label',enabled?'Голосовые задания: включены':'Голосовые задания: включить');
  }
  function setPreference(value){
    preference=value;
    try{root.localStorage.setItem(pref,value);}catch{}
    updateEntry();
  }
  function dispose(){
    active?.cancelWait();active=null;
    engine()?.stop();
    if(settings?.open)settings.close();
    rendered=null;
  }
  function readyForCard(){return preference!=='off'&&!!engine()?.supported();}
  let warmScheduled=false;
  function warmWhenIdle(stillLearning){
    if(warmScheduled||enginePrepared||preference!=='on'||!engine()?.supported())return;
    warmScheduled=true;
    const run=()=>{
      warmScheduled=false;
      if(enginePrepared||preference!=='on'||document.hidden||!stillLearning())return;
      // Only a model already saved on this browser may be prepared here.
      // No archive download, permission prompt or microphone activation.
      engine().prepare({cachedOnly:true}).then(()=>{enginePrepared=true;}).catch(()=>{});
    };
    if(typeof root.requestIdleCallback==='function')root.requestIdleCallback(run,{timeout:1600});
    else root.setTimeout(run,650);
  }

  const paths={
    mic:'<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 10.5v1a6.5 6.5 0 0 0 13 0v-1M12 18v4m-3 0h6"/>',
    stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
    settings:'<path d="M3 7h5m5 0h8M3 17h9m5 0h4"/><circle cx="10.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>'
  };
  const icon=id=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg>';
  function create(tag,text,cls){
    const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el;
  }
  function button(text,cls){
    const b=create('button',text,cls);b.type='button';return b;
  }
  let panelToken=0;
  function panel(mode,card){
    if(!settings){
      settings=create('dialog',null,'mixed-voice-sheet');settings.setAttribute('aria-labelledby','mixed-voice-title');
      document.body.append(settings);
    }
    const token=++panelToken;
    const valid=()=>token===panelToken&&settings.open&&(!card||active===card);
    const safeClose=()=>{if(settings.open)settings.close();};
    const fallback=(permanent=true)=>{
      if(permanent)setPreference('off');
      safeClose();card?.onFallback();
    };
    settings.replaceChildren();
    settings.oncancel=ev=>{ev.preventDefault();if(mode==='consent')fallback();else safeClose();};
    const title=create('h2',mode==='consent'?'Включить голосовые задания?':'Настройки тренировки');title.id='mixed-voice-title';
    settings.append(title);
    if(mode==='settings'){
      const row=create('div',null,'mixed-voice-setting-row');
      const label=create('strong','Голосовые задания');const toggle=button('', 'mixed-voice-switch');
      toggle.setAttribute('role','switch');toggle.setAttribute('aria-label','Голосовые задания');toggle.setAttribute('aria-checked',String(preference==='on'));
      toggle.disabled=!engine()?.supported();row.append(label,toggle);
      const note=create('p',toggle.disabled?'В этом браузере голос недоступен.':preference==='on'?'Включены в тренировках и повторениях словаря.':'Без голоса: обычные задания.');
      const done=button('Готово','mixed-voice-primary');
      done.onclick=safeClose;
      toggle.onclick=()=>{
        if(preference==='on'){setPreference('off');safeClose();card?.onFallback();}
        else panel('consent',card);
      };
      settings.append(row,note,done);if(!settings.open)settings.showModal();return;
    }
    const note=create('p','Модель (~45 МБ) распознаёт слова прямо на телефоне.');
    const privacy=create('p','Записи никуда не отправляются.','mixed-voice-privacy');
    const choices=create('div',null,'mixed-voice-sheet-actions');
    const no=button('Не сейчас','mixed-voice-secondary');const yes=button('Загрузить','mixed-voice-primary');
    const status=create('p',null,'mixed-voice-load-status');status.setAttribute('role','status');status.hidden=true;
    const after=create('small','Можно включить позже кнопкой «Голосовые задания» в словаре.');
    const by=create('small','Распознавание: Vosk · модель Alpha Cephei');
    yes.disabled=true;choices.append(no,yes);
    no.onclick=()=>fallback();settings.append(note,privacy,choices,status,after,by);if(!settings.open)settings.showModal();
    Promise.resolve(engine().isSaved()).catch(()=>false).then(saved=>{
      if(!valid())return;
      if(saved){note.textContent='Модель уже сохранена на устройстве.';yes.textContent='Включить';}
      yes.disabled=false;
      yes.onclick=async()=>{
        if(!valid())return;
        yes.disabled=true;status.hidden=false;status.textContent=saved?'Готовлю модель…':'Загружаю модель…';
        try{
          await engine().prepare({onStatus:phase=>{if(valid()&&phase==='initializing')status.textContent='Готовлю модель…';}});
          if(!valid())return;
          enginePrepared=true;setPreference('on');safeClose();card?.setReady();
        }catch{if(valid()){yes.disabled=false;status.textContent='Не удалось подготовить модель. Попробуй ещё раз.';}}
      };
    });
  }
  function header(visible){
    const nav=document.querySelector('.header-actions');if(!nav)return;
    if(!rendered||!rendered.isConnected)rendered=document.getElementById('mixed-voice-settings');
    if(!rendered&&visible){
      rendered=button('','kokora-voice-settings');rendered.id='mixed-voice-settings';
      rendered.setAttribute('aria-label','Настройки тренировки');rendered.title='Настройки тренировки';
      rendered.innerHTML=icon('settings');nav.append(rendered);
      rendered.onclick=()=>{engine()?.stop();panel('settings',active);};
    }
    if(rendered)rendered.hidden=!visible;
  }
  function mountEntry(container){
    if(!container||!engine()?.supported())return;
    const entry=button('','dictionary-voice-entry');entry.id='dictionary-voice-entry';
    entry.setAttribute('aria-haspopup','dialog');
    entry.insertAdjacentHTML('beforeend',icon('mic'));
    entry.append(create('span','Голосовые задания'),create('small',null,'mixed-voice-entry-state'));
    entry.onclick=()=>panel(preference==='on'?'settings':'consent',null);
    container.append(entry);updateEntry(entry);
  }
  function mount(opts){
    const body=opts.body, word=opts.word;
    let prepared=false, starting=false, listening=false, done=false, pending=false, waitTimer;
    const shell=create('div',null,'mixed-voice-card');
    const hint=create('div',null,'mixed-voice-letter-mask');hint.setAttribute('aria-live','polite');hint.hidden=true;
    const mic=button('','mixed-voice-mic');mic.setAttribute('aria-pressed','false');
    const status=create('p',null,'mixed-voice-status');status.setAttribute('role','status');status.hidden=true;
    const neutral=button('Пропустить без ошибки','mixed-voice-fallback');neutral.hidden=true;
    const context=create('p',null,'mixed-voice-status');context.hidden=true;
    const contextPhrase=retryContext(word);
    const offerContext=()=>{if(contextPhrase){context.hidden=false;context.textContent='Можно сказать в короткой фразе: '+contextPhrase;}};

    const showStatus=text=>{status.hidden=!text;status.textContent=text;};
    const showMic=(isActive=false)=>{mic.innerHTML=icon(isActive?'stop':'mic');mic.setAttribute('aria-pressed',String(isActive));const label=isActive?'Остановить запись':'Сказать ответ';mic.setAttribute('aria-label',label);mic.title=label;};
    const card={
      onFallback:()=>{if(active===card&&!done)opts.onFallback();},
      cancelWait:()=>{clearTimeout(waitTimer);clearTimeout(prepareTimer);},
      setReady:()=>{if(active===card&&!done){prepared=true;pending=false;clearTimeout(prepareTimer);neutral.hidden=true;showStatus('');showMic();}},
      setHint:n=>{const value=mask(word,n);hint.hidden=!value;hint.textContent=value;},
      finish:()=>{if(active!==card)return;done=true;card.cancelWait();engine()?.stop();mic.disabled=true;neutral.hidden=true;context.hidden=true;showStatus('');}
    };
    let prepareTimer;
    const valid=()=>active===card&&!done&&body.contains(shell);
    active=card;showMic();card.setHint(opts.hintLevel);
    shell.append(hint,mic,status,context,neutral);body.replaceChildren(shell);
    neutral.onclick=()=>{if(valid()){card.finish();opts.onUnrecognized();}};
    async function prepareSaved(){
      if(!valid()||pending)return;
      if(enginePrepared){card.setReady();return;}
      pending=true;
      try{
        showStatus('Готовлю модель…');
        prepareTimer=setTimeout(()=>{if(valid()&&pending)neutral.hidden=false;},4500);
        await engine().prepare({cachedOnly:true});enginePrepared=true;
        if(valid())card.setReady();
      }catch(error){if(valid()){
        pending=false;clearTimeout(prepareTimer);
        if(error?.code==='not-cached'){showStatus('');panel('consent',card);}
        else{showStatus('Не удалось подготовить голос.');neutral.hidden=false;}
      }}
    }
    mic.onclick=()=>{
      if(!valid())return;
      if(starting||listening){engine().stop();return;}
      if(pending)return;
      if(!prepared){if(preference==='on')void prepareSaved();else panel('consent',card);return;}
      opts.beforeStart?.();
      let heardSignal=false;
      void engine().start(recognitionTargets(word),{
        onState:phase=>{
          if(!valid())return;
          starting=phase==='starting';listening=phase==='listening';
          showMic(starting||listening);
          card.cancelWait();
          if(listening){
            showStatus('Слушаю…');
            waitTimer=setTimeout(()=>{if(valid()&&listening){
              if(neutral.hidden)showStatus(heardSignal?'Слышу звук, но не распознаю слово.':'Не слышу голос. Проверь микрофон.');
              neutral.hidden=false;offerContext();
            }},5000);
          }
          else if(starting)showStatus('Подключаю микрофон…');
          else if(neutral.hidden)showStatus('');
        },
        onActivity:()=>{if(valid())heardSignal=true;},
        onResult:(text,match)=>{
          if(!valid())return;
          if(match){card.finish();opts.onCorrect();}
          else {showStatus('Распознано: '+text);neutral.hidden=false;offerContext();}
        },
        onError:code=>{
          if(!valid())return;
          card.cancelWait();starting=listening=false;showMic();neutral.hidden=false;
          showStatus(code==='blocked'?'Нет доступа к микрофону.':'Не удалось распознать речь.');
        }
      });
    };
    if(preference==='unset')panel('consent',card);
    else void prepareSaved();
    return card;
  }
  root.KokoraVoiceTraining={plan,mask,header,dispose,readyForCard,enabledForReview:()=>preference==='on'&&readyForCard(),warmWhenIdle,mount,mountEntry,showHint:n=>active?.setHint(n),finish:()=>active?.finish()};
  // Start warming only for users who already enabled voice, from the first idle turn.
  warmWhenIdle(()=>true);
})(typeof window==='undefined'?globalThis:window);
