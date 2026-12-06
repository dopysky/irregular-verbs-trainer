const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=name=>fs.readFileSync(name+'.js','utf8');
const importer=require('./vocabulary-import');
const state={customFolders:{my:{name:'Мои слова',words:[]}},myWordsFolder:'my'};
const folders=state.customFolders;
const one={dataset:{},addEventListener(){},setAttribute(){},appendChild(){}};
const window={VocabularyImport:importer,KokoraVocabBridge:{verbs:()=>[],folders:()=>folders,destinations:()=>Object.entries(folders),root:()=>'my'}};
const box=vm.createContext({window,document:{createElement:()=>({...one}),body:one,getElementById:()=>null}});
for(const n of ['grammar-cards','new-exercises','topics-data','like-would-like','present-continuous-now','future-will-going-to','there-is-there-are','prepositions-of-movement-new','vocabulary-data','vocabulary-search-extra','lesson-context-extension','lesson-word-links'])
 vm.runInContext(read(n),box);
vm.runInContext(read('vocabulary-quick').replace('  bindInlineSearch();','  window.testRuleWords={ruleMembership,search,categoryGuide,recommend};'),box);
const {topics,entries}=window.KokoraLessonWordLinks,members=window.testRuleWords.ruleMembership;
assert.equal(Object.keys(topics).length,8);
for(const [topic,rows] of Object.entries(topics)){
 const t=window.TRAINING_TOPICS.find(t=>t.id===topic);
 const forms=new Map(rows);
 for(const c of t.cards)for(const s of [...(c.sections||[]),...(c.extraSections||[]),...(c.optionalSections||[])])
  for(const label of s.fixedExpressions||[])assert(forms.has(label),topic+': '+label);
}
const byWord=word=>entries.find(w=>w.word===word);
const room=entries.find(w=>w.word==='room');
assert(topics['there-is-there-are'].some(([surface])=>surface==='room for'));
assert(!topics['there-is-there-are'].some(([surface])=>surface==='room'));
importer.apply(state,[],window.KOKORA_MOVEMENT_PHRASES);
assert.deepEqual([...members(byWord('walk someone through a process')).same],['Выражения движения']);
for(const row of window.KOKORA_MOVEMENT_PHRASES)assert(byWord(row.english),row.english);
folders.my.words.push({word:'IN NO TIME',translation:'в два счета',personalVocab:true});
assert.deepEqual([...members(byWord('in no time')).same],['Личный словарь']);
folders.house={name:'Дом',words:[{word:'room',translation:'комната'}]};
assert.equal(members(room).same.length,0);
assert.deepEqual([...members(room).different],['Дом']);
folders.other={name:'Из уроков',words:[{word:'room',translation:'комната; свободное место'}]};
assert.deepEqual([...members(room).same],['Из уроков']);
const search=window.testRuleWords.search('at short notice')[0];
assert(search?.exact&&search.origins.includes('Предлоги времени'));
for(const name of ['index.html','account.html','sw.js'])
 assert(fs.readFileSync(name,'utf8').includes('lesson-word-links.js?v=7'),name);
console.log('Eight rule banks, all fixed-expression labels, search origins and course/personal vocabulary membership checked.');
for(const [query,word] of [['until the end comes out','until the end comes out'],['until you can see it','until you can see it'],['until then','until then'],['until you get here','until you get here'],['comes out','come out']]){
 const results=window.testRuleWords.search(query);
 assert(results.some(result=>result.word===word&&result.exact&&result.origins.includes('Предлоги времени')),query);
}
folders.my.words.push({word:'comes out',translation:'показаться',personalVocab:true});
assert.deepEqual([...members(byWord('come out')).same],['Личный словарь']);
const guide=window.testRuleWords.categoryGuide;
const connect=byWord('after all');
assert(connect&&!connect.topicIds.length);
assert(entries.every(w=>w.categoryGroups?.length),'each featured sense has an editorial category suggestion');
const opts=[['time',{name:'Время и частота'}],['link',{name:'Служебные слова и связки'}],['phrase',{name:'Готовые фразы'}]];
assert.equal(guide(connect,[]).fallback,'Связки в речи');
assert.deepEqual([...guide(connect,opts).matches].map(x=>x.id),['link','phrase']);
assert.deepEqual([...guide(connect,[...opts,['own',{name:'Связки в речи'}]]).matches].map(x=>x.id),['own','phrase']);
assert.deepEqual([...guide(byWord('before long'),opts).matches].map(x=>x.id),['time']);
assert.equal(window.testRuleWords.search('after all')[0].word,'after all');
assert.equal(window.testRuleWords.search('before long')[0].word,'before long');
assert(!topics['prepositions-time'].some(([surface])=>['after all','before long'].includes(surface)));
const time=window.TRAINING_TOPICS.find(t=>t.id==='prepositions-time');
const training=time.exercises.find(q=>q.material.includes('after all'));
assert(training&&training.answers.includes('during'));
assert(training.translation.includes('всё-таки'));
assert(training.word_hints.some(([ru,en])=>ru==='всё-таки'&&en==='after all'));
const dueLink=new Map(topics['prepositions-time']).get('is due');
assert.equal(entries[dueLink].word,'be due');
assert.match(entries[dueLink].translation,/ожидаться по расписанию/);
assert(new Map(topics['prepositions-time']).has('was born'));
const semOpts=[['time',{name:'Время и частота'}],['transport',{name:'Движение и транспорт'}],['tech',{name:'Техника и технологии'}],['work',{name:'Работа и профессии'}],['food',{name:'Еда и готовка'}]];
for(const [word,suggestion] of [['bike lane','transport'],['van','transport'],['board the plane','transport'],['interview','work'],['paperwork','work'],['kettle','food'],['charged','tech'],['tab','tech'],['upload','tech'],['public holiday','time'],['be due','time']]){
 assert.deepEqual([...guide(byWord(word),semOpts).matches].map(x=>x.id),[suggestion],word);
}
assert(byWord('bike lane').topicIds.includes('prepositions-time'),'origin remains visible');
assert.deepEqual([...window.testRuleWords.recommend({word:'unmatched',translation:'нейтральное слово',block:'Предлоги времени'},null,[['lesson',{name:'Предлоги времени'}]])],[]);
