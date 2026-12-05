(function(root){
  'use strict';
  function edit(value,start,end,text){return {value:value.slice(0,start)+text+value.slice(end),position:start+text.length};}
  function erase(value,start,end){if(start===end&&start>0){const previous=Array.from(value.slice(0,start)).pop();start-=previous.length;}return edit(value,start,end,'');}
  function layout(symbols,language='en'){return symbols?[['1','2','3','4','5','6','7','8','9','0'],['@','#','$','%','&','*','(',')','+','='],['-','/',';',':',"'",'"',',','.','?','!']]:language==='ru'?['йцукенгшщзхъ'.split(''),'фывапролджэ'.split(''),'ячсмитьбюё'.split('')]:['qwertyuiop'.split(''),'asdfghjkl'.split(''),'zxcvbnm'.split('')];}
  // Conservative, language-specific spelling corrections. Keys are vetted
  // misspellings, not alternative spellings, real words, or grammar rules.
  const spellings={
    en:`the:teh hte thhe
and:adn annd
that:taht thta
this:tihs thsi
with:wiht wtih
what:waht whast
where:wehre whree
when:wehn whne
which:whcih whihc
there:thre tehre
their:thier therir
they:tehy thye
these:thsee tehse
those:tohse
you:oyu yuo youu
your:yuor yoru
because:becuase becasue becuse beacuse
hello:hlelo helo helllo
world:wrold wolrd
good:goood
school:shcool shool schol
friend:freind firend
people:poeple peopel
English:engilsh englsh
please:plese pelase plaese
thanks:thnaks tahnks thankss
should:shoudl shold
would:woudl woldl
could:coudl coud
about:abuot aobut abotu
again:agian
always:alwyas allways
really:realy reallly
sorry:sory sorrry
tomorrow:tomorow tommorrow tommorow
yesterday:yestarday yesteday yestreday
today:todya
morning:mornig
evening:evenig eveing
together:togehter togehther
different:diffrent diferent
beautiful:beatiful beautifull beutiful
interesting:intersting intresting
important:improtant importnat
something:somthing somethign
anything:anythign
everything:everythign evrything
sometimes:somtimes sometiems
question:quesiton questoin
answer:asnwer ansewr
exercise:exercize exersice excercise
practice:pratice practcie
language:langauge langugage
receive:recieve recevie
believe:beleive
separate:seperate seprate
necessary:neccessary necesary
definitely:definately definitly
favorite:favoirte favortie
beginning:begining beggining
writing:writting wirting
reading:raeding
learn:leran learm
listening:lisening litsening
went:wnet wetn
going:goign giong
doing:doign donig
coming:comming comign
working:wroking workign
studying:studyign studing
playing:playign palying
running:runing runnning
swimming:swiming swimmimg
bought:buoght bougth
brought:brougth brouhgt
thought:thoughht thoguht
enough:enought enoguh
through:trhough throuhg
taught:taugth tauhgt
kitchen:kithcen kicthen
living:livign lviing
house:hosue huose
little:littel litlte
children:childern childrne
three:trhee threee
wouldn't:woudln't
don't:dno't dont
didn't:didnt
doesn't:doesnt
isn't:isnt
wasn't:wasnt
weren't:werent
won't:wontt
can't:ca'nt
couldn't:couldnt
shouldn't:shouldnt
wouldn't:wouldnt`,
    ru:`привет:првиет привте првет привеет
спасибо:спасбо спаисбо спсибо спаибо
пожалуйста:пожалуста пажалуйста пожайлуста пожлуйста
сегодня:сегдоня сегодян сегодя
завтра:завтро затвра заврта
вчера:вчреа вечра
потому:птоому потомму
почему:почмеу почму
когда:когад кагда когдда
где:гдде геде
чтобы:чтоббы чотбы штоби
также:такжже
очень:очнеь очен очне
говорить:говроить говрить гаварить
говорю:говрю гаварю
понимаю:пониамю пониаю
понимать:понимтаь панимать
знаю:заню зню
знать:занть знаать
делать:длеать делтаь
делаю:длеаю деалю
работать:рабтоать рабатать рабоатть
работаю:рабтоаю рабоаю
читать:чтиать читтаь
писать:писаьт пистаь
слушать:сулшать слуштаь
смотреть:смотерть смтореть
учиться:учитсья учитться
учебник:учебинк учбеник
упражнение:упраженние упржанение
задание:заднаие
вопрос:впрос ворпос
ответ:отвте оветт
пример:приемр приммер
проверить:провреить провеирть
правильно:праивльно правельно правилньо
ошибка:ошбика ошыбка
ошибки:ошбики ошыбки
перевод:перевдо преевод
английский:англиский англйиский англиийский
русский:русий руссикй руский
язык:язкы яызк
предложение:предлжоение предолжение
словарь:слвоарь словраь
хорошо:харошо хороошо хрошо
быстро:бысрто быстор
медленно:медлено меделнно
вместе:вмсете
друзья:друзя друзъя
семья:семъя семьья
человек:члеовек человке
люди:людди людии
ребёнок:ребёонк ребёнак
ребенок:ребеонк
время:времся вреям врмея
сейчас:сечас сейачс сйечас
здесь:зедсь здеьс
потом:потмо поотм
сначала:сначлаа сначалаа
опять:опяьт опяять
иногда:иногад ионгда
всегда:вседга всеегда
никогда:никогад некогдаа
ничего:ничго нечегго
помочь:помчоь помчь
клавиатура:клавиатруа клавитатура
телефон:телфеон телефно
слово:солво словво
сказать:сказтаь скаазть
яблоко:яблко ябокло`
  };
  const corrections=Object.fromEntries(Object.entries(spellings).map(([lang,lines])=>[
    lang,new Map(lines.split('\n').flatMap(line=>{
      const [to,from]=line.split(':');
      return from.split(' ').map(typo=>[typo,to.toLowerCase()]);
    }))
  ]));
  const boundary=/^[ .,!?;:]$/;
  function autocorrect(value,start,end,text,language){
    if(start!==end||!boundary.test(text)||/^[\p{L}\p{M}'’\d]/u.test(value.slice(end)))return null;
    const token=value.slice(0,start).match(/[\p{L}\p{M}\d'’_-]+$/u)?.[0];
    if(!token || !/^[a-zа-яё]+(?:['’][a-z]+)?$/iu.test(token))return null;
    const lower=token.toLowerCase();
    const exact=corrections[language]?.get(lower.replaceAll('’',"'"));
    const ranked=root.KokoraSpellcheck?.options(language,lower)??[];
    const candidates=[...new Set([exact,...ranked].filter(Boolean))];
    if(!candidates.length)return null;
    const allCaps=token===token.toUpperCase(),titleCase=token[0]===token[0].toUpperCase()&&token.slice(1)===lower.slice(1);
    if(token!==lower&&!allCaps&&!titleCase)return null;
    const format=word=>{
      if(allCaps)word=word.toUpperCase();
      else if(titleCase)word=word[0].toUpperCase()+word.slice(1);
      return token.includes('’')?word.replaceAll("'",'’'):word;
    };
    const [replacement,...alternatives]=candidates.map(format);
    const from=start-token.length;
    return {
      result:edit(value,from,end,replacement+text),
      undo:edit(value,from,end,token),from,replacement,token,alternatives,separator:text
    };
  }

  function attach(inputs,ready,language='en'){
    const doc=root.document,media=root.matchMedia?.('(pointer: coarse)');
    const fields=[...inputs].filter(el=>el.type!=='hidden'&&!el.disabled&&'inputMode' in el&&typeof el.setSelectionRange==='function');
    if(!doc||!media?.matches||!fields.length)return ()=>{};
    const dictionaryReady=root.KokoraSpellcheck?.load(language);
    let target=null,lastCorrection=null,skippedCorrection=null,shift=false,symbols=false,native=false,repeat=null,hold=null;
    const panel=doc.createElement('section');panel.className='english-keyboard';panel.hidden=true;panel.setAttribute('aria-label',language==='ru'?'Русская клавиатура':'Английская клавиатура');
    const original=fields.map(el=>el.getAttribute('inputmode'));fields.forEach(el=>el.setAttribute('inputmode','none'));
    let suggestionRow;
    const listeners=[];function on(el,event,fn,opts){el.addEventListener(event,fn,opts);listeners.push(()=>el.removeEventListener(event,fn,opts));}
    function close(){panel.hidden=true;doc.body.classList.remove('english-keyboard-open');doc.documentElement.style.removeProperty('--keyboard-height');}
    function fit(){if(!panel.hidden){doc.documentElement.style.setProperty('--keyboard-height',panel.offsetHeight+'px');target?.scrollIntoView({block:'nearest',behavior:'smooth'});}}
    function predictionState(field){
      if(!field||field.disabled||!field.isConnected)return null;
      const {value,selectionStart:start,selectionEnd:end}=field;
      if(start!==end||start===null||/^[\p{L}\p{M}'’\d]/u.test(value.slice(end)))return null;
      const token=value.slice(0,start).match(/[\p{L}\p{M}\d'’_-]+$/u)?.[0];
      if(!token||!/^[a-zа-яё]+$/iu.test(token))return null;
      const lower=token.toLowerCase(),allCaps=token.length>1&&token===token.toUpperCase();
      const capital=token[0]===token[0].toUpperCase()&&token.slice(1)===lower.slice(1);
      if(token!==lower&&!allCaps&&!capital)return null;
      return {field,value,start,end,from:start-token.length,lower,allCaps,capital};
    }
    function isCurrentCorrection(c,field){
      return Boolean(c&&field&&c.field===field&&field.isConnected&&!field.disabled&&
        field.value===c.result.value&&field.selectionStart===c.result.position&&field.selectionEnd===c.result.position);
    }
    function showPredictions(){
      if(!suggestionRow)return;
      suggestionRow.replaceChildren();
      const c=lastCorrection;
      if(isCurrentCorrection(c,target)){
        const original=doc.createElement('button');
        original.type='button';original.className='kokora-suggestion';
        original.textContent='«'+c.token+'»';
        original.setAttribute('aria-label','Вернуть исходное слово: '+c.token);
        original.onpointerdown=e=>e.preventDefault();
        original.onclick=()=>{
          if(lastCorrection!==c||!isCurrentCorrection(c,target))return;
          lastCorrection=skippedCorrection=null;
          // The tap keeps the separator; Backspace retains its previous behavior.
          write(target,edit(c.result.value,c.from,c.result.position,c.token+c.separator));
          showPredictions();
        };
        suggestionRow.appendChild(original);
        return;
      }
      const p=predictionState(target);
      if(!p)return;
      const token=p.value.slice(p.from,p.start);
      const format=word=>p.allCaps?word.toUpperCase():p.capital?word[0].toUpperCase()+word.slice(1):word;
      const liveCorrection=autocorrect(p.value,p.start,p.end,' ',language);
      const completions=(root.KokoraSpellcheck?.completions(language,p.lower)??[]).map(format);
      const shortFallback=language==='en'?['zero','zebra','zone','xylophone','xenon','yoga','quiz','quick','queen']:[];
      const options=[...new Set([
        liveCorrection?.replacement,...completions,
        ...shortFallback.filter(word=>word.length>p.lower.length&&word.startsWith(p.lower)).map(format),
        ...(liveCorrection?.alternatives??[])
      ].filter(word=>word&&word!==token))].slice(0,2);
      [token,...options].forEach((word,index)=>{
        const btn=doc.createElement('button');btn.type='button';btn.className='kokora-suggestion';
        btn.textContent=index===0?'«'+word+'»':word;
        btn.setAttribute('aria-label',(index===0?'Оставить: ':'Вставить: ')+word);
        btn.onpointerdown=e=>e.preventDefault();
        btn.onclick=()=>{
          if(target!==p.field||target.value!==p.value||target.selectionStart!==p.start||target.selectionEnd!==p.end)return;
          lastCorrection=skippedCorrection=null;
          const tail=p.value.slice(p.end);
          if(tail.startsWith(' ')){
            const result=edit(p.value,p.from,p.end,word);
            result.position++;
            write(target,result);
          }else{
            write(target,edit(p.value,p.from,p.end,word+(tail?'':' ')));
          }
          showPredictions();
        };
        suggestionRow.appendChild(btn);
      });
    }
    function update(){
      const active=panel.contains(doc.activeElement)?doc.activeElement?.dataset?.keyId:null;
      panel.replaceChildren();
      if(root.KokoraSpellcheck){
        suggestionRow=doc.createElement('div');suggestionRow.className='kokora-suggestions';
        suggestionRow.setAttribute('aria-label','Подсказки слов');
        panel.appendChild(suggestionRow);showPredictions();
      }
      layout(symbols,language).forEach((keys,row)=>{const line=doc.createElement('div');line.className='english-keyboard-row';
        if(!symbols&&row===2)add(line,'⬆','shift','Заглавные буквы');
        keys.forEach(key=>add(line,shift&&!symbols?key.toUpperCase():key,'text',key));
        if(row===2)add(line,'⌫','backspace','Удалить символ');panel.appendChild(line);
      });
      const bottom=doc.createElement('div');bottom.className='english-keyboard-row';add(bottom,symbols?'ABC':'123','symbols','Буквы и символы');add(bottom,'','space','Пробел');add(bottom,'↵','submit','Готово');panel.appendChild(bottom);if(active)panel.querySelector?.(`[data-key-id="${active}"]`)?.focus();fit();
    }
    function write(field,result){
      field.value=result.value;field.setSelectionRange(result.position,result.position);field.dispatchEvent(new root.Event('input',{bubbles:true}));
    }
    function correctSpace(gesture){
      const {field,start,end,value,inserted}=gesture;
      if(!field||target!==field||!field.isConnected||field.disabled||field.value!==inserted||field.selectionStart!==start+1||field.selectionEnd!==start+1)return;
      const correction=checkCorrection(field,value,start,end,' ');
      if(!correction)return;
      write(field,correction.result);
      lastCorrection={field,...correction};showPredictions();
    }
    function checkCorrection(field,value,start,end,text){
      const skipped=skippedCorrection;
      skippedCorrection=null;
      if(skipped?.field===field&&skipped.undo.value===value&&skipped.undo.position===start&&start===end)return null;
      return autocorrect(value,start,end,text,language);
    }
    function perform(action,text,provisional=false){if(!target||target.disabled||!target.isConnected)return;
      try{root.navigator?.vibrate?.(8);}catch{}
      if(action==='shift'){shift=!shift;update();return;}if(action==='symbols'){symbols=!symbols;shift=false;update();return;}if(action==='submit'){lastCorrection=skippedCorrection=null;if(!ready.disabled)ready.click();return;}
      const field=target,start=field.selectionStart??field.value.length,end=field.selectionEnd??start;
      if(doc.activeElement!==field){field.focus({preventScroll:true});field.setSelectionRange(start,end);}
      const c=lastCorrection;
      lastCorrection=null;
      if(action==='backspace'&&c?.field===field&&field.value===c.result.value&&start===end&&start===c.result.position){write(field,c.undo);skippedCorrection=c;showPredictions();return;}
      const typed=action==='space'?' ':text;
      if(action==='backspace')skippedCorrection=null;
      const correction=!provisional&&action!=='backspace'?checkCorrection(field,field.value,start,end,typed):null;
      const result=correction?.result??(action==='backspace'?erase(field.value,start,end):edit(field.value,start,end,typed));
      write(field,result);
      if(correction)lastCorrection={field,...correction};
      showPredictions();
      if(shift&&action==='text'){shift=false;update();}
    }
    function add(line,label,action,text){const key=doc.createElement('button');key.type='button';key.textContent=label;key.className='english-key english-key-'+action;key.dataset.keyId=action==='text'?`text-${String(text).charCodeAt(0)}`:action;key.setAttribute('aria-label',action==='text'?label:text);if(action==='shift')key.setAttribute('aria-pressed',String(shift));if(action==='space'){const mark=doc.createElement('span');mark.textContent='KOKORA';mark.setAttribute('aria-hidden','true');key.appendChild(mark);}
      if(action==='shift')key.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 12h4.5v8h10v-8h4.5L12 3Z"/></svg>';
      if(action==='backspace')key.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h12v16H9L2.5 12 9 4Z"/><path d="m12 9 5 6m0-6-5 6"/></svg>';
      let pressed=false,spaceGesture=null;on(key,'pointerdown',e=>{e.preventDefault();pressed=true;if(target&&doc.activeElement!==target&&['text','space','backspace'].includes(action)){const start=target.selectionStart,end=target.selectionEnd;target.focus({preventScroll:true});if(start!==null&&end!==null)target.setSelectionRange(start,end);}
        if(action==='space'){
          const field=target,start=field?.selectionStart??0,end=field?.selectionEnd??start,value=field?.value;
          spaceGesture={id:e.pointerId,x:e.clientX,start,end,field,value,active:false};
          perform('space',text,true);
          const inserted=field?.value;
          spaceGesture.inserted=inserted;
          try{key.setPointerCapture(e.pointerId);}catch{}
          hold=root.setTimeout(()=>{if(spaceGesture&&field&&target===field&&field.value===inserted){field.value=value;field.setSelectionRange(start,end);field.dispatchEvent(new root.Event('input',{bubbles:true}));spaceGesture.active=true;}},350);return;
        }
        perform(action,action==='text'?label:text);if(action==='backspace')hold=root.setTimeout(()=>{repeat=root.setInterval(()=>perform(action,text),70);},400);
      });
      on(key,'pointermove',e=>{if(!spaceGesture?.active||e.pointerId!==spaceGesture.id||target!==spaceGesture.field)return;const position=Math.max(0,Math.min(target.value.length,spaceGesture.start+Math.round((e.clientX-spaceGesture.x)/12)));target.setSelectionRange(position,position);});
      function stop(e){if(action==='space'&&spaceGesture){if(e.pointerId!==spaceGesture.id)return;const gesture=spaceGesture;spaceGesture=null;if(e.type==='pointerup'&&!gesture.active)correctSpace(gesture);}if(e.type==='pointercancel')pressed=false;root.clearTimeout(hold);root.clearInterval(repeat);hold=repeat=null;}
      on(key,'pointerup',stop);on(key,'pointercancel',stop);if(action!=='space')on(key,'pointerleave',stop);on(key,'contextmenu',e=>e.preventDefault());
      on(key,'click',e=>{if(pressed&&e.detail!==0){pressed=false;return;}pressed=false;perform(action,action==='text'?label:text);});line.appendChild(key);
    }
    fields.forEach(el=>{on(el,'focus',()=>{if(target!==el){lastCorrection=skippedCorrection=null;showPredictions();}target=el;if(!native&&panel.hidden){panel.hidden=false;doc.body.classList.add('english-keyboard-open');update();}});on(el,'click',()=>{if(target===el)showPredictions();});on(el,'keydown',e=>{if(e.isTrusted&&!e.isComposing&&e.key!=='Tab'&&e.key!=='Shift'&&e.key!=='Control'&&e.key!=='Alt'&&e.key!=='Meta'){native=true;fields.forEach(f=>f.setAttribute('inputmode','text'));close();}});});
    on(doc,'keydown',e=>{if(e.key==='Tab')doc.body.classList.add('keyboard-navigation');});on(doc,'pointerdown',()=>doc.body.classList.remove('keyboard-navigation'));
    on(root,'resize',fit);on(root,'orientationchange',fit);doc.body.appendChild(panel);target=fields[0];panel.hidden=false;doc.body.classList.add('english-keyboard-open');update();
    dictionaryReady?.then(()=>{if(panel.isConnected&&!panel.hidden)showPredictions();});
    return ()=>{close();root.clearTimeout(hold);root.clearInterval(repeat);listeners.forEach(off=>off());fields.forEach((el,i)=>original[i]===null?el.removeAttribute('inputmode'):el.setAttribute('inputmode',original[i]));panel.remove();};
  }
  const api={edit,erase,layout,autocorrect,attach};if(typeof module!=='undefined'&&module.exports)module.exports=api;else{root.EnglishKeyboard=api;root.document.addEventListener('contextmenu',event=>{if(event.target.closest?.('button,[role="button"],summary'))event.preventDefault();});}
})(typeof window!=='undefined'?window:globalThis);
