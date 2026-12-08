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
  const hint = $('hint'), hintWord = $('hint-word');
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const sampleRate = 16000;
  let index = 0, model = null, loading = null, assembly = null;
  let capture = null, phase = 'idle', attempted = false, hintOpen = false;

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
    mic.disabled = !model;
    next.disabled = !model || phase !== 'idle';
    mic.setAttribute('aria-pressed', String(phase === 'recording'));
    mic.textContent = phase === 'recording' ? 'Остановить' : phase === 'asking' ? 'Отменить' : attempted ? 'Повторить' : 'Сказать ответ';
    hint.setAttribute('aria-expanded', String(hintOpen));
    hint.textContent = hintOpen ? 'Скрыть слово' : 'Показать слово';
    hintWord.hidden = !hintOpen;
    hintWord.querySelector('span').textContent = words[index][1];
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
    clearInterval(take.watchdog);
    if (take.node?.port) take.node.port.onmessage = null;
    if (take.node && 'onaudioprocess' in take.node) take.node.onaudioprocess = null;
    take.stream?.getTracks().forEach(track => track.stop());
    for (const n of [take.source, take.node, take.mute]) { try { n?.disconnect(); } catch {} }
    try { take.recognizer?.remove(); } catch {}
    take.context.close().catch(() => {});
  }

  function end(take, message, tone = '') {
    if (capture !== take) return;
    capture = null;
    stop(take);
    phase = 'idle'; attempted = true; update(); report(message, tone);
  }

  function as16k(chunk, take) {
    const actual = take.context.sampleRate;
    if (actual === sampleRate) return chunk;
    // Keep averaging across block boundaries, so resampling neither loses
    // audio between blocks nor stores an ever-growing recording.
    const ratio = actual / sampleRate;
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
    take.remaining = remaining; take.sum = sum;
    return out.subarray(0, length);
  }

  async function record() {
    if (!model || phase !== 'idle') return;
    let take;
    try {
      // Both getUserMedia and AudioContext.resume are called before any await.
      const context = new AudioContext();
      take = capture = { context };
      phase = 'asking';
      report('Запрашиваю доступ к микрофону…'); update();
      take.timer = setTimeout(() => {
        if (phase === 'asking') end(take, 'Микрофон не ответил. Попробуй ещё раз.', 'warn');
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
      // Use unrestricted transcription. The target word is used only to
      // compare completed speech, not to bias the recognizer toward success.
      const expected = words[index][1];
      take.recognizer = new model.KaldiRecognizer(sampleRate);
      const alive = () => { take.lastResponse = performance.now(); };
      take.recognizer.on('partialresult', alive);
      take.recognizer.on('result', event => {
        alive();
        if (capture !== take || phase !== 'recording') return;
        const text = event.result?.text?.trim();
        if (!text) return;
        if (text.toLowerCase().split(/[^a-z'-]+/).includes(expected)) end(take, 'Верно: «' + expected + '».', 'ok');
        else report('Распознано: «' + text + '». Продолжай, запись идёт.');
      });
      take.recognizer.on('error', () => end(take, 'Распознавание прервалось. Попробуй ещё раз.', 'warn'));
      for (const track of take.stream.getAudioTracks()) track.addEventListener('ended', () => end(take, 'Микрофон отключился. Попробуй ещё раз.', 'warn'));
      const accept = chunk => {
        if (capture !== take || phase !== 'recording') return;
        try {
          const samples = as16k(chunk, take);
          if (samples.length) take.recognizer.acceptWaveformFloat(samples, sampleRate);
        } catch { end(take, 'Распознавание прервалось. Попробуй ещё раз.', 'warn'); }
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
      if (capture !== take) return;
      take.source.connect(take.node);
      take.node.connect(take.mute);
      take.mute.connect(context.destination);
      phase = 'recording';
      clearTimeout(take.timer);
      alive();
      // The decoder replies to every audio chunk, including silence. Only
      // time out when the audio graph or worker has actually stopped responding.
      take.watchdog = setInterval(() => {
        if (performance.now() - take.lastResponse > 15000) end(take, 'Микрофон или распознавание не отвечает. Попробуй ещё раз.', 'warn');
      }, 3000);
      report('Слушаю. Скажи слово.'); update();
    } catch (error) {
      if (take && capture !== take) return;
      const denied = error.name === 'NotAllowedError' || error.name === 'SecurityError';
      const message = denied ? 'Микрофон не разрешён. Разреши доступ к нему для этой страницы и попробуй снова.' : 'Не удалось включить микрофон. Попробуй ещё раз.';
      if (take) end(take, message, 'warn');
      else report(message, 'warn');
    }
  }

  function clearAudio() {
    if (capture) end(capture, '');
  }

  prepare.addEventListener('click', getReady);
  next.addEventListener('click', () => {
    index = (index + 1) % words.length; attempted = false; hintOpen = false; report(); update();
  });
  hint.addEventListener('click', () => { hintOpen = !hintOpen; update(); });
  mic.addEventListener('click', () => {
    if (phase === 'asking') end(capture, 'Запись отменена.');
    else if (phase === 'recording') end(capture, 'Запись остановлена.');
    else record();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearAudio(); });
  window.addEventListener('pagehide', event => {
    clearAudio();
    if (!event.persisted) { loading?.abort(); assembly?.terminate(); model?.terminate(); }
  });
  update();
})();
