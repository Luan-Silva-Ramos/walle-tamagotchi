import type { RobotStats, Vitals } from '../../core/types';
import type { RechargeStrategy } from './RechargeStrategy';

/** Lenta e gratuita. Aproveita o bônus da placa solar extra. */
export class CargaSolarStrategy implements RechargeStrategy {
  readonly id = 'solar';
  readonly nome = 'Carga Solar';
  readonly geraCalor = false;
  readonly fatorConsumo = 1;

  calcular(stats: RobotStats): Partial<Vitals> {
    return { bateria: 12 + stats.bonusSolar, temperatura: -5 };
  }
}
