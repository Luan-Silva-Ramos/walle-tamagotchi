import type { RobotStats, Vitals } from '../../core/types';
import type { RechargeStrategy } from './RechargeStrategy';

/** Recarrega pouco, resfria bastante e corta pela metade o gasto ao trabalhar. */
export class ModoEconomiaStrategy implements RechargeStrategy {
  readonly id = 'economia';
  readonly nome = 'Modo Economia';
  readonly geraCalor = false;
  readonly fatorConsumo = 0.5;

  calcular(stats: RobotStats): Partial<Vitals> {
    return { bateria: 6 + stats.bonusSolar / 2, temperatura: -20 };
  }
}
