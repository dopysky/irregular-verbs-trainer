// Approved dictionary illustrations only. Match by stable card ID, never by spelling.
(function(root){
  const rows=Object.freeze({
  "verb_vocabulary_10": {
    "english": "bind",
    "example": "She binds the papers together.",
    "exampleRu": "Она связывает листы вместе.",
    "image": "assets/vocabulary/actions/verb_vocabulary_10-bind.webp"
  },
  "verb_vocabulary_14": {
    "english": "break",
    "example": "He broke the cup.",
    "exampleRu": "Он разбил чашку.",
    "image": "assets/vocabulary/actions/verb_vocabulary_14-break.webp"
  },
  "verb_vocabulary_22": {
    "english": "catch",
    "example": "She catches the ball.",
    "exampleRu": "Она ловит мяч.",
    "image": "assets/vocabulary/actions/verb_vocabulary_22-catch.webp"
  },
  "verb_vocabulary_27": {
    "english": "cut",
    "example": "She cuts the paper.",
    "exampleRu": "Она режет бумагу.",
    "image": "assets/vocabulary/actions/verb_vocabulary_27-cut.webp"
  },
  "verb_vocabulary_40": {
    "english": "find",
    "example": "He found his keys.",
    "exampleRu": "Он нашёл ключи.",
    "image": "assets/vocabulary/actions/verb_vocabulary_40-find.webp"
  },
  "verb_vocabulary_54": {
    "english": "hide",
    "example": "She hides the key in a box.",
    "exampleRu": "Она прячет ключ в коробку.",
    "image": "assets/vocabulary/actions/verb_vocabulary_54-hide.webp"
  },
  "verb_vocabulary_56": {
    "english": "hold",
    "example": "He holds the cup in both hands.",
    "exampleRu": "Он держит чашку обеими руками.",
    "image": "assets/vocabulary/actions/verb_vocabulary_56-hold.webp"
  },
  "verb_vocabulary_58": {
    "english": "keep",
    "example": "She keeps her photos in a box.",
    "exampleRu": "Она хранит фотографии в коробке.",
    "image": "assets/vocabulary/actions/verb_vocabulary_58-keep.webp"
  },
  "vocabulary_KSENSE01": {
    "english": "leave",
    "example": "She left her bag on the bench.",
    "exampleRu": "Она оставила сумку на скамейке.",
    "image": "assets/vocabulary/actions/vocabulary_KSENSE01-leave.webp"
  },
  "verb_vocabulary_70": {
    "english": "light",
    "example": "He lights a candle.",
    "exampleRu": "Он зажигает свечу.",
    "image": "assets/vocabulary/actions/verb_vocabulary_70-light.webp"
  },
  "verb_vocabulary_71": {
    "english": "lose",
    "example": "He lost his keys.",
    "exampleRu": "Он потерял ключи.",
    "image": "assets/vocabulary/actions/verb_vocabulary_71-lose.webp"
  },
  "verb_vocabulary_142": {
    "english": "redo",
    "example": "She redoes the math problem.",
    "exampleRu": "Она заново решает задачу.",
    "image": "assets/vocabulary/actions/verb_vocabulary_142-redo.webp"
  },
  "verb_vocabulary_143": {
    "english": "remake",
    "example": "He remakes the bowl.",
    "exampleRu": "Он заново делает миску.",
    "image": "assets/vocabulary/actions/verb_vocabulary_143-remake.webp"
  },
  "verb_vocabulary_87": {
    "english": "seek",
    "example": "He seeks a particular book.",
    "exampleRu": "Он ищет определённую книгу.",
    "image": "assets/vocabulary/actions/verb_vocabulary_87-seek.webp"
  },
  "verb_vocabulary_95": {
    "english": "shut",
    "example": "She shuts the window.",
    "exampleRu": "Она закрывает окно.",
    "image": "assets/vocabulary/actions/verb_vocabulary_95-shut.webp"
  },
  "verb_vocabulary_105": {
    "english": "spill",
    "example": "He spilled the juice.",
    "exampleRu": "Он пролил сок.",
    "image": "assets/vocabulary/actions/verb_vocabulary_105-spill.webp"
  },
  "verb_vocabulary_108": {
    "english": "split",
    "example": "She splits the sweets into two groups.",
    "exampleRu": "Она делит конфеты на две группы.",
    "image": "assets/vocabulary/actions/verb_vocabulary_108-split.webp"
  },
  "verb_vocabulary_109": {
    "english": "spoil",
    "example": "The rain spoiled her picture.",
    "exampleRu": "Дождь испортил её рисунок.",
    "image": "assets/vocabulary/actions/verb_vocabulary_109-spoil.webp"
  },
  "verb_vocabulary_113": {
    "english": "stick",
    "example": "She sticks a note on the wall.",
    "exampleRu": "Она приклеивает записку на стену.",
    "image": "assets/vocabulary/actions/verb_vocabulary_113-stick.webp"
  },
  "verb_vocabulary_121": {
    "english": "take",
    "example": "He takes a book from the shelf.",
    "exampleRu": "Он берёт книгу с полки.",
    "image": "assets/vocabulary/actions/verb_vocabulary_121-take.webp"
  },
  "verb_vocabulary_123": {
    "english": "tear",
    "example": "She tears the paper.",
    "exampleRu": "Она рвёт бумагу.",
    "image": "assets/vocabulary/actions/verb_vocabulary_123-tear.webp"
  },
  "verb_vocabulary_133": {
    "english": "wind",
    "example": "He winds the thread onto a spool.",
    "exampleRu": "Он наматывает нить на катушку.",
    "image": "assets/vocabulary/actions/verb_vocabulary_133-wind.webp"
  }
});
  for(const item of Object.values(rows))Object.freeze(item);
  function detailsFor(record){
    if(!record||record.personalVocab||!Object.hasOwn(rows,record.id))return null;
    return rows[record.id];
  }
  root.KokoraActionArtwork=Object.freeze({detailsFor});
  // Images are optional: leave the word, example, audio and navigation usable on a failed request.
  root.document?.addEventListener('error',event=>{
    const img=event.target;
    if(img.matches?.('img[data-action-artwork]'))img.style.display='none';
  },true);
})(typeof window==='undefined'?globalThis:window);
