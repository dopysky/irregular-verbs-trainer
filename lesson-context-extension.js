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
        "en": "Stay put until I ___ back.",
        "answers": [
          "get",
          "come",
          "am",
          "’m",
          "'m"
        ],
        "explanation": "До момента возвращения действие продолжается. После until для будущего события здесь используют настоящее, а не will.",
        "hints": [
          [
            "Оставайся на месте",
            "stay put",
            "не уходить с места"
          ]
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
        "ru": "Перед лекцией в зале никого не было",
        "en": "There ___ anyone in the hall before the lecture",
        "answers": [
          "wasn't",
          "was not"
        ],
        "explanation": "С anyone в таком предложении нужно отрицание wasn't / was not: речь о прошлом и об отсутствии людей.",
        "hints": [
          [
            "зале",
            "hall",
            "зал"
          ],
          [
            "лекцией",
            "lecture",
            "лекция"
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
      note('In или into?','In — уже внутри. Into — движение внутрь.',[['The kitten is in the room.','Котёнок уже в комнате.']]),
      note('Войти или выйти из ситуации','Into и out of так же работают в переносном смысле.',[['get into trouble','попасть в беду'],['get out of trouble','выбраться из неприятностей']]),
      note('Попасть не в те руки','Устойчивое выражение. Fell — прошедшая форма fall.',[['The letter fell into the wrong hands.','Письмо попало не в те руки.']])
    ],
    'PM-R02':[
      note('От кого и кому','From — отправитель. To — получатель.',[['This message is from Mia to Leo.','Это сообщение от Мии для Лео.']]),
      note('Домой: без to','Go home — «идти домой».',[['I’m going home.','Я иду домой.']])
    ],
    'PM-R03':[note('Цены тоже идут вверх и вниз','Up — показатель растёт. Down — снижается.',[['Rent goes up every year.','Аренда дорожает каждый год.'],['The temperature went down after sunset.','После заката температура снизилась.']])],
    'PM-R04':[note('On или onto?','On — уже на поверхности. Onto — движение на неё.',[['The kitten is on the sofa.','Котёнок уже на диване.']])],
    'PM-R05':[
      note('Пересечь сверху','Over — через препятствие сверху.',[['She climbed over the fence.','Она перелезла через забор.']]),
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
