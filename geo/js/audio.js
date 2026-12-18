// Zero-dependency Web Audio API synthesizer with warm marimba/brass expedition tones

class AudioController {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this._unlockHooksBound = false;
    this._cueCounts = { warningAlarm: 0, tick: 0, tickUrgent: 0, timeUp: 0 };
    try {
      this.muted = localStorage.getItem('pinpoint_muted') === '1';
    } catch (_) {}
    this._bindGlobalUnlock();
    this._syncDomState();
  }

  _syncDomState() {
    try {
      if (typeof document === 'undefined' || !document.documentElement?.dataset) return;
      document.documentElement.dataset.audioState = this.ctx ? this.ctx.state : 'idle';
    } catch (_) {}
  }

  _recordCue(name) {
    try {
      this._cueCounts[name] = (this._cueCounts[name] || 0) + 1;
      if (typeof document === 'undefined' || !document.documentElement?.dataset) return;
      document.documentElement.dataset.lastAudioCue = name;
      document.documentElement.dataset.audioCues = Object.entries(this._cueCounts)
        .filter(([, n]) => n > 0)
        .map(([k, n]) => `${k}:${n}`)
        .join(',');
    } catch (_) {}
  }

  _bindGlobalUnlock() {
    if (this._unlockHooksBound) return;
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
    this._unlockHooksBound = true;
    const onGesture = () => this.unlock();
    window.addEventListener('pointerdown', onGesture, { passive: true });
    window.addEventListener('touchstart', onGesture, { passive: true });
    window.addEventListener('keydown', onGesture, { passive: true });
  }

  unlock() {
    try {
      const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
      if (!AC) return;
      if (!this.ctx) {
        this.ctx = new AC();
        this.ctx.onstatechange = () => this._syncDomState();
      }
      this._syncDomState();
      if (this.ctx.state === 'suspended') {
        this.ctx
          .resume()
          .then(() => this._syncDomState())
          .catch(() => {});
      }
    } catch (_) {}
  }

  toggleMute() {
    this.muted = !this.muted;
    try {
      localStorage.setItem('pinpoint_muted', this.muted ? '1' : '0');
    } catch (_) {}
    if (!this.muted) {
      this.unlock();
      this.tap();
    }
    return this.muted;
  }

  _withRunningContext(fn) {
    try {
      if (this.muted) return;
      const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
      if (!AC) return;
      if (!this.ctx) {
        this.ctx = new AC();
        this.ctx.onstatechange = () => this._syncDomState();
      }
      this._syncDomState();
      if (this.ctx.state === 'running') {
        fn(this.ctx);
      } else if (this.ctx.state === 'suspended') {
        this.ctx
          .resume()
          .then(() => {
            this._syncDomState();
            if (!this.muted && this.ctx?.state === 'running') {
              fn(this.ctx);
            }
          })
          .catch(() => {});
      }
    } catch (_) {}
  }

  _scheduleNote(ctx, freq, startOffset = 0, duration = 0.24, type = 'triangle', volume = 0.13) {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  _note(freq, startOffset = 0, duration = 0.24, type = 'triangle', volume = 0.13) {
    this._withRunningContext((ctx) => {
      try {
        this._scheduleNote(ctx, freq, startOffset, duration, type, volume);
      } catch (_) {}
    });
  }

  join() {
    this.unlock();
    this._note(392.0, 0, 0.16, 'triangle', 0.12);
    this._note(493.88, 0.07, 0.18, 'triangle', 0.13);
    this._note(587.33, 0.14, 0.28, 'sine', 0.15);
  }

  tap() {
    this.unlock();
    this._note(523.25, 0, 0.08, 'sine', 0.08);
  }

  pinDrop() {
    this.unlock();
    this._note(440.0, 0, 0.09, 'sine', 0.1);
    this._note(659.25, 0.04, 0.12, 'triangle', 0.11);
  }

  lockIn() {
    this.unlock();
    this._note(493.88, 0, 0.11, 'triangle', 0.12);
    this._note(739.99, 0.06, 0.2, 'triangle', 0.14);
  }

  warningAlarm() {
    this._recordCue('warningAlarm');
    this.unlock();
    [0, 0.2].forEach((offset) => {
      this._note(880.0, offset, 0.18, 'triangle', 0.24);
      this._note(1318.51, offset, 0.18, 'sine', 0.16);
    });
  }

  tick(urgent = false) {
    this._recordCue(urgent ? 'tickUrgent' : 'tick');
    this.unlock();
    if (urgent) {
      this._note(1046.5, 0, 0.09, 'triangle', 0.24);
      this._note(1318.51, 0.11, 0.11, 'triangle', 0.24);
    } else {
      this._note(783.99, 0, 0.09, 'triangle', 0.15);
      this._note(1174.66, 0, 0.06, 'sine', 0.07);
    }
  }

  timeUp() {
    this._recordCue('timeUp');
    this.unlock();
    [
      [880.0, 0],
      [659.25, 0.14],
      [440.0, 0.28]
    ].forEach(([freq, offset]) => {
      this._note(freq, offset, 0.22, 'triangle', 0.26);
      this._note(freq * 1.5, offset, 0.18, 'sine', 0.14);
    });
  }

  roundStart() {
    this.unlock();
    [329.63, 440.0, 523.25, 659.25].forEach((f, i) => {
      this._note(f, i * 0.08, 0.34, 'triangle', 0.12);
    });
  }

  reveal() {
    this.unlock();
    this._note(349.23, 0, 0.2, 'triangle', 0.12);
    this._note(440.0, 0.08, 0.24, 'triangle', 0.14);
    this._note(587.33, 0.16, 0.4, 'sine', 0.16);
  }

  closestWin() {
    this.unlock();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this._note(f, i * 0.065, 0.3, 'triangle', 0.13);
    });
  }

  victory() {
    this.unlock();
    const fanfare = [392.0, 493.88, 587.33, 783.99, 587.33, 783.99, 987.77, 1174.66];
    fanfare.forEach((f, i) => {
      this._note(f, i * 0.095, i === fanfare.length - 1 ? 0.85 : 0.28, 'triangle', 0.15);
    });
  }
}

export const AudioFX = new AudioController();
