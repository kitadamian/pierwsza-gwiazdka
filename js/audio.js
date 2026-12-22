/* Dźwięk: autorska, proceduralna melodia świąteczna i efekty generowane
   w przeglądarce (Web Audio API). Bez plików zewnętrznych i bez praw autorskich osób trzecich. */

window.AudioEngine = (function () {
  let ctx = null;
  let musicGain = null;
  let sfxGain = null;
  let musicOn = false;
  let sfxOn = true;
  let loopTimer = null;
  let active = new Set();

  const LOOP_SECONDS = 16;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      musicGain = ctx.createGain();
      musicGain.gain.value = 0;
      musicGain.connect(ctx.destination);
      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.5;
      sfxGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return true;
  }

  function track(node) {
    active.add(node);
    node.onended = () => active.delete(node);
    return node;
  }

  function tone(freq, start, dur, type, destination, peak) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    const t0 = start;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(0.05, dur * 0.3));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
    track(osc);
  }

  function padChord(freqs, start, dur) {
    if (!ctx) return;
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 900;
      osc.type = "triangle";
      osc.frequency.value = f;
      osc.detune.value = i === 1 ? 4 : -3;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.035, start + 0.6);
      gain.gain.linearRampToValueAtTime(0.0001, start + dur);
      osc.connect(filter).connect(gain).connect(musicGain);
      osc.start(start);
      osc.stop(start + dur + 0.1);
      track(osc);
    });
  }

  // Akordy i melodia w D-moll, 4 takty po 4 uderzenia (72 BPM).
  const bars = [
    { chord: [146.83, 174.61, 220.0], melody: [[0, 293.66], [1.5, 349.23], [2.5, 440.0], [3.5, 392.0]] },
    { chord: [116.54, 146.83, 174.61], melody: [[0, 349.23], [1, 440.0], [2, 392.0], [3, 349.23]] },
    { chord: [174.61, 220.0, 261.63], melody: [[0, 440.0], [1.5, 523.25], [2.5, 440.0], [3.5, 392.0]] },
    { chord: [130.81, 164.81, 196.0], melody: [[0, 392.0], [1, 329.63], [2, 293.66], [3, 261.63]] },
  ];

  function scheduleLoop() {
    if (!ctx || !musicOn) return;
    const t = ctx.currentTime + 0.15;
    const barLength = LOOP_SECONDS / bars.length;
    bars.forEach((bar, bi) => {
      const start = t + bi * barLength;
      padChord(bar.chord, start, barLength);
      bar.melody.forEach(([beat, freq]) => {
        const when = start + (beat / 4) * barLength;
        tone(freq, when, 1.5, "sine", musicGain, 0.12);
        tone(freq * 2, when, 0.7, "sine", musicGain, 0.03);
      });
    });
    loopTimer = window.setTimeout(scheduleLoop, (LOOP_SECONDS - 0.5) * 1000);
  }

  function stopMusic() {
    musicOn = false;
    if (loopTimer) {
      clearTimeout(loopTimer);
      loopTimer = null;
    }
    if (ctx && musicGain) {
      const now = ctx.currentTime;
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.setValueAtTime(musicGain.gain.value || 0, now);
      musicGain.gain.linearRampToValueAtTime(0, now + 0.4);
      active.forEach((node) => {
        try { node.stop(now + 0.45); } catch (e) { /* już zatrzymany */ }
      });
      active.clear();
    }
  }

  function startMusic() {
    if (!ensure()) return false;
    musicOn = true;
    const now = ctx.currentTime;
    musicGain.gain.cancelScheduledValues(now);
    musicGain.gain.setValueAtTime(Math.max(musicGain.gain.value, 0.0001), now);
    musicGain.gain.linearRampToValueAtTime(0.55, now + 1.2);
    if (!loopTimer) scheduleLoop();
    return true;
  }

  function setMusic(on) {
    if (on) return startMusic();
    stopMusic();
    return false;
  }

  function setSfx(on) {
    sfxOn = !!on;
    if (sfxOn) ensure();
  }

  function effect(name) {
    if (!sfxOn || !ensure()) return;
    const now = ctx.currentTime + 0.01;
    if (name === "click") {
      tone(320, now, 0.06, "sine", sfxGain, 0.12);
    } else if (name === "correct") {
      [523.25, 659.25, 783.99].forEach((f, i) => tone(f, now + i * 0.07, 0.22, "sine", sfxGain, 0.16));
    } else if (name === "wrong") {
      tone(196, now, 0.22, "triangle", sfxGain, 0.14);
      tone(164.81, now + 0.14, 0.28, "triangle", sfxGain, 0.12);
    } else if (name === "finish") {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, now + i * 0.11, 0.4, "sine", sfxGain, 0.14));
    } else if (name === "toggle") {
      tone(440, now, 0.09, "sine", sfxGain, 0.1);
      tone(660, now + 0.08, 0.12, "sine", sfxGain, 0.09);
    }
  }

  return {
    setMusic,
    setSfx,
    effect,
    isMusicOn: () => musicOn,
    isSfxOn: () => sfxOn,
  };
})();
