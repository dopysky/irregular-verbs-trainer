(() => {
  'use strict';
  // This same script is loaded into the audio worklet so the graph can capture
  // real microphone PCM without ever monitoring it back through the speaker.
  if (typeof AudioWorkletProcessor !== 'undefined') {
    class KokoraCapture extends AudioWorkletProcessor {
      constructor() {
        super();
        this.buffer = new Float32Array(2048);
        this.count = 0;
      }
      process(inputs) {
        const channel = inputs[0]?.[0];
        if (!channel) return true;
        for (let i = 0; i < channel.length;) {
          const size = Math.min(channel.length - i, this.buffer.length - this.count);
          this.buffer.set(channel.subarray(i, i + size), this.count);
          this.count += size;
          i += size;
          if (this.count === this.buffer.length) {
            this.port.postMessage(this.buffer, [this.buffer.buffer]);
            this.buffer = new Float32Array(2048);
            this.count = 0;
          }
        }
        return true;
      }
    }
    registerProcessor('kokora-local-voice-capture', KokoraCapture);
    return;
  }

  function tokens(text) {
    return String(text ?? '').toLowerCase().replace(/[’‘]/g, "'").match(/[a-z]+(?:'[a-z]+)*/g) || [];
  }

  function recognizes(text, expected) {
    const seen = tokens(text);
    return (Array.isArray(expected) ? expected : [expected]).some(answer => {
      const phrase = tokens(answer);
      return phrase.length > 0 && seen.some((_, i) => phrase.every((word, j) => seen[i+j] === word));
    });
  }

  function resample(chunk, take) {
    const ratio = take.context.sampleRate / 16000;
    if (ratio === 1) return chunk;
    // Keep averaging across blocks to avoid losing audio at noninteger rates.
    let remaining = take.remaining ?? ratio;
    let sum = take.sum || 0;
    const out = new Float32Array(Math.ceil((chunk.length + ratio) / ratio));
    let length = 0;
    for (const sample of chunk) {
      let weight = 1;
      while (weight > 1e-8) {
        const part = Math.min(weight, remaining);
        sum += sample * part;
        weight -= part;
        remaining -= part;
        if (remaining <= 1e-8) {
          out[length++] = sum / ratio;
          sum = 0;
          remaining = ratio;
        }
      }
    }
    take.remaining = remaining;
    take.sum = sum;
    return out.subarray(0, length);
  }

  function speechBoundary(samples, state) {
    if (!samples.length) return { heard: false, flush: false };
    let energy = 0;
    for (let i=0;i<samples.length;i++) energy += samples[i]*samples[i];
    const heard = energy/samples.length >= 0.0001;
    if (heard) {
      state.voiced = (state.voiced || 0) + samples.length;
      state.quiet = 0;
    } else {
      state.quiet = (state.quiet || 0) + samples.length;
    }
    const flush = state.voiced >= 1200 && state.quiet >= 11000;
    if (flush || state.quiet >= 11000) state.voiced = 0;
    return { heard, flush };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { recognizes, resample, speechBoundary };
    return;
  }

  const here = document.currentScript?.src;
  const engine = 'https://cdn.jsdelivr.net/npm/vosk-browser@0.0.8/dist/vosk.js';
  const engineHash = 'sha384-nqyY8clHf93uBYFkgkACShMTuvE3U57yXSJaf0Ws+XgzcoUe6OB/1BiOfHqKOWeg';
  const archive = 'https://ccoreilly.github.io/vosk-browser/models/vosk-model-small-en-us-0.15.tar.gz';
  const archiveHash = 'sha384-eq22GjcvmxRBpqH/h4DNPIG+8QhLmcxbrpYcPpRLMTgr18q5NAErUYZR5HxRFSnP';
  const archiveSize = 41184862;
  const cacheName = 'kokora-voice-model-v1';
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  let model = null, loading = null, active = null;

  function supported() {
    return Boolean(window.isSecureContext && navigator.mediaDevices?.getUserMedia && AudioContext && window.Worker && window.WebAssembly);
  }

  function emit(callback, ...args) {
    try { callback?.(...args); } catch (error) { console.error(error); }
  }

  function failed(code) { return Object.assign(new Error(code), { code }); }

  function bounded(promise, milliseconds) {
    let timer;
    return Promise.race([
      promise,
      new Promise((_, reject) => { timer = setTimeout(() => reject(failed('timeout')), milliseconds); })
    ]).finally(() => clearTimeout(timer));
  }

  async function localCache() {
    try { return await window.caches?.open(cacheName); } catch { return undefined; }
  }

  async function isSaved() {
    try { return Boolean(await (await localCache())?.match(archive)); }
    catch { return false; }
  }

  function loadEngine(signal) {
    if (window.Vosk?.Model) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      const timer = setTimeout(() => finish('engine-timeout'), 20000);
      const cancel = () => finish('aborted');
      function finish(error) {
        clearTimeout(timer);
        signal.removeEventListener('abort', cancel);
        tag.onload = tag.onerror = null;
        if (error) { tag.remove(); reject(failed(error)); }
        else resolve();
      }
      signal.addEventListener('abort', cancel, { once: true });
      if (signal.aborted) { cancel(); return; }
      tag.src = engine;
      tag.integrity = engineHash;
      tag.crossOrigin = 'anonymous';
      tag.referrerPolicy = 'no-referrer';
      tag.onload = () => finish(window.Vosk?.Model ? '' : 'engine');
      tag.onerror = () => finish('engine');
      document.head.appendChild(tag);
    });
  }

  function loadModel(url, signal) {
    return new Promise((resolve, reject) => {
      const instance = new window.Vosk.Model(url, -2);
      let done = false;
      const timer = setTimeout(() => finish('model-timeout'), 35000);
      const cancel = () => finish('aborted');
      function finish(error) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        signal.removeEventListener('abort', cancel);
        if (error) { instance.terminate(); reject(failed(error)); }
        else resolve(instance);
      }
      signal.addEventListener('abort', cancel, { once: true });
      instance.on('load', event => finish(event.result === true ? '' : 'model'));
      instance.on('error', () => finish('model'));
      if (signal.aborted) cancel();
    });
  }

  function prepare({ onStatus, cachedOnly = false } = {}) {
    if (!supported()) return Promise.reject(failed('unsupported'));
    if (model) { emit(onStatus, 'ready'); return Promise.resolve(true); }
    if (loading) {
      loading.listeners.add(onStatus);
      emit(onStatus, loading.status);
      if(!cachedOnly&&loading.cachedOnly){
        return loading.promise.catch(error=>{
          if(error.code==='not-cached')return prepare({onStatus});
          throw error;
        });
      }
      return loading.promise;
    }
    const job = { controller: new AbortController(), listeners: new Set([onStatus]), status: 'loading', promise: null, cachedOnly };
    loading = job;
    const signal = job.controller.signal;
    const status = value => {
      job.status = value;
      for (const listener of job.listeners) emit(listener, value);
    };
    job.promise = (async () => {
      await Promise.resolve(); // Assign job.promise before running UI callbacks.
      const timeout = setTimeout(() => job.controller.abort(), 120000);
      let blobUrl, cache, usedSaved = false;
      try {
        status('loading');
        const getSaved=async()=>{
          cache = await localCache();
          const cached=await cache?.match(archive).catch(()=>undefined);
          if(cached?.ok){usedSaved=true;return cached;}
          return null;
        };
        let response, blob;
        if(cachedOnly){
          response=await getSaved();
          if(!response)throw failed('not-cached');
          [blob] = await Promise.all([response.blob(), loadEngine(signal)]);
        }else{
          [response]=await Promise.all([
            (async()=>{
              const saved=await getSaved();if(saved)return saved;
              const result=await fetch(archive,{integrity:archiveHash,signal,credentials:'omit',referrerPolicy:'no-referrer'});
              if(result.ok&&cache)cache.put(archive,result.clone()).catch(()=>{});
              return result;
            })(),
            loadEngine(signal),
          ]);
        }
        if (!response.ok) throw failed('download');
        blob ||= await response.blob();
        if (blob.size !== archiveSize) throw failed('archive-size');
        if (signal.aborted) throw failed('aborted');
        blobUrl = URL.createObjectURL(blob);
        status('initializing');
        const created = await loadModel(blobUrl, signal);
        if (signal.aborted) { created.terminate(); throw failed('aborted'); }
        model = created;
        status('ready');
        return true;
      } catch (error) {
        if (usedSaved && error.code==='archive-size') cache?.delete(archive).catch(() => {});
        throw error.code ? error : failed(signal.aborted ? 'aborted' : 'download');
      } finally {
        clearTimeout(timeout);
        job.controller.abort();
        if (loading === job) loading = null;
        if (blobUrl) URL.revokeObjectURL(blobUrl);
      }
    })();
    return job.promise;
  }

  function closeTake(take) {
    if (active !== take) return false;
    active = null;
    take.cancel();
    clearTimeout(take.timer);
    clearInterval(take.watchdog);
    if (take.node?.port) take.node.port.onmessage = null;
    if (take.node && 'onaudioprocess' in take.node) take.node.onaudioprocess = null;
    for (const track of take.stream?.getTracks() || []) {
      try { track.stop(); } catch {}
    }
    for (const node of [take.source, take.node, take.mute]) {
      try { node?.disconnect(); } catch {}
    }
    try { take.recognizer?.remove(); } catch {}
    try { take.context.close().catch(() => {}); } catch {}
    return true;
  }

  function end(take, error) {
    if (!closeTake(take)) return false;
    if (error) emit(take.onError, error);
    if (!active) emit(take.onState, 'idle');
    return true;
  }

  async function start(expected, { onState, onResult, onError, onActivity } = {}) {
    if (!model || !supported() || document.hidden || active || !(Array.isArray(expected) ? expected : [expected]).some(answer => tokens(answer).length)) {
      emit(onError, active ? 'busy' : !model ? 'not-ready' : document.hidden ? 'hidden' : !supported() ? 'unsupported' : 'invalid-answer');
      return false;
    }
    let take;
    try {
      const context = new AudioContext();
      let cancel;
      const cancelled = new Promise(resolve => { cancel = resolve; });
      take = active = { context, onState, onError, cancel, boundary:{} };
      emit(onState, 'starting');
      if (active !== take) return false;
      take.timer = setTimeout(() => end(take, 'microphone-timeout'), 25000);
      // Call both from the original click, before the first await (required on iOS).
      const stream = navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false }, video: false }).then(stream => {
        if (active !== take || document.hidden) { stream.getTracks().forEach(track => track.stop()); throw failed('cancelled'); }
        return take.stream = stream;
      });
      await Promise.race([Promise.all([stream, context.resume()]), cancelled]);
      if (active !== take) return false;

      take.source = context.createMediaStreamSource(take.stream);
      take.mute = context.createGain();
      take.mute.gain.value = 0;
      // Do not feed the target word into the decoder as a grammar.
      take.recognizer = new model.KaldiRecognizer(16000);
      const alive = () => { take.lastResponse = performance.now(); };
      take.recognizer.on('partialresult', alive);
      take.recognizer.on('result', event => {
        alive();
        if (active !== take || !take.listening) return;
        const text = event.result?.text?.trim();
        if (!text) return;
        take.boundary.voiced=0;
        const matched = recognizes(text, expected);
        if (matched) closeTake(take);
        emit(onResult, text, matched);
        if (matched && !active) emit(onState, 'idle');
      });
      take.recognizer.on('error', () => end(take, 'decoder-error'));
      for (const track of take.stream.getAudioTracks()) track.addEventListener('ended', () => end(take, 'input-lost'));
      const accept = chunk => {
        if (active !== take || !take.listening) return;
        try {
          const samples = resample(chunk, take);
          if (samples.length) {
            const boundary=speechBoundary(samples,take.boundary);
            if(boundary.heard&&!take.heardSignal){take.heardSignal=true;emit(onActivity);}
            take.recognizer.acceptWaveformFloat(samples, 16000);
            // Request a real final transcript after a pause instead of waiting
            // indefinitely for the decoder's endpoint on very short words.
            if(boundary.flush)take.recognizer.retrieveFinalResult();
          }
        } catch { end(take, 'decoder-error'); }
      };
      try {
        if (!here || !context.audioWorklet || typeof AudioWorkletNode !== 'function') throw failed('no-worklet');
        await Promise.race([bounded(context.audioWorklet.addModule(here), 4000), cancelled]);
        if (active !== take) return false;
        take.node = new AudioWorkletNode(context, 'kokora-local-voice-capture', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1], channelCount: 1 });
        take.node.port.onmessage = event => accept(event.data);
      } catch {
        if (active !== take) return false;
        take.node = context.createScriptProcessor(2048, 1, 1);
        take.node.onaudioprocess = event => accept(new Float32Array(event.inputBuffer.getChannelData(0)));
      }
      if (active !== take) return false;
      take.source.connect(take.node);
      take.node.connect(take.mute);
      take.mute.connect(context.destination);
      clearTimeout(take.timer);
      alive();
      take.watchdog = setInterval(() => {
        // Vosk reports partial results for silent audio too: a healthy mic does not time out.
        if (performance.now() - take.lastResponse > 15000) end(take, 'decoder-stalled');
      }, 3000);
      take.listening = true;
      emit(onState, 'listening');
      return active === take;
    } catch (error) {
      const code = error.name === 'NotAllowedError' || error.name === 'SecurityError' ? 'blocked' : 'unavailable';
      if (take) end(take, code);
      else emit(onError, code);
      return false;
    }
  }

  function stop() {
    if (active) end(active);
  }

  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('pagehide', event => {
    stop();
    if (!event.persisted) {
      loading?.controller.abort();
      model?.terminate();
      model = null;
    }
  });

  window.KokoraMixedVoice = Object.freeze({ supported, isSaved, prepare, start, stop });
})();
