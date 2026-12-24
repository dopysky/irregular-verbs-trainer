(function(root){
  'use strict';
  // Presentation only; never alters folder IDs, user-created folders or word progress.
  const groups=[
    ['home','Дом и быт',['Дом и бытовые дела','Вещи и предметы','Действия с вещами','Описание вещей и мест','Еда и готовка','Одежда и аксессуары']],
    ['people','Люди и общение',['Семья и люди','Общение и отношения','Качества человека','Характер и поведение','Передать и получить','События и обстоятельства']],
    ['wellbeing','Чувства, мысли и здоровье',['Чувства и эмоции','Мысли и решения','Здоровье и самочувствие']],
    ['city','Город, услуги и покупки',['Город и услуги','Деньги и покупки']],
    ['travel','Поездки и досуг',['Путешествия','Аэропорт и перелёт','Отдых и увлечения','Праздники и отпуск']],
    ['where','Где и куда',['Место и направление','Движение и транспорт','Предлоги']],
    ['tech','Техника и интернет',['Техника и интернет']],
    ['study','Работа и обучение',['Работа и профессии','Учёба и язык']],
    ['nature','Природа и животные',['Природа и окружающий мир','Животные']],
    ['speech','Время, количество и связки',['Время и частота','Количество и сравнение','Порядок событий','Служебные слова и связки','Базовые глаголы']],
  ];
  const bySource=new Map(groups.flatMap(([id,,names])=>names.map(name=>[name,id])));
  function groupId(folder){return folder?.managed&&bySource.get(folder.sourceBlock)||null;}
  const glyphs={
    home:'<path d="m3 10 9-7 9 7M5 9v11h14V9M10 20v-6h4v6"/>',
    people:'<path d="M20 11c0 3-3.5 5.5-8 5.5H9l-4 3v-4.5C3.7 14 3 12.5 3 11c0-3.2 3.8-5.8 8.5-5.8s8.5 2.6 8.5 5.8Z"/><path d="M8 11h.01m3.5 0h.01m3.5 0h.01"/>',
    wellbeing:'<path d="M12 20 4.7 12.7C.6 8.6 6.7 2.5 11 6.8l1 1 1-1c4.3-4.3 10.4 1.8 6.3 5.9L12 20Z"/>',
    city:'<path d="M3 9h18l-2-5H5L3 9Zm2 0v11h14V9M8 20v-6h5v6M3 9a3 3 0 0 0 5 2 3 3 0 0 0 4 0 3 3 0 0 0 4 0 3 3 0 0 0 5-2"/>',
    travel:'<rect x="4" y="7" width="16" height="13" rx="3"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-6 4v5m6-5v5"/>',
    where:'<circle cx="12" cy="12" r="8"/><path d="m15.4 8.6-2 4.8-4.8 2 2-4.8 4.8-2Z"/>',
    tech:'<rect x="4" y="5" width="16" height="12" rx="2"/><path d="M2 20h20"/>',
    study:'<path d="M12 7c-2-2-5-3-9-2v13c4-1 7 0 9 2 2-2 5-3 9-2V5c-4-1-7 0-9 2v13"/>',
    nature:'<path d="M20 4c-7 0-13 3-13 9a4 4 0 0 0 4 4c6 0 9-6 9-13ZM4 20l10-10"/>',
    speech:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>'
  };
  function icon(id){
    if(!Object.prototype.hasOwnProperty.call(glyphs,id))return '';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[id]+'</svg>';
  }
  const api={groups,groupId,icon};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.KokoraDictionaryGroups=api;
})(typeof window==='undefined'?globalThis:window);
