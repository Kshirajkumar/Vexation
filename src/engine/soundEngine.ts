export type AnnoyingSoundType =
  | 'buzzer'
  | 'bonk'
  | 'horn'
  | 'modem'
  | 'kiss'
  | 'trombone'
  | 'boing'
  | 'siren'
  | 'squeak'
  | 'cascade';

class AnnoyingSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore autoplay restrictions before user gesture
      });
    }
    return this.ctx;
  }

  unlock(): void {
    this.ensureContext();
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  play(type: AnnoyingSoundType): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    switch (type) {
      case 'buzzer': {
        this.playTone(ctx, 'sawtooth', 145, 130, now, 0.32, 0.22);
        this.playTone(ctx, 'square', 152, 138, now, 0.32, 0.14);
        break;
      }
      case 'bonk': {
        this.playTone(ctx, 'triangle', 420, 120, now, 0.18, 0.26);
        this.playTone(ctx, 'square', 210, 95, now + 0.03, 0.14, 0.12);
        break;
      }
      case 'horn': {
        // Obnoxious two-tone clown / airhorn burst
        this.playTone(ctx, 'sawtooth', 440, 440, now, 0.15, 0.22);
        this.playTone(ctx, 'sawtooth', 554, 554, now, 0.15, 0.18);
        this.playTone(ctx, 'sawtooth', 440, 415, now + 0.18, 0.26, 0.22);
        this.playTone(ctx, 'sawtooth', 554, 520, now + 0.18, 0.26, 0.18);
        break;
      }
      case 'modem': {
        const freqs = [1200, 2400, 980, 1850, 2900, 1350];
        freqs.forEach((f, idx) => {
          this.playTone(ctx, 'square', f, f * 0.92, now + idx * 0.055, 0.05, 0.14);
        });
        break;
      }
      case 'kiss': {
        // Cringe high-pitched smooch + chime
        this.playTone(ctx, 'sine', 950, 1800, now, 0.09, 0.2);
        this.playTone(ctx, 'sine', 660, 880, now + 0.11, 0.14, 0.15);
        break;
      }
      case 'trombone': {
        const notes = [311, 293, 277, 261];
        notes.forEach((freq, i) => {
          const dur = i === 3 ? 0.38 : 0.18;
          this.playTone(ctx, 'sawtooth', freq, i === 3 ? freq - 22 : freq, now + i * 0.2, dur, 0.18);
        });
        break;
      }
      case 'boing': {
        this.playTone(ctx, 'sine', 240, 680, now, 0.22, 0.24);
        break;
      }
      case 'siren': {
        this.playTone(ctx, 'sawtooth', 620, 1180, now, 0.16, 0.2);
        this.playTone(ctx, 'sawtooth', 1180, 620, now + 0.17, 0.16, 0.2);
        this.playTone(ctx, 'sawtooth', 620, 1180, now + 0.34, 0.16, 0.2);
        break;
      }
      case 'squeak': {
        this.playTone(ctx, 'triangle', 1400, 2200, now, 0.08, 0.24);
        this.playTone(ctx, 'triangle', 1900, 1100, now + 0.09, 0.09, 0.22);
        break;
      }
      case 'cascade': {
        [520, 690, 880, 440, 1040].forEach((f, idx) => {
          this.playTone(ctx, 'square', f, f * 0.78, now + idx * 0.06, 0.07, 0.16);
        });
        break;
      }
    }
  }

  playRandomAnnoying(): AnnoyingSoundType {
    const pool: AnnoyingSoundType[] = [
      'buzzer',
      'bonk',
      'horn',
      'modem',
      'trombone',
      'boing',
      'siren',
      'squeak',
      'cascade',
    ];
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    this.play(chosen);
    return chosen;
  }

  private playTone(
    ctx: AudioContext,
    wave: OscillatorType,
    startFreq: number,
    endFreq: number,
    startTime: number,
    duration: number,
    peakGain: number
  ): void {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(startFreq, startTime);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startTime + duration);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain * 0.55, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    } catch {
      // Ignore oscillator scheduling errors in restricted contexts
    }
  }
}

export const soundEngine = new AnnoyingSoundEngine();
