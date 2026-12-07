(() => {
  const base = 'assets/grammar/prepositions-of-movement-new/';
  const data = [
    ['Внутрь и наружу: into / out of', 'Предлог связывает движение с местом: показывает, куда или откуда направлено действие. Into означает движение снаружи внутрь, out of — изнутри наружу.', 'In обычно описывает положение внутри: The kitten is in the room — Котёнок находится в комнате. Into показывает пересечение границы.', 'Котёнок входит в комнату', 'The kitten walks into the room', 'Котёнок входит в комнату', 'The kitten walks out of the room — Котёнок выходит из комнаты'],
    ['К цели и от неё: to / from / towards', 'To указывает пункт назначения, from — исходную точку. Towards (toward — вариант написания) показывает направление; мы не утверждаем, что человек дошёл. To само по себе тоже не гарантирует прибытия.', 'She walks to the café — Она идёт к кафе. She walks from the café — Она идёт от кафе. Обычно говорят go home без to: I go home — Я иду домой.', 'Девушка идёт в сторону кафе', 'She walks towards the café', 'Она идёт в сторону кафе', ''],
    ['Вверх и вниз: up / down', 'Up обозначает движение вверх по поверхности или пути, down — вниз по нему.', '', 'Мужчина поднимается по лестнице', 'He walks up the stairs', 'Он поднимается по лестнице', 'He walks down the stairs — Он спускается по лестнице'],
    ['На поверхность и с неё: onto / off', 'Onto показывает движение на поверхность, off — движение с поверхности. On обычно описывает положение на ней.', 'The kitten is on the sofa — Котёнок находится на диване.', 'Котёнок запрыгивает на диван', 'The kitten jumps onto the sofa', 'Котёнок запрыгивает на диван', 'The kitten jumps off the sofa — Котёнок спрыгивает с дивана'],
    ['Пересекая и вдоль: across / along', 'Across — поперёк пространства, с одной стороны на другую. Along — вдоль дороги, реки или другого протяжённого объекта.', 'Across the bridge показывает переход с одной стороны на другую; along the bridge подчёркивает движение вдоль моста, поэтому иногда подходят оба варианта при разном фокусе.', 'Котёнок переходит мост', 'The kitten walks across the bridge', 'Котёнок переходит мост', 'She walks along the river — Она идёт вдоль реки'],
    ['Сквозь, мимо и вокруг: through / past / around', 'Through показывает путь внутри пространства или через отверстие; past — движение мимо объекта; around — движение вокруг объекта.', 'She walks past the café — Она проходит мимо кафе. He walks around the tree — Он обходит дерево по кругу. Around может означать движение в окрестностях, но здесь речь о пути вокруг объекта.', 'Котёнок проходит через тоннель', 'The kitten runs through the tunnel', 'Котёнок пробегает через тоннель', '']
  ];
  const cards=data.map(([title,text,extra,alt,en,ru,example],i)=>({id:`PM-R0${i+1}`,title,sections:[{title:'Когда используем',text},...(extra?[{title:'Обрати внимание',text:extra}]:[]),...(example?[{title:'Ещё пример',text:example}]:[])],figures:[{src:base+`r0${i+1}.png`,alt,captions:[[en,ru]]}]}));
  const nonLiteral = [
    [0, 'Письмо или сообщение может попасть куда-то не буквально: The email went into the spam folder — Письмо попало в папку «Спам». We ran into a problem while booking the tickets — При покупке билетов мы столкнулись с проблемой.'],
    [1, 'To и from указывают не только место, но и получателя и отправителя: This message is from Mia to Leo — Это сообщение от Мии для Лео. I sent Leo a message — Я отправила Лео сообщение; при таком порядке слов to не нужен.'],
    [2, 'Up и down могут описывать изменение числа: Rent goes up every year — Аренда дорожает каждый год. The temperature went down after sunset — После заката температура снизилась.'],
    [5, 'Through бывает не про маршрут: можно пройти через трудный период или провести кого-то через шаги задачи. Ниже видно, чем эти конструкции отличаются.']
  ];
  for (const [i,text] of nonLiteral) cards[i].sections.push({title:'Не только про движение',text});
  cards[0].extraSections=[{
    title:'Не в те руки: устойчивое выражение',
    text:'Fall into the wrong hands значит «попасть не в те руки». The wrong hands — человек или люди, которым это не предназначалось. Fell — прошедшая форма fall; буквально падать письмо не должно.',
    examples:[['The letter fell into the wrong hands.','Письмо попало не в те руки.']]
  }];
  cards[5].extraSections=[
    {
      title:'Через что мы «проходим»?',
      text:'В прямом смысле through показывает путь внутри: можно пройти через тоннель. В переносном смысле вместо тоннеля представь период или процесс. Путь остаётся, но он состоит из событий или шагов, а не метров.',
      examples:[['They walked through the tunnel.','Они прошли через тоннель.']]
    },
    {
      title:'Go through: самому что-то переживать',
      text:'В go through something сам человек проходит через ситуацию. В went through a lot слова a lot означают «многое», обычно о трудностях. Went — прошедшая форма go. Если важно подчеркнуть, что справились и трудный период позади, подойдёт get through.',
      examples:[['We went through a lot last year.','В прошлом году мы многое пережили.'],['She’s going through a tough time right now.','Сейчас у неё непростой период.'],['We got through it together.','Мы вместе с этим справились.']]
    },
    {
      title:'Walk someone through: объяснить человеку по шагам',
      text:'Здесь она не идёт сама и никого не ведёт пешком: она помогает ему пройти все шаги. После walk ставим того, кому объясняем (me), а после through — то, что разбираем (the form). Она показала, что вписывать, а не обязательно заполнила анкету за него. Whole значит «весь», а step by step — «шаг за шагом»; эти уточнения не входят в сам оборот.',
      examples:[['Can you walk me through the setup?','Можешь по шагам объяснить мне, как это настроить?']],
      figure:{
        src:base+'walk-through-a-form.webp',
        alt:'Девушка показывает, какую строку анкеты заполнить следующей. Парень записывает ответ.',
        captions:[['She walked me through the form.','Она объяснила мне, как заполнить форму, шаг за шагом.']]
      }
    }
  ];
  const movementRules = [
    ['Через границу','Into — внутрь. Out of — изнутри наружу.','out of the room','из комнаты'],
    ['Цель, источник, направление','To — к цели. From — откуда. Towards — в сторону цели.','from the café','от кафе'],
    ['Вверх или вниз','Up — вверх. Down — вниз.','down the stairs','вниз по лестнице'],
    ['На поверхность или с неё','Onto — на поверхность. Off — с поверхности.','off the sofa','с дивана'],
    ['Поперёк или вдоль','Across — с одной стороны на другую. Along — вдоль.','along the river','вдоль реки'],
    ['Три пути','Through — сквозь. Past — мимо. Around — вокруг.','past the café','мимо кафе'],
  ];
  cards.forEach((card,i)=>{
    const [title,text,english,russian]=movementRules[i];
    card.visualRows=[{figure:card.figures[0],title,text,examples:[...card.figures[0].captions,[english,russian]]}];
    card.optionalSections=[...card.sections.slice(1),...(card.extraSections||[])];
  });
  const through=cards[5], walk=through.extraSections[2];
  through.visualRows.push({
    figure:walk.figure,title:'Through не только про маршрут',
    text:'Go through — пережить самому. Walk someone through — объяснить другому по шагам.',
    examples:[through.extraSections[1].examples[0],...walk.figure.captions]
  });
  const rows=[
    ['choice','Котёнок снаружи и входит в комнату','The kitten walks ___ the room',['into'],['into','out of','past'],'Into показывает движение внутрь',['Out of означает движение наружу','Past означает движение мимо']],
    ['gap','Котёнок выходит из коробки','The kitten climbs ___ the box',['out of'],null,'Out of показывает движение изнутри наружу'],
    ['choice','Котёнок уже сидит внутри комнаты','The kitten is ___ the room',['in'],['in','into','out of'],'In показывает положение внутри',['Into показывает движение внутрь','Out of показывает движение наружу']],
    ['choice','Девушка идёт от кафе к офису','She walks ___ the café to her office',['from'],['from','into','onto'],'From указывает исходную точку',['Into означает движение внутрь','Onto означает движение на поверхность']],
    ['gap','Бумажный кораблик плывёт в сторону моста, неизвестно, доберётся ли он до него','A paper boat floats ___ the bridge',['towards','toward','to'],null,'Towards выделяет направление, to — пункт назначения; ни один не гарантирует прибытия'],
    ['full','Я иду домой','',['I am going home',"I'm going home",'I go home'],null,'Перед home в значении «домой» to не ставится'],
    ['choice','Мужчина поднимается по лестнице','He walks ___ the stairs',['up'],['up','down','out of'],'Up показывает движение вверх',['Down означает движение вниз','Out of означает движение изнутри наружу']],
    ['gap','Девушка спускается по лестнице','She walks ___ the stairs',['down'],null,'Down показывает движение сверху вниз'],
    ['full','Он поднимается по лестнице','',['He is walking up the stairs',"He's walking up the stairs",'He walks up the stairs'],null,'Up показывает движение вверх'],
    ['choice','Котёнок спрыгивает с дивана','The kitten jumps ___ the sofa',['off'],['off','onto','into'],'Off показывает движение с поверхности',['Onto означает движение на поверхность','Into означает движение внутрь']],
    ['gap','Фигурист выходит на лёд','The skater steps ___ the ice',['onto','on'],null,'Onto подчёркивает движение на поверхность; on тоже возможно после step'],
    ['choice','Котёнок сидит на диване','The kitten is ___ the sofa',['on'],['on','onto','off'],'On показывает положение на поверхности',['Onto показывает перемещение на поверхность','Off означает положение вне поверхности']],
    ['choice','Девушка переходит реку по мосту с одного берега на другой','She walks ___ the bridge to the other side',['across'],['across','past','out of'],'Across показывает путь с одной стороны на другую',['Past означает движение мимо','Out of означает движение изнутри наружу']],
    ['gap','Девушка идёт вдоль реки','She walks ___ the river',['along'],null,'Along показывает путь вдоль реки'],
    ['full','Она идёт вдоль реки','',['She is walking along the river',"She's walking along the river",'She walks along the river'],null,'Along означает движение вдоль'],
    ['choice','Котёнок входит в тоннель, движется внутри и выходит с другой стороны','The kitten runs ___ the tunnel',['through'],['through','past','onto'],'Through показывает путь через внутреннее пространство',['Past означает движение мимо','Onto означает движение на поверхность']],
    ['gap','Трамвай проезжает мимо библиотеки без остановки','The tram goes ___ the library without stopping',['past','by'],null,'Past показывает движение мимо'],
    ['choice','Мужчина идёт по кругу вокруг дерева','He walks ___ the tree in a circle',['around'],['around','into','off'],'Around здесь показывает движение вокруг',['Into означает движение внутрь','Off означает движение с поверхности']],
    ['full','Котёнок пробегает через тоннель','',['The kitten runs through the tunnel','The kitten is running through the tunnel',"The kitten's running through the tunnel"],null,'Through показывает путь через внутреннее пространство']
,
    ['choice','Вложи письмо в конверт, прежде чем его отправить','Put the letter ___ the envelope before you send it',['into'],['into','out of','past'],'Into: письмо перемещается снаружи внутрь конверта',['Out of: изнутри наружу','Past: мимо, не внутрь'],[['конверт','envelope']]],
    ['gap','Принтер выпустил последнюю страницу','The last page slid ___ the printer',['out of','from'],null,'Out of показывает выход изнутри принтера; from указывает на источник',null,[['страницу','page']]],
    ['full','Я отправила открытку Лене','',['I sent a postcard to Lena','I sent Lena a postcard','I sent the postcard to Lena','I sent Lena the postcard'],null,'To указывает получателя. В конструкции send Lena a postcard получатель стоит сразу после глагола, и to не нужен.',null,[['отправила','send','отправлять'],['открытку','postcard']]],
    ['choice','Ящик съехал с края стола и упал на пол','The box slid ___ the edge of the table and fell to the floor',['off'],['off','onto','into'],'Off показывает, что ящик покинул поверхность стола',['Onto: движение на поверхность, а не с неё','Into: движение внутрь'],[['края','edge','край']]],
    ['gap','Мяч отскочил и оказался на крыше','The ball bounced ___ the roof and stayed there',['onto','on','up onto','up on'],null,'Onto подчёркивает попадание на крышу; on тоже естественен с bounced и уточнением stayed there',null,[['отскочил','bounce','отскакивать'],['крыше','roof','крыша']]],
    ['full','Посылка пришла из Канады','',['The parcel arrived from Canada','A parcel arrived from Canada','The package arrived from Canada','A package arrived from Canada','The parcel came from Canada','A parcel came from Canada','The package came from Canada','A package came from Canada'],null,'From показывает, откуда пришла посылка. Здесь подходят и arrived, и came.',null,[['Посылка','parcel','посылка'],['пришла','arrive','пришла, прибыла','Прошедшая форма глагола arrive.',null,'arrived'],['Канады','Canada','Канада']]],
    ['choice','Ветер погнал пустой стаканчик в сторону двери. Он остановился на полпути','The wind blew the empty cup ___ the door, but it stopped halfway',['towards'],['towards','out of','through'],'Towards / toward указывает направление, даже если стаканчик не долетел до двери',['Out of: изнутри наружу, а не по направлению к двери','Through: сквозь дверь, но стаканчик до неё не добрался'],[['полпути','halfway','на полпути']]],
    ['full','Ветер унёс мой билет на другую сторону улицы','',['The wind blew my ticket across the street','The wind carried my ticket across the street','The wind blew my ticket to the other side of the street','The wind carried my ticket to the other side of the street','The wind swept my ticket across the street','The wind blew my ticket across the road','The wind carried my ticket across the road','The wind blew my ticket to the other side of the road','The wind carried my ticket to the other side of the road'],null,'Across показывает движение поперёк улицы. To the other side прямо называет место, где оказался билет.',null,[['Ветер','wind','ветер'],['унёс','blow','уносить ветром'],['билет','ticket']]],
    ['gap','Вода стекала по канавке вдоль дорожки','Water flowed ___ the channel beside the path',['along','down','through'],null,'Along подчёркивает путь вдоль канавки. Down и through тоже возможны: вниз по ней или по её руслу.',null,[['канавке','channel','канавка']]],
    ['choice','Проталкивай кабель сквозь отверстие, пока не увидишь его с другой стороны','Push the cable ___ the hole until you can see it on the other side',['through'],['through','past','around'],'Through показывает путь сквозь отверстие. Until you can see it — когда остановиться: как только увидишь кабель с другой стороны. По-английски здесь can see без not.',['Past: мимо отверстия, без входа в него','Around: в обход отверстия'],[['отверстие','hole'],['пока','until','до тех пор, пока не','Until you can see it — «пока не увидишь его». Русское «не» здесь не переводим.']]],
    ['gap','Лифт доставляет подносы с первого этажа на второй','The lift carries the trays ___ the first floor to the second floor',['from'],null,'В связке from X to Y предлог from показывает, откуда отправляются подносы',null,[['подносы','tray','поднос']]],
    ['choice','На ярлыке написали адрес получателя. Посылка должна попасть в Осло','Send the parcel ___ Oslo',['to'],['to','from','past'],'To называет пункт назначения',['From означало бы отправить из Осло','Past означало бы пронести мимо Осло'],[['ярлыке','label','ярлык']]],
    ['gap','Листья не застряли у решётки: их пронесло мимо неё','The leaves floated ___ the grate without touching it',['past','by','right past','right by'],null,'Past и by показывают движение мимо объекта; листья не прошли сквозь решётку',null,[['решётки','grate','решётка']]],
    ['choice','Лента обвивает подарок: она проходит вокруг коробки, а не через неё','Wrap the ribbon ___ the box',['around'],['around','through','off'],'Around: лента идёт вокруг коробки',['Through: сквозь коробку','Off: с поверхности коробки'],[['Лента','ribbon']]],
    ['full','Она передала ключи соседу','',['She handed the keys to her neighbour','She passed the keys to her neighbour','She passed the keys to her neighbor','She passed her neighbour the keys','She passed her neighbor the keys','She handed the keys to her neighbor','She handed her neighbour the keys','She handed her neighbor the keys','She gave the keys to her neighbour','She gave the keys to her neighbor','She gave her neighbour the keys','She gave her neighbor the keys','She handed the keys to the neighbour','She handed the keys to the neighbor','She passed the keys to the neighbour','She passed the keys to the neighbor','She gave the keys to the neighbour','She gave the keys to the neighbor'],null,'To показывает, кому достались ключи. Вариант handed her neighbour the keys передаёт тот же смысл без предлога.',null,[['передала','hand','передала из рук в руки','Прошедшая форма глагола hand.',null,'handed'],['ключи','key','ключ'],['соседу','neighbour','сосед']]],
    ['gap','Дым поднялся вверх по дымоходу','Smoke rose ___ the chimney',['up','through','up through'],null,'Up показывает движение вверх; through подчёркивает, что дым двигался внутри дымохода',null,[['дымоходу','chimney','дымоход']]],
    ['choice','Капля воска стекла вниз по стенке свечи к основанию','A drop of wax ran ___ the side of the candle to its base',['down'],['down','up','off'],'Down описывает движение вниз по стенке к основанию',['Up означало бы движение вверх','Off означало бы, что капля сорвалась с поверхности, а не стекла по ней'],[['воска','wax','воск'],['основанию','base','основание']]],
    ['full','Вытащи зарядку из рюкзака','',['Take the charger out of the backpack','Take the charger out of your backpack','Pull the charger out of the backpack','Pull the charger out of your backpack','Take the charger from the backpack','Take the charger from your backpack','Get the charger out of the backpack','Get the charger out of your backpack','Take the charger out of the rucksack','Take the charger out of your rucksack','Pull the charger out of the rucksack','Pull the charger out of your rucksack'],null,'Out of показывает движение изнутри наружу. From тоже подходит: рюкзак назван источником.',null,[['Вытащи','pull','тянуть, вытаскивать'],['зарядку','charger','зарядка'],['рюкзака','backpack','рюкзак']]],
    ['gap','Конверт уже лежит внутри почтового ящика','The envelope is ___ the mailbox',['in','inside','inside of','within'],null,'In / inside описывает положение внутри. Into нужно, когда конверт перемещается внутрь.',null,[['Конверт','envelope','конверт']]],
    ['full','Перенеси кресло из кухни в гостиную','',['Move the armchair from the kitchen to the living room','Move the armchair from the kitchen into the living room','Carry the armchair from the kitchen to the living room','Carry the armchair from the kitchen into the living room','Move the armchair out of the kitchen and into the living room','Carry the armchair out of the kitchen and into the living room','Move the chair from the kitchen to the living room','Carry the chair from the kitchen to the living room','Move the chair from the kitchen into the living room','Move the chair out of the kitchen and into the living room'],null,'From … to … показывает начало и конец пути. Into подчёркивает, что кресло заносят внутрь другой комнаты.',null,[['Перенеси','move','перемещать'],['кресло','armchair'],['кухни','kitchen','кухня'],['гостиную','living room','гостиная']]],
    ['choice','Цены выросли: билеты теперь стоят дороже','Ticket prices went ___',['up'],['up','down','through'],'Go up в переносном смысле: цена, число или уровень растут',['Go down означало бы, что цены снизились','Through здесь требует продолжения и не означает рост цены'],[['стоят','cost','стоить']]],
    ['gap','Продажи снизились на 10% за месяц','Sales went ___ by 10% in a month',['down'],null,'Go down здесь не физическое движение: показатель продаж снизился',null,[['Продажи','sales','продажи']]],
    ['gap','Письмо попало не в те руки','The letter fell ___ the wrong hands',['into'],null,'Fall into the wrong hands — цельное выражение: письмо оказалось у того, кому не предназначалось. The wrong hands уже означает «не в те руки», вписать нужно только into.',null,[['Письмо','letter','письмо'],['не в те руки','the wrong hands','не в те руки']]],
    ['choice','Во время обновления мы столкнулись с проблемой','We ran ___ a problem during the update',['into'],['into','out of','past'],'Run into a problem: неожиданно столкнуться с проблемой',['Run out of означает, что что-то закончилось','Run past в прямом смысле: пробежать мимо'],[['обновления','update','обновление']]],
    ['gap','Команда переживает непростой период','The team is going ___ a difficult period',['through'],null,'Go through a difficult period: переживать период, мысленно проходя через него',null,[['непростой','difficult','сложный']]],
    ['full','Новость разошлась по всей школе','',['The news spread throughout the school','The news spread through the whole school','The news spread all over the school','The news spread across the whole school','The news spread around the whole school','The news spread through the entire school','The news spread across the entire school','The news spread through the school','The news spread across the school','The news spread around the school'],null,'Здесь движется не предмет, а информация. Through и throughout описывают её распространение внутри школы; across, around и all over — охват всей школы.',null,[['Новость','news','новость'],['разошлась','spread','распространилась']]],
    ['choice','Эту часть закончили. Переходим к следующему вопросу','Let’s move on ___ the next question',['to'],['to','from','across'],'Move on to: перейти к следующему пункту, не меняя физического места',['From указывало бы, от какого пункта мы ушли','Across означает через пространство с одной стороны на другую'],null],
    ['gap','Эта книга вытащила меня из рутины','This book helped me break ___ my routine',['out of','away from','free from','free of'],null,'Break out of a routine: выйти за рамки привычного. Естественны и break away from или break free from.',null,[['рутины','routine','привычный распорядок']]],
    ['gap','Мяч уже лежит на краю крыши','The ball is ___ the edge of the roof',['on','at','right on','right at'],null,'On выделяет положение на поверхности, at указывает точку. Здесь нет движения на крышу: onto не подходит.',null,[['краю','edge','край']]],
    ['gap','Можешь объяснить мне процесс по шагам?','Can you walk me ___ the process?',['through'],null,'Walk someone through — объяснить кому-то шаги по порядку. Through здесь переносное. Across показало бы движение поперёк пространства, а не разбор процесса.',null,[['процесс','process','процесс']]],
  ];
  const hints={1:[['Котёнок','kitten']],2:[['Котёнок','kitten'],['коробки','box','коробка']],3:[['Котёнок','kitten']],6:[['иду','go','идти']],7:[['лестнице','stairs','лестница']],8:[['лестнице','stairs','лестница']],9:[['поднимается','walk','идти пешком'],['лестнице','stairs','лестница']],10:[['Котёнок','kitten']],11:[['Фигурист','skater','фигурист']],12:[['Котёнок','kitten']],13:[['мосту','bridge','мост'],['берега','side','сторона']],14:[['реки','river','река']],15:[['идёт','walk','идти пешком'],['реки','river','река']],16:[['Котёнок','kitten']],18:[['дерева','tree','дерево']],19:[['Котёнок','kitten'],['пробегает','run','бежать']]};
  hints[4]=[['идёт','walk','идти пешком']];
  hints[5]=[['кораблик','boat','лодка'],['плывёт','float','плыть по поверхности']];
  hints[17]=[['библиотеки','library','библиотека']];
  hints[16].push(['тоннель','tunnel']);
  hints[19].push(['тоннель','tunnel']);
  const exercises=rows.map(([mode,context,material,answers,options,explanation,wrong,extraHints],i)=>{
    const answer=answers[0], n=i+1, sentence=mode==='full'?answer:material.replace('___',answer);
    const item={id:`prepositions-of-movement-new-${n}`,mode,instruction:mode==='full'?'Переведи предложение на английский':mode==='choice'?'Выбери ответ':'Впиши ответ',material:mode==='full'?context:material,answer,answers,feedback_explanation:explanation,correct_sentence:sentence,correct_display:sentence,word_hints:extraHints||hints[n]||[],explain_skip:true};
    if(mode!=='full')item.translation=context;
    if(mode==='choice'){const offset=i%options.length;item.options=options.slice(offset).concat(options.slice(0,offset));item.choice_feedback=Object.fromEntries(options.slice(1).map((option,j)=>[option,wrong[j]]));}
    if(mode==='full')Object.assign(item,{full_translation_prompt:context,full_translation_answer:answer,full_translation_accepted_answers:answers.slice(1)});
    return item;
  });
  // This lesson checks direction, not articles. Keep complete articles
  // in the model answer; do not mark the right movement as a mistake.
  const chargerPrompt=exercises.find(q=>q.id==='prepositions-of-movement-new-37');
  const chargerVariants=['take','pull','get'].flatMap(verb=>['out of','from'].flatMap(prep=>
    ['the charger','your charger','charger'].flatMap(object=>
      ['the backpack','your backpack','backpack','the rucksack','your rucksack','rucksack']
        .map(container=>verb+' '+object+' '+prep+' '+container))));
  chargerPrompt.full_translation_accepted_answers=[...new Set([...chargerPrompt.full_translation_accepted_answers,...chargerVariants])];
  chargerPrompt.word_hints=[
    ['Вытащи','take out','вытащить','Здесь подходят take out и pull out.'],
    ['зарядку','charger','зарядка','В полной фразе: the charger.'],
    ['рюкзака','backpack','рюкзак','В полной фразе: the backpack или your backpack.']
  ];
  exercises[28].instruction='Выбери только предлог движения';
  exercises[41].instruction='Впиши только предлог';
  exercises[41].study_expressions=[['fall into the wrong hands','попасть не в те руки']];
  exercises[48].instruction='Впиши только предлог';
  exercises[48].study_expressions=[['walk someone through a process','пошагово объяснить кому-то процесс']];
  const phraseTopics=[
    ['Цифры растут и снижаются','Up и down описывают не только физическое движение. В прошедшем go превращается в went: go down → went down.'],
    ['Не только про маршрут','Into, out of и to встречаются в устойчивых выражениях: можно столкнуться с проблемой, выйти из рутины или перейти к следующему вопросу.'],
    ['Через период, шаги или пространство','Through может описывать трудный период, объяснение шаг за шагом или то, как новость разошлась по школе.']
  ];
  const phraseFigures=[
    {src:'assets/grammar/note-scenes/movement-05-rent-goes-up.webp',
      alt:'На трёх квитанциях видно, как растёт арендная плата.',
      captions:[['Rent goes up every year.','Аренда дорожает каждый год.']]},
    {src:'assets/grammar/note-scenes/movement-02-wrong-hands.webp',
      alt:'Письмо с адресом Мии оказалось у хрюшки возле стойки.',
      captions:[['The letter fell into the wrong hands.','Письмо попало не в те руки.']]},
    cards[5].extraSections[2].figure
  ];
  const lessonVocab=phraseTopics.map(([title,text],i)=>({
    title,text,vocabulary:(window.KOKORA_MOVEMENT_PHRASES||[]).filter(p=>p.section===i),vocabFigure:phraseFigures[i]
  }));
  window.TRAINING_TOPICS.push({id:'prepositions-of-movement-new',title:'Предлоги движения',description:'Направление и путь',practiceBatch:10,lessonVocab,words:['into','out of','towards','across','through'],cards,exercises});
})();
