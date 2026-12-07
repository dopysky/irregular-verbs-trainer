/* Indexed multi-typo suggestions, separate from automatic substitutions.
   The worker receives only one in-progress word at a time; it does not fetch. */
const SymSpell=require('mnemonist/symspell');

let current=null,index=null,ranks=null;
const alphabets={en:/^[a-z]+$/,ru:/^[а-яё]+$/u};
const normalize=(lang,word)=>word.normalize('NFKC').toLowerCase().replace(/ё/g,lang==='ru'?'е':'ё');
self.onmessage=({data})=>{
  const {lang,id}=data||{};
  if(!Object.hasOwn(alphabets,lang))return;
  try{
    if(current!==lang){
      if(!Array.isArray(data.words))return self.postMessage({id,items:[]});
      // Load one locale at a time to keep memory bounded on phones.
      index=null;
      ranks=new Map();
      for(const value of data.words.slice(0,4800)){
        if(typeof value!=='string')continue;
        const key=normalize(lang,value);
        if(key.length>=6&&key.length<=22&&alphabets[lang].test(key)&&!ranks.has(key))
          ranks.set(key,{value,place:ranks.size});
      }
      index=SymSpell.from(ranks.keys(),{maxDistance:3,verbosity:2});
      current=lang;
    }
    const query=normalize(lang,String(data.word||''));
    if(!index||query.length<7||query.length>22||!alphabets[lang].test(query)||ranks.has(query))return self.postMessage({id,items:[]});
    const bound=query.length>=9?3:2;
    const items=index.search(query)
      .filter(x=>x.distance<=bound&&Math.min(x.term.length,query.length)>=6)
      .sort((a,b)=>a.distance-b.distance||ranks.get(a.term).place-ranks.get(b.term).place)
      .slice(0,2).map(x=>ranks.get(x.term).value);
    self.postMessage({id,items});
  }catch{current=null;index=ranks=null;self.postMessage({id,items:[],reset:true});}
};
