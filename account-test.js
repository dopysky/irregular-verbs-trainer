(function(){
  'use strict';
  const url='https://eyjygwzioumfpfpkuvav.supabase.co';
  const publicKey='sb_publishable_IN0u7O7zHPQ5bszGq2-Xkg_v0Z3U_8k';
  const linkError=new URLSearchParams((location.hash||'').replace(/^#/, '')).get('error_code');
  const client=window.supabase.createClient(url,publicKey);
  const redirect=location.origin+location.pathname;
  const account=window.KokoraAccount.createAccountSession(client,redirect);
  const gate=document.getElementById('account-gate'),message=document.getElementById('account-message');
  const email=document.getElementById('account-email'),password=document.getElementById('account-password');
  const status=document.getElementById('account-status');let loadedUserId=null,authLocked=false,recoveryMode=false,mode='signin',busy=false;
  const form=document.getElementById('account-form'),submit=document.getElementById('account-submit');
  const switchButton=document.getElementById('account-switch'),resetButton=document.getElementById('account-reset');
  const title=document.getElementById('account-title'),description=document.getElementById('account-description');
  function setMode(next){
    mode=next;show('');
    const isSignup=mode==='signup',isReset=mode==='reset';
    title.textContent=isReset?'Восстановление пароля':isSignup?'Создать аккаунт':'С возвращением!';
    description.textContent=isReset?'Отправим ссылку для создания нового пароля.':isSignup?'Зарегистрируйся, чтобы сохранять прогресс.':'Войди, чтобы продолжить занятия на любом устройстве.';
    submit.textContent=isReset?'Отправить ссылку':isSignup?'Зарегистрироваться':'Войти';
    const nameGroup=document.getElementById('account-name-group');if(nameGroup)nameGroup.hidden=!isSignup;
    document.getElementById('account-password-group').hidden=isReset;
    password.required=!isReset;password.autocomplete=isSignup?'new-password':'current-password';
    resetButton.hidden=mode!=='signin';
    document.getElementById('account-switch-label').textContent=mode==='signin'?'Ещё нет аккаунта?':'Уже есть аккаунт?';
    switchButton.textContent=mode==='signin'?'Создать аккаунт':'Войти';
  }
  function lockAfterAuthChange(){
    if(authLocked)return;
    authLocked=true;
    window.PageState?.checkpoint();
    gate.hidden=false;
    document.body.classList.add('account-locked');
    document.body.classList.remove('account-checking');
    document.getElementById('account-bar').hidden=true;
    setMode('signin');
    show('Сеанс входа завершился. Чтобы продолжить, войди снова.');
  }
  client.auth.onAuthStateChange((event,session)=>{
    if(event==='PASSWORD_RECOVERY'){
      recoveryMode=true;gate.hidden=false;document.body.classList.add('account-locked');document.body.classList.remove('account-checking');document.getElementById('account-bar').hidden=true;document.getElementById('account-form').hidden=true;document.getElementById('account-recovery').hidden=false;show('Придумайте новый пароль.');
    }else if(loadedUserId&&(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==loadedUserId)))lockAfterAuthChange();
  });
  function show(text){(recoveryMode?document.getElementById('account-recovery-message'):message).textContent=text;}
  if(linkError)show(linkError==='otp_expired'?'Ссылка уже использована или истекла. Нажмите «Забыли пароль?», чтобы получить новую.':'Не удалось открыть ссылку. Попробуйте получить новую или войдите снова.');
  function friendly(error){const text=String(error?.message||'');if(/invalid login credentials/i.test(text))return 'Неверная почта или пароль.';if(/email not confirmed/i.test(text))return 'Сначала подтвердите почту по ссылке из письма.';if(error?.status===429||/rate limit|too many requests|security purposes.*after/i.test(text)){const seconds=text.match(/after\s+(\d+)\s+seconds?/i)?.[1];return seconds?`Подожди ${seconds} сек. и попробуй ещё раз.`:'Слишком много попыток. Подожди немного и попробуй снова.';}if(/email address.*(not authorized|not allowed)|only.*(team|organization)/i.test(text))return 'Тестовая почта пока отправляет письма только владельцам проекта Supabase.';return 'Не получилось выполнить действие. Проверьте данные и подключение.';}
  async function perform(action){if(busy)return;busy=true;submit.disabled=true;switchButton.disabled=true;resetButton.disabled=true;try{show('Подождите…');await action();}catch(error){show(friendly(error));}finally{busy=false;submit.disabled=false;switchButton.disabled=false;resetButton.disabled=false;}}
  switchButton.addEventListener('click',()=>setMode(mode==='signin'?'signup':'signin'));
  resetButton.addEventListener('click',()=>setMode('reset'));
  document.getElementById('account-google').addEventListener('click',()=>perform(()=>account.signInGoogle()));
  fetch(url+'/auth/v1/settings',{headers:{apikey:publicKey}}).then(response=>response.ok?response.json():null).then(settings=>{if(settings?.external?.google===true){document.getElementById('account-google').disabled=false;document.getElementById('account-google-note').hidden=true;}}).catch(()=>{});
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!email.value.trim()){show('Укажите почту.');email.focus();return;}
    if(!email.validity.valid){show('Проверьте адрес почты.');email.focus();return;}
    if(mode!=='reset'&&!password.value){show(mode==='signup'?'Придумайте пароль.':'Введите пароль.');password.focus();return;}
    if(mode==='signup'&&password.value.length<6){show('Пароль должен содержать не меньше 6 символов.');password.focus();return;}
    perform(async()=>{
      if(mode==='reset'){await account.resetPassword(email.value);show('Если аккаунт с этой почтой есть, письмо со ссылкой отправлено. Проверь почту и папку «Спам».');return;}
      if(mode==='signup'){const result=await account.signUp(email.value,password.value,document.getElementById('account-name')?.value||'');password.value='';if(result.session){location.reload();return;}show('Если почта ещё не зарегистрирована, проверьте письмо и подтвердите регистрацию. Если уже входили через Google, войдите через Google.');return;}
      await account.signIn(email.value,password.value);password.value='';location.reload();
    });
  });
  document.getElementById('account-recovery').addEventListener('submit',event=>{event.preventDefault();perform(async()=>{const field=document.getElementById('account-new-password');await account.updatePassword(field.value);field.value='';await account.signOut();recoveryMode=false;document.getElementById('account-recovery').hidden=true;document.getElementById('account-form').hidden=false;show('Пароль изменён. Теперь войдите.');});});
  document.getElementById('account-logout').addEventListener('click',()=>perform(async()=>{await account.signOut();location.reload();}));
  function within(promise,limit,stage){
    let timer;
    return Promise.race([promise,new Promise((_,reject)=>{
      timer=setTimeout(()=>reject(Object.assign(new Error('Startup timeout'),{stage})),limit);
    })]).finally(()=>clearTimeout(timer));
  }
  function preloadScripts(){
    const sources=[...document.querySelectorAll('script[data-account-src]')].map(placeholder=>placeholder.dataset.accountSrc);
    const preloads=sources.map(src=>{const link=document.createElement('link');link.rel='preload';link.as='script';link.href=src;document.head.append(link);return link;});
    return {sources,preloads};
  }
  async function loadScripts({sources,preloads}=preloadScripts()){
    try{
      for(const src of sources)await new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        const timer=setTimeout(()=>{script.remove();reject(Object.assign(new Error('Script timeout'),{stage:'scripts'}));},12000);
        script.src=src;script.onload=()=>{clearTimeout(timer);resolve();};
        script.onerror=()=>{clearTimeout(timer);reject(Object.assign(new Error('Script failed'),{stage:'scripts'}));};
        document.body.append(script);
      });
    }finally{preloads.forEach(link=>link.remove());}
  }
  function showBootFailure(stage){
    const headline=document.getElementById('account-loading-heading');
    const text=document.getElementById('account-loading-text');
    headline.textContent='Не удалось открыть Kokora';
    const detail=stage==='auth'?'Сайт не смог проверить вход.':stage==='scripts'?'Не загрузилась часть сайта.':'Сайт не смог загрузить прогресс.';
    text.textContent=detail+' Прогресс не сброшен. Попробуй ещё раз.';
    document.getElementById('account-loading-delay').hidden=false;
    document.body.classList.add('account-checking');
  }
  let activeBridge=null;
  function report(state){status.textContent=({offline:'Не удалось синхронизировать прогресс. Локальные изменения сохранены; проверь подключение и попробуй снова.',conflict:'Прогресс изменён на другом устройстве. Локальные данные сохранены; синхронизация остановлена.','local-conflict':'Прогресс изменён в другой вкладке. Последние действия сохранены в резервной копии на этом устройстве; синхронизация остановлена.'})[state]||'';const button=document.getElementById('account-recover-cloud');if(button)button.hidden=!['conflict','local-conflict'].includes(state);}
  document.getElementById('account-recover-cloud')?.addEventListener('click',async()=>{
    if(!activeBridge||!window.confirm('Взять прогресс из аккаунта? Несинхронизированный прогресс этого браузера будет сохранён здесь как резервная копия, но не добавится к облачному.'))return;
    const button=document.getElementById('account-recover-cloud');button.disabled=true;document.body.classList.add('account-recovering');status.textContent='Восстановление…';
    try{await activeBridge.recoverFromCloud();location.reload();}catch(error){status.textContent='Не удалось восстановить прогресс. Локальные данные не удалены. Проверь подключение и попробуй снова.';button.disabled=false;document.body.classList.remove('account-recovering');}
  });
  async function start(){
    let early;
    try{
      if(linkError){document.body.classList.remove('account-checking');return;}
      const {data,error}=await within(client.auth.getUser(),12000,'auth');
      if(recoveryMode)return;
      if(error||!data.user){document.body.classList.remove('account-checking');if(error&&error.name!=='AuthSessionMissingError')show('Не удалось проверить вход. Проверьте подключение.');return;}
      const id=data.user.id;
      loadedUserId=id;
      document.getElementById('account-identity').textContent=data.user.email||'Аккаунт';
      if(window.KokoraProfileUI)window.KokoraProfileUI.init(client,data.user);
      early=preloadScripts(); // Download code while verified account progress is loading.
      const cloud=window.KokoraCloudProgress.createCloudProgress(client);
      let starting=true, cachedStart=false;
      const remote={...cloud,read(...args){
        if(!starting)return cloud.read(...args);
        return within(cloud.read(...args),8500,'progress').catch(error=>{cachedStart=true;throw error;});
      }};
      const engine=window.KokoraSync.createSyncEngine({store:localStorage,remote,userId:id});
      const bridge=await window.KokoraAccountStorage.createAccountStorage(engine,{onStatus:report});
      starting=false;
      if(recoveryMode||authLocked)return;
      activeBridge=bridge;window.KokoraActiveStorage=bridge;window.KokoraAccountId=id;
      const legacy=bridge.get('legacy');if(legacy)document.documentElement.dataset.theme=JSON.parse(legacy).theme==='dark'?'dark':'light';
      await loadScripts(early);if(recoveryMode||authLocked)return;gate.hidden=true;document.body.classList.remove('account-locked');document.body.classList.remove('account-checking');document.getElementById('account-bar').hidden=false;bridge.retry();
      if(cachedStart)status.textContent='Открыта сохранённая копия прогресса. Обнови страницу, чтобы снова проверить синхронизацию.';
      window.addEventListener('online',()=>{if(!authLocked)bridge.retry();});
    }catch(error){if(!recoveryMode&&!authLocked)showBootFailure(error?.stage);}
    finally{early?.preloads.forEach(link=>link.remove());}
  }
  const loadingWatchdog=setTimeout(()=>{document.getElementById('account-loading-delay').hidden=false;},15000);
  document.getElementById('account-loading-retry').addEventListener('click',()=>location.reload());
  start().finally(()=>clearTimeout(loadingWatchdog));
})();
