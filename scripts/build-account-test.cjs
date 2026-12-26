// Build an isolated local test page; the existing public page stays unchanged.
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const write=(name,data)=>fs.writeFileSync(path.join(root,name),data,'utf8');
function replaceOnce(source,from,to){if(!source.includes(from)||source.indexOf(from)!==source.lastIndexOf(from))throw Error('Unexpected source: '+from.slice(0,80));return source.replace(from,to);}
let app=read('app.js');
app=replaceOnce(app,"localStorage.getItem(KEY)||localStorage.getItem('irregular_trainer_v16')||localStorage.getItem('irregular_trainer_v15')","window.KokoraActiveStorage.get('legacy')");
app=replaceOnce(app,"localStorage.setItem(KEY+'_backup',raw)","void raw");
app=replaceOnce(app,"localStorage.setItem(KEY,JSON.stringify(state))","window.KokoraActiveStorage.set('legacy',JSON.stringify(state))");
app=replaceOnce(app,"if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}","/* No service worker in this isolated test. */");
write('app-account-test.js',app);
let topics=read('topics.js');
topics=replaceOnce(topics,'localStorage.getItem(KEY)',"window.KokoraActiveStorage.get('grammar')");
topics=replaceOnce(topics,'localStorage.setItem(KEY, JSON.stringify({...state,selectedTopic}))',"window.KokoraActiveStorage.set('grammar', JSON.stringify({...state,selectedTopic}))");
write('topics-account-test.js',topics);
const demoTopics=replaceOnce(topics,'  function route() {',`  function route() {
    const demoMode=new URLSearchParams(location.search).get('demo');
    if(demoMode==='heavy'||demoMode==='bag'){
      const t=findTopic('comparison');
      const id=demoMode==='heavy'?'comparison-context-28':'comparison-context-18::full';
      const q=views(t).find(item=>item.id===id);
      session={topic:t,queue:[q],index:0,correct:0,answered:false};
      return question();
    }`);
