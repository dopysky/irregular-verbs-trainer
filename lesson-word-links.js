/* Curated vocabulary from rules and exercises, linked only when it is already visible. */
(() => {
  const definitions = {
    'prepositions-place': [
      ['in trouble','в беде | в неприятной ситуации','',true],
      ['at work','на работе','',true],
      ['on the phone','говорить по телефону | разговаривать по телефону','be on the phone',true],
      ['entrance','вход'],
      ['surface','поверхность'],
      ['hurdle','барьер | препятствие'],
      ['scarf','шарф']
    ],
    'prepositions-time': [
      ['at night','ночью','',true],
      ['in no time','очень скоро | в мгновение ока | в два счёта','',true],
      ['on time','вовремя | точно в срок | по расписанию','',true],
      ['in time','успеть вовремя | успеть | вовремя, пока не поздно','',true],
      ['at the same time','одновременно | в одно и то же время','',true],
      ['at the moment','сейчас | в данный момент','',true],
      ['at first','поначалу | сначала','',true],
      ['at last','наконец-то | наконец','',true],
      ['on schedule','по графику | по плану','',true],
      ['at short notice','без предупреждения заранее | по просьбе в последний момент | с коротким сроком предупреждения','at such short notice',true],
      ['from time to time','время от времени | иногда','',true],
      ['since then','с тех пор','',true],
      ['until six','до шести'],
      ['until noon','до полудня'],
      ['until then','до тех пор | до того момента | до этого времени'],
      ['until the end comes out','пока кончик не выйдет наружу'],
      ['until you can see it','пока не увидишь его | пока не станет видно'],
      ['until you get here','пока ты не придёшь | пока ты не придешь | пока вы не придёте'],
      ['until the sauce thickens','пока соус не загустеет'],
      ['come out','выйти наружу | показаться | выходить наружу','comes out|came out'],
      ['by six','к шести | не позднее шести'],
      ['by noon','к полудню | не позднее полудня'],
      ['by then','к тому времени | к тому моменту'],
      ['by the time','к тому моменту, когда | к тому времени, как'],
      ['from start to finish','от начала до конца | с начала до конца','',true],
      ['arrival','прибытие'], ['reception','стойка регистрации | ресепшен'],
      ['stir','помешивать | мешать','stirring'], ['thicken','густеть | загустевать','thickens'],
      ['take notes','делать заметки | записывать','took notes'],
      ['stay put','оставаться на месте','',true],
      ['get back','вернуться','gets back|got back'],
      ['get back to someone','ответить кому-то | связаться с кем-то','get back to me|get back to you|get back to us'],
      ['be due','ожидаться по расписанию | быть назначенным на определённое время','is due|are due|was due'],
      ['be born','родиться','was born|were born'],
      ['delivery','доставка'],
      ['buzz','вибрировать | завибрировать','buzzed'],
      ['interview','собеседование'],
      ['courier','курьер'],
      ['go black','погаснуть | стать чёрным','went black'],
      ['update','обновление'],
      ['on hold','на линии в ожидании ответа','',true],
      ['speech','выступление | речь'],
      ['board the plane','садиться в самолёт | начать посадку в самолёт','boarding the plane'],
      ['turn off','выключать | выключить','turned off'],
      ['upload','загрузить в интернет | загрузка файла'],
      ['tab','вкладка'],
      ['make sure','проследить | убедиться','making sure',true],
      ['charged','заряжен | заряженный'],
      ['bike lane','велодорожка','bike lanes'],
      ['get there','добраться | приехать туда','got there'],
      ['prototype','прототип'],
      ['van','фургон'],
      ['recognise','узнавать | узнать','recognize'],
      ['kettle','чайник'],
      ['be valid','действовать | быть действительным','is valid'],
      ['paperwork','документы | бумаги'],
      ['public holiday','официальный праздничный день','public holidays'],
      ['say goodbye','попрощаться | сказать «до свидания»','said goodbye']
    ],
    comparison: [
      ['as soon as possible','как можно скорее | как можно быстрее','',true],
      ['let someone know','дать знать | сообщить','let me know|let us know',true],
      ['as good as done','практически готово | почти закончено','',true],
      ['crowded','людный | переполненный'],
      ['climb','подъём | восхождение'],
      ['repair','ремонт','repairs']
    ],
    'like-would-like': [
      ['feel like doing something','хотеться что-то сделать | хотеться сделать что-то','feel like',true],
      ['go for a walk','пойти прогуляться | пойти на прогулку','going for a walk',true],
      ['if you like','если хочешь | если хотите','',true],
      ['lend someone a hand','помочь | помочь кому-то','lend me a hand|lend you a hand|lend them a hand',true],
      ['address','адрес'],
      ['print a copy','распечатать копию']
    ],
    'present-continuous-now': [
      ['at the moment','сейчас | в данный момент','',true],
      ['back up','делать резервную копию | создавать резервную копию','backing up|backed up'],
      ['go out','погаснуть | отключиться','went out|goes out'],
      ['set up','подготовить | расставить','setting up'],
      ['microphone','микрофон'],
      ['repair','чинить | ремонтировать','repaired'],
      ['quiet','тихий | спокойный']
    ],
    'future-will-going-to': [
      ['come off','сниматься | отрываться'],
      ["won't budge",'не сдвигается с места | не идёт на уступки | не меняет своего решения',"won’t budge",true],
      ['reconsider','пересмотреть решение | передумать'],
      ['lid','крышка'],
      ['bend','сгибаться | прогибаться','bending'],
      ['affordable','доступный по цене | недорогой']
    ],
    'there-is-there-are': [
      ['there is no point in','нет смысла | нет смысла в том, чтобы','',true],
      ['there is no need to','нет необходимости | не нужно','',true],
      ['argue','спорить','arguing'],
      ['hurry','спешить | торопиться'],
      ['room','место | свободное место','room for',false,true],
      ['shelf','полка']
    ],
    'prepositions-of-movement-new': [
      ['fall into the wrong hands','попасть не в те руки','fell into the wrong hands',true],
      ['get into trouble','попасть в неприятности | попасть в беду','got into trouble',true],
      ['get out of trouble','выбраться из неприятностей | выпутаться из неприятностей','got out of trouble',true],
      ['come across','случайно наткнуться | случайно наткнуться на','came across',true],
      ['go through a lot','многое пережить | через многое пройти','went through a lot',true],
      ['go through a difficult period','переживать непростой период | переживать трудный период','going through a tough time',true],
      ['get through a difficult period','пережить непростой период | справиться с трудным периодом','get through|got through',true],
      ['walk someone through a process','пошагово объяснить кому-то процесс | объяснить шаг за шагом','walk someone through|walk me through|walked me through',true],
      ['drawer','выдвижной ящик | ящик'],
      ['bridge','мост'], ['fence','забор | ограда'], ['tunnel','туннель | тоннель'],
      ['form','бланк | форма для заполнения'],
      ['setup','настройка | процесс настройки']
    ]
  };
  // The curated expression list already carries its own spelling, forms and translation.
  const movement=definitions['prepositions-of-movement-new'];
  for(const phrase of window.KOKORA_MOVEMENT_PHRASES||[]){
    if(!movement.some(row=>row[0]===phrase.english))movement.push([phrase.english,phrase.russian,phrase.aliases.join('|'),true]);
  }
  // These are useful vocabulary, not rules that have to be memorized.
  const independent=[
    ['before long','вскоре | скоро','',true],
    ['after all','всё-таки | всё же | в конце концов','',true]
  ];
  // Each ranked group contains equivalent names a learner might give a folder.
  const categoryProfiles={
    connective:[['Связки в речи','Служебные слова и связки','Связки'],['Готовые фразы','Разговорные выражения']],
    time:[['Время и частота','Время и даты','Время']],
    conversation:[['Общение и отношения','Общение','Разговорные выражения'],['Готовые фразы']],
    phrases:[['Готовые фразы','Разговорные выражения']],
    actions:[['Действия','Общие действия']],
    food:[['Еда и готовка','Кулинария']],
    place:[['Место и направление','Предлоги и расположение','Предлоги']],
    transport:[['Движение и транспорт','Транспорт','Поездки','Путешествия']],
    traffic:[['Готовые фразы','Переносные выражения','Выражения движения'],['Движение и транспорт','Движение']],
    feelings:[['Чувства и эмоции','Восприятие и чувства'],['Готовые фразы']],
    events:[['События и обстоятельства'],['Готовые фразы']],
    work:[['Работа и профессии','Работа']],
    technology:[['Техника и интернет','Техника и технологии','Технологии','Техника']],
    things:[['Вещи и предметы','Дом и бытовые дела','Дом и быт']],
    clothes:[['Одежда и аксессуары','Одежда']],
    money:[['Деньги и покупки','Финансы']],
    description:[['Свойства и описание','Количество и сравнение','Описание']],
    discussion:[['Мысли и решения'],['Общение и отношения','Общение']],
    learning:[['Учёба и язык','Учёба']]
  };
  // Topic origins say where a word occurs, never where it belongs in a dictionary.
  const themed={
    connective:['after all','in fact'],
    time:['at night','in no time','on time','in time','at the same time','at the moment','at first','at last','on schedule','at short notice','from time to time','since then','until six','until noon','until then','until the end comes out','until you can see it','until you get here','by six','by noon','by then','by the time','from start to finish','be due','public holiday','as soon as possible','before long'],
    conversation:['on the phone','let someone know','lend someone a hand','if you like','on hold','say goodbye','voice message','get through to','keep in touch','check with someone','watch out','get back to someone'],
    phrases:['as good as done','there is no point in','there is no need to','take your time','call it a day','get something out of the way','not a soul'],
    actions:['repair','come off','bend','make sure','recognise','go for a walk','hurry','take a break','start over','put something off','break out of a routine','keep an eye on','stay put','get back','deal with','stand out','sort out'],
    food:['stir','thicken','until the sauce thickens','kettle'],
    clothes:['scarf'],
    things:['lid','surface','shelf','drawer'],
    place:['entrance','room','fence','address'],
    transport:['arrival','delivery','board the plane','bike lane','van','courier','bridge','tunnel','reception'],
    traffic:['come out','get there','hurdle','climb','go over something','turn into something','go down','go up'],
    feelings:['feel like doing something','go through a lot','go through a difficult period','get through a difficult period'],
    events:['be born','get into trouble','get out of trouble','in trouble','fall into the wrong hands','run into a problem','come across','come across something','spread through','a way out'],
    work:['at work','interview','prototype','be valid','paperwork','print a copy','set up','form','walk someone through a process','walk someone through','read through'],
    technology:['back up','microphone','setup','buzz','go black','go out','update','turn off','upload','tab','charged','battery use'],
    money:['affordable','stick to a budget'],
    description:['crowded','quiet'],
    discussion:['argue','reconsider',"won't budge",'speech'],
    learning:['take notes','move on to the next question','book club']
  };
  const byWord=new Map(Object.entries(themed).flatMap(([group,words])=>words.map(word=>[word,group])));
  for(const [topic,rows] of Object.entries(window.KokoraPracticeWordLinks||{})){
    if(!definitions[topic])continue;
    for(const row of rows)if(!definitions[topic].some(existing=>existing[0]===row[0]))definitions[topic].push(row);
  }
  const idByName=new Map(),entries=[];
  const topics={};
  for(const [topic,rows] of [...Object.entries(definitions),[null,independent]]){
    const parts=[];
    for(const [word,senses,variants='',fixed=false,variantsOnly=false] of rows){
      const [translation,...meaningAliases]=senses.split(' | ');
      const ruleKey=word+'\n'+translation;
      if(!idByName.has(ruleKey)){
        idByName.set(ruleKey,entries.length);
        entries.push({word,translation,meaningAliases,fixed,topicIds:[],forms:[],categoryGroups:categoryProfiles[byWord.get(word)]||[]});
      }
      const id=idByName.get(ruleKey);
      if(topic)entries[id].topicIds.push(topic);
      const forms=variants.split('|').filter(Boolean);
      entries[id].forms.push(...forms.filter(form=>!entries[id].forms.includes(form)));
      for(const form of new Set([...(variantsOnly?[]:[word]),...forms]))parts.push([form,id]);
    }
    if(topic)topics[topic]=parts.sort((a,b)=>b[0].length-a[0].length);
  }
  window.KokoraLessonWordLinks={topics,entries};
})();
