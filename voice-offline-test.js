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

  const here = document.currentScript.src;
  const engine = 'https://cdn.jsdelivr.net/npm/vosk-browser@0.0.8/dist/vosk.js';
  const engineHash = 'sha384-nqyY8clHf93uBYFkgkACShMTuvE3U57yXSJaf0Ws+XgzcoUe6OB/1BiOfHqKOWeg';
  // This is the project's own browser archive. Integrity pins the bytes even
  // if the maintainer edits the public example, without passing audio off device.
  const archive = 'https://ccoreilly.github.io/vosk-browser/models/vosk-model-small-en-us-0.15.tar.gz';
  const archiveHash = 'sha384-eq22GjcvmxRBpqH/h4DNPIG+8QhLmcxbrpYcPpRLMTgr18q5NAErUYZR5HxRFSnP';
  const words = [['яблоко', 'apple'], ['крыша', 'roof'], ['самолёт', 'plane'], ['стол', 'table'], ['кошка', 'cat']];
  const $ = id => document.getElementById(id);
  const setup = document.querySelector('.setup'), prepare = $('prepare'), notice = $('setup-status');
  const mic = $('microphone'), next = $('next'), status = $('status');
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const sampleRate = 16000, maximumSeconds = 6;
  let index = 0, model = null, loading = null, assembly = null;
  let capture = null, phase = 'idle', decode = null;

  function bounded(promise, milliseconds) {
    let timer;
    return Promise.race([
      promise, new Promise((_, reject) => { timer = setTimeout(() => reject(Error('timeout')), milliseconds); })
    ]).finally(() => clearTimeout(timer));
  }

  function report(message = '', tone = '') {
    status.textContent = message;
    status.dataset.tone = tone;
  }
  function update() {
    $('word').textContent = words[index][0];
    $('step').textContent = (index + 1) + ' из ' + words.length;
    mic.disabled = !model || phase === 'processing';
    next.disabled = !model || phase !== 'idle';
    mic.setAttribute('aria-pressed', String(phase === 'recording'));
    mic.textContent = phase === 'recording' ? 'Готово' : phase === 'asking' ? 'Отменить' : 'Сказать ответ';
  }

  function script() {
    if (window.Vosk?.Model) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      const timer = setTimeout(() => { tag.remove(); reject(Error('engine-timeout')); }, 20000);
      tag.src = engine;
      tag.integrity = engineHash;
      tag.crossOrigin = 'anonymous';
      tag.referrerPolicy = 'no-referrer';
      tag.onload = () => { clearTimeout(timer); window.Vosk?.Model ? resolve() : reject(Error('engine')); };
      tag.onerror = () => { clearTimeout(timer); tag.remove(); reject(Error('engine')); };
      document.head.appendChild(tag);
    });
  }

  function loadModel(url) {
    return new Promise((resolve, reject) => {
      const instance = assembly = new window.Vosk.Model(url, -2);
      const timer = setTimeout(() => end(false), 35000);
      function end(ok) {
        clearTimeout(timer);
        assembly = null;
        if (ok) resolve(instance);
        else { instance.terminate(); reject(Error('model')); }
      }
      instance.on('load', event => end(event.result === true));
    });
  }

  async function getReady() {
    if (loading || model) return;
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia || !AudioContext || !window.Worker || !window.WebAssembly) {
      notice.hidden = false;
      notice.textContent = 'Для записи нужен браузер с доступом к микрофону и страница HTTPS.';
      return;
    }
    loading = new AbortController();
    const timeout = setTimeout(() => loading?.abort(), 120000);
    let blobUrl;
    try {
      prepare.disabled = true;
      notice.hidden = false;
      notice.textContent = 'Загружаю модель и распознаватель…';
      const [response] = await Promise.all([
        fetch(archive, { integrity: archiveHash, signal: loading.signal, credentials: 'omit', referrerPolicy: 'no-referrer' }),
        script(),
      ]);
      if (!response.ok) throw Error('download');
      const blob = await response.blob();
      if (blob.size !== 41184862) throw Error('archive-size');
      blobUrl = URL.createObjectURL(blob);
      notice.textContent = 'Готовлю модель на устройстве…';
      model = await loadModel(blobUrl);
      if (loading.signal.aborted) { model.terminate(); model = null; throw Error('aborted'); }
      setup.hidden = true;
      report('Готово. Нажми «Сказать ответ».');
    } catch (error) {
      if (loading.signal.aborted) notice.textContent = 'Загрузка не завершилась. Попробуй ещё раз.';
      else notice.textContent = 'Не удалось подготовить распознавание. Проверь подключение к интернету и попробуй снова.';
      prepare.disabled = false;
    } finally {
      clearTimeout(timeout);
      loading?.abort();
      loading = null;
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      update();
    }
  }

  function stop(take) {
    clearTimeout(take.timer);
    take.stream?.getTracks().forEach(track => track.stop());
    if (take.node?.port) take.node.port.onmessage = null;
    if (take.node && 'onaudioprocess' in take.node) take.node.onaudioprocess = null;
    for (const n of [take.source, take.node, take.mute]) { try { n?.disconnect(); } catch {} }
    take.context.close().catch(() => {});
  }

  function cancelMicrophone(message, tone = '') {
    if (!capture) return;
    const take = capture; capture = null; stop(take);
    phase = 'idle'; update(); report(message, tone);
  }

  async function record() {
    if (!model || phase !== 'idle') return;
    let take;
    try {
      // Both getUserMedia and AudioContext.resume are called before any await.
      const context = new AudioContext();
      take = capture = { context, frames: [], length: 0 };
      phase = 'asking';
      report('Запрашиваю доступ к микрофону…'); update();
      take.timer = setTimeout(() => {
        if (capture === take && phase === 'asking') cancelMicrophone('Микрофон не ответил. Попробуй ещё раз.', 'warn');
      }, 25000);
      const stream = navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false }, video: false }).then(stream => {
        if (capture !== take || document.hidden) { stream.getTracks().forEach(track => track.stop()); throw Error('stale'); }
        return (take.stream = stream);
      });
      const resume = context.resume();
      await Promise.all([stream, resume]);
      if (capture !== take) return;
      take.source = context.createMediaStreamSource(take.stream);
      take.mute = context.createGain();
      take.mute.gain.value = 0;
      const accept = chunk => {
        if (capture !== take || phase !== 'recording' || take.length >= context.sampleRate * maximumSeconds) return;
        take.frames.push(chunk);
        take.length += chunk.length;
      };
      try {
        if (!context.audioWorklet || typeof AudioWorkletNode !== 'function') throw Error('no-worklet');
        await bounded(context.audioWorklet.addModule(here), 4000);
        if (capture !== take) return;
        take.node = new AudioWorkletNode(context, 'kokora-local-voice-capture', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1], channelCount: 1 });
        take.node.port.onmessage = event => accept(event.data);
      } catch {
        if (capture !== take) return;
        // Kept only for engines where AudioWorklet cannot be initialized.
        take.node = context.createScriptProcessor(2048, 1, 1);
        take.node.onaudioprocess = event => accept(new Float32Array(event.inputBuffer.getChannelData(0)));
      }
      take.source.connect(take.node);
      take.node.connect(take.mute);
      take.mute.connect(context.destination);
      phase = 'recording';
      clearTimeout(take.timer);
      take.timer = setTimeout(finish, maximumSeconds * 1000);
      report('Слушаю. Скажи слово и нажми «Готово».'); update();
    } catch (error) {
      if (take && capture !== take) return;
      capture = null;
      if (take) stop(take);
      phase = 'idle'; update();
      const denied = error.name === 'NotAllowedError' || error.name === 'SecurityError';
      report(denied ? 'Микрофон не разрешён. Разреши доступ к нему для этой страницы и попробуй снова.' : 'Не удалось включить микрофон. Попробуй ещё раз.', 'warn');
    }
  }

  function pcm(take) {
    const raw = new Float32Array(take.length);
    let offset = 0;
    for (const part of take.frames) { raw.set(part, offset); offset += part.length; }
    const ratio = take.context.sampleRate / sampleRate;
    if (ratio === 1) return raw;
    const out = new Float32Array(Math.floor(raw.length / ratio));
    for (let n = 0; n < out.length; n++) {
      if (ratio < 1) {
        const j = Math.floor(n * ratio), mix = n * ratio - j;
        out[n] = raw[j] * (1 - mix) + (raw[j + 1] ?? raw[j]) * mix;
      } else {
        const lo = n * ratio, hi = (n + 1) * ratio;
        let sum = 0;
        for (let j = Math.floor(lo); j < hi; j++) sum += (raw[j] || 0) * (Math.min(j + 1, hi) - Math.max(j, lo));
        out[n] = sum / ratio;
      }
    }
    return out;
  }

  function recognize(samples, expected) {
    const number = index;
    // Unrestricted decoding. Injecting the expected answer into a tiny grammar
    // would bias unrelated speech toward a correct-looking result.
    const recognizer = new model.KaldiRecognizer(sampleRate);
    let quiet, timeout;
    const pieces = [];
    function close(text, error = false) {
      if (decode?.recognizer !== recognizer) return;
      clearTimeout(quiet); clearTimeout(timeout);
      decode = null; recognizer.remove();
      phase = 'idle'; update();
      if (document.hidden || number !== index) return;
      if (error || !text) report('Не удалось разобрать слово. Попробуй ещё раз.', 'warn');
      else if (text === expected) report('Верно: «' + text + '».', 'ok');
      else report('Распознано: «' + text + '». Попробуй ещё раз.', 'warn');
    }
    decode = { recognizer, close };
    recognizer.on('error', () => close('', true));
    recognizer.on('result', event => {
      const text = event.result?.text?.trim();
      clearTimeout(quiet);
      if (text) pieces.push(text);
      // The pinned library sends the same event for end-of-phrase and finish.
      // An empty final event commonly follows a complete segment; collect both.
      quiet = setTimeout(() => close(pieces.join(' ')), 400);
    });
    timeout = setTimeout(() => close('', true), 12000);
    try {
      recognizer.acceptWaveformFloat(samples, sampleRate);
      recognizer.retrieveFinalResult();
    } catch { close('', true); }
  }

  function finish() {
    const take = capture;
    if (!take || phase !== 'recording') return;
    capture = null;
    stop(take);
    phase = 'processing'; report('Распознаю на телефоне…'); update();
    if (take.length < take.context.sampleRate / 5) {
      phase = 'idle'; update(); report('Запись слишком короткая. Попробуй ещё раз.', 'warn');
      return;
    }
    try { recognize(pcm(take), words[index][1]); }
    catch { phase = 'idle'; update(); report('Не удалось разобрать слово. Попробуй ещё раз.', 'warn'); }
  }

  function clearAudio() {
    if (capture) { const take = capture; capture = null; stop(take); }
    decode?.close('', true);
    phase = 'idle'; update();
  }

  prepare.addEventListener('click', getReady);
  next.addEventListener('click', () => { index = (index + 1) % words.length; report(); update(); });
  mic.addEventListener('click', () => {
    if (phase === 'recording') finish();
    else if (phase === 'asking') cancelMicrophone('Запись отменена.');
    else record();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearAudio(); });
  window.addEventListener('pagehide', event => {
    clearAudio();
    if (!event.persisted) { loading?.abort(); assembly?.terminate(); model?.terminate(); }
  });
  update();
})();
