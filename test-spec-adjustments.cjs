// Проверка интерфейса и ресурсов сайта
const assert=require('node:assert/strict'),fs=require('node:fs');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const topics=read('topics.js'),keys=read('keyboard.js'),css=read('keyboard.css'),sound=read('training-sound.js'),html=read('index.html'),sw=read('sw.js');
assert(!topics.includes('<ul class="rule-examples">'));
assert(topics.includes('card.note')&&topics.includes('figure.captions'));
assert(!keys.includes('Системная клавиатура'));
assert(keys.includes('KOKORA')&&keys.includes('⌫')&&keys.includes('↵'));
assert(css.includes('user-select:none')&&css.includes('-webkit-user-select:none'));
assert(sound.includes('assets/sounds/incorrect-270300.mp3'));
const favicons=[...html.matchAll(/<link rel="icon"[^>]+href="([^"]+)"/g)].map(match=>match[1]);
const touch=html.match(/<link rel="apple-touch-icon"[^>]+href="([^"]+)"/)[1];
const installed=JSON.parse(read('manifest.webmanifest')).icons.map(icon=>icon.src);
assert.deepEqual(favicons,['favicon-kokora-rounded-16.png','favicon-kokora-rounded-32.png','favicon-kokora-rounded.svg']);
for(const icon of [...favicons,touch,...installed]){
  assert(fs.existsSync(__dirname+'/'+icon));
  assert(sw.includes("'./"+icon+"'"));
}
const account=read('account.html');
for(const icon of [...favicons,touch])assert(account.includes('href="'+icon+'"'));
assert(fs.existsSync(__dirname+'/assets/sounds/incorrect-270300.mp3'));
console.log('Rule examples, keyboard and assets match specification');
