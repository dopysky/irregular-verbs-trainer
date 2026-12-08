/* Текст открытой учебной карточки. Не применяется к скрытым ответам теста. */
(function(root) {
  function formsParts(verb) {
    return [verb.inf, verb.past, verb.part].map(form => String(form || '')
      .split('/').map(word => word.trim()).filter(Boolean).join(', ')).filter(Boolean);
  }
  function formsText(verb) { return formsParts(verb).join('. '); }
  function chooseVoice(voices){
    const american=voices.filter(v=>/^en[-_]US$/i.test(v.lang));
    const score=v=>(/natural|neural|premium|enhanced/i.test(v.name)?100:0)+(/Google US English/i.test(v.name)?80:0)+(v.localService===false?10:0)+(v.default?5:0);
    return american.map((voice,index)=>({voice,index,score:score(voice)})).sort((a,b)=>b.score-a.score||a.index-b.index)[0]?.voice||null;
  }
  function voiceCandidates(voices,deviceFirst=false){
    const english=voices.filter(v=>/^en(?:[-_]|$)/i.test(v.lang));
    const local=english.filter(v=>v.localService!==false);
    const device=chooseVoice(local)||local.find(v=>v.default)||local[0];
    const preferred=(deviceFirst&&device)||chooseVoice(english)||device||english[0];
    return [...new Set([preferred,device].filter(Boolean)),null];
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { formsText, formsParts, chooseVoice, voiceCandidates };
  else root.CardSpeech = { formsText, formsParts, chooseVoice, voiceCandidates };
})(typeof window !== 'undefined' ? window : globalThis);
