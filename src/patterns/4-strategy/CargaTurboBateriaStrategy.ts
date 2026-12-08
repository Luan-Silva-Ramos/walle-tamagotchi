import type { Vitals } from '../../core/types';
import type { RechargeStrategy } from './RechargeStrategy';

/** Rápida, mas esquenta e desgasta. */
export class CargaTurboBateriaStrategy implements RechargeStrategy {
  readonly id = 'turbo';
  readonly nome = 'Carga Turbo';
  readonly geraCalor = true;
  readonly fatorConsumo = 1;

  calcular(): Partial<Vitals> {
    return { bateria: 45, temperatura: 30, integridade: -3 };
  }
}
