class SoundManager {
  private ctx: AudioContext | null = null;
  private enabled = false;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem('portfolio_sound_enabled');
        this.enabled = saved === 'true';
      } catch {
        this.enabled = false;
      }
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(next: boolean): void {
    this.enabled = next;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('portfolio_sound_enabled', String(next));
      } catch {
        // Ignore storage restrictions
      }
    }
    if (next) {
      this.playTone(580, 0.07, 'sine', 0.07);
      setTimeout(() => this.playTone(840, 0.08, 'triangle', 0.06), 60);
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.06,
    endFreq?: number
  ): void {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick(): void {
    this.playTone(520, 0.045, 'triangle', 0.05, 340);
  }

  playHover(): void {
    this.playTone(720, 0.025, 'sine', 0.02, 780);
  }

  playCharacterBoop(): void {
    this.playTone(360, 0.09, 'sine', 0.07, 680);
    setTimeout(() => this.playTone(740, 0.08, 'triangle', 0.05, 920), 65);
  }

  playCatchCoffee(): void {
    this.playTone(587.33, 0.08, 'sine', 0.07, 880);
  }

  playCatchIdea(): void {
    this.playTone(659.25, 0.07, 'triangle', 0.07);
    setTimeout(() => this.playTone(880, 0.08, 'triangle', 0.06), 55);
    setTimeout(() => this.playTone(1174.66, 0.11, 'sine', 0.06), 110);
  }

  playHitRevision(): void {
    this.playTone(190, 0.16, 'sawtooth', 0.05, 95);
  }

  playGameOver(): void {
    this.playTone(440, 0.12, 'triangle', 0.06, 330);
    setTimeout(() => this.playTone(330, 0.18, 'triangle', 0.06, 220), 120);
  }

  playSuccess(): void {
    this.playTone(523.25, 0.08, 'sine', 0.06);
    setTimeout(() => this.playTone(659.25, 0.08, 'sine', 0.06), 70);
    setTimeout(() => this.playTone(783.99, 0.12, 'sine', 0.06), 140);
  }
}

export const sound = new SoundManager();
