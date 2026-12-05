import nspell from 'nspell';

const alphabets = {en:'abcdefghijklmnopqrstuvwxyz',ru:'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'};
const layouts = {en:['qwertyuiop','asdfghjkl','zxcvbnm'],ru:['йцукенгшщзхъ','фывапролджэ','ячсмитьбюё']};
const offsets = [0,.28,.7];
const checkers = new Map(), pending = new Map();
const dictionaries = Object.fromEntries([...Object.keys(alphabets)].map(lang=>[
  lang,[new URL('spell/'+lang+'.aff',document.baseURI),new URL('spell/'+lang+'.dic',document.baseURI)]
]));
function load(lang) {
  if(!dictionaries[lang]||pending.has(lang))return pending.get(lang);
  const loaded=Promise.all(dictionaries[lang].map(url=>fetch(url).then(r=>{
    if(!r.ok)throw Error('Dictionary unavailable');return r.text();
  }))).then(([aff,dic])=>{checkers.set(lang,nspell(aff,dic));}).catch(()=>{pending.delete(lang);});
  pending.set(lang,loaded);
  return loaded;
}
function keyboardNeighbors(lang,letter){
  const grid=layouts[lang];
  const r=grid.findIndex(row=>row.includes(letter));
  if(r<0)return [];
  const x=grid[r].indexOf(letter)+offsets[r];
  return grid.flatMap((row,y)=>Math.abs(y-r)>1?[]:[...row].filter((c,i)=>c!==letter&&Math.abs(i+offsets[y]-x)<1.17));
}
const cache=new Map();
import frequencies from "./frequencies.json";
function options(lang,word){
  const checker=checkers.get(lang),letters=alphabets[lang];
  if(!checker||!letters||word.length<4||word.length>22||[...word].some(c=>!letters.includes(c)))return [];
  const key=lang+':'+word;
  if(cache.has(key))return cache.get(key);
  if(cache.size>=400)cache.delete(cache.keys().next().value);
  if(checker.correct(word)||lang==='ru'&&/^(?:кошака|кошаку|кошаком|кошаке|кошаков)$/.test(word)){cache.set(key,[]);return [];}
  const edits=new Map();
  function add(candidate,base){
    if(candidate===word||edits.has(candidate)&&edits.get(candidate)>=base)return;
    edits.set(candidate,base);
  }
  for(let i=0;i<word.length;i++){
    const left=word.slice(0,i), right=word.slice(i+1);
    if(i<word.length-1)add(left+word[i+1]+word[i]+word.slice(i+2),78);
    add(left+right,word[i]===word[i-1]||word[i]===word[i+1]?74:53);
    for(const c of keyboardNeighbors(lang,word[i]))add(left+c+right,62);
  }
  for(let i=0;i<=word.length;i++){
    const left=word.slice(0,i),right=word.slice(i);
    for(const c of letters)add(left+c+right,c===word[i]||c===word[i-1]?62:56);
  }
  const found=[...edits].filter(([w])=>checker.correct(w))
    .map(([w,score])=>[w,score+Math.min(26,Math.log2(1+(Object.hasOwn(frequencies,w)?frequencies[w]:0))*4)])
    .sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],lang));
  // Skip words with too many similarly plausible options and no familiar fit.
  const result=found.length>4&&found[0][1]===found[1][1]?[]:found.slice(0,4).map(([w])=>w);
  cache.set(key,result);
  return result;
}
const starterWords={
  en:'hello help helpful helping helps hello home house how however have having happy happening happened happen computer computers complete completed completing compare comparison company coming come comfortable common communication language lesson learn learning listen listening like little school student study studying studies thank thanks that than their there these them they this think thing time today together tomorrow travel train training translate translation three through thought flower flowers friend friends friendly from freedom morning month money more most make making letter letters let left clean clothes close collected classroom good great green growing going gone book books bookshelf bedroom beside before between because beautiful become'.
    split(' '),
  ru:'привет приветы приветствие привычка прийти пришёл приезд приятный приятно пример примеры примерно примечание принести принять принимать простой просто пробел пробовать программа проверить проверка правильно правило правка перевод переводы переводить телефон телевизор телефонный текст тексты тетрадь тест тестирование компьютер компьютеры компания команда комната книга книги книжка класс клавиатура клавиша слово слова словарь словом словесный сегодня сейчас сначала сказать сказать спасибо пожалуйста хорошо хороший хорошая учиться учебник упражнение упражнения урок уроки быстро большая большое большой больше работа работать работаю дом дома домашний дверь движение друг друзья дружба'.
    split(' ')
};
function wordBank(lang){
  const starts=starterWords[lang], seed=new Set(starts), letters=alphabets[lang];
  const ranked=[...new Set([...starts,...Object.keys(frequencies)])]
    .filter(w=>w.length>=2&&[...w].every(c=>letters.includes(c)))
    .sort((a,b)=>{
      const weight=w=>Math.log2(1+(Object.hasOwn(frequencies,w)?frequencies[w]:0))*2+(seed.has(w)?7:0)-w.length*.12;
      return weight(b)-weight(a)||a.localeCompare(b,lang);
    });
  const first=new Map();
  for(const w of ranked){
    if(!first.has(w[0]))first.set(w[0],[]);
    first.get(w[0]).push(w);
  }
  return {first,seed};
}
const banks={en:wordBank('en'),ru:wordBank('ru')};
function completions(lang,prefix){
  const bank=banks[lang], checker=checkers.get(lang);
  if(!bank||!prefix||prefix.length>22)return [];
  const found=[];
  for(const word of bank.first.get(prefix[0])??[]){
    if(word.length>prefix.length&&word.startsWith(prefix)&&(bank.seed.has(word)||checker?.correct(word)))found.push(word);
    if(found.length===3)break;
  }
  return found;
}
const replacement=(lang,word)=>options(lang,word)[0]||'';
window.KokoraSpellcheck={load,replacement,options,completions};
if(window.matchMedia?.('(pointer: coarse)').matches)load('en');
