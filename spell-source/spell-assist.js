import nspell from 'nspell';

const alphabets = {en:'abcdefghijklmnopqrstuvwxyz',ru:'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'};
const layouts = {en:['qwertyuiop','asdfghjkl','zxcvbnm'],ru:['йцукенгшщзхъ','фывапролджэ','ячсмитьбюё']};
const offsets = [0,.28,.7];
const checkers = new Map(), pending = new Map(), englishPrefixes = new Map();
const dictionaries = Object.fromEntries([...Object.keys(alphabets)].map(lang=>[
  lang,[new URL('spell/'+lang+'.aff',document.baseURI),new URL('spell/'+lang+'.dic',document.baseURI)]
]));
function load(lang) {
  if(!dictionaries[lang]||pending.has(lang))return pending.get(lang);
  const loaded=Promise.all(dictionaries[lang].map(url=>fetch(url).then(r=>{
    if(!r.ok)throw Error('Dictionary unavailable');return r.text();
  }))).then(([aff,dic])=>{
    checkers.set(lang,nspell(aff,dic));
    if(lang==='en')for(const line of dic.split('\n')){
      const word=line.split('/',1)[0].trim();
      if(word.length<4||!/^[a-zA-Z]+$/.test(word))continue;
      const prefix=word.slice(0,3).toLowerCase();
      if(!englishPrefixes.has(prefix))englishPrefixes.set(prefix,[]);
      englishPrefixes.get(prefix).push(word);
    }
    return true;
  }).catch(()=>{pending.delete(lang);return false;});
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
// FrequencyWords EN / OpenSubtitles 2018, top 7,500 alphabetic forms.
// Adapted under CC BY-SA 4.0; see dictionary-sources.html.
import commonEnglish from "./frequency-en.json";
const englishFrequencyList=commonEnglish.split(' ');
const usageRanks={};
function languageRanks(lang){
  if(!usageRanks[lang]){
    const source=lang==='en'?englishFrequencyList:(window.KOKORA_RU_PREDICTIONS||[]);
    if(!source.length)return new Map();
    usageRanks[lang]=new Map(source.map((word,index)=>[word.toLowerCase(),index]));
  }
  return usageRanks[lang];
}
const upperFirst=word=>word[0]?.toUpperCase()+word.slice(1);
function isKnown(lang,word){
  const checker=checkers.get(lang);
  return Boolean(checker&&(checker.correct(word)||checker.correct(upperFirst(word))));
}
function rankedOptions(lang,word){
  const checker=checkers.get(lang),letters=alphabets[lang];
  if(!checker||!letters||word.length<3||word.length>22||[...word].some(c=>!letters.includes(c)))return [];
  const key=lang+':'+word;
  if(cache.has(key))return cache.get(key);
  if(cache.size>=400)cache.delete(cache.keys().next().value);
  if(isKnown(lang,word)||lang==='ru'&&/^(?:кошака|кошаку|кошаком|кошаке|кошаков)$/.test(word)){cache.set(key,[]);return [];}
  const edits=new Map();
  function add(candidate,base,type){
    if(candidate===word||edits.has(candidate)&&edits.get(candidate).base>=base)return;
    edits.set(candidate,{base,type});
  }
  for(let i=0;i<word.length;i++){
    const left=word.slice(0,i), right=word.slice(i+1);
    if(i<word.length-1)add(left+word[i+1]+word[i]+word.slice(i+2),78,'swap');
    if(word.length===3)continue;
    const repeat=word[i]===word[i-1]||word[i]===word[i+1];
    add(left+right,repeat?74:55,repeat?'repeat':'extra');
    const neighbors=keyboardNeighbors(lang,word[i]);
    for(const c of letters)add(left+c+right,neighbors.includes(c)?63:50,neighbors.includes(c)?'near':'replace');
  }
  if(word.length>=4)for(let i=0;i<=word.length;i++){
    const left=word.slice(0,i),right=word.slice(i);
    for(const c of letters)add(left+c+right,c===word[i]||c===word[i-1]?66:58,'missing');
  }
  const rank=languageRanks(lang);
  const found=[];
  for(const [w,{base,type}] of edits){
    const value=checker.correct(w)?w:checker.correct(upperFirst(w))?upperFirst(w):null;
    if(!value)continue;
    const position=rank.get(w);
    const course=Math.min(11,Math.log2(1+(Object.hasOwn(frequencies,w)?frequencies[w]:0))*2);
    const common=position===undefined?0:Math.max(3,24-2*Math.log2(1+position/20));
    found.push({value,type,common,score:base+course+common});
  }
  found.sort((a,b)=>b.score-a.score||b.common-a.common||a.value.localeCompare(b.value,lang));
  cache.set(key,found);
  return found;
}
function options(lang,word,{preview=true}={}){
  const hits=rankedOptions(lang,word);
  if(preview)return hits.slice(0,4).map(x=>x.value);
  const [best,other]=hits;
  if(!best)return [];
  const margin=other?best.score-other.score:Infinity;
  // A swap or duplicated letter is a strong signal. For other slips,
  // keep ambiguous candidates in the suggestion bar rather than rewriting.
  if(best.type==='swap'&&margin>=3)return [best.value];
  // Full Russian dictionaries include abbreviations and fragments; require
  // a common-word signal before making a less obvious automatic change.
  if(lang==='ru'&&best.common<5)return [];
  if(best.type==='repeat'&&margin>=4)return [best.value];
  if(word.length<4)return [];
  if(['missing','extra','near'].includes(best.type)&&margin>=(best.common>=10?4:6))return [best.value];
  if(best.type==='replace'&&word.length>=5&&best.common>=8&&margin>=9)return [best.value];
  return [];
}
const starterWords={
  en:'hello help helpful helping helps hello home house how however have having happy happening happened happen computer computers complete completed completing compare comparison company coming come comfortable common communication language lesson learn learning listen listening like little school student study studying studies thank thanks that than their there these them they this think thing time today together tomorrow travel train training translate translation three through thought flower flowers friend friends friendly from freedom morning month money more most make making letter letters let left clean clothes close collected classroom good great green growing going gone book books bookshelf bedroom beside before between because beautiful become'.
    split(' '),
  ru:'привет приветы приветствие привычка прийти пришёл приезд приятный приятно пример примеры примерно примечание принести принять принимать простой просто пробел пробовать программа проверить проверка правильно правило правка перевод переводы переводить телефон телевизор телефонный текст тексты тетрадь тест тестирование компьютер компьютеры компания команда комната книга книги книжка класс клавиатура клавиша слово слова словарь словом словесный сегодня сейчас сначала сказать сказать спасибо пожалуйста хорошо хороший хорошая учиться учебник упражнение упражнения урок уроки быстро большая большое большой больше работа работать работаю дом дома домашний дверь движение друг друзья дружба'.
    split(' ')
};
function wordBank(lang){
  const starts=starterWords[lang], seed=new Set(starts), letters=alphabets[lang];
  const usage=languageRanks(lang);
  const ranked=[...new Set([...starts,...Object.keys(frequencies),...(lang==='en'?englishFrequencyList:[])])]
    .filter(w=>w.length>=2&&[...w].every(c=>letters.includes(c)))
    .sort((a,b)=>{
      const weight=w=>{
        const position=usage.get(w);
        return (position===undefined?0:Math.max(1,21-2*Math.log2(1+position/20)))+
          Math.log2(1+(Object.hasOwn(frequencies,w)?frequencies[w]:0))+(seed.has(w)?6:0)-w.length*.12;
      };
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
  if(lang==='en'&&found.length<3&&prefix.length>=3){
    const values=englishPrefixes.get(prefix.slice(0,3))||[];
    const ordered=values.filter(word=>word.toLowerCase().startsWith(prefix)).sort((a,b)=>
      Number(a!==a.toLowerCase())-Number(b!==b.toLowerCase())||a.length-b.length||a.localeCompare(b));
    for(const word of ordered){
      const lower=word.toLowerCase();
      if(lower===prefix||!lower.startsWith(prefix)||found.some(w=>w.toLowerCase()===lower))continue;
      if(!checker?.correct(word))continue;
      found.push(word);
      if(found.length===3)break;
    }
  }
  return found;
}
const replacement=(lang,word)=>options(lang,word,{preview:false})[0]||'';
window.KokoraSpellcheck={load,replacement,options,completions,isKnown};
if(window.matchMedia?.('(pointer: coarse)').matches)load('en');
