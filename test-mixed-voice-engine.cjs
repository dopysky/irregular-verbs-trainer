const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { recognizes, resample } = require('./mixed-voice-engine.js');

assert(recognizes("Yes, I've been thinking", ["I've been", "no"]));
assert(!recognizes("beating around", "eat"));
assert(recognizes("The day before yesterday", ["the day before yesterday"]));
assert(!recognizes("before", "the day before"));
const take16k = { context: { sampleRate: 48000 } };
assert.deepEqual([...resample(new Float32Array([1, 2]), take16k)], []);
assert.deepEqual([...resample(new Float32Array([3, 10, 20, 30]), take16k)], [2, 20]);

const source = fs.readFileSync(__dirname + '/mixed-voice-engine.js', 'utf8');
const listeners = {}, recognizers = [];
let requested = 0, downloads = [], cacheHits = 0, serialized, network;
const mc = { getTracks() { return [this.track]; }, getAudioTracks() { return [this.track]; } };
const microphone = () => ({ ...mc, track: { stopped: false, stop() { this.stopped = true; }, addEventListener() {} } });
let stream = microphone();
const browser = {
  window: {
    isSecureContext: true, Worker: function() {}, WebAssembly,
    caches: { async open(name) { assert.equal(name, 'kokora-voice-model-v1'); return {
      async match() { cacheHits++; return serialized; },
      async put(url, response) { assert(url.endsWith('.tar.gz')); serialized = response; },
    }; } },
    Vosk: { Model: class {
      constructor() {
        this.KaldiRecognizer = class {
          constructor() { recognizers.push(this); this.callbacks = {}; }
          on(name, callback) { this.callbacks[name] = callback; }
          remove() { this.removed = true; }
        };
      }
      on(name, cb) { if (name === 'load') queueMicrotask(() => cb({ result: true })); }
      terminate() {}
    } },
    AudioContext: class {
      constructor() { this.audioWorklet = { addModule: async () => {} }; }
      async resume() {}
      async close() {}
      createMediaStreamSource() { return { connect() {}, disconnect() {} }; }
      createGain() { return { gain: {}, connect() {}, disconnect() {} }; }
    },
    addEventListener(type, cb) { listeners[type] = cb; },
  },
  document: {
    currentScript: { src: 'https://kokora.test/mixed-voice-engine.js?v=1' },
    hidden: false,
    addEventListener(type, cb) { listeners[type] = cb; },
  },
  navigator: { mediaDevices: {
    getUserMedia() { requested++; return network || Promise.resolve(stream); },
  } },
  AudioWorkletNode: class { constructor() { this.port = {}; } connect() {} disconnect() {} },
  performance, AbortController, setTimeout, clearTimeout, setInterval, clearInterval,
  URL: { createObjectURL() { return 'blob:verified-model'; }, revokeObjectURL() {} },
  async fetch(url, opts) {
    downloads.push(url);
    assert(opts.integrity.startsWith('sha384-'));
    const res = { ok: true, async blob() { return { size: 41184862 }; }, clone() { return this; } };
    return res;
  },
};

(async () => {
  vm.runInNewContext(source, browser);
  const api = browser.window.KokoraMixedVoice;
  assert(api.supported());
  assert.equal(await api.isSaved(), false);
  assert.equal(cacheHits, 1);
  assert.equal(downloads.length, 0, 'must not fetch until prepare');
  await assert.rejects(api.prepare({cachedOnly:true}), error=>error.code==='not-cached');
  assert.equal(downloads.length,0,'cache-only warmup cannot start a download');
  const status = [];
  const first = api.prepare({ onStatus: s => status.push(s) });
  const second = api.prepare({});
  assert.equal(first, second, 'concurrent callers must share preparation');
  assert.equal(await first, true);
  assert.equal(downloads.length, 1);
  assert.equal(await api.isSaved(), true);
  assert.deepEqual(status, ['loading', 'initializing', 'ready']);
  assert.equal(requested, 0, 'must not ask for microphone until start');

  const states = [], errors = [], results = [];
  const cb = { onState: s => states.push(s), onError: e => errors.push(e),
    onResult: (text, match) => results.push([text, match, stream.track.stopped]) };
  assert(await api.start('apple', cb));
  const firstRecognition = recognizers[0];
  assert.deepEqual(states, ['starting', 'listening']);
  firstRecognition.callbacks.result({ result: { text: 'pineapple' } });
  assert.equal(stream.track.stopped, false);
  assert.equal(firstRecognition.removed, undefined);
  firstRecognition.callbacks.result({ result: { text: 'an apple' } });
  assert(stream.track.stopped, 'capture has stopped before matching callback');
  assert(firstRecognition.removed);
  assert.deepEqual(results, [['pineapple', false, false], ['an apple', true, true]]);
  assert.deepEqual(states, ['starting', 'listening', 'idle']);
  assert.deepEqual(errors, []);

  stream = microphone();
  let grant;
  network = new Promise(resolve => { grant = resolve; });
  const waiting = api.start('apple', cb);
  api.stop();
  api.stop();
  assert.equal(await waiting, false, 'pending permission can be cancelled promptly');
  grant(stream);
  await Promise.resolve();
  assert(stream.track.stopped, 'late permission cannot start a stale microphone');
  assert.equal(recognizers.length, 1);

  stream = microphone();
  network = null;
  assert(await api.start('night', cb));
  browser.document.hidden = true;
  listeners.visibilitychange();
  assert(stream.track.stopped, 'switching tabs must shut off the microphone');
  assert.equal(states.at(-1), 'idle');
  console.log('Mixed Vosk engine: explicit lazy loading, correct boundaries, streams stop on match, cancellation and visibility.');
})().catch(error => { console.error(error); process.exitCode = 1; });
