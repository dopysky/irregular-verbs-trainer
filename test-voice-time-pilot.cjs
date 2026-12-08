const assert=require('node:assert/strict');
const fs=require('node:fs');
const {pilotWords,hintMask,recognizes}=require('./voice-time-pilot');
assert.equal(hintMask('night',0),'');
assert.equal(hintMask('night',1),'n · · · ·');
assert.equal(hintMask('night',999),'n i g h ·');
assert.equal(recognizes('nightly','night'),false);
assert.equal(recognizes('i said night','night'),true);
const page=fs.readFileSync('voice-time-pilot.html','utf8');
assert.match(page,/id="dont-know"[^>]*>Не знаю/);
assert.match(page,/id="hint"[^>]*>Подсказка/);
assert.doesNotMatch(page,/Другое слово|Показать слово/);
assert.ok(!fs.readFileSync('app.js','utf8').includes('train-folder-voice'),'old pilot remains directly reachable but not a parallel dictionary mode');
const window={};
for(const file of ['vocabulary-data.js','vocabulary-categories.js'])require('node:vm').runInNewContext(fs.readFileSync(file,'utf8'),{window});
for(const [ru,en] of pilotWords){
 const row=window.VOCABULARY_READY.find(x=>x.english===en&&x.russian===ru);
 assert.ok(row,`${en} / ${ru} in the dictionary`);
 assert.match(fs.readFileSync('vocabulary-categories.js','utf8'),new RegExp(`vocabulary_${row.id}": "Время и частота`));
}
console.log('Voice time pilot uses real catalogue words and safe letter hints.');
assert.match(fs.readFileSync('sw.js','utf8'),/startsWith\('english-practice-'\)/,'site cache upgrades must preserve saved voice models');
