/* Approved 24 December 2026 airport/flight vocabulary; source IDs and illustrations kept stable. */
(function(root){
  'use strict';
  const rows=[
  {
    "id": "KAIR001",
    "canonical": false,
    "img": 0,
    "english": "window seat",
    "russian": "место у окна",
    "ipa": "ˈwɪndoʊ siːt",
    "example": "Can I have a window seat?",
    "exampleRu": "Можно мне место у окна?",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR002",
    "canonical": false,
    "img": 1,
    "english": "aisle seat",
    "russian": "место у прохода",
    "ipa": "aɪl siːt",
    "example": "I'd like an aisle seat, please.",
    "exampleRu": "Я бы хотела место у прохода, пожалуйста.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR003",
    "canonical": false,
    "img": 2,
    "english": "blanket",
    "russian": "плед; одеяло",
    "ipa": "ˈblæŋkɪt",
    "example": "Could I have a blanket, please?",
    "exampleRu": "Можно мне плед, пожалуйста?",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR004",
    "canonical": false,
    "img": 3,
    "english": "Here you go",
    "russian": "вот, пожалуйста; держите",
    "ipa": "hɪr ju ɡoʊ",
    "example": "Here you go. This is my boarding pass.",
    "exampleRu": "Вот, пожалуйста. Это мой посадочный талон.",
    "aliases": [
      "Here you are"
    ],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KTR09",
    "canonical": true,
    "img": 4,
    "english": "carry-on baggage",
    "russian": "ручная кладь",
    "ipa": "ˈkæri ɑn ˈbæɡɪdʒ",
    "example": "This is my hand luggage.",
    "exampleRu": "Это моя ручная кладь.",
    "aliases": [
      "hand luggage",
      "carry-on luggage"
    ],
    "block": "Аэропорт и перелёт",
    "note": "Hand luggage чаще в британском английском, carry-on baggage часто в американском.",
    "sources": []
  },
  {
    "id": "KAIR006",
    "canonical": false,
    "img": 5,
    "english": "overweight",
    "russian": "с превышением допустимого веса",
    "ipa": "ˌoʊvərˈweɪt",
    "example": "My bag is overweight.",
    "exampleRu": "Мой багаж превышает допустимый вес.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR007",
    "canonical": false,
    "img": 6,
    "english": "fee",
    "russian": "сбор; плата",
    "ipa": "fiː",
    "example": "How much is the fee?",
    "exampleRu": "Сколько составляет сбор?",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR007B",
    "canonical": false,
    "img": 6,
    "english": "pay extra",
    "russian": "доплатить; платить дополнительно",
    "ipa": "peɪ ˈɛkstrə",
    "example": "Do I have to pay extra?",
    "exampleRu": "Мне нужно доплатить?",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR008",
    "canonical": false,
    "img": 7,
    "english": "I'm worn out",
    "russian": "Я совершенно измоталась; Я очень устала",
    "ipa": "aɪm wɔrn aʊt",
    "example": "I'm worn out after the trip.",
    "exampleRu": "Я совсем измоталась после поездки.",
    "aliases": [],
    "block": "Здоровье и самочувствие",
    "note": "Также worn out — изношенный: My shoes are worn out.",
    "sources": []
  },
  {
    "id": "KAIR009",
    "canonical": false,
    "img": 8,
    "english": "I'm beat",
    "russian": "Я без сил; Я вымоталась",
    "ipa": "aɪm biːt",
    "example": "I'm beat. I need to rest.",
    "exampleRu": "Я без сил. Мне нужно отдохнуть.",
    "aliases": [],
    "block": "Здоровье и самочувствие",
    "note": "Разговорная фраза, особенно в американском английском.",
    "sources": []
  },
  {
    "id": "KAIR010",
    "canonical": false,
    "img": 9,
    "english": "I'm wiped",
    "russian": "Я вымоталась; Я без сил",
    "ipa": "aɪm waɪpt",
    "example": "I worked all day. I'm wiped.",
    "exampleRu": "Я работала весь день. Я без сил.",
    "aliases": [],
    "block": "Здоровье и самочувствие",
    "note": "Разговорная фраза, особенно в американском английском.",
    "sources": []
  },
  {
    "id": "KTR18",
    "canonical": true,
    "img": 10,
    "english": "check in",
    "russian": "зарегистрироваться",
    "ipa": "tʃɛk ɪn",
    "example": "I'm checking in one bag.",
    "exampleRu": "Я сдаю один чемодан в багаж.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "Check in a bag — сдавать сумку или чемодан в багаж; check in — также регистрироваться на рейс или в отеле.",
    "sources": []
  },
  {
    "id": "KAIR012",
    "canonical": false,
    "img": 11,
    "english": "scales",
    "russian": "весы",
    "ipa": "skeɪlz",
    "example": "Put your bag on the scales, please.",
    "exampleRu": "Поставьте сумку на весы, пожалуйста.",
    "aliases": [
      "scale"
    ],
    "block": "Аэропорт и перелёт",
    "note": "Scales — британский вариант, scale — американский вариант.",
    "sources": []
  },
  {
    "id": "KAIR013",
    "canonical": false,
    "img": 12,
    "english": "step through",
    "russian": "пройти через",
    "ipa": "stɛp θruː",
    "example": "Please step through the scanner.",
    "exampleRu": "Пройдите через сканер, пожалуйста.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR013B",
    "canonical": false,
    "img": 12,
    "english": "scanner",
    "russian": "сканер",
    "ipa": "ˈskænər",
    "example": "Please walk through the scanner.",
    "exampleRu": "Пройдите через сканер, пожалуйста.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR013C",
    "canonical": false,
    "img": 12,
    "english": "security officer",
    "russian": "сотрудник службы безопасности",
    "ipa": "sɪˈkjʊrəti ˈɔfɪsər",
    "example": "Ask the security officer.",
    "exampleRu": "Спросите сотрудника службы безопасности.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR014",
    "canonical": false,
    "img": 13,
    "english": "step to the side",
    "russian": "отойти в сторону",
    "ipa": "stɛp tə ðə saɪd",
    "example": "Please step to the side.",
    "exampleRu": "Отойдите в сторону, пожалуйста.",
    "aliases": [
      "step aside"
    ],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR015",
    "canonical": false,
    "img": 14,
    "english": "tray",
    "russian": "лоток; поднос",
    "ipa": "treɪ",
    "example": "Put your keys in the tray, please.",
    "exampleRu": "Положите ключи в лоток, пожалуйста.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "На досмотре tray или bin — лоток; обычное bin также означает мусорное ведро.",
    "sources": []
  },
  {
    "id": "KAIR016",
    "canonical": false,
    "img": 15,
    "english": "pocket",
    "russian": "карман",
    "ipa": "ˈpɑkɪt",
    "example": "My keys are in my pocket.",
    "exampleRu": "Мои ключи в кармане.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR017",
    "canonical": false,
    "img": 16,
    "english": "draw attention to",
    "russian": "привлечь внимание к; обратить внимание на",
    "ipa": "drɔ əˈtɛnʃən tuː",
    "example": "I draw a picture to draw attention to my idea.",
    "exampleRu": "Я рисую картинку, чтобы привлечь внимание к своей идее.",
    "aliases": [],
    "block": "Готовые фразы",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR018",
    "canonical": false,
    "img": 17,
    "english": "reach",
    "russian": "достичь; добраться; дотянуться",
    "ipa": "riːtʃ",
    "example": "I can't reach the top shelf.",
    "exampleRu": "Я не могу дотянуться до верхней полки.",
    "aliases": [],
    "block": "Движение и транспорт",
    "note": "We reached the hotel at noon — Мы добрались до отеля в полдень.",
    "sources": []
  },
  {
    "id": "KAIR019",
    "canonical": false,
    "img": 18,
    "english": "overhead compartment",
    "russian": "верхняя багажная полка",
    "ipa": "ˌoʊvərˈhɛd kəmˈpɑrtmənt",
    "example": "My bag is in the overhead compartment.",
    "exampleRu": "Моя сумка на верхней багажной полке.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR020",
    "canonical": false,
    "img": 19,
    "english": "fasten",
    "russian": "застегнуть; пристегнуть",
    "ipa": "ˈfæsən",
    "example": "Fasten your seat belt.",
    "exampleRu": "Пристегните ремень безопасности.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR020B",
    "canonical": false,
    "img": 19,
    "english": "seat belt",
    "russian": "ремень безопасности",
    "ipa": "siːt bɛlt",
    "example": "My seat belt is fastened.",
    "exampleRu": "Мой ремень безопасности пристёгнут.",
    "aliases": [
      "seatbelt"
    ],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR021",
    "canonical": false,
    "img": 20,
    "english": "seat belt sign",
    "russian": "табло «Пристегните ремни»",
    "ipa": "siːt bɛlt saɪn",
    "example": "The seat belt sign is on.",
    "exampleRu": "Табло «Пристегните ремни» горит.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR022",
    "canonical": false,
    "img": 21,
    "english": "flight mode",
    "russian": "режим полёта; авиарежим",
    "ipa": "flaɪt moʊd",
    "example": "Switch your phone to flight mode.",
    "exampleRu": "Переведите телефон в авиарежим.",
    "aliases": [
      "airplane mode"
    ],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR023",
    "canonical": false,
    "img": 22,
    "english": "emergency exit",
    "russian": "аварийный выход",
    "ipa": "ɪˈmɜrdʒənsi ˈɛɡzɪt",
    "example": "Where is the nearest emergency exit?",
    "exampleRu": "Где ближайший аварийный выход?",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR024",
    "canonical": false,
    "img": 23,
    "english": "life vest",
    "russian": "спасательный жилет",
    "ipa": "laɪf vɛst",
    "example": "The life vest is under the seat.",
    "exampleRu": "Спасательный жилет под сиденьем.",
    "aliases": [
      "life jacket"
    ],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR025",
    "canonical": false,
    "img": 24,
    "english": "I mean",
    "russian": "я имею в виду",
    "ipa": "aɪ miːn",
    "example": "I mean a computer mouse, not a real mouse.",
    "exampleRu": "Я имею в виду компьютерную мышь, а не настоящую мышь.",
    "aliases": [],
    "block": "Готовые фразы",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR026",
    "canonical": false,
    "img": 25,
    "english": "final destination",
    "russian": "конечный пункт назначения",
    "ipa": "ˈfaɪnəl ˌdɛstəˈneɪʃən",
    "example": "What's your final destination?",
    "exampleRu": "Какой ваш конечный пункт назначения?",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR027",
    "canonical": false,
    "img": 26,
    "english": "boarding time",
    "russian": "время посадки",
    "ipa": "ˈbɔrdɪŋ taɪm",
    "example": "What time is boarding?",
    "exampleRu": "Во сколько посадка?",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR028",
    "canonical": false,
    "img": 27,
    "english": "just this one",
    "russian": "только этот; только эта; только это",
    "ipa": "dʒʌst ðɪs wʌn",
    "example": "Two bags? No, just this one.",
    "exampleRu": "Две сумки? Нет, только эта.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR029",
    "canonical": false,
    "img": 28,
    "english": "Is something wrong?",
    "russian": "Что-то не так?",
    "ipa": "ɪz ˈsʌmθɪŋ rɔŋ",
    "example": "Is something wrong with my bag?",
    "exampleRu": "Что-то не так с моей сумкой?",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR030",
    "canonical": false,
    "img": 29,
    "english": "Anything to drink?",
    "russian": "Что-нибудь выпить?",
    "ipa": "ˈɛniθɪŋ tə drɪŋk",
    "example": "Anything to drink? Tea, please.",
    "exampleRu": "Что-нибудь выпить? Чай, пожалуйста.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR031",
    "canonical": false,
    "img": 30,
    "english": "oxygen mask",
    "russian": "кислородная маска",
    "ipa": "ˈɑksɪdʒən mæsk",
    "example": "The oxygen mask is above the seat.",
    "exampleRu": "Кислородная маска над сиденьем.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR032",
    "canonical": false,
    "img": 31,
    "english": "tray table",
    "russian": "откидной столик",
    "ipa": "treɪ ˈteɪbəl",
    "example": "My tray table is closed.",
    "exampleRu": "Мой откидной столик сложен.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR033",
    "canonical": false,
    "img": 32,
    "english": "Have a nice flight!",
    "russian": "Приятного полёта!",
    "ipa": "hæv ə naɪs flaɪt",
    "example": "Have a nice flight! Thank you.",
    "exampleRu": "Приятного полёта! Спасибо.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR034",
    "canonical": false,
    "img": 33,
    "english": "just a sec",
    "russian": "секундочку; секунду",
    "ipa": "dʒʌst ə sɛk",
    "example": "Just a sec, I'll find my passport.",
    "exampleRu": "Секундочку, я найду паспорт.",
    "aliases": [
      "just a second"
    ],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR035",
    "canonical": false,
    "img": 34,
    "english": "on board",
    "russian": "на борту",
    "ipa": "ɑn bɔrd",
    "example": "Welcome on board!",
    "exampleRu": "Добро пожаловать на борт!",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR036",
    "canonical": false,
    "img": 35,
    "english": "release",
    "russian": "отпустить; освободить; расстегнуть",
    "ipa": "rɪˈliːs",
    "example": "Lift the buckle to release the belt.",
    "exampleRu": "Поднимите пряжку, чтобы расстегнуть ремень.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "Release в данном контексте — расстегнуть.",
    "sources": []
  },
  {
    "id": "KAIR037",
    "canonical": false,
    "img": 36,
    "english": "cabin crew",
    "russian": "кабинный экипаж; бортпроводники",
    "ipa": "ˈkæbɪn kruː",
    "example": "The cabin crew are here to help.",
    "exampleRu": "Бортпроводники здесь, чтобы помогать.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR037B",
    "canonical": false,
    "img": 36,
    "english": "flight attendant",
    "russian": "бортпроводник; бортпроводница",
    "ipa": "flaɪt əˈtɛndənt",
    "example": "Ask a flight attendant for help.",
    "exampleRu": "Попросите бортпроводника о помощи.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR038",
    "canonical": false,
    "img": 37,
    "english": "take off",
    "russian": "взлетать; взлететь",
    "ipa": "teɪk ɔf",
    "example": "The plane will take off soon.",
    "exampleRu": "Самолёт скоро взлетит.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "О самолёте take off — взлетать; о вещах — снимать (одежду).",
    "sources": []
  },
  {
    "id": "KAIR039",
    "canonical": false,
    "img": 38,
    "english": "landing",
    "russian": "посадка самолёта",
    "ipa": "ˈlændɪŋ",
    "example": "The landing was smooth.",
    "exampleRu": "Посадка прошла мягко.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR040",
    "canonical": false,
    "img": 39,
    "english": "rich",
    "russian": "богатый; состоятельный",
    "ipa": "rɪtʃ",
    "example": "She is rich, but money isn't everything.",
    "exampleRu": "Она богата, но деньги — не всё.",
    "aliases": [],
    "block": "Качества человека",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR040B",
    "canonical": false,
    "img": 39,
    "english": "poor",
    "russian": "бедный; небогатый",
    "ipa": "pʊr",
    "example": "He grew up in a poor family.",
    "exampleRu": "Он вырос в бедной семье.",
    "aliases": [],
    "block": "Качества человека",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR041",
    "canonical": false,
    "img": 40,
    "english": "genius",
    "russian": "гений",
    "ipa": "ˈdʒiːniəs",
    "example": "She is a genius at solving problems.",
    "exampleRu": "Она гениально решает задачи.",
    "aliases": [],
    "block": "Качества человека",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR042",
    "canonical": false,
    "img": 41,
    "english": "creator",
    "russian": "создатель; автор",
    "ipa": "kriˈeɪtər",
    "example": "Who is the creator of this app?",
    "exampleRu": "Кто создатель этого приложения?",
    "aliases": [],
    "block": "Работа и профессии",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR043",
    "canonical": false,
    "img": 42,
    "english": "successful",
    "russian": "успешный",
    "ipa": "səkˈsɛsfəl",
    "example": "Her project was successful.",
    "exampleRu": "Её проект был успешным.",
    "aliases": [],
    "block": "Качества человека",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR044",
    "canonical": false,
    "img": 43,
    "english": "give out",
    "russian": "раздавать; выдавать",
    "ipa": "ɡɪv aʊt",
    "example": "He gives out small gifts.",
    "exampleRu": "Он раздаёт небольшие подарки.",
    "aliases": [],
    "block": "Передать и получить",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR045",
    "canonical": false,
    "img": 44,
    "english": "Is everything OK now?",
    "russian": "Теперь всё в порядке?",
    "ipa": "ɪz ˈɛvriθɪŋ oʊˈkeɪ naʊ",
    "example": "Is everything OK now?",
    "exampleRu": "Теперь всё в порядке?",
    "aliases": [
      "Is everything okay now?"
    ],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR046",
    "canonical": false,
    "img": 45,
    "english": "a bit",
    "russian": "немного; чуть-чуть",
    "ipa": "ə bɪt",
    "example": "It's a bit cold in here.",
    "exampleRu": "Здесь немного холодно.",
    "aliases": [],
    "block": "Количество и сравнение",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR047",
    "canonical": false,
    "img": 46,
    "english": "switch off",
    "russian": "выключить; выключать",
    "ipa": "swɪtʃ ɔf",
    "example": "Switch off your device.",
    "exampleRu": "Выключите устройство.",
    "aliases": [
      "turn off"
    ],
    "block": "Техника и интернет",
    "note": "Switch off — выключить. Switch to flight mode — перевести в авиарежим.",
    "sources": []
  },
  {
    "id": "KAIR048",
    "canonical": false,
    "img": 47,
    "english": "follow the instructions",
    "russian": "следовать инструкциям; соблюдать инструкции",
    "ipa": "ˈfɑloʊ ði ɪnˈstrʌkʃənz",
    "example": "Follow the instructions carefully.",
    "exampleRu": "Внимательно следуйте инструкциям.",
    "aliases": [],
    "block": "Готовые фразы",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR049",
    "canonical": false,
    "img": 48,
    "english": "inflate",
    "russian": "надувать; наполнять воздухом",
    "ipa": "ɪnˈfleɪt",
    "example": "Inflate means to fill with air.",
    "exampleRu": "Inflate значит наполнить воздухом.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR049B",
    "canonical": false,
    "img": 48,
    "english": "deflate",
    "russian": "сдувать; выпускать воздух",
    "ipa": "dɪˈfleɪt",
    "example": "Deflate means to let the air out.",
    "exampleRu": "Deflate значит выпустить воздух.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR050",
    "canonical": false,
    "img": 49,
    "english": "window blind",
    "russian": "шторка иллюминатора; оконная шторка",
    "ipa": "ˈwɪndoʊ blaɪnd",
    "example": "The window blind is open.",
    "exampleRu": "Шторка иллюминатора открыта.",
    "aliases": [
      "window shade"
    ],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR051",
    "canonical": false,
    "img": 50,
    "english": "safety card",
    "russian": "памятка по безопасности",
    "ipa": "ˈseɪfti kɑrd",
    "example": "The safety card is in the seat pocket.",
    "exampleRu": "Памятка по безопасности в кармане сиденья.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR052",
    "canonical": false,
    "img": 51,
    "english": "adjust",
    "russian": "отрегулировать; регулировать",
    "ipa": "əˈdʒʌst",
    "example": "Adjust your seat if needed.",
    "exampleRu": "Отрегулируйте сиденье при необходимости.",
    "aliases": [],
    "block": "Действия с вещами",
    "note": "Можно также регулировать яркость, громкость и положение предметов.",
    "sources": []
  },
  {
    "id": "KAIR053",
    "canonical": false,
    "img": 52,
    "english": "over here",
    "russian": "вот здесь; сюда",
    "ipa": "ˈoʊvər hɪr",
    "example": "Come over here, please.",
    "exampleRu": "Подойдите сюда, пожалуйста.",
    "aliases": [],
    "block": "Место и направление",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR054",
    "canonical": false,
    "img": 53,
    "english": "go back",
    "russian": "вернуться; идти обратно",
    "ipa": "ɡoʊ bæk",
    "example": "I forgot my passport. I have to go back.",
    "exampleRu": "Я забыла паспорт. Мне нужно вернуться.",
    "aliases": [],
    "block": "Путешествия",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR055",
    "canonical": false,
    "img": 54,
    "english": "if needed",
    "russian": "при необходимости; если нужно",
    "ipa": "ɪf ˈniːdɪd",
    "example": "Call a flight attendant if needed.",
    "exampleRu": "Позовите бортпроводника при необходимости.",
    "aliases": [
      "when needed"
    ],
    "block": "Готовые фразы",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR056",
    "canonical": false,
    "img": 55,
    "english": "coin",
    "russian": "монета",
    "ipa": "kɔɪn",
    "example": "I found a coin in my pocket.",
    "exampleRu": "Я нашла монету в кармане.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR056B",
    "canonical": false,
    "img": 55,
    "english": "metal",
    "russian": "металл",
    "ipa": "ˈmɛtəl",
    "example": "Do you have anything metal in your pockets?",
    "exampleRu": "У вас есть что-нибудь металлическое в карманах?",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR057",
    "canonical": false,
    "img": 56,
    "english": "make sure",
    "russian": "убедиться; проверить",
    "ipa": "meɪk ʃʊr",
    "example": "Make sure you have your passport.",
    "exampleRu": "Убедись, что паспорт с собой.",
    "aliases": [],
    "block": "Готовые фразы",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR058",
    "canonical": false,
    "img": 57,
    "english": "pull",
    "russian": "тянуть; тянуть на себя",
    "ipa": "pʊl",
    "example": "Pull up the suitcase handle.",
    "exampleRu": "Выдвини ручку чемодана.",
    "aliases": [],
    "block": "Действия с вещами",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR059",
    "canonical": false,
    "img": 58,
    "english": "extension belt",
    "russian": "удлинитель ремня",
    "ipa": "ɪkˈstɛnʃən bɛlt",
    "example": "Can I have an extension belt, please?",
    "exampleRu": "Можно мне удлинитель ремня, пожалуйста?",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR060",
    "canonical": false,
    "img": 59,
    "english": "place",
    "russian": "положить; поместить",
    "ipa": "pleɪs",
    "example": "Place your boarding pass on the reader.",
    "exampleRu": "Положите посадочный талон на считыватель.",
    "aliases": [],
    "block": "Действия с вещами",
    "note": "Place здесь глагол, а не существительное «место».",
    "sources": []
  },
  {
    "id": "KAIR061",
    "canonical": false,
    "img": 60,
    "english": "a couple of minutes",
    "russian": "пару минут; две минуты",
    "ipa": "ə ˈkʌpəl əv ˈmɪnɪts",
    "example": "Please wait a couple of minutes.",
    "exampleRu": "Подождите пару минут, пожалуйста.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR062",
    "canonical": false,
    "img": 61,
    "english": "honestly",
    "russian": "честно говоря; честно",
    "ipa": "ˈɑnəstli",
    "example": "Honestly, I don't like that jacket.",
    "exampleRu": "Честно говоря, мне не нравится эта куртка.",
    "aliases": [],
    "block": "Готовые фразы",
    "note": "",
    "sources": []
  },
  {
    "id": "KAIR063",
    "canonical": false,
    "img": 62,
    "english": "package",
    "russian": "посылка; упакованная вещь; упаковка",
    "ipa": "ˈpækɪdʒ",
    "example": "A package arrived in a cardboard box.",
    "exampleRu": "Пришла посылка в картонной коробке.",
    "aliases": [],
    "block": "Вещи и предметы",
    "note": "Package — упакованная вещь, box — коробка, bag — сумка или пакет. Коробка не обязательно с крышкой.",
    "sources": []
  },
  {
    "id": "KAIR064",
    "canonical": false,
    "img": 63,
    "english": "No ice, please",
    "russian": "Без льда, пожалуйста",
    "ipa": "noʊ aɪs pliːz",
    "example": "No ice, please. Thank you.",
    "exampleRu": "Без льда, пожалуйста. Спасибо.",
    "aliases": [],
    "block": "Аэропорт и перелёт",
    "note": "",
    "sources": []
  }
];
  const assetManifest=[
  {
    "n": 1,
    "name": "Window seat",
    "asset": "assets/vocabulary/airport/air-001.webp"
  },
  {
    "n": 2,
    "name": "Aisle seat",
    "asset": "assets/vocabulary/airport/air-002.webp"
  },
  {
    "n": 3,
    "name": "Could I have a blanket?",
    "asset": "assets/vocabulary/airport/air-003.webp"
  },
  {
    "n": 4,
    "name": "Here you go / Here you are",
    "asset": "assets/vocabulary/airport/air-004.webp"
  },
  {
    "n": 5,
    "name": "Hand luggage",
    "asset": "assets/vocabulary/airport/air-005.webp"
  },
  {
    "n": 6,
    "name": "Overweight",
    "asset": "assets/vocabulary/airport/air-006.webp"
  },
  {
    "n": 7,
    "name": "Fee / pay extra",
    "asset": "assets/vocabulary/airport/air-007.webp"
  },
  {
    "n": 8,
    "name": "I'm worn out",
    "asset": "assets/vocabulary/airport/air-008.webp"
  },
  {
    "n": 9,
    "name": "I'm beat",
    "asset": "assets/vocabulary/airport/air-009.webp"
  },
  {
    "n": 10,
    "name": "I'm wiped",
    "asset": "assets/vocabulary/airport/air-010.webp"
  },
  {
    "n": 11,
    "name": "Check in a bag",
    "asset": "assets/vocabulary/airport/air-011.webp"
  },
  {
    "n": 12,
    "name": "Scales",
    "asset": "assets/vocabulary/airport/air-012.webp"
  },
  {
    "n": 13,
    "name": "Step through the scanner",
    "asset": "assets/vocabulary/airport/air-013.webp"
  },
  {
    "n": 14,
    "name": "Step to the side",
    "asset": "assets/vocabulary/airport/air-014.webp"
  },
  {
    "n": 15,
    "name": "Tray",
    "asset": "assets/vocabulary/airport/air-015.webp"
  },
  {
    "n": 16,
    "name": "Pocket",
    "asset": "assets/vocabulary/airport/air-016.webp"
  },
  {
    "n": 17,
    "name": "Draw attention",
    "asset": "assets/vocabulary/airport/air-017.webp"
  },
  {
    "n": 18,
    "name": "Reach",
    "asset": "assets/vocabulary/airport/air-018.webp"
  },
  {
    "n": 19,
    "name": "Overhead compartment",
    "asset": "assets/vocabulary/airport/air-019.webp"
  },
  {
    "n": 20,
    "name": "Fasten your seat belt",
    "asset": "assets/vocabulary/airport/air-020.webp"
  },
  {
    "n": 21,
    "name": "The seat belt sign is on",
    "asset": "assets/vocabulary/airport/air-021.webp"
  },
  {
    "n": 22,
    "name": "Flight mode",
    "asset": "assets/vocabulary/airport/air-022.webp"
  },
  {
    "n": 23,
    "name": "Emergency exit",
    "asset": "assets/vocabulary/airport/air-023.webp"
  },
  {
    "n": 24,
    "name": "Life vest",
    "asset": "assets/vocabulary/airport/air-024.webp"
  },
  {
    "n": 25,
    "name": "I mean",
    "asset": "assets/vocabulary/airport/air-025.webp"
  },
  {
    "n": 26,
    "name": "airport-final-destination",
    "asset": "assets/vocabulary/airport/air-026.webp"
  },
  {
    "n": 27,
    "name": "airport-boarding-time",
    "asset": "assets/vocabulary/airport/air-027.webp"
  },
  {
    "n": 28,
    "name": "airport-just-this-one",
    "asset": "assets/vocabulary/airport/air-028.webp"
  },
  {
    "n": 29,
    "name": "airport-something-wrong",
    "asset": "assets/vocabulary/airport/air-029.webp"
  },
  {
    "n": 30,
    "name": "airport-anything-to-drink",
    "asset": "assets/vocabulary/airport/air-030.webp"
  },
  {
    "n": 31,
    "name": "airport-oxygen-mask",
    "asset": "assets/vocabulary/airport/air-031.webp"
  },
  {
    "n": 32,
    "name": "airport-tray-table",
    "asset": "assets/vocabulary/airport/air-032.webp"
  },
  {
    "n": 33,
    "name": "airport-have-nice-flight",
    "asset": "assets/vocabulary/airport/air-033.webp"
  },
  {
    "n": 34,
    "name": "airport-just-a-sec-v2",
    "asset": "assets/vocabulary/airport/air-034.webp"
  },
  {
    "n": 35,
    "name": "airport-on-board",
    "asset": "assets/vocabulary/airport/air-035.webp"
  },
  {
    "n": 36,
    "name": "airport-release-belt",
    "asset": "assets/vocabulary/airport/air-036.webp"
  },
  {
    "n": 37,
    "name": "airport-cabin-crew-v2",
    "asset": "assets/vocabulary/airport/air-037.webp"
  },
  {
    "n": 38,
    "name": "airport-take-off-v2",
    "asset": "assets/vocabulary/airport/air-038.webp"
  },
  {
    "n": 39,
    "name": "airport-landing-v2",
    "asset": "assets/vocabulary/airport/air-039.webp"
  },
  {
    "n": 40,
    "name": "vocab-rich-poor",
    "asset": "assets/vocabulary/airport/air-040.webp"
  },
  {
    "n": 41,
    "name": "vocab-genius",
    "asset": "assets/vocabulary/airport/air-041.webp"
  },
  {
    "n": 42,
    "name": "vocab-creator",
    "asset": "assets/vocabulary/airport/air-042.webp"
  },
  {
    "n": 43,
    "name": "vocab-successful",
    "asset": "assets/vocabulary/airport/air-043.webp"
  },
  {
    "n": 44,
    "name": "vocab-give-out-v2",
    "asset": "assets/vocabulary/airport/air-044.webp"
  },
  {
    "n": 45,
    "name": "airport-everything-ok-v3",
    "asset": "assets/vocabulary/airport/air-045.webp"
  },
  {
    "n": 46,
    "name": "vocab-a-bit-v2",
    "asset": "assets/vocabulary/airport/air-046.webp"
  },
  {
    "n": 47,
    "name": "vocab-switch-off-v2",
    "asset": "assets/vocabulary/airport/air-047.webp"
  },
  {
    "n": 48,
    "name": "vocab-follow-instructions-v2",
    "asset": "assets/vocabulary/airport/air-048.webp"
  },
  {
    "n": 49,
    "name": "airport-inflate-deflate-v2",
    "asset": "assets/vocabulary/airport/air-049.webp"
  },
  {
    "n": 50,
    "name": "airport-window-blind-v3",
    "asset": "assets/vocabulary/airport/air-050.webp"
  },
  {
    "n": 51,
    "name": "airport-safety-card-v2",
    "asset": "assets/vocabulary/airport/air-051.webp"
  },
  {
    "n": 52,
    "name": "vocab-adjust-v3",
    "asset": "assets/vocabulary/airport/air-052.webp"
  },
  {
    "n": 53,
    "name": "vocab-over-here-v2",
    "asset": "assets/vocabulary/airport/air-053.webp"
  },
  {
    "n": 54,
    "name": "vocab-go-back-v3",
    "asset": "assets/vocabulary/airport/air-054.webp"
  },
  {
    "n": 55,
    "name": "vocab-if-needed-v3",
    "asset": "assets/vocabulary/airport/air-055.webp"
  },
  {
    "n": 56,
    "name": "airport-coin-metal-v2",
    "asset": "assets/vocabulary/airport/air-056.webp"
  },
  {
    "n": 57,
    "name": "vocab-make-sure-v2",
    "asset": "assets/vocabulary/airport/air-057.webp"
  },
  {
    "n": 58,
    "name": "vocab-pull-v3",
    "asset": "assets/vocabulary/airport/air-058.webp"
  },
  {
    "n": 59,
    "name": "airport-extension-belt-v2",
    "asset": "assets/vocabulary/airport/air-059.webp"
  },
  {
    "n": 60,
    "name": "vocab-place-v2",
    "asset": "assets/vocabulary/airport/air-060.webp"
  },
  {
    "n": 61,
    "name": "airport-couple-of-minutes-v2",
    "asset": "assets/vocabulary/airport/air-061.webp"
  },
  {
    "n": 62,
    "name": "vocab-honestly-v2",
    "asset": "assets/vocabulary/airport/air-062.webp"
  },
  {
    "n": 63,
    "name": "vocab-package-v3",
    "asset": "assets/vocabulary/airport/air-063.webp"
  },
  {
    "n": 64,
    "name": "airport-no-ice",
    "asset": "assets/vocabulary/airport/air-064.webp"
  }
];
  const category='Аэропорт и перелёт';
  const artwork=Object.fromEntries(rows.map(row=>[row.id,{...row,image:assetManifest[row.img].asset}]));
  const norm=value=>String(value??'').normalize('NFKC').trim().toLowerCase().replace(/[’‘`]/g,"'").replace(/\s+/g,' ').replace(/[.!?]+$/,'');
  const catalogue=root.VOCABULARY_READY||[];
  const knownIds=new Set(catalogue.map(c=>c.id));
  const canonicalIds=['KTR02','KTR03','KTR04','KTR05','KTR06','KTR07','KTR08','KTR09','KTR10','KTR11','KTR18'];
  for(const row of rows){
    if(row.canonical){
      const card=catalogue.find(c=>c.id===row.id);
      if(card&&row.aliases.length)card.aliases=[...new Set([...(card.aliases||[]),...row.aliases])];
    }else if(!knownIds.has(row.id)){
      const {img,ipa,canonical,...card}=row;
      catalogue.push({...card,managedBlock:true,separateSense:false});
      knownIds.add(row.id);
    }
    const pronunciation=root.VocabularyPronunciation?.entries;
    const ipaKey=row.english.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").trim();
    if(pronunciation&&!pronunciation[ipaKey])pronunciation[ipaKey]={ipa:row.ipa,source:'editorial-airport-us'};
    const variants=root.KokoraRussianAnswerVariants;
    if(variants&&!row.canonical&&!variants[row.id])variants[row.id]={word:row.english,translation:row.russian,answers:row.russian.split(';').map(s=>s.trim())};
  }
  // These are links to existing cards, NOT extra stored vocabulary rows.
  const context={
    KTR02:['I am at the airport.','Я в аэропорту.',25],
    KTR03:['My flight is in two hours.','Мой рейс через два часа.',37],
    KTR04:['Where is my passport?','Где мой паспорт?',33],
    KTR05:['This is my boarding pass.','Это мой посадочный талон.',59],
    KTR06:['Where is my gate?','Где мой выход на посадку?',26],
    KTR07:['My luggage is heavy.','Мой багаж тяжёлый.',10],
    KTR08:['This is my suitcase.','Это мой чемодан.',5],
    KTR10:['There is a delay.','Есть задержка.',null],
    KTR11:['I bought a ticket.','Я купила билет.',null],
  };
  const existingDetails={};
  for(const [id,[example,exampleRu,img]] of Object.entries(context)){
    const card=catalogue.find(c=>c.id===id);
    if(card)existingDetails[id]={...card,example,exampleRu,image:img===null?'':assetManifest[img].asset};
  }
  const linkRows=rows.filter(row=>row.canonical||(!['Здоровье и самочувствие','Качества человека','Работа и профессии','Передать и получить','Вещи и предметы'].includes(row.block)&&row.id!=='KAIR017'&&row.id!=='KAIR018'&&row.id!=='KAIR025'&&row.id!=='KAIR062'));
  const linkIds=[...new Set([...canonicalIds,...linkRows.map(c=>c.id)])];
  function folderRecords(state,folderId,records){
    if(state.customFolders?.[folderId]?.sourceBlock!==category)return records;
    const byId=new Map(records.map(record=>[record.id,record]));
    const allRecords=Object.values(state.customFolders||{}).flatMap(f=>f.words||[]);
    const allById=new Map(allRecords.map(record=>[record.id,record]));
    for(const id of linkIds){
      const entry=state.vocabularyImport?.entries?.[id];
      const record=allById.get(entry?.targetId||'vocabulary_'+id);
      if(record&&!byId.has(record.id))byId.set(record.id,record);
    }
    return [...byId.values()];
  }
  const allDetails=Object.values({...existingDetails,...artwork});
  function detailsFor(v){
    if(!v||v.verbNumber)return null;
    const record=artwork[v.sourceCardId]||existingDetails[v.sourceCardId];
    if(record)return record;
    const matches=allDetails.filter(r=>norm(r.english)===norm(v.word)&&norm(r.russian)===norm(v.translation));
    return matches.length===1?matches[0]:null;
  }
  function acceptsEnglish(v,value){
    const row=detailsFor(v);
    return !!row&&[row.english,...(row.aliases||[])].some(a=>norm(a)===norm(value));
  }
  // The category importer uses approved_ folder IDs for these six pre-existing
  // curated categories. Route additional cards there on a clean install too.
  const curated=new Set(['Качества человека','Вещи и предметы','Движение и транспорт','Место и направление','Передать и получить','Работа и профессии']);
  const placements=Object.fromEntries(rows.filter(r=>!r.canonical&&curated.has(r.block)).map(r=>['vocabulary_'+r.id,r.block]));
  root.KokoraAirport={category,artwork,assetManifest,folderRecords,detailsFor,acceptsEnglish,placements,imageCount:()=>new Set(assetManifest.map(a=>a.asset)).size};
})(typeof window==='undefined'?globalThis:window);
