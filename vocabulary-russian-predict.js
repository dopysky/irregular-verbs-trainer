/* FrequencyWords RU shortlist supplements the vocabulary entries used in Kokora search. */
(function(root){
  'use strict';
  const norm=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/ё/g,'е');
  const offsets=[0,.18,.44];
  const positions=new Map('йцукенгшщзхъ фывапролджэ ячсмитьбюё'.split(' ').flatMap((row,y)=>[...row].map((c,x)=>[c,[x+offsets[y],y]])));
  function substitution(a,b){
    const p=positions.get(a),q=positions.get(b);
    if(!p||!q||Math.abs(p[0]-q[0])>1.05||Math.abs(p[1]-q[1])>1)return 'replace';
    return p[1]===q[1]?'sameRow':'diagonal';
  }
  function change(input,word){
    const len=input.length,delta=word.length-len;
    let i=0;
    while(i<len&&i<word.length&&input[i]===word[i])i++;
    if(delta===0){
      if(i===len)return '';
      if(i+1<len&&input[i]===word[i+1]&&input[i+1]===word[i]&&input.slice(i+2)===word.slice(i+2))return 'swap';
      if(input.slice(i+1)===word.slice(i+1))return substitution(input[i],word[i]);
    }else if(delta===1&&input.slice(i)===word.slice(i+1))return 'missing';
    else if(delta===-1&&input.slice(i+1)===word.slice(i))return input[i]===input[i-1]||input[i]===input[i+1]?'repeat':'extra';
    return '';
  }
  function build(dictionaryWords,frequencyWords){
    const vocab=new Map();
    for(const word of dictionaryWords)if(word)vocab.set(norm(word),word);
    const entries=new Map();
    frequencyWords.forEach((value,i)=>{const key=norm(value);if(!entries.has(key))entries.set(key,{key,value:vocab.get(key)||value,rank:i,inDictionary:vocab.has(key)});});
    for(const [key,value] of vocab)if(!entries.has(key))entries.set(key,{key,value,rank:frequencyWords.length+entries.size,inDictionary:true});
    const byFirst=new Map(), bySize=new Map();
    for(const item of entries.values()){
      const {key}=item,first=key[0];
      if(!byFirst.has(first))byFirst.set(first,[]);byFirst.get(first).push(item);
      if(!bySize.has(key.length))bySize.set(key.length,[]);bySize.get(key.length).push(item);
    }
    const distance={swap:0,sameRow:.45,repeat:.55,missing:1.1,extra:1.1,diagonal:1.65,replace:2.6};
    const cache=new Map();
    function matches(text){
      const q=norm(text);if(q.length<3||!/^[а-я]+$/.test(q)||entries.has(q))return [];
      if(cache.has(q))return cache.get(q);
      const scored=[];
      for(let len=Math.max(3,q.length-1);len<=q.length+1;len++)for(const item of bySize.get(len)||[]){
        const type=change(q,item.key);if(!type)continue;
        const score=distance[type]+Math.log1p(item.rank)/7+(item.inDictionary?0:.35);
        scored.push({...item,type,score});
      }
      scored.sort((a,b)=>a.score-b.score||a.rank-b.rank);
      if(cache.size>=128)cache.clear();
      cache.set(q,scored);
      return scored;
    }
    return {
      isKnown:word=>entries.has(norm(word)),
      completions(prefix){
        const q=norm(prefix),out=[];
        for(const item of byFirst.get(q[0])||[]){
          if(!item.key.startsWith(q)||item.key===q)continue;
          out.push(item.value);if(out.length===3)break;
        }
        return out;
      },
      corrections(word,{preview=false}={}){
        const hits=matches(word);
        if(preview)return hits.slice(0,2).map(x=>x.value);
        const best=hits[0],next=hits[1];
        if(!best)return [];
        const length=norm(word).length;
        const margin=next?next.score-best.score:Infinity;
        // The general Russian vocabulary includes inflected forms and words
        // that are not translations in Kokora. Don't require a course entry.
        if(best.rank>=12000&&!best.inDictionary)return [];
        if(best.type==='swap'&&best.rank<=8000&&hits.filter(x=>x.type==='swap').length===1)return [best.value];
        // Three-letter tokens are frequently abbreviations or short guesses;
        // only a clear transposition may silently change them.
        if(length<4)return [];
        if(best.type==='sameRow'&&margin>=.6)return [best.value];
        if(['repeat','missing','extra','diagonal'].includes(best.type)&&margin>=.42)return [best.value];
        if(best.type==='replace'&&length>=5&&best.rank<5000&&margin>=.55)return [best.value];
        return [];
      }
    };
  }
  const api={build};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.KokoraRussianPredict=api;
})(typeof window!=='undefined'?window:globalThis);
