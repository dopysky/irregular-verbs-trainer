(() => {
  'use strict';
  const page=location.pathname.split('/').pop();
  const isHome=()=>['','index.html','account.html'].includes(page)&&(!location.hash||location.hash==='#all');
  const params=new URLSearchParams(location.search);
  const authCallback=page==='account.html'&&(params.has('code')||params.has('error')||params.has('error_code')||params.get('type')==='recovery');
  const key='kokora.home-intro.v1';
  const welcome=document.getElementById('kokora-welcome');
  const welcomeKey='kokora.welcome-choice.v1';
  const reminderKey='kokora.welcome-reminder.v1';
  const reminderDelay=3*24*60*60*1000;
  const standalone=()=>window.navigator?.standalone===true||matchMedia('(display-mode: standalone)').matches;
  function offerSignIn(){
    if(page==='account.html'||!welcome||typeof welcome.showModal!=='function'||welcome.open||!isHome()||
        document.documentElement.dataset.kokoraAccountRedirect||document.hidden)return;
    try{
      const chosen=localStorage.getItem(welcomeKey),reminder=localStorage.getItem(reminderKey),now=Date.now();
      // Explicitly choosing the guest link on the sign-in page is also a first choice.
      if(params.has('guest')){
        if(!chosen)localStorage.setItem(welcomeKey,'1');
        if(!reminder)localStorage.setItem(reminderKey,String(now));
        return;
      }
      if(chosen){
        if(reminder==='done'||standalone())return;
        const timestamp=Number(reminder);
        // Existing browsers with only the old choice get a full three days after migration.
        if(!reminder||!Number.isFinite(timestamp)||timestamp<=0||timestamp>now){localStorage.setItem(reminderKey,String(now));return;}
        if(now-timestamp<reminderDelay)return;
        // Mark on display, so reloading or closing the browser never causes another reminder.
        localStorage.setItem(reminderKey,'done');
        document.getElementById('kokora-welcome-title').textContent='Хотите сохранить свой прогресс?';
        document.getElementById('kokora-welcome-copy').textContent='Создайте аккаунт, чтобы не потерять пройденные занятия и продолжать на любом устройстве. Можно и дальше заниматься без входа.';
        document.getElementById('kokora-welcome-guest').textContent='Продолжить без входа';
      }else{
        // Persist even if the browser is closed while the dialog is still open.
        localStorage.setItem(welcomeKey,'1');
        localStorage.setItem(reminderKey,String(now));
        welcome.addEventListener('close',()=>{
          try{if(localStorage.getItem(reminderKey)!=='done')localStorage.setItem(reminderKey,String(Date.now()));}catch{}
        },{once:true});
      }
    }catch{return;} // Cannot safely avoid repeated prompts without browser storage.
    welcome.querySelector('a').addEventListener('click',()=>welcome.close(),{once:true});
    welcome.showModal();
  }
  let installOffer;
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installOffer=event;});
  window.addEventListener('appinstalled',()=>{installOffer=null;});
  function initSettings(){
    const settings=document.getElementById('kokora-settings'),open=document.getElementById('kokora-settings-open');
    const install=document.getElementById('kokora-install-action'),info=document.getElementById('kokora-install-info');
    if(!settings||!open||!install||!info||typeof settings.showModal!=='function')return;
    open.addEventListener('click',()=>{if(!settings.open){info.hidden=true;settings.showModal();}});
    install.addEventListener('click',async()=>{
      const nav=window.navigator||{},ua=nav.userAgent||'';
      const ios=/iPad|iPhone|iPod/i.test(ua)||(/Mac/i.test(nav.platform||'')&&nav.maxTouchPoints>1);
      if(standalone())info.textContent='Kokora уже открыта как установленное приложение.';
      else if(ios)info.textContent='iPhone и iPad: откройте Kokora в Safari, нажмите «Поделиться», затем «На экран Домой» и «Добавить».';
      else if(/Android/i.test(ua))info.textContent='Android: откройте Kokora в браузере (например, Chrome или Яндекс), нажмите меню ⋮ и выберите «Установить приложение» или «Добавить на главный экран».';
      else info.textContent='На компьютере откройте Kokora в Chrome или Edge, нажмите значок установки в адресной строке (если доступен) или найдите установку приложения в меню браузера.';
      info.hidden=false;
      if(!standalone()&&installOffer){
        const offer=installOffer;installOffer=null;
        try{await offer.prompt();if((await offer.userChoice)?.outcome==='accepted')info.textContent='Kokora добавлена на главный экран.';}catch{}
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initSettings,{once:true});
  else initSettings();
  if(authCallback||!isHome()||document.documentElement.dataset.kokoraAccountRedirect||
      !matchMedia('(max-width:767px) and (pointer:coarse)').matches||
      matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden)return offerSignIn();
  try{if(sessionStorage.getItem(key))return offerSignIn();}catch{return offerSignIn();}
  let timeout,cover,video,done=false;
  function stop(){
    if(done)return;
    done=true;
    clearTimeout(timeout);
    window.removeEventListener('pointerdown',onPointer,true);
    window.removeEventListener('keydown',onKey,true);
    for(const name of ['hashchange','popstate','pagehide'])window.removeEventListener(name,stop);
    document.removeEventListener('visibilitychange',onVisibility);
    document.body.classList.remove('kokora-intro-pending');
    cover?.remove();
    if(video){video.pause();video.removeAttribute('src');video.load();}
  }
  function finishIntro(){stop();offerSignIn();}
  function onPointer(){if(!cover||cover.hidden)stop();}
  function onKey(e){if(!cover||cover.hidden||e.key==='Escape')stop();}
  function onVisibility(){if(document.hidden)stop();}
  function start(){
    if(done)return;
    if(!isHome()||document.hidden)return stop();
    clearTimeout(timeout);
    try{
      if(sessionStorage.getItem(key))return stop();
      sessionStorage.setItem(key,'1');
    }catch{return stop();}
    if(page==='account.html')document.body.classList.add('kokora-intro-pending');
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
  start();
})();
