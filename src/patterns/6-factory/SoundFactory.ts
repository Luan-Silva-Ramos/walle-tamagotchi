/**
 * PADRÃO: FACTORY
 *
 * Único lugar do sistema que sabe qual classe concreta corresponde a cada tipo de som.
 * Quem pede um som informa apenas o tipo ('metalico'), sem usar `new`.
 * Para criar um som novo: o tipo em SoundType, uma classe em effects.ts e uma linha no catálogo.
 */
import type { SoundType } from '../../core/types';
import type { SoundEffect } from './SoundEffect';
import {
  BatteryAlertSound, DeniedSound, HappyBeepSound,
  MetalClangSound, OverheatAlarmSound, ShutdownSound,
} from './effects';

export class SoundFactory {
  private readonly catalogo: Record<SoundType, new () => SoundEffect> = {
    'bipe-feliz': HappyBeepSound,
    'alerta-bateria': BatteryAlertSound,
    'metalico': MetalClangSound,
    'desligamento': ShutdownSound,
    'alarme': OverheatAlarmSound,
    'negado': DeniedSound,
  };

  criar(tipo: SoundType): SoundEffect {
    return new this.catalogo[tipo]();
  }
}
