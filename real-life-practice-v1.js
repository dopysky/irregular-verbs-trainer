/* Согласованные 30 заданий: study_blocks/real-life-practice-v1. */
(() => {
  const rows=[
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti01",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "There ___ two small plants on the shelf",
      "russian": "На полке стоят два маленьких растения",
      "translation": "На полке стоят два маленьких растения",
      "answer": "are",
      "answers": [
        "are"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "There are two small plants on the shelf",
      "rule_id": "THERE-R01",
      "feedback_explanation": "Два растения: there are.",
      "word_hints": [
        [
          "полке",
          "shelf",
          "полка"
        ],
        [
          "растения",
          "plant",
          "растение"
        ]
      ],
      "en_word_hints": [
        [
          "shelf",
          "shelf",
          "полка"
        ]
      ],
      "options": [
        "is",
        "are"
      ],
      "choice_feedback": {
        "is": "Два растения: there are."
      }
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti02",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "There ___ a large window in the room",
      "russian": "В комнате большое окно",
      "translation": "В комнате большое окно",
      "answer": "is",
      "answers": [
        "is"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "There is a large window in the room",
      "rule_id": "THERE-R01",
      "feedback_explanation": "Говорим об одном окне: there is.",
      "word_hints": [
        [
          "окно",
          "window",
          "окно"
        ]
      ],
      "en_word_hints": []
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti03",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "There ___ a lot of snow outside",
      "russian": "На улице много снега",
      "translation": "На улице много снега",
      "answer": "is",
      "answers": [
        "is"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "There is a lot of snow outside",
      "rule_id": "THERE-R01",
      "feedback_explanation": "Snow не считаем по штукам, поэтому здесь is.",
      "word_hints": [
        [
          "снега",
          "snow",
          "снег"
        ]
      ],
      "en_word_hints": []
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti04",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "На снимке один маленький кактус. Скажи, что он есть на полке.",
      "russian": "",
      "translation": "",
      "answer": "There is a small cactus on the shelf",
      "answers": [
        "There is a small cactus on the shelf"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "There is a small cactus on the shelf",
      "rule_id": "THERE-R01",
      "feedback_explanation": "Один кактус: there is.",
      "word_hints": [],
      "en_word_hints": [],
      "options": [
        "There is a small cactus on the shelf",
        "There are a small cactus on the shelf"
      ],
      "choice_feedback": {
        "There are a small cactus on the shelf": "Один кактус: there is."
      }
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti05",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "___ there a café near the hotel?",
      "russian": "Рядом с отелем есть кафе?",
      "translation": "Рядом с отелем есть кафе?",
      "answer": "Is",
      "answers": [
        "Is"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "Is there a café near the hotel?",
      "rule_id": "THERE-R03",
      "feedback_explanation": "Спрашиваем об одном кафе: Is there…?",
      "word_hints": [
        [
          "отелем",
          "hotel",
          "отель"
        ]
      ],
      "en_word_hints": [
        [
          "near",
          "near",
          "рядом с"
        ]
      ]
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti06",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "How many plants ___ there by the window?",
      "russian": "Сколько растений у окна?",
      "translation": "Сколько растений у окна?",
      "answer": "are",
      "answers": [
        "are"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "How many plants are there by the window?",
      "rule_id": "THERE-R04",
      "feedback_explanation": "После how many здесь спрашиваем о нескольких предметах: are there.",
      "word_hints": [
        [
          "растений",
          "plant",
          "растение"
        ]
      ],
      "en_word_hints": []
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti07",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "Спрашивают: Are there any shops near the hotel? Ты знаешь, что магазинов рядом нет.",
      "russian": "",
      "translation": "",
      "answer": "No, there aren’t",
      "answers": [
        "No, there aren’t"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "No, there aren’t",
      "rule_id": "THERE-R03",
      "feedback_explanation": "В коротком ответе повторяем there и форму are: No, there aren’t.",
      "word_hints": [],
      "en_word_hints": [
        [
          "shops",
          "shop",
          "магазин"
        ]
      ],
      "options": [
        "No, there aren’t",
        "No, it isn’t",
        "No, there isn’t"
      ],
      "choice_feedback": {
        "No, it isn’t": "В коротком ответе повторяем there и форму are: No, there aren’t.",
        "No, there isn’t": "В коротком ответе повторяем there и форму are: No, there aren’t."
      }
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti08",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "Ты уже рассказала про растение. Теперь скажи, где оно стоит.",
      "russian": "",
      "translation": "",
      "answer": "It’s by the window",
      "answers": [
        "It’s by the window"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "It’s by the window",
      "rule_id": "THERE-R05",
      "feedback_explanation": "Мы уже знаем о растении. It заменяет a plant; теперь сообщаем, где оно стоит.",
      "word_hints": [],
      "en_word_hints": [],
      "options": [
        "There’s a plant",
        "It’s by the window",
        "There are two plants"
      ],
      "choice_feedback": {
        "There’s a plant": "Мы уже знаем о растении. It заменяет a plant; теперь сообщаем, где оно стоит.",
        "There are two plants": "Мы уже знаем о растении. It заменяет a plant; теперь сообщаем, где оно стоит."
      }
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti09",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "Что можно делать рядом с отелем?",
      "russian": "Рядом с отелем можно взять велосипед напрокат",
      "translation": "Рядом с отелем можно взять велосипед напрокат",
      "answer": "You can rent a bike near the hotel",
      "answers": [
        "You can rent a bike near the hotel"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "You can rent a bike near the hotel",
      "rule_id": "THERE-R05",
      "feedback_explanation": "You can говорит о возможности что-то сделать. There is / are говорит о наличии.",
      "word_hints": [],
      "en_word_hints": [],
      "options": [
        "You can rent a bike near the hotel",
        "There is a bike near the hotel",
        "There are bikes near the hotel"
      ],
      "choice_feedback": {
        "There is a bike near the hotel": "You can говорит о возможности что-то сделать. There is / are говорит о наличии.",
        "There are bikes near the hotel": "You can говорит о возможности что-то сделать. There is / are говорит о наличии."
      }
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti10",
      "mode": "full",
      "instruction": "Переведи на английский",
      "material": "Рядом с отелем есть прокат велосипедов. Начни с There is",
      "russian": "Рядом с отелем есть прокат велосипедов. Начни с There is",
      "translation": "",
      "answer": "There is a bike rental shop near the hotel",
      "answers": [
        "There is a bike rental shop near the hotel",
        "There’s a bike rental shop near the hotel"
      ],
      "accepted_alternatives": [
        "There’s a bike rental shop near the hotel"
      ],
      "correct_sentence": "There is a bike rental shop near the hotel",
      "rule_id": "THERE-R01",
      "feedback_explanation": "Одна точка проката: there is. Сокращение there’s тоже подходит.",
      "word_hints": [
        [
          "прокат велосипедов",
          "bike rental shop",
          "прокат велосипедов"
        ]
      ],
      "en_word_hints": [],
      "full_translation_prompt": "Рядом с отелем есть прокат велосипедов. Начни с There is",
      "full_translation_answer": "There is a bike rental shop near the hotel",
      "full_translation_accepted_answers": [
        "There’s a bike rental shop near the hotel"
      ]
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti11",
      "mode": "full",
      "instruction": "Переведи на английский",
      "material": "У окна много растений. Начни с There are",
      "russian": "У окна много растений. Начни с There are",
      "translation": "",
      "answer": "There are a lot of plants by the window",
      "answers": [
        "There are a lot of plants by the window",
        "There are lots of plants by the window",
        "There are many plants by the window",
        "There are a lot of plants near the window",
        "There are lots of plants near the window",
        "There are many plants near the window"
      ],
      "accepted_alternatives": [
        "There are lots of plants by the window",
        "There are many plants by the window",
        "There are a lot of plants near the window",
        "There are lots of plants near the window",
        "There are many plants near the window"
      ],
      "correct_sentence": "There are a lot of plants by the window",
      "rule_id": "THERE-R01",
      "feedback_explanation": "Растений много: there are. A lot of, lots of и many передают нужный смысл.",
      "word_hints": [["растений","plant","растение"],["окна","window","окно"]],
      "en_word_hints": [],
      "full_translation_prompt": "У окна много растений. Начни с There are",
      "full_translation_answer": "There are a lot of plants by the window",
      "full_translation_accepted_answers": [
        "There are lots of plants by the window",
        "There are many plants by the window",
        "There are a lot of plants near the window",
        "There are lots of plants near the window",
        "There are many plants near the window"
      ]
    }
  },
  {
    "topic": "there-is-there-are",
    "exercise": {
      "id": "real-life-01-ti12",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "На фото из поездки пляж. Нужно сказать, что рядом нет магазинов.",
      "russian": "",
      "translation": "",
      "answer": "There aren’t any shops near the beach",
      "answers": [
        "There aren’t any shops near the beach"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "There aren’t any shops near the beach",
      "rule_id": "THERE-R02",
      "feedback_explanation": "Shops во множественном числе. Для отсутствия подходят there aren’t any и there are no.",
      "word_hints": [
        [
          "пляж",
          "beach",
          "пляж"
        ]
      ],
      "en_word_hints": [],
      "options": [
        "There aren’t any shops near the beach",
        "There isn’t any shops near the beach",
        "There is a shop near the beach"
      ],
      "choice_feedback": {
        "There isn’t any shops near the beach": "Shops во множественном числе. Для отсутствия подходят there aren’t any и there are no.",
        "There is a shop near the beach": "Shops во множественном числе. Для отсутствия подходят there aren’t any и there are no."
      }
    }
  },
  {
    "topic": "prepositions-place",
    "exercise": {
      "id": "real-life-01-pl01",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "The pot is ___ the shelf",
      "russian": "Горшок стоит на полке",
      "translation": "Горшок стоит на полке",
      "context": "На картинке горшок стоит прямо на полке",
      "answer": "on",
      "answers": [
        "on"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "The pot is on the shelf",
      "rule_id": "P02",
      "feedback_explanation": "Горшок стоит на поверхности: on.",
      "word_hints": [
        [
          "горшок",
          "pot",
          "горшок"
        ],
        [
          "полке",
          "shelf",
          "полка"
        ]
      ],
      "en_word_hints": [
        [
          "pot",
          "pot",
          "цветочный горшок"
        ],
        [
          "shelf",
          "shelf",
          "полка"
        ]
      ],
      "options": [
        "on",
        "under",
        "behind"
      ],
      "choice_feedback": {
        "under": "Горшок стоит на поверхности: on.",
        "behind": "Горшок стоит на поверхности: on."
      }
    }
  },
  {
    "topic": "prepositions-place",
    "exercise": {
      "id": "real-life-01-pl02",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "The jacket is ___ the door",
      "russian": "Куртка за дверью",
      "translation": "Куртка за дверью",
      "context": "Куртка висит за открытой дверью, и её не видно из комнаты",
      "answer": "behind",
      "answers": [
        "behind"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "The jacket is behind the door",
      "rule_id": "P07",
      "feedback_explanation": "Дверь находится перед курткой: куртка behind the door.",
      "word_hints": [
        [
          "Куртка",
          "jacket",
          "куртка"
        ],
        [
          "дверью",
          "door",
          "дверь"
        ]
      ],
      "en_word_hints": [
        [
          "jacket",
          "jacket",
          "куртка"
        ]
      ],
      "options": [
        "in front of",
        "behind",
        "on"
      ],
      "choice_feedback": {
        "in front of": "Дверь находится перед курткой: куртка behind the door.",
        "on": "Дверь находится перед курткой: куртка behind the door."
      }
    }
  },
  {
    "topic": "prepositions-time",
    "exercise": {
      "id": "real-life-01-tm01",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "The dance class starts ___ seven",
      "russian": "Занятие по танцам начинается в семь",
      "translation": "Занятие по танцам начинается в семь",
      "answer": "at",
      "answers": [
        "at"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "The dance class starts at seven",
      "rule_id": "P12",
      "feedback_explanation": "С точным временем ставим at.",
      "word_hints": [
        [
          "Занятие по танцам",
          "dance class",
          "занятие по танцам"
        ]
      ],
      "en_word_hints": [
        [
          "dance class",
          "dance class",
          "занятие по танцам"
        ]
      ]
    }
  },
  {
    "topic": "prepositions-time",
    "exercise": {
      "id": "real-life-01-tm02",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "We fly to Vietnam ___ Friday morning",
      "russian": "Мы летим во Вьетнам в пятницу утром",
      "translation": "Мы летим во Вьетнам в пятницу утром",
      "answer": "on",
      "answers": [
        "on"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "We fly to Vietnam on Friday morning",
      "rule_id": "P11",
      "feedback_explanation": "Указано утро конкретного дня, поэтому on.",
      "word_hints": [],
      "en_word_hints": []
    }
  },
  {
    "topic": "prepositions-of-movement-new",
    "exercise": {
      "id": "real-life-01-mv01",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "Sunlight comes in ___ the window",
      "russian": "Солнечный свет проникает через окно",
      "translation": "Солнечный свет проникает через окно",
      "context": "Свет идёт с улицы в комнату через стекло",
      "answer": "through",
      "answers": [
        "through"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "Sunlight comes in through the window",
      "rule_id": "PM-R06",
      "feedback_explanation": "Свет проходит через окно: through.",
      "word_hints": [
        [
          "Солнечный свет",
          "sunlight",
          "солнечный свет"
        ]
      ],
      "en_word_hints": [
        [
          "Sunlight",
          "sunlight",
          "солнечный свет"
        ]
      ],
      "options": [
        "through",
        "around",
        "along"
      ],
      "choice_feedback": {
        "around": "Свет проходит через окно: through.",
        "along": "Свет проходит через окно: through."
      }
    }
  },
  {
    "topic": "prepositions-of-movement-new",
    "exercise": {
      "id": "real-life-01-mv02",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "The turtle swims ___ the bay",
      "russian": "Черепаха переплывает залив",
      "translation": "Черепаха переплывает залив",
      "context": "Черепаха переплывает мелкий залив с одного берега на другой",
      "answer": "across",
      "answers": [
        "across"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "The turtle swims across the bay",
      "rule_id": "PM-R05",
      "feedback_explanation": "От одного края к другому: across.",
      "word_hints": [
        [
          "Черепаха",
          "turtle",
          "черепаха"
        ],
        [
          "залив",
          "bay",
          "залив"
        ]
      ],
      "en_word_hints": [
        [
          "bay",
          "bay",
          "залив"
        ],
        [
          "turtle",
          "turtle",
          "черепаха"
        ]
      ],
      "options": [
        "past",
        "around",
        "across"
      ],
      "choice_feedback": {
        "past": "От одного края к другому: across.",
        "around": "От одного края к другому: across."
      }
    }
  },
  {
    "topic": "like-would-like",
    "exercise": {
      "id": "real-life-01-lk01",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "I ___ to see sea turtles one day",
      "russian": "Я хотела бы когда-нибудь увидеть морских черепах",
      "translation": "Я хотела бы когда-нибудь увидеть морских черепах",
      "context": "Ты ещё не видела морских черепах, но мечтаешь увидеть",
      "answer": "would like",
      "answers": [
        "would like"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "I would like to see sea turtles one day",
      "rule_id": "LWL-R02",
      "feedback_explanation": "Здесь речь о желании, а не о том, что обычно нравится: would like.",
      "word_hints": [
        [
          "морских черепах",
          "sea turtles",
          "морские черепахи"
        ],
        [
          "когда-нибудь",
          "one day",
          "когда-нибудь"
        ]
      ],
      "en_word_hints": [
        [
          "sea turtles",
          "sea turtle",
          "морская черепаха"
        ],
        [
          "one day",
          "one day",
          "когда-нибудь"
        ]
      ],
      "options": [
        "like",
        "would like"
      ],
      "choice_feedback": {
        "like": "Здесь речь о желании, а не о том, что обычно нравится: would like."
      }
    }
  },
  {
    "topic": "like-would-like",
    "exercise": {
      "id": "real-life-01-lk02",
      "mode": "full",
      "instruction": "Переведи на английский",
      "material": "Мне нравится танцевать дома. Начни с I like",
      "russian": "Мне нравится танцевать дома. Начни с I like",
      "translation": "",
      "answer": "I like dancing at home",
      "answers": [
        "I like dancing at home",
        "I like to dance at home"
      ],
      "accepted_alternatives": [
        "I like to dance at home"
      ],
      "correct_sentence": "I like dancing at home",
      "rule_id": "LWL-R01",
      "feedback_explanation": "Когда говорим о том, что нравится делать вообще, возможны обе формы.",
      "word_hints": [["танцевать","dance","танцевать"],["дома","at home","дома"]],
      "en_word_hints": [],
      "full_translation_prompt": "Мне нравится танцевать дома. Начни с I like",
      "full_translation_answer": "I like dancing at home",
      "full_translation_accepted_answers": [
        "I like to dance at home"
      ]
    }
  },
  {
    "topic": "present-continuous-now",
    "exercise": {
      "id": "real-life-01-ct01",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "Please wait a minute. I ___ a new AI tool right now. (try)",
      "russian": "Я прямо сейчас пробую новый инструмент с ИИ",
      "translation": "Я прямо сейчас пробую новый инструмент с ИИ",
      "context": "Подожди минутку",
      "answer": "am trying",
      "answers": [
        "am trying",
        "’m trying",
        "'m trying"
      ],
      "accepted_alternatives": [
        "’m trying",
        "'m trying"
      ],
      "correct_sentence": "Please wait a minute. I am trying a new AI tool right now.",
      "rule_id": "PCN-R01",
      "feedback_explanation": "Действие идёт прямо сейчас: am + trying.",
      "word_hints": [
        [
          "инструмент с ИИ",
          "AI tool",
          "инструмент с ИИ"
        ],
        [
          "прямо сейчас",
          "right now",
          "прямо сейчас"
        ]
      ],
      "en_word_hints": [
        [
          "AI tool",
          "AI tool",
          "инструмент с ИИ"
        ],
        [
          "right now",
          "right now",
          "прямо сейчас"
        ]
      ]
    }
  },
  {
    "topic": "present-continuous-now",
    "exercise": {
      "id": "real-life-01-ct02",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "I ___ at eight last night",
      "russian": "Вчера в восемь вечера я танцевала",
      "translation": "Вчера в восемь вечера я танцевала",
      "context": "Вчера в восемь ты была в середине танцевального занятия",
      "answer": "was dancing",
      "answers": [
        "was dancing"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "I was dancing at eight last night",
      "rule_id": "PCN-R02",
      "feedback_explanation": "Действие шло в конкретный момент в прошлом: was dancing.",
      "word_hints": [],
      "en_word_hints": [
        [
          "last night",
          "last night",
          "вчера вечером"
        ]
      ],
      "options": [
        "was dancing",
        "am dancing",
        "will dance"
      ],
      "choice_feedback": {
        "am dancing": "Действие шло в конкретный момент в прошлом: was dancing.",
        "will dance": "Действие шло в конкретный момент в прошлом: was dancing."
      }
    }
  },
  {
    "topic": "future-will-going-to",
    "exercise": {
      "id": "real-life-01-fu01",
      "mode": "full",
      "instruction": "Переведи на английский",
      "material": "Я собираюсь попробовать ComfyUI на выходных. Используй going to",
      "russian": "Я собираюсь попробовать ComfyUI на выходных. Используй going to",
      "translation": "",
      "answer": "I’m going to try ComfyUI this weekend",
      "answers": [
        "I’m going to try ComfyUI this weekend",
        "I am going to try ComfyUI this weekend"
      ],
      "accepted_alternatives": [
        "I am going to try ComfyUI this weekend"
      ],
      "correct_sentence": "I’m going to try ComfyUI this weekend",
      "rule_id": "FW-R02",
      "feedback_explanation": "О намерении: am going to + try.",
      "word_hints": [
        [
          "на выходных",
          "this weekend",
          "на выходных"
        ]
      ],
      "en_word_hints": [],
      "full_translation_prompt": "Я собираюсь попробовать ComfyUI на выходных. Используй going to",
      "full_translation_answer": "I’m going to try ComfyUI this weekend",
      "full_translation_accepted_answers": [
        "I am going to try ComfyUI this weekend"
      ]
    }
  },
  {
    "topic": "future-will-going-to",
    "exercise": {
      "id": "real-life-01-fu02",
      "mode": "choice",
      "instruction": "Выбери ответ",
      "material": "I ___ you",
      "russian": "Я помогу тебе",
      "translation": "Я помогу тебе",
      "context": "Ты только что узнала, что подруге нужна помощь с приложением",
      "answer": "will help",
      "answers": [
        "will help"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "I will help you",
      "rule_id": "FW-R03",
      "feedback_explanation": "Решение принято прямо сейчас. В этом задании из данных форм подходит will help.",
      "word_hints": [],
      "en_word_hints": [],
      "options": [
        "will help",
        "am helping",
        "helped"
      ],
      "choice_feedback": {
        "am helping": "Решение принято прямо сейчас. В этом задании из данных форм подходит will help.",
        "helped": "Решение принято прямо сейчас. В этом задании из данных форм подходит will help."
      }
    }
  },
  {
    "topic": "comparison",
    "exercise": {
      "id": "real-life-01-co01",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "This room is ___ than that one. (bright)",
      "russian": "Эта комната светлее той",
      "translation": "Эта комната светлее той",
      "context": "На первом фото зал светлее, чем на втором",
      "answer": "brighter",
      "answers": [
        "brighter"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "This room is brighter than that one.",
      "rule_id": "C02",
      "feedback_explanation": "Bright — короткое прилагательное: brighter + than.",
      "word_hints": [
        [
          "той",
          "that one",
          "та комната"
        ]
      ],
      "en_word_hints": [
        [
          "bright",
          "bright",
          "светлый"
        ],
        [
          "that one",
          "that one",
          "та комната"
        ]
      ]
    }
  },
  {
    "topic": "comparison",
    "exercise": {
      "id": "real-life-01-co02",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "These tickets are ___ than those. (cheap)",
      "russian": "Эти билеты дешевле тех",
      "translation": "Эти билеты дешевле тех",
      "context": "Билеты в этот парк дешевле билетов в тот парк",
      "answer": "cheaper",
      "answers": [
        "cheaper"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "These tickets are cheaper than those.",
      "rule_id": "C02",
      "feedback_explanation": "Cheap → cheaper; than вводит то, с чем сравниваем.",
      "word_hints": [
        [
          "билеты",
          "tickets",
          "билеты"
        ]
      ],
      "en_word_hints": [
        [
          "tickets",
          "ticket",
          "билет"
        ],
        [
          "those",
          "those",
          "те билеты"
        ]
      ]
    }
  },
  {
    "topic": "like-would-like",
    "exercise": {
      "id": "real-life-01-lk03",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "I’d like ___ about what happened. (talk)",
      "russian": "Я хотела бы поговорить о том, что случилось",
      "translation": "Я хотела бы поговорить о том, что случилось",
      "answer": "to talk",
      "answers": [
        "to talk"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "I’d like to talk about what happened.",
      "rule_id": "LWL-R02",
      "feedback_explanation": "После would like перед действием ставим to.",
      "word_hints": [],
      "en_word_hints": []
    }
  },
  {
    "topic": "present-continuous-now",
    "exercise": {
      "id": "real-life-01-ct03",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "We ___ about what we both want right now. (talk)",
      "russian": "Мы прямо сейчас обсуждаем, чего каждый из нас хочет",
      "translation": "Мы прямо сейчас обсуждаем, чего каждый из нас хочет",
      "answer": "are talking",
      "answers": [
        "are talking"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "We are talking about what we both want right now.",
      "rule_id": "PCN-R01",
      "feedback_explanation": "Разговор уже идёт: are + talking.",
      "word_hints": [],
      "en_word_hints": [
        [
          "what we both want",
          "what we both want",
          "чего мы оба хотим"
        ]
      ]
    }
  },
  {
    "topic": "comparison",
    "exercise": {
      "id": "real-life-01-co03",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "It’s ___ to say what I want now than it was a year ago. (easy)",
      "russian": "Сейчас мне легче сказать, чего я хочу, чем год назад",
      "translation": "Сейчас мне легче сказать, чего я хочу, чем год назад",
      "answer": "easier",
      "answers": [
        "easier"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "It’s easier to say what I want now than it was a year ago.",
      "rule_id": "C04",
      "feedback_explanation": "В easy меняем y на i перед -er.",
      "word_hints": [
        [
          "год назад",
          "a year ago",
          "год назад"
        ]
      ],
      "en_word_hints": [
        [
          "a year ago",
          "a year ago",
          "год назад"
        ]
      ]
    }
  },
  {
    "topic": "prepositions-time",
    "exercise": {
      "id": "real-life-01-tm03",
      "mode": "gap",
      "instruction": "Заполни пропуск",
      "material": "I like to take a walk ___ a difficult conversation",
      "russian": "Мне нравится прогуляться после трудного разговора",
      "translation": "Мне нравится прогуляться после трудного разговора",
      "answer": "after",
      "answers": [
        "after"
      ],
      "accepted_alternatives": [],
      "correct_sentence": "I like to take a walk after a difficult conversation",
      "rule_id": "P16",
      "feedback_explanation": "Разговор сначала, прогулка потом.",
      "word_hints": [
        [
          "прогуляться",
          "take a walk",
          "прогуляться"
        ],
        [
          "трудного разговора",
          "a difficult conversation",
          "трудный разговор"
        ]
      ],
      "en_word_hints": [
        [
          "take a walk",
          "take a walk",
          "прогуляться"
        ],
        [
          "a difficult conversation",
          "a difficult conversation",
          "трудный разговор"
        ]
      ]
    }
  }
];
  for(const row of rows){const topic=window.TRAINING_TOPICS.find(t=>t.id===row.topic);if(!topic)throw Error('Нет темы '+row.topic);topic.exercises.push(row.exercise);}
})();
