(() => {
  'use strict';
  const bridge=window.KokoraVocabBridge;
  const norm=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[’‘]/g,"'").trim().replace(/\s+/g,' ');
  const head=s=>norm(s).replace(/[.!?…]+$/u,'');
  const colourForms=new Map([
    ['синий','синяя синее синие'],['голубой','голубая голубое голубые'],
    ['зелёный','зелёная зелёное зелёные'],['красный','красная красное красные'],
    ['жёлтый','жёлтая жёлтое жёлтые'],['белый','белая белое белые'],
    ['чёрный','чёрная чёрное чёрные'],['серый','серая серое серые'],
    ['розовый','розовая розовое розовые'],['коричневый','коричневая коричневое коричневые'],
    ['фиолетовый','фиолетовая фиолетовое фиолетовые'],['оранжевый','оранжевая оранжевое оранжевые']
  ].flatMap(([base,forms])=>forms.split(' ').map(form=>[norm(form),base])));
  const display=s=>String(s??'').trim().toLowerCase();
  const translationText=s=>colourForms.get(head(s))||display(s);
  const sense=s=>head(translationText(s));
  const phraseRows=window.KOKORA_MOVEMENT_PHRASES||[];
  const byPhrase=new Map(phraseRows.map(x=>[head(x.english),x]));
  const byForm=new Map(phraseRows.flatMap(x=>[x.english,...x.aliases].map(form=>[head(form),x])));
  const canonical=word=>{const k=head(word);return byForm.get(k)?.english||k;};
  const key=w=>canonical(w.word)+'\n'+sense(w.translation);

  const edited=window.KOKORA_EDITED_SENSES||{};
  const sourceSynonyms=window.KOKORA_SHARED_SENSES||{};
  const plain=s=>sense(s).replace(/\u0301/gu,'');
  const labelFor=w=>w.displayTranslation||translationText(w.translation);
  const preferred=new Map(Object.entries(edited).map(([en,rows])=>[en,new Map(rows.flatMap(([label,note,aliases])=>
    [label,...aliases.split('|').filter(Boolean)].map(alias=>[plain(alias),{label,note}])
  ))]));
  const contextNotes=new Map(Object.entries(window.KOKORA_CONTEXT_NOTES||{}).map(([en,rows])=>
    [en,new Map(Object.entries(rows).map(([ru,note])=>[plain(ru),note]))]
  ));
  const senseNote=w=>w.senseNote??preferred.get(head(w.word))?.get(plain(w.translation))?.note??
    contextNotes.get(head(w.word))?.get(plain(w.translation))??'';
  function usefulNote(w){
    const note=senseNote(w);
    return note&&head(note)!==head(labelFor(w))&&note.trim().includes(' ')?note:'';
  }
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
  const action=(text,label,cls='vquick-icon')=>{const b=el('button',cls,text);b.type='button';b.setAttribute('aria-label',label);b.title=label;return b;};
  const checkIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
  const destinations=()=>bridge.destinations();
  const categories=()=>destinations().filter(([id])=>id!==bridge.root());
  const owned=(w,f)=>!w.preset&&!w.sourceCardId&&!w.verbNumber&&(w.personalVocab||(!f.managed&&!f.sourceBlock));
  const locate=w=>destinations().flatMap(([id,f])=>(f.words||[]).filter(x=>owned(x,f)&&key(x)===key(w)).map(record=>({id,name:f.name,record})));
  const folderName=(id,f)=>id===bridge.root()?'Личный словарь':f.name;
  const membershipLabel=w=>{
    const names=[...new Set(locate(w).map(({id,name})=>folderName(id,{name})))];
    return names.length?'Сохранено: '+names.join(', '):'Не сохранено';
  };
  function keep(w,folderId){
    const hits=locate(w),byId=new Map(destinations()),target=byId.get(folderId);
    if(!target)return null;
    const current=hits.find(x=>x.id===folderId)?.record||hits[0]?.record;
    const record=current?{...current,personalVocab:true}:
      {id:'w_'+(globalThis.crypto?.randomUUID?.()||Date.now()+'_'+Math.random().toString(36).slice(2)),word:w.word,translation:w.translation,personalVocab:true,...(w.ipa?{ipa:w.ipa}:{})};
    for(const [id,f] of byId){
      if(id===folderId||hits.some(x=>x.id===id))f.words=(f.words||[]).filter(x=>!(owned(x,f)&&key(x)===key(w)));
    }
    target.words.push(record);
    bridge.save();bridge.refresh();return record;
  }
  function newCategory(name){
    name=name.trim().replace(/\s+/g,' ');
    if(!name||['личный словарь','мои слова'].includes(norm(name))||window.VocabularyImport.isExcludedFolder({name}))return '';
    const match=destinations().find(([,f])=>norm(f.name)===norm(name));
    if(match)return match[0]===bridge.root()?'':match[0];
    const id='f_'+(globalThis.crypto?.randomUUID?.()||Date.now()+'_'+Math.random().toString(36).slice(2));
    bridge.folders()[id]={name,words:[]};bridge.save();return id;
  }
  const starter=[
    ['train station','железнодорожный вокзал','Путешествия'],['bus stop','автобусная остановка','Путешествия'],
    ['boarding pass','посадочный талон','Путешествия'],['living room','гостиная','Дом и вещи'],
    ['bookshelf','книжная полка','Дом и вещи'],['on the shelf','на полке','Дом и вещи'],
    ['look after','присматривать за','Повседневное'],['take care','береги себя','Повседневное']
  ].map(([word,translation,block])=>({word,translation,block}));
  const ruleEntries=window.KokoraLessonWordLinks?.entries||[];
  const ruleTopics=new Map((window.TRAINING_TOPICS||[]).map(t=>[t.id,t.title]));
  let catalogue,queryIndex;
  function bank(){
    if(catalogue)return catalogue;
    const list=[...starter,...(window.VOCABULARY_READY||[]).map(x=>({word:x.english,translation:x.russian,block:window.VocabularyCategories?.mapping?.['vocabulary_'+x.id]||x.block,ipa:x.ipa})),
      ...bridge.verbs().map(x=>({word:x.inf,translation:window.VocabularyCategories?.dictionaryVerbTranslation?.(x)||x.ru,ipa:x.ipa})),
      ...(window.TRAINING_TOPICS||[]).flatMap(t=>(t.exercises||[]).flatMap(q=>[
        ...(q.word_hints||[]).map(([label,word,translation=label])=>({word,translation,block:t.title,hintOnly:true})),
        ...(q.study_expressions||[]).map(([word,translation])=>({word,translation,block:t.title}))
      ]))];
    const unique=new Map();
    function add(w,rank=0){
      if(typeof w.word!=='string'||typeof w.translation!=='string'||!head(w.word)||!sense(w.translation))return;
      const k=key(w),existing=unique.get(k);
      if(!existing)unique.set(k,{...w,rank});
      else if(existing.hintOnly&&!w.hintOnly)unique.set(k,{...existing,hintOnly:false});
    }
    // Prefer checked course text/metadata to automatically selected equivalents.
    for(const word of window.KOKORA_SEARCH_EXTRA||[])add(word);
    for(const word of list)add(word);
    for(const entry of ruleEntries)add({...entry,block:ruleTopics.get(entry.topicIds[0])});
    (window.KOKORA_FREQUENCY_RU||[]).forEach(([word,values],rank)=>{
      for(const [translation] of edited[word]||[])add({word,translation,external:true},rank+1);
      for(const translation of values)add({word,translation,external:true},rank+1);
    });
    catalogue=[...unique.values()];
    return catalogue;
  }
  let originIndex;
  function lessonLabels(word){
    if(!originIndex){
      originIndex=new Map();
      const skip=new Set('a an the i my your our their his her its he she it we you they me him them is am are was were be been being have has had do does did will can could should would and or but not this that these those'.split(' '));
      const mark=(term,label)=>{
        const id=canonical(term);if(!id||!label)return;
        if(!originIndex.has(id))originIndex.set(id,new Set());
        originIndex.get(id).add(label);
      };
      function infer(value,label){
        if(typeof value!=='string')return;
        for(const piece of value.split(/_{2,}|[.!?;:…]/u)){
          const words=head(piece).match(/[a-z]+(?:'[a-z]+)*/g)||[];
          for(let index=0;index<words.length;index++){
            const limit=Math.min(words.length-index,8);
            for(let len=1;len<=limit;len++){
              if(len===1&&skip.has(words[index]))continue;
              mark(words.slice(index,index+len).join(' '),label);
            }
          }
        }
      }
      for(const v of bridge.verbs())mark(v.inf,'Неправильные глаголы');
      for(const entry of ruleEntries)for(const id of entry.topicIds)mark(entry.word,ruleTopics.get(id));
      for(const t of window.TRAINING_TOPICS||[]){
        for(const term of t.words||[])mark(term,t.title);
        for(const p of phraseRows)if(p.topicId===t.id)mark(p.english,t.title);
        const eachExamples=rows=>{for(const pair of rows||[])if(Array.isArray(pair))infer(pair[0],t.title);};
        const eachSections=sections=>{for(const s of sections||[]){eachExamples(s.examples);for(const pair of s.pairs||[])eachExamples([pair.left,pair.right]);}};
        eachSections(t.intro);
        for(const card of t.cards||[]){
          eachExamples(card.examples);
          eachSections(card.sections);eachSections(card.extraSections);eachSections(card.optionalSections);
          for(const sec of card.extraSections||[])eachExamples(sec.figure?.captions);
          for(const figure of card.figures||[])eachExamples(figure.captions);
        }
        for(const e of t.exercises||[]){
          for(const [,en] of e.word_hints||[])mark(en,t.title);
          for(const [en] of e.study_expressions||[])mark(en,t.title);
          if(e.mode!=='full')infer(e.material,t.title);
          infer(e.correct_sentence||e.correct_display,t.title);
          infer(e.full_translation_answer,t.title);
          if(e.mode!=='full'&&typeof e.answer==='string'&&!e.answer.includes('/'))mark(e.answer,t.title);
        }
      }
    }
    return [...(originIndex.get(canonical(word))||[])];
  }
  function groupOptions(en,rows){
    const ordered=rows.sort((a,b)=>b.hit-a.hit||Number(!!a.w.hintOnly)-Number(!!b.w.hintOnly)||
      Number(!!a.w.external)-Number(!!b.w.external));
    const forms=new Map(ordered.map(x=>[plain(x.w.translation),x]));
    const editable=preferred.get(en),same=sourceSynonyms[en]||[];
    const buckets=new Map();
    for(const item of ordered){
      const ru=plain(item.w.translation);
      const hand=editable?.get(ru);
      let canonical=ru;
      if(hand){
        canonical=plain(hand.label);
      }else{
        // Only collapse adjective forms if the corresponding base adjective
        // is actually offered for this English word.
        const adjective=ru.match(/^([а-я]{3,})(ая|яя|ое|ее|ые|ие)$/u);
        if(adjective){
          const [,stem,ending]=adjective;
          const possible=(['яя','ее','ие'].includes(ending)?[stem+'ий',stem+'ый']:[stem+'ый',stem+'ой',stem+'ий']);
          canonical=possible.find(base=>forms.has(base))||ru;
        }
        // Identical source sense memberships, not merely a shared stem.
        if(canonical===ru){
          const source=same.find(group=>group.includes(ru));
          const active=source?ordered.filter(x=>source.includes(plain(x.w.translation))):[];
          if(active.length>1){
            const protectedLabels=new Set(active.map(x=>editable?.get(plain(x.w.translation))?.label).filter(Boolean));
            if(protectedLabels.size===0)canonical=plain(active[0].w.translation);
          }
        }
      }
      const signature='sense:'+canonical;
      if(!buckets.has(signature))buckets.set(signature,{canonical,hand,members:[]});
      buckets.get(signature).members.push(item);
    }
    const result=[];
    const endings=new Set(['а','я','е','у','ю','ы','и','ом','ем','ой','ей','ою','ею','ам','ям','ами','ями','ах','ях','ов','ев']);
    for(const {canonical,hand,members} of buckets.values()){
      const best=members.find(x=>x.personal)||members.find(x=>plain(x.w.translation)===canonical)||members[0];
      if(best.w.hintOnly&&/^[а-я]{4,}$/.test(canonical)&&ordered.some(x=>{
        if(x.w.hintOnly)return false;
        const p=plain(x.w.translation);
        return p!==canonical&&/^[а-я]{4,}$/.test(p)&&[p,p.replace(/[аяоеь]$/,'')].some(stem=>stem.length>=4&&canonical.startsWith(stem)&&endings.has(canonical.slice(stem.length)));
      }))continue;
      const label=hand?.label??labelFor(forms.get(canonical)?.w||best.w);
      result.push({...best.w,...(hand&&!best.personal?{translation:label}:{}),displayTranslation:label,...(hand?{senseNote:hand.note}:{})});
    }
    return result;
  }
  function search(query){
    const q=head(query),qr=plain(query);if(!q)return [];
    const tokens=x=>x.split(/[\s,;()/-]+/u);
    const score=(text,parts,needle)=>text===needle?5:text.startsWith(needle)?4:parts.includes(needle)?3:parts.some(t=>t.startsWith(needle))?2:0;
    const project=w=>{const en=canonical(w.word),ru=plain(w.translation);return {w,en,ru,et:tokens(en),rt:tokens(ru),phrase:byPhrase.get(en)};};
    if(!queryIndex)queryIndex=bank().map(project);
    const groups=new Map();
    function add({w,en,ru,et,rt,phrase},personal=false){
      const hand=preferred.get(en),ruAlias=hand?.get(ru)?.label,queryAlias=hand?.get(qr)?.label;
      const hit=Math.max(score(en,et,q),score(ru,rt,qr),ruAlias?score(plain(ruAlias),tokens(plain(ruAlias)),qr):0,
        ruAlias&&ruAlias===queryAlias?5:0,
        w.forms?.some(form=>head(form)===q)?5:0,
        ...(phrase?.aliases||[]).map(alias=>{const term=head(alias);return term===q?5:term.startsWith(q)&&q.includes(' ')?4:0;}),
        ...(phrase&&ru===plain(phrase.russian)?phrase.ruAliases:[]).map(alias=>{const term=plain(alias);return term===qr?5:term.startsWith(qr)?4:0;}));
      if(!hit)return;
      if(!groups.has(en))groups.set(en,{word:phrase?.english||w.word,options:new Map(),hit,rank:w.rank||0});
      const g=groups.get(en);if(hit>g.hit){g.hit=hit;g.rank=w.rank||0;}
      else if(hit===g.hit)g.rank=Math.min(g.rank,w.rank||0);
      const current=g.options.get(ru);
      if(!current||personal&&!current.personal)g.options.set(ru,{w,hit,personal});
    }
    for(const item of queryIndex)add(item);
    const personal=[];
    for(const f of Object.values(bridge.folders()||{}))for(const w of f.words||[]){
      if(!owned(w,f)||!w.word||!w.translation)continue;
      const item=project(w);personal.push(item);add(item,true);
    }
    // A Russian synonym query can match an alias without selecting an
    // unrelated meaning of the same English word.
    if(/[а-яё]/iu.test(q))for(const g of groups.values()){
      const en=head(g.word),hand=preferred.get(en);
      if(!hand)continue;
      const matched=new Set([...g.options.keys()].map(ru=>hand.get(ru)?.label).filter(Boolean));
      for(const item of personal)if(item.en===en&&matched.has(hand.get(item.ru)?.label)&&!g.options.get(item.ru)?.personal)
        g.options.set(item.ru,{w:item.w,hit:g.hit,personal:true});
    }
    return [...groups.values()].sort((a,b)=>b.hit-a.hit||a.rank-b.rank||a.word.length-b.word.length).slice(0,20)
      .map(g=>({word:g.word,exact:g.hit===5,origins:lessonLabels(g.word),options:groupOptions(head(g.word),[...g.options.values()])})).filter(g=>g.options.length);
  }
  function categoryGuide(w,options){
    const gloss=plain(w.translation);
    const groups=w.categoryGroups||ruleEntries.find(row=>canonical(row.word)===canonical(w.word)&&
      [row.translation,...row.meaningAliases].some(meaning=>plain(meaning)===gloss))?.categoryGroups;
    if(!groups?.length)return null;
    const matches=[];
    for(const names of groups){
      const ranked=names.map(norm);
      const scored=options.map(([id,folder])=>({id,name:folder.name,rank:ranked.indexOf(norm(folder.name))}))
        .filter(row=>row.rank>=0).sort((a,b)=>a.rank-b.rank);
      const best=scored.find(row=>!matches.some(match=>match.id===row.id));
      if(best)matches.push(best);
    }
    return {matches,fallback:groups[0][0]};
  }
  function showCategoryGuide(guide){
    if(guide?.matches.length)
      sheet.append(el('p','vquick-rule-status','Рекомендуемые категории: '+guide.matches.map(row=>row.name).join(' · ')));
    else if(guide)
      sheet.append(el('p','vquick-rule-status','Например, можно создать категорию «'+guide.fallback+'».'));
  }
  function recommend(w,context,options){
    const guide=categoryGuide(w,options);
    if(guide)return guide.matches.map(row=>row.id);
    const labels=new Map();
    const add=(name,score)=>{const label=norm(name);if(label)labels.set(label,Math.max(labels.get(label)||0,score));};
    const en=norm(w.word).replace(/^(a|an|the) /,''),ru=norm(w.translation);
    const lessonNames=new Set((window.TRAINING_TOPICS||[]).map(t=>norm(t.title)));
    // A word used in an exercise does not belong to the exercise's grammar category.
    const semanticSource=(name,score)=>{if(!lessonNames.has(norm(name)))add(name,score);};
    for(const candidate of bank())if(key(candidate)===key(w))semanticSource(candidate.block,95);
    semanticSource(w.block,90);
    if(/^(cat|cats|kitten|kittens|dog|dogs|puppy|puppies|rabbit|rabbits|hamster|hamsters)$/.test(en)||/^(кот|коты|кошка|кошки|котенок|котята|собака|собаки|щенок|щенки|кролик|кролики|хомяк|хомяки)$/.test(ru))add('Животные',100);
    if(/^(train station|bus stop|boarding pass|airport|railway station|ticket office)$/.test(en)){
      add('Движение и транспорт',90);add('Путешествия',80);
    }
    if(/^(living room|bedroom|bookshelf|on the shelf)$/.test(en)){
      add('Дом и быт',90);add('Дом и вещи',85);
    }
    return options.map(([id,f])=>({id,score:Math.max(labels.get(norm(f.name))||0,labels.get(norm(f.sourceBlock))||0)}))
      .filter(x=>x.score).sort((a,b)=>b.score-a.score||Number(b.id===context)-Number(a.id===context)).slice(0,3).map(x=>x.id);
  }
  const sheet=el('dialog','vquick-sheet');sheet.setAttribute('aria-labelledby','vquick-title');document.body.appendChild(sheet);
  const announcement=el('span','vquick-announcement');announcement.setAttribute('role','status');document.body.appendChild(announcement);
  const say=text=>{announcement.textContent='';requestAnimationFrame(()=>{announcement.textContent=text;});};
  let returnFocus=null, refreshOpenHint=null, inlineKeyboard=null, modalKeyboard=null, lastSearchLanguage='en';
  const layoutPreference='kokora-search-keyboard-layout';
  try{if(localStorage.getItem(layoutPreference)==='ru')lastSearchLanguage='ru';}catch{}
  function rememberSearchLanguage(lang){
    lastSearchLanguage=lang;
    try{localStorage.setItem(layoutPreference,lang);}catch{}
  }
  let wordLists,russianPredict;
  function getRussianPredict(){
    if(!russianPredict&&window.KokoraRussianPredict)russianPredict=window.KokoraRussianPredict.build(keyboardWords('ru'),window.KOKORA_RU_PREDICTIONS||[]);
    return russianPredict;
  }
  const completionCache=new Map();
  function keyboardWords(lang){
    if(!wordLists){
      const words={en:new Set(),ru:new Set()};
      for(const row of bank()){
        for(const word of head(row.word).match(/[a-z]+/g)||[])words.en.add(word);
        for(const word of display(row.translation).match(/[а-яё]+/g)||[])words.ru.add(word);
      }
      wordLists={en:[...words.en],ru:[...words.ru],knownEn:words.en,knownRu:new Set([...words.ru].map(norm))};
    }
    return wordLists[lang]||[];
  }
  const keyboardOptions={
    bilingual:true,reliableSpace:true,strictCorrection:false,
    isKnown(lang,word){
      keyboardWords(lang);
      return (lang==='ru'?(getRussianPredict()?.isKnown(word)??wordLists.knownRu.has(norm(word))):wordLists.knownEn.has(norm(word)))||window.KokoraSpellcheck?.isKnown?.(lang,word);
    },
    corrections(lang,word,mode){return lang==='ru'?getRussianPredict()?.corrections(word,mode):[];},
    completions(lang,prefix){
      if(lang==='ru'&&getRussianPredict())return getRussianPredict().completions(prefix);
      const q=norm(prefix),cacheKey=lang+':'+q;
      if(!completionCache.has(cacheKey)){
        const matches=[];
        for(const word of keyboardWords(lang)){
          const key=norm(word);
          if(key!==q&&key.startsWith(q))matches.push(word);
          if(matches.length>=3)break;
        }
        if(completionCache.size>=128)completionCache.clear();
        completionCache.set(cacheKey,matches);
      }
      return completionCache.get(cacheKey);
    }
  };
  function hideInlineKeyboard(){inlineKeyboard?.();inlineKeyboard=null;}
  function hideModalKeyboard(){modalKeyboard?.();modalKeyboard=null;}
  sheet.addEventListener('close',()=>{if(!sheet.open)hideModalKeyboard();if(!sheet.open&&returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null;refreshOpenHint?.();});
  function shell(title){
    if(!sheet.open){returnFocus=document.activeElement;}
    hideInlineKeyboard();hideModalKeyboard();
    sheet.classList.remove('vquick-picker');
    const head=el('header','vquick-head'),h=el('h2','',title);h.id='vquick-title';h.tabIndex=-1;
    const close=action('', 'Закрыть','vquick-close');
    close.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg>';close.onclick=()=>sheet.close();head.append(h,close);
    sheet.replaceChildren(head);
    if(!sheet.open)sheet.showModal();
    h.focus({preventScroll:true});
  }
  function audio(w,{hint=false,allowRecording=false}={}){
    const b=action('','Прослушать '+w.word);b.innerHTML=window.TrainingUI.icon('sound');
    // Keep playback in the original click/key activation (required by iOS).
    b.onclick=()=>bridge.speak(w.word,{hint,allowRecording,onUnavailable:()=>say('Не удалось воспроизвести «'+w.word+'».')});return b;
  }
  function irregularLabel(w){
    return window.VerbVocabulary?.irregularDescriptor?.(w,bridge.verbs());
  }
  function irregularNote(record){
    const info=irregularLabel(record);
    if(!info)return null;
    const label=el('small','vquick-irregular-note',info.text);label.title=info.forms;return label;
  }
  function verbFormsContent(info){
    const box=el('div','vquick-verb-forms-content');
    box.append(el('small','vquick-verb-forms-note','Уже есть в разделе «Неправильные глаголы». Добавлять туда ещё раз не нужно.'));
    const grid=el('dl','vquick-verb-form-grid');
    info.forms.split(' · ').forEach((value,i)=>{
      const part=el('div','vquick-verb-form');
      const term=el('dt','',['Начальная форма','Прошедшее','Третья форма'][i]);
      const form=el('dd','',value);form.lang='en';
      part.append(term,form);grid.append(part);
    });
    box.append(grid);return box;
  }
  function verbFormsDetails(info){
    const details=el('details','vquick-verb-details');
    details.append(el('summary','','Три формы'),verbFormsContent(info));
    return details;
  }
  function entry(w,showNotes=false,hint=null){
    const x=el('div','vquick-entry');
    const title=el('strong','',display(hint?.displayWord||w.word));title.lang='en';x.append(title);
    if(hint?.formNote)x.append(el('small','vquick-phrase-form',hint.formNote));
    const phrase=byPhrase.get(canonical(w.word));
    if(!hint&&phrase?.past&&head(w.word)!==head(phrase.past))x.append(el('small','vquick-phrase-form','Прошедшее: '+phrase.past));
    const meanings=w.options||[w];
    const visible=w.options?meanings.slice(0,3):meanings;
    // A row with mixed noun and verb senses is marked only after the learner picks a sense.
    if(!hint&&visible.length&&visible.every(irregularLabel)){
      const label=irregularNote(visible[0]);if(label)x.append(label);
    }
    if(visible.every(s=>!showNotes||!usefulNote(s))){
      x.append(el('span','',visible.map(labelFor).join(' · ')));
    }else{
      const lines=el('div','vquick-glosses');
      for(const meaning of visible){
        const line=el('span','vquick-gloss',labelFor(meaning)),note=usefulNote(meaning);
        if(note)line.append(el('small','vquick-sense-note',note));
        lines.append(line);
      }
      x.append(lines);
    }
    if(phrase?.note&&!visible.some(item=>usefulNote(item)===phrase.note))
      x.append(el('small','vquick-sense-note',phrase.note));
    if(w.origins?.length){
      const label=el('small','vquick-origins','В блоках: '+w.origins.join(' · '));
      label.setAttribute('aria-label','В учебных блоках: '+w.origins.join(', '));
      x.append(label);
    }
    if(meanings.length>visible.length)x.append(el('small','vquick-sense-note','Ещё значений: '+(meanings.length-visible.length)));
    return x;
  }
  function openCategories(w,{context,reveal,guard,editing=locate(w).length>0}={}){
    shell(editing?'Где хранится слово':'Куда добавить слово?');
    sheet.classList.add('vquick-picker');
    sheet.append(entry(w,!!w.showSenseNote));
    const verbInfo=irregularLabel(w);if(verbInfo)sheet.append(verbFormsDetails(verbInfo));
    const selected=new Set(locate(w).map(x=>x.id));
    const options=categories().sort((a,b)=>a[1].name.localeCompare(b[1].name,'ru'));
    const byId=new Map(options);
    const suggested=!editing?recommend(w,context,options):[...selected].filter(id=>id!==bridge.root()).slice(0,3);
    if(!editing&&!suggested.length)showCategoryGuide(categoryGuide(w,options));
    function saveTo(id){
      if(guard&&!guard())return;
      const record=keep(w,id);if(!record)return;
      if(reveal)returnFocus=null;
      sheet.close();
      if(reveal)reveal(record,id,editing);
      else say('Сохранено: '+folderName(id,bridge.folders()[id]));
    }
    function destination(id,label,recommended=false){
      const button=action('',label,'vquick-destination');
      const current=selected.has(id);button.setAttribute('aria-pressed',String(current));
      button.append(el('span','',label));
      if(current)button.insertAdjacentHTML('beforeend',checkIcon);
      if(recommended){button.classList.add('vquick-recommended');button.append(el('small','','Предлагаем'));}
      button.onclick=()=>saveTo(id);return button;
    }
    const pinned=el('div','vquick-choices vquick-pinned');
    pinned.append(destination(bridge.root(),'Личный словарь'));
    for(const id of suggested)if(byId.has(id))pinned.append(destination(id,byId.get(id).name,!editing));
    sheet.append(pinned);
    const rest=options.filter(([id])=>!suggested.includes(id));
    if(rest.length){
      const title=el('h3','vquick-category-heading',suggested.length?'Все остальные категории':'Все категории');
      title.id='vquick-all-categories';
      const choices=el('div','vquick-choices vquick-category-scroll');
      choices.setAttribute('role','region');choices.setAttribute('aria-labelledby',title.id);choices.tabIndex=0;
      for(const [id,f] of rest)choices.append(destination(id,f.name));
      sheet.append(title,choices);
    }
    const add=action('', 'Новая категория','vquick-create-category');
    add.append(el('span','vquick-create-plus','+'),el('span','','Новая категория'));
    add.onclick=()=>{
      const form=el('form','vquick-create-inline'),name=el('input');
      name.placeholder='Название категории';name.setAttribute('aria-label','Название категории');name.maxLength=55;name.required=true;
      const done=action('Готово','Готово','vquick-inline-done');done.type='submit';done.disabled=true;
      const feedback=el('p','vquick-note');feedback.setAttribute('role','status');feedback.hidden=true;
      name.oninput=()=>{done.disabled=!name.value.trim();feedback.hidden=true;};
      form.onsubmit=e=>{
        e.preventDefault();if(guard&&!guard())return;const id=newCategory(name.value);
        if(id)saveTo(id);
        else{feedback.textContent='Выбери другое название категории.';feedback.hidden=false;name.focus();}
      };
      form.append(name,done);add.replaceWith(form,feedback);
      modalKeyboard=window.EnglishKeyboard?.attach([name],done,'ru',{...keyboardOptions,parent:sheet});
      name.focus();
    };
    sheet.append(add);
  }
  function manualEntry(query,{context,reveal}){
    shell('Добавить своё слово');
    const form=el('form','vquick-manual');
    const word=el('input'),translation=el('input');
    const supplied=/[а-яё]/i.test(query)?translation:word;
    supplied.value=query.trim();
    for(const [control,label] of [[word,'Английское слово или фраза'],[translation,'Перевод']]){
      control.required=true;control.maxLength=220;control.placeholder=label;control.setAttribute('aria-label',label);form.append(control);
    }
    const footer=el('footer','vquick-footer');
    const next=action('Далее','Выбрать категорию','vquick-primary');next.type='submit';footer.append(next);form.append(footer);
    form.onsubmit=e=>{
      e.preventDefault();
      if(word.value.trim()&&translation.value.trim())openCategories({word:word.value.trim(),translation:translation.value.trim()},{context,reveal});
    };
    sheet.append(form);
    const focus=supplied===word?translation:word;
    modalKeyboard=window.EnglishKeyboard?.attach([focus,focus===word?translation:word],next,focus===word?'en':'ru',{
      ...keyboardOptions,parent:sheet,languageForField:field=>field===word?'en':'ru',
      onDone:field=>{if(field===word)translation.focus();else if(word.value.trim()&&translation.value.trim())form.requestSubmit();else word.focus();}
    });
    focus.focus();
  }
  function chooseMeaning(group,{context,reveal}){
    if(group.options.length===1)return openCategories(group.options[0],{context,reveal});
    shell('Какой перевод сохранить?');
    sheet.classList.add('vquick-picker');
    const word=el('strong','vquick-meaning-word',display(group.word));word.lang='en';
    const choices=el('div','vquick-choices vquick-meaning-choices');
    for(const w of group.options){
      const label=labelFor(w),note=usefulNote(w);
      const pick=action('',label,'vquick-destination');
      const text=el('span','vquick-sense-choice',label);
      if(note){text.append(el('small','vquick-sense-note',note));pick.setAttribute('aria-description',note);}
      const verbNote=irregularNote(w);if(verbNote)text.append(verbNote);
      pick.append(text);
      const saved=locate(w).length>0;
      if(saved){pick.setAttribute('aria-pressed','true');pick.insertAdjacentHTML('beforeend',checkIcon);}
      pick.onclick=()=>openCategories({...w,showSenseNote:true},{context,reveal,editing:saved});
      choices.append(pick);
    }
    sheet.append(word,choices);
  }
  function renderMatches(input,list,{context,reveal}){
    const query=input.value.trim();
    if(list.dataset.query!==query)list.scrollTop=0;
    list.dataset.query=query;list.replaceChildren();list.hidden=!query;
    if(!query)return;
    const matches=search(query);
    const exact=matches.some(w=>w.exact);
    if(!exact){
      const empty=el('div','vquick-search-empty');
      const label='Добавить «'+query+'» вручную';
      const own=action(label,label,'vquick-flat');
      own.onclick=()=>manualEntry(query,{context,reveal});
      empty.append(el('p','vquick-note',matches.length?'Точного совпадения нет.':'Ничего не нашли в словаре.'),own);list.append(empty);
      if(matches.length)list.append(el('p','vquick-note vquick-related','Похожие варианты'));
    }
    const repeated=new Map();
    for(const group of matches.filter(g=>g.exact))for(const translation of new Set(group.options.map(x=>plain(labelFor(x))))){
      repeated.set(translation,(repeated.get(translation)||0)+1);
    }
    const known=new Set();
    for(const [,f] of Object.entries(bridge.folders()||{}))for(const w of f.words||[])if(owned(w,f))known.add(key(w));
    for(const w of matches){
      const row=el('div','vquick-result'),saved=w.options.every(x=>known.has(key(x)));
      const label=saved?(w.options.length===1?membershipLabel(w.options[0]):'Сохранено: '+display(w.word)):'Добавить '+display(w.word);
      const b=action(saved?'':'+',label);
      if(saved){b.innerHTML=checkIcon;b.classList.add('vquick-saved');}
      b.onclick=()=>chooseMeaning(w,{context,reveal});
      const showNotes=w.options.length>1||w.exact&&w.options.some(x=>repeated.get(plain(labelFor(x)))>1);
      if(showNotes&&w.options.length===1)w.options[0].showSenseNote=true;
      row.append(entry(w,showNotes),audio(w),b);list.append(row);
    }
  }
  function openSearch(context=bridge.selected(),query=''){
    shell('Добавить новое слово');
    const input=el('input','vquick-search');input.type='search';input.placeholder='Слово, фраза или перевод';input.setAttribute('aria-label','Поиск слова или фразы');input.value=query;
    const list=el('div','vquick-results');list.setAttribute('aria-label','Результаты поиска');
    const render=()=>renderMatches(input,list,{context,reveal:bridge.reveal});
    input.oninput=render;render();
    sheet.append(input,list);
    function attach(){
      if(modalKeyboard)return;
      modalKeyboard=window.EnglishKeyboard?.attach([input],null,/[а-яё]/i.test(input.value)?'ru':lastSearchLanguage,{
        ...keyboardOptions,parent:sheet,onDone:()=>{hideModalKeyboard();input.blur();}
      });
    }
    // A text input supports caret control with the same keyboard as training.
    input.type='text';input.inputMode='search';input.setAttribute('role','searchbox');
    input.addEventListener('focus',attach);attach();input.focus();
  }
  function bindInlineSearch(){
    const opener=document.getElementById('add-word'),control=document.getElementById('dict-search-control');
    const input=document.getElementById('dict-word-search'),list=document.getElementById('dict-search-results');
    const close=document.getElementById('dict-search-close');
    if(!opener||!control||!input||!list||!close)return;
    const render=()=>renderMatches(input,list,{
      context:bridge.selected(),
      reveal:(record,folder,editing)=>{collapse();bridge.reveal(record,folder,editing);}
    });
    function collapse(restoreFocus=false){
      hideInlineKeyboard();document.body.classList.remove('kokora-dictionary-search-open');input.value='';render();control.hidden=true;opener.hidden=false;opener.setAttribute('aria-expanded','false');
      if(restoreFocus)opener.focus();
    }
    function attach(){
      if(inlineKeyboard||control.hidden||sheet.open)return;
      inlineKeyboard=window.EnglishKeyboard?.attach([input],null,/[а-яё]/i.test(input.value)?'ru':lastSearchLanguage,{
        ...keyboardOptions,autoScroll:false,onLanguageChange:rememberSearchLanguage,onDone:()=>{hideInlineKeyboard();input.blur();}
      });
    }
    opener.onclick=()=>{
      control.hidden=false;opener.hidden=true;opener.setAttribute('aria-expanded','true');
      document.body.classList.add('kokora-dictionary-search-open');attach();input.focus({preventScroll:true});
      if(window.matchMedia?.('(max-width: 650px)').matches)requestAnimationFrame(()=>{
        if(!control.hidden)document.getElementById('dictionary-search-panel')?.scrollIntoView({block:'start',behavior:'instant'});
      });
    };
    input.addEventListener('focus',attach);
    close.onclick=()=>collapse(true);
    control.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing){e.preventDefault();collapse(true);}});
    input.addEventListener('input',render);
    window.addEventListener('trainer-view',e=>{if(e.detail!=='dictionary')collapse();});
    render();
  }
  bindInlineSearch();
  function mountHint(card,w,spokenWord){
    card.querySelector('.vquick-hint-actions')?.remove();
    card.querySelector('.vquick-forms-link')?.remove();
    const verbInfo=irregularLabel(w);
    if(verbInfo){
      const forms=action('Три формы','Три формы','vquick-forms-link');
      forms.setAttribute('aria-haspopup','dialog');
      forms.onclick=()=>{
        shell('Неправильные глаголы');
        sheet.append(verbFormsContent(verbInfo));
      };
      card.querySelector('.word-hint-note').after(forms);
    }
    const tools=el('div','vquick-hint-actions'),speaker=audio(spokenWord?{...w,word:spokenWord}:w,{hint:true,allowRecording:!spokenWord}),add=action('+','Добавить '+w.word+' в личный словарь');
    function update(){
      const saved=locate(w).length>0;
      const label=saved?membershipLabel(w)+'. Изменить место хранения':'Добавить '+w.word+' в словарь';
      if(saved)add.innerHTML=checkIcon;else add.textContent='+';
      add.classList.toggle('vquick-saved',saved);
      add.title=label;add.setAttribute('aria-label',label);
      add.setAttribute('aria-haspopup','dialog');
      add.onclick=()=>openCategories(w);
    }
    update();tools.append(speaker,add);
    const close=card.querySelector(':scope > button');card.insertBefore(tools,close);
    refreshOpenHint=()=>{if(card.isConnected&&!card.hidden)update();};
  }
  function mountVocabularyActions(slots,resolve){
    const refresh=[];
    for(const slot of slots){
      const w=resolve(slot);if(!w)continue;
      const speaker=audio(w),add=action('+','Добавить '+w.word);
      const sync=()=>{
        const saved=locate(w).length>0;
        if(saved)add.innerHTML=checkIcon;else add.textContent='+';
        add.classList.toggle('vquick-saved',saved);
        const label=saved?membershipLabel(w)+'. Изменить место хранения':'Добавить '+w.word;
        add.setAttribute('aria-label',label);add.title=label;
      };
      add.setAttribute('aria-haspopup','dialog');
      add.onclick=()=>openCategories(w);
      sync();slot.append(speaker,add);refresh.push(sync);
    }
    refreshOpenHint=()=>{for(const fn of refresh)fn();};
  }
  function ruleMembership(w){
    const base=canonical(w.word),phrase=byPhrase.get(base);
    const meanings=[w.translation,...w.meaningAliases,...(phrase?.ruAliases||[]),phrase?.russian].filter(Boolean).map(plain);
    const editedMeaning=preferred.get(base);
    const comparable=ru=>plain(editedMeaning?.get(plain(ru))?.label||ru);
    const wanted=new Set(meanings.map(comparable));
    const sameSense=ru=>wanted.has(comparable(ru))||String(ru).split(/\s*;\s*/).some(part=>wanted.has(comparable(part)));
    const spellings=new Set([base,...(w.forms||[]).map(canonical)]);
    const same=[],different=[];
    for(const [id,f] of destinations()){
      const matches=(f.words||[]).filter(record=>record.word&&record.translation&&spellings.has(canonical(record.word))&&
        (owned(record,f)||!window.VocabularyImport.isExcluded(record)));
      if(matches.some(record=>sameSense(record.translation)))same.push(folderName(id,f));
      else if(matches.length)different.push(folderName(id,f));
    }
    return {same:[...new Set(same)],different:[...new Set(different)]};
  }
  function showRuleEntry(w,hint=null){
    const {same,different}=ruleMembership(w);
    shell(w.fixed?'Устойчивое выражение':'Перевод');
    const row=el('div','vquick-rule-entry');
    row.append(entry(w,false,hint),audio(hint?{...w,word:hint.displayWord}:w,{hint:true,allowRecording:!hint}));sheet.append(row);
    const verbInfo=irregularLabel(w);if(hint&&verbInfo)sheet.append(verbFormsDetails(verbInfo));
    if(same.length)sheet.append(el('p','vquick-rule-status','Уже в словаре: '+same.join(' · ')));
    else{
      if(different.length)sheet.append(el('p','vquick-rule-status','Другой перевод уже есть: '+different.join(' · ')));
      showCategoryGuide(categoryGuide(w,categories()));
      const footer=el('footer','vquick-footer');
      const add=action('＋','Добавить '+w.word+' в словарь','vquick-primary vquick-rule-add');
      const guard=()=>{
        if(!ruleMembership(w).same.length)return true;
        showRuleEntry(w,hint);return false;
      };
      add.onclick=()=>{if(guard())openCategories(w,{guard,editing:false});};
      footer.append(add);sheet.append(footer);
    }
  }
  function mountRuleLinks(container,block,{irregularHint}={}){
    for(const button of container.querySelectorAll('button[data-rule-word]')){
      const w=ruleEntries[Number(button.dataset.ruleWord)];if(!w)continue;
      button.onclick=()=>{
        const hint=irregularHint?.(w.word,button.textContent,true);
        showRuleEntry({...w,block},hint);
      };
    }
  }
  function mountExerciseVocab(container,phrases,block){
    mountVocabularyActions(container.querySelectorAll('[data-exercise-vocab]'),slot=>{
      const [word,translation]=phrases[Number(slot.dataset.exerciseVocab)]||[];
      return word&&{word,translation,block};
    });
  }
  window.KokoraVocabQuick={openSearch,openCategories,mountHint,mountRuleLinks,mountExerciseVocab,membershipLabel,keyboardOptions,recordKey:key};
})();
