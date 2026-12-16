(() => {
  'use strict';
  const page=location.pathname.split('/').pop();
  const isHome=()=>['','index.html','account.html'].includes(page)&&(!location.hash||location.hash==='#all');
  const key='kokora.home-intro.v1';
  const welcome=document.getElementById('kokora-welcome');
  const welcomeKey='kokora.welcome-choice.v1';
  function offerSignIn(){
    if(!welcome||typeof welcome.showModal!=='function'||welcome.open||!isHome()||
        document.documentElement.dataset.kokoraAccountRedirect||document.hidden||
        new URLSearchParams(location.search).has('guest'))return;
    try{if(localStorage.getItem(welcomeKey))return;}catch{}
    const remember=()=>{try{localStorage.setItem(welcomeKey,'1');}catch{}};
    welcome.addEventListener('close',remember,{once:true});
    welcome.querySelector('a').addEventListener('click',()=>{
      remember();
      welcome.close();
    },{once:true});
    welcome.showModal();
  }
  if(!isHome()||document.documentElement.dataset.kokoraAccountRedirect||
      !matchMedia('(max-width:767px) and (pointer:coarse)').matches||
      matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden)return offerSignIn();
  try{if(sessionStorage.getItem(key))return offerSignIn();}catch{return offerSignIn();}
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
  function finishIntro(){stop();offerSignIn();}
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
    cover.append(video);
    video.addEventListener('playing',()=>{
      if(done||document.hidden||!isHome())return stop();
      cover.hidden=false;
      clearTimeout(timeout);
      timeout=setTimeout(finishIntro,4300);
    },{once:true});
    for(const name of ['error','ended'])video.addEventListener(name,finishIntro,{once:true});
    document.body.append(cover);
    timeout=setTimeout(finishIntro,1600);
    video.src='./assets/startup-chick-kokora-v1.mp4';
    try{Promise.resolve(video.play()).catch(finishIntro);}catch{finishIntro();}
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
