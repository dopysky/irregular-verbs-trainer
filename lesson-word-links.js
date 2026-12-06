/* Lexemes intentionally chosen from the displayed grammar rules, not inferred from arbitrary text. */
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
      ['until the end comes out','пока конец не покажется | пока кончик не выйдет наружу'],
      ['until you get here','пока ты не придёшь | пока ты не придешь | пока вы не придёте'],
      ['until the sauce thickens','пока соус не загустеет'],
      ['come out','выйти наружу | показаться | выходить наружу','comes out|came out'],
      ['by six','к шести | не позднее шести'],
      ['by noon','к полудню | не позднее полудня'],
      ['by then','к тому времени | к тому моменту'],
      ['by the time','к тому моменту, когда | к тому времени, как'],
      ['before long','вскоре | скоро','',true],
      ['after all','всё-таки | всё же | в конце концов','',true],
      ['from start to finish','от начала до конца | с начала до конца','',true],
      ['arrival','прибытие'], ['reception','стойка регистрации | ресепшен'],
      ['stir','помешивать | мешать','stirring'], ['thicken','густеть | загустевать','thickens'],
      ['take notes','делать заметки | записывать','took notes']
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
  const idByName=new Map(),entries=[];
  const topics={};
  for(const [topic,rows] of Object.entries(definitions)){
    const parts=[];
    for(const [word,senses,variants='',fixed=false,variantsOnly=false] of rows){
      const [translation,...meaningAliases]=senses.split(' | ');
      const ruleKey=word+'\n'+translation;
      if(!idByName.has(ruleKey)){
        idByName.set(ruleKey,entries.length);
        entries.push({word,translation,meaningAliases,fixed,topicIds:[],forms:[]});
      }
      const id=idByName.get(ruleKey);
      entries[id].topicIds.push(topic);
      const forms=variants.split('|').filter(Boolean);
      entries[id].forms.push(...forms.filter(form=>!entries[id].forms.includes(form)));
      for(const form of new Set([...(variantsOnly?[]:[word]),...forms]))parts.push([form,id]);
    }
    topics[topic]=parts.sort((a,b)=>b[0].length-a[0].length);
  }
  window.KokoraLessonWordLinks={topics,entries};
})();
