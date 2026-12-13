(() => {
  'use strict';
  const page=location.pathname.split('/').pop();
  const isHome=()=>['','index.html','account.html'].includes(page)&&(!location.hash||location.hash==='#all');
  const key='kokora.home-intro.v1';
  if(!isHome()||document.documentElement.dataset.kokoraAccountRedirect||
      !matchMedia('(max-width:767px) and (pointer:coarse)').matches||
      matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden)return;
  try{if(sessionStorage.getItem(key))return;}catch{return;}
  const accountLocked=()=>page==='account.html'&&document.body.classList.contains('account-locked');
  let observer,timeout,cover,video,done=false;
  function stop(){
    if(done)return;
    done=true;
    clearTimeout(timeout);
    observer?.disconnect();
    window.removeEventListener('pointerdown',onPointer,true);
    window.removeEventListener('keydown',onKey,true);
    for(const name of ['hashchange','popstate','pagehide'])window.removeEventListener(name,stop);
    document.removeEventListener('visibilitychange',onVisibility);
    cover?.remove();
    if(video){video.pause();video.removeAttribute('src');video.load();}
  }
  function onPointer(){if(!cover||cover.hidden)stop();}
  function onKey(e){if(!cover||cover.hidden||e.key==='Escape')stop();}
  function onVisibility(){if(document.hidden)stop();}
  function start(){
    if(done||accountLocked())return;
    if(!isHome()||document.hidden)return stop();
    observer?.disconnect();
    clearTimeout(timeout);
    try{
      if(sessionStorage.getItem(key))return stop();
      sessionStorage.setItem(key,'1');
    }catch{return stop();}
    cover=document.createElement('div');
    cover.className='kokora-home-intro';
    cover.hidden=true;
    video=document.createElement('video');
    video.defaultMuted=true;video.muted=true;video.playsInline=true;video.preload='none';
    for(const attr of ['muted','playsinline','webkit-playsinline'])video.setAttribute(attr,'');
    video.setAttribute('aria-hidden','true');
    const skip=document.createElement('button');
    skip.type='button';skip.textContent='Пропустить';
    cover.append(video,skip);
    video.addEventListener('playing',()=>{
      if(done||document.hidden||!isHome())return stop();
      cover.hidden=false;
      clearTimeout(timeout);
      timeout=setTimeout(stop,4300);
    },{once:true});
    for(const name of ['error','ended'])video.addEventListener(name,stop,{once:true});
    skip.addEventListener('click',stop,{once:true});
    document.body.append(cover);
    timeout=setTimeout(stop,1600);
    video.src='./assets/startup-chick.mp4';
    try{Promise.resolve(video.play()).catch(stop);}catch{stop();}
  }
  window.addEventListener('pointerdown',onPointer,true);
  window.addEventListener('keydown',onKey,true);
  for(const name of ['hashchange','popstate','pagehide'])window.addEventListener(name,stop,{once:true});
  document.addEventListener('visibilitychange',onVisibility);
  if(accountLocked()){
    observer=new MutationObserver(start);
    observer.observe(document.body,{attributes:true,attributeFilter:['class']});
    timeout=setTimeout(stop,7000);
  }else start();
})();
