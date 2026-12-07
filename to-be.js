/* Согласованный блок: материалы study_blocks/to-be, 07.12.2026. */
(() => {
  const cards=[
    ['TB-R01','Кто или какой','Глагол be связывает того, о ком говорим, с описанием. I am; he, she, it is; you, we, they are.', 'I’m ready','Я готова','Fluffy готов выйти с рюкзаком'],
    ['TB-R02','Где кто находится','Чтобы сказать, где находится человек или предмет, используем am, is или are. В I’m at home форму am нельзя пропустить. Если сообщаем, что что-то есть в месте, используем there is / there are.', 'The plants are by the window','Растения стоят у окна','Растения на подставке у окна'],
    ['TB-R03','Как сказать «не»','Ставим not после am, is или are: I’m not, she isn’t, we aren’t. Полные формы am not, is not и are not тоже подходят.', 'I’m not ready to talk yet','Я пока не готова говорить','Fluffy просит паузу в разговоре'],
    ['TB-R04','Вопросы и короткие ответы','В вопросе ставим am, is или are перед тем, о ком спрашиваем. Если есть where, оно идёт первым. В коротком утвердительном ответе используем полную форму: Yes, I am.', 'Where is the hotel?','Где отель?','Fluffy с чемоданом ищет отель'],
    ['TB-R05','Состояние и действие','С am, is или are описываем, кто, какой или где. С work и dance говорим о действии или привычке. Не ставим am перед обычной формой действия.', 'I’m at home / I work at home','Я дома / Я работаю дома','Fluffy отдыхает и работает дома']
  ].map(([id,title,rule,en,ru,alt],i)=>({id,title,rule,figures:[{src:`assets/grammar/to-be/0${i+1}.webp`,alt,captions:[[en,ru]]}],examples:[]}));
  cards[0].examples=[['These plants are small','Эти растения маленькие']];
  cards[2].examples=[['We aren’t late','Мы не опаздываем']];
  cards[3].examples=[['Are you ready? — Yes, I am','Ты готова? — Да']];
  cards[4].examples=[['I’m at home on Fridays','По пятницам я дома'],['I work at home on Fridays','По пятницам я работаю дома']];
  for(const card of cards)card.sections=[{title:'Когда используем',text:card.rule,examples:card.examples}];
  const rows=[
    ['TB-01','gap','I ___ at home now','Я сейчас дома',['am'],'I am at home now','С I используем am',0],
    ['TB-02','gap','They ___ near the beach','Они рядом с пляжем',['are'],'They are near the beach','С they используем are',0],
    ['TB-03','gap','My bag ___ on the chair','Моя сумка на стуле',['is'],'My bag is on the chair','Одна сумка: используем is',0],
    ['TB-04','gap','This hotel ___ quiet','В этом отеле тихо',['is'],'This hotel is quiet','Один отель: используем is',0],
    ['TB-05','full','Я пока не готова говорить','',['I’m not ready to talk yet','I am not ready to talk yet'],'I’m not ready to talk yet','Отрицание: I am not или I’m not',2],
    ['TB-06','gap','We ___ late','Мы не опаздываем',['aren’t','are not'],'We aren’t late','С we используем are not или aren’t',2],
    ['TB-07','gap','___ you free tonight?','Ты свободна сегодня вечером?',['are'],'Are you free tonight?','В вопросе are стоит перед you',3],
    ['TB-08','gap','Where ___ your phone?','Где твой телефон?',['is'],'Where is your phone?','После where используем is для одного телефона',3],
    ['TB-09','gap','Are you ready? — Yes, I ___','Ты готова? — Да',['am'],'Are you ready? — Yes, I am','В коротком утвердительном ответе используем полную форму am',3],
    ['TB-10','full','У нас всё в порядке','',['We are fine','We’re fine','We are okay','We’re okay','We are OK','We’re OK'],'We are fine','С we используем are; fine, okay и OK подходят',0],
    ['TB-11','choice','I ___ at home on Fridays','По пятницам я дома',['am'],'I am at home on Fridays','Сообщаем, где находимся: используем am',4,['am','do','have']],
    ['TB-12','choice','I ___ on Fridays','По пятницам я танцую',['dance'],'I dance on Fridays','Dance уже обозначает действие: am перед ним не нужно',4,['dance','am dance']]
  ];
  const exercises=rows.map(([id,mode,material,translation,answers,correct,feedback,card,options])=>({id,mode,instruction:mode==='full'?'Переведи на английский':mode==='choice'?'Выбери ответ':'Заполни пропуск',material,russian:mode==='full'?material:translation,translation,answer:answers[0],answers,accepted_alternatives:answers.slice(1),correct_sentence:correct,rule_id:cards[card].id,feedback_explanation:feedback,...(mode==='full'?{full_translation_prompt:material,full_translation_answer:answers[0],full_translation_accepted_answers:answers.slice(1)}:{}),...(options?{options,choice_feedback:Object.fromEntries(options.filter(x=>!answers.includes(x)).map(x=>[x,feedback]))}:{})}));
  exercises.find(q=>q.id==='TB-10').instruction='Переведи на английский, начни с We';
  for(const [id,hints] of Object.entries({'TB-02':[['пляжем','beach','пляж']], 'TB-04':[['отеле','hotel','отель']], 'TB-05':[['пока','yet','пока']], 'TB-07':[['сегодня вечером','tonight','сегодня вечером']], 'TB-08':[['телефон','phone','телефон']]}))exercises.find(q=>q.id===id).word_hints=hints;
  window.TRAINING_TOPICS.push({id:'to-be',title:'Глагол to be',description:'Кто, какой и где: am, is и are',words:['am','is','are'],cards,exercises});
})();
