/**
 * Synthesized Minecraft-inspired Web Audio SFX engine.
 * Zero external audio assets needed — works offline and cleanly handles mute toggling.
 */
class MinecraftAudioEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
    q = 1.2
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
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
    filter.frequency.setValueAtTime(filterFreq, ctx.currentTime);
    filter.Q.setValueAtTime(q, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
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
    osc.stop(t0 + duration + 0.01);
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

  public playAdvancement() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.playTone(f, f * 1.01, 0.22, 'triangle', 0.09, i * 0.08);
    });
  }
}

export const mcAudio = new MinecraftAudioEngine();
