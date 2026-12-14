/**
 * Synthesized Minecraft-inspired Web Audio SFX & Ambient Note Block Music Engine.
 * Zero external audio assets needed — works completely offline.
 */
class MinecraftAudioEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;
  public musicPlaying = false;
  private musicTimer: number | null = null;
  private stepIdx = 0;

  private ensureContext(forceForMusic = false): AudioContext | null {
    if (!forceForMusic && !this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playNoiseBurst(
    duration: number,
    filterFreq: number,
    filterType: BiquadFilterType,
    volume: number,
    q = 1.2,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const sampleCount = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.45));
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, t0);
    filter.Q.setValueAtTime(q, t0);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(t0);
  }

  private playTone(
    freq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t0 + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  private playPianoNote(freq: number, duration: number, volume: number, delay = 0) {
    const ctx = this.ensureContext(true);
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, t0);
    osc2.frequency.setValueAtTime(freq * 2, t0);

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, t0);
    g1.gain.linearRampToValueAtTime(volume, t0 + 0.045);
    g1.gain.exponentialRampToValueAtTime(0.0008, t0 + duration);

    g2.gain.setValueAtTime(0.0001, t0);
    g2.gain.linearRampToValueAtTime(volume * 0.16, t0 + 0.03);
    g2.gain.exponentialRampToValueAtTime(0.0005, t0 + duration * 0.55);

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(ctx.destination);
    g2.connect(ctx.destination);

    osc1.start(t0);
    osc2.start(t0);
    osc1.stop(t0 + duration + 0.05);
    osc2.stop(t0 + duration + 0.05);
  }

  public startMusic() {
    if (this.musicPlaying) return;
    this.musicPlaying = true;
    // Warm C418-inspired D-major / Lydian ambient Minecraft piano phrases
    const chords: number[][] = [
      [293.66, 369.99, 440.0, 587.33], // Dmaj
      [220.0, 329.63, 440.0, 554.37], // Amaj
      [246.94, 369.99, 493.88, 587.33], // Bm7
      [196.0, 293.66, 392.0, 493.88], // Gmaj
    ];
    const melody = [587.33, 659.25, 739.99, 880.0, 739.99, 659.25, 587.33, 493.88];

    const playStep = () => {
      if (!this.musicPlaying) return;
      const chord = chords[this.stepIdx % chords.length];
      chord.forEach((f, idx) => {
        this.playPianoNote(f, 3.6, 0.034, idx * 0.22);
      });
      if (this.stepIdx % 2 === 0) {
        const m1 = melody[(this.stepIdx * 2) % melody.length];
        const m2 = melody[(this.stepIdx * 2 + 2) % melody.length];
        this.playPianoNote(m1, 2.2, 0.028, 1.15);
        this.playPianoNote(m2, 2.5, 0.024, 1.95);
      }
      this.stepIdx++;
    };

    playStep();
    this.musicTimer = window.setInterval(playStep, 3400);
  }

  public stopMusic() {
    this.musicPlaying = false;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public playHit(group: 'stone' | 'dirt' | 'foliage' | 'wood' | 'crystal') {
    const jitter = 0.9 + Math.random() * 0.2;
    switch (group) {
      case 'stone':
        this.playNoiseBurst(0.06, 950 * jitter, 'bandpass', 0.14, 2.0);
        this.playTone(210 * jitter, 110, 0.055, 'triangle', 0.12);
        break;
      case 'dirt':
        this.playNoiseBurst(0.08, 420 * jitter, 'lowpass', 0.18, 0.9);
        this.playTone(120 * jitter, 65, 0.06, 'sine', 0.1);
        break;
      case 'foliage':
        this.playNoiseBurst(0.075, 1900 * jitter, 'bandpass', 0.12, 1.4);
        break;
      case 'wood':
        this.playTone(175 * jitter, 95, 0.07, 'square', 0.07);
        this.playNoiseBurst(0.05, 620 * jitter, 'bandpass', 0.12, 1.8);
        break;
      case 'crystal':
        this.playTone(1120 * jitter, 1480 * jitter, 0.08, 'sine', 0.09);
        this.playNoiseBurst(0.045, 2200 * jitter, 'highpass', 0.08, 1.5);
        break;
    }
  }

  public playBreak(group: 'stone' | 'dirt' | 'foliage' | 'wood' | 'crystal') {
    const jitter = 0.88 + Math.random() * 0.24;
    switch (group) {
      case 'stone':
        this.playNoiseBurst(0.14, 720 * jitter, 'bandpass', 0.24, 1.2);
        this.playTone(185 * jitter, 60, 0.12, 'sawtooth', 0.1);
        break;
      case 'dirt':
        this.playNoiseBurst(0.15, 360 * jitter, 'lowpass', 0.26, 0.8);
        this.playTone(110 * jitter, 45, 0.11, 'triangle', 0.14);
        break;
      case 'foliage':
        this.playNoiseBurst(0.14, 1650 * jitter, 'bandpass', 0.2, 1.0);
        break;
      case 'wood':
        this.playTone(160 * jitter, 70, 0.12, 'square', 0.1);
        this.playNoiseBurst(0.12, 540 * jitter, 'bandpass', 0.2, 1.4);
        break;
      case 'crystal':
        this.playTone(1240 * jitter, 1960 * jitter, 0.14, 'sine', 0.12);
        this.playTone(880 * jitter, 1320 * jitter, 0.12, 'triangle', 0.08, 0.03);
        this.playNoiseBurst(0.1, 2600, 'highpass', 0.12);
        break;
    }
  }

  public playPlace() {
    this.playTone(140, 220, 0.075, 'triangle', 0.13);
    this.playNoiseBurst(0.06, 520, 'lowpass', 0.14);
  }

  public playXp() {
    const base = 760 + Math.random() * 240;
    this.playTone(base, base * 1.25, 0.11, 'sine', 0.085);
  }

  public playClick() {
    this.playTone(460, 320, 0.04, 'square', 0.055);
  }

  public playTeleport() {
    this.playTone(320, 880, 0.2, 'sine', 0.09);
    this.playTone(480, 1280, 0.18, 'triangle', 0.06, 0.05);
  }

  public playCommand() {
    this.playTone(620, 920, 0.07, 'square', 0.05);
    this.playTone(920, 1180, 0.08, 'square', 0.04, 0.06);
  }

  public playFireworkLaunch() {
    this.playTone(420, 1360, 0.34, 'sine', 0.055);
    this.playNoiseBurst(0.28, 2200, 'bandpass', 0.07, 2.2);
  }

  public playFireworkBurst() {
    this.playNoiseBurst(0.22, 680, 'lowpass', 0.22, 0.7);
    this.playNoiseBurst(0.16, 2600, 'highpass', 0.11, 1.5, 0.06);
    this.playTone(220, 65, 0.18, 'triangle', 0.12);
  }

  public playAdvancement() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.playTone(f, f * 1.01, 0.22, 'triangle', 0.09, i * 0.08);
    });
  }
}

export const mcAudio = new MinecraftAudioEngine();
