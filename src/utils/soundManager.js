// Web Audio API-based sound manager - generates sounds programmatically
// No external mp3 files needed

class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicPlaying = false;
    this.musicInterval = null;
    this.initialized = false;
  }

  getContext() {
    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  init() {
    if (this.initialized) return;
    try {
      this.getContext();
      this.initialized = true;
    } catch (e) {
      console.warn('Web Audio API not supported');
    }
  }

  // -- Tone generators --

  playTone(freq, duration, type = 'sine', volume = 0.3, delay = 0) {
    if (this.muted) return;
    try {
      const ctx = this.getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration);
    } catch (e) {}
  }

  playNoise(duration, volume = 0.1, delay = 0) {
    if (this.muted) return;
    try {
      const ctx = this.getContext();
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.5;
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(ctx.currentTime + delay);
    } catch (e) {}
  }

  // -- Named sounds --

  play(soundName) {
    if (!this.initialized) this.init();
    if (this.muted) return;

    switch (soundName) {
      case 'click':
        this.playTone(800, 0.08, 'sine', 0.15);
        this.playTone(1000, 0.06, 'sine', 0.1, 0.03);
        break;

      case 'success':
        this.playTone(523, 0.12, 'sine', 0.12);
        this.playTone(659, 0.12, 'sine', 0.1, 0.1);
        this.playTone(784, 0.18, 'sine', 0.08, 0.18);
        break;

      case 'wrong':
        this.playTone(300, 0.15, 'sawtooth', 0.15);
        this.playTone(250, 0.25, 'sawtooth', 0.12, 0.12);
        break;

      case 'levelComplete':
        this.playTone(523, 0.12, 'sine', 0.25);
        this.playTone(659, 0.12, 'sine', 0.25, 0.1);
        this.playTone(784, 0.12, 'sine', 0.25, 0.2);
        this.playTone(1047, 0.35, 'sine', 0.3, 0.3);
        break;

      case 'badgeUnlock':
        this.playTone(880, 0.1, 'sine', 0.2);
        this.playTone(1108, 0.1, 'sine', 0.2, 0.08);
        this.playTone(1320, 0.1, 'sine', 0.25, 0.16);
        this.playTone(1760, 0.3, 'triangle', 0.3, 0.24);
        break;

      case 'finalVictory':
        [523, 587, 659, 784, 880, 1047].forEach((freq, i) => {
          this.playTone(freq, 0.2, 'sine', 0.2, i * 0.12);
          this.playTone(freq * 1.5, 0.15, 'triangle', 0.1, i * 0.12 + 0.05);
        });
        this.playTone(1047, 0.8, 'sine', 0.3, 0.72);
        break;

      default:
        this.playTone(600, 0.08, 'sine', 0.1);
        break;
    }
  }

  startMusic() {
    if (!this.initialized) this.init();
    if (this.muted || this.musicPlaying) return;

    this.musicPlaying = true;
    const notes = [
      { freq: 261, dur: 0.4 },
      { freq: 329, dur: 0.4 },
      { freq: 392, dur: 0.4 },
      { freq: 329, dur: 0.4 },
      { freq: 349, dur: 0.4 },
      { freq: 440, dur: 0.4 },
      { freq: 392, dur: 0.4 },
      { freq: 329, dur: 0.4 },
    ];
    let noteIndex = 0;

    const playNext = () => {
      if (!this.musicPlaying || this.muted) return;
      const note = notes[noteIndex % notes.length];
      this.playTone(note.freq, note.dur * 0.8, 'sine', 0.06);
      this.playTone(note.freq / 2, note.dur * 0.8, 'triangle', 0.03);
      noteIndex++;
    };

    playNext();
    this.musicInterval = setInterval(playNext, 500);
  }

  stopMusic() {
    this.musicPlaying = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopMusic();
    }
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }
}

const soundManager = new SoundManager();
export default soundManager;
