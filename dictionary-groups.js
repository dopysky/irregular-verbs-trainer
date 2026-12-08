(function(root){
  'use strict';
  // Presentation only; never alters folder IDs, user-created folders or word progress.
  const groups=[
    ['home','Дом и быт',['Дом и бытовые дела','Вещи и предметы','Действия с вещами','Описание вещей и мест','Еда и готовка','Одежда и аксессуары']],
    ['people','Люди и общение',['Семья и люди','Общение и отношения','Качества человека','Характер и поведение','Передать и получить','События и обстоятельства']],
    ['wellbeing','Чувства, мысли и здоровье',['Чувства и эмоции','Мысли и решения','Здоровье и самочувствие']],
    ['city','Город, услуги и покупки',['Город и услуги','Деньги и покупки']],
    ['travel','Поездки и досуг',['Путешествия','Отдых и увлечения','Праздники и отпуск']],
    ['where','Где и куда',['Место и направление','Движение и транспорт','Предлоги']],
    ['tech','Техника и интернет',['Техника и интернет']],
    ['study','Работа и обучение',['Работа и профессии','Учёба и язык']],
    ['nature','Природа и животные',['Природа и окружающий мир','Животные']],
    ['speech','Время, количество и связки',['Время и частота','Количество и сравнение','Порядок событий','Служебные слова и связки','Базовые глаголы']],
  ];
  const bySource=new Map(groups.flatMap(([id,,names])=>names.map(name=>[name,id])));
  function groupId(folder){return folder?.managed&&bySource.get(folder.sourceBlock)||null;}
  const api={groups,groupId};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.KokoraDictionaryGroups=api;
})(typeof window==='undefined'?globalThis:window);
