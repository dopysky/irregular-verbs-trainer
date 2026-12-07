const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const vm=require('node:vm');
const path=require('node:path');
const local=path.resolve(__dirname,'..');
(async()=>{
 const window={matchMedia:()=>({matches:false})};
 const document={baseURI:'https://demo.invalid/',addEventListener(){}};
 window.document=document;
 const ctx=vm.createContext({window,document,URL,URLSearchParams,location:{search:''},fetch:url=>Promise.resolve({ok:true,text:()=>fs.readFile(path.join(local,url.pathname),'utf8')})});
 for(const name of ['vocabulary-ru-predictions.js','spell-assist.js'])vm.runInContext(await fs.readFile(path.join(local,name),'utf8'),ctx);
 vm.runInContext(await fs.readFile(path.join(local,'keyboard.js'),'utf8'),ctx);
 await Promise.all(['en','ru'].map(lang=>window.KokoraSpellcheck.load(lang)));
 const variants={en:['enviroment','defintion','moeny','freind','comptuer','elehpant','fower','clohtes','fro','oragne','river','from','didnt'],ru:['мшаина','кнгиа','компьтер','яблко','ананса','картинка','кошака','првиет']};
 console.log('fower candidates:',window.KokoraSpellcheck.options('en','fower'));
 for(const [lang, words] of Object.entries(variants))console.log(lang,words.map(word=>word+'→'+(window.EnglishKeyboard.autocorrect(word,word.length,word.length,' ',lang)?.result.value.trim()||'—')).join(' '));
 for(const [word,result,lang] of [['teh','the','en'],['didnt',"didn't",'en'],['яблко','яблоко','ru'],['enviroment','environment','en'],['comptuer','computer','en'],['moeny','money','en'],['oragne','orange','en'],['мшаина','машина','ru'],['ананса','ананас','ru'],['првиет','привет','ru']]){
  assert.equal(window.EnglishKeyboard.autocorrect(word,word.length,word.length,' ',lang)?.result.value,result+' ');
 }
 for(const [word,lang] of [['form','en'],['from','en'],['cats','en'],['was','en'],['I has','en'],['картинка','ru'],['рабочие','ru']]){
  assert.equal(window.EnglishKeyboard.autocorrect(word,word.length,word.length,' ',lang),null);
 }
 assert(window.KokoraSpellcheck.completions('en','hel').includes('hello'));
 assert(window.KokoraSpellcheck.completions('ru','прив').includes('привет'));
 assert.equal(window.KokoraSpellcheck.completions('ru','hel').length,0);
 assert.equal(window.KokoraSpellcheck.completions('en','').length,0);
 for(const [lang,pair] of Object.entries({
  en:{recived:'received',pakage:'package',defintion:'definition',informatoin:'information',docter:'doctor',exampel:'example'},
  ru:{практка:'практика'}
 }))for(const [typo,expected] of Object.entries(pair)){
  assert.equal(window.EnglishKeyboard.autocorrect(typo,typo.length,typo.length,' ',lang)?.replacement,expected,typo);
 }
 for(const [lang,word] of [['en','form'],['en','Canada'],['en','desert'],['en','dessert'],['ru','компания'],['ru','кампания']])assert(window.KokoraSpellcheck.isKnown(lang,word));
 assert(window.KokoraSpellcheck.completions('en','therm').includes('thermos'));
 assert.equal(window.KokoraSpellcheck.options('en','higer')[0],'higher');
 assert(window.KokoraSpellcheck.options('ru','крокодл').includes('крокодил'));
 assert(window.KokoraSpellcheck.options('ru','светофорр').includes('светофор'));
 assert(window.KokoraSpellcheck.options('en','fower').includes('flower'));
 assert.equal(window.EnglishKeyboard.autocorrect('fower',5,5,' ','en'),null);
 console.log('Bundled dictionaries: general EN/RU typos, valid words, grammar isolation pass.');
})().catch(err=>{console.error(err);process.exitCode=1;});
