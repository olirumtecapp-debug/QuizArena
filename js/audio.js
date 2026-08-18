/**
 * Quiz Arena - Audio Synthesizer Engine (Web Audio API)
 * Procedural retro/arcade audio synthesis for instant zero-latency sound effects.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.musicEnabled = true;
    this.isMuted = false;
    this.bgmOsc1 = null;
    this.bgmOsc2 = null;
    this.bgmGain = null;
    this.bgmTimer = null;
    this.isBgmPlaying = false;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  ensureContext() {
    this.init();
    return this.ctx && this.sfxEnabled && !this.isMuted;
  }

  playTone(freq, type = 'sine', duration = 0.15, gainVal = 0.2, pitchBend = null) {
    if (!this.ensureContext()) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (pitchBend) {
        osc.frequency.exponentialRampToValueAtTime(pitchBend, now + duration);
      }

      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }

  playClick() {
    if (!this.ensureContext()) return;
    this.playTone(850, 'triangle', 0.04, 0.15, 600);
  }

  playPop() {
    if (!this.ensureContext()) return;
    this.playTone(400, 'sine', 0.08, 0.2, 900);
  }

  playCorrect() {
    if (!this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((note, i) => {
      setTimeout(() => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.25);
      }, i * 65);
    });
  }

  playWrong() {
    if (!this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const notes = [280, 220, 160];
    notes.forEach((note, i) => {
      setTimeout(() => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(note, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.18);
      }, i * 80);
    });
  }

  playWheelTick(pitch = 600) {
    if (!this.ensureContext()) return;
    this.playTone(pitch, 'triangle', 0.03, 0.12, pitch * 0.8);
  }

  playWheelStop() {
    if (!this.ensureContext()) return;
    this.playTone(450, 'square', 0.1, 0.2, 800);
    setTimeout(() => this.playTone(900, 'sine', 0.3, 0.25), 100);
  }

  playCoin() {
    if (!this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, now); // B5
    osc.frequency.setValueAtTime(1318.51, now + 0.07); // E6
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  playFanfare() {
    if (!this.ensureContext()) return;
    const chords = [
      [523.25, 659.25], // C - E
      [587.33, 739.99], // D - F#
      [659.25, 783.99], // E - G
      [783.99, 1046.50] // G - C
    ];
    chords.forEach((chord, i) => {
      setTimeout(() => {
        if (!this.ctx) return;
        chord.forEach(f => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, this.ctx.currentTime);
          gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + (i === 3 ? 0.6 : 0.2));
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start();
          osc.stop(this.ctx.currentTime + (i === 3 ? 0.6 : 0.2));
        });
      }, i * 110);
    });
  }

  playLevelUp() {
    if (!this.ensureContext()) return;
    const arpeggio = [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760];
    arpeggio.forEach((f, idx) => {
      setTimeout(() => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.3);
      }, idx * 60);
    });
  }

  playTimerTick(isUrgent = false) {
    if (!this.ensureContext()) return;
    if (isUrgent) {
      this.playTone(880, 'square', 0.08, 0.2, 440);
    } else {
      this.playTone(520, 'sine', 0.04, 0.08);
    }
  }

  playPowerup() {
    if (!this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.25);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  playCombo(level = 2) {
    if (!this.ensureContext()) return;
    const baseFreq = 400 + (level * 120);
    this.playTone(baseFreq, 'triangle', 0.18, 0.22, baseFreq * 1.5);
  }

  playChestRumble() {
    if (!this.ensureContext()) return;
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        this.playTone(100 + (i * 20), 'sawtooth', 0.09, 0.18, 80);
      }, i * 90);
    }
  }

  playChestOpen() {
    if (!this.ensureContext()) return;
    this.playTone(300, 'square', 0.15, 0.2, 900);
    setTimeout(() => {
      this.playFanfare();
    }, 120);
  }

  startAmbientBgm() {
    if (!this.musicEnabled || this.isMuted) return;
    this.init();
    if (!this.ctx || this.isBgmPlaying) return;
    this.isBgmPlaying = true;

    // A pleasant soft ambient synth chord progression
    const progression = [
      [261.63, 329.63, 392.00], // C
      [220.00, 261.63, 329.63], // Am
      [174.61, 220.00, 261.63], // F
      [196.00, 246.94, 293.66]  // G
    ];

    let chordIdx = 0;
    const playChord = () => {
      if (!this.isBgmPlaying || !this.musicEnabled || this.isMuted || !this.ctx) return;
      const chord = progression[chordIdx % progression.length];
      chordIdx++;

      chord.forEach(freq => {
        try {
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.015, now + 0.8);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 3.3);
        } catch (e) {}
      });

      this.bgmTimer = setTimeout(playChord, 3200);
    };

    playChord();
  }

  stopAmbientBgm() {
    this.isBgmPlaying = false;
    if (this.bgmTimer) {
      clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  setSfx(enabled) {
    this.sfxEnabled = enabled;
  }

  setMusic(enabled) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startAmbientBgm();
    } else {
      this.stopAmbientBgm();
    }
  }
}

window.soundEngine = new SoundEngine();
