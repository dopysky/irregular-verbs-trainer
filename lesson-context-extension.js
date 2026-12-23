/* Extensions authored for the eight Kokora grammar blocks. Load after all topic data. */
(() => {
  const extension={
  "prepositions-place": {
    "rules": [
      {
        "cardId": "P03",
        "title": "Место, занятие или ситуация",
        "text": "At иногда называет не комнату, а то, чем человек занят: at work значит «на работе», а in the office уточняет «в офисе». In также встречается в устойчивых выражениях о ситуации, а не о месте: in trouble — «в беде».",
        "examples": [
          [
            "Nina’s at work, but she isn’t in the office today.",
            "Нина на работе, но сегодня она не в офисе."
          ],
          [
            "Call me if you’re in trouble.",
            "Позвони мне, если попадёшь в беду."
          ]
        ]
      },
      {
        "cardId": "P09",
        "title": "Не всё, что с on, — поверхность",
        "text": "On the bus и on the train — устойчивые способы сказать, что ты едешь общественным транспортом. On the phone означает «говорить по телефону», а не положение на нём. Такие сочетания лучше учить целиком.",
        "examples": [
          [
            "I left my scarf on the tram.",
            "Я оставила шарф в трамвае."
          ],
          [
            "He’s on the phone, so I’ll wait.",
            "Он говорит по телефону, так что я подожду."
          ]
        ]
      }
    ],
    "exercises": [
      {
        "mode": "choice",
        "ru": "Если попадёшь в беду, встреть меня у входа — там тебя будет видно с улицы.",
        "en": "If you get into trouble, meet me ___ the entrance, where I can see you from the street.",
        "answers": [
          "at"
        ],
        "decoys": {
          "onto": "Onto показывает перемещение на поверхность, а здесь место встречи.",
          "among": "Among означает «среди» группы, а вход здесь один."
        },
        "explanation": "At the entrance — «у входа», то есть в обозначенной точке встречи.",
        "hints": [
          [
            "попадёшь в беду",
            "get into trouble",
            "попасть в беду"
          ]
        ],
        "expressions": [
          [
            "get into trouble",
            "попасть в беду"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Я еду в поезде и говорю по телефону, поэтому перезвоню позже.",
        "en": "I’m ___ the train and on the phone, so I’ll call back later.",
        "answers": [
          "on"
        ],
        "decoys": {
          "onto": "Onto описывает движение на поверхность. Здесь поездка уже началась.",
          "above": "Above означало бы «выше поезда», не в вагоне."
        },
        "explanation": "Когда мы едем поездом, обычное сочетание — on the train. Это не означает, что мы на крыше.",
        "hints": [
          [
            "говорю по телефону",
            "be on the phone",
            "разговаривать по телефону"
          ],
          [
            "перезвоню",
            "call back",
            "перезвонить"
          ]
        ],
        "expressions": [
          [
            "be on the phone",
            "говорить по телефону"
          ],
          [
            "call back",
            "перезвонить"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Её имя выделялось среди ста с лишним заявок, а отдельного списка не было.",
        "en": "Her name stood out ___ more than a hundred entries; there was no separate list.",
        "answers": [
          "among"
        ],
        "decoys": {
          "between": "Between выделяет конкретные стороны или отдельные позиции, а речь о множестве заявок как группе.",
          "on top of": "On top of буквально значит «сверху, поверх»; имя не было на отдельном верхнем листе."
        },
        "explanation": "Among — «среди множества»: имя выделилось внутри всей группы.",
        "hints": [
          [
            "выделялось",
            "stand out",
            "выделяться, бросаться в глаза"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Мы стояли в очереди и коротали время, играя в слова.",
        "en": "We were standing ___ a queue and killing time with a word game.",
        "answers": [
          "in"
        ],
        "explanation": "В сочетании stand in a queue люди находятся внутри очереди. В американском английском часто говорят stand in line.",
        "hints": [
          [
            "коротали время",
            "kill time",
            "коротать время"
          ]
        ],
        "expressions": [
          [
            "kill time",
            "коротать время"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Чувствуй себя как дома. Чашки в шкафу, за закрытой дверцей.",
        "en": "Make yourself at home. The cups are ___ the cupboard, behind the closed door.",
        "answers": [
          "in",
          "inside",
          "inside of",
          "within"
        ],
        "explanation": "In или inside показывает, что чашки внутри шкафа, за дверцей, а не на нём.",
        "hints": [
          [
            "Чувствуй себя как дома",
            "make yourself at home",
            "чувствовать себя как дома"
          ]
        ],
        "expressions": [
          [
            "make yourself at home",
            "чувствуй себя как дома"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "По обеим сторонам от аптеки здания: почта слева, а банк справа.",
        "en": "The pharmacy is ___ the post office and the bank.",
        "answers": [
          "between"
        ],
        "decoys": {
          "opposite": "Opposite — «напротив», а здесь здания слева и справа.",
          "above": "Above означает «выше», но здания расположены по бокам."
        },
        "explanation": "Between называет две отдельные точки: аптека между почтой и банком.",
        "hints": []
      },
      {
        "mode": "full",
        "ru": "У входа не было ни души.",
        "en": "",
        "answers": [
          "There was not a soul at the entrance",
          "There wasn't a soul at the entrance",
          "There was no one at the entrance",
          "There was nobody at the entrance",
          "No one was at the entrance",
          "Nobody was at the entrance",
          "There was not a soul by the entrance",
          "There wasn't a soul by the entrance",
          "There was no one by the entrance",
          "There was nobody by the entrance",
          "Not a soul was at the entrance",
          "Not a soul was by the entrance",
          "There wasn’t anybody at the entrance",
          "There was not anybody at the entrance",
          "There wasn’t anyone at the entrance",
          "There was not anyone at the entrance",
          "There was no one near the entrance",
          "There was nobody near the entrance"
        ],
        "explanation": "At the entrance обозначает точку, by the entrance — место непосредственно рядом с ней. Not a soul, no one и nobody здесь передают «ни души».",
        "hints": [
          [
            "ни души",
            "not a soul",
            "ни души"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Мы сидели друг напротив друга.",
        "en": "",
        "answers": [
          "We sat opposite each other",
          "We were sitting opposite each other",
          "We sat across from each other",
          "We were sitting across from each other",
          "We sat facing each other",
          "We were sitting facing each other",
          "We sat across from one another",
          "We were sitting across from one another",
          "We sat opposite one another",
          "We were sitting opposite one another",
          "We sat facing one another",
          "We were sitting facing one another"
        ],
        "explanation": "Opposite и across from обозначают положение друг напротив друга. Facing each other описывает ту же сцену со стороны того, куда мы были повёрнуты.",
        "hints": []
      }
    ]
  },
  "prepositions-time": {
    "rules": [
      {
        "cardId": "P15",
        "title": "By the time: к моменту, когда…",
        "text": "После by можно назвать срок: by noon. Если срок определяет событие, подходит by the time + кто или что + действие. Результат должен быть готов к этому моменту. Until говорит о продолжении, а не о готовом результате.",
        "examples": [
          [
            "Have the room ready by the time the guests arrive.",
            "Подготовь комнату к приходу гостей."
          ],
          [
            "Keep the door open until the guests arrive.",
            "Держи дверь открытой, пока гости не придут."
          ]
        ]
      },
      {
        "cardId": "P12",
        "title": "Сочетания, в которых буквальный перевод мешает",
        "text": "At short notice — когда о чём-то предупредили незадолго до события. Не путай с on schedule: так говорят, когда всё идёт по графику.",
        "examples": [
          [
            "Thanks for helping at such short notice.",
            "Спасибо, что выручил, когда мы обратились в последний момент."
          ],
          [
            "Despite the rain, the work is still on schedule.",
            "Несмотря на дождь, работа всё ещё идёт по графику."
          ]
        ]
      }
    ],
    "exercises": [
      {
        "mode": "choice",
        "ru": "Он остался в кафе и не выходил, пока гроза не прошла.",
        "en": "He stayed behind at the café ___ the storm passed.",
        "answers": [
          "until"
        ],
        "decoys": {
          "during": "После during нужно назвать событие или период без отдельного действия: during the storm.",
          "by the time": "By the time указывает, к какому моменту что-то уже произошло, а здесь важно, до какого момента он оставался в кафе."
        },
        "explanation": "Until обозначает границу продолжающегося действия: он оставался в кафе до конца грозы.",
        "hints": [
          [
            "остался",
            "stay behind",
            "остаться на месте, не уйти вместе с другими"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "К открытию двери все бумаги должны быть готовы; можно закончить их раньше.",
        "en": "Make sure the paperwork is ready ___ we open the doors.",
        "answers": [
          "by the time"
        ],
        "decoys": {
          "until": "Until описывает, как долго длится состояние, а здесь речь о крайнем сроке подготовки.",
          "during": "Во время открытия — не то же самое, что уже к открытию; после during не ставят целое предложение."
        },
        "explanation": "By the time we open the doors — «к тому моменту, когда мы откроем двери». Бумаги должны быть готовы не позднее этого момента.",
        "hints": [
          [
            "должны быть готовы",
            "be ready",
            "быть готовым"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Я битый час собирала пазл, но так его и не собрала.",
        "en": "I worked on the puzzle ___ a whole hour, but I still didn’t finish it.",
        "answers": [
          "for"
        ],
        "explanation": "For описывает длительность занятия. In an hour в таком рассказе выразило бы время до результата или время, за которое работа завершилась.",
        "hints": [
          [
            "собирала пазл",
            "work on a puzzle",
            "собирать пазл"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Всё прошло без сучка без задоринки, и никаких отклонений от графика не было.",
        "en": "Everything went without a hitch and stayed ___ schedule.",
        "answers": [
          "on"
        ],
        "decoys": {
          "behind": "Behind schedule — «с отставанием от графика», которого не было.",
          "ahead of": "Ahead of schedule — «с опережением графика», но и его не было."
        },
        "explanation": "On schedule означает «по графику», без опережения или отставания.",
        "hints": [
          [
            "прошло без сучка без задоринки",
            "go without a hitch",
            "пройти без заминок"
          ]
        ],
        "expressions": [
          [
            "on schedule",
            "по графику"
          ],
          [
            "go without a hitch",
            "пройти без заминок"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Оставайся на месте, пока я не вернусь.",
        "en": "Stay put ___ I get back.",
        "answers": ["until","till"],
        "explanation": "Оставайся на месте до моего возвращения. Until показывает, до какого события продолжается действие.",
        "hints": [
          ["Оставайся на месте","stay put","оставаться на месте"],
          ["вернусь","get back","вернуться"]
        ],
        "expressions": [
          [
            "stay put",
            "оставаться на месте"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Дай знать не позднее завтрашнего утра. Извини, что прошу в последний момент.",
        "en": "Please get back to me ___ tomorrow morning. Sorry for asking at such short notice.",
        "answers": [
          "by"
        ],
        "decoys": {
          "after": "After tomorrow morning — позже утра, а тут ответ нужен не позднее этого срока.",
          "since": "Since показывает, с какого момента продолжается период; здесь это крайний срок для одного ответа."
        },
        "explanation": "By tomorrow morning — не позднее завтрашнего утра. Можно ответить раньше.",
        "hints": [
          [
            "Дай знать",
            "get back to someone",
            "ответить кому-то, связаться с ним"
          ],
          [
            "в последний момент",
            "at short notice",
            "с коротким предупреждением, в последний момент"
          ]
        ],
        "expressions": [
          [
            "at short notice",
            "при предупреждении в последний момент"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Я иногда задерживаюсь на работе, но в праздничные дни не работаю.",
        "en": "From time to time I work late, but I don’t work ___ public holidays.",
        "answers": [
          "on"
        ],
        "decoys": {
          "in": "In с названием месяца или части суток, но не с конкретными праздничными днями.",
          "since": "Since обозначало бы начало периода, а речь о повторяющихся праздничных днях."
        },
        "explanation": "On public holidays — «в праздничные дни». В at Christmas речь обычно о праздничном периоде в целом.",
        "hints": [
          [
            "иногда",
            "from time to time",
            "время от времени"
          ],
          [
            "задерживаюсь на работе",
            "work late",
            "работать допоздна"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Время от времени я работаю допоздна.",
        "en": "",
        "answers": [
          "I work late from time to time",
          "From time to time I work late",
          "From time to time, I work late",
          "I work late every now and then",
          "Every now and then I work late",
          "Every now and then, I work late",
          "I sometimes work late",
          "Sometimes I work late",
          "Sometimes, I work late",
          "I work late sometimes",
          "I occasionally work late",
          "Occasionally I work late",
          "Occasionally, I work late",
          "I work late occasionally",
          "I work late now and then",
          "I work late every once in a while",
          "I work late once in a while",
          "I work late now and again",
          "I work late every now and again",
          "Once in a while I work late",
          "Once in a while, I work late"
        ],
        "explanation": "From time to time — устойчивое «время от времени». Sometimes, now and then и occasionally передают то же обычное повторение.",
        "hints": [
          [
            "работаю допоздна",
            "work late",
            "работать допоздна"
          ]
        ],
        "expressions": [
          [
            "from time to time",
            "время от времени"
          ]
        ]
      }
    ]
  },
  "comparison": {
    "rules": [
      {
        "cardId": "C08",
        "title": "As … as: не только «такой же»",
        "text": "В as soon as possible речь не о сравнении двух событий: это просьба сделать что-то при первой возможности. А as good as перед словом вроде done может означать «считай, уже»: The repairs are as good as done значит, что ремонт практически закончен.",
        "examples": [
          [
            "Please let me know as soon as possible.",
            "Пожалуйста, дай мне знать как можно скорее."
          ],
          [
            "The repairs are as good as done.",
            "Считай, ремонт уже закончен."
          ]
        ]
      },
      {
        "cardId": "C07",
        "title": "The sooner …, the better",
        "text": "Если одно зависит от другого, по-английски часто говорят the + сравнительная форма, the + сравнительная форма: «чем …, тем …». Здесь the не делает форму превосходной. Вторую часть можно сократить до the better, если и так понятно, что будет лучше.",
        "examples": [
          [
            "The sooner we book, the better.",
            "Чем раньше забронируем, тем лучше."
          ],
          [
            "The less you carry, the easier the climb feels.",
            "Чем меньше несёшь, тем легче подниматься."
          ]
        ]
      },
      {
        "cardId": "C06",
        "title": "Меньше по степени: less и the least",
        "text": "Less показывает меньшую степень качества при сравнении: less expensive — «менее дорогой». The least показывает самую низкую степень в группе: the least expensive — «самый недорогой». Не путай less с more: они направлены в разные стороны.",
        "examples": [
          [
            "This route is less crowded than the main road.",
            "На этом маршруте меньше людей, чем на главной дороге."
          ],
          [
            "That was the least expensive ticket.",
            "Это был самый недорогой билет."
          ]
        ]
      }
    ],
    "exercises": [
      {
        "mode": "choice",
        "ru": "Не торопись. Этот маршрут короче того, что идёт вдоль реки",
        "en": "Take your time. This route is ___ than the one along the river",
        "answers": [
          "shorter"
        ],
        "decoys": {
          "shortest": "Shortest выделяет один маршрут из группы; перед than нужна сравнительная форма.",
          "short": "Short только называет качество; для «короче» нужна форма shorter."
        },
        "explanation": "Short — короткое прилагательное. Для сравнения двух маршрутов добавляем -er и ставим than перед вторым маршрутом.",
        "hints": [
          [
            "Не торопись",
            "take your time",
            "не торопиться"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Начнём с самого сложного раздела, чтобы сразу с ним разделаться",
        "en": "Let's start with ___ section so we can get it out of the way",
        "answers": [
          "the most difficult"
        ],
        "decoys": {
          "more difficult": "More difficult значит «сложнее», но здесь нужен самый сложный раздел из всех.",
          "the more difficult than": "Than вводит второй предмет сравнения. Здесь после пропуска идёт само определяемое слово section."
        },
        "explanation": "Для превосходной степени у длинного прилагательного difficult используем the most difficult.",
        "hints": [
          [
            "с ним разделаться",
            "get something out of the way",
            "разделаться с чем-то, чтобы оно больше не мешало"
          ]
        ],
        "expressions": [
          [
            "get something out of the way",
            "разделаться с чем-то, чтобы оно больше не мешало"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Из трёх подписок эта наименее гибкая: после оплаты нельзя изменить даты",
        "en": "Of the three subscriptions, this one is ___: you can't change the dates after you've paid",
        "answers": [
          "the least flexible"
        ],
        "decoys": {
          "the most flexible": "Это «самая гибкая», а условие говорит об обратном.",
          "less flexible than": "Than требует второй предмет сравнения. Здесь подписку выделяют из группы из трёх."
        },
        "explanation": "The least flexible — «наименее гибкая» среди нескольких вариантов. Less flexible просто значит «менее гибкая».",
        "hints": [
          [
            "подписок",
            "subscription",
            "подписка"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Как можно скорее уточни у Леи: новый зал не такой светлый, как старый",
        "en": "Check with Lea as soon as possible: the new room isn't ___ the old one",
        "answers": [
          "as bright as",
          "so bright as"
        ],
        "explanation": "Not as bright as — «не такой светлый, как». В отрицании возможен также вариант not so bright as.",
        "hints": [
          [
            "Как можно скорее",
            "as soon as possible",
            "как можно скорее"
          ]
        ],
        "expressions": [
          [
            "as soon as possible",
            "как можно скорее"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Чем дешевле обойдётся ремонт, тем лучше",
        "en": "The ___ (cheap) the repairs are, the better",
        "answers": [
          "cheaper"
        ],
        "explanation": "The cheaper …, the better — зависимость «чем дешевле …, тем лучше». Здесь cheaper — сравнительная форма cheap.",
        "hints": [
          [
            "ремонт",
            "repair",
            "ремонт"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "На самом деле этот стул удобнее моего предыдущего",
        "en": "In fact, this chair is ___ (comfortable) than my old one",
        "answers": [
          "more comfortable"
        ],
        "explanation": "Длинное comfortable не получает -er. Перед ним ставим more, а than вводит предмет сравнения.",
        "hints": [
          [
            "На самом деле",
            "in fact",
            "на самом деле"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Чем раньше мы начнём, тем лучше",
        "en": "",
        "answers": [
          "The sooner we start, the better",
          "The earlier we start, the better",
          "The sooner we begin, the better",
          "The earlier we begin, the better"
        ],
        "explanation": "The sooner …, the better — чем раньше …, тем лучше. В обеих частях the перед сравнительной формой. Sooner/earlier = раньше; start/begin = начать. Можно также сказать The earlier we start, the better.",
        "hints": [
          [
            "начнём",
            "start",
            "начинать"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Сообщи мне об этом как можно скорее",
        "en": "",
        "answers": [
          "Let me know about it as soon as possible",
          "Tell me about it as soon as possible",
          "Let me know about it as soon as you can",
          "Tell me about it as soon as you can",
          "Please let me know about it as soon as possible",
          "Please tell me about it as soon as possible",
          "Let me know about it at the earliest opportunity",
          "Inform me about it as soon as possible"
        ],
        "explanation": "As soon as possible — устойчивое «как можно скорее», то есть при первой возможности. As soon as you can значит примерно то же.",
        "hints": [
          [
            "Сообщи мне",
            "let me know",
            "сообщить мне, дать мне знать"
          ]
        ],
        "expressions": [
          [
            "as soon as possible",
            "как можно скорее"
          ]
        ]
      }
    ]
  },
  "like-would-like": {
    "rules": [
      {
        "cardId": "LWL-R01",
        "title": "Feel like: хочется сейчас",
        "text": "I like reading — мне вообще нравится читать. I feel like reading — мне сейчас хочется почитать. После feel like перед действием нужна форма с -ing. Ещё можно сказать feel like a cup of tea, если хочется чего-то конкретного.",
        "examples": [
          [
            "I feel like going for a walk.",
            "Мне сейчас хочется прогуляться."
          ],
          [
            "Do you feel like a cup of tea?",
            "Хочешь чашку чая?"
          ]
        ]
      },
      {
        "cardId": "LWL-R02",
        "title": "Хочу сам или прошу другого?",
        "text": "I’d like to help — я хотел(а) бы помочь сам(а). I’d like you to help — я хотел(а) бы, чтобы помог(ла) ты. Вторая конструкция: would like + кого (me, him, her, us, them, you) + to + действие.",
        "examples": [
          [
            "I'd like to check the address.",
            "Я хотел(а) бы проверить адрес."
          ],
          [
            "I'd like you to check the address.",
            "Мне хотелось бы, чтобы ты проверил(а) адрес."
          ]
        ]
      },
      {
        "cardId": "LWL-R03",
        "title": "Предлагаем помощь или оставляем выбор",
        "text": "Would you like me to …? — «Хочешь, чтобы я …?» или просто «Тебе …?» при предложении помощи. If you like — «если хочешь»; так можно дать человеку понять, что предложение необязательное.",
        "examples": [
          [
            "Would you like me to print a copy?",
            "Тебе распечатать копию?"
          ],
          [
            "We can talk outside if you like.",
            "Если хочешь, можем поговорить на улице."
          ]
        ]
      }
    ],
    "exercises": [
      {
        "mode": "choice",
        "ru": "Мне сейчас хочется закончить на сегодня",
        "en": "I ___ like calling it a day now",
        "answers": [
          "feel"
        ],
        "decoys": {
          "would": "После would like перед действием нужно to: I would like to call it a day.",
          "do": "I do like calling it a day — подчёркнутое «мне нравится», а не желание закончить сейчас."
        },
        "explanation": "Feel like doing — «хочется сделать сейчас». Calling it a day означает закончить работу или занятие на сегодня.",
        "hints": [
          [
            "закончить на сегодня",
            "call it a day",
            "закончить на сегодня"
          ]
        ],
        "expressions": [
          [
            "feel like doing something",
            "хотеть сделать что-то сейчас"
          ],
          [
            "call it a day",
            "закончить на сегодня"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Хочешь, чтобы я помогла с коробками?",
        "en": "___ to lend you a hand with the boxes?",
        "answers": [
          "Would you like me"
        ],
        "decoys": {
          "Would I like you": "Это вопрос о том, хочу ли я, чтобы помогли вы. Здесь говорящий предлагает помощь сам.",
          "Would you like I": "После like нужен me, а не I: говорящий будет выполнять действие."
        },
        "explanation": "Would you like me to …? — вежливое предложение сделать что-то самому. Lend someone a hand значит «помочь кому-то».",
        "hints": [
          [
            "помогла",
            "lend someone a hand",
            "помочь кому-то"
          ]
        ],
        "expressions": [
          [
            "lend someone a hand",
            "помочь кому-то"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Можем начать сначала, если хочешь",
        "en": "We can start over if ___",
        "answers": [
          "you like"
        ],
        "decoys": {
          "you likes": "Подлежащее you не требует -s.",
          "your like": "Your значит «твой» и не может заменить подлежащее you."
        },
        "explanation": "If you like — «если хочешь». Говорящий предлагает вариант, но не настаивает.",
        "hints": [
          [
            "начать сначала",
            "start over",
            "начать сначала"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Мне хотелось бы, чтобы она взяла паузу",
        "en": "I'd like ___ (she) to take a break",
        "answers": [
          "her"
        ],
        "explanation": "В конструкции would like someone to do something после like нужна форма her, не she. Пауза нужна ей, а не говорящему.",
        "hints": [
          [
            "взяла паузу",
            "take a break",
            "сделать перерыв, взять паузу"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Я не хочу торопить тебя, но мне хотелось бы уточнить один момент",
        "en": "I don't want to rush you, but I'd like ___ (clarify) one thing",
        "answers": [
          "to clarify"
        ],
        "explanation": "Говорящий хочет сам что-то уточнить, поэтому после would like нужен глагол с to: to clarify.",
        "hints": [
          [
            "торопить тебя",
            "rush someone",
            "торопить кого-то"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Я не против помочь, но сегодня мне не хочется об этом говорить",
        "en": "I don't mind helping, but I don't feel like ___ (talk) about it today",
        "answers": [
          "talking"
        ],
        "explanation": "После feel like перед действием ставим -ing. Don't feel like — «не хочется сейчас», а не «никогда не нравится».",
        "hints": [
          [
            "не против помочь",
            "don't mind helping",
            "не возражать против того, чтобы помочь"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Хочешь, чтобы я проверила, всё ли в порядке?",
        "en": "",
        "answers": [
          "Would you like me to check if everything is all right",
          "Would you like me to check if everything is alright",
          "Would you like me to check if everything is OK",
          "Would you like me to check if everything's OK",
          "Would you like me to check that everything is all right",
          "Would you like me to check whether everything is all right",
          "Would you like me to check whether everything's all right",
          "Do you want me to check if everything is all right",
          "Do you want me to check if everything is OK",
          "Shall I check if everything is all right",
          "Shall I check if everything is OK",
          "Would you like me to make sure everything is all right",
          "Would you like me to make sure everything is OK"
        ],
        "explanation": "Would you like me to check …? — «Хочешь, чтобы я проверила …?», вежливое предложение помощи. Do you want me to …? звучит прямее, но смысл сохраняется.",
        "hints": [
          [
            "всё ли в порядке",
            "everything is all right",
            "всё в порядке"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Если хочешь, можем отложить это до завтра",
        "en": "",
        "answers": [
          "We can put it off until tomorrow if you like",
          "If you like, we can put it off until tomorrow",
          "We can put it off till tomorrow if you like",
          "We can postpone it until tomorrow if you like",
          "We can leave it until tomorrow if you like",
          "We can put it off until tomorrow if you want",
          "If you want, we can put it off until tomorrow",
          "If you want, we can postpone it until tomorrow",
          "We can put this off until tomorrow if you like",
          "If you'd like, we can put it off until tomorrow",
          "We can put it off until tomorrow if you'd like",
          "We can put it off until tomorrow if you want to"
        ],
        "explanation": "If you like значит «если хочешь» и оставляет выбор. Put something off until tomorrow — отложить что-то до завтра.",
        "hints": [
          [
            "отложить это",
            "put something off",
            "отложить что-то"
          ]
        ],
        "expressions": [
          [
            "if you like",
            "если хочешь"
          ],
          [
            "put something off",
            "отложить что-то"
          ]
        ]
      }
    ]
  },
  "present-continuous-now": {
    "rules": [
      {
        "cardId": "PCN-R01",
        "title": "Сейчас не всегда значит «в эту секунду»",
        "text": "Present Continuous может описывать временную ситуацию вокруг настоящего момента или постепенное изменение. В I’m working from home this week не обязательно, что человек работает прямо сейчас. С always форма Continuous ещё может передавать эмоцию, часто раздражение из-за повторов, а не просто сообщать о привычке.",
        "examples": [
          [
            "I’m taking the bus this week while my bike is being repaired.",
            "На этой неделе я езжу на автобусе, пока мой велосипед чинят."
          ],
          [
            "It’s getting harder to find a quiet place to work.",
            "Найти тихое место для работы становится всё труднее."
          ],
          [
            "You’re always leaving your keys in the door!",
            "Ты вечно оставляешь ключи в двери!"
          ]
        ]
      },
      {
        "cardId": "PCN-R02",
        "title": "Один процесс служит фоном для другого события",
        "text": "Если короткое событие произошло посреди более долгого занятия, для занятия подходит Past Continuous, а короткое событие обычно называют формой Past Simple. Два одновременных процесса тоже можно показать с Continuous. Выбор зависит от смысла, а не только от слов when и while.",
        "examples": [
          [
            "I was backing up my files when the power went out.",
            "Я сохраняла резервную копию файлов, когда отключили электричество."
          ],
          [
            "While I was setting up the chairs, Maya was testing the microphone.",
            "Пока я расставляла стулья, Майя проверяла микрофон."
          ]
        ]
      }
    ],
    "exercises": [
      {
        "mode": "choice",
        "ru": "Редакция снимает ролик в другой студии на этой неделе. Обычно она работает в своей",
        "en": "The team ___ in a different studio this week. They normally work in their own",
        "answers": [
          "is filming"
        ],
        "decoys": {
          "is film": "После is в Continuous у глагола filming нужно окончание -ing.",
          "were filming": "Were относится к прошедшему; здесь временная ситуация относится к текущей неделе."
        },
        "explanation": "Is filming описывает временный проект на этой неделе, а не только то, что происходит в момент речи.",
        "hints": []
      },
      {
        "mode": "gap",
        "ru": "Дни становятся короче. Впиши только am, is или are",
        "en": "The days ___ getting shorter",
        "answers": [
          "are"
        ],
        "explanation": "Getting shorter показывает постепенное изменение. С days во множественном числе нужна форма are.",
        "hints": []
      },
      {
        "mode": "choice",
        "ru": "Я присматривала за детьми, когда погас свет",
        "en": "I ___ an eye on the kids when the lights went out",
        "answers": [
          "was keeping"
        ],
        "decoys": {
          "am keeping": "Am относится к настоящему. Went out указывает на событие в прошлом.",
          "were keeping": "С I в Past Continuous употребляется was."
        },
        "explanation": "Was keeping показывает, что я уже присматривала за детьми, когда погас свет. Keep an eye on значит присматривать за кем-то или следить за чем-то.",
        "hints": [
          [
            "погас свет",
            "the lights go out",
            "свет гаснет"
          ]
        ],
        "expressions": [
          [
            "keep an eye on",
            "присматривать за кем-то или следить за чем-то"
          ],
          [
            "the lights go out",
            "свет гаснет"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Пока я пыталась дозвониться до службы поддержки, Сэм перезагружал роутер. Впиши was или were",
        "en": "While I ___ trying to get through to customer support, Sam was restarting the router",
        "answers": [
          "was"
        ],
        "explanation": "Оба процесса шли одновременно в прошлом. С I пишем was, даже если в другой части предложения тоже стоит was.",
        "hints": [
          [
            "дозвониться до",
            "get through to",
            "дозвониться до кого-то"
          ]
        ],
        "expressions": [
          [
            "get through to",
            "дозвониться до кого-то"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Почему ты разговариваешь шёпотом? Я тебя почти не слышу",
        "en": "Why ___ so quietly? I can barely hear you",
        "answers": [
          "are you speaking"
        ],
        "decoys": {
          "you are speaking": "В прямом вопросе вспомогательный are стоит перед you.",
          "do you speaking": "После do используется начальная форма speak. Здесь нужен вопрос о действии сейчас."
        },
        "explanation": "После why в вопросе сначала ставим are, затем you и глагол с -ing.",
        "hints": [
          [
            "почти не слышу",
            "can barely hear",
            "почти не слышать"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Я сейчас не имею дела с клиентами напрямую. Используй Present Continuous и глагол deal",
        "en": "",
        "answers": [
          "I am not dealing directly with clients right now",
          "I'm not dealing directly with clients right now",
          "I am not dealing with clients directly right now",
          "I'm not dealing with clients directly right now",
          "I am not dealing directly with customers right now",
          "I'm not dealing directly with customers right now",
          "I am not dealing with customers directly right now",
          "I'm not dealing with customers directly right now",
          "Right now, I'm not dealing directly with clients",
          "Right now, I'm not dealing directly with customers",
          "I'm not dealing directly with clients at the moment",
          "I'm not dealing directly with customers at the moment"
        ],
        "explanation": "Речь о том, чем я временно не занимаюсь. Ставим not после am и используем dealing. Deal with здесь значит «иметь дело с» или «работать с».",
        "hints": [
          [
            "напрямую",
            "directly",
            "напрямую"
          ],
          [
            "клиентами",
            "client",
            "клиент"
          ]
        ],
        "expressions": [
          [
            "deal with",
            "иметь дело с; работать с"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Ты ведёшь себя грубо прямо сейчас. Я не говорю о твоём характере",
        "en": "You ___ rude right now. I’m talking about your behaviour, not your personality",
        "answers": [
          "are being"
        ],
        "decoys": {
          "is being": "С you употребляется are, а не is.",
          "are been": "Being, а не been: для Continuous нужна форма с -ing."
        },
        "explanation": "Are being rude подчёркивает поведение сейчас. You are rude может звучать как общая оценка человека.",
        "hints": []
      },
      {
        "mode": "full",
        "ru": "Когда я вышла из дома, шёл дождь. Для дождя используй Past Continuous",
        "en": "",
        "answers": [
          "It was raining when I left home",
          "When I left home, it was raining",
          "When I left home it was raining",
          "It was raining when I left the house",
          "When I left the house, it was raining",
          "When I left the house it was raining",
          "It was raining when I went out",
          "When I went out, it was raining",
          "When I went out it was raining"
        ],
        "explanation": "Was raining показывает, что дождь уже шёл. Left передаёт короткое событие на этом фоне.",
        "hints": [
          [
            "вышла из дома",
            "leave home",
            "выйти из дома"
          ]
        ]
      }
    ]
  },
  "future-will-going-to": {
    "rules": [
      {
        "cardId": "FW-R01",
        "title": "Won’t иногда означает «не хочет» или «никак не получается»",
        "text": "Won’t не всегда говорит только о будущем. She won’t budge может означать, что она отказывается уступить; The lid won’t come off — что крышку не удаётся снять, хотя пробовали. Что именно имеется в виду, видно из ситуации.",
        "examples": [
          [
            "I’ve tried twice, but the lid won’t come off.",
            "Я попробовала дважды, но крышка никак не снимается."
          ],
          [
            "They’ve asked him to reconsider, but he won’t budge.",
            "Его попросили передумать, но он не хочет уступать."
          ]
        ]
      },
      {
        "cardId": "FW-R02",
        "title": "Going to: маршрут или будущее?",
        "text": "Сравни I’m going to the library и I’m going to call the library. В первом случае to the library называет место, куда человек направляется. Во втором после going to идёт действие call, и вся конструкция говорит о намерении.",
        "examples": [
          [
            "I’m going to the bank now.",
            "Я сейчас иду в банк."
          ],
          [
            "I’m going to call the bank this afternoon.",
            "Я собираюсь позвонить в банк сегодня днём."
          ]
        ]
      },
      {
        "cardId": "FW-R04",
        "title": "Контекст помогает выбрать форму, но не запрещает другую",
        "text": "Для прогноза по тому, что происходит на глазах, естественно be going to. Для мнения о будущем часто выбирают will. Это не абсолютное правило: формы могут быть обе правильными, но одна ярче подчёркивает видимые признаки или уверенность говорящего.",
        "examples": [
          [
            "That shelf is bending. It’s going to break.",
            "Полка прогибается. Она сейчас сломается."
          ],
          [
            "I think online classes will become more affordable.",
            "Думаю, онлайн-занятия станут доступнее."
          ]
        ]
      }
    ],
    "exercises": [
      {
        "mode": "choice",
        "ru": "Я в пути, но не успеваю к началу. Сейчас же предупрежу их",
        "en": "I’m on my way, but I’m running late. I ___ let them know right now",
        "answers": [
          "will"
        ],
        "decoys": {
          "will to": "После will сразу ставим let, без to.",
          "am will": "Форма am перед will не нужна."
        },
        "explanation": "Will естественно передаёт решение, принятое прямо сейчас. Let someone know означает сообщить кому-то.",
        "hints": [
          [
            "в пути",
            "on my way",
            "уже в пути"
          ],
          [
            "не успеваю",
            "run late",
            "опаздывать"
          ]
        ],
        "expressions": [
          [
            "let someone know",
            "сообщить кому-то"
          ],
          [
            "run late",
            "опаздывать"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Я собираюсь придерживаться бюджета в следующем месяце. Выбери форму для намерения с going to",
        "en": "I ___ stick to my budget next month",
        "answers": [
          "am going to"
        ],
        "decoys": {
          "am going": "Перед действием stick нужно to.",
          "is going to": "С I употребляется am."
        },
        "explanation": "Конструкция намерения: I am going to + действие. Stick to a budget означает не выходить за рамки бюджета.",
        "hints": [
          [
            "придерживаться бюджета",
            "stick to a budget",
            "придерживаться бюджета"
          ]
        ],
        "expressions": [
          [
            "stick to a budget",
            "придерживаться бюджета"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Машина никак не заводится, сколько я ни пытаюсь. Впиши отрицательную форму с will",
        "en": "The car ___ start, no matter how many times I try",
        "answers": [
          "won't",
          "will not"
        ],
        "explanation": "Здесь won’t start означает не прогноз, а то, что машину никак не удаётся завести.",
        "hints": [
          [
            "сколько я ни пытаюсь",
            "no matter how many times I try",
            "сколько бы раз я ни пробовала"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Ты идёшь в офис или собираешься работать из дома? Выбери правильную форму для второй части",
        "en": "Are you going to the office, or ___ from home?",
        "answers": [
          "are you going to work"
        ],
        "decoys": {
          "you are going to work": "Здесь прямой вопрос: are стоит перед you.",
          "are you going work": "Перед действием work в конструкции намерения нужно to."
        },
        "explanation": "В первой части to the office указывает место. Во второй going to work говорит о намерении работать.",
        "hints": []
      },
      {
        "mode": "gap",
        "ru": "Берегись! Эта коробка вот-вот упадёт. Выбери am, is или are для прогноза по тому, что видишь",
        "en": "Watch out! That box ___ going to fall",
        "answers": [
          "is"
        ],
        "explanation": "В предложении видимый признак подсказывает be going to. С that box, то есть it, нужна форма is.",
        "hints": [
          [
            "Берегись",
            "watch out",
            "берегись; осторожно"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Не волнуйся, я присмотрю за твоей собакой. Для обещания используй will",
        "en": "",
        "answers": [
          "Don't worry, I'll look after your dog",
          "Don't worry, I will look after your dog",
          "Don't worry. I'll look after your dog",
          "Don't worry. I will look after your dog",
          "Don't worry, I'll take care of your dog",
          "Don't worry, I will take care of your dog",
          "Don't worry. I'll take care of your dog",
          "Don't worry. I will take care of your dog",
          "Do not worry, I will look after your dog",
          "Do not worry, I will take care of your dog",
          "Don't worry, I'll watch your dog",
          "Don't worry, I will watch your dog",
          "Don't worry. I'll watch your dog",
          "Don't worry. I will watch your dog"
        ],
        "explanation": "Will подходит для обещания. Look after и take care of здесь оба означают «присмотреть за».",
        "hints": [
          [
            "присмотрю",
            "look after",
            "присматривать за"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "После разговора мы решили, что сократим расходы. Выбери форму для предварительного плана с going to",
        "en": "We ___ cut back on spending after discussing it",
        "answers": [
          "are going to"
        ],
        "decoys": {
          "are going": "Для плана перед cut обязательно to.",
          "is going to": "С we нужно are, а не is."
        },
        "explanation": "We are going to + действие передаёт уже принятое решение. Cut back on означает уменьшить количество или расходы на что-то.",
        "hints": [
          [
            "сократим расходы",
            "cut back on spending",
            "сокращать расходы"
          ]
        ],
        "expressions": [
          [
            "cut back on spending",
            "сокращать расходы"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Как думаешь, они будут поддерживать связь? Используй will и выражение keep in touch",
        "en": "",
        "answers": [
          "Do you think they'll keep in touch?",
          "Do you think they will keep in touch?",
          "Will they keep in touch, do you think?"
        ],
        "explanation": "В основном вопросе Do you think? обратный порядок уже есть. После think сохраняем they will, не will they. Можно также задать прямой вопрос Will they…? и добавить do you think? в конце.",
        "hints": [],
        "expressions": [
          [
            "keep in touch",
            "поддерживать связь"
          ]
        ]
      }
    ]
  },
  "there-is-there-are": {
    "rules": [
      {
        "cardId": "THERE-R02",
        "title": "Не только предметы: no point и no need",
        "text": "В there is no point in … говорится, что действие бессмысленно: после in ставим действие с -ing. There is no need to … значит, что делать что-то необязательно. Смысл разный: «смысла нет» и «не нужно».",
        "examples": [
          [
            "There is no point in arguing.",
            "Спорить бессмысленно."
          ],
          [
            "There is no need to hurry.",
            "Спешить не нужно."
          ]
        ]
      },
      {
        "cardId": "THERE-R04",
        "title": "Когда room означает место, а не комнату",
        "text": "Если room значит «свободное место», мы не считаем его по штукам: Is there any room? Если речь о комнатах, используем room или rooms как обычное счётное слово.",
        "examples": [
          [
            "Is there any room for another chair?",
            "Есть место ещё для одного стула?"
          ],
          [
            "There are two rooms upstairs.",
            "Наверху две комнаты."
          ]
        ]
      }
    ],
    "exercises": [
      {
        "mode": "choice",
        "ru": "В папке осталось место для одного листа",
        "en": "There ___ some room in the folder for one more sheet",
        "answers": [
          "is"
        ],
        "decoys": {
          "are": "Здесь room значит «свободное место»: это не отдельные комнаты.",
          "have": "В конструкции наличия после there нужна форма be, а не have."
        },
        "explanation": "Room в значении «место» не считаем: there is some room.",
        "hints": [
          [
            "листа",
            "sheet",
            "лист"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Сейчас в зале никого нет.",
        "en": "There ___ anyone in the hall right now.",
        "answers": [
          "isn't",
          "is not"
        ],
        "explanation": "Никого нет сейчас: there isn’t anyone.",
        "hints": [
          [
            "зале",
            "hall",
            "зал"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Ждать бессмысленно: последний поезд уже ушёл",
        "en": "There is no point ___ waiting. The last train has already left",
        "answers": [
          "in"
        ],
        "decoys": {
          "to": "В устойчивом no point in после in ставят действие с -ing.",
          "of": "Здесь устойчивое сочетание no point in, а не no point of."
        },
        "explanation": "There is no point in doing something означает, что действие не имеет смысла.",
        "expressions": [
          [
            "there is no point in",
            "нет смысла что-либо делать"
          ]
        ],
        "hints": [
          [
            "поезд",
            "train",
            "поезд"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Звонить не нужно, я уже всё уладила",
        "en": "There is no need ___ call; I've already sorted it out",
        "answers": [
          "to"
        ],
        "explanation": "No need to + действие: нет необходимости это делать.",
        "expressions": [
          [
            "there is no need to",
            "нет необходимости что-либо делать"
          ],
          [
            "sort it out",
            "уладить вопрос"
          ]
        ],
        "hints": [
          [
            "уладила",
            "sort out",
            "уладить"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "В холодильнике нет молока, но есть два яйца",
        "en": "There ___ any milk in the fridge, but there are two eggs",
        "answers": [
          "isn't",
          "is not"
        ],
        "decoys": {
          "aren't": "Milk здесь несчётное, поэтому нужна форма isn’t.",
          "is": "С any в этом утверждении нужна отрицательная форма: молока нет."
        },
        "explanation": "Молоко — несчётное; в отрицании используем there isn’t any milk.",
        "hints": [
          [
            "холодильнике",
            "fridge",
            "холодильник"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Есть ли выход из этой ситуации?",
        "en": "",
        "answers": [
          "Is there a way out of this situation?",
          "Is there any way out of this situation?",
          "Is there a way out of this?",
          "Is there any way out of this?",
          "Is there a solution to this situation?",
          "Is there a solution to this problem?",
          "Is there any way to get out of this situation?",
          "Is there a way to get out of this situation?"
        ],
        "explanation": "Is there …? спрашивает, существует ли вариант. A way out — выход, в том числе не буквальный.",
        "expressions": [
          [
            "a way out",
            "выход из сложной ситуации"
          ]
        ],
        "hints": [
          [
            "ситуации",
            "situation",
            "ситуация"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Нужно узнать, сколько свободных рабочих мест в офисе",
        "en": "How many free desks ___ there in the office?",
        "answers": [
          "are"
        ],
        "explanation": "После how many считаем desks во множественном числе, поэтому are there.",
        "hints": [
          [
            "свободных",
            "free",
            "свободный"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "У двери кто-то есть",
        "en": "",
        "answers": [
          "There is someone at the door",
          "There's someone at the door",
          "There is somebody at the door",
          "There's somebody at the door",
          "Someone is at the door",
          "Someone's at the door",
          "Somebody is at the door",
          "Somebody's at the door"
        ],
        "explanation": "There is someone сообщает о присутствии человека; Someone is at the door передаёт тот же смысл.",
        "expressions": [
          [
            "at the door",
            "у двери"
          ]
        ],
        "hints": [
          [
            "кто-то",
            "someone",
            "кто-то"
          ]
        ]
      }
    ]
  },
  "prepositions-of-movement-new": {
    "rules": [
      {
        "cardId": "PM-R05",
        "title": "Come across: случайно наткнуться",
        "text": "В come across something не обязательно физически пересекать пространство: выражение значит «наткнуться на что-то случайно». В примере речь о неожиданной находке, а не в направлении движения.",
        "examples": [
          [
            "I came across an old photo in a drawer.",
            "Я случайно наткнулась на старую фотографию в ящике."
          ]
        ]
      },
      {
        "cardId": "PM-R01",
        "title": "Into и out of: попасть в ситуацию и выйти из неё",
        "text": "Можно войти не только в комнату, но и в ситуацию: get into trouble значит «попасть в неприятности». Get out of trouble значит «выбраться из неприятностей». Это образ входа и выхода, а не физический маршрут.",
        "examples": [
          [
            "We got into trouble for missing the last train.",
            "У нас были неприятности из-за того, что мы пропустили последний поезд."
          ],
          [
            "Friends helped him get out of trouble.",
            "Друзья помогли ему выбраться из неприятностей."
          ]
        ]
      },
      {
        "cardId": "PM-R05",
        "title": "Over: пересечь препятствие сверху",
        "text": "Across подчёркивает путь с одной стороны на другую, а over показывает, что путь проходит выше препятствия.",
        "examples": [
          [
            "The horse jumped over the fence.",
            "Лошадь перепрыгнула через ограду."
          ]
        ]
      }
    ],
    "exercises": [
      {
        "mode": "choice",
        "ru": "Я случайно наткнулась на старый билет, когда разбирала стол",
        "en": "I came ___ an old ticket while I was clearing my desk",
        "answers": [
          "across"
        ],
        "decoys": {
          "along": "Come along — прийти или пойти с кем-то, не случайно найти предмет.",
          "through": "Come through не означает случайно наткнуться на старый билет."
        },
        "explanation": "Come across something — неожиданно, случайно наткнуться на что-то.",
        "expressions": [
          [
            "come across something",
            "случайно наткнуться на что-то"
          ]
        ],
        "hints": [
          [
            "разбирала",
            "clear",
            "разбирать, убирать"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Не трогай провода: можешь попасть в неприятности",
        "en": "Don't touch the wires; you could get ___ trouble",
        "answers": [
          "into"
        ],
        "decoys": {
          "out of": "Get out of trouble — наоборот, выбраться из неприятностей.",
          "past": "Past описывает движение мимо, а здесь появляется проблема."
        },
        "explanation": "Get into trouble — попасть в неприятности, как будто войти в сложную ситуацию.",
        "expressions": [
          [
            "get into trouble",
            "попасть в неприятности"
          ]
        ],
        "hints": [
          [
            "провода",
            "wire",
            "провод"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Добраться до остановки нельзя напрямую: ограда, идём вокруг неё",
        "en": "We can't take the direct path. We have to walk ___ the fence",
        "answers": [
          "around",
          "round"
        ],
        "explanation": "Around или round показывает обход препятствия. Оно остаётся сбоку от твоего маршрута, а не пересекается.",
        "hints": [
          [
            "ограда",
            "fence",
            "ограда"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Перекинь верёвку через стену",
        "en": "",
        "answers": [
          "Throw the rope over the wall",
          "Toss the rope over the wall",
          "Throw a rope over the wall",
          "Toss a rope over the wall",
          "Throw the rope across the top of the wall"
        ],
        "explanation": "Over показывает путь сверху через препятствие: сначала верёвка поднимается выше стены.",
        "hints": [
          [
            "Перекинь",
            "throw",
            "бросать, перекидывать"
          ],
          [
            "верёвку",
            "rope",
            "верёвка"
          ]
        ]
      },
      {
        "mode": "gap",
        "ru": "Она подошла прямо к микрофону и остановилась",
        "en": "She walked right up ___ the microphone and stopped",
        "answers": [
          "to"
        ],
        "explanation": "В walk up to … подходишь прямо к человеку или предмету. Здесь up не означает движение вверх.",
        "expressions": [
          [
            "walk up to",
            "подойти прямо к"
          ]
        ],
        "hints": [
          [
            "остановилась",
            "stop",
            "останавливаться"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "Убери кастрюлю с плиты, когда вода закипит",
        "en": "Take the pot ___ the stove when the water boils",
        "answers": [
          "off"
        ],
        "decoys": {
          "onto": "Onto показало бы обратное: положить кастрюлю на плиту.",
          "through": "Through описывает путь сквозь что-то, а кастрюля просто покидает поверхность."
        },
        "explanation": "Off обозначает движение с поверхности: кастрюля была на плите, теперь её снимают.",
        "hints": [
          [
            "кастрюлю",
            "pot",
            "кастрюля"
          ],
          [
            "закипит",
            "boil",
            "закипать, кипеть"
          ]
        ]
      },
      {
        "mode": "full",
        "ru": "Я прошлась по берегу вдоль моря",
        "en": "",
        "answers": [
          "I walked along the shore",
          "I went for a walk along the shore",
          "I took a walk along the shore",
          "I walked along the seafront",
          "I walked along the coast",
          "I walked along the beach",
          "I walked along the beach by the sea",
          "I went for a walk along the coast"
        ],
        "explanation": "Along показывает путь вдоль протяжённого ориентира: берега или побережья.",
        "hints": [
          [
            "прошлась",
            "go for a walk",
            "прогуляться"
          ],
          [
            "берегу",
            "shore",
            "берег"
          ]
        ]
      },
      {
        "mode": "choice",
        "ru": "На встрече давайте ещё раз пройдёмся по плану",
        "en": "Let's go ___ the plan once more at the meeting",
        "answers": [
          "over",
          "through"
        ],
        "decoys": {
          "around": "Go around — обойти вокруг или распространяться; это не значит разобрать план.",
          "past": "Go past — пройти мимо; здесь нам надо рассмотреть план."
        },
        "explanation": "Go over a plan и go through a plan могут означать «пройтись по плану», рассмотреть его. Go through часто подчёркивает порядок пунктов.",
        "expressions": [
          [
            "go over a plan",
            "пройтись по плану, ещё раз его разобрать"
          ]
        ],
        "hints": [
          [
            "ещё раз",
            "once more",
            "ещё раз"
          ]
        ]
      }
    ]
  }
};

  // Short, visual first-pass guides. More nuanced rules and examples stay in the cards.
  const sketches={
    'prepositions-place':[['in','внутри'],['on','на поверхности'],['at','в точке или у ориентира']],
    'prepositions-time':[['in','период: месяц, сезон'],['on','день или дата'],['at','точное время']],
    comparison:[['shorter than','сравниваем два'],['the shortest','выделяем одного из группы'],['as short as','одинаковая степень']],
    'like-would-like':[['like + -ing','нравится занятие вообще'],['would like + to','конкретное желание']],
    'present-continuous-now':[['am / is / are + -ing','в процессе сейчас'],['was / were + -ing','в процессе тогда']],
    'future-will-going-to':[['will','решение сейчас или обещание'],['be going to','план уже есть или есть видимый признак']],
    'there-is-there-are':[['there is','один предмет или не считаем'],['there are','несколько предметов']],
    'prepositions-of-movement-new':[['into','снаружи внутрь'],['through','сквозь, внутри пути'],['across','от края до края, поперёк']]
  };
  // Only deliberately chosen whole expressions are marked; a productive grammar pattern is not an idiom.
  const labels={
    'On time и in time — не одно и то же':['on time','in time'],
    'Фразы, которые лучше запомнить целиком':['at the moment','at first','at last'],
    'Не только время на часах':['at night','at the same time'],
    'Знакомые слова в новых сочетаниях':['by then'],
    'Границы процесса, а не часы':['from start to finish'],
    'Не в те руки: устойчивое выражение':['fall into the wrong hands'],
    'Go through: самому что-то переживать':['go through a lot','get through'],
    'Walk someone through: объяснить человеку по шагам':['walk someone through'],
    'Come across: случайно наткнуться':['come across'],
    'Into и out of: попасть в ситуацию и выйти из неё':['get into trouble','get out of trouble'],
    'As … as: не только «такой же»':['as soon as possible'],
    'Feel like: хочется сейчас':['feel like doing something'],
    'Предлагаем помощь или оставляем выбор':['if you like','lend someone a hand'],
    'Место, занятие или ситуация':['in trouble','at work'],
    'Не всё, что с on, — поверхность':['on the phone'],
    'Сочетания, в которых буквальный перевод мешает':['on schedule','at short notice','from time to time'],
    'Не только предметы: no point и no need':['there is no point in','there is no need to']
  };
  const expressionKeys=[
    'after all','get something out of the way','as soon as possible','feel like doing something','call it a day',
    'lend someone a hand','if you like','put something off','keep an eye on','the lights go out',
    'get through to','deal with','let someone know','run late','stick to a budget','cut back on spending',
    'keep in touch','get into trouble','be on the phone','call back','kill time','make yourself at home',
    'on schedule','go without a hitch','stay put','at short notice','from time to time','there is no point in',
    'there is no need to','sort it out','a way out','come across something','walk up to','go over a plan',
    'fall into the wrong hands','walk someone through a process',...(window.KOKORA_MOVEMENT_PHRASES||[]).map(x=>x.english)
  ];
  window.KokoraFixedExpressions=new Set(expressionKeys.map(x=>x.toLowerCase()));
  function label(section){
    const fixed=section.fixedExpressions||labels[section.title];
    return fixed?{...section,fixedExpressions:fixed}:section;
  }
  function build(t, item, i) {
    const {mode,ru,en,answers,decoys,explanation,hints=[],expressions=[]}=item;
    const full=mode==='full',answer=answers[0],sentence=full?answer:en.replace('___',answer);
    const q={id:'extra-context:'+t.id+':'+String(i+1).padStart(2,'0'),mode,
      instruction:full?'Переведи предложение на английский':t.id==='prepositions-of-movement-new'?(mode==='choice'?'Выбери предлог':'Впиши только предлог'):mode==='choice'?'Выбери ответ':'Впиши ответ',
      material:full?ru:en,answer,answers,correct_sentence:sentence,correct_display:sentence,
      feedback_explanation:explanation,word_hints:hints,study_expressions:expressions,explain_skip:true};
    // Colons are reserved for view suffixes and navigation action parameters.
    q.id=q.id.replaceAll(':','-');
    if(full)Object.assign(q,{full_translation_prompt:ru,full_translation_answer:answer,full_translation_accepted_answers:answers.slice(1)});
    else q.translation=ru;
    if(mode==='choice'){
      q.options=Object.keys(decoys||{});
      q.options.splice(i%(q.options.length+1),0,answer);
      q.choice_feedback=decoys;
    }
    return q;
  }
  // The learner picks the ordinary time preposition. The extra phrase is already translated.
  extension['prepositions-time'].exercises.push({
    mode:'choice',ru:'Во время прогулки шёл дождь, но нам всё-таки было весело.',
    en:'It rained ___ the walk, but we had fun after all',answers:['during'],
    decoys:{before:'Before — до прогулки. Дождь шёл во время неё.',after:'After — после прогулки. Здесь дождь шёл, пока мы гуляли.'},
    hints:[['всё-таки','after all','всё-таки']],
    expressions:[['after all','всё-таки']],
    explanation:'During the walk — во время прогулки. After all здесь значит «всё-таки» и не обозначает время.'
  });
  for(const t of window.TRAINING_TOPICS){
    const patch=extension[t.id];if(!patch)continue;
    t.studySketch=sketches[t.id];
    for(const card of t.cards){
      if(card.sections)card.sections=card.sections.map(label);
      if(card.extraSections)card.extraSections=card.extraSections.map(label);
    }
    for(const {cardId,...section} of patch.rules){
      const card=t.cards.find(c=>c.id===cardId);
      if(card)card.optionalSections=[...(card.optionalSections||[]),label(section)];
    }
    t.exercises.push(...patch.exercises.map((q,i)=>build(t,q,i)));
  }
})();

/* A further meaning is a visible mini-rule, not a drawer of extra examples.
   Keep the source sections available to vocabulary indexing and exercises. */
(() => {
  const note=(title,text,examples,markers)=>({title,text,examples,markers});
  const short={
    P03:'At work — занятие; in the office — место. In trouble значит «в беде».',
    P09:'On — не только поверхность: on the tram — в трамвае, on the phone — говорить по телефону.',
    C06:'Less — меньшая степень при сравнении. The least — самая низкая степень в группе.',
    C07:'Чем …, тем …: the + сравнительная форма в обеих частях. Soon → sooner, early → earlier, good → better. Здесь the не значит «самый».',
    C08:'As soon as possible — как можно скорее. As + слово + as possible — «как можно …»: as quickly as possible — как можно быстрее.',
    'LWL-R01':'Feel like + -ing — хочется что-то сделать сейчас. Можно назвать и то, чего хочется.',
    'LWL-R02':'Без you действие моё. С you после like действие уже твоё.',
    'LWL-R03':'Would you like me to …? предлагает помощь. If you like оставляет выбор.',
    'PCN-R01':'Continuous бывает и про временный период, изменение или раздражающий повтор с always.',
    'PCN-R02':'Долгое действие — фон (was / were + -ing). Короткое событие на этом фоне — обычно Past Simple.',
    'FW-R01':'Won’t может означать «кто-то не хочет» или «что-то никак не получается».',
    'FW-R02':'После to место? Туда идём. После going to действие? Его собираемся сделать.',
    'FW-R04':'Замечаем признаки сейчас — часто going to. Говорим, что думаем о будущем, — часто will.',
    'THERE-R02':'No point in + -ing — смысла нет. No need to + действие — делать не обязательно.',
    'THERE-R04':'Room — либо свободное место (не считаем), либо комната (считаем).'
  };
  const time={
    P10:[note('In no time','Устойчивое выражение: «очень быстро», не буквально «за ноль минут».',[['I’ll be there in no time.','Я очень скоро буду на месте.']])],
    P11:[note('Когда on не нужен','Перед next, last, this и every обычно не ставим on.',[['every Monday','каждый понедельник'],['next Tuesday','в следующий вторник']])],
    P12:[
      note('Другие сочетания с at','Эти устойчивые выражения удобнее запомнить целиком.',[['at the moment','сейчас'],['at first','поначалу'],['at last','наконец-то']]),
      note('At the weekend или on the weekend?','Оба варианта значат «на выходных». At чаще в британском английском, on — в американском.',[['at the weekend','на выходных'],['on the weekend','на выходных']])
    ],
    P14:[
      note('Since + событие','Началом периода может быть событие, а не только дата.',[['We’ve known each other since we started school.','Мы знакомы с тех пор, как пошли в школу.']]),
      note('For: даже если всё уже закончилось','For показывает, как долго длилось действие, а не продолжается ли оно сейчас.',[['I worked there for a year, then I left.','Я проработала там год, а потом ушла.']]),
      note('Since = «раз уж»','Здесь since называет причину, а не время.',[['Since you’re already here, let’s get started.','Раз уж ты здесь, давай начнём.']])
    ],
    P15:[
      note('By the time или until + событие','By the time — результат к событию. Until — действие продолжается до события.',[
        ['Have the room ready by the time the guests arrive.','Подготовь комнату к приходу гостей.'],
        ['Keep the door open until the guests arrive.','Держи дверь открытой, пока гости не придут.']
      ],['ГОТОВО К ПРИХОДУ','ПРОДОЛЖАЕМ ДО ПРИХОДА']),
      note('Как сказать «пока не»','Если ждём, что событие произойдёт, после until не нужны not и will.',[
        ['I’ll wait until you get here.','Я подожду, пока ты не придёшь.']
      ]),
      note('Until then: момент уже назван','Then отсылает к известному моменту. Until по-прежнему означает «до».',[
        ['The shop opens at nine. I’ll wait until then.','Магазин открывается в девять. Я подожду до этого времени.']
      ]),
      note('Not … until: только в этот момент','Действие не произошло раньше указанного момента.',[['We didn’t hear back until Wednesday.','Мы получили ответ только в среду.']])
    ],
    P16:[note('During или while?','During + событие. While + кто и что делает.',[
      ['during the call','во время звонка'],['while she was speaking','пока она говорила']
    ],['НАЗЫВАЕМ СОБЫТИЕ','НАЗЫВАЕМ ДЕЙСТВИЕ'])],
    P17:[note('Не только часы','From … to … так же соединяет дни или этапы.',[
      ['from Tuesday to Thursday','со вторника по четверг'],['from planning to launch','от планирования до запуска']
    ])]
  };
  const movement={
    'PM-R01':[
      note('In или into?','In — уже внутри. Into — движение внутрь.',[['The blue ball is in the box.','Синий шар в коробке.']]),
      note('Войти или выйти из ситуации','Into и out of так же работают в переносном смысле.',[['The pig got into trouble.','Хрюшка попала в неприятности.'],['get out of trouble','выбраться из неприятностей']]),
      note('Попасть не в те руки','Устойчивое выражение. Fell — прошедшая форма fall.',[['The letter fell into the wrong hands.','Письмо попало не в те руки.']])
    ],
    'PM-R02':[
      note('От кого и кому','From — отправитель. To — получатель.',[['This message is from Mia to Leo.','Это сообщение от Мии для Лео.']]),
      note('Домой: без to','Go home — «идти домой».',[['I’m going home.','Я иду домой.']])
    ],
    'PM-R03':[note('Цены тоже идут вверх и вниз','Up — показатель растёт. Down — снижается.',[['Rent goes up every year.','Аренда дорожает каждый год.'],['The temperature went down after sunset.','После заката температура снизилась.']])],
    'PM-R04':[note('On или onto?','On — уже на поверхности. Onto — движение на неё.',[['The chick is on the sofa.','Курочка сидит на диване.']])],
    'PM-R05':[
      note('Пересечь сверху','Over — через препятствие сверху.',[['The horse is jumping over the hurdle.','Лошадь перепрыгивает через препятствие.']]),
      note('Come across','Устойчивое выражение: «случайно наткнуться».',[['I came across an old photo.','Я случайно наткнулась на старую фотографию.']])
    ],
    'PM-R06':[note('Around или past?','Around — вокруг. Past — мимо.',[['He walked around the tree.','Он обошёл дерево.'],['She walked past the café.','Она прошла мимо кафе.']])]
  };
  for (const t of window.TRAINING_TOPICS) for (const card of t.cards) {
    if (time[card.id]) card.visibleNotes=time[card.id];
    else if (movement[card.id]) card.visibleNotes=movement[card.id];
    else if(short[card.id]) card.visibleNotes=(card.optionalSections||[]).map((s,i)=>({
      ...s,text:short[card.id],markers:card.id==='PCN-R01'?['ВРЕМЕННО','МЕНЯЕТСЯ','РАЗДРАЖАЕТ']:undefined
    }));
  }
})();

/* Equivalent clock notation for the specific exercises whose prompt names a time.
   Keep the rest of the answer exact: a different hour or preposition is still wrong. */
(() => {
  const hour=(n,word)=>[word,String(n),n+':00',word+" o’clock",n+" o’clock"];
  const ranges=(a,b)=>a.flatMap(start=>b.map(end=>`I work from ${start} to ${end}.`));
  const starts=(n,word)=>['The lesson','The class'].flatMap(subject=>hour(n,word).map(time=>subject+' starts at '+time+'.'));
  const until=(prefixes,n,word)=>prefixes.flatMap(prefix=>
    ['until','till'].flatMap(prep=>hour(n,word).map(time=>prefix+' '+prep+' '+time+'.')));
  const alternatives={
    'P12-2':starts(7,'seven'),
    'prepositions-2':starts(9,'nine'),
    'prepositions-time-3':hour(6,'six').map(time=>'She gets up at '+time+'.'),
    'prepositions-time-29':until(['Wait here'],6,'six'),
    'prepositions-time-31':until(['The library is open'],8,'eight'),
    'prepositions-time-35':['5 pm','5 p.m.','5:00 pm','5:00 p.m.','five p.m.','five pm','five in the evening','5 in the evening','17:00']
      .map(time=>'The museum closes at '+time+'.'),
    'P17-2':ranges(hour(10,'ten'),hour(6,'six')),
    'new-time-07':until(['The shop is open','The store is open',"The shop’s open","The store’s open"],6,'six')
  };
  const time=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-time');
  for(const q of time?.exercises||[]){
    if(alternatives[q.id])q.full_translation_accepted_answers=Array.from(new Set([
      ...(q.full_translation_accepted_answers||q.accepted_alternatives||[]),...alternatives[q.id]
    ]));
  }
})();

/* Practice hints and answer variants reviewed against the tested grammar. */
(() => {
  const patch={
  "exercises": {
    "extra-context-comparison-01": {
      "practiceFocus": "comparative-short",
      "hints": [
        [
          "маршрут",
          "route",
          "маршрут"
        ],
        [
          "вдоль реки",
          "along the river",
          "вдоль реки"
        ]
      ]
    },
    "extra-context-comparison-02": {
      "practiceFocus": "superlative-most",
      "hints": [
        [
          "раздела",
          "section",
          "раздел"
        ]
      ]
    },
    "extra-context-comparison-03": {
      "practiceFocus": "superlative-least",
      "hints": [
        [
          "изменить даты",
          "change the dates",
          "изменить даты"
        ]
      ]
    },
    "extra-context-comparison-04": {
      "practiceFocus": "as-as-equality",
      "hints": [
        [
          "уточни у Леи",
          "check with someone",
          "уточнить у кого-то"
        ]
      ]
    },
    "extra-context-comparison-05": {
      "practiceFocus": "paired-comparatives",
      "hints": [
        [
          "ремонт",
          "repairs",
          "ремонтные работы"
        ]
      ]
    },
    "extra-context-comparison-06": {
      "practiceFocus": "comparative-more"
    },
    "extra-context-comparison-07": {
      "practiceFocus": "paired-comparatives",
      "extraAnswers": [
        "The sooner we get started, the better",
        "The earlier we get started, the better"
      ]
    },
    "extra-context-comparison-08": {
      "practiceFocus": "as-as-idiom",
      "extraAnswers": [
        "Let me know about this as soon as possible",
        "Tell me about this as soon as possible",
        "Please let me know about it as soon as you can",
        "Please tell me about it as soon as you can",
        "Please let me know about this as soon as possible",
        "Let me know about this as soon as you can",
        "Tell me about this as soon as you can"
      ]
    },
    "extra-context-like-would-like-01": {
      "practiceFocus": "feel-like-gerund"
    },
    "extra-context-like-would-like-02": {
      "practiceFocus": "would-like-object"
    },
    "extra-context-like-would-like-03": {
      "practiceFocus": "if-you-like"
    },
    "extra-context-like-would-like-04": {
      "practiceFocus": "would-like-object"
    },
    "extra-context-like-would-like-05": {
      "practiceFocus": "would-like-infinitive"
    },
    "extra-context-like-would-like-06": {
      "practiceFocus": "feel-like-gerund"
    },
    "extra-context-like-would-like-07": {
      "practiceFocus": "would-like-object",
      "extraAnswers": [
        "Would you like me to check if everything's all right",
        "Would you like me to check if everything's alright",
        "Would you like me to check whether everything is OK",
        "Would you like me to check whether everything's OK",
        "Do you want me to check if everything's OK",
        "Do you want me to check if everything's all right",
        "Shall I check if everything's OK",
        "Would you like me to make sure everything's all right",
        "Would you like me to make sure everything's OK"
      ]
    },
    "extra-context-like-would-like-08": {
      "practiceFocus": "if-you-like",
      "extraAnswers": [
        "If you like, we can put it off till tomorrow",
        "If you like, we can put this off until tomorrow",
        "If you like, we can postpone it until tomorrow",
        "If you like, we can leave it until tomorrow",
        "If you want to, we can put it off until tomorrow",
        "We can leave it till tomorrow if you like",
        "If you like, we can leave it till tomorrow",
        "If you want, we can leave it until tomorrow",
        "We can postpone it till tomorrow if you like"
      ]
    },
    "extra-context-present-continuous-now-01": {
      "practiceFocus": "временная ситуация",
      "hints": [
        [
          "на этой неделе",
          "this week",
          "на этой неделе"
        ]
      ]
    },
    "extra-context-present-continuous-now-02": {
      "practiceFocus": "постепенное изменение"
    },
    "extra-context-present-continuous-now-03": {
      "practiceFocus": "фон в прошлом"
    },
    "extra-context-present-continuous-now-04": {
      "practiceFocus": "одновременные процессы",
      "hints": [
        [
          "службы поддержки",
          "customer support",
          "служба поддержки"
        ],
        [
          "перезагружал роутер",
          "restart the router",
          "перезагружать роутер"
        ]
      ]
    },
    "extra-context-present-continuous-now-05": {
      "practiceFocus": "порядок слов в вопросе"
    },
    "extra-context-present-continuous-now-06": {
      "practiceFocus": "временная ситуация",
      "extraAnswers": [
        "I'm not currently dealing directly with clients",
        "I'm not currently dealing with clients directly",
        "I'm not currently dealing directly with customers",
        "I'm not currently dealing with customers directly",
        "I'm not dealing with clients directly at the moment",
        "I'm not dealing with customers directly at the moment",
        "At the moment, I'm not dealing directly with clients",
        "At the moment, I'm not dealing directly with customers"
      ]
    },
    "extra-context-present-continuous-now-07": {
      "practiceFocus": "поведение сейчас",
      "hints": [
        [
          "характере",
          "personality",
          "характер человека"
        ]
      ]
    },
    "extra-context-present-continuous-now-08": {
      "practiceFocus": "фон в прошлом",
      "extraAnswers": [
        "It was raining when I stepped out of the house",
        "When I stepped out of the house, it was raining"
      ]
    },
    "extra-context-future-will-going-to-01": {
      "practiceFocus": "решение сейчас"
    },
    "extra-context-future-will-going-to-02": {
      "practiceFocus": "заранее принятое решение"
    },
    "extra-context-future-will-going-to-03": {
      "practiceFocus": "отказ или невозможность"
    },
    "extra-context-future-will-going-to-04": {
      "practiceFocus": "порядок слов в вопросе",
      "hints": [
        [
          "в офис",
          "to the office",
          "в офис"
        ]
      ]
    },
    "extra-context-future-will-going-to-05": {
      "practiceFocus": "прогноз по признаку",
      "feedback": "Be going to подходит для прогноза по тому, что происходит на глазах. Здесь подлежащее that box можно заменить на it, поэтому выбираем is."
    },
    "extra-context-future-will-going-to-06": {
      "practiceFocus": "обещание",
      "extraAnswers": [
        "No worries, I'll look after your dog",
        "No worries, I'll take care of your dog",
        "No worries, I'll watch your dog",
        "I'll look after your dog, don't worry",
        "I'll take care of your dog, don't worry"
      ]
    },
    "extra-context-future-will-going-to-07": {
      "practiceFocus": "заранее принятое решение"
    },
    "extra-context-future-will-going-to-08": {
      "practiceFocus": "порядок слов в вопросе"
    },
    "extra-context-prepositions-place-01": {
      "practiceFocus": "точка встречи"
    },
    "extra-context-prepositions-place-02": {
      "practiceFocus": "транспорт"
    },
    "extra-context-prepositions-place-03": {
      "practiceFocus": "среди группы",
      "hints": [
        [
          "выделялось",
          "stand out",
          "выделяться, бросаться в глаза"
        ],
        [
          "заявок",
          "entry",
          "заявка на конкурс"
        ]
      ]
    },
    "extra-context-prepositions-place-04": {
      "practiceFocus": "место в очереди",
      "hints": [
        [
          "коротали время",
          "kill time",
          "коротать время"
        ],
        [
          "очереди",
          "queue",
          "очередь"
        ]
      ]
    },
    "extra-context-prepositions-place-05": {
      "practiceFocus": "внутри предмета",
      "hints": [
        [
          "Чувствуй себя как дома",
          "make yourself at home",
          "чувствовать себя как дома"
        ],
        [
          "шкафу",
          "cupboard",
          "шкаф для посуды или вещей"
        ]
      ]
    },
    "extra-context-prepositions-place-06": {
      "practiceFocus": "между ориентирами",
      "hints": [
        [
          "аптеки",
          "pharmacy",
          "аптека"
        ],
        [
          "почта",
          "post office",
          "почта, почтовое отделение"
        ]
      ]
    },
    "extra-context-prepositions-place-07": {
      "practiceFocus": "точка или близость",
      "extraAnswers": [
        "There wasn't a soul near the entrance",
        "No one was by the entrance",
        "Nobody was by the entrance",
        "No one was near the entrance",
        "Nobody was near the entrance",
        "There wasn't anyone by the entrance",
        "There wasn't anybody by the entrance"
      ]
    },
    "extra-context-prepositions-place-08": {
      "practiceFocus": "напротив",
      "extraAnswers": [
        "We were seated opposite each other",
        "We were seated across from each other",
        "We were seated opposite one another",
        "We were seated across from one another"
      ]
    },
    "extra-context-there-is-there-are-01": {
      "practiceFocus": "несчётное: есть место",
      "hints": [
        [
          "папке",
          "folder",
          "папка"
        ],
        [
          "листа",
          "sheet",
          "лист бумаги"
        ]
      ]
    },
    "extra-context-there-is-there-are-02": {
      "practiceFocus": "отрицание: никого нет"
    },
    "extra-context-there-is-there-are-03": {
      "practiceFocus": "нет смысла",
      "hints": [
        [
          "ушёл",
          "leave",
          "уходить; о поезде — отправляться"
        ]
      ]
    },
    "extra-context-there-is-there-are-04": {
      "practiceFocus": "нет необходимости"
    },
    "extra-context-there-is-there-are-05": {
      "practiceFocus": "отрицание с несчётным"
    },
    "extra-context-there-is-there-are-06": {
      "practiceFocus": "вопрос о наличии",
      "hints": [
        [
          "выход",
          "a way out",
          "выход из сложной ситуации"
        ]
      ],
      "extraAnswers": [
        "Is there a way to resolve this situation?",
        "Is there any way to resolve this situation?",
        "Is there a way to solve this problem?",
        "Is there any solution to this problem?"
      ]
    },
    "extra-context-there-is-there-are-07": {
      "practiceFocus": "вопрос о количестве",
      "hints": [
        [
          "свободных",
          "free",
          "свободный, не занятый"
        ],
        [
          "рабочих мест",
          "desk",
          "рабочее место, письменный стол"
        ]
      ]
    },
    "extra-context-there-is-there-are-08": {
      "practiceFocus": "сообщение о присутствии",
      "extraAnswers": [
        "There is someone by the door",
        "There's someone by the door",
        "There is somebody by the door",
        "There's somebody by the door",
        "Someone is by the door",
        "Someone's by the door",
        "Somebody is by the door",
        "Somebody's by the door"
      ]
    },
    "prepositions-of-movement-new-1": {
      "practiceFocus": "boundary"
    },
    "prepositions-of-movement-new-2": {
      "practiceFocus": "boundary",
      "hints": [
        [
          "выходит",
          "climb",
          "карабкаться; здесь: выбираться"
        ]
      ]
    },
    "prepositions-of-movement-new-3": {
      "practiceFocus": "position"
    },
    "prepositions-of-movement-new-4": {
      "practiceFocus": "destination"
    },
    "prepositions-of-movement-new-5": {
      "practiceFocus": "direction",
      "hints": [
        [
          "моста",
          "bridge",
          "мост"
        ]
      ],
      "extraAnswers": [
        "in the direction of"
      ]
    },
    "prepositions-of-movement-new-6": {
      "practiceFocus": "destination"
    },
    "prepositions-of-movement-new-7": {
      "practiceFocus": "up-down"
    },
    "prepositions-of-movement-new-8": {
      "practiceFocus": "up-down",
      "hints": [
        [
          "спускается",
          "walk",
          "идти пешком"
        ]
      ]
    },
    "prepositions-of-movement-new-9": {
      "practiceFocus": "up-down",
      "extraAnswers": [
        "He is going up the stairs",
        "He's going up the stairs",
        "He goes up the stairs",
        "He is climbing the stairs",
        "He's climbing the stairs",
        "He climbs the stairs",
        "He is climbing up the stairs",
        "He's climbing up the stairs",
        "He climbs up the stairs"
      ]
    },
    "prepositions-of-movement-new-10": {
      "practiceFocus": "surface",
      "hints": [
        [
          "дивана",
          "sofa",
          "диван"
        ]
      ]
    },
    "prepositions-of-movement-new-11": {
      "practiceFocus": "surface"
    },
    "prepositions-of-movement-new-12": {
      "practiceFocus": "position"
    },
    "prepositions-of-movement-new-13": {
      "practiceFocus": "crossing"
    },
    "prepositions-of-movement-new-14": {
      "practiceFocus": "along"
    },
    "prepositions-of-movement-new-15": {
      "practiceFocus": "along",
      "extraAnswers": [
        "She is going along the river",
        "She's going along the river",
        "She goes along the river"
      ]
    },
    "prepositions-of-movement-new-16": {
      "practiceFocus": "through",
      "hints": [
        [
          "движется внутри",
          "run",
          "бежать"
        ]
      ]
    },
    "prepositions-of-movement-new-17": {
      "practiceFocus": "past",
      "hints": [
        [
          "Трамвай",
          "tram",
          "трамвай"
        ]
      ]
    },
    "prepositions-of-movement-new-18": {
      "practiceFocus": "around"
    },
    "prepositions-of-movement-new-19": {
      "practiceFocus": "through",
      "hints": [
        [
          "через тоннель",
          "tunnel",
          "тоннель"
        ]
      ]
    },
    "prepositions-of-movement-new-20": {
      "practiceFocus": "boundary",
      "hints": [
        [
          "прежде чем",
          "before",
          "прежде чем"
        ]
      ]
    },
    "prepositions-of-movement-new-21": {
      "practiceFocus": "boundary",
      "hints": [
        [
          "Принтер",
          "printer",
          "принтер"
        ]
      ]
    },
    "prepositions-of-movement-new-22": {
      "practiceFocus": "destination",
      "extraAnswers": [
        "I mailed a postcard to Lena",
        "I mailed Lena a postcard",
        "I posted a postcard to Lena",
        "I posted Lena a postcard"
      ]
    },
    "prepositions-of-movement-new-23": {
      "practiceFocus": "surface",
      "hints": [
        [
          "упал",
          "fell",
          "упал; прошедшая форма fall"
        ]
      ]
    },
    "prepositions-of-movement-new-24": {
      "practiceFocus": "surface"
    },
    "prepositions-of-movement-new-25": {
      "practiceFocus": "destination"
    },
    "prepositions-of-movement-new-26": {
      "practiceFocus": "direction",
      "hints": [
        [
          "погнал",
          "blew",
          "погнал, подул; прошедшая форма blow"
        ]
      ]
    },
    "prepositions-of-movement-new-27": {
      "practiceFocus": "crossing",
      "extraAnswers": [
        "The wind took my ticket to the other side of the street",
        "The wind swept my ticket to the other side of the street"
      ]
    },
    "prepositions-of-movement-new-28": {
      "practiceFocus": "along",
      "hints": [
        [
          "дорожки",
          "path",
          "дорожка"
        ]
      ]
    },
    "prepositions-of-movement-new-29": {
      "practiceFocus": "through",
      "hints": [
        [
          "кабель",
          "cable",
          "кабель"
        ]
      ],
      "feedback": "Through the hole — сквозь отверстие, с одной стороны на другую. Until you can see it — «пока не увидишь его»: это про время, не про путь."
    },
    "prepositions-of-movement-new-30": {
      "practiceFocus": "destination",
      "hints": [
        [
          "Лифт",
          "lift",
          "лифт"
        ]
      ]
    },
    "prepositions-of-movement-new-31": {
      "practiceFocus": "destination",
      "hints": [
        [
          "Посылка",
          "parcel",
          "посылка"
        ]
      ]
    },
    "prepositions-of-movement-new-32": {
      "practiceFocus": "past",
      "hints": [
        [
          "не застряли",
          "get stuck",
          "застрять"
        ]
      ]
    },
    "prepositions-of-movement-new-33": {
      "practiceFocus": "around",
      "hints": [
        [
          "вокруг коробки",
          "box",
          "коробка"
        ]
      ]
    },
    "prepositions-of-movement-new-34": {
      "practiceFocus": "destination"
    },
    "prepositions-of-movement-new-35": {
      "practiceFocus": "through",
      "hints": [
        [
          "поднялся",
          "rose",
          "поднялся; прошедшая форма rise"
        ]
      ]
    },
    "prepositions-of-movement-new-36": {
      "practiceFocus": "up-down",
      "hints": [
        [
          "свечи",
          "candle",
          "свеча"
        ]
      ]
    },
    "prepositions-of-movement-new-37": {
      "practiceFocus": "boundary",
      "extraAnswers": [
        "Remove the charger from the backpack",
        "Remove the charger from your backpack",
        "Take the charger out of the bag"
      ]
    },
    "prepositions-of-movement-new-38": {
      "practiceFocus": "position",
      "hints": [
        [
          "почтового ящика",
          "mailbox",
          "почтовый ящик"
        ]
      ]
    },
    "prepositions-of-movement-new-39": {
      "practiceFocus": "destination",
      "extraAnswers": [
        "Take the armchair from the kitchen to the living room",
        "Take the armchair from the kitchen into the living room"
      ]
    },
    "prepositions-of-movement-new-40": {
      "practiceFocus": "change"
    },
    "prepositions-of-movement-new-41": {
      "practiceFocus": "change",
      "hints": [
        [
          "снизились",
          "went",
          "прошедшая форма go"
        ]
      ]
    },
    "prepositions-of-movement-new-42": {
      "practiceFocus": "figurative-boundary",
      "hints": [
        [
          "попало",
          "fell",
          "прошедшая форма fall; здесь не «упало»"
        ]
      ],
      "feedback": "Fall into the wrong hands — «попасть не в те руки». Тут письмо не падает: оно оказывается у того, кому не должно было попасть. Fell — прошедшая форма fall."
    },
    "prepositions-of-movement-new-43": {
      "practiceFocus": "figurative-boundary",
      "hints": [
        [
          "столкнулись",
          "ran",
          "прошедшая форма run; здесь не «побежали»"
        ]
      ],
      "feedback": "Run into a problem — «столкнуться с проблемой»: не бежать, а неожиданно обнаружить проблему. Ran — прошедшая форма run."
    },
    "prepositions-of-movement-new-44": {
      "practiceFocus": "figurative-through",
      "hints": [
        [
          "период",
          "period",
          "период"
        ]
      ]
    },
    "prepositions-of-movement-new-45": {
      "practiceFocus": "crossing",
      "extraAnswers": [
        "The news got around the whole school",
        "The news went around the whole school",
        "The news spread all around the school"
      ]
    },
    "prepositions-of-movement-new-46": {
      "practiceFocus": "transition",
      "hints": [
        [
          "к следующему вопросу",
          "the next question",
          "следующий вопрос"
        ]
      ]
    },
    "prepositions-of-movement-new-47": {
      "practiceFocus": "figurative-boundary"
    },
    "prepositions-of-movement-new-48": {
      "practiceFocus": "position",
      "hints": [
        [
          "крыши",
          "roof",
          "крыша"
        ]
      ]
    },
    "prepositions-of-movement-new-49": {
      "practiceFocus": "figurative-through",
      "hints": [
        [
          "по шагам",
          "step by step",
          "шаг за шагом"
        ]
      ],
      "feedback": "Walk someone through — «объяснить кому-то шаг за шагом». Представь, что ведёшь человека от первого шага к последнему. Никто никуда не идёт."
    },
    "extra-context-prepositions-of-movement-new-01": {
      "practiceFocus": "figurative-across",
      "hints": [
        [
          "случайно",
          "by chance",
          "случайно"
        ]
      ]
    },
    "extra-context-prepositions-of-movement-new-02": {
      "practiceFocus": "figurative-boundary"
    },
    "extra-context-prepositions-of-movement-new-03": {
      "practiceFocus": "around",
      "hints": [
        [
          "напрямую",
          "directly",
          "напрямую"
        ]
      ]
    },
    "extra-context-prepositions-of-movement-new-04": {
      "practiceFocus": "over",
      "hints": [
        [
          "стену",
          "wall",
          "стена"
        ]
      ]
    },
    "extra-context-prepositions-of-movement-new-05": {
      "practiceFocus": "direction",
      "hints": [
        [
          "микрофону",
          "microphone",
          "микрофон"
        ]
      ]
    },
    "extra-context-prepositions-of-movement-new-06": {
      "practiceFocus": "surface",
      "hints": [
        [
          "плиты",
          "stove",
          "плита"
        ]
      ]
    },
    "extra-context-prepositions-of-movement-new-07": {
      "practiceFocus": "along",
      "extraAnswers": [
        "I walked along the seaside",
        "I went for a walk along the shore by the sea"
      ]
    },
    "extra-context-prepositions-of-movement-new-08": {
      "practiceFocus": "figurative-review",
      "hints": [
        [
          "На встрече",
          "at the meeting",
          "на встрече"
        ]
      ]
    }
  },
  "links": {
    "comparison": [
      [
        "take your time",
        "не торопиться",
        ""
      ],
      [
        "get something out of the way",
        "разделаться с чем-то, чтобы оно больше не мешало",
        "get it out of the way"
      ],
      [
        "check with someone",
        "уточнить у кого-то",
        "check with Lea"
      ],
      [
        "in fact",
        "на самом деле",
        ""
      ]
    ],
    "like-would-like": [
      [
        "call it a day",
        "закончить на сегодня",
        "calling it a day"
      ],
      [
        "start over",
        "начать сначала",
        ""
      ],
      [
        "take a break",
        "сделать перерыв",
        ""
      ],
      [
        "put something off",
        "отложить что-то",
        "put it off|put this off"
      ]
    ],
    "present-continuous-now": [
      [
        "keep an eye on",
        "присматривать за | следить за",
        "keeping an eye on|kept an eye on"
      ],
      [
        "get through to",
        "дозвониться до",
        "getting through to|got through to"
      ],
      [
        "deal with",
        "иметь дело с | работать с",
        "dealing with|dealt with"
      ]
    ],
    "future-will-going-to": [
      [
        "keep in touch",
        "поддерживать связь",
        "keeping in touch|kept in touch"
      ],
      [
        "watch out",
        "берегись | осторожно",
        ""
      ],
      [
        "stick to a budget",
        "придерживаться бюджета",
        "stick to my budget|stick to our budget"
      ]
    ],
    "prepositions-place": [
      [
        "stand out",
        "выделяться, бросаться в глаза",
        "stood out|stands out"
      ],
      [
        "not a soul",
        "ни души",
        ""
      ]
    ],
    "there-is-there-are": [
      [
        "sort out",
        "уладить, разобраться",
        "sorted it out|sort it out"
      ],
      [
        "a way out",
        "выход из сложной ситуации",
        ""
      ]
    ],
    "prepositions-of-movement-new": [
      [
        "voice message",
        "голосовое сообщение",
        "voice messages"
      ],
      [
        "book club",
        "книжный клуб",
        "book clubs"
      ],
      [
        "go over something",
        "просмотреть, проверить",
        "go over the list|went over the list|go over the plan|went over the plan"
      ],
      [
        "turn into something",
        "превратиться во что-либо",
        "turn into a book club|turned into a book club"
      ],
      [
        "battery use",
        "расход батареи",
        "battery usage"
      ],
      [
        "fall into the wrong hands",
        "попасть не в те руки",
        "fell into the wrong hands|falls into the wrong hands"
      ],
      [
        "walk someone through",
        "пошагово объяснить или показать",
        "walk me through|walk you through|walked me through|walked you through"
      ],
      [
        "come across something",
        "наткнуться на что-либо, случайно найти",
        "came across an old voice message|come across an old voice message"
      ],
      [
        "go down",
        "снижаться, уменьшаться",
        "went down|going down|goes down"
      ],
      [
        "go up",
        "расти, повышаться",
        "went up|going up|goes up"
      ]
    ]
  },
  "additions": [
    {
      "id": "movement-mix-01",
      "mode": "choice",
      "practiceFocus": "through",
      "instruction": "Выбери только предлог или частицу",
      "material": "The signal goes ___ the glass.",
      "translation": "Сигнал проходит сквозь стекло, а не обходит его.",
      "answer": "through",
      "answers": [
        "through"
      ],
      "options": [
        "through",
        "around",
        "past"
      ],
      "choice_feedback": {
        "around": "Around — в обход стекла.",
        "past": "Past — мимо стекла."
      },
      "feedback_explanation": "Сигнал проходит прямо через толщу стекла: through.",
      "correct_sentence": "The signal goes through the glass.",
      "correct_display": "The signal goes through the glass.",
      "word_hints": [
        [
          "Сигнал",
          "signal",
          "сигнал"
        ]
      ],
      "explain_skip": true
    },
    {
      "id": "movement-mix-02",
      "mode": "choice",
      "practiceFocus": "figurative-through",
      "instruction": "Выбери только предлог или частицу",
      "material": "Can I walk you ___ the settings?",
      "translation": "Могу я пошагово показать тебе настройки?",
      "answer": "through",
      "answers": [
        "through"
      ],
      "options": [
        "across",
        "through",
        "past"
      ],
      "choice_feedback": {
        "across": "Across — с одной стороны на другую в пространстве.",
        "past": "Past — мимо."
      },
      "feedback_explanation": "Walk someone through — показать кому-то, что делать, шаг за шагом.",
      "correct_sentence": "Can I walk you through the settings?",
      "correct_display": "Can I walk you through the settings?",
      "word_hints": [
        [
          "настройки",
          "settings",
          "настройки"
        ]
      ],
      "explain_skip": true,
      "study_expressions": [
        [
          "walk someone through",
          "пошагово объяснить или показать"
        ]
      ]
    },
    {
      "id": "movement-mix-03",
      "mode": "choice",
      "practiceFocus": "over",
      "instruction": "Выбери только предлог или частицу",
      "material": "The drone flies ___ the wires.",
      "translation": "Дрон летит поверх проводов и не касается их.",
      "answer": "over",
      "answers": [
        "over"
      ],
      "options": [
        "through",
        "under",
        "over"
      ],
      "choice_feedback": {
        "through": "Through — сквозь или между проводами.",
        "under": "Under — под проводами."
      },
      "feedback_explanation": "Over здесь значит «над»: дрон летит выше проводов.",
      "correct_sentence": "The drone flies over the wires.",
      "correct_display": "The drone flies over the wires.",
      "word_hints": [
        [
          "проводов",
          "wires",
          "провода"
        ]
      ],
      "explain_skip": true
    },
    {
      "id": "movement-mix-04",
      "mode": "choice",
      "practiceFocus": "figurative-review",
      "instruction": "Выбери только предлог или частицу",
      "material": "Let’s go ___ the list again before we send it.",
      "translation": "Давай ещё раз проверим список перед отправкой.",
      "answer": "over",
      "answers": [
        "over",
        "through"
      ],
      "options": [
        "over",
        "past",
        "off"
      ],
      "choice_feedback": {
        "past": "Past — мимо, без проверки.",
        "off": "Go off здесь не значит «проверить»."
      },
      "feedback_explanation": "Go over the list — ещё раз просмотреть и проверить список.",
      "correct_sentence": "Let’s go over the list again before we send it.",
      "correct_display": "Let’s go over the list again before we send it.",
      "word_hints": [
        [
          "список",
          "list",
          "список"
        ]
      ],
      "explain_skip": true,
      "study_expressions": [
        [
          "go over something",
          "просмотреть, проверить"
        ]
      ]
    },
    {
      "id": "movement-mix-05",
      "mode": "choice",
      "practiceFocus": "crossing",
      "instruction": "Выбери только предлог или частицу",
      "material": "The magnet slid ___ the table from one edge to the other.",
      "translation": "Магнит скользнул по столу с одного края на другой.",
      "answer": "across",
      "answers": [
        "across"
      ],
      "options": [
        "off",
        "across",
        "around"
      ],
      "choice_feedback": {
        "off": "Off — со стола. Магнит не упал.",
        "around": "Around — вокруг стола."
      },
      "feedback_explanation": "Across — поперёк поверхности, от одного края до другого.",
      "correct_sentence": "The magnet slid across the table from one edge to the other.",
      "correct_display": "The magnet slid across the table from one edge to the other.",
      "word_hints": [
        [
          "скользнул",
          "slid",
          "скользнул; прошедшая форма slide"
        ],
        [
          "края",
          "edge",
          "край"
        ]
      ],
      "explain_skip": true
    },
    {
      "id": "movement-mix-06",
      "mode": "choice",
      "practiceFocus": "figurative-across",
      "instruction": "Выбери только предлог или частицу",
      "material": "I came ___ an old voice message.",
      "translation": "Я случайно наткнулась на старое голосовое сообщение.",
      "answer": "across",
      "answers": [
        "across"
      ],
      "options": [
        "into",
        "along",
        "across"
      ],
      "choice_feedback": {
        "into": "Come into не значит «случайно найти».",
        "along": "Along — вдоль, а come along здесь не подходит."
      },
      "feedback_explanation": "Come across — случайно найти то, что не искали.",
      "correct_sentence": "I came across an old voice message.",
      "correct_display": "I came across an old voice message.",
      "word_hints": [
        [
          "голосовое сообщение",
          "voice message",
          "голосовое сообщение"
        ]
      ],
      "explain_skip": true,
      "study_expressions": [
        [
          "come across something",
          "случайно найти, наткнуться"
        ]
      ]
    },
    {
      "id": "movement-mix-07",
      "mode": "choice",
      "practiceFocus": "boundary",
      "instruction": "Выбери только предлог или частицу",
      "material": "The ball rolled ___ the empty box and stayed there.",
      "translation": "Мяч закатился в пустую коробку и остался внутри.",
      "answer": "into",
      "answers": [
        "into"
      ],
      "options": [
        "into",
        "out",
        "past"
      ],
      "choice_feedback": {
        "out": "Out — наружу, а мяч оказался внутри.",
        "past": "Past — мимо коробки."
      },
      "feedback_explanation": "Into показывает, что мяч был снаружи, а оказался внутри.",
      "correct_sentence": "The ball rolled into the empty box and stayed there.",
      "correct_display": "The ball rolled into the empty box and stayed there.",
      "word_hints": [
        [
          "закатился",
          "rolled",
          "катился; прошедшая форма roll"
        ]
      ],
      "explain_skip": true
    },
    {
      "id": "movement-mix-08",
      "mode": "choice",
      "practiceFocus": "figurative-boundary",
      "instruction": "Выбери только предлог или частицу",
      "material": "Our chat turned ___ a book club.",
      "translation": "Наш чат превратился в клуб любителей книг.",
      "answer": "into",
      "answers": [
        "into"
      ],
      "options": [
        "onto",
        "into",
        "through"
      ],
      "choice_feedback": {
        "onto": "Onto — на поверхность, не про превращение.",
        "through": "Through — сквозь или по шагам."
      },
      "feedback_explanation": "Turn into — «превратиться в»: чат был одним, а стал другим.",
      "correct_sentence": "Our chat turned into a book club.",
      "correct_display": "Our chat turned into a book club.",
      "word_hints": [
        [
          "клуб любителей книг",
          "book club",
          "книжный клуб"
        ]
      ],
      "explain_skip": true,
      "study_expressions": [
        [
          "turn into something",
          "превратиться во что-либо"
        ]
      ]
    },
    {
      "id": "movement-mix-09",
      "mode": "choice",
      "practiceFocus": "destination",
      "instruction": "Выбери только предлог или частицу",
      "material": "Forward the voice message ___ Olya.",
      "translation": "Перешли голосовое сообщение Оле.",
      "answer": "to",
      "answers": [
        "to"
      ],
      "options": [
        "from",
        "past",
        "to"
      ],
      "choice_feedback": {
        "from": "From — от Оли, а сообщение отправляют ей.",
        "past": "Past — мимо, не получатель."
      },
      "feedback_explanation": "To указывает получателя: сообщение отправляют Оле.",
      "correct_sentence": "Forward the voice message to Olya.",
      "correct_display": "Forward the voice message to Olya.",
      "word_hints": [
        [
          "Перешли",
          "forward",
          "переслать"
        ],
        [
          "голосовое сообщение",
          "voice message",
          "голосовое сообщение"
        ]
      ],
      "explain_skip": true
    },
    {
      "id": "movement-mix-10",
      "mode": "choice",
      "practiceFocus": "change",
      "instruction": "Выбери только предлог или частицу",
      "material": "Sales went ___ from 30 to 50 orders.",
      "translation": "Продажи выросли с 30 до 50 заказов.",
      "answer": "up",
      "answers": [
        "up"
      ],
      "options": [
        "up",
        "down",
        "out"
      ],
      "choice_feedback": {
        "down": "Down — снизились, но здесь число стало больше.",
        "out": "Went out не означает рост числа."
      },
      "feedback_explanation": "Go up — расти, повышаться: заказов стало больше.",
      "correct_sentence": "Sales went up from 30 to 50 orders.",
      "correct_display": "Sales went up from 30 to 50 orders.",
      "word_hints": [
        [
          "заказов",
          "orders",
          "заказы"
        ]
      ],
      "explain_skip": true,
      "study_expressions": [
        [
          "go up",
          "расти, повышаться"
        ]
      ]
    },
    {
      "id": "movement-mix-11",
      "mode": "choice",
      "practiceFocus": "change",
      "instruction": "Выбери только предлог или частицу",
      "material": "Battery use went ___ after the update.",
      "translation": "После обновления расход батареи снизился.",
      "answer": "down",
      "answers": [
        "down"
      ],
      "options": [
        "up",
        "down",
        "out"
      ],
      "choice_feedback": {
        "up": "Up — вырос, но здесь расход стал меньше.",
        "out": "Went out не означает снижение расхода."
      },
      "feedback_explanation": "Go down — снижаться: теперь батарея расходуется медленнее.",
      "correct_sentence": "Battery use went down after the update.",
      "correct_display": "Battery use went down after the update.",
      "word_hints": [
        [
          "расход батареи",
          "battery use",
          "расход батареи"
        ],
        [
          "обновления",
          "update",
          "обновление"
        ]
      ],
      "explain_skip": true,
      "study_expressions": [
        [
          "go down",
          "снижаться, уменьшаться"
        ]
      ]
    },
    {
      "id": "movement-mix-12",
      "mode": "choice",
      "practiceFocus": "along",
      "instruction": "Выбери только предлог или частицу",
      "material": "The water runs ___ the edge of the roof.",
      "translation": "Вода течёт вдоль края крыши, не переливаясь через него.",
      "answer": "along",
      "answers": [
        "along"
      ],
      "options": [
        "off",
        "across",
        "along"
      ],
      "choice_feedback": {
        "off": "Off — с крыши. Вода пока не падает.",
        "across": "Across — поперёк, а вода движется по линии края."
      },
      "feedback_explanation": "Along показывает путь вдоль линии, здесь — вдоль края крыши.",
      "correct_sentence": "The water runs along the edge of the roof.",
      "correct_display": "The water runs along the edge of the roof.",
      "word_hints": [
        [
          "края",
          "edge",
          "край"
        ],
        [
          "крыши",
          "roof",
          "крыша"
        ]
      ],
      "explain_skip": true
    }
  ]
};
  const byId=new Map(window.TRAINING_TOPICS.flatMap(t=>t.exercises).map(q=>[q.id,q]));
  for(const [id,p] of Object.entries(patch.exercises)){
    const q=byId.get(id);if(!q)continue;
    if(p.practiceFocus)q.practiceFocus=p.practiceFocus;
    if(p.hints){
      const hints=new Map((q.word_hints||[]).map(h=>[h[0],h]));
      for(const h of p.hints)hints.set(h[0],h);
      q.word_hints=[...hints.values()];
    }
    if(p.extraAnswers?.length){
      if(q.mode==='full')q.full_translation_accepted_answers=[...new Set([...(q.full_translation_accepted_answers||q.accepted_alternatives||[]),...p.extraAnswers])];
      else q.answers=[...new Set([...q.answers,...p.extraAnswers])];
    }
    if(p.feedback)q.feedback_explanation=p.feedback;
  }
  const motion=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-of-movement-new');
  motion?.exercises.push(...patch.additions);
  window.KokoraPracticeWordLinks=patch.links;
})();

/* Support vocabulary for complete translations. Keep these separate from gap
   hints: what is useful in a full sentence can be the answer in a gap. */
(() => {
  const fullSupport = {
    'prepositions-17': [['висит','hang','висеть','Если важно только расположение, достаточно The picture is …']],
    'prepositions-place-9': [['стоят','be','находиться','В этом предложении достаточно are: The cups are …']],
    'prepositions-place-10': [['висят','be','находиться','В этом предложении достаточно is: The clock is …']],
    'prepositions-place-12': [['стоят','be','находиться','В этом предложении достаточно are: The plates are …']],
    'prepositions-place-32': [['чувствует себя','feel','чувствовать себя']],
    'extra-context-prepositions-place-07': [['У входа','entrance','вход']],
    'extra-context-prepositions-place-08': [['сидели','sat','сидели'],['друга','each other','друг друга']],
    'prepositions-4': [['следующей неделе','next week','на следующей неделе']],
    'prepositions-time-4': [['обеденный перерыв','lunchtime','обеденное время']],
    'prepositions-time-12': [['день рождения','birthday','день рождения']],
    'prepositions-time-17': [['приедет','come / arrive','приехать']],
    'prepositions-time-24': [['Не шумите','keep quiet','не шумите; соблюдайте тишину']],
    'prepositions-time-30': [['отчёт','report','отчёт']],
    'prepositions-time-38': [['фильмы','films / movies','фильмы']],
    'new-time-10': [['телефоном','phone','телефон']],
    'time-mix-14': [['разговаривали','talk','разговаривать']],
    'comparison-7': [['внимательнее','carefully','внимательно']],
    'comparison-10': [['участников','runners','бегуны; участники забега']],
    'comparison-context-13': [['усерднее','hard','усердно']],
    'comparison-context-15': [['аккуратнее','carefully','аккуратно']],
    'new-comparison-07': [['шире','wide','широкий']],
    'new-comparison-09': [['счастливее','happy','счастливый']],
    'extra-context-comparison-07': [['раньше','early / soon','рано / скоро; earlier / sooner — раньше'],['лучше','better','лучше']],
    'extra-context-comparison-08': [['как можно скорее','as soon as possible','как можно скорее']],
    'extra-context-like-would-like-07': [['проверила','check','проверить']],
    'extra-context-like-would-like-08': [['завтра','tomorrow','завтра']],
    'present-continuous-now-T02': [['смотрим телевизор','watch TV','смотреть телевизор']],
    'extra-context-present-continuous-now-06': [['имею дела с','deal with','иметь дело с']],
    'extra-context-present-continuous-now-08': [['шёл дождь','rain','идти (о дожде)','Здесь дождь передаётся глаголом rain; предложение начинается с it.']],
    'future-will-going-to-F35': [['приготовить ужин','cook dinner','приготовить ужин']],
    'future-will-going-to-F36': [['купить билет','buy a ticket','купить билет']],
    'future-will-going-to-F40': [['Посмотри на','look at','посмотри на'],['пойдёт дождь','rain','идти (о дожде)','В английском для погоды используем it.']],
    'extra-context-future-will-going-to-06': [
      ['Не волнуйся','don’t worry','не волнуйся'],
      ['присмотрю за','look after','присмотреть за','Здесь также подойдёт take care of.'],
      ['твоей собакой','your dog','твоя собака']
    ],
    'extra-context-future-will-going-to-08': [
      ['Как думаешь','do you think','как думаешь'],
      ['поддерживать связь','keep in touch','поддерживать связь']
    ],
    'there-is-there-are-T01': [['лежит','be','находиться','В таком задании «лежит» отдельно не переводим.']],
    'there-is-there-are-T06': [['парк','park','парк']],
    'extra-context-there-is-there-are-06': [['выход','a way out','выход из ситуации']],
    'extra-context-there-is-there-are-08': [['двери','door','дверь']],
    'prepositions-of-movement-new-6': [['домой','home','домой']],
    'prepositions-of-movement-new-19': [['пробегает','run','бежать']],
    'prepositions-of-movement-new-27': [['улицы','street','улица']],
    'prepositions-of-movement-new-45': [['школе','school','школа']],
    'extra-context-prepositions-of-movement-new-07': [['прошлась','walked','прошлась; шла пешком']]
  };
  const omitFull = {
    'prepositions-of-movement-new-19':['через тоннель'],
    'prepositions-of-movement-new-9':['поднимается']
  };
  const qById = new Map(window.TRAINING_TOPICS.flatMap(t=>t.exercises).map(q=>[q.id,q]));
  for (const [id, additions] of Object.entries({...fullSupport,'prepositions-of-movement-new-9':[['поднимается','walk','идти пешком']]})) {
    const q=qById.get(id);
    if(!q) continue;
    const prompt=q.full_translation_prompt||q.russian;
    if(!prompt) continue;
    const original=(q.word_hints||[]).filter(([surface])=>
      prompt.includes(surface) && !omitFull[id]?.includes(surface) &&
      !additions.some(([phrase])=>phrase.includes(surface)));
    q.full_word_hints=[...additions,...original];
  }
})();

/* Beginner wording for the full grammar bank. Existing IDs and modes keep their progress. */
(() => {
  const patches={
    "comparison-context-11": {"material":"The weather is ___ today than yesterday.","correct_sentence":"The weather is worse today than yesterday.","correct_display":"The weather is worse today than yesterday.","full_translation_answer":"The weather is worse today than yesterday.","full_translation_accepted_answers":["The weather is worse today than it was yesterday.","Today the weather is worse than yesterday.","Today the weather is worse than it was yesterday."],"feedback_explanation":"У bad особая сравнительная форма worse («хуже»). Than вводит то, с чем сравниваем.","explanation":"У bad особая сравнительная форма worse («хуже»). Than вводит то, с чем сравниваем."},
    "C07-1": {"material":"good → better → ___","answer":"the best","correct_sentence":"good → better → the best","correct_display":"good → better → the best","translation":"хороший → лучше → лучший","russian":"хороший → лучше → лучший","answers":["the best"],"feedback_explanation":"У good особая превосходная форма best, «лучший». В этой цепочке ставим the: the best.","scene":null,"feedback_image":null},
    "new-comparison-05": {"material":"This film is ___ than that one.","correct_sentence":"This film is worse than that one.","correct_display":"This film is worse than that one.","translation":"Этот фильм хуже того.","russian":"Этот фильм хуже того.","original_prompt":"This film is ___ than that one.","word_hints":[["фильм","film","фильм"],["хуже","bad","плохой"]]},
    "new-comparison-06": {"word_hints":[["торт","cake","торт"]]},
    "extra-context-comparison-01": {"material":"This street is ___ than that one.","correct_sentence":"This street is shorter than that one.","correct_display":"This street is shorter than that one.","translation":"Эта улица короче той.","word_hints":[["улица","street","улица"],["короче","short","короткий"]],"feedback_explanation":"Сравниваем две улицы: short → shorter. Than значит «чем».","choice_feedback":{"shortest":"Shortest — «самый короткий». Здесь улицы сравнивают между собой.","short":"Short — «короткий». Здесь нужно «короче»: shorter."}},
    "extra-context-comparison-02": {"material":"Math is ___ subject at school.","correct_sentence":"Math is the most difficult subject at school.","correct_display":"Math is the most difficult subject at school.","translation":"Математика — самый сложный предмет в школе.","word_hints":[["Математика","math","математика"],["предмет","subject","учебный предмет"]],"feedback_explanation":"Самый сложный — the most difficult.","choice_feedback":{"more difficult":"Это «сложнее», а не «самый сложный».","the more difficult than":"После than нужно назвать, с чем сравниваем. Здесь нужен самый сложный предмет."},"study_expressions":[]},
    "extra-context-comparison-03": {"material":"Of these three rooms, this one is ___.","answer":"the least bright","correct_sentence":"Of these three rooms, this one is the least bright.","correct_display":"Of these three rooms, this one is the least bright.","translation":"Из этих трёх комнат эта наименее светлая.","answers":["the least bright"],"word_hints":[["комнат","room","комната"],["светлая","bright","светлый"]],"feedback_explanation":"The least bright — наименее светлая из всех трёх.","options":["the brightest","less bright than","the least bright"],"choice_feedback":{"less bright than":"Эта форма сравнивает с конкретной комнатой после than. Здесь выбираем из трёх.","the brightest":"Здесь речь не о самой светлой, а о наименее светлой комнате."}},
    "extra-context-comparison-04": {"material":"The new room isn't ___ the old one.","correct_sentence":"The new room isn't as bright as the old one.","correct_display":"The new room isn't as bright as the old one.","translation":"Новая комната не такая светлая, как старая.","word_hints":[["комната","room","комната"],["светлая","bright","светлый"]],"study_expressions":[]},
    "extra-context-comparison-05": {"material":"The ___ (cheap) the ticket is, the better.","correct_sentence":"The cheaper the ticket is, the better.","correct_display":"The cheaper the ticket is, the better.","translation":"Чем дешевле билет, тем лучше.","word_hints":[["билет","ticket","билет"]],"feedback_explanation":"The cheaper …, the better — «чем дешевле …, тем лучше»."},
    "extra-context-comparison-06": {"material":"This sofa is ___ (comfortable) than that one.","correct_sentence":"This sofa is more comfortable than that one.","correct_display":"This sofa is more comfortable than that one.","translation":"Этот диван удобнее того.","word_hints":[["диван","sofa","диван"]],"feedback_explanation":"Для comfortable используем more comfortable — «удобнее». Than значит «чем»."},
    "extra-context-comparison-08":{"material":"Позвони мне как можно скорее.","answer":"Call me as soon as possible.","correct_sentence":"Call me as soon as possible.","correct_display":"Call me as soon as possible.","answers":["Call me as soon as possible.","Call me as soon as you can.","Please call me as soon as possible.","Please call me as soon as you can.","Phone me as soon as possible.","Phone me as soon as you can.","Give me a call as soon as possible.","Give me a call as soon as you can.","Call me as quickly as possible.","Call me as soon as you possibly can."],"full_translation_prompt":"Позвони мне как можно скорее.","full_translation_answer":"Call me as soon as possible.","full_translation_accepted_answers":["Call me as soon as you can.","Please call me as soon as possible.","Please call me as soon as you can.","Phone me as soon as possible.","Phone me as soon as you can.","Give me a call as soon as possible.","Give me a call as soon as you can.","Call me as quickly as possible.","Call me as soon as you possibly can."],"word_hints":[["Позвони","call","позвонить"],["как можно скорее","as soon as possible","как можно скорее"]],"full_word_hints":[["Позвони","call","позвонить"],["как можно скорее","as soon as possible","как можно скорее"]],"feedback_explanation":"As soon as possible — «как можно скорее». As soon as you can — «как только сможешь». Это готовые обороты, а не сравнение двух предметов."},
    "extra-context-like-would-like-01": {"material":"I ___ like reading now.","correct_sentence":"I feel like reading now.","correct_display":"I feel like reading now.","translation":"Мне сейчас хочется почитать.","word_hints":[["почитать","read","читать"]],"feedback_explanation":"Feel like + действие с -ing значит «хочется сделать сейчас».","choice_feedback":{"would":"После would like нужно to read, а здесь reading.","do":"I do like reading — «мне правда нравится читать», а не «хочется сейчас»."},"study_expressions":[]},
    "extra-context-like-would-like-02": {"material":"___ to help you with the boxes?","correct_sentence":"Would you like me to help you with the boxes?","correct_display":"Would you like me to help you with the boxes?","word_hints":[["помогла","help","помочь"],["коробками","box","коробка"]],"feedback_explanation":"Would you like me to help? — «Хочешь, чтобы я помогла?»","study_expressions":[]},
    "extra-context-like-would-like-03": {"material":"We can eat here if ___.","correct_sentence":"We can eat here if you like.","correct_display":"We can eat here if you like.","translation":"Можем поесть здесь, если хочешь.","word_hints":[["поесть","eat","есть"],["здесь","here","здесь"]],"feedback_explanation":"If you like — «если хочешь»."},
    "extra-context-like-would-like-04": {"material":"I'd like ___ (she) to stay.","correct_sentence":"I'd like her to stay.","correct_display":"I'd like her to stay.","translation":"Мне хотелось бы, чтобы она осталась.","word_hints":[["осталась","stay","остаться"]],"feedback_explanation":"После would like нужна форма her, не she: I’d like her to stay."},
    "extra-context-like-would-like-05": {"material":"I'd like ___ (watch) a film.","answer":"to watch","correct_sentence":"I'd like to watch a film.","correct_display":"I'd like to watch a film.","translation":"Я хотел(а) бы посмотреть фильм.","answers":["to watch"],"word_hints":[["фильм","film","фильм"]],"feedback_explanation":"После would like ставим to перед действием: would like to watch."},
    "extra-context-like-would-like-06": {"material":"I don't feel like ___ (cook) today.","answer":"cooking","correct_sentence":"I don't feel like cooking today.","correct_display":"I don't feel like cooking today.","translation":"Сегодня мне не хочется готовить.","answers":["cooking"],"word_hints":[["Сегодня","today","сегодня"]],"feedback_explanation":"После feel like используем форму с -ing: cooking."},
    "extra-context-like-would-like-07": {"material":"Хочешь, чтобы я открыла окно?","answer":"Would you like me to open the window?","correct_sentence":"Would you like me to open the window?","correct_display":"Would you like me to open the window?","answers":["Would you like me to open the window?","Do you want me to open the window?","Shall I open the window?"],"full_translation_prompt":"Хочешь, чтобы я открыла окно?","full_translation_answer":"Would you like me to open the window?","full_translation_accepted_answers":["Do you want me to open the window?","Shall I open the window?"],"word_hints":[["открыла","open","открыть"],["окно","window","окно"]],"full_word_hints":[["открыла","open","открыть"],["окно","window","окно"]],"feedback_explanation":"Would you like me to open the window? — вежливое предложение открыть окно."},
    "extra-context-like-would-like-08": {"material":"Если хочешь, можем поиграть в карты.","answer":"We can play cards if you like.","correct_sentence":"We can play cards if you like.","correct_display":"We can play cards if you like.","answers":["We can play cards if you like.","If you like, we can play cards.","We can play cards if you want.","If you want, we can play cards.","We can play cards if you'd like.","If you'd like, we can play cards.","We can play cards if you want to.","If you want to, we can play cards."],"full_translation_prompt":"Если хочешь, можем поиграть в карты.","full_translation_answer":"We can play cards if you like.","full_translation_accepted_answers":["If you like, we can play cards.","We can play cards if you want.","If you want, we can play cards.","We can play cards if you'd like.","If you'd like, we can play cards.","We can play cards if you want to.","If you want to, we can play cards."],"word_hints":[["поиграть","play","играть"],["карты","cards","карты"]],"full_word_hints":[["поиграть","play","играть"],["карты","cards","карты"]],"feedback_explanation":"If you like значит «если хочешь». Можно также сказать if you want.","study_expressions":[]},
    "there-is-there-are-C13": {"translation":"В саду есть собака. Она под деревом.","feedback_explanation":"Собаку уже назвали. Во второй фразе говорим, где она: The dog is under the tree."},
    "there-is-there-are-G12": {"material":"There is an armchair in the room. The armchair ___ by the window.","correct_sentence":"There is an armchair in the room. The armchair is by the window.","correct_display":"There is an armchair in the room. The armchair is by the window.","translation":"В комнате есть кресло. Оно у окна.","word_hints":[["комнате","room","комната"],["кресло","armchair","кресло"],["окна","window","окно"]],"feedback_explanation":"Сначала говорим, что в комнате есть кресло: there is. Потом показываем, где оно: the armchair is."},
    "there-is-there-are-T08": {"material":"Сколько книг в сумке?","answer":"How many books are there in the bag?","correct_sentence":"How many books are there in the bag?","correct_display":"How many books are there in the bag?","answers":["How many books are there in the bag?"],"full_translation_prompt":"Сколько книг в сумке?","full_translation_answer":"How many books are there in the bag?","word_hints":[["книг","book","книга"],["сумке","bag","сумка"]],"feedback_explanation":"Книги можно посчитать, поэтому how many. В вопросе are стоит перед there."},
    "there-is-there-are-T10": {"material":"На стуле лежит куртка.","answer":"There is a jacket on the chair.","correct_sentence":"There is a jacket on the chair.","correct_display":"There is a jacket on the chair.","answers":["There is a jacket on the chair.","There's a jacket on the chair."],"full_translation_prompt":"На стуле лежит куртка.","full_translation_answer":"There is a jacket on the chair.","full_translation_accepted_answers":["There's a jacket on the chair."],"word_hints":[["стуле","chair","стул"],["куртка","jacket","куртка"]],"feedback_explanation":"Куртка одна. Чтобы сказать, что она есть на стуле, начинаем с there is."},
    "extra-context-there-is-there-are-01": {"material":"There ___ some room in the bag for a book.","correct_sentence":"There is some room in the bag for a book.","correct_display":"There is some room in the bag for a book.","translation":"В сумке есть место для книги.","word_hints":[["сумке","bag","сумка"],["книги","book","книга"]],"feedback_explanation":"Room здесь означает свободное место. Его не считаем, поэтому there is.","choice_feedback":{"are":"Room здесь означает место, а не несколько комнат. Нужна форма is.","have":"В конструкции there is говорим, что что-то есть. Have здесь не подходит."}},
    "extra-context-there-is-there-are-03": {"material":"There is no point ___ arguing.","correct_sentence":"There is no point in arguing.","correct_display":"There is no point in arguing.","translation":"Спорить нет смысла.","word_hints":[["Спорить","argue","спорить"]],"feedback_explanation":"No point in + действие с -ing означает «нет смысла что-либо делать»."},
    "extra-context-there-is-there-are-04": {"material":"There is no need ___ call.","correct_sentence":"There is no need to call.","correct_display":"There is no need to call.","translation":"Не нужно звонить.","word_hints":[["звонить","call","звонить"]],"feedback_explanation":"После no need ставим to перед действием: no need to call.","study_expressions":[["there is no need to","нет необходимости что-либо делать"]]},
    "extra-context-there-is-there-are-05": {"material":"There ___ any coffee in the cup.","translation":"В чашке нет кофе.","correct_sentence":"There isn't any coffee in the cup.","correct_display":"There isn't any coffee in the cup.","word_hints":[["чашке","cup","чашка"]],"feedback_explanation":"Coffee здесь не считаем, поэтому «нет кофе» — there isn’t any coffee.","choice_feedback":{"aren't":"Coffee здесь не считаем. Нужна форма isn’t.","is":"Это отрицание: кофе нет, поэтому нужна форма isn’t."}},
    "extra-context-there-is-there-are-06": {"material":"В отеле есть бассейн?","answer":"Is there a pool at the hotel?","correct_sentence":"Is there a pool at the hotel?","correct_display":"Is there a pool at the hotel?","answers":["Is there a pool at the hotel?","Is there a swimming pool at the hotel?","Is there a pool in the hotel?","Is there a swimming pool in the hotel?","Is there a pool at this hotel?","Is there a swimming pool at this hotel?"],"full_translation_prompt":"В отеле есть бассейн?","full_translation_answer":"Is there a pool at the hotel?","full_translation_accepted_answers":["Is there a swimming pool at the hotel?","Is there a pool in the hotel?","Is there a swimming pool in the hotel?","Is there a pool at this hotel?","Is there a swimming pool at this hotel?"],"word_hints":[["отеле","hotel","отель"],["бассейн","pool","бассейн"]],"full_word_hints":[["отеле","hotel","отель"],["бассейн","pool","бассейн"]],"feedback_explanation":"Is there …? — «Есть ли …?» В вопросе is ставим перед there.","study_expressions":[]},
    "extra-context-there-is-there-are-07": {"material":"How many tables ___ there in the kitchen?","correct_sentence":"How many tables are there in the kitchen?","correct_display":"How many tables are there in the kitchen?","translation":"Сколько столов на кухне?","word_hints":[["столов","table","стол"],["кухне","kitchen","кухня"]],"feedback_explanation":"Tables во множественном числе, поэтому в вопросе ставим are there."},
    "present-continuous-now-C01": {"word_hints":[]},
    "present-continuous-now-C05": {"word_hints":[["Вчера","yesterday","вчера"]]},
    "present-continuous-now-C07": {"translation":"Вчера в пять он не работал. Он спал","material":"At five yesterday, he ___. He was asleep","correct_sentence":"At five yesterday, he wasn't working. He was asleep","correct_display":"At five yesterday, he wasn't working. He was asleep","feedback_explanation":"Вчера в пять — момент в прошлом. С he ставим wasn’t и глагол с -ing."},
    "present-continuous-now-F12": {"translation":"Почему они смеялись вчера в пять?","material":"Why ___ they laughing at five yesterday?","correct_sentence":"Why were they laughing at five yesterday?","correct_display":"Why were they laughing at five yesterday?","feedback_explanation":"Для вопроса о прошлом с they ставим were перед they."},
    "present-continuous-now-F15": {"translation":"Она сейчас перемешивает суп","material":"She is ___ the soup now (mix)","correct_sentence":"She is mixing the soup now","correct_display":"She is mixing the soup now","feedback_explanation":"После is в Continuous ставим глагол с -ing: mix → mixing.","word_hints":[["суп","soup","суп"]]},
    "extra-context-present-continuous-now-01": {"translation":"На этой неделе мы работаем дома","material":"We ___ at home this week","correct_sentence":"We are working at home this week","correct_display":"We are working at home this week","feedback_explanation":"Are working описывает временную ситуацию, а не только то, что происходит прямо сейчас.","word_hints":[["дома","at home","дома"],["На этой неделе","this week","на этой неделе"]],"options":["are working","are work","were working"],"choice_feedback":{"are work":"После are ставим форму с -ing: working.","were working":"Were относится к прошлому, а здесь текущая неделя."},"answer":"are working","answers":["are working"]},
    "extra-context-present-continuous-now-03": {"translation":"Я смотрела телевизор, когда ты позвонил","material":"I ___ TV when you called","correct_sentence":"I was watching TV when you called","correct_display":"I was watching TV when you called","feedback_explanation":"Was watching показывает, что я уже смотрела телевизор в момент звонка.","word_hints":[["телевизор","TV","телевизор"]],"options":["am watching","were watching","was watching"],"choice_feedback":{"am watching":"Am относится к настоящему, а звонок уже был.","were watching":"С I для Past Continuous используем was."},"answer":"was watching","answers":["was watching"],"study_expressions":[]},
    "extra-context-present-continuous-now-04": {"translation":"Пока я готовила, Сэм мыл посуду. Впиши was или were","material":"While I ___ cooking, Sam was washing the dishes","correct_sentence":"While I was cooking, Sam was washing the dishes","correct_display":"While I was cooking, Sam was washing the dishes","feedback_explanation":"Оба действия шли одновременно в прошлом. С I ставим was.","word_hints":[["мыл посуду","wash the dishes","мыть посуду"]],"study_expressions":[]},
    "extra-context-present-continuous-now-05": {"translation":"Почему ты так быстро говоришь?","material":"Why ___ so fast?","correct_sentence":"Why are you speaking so fast?","correct_display":"Why are you speaking so fast?","feedback_explanation":"В вопросе после why ставим are, затем you и глагол с -ing.","word_hints":[["быстро","fast","быстро"]]},
    "extra-context-present-continuous-now-06": {"material":"На этой неделе я не езжу на работу на автобусе. Используй Present Continuous.","correct_sentence":"I am not taking the bus to work this week","correct_display":"I am not taking the bus to work this week","answer":"I am not taking the bus to work this week","answers":["I am not taking the bus to work this week","This week, I am not taking the bus to work","This week I am not taking the bus to work","I'm not taking the bus to work this week","This week, I'm not taking the bus to work","This week I'm not taking the bus to work","I am not going to work by bus this week","This week, I am not going to work by bus","This week I am not going to work by bus","I'm not going to work by bus this week","This week, I'm not going to work by bus","This week I'm not going to work by bus","I am not going to work on a bus this week","This week, I am not going to work on a bus","This week I am not going to work on a bus","I'm not going to work on a bus this week","This week, I'm not going to work on a bus","This week I'm not going to work on a bus","I am not going to work on the bus this week","This week, I am not going to work on the bus","This week I am not going to work on the bus","I'm not going to work on the bus this week","This week, I'm not going to work on the bus","This week I'm not going to work on the bus"],"full_translation_prompt":"На этой неделе я не езжу на работу на автобусе. Используй Present Continuous.","full_translation_answer":"I am not taking the bus to work this week","full_translation_accepted_answers":["This week, I am not taking the bus to work","This week I am not taking the bus to work","I'm not taking the bus to work this week","This week, I'm not taking the bus to work","This week I'm not taking the bus to work","I am not going to work by bus this week","This week, I am not going to work by bus","This week I am not going to work by bus","I'm not going to work by bus this week","This week, I'm not going to work by bus","This week I'm not going to work by bus","I am not going to work on a bus this week","This week, I am not going to work on a bus","This week I am not going to work on a bus","I'm not going to work on a bus this week","This week, I'm not going to work on a bus","This week I'm not going to work on a bus","I am not going to work on the bus this week","This week, I am not going to work on the bus","This week I am not going to work on the bus","I'm not going to work on the bus this week","This week, I'm not going to work on the bus","This week I'm not going to work on the bus"],"feedback_explanation":"Можно и так: I’m not going to work by bus this week. Take the bus целиком значит «ехать на автобусе», поэтому by не нужно. В go to work by bus отдельно говорим, куда едем (to work — на работу) и на чём (by bus — на автобусе, без a или the). This week — «на этой неделе», без at.","word_hints":[["На этой неделе","this week","на этой неделе"],["на автобусе","by bus","на автобусе; take the bus — ехать на автобусе"],["на работу","to work","на работу"]],"full_word_hints":[["На этой неделе","this week","на этой неделе"],["на автобусе","by bus","на автобусе; take the bus — ехать на автобусе"],["на работу","to work","на работу"]],"study_expressions":[]},
    "extra-context-present-continuous-now-07": {"translation":"Ты сейчас ведёшь себя грубо","material":"You ___ rude right now","correct_sentence":"You are being rude right now","correct_display":"You are being rude right now","feedback_explanation":"Are being rude описывает поведение сейчас, а не характер человека.","word_hints":[["грубо","rude","грубый"]]},
    "future-will-going-to-F11": {"word_hints":[]},
    "future-will-going-to-F23": {"translation":"Звонят в дверь. Я открою","material":"The doorbell is ringing. I ___ open the door","correct_sentence":"The doorbell is ringing. I will open the door","correct_display":"The doorbell is ringing. I will open the door","feedback_explanation":"Решение принято прямо сейчас. После will глагол идёт без to.","word_hints":[["Звонят в дверь","the doorbell is ringing","звонят в дверь"]],"options":["will to","will","wills"],"choice_feedback":{"will to":"После will не нужно to.","wills":"Will не получает окончание -s."}},
    "future-will-going-to-F24": {"translation":"Мой план на вечер: я собираюсь заниматься","material":"My plan for tonight: I ___ study","correct_sentence":"My plan for tonight: I am going to study","correct_display":"My plan for tonight: I am going to study","feedback_explanation":"Am going to подходит для плана, который уже есть. После will не ставим to.","word_hints":[["план","plan","план"],["на вечер","for tonight","на сегодня вечером"]]},
    "future-will-going-to-F28": {"translation":"Сумка выглядит тяжёлой. Я понесу её за тебя","material":"That bag looks heavy. I ___ carry it for you","correct_sentence":"That bag looks heavy. I will carry it for you","correct_display":"That bag looks heavy. I will carry it for you","feedback_explanation":"Will подходит, когда ты предлагаешь помощь прямо сейчас.","word_hints":[["Сумка","bag","сумка"],["тяжёлой","heavy","тяжёлый"]]},
    "future-will-going-to-F29": {"translation":"У них уже есть план. Они собираются переехать в следующем месяце","material":"They have a plan. They ___ move next month","correct_sentence":"They have a plan. They are going to move next month","correct_display":"They have a plan. They are going to move next month","feedback_explanation":"Для заранее принятого плана подходит be going to. С they ставим are.","word_hints":[["переехать","move","переезжать"]]},
    "future-will-going-to-F30": {"translation":"Смотри! Стакан падает. Он разобьётся!","material":"Look! The glass is falling. It ___ break!","correct_sentence":"Look! The glass is falling. It is going to break!","correct_display":"Look! The glass is falling. It is going to break!","feedback_explanation":"Стакан уже падает: прогноз основан на том, что мы видим. С it ставим is going to.","word_hints":[["Стакан","glass","стакан"],["падает","fall","падать"]]},
    "future-will-going-to-F40": {"material":"Посмотри на небо! Сейчас пойдёт снег. Используй going to.","correct_sentence":"Look at the sky! It is going to snow","correct_display":"Look at the sky! It is going to snow","answer":"Look at the sky! It is going to snow","answers":["Look at the sky! It is going to snow","Look at the sky. It is going to snow","Look at the sky! It's going to snow","Look at the sky. It's going to snow"],"full_translation_prompt":"Посмотри на небо! Сейчас пойдёт снег. Используй going to.","full_translation_answer":"Look at the sky! It is going to snow","full_translation_accepted_answers":["Look at the sky. It is going to snow","Look at the sky! It's going to snow","Look at the sky. It's going to snow"],"feedback_explanation":"Если прогноз основан на том, что видим сейчас, естественно использовать going to. Со снегом используем it.","word_hints":[["Посмотри на небо","look at the sky","посмотри на небо"],["снег","snow","снег; идти (о снеге)"]],"full_word_hints":[["Посмотри на небо","look at the sky","посмотри на небо"],["снег","snow","снег; идти (о снеге)"]]},
    "extra-context-future-will-going-to-01": {"translation":"У нас нет молока. Я схожу в магазин","material":"We have no milk. I ___ go to the shop","correct_sentence":"We have no milk. I will go to the shop","correct_display":"We have no milk. I will go to the shop","feedback_explanation":"Will показывает решение, принятое прямо сейчас.","word_hints":[["молока","milk","молоко"],["магазин","shop","магазин"]],"study_expressions":[]},
    "extra-context-future-will-going-to-02": {"translation":"Я собираюсь покрасить свою комнату на следующей неделе. Выбери форму с going to.","material":"I ___ paint my room next week","correct_sentence":"I am going to paint my room next week","correct_display":"I am going to paint my room next week","feedback_explanation":"Для плана с I употребляем am going to и начальную форму глагола.","word_hints":[["покрасить","paint","красить"],["комнату","room","комната"]],"study_expressions":[]},
    "extra-context-future-will-going-to-03": {"translation":"Машина никак не заводится. Впиши отрицательную форму с will.","material":"The car ___ start","correct_sentence":"The car won't start","correct_display":"The car won't start","feedback_explanation":"Здесь won’t start или will not start значит «не заводится», хотя мы пытаемся.","word_hints":[["Машина","car","машина"]]},
    "extra-context-future-will-going-to-04": {"translation":"Ты идёшь домой или собираешься остаться здесь?","material":"Are you going home, or ___ here?","correct_sentence":"Are you going home, or are you going to stay here?","correct_display":"Are you going home, or are you going to stay here?","feedback_explanation":"В первой части речь о том, куда ты идёшь. Во второй в прямом вопросе ставим are перед you: are you going to stay?","word_hints":[["домой","home","домой"]],"options":["are you going to stay","you are going to stay","are you going stay"],"choice_feedback":{"you are going to stay":"В прямом вопросе are стоит перед you.","are you going stay":"Перед stay в конструкции намерения нужно to."},"answer":"are you going to stay","answers":["are you going to stay"]},
    "extra-context-future-will-going-to-05": {"translation":"Смотри! Эта коробка сейчас упадёт. Выбери am, is или are.","material":"Look! That box ___ going to fall","correct_sentence":"Look! That box is going to fall","correct_display":"Look! That box is going to fall","feedback_explanation":"С that box, то есть it, нужна форма is. Going to подходит для прогноза по тому, что видим.","word_hints":[["коробка","box","коробка"]]},
    "extra-context-future-will-going-to-06": {"material":"Обещаю, я напишу тебе завтра. Используй will.","correct_sentence":"I promise, I will write to you tomorrow","correct_display":"I promise, I will write to you tomorrow","answer":"I promise, I will write to you tomorrow","answers":["I promise, I will write to you tomorrow","I promise. I will write to you tomorrow","I promise: I will write to you tomorrow","I promise, I'll write to you tomorrow","I promise. I'll write to you tomorrow","I promise: I'll write to you tomorrow","I promise, I will write you tomorrow","I promise. I will write you tomorrow","I promise: I will write you tomorrow","I promise, I'll write you tomorrow","I promise. I'll write you tomorrow","I promise: I'll write you tomorrow","I promise you, I will write to you tomorrow","I promise you. I will write to you tomorrow","I promise you: I will write to you tomorrow","I promise you, I'll write to you tomorrow","I promise you. I'll write to you tomorrow","I promise you: I'll write to you tomorrow","I promise you, I will write you tomorrow","I promise you. I will write you tomorrow","I promise you: I will write you tomorrow","I promise you, I'll write you tomorrow","I promise you. I'll write you tomorrow","I promise you: I'll write you tomorrow"],"full_translation_prompt":"Обещаю, я напишу тебе завтра. Используй will.","full_translation_answer":"I promise, I will write to you tomorrow","full_translation_accepted_answers":["I promise. I will write to you tomorrow","I promise: I will write to you tomorrow","I promise, I'll write to you tomorrow","I promise. I'll write to you tomorrow","I promise: I'll write to you tomorrow","I promise, I will write you tomorrow","I promise. I will write you tomorrow","I promise: I will write you tomorrow","I promise, I'll write you tomorrow","I promise. I'll write you tomorrow","I promise: I'll write you tomorrow","I promise you, I will write to you tomorrow","I promise you. I will write to you tomorrow","I promise you: I will write to you tomorrow","I promise you, I'll write to you tomorrow","I promise you. I'll write to you tomorrow","I promise you: I'll write to you tomorrow","I promise you, I will write you tomorrow","I promise you. I will write you tomorrow","I promise you: I will write you tomorrow","I promise you, I'll write you tomorrow","I promise you. I'll write you tomorrow","I promise you: I'll write you tomorrow"],"feedback_explanation":"Для обещания используем will и начальную форму write.","word_hints":[["Обещаю","promise","обещать"],["напишу","write","писать"],["завтра","tomorrow","завтра"]],"full_word_hints":[["Обещаю","promise","обещать"],["напишу","write","писать"],["завтра","tomorrow","завтра"]]},
    "extra-context-future-will-going-to-07": {"translation":"Мы собираемся навестить бабушку в воскресенье. Выбери форму с going to.","material":"We ___ visit Grandma on Sunday","correct_sentence":"We are going to visit Grandma on Sunday","correct_display":"We are going to visit Grandma on Sunday","feedback_explanation":"Для плана с we используем are going to и начальную форму глагола.","word_hints":[["навестить","visit","навещать"],["в воскресенье","on Sunday","в воскресенье"]],"study_expressions":[]},
    "extra-context-future-will-going-to-08": {"material":"Они напишут нам в понедельник? Используй will.","correct_sentence":"Will they write to us on Monday?","correct_display":"Will they write to us on Monday?","answer":"Will they write to us on Monday?","answers":["Will they write to us on Monday?","Will they write us on Monday?","Will they text us on Monday?","Will they message us on Monday?"],"full_translation_prompt":"Они напишут нам в понедельник? Используй will.","full_translation_answer":"Will they write to us on Monday?","full_translation_accepted_answers":["Will they write us on Monday?","Will they text us on Monday?","Will they message us on Monday?"],"feedback_explanation":"В прямом вопросе will ставится перед подлежащим: Will they…?","word_hints":[["напишут","write to","писать кому-то"],["в понедельник","on Monday","в понедельник"]],"full_word_hints":[["напишут","write to","писать кому-то"],["в понедельник","on Monday","в понедельник"]],"study_expressions":[]},
    "prepositions-of-movement-new-3": {"translation":"Котёнок в комнате."},
    "prepositions-of-movement-new-5": {"material":"The little boat moves ___ the bridge.","translation":"Лодочка движется в сторону моста.","correct_sentence":"The little boat moves towards the bridge.","correct_display":"The little boat moves towards the bridge.","feedback_explanation":"Towards / toward — «в сторону». To тоже возможно: тогда мост назван целью.","word_hints":[["моста","bridge","мост"]]},
    "prepositions-of-movement-new-12": {"translation":"Котёнок на диване."},
    "prepositions-of-movement-new-13": {"material":"She walks ___ the bridge.","translation":"Она переходит по мосту на другую сторону.","correct_sentence":"She walks across the bridge.","correct_display":"She walks across the bridge.","feedback_explanation":"Across — с одной стороны на другую.","word_hints":[["мосту","bridge","мост"]],"choice_feedback":{"past":"Past — мимо моста.","out of":"Out of — изнутри наружу."}},
    "prepositions-of-movement-new-15": {"material":"Она идёт вдоль дороги.","answer":"She walks along the road","answers":["She walks along the road","She is walking along the road","She's walking along the road","She goes along the road","She is going along the road","She's going along the road","She walks along the street","She is walking along the street","She's walking along the street"],"correct_sentence":"She walks along the road","correct_display":"She walks along the road","feedback_explanation":"Along — вдоль, по длине дороги.","word_hints":[["идёт","walk","идти пешком"],["дороги","road","дорога"]],"full_translation_prompt":"Она идёт вдоль дороги.","full_translation_answer":"She walks along the road","full_translation_accepted_answers":["She is walking along the road","She's walking along the road","She goes along the road","She is going along the road","She's going along the road","She walks along the street","She is walking along the street","She's walking along the street"],"full_word_hints":[["идёт","walk","идти пешком"],["дороги","road","дорога"]]},
    "prepositions-of-movement-new-16": {"translation":"Котёнок пробегает через тоннель.","word_hints":[["Котёнок","kitten","котёнок"],["тоннель","tunnel","тоннель"]]},
    "prepositions-of-movement-new-19": {"material":"Поезд едет через тоннель.","answer":"The train goes through the tunnel","answers":["The train goes through the tunnel","The train is going through the tunnel","The train's going through the tunnel","The train passes through the tunnel","The train is passing through the tunnel","A train goes through the tunnel","A train is going through the tunnel","A train passes through the tunnel","A train is passing through the tunnel"],"correct_sentence":"The train goes through the tunnel","correct_display":"The train goes through the tunnel","feedback_explanation":"Through — через тоннель, внутри него.","word_hints":[["Поезд","train","поезд"],["едет","go","ехать"],["тоннель","tunnel","тоннель"]],"full_translation_prompt":"Поезд едет через тоннель.","full_translation_answer":"The train goes through the tunnel","full_translation_accepted_answers":["The train is going through the tunnel","The train's going through the tunnel","The train passes through the tunnel","The train is passing through the tunnel","A train goes through the tunnel","A train is going through the tunnel","A train passes through the tunnel","A train is passing through the tunnel"],"full_word_hints":[["Поезд","train","поезд"],["едет","go","ехать"],["тоннель","tunnel","тоннель"]]},
    "prepositions-of-movement-new-20": {"material":"Put the letter ___ the envelope.","translation":"Положи письмо в конверт.","correct_sentence":"Put the letter into the envelope.","correct_display":"Put the letter into the envelope.","feedback_explanation":"Into — снаружи внутрь, здесь в конверт.","word_hints":[["конверт","envelope","конверт"]],"choice_feedback":{"out of":"Out of — из конверта наружу.","past":"Past — мимо конверта."}},
    "prepositions-of-movement-new-21": {"material":"She takes her phone ___ her bag.","translation":"Она достаёт телефон из сумки.","correct_sentence":"She takes her phone out of her bag.","correct_display":"She takes her phone out of her bag.","feedback_explanation":"Out of — изнутри сумки наружу. From тоже значит «из», но указывает только на источник.","word_hints":[["достаёт","takes","берёт; здесь достаёт"]]},
    "prepositions-of-movement-new-23": {"material":"The cup fell ___ the table.","translation":"Чашка упала со стола.","correct_sentence":"The cup fell off the table.","correct_display":"The cup fell off the table.","feedback_explanation":"Off — с поверхности, здесь со стола.","word_hints":[["упала","fell","упала; прошедшая форма fall"]],"choice_feedback":{"onto":"Onto — на стол. Здесь она упала со стола.","into":"Into — внутрь, а не с поверхности."}},
    "prepositions-of-movement-new-24": {"material":"The book fell ___ the bed.","translation":"Книга упала на кровать.","answers":["onto","on"],"correct_sentence":"The book fell onto the bed.","correct_display":"The book fell onto the bed.","feedback_explanation":"Onto подчёркивает движение на поверхность. После fall подходит и on.","word_hints":[["упала","fell","упала; прошедшая форма fall"]]},
    "prepositions-of-movement-new-26": {"material":"The cat walks ___ the door.","translation":"Кот идёт в сторону двери.","answers":["towards","toward","to"],"correct_sentence":"The cat walks towards the door.","correct_display":"The cat walks towards the door.","feedback_explanation":"Towards / toward — в сторону. Мы не знаем, дойдёт ли кот до двери.","word_hints":[],"choice_feedback":{"out of":"Out of — изнутри наружу.","through":"Through — через дверь, а пока кот только идёт в её сторону."}},
    "prepositions-of-movement-new-27": {"material":"Она перебегает через дорогу.","answer":"She runs across the road","answers":["She runs across the road","She is running across the road","She's running across the road","She runs across the street","She is running across the street","She's running across the street","She runs to the other side of the road","She is running to the other side of the road","She runs to the other side of the street","She is running to the other side of the street"],"correct_sentence":"She runs across the road","correct_display":"She runs across the road","feedback_explanation":"Across — поперёк, с одной стороны дороги на другую.","word_hints":[["перебегает","run","бежать"],["дорогу","road","дорога"]],"full_translation_prompt":"Она перебегает через дорогу.","full_translation_answer":"She runs across the road","full_translation_accepted_answers":["She is running across the road","She's running across the road","She runs across the street","She is running across the street","She's running across the street","She runs to the other side of the road","She is running to the other side of the road","She runs to the other side of the street","She is running to the other side of the street"],"full_word_hints":[["перебегает","run","бежать"],["дорогу","road","дорога"]]},
    "prepositions-of-movement-new-28": {"material":"We walk ___ the wall.","translation":"Мы идём вдоль стены.","answers":["along"],"correct_sentence":"We walk along the wall.","correct_display":"We walk along the wall.","feedback_explanation":"Along значит «вдоль»: мы идём рядом со стеной по её длине.","word_hints":[]},
    "prepositions-of-movement-new-29": {"material":"Push the cable ___ the hole.","translation":"Протолкни кабель сквозь отверстие.","correct_sentence":"Push the cable through the hole.","correct_display":"Push the cable through the hole.","feedback_explanation":"Through the hole — сквозь отверстие, с одной стороны на другую.","word_hints":[["Протолкни","push","толкнуть"],["кабель","cable","кабель"],["отверстие","hole","отверстие"]],"choice_feedback":{"past":"Past — мимо отверстия.","around":"Around — вокруг отверстия."}},
    "prepositions-of-movement-new-30": {"material":"The bus goes ___ London to Oxford.","translation":"Автобус едет из Лондона в Оксфорд.","correct_sentence":"The bus goes from London to Oxford.","correct_display":"The bus goes from London to Oxford.","feedback_explanation":"From называет начало пути: из Лондона. To называет пункт назначения: в Оксфорд.","word_hints":[]},
    "prepositions-of-movement-new-31": {"translation":"Отправь посылку в Осло.","word_hints":[["посылку","parcel","посылка"]]},
    "prepositions-of-movement-new-32": {"material":"A bus went ___ our house. It did not stop.","translation":"Автобус проехал мимо нашего дома. Он не остановился.","correct_sentence":"A bus went past our house. It did not stop.","correct_display":"A bus went past our house. It did not stop.","feedback_explanation":"Past и by здесь означают «мимо». Автобус проехал дальше.","word_hints":[["проехал","went","поехал; прошедшая форма go"]]},
    "prepositions-of-movement-new-33": {"translation":"Оберни ленту вокруг коробки.","word_hints":[["Оберни","wrap","обернуть"],["ленту","ribbon","лента"],["коробки","box","коробка"]]},
    "prepositions-of-movement-new-35": {"material":"The light goes ___ the window.","translation":"Свет проходит сквозь окно.","answer":"through","answers":["through"],"correct_sentence":"The light goes through the window.","correct_display":"The light goes through the window.","feedback_explanation":"Through — сквозь: свет проходит с одной стороны на другую.","word_hints":[]},
    "prepositions-of-movement-new-36": {"material":"The ball rolls ___ the hill.","translation":"Мяч катится вниз по холму.","correct_sentence":"The ball rolls down the hill.","correct_display":"The ball rolls down the hill.","feedback_explanation":"Down — вниз.","word_hints":[["катится","rolls","катится"],["холму","hill","холм"]],"choice_feedback":{"off":"Off — с поверхности.","up":"Up — вверх, а мяч катится вниз."}},
    "prepositions-of-movement-new-39": {"material":"Отнеси сумку на кухню.","answer":"Take the bag to the kitchen","answers":["Take the bag to the kitchen","Take your bag to the kitchen","Take a bag to the kitchen","Carry the bag to the kitchen","Carry your bag to the kitchen","Carry a bag to the kitchen","Bring the bag to the kitchen","Bring your bag to the kitchen","Bring a bag to the kitchen","Take the bag into the kitchen","Carry the bag into the kitchen","Bring the bag into the kitchen","Take your bag into the kitchen","Carry your bag into the kitchen","Bring your bag into the kitchen","Take a bag into the kitchen","Carry a bag into the kitchen","Bring a bag into the kitchen"],"correct_sentence":"Take the bag to the kitchen","correct_display":"Take the bag to the kitchen","feedback_explanation":"To — на кухню, в пункт назначения. Into тоже подходит, если сумку заносят внутрь.","word_hints":[["Отнеси","take","отнести"],["сумку","bag","сумка"],["кухню","kitchen","кухня"]],"full_translation_prompt":"Отнеси сумку на кухню.","full_translation_answer":"Take the bag to the kitchen","full_translation_accepted_answers":["Take your bag to the kitchen","Take a bag to the kitchen","Carry the bag to the kitchen","Carry your bag to the kitchen","Carry a bag to the kitchen","Bring the bag to the kitchen","Bring your bag to the kitchen","Bring a bag to the kitchen","Take the bag into the kitchen","Carry the bag into the kitchen","Bring the bag into the kitchen","Take your bag into the kitchen","Carry your bag into the kitchen","Bring your bag into the kitchen","Take a bag into the kitchen","Carry a bag into the kitchen","Bring a bag into the kitchen"],"full_word_hints":[["Отнеси","take","отнести"],["сумку","bag","сумка"],["кухню","kitchen","кухня"]]},
    "prepositions-of-movement-new-40": {"translation":"Цены на билеты выросли.","word_hints":[["Цены на билеты","ticket prices","цены на билеты"]]},
    "prepositions-of-movement-new-41": {"material":"The price went ___.","translation":"Цена снизилась.","correct_sentence":"The price went down.","correct_display":"The price went down.","feedback_explanation":"Go down — снижаться. Went — прошедшая форма go.","word_hints":[["Цена","price","цена"]]},
    "prepositions-of-movement-new-42": {"material":"The talk turned ___ a fight.","translation":"Разговор перерос в ссору.","correct_sentence":"The talk turned into a fight.","correct_display":"The talk turned into a fight.","feedback_explanation":"Turn into — превратиться во что-то другое. Люди просто разговаривали, а потом поссорились.","word_hints":[["Разговор","talk","разговор"],["ссору","fight","ссора; также драка"]],"study_expressions":[]},
    "prepositions-of-movement-new-43": {"material":"I ran ___ a wall on my bike.","translation":"Я врезалась на велосипеде в стену.","correct_sentence":"I ran into a wall on my bike.","correct_display":"I ran into a wall on my bike.","feedback_explanation":"Into показывает, куда я ехала: прямо в стену.","word_hints":[["врезалась","ran","прошедшая форма run; здесь часть «врезался»"]],"choice_feedback":{"out of":"Out of — изнутри наружу.","past":"Past — мимо стены."}},
    "prepositions-of-movement-new-44": {"material":"We went ___ hard times.","translation":"Мы пережили трудные времена.","correct_sentence":"We went through hard times.","correct_display":"We went through hard times.","feedback_explanation":"Through здесь не про дорогу: мы прошли через трудный период.","word_hints":[["трудные времена","hard times","трудные времена"]]},
    "prepositions-of-movement-new-45": {"mode":"gap","available_modes":["gap"],"instruction":"Впиши только предлог","material":"We’re walking ___ the park","russian":"Мы идём через парк, с одной стороны на другую","translation":"Мы идём через парк, с одной стороны на другую","answer":"across","answers":["across","through","right across","right through"],"accepted_alternatives":["through","right across","right through"],"correct_sentence":"We’re walking across the park","correct_display":"We’re walking across the park","feedback_explanation":"Across уже означает «с одной стороны на другую». Through тоже подходит, если главное, что мы идём через парк.","word_hints":[],"en_word_hints":[["walking","walk","идём пешком"],["park","park","парк"]],"full_translation_prompt":null,"full_translation_answer":null,"full_translation_accepted_answers":null,"full_word_hints":null},
    "prepositions-of-movement-new-46": {"material":"Let’s go ___ the next page.","translation":"Перейдём к следующей странице.","correct_sentence":"Let’s go to the next page.","correct_display":"Let’s go to the next page.","feedback_explanation":"To — к цели. Здесь это следующая страница.","word_hints":[["следующей странице","the next page","следующая страница"]],"choice_feedback":{"from":"From — от точки, где мы начинаем.","across":"Across — поперёк, а здесь мы переходим к другой странице."}},
    "prepositions-of-movement-new-47": {"material":"We got ___ trouble. We are safe now.","translation":"Мы выбрались из беды. Теперь мы в безопасности.","answers":["out of"],"correct_sentence":"We got out of trouble. We are safe now.","correct_display":"We got out of trouble. We are safe now.","feedback_explanation":"Out of — изнутри наружу. Здесь мы вышли не из места, а из плохой ситуации.","word_hints":[["беды","trouble","беда"],["в безопасности","safe","в безопасности"]]},
    "prepositions-of-movement-new-48": {"material":"The ball is ___ the roof.","translation":"Мяч лежит на крыше.","answers":["on","on top of","up on"],"correct_sentence":"The ball is on the roof.","correct_display":"The ball is on the roof.","feedback_explanation":"On показывает, где мяч: на поверхности крыши.","word_hints":[["крыше","roof","крыша"]]},
    "prepositions-of-movement-new-49": {"material":"Read ___ the list from start to finish.","translation":"Прочитай список от начала до конца.","correct_sentence":"Read through the list from start to finish.","correct_display":"Read through the list from start to finish.","feedback_explanation":"Through может описывать путь от начала до конца, даже если никто никуда не идёт.","word_hints":[["от начала до конца","from start to finish","от начала до конца"]],"study_expressions":[]},
    "extra-context-prepositions-of-movement-new-01": {"material":"I came ___ an old photo.","translation":"Я случайно нашла старую фотографию.","correct_sentence":"I came across an old photo.","correct_display":"I came across an old photo.","feedback_explanation":"Come across — случайно найти. Came — прошедшая форма come.","word_hints":[["старую фотографию","an old photo","старая фотография"]],"study_expressions":[],"choice_feedback":{"along":"Come along — пойти вместе, не найти.","through":"Come through — пройти через что-то, не найти."}},
    "extra-context-prepositions-of-movement-new-02": {"material":"He got ___ trouble at school.","translation":"Он попал в неприятности в школе.","correct_sentence":"He got into trouble at school.","correct_display":"He got into trouble at school.","feedback_explanation":"Into обычно означает «внутрь». Здесь он попал не в место, а в неприятную ситуацию.","word_hints":[["неприятности","trouble","неприятности"]],"study_expressions":[],"choice_feedback":{"out of":"Out of значит «из»: выбраться из неприятностей.","past":"Past значит «мимо»."}},
    "extra-context-prepositions-of-movement-new-03": {"material":"We walk ___ the fence.","translation":"Мы обходим забор.","correct_sentence":"We walk around the fence.","correct_display":"We walk around the fence.","feedback_explanation":"Around / round — в обход, здесь вокруг забора.","word_hints":[["забор","fence","забор"]]},
    "extra-context-prepositions-of-movement-new-04": {"material":"Брось мяч через стену.","answer":"Throw the ball over the wall","answers":["Throw the ball over the wall","Throw a ball over the wall","Throw your ball over the wall","Toss the ball over the wall","Toss a ball over the wall","Toss your ball over the wall"],"correct_sentence":"Throw the ball over the wall","correct_display":"Throw the ball over the wall","feedback_explanation":"Over — поверх стены, с одной стороны на другую.","word_hints":[["Брось","throw","бросить"],["стену","wall","стена"]],"full_translation_prompt":"Брось мяч через стену.","full_translation_answer":"Throw the ball over the wall","full_translation_accepted_answers":["Throw a ball over the wall","Throw your ball over the wall","Toss the ball over the wall","Toss a ball over the wall","Toss your ball over the wall"],"full_word_hints":[["Брось","throw","бросить"],["стену","wall","стена"]]},
    "extra-context-prepositions-of-movement-new-05": {"material":"She walked ___ the shop.","translation":"Она пошла в сторону магазина.","answer":"towards","answers":["towards","toward","to","in the direction of"],"correct_sentence":"She walked towards the shop.","correct_display":"She walked towards the shop.","feedback_explanation":"Towards / toward — в сторону. To тоже подходит, если магазин назван целью.","word_hints":[["пошла","walked","пошла пешком; прошедшая форма walk"]],"study_expressions":[]},
    "extra-context-prepositions-of-movement-new-06": {"material":"Take the pot ___ the stove.","translation":"Убери кастрюлю с плиты.","correct_sentence":"Take the pot off the stove.","correct_display":"Take the pot off the stove.","feedback_explanation":"Off — с поверхности, здесь с плиты.","word_hints":[["кастрюлю","pot","кастрюля"],["плиты","stove","плита"]],"choice_feedback":{"onto":"Onto — на плиту.","through":"Through — сквозь."}},
    "extra-context-prepositions-of-movement-new-07": {"material":"Я гуляю вдоль реки.","answer":"I walk along the river","answers":["I walk along the river","I am walking along the river","I'm walking along the river","I take a walk along the river","I am taking a walk along the river","I'm taking a walk along the river","I go for a walk along the river","I am going for a walk along the river","I'm going for a walk along the river","I stroll along the river","I am strolling along the river","I'm strolling along the river"],"correct_sentence":"I walk along the river","correct_display":"I walk along the river","feedback_explanation":"Along — вдоль реки.","word_hints":[["гуляю","walk","гулять"],["реки","river","река"]],"full_translation_prompt":"Я гуляю вдоль реки.","full_translation_answer":"I walk along the river","full_translation_accepted_answers":["I am walking along the river","I'm walking along the river","I take a walk along the river","I am taking a walk along the river","I'm taking a walk along the river","I go for a walk along the river","I am going for a walk along the river","I'm going for a walk along the river","I stroll along the river","I am strolling along the river","I'm strolling along the river"],"full_word_hints":[["гуляю","walk","гулять"],["реки","river","река"]]},
    "extra-context-prepositions-of-movement-new-08": {"material":"Let’s go ___ the plan again.","translation":"Давай ещё раз посмотрим план.","correct_sentence":"Let’s go over the plan again.","correct_display":"Let’s go over the plan again.","feedback_explanation":"Go over the plan — просмотреть план. Go through тоже можно, особенно если идти по пунктам.","word_hints":[["ещё раз","again","ещё раз"]],"study_expressions":[],"choice_feedback":{"around":"Around — вокруг, не про проверку.","past":"Past — мимо, не про проверку."}},
    "movement-mix-01": {"material":"The sound goes ___ the wall.","translation":"Звук проходит сквозь стену.","correct_sentence":"The sound goes through the wall.","correct_display":"The sound goes through the wall.","feedback_explanation":"Through — сквозь стену, а не мимо неё.","word_hints":[["Звук","sound","звук"]],"choice_feedback":{"around":"Around — в обход стены.","past":"Past — мимо стены."}},
    "movement-mix-02": {"material":"Look ___ these photos, please.","translation":"Просмотри эти фотографии, пожалуйста.","answers":["through","over"],"correct_sentence":"Look through these photos, please.","correct_display":"Look through these photos, please.","feedback_explanation":"Look through — просмотреть фотографии одну за другой. Look over тоже подходит, если осмотреть их в целом.","word_hints":[["фотографии","photos","фотографии"]],"study_expressions":[],"choice_feedback":{"across":"Across — поперёк, с одной стороны на другую.","past":"Past — мимо."}},
    "movement-mix-03": {"material":"The bird flies ___ the roof.","translation":"Птица летит над крышей.","answers":["over","above"],"correct_sentence":"The bird flies over the roof.","correct_display":"The bird flies over the roof.","feedback_explanation":"Over / above — над крышей.","word_hints":[["крышей","roof","крыша"]],"choice_feedback":{"through":"Through — сквозь крышу.","under":"Under — под крышей."}},
    "movement-mix-04": {"material":"Read ___ your answer again.","translation":"Ещё раз просмотри свой ответ.","correct_sentence":"Read over your answer again.","correct_display":"Read over your answer again.","feedback_explanation":"Read over — перечитать, чтобы проверить. Read through тоже подходит, если читать весь ответ.","word_hints":[["свой ответ","your answer","свой ответ"]],"study_expressions":[],"choice_feedback":{"past":"Past — мимо, без проверки.","off":"Off не означает повторную проверку."}},
    "movement-mix-05": {"material":"She pushes the cup ___ the table, from one side to the other.","translation":"Она двигает чашку по столу с одного края на другой.","correct_sentence":"She pushes the cup across the table, from one side to the other.","correct_display":"She pushes the cup across the table, from one side to the other.","feedback_explanation":"Across — поперёк, от одного края до другого.","word_hints":[["двигает","pushes","двигает, толкает"]],"choice_feedback":{"off":"Off — со стола. Чашка осталась на столе.","around":"Around — вокруг стола."}},
    "movement-mix-06": {"material":"Did you come ___ my keys?","translation":"Ты случайно не нашёл мои ключи?","correct_sentence":"Did you come across my keys?","correct_display":"Did you come across my keys?","feedback_explanation":"Come across — случайно найти, не разыскивая специально.","word_hints":[["ключи","keys","ключи"]],"study_expressions":[],"choice_feedback":{"into":"Come into не значит «случайно найти».","along":"Come along — пойти вместе, не найти."}},
    "movement-mix-07": {"material":"The ball rolls ___ the box.","translation":"Мяч закатывается в коробку.","correct_sentence":"The ball rolls into the box.","correct_display":"The ball rolls into the box.","feedback_explanation":"Into — снаружи внутрь.","word_hints":[["закатывается","rolls","катится"]],"choice_feedback":{"out":"Out — наружу.","past":"Past — мимо коробки."}},
    "movement-mix-08": {"material":"Water turns ___ ice.","translation":"Вода превращается в лёд.","correct_sentence":"Water turns into ice.","correct_display":"Water turns into ice.","feedback_explanation":"Turn into — превратиться во что-то другое: вода была жидкой, а стала льдом.","word_hints":[["превращается","turns","меняется, становится другой"]],"study_expressions":[],"choice_feedback":{"onto":"Onto — на поверхность, не про превращение.","through":"Through — сквозь."}},
    "movement-mix-09": {"material":"Send the photo ___ Olya.","translation":"Отправь фото Оле.","correct_sentence":"Send the photo to Olya.","correct_display":"Send the photo to Olya.","feedback_explanation":"To показывает, кому отправить фото.","word_hints":[["Отправь","send","отправить"]],"choice_feedback":{"from":"From — от Оли, а фото отправляют ей.","past":"Past — мимо, не получатель."}},
    "movement-mix-10": {"material":"The temperature went ___.","translation":"Температура поднялась.","correct_sentence":"The temperature went up.","correct_display":"The temperature went up.","feedback_explanation":"Go up — расти, повышаться. Went — прошедшая форма go.","word_hints":[],"study_expressions":[],"choice_feedback":{"down":"Down — снизилась, а здесь температура поднялась.","out":"Went out не означает, что температура поднялась."}},
    "movement-mix-11": {"material":"The price of milk went ___.","translation":"Молоко подешевело.","correct_sentence":"The price of milk went down.","correct_display":"The price of milk went down.","feedback_explanation":"Go down — снижаться. Цена стала ниже.","word_hints":[["Молоко","milk","молоко"]],"study_expressions":[],"choice_feedback":{"up":"Up — выросла, но молоко подешевело.","out":"Went out не означает, что цена снизилась."}},
    "movement-mix-12": {"translation":"Вода течёт вдоль края крыши.","feedback_explanation":"Along — вдоль линии, здесь вдоль края крыши.","choice_feedback":{"off":"Off — с крыши. Вода не падает.","across":"Across — поперёк, а вода движется вдоль края."}},
    "prepositions-20": {"material":"I arrived ___ Paris.","correct_sentence":"I arrived in Paris.","correct_display":"I arrived in Paris.","answer":"in","answers":["in"],"feedback_explanation":"После arrive с названием города ставим in: arrive in Paris.","word_hints":[["приехал","arrive","приезжать"],["Париж","Paris","Париж"]],"russian":"Я приехал в Париж.","translation":"Я приехал в Париж.","explanation":"После arrive с названием города ставим in: arrive in Paris.","full_translation_prompt":"Я приехал в Париж.","full_translation_answer":"I arrived in Paris.","full_translation_accepted_answers":["I got to Paris","I came to Paris"],"fields":null,"instruction":"Заполни пропуск"},
    "prepositions-place-20": {"material":"The lamp is ___ the table.","correct_sentence":"The lamp is over the table.","correct_display":"The lamp is over the table.","feedback_explanation":"Over и above здесь означают «над»: лампа выше стола.","word_hints":[["Лампа","lamp","Лампа"],["столом","table","столом"]],"russian":"Лампа висит над столом.","translation":"Лампа висит над столом.","explanation":"Over и above здесь означают «над»: лампа выше стола.","full_translation_prompt":"Лампа висит над столом.","full_translation_answer":"The lamp is over the table.","full_translation_accepted_answers":["The lamp is above the table","The lamp hangs over the table","The lamp hangs above the table","The light is over the table","The light is above the table"]},
    "prepositions-place-32": {"material":"She is happy ___ friends.","correct_sentence":"She is happy among friends.","correct_display":"She is happy among friends.","answers":["among","amongst","with"],"feedback_explanation":"Among friends — «среди друзей». She is happy with friends тоже естественно: «Она счастлива, когда с друзьями».","word_hints":[["счастлива","happy","счастлива"],["друзей","friend","друг"]],"russian":"Она счастлива среди друзей.","translation":"Она счастлива среди друзей.","explanation":"Among значит «среди», когда речь о группе людей.","accepted_alternatives":["amongst","with"],"full_translation_prompt":"Она счастлива среди друзей.","full_translation_answer":"She is happy among friends.","full_translation_accepted_answers":["She is happy amongst friends","She is happy with friends","She is happy among her friends","She's happy among friends"],"full_word_hints":[["счастлива","happy","счастлива"],["друзей","friend","друг"]]},
    "P01-1": {"material":"The letter is ___ the envelope.","correct_sentence":"The letter is in the envelope.","correct_display":"The letter is in the envelope.","feedback_explanation":"In или inside показывает, что письмо лежит внутри конверта.","word_hints":[["Письмо","letter","Письмо"],["конверте","envelope","конверте"]],"russian":"Письмо в конверте.","translation":"Письмо в конверте."},
    "extra-context-prepositions-place-01": {"material":"I am waiting for you ___ the school gate.","correct_sentence":"I am waiting for you at the school gate.","correct_display":"I am waiting for you at the school gate.","feedback_explanation":"At указывает точку, где я жду: at the school gate.","word_hints":[["жду","wait","ждать"],["ворот","gate","ворота"]],"translation":"Я жду тебя у школьных ворот.","study_expressions":[],"options":["at","in","on"],"choice_feedback":{"in":"In значит «внутри»; ворота здесь ориентир, а не помещение.","on":"On означает «на поверхности», а здесь мы ждём у ворот."}},
    "extra-context-prepositions-place-02": {"material":"We are ___ the subway.","correct_sentence":"We are on the subway.","correct_display":"We are on the subway.","feedback_explanation":"С метро, как с автобусом и поездом, говорят on, когда едут в вагоне.","word_hints":[["метро","subway","метро"]],"translation":"Мы едем в метро.","study_expressions":[],"options":["at","on","above"],"choice_feedback":{"at":"At указывало бы, где мы находимся, а здесь мы уже едем.","above":"Above значило бы «над метро», а мы в вагоне."}},
    "extra-context-prepositions-place-03": {"material":"I can see a red flower ___ the white ones.","correct_sentence":"I can see a red flower among the white ones.","correct_display":"I can see a red flower among the white ones.","feedback_explanation":"Among — «среди группы»: один красный цветок среди белых.","word_hints":[["цветок","flower","цветок"],["белых","white","белый"]],"translation":"Я вижу красный цветок среди белых.","options":["under","opposite","among"],"choice_feedback":{"under":"Under означает «под», а красный цветок среди других.","opposite":"Opposite означает «напротив», а здесь красный цветок среди белых."}},
    "extra-context-prepositions-place-04": {"material":"We are standing ___ a queue.","correct_sentence":"We are standing in a queue.","correct_display":"We are standing in a queue.","feedback_explanation":"Говорим in a queue — «в очереди». В американском английском часто говорят in line.","word_hints":[["очереди","queue","очередь"]],"translation":"Мы стоим в очереди.","study_expressions":[]},
    "extra-context-prepositions-place-05": {"material":"The cups are ___ the cupboard.","correct_sentence":"The cups are in the cupboard.","correct_display":"The cups are in the cupboard.","feedback_explanation":"In или inside: чашки внутри шкафа, не на нём.","word_hints":[["Чашки","cup","чашка"],["шкафу","cupboard","шкаф для посуды"]],"translation":"Чашки в шкафу.","study_expressions":[]},
    "extra-context-prepositions-place-06": {"feedback_explanation":"Between — «между» двумя ориентирами: почтой и банком.","word_hints":[["Аптека","pharmacy","Аптека"],["почтой","post office","почтовое отделение"]],"translation":"Аптека между почтой и банком.","choice_feedback":{"opposite":"Opposite — «напротив», а аптека между двумя зданиями.","above":"Above — «выше», а аптека между двумя зданиями."}},
    "extra-context-prepositions-place-07": {"material":"Я у двери.","correct_sentence":"I am at the door.","correct_display":"I am at the door.","answer":"I am at the door.","answers":["I am at the door.","I'm at the door","I am by the door","I'm by the door","I am near the door","I'm near the door","I am next to the door","I'm next to the door","I am beside the door","I'm beside the door"],"feedback_explanation":"At the door — «у двери». By the door и near the door тоже обозначают положение рядом с дверью.","word_hints":[["двери","door","двери"]],"full_translation_prompt":"Я у двери.","full_translation_answer":"I am at the door.","full_translation_accepted_answers":["I'm at the door","I am by the door","I'm by the door","I am near the door","I'm near the door","I am next to the door","I'm next to the door","I am beside the door","I'm beside the door"],"full_word_hints":[["двери","door","двери"]]},
    "extra-context-prepositions-place-08": {"material":"Я сижу напротив Тома.","correct_sentence":"I am sitting opposite Tom.","correct_display":"I am sitting opposite Tom.","answer":"I am sitting opposite Tom.","answers":["I am sitting opposite Tom.","I'm sitting opposite Tom","I sit opposite Tom","I am sitting across from Tom","I'm sitting across from Tom","I sit across from Tom","I am sitting facing Tom","I'm sitting facing Tom","I am seated opposite Tom","I am seated across from Tom"],"feedback_explanation":"Opposite и across from означают «напротив». Facing Tom значит «лицом к Тому».","full_translation_prompt":"Я сижу напротив Тома.","full_translation_answer":"I am sitting opposite Tom.","full_translation_accepted_answers":["I'm sitting opposite Tom","I sit opposite Tom","I am sitting across from Tom","I'm sitting across from Tom","I sit across from Tom","I am sitting facing Tom","I'm sitting facing Tom","I am seated opposite Tom","I am seated across from Tom"],"full_word_hints":[]},
    "prepositions-4": {"full_word_hints":[["неделе","week","неделя"],["Увидимся","see you","увидимся"]]},
    "new-time-05": {"material":"She has lived here ___ March.","correct_sentence":"She has lived here since March.","correct_display":"She has lived here since March.","feedback_explanation":"Since March — «с марта». Март — точка начала, а не длительность.","word_hints":[["марта","March","март"]],"russian":"Она живёт здесь с марта.","translation":"Она живёт здесь с марта.","explanation":"Since March — «с марта». Март — точка начала, а не длительность."},
    "new-time-06": {"material":"They waited ___ ten minutes.","correct_sentence":"They waited for ten minutes.","correct_display":"They waited for ten minutes.","feedback_explanation":"For ten minutes — «десять минут»: for показывает, как долго они ждали.","word_hints":[["ждали","wait","ждать"]],"russian":"Они ждали десять минут.","translation":"Они ждали десять минут.","explanation":"For ten minutes — «десять минут»: for показывает, как долго они ждали."},
    "time-context-01": {"material":"The test is ___ October.","correct_sentence":"The test is in October.","correct_display":"The test is in October.","feedback_explanation":"Перед названием месяца ставим in: in October.","word_hints":[["октябре","October","октябрь"]],"translation":"Тест в октябре."},
    "time-context-02": {"material":"I made dinner ___ twenty minutes.","correct_sentence":"I made dinner in twenty minutes.","correct_display":"I made dinner in twenty minutes.","feedback_explanation":"In twenty minutes — «за двадцать минут»: ужин был готов через двадцать минут.","word_hints":[["приготовила","make","приготовить"],["ужин","dinner","ужин"]],"translation":"Я приготовила ужин за двадцать минут.","choice_feedback":{"for":"For показывает, как долго длилось действие, а здесь важно, за сколько был готов ужин.","since":"Since называет момент начала, а двадцать минут здесь — длительность."}},
    "time-context-03": {"material":"I’m seeing the doctor ___ Wednesday morning.","correct_sentence":"I’m seeing the doctor on Wednesday morning.","correct_display":"I’m seeing the doctor on Wednesday morning.","feedback_explanation":"Если назван день недели, ставим on: on Wednesday morning.","word_hints":[["врачу","doctor","врач"]],"translation":"Я иду к врачу в среду утром.","choice_feedback":{"in":"In the morning — «утром» без названия дня.","at":"At ставим перед точным временем, а тут назван день недели."}},
    "time-context-04": {"material":"The train left ___.","correct_sentence":"The train left on time.","correct_display":"The train left on time.","feedback_explanation":"On time значит «вовремя, по расписанию».","word_hints":[["ушёл","leave","уходить; о поезде — отправляться"]],"translation":"Поезд ушёл точно по расписанию.","options":["on time","too early","late"],"choice_feedback":{"too early":"Too early — «слишком рано», а поезд ушёл по расписанию.","late":"Late — «с опозданием», а поезд ушёл по расписанию."}},
    "time-context-05": {"material":"Call me ___ arrival.","correct_sentence":"Call me on arrival.","correct_display":"Call me on arrival.","feedback_explanation":"On arrival — «по прибытии, когда приедешь». Upon arrival значит то же, но звучит официальнее.","word_hints":[["Позвони","call","позвонить"],["приедешь","arrival","прибытие"]],"translation":"Позвони мне, как приедешь."},
    "time-context-06": {"material":"I work ___ night.","correct_sentence":"I work at night.","correct_display":"I work at night.","feedback_explanation":"At night — обычное сочетание для «ночью».","word_hints":[],"translation":"Я работаю ночью.","choice_feedback":{"on":"On используют с днями недели и датами.","in":"In the morning — «утром», но «ночью» — at night."}},
    "time-context-09": {"material":"___, I was scared. Then I liked it.","correct_sentence":"At first, I was scared. Then I liked it.","correct_display":"At first, I was scared. Then I liked it.","feedback_explanation":"At first — «сначала»: сначала ей было страшно, потом стало нравиться.","word_hints":[["боялась","scared","напуганный"]],"translation":"Сначала я боялась. Потом мне понравилось.","choice_feedback":{"At last":"At last — «наконец-то», а здесь говорится о начале.","At the same time":"At the same time — «одновременно», а здесь сначала одно, потом другое."}},
    "time-context-10": {"material":"We have been friends ___ we met.","correct_sentence":"We have been friends since we met.","correct_display":"We have been friends since we met.","feedback_explanation":"Since показывает, с какого события всё началось: с момента знакомства.","word_hints":[["познакомились","meet","познакомиться"]],"translation":"Мы дружим с тех пор, как познакомились.","choice_feedback":{"for":"For ставят перед длительностью: например, for a year.","during":"После during называют событие или период, а не «мы познакомились»."}},
    "time-context-11": {"material":"I lived there ___ three months.","correct_sentence":"I lived there for three months.","correct_display":"I lived there for three months.","feedback_explanation":"For three months — «три месяца»: указано, как долго я там жила.","word_hints":[["жила","live","жить"]],"translation":"Я жила там три месяца."},
    "time-context-12": {"material":"The cake must be ready ___ Friday.","correct_sentence":"The cake must be ready by Friday.","correct_display":"The cake must be ready by Friday.","feedback_explanation":"By Friday значит «к пятнице»: в пятницу торт уже должен быть готов.","word_hints":[["Торт","cake","Торт"],["готов","ready","готов"]],"translation":"Торт должен быть готов к пятнице, можно раньше.","choice_feedback":{"until":"Until значит, что что-то продолжается до пятницы.","after":"After Friday значит «после пятницы», а торт нужен к пятнице."}},
    "time-context-13": {"material":"Мы не спим до полуночи.","correct_sentence":"We do not sleep until midnight.","correct_display":"We do not sleep until midnight.","answer":"We do not sleep until midnight.","answers":["We do not sleep until midnight.","We don't sleep until midnight","We don't sleep till midnight","We do not sleep till midnight","We stay awake until midnight","We stay awake till midnight","We are awake until midnight","We're awake until midnight","We are awake till midnight","We're awake till midnight"],"feedback_explanation":"Until midnight — «до полуночи». Until указывает, до какого момента продолжается ситуация.","word_hints":[["спим","sleep","спать"],["полуночи","midnight","полуночи"]],"full_translation_prompt":"Мы не спим до полуночи.","full_translation_answer":"We do not sleep until midnight.","full_translation_accepted_answers":["We don't sleep until midnight","We don't sleep till midnight","We do not sleep till midnight","We stay awake until midnight","We stay awake till midnight","We are awake until midnight","We're awake until midnight","We are awake till midnight","We're awake till midnight"]},
    "time-context-14": {"material":"It started to rain ___ the concert.","correct_sentence":"It started to rain during the concert.","correct_display":"It started to rain during the concert.","feedback_explanation":"During the concert — «во время концерта»: дождь начался, когда концерт уже шёл.","word_hints":[["дождь","rain","дождь"]],"translation":"Во время концерта пошёл дождь.","choice_feedback":{"before":"Before значит «до». Концерт уже шёл, когда начался дождь.","after":"After значит «после». Концерт ещё шёл."}},
    "time-context-15": {"material":"I read ___ you cook.","correct_sentence":"I read while you cook.","correct_display":"I read while you cook.","feedback_explanation":"While ставим перед «ты готовишь»: я читаю в то же время.","word_hints":[["готовишь","cook","готовить"]],"translation":"Я читаю, пока ты готовишь.","choice_feedback":{"during":"После during называют событие или период, а не «ты готовишь».","until":"Until значит «до момента», а здесь два действия идут одновременно."}},
    "time-context-16": {"material":"We study ___ March to May.","correct_sentence":"We study from March to May.","correct_display":"We study from March to May.","feedback_explanation":"From March to May — «с марта по май». From указывает начало периода.","word_hints":[["марта","March","март"],["май","May","май"]],"translation":"Мы учимся с марта по май."},
    "time-mix-01": {"material":"She smiled ___ the lesson.","correct_sentence":"She smiled during the lesson.","correct_display":"She smiled during the lesson.","feedback_explanation":"После during можно назвать событие: during the lesson — «во время урока».","word_hints":[["улыбнулась","smile","улыбаться"]],"translation":"Она улыбнулась во время урока.","choice_feedback":{"while":"После while обычно называют, кто что делал, а the lesson — название события.","for":"For отвечает на «как долго?», а урок здесь указывает, когда это произошло."}},
    "time-mix-02": {"material":"I drink tea ___ Nina reads.","correct_sentence":"I drink tea while Nina reads.","correct_display":"I drink tea while Nina reads.","feedback_explanation":"While значит «пока»: я пью чай в то же время, когда Нина читает.","translation":"Я пью чай, пока Нина читает.","choice_feedback":{"during":"После during можно назвать событие или период, а не «Нина читает».","for":"For отвечает на «как долго?», например for ten minutes."}},
    "time-mix-03": {"material":"I lost my keys ___ the game.","correct_sentence":"I lost my keys during the game.","correct_display":"I lost my keys during the game.","feedback_explanation":"During the game — «во время игры». Игра уже шла, когда это случилось.","word_hints":[["потеряла","lose","потерять"]],"translation":"Во время игры я потеряла ключи."},
    "time-mix-04": {"material":"I played ___ twenty minutes.","correct_sentence":"I played for twenty minutes.","correct_display":"I played for twenty minutes.","feedback_explanation":"For twenty minutes — «двадцать минут»: это длительность игры.","word_hints":[["играла","play","играть"]],"translation":"Я играла двадцать минут.","choice_feedback":{"during":"During значит «во время события», а здесь сказано, сколько я играла.","since":"Since указывает момент начала, а двадцать минут — длительность."}},
    "time-mix-05": {"material":"I fell asleep ___ the film.","correct_sentence":"I fell asleep during the film.","correct_display":"I fell asleep during the film.","feedback_explanation":"During the film — «во время фильма». Фильм уже шёл, когда я заснула.","word_hints":[["заснула","fall asleep","засыпать"]],"translation":"Я заснула во время фильма.","choice_feedback":{"before":"Before — «до»: фильм бы ещё не начался.","after":"After — «после»: фильм бы уже закончился."}},
    "time-mix-06": {"material":"I turned off my phone ___ the film.","correct_sentence":"I turned off my phone before the film.","correct_display":"I turned off my phone before the film.","feedback_explanation":"Before the film — «перед фильмом»: я выключила телефон раньше, чем он начался.","word_hints":[["выключила","turn off","выключать"]],"translation":"Я выключила телефон перед фильмом.","choice_feedback":{"during":"During — «во время». Телефон был выключен до начала фильма.","after":"After — «после». Телефон я выключила до начала фильма."}},
    "time-mix-07": {"material":"I checked my email ___ the call.","correct_sentence":"I checked my email after the call.","correct_display":"I checked my email after the call.","feedback_explanation":"After the call — «после звонка»: сначала звонок закончился, потом я проверила почту.","word_hints":[["проверила","check","проверять"],["почту","email","электронная почта"]],"translation":"После звонка я проверила почту."},
    "time-mix-08": {"material":"We must send the letter ___ noon.","correct_sentence":"We must send the letter by noon.","correct_display":"We must send the letter by noon.","feedback_explanation":"By noon — «к полудню»: отправить нужно не позже этого времени.","word_hints":[["отправить","send","отправлять"],["полудню","noon","полдень"]],"translation":"Письмо надо отправить к полудню, можно раньше.","choice_feedback":{"until":"Until говорит о том, что действие продолжается до полудня.","after":"After noon — «после полудня», а письмо нужно к полудню."}},
    "time-mix-09": {"material":"Stay here ___ the lesson ends.","correct_sentence":"Stay here until the lesson ends.","correct_display":"Stay here until the lesson ends.","feedback_explanation":"Until — «пока не»: оставайся до конца урока. Till значит то же.","word_hints":[["закончится","end","заканчиваться"]],"translation":"Не уходи, пока не закончится урок."},
    "time-mix-10": {"material":"The lesson is at ten. Do your homework ___.","correct_sentence":"The lesson is at ten. Do your homework by then.","correct_display":"The lesson is at ten. Do your homework by then.","feedback_explanation":"By then — «к тому времени»: домашнее задание должно быть готово к десяти.","word_hints":[["домашнее задание","homework","домашнее задание"]],"translation":"Урок в десять. Сделай домашнее задание к этому времени.","choice_feedback":{"until then":"Until then — «до того времени»; действие продолжается до указанного момента.","after":"After — «после», а домашнее задание нужно закончить к десяти."}},
    "time-mix-11": {"material":"Masha is coming at three. I will wait ___.","correct_sentence":"Masha is coming at three. I will wait until then.","correct_display":"Masha is coming at three. I will wait until then.","feedback_explanation":"Until then — «до того времени»: я буду ждать, пока Маша не придёт.","word_hints":[["подожду","wait","ждать"]],"translation":"Маша придёт в три. Я подожду до этого времени.","choice_feedback":{"by then":"By then — «к тому времени»; к сроку что-то уже должно быть сделано.","before":"Before — «раньше», а ожидание продолжается до трёх."}},
    "time-mix-12": {"material":"I have had this bag ___ May.","correct_sentence":"I have had this bag since May.","correct_display":"I have had this bag since May.","feedback_explanation":"Since May — «с мая»: указан месяц, с которого у меня эта сумка.","translation":"У меня эта сумка с мая."},
    "time-mix-14": {"material":"Мы не разговаривали во время фильма.","correct_sentence":"We did not talk during the film.","correct_display":"We did not talk during the film.","answer":"We did not talk during the film.","answers":["We did not talk during the film.","We didn't talk during the film","We didn't talk during the movie","We did not talk during the movie","We didn't speak during the film","We did not speak during the film","We didn't speak during the movie","We did not speak during the movie","We didn't talk while the film was on","We didn't talk while we watched the film"],"feedback_explanation":"During the film — «во время фильма». После during называем событие.","word_hints":[["разговаривали","talk","разговаривать"],["фильма","film","фильм"]],"full_translation_prompt":"Мы не разговаривали во время фильма.","full_translation_answer":"We did not talk during the film.","full_translation_accepted_answers":["We didn't talk during the film","We didn't talk during the movie","We did not talk during the movie","We didn't speak during the film","We did not speak during the film","We didn't speak during the movie","We did not speak during the movie","We didn't talk while the film was on","We didn't talk while we watched the film"],"full_word_hints":[["разговаривали","talk","разговаривать"],["фильма","film","фильм"]]},
    "time-mix-17": {"material":"The pool is open ___ Thursday to Saturday.","translation":"Бассейн открыт с четверга по субботу.","correct_sentence":"The pool is open from Thursday to Saturday.","correct_display":"The pool is open from Thursday to Saturday.","word_hints":[["Бассейн","pool","бассейн"]],"feedback_explanation":"From Thursday to Saturday — «с четверга по субботу». From указывает начало периода."},
    "time-mix-18": {"material":"We arrived ___ to buy our tickets.","correct_sentence":"We arrived in time to buy our tickets.","correct_display":"We arrived in time to buy our tickets.","feedback_explanation":"In time — «успели»: пришли достаточно рано, чтобы купить билеты. On time — точно по расписанию.","word_hints":[["купить","buy","покупать"],["билеты","ticket","билет"]],"translation":"Мы пришли вовремя и успели купить билеты.","choice_feedback":{"on time":"On time — «точно по расписанию». Здесь важно, что мы успели купить билеты.","too late":"Too late — «слишком поздно»: в таком случае билеты купить не успели."}},
    "extra-context-prepositions-time-01": {"material":"He stayed home ___ the rain stopped.","correct_sentence":"He stayed home until the rain stopped.","correct_display":"He stayed home until the rain stopped.","feedback_explanation":"Until значит «пока не»: он оставался дома до конца дождя.","word_hints":[["оставался","stay","оставаться"],["дождь","rain","дождь"]],"translation":"Он оставался дома, пока не закончился дождь.","choice_feedback":{"during":"После during можно сказать «во время дождя», но не «дождь закончился».","by the time":"By the time — «к моменту, когда»: к этому моменту что-то уже должно произойти."}},
    "extra-context-prepositions-time-02": {"material":"Dinner must be ready ___ the children get home.","correct_sentence":"Dinner must be ready by the time the children get home.","correct_display":"Dinner must be ready by the time the children get home.","feedback_explanation":"By the time — «к тому времени, как»: когда дети придут, ужин уже должен быть готов.","word_hints":[["готов","ready","готов"],["придут домой","get home","прийти домой"]],"translation":"К тому времени, как дети придут домой, ужин уже должен быть готов.","study_expressions":[["by the time","к тому времени, как"]],"choice_feedback":{"until":"Until значит «до тех пор, пока»: что-то продолжается до этого момента.","during":"После during называют период или событие, а не «дети придут»."}},
    "extra-context-prepositions-time-03": {"material":"I drew ___ a whole hour.","correct_sentence":"I drew for a whole hour.","correct_display":"I drew for a whole hour.","feedback_explanation":"For a whole hour — «целый час»: for показывает длительность.","word_hints":[["рисовала","draw","рисовать"]],"translation":"Я рисовала целый час."},
    "extra-context-prepositions-time-04": {"material":"The bus arrived ___ schedule.","correct_sentence":"The bus arrived on schedule.","correct_display":"The bus arrived on schedule.","feedback_explanation":"On schedule — «по расписанию».","word_hints":[["приехал","arrive","приезжать"]],"translation":"Автобус приехал точно по расписанию.","study_expressions":[["on schedule","по расписанию"]]},
    "extra-context-prepositions-time-05": {"material":"Wait by the door ___ I come back.","correct_sentence":"Wait by the door until I come back.","correct_display":"Wait by the door until I come back.","feedback_explanation":"Until — «пока не»: ждать нужно до моего возвращения. Till значит то же.","word_hints":[["вернусь","come back","возвращаться"]],"translation":"Жди у двери, пока я не вернусь.","study_expressions":[]},
    "extra-context-prepositions-time-06": {"material":"Please reply ___ tomorrow morning.","correct_sentence":"Please reply by tomorrow morning.","correct_display":"Please reply by tomorrow morning.","feedback_explanation":"By tomorrow morning — «не позднее завтрашнего утра». Ответить раньше тоже можно.","word_hints":[["Ответь","reply","отвечать"]],"translation":"Ответь мне не позднее завтрашнего утра.","study_expressions":[],"choice_feedback":{"after":"After — «после», а ответ нужен не позднее утра.","since":"Since — «с момента»: он указывает начало периода, здесь указан срок."}},
    "extra-context-prepositions-time-07": {"material":"The school is closed ___ public holidays.","correct_sentence":"The school is closed on public holidays.","correct_display":"The school is closed on public holidays.","feedback_explanation":"On public holidays — «в официальные праздничные дни». Это дни, поэтому on.","word_hints":[["праздничные дни","public holidays","официальные праздничные дни"]],"translation":"Школа закрыта в праздничные дни.","choice_feedback":{"in":"In ставят перед месяцем или годом, а здесь речь о днях.","since":"Since значит «с какого-то момента», а здесь речь о праздничных днях вообще."}},
    "extra-context-prepositions-time-08": {"material":"Я время от времени пеку хлеб.","correct_sentence":"I bake bread from time to time.","correct_display":"I bake bread from time to time.","answer":"I bake bread from time to time.","answers":["I bake bread from time to time.","I sometimes bake bread","Sometimes I bake bread","I bake bread sometimes","From time to time I bake bread","From time to time, I bake bread","I occasionally bake bread","I bake bread occasionally","I bake bread now and then","I bake bread once in a while"],"feedback_explanation":"From time to time — «время от времени». Sometimes значит «иногда» и здесь тоже подходит.","word_hints":[["пеку","bake","печь"],["хлеб","bread","хлеб"]],"full_translation_prompt":"Я время от времени пеку хлеб.","full_translation_answer":"I bake bread from time to time.","full_translation_accepted_answers":["I sometimes bake bread","Sometimes I bake bread","I bake bread sometimes","From time to time I bake bread","From time to time, I bake bread","I occasionally bake bread","I bake bread occasionally","I bake bread now and then","I bake bread once in a while"]},
    "extra-context-prepositions-time-09": {"material":"It rained ___ the walk.","correct_sentence":"It rained during the walk.","correct_display":"It rained during the walk.","feedback_explanation":"During the walk — «во время прогулки»: дождь шёл, пока мы гуляли.","word_hints":[["прогулки","walk","прогулка"]],"translation":"Во время прогулки шёл дождь.","study_expressions":[],"choice_feedback":{"before":"Before — «до прогулки», а дождь шёл, пока мы гуляли.","after":"After — «после прогулки», а дождь шёл во время неё."}}
  };
  for(const topic of window.TRAINING_TOPICS)for(const exercise of topic.exercises){
    const patch=Object.hasOwn(patches,exercise.id)?patches[exercise.id]:null;
    if(!patch)continue;
    for(const [key,value] of Object.entries(patch)){
      if(value===null)delete exercise[key];else exercise[key]=value;
    }
  }
})();

/* Selected translations work from either side of the exercise. */
(() => {
  const lexicon={
    "prepositions-6": {"en_word_hints":[["keys","key","Ключи"],["box","box","коробке"]]},
    "prepositions-7": {"en_word_hints":[["lamp","lamp","Лампа"],["bed","bed","кроватью"],["table","table","столом"]]},
    "prepositions-11": {"en_word_hints":[["sofa","sofa","Диван"],["table","table","столом"]]},
    "prepositions-12": {"en_word_hints":[["chair","chair","Стул"],["bed","bed","кроватью"]]},
    "prepositions-17": {"en_word_hints":[["picture","picture","Картина"],["wall","wall","стене"]]},
    "prepositions-18": {"en_word_hints":[["hotel","hotel","Отель"],["station","station","станции"]]},
    "prepositions-19": {"en_word_hints":[["standing","stand","стоять"]]},
    "prepositions-20": {"en_word_hints":[["arrived","arrive","приезжать"],["Paris","Paris","Париж"]]},
    "prepositions-21": {"en_word_hints":[["cat","cat","Кот"],["sleeping","sleep","спать"],["sofa","sofa","диване"]]},
    "prepositions-place-1": {"en_word_hints":[["apples","apple","яблоко"],["basket","basket","корзине"]]},
    "prepositions-place-2": {"en_word_hints":[["passport","passport","паспорт"],["drawer","drawer","ящике"]]},
    "prepositions-place-3": {"en_word_hints":[["milk","milk","Молоко"],["fridge","fridge","холодильнике"]]},
    "prepositions-place-4": {"en_word_hints":[["phone","phone","телефон"],["pocket","pocket","кармане"]]},
    "prepositions-place-5": {"en_word_hints":[["live","live","жить"],["London","London","Лондоне"]]},
    "prepositions-place-6": {"en_word_hints":[["lives","live","жить"],["Italy","Italy","Италии"]]},
    "prepositions-place-7": {"en_word_hints":[["cooking","cook","готовить"],["kitchen","kitchen","кухне"]]},
    "prepositions-place-8": {"en_word_hints":[["water","water","Вода"],["bottle","bottle","бутылке"]]},
    "prepositions-place-9": {"en_word_hints":[["cups","cup","чашка"],["shelf","shelf","полке"]]},
    "prepositions-place-10": {"en_word_hints":[["clock","clock","Часы"],["wall","wall","стене"]]},
    "prepositions-place-11": {"en_word_hints":[["shoes","shoes","Обувь"],["floor","floor","полу"]]},
    "prepositions-place-12": {"en_word_hints":[["plates","plate","тарелка"],["table","table","столе"]]},
    "prepositions-place-13": {"en_word_hints":[["notebook","notebook","Тетрадь"],["desk","desk","письменном столе"]]},
    "prepositions-place-14": {"en_word_hints":[["magnets","magnet","магнит"],["fridge","fridge","холодильнике"]]},
    "prepositions-place-15": {"en_word_hints":[["cat","cat","Кот"],["hiding","hide","прятаться"],["sofa","sofa","диваном"]]},
    "prepositions-place-16": {"en_word_hints":[["bag","bag","Сумка"],["chair","chair","стулом"]]},
    "prepositions-place-17": {"en_word_hints":[["dog","dog","Собака"],["table","table","столом"]]},
    "prepositions-place-18": {"en_word_hints":[["picture","picture","Картина"],["bed","bed","кроватью"]]},
    "prepositions-place-19": {"en_word_hints":[["temperature","temperature","Температура"],["zero","zero","нуля"]]},
    "prepositions-place-20": {"en_word_hints":[["lamp","lamp","Лампа"],["table","table","столом"]]},
    "prepositions-place-21": {"en_word_hints":[["garden","garden","Сад"],["house","house","дома"]]},
    "prepositions-place-22": {"en_word_hints":[["keys","key","ключ"],["computer","computer","компьютера"]]},
    "prepositions-place-23": {"en_word_hints":[["lamp","lamp","Лампа"],["sofa","sofa","дивана"]]},
    "prepositions-place-24": {"en_word_hints":[["chair","chair","Стул"],["window","window","окном"]]},
    "prepositions-place-25": {"en_word_hints":[["taxi","taxi","Такси"],["hotel","hotel","отелем"]]},
    "prepositions-place-26": {"en_word_hints":[["park","park","Парк"]]},
    "prepositions-place-27": {"en_word_hints":[["school","school","Школа"],["supermarket","supermarket","супермаркета"]]},
    "prepositions-place-28": {"en_word_hints":[["pharmacy","pharmacy","Аптека"],["bank","bank","банком"]]},
    "prepositions-place-29": {"en_word_hints":[["library","library","библиотекой"]]},
    "prepositions-place-30": {"en_word_hints":[["desk","desk","Стол"],["door","door","дверью"],["window","window","окном"]]},
    "prepositions-place-31": {"en_word_hints":[["lamp","lamp","Лампа"],["sofa","sofa","диваном"],["chair","chair","стулом"]]},
    "prepositions-place-32": {"en_word_hints":[["happy","happy","счастлива"],["friends","friend","друг"]]},
    "prepositions-place-33": {"en_word_hints":[["dog","dog","Собака"],["house","house","дома"]]},
    "prepositions-place-34": {"en_word_hints":[["toys","toy","игрушка"],["box","box","коробке"]]},
    "prepositions-place-35": {"en_word_hints":[["sitting","sit","сидеть"],["car","car","машине"]]},
    "prepositions-place-36": {"en_word_hints":[["bus","bus","автобусе"]]},
    "prepositions-place-37": {"en_word_hints":[["train","train","поезде"]]},
    "prepositions-place-38": {"en_word_hints":[["plane","plane","самолёте"]]},
    "prepositions-place-39": {"en_word_hints":[["TV","TV","телевизору"]]},
    "P01-1": {"en_word_hints":[["letter","letter","Письмо"],["envelope","envelope","конверте"]]},
    "P03-1": {"en_word_hints":[["Meet","meet","встречать"]]},
    "P04-1": {"en_word_hints":[["walking","walk","ходить"],["room","room","комнаты"]]},
    "P08-1": {"en_word_hints":[["library","library","Библиотека"]]},
    "P09-1": {"en_word_hints":[["taxi","taxi","такси"]]},
    "new-place-01": {"en_word_hints":[["keys","key","ключ"],["drawer","drawer","ящике"]]},
    "new-place-02": {"en_word_hints":[["sticker","sticker","Наклейка"],["suitcase","suitcase","чемодане"]]},
    "new-place-03": {"en_word_hints":[["bank","bank","банком"],["pharmacy","pharmacy","аптекой"]]},
    "new-place-04": {"en_word_hints":[["cat","cat","Кот"],["hiding","hide","прятаться"],["bed","bed","кроватью"]]},
    "new-place-05": {"en_word_hints":[["walked","walk","идти"],["bridge","bridge","мосту"],["side","side","сторону"]]},
    "new-place-06": {"en_word_hints":[["walked","walk","идти"],["room","room","комнату"]]},
    "extra-context-prepositions-place-01": {"en_word_hints":[["waiting","wait","ждать"],["gate","gate","ворота"]]},
    "extra-context-prepositions-place-02": {"en_word_hints":[["subway","subway","метро"]]},
    "extra-context-prepositions-place-03": {"en_word_hints":[["flower","flower","цветок"],["white","white","белый"]]},
    "extra-context-prepositions-place-04": {"en_word_hints":[["queue","queue","очередь"]]},
    "extra-context-prepositions-place-05": {"en_word_hints":[["cups","cup","чашка"],["cupboard","cupboard","шкаф для посуды"]]},
    "extra-context-prepositions-place-06": {"en_word_hints":[["pharmacy","pharmacy","Аптека"],["post office","post office","почтовое отделение"]]},
    "prepositions-1": {"en_word_hints":[["meet","meet","встречаться"],["Monday","Monday","понедельник"]]},
    "prepositions-2": {"en_word_hints":[["lesson","lesson","Занятие"],["starts","start","начинаться"]]},
    "prepositions-3": {"en_word_hints":[["July","July","июле"]]},
    "prepositions-4": {"en_word_hints":[["See you","see you","увидимся"],["week","week","неделе"]]},
    "prepositions-9": {"en_word_hints":[["study","study","заниматься"],["Friday","Friday","пятницу"],["morning","morning","утром"]]},
    "prepositions-10": {"en_word_hints":[["shop","shop","Магазин"],["closed","closed","закрыт"],["night","night","ночью"]]},
    "prepositions-13": {"en_word_hints":[["call","call","звонить"],["ten","ten","десять"],["minutes","minute","минута"]]},
    "prepositions-15": {"en_word_hints":[["Finish","finish","заканчивать"],["work","work","работу"],["Friday","Friday","пятницы"]]},
    "prepositions-16": {"en_word_hints":[["weekend","weekend","выходных"],["staying","stay","оставаться"]]},
    "prepositions-time-1": {"en_word_hints":[["have lunch","have lunch","обедать"],["noon","noon","полдень"]]},
    "prepositions-time-2": {"en_word_hints":[["train","train","Поезд"],["leaves","leave","отправляться"],["midnight","midnight","полночь"]]},
    "prepositions-time-3": {"en_word_hints":[["six","six","шесть"]]},
    "prepositions-time-4": {"en_word_hints":[["relax","relax","отдыхать"],["lunchtime","lunchtime","обеденный перерыв"]]},
    "prepositions-time-5": {"en_word_hints":[["go skiing","go skiing","кататься на лыжах"],["winter","winter","зимой"]]},
    "prepositions-time-6": {"en_word_hints":[["flowers","flower","цветок"],["appear","appear","появляться"],["spring","spring","весной"]]},
    "prepositions-time-7": {"en_word_hints":[["course","course","курс"],["starts","start","начинаться"],["September","September","сентябре"]]},
    "prepositions-time-8": {"en_word_hints":[["moved","move","переезжать"],["here","here","сюда"]]},
    "prepositions-time-9": {"en_word_hints":[["reads","read","читать"],["afternoon","afternoon","днём"]]},
    "prepositions-time-10": {"en_word_hints":[["walk","walk","гулять"],["morning","morning","утром"]]},
    "prepositions-time-11": {"en_word_hints":[["Tuesdays","Tuesday","вторник"]]},
    "prepositions-time-12": {"en_word_hints":[["party","party","Вечеринка"],["birthday","birthday","день рождения"]]},
    "prepositions-time-13": {"en_word_hints":[["shop","shop","Магазин"],["opens","open","открываться"],["June","June","июня"]]},
    "prepositions-time-14": {"en_word_hints":[["visit","visit","навещать"],["Sunday","Sunday","воскресенье"],["morning","morning","утром"]]},
    "prepositions-time-15": {"en_word_hints":[["concert","concert","Концерт"],["Christmas Day","Christmas Day","день Рождества"]]},
    "prepositions-time-16": {"en_word_hints":[["rest","rest","отдыхать"],["weekend","weekend","выходных"]]},
    "prepositions-time-17": {"en_word_hints":[["bus","bus","Автобус"],["minutes","minute","минута"]]},
    "prepositions-time-18": {"en_word_hints":[["return","return","возвращаться"],["hour","hour","час"]]},
    "prepositions-time-19": {"en_word_hints":[["stayed","stay","оставаться"],["weeks","week","неделя"]]},
    "prepositions-time-20": {"en_word_hints":[["hour","hour","час"]]},
    "prepositions-time-22": {"en_word_hints":[["childhood","childhood","детства"]]},
    "prepositions-time-23": {"en_word_hints":[["talked","talk","разговаривать"],["break","break","перерыва"]]},
    "prepositions-time-24": {"en_word_hints":[["Keep quiet","keep quiet","вести себя тихо"],["lesson","lesson","урока"]]},
    "prepositions-time-25": {"en_word_hints":[["Wash","wash","мыть"],["hands","hand","рука"],["dinner","dinner","ужином"]]},
    "prepositions-time-26": {"en_word_hints":[["go home","go home","идти домой"],["work","work","работы"]]},
    "prepositions-time-27": {"en_word_hints":[["drink","drink","пить"],["tea","tea","чай"],["breakfast","breakfast","завтрака"]]},
    "prepositions-time-28": {"en_word_hints":[["Read","read","читать"],["text","text","текст"],["class","class","занятием"]]},
    "prepositions-time-29": {"en_word_hints":[["Wait","wait","ждать"],["here","here","здесь"],["six","six","шести"]]},
    "prepositions-time-30": {"en_word_hints":[["Finish","finish","заканчивать"],["report","report","отчёт"],["Monday","Monday","понедельника"]]},
    "prepositions-time-31": {"en_word_hints":[["library","library","Библиотека"],["open","open","открыта"],["eight","eight","восьми"]]},
    "prepositions-time-32": {"en_word_hints":[["Send","send","отправлять"],["letter","letter","письмо"],["tomorrow","tomorrow","завтра"]]},
    "prepositions-time-33": {"en_word_hints":[["work","work","работать"],["Sundays","Sunday","воскресенье"]]},
    "prepositions-time-34": {"en_word_hints":[["test","test","Тест"],["is","is","состоится в расписании"],["November","November","ноября"]]},
    "prepositions-time-35": {"en_word_hints":[["museum","museum","Музей"],["closes","close","закрываться"]]},
    "prepositions-time-36": {"en_word_hints":[["sister","sister","сестра"],["August","August","августе"]]},
    "prepositions-time-37": {"en_word_hints":[["travel","travel","путешествовать"],["summer","summer","летом"]]},
    "prepositions-time-38": {"en_word_hints":[["watches","watch","смотреть"],["films","film","фильм"],["evening","evening","вечером"]]},
    "prepositions-time-39": {"en_word_hints":[["busy","busy","занят"],["Friday","Friday","пятницу"],["evening","evening","вечером"]]},
    "prepositions-time-40": {"en_word_hints":[["baby","baby","Малыш"],["sleeps","sleep","спать"],["night","night","ночью"]]},
    "P17-1": {"en_word_hints":[["shop","shop","Магазин"],["open","open","открыт"],["nine","nine","девяти"]]},
    "new-time-01": {"en_word_hints":[["concert","concert","Концерт"],["starts","start","начинаться"]]},
    "new-time-02": {"en_word_hints":[["birthday","birthday","день рождения"],["May","May","мае"]]},
    "new-time-03": {"en_word_hints":[["visit","visit","навещать"],["friends","friend","друг"],["Sundays","Sunday","воскресенье"]]},
    "new-time-04": {"en_word_hints":[["finish","finish","заканчивать"],["report","report","отчёт"],["Friday","Friday","пятницы"]]},
    "new-time-05": {"en_word_hints":[["March","March","март"]]},
    "new-time-06": {"en_word_hints":[["waited","wait","ждать"]]},
    "time-context-01": {"en_word_hints":[["October","October","октябрь"]]},
    "time-context-02": {"en_word_hints":[["made","make","приготовить"],["dinner","dinner","ужин"]]},
    "time-context-03": {"en_word_hints":[["doctor","doctor","врач"]]},
    "time-context-04": {"en_word_hints":[["left","leave","уходить; о поезде — отправляться"]]},
    "time-context-05": {"en_word_hints":[["Call","call","позвонить"]]},
    "time-context-08": {"en_word_hints":[["rang","ring","звонить"]]},
    "time-context-09": {"en_word_hints":[["scared","scared","напуганный"]]},
    "time-context-10": {"en_word_hints":[["met","meet","познакомиться"]]},
    "time-context-11": {"en_word_hints":[["lived","live","жить"]]},
    "time-context-12": {"en_word_hints":[["cake","cake","Торт"],["ready","ready","готов"]]},
    "time-context-14": {"en_word_hints":[["rain","rain","дождь"]]},
    "time-context-15": {"en_word_hints":[["cook","cook","готовить"]]},
    "time-context-16": {"en_word_hints":[["March","March","март"],["May","May","май"]]},
    "time-mix-01": {"en_word_hints":[["smiled","smile","улыбаться"]]},
    "time-mix-03": {"en_word_hints":[["lost","lose","потерять"]]},
    "time-mix-04": {"en_word_hints":[["played","play","играть"]]},
    "time-mix-05": {"en_word_hints":[["fell asleep","fall asleep","засыпать"]]},
    "time-mix-07": {"word_hints":[["проверила","check","проверять"],["почту","email","электронная почта"],["звонка","call","звонок"]],"en_word_hints":[["checked","check","проверять"],["email","email","электронная почта"],["call","call","звонок"]]},
    "time-mix-08": {"en_word_hints":[["send","send","отправлять"],["noon","noon","полдень"]]},
    "time-mix-09": {"en_word_hints":[["ends","end","заканчиваться"]]},
    "time-mix-10": {"en_word_hints":[["homework","homework","домашнее задание"]]},
    "time-mix-11": {"en_word_hints":[["wait","wait","ждать"]]},
    "time-mix-17": {"en_word_hints":[["pool","pool","бассейн"]]},
    "time-mix-18": {"en_word_hints":[["buy","buy","покупать"],["tickets","ticket","билет"]]},
    "extra-context-prepositions-time-01": {"en_word_hints":[["stayed","stay","оставаться"],["rain","rain","дождь"]]},
    "extra-context-prepositions-time-02": {"en_word_hints":[["ready","ready","готов"],["get home","get home","прийти домой"]]},
    "extra-context-prepositions-time-03": {"en_word_hints":[["drew","draw","рисовать"]]},
    "extra-context-prepositions-time-04": {"word_hints":[["приехал","arrive","приезжать"],["Автобус","bus","автобус"]],"en_word_hints":[["arrived","arrive","приезжать"],["bus","bus","автобус"]]},
    "extra-context-prepositions-time-05": {"word_hints":[["вернусь","come back","возвращаться"],["двери","door","дверь"]],"en_word_hints":[["come back","come back","возвращаться"],["door","door","дверь"]]},
    "extra-context-prepositions-time-06": {"en_word_hints":[["reply","reply","отвечать"]]},
    "extra-context-prepositions-time-09": {"en_word_hints":[["walk","walk","прогулка"]]},
    "comparison-1": {"en_word_hints":[["dress","dress","платье"]]},
    "comparison-3": {"en_word_hints":[["shoes","shoe","туфля"]]},
    "comparison-5": {"en_word_hints":[["dress","dress","платье"],["shop","shop","магазине"]]},
    "comparison-7": {"en_word_hints":[["works","work","работать"]]},
    "comparison-8": {"en_word_hints":[["runs","run","бегать"]]},
    "comparison-10": {"en_word_hints":[["runners","runner","бегун"],["runs","run","бегать"]]},
    "comparison-12": {"en_word_hints":[["brother","brother","брат"]]},
    "comparison-context-1": {"en_word_hints":[["room","room","комната"]]},
    "comparison-context-2": {"en_word_hints":[["bag","bag","сумка"]]},
    "comparison-context-3": {"en_word_hints":[["blue","blue","Синяя"],["skirt","skirt","юбка"],["red","red","красной"]]},
    "comparison-context-4": {"en_word_hints":[["chair","chair","стул"]]},
    "comparison-context-5": {"en_word_hints":[["road","road","дорога"]]},
    "comparison-context-6": {"en_word_hints":[["task","task","задание"]]},
    "comparison-context-7": {"en_word_hints":[["today","today","Сегодня"],["yesterday","yesterday","вчера"]]},
    "comparison-context-8": {"en_word_hints":[["film","film","фильм"]]},
    "comparison-context-9": {"en_word_hints":[["coat","coat","пальто"]]},
    "comparison-context-10": {"en_word_hints":[["shoes","shoe","туфля"]]},
    "comparison-context-11": {"en_word_hints":[["weather","weather","погода"],["yesterday","yesterday","вчера"]]},
    "comparison-context-12": {"en_word_hints":[["walks","walk","ходить"]]},
    "comparison-context-13": {"en_word_hints":[["works","work","работать"]]},
    "comparison-context-14": {"en_word_hints":[["speak","speak","говорить"]]},
    "comparison-context-15": {"en_word_hints":[["writes","write","писать"]]},
    "comparison-context-16": {"en_word_hints":[["plays","play","играть"],["last year","last year","в прошлом году"]]},
    "comparison-context-17": {"en_word_hints":[["room","room","комната"],["hotel","hotel","отеле"]]},
    "comparison-context-18": {"en_word_hints":[["bag","bag","сумка"],["shop","shop","магазине"]]},
    "comparison-context-19": {"en_word_hints":[["skirt","skirt","юбка"],["wardrobe","wardrobe","шкафу"]]},
    "comparison-context-20": {"en_word_hints":[["chair","chair","стул"],["shop","shop","магазине"]]},
    "comparison-context-21": {"en_word_hints":[["road","road","дорога"],["area","area","районе"]]},
    "comparison-context-22": {"en_word_hints":[["task","task","задание"],["book","book","книге"]]},
    "comparison-context-23": {"en_word_hints":[["film","film","фильм"],["year","year","года"]]},
    "comparison-context-24": {"en_word_hints":[["coat","coat","пальто"],["shop","shop","магазине"]]},
    "comparison-context-25": {"en_word_hints":[["book","book","книга"]]},
    "comparison-context-26": {"en_word_hints":[["day","day","день"],["week","week","недели"]]},
    "comparison-context-27": {"en_word_hints":[["sister","sister","сестра"]]},
    "comparison-context-28": {"en_word_hints":[["bag","bag","сумка"]]},
    "C02-1": {"en_word_hints":[["box","box","коробка"]]},
    "new-comparison-01": {"en_word_hints":[["box","box","коробка"]]},
    "new-comparison-02": {"en_word_hints":[["person","person","человек"],["family","family","семье"]]},
    "new-comparison-03": {"en_word_hints":[["book","book","книга"]]},
    "new-comparison-04": {"en_word_hints":[["hotel","hotel","отель"],["city","city","городе"]]},
    "new-comparison-05": {"en_word_hints":[["film","film","фильм"]]},
    "new-comparison-06": {"en_word_hints":[["cake","cake","торт"]]},
    "extra-context-comparison-01": {"en_word_hints":[["street","street","улица"]]},
    "extra-context-comparison-02": {"en_word_hints":[["Math","math","математика"],["subject","subject","учебный предмет"]]},
    "extra-context-comparison-03": {"en_word_hints":[["rooms","room","комната"]]},
    "extra-context-comparison-04": {"en_word_hints":[["room","room","комната"]]},
    "extra-context-comparison-05": {"en_word_hints":[["ticket","ticket","билет"]]},
    "extra-context-comparison-06": {"word_hints":[["диван","sofa","диван"],["удобнее","comfortable","удобный"]],"en_word_hints":[["sofa","sofa","диван"],["comfortable","comfortable","удобный"]]},
    "like-would-like-1": {"en_word_hints":[["cooking","cook","готовить"]]},
    "like-would-like-2": {"en_word_hints":[["tea","tea","чай"]]},
    "like-would-like-3": {"en_word_hints":[["brother","brother","брат"],["cats","cat","кошка"]]},
    "like-would-like-4": {"en_word_hints":[["sister","sister","сестра"],["dogs","dog","собака"]]},
    "like-would-like-5": {"en_word_hints":[["coffee","coffee","кофе"]]},
    "like-would-like-6": {"en_word_hints":[["dancing","dance","танцевать"]]},
    "like-would-like-7": {"en_word_hints":[["doctor","doctor","врач"]]},
    "like-would-like-9": {"en_word_hints":[["playing","play","играть"],["chess","chess","шахматы"]]},
    "like-would-like-10": {"en_word_hints":[["cake","cake","пирог"]]},
    "like-would-like-11": {"en_word_hints":[["running","run","бегать"]]},
    "like-would-like-12": {"en_word_hints":[["travel","travel","путешествовать"],["year","year","год"]]},
    "like-would-like-13": {"en_word_hints":[["pizza","pizza","пицца"]]},
    "like-would-like-14": {"en_word_hints":[["live","live","жить"],["there","there","там"]]},
    "like-would-like-15": {"en_word_hints":[["like","like","нравиться"]]},
    "like-would-like-16": {"en_word_hints":[["friend","friend","друг"],["French","French","французский"]]},
    "extra-context-like-would-like-01": {"en_word_hints":[["reading","read","читать"]]},
    "extra-context-like-would-like-02": {"en_word_hints":[["help","help","помочь"],["boxes","box","коробка"]]},
    "extra-context-like-would-like-03": {"en_word_hints":[["eat","eat","есть"],["here","here","здесь"]]},
    "extra-context-like-would-like-04": {"en_word_hints":[["stay","stay","остаться"]]},
    "extra-context-like-would-like-05": {"en_word_hints":[["film","film","фильм"]]},
    "extra-context-like-would-like-06": {"en_word_hints":[["today","today","сегодня"]]},
    "present-continuous-now-C02": {"en_word_hints":[["dogs","dogs","собаки"],["garden","garden","сад"]]},
    "present-continuous-now-C03": {"en_word_hints":[["sister","sister","сестра"],["TV","TV","телевизор"]]},
    "present-continuous-now-C04": {"en_word_hints":[["dinner","dinner","ужин"]]},
    "present-continuous-now-C05": {"en_word_hints":[["yesterday","yesterday","вчера"]]},
    "present-continuous-now-C06": {"en_word_hints":[["noon","noon","полдень"],["children","children","дети"],["park","park","парк"]]},
    "present-continuous-now-C07": {"en_word_hints":[["yesterday","yesterday","вчера"],["asleep","asleep","спящий"]]},
    "present-continuous-now-C08": {"en_word_hints":[["Yesterday","yesterday","вчера"],["bus","bus","автобус"]]},
    "present-continuous-now-C09": {"en_word_hints":[["sleeping","sleep","спать"]]},
    "present-continuous-now-C10": {"en_word_hints":[["going","go","идти"]]},
    "present-continuous-now-C11": {"en_word_hints":[["working","work","работать"]]},
    "present-continuous-now-C12": {"en_word_hints":[["reading","read","читать"]]},
    "present-continuous-now-C13": {"en_word_hints":[["children","children","дети"],["playing","play","играть"]]},
    "present-continuous-now-C14": {"en_word_hints":[["make","make","делать"]]},
    "present-continuous-now-C15": {"en_word_hints":[["run","run","бежать"]]},
    "present-continuous-now-F01": {"en_word_hints":[["drawing","draw","рисовать"],["flower","flower","цветок"]]},
    "present-continuous-now-F02": {"en_word_hints":[["listening","listen","слушать"],["music","music","музыка"]]},
    "present-continuous-now-F03": {"en_word_hints":[["blue","blue","синее"],["coat","coat","пальто"]]},
    "present-continuous-now-F04": {"en_word_hints":[["letter","letter","письмо"]]},
    "present-continuous-now-F05": {"en_word_hints":[["cleaning","clean","убирать"],["room","room","комната"]]},
    "present-continuous-now-F06": {"en_word_hints":[["girls","girl","девочка"],["dancing","dance","танцевать"],["party","party","вечеринка"]]},
    "present-continuous-now-F07": {"en_word_hints":[["noon","noon","полдень"],["sofa","sofa","диван"]]},
    "present-continuous-now-F09": {"en_word_hints":[["cooking","cook","готовить"]]},
    "present-continuous-now-F10": {"en_word_hints":[["doing","do","делать"]]},
    "present-continuous-now-F11": {"en_word_hints":[["sleeping","sleep","спать"]]},
    "present-continuous-now-F12": {"en_word_hints":[["laughing","laugh","смеяться"]]},
    "present-continuous-now-F13": {"en_word_hints":[["studying","study","заниматься"]]},
    "present-continuous-now-F14": {"word_hints":[["улице","outside","на улице"],["снег","snow","снег"]],"en_word_hints":[["outside","outside","на улице"],["snow","snow","снег"]]},
    "present-continuous-now-F15": {"en_word_hints":[["soup","soup","суп"]]},
    "present-continuous-now-F16": {"en_word_hints":[["dog","dog","собака"],["floor","floor","пол"]]},
    "extra-context-present-continuous-now-01": {"en_word_hints":[["at home","at home","дома"],["this week","this week","на этой неделе"]]},
    "extra-context-present-continuous-now-03": {"en_word_hints":[["TV","TV","телевизор"]]},
    "extra-context-present-continuous-now-04": {"en_word_hints":[["washing the dishes","wash the dishes","мыть посуду"]]},
    "extra-context-present-continuous-now-05": {"en_word_hints":[["fast","fast","быстро"]]},
    "extra-context-present-continuous-now-07": {"en_word_hints":[["rude","rude","грубый"]]},
    "future-will-going-to-F01": {"en_word_hints":[["call","call","звонить"]]},
    "future-will-going-to-F02": {"en_word_hints":[["be late","be late","опоздать"]]},
    "future-will-going-to-F03": {"en_word_hints":[["arrive","arrive","прибывать"]]},
    "future-will-going-to-F04": {"en_word_hints":[["call","call","звонить"]]},
    "future-will-going-to-F05": {"en_word_hints":[["help","help","помогать"]]},
    "future-will-going-to-F07": {"en_word_hints":[["cook","cook","готовить"]]},
    "future-will-going-to-F08": {"en_word_hints":[["leave","leave","уходить"]]},
    "future-will-going-to-F09": {"en_word_hints":[["move","move","переехать"]]},
    "future-will-going-to-F10": {"en_word_hints":[["walk","walk","идти пешком"]]},
    "future-will-going-to-F12": {"en_word_hints":[["stay","stay","оставаться"]]},
    "future-will-going-to-F13": {"en_word_hints":[["call","call","звонить"]]},
    "future-will-going-to-F14": {"en_word_hints":[["work","work","работать"]]},
    "future-will-going-to-F15": {"en_word_hints":[["visit","visit","навещать"]]},
    "future-will-going-to-F16": {"en_word_hints":[["meet","meet","встречаться"]]},
    "future-will-going-to-F17": {"en_word_hints":[["tickets","tickets","билеты"]]},
    "future-will-going-to-F19": {"en_word_hints":[["stay","stay","оставаться"]]},
    "future-will-going-to-F20": {"en_word_hints":[["come","come","прийти"]]},
    "future-will-going-to-F21": {"en_word_hints":[["do","do","делать"]]},
    "future-will-going-to-F22": {"en_word_hints":[["ticket","ticket","билет"]]},
    "future-will-going-to-F23": {"en_word_hints":[["The doorbell is ringing","the doorbell is ringing","звонят в дверь"]]},
    "future-will-going-to-F24": {"en_word_hints":[["plan","plan","план"],["for tonight","for tonight","на сегодня вечером"]]},
    "future-will-going-to-F25": {"word_hints":[["тучи","clouds","тучи"],["пойдёт дождь","rains","идти (о дожде)"]],"en_word_hints":[["clouds","clouds","тучи"],["rain","rains","идти (о дожде)"]]},
    "future-will-going-to-F26": {"en_word_hints":[["promise","promise","обещать"]]},
    "future-will-going-to-F27": {"en_word_hints":[["travel","travel","путешествовать"]]},
    "future-will-going-to-F28": {"en_word_hints":[["bag","bag","сумка"],["heavy","heavy","тяжёлый"]]},
    "future-will-going-to-F29": {"word_hints":[["переехать","move","переезжать"],["план","plan","план"]],"en_word_hints":[["move","move","переезжать"],["plan","plan","план"]]},
    "future-will-going-to-F30": {"en_word_hints":[["glass","glass","стакан"],["falling","fall","падать"]]},
    "extra-context-future-will-going-to-01": {"en_word_hints":[["milk","milk","молоко"],["shop","shop","магазин"]]},
    "extra-context-future-will-going-to-02": {"en_word_hints":[["paint","paint","красить"],["room","room","комната"]]},
    "extra-context-future-will-going-to-03": {"en_word_hints":[["car","car","машина"]]},
    "extra-context-future-will-going-to-04": {"en_word_hints":[["home","home","домой"]]},
    "extra-context-future-will-going-to-05": {"en_word_hints":[["box","box","коробка"]]},
    "extra-context-future-will-going-to-07": {"en_word_hints":[["visit","visit","навещать"],["on Sunday","on Sunday","в воскресенье"]]},
    "there-is-there-are-C01": {"en_word_hints":[["wall","wall","стена"]]},
    "there-is-there-are-C02": {"en_word_hints":[["windows","window","окно"],["room","room","комната"]]},
    "there-is-there-are-C03": {"en_word_hints":[["fridge","fridge","холодильник"]]},
    "there-is-there-are-C05": {"en_word_hints":[["glass","glass","стакан"]]},
    "there-is-there-are-C07": {"en_word_hints":[["street","street","улица"]]},
    "there-is-there-are-C08": {"en_word_hints":[["nearby","nearby","поблизости"]]},
    "there-is-there-are-C09": {"en_word_hints":[["chairs","chair","стул"]]},
    "there-is-there-are-C10": {"en_word_hints":[["cups","cup","чашка"]]},
    "there-is-there-are-C11": {"en_word_hints":[["bottle","bottle","бутылка"]]},
    "there-is-there-are-C12": {"en_word_hints":[["chairs","chair","стул"]]},
    "there-is-there-are-C13": {"en_word_hints":[["garden","garden","сад"],["tree","tree","дерево"]]},
    "there-is-there-are-C14": {"en_word_hints":[["desk","desk","письменный стол"],["key","key","ключ"]]},
    "there-is-there-are-G01": {"en_word_hints":[["garden","garden","сад"]]},
    "there-is-there-are-G02": {"en_word_hints":[["apples","apple","яблоко"]]},
    "there-is-there-are-G03": {"en_word_hints":[["cup","cup","чашка"]]},
    "there-is-there-are-G04": {"en_word_hints":[["buses","bus","автобус"]]},
    "there-is-there-are-G05": {"en_word_hints":[["bathroom","bathroom","ванная"],["mirror","mirror","зеркало"]]},
    "there-is-there-are-G06": {"en_word_hints":[["fridge","fridge","холодильник"],["eggs","egg","яйцо"]]},
    "there-is-there-are-G07": {"en_word_hints":[["plants","plant","растение"]]},
    "there-is-there-are-G08": {"en_word_hints":[["nearby","nearby","поблизости"]]},
    "there-is-there-are-G09": {"en_word_hints":[["chairs","chair","стул"]]},
    "there-is-there-are-G11": {"en_word_hints":[["empty","empty","пустой"]]},
    "there-is-there-are-G12": {"en_word_hints":[["room","room","комната"],["armchair","armchair","кресло"],["window","window","окно"]]},
    "extra-context-there-is-there-are-01": {"en_word_hints":[["bag","bag","сумка"],["book","book","книга"]]},
    "extra-context-there-is-there-are-02": {"en_word_hints":[["hall","hall","зал"]]},
    "extra-context-there-is-there-are-04": {"en_word_hints":[["call","call","звонить"]]},
    "extra-context-there-is-there-are-05": {"en_word_hints":[["cup","cup","чашка"]]},
    "extra-context-there-is-there-are-07": {"en_word_hints":[["tables","table","стол"],["kitchen","kitchen","кухня"]]},
    "prepositions-of-movement-new-1": {"en_word_hints":[["kitten","kitten","Котёнок"]]},
    "prepositions-of-movement-new-2": {"en_word_hints":[["kitten","kitten","Котёнок"],["box","box","коробка"],["climbs","climb","карабкаться; здесь: выбираться"]]},
    "prepositions-of-movement-new-3": {"en_word_hints":[["kitten","kitten","Котёнок"]]},
    "prepositions-of-movement-new-4": {"en_word_hints":[["walks","walk","идти пешком"]]},
    "prepositions-of-movement-new-7": {"en_word_hints":[["stairs","stairs","лестница"]]},
    "prepositions-of-movement-new-8": {"en_word_hints":[["stairs","stairs","лестница"],["walks","walk","идти пешком"]]},
    "prepositions-of-movement-new-10": {"en_word_hints":[["kitten","kitten","Котёнок"],["sofa","sofa","диван"]]},
    "prepositions-of-movement-new-11": {"en_word_hints":[["skater","skater","фигурист"]]},
    "prepositions-of-movement-new-12": {"en_word_hints":[["kitten","kitten","Котёнок"]]},
    "prepositions-of-movement-new-14": {"en_word_hints":[["river","river","река"]]},
    "prepositions-of-movement-new-16": {"en_word_hints":[["kitten","kitten","котёнок"]]},
    "prepositions-of-movement-new-17": {"en_word_hints":[["library","library","библиотека"],["tram","tram","трамвай"]]},
    "prepositions-of-movement-new-18": {"en_word_hints":[["tree","tree","дерево"]]},
    "prepositions-of-movement-new-20": {"en_word_hints":[["envelope","envelope","конверт"]]},
    "prepositions-of-movement-new-21": {"en_word_hints":[["takes","takes","берёт; здесь достаёт"]]},
    "prepositions-of-movement-new-23": {"word_hints":[["упала","fell","упала; прошедшая форма fall"],["Чашка","cup","чашка"]],"en_word_hints":[["fell","fell","упала; прошедшая форма fall"],["cup","cup","чашка"]]},
    "prepositions-of-movement-new-24": {"en_word_hints":[["fell","fell","упала; прошедшая форма fall"]]},
    "prepositions-of-movement-new-26": {"word_hints":[["двери","door","дверь"]],"en_word_hints":[["door","door","дверь"]]},
    "prepositions-of-movement-new-29": {"en_word_hints":[["Push","push","толкнуть"],["cable","cable","кабель"],["hole","hole","отверстие"]]},
    "prepositions-of-movement-new-30": {"word_hints":[["Автобус","bus","автобус"]],"en_word_hints":[["bus","bus","автобус"]]},
    "prepositions-of-movement-new-31": {"en_word_hints":[["parcel","parcel","посылка"]]},
    "prepositions-of-movement-new-32": {"word_hints":[["проехал","went","поехал; прошедшая форма go"],["не остановился","did not stop","не остановился"],["Автобус","bus","автобус"]],"en_word_hints":[["went","went","поехал; прошедшая форма go"],["did not stop","did not stop","не остановился"],["bus","bus","автобус"]]},
    "prepositions-of-movement-new-33": {"en_word_hints":[["Wrap","wrap","обернуть"],["ribbon","ribbon","лента"],["box","box","коробка"]]},
    "prepositions-of-movement-new-36": {"word_hints":[["катится","rolls","катится"],["холму","hill","холм"],["Мяч","ball","мяч"]],"en_word_hints":[["rolls","rolls","катится"],["hill","hill","холм"],["ball","ball","мяч"]]},
    "prepositions-of-movement-new-38": {"en_word_hints":[["envelope","envelope","конверт"],["mailbox","mailbox","почтовый ящик"]]},
    "prepositions-of-movement-new-40": {"en_word_hints":[["Ticket prices","ticket prices","цены на билеты"]]},
    "prepositions-of-movement-new-41": {"en_word_hints":[["price","price","цена"]]},
    "prepositions-of-movement-new-42": {"en_word_hints":[["talk","talk","разговор"],["fight","fight","ссора; также драка"]]},
    "prepositions-of-movement-new-43": {"en_word_hints":[["ran","ran","прошедшая форма run; здесь часть «врезался»"]]},
    "prepositions-of-movement-new-44": {"en_word_hints":[["hard times","hard times","трудные времена"]]},
    "prepositions-of-movement-new-46": {"en_word_hints":[["the next page","the next page","следующая страница"]]},
    "prepositions-of-movement-new-47": {"en_word_hints":[["trouble","trouble","беда"],["safe","safe","в безопасности"]]},
    "prepositions-of-movement-new-48": {"word_hints":[["крыше","roof","крыша"],["Мяч","ball","мяч"]],"en_word_hints":[["roof","roof","крыша"],["ball","ball","мяч"]]},
    "prepositions-of-movement-new-49": {"en_word_hints":[["from start to finish","from start to finish","от начала до конца"]]},
    "extra-context-prepositions-of-movement-new-01": {"en_word_hints":[["an old photo","an old photo","старая фотография"]]},
    "extra-context-prepositions-of-movement-new-02": {"en_word_hints":[["trouble","trouble","неприятности"]]},
    "extra-context-prepositions-of-movement-new-04": {"full_word_hints":[["Брось","throw","бросить"],["стену","wall","стена"],["мяч","ball","мяч"]]},
    "extra-context-prepositions-of-movement-new-05": {"en_word_hints":[["walked","walked","пошла пешком; прошедшая форма walk"]]},
    "extra-context-prepositions-of-movement-new-06": {"en_word_hints":[["pot","pot","кастрюля"],["stove","stove","плита"]]},
    "extra-context-prepositions-of-movement-new-08": {"word_hints":[["ещё раз","again","ещё раз"],["план","plan","план"]],"en_word_hints":[["again","again","ещё раз"],["plan","plan","план"]]},
    "movement-mix-01": {"en_word_hints":[["sound","sound","звук"]]},
    "movement-mix-02": {"en_word_hints":[["photos","photos","фотографии"]]},
    "movement-mix-03": {"en_word_hints":[["roof","roof","крыша"]]},
    "movement-mix-04": {"en_word_hints":[["your answer","your answer","свой ответ"]]},
    "movement-mix-05": {"word_hints":[["двигает","pushes","двигает, толкает"],["чашку","cup","чашка"]],"en_word_hints":[["pushes","pushes","двигает, толкает"],["cup","cup","чашка"]]},
    "movement-mix-06": {"en_word_hints":[["keys","keys","ключи"]]},
    "movement-mix-07": {"word_hints":[["закатывается","rolls","катится"],["Мяч","ball","мяч"]],"en_word_hints":[["rolls","rolls","катится"],["ball","ball","мяч"]]},
    "movement-mix-08": {"en_word_hints":[["turns","turns","меняется, становится другой"]]},
    "movement-mix-09": {"en_word_hints":[["Send","send","отправить"]]},
    "movement-mix-11": {"en_word_hints":[["milk","milk","молоко"]]},
    "movement-mix-12": {"en_word_hints":[["edge","edge","край"],["roof","roof","крыша"]]}
  };
  for(const t of window.TRAINING_TOPICS)for(const q of t.exercises){
    if(Object.hasOwn(lexicon,q.id))Object.assign(q,lexicon[q.id]);
  }
})();

/* Practice the zero preposition alongside ordinary time, place and movement. */
(() => {
  const none='Без предлога';
  const sets=[
    {
      topic:'prepositions-time',key:'time',
      note:'Last week, this morning, next Monday и yesterday уже отвечают на вопрос «когда?». Перед ними не ставим in, on или at.',
      examples:[['We met on Friday.','Мы встретились в пятницу.'],['We met last Friday.','Мы встретились в прошлую пятницу.']],
      choices:[
        ['last-week','We had a lesson ___ last week.','У нас был урок на прошлой неделе.',['on','in','at'],'Last week уже значит «на прошлой неделе». Предлог не нужен.'],
        ['this-morning','I called you ___ this morning.','Я звонил(а) тебе сегодня утром.',['in','at','on'],'В in the morning нужен in. Но this morning значит «сегодня утром», и перед ним in не ставим.'],
        ['yesterday','I saw Mia ___ yesterday.','Я видел(а) Мию вчера.',['at','on','in'],'Yesterday уже значит «вчера». Скажи I saw Mia yesterday, без предлога.']
      ],
      full:['next-monday','Увидимся в следующий понедельник!',['See you next Monday!', "I'll see you next Monday", 'I will see you next Monday', "We'll see each other next Monday", 'See you on Monday next week'],'On Monday — «в понедельник», но next Monday — «в следующий понедельник», без on.']
    },
    {
      topic:'prepositions-place',key:'place',
      note:'Here (здесь), there (там), upstairs (наверху) и outside (на улице, снаружи) могут сами сказать, где кто-то или что-то находится.',
      examples:[['The bag is on the chair.','Сумка на стуле.'],['The bag is here.','Сумка здесь.']],
      choices:[
        ['here','Your bag is ___ here.','Твоя сумка здесь.',['in','at','on'],'Here само значит «здесь». Your bag is here, без предлога.'],
        ['upstairs','The keys are ___ upstairs.','Ключи наверху.',['at','on','in'],'Upstairs уже значит «наверху», когда речь о верхнем этаже. Предлог не нужен.'],
        ['outside','The kids are ___ outside.','Дети на улице.',['on','in','at'],'Outside само значит «снаружи» или «на улице». Перед ним предлог не нужен.']
      ],
      full:['there','Книга там.',['The book is there.', "The book's there", 'The book is over there', "The book's over there"],'There уже значит «там». Over there тоже подходит, если вы показываете, где книга: «вон там».']
    },
    {
      topic:'prepositions-of-movement-new',key:'move',
      note:'С глаголами движения home, here, there и upstairs сами могут отвечать на вопрос «куда?»: домой, сюда, туда, наверх. Предлог to перед ними не нужен.',
      examples:[['Let’s go to the café.','Пойдём в кафе.'],['Let’s go home.','Пойдём домой.'],['I’m at home.','Я дома.']],
      choices:[
        ['home','Let’s go ___ home.','Пойдём домой.',['to','at','in'],'Go home значит «идти домой», без to. А «быть дома» — be at home.'],
        ['here','Come ___ here, please.','Подойди сюда, пожалуйста.',['at','to','in'],'Here с come значит «сюда». Come here, без to.'],
        ['upstairs','She went ___ upstairs.','Она поднялась наверх.',['on','at','to'],'Upstairs с went значит «наверх». Скажи she went upstairs, без предлога.']
      ],
      full:['there','Мы пошли туда.',['We went there.', 'We walked there', 'We went over there', 'We walked over there'],'There с went или walked значит «туда». В we went there предлог to не нужен.']
    }
  ];
  for(const set of sets){
    const t=window.TRAINING_TOPICS.find(x=>x.id===set.topic);
    if(!t)continue;
    t.intro=[...(t.intro||[]),{title:'Когда предлог не нужен',text:set.note,examples:set.examples}];
    const focus={practiceFocus:'no-preposition',explain_skip:true};
    for(const [i,[key,material,translation,decoys,feedback_explanation]] of set.choices.entries()){
      const options=[...decoys];
      options.splice((i+set.key.length)%4,0,none);
      const sentence=material.replace(' ___','');
      t.exercises.push({...focus,id:'no-prep-'+set.key+'-'+key,mode:'choice',
        instruction:'Выбери предлог или «Без предлога»',material,translation,answer:none,answers:[none],options,
        correct_sentence:sentence,correct_display:sentence,feedback_explanation});
    }
    const [key,ru,answers,feedback_explanation]=set.full;
    const answer=answers[0];
    t.exercises.push({...focus,id:'no-prep-'+set.key+'-'+key,mode:'full',
      instruction:'Переведи предложение на английский',material:ru,answer,answers,
      correct_sentence:answer,correct_display:answer,feedback_explanation,
      full_translation_prompt:ru,full_translation_answer:answer,full_translation_accepted_answers:answers.slice(1)});
  }
})();


/* Frequency and fixed preposition phrases from the learner's 23 Dec examples. */
(() => {
  const topics=window.TRAINING_TOPICS;
  const time=topics.find(t=>t.id==='prepositions-time');
  const place=topics.find(t=>t.id==='prepositions-place');
  const addNote=(topic,id,note)=>{
    const card=topic?.cards.find(c=>c.id===id);
    if(!card)return;
    card.visibleNotes=[...(card.visibleNotes||[]),note];
    card.optionalSections=[...(card.optionalSections||[]),note];
  };
  addNote(time,'P11',{
    title:'Сколько раз в день или неделю?',
    text:'После количества раз a day / a week / a month означает «в день / в неделю / в месяц». Здесь a — за один такой период. Предлог in, on или at перед a day не нужен. Once — один раз, twice — два раза, a couple of times — пару раз.',
    examples:[['once a week','раз в неделю'],['twice a day','два раза в день'],['I walk a couple of times a day.','Я гуляю пару раз в день.'],['She dances three times a week.','Она танцует три раза в неделю.']]
  });
  addNote(place,'P09',{
    title:'Depend on — зависеть от',
    text:'Здесь on не про место, а часть выражения depend on. Depending on + существительное означает «в зависимости от»: depending on my mood — в зависимости от моего настроения.',
    examples:[['It depends on the weather.','Это зависит от погоды.'],['I choose music depending on my mood.','Я выбираю музыку в зависимости от настроения.']],
    fixedExpressions:['depend on','depending on']
  });
  const choice=(topic,id,material,translation,answer,options,feedback,choice_feedback,hints=[],enHints=[])=>{
    if(!topic)return;
    const sentence=material.replace('___',answer);
    topic.exercises.push({id,mode:'choice',instruction:'Выбери ответ',material,translation,russian:translation,
      answer,answers:[answer],options,correct_sentence:sentence,correct_display:sentence,
      feedback_explanation:feedback,choice_feedback,word_hints:hints,en_word_hints:enHints,explain_skip:true});
  };
  const full=(topic,id,ru,answers,feedback,hints)=>{
    if(!topic)return;
    const answer=answers[0];
    topic.exercises.push({id,mode:'full',instruction:'Переведи на английский',material:ru,russian:ru,
      answer,answers,correct_sentence:answer,correct_display:answer,feedback_explanation:feedback,
      full_translation_prompt:ru,full_translation_answer:answer,full_translation_accepted_answers:answers.slice(1),
      word_hints:hints,full_word_hints:hints,explain_skip:true});
  };
  choice(time,'time-frequency-day-20261223','I walk twice ___ day.','Я гуляю два раза в день.','a',['in','a','on'],
    'Twice a day — «два раза в день». A здесь означает «за один день», дополнительный предлог не нужен.',
    {in:'In обычно означает «в течение» или «через». Для частоты употребляем twice a day.',on:'On употребляем с конкретными днями, например on Monday.'},
    [['гуляю','walk','гулять']],[['walk','walk','гулять'],['twice','twice','два раза']]);
  full(time,'time-frequency-week-20261223','Я танцую два раза в неделю.',
    ['I dance twice a week.','I dance two times a week.','I dance twice per week.','I dance two times per week.'],
    'Twice или two times — два раза. A week (или per week) — в неделю. Не нужен предлог in или on.',
    [['танцую','dance','танцевать'],['два раза','twice','два раза']]);
  full(time,'time-frequency-couple-20261223','Я читаю пару раз в день.',
    ['I read a couple of times a day.','I read a couple of times per day.','I read twice a day.','I read twice per day.','I read two times a day.','I read two times per day.'],
    'A couple of times — пару раз; a day — в день, без предлога. Если имеется в виду ровно два раза, twice тоже подходит.',
    [['читаю','read','читать'],['пару раз','a couple of times','пару раз']]);
  choice(place,'place-depend-on-20261223','It depends ___ the weather.','Это зависит от погоды.','on',['from','on','of'],
    'Depend on — «зависеть от». Предлог после depend — on.',{from:'По-русски «от» не значит, что здесь нужен from.',of:'После depend ставим on, а не of.'},
    [['погоды','weather','погода']],[['depends','depend','зависеть'],['weather','weather','погода']]);
  full(place,'place-depending-on-20261223','Я выбираю музыку в зависимости от настроения.',
    ['I choose music depending on my mood.','I choose music based on my mood.','I choose music depending on how I feel.','I choose music according to my mood.','I choose my music depending on my mood.','I choose my music based on my mood.','I choose my music according to my mood.','I pick music depending on my mood.','I pick music based on my mood.','I pick music according to my mood.'],
    'Depending on + существительное — «в зависимости от». Based on тоже подходит по смыслу: «исходя из».',
    [['выбираю','choose','выбирать'],['в зависимости от','depending on','в зависимости от'],['настроения','mood','настроение']]);
})();
