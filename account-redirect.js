(function(){
  'use strict';
  if(!location.pathname.endsWith('/')&&!location.pathname.endsWith('/index.html'))return;
  if(new URLSearchParams(location.search).has('guest'))return;
  try{
    const session=JSON.parse(localStorage.getItem('sb-eyjygwzioumfpfpkuvav-auth-token')||'null');
    if(session?.access_token&&session?.refresh_token){
      const params=new URLSearchParams(location.search);
      const native=params.get('keyboard')==='native'?'?keyboard=native':'';
      window.kokoraAccountRedirecting=true;
      location.replace('./account.html'+native+location.hash);
    }
  }catch{}
})();
