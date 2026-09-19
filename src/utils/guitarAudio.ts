// Web Audio API Guitar Synthesizer (Acoustic & Electric Overdrive)
// Zero-latency, realistic guitar resonance without external audio files

class GuitarSynthesizer {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private getAudioContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  private makeDistortionCurve(amount = 25): Float32Array {
    const k = amount;
    const n_samples = 22050;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  /**
   * Electric Guitar Power Chord / Rock Crunch Strum
   * Rich E5/Aadd9 chord voiced through a warm tube overdrive simulation and speaker cabinet filter.
   */
  public async playElectricStrum(options?: { volume?: number; gainDrive?: number }): Promise<boolean> {
    if (this.isMuted) return false;

    const ctx = this.getAudioContext();
    if (!ctx) return false;

    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (ctx.state !== "running") return false;

    const baseVol = options?.volume ?? 0.32;
    const now = ctx.currentTime;

    // Electric Guitar Power Chord: Low E2 (82.4Hz), B2 (123.5Hz), E3 (164.8Hz), G#3 (207.65Hz), B3 (246.9Hz), E4 (329.6Hz)
    const frequencies = [82.41, 123.47, 164.81, 207.65, 246.94, 329.63];

    // Master bus
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(baseVol, now);
    masterGain.connect(ctx.destination);

    // Tube amplifier cabinet simulator (4x12 cab lowpass + resonance)
    const cabFilter = ctx.createBiquadFilter();
    cabFilter.type = "lowpass";
    cabFilter.frequency.setValueAtTime(3200, now);
    cabFilter.Q.setValueAtTime(2.2, now);
    cabFilter.connect(masterGain);

    // Mid-range presence punch (750Hz boost)
    const presenceFilter = ctx.createBiquadFilter();
    presenceFilter.type = "peaking";
    presenceFilter.frequency.setValueAtTime(800, now);
    presenceFilter.gain.setValueAtTime(4.5, now);
    presenceFilter.Q.setValueAtTime(1.0, now);
    presenceFilter.connect(cabFilter);

    // Tube overdrive distortion waveshaper
    const overdrive = ctx.createWaveShaper();
    overdrive.curve = this.makeDistortionCurve(options?.gainDrive ?? 30) as unknown as Float32Array<ArrayBuffer>;
    overdrive.oversample = "2x";
    overdrive.connect(presenceFilter);

    const stringSpeed = 0.028; // ~28ms fast electric down-strum

    frequencies.forEach((freq, idx) => {
      const stringTime = now + idx * stringSpeed;
      const decay = 2.4 + idx * 0.1;

      // Heavy electric guitar waveform: Sawtooth + Square for biting pickup harmonics
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, stringTime);

      const subOsc = ctx.createOscillator();
      subOsc.type = "triangle";
      subOsc.frequency.setValueAtTime(freq, stringTime);

      // String pickup gain envelope
      const stringGain = ctx.createGain();
      stringGain.gain.setValueAtTime(0, stringTime);
      stringGain.gain.linearRampToValueAtTime(0.35, stringTime + 0.006); // explosive attack
      stringGain.gain.exponentialRampToValueAtTime(0.0001, stringTime + decay);

      // Fast pick snap
      const snapOsc = ctx.createOscillator();
      snapOsc.type = "square";
      snapOsc.frequency.setValueAtTime(freq * 4, stringTime);
      const snapGain = ctx.createGain();
      snapGain.gain.setValueAtTime(0.2, stringTime);
      snapGain.gain.exponentialRampToValueAtTime(0.001, stringTime + 0.02);

      snapOsc.connect(snapGain);
      snapGain.connect(overdrive);

      osc.connect(stringGain);
      subOsc.connect(stringGain);
      stringGain.connect(overdrive);

      osc.start(stringTime);
      subOsc.start(stringTime);
      snapOsc.start(stringTime);

      osc.stop(stringTime + decay);
      subOsc.stop(stringTime + decay);
      snapOsc.stop(stringTime + 0.03);
    });

    return true;
  }

  /**
   * Acoustic Guitar Strum
   */
  public async playAcousticStrum(options?: { speed?: number; volume?: number }): Promise<boolean> {
    if (this.isMuted) return false;

    const ctx = this.getAudioContext();
    if (!ctx) return false;

    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (ctx.state !== "running") return false;

    const baseVol = options?.volume ?? 0.35;
    const speed = options?.speed ?? 0.038;
    const now = ctx.currentTime;

    const stringFrequencies = [82.41, 123.47, 164.81, 196.0, 246.94, 369.99];

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(baseVol, now);
    masterGain.connect(ctx.destination);

    const bodyFilter = ctx.createBiquadFilter();
    bodyFilter.type = "lowpass";
    bodyFilter.frequency.setValueAtTime(2600, now);
    bodyFilter.Q.setValueAtTime(1.5, now);
    bodyFilter.connect(masterGain);

    stringFrequencies.forEach((freq, idx) => {
      const stringTime = now + idx * speed;
      const decayTime = 1.8 + idx * 0.15;

      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, stringTime);

      const osc2 = ctx.createOscillator();
      osc2.type = "sawtooth";
      osc2.frequency.setValueAtTime(freq * 2, stringTime);

      const stringGain = ctx.createGain();
      stringGain.gain.setValueAtTime(0, stringTime);
      stringGain.gain.linearRampToValueAtTime(0.32, stringTime + 0.005);
      stringGain.gain.exponentialRampToValueAtTime(0.0001, stringTime + decayTime);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0, stringTime);
      overtoneGain.gain.linearRampToValueAtTime(0.12, stringTime + 0.004);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0001, stringTime + decayTime * 0.6);

      osc.connect(stringGain);
      stringGain.connect(bodyFilter);

      osc2.connect(overtoneGain);
      overtoneGain.connect(bodyFilter);

      osc.start(stringTime);
      osc2.start(stringTime);

      osc.stop(stringTime + decayTime);
      osc2.stop(stringTime + decayTime);
    });

    return true;
  }
}

export const guitarSynth = new GuitarSynthesizer();
