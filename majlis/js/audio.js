// Zero-dependency Web Audio API synthesizer with Hijaz/Pentatonic oud-like warmth

class AudioController {
  constructor() {
    this.ctx = null;
    this.muted = false;
    try {
      this.muted = localStorage.getItem('majlis_muted') === '1';
    } catch (_) {}
  }

  unlock() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!this.ctx) {
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    } catch (_) {}
  }

  toggleMute() {
    this.muted = !this.muted;
    try {
      localStorage.setItem('majlis_muted', this.muted ? '1' : '0');
    } catch (_) {}
    if (!this.muted) this.unlock();
    return this.muted;
  }

  _note(freq, startOffset = 0, duration = 0.25, type = 'triangle', volume = 0.14) {
    try {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime + startOffset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  }

  join() {
    this.unlock();
    // Warm D Hijaz / Maqam ascending pluck
    this._note(293.66, 0, 0.18, 'triangle', 0.13);
    this._note(369.99, 0.07, 0.2, 'triangle', 0.14);
    this._note(440.0, 0.14, 0.3, 'sine', 0.16);
  }

  tap() {
    this.unlock();
    this._note(523.25, 0, 0.09, 'sine', 0.09);
  }

  lockIn() {
    this.unlock();
    this._note(440.0, 0, 0.12, 'triangle', 0.11);
    this._note(587.33, 0.06, 0.2, 'triangle', 0.14);
  }

  tick(urgent = false) {
    this.unlock();
    this._note(urgent ? 880 : 660, 0, 0.07, 'sine', urgent ? 0.09 : 0.05);
  }

  actIntro() {
    this.unlock();
    const notes = [293.66, 369.99, 440.0, 587.33];
    notes.forEach((f, i) => this._note(f, i * 0.09, 0.42, 'triangle', 0.13));
  }

  reveal() {
    this.unlock();
    this._note(329.63, 0, 0.22, 'triangle', 0.13);
    this._note(440.0, 0.08, 0.28, 'triangle', 0.15);
    this._note(554.37, 0.16, 0.45, 'sine', 0.16);
  }

  fooled() {
    this.unlock();
    this._note(392.0, 0, 0.14, 'triangle', 0.12);
    this._note(523.25, 0.09, 0.25, 'sine', 0.15);
  }

  correct() {
    this.unlock();
    [440.0, 554.37, 659.25, 880.0].forEach((f, i) => {
      this._note(f, i * 0.07, 0.34, 'triangle', 0.14);
    });
  }

  wrong() {
    this.unlock();
    this._note(220.0, 0, 0.2, 'sine', 0.12);
    this._note(185.0, 0.12, 0.28, 'sine', 0.1);
  }

  victory() {
    this.unlock();
    const fanfare = [293.66, 369.99, 440.0, 587.33, 440.0, 587.33, 739.99, 880.0];
    fanfare.forEach((f, i) => {
      this._note(f, i * 0.1, i === fanfare.length - 1 ? 0.85 : 0.3, 'triangle', 0.16);
    });
  }
}

export const AudioFX = new AudioController();
