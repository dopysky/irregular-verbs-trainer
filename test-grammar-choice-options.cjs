const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const core = require('./topics-core');
const window = {};
for (const file of [
  'grammar-cards', 'new-exercises', 'topics-data', 'like-would-like',
  'present-continuous-now', 'future-will-going-to', 'there-is-there-are',
  'prepositions-of-movement-new', 'lesson-context-extension', 'to-be',
  'real-life-practice-v1', 'practice-expansion'
]) vm.runInNewContext(fs.readFileSync(file + '.js', 'utf8'), {window});
const choices = window.TRAINING_TOPICS.flatMap(topic => topic.exercises)
  .filter(q => (q.available_modes || [q.mode]).includes('choice') && q.options?.length)
  .map(q => core.task(q, 'choice'));
assert(choices.length >= 319);
for (const q of choices) {
  assert.equal(q.options.filter(option => core.accepts(q, option)).length, 1, q.id);
  assert.equal(new Set(q.options.map(core.normalize)).size, q.options.length, q.id);
  const count = text => String(text).trim().split(/\s+/).length;
  const n = count(q.options.find(option => core.accepts(q, option))), delta = n >= 7 ? 2 : 1;
  if (n >= 3) assert(q.options.every(o=>count(o)>=Math.max(2,n-delta)&&count(o)<=n+delta),q.id+' has options of conspicuously different lengths');
}
for (const [id, expected] of [
  ['time-mix-10', ['by then', 'until then', 'after that']],
  ['practice-extra-01-time-14', ['since 1 March', 'on 1 March', 'until 1 March']],
  ['extra-context-comparison-02', ['the more difficult', 'the most difficult', 'the least difficult']],
  ['like-would-like-5', ['Would you like', 'Do you like', 'Would I like']],
  ['present-continuous-now-C01', ['am eating', 'is eating', 'are eating']],
  ['future-will-going-to-F24', ['am going to', 'is going to', 'am going']],
  ['there-is-there-are-C13', ['The dog', 'A dog']],
  ['practice-extra-01-move-13', ['down', 'up', 'back']]
]) {
  const q = choices.find(task => task.id === id);
  assert.deepEqual(Array.from(q.options), expected, id);
  for (const option of q.options.filter(option => !core.accepts(q, option))) {
    assert(core.choiceExplanation(q.source, option), id + ' feedback: ' + option);
  }
}
console.log(`${choices.length} grammar multiple-choice exercises have one accepted, distinct option.`);
