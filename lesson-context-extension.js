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
        "explanation": "The sooner we start, the better передаёт зависимость: раннее начало делает ситуацию лучше. Можно также сказать earlier или begin.",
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
    C07:'Чем …, тем …: the + сравнительная форма в обеих частях.',
    C08:'В этих выражениях as … as не сравнивает два предмета.',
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
    'extra-context-comparison-07': [['раньше','soon','скоро; в ближайшее время']],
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
