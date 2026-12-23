(function(root){
  'use strict';
  const day=86400000, intervals=[1,3,7,14,30,60];
  function record(old,{now=Date.now(),ok,hint=false,step}){
    const prior=old && typeof old==='object'?old:null;
    if(Number.isFinite(step)){
      const stage=!ok?0:hint?(Number(prior?.stage)||0):Math.min((Number(prior?.stage)||0)+(prior&&!prior.recovering?1:0),5);
      return {...(prior||{}),attempts:(Number(prior?.attempts)||0)+1,lastAt:now,error:!ok,hint:!!hint,stage,recovering:!ok,dueStep:step+(!ok||hint?3:[6,12,24,48,80,120][stage])};
    }
    const state={...(prior||{}),attempts:(Number(prior?.attempts)||0)+1,lastAt:now,error:!ok,hint:!!hint};
    if(!ok){state.stage=0;state.due=now+600000;state.recovering=true;return state;}
    if(prior && Number.isFinite(prior.due) && prior.due>now){state.error=!!prior.error;return state;}
    if(hint){state.stage=Number(prior?.stage)||0;state.due=now+(prior?.recovering?600000:day);return state;}
    const stage=!prior||prior.recovering?0:Math.min((Number(prior.stage)||0)+1,intervals.length-1);
    state.stage=stage;state.due=now+intervals[stage]*day;state.recovering=false;return state;
  }
  function migrate(results,now=Date.now()){
    const out={};for(const [id,r] of Object.entries(results||{})){
      if(!r||typeof r!=='object'||(!(Number(r.attempts)>0)&&r.error!==true))continue;
      const last=Date.parse(r.updatedAt),due=r.error?now:Number.isFinite(last)?last+day:now;
      out[id]={attempts:Number(r.attempts)||1,lastAt:Number.isFinite(last)?last:null,error:!!r.error,stage:0,due,recovering:!!r.error};
    }return out;
  }
  function due(items,states,now=Date.now(),step){
    if(Number.isFinite(step))return items.filter(q=>states[q.id]&&(!Number.isFinite(states[q.id].dueStep)||states[q.id].dueStep<=step)).sort((a,b)=>(states[a.id].dueStep||0)-(states[b.id].dueStep||0));
    return items.filter(q=>Number.isFinite(states[q.id]?.due)&&states[q.id].due<=now).sort((a,b)=>states[a.id].due-states[b.id].due);
  }
  function select(items,states,now=Date.now(),review=false,options={}){
    const dueItems=due(items,states,now,options.step);if(review&&!options.balanceModes)return dueItems.slice(0,18);
    const shuffle=a=>a.sort(()=>Math.random()-.5);
    const fresh=shuffle(items.filter(q=>!states[q.id])),early=shuffle(items.filter(q=>states[q.id]&&(Number.isFinite(options.step)?states[q.id].dueStep>options.step:states[q.id].due>now)));
    const chosen=[],used=new Set();
    function take(pool,limit){
      for(let n=0;n<limit&&chosen.length<18;n++){
        const available=pool.filter(q=>!used.has(q.id));if(!available.length)break;
        const buttons=chosen.filter(q=>q.mode==='choice'||/^(custom)?(RuToEn|EnToRu|Listen)$/.test(q.mode)).length;
        const wantButton=buttons<10 && chosen.length-buttons>=8;
        const wantWritten=buttons>=10;
        const recent=new Set(chosen.slice(-3).map(q=>q.source?.id));
        const spaced=available.filter(q=>!recent.has(q.source?.id));
        const candidates=spaced.length?spaced:available;
        const isButton=q=>q.mode==='choice'||/^(custom)?(RuToEn|EnToRu|Listen)$/.test(q.mode);
        const kind=q=>q.mode==='choice'?'choice':q.mode==='full'?'full':'short';
        const counts={choice:0,short:0,full:0};if(options.balanceModes)for(const item of chosen)counts[kind(item)]++;
        const q=options.balanceModes?candidates.reduce((best,item)=>counts[kind(item)]<counts[kind(best)]?item:best,candidates[0]):
          candidates.find(q=>(wantButton&&isButton(q))||(wantWritten&&!isButton(q)))||candidates[0];
        chosen.push(q);used.add(q.id);
      }
    }
    if(review){take(dueItems,18);return chosen;}
    take(dueItems,8);take(fresh,6);take(early,4);take(dueItems,18);take(fresh,18);take(early,18);
    return chosen;
  }
  function selectPracticeBatch(items,results,states,limit){
    const fresh=[],retry=[],counts={choice:0,short:0,full:0};
    for(const q of items){
      const result=results[q.id],state=states[q.id];
      if(!(result?.attempts>0)&&!(state?.attempts>0)&&!result?.error&&!state?.error)fresh.push(q);
      else if(result?.error===true||(!result&&state?.error===true))retry.push(q);
    }
    const kind=q=>q.mode==='choice'?'choice':q.mode==='full'?'full':'short';
    const chosen=[];
    for(const pool of [fresh,retry]){
      for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
      while(pool.length&&chosen.length<limit){
        const i=pool.reduce((best,q,index)=>counts[kind(q)]<counts[kind(pool[best])]?index:best,0);
        const [q]=pool.splice(i,1);chosen.push(q);counts[kind(q)]++;
      }
    }
    return chosen;
  }
  // Grammar practice mixes mostly unseen scenarios with a small number of due reviews.
  // Never bring a correct answer forward merely to fill the batch.
  function selectMixedPracticeBatch(items,results,states,{now=Date.now(),step,size=18,focusReserve=['during','while'],freshOnly=false}={}){
    const source=q=>q.source?.id||q.id;
    const known=q=>Boolean(states[q.id]||results[q.id]?.attempts||results[q.id]?.error);
    const seenSources=new Set(items.filter(known).map(source));
    const used=new Set(),focusCounts=new Map(),modeCounts=new Map(),chosen=[];
    const focus=q=>{
      if(q.source?.practiceFocus)return q.source.practiceFocus;
      const answer=String(q.answers?.[0]||'').trim().toLowerCase();
      if(/^(at|in|on|during|while|before|after|by|until|till|for|since|into|out of|towards?|to|up|down|onto|off|across|along|through|past|around|over|under|between|behind|near)$/.test(answer))
        return {till:'until',toward:'towards'}[answer]||answer;
      if(/^from(?:\s*\/\s*to)?$/.test(answer))return 'from-to';
      if(/^(on time|in time|by then|until then)$/.test(answer))return answer.replace(' then','');
      if(q.source?.rule_id==='P16')return answer.includes('during ')?'during':answer.includes('while ')?'while':q.source.rule_id;
      return q.source?.rule_id||'context';
    };
    const mode=q=>q.mode==='choice'?'choice':q.mode==='full'?'full':'short';
    const fresh=items.filter(q=>!known(q)&&(!freshOnly||!seenSources.has(source(q)))).map(q=>({q,tie:Math.random()})).sort((a,b)=>a.tie-b.tie).map(x=>x.q);
    const ready=freshOnly?[]:due(items,states,now,step);
    const freshSources=new Set(fresh.map(source)).size;
    const maxReview=freshSources?Math.min(Math.floor(size/3),Math.floor(freshSources/2)):size;
    let reviews=0,newCount=0;
    const get=pool=>pool.filter(q=>!used.has(source(q)));
    while(chosen.length<size){
      let nextNew=get(fresh),nextReview=reviews<maxReview?get(ready):[];
      if(!nextNew.length&&!nextReview.length)break;
      const reviewing=nextReview.length>0&&(!nextNew.length||chosen.length%3===2);
      let pool=reviewing?nextReview:nextNew;
      if(!reviewing){
        const newScenarios=pool.filter(q=>!seenSources.has(source(q)));
        if(newScenarios.length)pool=newScenarios;
        const reserved=newCount===2?focusReserve[0]:newCount===(size<=10?4:6)?focusReserve[1]:null;
        if(reserved&&!focusCounts.has(reserved)){
          const relevant=pool.filter(q=>focus(q)===reserved);
          const contrasted=relevant.filter(q=>q.source?.practiceFocus===reserved);
          if(relevant.length)pool=contrasted.length?contrasted:relevant;
        }
      }
      const last=chosen.at(-1),rank=q=>[
        last&&focus(last)===focus(q)?1:0,focusCounts.get(focus(q))||0,modeCounts.get(mode(q))||0
      ];
      const best=pool.reduce((a,b)=>{
        const ak=rank(a),bk=rank(b);
        for(let i=0;i<ak.length;i++)if(ak[i]!==bk[i])return bk[i]<ak[i]?b:a;
        return a;
      });
      if(reviewing)reviews++;else newCount++;
      used.add(source(best));chosen.push(best);
      focusCounts.set(focus(best),(focusCounts.get(focus(best))||0)+1);
      modeCounts.set(mode(best),(modeCounts.get(mode(best))||0)+1);
    }
    return chosen;
  }
  const api={record,migrate,due,select,selectPracticeBatch,selectMixedPracticeBatch};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ReviewSchedule=api;
})(typeof window!=='undefined'?window:globalThis);
