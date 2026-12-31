// G2共通オーディオ基盤（木製名札カタン音・算盤パチパチ音・朱印ドン音・18時農事ニュース音・和風ヨナ抜きBGM）
window.Honcho = window.Honcho || {};

window.Honcho.Audio = (function () {
  const PREF_KEY = 'honcho_rice_audio_v1';
  let ctx = null;
  let masterGain = null;
  let bgmBus = null;
  let enabled = true;
  let bgmEnabled = false; // 初期はSEのみON、BGMはワンタップ切替可能で静かな職場でも安心
  let seEnabled = true;
  let volume = 0.75;
  let bgmTimer = null;
  let bgmStep = 0;

  function initPrefs() {
    try {
      const raw = localStorage.getItem(PREF_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (typeof p.enabled === 'boolean') enabled = p.enabled;
        if (typeof p.bgmEnabled === 'boolean') bgmEnabled = p.bgmEnabled;
        if (typeof p.seEnabled === 'boolean') seEnabled = p.seEnabled;
        if (typeof p.volume === 'number') volume = Math.max(0, Math.min(1, p.volume));
      }
    } catch (_e) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({ enabled, bgmEnabled, seEnabled, volume }));
    } catch (_e) {}
  }

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 6;
      masterGain = ctx.createGain();
      masterGain.gain.value = volume;
      masterGain.connect(comp);
      comp.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1800;
      const bgmGain = ctx.createGain();
      bgmGain.gain.value = 0.22;
      filter.connect(bgmGain);
      bgmGain.connect(masterGain);
      bgmBus = filter;
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, dur = 0.1, type = 'sine', gainVal = 0.08, delay = 0, useBgm = false) {
    if (!enabled) return;
    if (!useBgm && !seEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(g);
    g.connect(useBgm && bgmBus ? bgmBus : masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  function startBgm() {
    if (!enabled || !bgmEnabled || bgmTimer) return;
    // 和風ヨナ抜きペンタトニック（D E F# A B D5）
    const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25];
    const melody = [3, 4, 5, 3, 2, 1, 2, 3, 5, 4, 3, 1, 0, 1, 2, 0];
    const playStep = () => {
      if (!enabled || !bgmEnabled) return;
      const idx = melody[bgmStep % melody.length];
      playTone(scale[idx], 0.36, 'triangle', 0.04, 0, true);
      if (bgmStep % 4 === 0) {
        playTone(scale[0] * 0.5, 0.7, 'sine', 0.045, 0, true);
      }
      bgmStep = (bgmStep + 1) % melody.length;
    };
    playStep();
    bgmTimer = setInterval(playStep, 440);
  }

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  initPrefs();

  return {
    getPrefs() {
      return { enabled, bgmEnabled, seEnabled, volume };
    },
    setVolume(val) {
      volume = Math.max(0, Math.min(1, Number(val)));
      if (masterGain && ctx) {
        masterGain.gain.setValueAtTime(volume, ctx.currentTime);
      }
      savePrefs();
      return volume;
    },
    toggleSound() {
      enabled = !enabled;
      if (!enabled) stopBgm();
      else if (bgmEnabled) startBgm();
      savePrefs();
      return enabled;
    },
    toggleBgm() {
      bgmEnabled = !bgmEnabled;
      if (bgmEnabled && enabled) startBgm();
      else stopBgm();
      savePrefs();
      return bgmEnabled;
    },
    // 木製名札がカタンと裏返る音＋朱印
    playWoodenTag() {
      playTone(320, 0.05, 'triangle', 0.11, 0);
      playTone(210, 0.07, 'sine', 0.12, 0.045);
    },
    // 算盤パチパチ（月末精算）
    playAbacus() {
      playTone(1150, 0.03, 'triangle', 0.06, 0);
      playTone(1380, 0.03, 'triangle', 0.06, 0.05);
      playTone(1020, 0.04, 'triangle', 0.07, 0.1);
    },
    // 朱印ドン（重要決裁・新律令可決）
    playStamp() {
      playTone(130, 0.16, 'sine', 0.18, 0);
      playTone(260, 0.09, 'triangle', 0.09, 0.02);
    },
    // 18時国営放送・農事ニュースチャイム
    playNewsChime() {
      playTone(523.25, 0.12, 'sine', 0.08, 0);
      playTone(659.25, 0.12, 'sine', 0.08, 0.11);
      playTone(783.99, 0.22, 'sine', 0.09, 0.22);
    },
    // 緊急独断・警報拍子木
    playAlert() {
      playTone(880, 0.06, 'square', 0.08, 0);
      playTone(880, 0.08, 'square', 0.08, 0.11);
    }
  };
})();
