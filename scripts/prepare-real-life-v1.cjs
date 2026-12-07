const fs=require('node:fs');
const pack=JSON.parse(fs.readFileSync('K:/Learning site/study_blocks/real-life-practice-v1/existing-blocks-v1.json','utf8'));
const rules={ti01:'THERE-R01',ti02:'THERE-R01',ti03:'THERE-R01',ti04:'THERE-R01',ti05:'THERE-R03',ti06:'THERE-R04',ti07:'THERE-R03',ti08:'THERE-R05',ti09:'THERE-R05',ti10:'THERE-R01',ti11:'THERE-R01',ti12:'THERE-R02',pl01:'P02',pl02:'P07',tm01:'P12',tm02:'P11',tm03:'P16',mv01:'PM-R06',mv02:'PM-R05',lk01:'LWL-R02',lk02:'LWL-R01',lk03:'LWL-R02',ct01:'PCN-R01',ct02:'PCN-R02',ct03:'PCN-R01',fu01:'FW-R02',fu02:'FW-R03',co01:'C02',co02:'C02',co03:'C04'};
const hints={ti01:[['полке','shelf','полка'],['растения','plant','растение']],ti02:[['окно','window','окно']],ti03:[['снега','snow','снег']],ti05:[['отелем','hotel','отель']],ti06:[['растений','plant','растение']],ti10:[['прокат велосипедов','bike rental shop','прокат велосипедов']],ti12:[['пляж','beach','пляж']],pl01:[['горшок','pot','горшок'],['полке','shelf','полка']],pl02:[['Куртка','jacket','куртка'],['дверью','door','дверь']],tm01:[['Занятие по танцам','dance class','занятие по танцам']],mv01:[['Солнечный свет','sunlight','солнечный свет']],mv02:[['Черепаха','turtle','черепаха'],['залив','bay','залив']],lk01:[['морских черепах','sea turtles','морские черепахи'],['когда-нибудь','one day','когда-нибудь']],ct01:[['инструмент с ИИ','AI tool','инструмент с ИИ'],['прямо сейчас','right now','прямо сейчас']],ct02:[['вчера вечером','last night','вчера вечером']],fu01:[['на выходных','this weekend','на выходных']],co01:[['той','that one','та комната']],co02:[['билеты','tickets','билеты']],co03:[['год назад','a year ago','год назад']],tm03:[['прогуляться','take a walk','прогуляться'],['трудного разговора','a difficult conversation','трудный разговор']]};
const rows=pack.exercises.map(q=>{
  const suffix=q.id.slice(-4),mode=q.mode==='input'?'gap':q.mode;
  if(suffix==='ct01')q.answers=[...q.answers,'’m trying',"'m trying"];
  let prompt=q.prompt;
  if(mode==='full')prompt=prompt.replace(/\.\s*Слова:.*$/,'').replace(/(Начни с I like);.*$/,'$1').replace(/\.$/,'');
  let context='',translation=q.translation||'';
  if(q.prompt.includes('___')&&translation.includes('. ')){const split=translation.indexOf('. ');context=translation.slice(0,split);translation=translation.slice(split+2);}
  const answer=q.answers[0],sentence=q.prompt.includes('___')?q.prompt.replace('___',answer).replace(/\s*\([^)]*\)\s*$/,''):answer;
  const availableText=mode==='full'?prompt:(context+' '+translation+' '+q.prompt);
  const word_hints=(hints[suffix]||[]).filter(([token])=>availableText.includes(token));
  const en_word_hints=mode==='full'?[]:(q.hints||[]).flatMap(h=>{
    if(q.answers.some(a=>a.toLowerCase()===h.en.toLowerCase()))return [];
    const text=q.prompt,at=text.toLowerCase().indexOf(h.en.toLowerCase());if(at<0||/[\p{L}\p{N}]/u.test(text[at-1]||''))return [];
    let end=at+h.en.length;if(text[end]?.toLowerCase()==='s'&&!/[\p{L}\p{N}]/u.test(text[end+1]||''))end++;
    if(/[\p{L}\p{N}]/u.test(text[end]||''))return [];
    return [[text.slice(at,end),h.en,h.ru]];
  });
  return {topic:q.topic_id,exercise:{id:q.id,mode,instruction:mode==='full'?'Переведи на английский':mode==='choice'?'Выбери ответ':'Заполни пропуск',material:prompt,russian:mode==='full'?prompt:translation,translation,...(context?{context}:{}),answer,answers:q.answers,accepted_alternatives:q.answers.slice(1),correct_sentence:sentence,rule_id:rules[suffix],feedback_explanation:q.feedback,word_hints,en_word_hints,...(mode==='full'?{full_translation_prompt:prompt,full_translation_answer:answer,full_translation_accepted_answers:q.answers.slice(1)}:{}),...(q.options?{options:q.options,choice_feedback:Object.fromEntries(q.options.filter(x=>!q.answers.includes(x)).map(x=>[x,q.feedback]))}:{})}};
});
if(rows.length!==30||rows.some(x=>!x.exercise.rule_id))throw Error('Неполный набор или правило');
fs.writeFileSync('real-life-practice-v1.js',`/* Согласованные 30 заданий: study_blocks/real-life-practice-v1. */\n(() => {\n  const rows=${JSON.stringify(rows,null,2)};\n  for(const row of rows){const topic=window.TRAINING_TOPICS.find(t=>t.id===row.topic);if(!topic)throw Error('Нет темы '+row.topic);topic.exercises.push(row.exercise);}\n})();\n`);
