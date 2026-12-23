(() => {
  'use strict';
  const KEY = 'english-topic-trainer-v1';
  const topics = window.TRAINING_TOPICS;
  const defaultTopic = topics[0];
  const findTopic = id => topics.find(topic => topic.id === id);
  const legacyPrepositions = {
    id:'prepositions',
    title:'Предлоги места и времени',
    exercises:topics.filter(topic=>topic.id.startsWith('prepositions-')).flatMap(topic=>topic.exercises)
  };
  const app = document.querySelector('#practice');
  let page={kind:'home'},state = { results: {} }, session, nextTimer = null, inputDispose=null, hintDispose=null, selectedTopic = defaultTopic.id;
  const cancelNext = () => { window.clearTimeout(nextTimer); nextTimer = null; inputDispose?.();inputDispose=null;hintDispose?.();hintDispose=null; };
  const warn = error => { if(error?.code!=='CONFLICT')document.querySelector('#storage-warning').hidden = false; };
  try {
    const saved = JSON.parse(window.KokoraActiveStorage.get('grammar'));
    if (saved && (saved.selectedTopic==='verbs' || findTopic(saved.selectedTopic))) selectedTopic=saved.selectedTopic;
    if (saved && saved.results && typeof saved.results === 'object' && !Array.isArray(saved.results)) {
      state={...saved,results:{...saved.results}};
    }
  } catch { warn(); }
  const save = () => { try { window.KokoraActiveStorage.set('grammar', JSON.stringify({...state,selectedTopic})); } catch (error) { warn(error); } };
  const scheduler=window.ReviewSchedule;
  const learningStep=()=>Object.values(state.results||{}).reduce((sum,result)=>sum+(Number(result?.attempts)||0),0);
  if(!state.reviewV1 || typeof state.reviewV1!=='object' || Array.isArray(state.reviewV1)){
    state.reviewV1=scheduler.migrate(state.results);save();
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const { normalize, accepts, task, explanation, choiceExplanation } = window.TrainingAnswers;
  const irregularHint=window.TrainingAnswers.makeIrregularHints?.(typeof verbs==='undefined'?[]:verbs)||(()=>null);
  const exerciseLinkOptions={irregularHint};
  const views=t=>t.exercises.flatMap(q=>(q.available_modes||[q.mode]).map(mode=>task(q,mode)));
  const errors = t => views(t).filter(q => state.results[q.id]?.error);
  const completed = t => t.exercises.filter(q => state.results[q.id]?.attempts && !state.results[q.id].error).length;
  const labels = { choice:'Выбери ответ', input:'Впиши ответ', translation:'Переведи предложение', context:'Примени правило' };
  const taskCount = n => `${n} ${n%100>=11&&n%100<=14?'заданий':n%10===1?'задание':n%10>=2&&n%10<=4?'задания':'заданий'}`;
  const plainNavClick=e=>!e||(!e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey);
  const navigationLink=(text,action,href)=>`<a href="${href}" rel="noopener" data-action="${action}" class="kokora-nav-link">${text}</a>`;
  const button = (text, action, primary = false) => action==='home'?navigationLink(text,action,'#all'):`<button type="button" data-action="${action}" class="${primary ? 'primary' : ''}">${text}</button>`;
  const breadcrumb = t => `<div class="practice-breadcrumb">${button('К блокам','home')}<span aria-hidden="true">/</span><span>${esc(t.title)}</span></div>`;
  function selectNav() {}
  function show(html) {
    cancelNext();
    window.legacyTrainer.open('practice');
    app.innerHTML = html;window.PageState?.activate('topics');
    const h = app.querySelector('h2');
    if(h){ h.tabIndex = -1; h.focus({preventScroll:true}); }
    window.scrollTo({top:0,behavior:'instant'});
  }
  function refreshGlobalStats() {
    const old=window.legacyTrainer.summary();
    const grammar=topics.flatMap(t=>t.exercises), correct=grammar.filter(q=>state.results[q.id]?.attempts&&!state.results[q.id].error).length;
    const total=old.total+grammar.length, mastered=old.mastered+correct;
    const percent=Math.round(((old.progressSum??old.progress/100*old.total)+correct)/total*100);
    const set=(id,text)=>{const el=document.getElementById(id);if(el)el.textContent=text;};
    set('home-mastered-count',mastered);set('home-total-count',total);set('home-progress-percent',percent+'%');
    window.legacyTrainer.paint?.('ring-total',percent);
    const pending=topics.reduce((n,t)=>n+errors(t).length,0)+(old.due||0);
    set('due-count',pending);const review=document.getElementById('review-btn');if(review){review.disabled=!pending;review.textContent=pending?'Повторить':'Всё повторено';}
  }
  function renderDashboard() {
    window.legacyTrainer.dashboard?.();
    const old=window.legacyTrainer.summary(),t=topics.find(t=>t.id===selectedTopic);
    const name=t?.title||'Неправильные глаголы',done=t?completed(t):old.mastered,total=t?t.exercises.length:old.total;
    const p=t?Math.round(done/total*100):old.progress;
    const set=(id,text)=>{const el=document.getElementById(id);if(el)el.textContent=text;};
    set('selected-title',name);set('selected-sub',t?t.description:'Три формы, перевод и произношение');set('selected-note','Закреплено: '+done+' из '+total);
    set('selected-progress-percent',p+'%');const bar=document.getElementById('selected-bar');if(bar)bar.style.width=p+'%';
    window.legacyTrainer.paint?.('ring-selected',p);
    const action=(id,text,fn)=>{const b=document.getElementById(id);if(b){b.textContent=text;b.onclick=fn;}};
    action('continue-btn','Начать тренировку',()=>t?start(t,false):window.legacyTrainer.start());
    const study=document.getElementById('study-btn');
    if(study){study.href='#'+(t?.id||'verbs');study.textContent=t?'Правила и примеры':'Посмотреть слова';study.onclick=e=>{if(plainNavClick(e)){e?.preventDefault();navigate(t?.id||'verbs');}};}
    action('errors-btn','Пора повторить',()=>showReview(t?.id||'all'));
    const blocks=document.getElementById('blocks');
    if(blocks){blocks.innerHTML=[...topics.map(t=>({id:t.id,title:t.title,sub:t.description,words:t.words,percent:Math.round(completed(t)/t.exercises.length*100)})),{id:'verbs',title:'Неправильные глаголы',sub:'Три формы, перевод и произношение',words:['drink','drank','drunk'],percent:old.progress}].map((card,i)=>'<a href="#'+card.id+'" rel="noopener" class="group-card kokora-nav-link '+(selectedTopic===card.id?'selected ':'')+'" data-action="select:'+card.id+'"><div class="group-card-top"><div><div class="block-title">'+esc(card.title)+'</div><div class="block-meta">'+esc(card.sub)+'</div></div><span class="badge">'+card.percent+'%</span></div><div class="topic-word-art" aria-hidden="true">'+card.words.map(w=>'<span>'+esc(w)+'</span>').join('')+'</div><div class="progress"><div class="bar" style="width:'+card.percent+'%"></div></div></a>').join('');}
    refreshGlobalStats();
  }
  function home() { session=null;cancelNext();window.legacyTrainer.open('home'); }
  function showEmptyErrors(t) { page={kind:'empty',topic:t.id};show(breadcrumb(t)+'<section class="exercise-panel"><h2>Ошибок пока нет</h2><p>После неверного ответа задание сохранится для повторения.</p>'+button('Начать тренировку','start:'+t.id,true)+'</section>'); }
  function reviewTopic(id){return id==='all'?{id:'all',title:'Все темы',exercises:topics.flatMap(t=>t.exercises)}:findTopic(id);}
  function showReview(id='all',localOnly=false){
    const t=reviewTopic(id)||reviewTopic('all'),all=views(t),ready=scheduler.due(all,state.reviewV1,Date.now(),learningStep());
    page={kind:'review',topic:t.id,localOnly};session=null;
    const nearest='<p>Продолжай заниматься, и задания появятся здесь для повторения.</p>';
    show(`<div class="practice-breadcrumb">${button('К блокам','home')}</div><section class="exercise-panel"><h2>Пора повторить</h2><p>${esc(t.title)} · ${taskCount(ready.length)} готово к повторению</p>${ready.length?button('Начать повторение','review-start:'+t.id,true):'<p>Пока нечего повторять.</p>'+nearest}<div class="practice-actions">${localOnly?button('К правилам','topic:'+t.id):topics.map(x=>button(esc(x.title),'review-screen:'+x.id)).join('')+button('Все темы','review-screen:all')}</div></section>`);
  }
  function verbOverview() { page={kind:'verbs'};selectedTopic='verbs';save();show('<div class="practice-breadcrumb">'+button('К блокам','home')+'</div><section class="panel"><h2>Неправильные глаголы</h2><p class="muted">Выбери группу слов для изучения и тренировки.</p><div id="verb-blocks" class="block-grid"></div></section>');window.legacyTrainer.renderGroups?.(); }
  const ruleMatchers=new Map();
  function ruleLinkText(value,topic=page?.topic){
    const text=String(value??'');
    if(!ruleMatchers.has(topic)){
      const rows=window.KokoraLessonWordLinks?.topics[topic]||[];
      const simplify=s=>s.toLowerCase().replace(/’/g,"'");
      const parts=new Map(rows.map(([form,id])=>[simplify(form),id]));
      const alternatives=[...parts.keys()].map(form=>form.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/'/g,"['’]"));
      ruleMatchers.set(topic,alternatives.length?{
        parts,simplify,pattern:new RegExp("(?<![a-z’'-])(?:"+alternatives.join('|')+")(?![a-z’'-])",'gi')
      }:null);
    }
    const matchers=ruleMatchers.get(topic);
    if(!matchers)return esc(text);
    let at=0,html='';
    for(const m of text.matchAll(matchers.pattern)){
      html+=esc(text.slice(at,m.index))+'<button type="button" class="rule-word-link" lang="en" aria-haspopup="dialog" data-rule-word="'+
        matchers.parts.get(matchers.simplify(m[0]))+'">'+esc(m[0])+'</button>';
      at=m.index+m[0].length;
    }
    return html+esc(text.slice(at));
  }
  const exampleText = ([english,translation]) =>
    `<span lang="en">${ruleLinkText(english)}</span><small>${esc(translation)}</small>`;
  let ruleImageCount=0;
  function sceneImage({src,alt},rules=false,defer=false){
    const [image,width,height]=window.KokoraRuleMedia?.[src]||[src,0,0];
    const priority=rules?++ruleImageCount:0;
    const size=width&&height?' width="'+width+'" height="'+height+'"':'';
    const fallback=rules?' data-rule-image="'+esc(image)+'"'+(image!==src?' data-original-image="'+esc(src)+'"':''):'';
    return '<img class="grammar-scene" src="'+esc(image)+'" alt="'+esc(alt)+'"'+size+fallback+
      (rules&&!defer?' loading="eager" fetchpriority="'+(priority<=2?'high':'low')+'"':' loading="lazy"')+' decoding="async">';
  }
  function renderFigure(figure,defer=false){
    const captions=figure.captions||[];
    return `<figure class="grammar-figure"><div class="scene-frame">${sceneImage(figure,true,defer===true)}<button type="button" class="scene-retry" hidden>Повторить загрузку</button></div>${captions.length
      ? `<figcaption class="scene-captions" style="--caption-count:${captions.length}">${captions.map(c=>`<div>${exampleText(c)}</div>`).join('')}</figcaption>`
      : ''}</figure>`;
  }
  // Recover a failed optimized image without reloading the lesson or affecting progress.
  app.addEventListener('error',event=>{
    const img=event.target;
    if(!img.matches?.('[data-rule-image]'))return;
    if(img.dataset.originalImage&&!img.dataset.originalTried){
      img.dataset.originalTried='1';img.src=img.dataset.originalImage;return;
    }
    const retry=img.parentElement?.querySelector('.scene-retry');
    if(retry){img.hidden=true;retry.hidden=false;retry.setAttribute('aria-label','Повторить загрузку: '+img.alt);}
  },true);
  app.addEventListener('click',event=>{
    const retry=event.target.closest?.('.scene-retry');if(!retry)return;
    const img=retry.parentElement.querySelector('[data-rule-image]');if(!img)return;
    delete img.dataset.originalTried;
    retry.hidden=true;img.hidden=false;
    const base=img.dataset.ruleImage;
    img.src=base+'?retry='+Date.now();
  });
  function emphasizedExample([english,translation],focus){
    const index=english.indexOf(focus);
    const words=index<0?ruleLinkText(english):ruleLinkText(english.slice(0,index))+'<strong>'+ruleLinkText(focus)+'</strong>'+ruleLinkText(english.slice(index+focus.length));
    return '<span lang="en">'+words+'</span><small>'+esc(translation)+'</small>';
  }
  const isFixed=word=>window.KokoraFixedExpressions?.has(word.trim().toLowerCase());
  function fixedBadge(word){
    return isFixed(word)?'<span class="study-fixed-badge">Устойчивое выражение</span>':'';
  }
  function renderRuleTimeline(rows,examples){
    return '<div class="rule-timeline-pair">'+rows.map(({label,from,span,to},i)=>
      '<figure class="rule-timeline"><strong>'+esc(label)+'</strong><div class="rule-timeline-track"><span>'+esc(from)+
      '</span><span class="rule-timeline-span">'+esc(span)+'</span><span>'+esc(to)+'</span></div>'+
      (examples?.[i]?'<figcaption>'+exampleText(examples[i])+'</figcaption>':'')+'</figure>').join('')+'</div>';
  }
  function renderStudySketch(sketch){
    if(!sketch?.length)return '';
    return '<section class="lesson-sketch" aria-label="Схема правила"><h3>Коротко: как выбрать</h3><div class="lesson-sketch-grid">'+
      sketch.map(([pattern,when])=>'<div class="lesson-sketch-cell"><strong lang="en">'+esc(pattern)+'</strong><span>'+esc(when)+'</span></div>').join('')+'</div></section>';
  }
  function compactExamples(examples,markers){
    if(!examples?.length)return '';
    return '<ul class="rule-example-list visual-rule-examples" aria-label="Примеры">'+
      examples.map((pair,i)=>'<li>'+(markers?.[i]?'<b class="visual-rule-marker">'+esc(markers[i])+'</b>':'')+exampleText(pair)+'</li>').join('')+'</ul>';
  }
  function visibleRuleNotes(card){
    if(!card.visibleNotes?.length)return '';
    return '<div class="rule-mini-notes">'+card.visibleNotes.map(({title,text,examples,markers,fixedExpressions},i)=>{
      const figure=window.KokoraRuleNoteArt?.[card.id+':'+i];
      const shown=figure?examples?.map((pair,j)=>({pair,j})).filter(({pair})=>!figure.captions.some(([en])=>en===pair[0])):null;
      const body='<h4>'+esc(title)+'</h4><p>'+esc(figure?.description||text)+'</p>'+
        (fixedExpressions?.length?'<span class="study-fixed-badge">Устойчивые выражения</span>':'')+
        (shown?compactExamples(shown.map(x=>x.pair),shown.map(x=>markers?.[x.j])):compactExamples(examples,markers));
      return figure?'<div class="visual-rule-row">'+renderFigure(figure,true)+'<section class="visual-rule-copy">'+body+'</section></div>':
        '<section class="rule-mini-note">'+body+'</section>';
    }).join('')+'</div>';
  }
  function renderRuleSections(sections){
    return '<div class="rule-sections">'+sections.map(section=>{
      const content=(section.formula?'<div class="rule-formula">'+esc(section.formula)+'</div>':'')+
      (section.text?'<p>'+esc(section.text)+'</p>':'')+
      (section.timelines?.length?renderRuleTimeline(section.timelines,section.examples):section.examples?.length?'<ul class="rule-example-list" aria-label="Примеры">'+section.examples.map(pair=>'<li>'+exampleText(pair)+'</li>').join('')+'</ul>':'')+
      (section.vocabulary?.length?'<ul class="rule-example-list lesson-vocab-list" aria-label="Выражения">'+section.vocabulary.map(p=>'<li class="lesson-vocab-item"><div><strong lang="en">'+ruleLinkText(p.english)+'</strong>'+fixedBadge(p.english)+'<span class="lesson-vocab-translation">'+esc(p.russian)+'</span>'+(p.note?'<small>'+esc(p.note)+'</small>':'')+
        (section.vocabFigure?.captions.some(([en])=>normalize(en)===normalize(p.example))?'':'<div class="lesson-vocab-example">'+exampleText([p.example,p.exampleRu])+'</div>')+'</div></li>').join('')+'</ul>':'')+
      (section.chips?'<div class="rule-form-chips">'+section.chips.map(([subject,form])=>'<div><span>'+esc(subject)+'</span><strong>'+esc(form)+'</strong></div>').join('')+'</div>':'')+
      (section.pairs?'<div class="rule-pairs">'+section.pairs.map(pair=>'<div class="rule-pair"><div class="rule-pair-examples"><div><b>Состояние</b>'+emphasizedExample(pair.left,pair.focus[0])+'</div><div><b>Действие</b>'+emphasizedExample(pair.right,pair.focus[1])+'</div></div><p>'+esc(pair.note)+'</p></div>').join('')+'</div>':'')+
      '';
      const phraseLine=section.fixedExpressions?.length?'<p class="rule-fixed-line"><span class="study-fixed-badge">'+(section.fixedExpressions.length===1?'Устойчивое выражение':'Устойчивые выражения')+'</span><span lang="en">'+section.fixedExpressions.map(ruleLinkText).join(' · ')+'</span></p>':'';
      if(section.vocabFigure)return '<div class="visual-rule-row lesson-vocab-visual">'+renderFigure(section.vocabFigure,true)+
        '<section class="rule-section visual-rule-copy"><h4>'+esc(section.title)+'</h4>'+phraseLine+content+'</section></div>';
      return '<section class="rule-section"><h4>'+esc(section.title)+'</h4>'+phraseLine+
        (section.figure?'<div class="rule-illustrated-section">'+renderFigure(section.figure,true)+'<div>'+content+'</div></div>':content)+'</section>';
    }).join('')+'</div>';
  }
  function renderDeadline(quickRule){
    return '<div class="deadline-mini-pair">'+quickRule.map(({key,question,hint,example})=>'<figure class="deadline-mini deadline-mini-'+esc(key)+'">'+
      '<figcaption><strong lang="en">'+esc(key.toUpperCase())+'</strong> <b>'+esc(question)+'</b></figcaption>'+
      '<div class="deadline-mini-track" aria-hidden="true"><div class="deadline-mini-rail"></div><span>6:00</span></div>'+
      '<p class="deadline-mini-hint">'+esc(hint)+'</p><div class="deadline-mini-example">'+exampleText(example)+'</div></figure>').join('')+'</div>';
  }
  function renderVisualRule(card){
    const rows=card.visualRows.map(({figure,title,text,examples,timelines,markers,deadline})=>{
      const captionKeys=new Set((figure.captions||[]).map(([en])=>en));
      const keep=(examples||[]).map((pair,i)=>({pair,i})).filter(({pair})=>!captionKeys.has(pair[0]));
      const list=deadline?renderDeadline(deadline):timelines?renderRuleTimeline(timelines,examples):
        compactExamples(keep.map(x=>x.pair),keep.map(x=>markers?.[x.i]));
      return '<div class="visual-rule-row">'+renderFigure(figure,ruleImageCount>=2)+
        '<section class="visual-rule-copy"><h4>'+esc(title)+'</h4><p>'+esc(text)+'</p>'+list+'</section></div>';
    }).join('');
    return '<article class="rule-card visual-rule" data-rule="'+esc(card.id)+'"><h3>'+esc(card.title)+'</h3>'+
      '<div class="visual-rule-rows">'+rows+'</div>'+visibleRuleNotes(card)+'</article>';
  }
  function renderRule(card){
    if(card.visualRows?.length)return renderVisualRule(card);
    const mediaCount=card.figures.length;
    const layout=mediaCount>1?' rule-with-gallery':mediaCount?'':' no-rule-figures';
    const rail=mediaCount>=4?' rule-gallery-rail':'';
    const figures=mediaCount?`<div class="rule-figures${rail}"${rail?' tabindex="0" role="region" aria-label="Иллюстрации и примеры"':''}>${card.figures.map(renderFigure).join('')}</div>`:'';
    const split=mediaCount===1&&card.sections?.length>1;
    const intro=split?card.sections.slice(0,1):card.sections;
    const row=mediaCount===1?' lesson-pair':'';
    const introCopy=intro?renderRuleSections(intro):`<p>${esc(card.rule)}</p>`;
    return `<article class="rule-card${layout}" data-rule="${esc(card.id)}">
      <h3>${esc(card.title)}</h3>
      <div class="rule-card-body${row}">
        ${figures}
        ${rail?'<p class="gallery-rail-hint">Листай, чтобы увидеть все примеры</p>':''}
        <div class="rule-copy${intro?'':' plain-rule'}">${introCopy}${!split&&card.note?`<p class="rule-card-note">${esc(card.note)}</p>`:''}</div>
      </div>
      ${split?'<div class="rule-followups lesson-supplement">'+renderRuleSections(card.sections.slice(1))+(card.note?`<p class="rule-card-note">${esc(card.note)}</p>`:'')+'</div>':''}
      ${card.extraSections?'<div class="rule-followups">'+renderRuleSections(card.extraSections)+'</div>':''}
      ${visibleRuleNotes(card)}
    </article>`;
  }
  function detail(t) {
    page={kind:'rules',topic:t.id};
    session=null;selectedTopic=t.id;save();
    ruleImageCount=0;
    show(breadcrumb(t)+'<div class="practice-heading"><div><h2>Правила и примеры</h2><p class="muted">'+esc(t.title)+' · Карточки: '+t.cards.length+'</p></div>'+button('Начать практику','start:'+t.id,true)+'</div>'+renderStudySketch(t.studySketch)+(t.intro?'<div class="rule-intro">'+renderRuleSections(t.intro)+'</div>':'')+'<div class="rule-list">'+t.cards.map(renderRule).join('')+'</div>'+(t.lessonVocab?'<details class="rule-intro rule-more lesson-vocab-section"><summary>Выражения из блока</summary>'+renderRuleSections(t.lessonVocab)+'</details>':'')+'<div class="practice-actions">'+button('Перейти к практике','start:'+t.id,true)+'</div>');
    window.KokoraVocabQuick?.mountRuleLinks(app,t.title);
  }
  function practiceQueue(t,review=false,size=18,freshOnly=false){
    const all=views(t),now=Date.now(),step=learningStep();
    if(!review&&findTopic(t.id)){
      const focusReserve=t.id==='prepositions-time'?['during','while']:t.id==='prepositions-of-movement-new'?['through','figurative-through']:[];
      return scheduler.selectMixedPracticeBatch(all,state.results,state.reviewV1,{now,step,size:Math.min(size,t.practiceBatch||18),focusReserve,freshOnly});
    }
    return scheduler.select(all,state.reviewV1,now,review,{balanceModes:true,step});
  }
  function start(t, review, freshOnly=false) {
    navigateHash(t.id);
    selectNav(t.id);
    const queue=practiceQueue(t,review,18,freshOnly);
    if(!queue.length)return review?showReview(t.id,t.id!=='all'):showPracticeDone(t);
    session = { topic:t, queue, index:0, correct:0, answered:false, review:!!review };
    question();
  }
  function exerciseVocabularyTopic(s,q){
    return findTopic(s.topic.id)||topics.find(t=>t.exercises.includes(q.source));
  }
  function questionHints(q){
    const russian=(q.mode==='full'?q.source.full_word_hints:undefined)||q.source.word_hints||[];
    return q.mode==='full'?russian:[...russian,...(q.source.en_word_hints||[]).map(([en,word,ru,note])=>[en,word,ru,note,'en'])];
  }
  function promptWithHints(q,topic){
    if(q.mode==='full'||q.source.hints_on_prompt)return window.TrainingUI.hintWords(q.material,questionHints(q));
    // Link only complete phrases already printed in the English prompt, never fill a blank.
    return window.TrainingUI.hintWords(q.material,questionHints(q),part=>ruleLinkText(part,topic?.id));
  }
  function bindWordHints(q,s){
    const card=app.querySelector('#word-hint-card');
    const closeButton=card.querySelector('button');
    let openButton=null;
    const close=({returnFocus=false}={})=>{
      if(!openButton)return;
      openButton.setAttribute('aria-expanded','false');
      if(returnFocus)openButton.focus({preventScroll:true});
      openButton=null;card.hidden=true;
    };
    const click=e=>{
      if(e.composedPath().some(node=>node.matches?.('.vquick-sheet')))return;
      const target=e.target.closest('[data-word-hint]');
      if(target && app.contains(target) && target.closest('.question,.question-translation')){
        if(session!==s||s.answered)return;
        if(target===openButton){close();return;}
        close();
        const [word,english,russian=word,usage,,contextualForm]=questionHints(q)[Number(target.dataset.wordHint)];
        const form=irregularHint(english,q.mode==='full'?q.correctSentence:q.material);
        // Some older hints include the form label in their Russian gloss.
        const parts=form?String(russian).split(/;\s*/):[russian];
        const fromGloss=form?parts.filter(p=>/^прошедшая форма /i.test(p)):[];
        const gloss=form?(parts.filter(p=>!fromGloss.includes(p)&&!/^здесь /i.test(p)).join('; ')||word):russian;
        const visibleNote=[form?.formNote,usage,...(fromGloss.length?parts.filter(p=>/^здесь /i.test(p)):[])].filter(Boolean).join(' · ');
        const displayWord=contextualForm||form?.displayWord;
        card.querySelector('strong').textContent=displayWord||english;
        card.querySelector('span').textContent=gloss;
        const note=card.querySelector('.word-hint-note');
        note.textContent=visibleNote;note.hidden=!visibleNote;
        card.classList.toggle('has-usage-note',!!visibleNote);
        window.KokoraVocabQuick?.mountHint(card,{word:form?.word||english,translation:form?.baseTranslation||gloss,block:s.topic.title},displayWord);
        target.setAttribute('aria-expanded','true');
        openButton=target;card.hidden=false;s.wordHelp=true;
        window.PageState?.checkpoint();
      }else if(closeButton.contains(e.target)){
        close({returnFocus:document.activeElement===closeButton});
      }else if(!card.contains(e.target)){
        close();
      }
    };
    const key=e=>{
      if(e.key==='Escape' && openButton&&!document.querySelector('.vquick-sheet[open]')){
        e.preventDefault();
        close({returnFocus:card.contains(document.activeElement)});
      }
    };
    const keepCaret=e=>{
      if(document.activeElement?.matches('#answer-form input, #answer-form textarea')
        && (e.target.closest('[data-word-hint]')||closeButton.contains(e.target)||e.target.closest('.vquick-hint-actions')))e.preventDefault();
    };
    document.addEventListener('click',click);
    document.addEventListener('keydown',key);
    app.addEventListener('mousedown',keepCaret);
    return ()=>{
      close();
      document.removeEventListener('click',click);
      document.removeEventListener('keydown',key);
      app.removeEventListener('mousedown',keepCaret);
    };
  }
  function question() {
    page={kind:'question'};
    const s = session, q = s.queue[s.index], vocabTopic=exerciseVocabularyTopic(s,q); s.answered = false;delete s.response;s.wordHelp=false;
    const fields = q.fields || [q.mode==='full'?'Твой перевод':'Твой ответ'];
    const textInputs = fields.map((label,i)=>`<label class="answer-label" for="answer${i||''}">${esc(label)}</label>${q.mode==='full'?`<textarea id="answer${i||''}" rows="1" data-answer-part class="answer-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Напиши на английском…" required></textarea>`:`<input id="answer${i||''}" data-answer-part class="answer-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Напиши на английском…" required>`}`).join('');
    const hasHints=questionHints(q).some(([word])=>q.material.includes(word)||q.translation?.includes(word)||q.source.context?.includes(word));
    const hintLabel=hasHints?'<small class="practice-vocab-tip">Нажми на выделенные слова, чтобы увидеть перевод</small>':'';
    const hintArea=hasHints?'<div class="word-hint-slot"><div id="word-hint-card" class="word-hint-card" hidden><div aria-live="polite"><strong lang="en"></strong><span></span><small class="word-hint-note" hidden></small></div><button type="button" aria-label="Закрыть подсказку">×</button></div></div>':'';
    show(`${breadcrumb(s.topic)}<section class="exercise-panel"><div class="exercise-top"><span>${esc(s.topic.title)}</span><span>${s.index+1} / ${s.queue.length}</span></div><progress value="${s.index}" max="${s.queue.length}" aria-label="Прогресс тренировки"></progress><span class="practice-eyebrow">${esc(q.instruction)}</span>${hintLabel}${q.source.context?'<p class="question-translation">'+(hasHints?window.TrainingUI.hintWords(q.source.context,questionHints(q)):esc(q.source.context))+'</p>':''}<h2 class="question${q.mode==='full'&&hasHints?' question-with-hints':''}" lang="${q.mode==='full'?'ru':'en'}">${promptWithHints(q,vocabTopic)}</h2>${q.mode==='full'||q.source.hints_on_prompt?hintArea:''}${q.translation?'<p class="question-translation">'+(hasHints?window.TrainingUI.hintWords(q.translation,questionHints(q)):esc(q.translation))+'</p>':''}${q.mode!=='full'&&!q.source.hints_on_prompt?hintArea:''}<form id="answer-form">${q.options?.length ? `<div class="practice-options">${q.options.map(o=>`<button type="button" data-answer="${esc(o)}" lang="en">${esc(o)}</button>`).join('')}</div>` : textInputs}</form><div id="feedback" aria-live="polite"></div><div class="training-footer"><button type="button" class="exit-training" data-action="home">Закончить тренировку</button><div id="question-actions" class="practice-actions answer-controls">${button('Не знаю','skip')}${!q.options?.length?'<button type="button" class="primary" id="complete-answer" disabled>Готово</button>':''}</div></div></section>`);
    if(hasHints)hintDispose=bindWordHints(q,s);
    window.KokoraVocabQuick?.mountRuleLinks(app.querySelector('.question'),vocabTopic?.title||s.topic.title,exerciseLinkOptions);
    if(!q.options?.length)inputDispose=window.TrainingUI.bindReady(app.querySelectorAll('[data-answer-part]'),{button:app.querySelector('#complete-answer'),active:()=>session===s&&!s.answered,commit:values=>answer(q.fields?values:values[0])});
    app.querySelector('#answer')?.focus({preventScroll:true});
    if((window.matchMedia?.('(pointer: coarse)').matches||window.matchMedia?.('(max-width: 700px)').matches))window.requestAnimationFrame?.(()=>{
      if(!document.body.classList.contains('training-keyboard-scroll'))app.querySelector('.exercise-panel')?.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  function answer(value,skipped=false) {
    const s = session; if (!s || s.answered) return;
    const q = s.queue[s.index], ok = accepts(q, value);
    if(window.PageState)s.draft=window.TrainingUI.captureDraft(app);s.response={ok,value,skipped};
    inputDispose?.();inputDispose=null;
    s.answered = true; if(ok) s.correct++;
    window.legacyTrainer.recordGrammarActivity?.();
    const previous = state.results[q.id] || { attempts:0,correct:0 };
    state.results[q.id] = { ...previous,attempts:previous.attempts+1,correct:previous.correct+Number(ok),error:!ok,lastAnswer:Array.isArray(value)?value.join(' / '):value,updatedAt:new Date().toISOString() };
    state.reviewV1[q.id]=scheduler.record(state.reviewV1[q.id],{now:Date.now(),step:learningStep(),ok,hint:s.wordHelp});
    if(!ok && s.review && s.queue.length-s.index-1>=3){const offset=4+Math.floor(Math.random()*3);s.queue.splice(Math.min(s.queue.length,s.index+offset),0,q);}
    if(s.wordHelp)state.results[q.id].wordHelpAttempts=(previous.wordHelpAttempts||0)+1;
    save();
    if(!skipped)window.TrainingSound?.result(ok);
    presentAnswer(value,ok);window.PageState?.checkpoint();
  }
  function presentAnswer(value,ok){
    const s=session,q=s.queue[s.index];
    const skipped=s.response?.skipped===true;
    hintDispose?.();hintDispose=null;
    if(skipped){const form=app.querySelector('#answer-form');if(form)form.hidden=true;}
    app.querySelectorAll('#answer-form button, #answer-form input, #answer-form textarea, [data-action="skip"], [data-word-hint]').forEach(el=>{
      el.disabled=true;
      if(el.matches?.('input, textarea')&&!skipped)el.classList.add(ok?'correct':'wrong');
      if(el.dataset.answer!==undefined){
        el.classList.toggle('is-correct',!skipped&&q.answers.some(a=>normalize(a)===normalize(el.dataset.answer)));
        el.classList.toggle('is-wrong',!skipped&&!ok && el.dataset.answer===value);
      }
    });
    const actions=app.querySelector('#question-actions');if(actions)actions.hidden=true;
    const f = app.querySelector('#feedback');
    if (ok) {
      f.innerHTML='';window.TrainingUI.showCorrect(app);
      nextTimer = window.setTimeout(() => { if(session===s && s.answered) next(); }, 650);
    } else {
      const scene=q.source.feedback_image;
      const singleBlank=q.mode!=='full'&&!q.fields&&(q.material.match(/_{2,}/g)||[]).length===1&&q.answers?.[0];
      const material=q.correctSentence;
      const russian=q.source.russian;
      const translation=russian&&!(singleBlank&&q.translation)&&normalize(russian)!==normalize(q.translation)&&normalize(russian)!==normalize(q.material)?russian:'';
      f.innerHTML=window.TrainingUI.reviewCard({material,translation,explanation:skipped&&!q.source.explain_skip?'':(choiceExplanation(q.source,value) || explanation(q)),audio:false,actions:false,neutral:skipped,detailsHTML:scene?`<div class="review-scene">${sceneImage(scene)}</div>`:''});
      if(q.mode!=='forms'&&material){
        const sentence=f.querySelector('.correct-material'),vocabTopic=exerciseVocabularyTopic(s,q);
        sentence.innerHTML=ruleLinkText(material,vocabTopic?.id);
        window.KokoraVocabQuick?.mountRuleLinks(sentence,vocabTopic?.title||s.topic.title,exerciseLinkOptions);
      }
    }
    if(!ok){
      actions.innerHTML=window.TrainingUI.reviewActions({audio:false,nextId:'topic-review-next'});actions.hidden=false;
      const advance=app.querySelector('#topic-review-next');
      advance.onclick=next;advance.focus({preventScroll:true});
    }
    if(!ok)f.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  function next() {
    if (!session?.answered) return;
    cancelNext();
    if (++session.index < session.queue.length) return question();
    summary();
  }
  function showPracticeDone(t){
    page={kind:'practice-done',topic:t.id};session=null;
    const title='На сейчас заданий больше нет';
    const note='Ты уже видела все задания этого блока. Следующие повторы откроются после дальнейшей практики.';
    show(breadcrumb(t)+'<section class="exercise-panel result-summary">'+window.TrainingUI.celebration(false)+'<h2>'+title+'</h2><p>'+note+'</p><div class="practice-actions">'+button('Пора повторить','review-start:'+t.id,true)+button('К правилам','topic:'+t.id)+'</div></section>');
  }
  function summary(animate=true){
    page={kind:'result'};
    const s=session;
    const continuePractice=!s.review&&!!findTopic(s.topic.id)&&practiceQueue(s.topic,false,18,true).length>0;
    show(`${breadcrumb(s.topic)}<section class="exercise-panel result-summary">${window.TrainingUI.celebration(animate&&s.correct>0)}<h2>Практика завершена</h2><p class="result-score">${s.correct}<span> / ${s.queue.length}</span></p><p>верных ответов</p>${!s.review&&findTopic(s.topic.id)&&!continuePractice?'<p>Новые задания закончились. Можно повторить пройденное.</p>':''}<div class="practice-actions">${continuePractice?button('Продолжить практику','continue:'+s.topic.id,true):''}${button('Пора повторить','review-start:'+(s.topic===legacyPrepositions?(exerciseVocabularyTopic(s,s.queue.at(-1))?.id||defaultTopic.id):s.topic.id),!continuePractice)}${button('К блокам','home')}</div></section>`);
  }
  function navigateHash(id) {
    const hash = id==='all'?'':`#${id}`;
    if(location.hash!==hash) history.pushState(null,'',location.pathname+location.search+hash);
  }
  function navigate(id) { navigateHash(id); route(); }
  function route() {
    if(location.search==='?example=feedback'){
      const t=findTopic('comparison');
      const q=views(t).find(item=>item.id==='comparison-6');
      history.replaceState(null,'',location.pathname+'#'+t.id);
      session={topic:t,queue:[q],index:0,correct:0,answered:false};
      return question();
    }
    const id=location.hash.slice(1);
    if(id==='prepositions'){
      history.replaceState(null,'',location.pathname+location.search+'#'+defaultTopic.id);
      return detail(defaultTopic);
    }
    const t=topics.find(t=>t.id===id);
    session=null;
    if(t) return detail(t);
    if(id==='verbs') return verbOverview();
    if(id==='dictionary') {
      window.legacyTrainer.open('dictionary');
      selectNav(id); window.scrollTo({top:0,behavior:'instant'}); return;
    }
    home();
  }
  function onAction(e) {
    const b=e.target.closest('button, a[data-action]'); if(!b || b.disabled) return;
    if(b.tagName==='A'){if(!plainNavClick(e))return;e.preventDefault();}
    if(b.dataset.answer !== undefined) return answer(b.dataset.answer);
    const [action,id,lessonId]=(b.dataset.action || '').split(':'); const t=id==='prepositions'?defaultTopic:findTopic(id);
    if(action==='select'){selectedTopic=id;save();renderDashboard();document.querySelector('.home-main')?.scrollIntoView({behavior:'smooth',block:'start'});return;}
    if(action==='review-screen')return showReview(id);
    if(action==='review-start'){const topic=reviewTopic(id);if(topic)return start(topic,true);}
    if(action==='home') navigate('all');
    if(action==='verbs'||action==='dictionary') navigate(action);
    if(action==='topic' && t) {navigateHash(t.id);detail(t);}
    if(action==='lesson' && t) {detail(t,lessonId);app.querySelector(`#tab-${lessonId}`)?.focus({preventScroll:true});}
    if((action==='start'||action==='review'||action==='continue') && t) start(t,action==='review',action==='continue');
    if(action==='skip') answer('',true);
    if(action==='next') next();
  }
  app.addEventListener('click',onAction);
  document.getElementById('blocks')?.addEventListener('click',onAction);
  document.querySelectorAll('[data-home]').forEach(b=>b.onclick=e=>{if(plainNavClick(e)){e?.preventDefault();navigate('all');}});
  const reviewButton=document.getElementById('review-btn');
  if(reviewButton)reviewButton.onclick=()=>{const t=topics.find(t=>errors(t).length);if(t)start(t,true);else window.legacyTrainer.review();};
  app.addEventListener('submit',e=>{
    e.preventDefault();
  });
  window.addEventListener('popstate',route);
  window.addEventListener('hashchange',route);
  window.addEventListener('trainer-view',e=>{
    if(e.detail==='practice') return;
    cancelNext(); session=null;
    if(e.detail==='home'){navigateHash('all');return;}
    const dictionary=e.detail==='dictionary'||(['quiz','result','cards'].includes(e.detail)&&location.hash==='#dictionary');
    const id=dictionary?'dictionary':'verbs';
    navigateHash(id); selectNav(id);
  });
  window.englishPractice = { navigate, renderDashboard, refreshGlobalStats };
  function captureTopicPage(){
    const data={page};
    if(session){data.session={topic:session.topic.id,queue:session.queue.map(q=>q.id),review:!!session.review,index:session.index,correct:session.correct,answered:session.answered,response:session.response,wordHelp:session.wordHelp};if(page.kind==='question')data.draft=session.answered?session.draft:window.TrainingUI.captureDraft(app);}
    return data;
  }
  function restoreTopicPage(data){
    if(!data?.page)return false;
    if(data.page.kind==='verbs'){verbOverview();return true;}
    const id=data.session?.topic||data.page.topic;
    const t=id==='prepositions'?(data.session?legacyPrepositions:defaultTopic):reviewTopic(id);if(!t)return false;
    if(data.page.kind==='review'){showReview(id,!!data.page.localOnly);return true;}
    if(data.page.kind==='rules'){detail(t);return true;}
    if(data.page.kind==='practice-done'){showPracticeDone(t);return true;}
    if(data.page.kind==='empty'){showEmptyErrors(t);return true;}
    const saved=data.session,bank=new Map(views(t).map(q=>[q.id,q]));
    if(!saved||!Array.isArray(saved.queue)||!saved.queue.length||saved.queue.length>1000||!Number.isInteger(saved.index)||saved.index<0||saved.index>saved.queue.length||saved.queue.some(id=>!bank.has(id)))return false;
    session={topic:t,queue:saved.queue.map(id=>bank.get(id)),review:!!saved.review,index:saved.index,correct:Number(saved.correct)||0,answered:!!saved.answered,response:saved.response};
    if(data.page.kind==='result'){summary(false);return true;}
    if(data.page.kind!=='question'||!session.queue[session.index])return false;
    const response=saved.response;question();session.wordHelp=!!saved.wordHelp;window.TrainingUI.restoreDraft(app,data.draft);
    if(saved.answered){inputDispose?.();inputDispose=null;session.answered=true;session.response=response;session.draft=data.draft;presentAnswer(response?.value,response?.ok===true);}
    return true;
  }
  window.PageState?.register('topics',{capture:captureTopicPage,restore:restoreTopicPage});
  if(window.PageState)window.PageState.start(route);else route();
})();
