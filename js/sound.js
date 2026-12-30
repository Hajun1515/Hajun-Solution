// Mesin Efek Suara Sintetis (Web Audio API) - Nol Aset Eksternal
window.SFX = (function() {
  let ctx = null;
  let muted = localStorage.getItem('jadwal2027-muted') === 'true';

  function init() {
    if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function playTone(freq, type, duration, vol = 0.12, delay = 0, slideTo = null) {
    if (muted) return;
    const c = init();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted() { return muted; },
    toggleMute() {
      muted = !muted;
      localStorage.setItem('jadwal2027-muted', muted);
      if (!muted) this.click();
      return muted;
    },
    click() {
      playTone(620, 'sine', 0.06, 0.08, 0, 420);
    },
    tab() {
      playTone(260, 'triangle', 0.12, 0.07, 0, 480);
    },
    check() {
      playTone(523.25, 'sine', 0.12, 0.12, 0, 783.99);
      playTone(1046.5, 'sine', 0.18, 0.09, 0.06);
    },
    uncheck() {
      playTone(440, 'sine', 0.12, 0.08, 0, 293.66);
    },
    completeAll() {
      // Fanfare arpeggio C5 - E5 - G5 - C6
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((n, i) => playTone(n, 'triangle', 0.35, 0.14, i * 0.08));
    },
    save() {
      playTone(587.33, 'sine', 0.15, 0.1, 0);
      playTone(880.00, 'sine', 0.25, 0.12, 0.09);
    },
    pomodoroStart() {
      playTone(440, 'sine', 0.12, 0.1, 0);
      playTone(554.37, 'sine', 0.16, 0.1, 0.08);
    },
    pomodoroDone() {
      // Bel lembut 3 ketukan
      [880, 1108.73, 1318.51].forEach((f, i) => {
        playTone(f, 'sine', 0.5, 0.15, i * 0.18);
      });
    }
  };
})();
