(function(root){
  'use strict';
  function edit(value,start,end,text){return {value:value.slice(0,start)+text+value.slice(end),position:start+text.length};}
  function erase(value,start,end){if(start===end&&start>0){const previous=Array.from(value.slice(0,start)).pop();start-=previous.length;}return edit(value,start,end,'');}
  const russianAlternates={'е':'ё','ь':'ъ'};
  function layout(symbols,language='en'){
    if(symbols){
      const rows=[['1','2','3','4','5','6','7','8','9','0'],['@','#','$','%','&','*','(',')','+','='],['-','/',';',':',"'",'"',',','.','?','!']];
      if(language==='ru'){rows[1].push('ё');rows[2].push('ъ');}
      return rows;
    }
    return language==='ru'?['йцукенгшщзх'.split(''),'фывапролджэ'.split(''),'ячсмитьбю'.split('')]:['qwertyuiop'.split(''),'asdfghjkl'.split(''),'zxcvbnm'.split('')];
  }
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
Canada:kanada cananda canadda canaada caanda
out:oyt otu oit
parcel:parcle parcell parecl percel
arrived:arived arrvied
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
сегодня:сегдоня сегодян сегодя сегодна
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
яблоко:яблко ябокло
Канада:кнаада канадада канадда
Канады:кнаады каннады
посылка:псоылка посылкаа послыка посылкка`
  };
  const corrections=Object.fromEntries(Object.entries(spellings).map(([lang,lines])=>[
    lang,new Map(lines.split('\n').flatMap(line=>{
      const [to,from]=line.split(':');
      return from.split(' ').map(typo=>[typo,to]);
    }))
  ]));
  // Curated words that may be missing from the frequency/learner banks.
  const predictionWords={
    en:['Canada','Canadian','parcel','parcels','arrive','arrived','arrives','arriving'],
    ru:['Канада','Канады','Канаде','Канаду','канадский','посылка','посылки','посылку']
  };
  function formatCase(word,allCaps,titleCase){
    if(allCaps)return word.toUpperCase();
    if(titleCase)return word[0].toUpperCase()+word.slice(1);
    return word;
  }
  const boundary=/^[ .,!?;:]$/;
  const phraseRows=[
    ['out','of'],['because','of'],['instead','of'],['in front','of'],['on top','of'],['next','to']
  ];
  const enKeys=['qwertyuiop','asdfghjkl','zxcvbnm'];
  const coords=new Map(enKeys.flatMap((row,y)=>[...row].map((c,x)=>[c,[x+[0,.25,.65][y],y]])));
  function shortSlip(typed,word){
    if(typed.length!==word.length)return false;
    const differences=[...typed].map((c,i)=>c!==word[i]?i:-1).filter(i=>i>=0);
    if(differences.length===2){
      const [a,b]=differences;
      return b===a+1&&typed[a]===word[b]&&typed[b]===word[a];
    }
    if(differences.length!==1)return false;
    const i=differences[0],a=coords.get(typed[i]),b=coords.get(word[i]);
    return Boolean(a&&b&&Math.abs(a[0]-b[0])<=1&&Math.abs(a[1]-b[1])<=1);
  }
  function phraseCandidate(value,start,end,text,options){
    const before=value.slice(0,start);
    const match=before.match(/[a-z]+(?: +[a-z]+){1,2}$/i);
    if(!match)return null;
    const typed=match[0].toLowerCase().split(/ +/);
    const last=typed.at(-1);
    for(const [lead,word] of phraseRows){
      const leading=lead.split(' '),len=leading.length+1;
      if(typed.length<len)continue;
      const actual=typed.slice(-len,-1);
      const leadMatches=leading.every((part,i)=>part===actual[i]||(part.length===3&&shortSlip(actual[i],part)));
      if(!leadMatches)continue;
      const tailSlip=shortSlip(last,word)||last===word+'z';
      const leadSlip=actual.join(' ')!==lead;
      const partial=last.length<word.length&&(word.startsWith(last)||shortSlip(last,word.slice(0,last.length)));
      if(!tailSlip&&!(options.preview&&(partial||leadSlip&&last===word)))continue;
      const token=match[0].split(/ +/).slice(-len).join(' ');
      const rawSuffix=before.match(new RegExp(token.split(' ').join(' +')+'$','i'))?.[0];
      if(!rawSuffix)continue;
      const from=start-rawSuffix.length;
      const head=before.slice(0,from);
      if(/[a-z]/i.test(before[from-1]||''))continue;
      // A standalone "out if" is a common adjacent-key slip for "out of".
      // Don't rewrite real words in prose: "I'll go out if …", "because if …".
      const validLast=['if','do','or','is','it','on','in','as','at','so','by'].includes(last)||
        options.isKnown?.('en',last)||root.KokoraSpellcheck?.isKnown?.('en',last);
      const shortOut=!head.trim()&&lead==='out'&&last==='if';
      if(!options.preview&&validLast&&!shortOut)continue;
      const replacement=formatCase(lead+' '+word,rawSuffix===rawSuffix.toUpperCase(),rawSuffix[0]===rawSuffix[0].toUpperCase());
      return {result:edit(value,from,end,replacement+text),undo:edit(value,from,end,rawSuffix),
        from,replacement,token:rawSuffix,alternatives:[],separator:text};
    }
    return null;
  }
  function autocorrect(value,start,end,text,language,options={}){
    if(start!==end||!boundary.test(text)||/^[\p{L}\p{M}'’\d]/u.test(value.slice(end)))return null;
    const token=value.slice(0,start).match(/[\p{L}\p{M}\d'’_-]+$/u)?.[0];
    if(!token || !/^[a-zа-яё]+(?:['’][a-z]+)?$/iu.test(token))return null;
    if(language==='en'){
      const phrase=phraseCandidate(value,start,end,text,options);
      if(phrase)return phrase;
    }
    const lower=token.toLowerCase();
    if(options.isKnown?.(language,lower)||root.KokoraSpellcheck?.isKnown?.(language,lower))return null;
    const exact=corrections[language]?.get(lower.replaceAll('’',"'"));
    const strict=typeof options.strictCorrection==='function'?options.strictCorrection(language):options.strictCorrection;
    const ranked=strict?[]:root.KokoraSpellcheck?.options(language,lower,{preview:!!options.preview})??[];
    const tailored=options.corrections?.(language,lower,{preview:!!options.preview})??[];
    const seen=new Set();
    const withoutZ=language==='en'&&lower.endsWith('z')&&lower.length>=3?lower.slice(0,-1):'';
    const zKnown=withoutZ&&(
      ['of','to','in','on','at','up','it','is','out','off','the','for'].includes(withoutZ)||
      options.isKnown?.(language,withoutZ)||root.KokoraSpellcheck?.isKnown?.(language,withoutZ));
    const shortEn=language==='en'&&lower.length===3&&!ranked.length?
      ['and','are','but','can','for','had','has','her','him','how','not','off','out','see','she','the','too','was','who','why','you'].filter(word=>shortSlip(lower,word)):[];
    const shortBest=shortEn.length===1||options.preview?shortEn:[];
    const candidates=[exact,zKnown?withoutZ:null,...tailored,...ranked,...shortBest].filter(word=>{
      if(!word||seen.has(word.toLowerCase()))return false;
      seen.add(word.toLowerCase());return true;
    });
    if(!candidates.length)return null;
    const allCaps=token.length>1&&token===token.toUpperCase(),titleCase=token[0]===token[0].toUpperCase()&&token.slice(1)===lower.slice(1);
    if(token!==lower&&!allCaps&&!titleCase)return null;
    const format=word=>{
      word=formatCase(word,allCaps,titleCase);
      return token.includes('’')?word.replaceAll("'",'’'):word;
    };
    const [replacement,...alternatives]=candidates.map(format);
    const from=start-token.length;
    return {
      result:edit(value,from,end,replacement+text),
      undo:edit(value,from,end,token),from,replacement,token,alternatives,separator:text
    };
  }

  // Only scroll the page; the exercise and its actions stay in the document flow.
  function exerciseScrollDelta({card,actions,field,top,bottom,initial}){
    const space=bottom-top;
    if(space<=0)return 0;
    if(initial&&card.bottom-card.top<=space)return card.top-top;
    const targetBottom=initial&&actions.bottom-field.top<=space?actions.bottom:field.bottom;
    if(targetBottom>bottom)return targetBottom-bottom;
    if(field.top<top)return field.top-top;
    return 0;
  }
  const fuzzyCache=new Map(),fuzzyRequests=new Map();
  let fuzzyWorker=null,fuzzyLanguage=null,fuzzyId=0,fuzzyUnavailable=false;
  function fuzzyLexicon(lang){
    const frequent=lang==='ru'?root.KOKORA_RU_PREDICTIONS:(root.KOKORA_FREQUENCY_RU||[]).map(row=>row[0]);
    const lexicon=(root.VOCABULARY_READY||[]).flatMap(row=>
      (lang==='ru'?row.russian:row.english)?.toLowerCase().match(lang==='ru'?/[а-яё]+/giu:/[a-z]+/gi)||[]);
    const ruleWords=(root.KokoraLessonWordLinks?.entries||[]).flatMap(row=>
      (lang==='ru'?row.translation:row.word)?.toLowerCase().match(lang==='ru'?/[а-яё]+/giu:/[a-z]+/gi)||[]);
    const letters=lang==='ru'?/^[а-яё]{6,22}$/u:/^[a-z]{6,22}$/;
    return [...new Set([...(frequent||[]).slice(0,3500),...lexicon,...ruleWords].filter(word=>letters.test(word)))];
  }
  function fuzzySuggestions(doc,lang,word,refresh){
    if(fuzzyUnavailable||!root.Worker||word.length<7||word.length>22)return [];
    const key=lang+':'+word;
    if(fuzzyCache.has(key))return fuzzyCache.get(key);
    if(fuzzyRequests.has(key)){fuzzyRequests.get(key).refresh=refresh;return [];}
    try{
      if(!fuzzyWorker){
        fuzzyWorker=new root.Worker(new URL('spell-fuzzy-worker.js?v=1',doc.baseURI));
        fuzzyWorker.onmessage=({data})=>{
          for(const [key,r] of fuzzyRequests)if(r.id===data?.id){
            fuzzyRequests.delete(key);
            if(fuzzyCache.size>=128)fuzzyCache.delete(fuzzyCache.keys().next().value);
            fuzzyCache.set(key,Array.isArray(data.items)?data.items:[]);
            if(data.reset)fuzzyLanguage=null;
            r.refresh();break;
          }
        };
        fuzzyWorker.onerror=()=>{
          fuzzyUnavailable=true;fuzzyWorker?.terminate();fuzzyWorker=null;fuzzyRequests.clear();
        };
      }
      if(fuzzyRequests.size>=24)return [];
      const msg={id:++fuzzyId,lang,word};
      if(fuzzyLanguage!==lang){msg.words=fuzzyLexicon(lang);fuzzyLanguage=lang;}
      fuzzyRequests.set(key,{id:msg.id,refresh});
      fuzzyWorker.postMessage(msg);
    }catch{fuzzyUnavailable=true;fuzzyWorker?.terminate();fuzzyWorker=null;fuzzyRequests.clear();}
    return [];
  }
  function attach(inputs,ready,language='en',options={}){
    const doc=root.document,media=root.matchMedia?.('(pointer: coarse)');
    const fields=[...inputs].filter(el=>el.type!=='hidden'&&!el.disabled&&'inputMode' in el&&typeof el.setSelectionRange==='function');
    if(!doc||!media?.matches||!fields.length)return ()=>{};
    // Opt-in comparisons only. Keep the existing Kokora keyboard by default.
    const keyboardMode=new URLSearchParams(root.location?.search||'').get('keyboard');
    if(keyboardMode==='native'){
      const attrs=['inputmode','autocomplete','autocorrect','autocapitalize','spellcheck','lang','enterkeyhint'];
      const restore=fields.map(field=>{
        const old=attrs.map(name=>field.getAttribute(name));
        const lang=options.languageForField?.(field)||language;
        const values=['text','off','on','off','true',lang,ready||options.onDone?'done':'search'];
        attrs.forEach((name,index)=>field.setAttribute(name,values[index]));
        const done=e=>{
          if(e.key!=='Enter'||e.isComposing||e.defaultPrevented)return;
          if(!options.onDone)return;
          e.preventDefault();options.onDone(field);
        };
        if(options.onDone)field.addEventListener('keydown',done);
        return ()=>{
          if(options.onDone)field.removeEventListener('keydown',done);
          attrs.forEach((name,index)=>old[index]===null?field.removeAttribute(name):field.setAttribute(name,old[index]));
        };
      });
      const viewport=root.visualViewport,footer=options.trainingFooter;
      let frame=0,active=false;
      const clean=()=>{
        doc.body.classList.remove('training-native-keyboard');
        doc.documentElement.style.removeProperty('--native-keyboard-gap');
        active=false;
      };
      const measure=()=>{
        frame=0;
        const field=doc.activeElement;
        const keyboardHeight=root.innerHeight-viewport.height;
        if(!fields.includes(field)||!footer?.isConnected||keyboardHeight<100){clean();return;}
        doc.body.classList.add('training-native-keyboard');
        doc.documentElement.style.setProperty('--native-keyboard-gap',keyboardHeight+'px');
        const card=footer.parentElement.getBoundingClientRect();
        const actions=footer.getBoundingClientRect();
        const rect=field.getBoundingClientRect();
        const top=viewport.offsetTop+10,bottom=viewport.offsetTop+viewport.height-10;
        const entering=!active;
        active=true;
        const clipped=actions.bottom>bottom||rect.top<top;
        const y=exerciseScrollDelta({card,actions,field:rect,top,bottom,initial:entering||clipped});
        if(Math.abs(y)>1)root.scrollBy({top:y,behavior:'instant'});
      };
      const schedule=()=>{if(!frame)frame=root.requestAnimationFrame(measure);};
      if(footer&&viewport&&root.matchMedia?.('(max-width: 700px)').matches)viewport.addEventListener('resize',schedule);
      return ()=>{
        if(footer&&viewport)viewport.removeEventListener('resize',schedule);
        if(frame)root.cancelAnimationFrame?.(frame);
        if(active)clean();
        restore.forEach(fn=>fn());
      };
    }
    let currentLanguage=language;
    const dictionaries=new Map();
    let target=null,lastCorrection=null,skippedCorrection=null,shift=false,symbols=false,native=false,repeat=null,hold=null;
    const panel=doc.createElement('section');panel.className='english-keyboard'+(options.bilingual?' dictionary-keyboard':'');panel.hidden=true;
    function loadLanguage(lang){
      if(dictionaries.has(lang))return;
      const loading=root.KokoraSpellcheck?.load(lang);
      dictionaries.set(lang,loading);
      loading?.then(loaded=>{
        if(loaded===false){dictionaries.delete(lang);return;}
        if((currentLanguage===lang||options.bilingual)&&panel.isConnected&&!panel.hidden)showPredictions();
      });
    }
    function changeLanguage(lang){
      if(lang===currentLanguage)return;
      currentLanguage=lang;lastCorrection=skippedCorrection=null;shift=symbols=false;update();loadLanguage(lang);options.onLanguageChange?.(lang);
    }
    const original=fields.map(el=>el.getAttribute('inputmode'));fields.forEach(el=>el.setAttribute('inputmode','none'));
    let suggestionRow,writing=false;
    const listeners=[];function on(el,event,fn,opts){el.addEventListener(event,fn,opts);listeners.push(()=>el.removeEventListener(event,fn,opts));}
    const trainingFooter=options.trainingFooter;
    const narrow=root.matchMedia?.('(max-width: 700px)');
    let positioned=false,scrollFrame=0,settleTimer=0;
    function close(){
      panel.hidden=true;positioned=false;
      root.clearTimeout(settleTimer);settleTimer=0;
      if(scrollFrame)root.cancelAnimationFrame?.(scrollFrame);
      scrollFrame=0;
      doc.body.classList.remove('english-keyboard-open');
      if(trainingFooter)doc.body.classList.remove('training-keyboard-scroll');
      doc.documentElement.style.removeProperty('--keyboard-height');
    }
    function revealExercise(initial){
      if(panel.hidden||!trainingFooter?.isConnected||!target?.isConnected||!narrow?.matches)return;
      const card=trainingFooter.parentElement.getBoundingClientRect();
      const actions=trainingFooter.getBoundingClientRect();
      const field=target.getBoundingClientRect();
      if(!card.height||!field.height)return;
      const viewport=root.visualViewport;
      const top=(viewport?.offsetTop||0)+10;
      const bottom=Math.min(panel.getBoundingClientRect().top,viewport?viewport.offsetTop+viewport.height:root.innerHeight)-10;
      const clipped=actions.bottom>bottom||field.top<top;
      const y=exerciseScrollDelta({card,actions,field,top,bottom,initial:initial||clipped});
      if(Math.abs(y)>1)root.scrollBy({top:y,behavior:'instant'});
      positioned=true;
    }
    function settleExercise(){
      root.clearTimeout(settleTimer);
      settleTimer=root.setTimeout(()=>{
        settleTimer=0;
        if(panel.hidden||!trainingFooter?.isConnected)return;
        const card=trainingFooter.parentElement.getBoundingClientRect();
        if(card.bottom>panel.getBoundingClientRect().top-10)revealExercise(true);
      },140);
    }
    function fit(){
      if(panel.hidden)return;
      doc.documentElement.style.setProperty('--keyboard-height',panel.offsetHeight+'px');
      if(trainingFooter){
        doc.body.classList.toggle('training-keyboard-scroll',Boolean(narrow?.matches));
        if(narrow?.matches){
          if(scrollFrame)root.cancelAnimationFrame?.(scrollFrame);
          scrollFrame=root.requestAnimationFrame?.(()=>{
            if(!positioned){
              // A restored exercise can set the old page scroll in its first
              // frame; align the now-sized keyboard/card after that restore.
              scrollFrame=root.requestAnimationFrame(()=>{scrollFrame=0;revealExercise(true);settleExercise();});
            }else{scrollFrame=0;revealExercise(false);}
          })||0;
          return;
        }
      }
      if(options.autoScroll!==false)target?.scrollIntoView({block:'nearest',behavior:'smooth'});
    }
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
          const original=edit(c.result.value,c.from,c.result.position,c.token+c.separator);
          lastCorrection=null;
          // If the separator was already erased, respect the explicit choice
          // when the learner presses Space again on the restored word.
          skippedCorrection=c.separator?null:{field:target,undo:original};
          write(target,original);
          showPredictions();
        };
        suggestionRow.appendChild(original);
        return;
      }
      const p=predictionState(target);
      if(!p)return;
      const token=p.value.slice(p.from,p.start);
      const format=word=>formatCase(word,p.allCaps,p.capital);
      const predictionLanguage=correctionLanguage(token);
      const liveCorrection=autocorrect(p.value,p.start,p.end,' ',predictionLanguage,{...options,preview:true});
      const automatic=autocorrect(p.value,p.start,p.end,' ',predictionLanguage,options);
      const seed=(predictionWords[predictionLanguage]||[]).filter(word=>p.lower.length>=3&&word.length>p.lower.length&&word.toLowerCase().startsWith(p.lower));
      const completions=[...seed,...(options.completions?.(predictionLanguage,p.lower)??[]),...(root.KokoraSpellcheck?.completions(predictionLanguage,p.lower)??[])].map(format);
      const shortFallback=predictionLanguage==='en'?['zero','zebra','zone','xylophone','xenon','yoga','quiz','quick','queen']:[];
      const phrase=liveCorrection?.from<p.from?liveCorrection:null;
      const known=options.isKnown?.(predictionLanguage,p.lower)||root.KokoraSpellcheck?.isKnown?.(predictionLanguage,p.lower);
      const extras=keyboardMode==='symspell'&&!automatic&&!phrase&&!known&&completions.length<2?
        fuzzySuggestions(doc,predictionLanguage,p.lower,()=>{
          if(panel.isConnected&&!panel.hidden&&target===p.field&&target.value===p.value&&target.selectionStart===p.start&&target.selectionEnd===p.end)
            showPredictions();
        }).map(format):[];
      const candidates=[
        automatic?.replacement,phrase?.replacement,...completions.slice(0,1),liveCorrection?.replacement,...extras,...completions.slice(1),
        ...shortFallback.filter(word=>word.length>p.lower.length&&word.startsWith(p.lower)).map(format),
        ...(liveCorrection?.alternatives??[])
      ].filter(word=>word&&word.toLowerCase()!==p.lower);
      const seen=new Set(),predicted=candidates.filter(word=>{
        const key=word.toLowerCase();
        if(seen.has(key))return false;
        seen.add(key);return true;
      }).slice(0,2);
      [phrase?.token||token,...predicted].forEach((word,index)=>{
        const from=phrase&&(index===0||word===phrase.replacement)?phrase.from:p.from;
        const btn=doc.createElement('button');btn.type='button';btn.className='kokora-suggestion';
        btn.textContent=index===0?'«'+word+'»':word;
        btn.setAttribute('aria-label',(index===0?'Оставить: ':'Вставить: ')+word);
        btn.onpointerdown=e=>e.preventDefault();
        btn.onclick=()=>{
          if(target!==p.field||target.value!==p.value||target.selectionStart!==p.start||target.selectionEnd!==p.end)return;
          lastCorrection=skippedCorrection=null;
          const tail=p.value.slice(p.end);
          if(tail.startsWith(' ')){
            const result=edit(p.value,from,p.end,word);
            result.position++;
            write(target,result);
          }else{
            write(target,edit(p.value,from,p.end,word+(tail?'':' ')));
          }
          showPredictions();
        };
        suggestionRow.appendChild(btn);
      });
    }
    function update(){
      const active=panel.contains(doc.activeElement)?doc.activeElement?.dataset?.keyId:null;
      panel.replaceChildren();
      panel.setAttribute('aria-label',currentLanguage==='ru'?'Русская клавиатура':'Английская клавиатура');
      panel.dataset.language=currentLanguage;
      if(root.KokoraSpellcheck||options.completions||options.bilingual){
        suggestionRow=doc.createElement('div');suggestionRow.className='kokora-suggestions';
        suggestionRow.setAttribute('aria-label','Подсказки слов');
        panel.appendChild(suggestionRow);showPredictions();
      }
      panel.dataset.symbols=String(symbols);
      layout(symbols,currentLanguage).forEach((keys,row)=>{const line=doc.createElement('div');line.className='english-keyboard-row';line.dataset.row=String(row);
        if(!symbols&&row===2)add(line,'⬆','shift','Заглавные буквы');
        keys.forEach(key=>add(line,shift&&!symbols?key.toUpperCase():key,'text',key));
        if(row===2)add(line,'⌫','backspace','Удалить символ');panel.appendChild(line);
      });
      const bottom=doc.createElement('div');bottom.className='english-keyboard-row';bottom.dataset.row='actions';
      add(bottom,symbols?(currentLanguage==='ru'?'АБВ':'ABC'):'123','symbols','Буквы и символы');
      if(options.bilingual)add(bottom,currentLanguage==='ru'?'EN':'РУ','language',currentLanguage==='ru'?'Английская раскладка':'Русская раскладка');
      add(bottom,'','space','Пробел');add(bottom,'↵','submit','Готово');panel.appendChild(bottom);
      if(active)panel.querySelector?.(`[data-key-id="${active}"]`)?.focus();fit();
    }
    function write(field,result){
      field.value=result.value;field.setSelectionRange(result.position,result.position);
      writing=true;try{field.dispatchEvent(new root.Event('input',{bubbles:true}));}finally{writing=false;}
    }
    function correctSpace(gesture){
      const {field,start,end,value,inserted}=gesture;
      if(!field||target!==field||!field.isConnected||field.disabled||field.value!==inserted||field.selectionStart!==start+1||field.selectionEnd!==start+1)return;
      const correction=checkCorrection(field,value,start,end,' ');
      if(!correction)return;
      write(field,correction.result);
      lastCorrection={field,...correction};showPredictions();
    }
    function correctionLanguage(token){
      if(options.bilingual&&/^[а-яё]+$/iu.test(token??''))return 'ru';
      if(options.bilingual&&/^[a-z]+(?:['’][a-z]+)?$/iu.test(token??''))return 'en';
      return currentLanguage;
    }
    function checkCorrection(field,value,start,end,text){
      const skipped=skippedCorrection;
      skippedCorrection=null;
      if(skipped?.field===field&&skipped.undo.value===value&&skipped.undo.position===start&&start===end)return null;
      // A native keyboard (and bilingual paste) can change scripts without
      // pressing Kokora's language switch.
      const token=value.slice(0,start).match(/[\p{L}\p{M}\d'’_-]+$/u)?.[0];
      return autocorrect(value,start,end,text,correctionLanguage(token),options);
    }
    function perform(action,text,provisional=false){if(!target||target.disabled||!target.isConnected)return;
      try{root.navigator?.vibrate?.(8);}catch{}
      if(action==='language'){changeLanguage(currentLanguage==='ru'?'en':'ru');return;}
      if(action==='shift'){shift=!shift;update();return;}if(action==='symbols'){symbols=!symbols;shift=false;update();return;}if(action==='submit'){lastCorrection=skippedCorrection=null;if(options.onDone)options.onDone(target);else if(ready&&!ready.disabled)ready.click();return;}
      const field=target,start=field.selectionStart??field.value.length,end=field.selectionEnd??start;
      if(doc.activeElement!==field){field.focus({preventScroll:true});field.setSelectionRange(start,end);}
      const c=lastCorrection;
      lastCorrection=null;
      if(action==='backspace'&&c?.separator&&isCurrentCorrection(c,field)){
        const result=erase(field.value,start,end);
        // Backspace edits the text; only the quoted suggestion undoes T9.
        lastCorrection={...c,result,separator:''};
        skippedCorrection=null;
        write(field,result);showPredictions();return;
      }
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
      const alt=action==='text'&&!symbols&&currentLanguage==='ru'?russianAlternates[text]:null;
      if(alt){key.classList.add('english-key-alternate');key.title='Удерживай для '+alt;}
      let pressed=false,spaceGesture=null,alternateGesture=null;on(key,'pointerdown',e=>{e.preventDefault();
        // Keep these controls mounted until click: replacing their DOM on
        // pointerdown can send the touch-generated click to the replacement.
        if(['language','shift','symbols'].includes(action))return;
        pressed=true;if(target&&doc.activeElement!==target&&['text','space','backspace'].includes(action)){const start=target.selectionStart,end=target.selectionEnd;target.focus({preventScroll:true});if(start!==null&&end!==null)target.setSelectionRange(start,end);}
        if(alt){
          const gesture={id:e.pointerId,x:e.clientX,y:e.clientY,field:target,inserted:false,cancelled:false};
          alternateGesture=gesture;
          try{key.setPointerCapture(e.pointerId);}catch{}
          hold=root.setTimeout(()=>{
            if(alternateGesture!==gesture||gesture.cancelled||target!==gesture.field)return;
            gesture.inserted=true;
            perform('text',shift?alt.toUpperCase():alt);
          },380);
          return;
        }
        if(action==='space'){
          const field=target,start=field?.selectionStart??0,end=field?.selectionEnd??start,value=field?.value;
          spaceGesture={id:e.pointerId,x:e.clientX,start,end,field,value,active:false,committed:!!options.reliableSpace};
          // The dictionary commits a normal tap immediately, even when iOS
          // drops pointerup. A long press rolls it back to move the caret.
          perform('space',text,!spaceGesture.committed);
          const inserted=field?.value;
          const position=field?.selectionStart;
          spaceGesture.inserted=inserted;
          try{key.setPointerCapture(e.pointerId);}catch{}
          hold=root.setTimeout(()=>{if(spaceGesture&&field&&target===field&&field.value===inserted&&field.selectionStart===position&&field.selectionEnd===position){lastCorrection=skippedCorrection=null;field.value=value;field.setSelectionRange(start,end);field.dispatchEvent(new root.Event('input',{bubbles:true}));spaceGesture.active=true;}},350);return;
        }
        perform(action,action==='text'?label:text);if(action==='backspace')hold=root.setTimeout(()=>{repeat=root.setInterval(()=>perform(action,text),70);},400);
      });
      on(key,'pointermove',e=>{
        if(alternateGesture&&e.pointerId===alternateGesture.id&&Math.hypot(e.clientX-alternateGesture.x,e.clientY-alternateGesture.y)>24)alternateGesture.cancelled=true;
        if(!spaceGesture?.active||e.pointerId!==spaceGesture.id||target!==spaceGesture.field)return;const position=Math.max(0,Math.min(target.value.length,spaceGesture.start+Math.round((e.clientX-spaceGesture.x)/12)));target.setSelectionRange(position,position);});
      function stop(e){
        if(alternateGesture){
          if(e.pointerId!==alternateGesture.id)return;
          const gesture=alternateGesture;alternateGesture=null;
          if(e.type==='pointerup'&&!gesture.inserted&&!gesture.cancelled&&target===gesture.field)perform('text',label);
        }
        if(action==='space'&&spaceGesture){if(e.pointerId!==spaceGesture.id)return;const gesture=spaceGesture;spaceGesture=null;if(e.type==='pointerup'&&!gesture.active&&!gesture.committed)correctSpace(gesture);}if(e.type==='pointercancel')pressed=false;root.clearTimeout(hold);root.clearInterval(repeat);hold=repeat=null;}
      on(key,'pointerup',stop);on(key,'pointercancel',stop);if(action!=='space'&&!alt)on(key,'pointerleave',stop);on(key,'contextmenu',e=>e.preventDefault());
      on(key,'click',e=>{if(pressed&&e.detail!==0){pressed=false;return;}pressed=false;perform(action,action==='text'?label:text);});line.appendChild(key);
    }
    fields.forEach(el=>{on(el,'focus',()=>{if(target!==el){lastCorrection=skippedCorrection=null;target=el;const preferred=options.languageForField?.(el);if(preferred)changeLanguage(preferred);showPredictions();}else target=el;if(!native&&panel.hidden){panel.hidden=false;doc.body.classList.add('english-keyboard-open');update();loadLanguage(currentLanguage);}else if(trainingFooter&&narrow?.matches&&positioned)revealExercise(false);});on(el,'click',()=>{if(target===el)showPredictions();});on(el,'input',()=>{if(target===el&&!panel.hidden){if(!writing)showPredictions();if(trainingFooter&&positioned&&narrow?.matches&&(el.getBoundingClientRect().bottom>panel.getBoundingClientRect().top-10||trainingFooter.getBoundingClientRect().bottom>panel.getBoundingClientRect().top-10))revealExercise(true);}});on(el,'keydown',e=>{if(e.isTrusted&&!e.isComposing&&e.key!=='Unidentified'&&e.key!=='Process'&&e.key!=='Tab'&&e.key!=='Shift'&&e.key!=='Control'&&e.key!=='Alt'&&e.key!=='Meta'){native=true;fields.forEach(f=>f.setAttribute('inputmode','text'));close();}});});
    if(options.bilingual)fields.forEach(el=>on(el,'beforeinput',e=>{
      if(!e.cancelable||e.isComposing||e.inputType!=='insertText'||!boundary.test(e.data??''))return;
      const start=el.selectionStart,end=el.selectionEnd;
      if(start===null||end===null)return;
      const correction=checkCorrection(el,el.value,start,end,e.data);
      if(!correction)return;
      e.preventDefault();
      write(el,correction.result);
      lastCorrection={field:el,...correction};showPredictions();
    }));
    on(doc,'keydown',e=>{if(e.key==='Tab')doc.body.classList.add('keyboard-navigation');});on(doc,'pointerdown',()=>doc.body.classList.remove('keyboard-navigation'));
    if(trainingFooter)on(doc,'pointerdown',()=>{root.clearTimeout(settleTimer);settleTimer=0;},true);
    on(root,'resize',fit);on(root,'orientationchange',fit);(options.parent||doc.body).appendChild(panel);target=fields[0];panel.hidden=false;doc.body.classList.add('english-keyboard-open');update();
    loadLanguage(currentLanguage);
    return ()=>{close();root.clearTimeout(hold);root.clearInterval(repeat);listeners.forEach(off=>off());fields.forEach((el,i)=>original[i]===null?el.removeAttribute('inputmode'):el.setAttribute('inputmode',original[i]));panel.remove();};
  }
  const api={edit,erase,layout,autocorrect,exerciseScrollDelta,attach};if(typeof module!=='undefined'&&module.exports)module.exports=api;else{root.EnglishKeyboard=api;root.document.addEventListener('contextmenu',event=>{if(event.target.closest?.('button,[role="button"],summary'))event.preventDefault();});}
})(typeof window!=='undefined'?window:globalThis);