write('topics-demo.js',demoTopics);
let page=read('page-state.js');
page=replaceOnce(page,"const KEY='english-current-page-v1',owners", "const KEY='english-current-page-v1:'+encodeURIComponent(root.KokoraAccountId),owners");
write('page-state-account-test.js',page);
let html=read('index.html');
const introSrc=html.match(/<script src="(home-intro\.js\?[^"]+)"/)[1];
html=html.replace('<script src="'+introSrc+'"></script>','');
const spellSrc=html.match(/<script src="(spell-assist\.js\?[^"]+)"/)[1];
const keyboardSrc=html.match(/<script src="(keyboard\.js\?[^\"]+)"/)[1];
html=html.replace(/<script>try\{const raw=localStorage[\s\S]*?<\/script>/,'<script>document.documentElement.dataset.theme="light";</script>');
html=replaceOnce(html,'<body class="unified-site">','<body class="unified-site account-locked account-checking account-styles-pending">'+read('account-test-gate.html'));
html=html.replace('</head>','<link rel="stylesheet" href="account-test.css?v=6"></head>');
// Start paint from the small inline account gate; fetch the full styles
// concurrently without showing the login form or application unstyled.
html=html.replace(/<link rel="stylesheet" href="([^"]+)">/g,'<link rel="stylesheet" href="$1" media="print" data-account-start-style>');
html=html.replace('<link rel="stylesheet"',read('account-start-critical.html').trim()+'<link rel="stylesheet"');
html=html.replace('Прогресс сохраняется в этом браузере.','Прогресс сохраняется в аккаунте.');
html=html.replace(/<script src="([^"?]+)(?:\?[^"]*)?"><\/script>/g,(_,src)=>'<script type="text/plain" data-account-src="'+({'app.js':'app-account-test.js','topics.js':'topics-account-test.js','page-state.js':'page-state-account-test.js'}[src]||src)+'"></script>');
for(const [src,v] of [['mixed-voice-engine.js','4'],['mixed-voice-training.js','11']])html=html.replace('data-account-src="'+src+'"','data-account-src="'+src+'?v='+v+'"');
html=html.replace('data-account-src="spell-assist.js"','data-account-src="'+spellSrc+'"');
html=html.replace('data-account-src="keyboard.js"','data-account-src="'+keyboardSrc+'"');
html=html.replace('data-account-src="to-be.js"','data-account-src="to-be.js?v=4"');
html=html.replace('data-account-src="real-life-practice-v1.js"','data-account-src="real-life-practice-v1.js?v=5"');
html=html.replace('data-account-src="practice-expansion.js"','data-account-src="practice-expansion.js?v=5"');
html=html.replace('data-account-src="app-account-test.js"','data-account-src="app-account-test.js?v=54.75-actions1"');
html=html.replace('data-account-src="topics-account-test.js"','data-account-src="topics-account-test.js?v=54.56"');
html=html.replace('data-account-src="like-would-like.js"','data-account-src="like-would-like.js?v=4"');
html=html.replace('data-account-src="present-continuous-now.js"','data-account-src="present-continuous-now.js?v=14"');
for(const [src,version] of [['lesson-context-extension.js','15'],['grammar-cards.js','54.22'],['new-exercises.js','54.19'],['verb-vocabulary.js','54.19'],['vocabulary-categories.js','11'],['dictionary-groups.js','5'],['topics-core.js','54.3'],['topics-data.js','54.16'],['review-schedule.js','54.21'],['future-will-going-to.js','5'],['there-is-there-are.js','6'],['prepositions-of-movement-new.js','14']])html=html.replace('data-account-src="'+src+'"','data-account-src="'+src+'?v='+version+'"');
html=html.replace('data-account-src="rule-media.js"','data-account-src="rule-media.js?v=4"');
html=html.replace('data-account-src="card-speech.js"','data-account-src="card-speech.js?v=54.18"');
html=html.replace('data-account-src="training-sound.js"','data-account-src="training-sound.js?v=54.18"');
html=html.replace('data-account-src="airport-vocabulary.js"','data-account-src="airport-vocabulary.js?v=1"');
html=html.replace('data-account-src="action-vocabulary-art.js"','data-account-src="action-vocabulary-art.js?v=1"');
html=html.replace('data-account-src="vocabulary-data.js"','data-account-src="vocabulary-data.js?v=54.30"');
for(const [src,version] of [['vocabulary-search-extra.js', '1'], ['vocabulary-frequency.js', '1'], ['vocabulary-ru-predictions.js', '1'], ['vocabulary-russian-predict.js', '3'], ['vocabulary-sense-groups.js', '1'], ['vocabulary-edited-senses.js', '2'], ['lesson-word-links.js', '10'], ['vocabulary-quick.js', '26'], ['vocabulary-import.js', '54.17.5'], ['training-ui.js', '54.16.6']])html=html.replace('data-account-src="'+src+'"','data-account-src="'+src+'?v='+version+'"');
html=html.replace('<div id="account-bar"', '<script src="'+introSrc+'"></script><div id="account-bar"');
// The lightweight intro stylesheet is required before displaying the overlay.
html=html.replace(/(<link rel="stylesheet" href="home-intro\.css\?[^"]+") media="print" data-account-start-style>/,'$1>');
html=html.replace('</body>','<script src="assets/vendor/supabase-2.119.0.js"></script><script src="account-session.js?v=2"></script><script src="account-profile.js"></script><script src="account-profile-ui.js?v=3"></script><script src="cloud-progress.js"></script><script src="sync-engine.js"></script><script src="account-storage.js?v=2"></script><script src="account-test.js?v=8"></script></body>');
write('account-test.html',html);
const demoStorage=replaceOnce(read('account-storage.js'),"catch(error){if(error?.code==='CONFLICT')","catch(error){console.warn('Test fixture conflict:',error.message);if(error?.code==='CONFLICT')");
write('account-storage-demo.js',demoStorage);
write('account-demo.html',html.replace('assets/vendor/supabase-2.119.0.js','scripts/fake-account-sdk.js').replace('account-storage.js?v=2','account-storage-demo.js').replace('topics-account-test.js','topics-demo.js').replace('Тестовая версия</p>','Имитация входа — данные тестовые</p>'));
console.log('Built isolated account test page.');
