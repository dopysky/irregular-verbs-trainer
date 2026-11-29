const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const window={TRAINING_TOPICS:[]};
for(const file of ['present-continuous-now.js','like-would-like.js'])vm.runInNewContext(fs.readFileSync(__dirname+'/'+file,'utf8'),{window});
for(const topic of window.TRAINING_TOPICS)for(const q of topic.exercises)if(q.translation)assert.doesNotMatch(q.translation,/_{2,}/,q.id+' has a blank in its translation');
const get=id=>window.TRAINING_TOPICS.flatMap(t=>t.exercises).find(q=>q.id===id).translation;
assert.match(get('present-continuous-now-C01'),/обедаю/);assert.match(get('present-continuous-now-C03'),/не смотрит/);assert.match(get('present-continuous-now-C07'),/не работал/);assert.match(get('present-continuous-now-F14'),/снег/);assert.match(get('like-would-like-14'),/не хотел/);
console.log('Translations are complete and preserve negation and meaning.');
