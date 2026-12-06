const CACHE='english-practice-v54-126-rule-rows';
const ASSETS=['./','./index.html','./privacy.html','./dictionary-sources.html','./vocabulary-quick.css?v=14','./vocabulary-search-extra.js?v=1','./vocabulary-frequency.js?v=1','./vocabulary-ru-predictions.js?v=1','./vocabulary-russian-predict.js?v=3','./vocabulary-sense-groups.js?v=1','./vocabulary-edited-senses.js?v=2','./lesson-word-links.js?v=4','./vocabulary-quick.js?v=20','./style.css?v=54.29','./account-entry.css?v=1','./account-redirect.js?v=2','./assets/fonts/Unbounded.ttf?v=54.17','./topics.html','./topics.css?v=54.36','./topics.js?v=54.42','./like-would-like.js?v=4','./present-continuous-now.js?v=14','./future-will-going-to.js?v=5','./there-is-there-are.js?v=6','./prepositions-of-movement-new.js?v=8','./assets/grammar/prepositions-of-movement-new/walk-through-a-form.webp','./assets/grammar/prepositions-of-movement-new/r01.png','./assets/grammar/prepositions-of-movement-new/r02.png','./assets/grammar/prepositions-of-movement-new/r03.png','./assets/grammar/prepositions-of-movement-new/r04.png','./assets/grammar/prepositions-of-movement-new/r05.png','./assets/grammar/prepositions-of-movement-new/r06.png','./assets/grammar/there-is-there-are/01.png','./assets/grammar/there-is-there-are/02.png','./assets/grammar/there-is-there-are/03.png','./assets/grammar/there-is-there-are/04.png','./assets/grammar/there-is-there-are/05.png','./assets/grammar/future-will-going-to/r01-v01.png','./assets/grammar/future-will-going-to/r02-v06.png','./assets/grammar/future-will-going-to/r03-v01.png','./assets/grammar/future-will-going-to/r04-v02.png','./assets/grammar/present-continuous-now/r01-v02.png','./assets/grammar/present-continuous-now/r02-v03.png','./assets/grammar/present-continuous-now/r03-v03.png','./assets/grammar/present-continuous-now/r04-v03.png','./assets/grammar/like-would-like/r01-v01.png','./assets/grammar/like-would-like/r02-v01.png','./assets/grammar/like-would-like/r03-v03.png','./assets/grammar/like-would-like/r04-v02.png','./topics-core.js?v=54.2','./lesson-context-extension.js?v=3','./new-exercises.js?v=54.17','./topics-data.js?v=54.15','./assets/sounds/neutral.mp3','./assets/sounds/incorrect-270300.mp3','./sync-engine.js?v=3','./spell-assist.js?v=3','./keyboard.js?v=54.28.9','./keyboard.css?v=54.28.5','./training-ui.js?v=54.16.3','./training-sound.js?v=54.17','./grammar-cards.js?v=54.19','./assets/grammar/time/fluffy-extra/at-easter.webp','./assets/grammar/time/fluffy-extra/jumped-at-the-same-time.webp','./assets/grammar/time/fluffy-extra/by-noon.webp','./assets/grammar/time/fluffy-extra/on-in-time.webp','./assets/grammar/time/fluffy-extra/on-arrival-ticket.webp','./assets/grammar/time/fluffy-extra/since-then.webp','./assets/grammar/time/fluffy-extra/start-to-finish.webp','./training.css?v=54.15','./vocabulary-data.js?v=54.21','./vocabulary-pronunciation.js?v=54.16','./vocabulary-import.js?v=54.17.3','./verb-vocabulary.js?v=54.17','./vocabulary-categories.js?v=1','./page-state.js?v=54.16','./review-schedule.js?v=54.19','./verb-semantic-groups.js?v=1','./app.js?v=54.51','./card-speech.js?v=54.17','./audio-data.js?v=54.16','./manifest.webmanifest','./favicon-chick.png?v=54.21','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Только свои GET-файлы. Запросы к другим сайтам (будущий Supabase) и не-GET в кэш не попадают.
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    let cache;try{cache=await caches.open(CACHE);}catch{return fetch(r);}
    if(r.mode!=='navigate'&&u.searchParams.has('v')){const saved=await cache.match(r);if(saved)return saved;}
    try{
      const res=await fetch(r);
      if(res.ok)await cache.put(r,res.clone()).catch(()=>{});
      return res;
    }catch{
      const saved=await cache.match(r);if(saved)return saved;
      if(r.mode==='navigate'){const page=await cache.match('./index.html');if(page)return page;}
      return Response.error();
    }
  })());
});
