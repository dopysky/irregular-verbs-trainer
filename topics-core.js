/* Проверка только явно заданных ответов. Без приблизительного совпадения,
   которое могло бы принять ошибочную грамматику. */
(function(root) {
  'use strict';
  function normalize(value) {
    return String(value ?? '').normalize('NFKC').toLowerCase()
      .replace(/ё/g, 'е').replace(/[’‘`]/g, "'").trim().replace(/[.!?]+$/g, '').trim().replace(/\s+/g, ' ');
  }
  function accepts(question, value) {
    if (question.fields) {
      if (!Array.isArray(value) || value.length !== question.fields.length) return false;
      return question.answers.some(answer => {
        const parts = answer.split('/').map(normalize);
        return parts.length === value.length && parts.every((part, i) => part === normalize(value[i]));
      });
    }
    if (Array.isArray(value)) return false;
    return question.answers.some(answer => normalize(answer) === normalize(value));
  }
  function display(value){return typeof value==='string'?value.replace(/(^|[^.])\.(?=\s*$)/,'$1'):value;}
  function task(question,mode=question.mode){
    const full=mode==='full';
    const answers=full?[question.full_translation_answer||question.answer,...(question.full_translation_accepted_answers||question.accepted_alternatives||[])]:question.answers;
    let translation=full?'':question.translation;
    if(mode==='forms'&&translation){const parts=question.material.split('→');translation=translation.split('→').map((part,i)=>parts[i]?.includes('___')?'…':part.trim()).join(' → ');}
    return {source:question,id:question.id+(mode!==question.mode?'::'+mode:''),mode,
      instruction:full?(question.full_translation_instruction||question.instruction):question.instruction,
      material:display(full?(question.full_translation_prompt||question.russian):question.material),
      translation:display(translation),answers,fields:full?undefined:question.fields,
      options:mode==='choice'?question.options?.map(display):undefined,
      correctSentence:display(full?(question.full_translation_answer||question.correct_display||question.correct_sentence)
        :(question.correct_display||question.correct_sentence))};
  }
  function explanation(view){
    const q=view.source;
    return (view.mode==='full' && q.full_feedback_explanation) || q.feedback_explanation;
  }
  function choiceExplanation(question,value){const feedback=question.choice_feedback||{};return feedback[value]||Object.entries(feedback).find(([answer])=>normalize(answer)===normalize(value))?.[1];}
  // The exercise shows the contextual form; the dictionary uses the lemma.
  // Never look in the solved sentence for words hidden by a gap.
  function makeIrregularHints(verbs){
    const bases=new Map(),index=new Map();
    for(const verb of verbs||[]){
      const lemma=normalize(verb.inf),past=normalize(verb.past).split('/'),part=normalize(verb.part).split('/');
      bases.set(lemma,verb);
      for(const token of new Set([...past,...part])){
        if(!token||token===lemma)continue;
        const type=past.includes(token)&&part.includes(token)?'form':past.includes(token)?'past':'part';
        const rows=index.get(token)||[];
        rows.push({lemma,verb,type});index.set(token,rows);
      }
    }
    const letters=/[a-z'-]+|_{2,}|[.!?,;:]/g, tokens=s=>normalize(s).match(letters)||[];
    return (input,context='',printed=false)=>{
      const value=normalize(input);
      if(!/^[a-z][a-z' -]*$/.test(value))return null;
      const [head,...rest]=value.split(' '),tail=rest.length?' '+rest.join(' '):'';
      const text=tokens(context);
      const find=(token,record)=>({token,...record});
      let hit=null;
      if(bases.has(head)){
        if(printed){
          // Already vetted dictionary aliases may vary their objects (e.g. got back to me).
          if(text.length)hit=(index.get(text[0])||[]).filter(row=>row.lemma===head).map(row=>find(text[0],row))[0];
        }else{
          for(let i=0;i<text.length;i++){
            const item=(index.get(text[i])||[]).find(row=>row.lemma===head);
            if(item&&rest.every((word,j)=>text[i+j+1]===word)){hit=find(text[i],item);break;}
          }
        }
      }else if(!printed){
        const matches=index.get(head)||[];
        if(matches.length===1)hit=find(head,matches[0]);
      }
      if(!hit)return null;
      const word=hit.lemma+tail,displayWord=printed?normalize(context):hit.token+tail;
      const formNote=(hit.type==='past'?'Прошедшая форма ':hit.type==='part'?'Третья форма ':'Неправильная форма глагола ')+hit.lemma;
      return {word,displayWord,formNote,baseTranslation:word==='be born'?'родиться':rest.length?'':(hit.verb.catalogTranslation||hit.verb.ru)};
    };
  }
  const api = { normalize, accepts, task, explanation, choiceExplanation, makeIrregularHints };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TrainingAnswers = api;
})(typeof window !== 'undefined' ? window : globalThis);
