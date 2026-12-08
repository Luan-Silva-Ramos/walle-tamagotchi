/** Produtos concretos. */
import { nota, type SoundEffect } from './SoundEffect';

export class HappyBeepSound implements SoundEffect {
  tocar(c: AudioContext, t: number): void {
    nota(c, t, 0.12, 520, 880);
    nota(c, t + 0.14, 0.18, 780, 1300);
  }
}

export class BatteryAlertSound implements SoundEffect {
  tocar(c: AudioContext, t: number): void {
    [0, 0.28, 0.56].forEach((d) => nota(c, t + d, 0.18, 440, 330, 'square', 0.08));
  }
}

export class MetalClangSound implements SoundEffect {
  tocar(c: AudioContext, t: number): void {
    // Frequências não harmônicas soam como metal sendo amassado.
    [180, 463, 811, 1327].forEach((f) => nota(c, t, 0.35, f, f * 0.9, 'triangle', 0.09));
    nota(c, t, 0.25, 90, 40, 'sawtooth', 0.12);
  }
}

export class ShutdownSound implements SoundEffect {
  tocar(c: AudioContext, t: number): void {
    nota(c, t, 1.3, 600, 40, 'sawtooth', 0.1);
  }
}

export class OverheatAlarmSound implements SoundEffect {
  tocar(c: AudioContext, t: number): void {
    [950, 700, 950, 700].forEach((f, i) => nota(c, t + i * 0.22, 0.2, f, f, 'square', 0.07));
  }
}

export class DeniedSound implements SoundEffect {
  tocar(c: AudioContext, t: number): void {
    nota(c, t, 0.14, 160, 140, 'square', 0.09);
    nota(c, t + 0.18, 0.2, 120, 100, 'square', 0.09);
  }
}
