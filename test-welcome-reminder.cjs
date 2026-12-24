'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/home-intro.js','utf8');
const choiceKey='kokora.welcome-choice.v1',reminderKey='kokora.welcome-reminder.v1',threeDays=3*24*60*60*1000;
const initial=Date.UTC(2026,11,25,12);
function boot(local=new Map(),{now=initial,route='',search='',hash='',installed=false,hidden=false,blocked=false,redirect=false,userAgent='Android',referrer=''}={}){
 function node(){const listeners=new Map();return {open:false,hidden:false,textContent:'',addEventListener(n,f,o){if(!listeners.has(n))listeners.set(n,[]);listeners.get(n).push([f,o]);},removeEventListener(n,f){listeners.set(n,(listeners.get(n)||[]).filter(([cb])=>cb!==f));},fire(n,e={}){for(const [f,o] of [...(listeners.get(n)||[])]){if(o?.once)this.removeEventListener(n,f);f(e)}},showModal(){this.open=true},close(){this.open=false;this.fire('close')},querySelector(){return link;}};}
 const link=node(),welcome=node(),heading=node(),copy=node(),guest=node(),settings=node(),settingsButton=node(),install=node(),installInfo=node();
 const ids={'kokora-welcome':welcome,'kokora-welcome-title':heading,'kokora-welcome-copy':copy,'kokora-welcome-guest':guest,'kokora-settings':settings,'kokora-settings-open':settingsButton,'kokora-install-action':install,'kokora-install-info':installInfo};
 const document=Object.assign(node(),{readyState:'complete',referrer,hidden,documentElement:{dataset:redirect?{kokoraAccountRedirect:'1'}:{}},getElementById:id=>ids[id]||null});
 const window=Object.assign(node(),{navigator:{standalone:installed,userAgent,platform:''}});
 const storage={getItem:k=>{if(blocked)throw Error('disabled');return local.get(k)||null},setItem:(k,v)=>{if(blocked)throw Error('disabled');local.set(k,v)}};
 const context={document,window,location:{pathname:'/irregular-verbs-trainer/'+route,search,hash},URLSearchParams,URL,localStorage:storage,sessionStorage:storage,matchMedia:q=>({matches:q.includes('display-mode: standalone')?installed:q.includes('reduced-motion')}),Date:{now:()=>now}};
 vm.runInNewContext(src,context);return {welcome,heading,copy,guest,settings,settingsButton,install,installInfo,window,link};
}
const local=new Map();let app=boot(local);assert(app.welcome.open,'first guest visit gets welcome');app.welcome.close();
assert.equal(local.get(choiceKey),'1');assert.equal(local.get(reminderKey),String(initial),'guest choice gets an actual timestamp');
assert.equal(boot(local,{now:initial+threeDays-1}).welcome.open,false,'not before 72 hours');
app=boot(local,{now:initial+threeDays});assert(app.welcome.open,'one gentle follow-up at 72 hours');assert.match(app.heading.textContent,/прогресс/i);assert.match(app.guest.textContent,/Продолжить/);assert.equal(local.get(reminderKey),'done','mark reminder at display to survive reload');
assert.equal(boot(local,{now:initial+threeDays+1}).welcome.open,false,'never show the follow-up again, even if tab closed while open');
assert.equal(boot(local,{now:initial+20*threeDays}).welcome.open,false);
const legacy=new Map([[choiceKey,'1']]);assert.equal(boot(legacy).welcome.open,false,'migrate old saved choice without surprise');assert.equal(legacy.get(reminderKey),String(initial));assert(boot(legacy,{now:initial+threeDays}).welcome.open);
const guest=new Map();assert.equal(boot(guest,{search:'?guest=1'}).welcome.open,false,'explicit skip bypasses first dialog');assert.equal(guest.get(reminderKey),String(initial),'direct account skip is remembered');
assert.equal(boot(guest,{now:initial+threeDays,search:'?guest=1'}).welcome.open,false,'explicit guest URL does not nag');assert(boot(guest,{now:initial+threeDays}).welcome.open);
for(const options of [{installed:true},{route:'account.html'},{hash:'#dictionary'},{hidden:true},{redirect:true},{blocked:true}]){const remembered=new Map([[choiceKey,'1'],[reminderKey,String(initial)]]);assert(!boot(remembered,{now:initial+threeDays,...options}).welcome.open,'must not interrupt '+JSON.stringify(options));assert.equal(remembered.get(reminderKey),String(initial));}
const firstStandalone=new Map();assert(boot(firstStandalone,{installed:true}).welcome.open,'first installed visit still allows optional sign in');
app=boot(new Map(),{userAgent:'Mozilla/5.0 (Android 13)'});app.welcome.close();app.settingsButton.fire('click');assert(app.settings.open,'settings always opens');app.install.fire('click');assert(!app.installInfo.hidden);assert.match(app.installInfo.textContent,/Android/);assert.match(app.installInfo.textContent,/главный экран/);
app=boot(local,{userAgent:'Mozilla/5.0 (iPhone)'});app.settingsButton.fire('click');app.install.fire('click');assert.match(app.installInfo.textContent,/Safari/);assert.match(app.installInfo.textContent,/Домой/);
app=boot(local,{installed:true});app.settingsButton.fire('click');app.install.fire('click');assert.match(app.installInfo.textContent,/уже.*приложение/i);
for(const page of ['index.html','account.html']){const html=fs.readFileSync(page,'utf8');assert.match(html,/id="kokora-settings-open"[^>]+aria-label="Настройки"/);assert.match(html,/id="kokora-install-action"[^>]*>Установить приложение</);}
assert.match(fs.readFileSync('index.html','utf8'),/<img[^>]+src="icon-chick-cream-180.png"[^>]*>/,'welcome uses exactly the installed application artwork');
assert.match(fs.readFileSync('home-intro.css','utf8'),/\.kokora-welcome h1::before\{content:none!important;display:none!important\}/,'the legacy V pseudo-element is suppressed');
const rule=fs.readFileSync('lesson-context-extension.js','utf8');assert(rule.includes('Here (здесь), there (там), upstairs (наверху) и outside (на улице, снаружи) уже обозначают место. Когда эти слова отвечают на вопрос „где?“, предлог перед ними не нужен.'));assert(rule.includes("examples:[['The bag is on the chair.','Сумка на стуле.'],['The bag is here.','Сумка здесь.']]"));
const grammarWindow={};for(const name of ['vocabulary-data','grammar-cards','new-exercises','topics-data','lesson-context-extension'])vm.runInNewContext(fs.readFileSync(name+'.js','utf8'),{window:grammarWindow});
const mini=grammarWindow.TRAINING_TOPICS.find(t=>t.id==='prepositions-place').intro.find(x=>x.title==='Когда предлог не нужен');
assert.equal(mini.text,'Here (здесь), there (там), upstairs (наверху) и outside (на улице, снаружи) уже обозначают место. Когда эти слова отвечают на вопрос „где?“, предлог перед ними не нужен.');
assert.deepEqual(JSON.parse(JSON.stringify(mini.examples)),[['The bag is on the chair.','Сумка на стуле.'],['The bag is here.','Сумка здесь.']]);
const quantityWindow={TRAINING_TOPICS:[]};vm.runInNewContext(fs.readFileSync('at-the-cafe.js','utf8'),{window:quantityWindow});
const some=quantityWindow.TRAINING_TOPICS[0].cards.find(c=>c.id==='QTY-R04').sections.find(x=>x.title==='Some — есть некоторое количество');
assert.equal(some.text,'В утвердительных предложениях some означает „несколько“ или „немного“, когда точное количество не указано.');
assert.deepEqual(JSON.parse(JSON.stringify(some.examples)),[['I have some books.','У меня есть несколько книг.'],['We need some water.','Нам нужно немного воды.']]);
console.log('PASS welcome first choice & 72h one-time reminder; legacy & direct guest; standalone/account/deep links; install settings; icon & wording');
