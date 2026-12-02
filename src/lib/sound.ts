"use client";

export type SoundStyle = "Original" | "Soft" | "Arcade";
type SoundKind = "click" | "lift" | "drop" | "tab" | "close" | "meow" | "preview";

interface SoundPrefs {
  enabled: boolean;
  volume: number;
  style: SoundStyle;
}

const STORAGE_KEY = "sumit-sound-prefs-v1";

class PortfolioAudioEngine {
  private ctx: AudioContext | null = null;
  private prefs: SoundPrefs = {
    enabled: true,
    volume: 75,
    style: "Original",
  };
  private loaded = false;

  public load(): SoundPrefs {
    if (this.loaded || typeof window === "undefined") return this.prefs;
    this.loaded = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SoundPrefs>;
        this.prefs = {
          enabled: typeof parsed.enabled === "boolean" ? parsed.enabled : true,
          volume:
            typeof parsed.volume === "number"
              ? Math.max(0, Math.min(100, parsed.volume))
              : 75,
          style:
            parsed.style === "Soft" || parsed.style === "Arcade"
              ? parsed.style
              : "Original",
        };
      }
    } catch {
      // Ignore storage errors
    }
    return this.prefs;
  }

  private save(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.prefs));
    } catch {
      // Ignore storage errors
    }
  }

  public getPrefs(): SoundPrefs {
    return this.load();
  }

  public setEnabled(enabled: boolean): void {
    this.load();
    this.prefs.enabled = enabled;
    this.save();
    if (enabled) {
      this.play("click");
    }
  }

  public setVolume(volume: number): void {
    this.load();
    this.prefs.volume = Math.max(0, Math.min(100, volume));
    this.save();
  }

  public setStyle(style: SoundStyle): void {
    this.load();
    this.prefs.style = style;
    this.save();
    this.play("preview");
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public play(kind: SoundKind): void {
    this.load();
    if (!this.prefs.enabled || this.prefs.volume <= 0) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const master = (this.prefs.volume / 100) * 0.1;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const style = this.prefs.style;
    const waveform: OscillatorType =
      style === "Arcade" ? "square" : style === "Soft" ? "sine" : "triangle";
    osc.type = waveform;

    if (kind === "meow") {
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.06);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.18);
      gain.gain.setValueAtTime(master * 0.75, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
      return;
    }

    if (kind === "preview") {
      osc.frequency.setValueAtTime(style === "Arcade" ? 587 : 440, now);
      osc.frequency.exponentialRampToValueAtTime(
        style === "Arcade" ? 880 : 660,
        now + 0.09,
      );
      gain.gain.setValueAtTime(master * 0.8, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
      return;
    }

    const freqMap: Record<Exclude<SoundKind, "meow" | "preview">, [number, number]> = {
      lift: [320, 540],
      drop: [460, 240],
      tab: [560, 390],
      close: [280, 170],
      click: [480, 300],
    };

    const [f1, f2] = freqMap[kind];
    const mult = style === "Soft" ? 0.78 : style === "Arcade" ? 1.25 : 1;
    osc.frequency.setValueAtTime(f1 * mult, now);
    osc.frequency.exponentialRampToValueAtTime(f2 * mult, now + 0.045);

    gain.gain.setValueAtTime(master * (style === "Arcade" ? 0.45 : 0.7), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }
}

export const soundEngine = new PortfolioAudioEngine();
