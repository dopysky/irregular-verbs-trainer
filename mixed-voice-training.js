(function(root){
  'use strict';
  function plan(items){
    const choices=new Map(), latest=new Map(), picked=new Set();
    let lastVoice=-5;
    return items.map((item,i)=>{
      const id=item.v.id, priorChoice=choices.get(id), last=latest.get(id);
      latest.set(id,i);
      if(['customRuToEn','customEnToRu'].includes(item.mode))choices.set(id,i);
      if(i<4||i-lastVoice<5||priorChoice==null||i-priorChoice<3||i-last<3||picked.has(id)||
         !/^custom(?:RuToEn|EnToRu)(?:Write)?$/.test(item.mode)||!String(item.v.translation??'x').trim()||
         !/^[a-z]{3,24}(?:'[a-z]+)?$/i.test(item.v.word))return item;
      lastVoice=i; picked.add(id);
      return {...item, mode:'voiceSpeak', voiceFallback:item.mode};
    });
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
      const note=create('p',toggle.disabled?'В этом браузере голос недоступен.':preference==='on'?'Включены в обычных тренировках словаря.':'Без голоса: обычные задания.');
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
    const neutral=button('Дальше без оценки','mixed-voice-fallback');neutral.hidden=true;
    const context=create('p',null,'mixed-voice-status');context.hidden=true;
    const contextPhrase=retryContext(word);
    const offerContext=()=>{if(contextPhrase){context.hidden=false;context.textContent='Можно сказать в короткой фразе: '+contextPhrase;}};

    const showStatus=text=>{status.hidden=!text;status.textContent=text;};
    const showMic=(isActive=false)=>{mic.innerHTML=icon(isActive?'stop':'mic');mic.setAttribute('aria-pressed',String(isActive));const label=isActive?'Остановить запись':'Сказать ответ';mic.setAttribute('aria-label',label);mic.title=label;};
    const card={
      onFallback:()=>{if(active===card&&!done)opts.onFallback();},
      cancelWait:()=>clearTimeout(waitTimer),
      setReady:()=>{if(active===card&&!done){prepared=true;pending=false;showStatus('');showMic();}},
      setHint:n=>{const value=mask(word,n);hint.hidden=!value;hint.textContent=value;},
      finish:()=>{if(active!==card)return;done=true;card.cancelWait();engine()?.stop();mic.disabled=true;neutral.hidden=true;context.hidden=true;showStatus('');}
    };
    const valid=()=>active===card&&!done&&body.contains(shell);
    active=card;showMic();card.setHint(opts.hintLevel);
    shell.append(hint,mic,status,context,neutral);body.replaceChildren(shell);
    neutral.onclick=()=>{if(valid()){card.finish();opts.onUnrecognized();}};
    async function prepareSaved(){
      if(!valid()||pending)return;
      if(enginePrepared){card.setReady();return;}
      pending=true;
      try{
        const saved=await engine().isSaved();
        if(!valid())return;
        if(!saved){pending=false;panel('consent',card);return;}
        showStatus('Готовлю модель…');
        await engine().prepare();enginePrepared=true;
        if(valid())card.setReady();
      }catch{if(valid()){pending=false;showStatus('Не удалось подготовить голос.');neutral.hidden=false;}}
    }
    mic.onclick=()=>{
      if(!valid())return;
      if(starting||listening){engine().stop();return;}
      if(pending)return;
      if(!prepared){if(preference==='on')void prepareSaved();else panel('consent',card);return;}
      opts.beforeStart?.();
      void engine().start(recognitionTargets(word),{
        onState:phase=>{
          if(!valid())return;
          starting=phase==='starting';listening=phase==='listening';
          showMic(starting||listening);
          card.cancelWait();
          if(listening){
            showStatus('Слушаю…');
            waitTimer=setTimeout(()=>{if(valid()&&listening){neutral.hidden=false;offerContext();}},5000);
          }
          else if(starting)showStatus('Подключаю микрофон…');
          else if(neutral.hidden)showStatus('');
        },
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
  root.KokoraVoiceTraining={plan,mask,header,dispose,readyForCard,mount,mountEntry,showHint:n=>active?.setHint(n),finish:()=>active?.finish()};
})(typeof window==='undefined'?globalThis:window);
