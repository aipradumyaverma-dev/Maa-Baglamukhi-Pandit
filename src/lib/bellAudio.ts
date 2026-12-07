/**
 * Synthesizes an authentic Hindu temple brass bell chime (घंटी नाद)
 * using Web Audio API with multi-tone harmonic resonance, transient strike,
 * and long soothing acoustic decay.
 */
class TempleBellSound {
  private ctx: AudioContext | null = null;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public ring() {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      // Fundamental frequencies of an authentic sanctum brass bell (approx 587Hz D5 with harmonics)
      const frequencies = [587.33, 880.0, 1174.66, 1760.0, 2349.32, 3520.0];
      const gains = [0.45, 0.28, 0.2, 0.12, 0.08, 0.04];
      const decays = [3.2, 2.5, 2.0, 1.4, 0.9, 0.5];

      // Master output gain
      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0.7, now);
      masterGain.connect(this.ctx.destination);

      frequencies.forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq + (Math.random() * 2 - 1), now);

        gain.gain.setValueAtTime(0, now);
        // Instant sharp attack
        gain.gain.linearRampToValueAtTime(gains[i], now + 0.008);
        // Exponential lingering decay
        gain.gain.exponentialRampToValueAtTime(0.0001, now + decays[i]);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        osc.stop(now + decays[i]);
      });
    } catch (e) {
      console.warn('Audio chime notice:', e);
    }
  }
}

export const templeBell = new TempleBellSound();
