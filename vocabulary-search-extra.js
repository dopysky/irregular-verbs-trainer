/* Слова и фразы только для поиска: не добавляются в папки без выбора ученика. */
(() => {
  'use strict';
  const groups = {
    'Свойства и описание': [
      ['green', 'зелёный'], ['blue', 'синий'], ['yellow', 'жёлтый'],
      ['purple', 'фиолетовый'], ['pink', 'розовый'], ['grey', 'серый'],
      ['brown', 'коричневый'], ['white', 'белый'], ['black', 'чёрный'],
      ['dark green', 'тёмно-зелёный'], ['light blue', 'голубой']
    ],
    'Животные': [
      ['kitten', 'котёнок'], ['puppy', 'щенок'], ['hamster', 'хомяк'],
      ['hedgehog', 'ёж'], ['squirrel', 'белка'], ['duckling', 'утёнок']
    ],
    'Дом и бытовые дела': [
      ['pillowcase', 'наволочка'], ['duvet cover', 'пододеяльник'],
      ['laundry basket', 'корзина для белья'], ['washing machine', 'стиральная машина'],
      ['do the dishes', 'мыть посуду'], ['take out the rubbish', 'вынести мусор']
    ],
    'Вещи и предметы': [
      ['measuring tape', 'рулетка'], ['extension cord', 'удлинитель'],
      ['spare key', 'запасной ключ'], ['reusable bottle', 'многоразовая бутылка']
    ],
    'Одежда и аксессуары': [
      ['shoelaces', 'шнурки'], ['sleeve', 'рукав'], ['hood', 'капюшон'],
      ['woolly hat', 'шерстяная шапка'], ['raincoat', 'дождевик']
    ],
    'Еда и готовка': [
      ['oatmeal', 'овсяная каша'], ['sour cream', 'сметана'], ['baking sheet', 'противень'],
      ['ripe pear', 'спелая груша'], ['pinch of salt', 'щепотка соли'],
      ['peel the potatoes', 'почистить картофель'], ['bring to a boil', 'довести до кипения']
    ],
    'Движение и транспорт': [
      ['platform number', 'номер платформы'], ['pedestrian crossing', 'пешеходный переход'],
      ['miss the bus', 'опоздать на автобус'], ['change trains', 'пересесть на другой поезд'],
      ['get off at the next stop', 'выйти на следующей остановке'], ['one-way ticket', 'билет в одну сторону']
    ],
    'Праздники и отпуск': [
      ['carry-on luggage', 'ручная кладь'], ['window seat', 'место у окна'],
      ['check in online', 'зарегистрироваться на рейс онлайн'], ['book a room', 'забронировать номер']
    ],
    'Работа и профессии': [
      ['job interview', 'собеседование'], ['shift schedule', 'график смен'],
      ['work overtime', 'работать сверхурочно'], ['meet a deadline', 'уложиться в срок']
    ],
    'Здоровье и самочувствие': [
      ['sore throat', 'боль в горле'], ['runny nose', 'насморк'],
      ['feel dizzy', 'чувствовать головокружение'], ['make an appointment', 'записаться на приём']
    ],
    'Природа и окружающий мир': [
      ['puddle', 'лужа'], ['drizzle', 'мелкий дождь'], ['pine cone', 'сосновая шишка'],
      ['rainbow', 'радуга'], ['clear sky', 'ясное небо']
    ],
    'Готовые фразы': [
      ['Could you say that again?', 'Не могли бы вы повторить?'],
      ['I’ll be right back.', 'Я сейчас вернусь.'],
      ['Let me think about it.', 'Дай мне об этом подумать.'],
      ['It’s up to you.', 'Решать тебе.'],
      ['No rush.', 'Не спеши.'],
      ['That works for me.', 'Мне подходит.'],
      ['Could I have the bill, please?', 'Принесите счёт, пожалуйста.']
    ]
  };
  window.KOKORA_SEARCH_EXTRA = Object.entries(groups).flatMap(([block, entries]) =>
    entries.map(([word, translation]) => ({word, translation, block})));
})();
