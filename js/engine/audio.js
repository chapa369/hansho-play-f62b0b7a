/* audio.js — WebAudio API で効果音とBGMをその場で合成する（音声ファイル不要・オフライン） */
(function (root) {
  'use strict';
  var H = root.HANSHO;
  var ctx = null, master = null, seBus = null, bgmBus = null, windBus = null, trackGain = null, ambBus = null;
  var vol = { bgm: 0.6, se: 0.8, muted: false };

  function applyVol() {
    if (!ctx) return;
    master.gain.value = vol.muted ? 0 : 0.9;
    seBus.gain.value = 0.75 * vol.se;
    bgmBus.gain.value = 0.32 * vol.bgm;
  }
  function ensure() {
    if (!ctx) {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      try { ctx = new AC(); } catch (e) { return null; }
      master = ctx.createGain(); master.connect(ctx.destination);
      seBus = ctx.createGain(); seBus.connect(master);
      bgmBus = ctx.createGain(); bgmBus.connect(master);
      // 曲ごとの音量（フェード・ダック・一拍止め）。BGM の音符はすべてここを通る
      trackGain = ctx.createGain(); trackGain.gain.value = 1; trackGain.connect(bgmBus);
      windBus = ctx.createGain(); windBus.gain.value = 0; windBus.connect(seBus);
      ambBus = ctx.createGain(); ambBus.gain.value = 0; ambBus.connect(seBus);
      applyVol();
    }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { } }
    return ctx;
  }

  function env(g, t, peak, a, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function tone(freq, dur, type, v, when, slideTo, bus) {
    if (!ctx || !freq) return;
    var t = when || ctx.currentTime;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    env(g, t, v || 0.3, 0.01, dur);
    o.connect(g); g.connect(bus || seBus);
    o.start(t); o.stop(t + dur + 0.05);
  }
  /* 三味線風の撥音：鋸歯状波をローパスで絞り、急に減衰させ、わずかに音程を下げる */
  function pluck(freq, when, v, bus, len) {
    if (!ctx || !freq) return;
    var t = when || ctx.currentTime, d = len || 0.7;
    var o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(freq * 1.012, t);
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.05);
    f.type = 'lowpass'; f.Q.value = 3;
    f.frequency.setValueAtTime(freq * 9, t);
    f.frequency.exponentialRampToValueAtTime(freq * 1.6, t + d * 0.6);
    env(g, t, v || 0.25, 0.004, d);
    o.connect(f); f.connect(g); g.connect(bus || seBus);
    o.start(t); o.stop(t + d + 0.05);
    // 撥が当たる音
    noise(0.03, (v || 0.25) * 0.6, 3500, t, 1.5, 'bandpass', bus);
  }
  var noiseBuf = null;
  function noise(dur, v, freq, when, q, type, bus) {
    if (!ctx) return;
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    var t = when || ctx.currentTime;
    var src = ctx.createBufferSource(); src.buffer = noiseBuf;
    var f = ctx.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq || 1000; f.Q.value = q || 1;
    var g = ctx.createGain();
    g.gain.setValueAtTime(v || 0.3, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(bus || seBus);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }
  function taiko(when, v, bus, small) {
    var t = when || ctx.currentTime;
    if (small) { noise(0.06, v * 0.7, 2200, t, 2, 'bandpass', bus); tone(320, 0.05, 'triangle', v * 0.3, t, 200, bus); return; }
    tone(110, 0.45, 'sine', v, t, 42, bus);
    noise(0.18, v * 0.5, 180, t, 0.8, 'lowpass', bus);
  }

  var VOICE = { low: 140, mid: 230, high: 360, old: 170, none: 300 };
  var SE = {
    blip: function (voice) { tone((VOICE[voice] || 230) * (0.96 + Math.random() * 0.08), 0.03, 'triangle', 0.07); },
    decide: function () { var t = ctx.currentTime; tone(988, 0.06, 'triangle', 0.18, t); tone(1318, 0.09, 'triangle', 0.16, t + 0.05); },
    cancel: function () { var t = ctx.currentTime; tone(660, 0.06, 'triangle', 0.14, t); tone(494, 0.09, 'triangle', 0.14, t + 0.05); },
    cursor: function () { tone(1400, 0.025, 'triangle', 0.08); },
    page: function () { noise(0.12, 0.18, 2500, ctx.currentTime, 0.8); },
    objection: function () {
      var t = ctx.currentTime;
      noise(0.35, 0.5, 900, t, 0.7);
      [220, 277, 330, 440].forEach(function (f) { tone(f, 0.6, 'sawtooth', 0.11, t, f * 0.98); });
      tone(880, 0.4, 'square', 0.08, t + 0.05, 660);
    },
    holdit: function () {
      var t = ctx.currentTime;
      noise(0.25, 0.4, 1400, t, 0.8);
      [330, 415, 494].forEach(function (f) { tone(f, 0.45, 'sawtooth', 0.11, t, f * 1.02); });
    },
    takethat: function () {
      var t = ctx.currentTime;
      noise(0.3, 0.5, 1200, t, 0.6);
      [262, 330, 392, 523].forEach(function (f, i) { tone(f, 0.5, 'sawtooth', 0.1, t + i * 0.02, f * 1.01); });
    },
    damage: function () { var t = ctx.currentTime; tone(200, 0.5, 'sawtooth', 0.28, t, 50); noise(0.4, 0.45, 300, t, 0.5, 'lowpass'); },
    shock: function () { var t = ctx.currentTime; tone(600, 0.25, 'square', 0.12, t, 1200); noise(0.2, 0.25, 3000, t); },
    flash: function () { noise(0.3, 0.22, 4000, ctx.currentTime, 0.5, 'highpass'); },
    gavel: function () {
      var t = ctx.currentTime;
      [0, 0.26, 0.52].forEach(function (d) { noise(0.12, 0.8, 500, t + d, 2); tone(170, 0.12, 'triangle', 0.3, t + d, 90); });
    },
    gavel1: function () { var t = ctx.currentTime; noise(0.12, 0.8, 500, t, 2); tone(170, 0.12, 'triangle', 0.3, t, 90); },
    get: function () { var t = ctx.currentTime; [587, 740, 880, 1175].forEach(function (f, i) { tone(f, 0.22, 'triangle', 0.16, t + i * 0.07); }); },
    memory: function () { var t = ctx.currentTime; [1175, 1397, 1760, 2349].forEach(function (f, i) { tone(f, 0.9, 'sine', 0.08, t + i * 0.12); }); pluck(587, t, 0.12); },
    testimony: function () { var t = ctx.currentTime; [392, 523, 659].forEach(function (f, i) { tone(f, 0.35, 'triangle', 0.2, t + i * 0.1); }); },
    verdict: function () { var t = ctx.currentTime; [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0.7, 'triangle', 0.18, t + i * 0.12); tone(f / 2, 0.7, 'square', 0.05, t + i * 0.12); }); },
    door: function () { var t = ctx.currentTime; noise(0.25, 0.3, 300, t, 1, 'lowpass'); tone(90, 0.2, 'sine', 0.3, t + 0.02, 60); },
    knock: function () { var t = ctx.currentTime; [0, 0.18].forEach(function (d) { noise(0.06, 0.5, 700, t + d, 3); }); },
    steps: function () { var t = ctx.currentTime; for (var i = 0; i < 5; i++) { noise(0.08, 0.35, 400 + (i % 2) * 120, t + i * 0.32, 2); } },
    creak: function () { var t = ctx.currentTime; tone(180, 0.5, 'sawtooth', 0.05, t, 140); noise(0.5, 0.08, 900, t, 8); },
    murmur: function () { var t = ctx.currentTime; for (var i = 0; i < 10; i++) noise(0.4, 0.1, 300 + Math.random() * 400, t + i * 0.07, 3); },
    bottle: function () { var t = ctx.currentTime; tone(1800, 0.05, 'sine', 0.15, t, 900); noise(0.05, 0.2, 5000, t + 0.02, 2); },
    fan: function () { var t = ctx.currentTime; noise(0.05, 0.6, 2800, t, 4); noise(0.18, 0.18, 6000, t + 0.03, 0.6, 'highpass'); tone(900, 0.04, 'square', 0.06, t); },
    fanclose: function () { var t = ctx.currentTime; noise(0.12, 0.2, 5000, t, 0.6, 'highpass'); noise(0.05, 0.5, 2000, t + 0.1, 4); },
    uchiwa: function () { var t = ctx.currentTime; noise(0.12, 0.25, 600, t, 0.8, 'lowpass'); },
    drop: function () { var t = ctx.currentTime; noise(0.08, 0.6, 1800, t, 3); noise(0.06, 0.3, 1800, t + 0.13, 3); },
    water: function () { var t = ctx.currentTime; for (var i = 0; i < 6; i++) tone(700 + Math.random() * 900, 0.08, 'sine', 0.05, t + i * 0.11 + Math.random() * 0.05, 300); },
    drip: function () { tone(1200, 0.12, 'sine', 0.1, ctx.currentTime, 500); },
    gust: function () { var t = ctx.currentTime; noise(1.4, 0.5, 500, t, 0.6, 'bandpass'); noise(1.1, 0.25, 1500, t + 0.1, 0.8); },
    taiko: function () { taiko(ctx.currentTime, 0.6, seBus); },
    pluck: function () { pluck(294, ctx.currentTime, 0.22); },
    tension: function () { var t = ctx.currentTime; tone(110, 1.2, 'sawtooth', 0.08, t, 104); tone(116, 1.2, 'sawtooth', 0.08, t, 110); },
    steam: function () { noise(1.6, 0.18, 3000, ctx.currentTime, 0.4, 'highpass'); },
    paper: function () { var t = ctx.currentTime; for (var i = 0; i < 4; i++) noise(0.06, 0.2, 4000, t + i * 0.05, 1); },
    stamp: function () { var t = ctx.currentTime; tone(120, 0.18, 'sine', 0.5, t, 60); noise(0.09, 0.6, 900, t, 1.2, 'lowpass'); noise(0.05, 0.25, 3000, t + 0.01, 2); },
    suspect: function () { var t = ctx.currentTime; taiko(t, 0.7, seBus); tone(73, 1.4, 'sawtooth', 0.06, t + 0.05, 69); },
    swan: function () { var t = ctx.currentTime; noise(0.2, 0.12, 2000, t, 1); },
    /* ---- 第一話で足した音 ---- */
    // 錠を閉める：ばねが開く高い金属音「カチン」
    lock_shut: function () { var t = ctx.currentTime; tone(2800, 0.05, 'sine', 0.22, t); tone(4100, 0.07, 'sine', 0.14, t + 0.004); tone(1900, 0.18, 'triangle', 0.05, t + 0.01); noise(0.04, 0.35, 6000, t, 2, 'highpass'); },
    // 錠を開ける：鍵でばねを縮める「ぎゅっ」→ 重い閂が抜ける「ごとん」
    lock_open: function () { var t = ctx.currentTime; noise(0.3, 0.22, 900, t, 2.5, 'bandpass'); tone(320, 0.28, 'sawtooth', 0.03, t, 180); tone(120, 0.32, 'sine', 0.5, t + 0.42, 70); noise(0.18, 0.45, 260, t + 0.42, 0.8, 'lowpass'); tone(85, 0.2, 'triangle', 0.25, t + 0.5, 60); },
    door_kura: function () { var t = ctx.currentTime; noise(1.2, 0.35, 220, t, 0.7, 'lowpass'); tone(150, 0.9, 'sawtooth', 0.035, t + 0.1, 110); noise(0.7, 0.06, 1100, t + 0.2, 9); },
    snow_step: function () { var t = ctx.currentTime; for (var i = 0; i < 3; i++) { noise(0.09, 0.28, 520, t + i * 0.27, 1.2, 'lowpass'); noise(0.06, 0.12, 2400, t + i * 0.27 + 0.02, 1); } },
    bell: function () { var t = ctx.currentTime; [0, 0.16].forEach(function (d) { tone(3200, 0.6, 'sine', 0.13, t + d); tone(4600, 0.45, 'sine', 0.07, t + d); tone(2470, 0.5, 'triangle', 0.04, t + d); }); },
    shutter: function () { var t = ctx.currentTime; for (var i = 0; i < 14; i++) noise(0.09, 0.22, 700 + (i % 3) * 200, t + i * 0.1, 2); },
    tick: function () { var t = ctx.currentTime; noise(0.02, 0.25, 3200, t, 3); tone(1600, 0.015, 'square', 0.03, t); },
    rin: function () { var t = ctx.currentTime; tone(1200, 3.2, 'sine', 0.16, t); tone(1206, 3.2, 'sine', 0.08, t); tone(2900, 2.0, 'sine', 0.05, t); tone(4100, 1.0, 'sine', 0.02, t); },
    steam_hiss: function () { noise(2.6, 0.12, 4200, ctx.currentTime, 0.4, 'highpass'); },
    stamp_shu: function () { var t = ctx.currentTime; tone(160, 0.12, 'sine', 0.35, t, 90); noise(0.07, 0.4, 1200, t, 1.2, 'lowpass'); },
    kotsu: function () { var t = ctx.currentTime; noise(0.025, 0.5, 1500, t, 2); tone(260, 0.06, 'sine', 0.2, t, 180); },
    kata: function () { var t = ctx.currentTime; noise(0.012, 0.4, 5200, t, 3, 'highpass'); noise(0.012, 0.3, 4300, t + 0.012, 3, 'highpass'); },
    vibrate: function () { var t = ctx.currentTime; [0, 0.55].forEach(function (d) { for (var i = 0; i < 8; i++) tone(140, 0.03, 'square', 0.05, t + d + i * 0.05); }); },
    thermos: function () { var t = ctx.currentTime; noise(0.25, 0.15, 1800, t, 3); for (var i = 0; i < 10; i++) tone(500 + Math.random() * 500, 0.1, 'sine', 0.04, t + 0.45 + i * 0.09, 260); },
    tray: function () { var t = ctx.currentTime; noise(0.3, 0.4, 400, t, 0.8, 'lowpass'); noise(0.12, 0.2, 1500, t + 0.05, 1); },
    chair: function () { var t = ctx.currentTime; tone(210, 0.18, 'sawtooth', 0.06, t, 140); noise(0.2, 0.3, 700, t, 1.5); },
    paper_slam: function () { var t = ctx.currentTime; noise(0.08, 0.6, 2600, t, 1); taiko(t + 0.01, 0.45, seBus); },
    mail: function () { var t = ctx.currentTime; noise(0.1, 0.25, 2200, t, 1); noise(0.08, 0.15, 900, t + 0.12, 1, 'lowpass'); },
    // 異議あり：三味線の撥を強く当てる音＋締太鼓一打＋短い白色雑音（オリジナル合成）
    bachi: function (arg) {
      var t = ctx.currentTime, low = arg === 'low';
      var f = low ? 147 : 294;
      pluck(f, t, 0.5, seBus, 0.9); pluck(f * 1.5, t + 0.012, 0.32, seBus, 0.7); pluck(f * 2, t + 0.02, 0.22, seBus, 0.5);
      taiko(t, low ? 0.6 : 0.75, seBus);
      noise(0.16, low ? 0.25 : 0.4, low ? 1400 : 3000, t, 0.5);
    },
    /* ---- 第三話で足した音（ほかの章からは呼ばれない） ---- */
    // 一番太鼓：重い樫の撥で、間を置かずにたたみかける
    ichiban: function () { var t = ctx.currentTime; for (var i = 0; i < 14; i++) drum(t + i * 0.16, i % 2 ? 0.42 : 0.62, false); drum(t + 14 * 0.16, 0.7, false); },
    // 追い出し太鼓（小野寺の手）：重い撥、最後の三打を詰める
    oidashi_plain: function () { oidashi(false, false); },
    // 追い出し太鼓（政吉の手）：軽い撥、最後の三打の前に一拍の空白
    oidashi_ma: function () { oidashi(true, true); },
    // 古いテープの追い出し（政吉の手）：ヒスを重ね、こもった音
    oidashi_tape: function () { var t = ctx.currentTime; noise(4.2, 0.05, 5000, t, 0.4, 'highpass'); oidashi(true, true, 0.7); },
    nibandaiko: function () { var t = ctx.currentTime; for (var i = 0; i < 10; i++) drum(t + i * 0.13, i % 3 ? 0.3 : 0.45, true); },
    thud_wall: function () { var t = ctx.currentTime; noise(0.09, 0.9, 200, t, 0.7, 'lowpass'); tone(68, 0.28, 'sine', 0.55, t, 40); noise(0.25, 0.12, 420, t + 0.03, 3, 'bandpass'); },
    laugh_house: function (big) { var t = ctx.currentTime, n = big === 'big' ? 26 : 14; for (var i = 0; i < n; i++) noise(0.14, 0.05 + Math.random() * 0.12, 450 + Math.random() * 600, t + i * 0.07 + Math.random() * 0.05, 2.2); },
    laugh_big: function () { SE.laugh_house('big'); },
    applause: function () { var t = ctx.currentTime; for (var i = 0; i < 70; i++) noise(0.03, 0.06 + Math.random() * 0.12, 2500 + Math.random() * 3500, t + Math.random() * 3, 1.4, 'bandpass'); },
    flush: function () { var t = ctx.currentTime; noise(1.3, 0.16, 700, t, 0.5, 'bandpass'); noise(0.9, 0.08, 260, t + 0.3, 0.7, 'lowpass'); },
    kizuchi: function () { var t = ctx.currentTime; tone(150, 0.2, 'sine', 0.5, t, 80); noise(0.2, 0.6, 900, t, 1.2); noise(0.4, 0.3, 2500, t + 0.05, 2); for (var i = 0; i < 12; i++) noise(0.3, 0.05, 500 + Math.random() * 500, t + 0.35 + i * 0.07, 2); },
    scream_far: function () { var t = ctx.currentTime; tone(880, 0.9, 'sine', 0.09, t, 1250); tone(1250, 0.6, 'triangle', 0.04, t + 0.4, 700); noise(0.9, 0.05, 1200, t, 1, 'lowpass'); },
    fusuma: function () { var t = ctx.currentTime; noise(0.6, 0.22, 320, t, 0.6, 'lowpass'); noise(0.5, 0.05, 1600, t + 0.05, 2); },
    misu: function () { var t = ctx.currentTime; for (var i = 0; i < 6; i++) noise(0.03, 0.12, 3200 + i * 150, t + i * 0.05, 5); },
    tape: function () { var t = ctx.currentTime; noise(0.03, 0.4, 1800, t, 3); noise(0.9, 0.04, 6000, t + 0.05, 0.5, 'highpass'); },
    window_close: function () { var t = ctx.currentTime; noise(0.35, 0.18, 380, t, 0.7, 'lowpass'); noise(0.02, 0.3, 4200, t + 0.36, 4); },
    // 古賀の録音を聴く（第三話の証拠品）：20時32分の物音とアドリブの笑い → 追い出し（間あり）
    rec_0411: function () { var t = ctx.currentTime; noise(5.5, 0.03, 5000, t, 0.4, 'highpass'); SE.thud_wall(); setTimeout(function () { try { SE.laugh_house(); } catch (e) { } }, 900); setTimeout(function () { try { oidashi(true, true, 0.8); } catch (e) { } }, 2600); },
    rec_0414: function () { var t = ctx.currentTime; noise(2.5, 0.03, 5000, t, 0.4, 'highpass'); SE.thud_wall(); setTimeout(function () { try { SE.laugh_house('big'); } catch (e) { } }, 900); },
    phone_ring: function () { var t = ctx.currentTime; [0, 0.25, 1.0, 1.25].forEach(function (d) { tone(1320, 0.18, 'square', 0.05, t + d); tone(1660, 0.18, 'square', 0.03, t + d); }); }
  };
  /* 太鼓の一打（第三話）：light は細い撥（高め・短い） */
  function drum(t, v, light) {
    if (light) { tone(170, 0.22, 'sine', v, t, 80); noise(0.06, v * 0.6, 900, t, 1.2); return; }
    tone(100, 0.5, 'sine', v, t, 38); noise(0.2, v * 0.55, 170, t, 0.8, 'lowpass');
  }
  /* 追い出し：出てけ、出てけ（X x X .）×3 のあと、最後の三打。ma なら三打の前に一拍（0.42秒）の空白 */
  function oidashi(ma, light, scale) {
    var t = ctx.currentTime, b = 0.21, k = scale || 1, i, x = 0;
    for (i = 0; i < 4; i++) { drum(t + x, 0.6 * k, light); drum(t + x + b, 0.35 * k, light); drum(t + x + 2 * b, 0.55 * k, light); x += 4 * b; }
    x += ma ? 2 * b + b : 0;
    for (i = 0; i < 3; i++) drum(t + x + i * b * 1.2, 0.7 * k, light);
  }

  /* ---------- 風（連続音） ---------- */
  var windSrc = null;
  function wind(level) {
    if (!ensure()) return;
    if (!windSrc && level > 0) {
      if (!noiseBuf) noise(0.01, 0.0001, 1000);
      windSrc = ctx.createBufferSource(); windSrc.buffer = noiseBuf; windSrc.loop = true;
      var f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.7;
      var lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 0.23; lg.gain.value = 260; lfo.connect(lg); lg.connect(f.frequency); lfo.start();
      windSrc.connect(f); f.connect(windBus); windSrc.start();
      windSrc._lfo = lfo;
    }
    var t = ctx.currentTime;
    windBus.gain.cancelScheduledValues(t);
    windBus.gain.setValueAtTime(windBus.gain.value, t);
    windBus.gain.linearRampToValueAtTime(level, t + (level > 0 ? 0.8 : 0.15));
  }

  /* ---------- BGM シーケンサ（8分音符単位） ---------- */
  var NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function n2f(n) {
    var m = /^([A-G])([#b]?)(\d)$/.exec(n);
    if (!m) return 0;
    var semi = NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (parseInt(m[3], 10) + 1) * 12;
    return 440 * Math.pow(2, (semi - 69) / 12);
  }
  function parse(str) {
    var toks = str.trim().split(/\s+/).filter(function (t) { return t !== '|'; });
    var out = [];
    toks.forEach(function (t) {
      if (t === '-') { for (var j = out.length - 1; j >= 0; j--) if (out[j]) { out[j].len++; break; } out.push(null); }
      else if (t === '.') out.push(null);
      else if (t === 'X' || t === 'x') out.push({ hit: t, len: 1 });
      else out.push({ f: n2f(t), len: 1 });
    });
    return out;
  }
  var TRACKS = {
    // タイトル：三味線の独奏に、低い持続音
    title: { bpm: 76, voices: [
      { type: 'pluck', vol: 0.26, seq: 'D5 - - . A4 - - . | Bb4 - A4 - G4 - - . | D4 - G4 - A4 - Bb4 - | A4 - - - - - - . | D5 - - . Eb5 - D5 - | Bb4 - - A4 G4 - - . | A4 - Bb4 - A4 - G4 - | D4 - - - - - - .' },
      { type: 'sine', vol: 0.22, seq: 'D3 - - - - - - - | G2 - - - - - - - | Bb2 - - - - - - - | A2 - - - - - - - | D3 - - - - - - - | Eb3 - - - - - - - | C3 - - - - - - - | D3 - - - - - - -' }
    ] },
    night: { bpm: 60, voices: [
      { type: 'sine', vol: 0.18, seq: 'A3 - - - - - - - | Bb3 - - - - - - - | A3 - - - - - - - | G3 - - - - - - -' },
      { type: 'pluck', vol: 0.12, seq: '. . . . D5 - - . | . . . . . . . . | . . . . Eb5 - - . | . . . . . . . .' }
    ] },
    office: { bpm: 92, voices: [
      { type: 'triangle', vol: 0.42, seq: 'E5 - G5 - A5 - - G5 | E5 - D5 - C5 - - . | D5 - E5 - G5 - A5 - | G5 - - - - - . . | C6 - A5 - G5 - E5 - | D5 - E5 - G5 - - . | A4 - C5 - D5 - E5 D5 | C5 - - - - - . .' },
      { type: 'sine', vol: 0.3, seq: 'C3 - G3 - E3 - G3 - | A2 - E3 - C3 - E3 - | F2 - C3 - A2 - C3 - | G2 - D3 - B2 - D3 - | A2 - E3 - C3 - E3 - | F2 - C3 - A2 - C3 - | D3 - A3 - G2 - D3 - | C3 - G3 - C3 - - -' }
    ] },
    invest: { bpm: 104, voices: [
      { type: 'triangle', vol: 0.36, seq: 'A4 - C5 - E5 - D5 C5 | B4 - - . G4 - A4 - | C5 - E5 - A5 - G5 E5 | D5 - - - . . . . | F5 - E5 - D5 - C5 - | B4 - C5 - D5 - E5 - | A4 - B4 C5 B4 - G#4 - | A4 - - - . . . .' },
      { type: 'sine', vol: 0.3, seq: 'A2 . E3 . A2 . E3 . | G2 . D3 . G2 . D3 . | F2 . C3 . F2 . C3 . | E2 . B2 . E2 . B2 . | D2 . A2 . D2 . A2 . | E2 . B2 . E2 . B2 . | F2 . C3 . E2 . B2 . | A2 . E3 . A2 . . .' },
      { type: 'noise', vol: 0.05, seq: 'x . . x x . . x | x . . x x . . x | x . . x x . . x | x . . x x . . x' }
    ] },
    tension: { bpm: 84, voices: [
      { type: 'sine', vol: 0.3, seq: 'D3 - - - - - - - | Eb3 - - - - - - - | D3 - - - - - - - | C#3 - - - - - - -' },
      { type: 'pluck', vol: 0.18, seq: 'D4 . . D4 . . Eb4 . | . . . . . . . . | D4 . . D4 . . A3 . | . . . . Bb3 . A3 .' },
      { type: 'taiko', vol: 0.3, seq: 'X . . . . . . . | X . . . . . . . | X . . . . . . . | X . . . X . . .' }
    ] },
    court: { bpm: 112, voices: [
      { type: 'square', vol: 0.16, seq: 'D5 - - A5 - - D6 - | C6 - Bb5 - A5 - G5 - | F5 - - A5 - - D6 - | E6 - - - - - . . | Bb5 - - A5 - - G5 - | A5 - - F5 - - D5 - | E5 - F5 - G5 - A5 - | D5 - - - - - . .' },
      { type: 'sawtooth', vol: 0.07, seq: 'D2 D2 D3 D2 D2 D2 D3 D2 | C2 C2 C3 C2 C2 C2 C3 C2 | Bb1 Bb1 Bb2 Bb1 Bb1 Bb1 Bb2 Bb1 | A1 A1 A2 A1 A1 A1 A2 A1 | G1 G1 G2 G1 G1 G1 G2 G1 | F1 F1 F2 F1 F1 F1 F2 F1 | A1 A1 A2 A1 A1 A1 A2 A1 | D2 D2 D3 D2 A1 A1 A2 A1' },
      { type: 'taiko', vol: 0.3, seq: 'X . . . x . . . | X . . . x . x . | X . . . x . . . | X . x . X . x .' }
    ] },
    cross: { bpm: 108, voices: [
      { type: 'square', vol: 0.15, seq: 'A4 - C5 - E5 - - D5 | C5 - B4 - A4 - - - | G4 - B4 - D5 - - C5 | B4 - A4 - G#4 - - - | A4 - C5 - E5 - A5 - | G5 - F5 - E5 - D5 - | C5 - B4 - C5 - D5 - | E5 - - - - - . .' },
      { type: 'triangle', vol: 0.42, seq: 'A2 . A2 E2 A2 . A2 E2 | F2 . F2 C2 F2 . F2 C2 | G2 . G2 D2 G2 . G2 D2 | E2 . E2 B1 E2 . G#2 E2 | A2 . A2 E2 A2 . A2 E2 | F2 . F2 C2 D2 . D2 A1 | E2 . E2 B1 E2 . E2 B1 | E2 . E2 B1 E2 . E2 .' },
      { type: 'noise', vol: 0.05, seq: 'x . x . x . x x | x . x . x . x x' }
    ] },
    pursuit: { bpm: 148, voices: [
      { type: 'square', vol: 0.17, seq: 'E5 - E5 G5 - E5 B5 - | A5 - G5 - F#5 - E5 - | D5 - D5 F#5 - D5 A5 - | G5 - F#5 - E5 - D5 - | C5 - E5 - G5 - C6 - | B5 - A5 - G5 - F#5 - | E5 - F#5 - G5 - A5 - | B5 - - - B4 - - -' },
      { type: 'sawtooth', vol: 0.08, seq: 'E2 E3 E2 E3 E2 E3 E2 E3 | E2 E3 E2 E3 E2 E3 E2 E3 | D2 D3 D2 D3 D2 D3 D2 D3 | D2 D3 D2 D3 D2 D3 D2 D3 | C2 C3 C2 C3 C2 C3 C2 C3 | C2 C3 C2 C3 C2 C3 C2 C3 | A1 A2 A1 A2 B1 B2 B1 B2 | B1 B2 B1 B2 B1 B2 B1 B2' },
      { type: 'taiko', vol: 0.32, seq: 'X . x . X . x x | X . x . X . x x' }
    ] },
    sad: { bpm: 66, voices: [
      { type: 'triangle', vol: 0.42, seq: 'A4 - - C5 B4 - A4 - | E4 - - - - - . . | F4 - - A4 G4 - F4 - | E4 - - - - - . . | D4 - F4 - A4 - G4 F4 | E4 - - G4 F4 - E4 - | D4 - - E4 C4 - B3 - | A3 - - - - - . .' },
      { type: 'sine', vol: 0.3, seq: 'A2 - - - E3 - - - | C3 - - - E3 - - - | F2 - - - C3 - - - | E2 - - - B2 - - - | D3 - - - A2 - - - | C3 - - - G2 - - - | D3 - - - E2 - - - | A2 - - - - - - -' }
    ] },
    // つむじ湯の主題（三味線の独奏・都節）
    shamisen: { bpm: 70, voices: [
      { type: 'pluck', vol: 0.28, seq: 'D5 - - Eb5 D5 - A4 - | Bb4 - A4 - G4 - - . | A4 - Bb4 - D5 - Eb5 - | D5 - - - - - . . | G5 - - Eb5 D5 - Bb4 - | A4 - Bb4 A4 G4 - - . | D4 - G4 - A4 - Bb4 A4 | G4 - - - - - . .' }
    ] },
    breakdown: { bpm: 138, voices: [
      { type: 'taiko', vol: 0.45, seq: 'X . x X . x X x | X . x X . x X x | X x X x X . X . | X x X x X X X X' },
      { type: 'sawtooth', vol: 0.08, seq: 'D2 D2 D3 D2 Eb2 Eb2 Eb3 Eb2 | D2 D2 D3 D2 C2 C2 C3 C2 | D2 D2 D3 D2 Eb2 Eb2 Eb3 Eb2 | A1 A1 A2 A1 A1 A1 A2 A1' },
      { type: 'pluck', vol: 0.2, seq: 'D5 . D5 . Eb5 . D5 . | A4 . . . Bb4 . A4 . | D5 . D5 . G5 . Eb5 . | D5 . . . A4 . . .' }
    ] },
    ending: { bpm: 88, voices: [
      { type: 'triangle', vol: 0.42, seq: 'G5 - - B5 A5 - G5 - | D5 - - - E5 - F#5 - | G5 - - B5 D6 - C6 - | B5 - - - - - . . | C6 - - B5 A5 - G5 - | F#5 - - G5 A5 - D5 - | G5 - A5 - B5 - A5 - | G5 - - - - - . .' },
      { type: 'sine', vol: 0.3, seq: 'G3 - D4 - B3 - D4 - | C3 - G3 - E3 - G3 - | G3 - D4 - B3 - D4 - | E3 - B3 - G3 - B3 - | A2 - E3 - C3 - E3 - | D3 - A3 - F#3 - A3 - | C3 - G3 - D3 - A3 - | G2 - D3 - G2 - - -' },
      { type: 'pluck', vol: 0.12, seq: '. . . . D5 . . . | . . . . . . . . | . . . . B4 . . . | . . . . . . . .' }
    ] },
    /* ---- 第一話で足した曲 ---- */
    // 商店街の日常：跳ねる撥と軽い拍。主旋律の最後をわざと早く切る
    machi: { bpm: 116, voices: [
      { type: 'pluck', vol: 0.24, seq: 'C5 . E5 G5 . E5 A5 . | G5 . E5 . D5 . C5 . | D5 . E5 G5 . A5 G5 . | E5 . D5 . C5 . . . | A5 . G5 E5 . G5 A5 . | C6 . A5 . G5 . E5 . | D5 . E5 . G5 . E5 D5 | C5 . . . . . . .' },
      { type: 'sine', vol: 0.3, seq: 'C3 . . . G2 . . . | A2 . . . E2 . . . | F2 . . . C3 . . . | G2 . . . G2 . . . | A2 . . . E2 . . . | F2 . . . C3 . . . | G2 . . . G2 . . . | C3 . . . C3 . . .' },
      { type: 'noise', vol: 0.045, seq: '. . x . . . x . | . . x . . . x x | . . x . . . x . | . . x . x . . .' }
    ] },
    // 平八の本音：オルゴールのような細い高音と、低い持続音
    kura: { bpm: 60, voices: [
      { type: 'sine', vol: 0.2, seq: 'D6 . . A5 . . F#6 . | E6 . . . . . . . | D6 . . B5 . . A5 . | F#5 . . . . . . . | G5 . . B5 . . D6 . | E6 . . C#6 . . A5 . | B5 . . G5 . . E5 . | F5 . . . . . . .' },
      { type: 'triangle', vol: 0.07, seq: 'A6 . . . . . . . | . . . . C#7 . . . | . . . . . . . . | . . F#6 . . . . . | . . . . . . . . | . . . . . . A6 . | . . . . . . . . | . . . . . . . .' },
      { type: 'sine', vol: 0.22, seq: 'D3 - - - - - - - | A2 - - - - - - - | B2 - - - - - - - | F#2 - - - - - - - | G2 - - - - - - - | A2 - - - - - - - | E2 - - - - - - - | D2 - - - - - - -' }
    ] },
    // 逆転：太鼓から入り、長調の主旋律と、1小節ごとに上がる低音
    hansho: { bpm: 132, voices: [
      { type: 'taiko', vol: 0.4, seq: 'X . . . X . . . | X . . . X . x x | X . . . X . . . | X . x X . x X X' },
      { type: 'square', vol: 0.15, seq: '. . . . . . . . | D5 - E5 - F#5 - A5 - | B5 - - A5 F#5 - E5 - | D5 - - - A4 - - - | G5 - A5 - B5 - D6 - | C#6 - - B5 A5 - G5 - | F#5 - G5 - A5 - B5 - | A5 - - - - - . .' },
      { type: 'sawtooth', vol: 0.075, seq: 'D2 D3 D2 D3 D2 D3 D2 D3 | D2 D3 D2 D3 D2 D3 D2 D3 | Eb2 Eb3 Eb2 Eb3 Eb2 Eb3 Eb2 Eb3 | E2 E3 E2 E3 E2 E3 E2 E3 | G2 G3 G2 G3 G2 G3 G2 G3 | A2 A3 A2 A3 A2 A3 A2 A3 | B2 B3 B2 B3 A2 A3 A2 A3 | D2 D3 D2 D3 A1 A2 A1 A2' },
      { type: 'triangle', vol: 0.16, seq: '. . . . . . . . | . . . . . . . . | D6 . . . . . . . | . . . . . . . . | B5 . . . . . . . | . . . . . . . . | D6 . . . . . . . | A5 . . . . . . .' }
    ] },
    // 雪の夜：ほとんど音のない持続音と、ときどき落ちる高い一音
    yuki: { bpm: 50, voices: [
      { type: 'sine', vol: 0.16, seq: 'A2 - - - - - - - | A2 - - - - - - - | F2 - - - - - - - | E2 - - - - - - -' },
      { type: 'pluck', vol: 0.09, seq: '. . . . . . E6 . | . . . . . . . . | . . A5 . . . . . | . . . . . . . . ' }
    ] },
    // どんど焼きの囃子：笛（高い正弦波）と締太鼓
    /* ---- 第三話で足した曲 ---- */
    // 寄席の昼：三味線の跳ねる出囃子風と、締太鼓の軽い刻み。4小節目の終わりに必ず半拍の休み
    yose: { bpm: 120, voices: [
      { type: 'pluck', vol: 0.23, seq: 'D5 . Eb5 G5 . A5 G5 . | Bb5 . A5 G5 . Eb5 D5 . | G5 . A5 Bb5 . D6 Bb5 A5 | G5 . Eb5 D5 . A4 D5 .' },
      { type: 'triangle', vol: 0.3, seq: 'D3 . . . A2 . . . | G2 . . . D3 . . . | Eb3 . . . Bb2 . . . | A2 . . . D3 . . .' },
      { type: 'taiko', vol: 0.18, seq: '. x . x . x . x | . x . x . x . x | . x . x . x . x | X . x . X . . .' }
    ] },
    // 楽屋の影：低い持続音と、8小節に一度だけ遠い締太鼓
    rakuya: { bpm: 54, voices: [
      { type: 'sine', vol: 0.13, seq: 'D2 - - - - - - - | D2 - - - - - - - | C2 - - - - - - - | D2 - - - - - - - | D2 - - - - - - - | Eb2 - - - - - - - | D2 - - - - - - - | D2 - - - - - - -' },
      { type: 'taiko', vol: 0.12, seq: 'X . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . . .' }
    ] },
    // 最終尋問：4小節ごとに一拍まるごと全パートが休む（8小節目は二拍）
    ma: { bpm: 132, voices: [
      { type: 'square', vol: 0.14, seq: 'A5 - G5 - F5 - E5 - | D5 - E5 F5 G5 - A5 - | Bb5 - A5 - G5 - F5 - | E5 - - - D5 - . . | A5 - G5 - F5 - E5 - | D5 - F5 - E5 - D5 - | C#5 - D5 - E5 - F5 - | E5 - - - . . . .' },
      { type: 'sawtooth', vol: 0.075, seq: 'D2 D3 D2 D3 D2 D3 D2 D3 | Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 | G1 G2 G1 G2 G1 G2 G1 G2 | A1 A2 A1 A2 A1 A2 . . | D2 D3 D2 D3 D2 D3 D2 D3 | Bb1 Bb2 Bb1 Bb2 G1 G2 G1 G2 | A1 A2 A1 A2 A1 A2 A1 A2 | A1 A2 A1 A2 . . . .' },
      { type: 'taiko', vol: 0.32, seq: 'X . x X . x X x | X . x X . x X x | X . x X . x X x | X . x X . x . . | X . x X . x X x | X . x X . x X x | X . x X . x X x | X . x X . . . .' }
    ] },
    donto: { bpm: 120, voices: [
      { type: 'sine', vol: 0.2, seq: 'D5 - E5 - A5 - - G5 | A5 - Bb5 - A5 - G5 - | E5 - - D5 E5 - G5 - | A5 - - - - - . . | D6 - C6 - A5 - G5 - | A5 - G5 - E5 - D5 - | E5 - G5 - A5 - G5 E5 | D5 - - - - - . .' },
      { type: 'taiko', vol: 0.3, seq: 'x . x x x . x . | x . x x X . x . | x . x x x . x . | X . x . X . . .' }
    ] }
  };
  Object.keys(TRACKS).forEach(function (k) { TRACKS[k].voices.forEach(function (v) { v.notes = parse(v.seq); }); });

  var cur = null, step = 0, nextT = 0, timer = null;
  function schedule() {
    if (!cur || !ctx) return;
    var tr = TRACKS[cur], sd = 60 / tr.bpm / 2;
    while (nextT < ctx.currentTime + 0.2) {
      tr.voices.forEach(function (v) {
        var n = v.notes[step % v.notes.length];
        if (!n) return;
        if (v.type === 'noise') noise(0.04, v.vol, 7000, nextT, 1, 'highpass', (trackGain || bgmBus));
        else if (v.type === 'taiko') taiko(nextT, v.vol, (trackGain || bgmBus), n.hit === 'x');
        else if (v.type === 'pluck') pluck(n.f, nextT, v.vol, (trackGain || bgmBus), Math.min(1.4, sd * n.len * 1.4));
        else tone(n.f, sd * n.len * 0.95, v.type, v.vol, nextT, null, (trackGain || bgmBus));
      });
      step++; nextT += sd;
    }
  }
  var duckLevel = 1, fadeTimer = null, pauseTimer = null;
  function gainTo(v, sec) {
    if (!ctx || !trackGain) return;
    var t = ctx.currentTime, g = trackGain.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    if (sec > 0) g.linearRampToValueAtTime(v, t + sec); else g.setValueAtTime(v, t);
  }
  function startTrack(name) {
    cur = name || null; step = 0;
    if (timer) { clearInterval(timer); timer = null; }
    if (!cur || !ensure()) return;
    nextT = ctx.currentTime + 0.08;
    timer = setInterval(schedule, 50);
    schedule();
  }
  /** opt.fade（ms）：止めるときはフェードアウト、鳴らすときはフェードイン */
  function bgm(name, opt) {
    if (name && !TRACKS[name]) name = null;
    var fade = opt && opt.fade ? opt.fade / 1000 : 0;
    clearTimeout(pauseTimer); pauseTimer = null;
    if (name === cur) { if (!fadeTimer) return; }
    clearTimeout(fadeTimer); fadeTimer = null;
    if (!name) {
      if (fade > 0 && cur && ctx) {
        gainTo(0, fade);
        fadeTimer = setTimeout(function () { fadeTimer = null; startTrack(null); gainTo(duckLevel, 0); }, fade * 1000 + 30);
        return;
      }
      startTrack(null); if (ctx) gainTo(duckLevel, 0); return;
    }
    startTrack(name);
    if (!ctx) return;
    if (fade > 0) { gainTo(0, 0); gainTo(duckLevel, fade); } else gainTo(duckLevel, 0);
  }
  /** 一時的に音量を下げる（1 で元に戻す） */
  function duck(v, sec) { duckLevel = v === undefined ? 1 : v; gainTo(duckLevel, sec === undefined ? 0.06 : sec); }
  /** 一拍止めて、同じ曲を頭から（笑いの間） */
  function pause(ms) {
    if (!cur || !ctx) return;
    var name = cur;
    startTrack(null); gainTo(0, 0.03);
    clearTimeout(pauseTimer);
    pauseTimer = setTimeout(function () { pauseTimer = null; if (cur === null) { startTrack(name); gainTo(duckLevel, 0.02); } }, ms || 500);
  }

  /* ---------- 環境音（連続） ---------- */
  var ambCur = null, ambSrc = null, ambFilter = null, ambTick = null;
  var AMB = {
    snow: { type: 'lowpass', f: 380, q: 0.4, v: 0.16 },
    morning: { type: 'bandpass', f: 1800, q: 0.3, v: 0.05 },
    room: { type: 'lowpass', f: 160, q: 0.7, v: 0.22 },
    tick: { type: 'lowpass', f: 160, q: 0.7, v: 0.0, tick: true },
    // 第三話：客席の気配／夜の路地／遠い掃除機
    house: { type: 'bandpass', f: 520, q: 0.4, v: 0.06 },
    alley_night: { type: 'lowpass', f: 300, q: 0.5, v: 0.09 },
    vacuum: { type: 'bandpass', f: 240, q: 4, v: 0.05 }
  };
  function amb(name) {
    if (name && !AMB[name]) name = null;
    if (name === ambCur) return;
    ambCur = name || null;
    if (ambTick) { clearInterval(ambTick); ambTick = null; }
    if (!ensure()) return;
    var t = ctx.currentTime;
    ambBus.gain.cancelScheduledValues(t); ambBus.gain.setValueAtTime(ambBus.gain.value, t);
    if (!name) { ambBus.gain.linearRampToValueAtTime(0, t + 0.4); return; }
    var d = AMB[name];
    if (!ambSrc) {
      if (!noiseBuf) noise(0.01, 0.0001, 1000);
      ambSrc = ctx.createBufferSource(); ambSrc.buffer = noiseBuf; ambSrc.loop = true;
      ambFilter = ctx.createBiquadFilter();
      ambSrc.connect(ambFilter); ambFilter.connect(ambBus); ambSrc.start();
    }
    ambFilter.type = d.type; ambFilter.frequency.value = d.f; ambFilter.Q.value = d.q;
    ambBus.gain.linearRampToValueAtTime(d.v, t + 0.8);
    if (d.tick) ambTick = setInterval(function () { try { SE.tick(); } catch (e) { } }, 1000);
  }

  H.Sound = {
    seNames: Object.keys(SE),
    bgmNames: Object.keys(TRACKS),
    ambNames: Object.keys(AMB),
    unlock: function () { ensure(); },
    se: function (name, arg) { if (!SE[name]) return; if (!ensure()) return; try { SE[name](arg); } catch (e) { } },
    bgm: bgm,
    duck: function (v, sec) { try { duck(v, sec); } catch (e) { } },
    pause: function (ms) { try { pause(ms); } catch (e) { } },
    amb: function (name) { try { amb(name); } catch (e) { } },
    wind: function (level) { try { wind(level || 0); } catch (e) { } },
    current: function () { return cur; },
    setVolume: function (o) { Object.keys(o).forEach(function (k) { vol[k] = o[k]; }); applyVol(); },
    getVolume: function () { return { bgm: vol.bgm, se: vol.se, muted: vol.muted }; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
